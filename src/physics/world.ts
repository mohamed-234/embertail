/**
 * Lightweight collision world: axis-aligned boxes in a uniform grid.
 * The game only needs character-vs-platform collisions, so a full physics engine would
 * add download size and instability without any benefit. This module has no rendering
 * dependencies and is covered by unit tests.
 */
export type SolidKind = 'normal' | 'ice' | 'conveyor' | 'bounce' | 'crumble';

export interface Solid {
  id: number;
  minX: number; maxX: number;
  minY: number; maxY: number;
  minZ: number; maxZ: number;
  kind: SolidKind;
  active: boolean; // inactive solids are ignored (fallen crumble blocks, opened gates)
  dynamic: boolean; // moving platforms live outside the grid
  cvx: number; cvz: number; // conveyor surface velocity
  stamp: number; // query de-duplication
}

export interface Body {
  x: number; y: number; z: number; // centre of the feet
  hw: number; h: number; // half width, height
  vx: number; vy: number; vz: number;
  onGround: boolean;
  ground: Solid | null;
  hitWall: boolean;
  hitCeil: boolean;
}

const CELL = 8;
const EPS = 1e-4;
export const STEP_UP = 0.5;

export function makeSolid(id: number, cx: number, top: number, cz: number, sx: number, sy: number, sz: number, kind: SolidKind = 'normal'): Solid {
  return {
    id, kind, active: true, dynamic: false, cvx: 0, cvz: 0, stamp: 0,
    minX: cx - sx / 2, maxX: cx + sx / 2, minY: top - sy, maxY: top, minZ: cz - sz / 2, maxZ: cz + sz / 2,
  };
}

export function makeBody(hw: number, h: number): Body {
  return { x: 0, y: 0, z: 0, hw, h, vx: 0, vy: 0, vz: 0, onGround: false, ground: null, hitWall: false, hitCeil: false };
}

export class PhysWorld {
  private grid = new Map<number, Solid[]>();
  readonly dynamics: Solid[] = [];
  readonly all: Solid[] = [];
  private stamp = 1;
  private scratch: Solid[] = [];

  private key(ix: number, iz: number) {
    return (ix + 2048) * 4096 + (iz + 2048);
  }

  add(s: Solid, dynamic = false) {
    s.dynamic = dynamic;
    this.all.push(s);
    if (dynamic) {
      this.dynamics.push(s);
      return;
    }
    const x0 = Math.floor(s.minX / CELL), x1 = Math.floor(s.maxX / CELL);
    const z0 = Math.floor(s.minZ / CELL), z1 = Math.floor(s.maxZ / CELL);
    for (let ix = x0; ix <= x1; ix++)
      for (let iz = z0; iz <= z1; iz++) {
        const k = this.key(ix, iz);
        const cell = this.grid.get(k);
        if (cell) cell.push(s);
        else this.grid.set(k, [s]);
      }
  }

  /** Collect active solids whose XZ footprint touches the given rectangle. The returned array is reused. */
  query(minX: number, maxX: number, minZ: number, maxZ: number): Solid[] {
    const out = this.scratch;
    out.length = 0;
    const st = ++this.stamp;
    const x0 = Math.floor(minX / CELL), x1 = Math.floor(maxX / CELL);
    const z0 = Math.floor(minZ / CELL), z1 = Math.floor(maxZ / CELL);
    for (let ix = x0; ix <= x1; ix++)
      for (let iz = z0; iz <= z1; iz++) {
        const cell = this.grid.get(this.key(ix, iz));
        if (!cell) continue;
        for (let i = 0; i < cell.length; i++) {
          const s = cell[i];
          if (s.stamp !== st && s.active) {
            s.stamp = st;
            out.push(s);
          }
        }
      }
    for (let i = 0; i < this.dynamics.length; i++) {
      const s = this.dynamics[i];
      if (s.active && s.maxX >= minX && s.minX <= maxX && s.maxZ >= minZ && s.minZ <= maxZ) out.push(s);
    }
    return out;
  }

  /** Height of the highest surface at or below y under point (x,z); -Infinity when there is none. */
  groundBelow(x: number, y: number, z: number): number {
    const c = this.query(x, x, z, z);
    let best = -Infinity;
    for (let i = 0; i < c.length; i++) {
      const s = c[i];
      if (x >= s.minX && x <= s.maxX && z >= s.minZ && z <= s.maxZ && s.maxY <= y + 0.05 && s.maxY > best) best = s.maxY;
    }
    return best;
  }
}

function overlaps(b: Body, s: Solid) {
  return (
    b.x + b.hw > s.minX + EPS && b.x - b.hw < s.maxX - EPS &&
    b.z + b.hw > s.minZ + EPS && b.z - b.hw < s.maxZ - EPS &&
    b.y + b.h > s.minY + EPS && b.y < s.maxY - EPS
  );
}

/** Push a body out of a solid along the axis of least penetration (used for moving platforms). */
export function depenetrate(b: Body, s: Solid) {
  if (!overlaps(b, s)) return false;
  const px1 = b.x + b.hw - s.minX, px2 = s.maxX - (b.x - b.hw);
  const pz1 = b.z + b.hw - s.minZ, pz2 = s.maxZ - (b.z - b.hw);
  const py1 = b.y + b.h - s.minY, py2 = s.maxY - b.y;
  const m = Math.min(px1, px2, pz1, pz2, py1, py2);
  if (m === py2) { b.y = s.maxY; if (b.vy < 0) b.vy = 0; }
  else if (m === py1) { b.y = s.minY - b.h; if (b.vy > 0) b.vy = 0; }
  else if (m === px1) b.x = s.minX - b.hw;
  else if (m === px2) b.x = s.maxX + b.hw;
  else if (m === pz1) b.z = s.minZ - b.hw;
  else b.z = s.maxZ + b.hw;
  return true;
}

/**
 * Integrate a body by its velocity and resolve collisions one axis at a time.
 * Small ledges (<= STEP_UP) are climbed automatically while grounded so stairs feel smooth.
 */
export function moveBody(w: PhysWorld, b: Body, dt: number) {
  const wasGround = b.onGround;
  const reach = Math.abs(b.vx * dt) + Math.abs(b.vz * dt) + b.hw + 0.6;
  // copy: nested queries (e.g. groundBelow) reuse the scratch array
  const c = w.query(b.x - reach, b.x + reach, b.z - reach, b.z + reach).slice();
  b.hitWall = false;
  b.hitCeil = false;

  // X axis
  const dx = b.vx * dt;
  b.x += dx;
  for (let i = 0; i < c.length; i++) {
    const s = c[i];
    if (!overlaps(b, s)) continue;
    if (wasGround && s.maxY - b.y <= STEP_UP && b.vy <= 0) { b.y = s.maxY; continue; }
    if (dx > 0) b.x = s.minX - b.hw;
    else if (dx < 0) b.x = s.maxX + b.hw;
    else { depenetrate(b, s); continue; }
    b.vx = 0;
    b.hitWall = true;
  }
  // Z axis
  const dz = b.vz * dt;
  b.z += dz;
  for (let i = 0; i < c.length; i++) {
    const s = c[i];
    if (!overlaps(b, s)) continue;
    if (wasGround && s.maxY - b.y <= STEP_UP && b.vy <= 0) { b.y = s.maxY; continue; }
    if (dz > 0) b.z = s.minZ - b.hw;
    else if (dz < 0) b.z = s.maxZ + b.hw;
    else { depenetrate(b, s); continue; }
    b.vz = 0;
    b.hitWall = true;
  }
  // Y axis
  const dy = b.vy * dt;
  const prevY = b.y;
  b.y += dy;
  b.onGround = false;
  b.ground = null;
  for (let i = 0; i < c.length; i++) {
    const s = c[i];
    if (!overlaps(b, s)) continue;
    if (dy <= 0 && prevY >= s.maxY - 0.35) {
      b.y = s.maxY;
      b.vy = 0;
      b.onGround = true;
      b.ground = s;
    } else if (dy > 0 && prevY + b.h <= s.minY + 0.35) {
      b.y = s.minY - b.h;
      b.vy = 0;
      b.hitCeil = true;
    } else depenetrate(b, s);
  }
  // Standing exactly on a surface (no penetration this step) still counts as grounded.
  if (!b.onGround && dy <= 0 && b.vy <= 0) {
    for (let i = 0; i < c.length; i++) {
      const s = c[i];
      if (
        Math.abs(b.y - s.maxY) <= 0.02 &&
        b.x + b.hw > s.minX + EPS && b.x - b.hw < s.maxX - EPS &&
        b.z + b.hw > s.minZ + EPS && b.z - b.hw < s.maxZ - EPS
      ) {
        b.y = s.maxY;
        b.vy = 0;
        b.onGround = true;
        b.ground = s;
        break;
      }
    }
  }
}
