/**
 * Level authoring tool. Levels are written as a "path": a cursor walks through space, laying
 * platforms, turning, climbing and branching, and decorating the most recent platform with
 * enemies, hazards and pickups. The result is plain LevelData.
 *
 * Headings: 0 = north (-z), 1 = east (+x), 2 = south (+z), 3 = west (-x).
 */
import type { SolidKind } from '../physics/world';
import type { BossSpec, EnemyType, LevelData, PowerType, SolidSpec, ThemeId } from '../sim/types';

const FX = [0, 1, 0, -1], FZ = [-1, 0, 1, 0];
type Side = 'L' | 'R';
interface PlatOpts { kind?: SolidKind; thick?: number; style?: SolidSpec['style']; island?: boolean; speed?: number; arena?: boolean }
interface MoveOpts { f?: number; r?: number; u?: number; period?: number; phase?: number }
interface Last { spec: SolidSpec; h: number; len: number; wid: number; sx: number; sz: number; y: number }

export class LevelBuilder {
  cx = 0; cz = 0; y = 0; h = 0;
  private last!: Last;
  private d: LevelData;
  private relicN = 0;
  private inBranch = 0;
  private basePlat!: Last;
  private terraces: { t: SolidSpec; on: SolidSpec }[] = [];

  constructor(id: string, name: string, subtitle: string, world: number, theme: ThemeId, par: number, hint: string) {
    this.d = {
      id, name, subtitle, world, theme, par, hint, killY: 0, relicCount: 3,
      spawn: { x: 0, y: 0, z: 0, yaw: 0 }, goal: { x: 0, y: 0, z: 0 },
      solids: [], enemies: [], hazards: [], winds: [], pickups: [], checkpoints: [],
    };
  }

  private get fx() { return FX[this.h]; }
  private get fz() { return FZ[this.h]; }
  private get rx() { return FX[(this.h + 1) % 4]; }
  private get rz() { return FZ[(this.h + 1) % 4]; }

  // ---------- cursor
  gap(d: number) { this.cx += this.fx * d; this.cz += this.fz * d; return this; }
  up(dy: number) { this.y += dy; return this; }
  side(d: number) { this.cx += this.rx * d; this.cz += this.rz * d; return this; }
  turn(s: Side) { this.h = (this.h + (s === 'R' ? 1 : 3)) % 4; return this; }
  /** Turn at the end of the last platform and step past its corner: the path bends. */
  corner(s: Side, gap = 2.5, dy = 0) { this.turn(s); return this.gap(this.last.wid / 2 + gap).up(dy); }
  /** Leave the last platform through its left or right edge (frac = position along its length). */
  exit(s: Side, frac = 0.5) {
    const [x, , z] = this.pt(s === 'L' ? -1 : 1, frac);
    this.h = (this.last.h + (s === 'R' ? 1 : 3)) % 4;
    this.cx = x; this.cz = z; this.y = this.last.spec.y;
    return this;
  }
  /** Run a side path, then return the cursor to where it was. */
  branch(fn: (b: LevelBuilder) => void) {
    const s = { cx: this.cx, cz: this.cz, y: this.y, h: this.h, last: this.last };
    this.inBranch++;
    fn(this);
    this.inBranch--;
    this.cx = s.cx; this.cz = s.cz; this.y = s.y; this.h = s.h; this.last = s.last;
    return this;
  }

  // ---------- platforms
  plat(len: number, wid = 4, o: PlatOpts = {}) {
    const x = this.cx + this.fx * len / 2, z = this.cz + this.fz * len / 2;
    const ns = this.h % 2 === 0;
    const kind = o.kind ?? 'normal';
    const spec: SolidSpec = {
      x, y: this.y, z, sx: ns ? wid : len, sz: ns ? len : wid, sy: o.thick ?? (kind === 'normal' || kind === 'ice' ? 1.4 : 0.6),
      kind, style: o.style, island: o.island ?? ((o.thick ?? 1.4) <= 2.5 && (kind === 'normal' || kind === 'ice')), arena: o.arena,
    };
    if (kind === 'conveyor') { const sp = o.speed ?? 3; spec.conveyor = { vx: this.fx * sp, vz: this.fz * sp }; }
    if (this.inBranch) spec.branch = true;
    this.d.solids.push(spec);
    this.last = this.basePlat = { spec, h: this.h, len, wid, sx: this.cx, sz: this.cz, y: this.y };
    this.cx += this.fx * len; this.cz += this.fz * len;
    return this;
  }
  /**
   * A raised block standing on the last platform (hills, steps, cover). r/f place its centre,
   * w/d are its size across/along, h its height. It becomes the target for enemy()/ember()/etc.
   * until base() is called. The cursor does not move.
   */
  terrace(r: number, f: number, w: number, d: number, h: number, o: PlatOpts = {}, main = false) {
    const B = this.basePlat, hd = B.h, fx = FX[hd], fz = FZ[hd], rx = FX[(hd + 1) % 4], rz = FZ[(hd + 1) % 4];
    const cx = B.sx + fx * B.len * f + rx * B.wid / 2 * r, cz = B.sz + fz * B.len * f + rz * B.wid / 2 * r;
    const ns = hd % 2 === 0;
    const spec: SolidSpec = { x: cx, y: B.y + h, z: cz, sx: ns ? w : d, sz: ns ? d : w, sy: h, kind: o.kind ?? 'normal', style: o.style ?? B.spec.style, island: false, branch: !main || this.inBranch > 0 };
    this.d.solids.push(spec);
    this.terraces.push({ t: spec, on: B.spec });
    this.last = { spec, h: hd, len: d, wid: w, sx: cx - fx * d / 2, sz: cz - fz * d / 2, y: B.y + h };
    return this;
  }
  /** Return to the platform the terraces stand on. */
  base() { this.last = this.basePlat; return this; }
  ice(len: number, wid = 4) { return this.plat(len, wid, { kind: 'ice', style: 'ice' }); }
  crumble(len = 2.6, wid = 2.6) { return this.plat(len, wid, { kind: 'crumble' }); }
  bounce(size = 3) { return this.plat(size, size, { kind: 'bounce' }); }
  conveyor(len: number, wid = 3.5, speed = 3) { return this.plat(len, wid, { kind: 'conveyor', speed, style: 'metal' }); }
  /** A platform that glides back and forth; the cursor ends at its far position. */
  mover(len: number, wid: number, m: MoveOpts) {
    const f = m.f ?? 0, r = m.r ?? 0, u = m.u ?? 0;
    this.plat(len, wid, { thick: 0.6, island: false });
    this.last.spec.mover = { dx: this.fx * f + this.rx * r, dy: u, dz: this.fz * f + this.rz * r, period: m.period ?? 5, phase: m.phase ?? 0 };
    this.cx += this.fx * f + this.rx * r; this.cz += this.fz * f + this.rz * r; this.y += u;
    return this;
  }
  /** n small steps, each separated by a gap and a rise. */
  steps(n: number, len: number, wid: number, gap: number, dy: number, o: PlatOpts = {}) {
    for (let i = 0; i < n; i++) { this.gap(gap).up(dy).plat(len, wid, o); }
    return this;
  }
  /** Absolute box, for arenas and set pieces. */
  box(x: number, top: number, z: number, sx: number, sy: number, sz: number, o: PlatOpts = {}) {
    const spec: SolidSpec = { x, y: top, z, sx, sy, sz, kind: o.kind ?? 'normal', style: o.style, island: o.island ?? false, arena: o.arena };
    this.d.solids.push(spec);
    this.last = { spec, h: 0, len: sz, wid: sx, sx: x, sz: z + sz / 2, y: top };
    return this;
  }

  // ---------- positions on the last platform
  /** World position on the last platform. r: -1 (left) .. 1 (right); f: 0 (start) .. 1 (end). */
  pt(r = 0, f = 0.5, up = 0): [number, number, number] {
    const L = this.last, h = L.h;
    const fx = FX[h], fz = FZ[h], rx = FX[(h + 1) % 4], rz = FZ[(h + 1) % 4];
    // movers: positions refer to the platform's rest position
    return [L.sx + fx * L.len * f + rx * L.wid / 2 * r, L.y + up, L.sz + fz * L.len * f + rz * L.wid / 2 * r];
  }
  private yaw() { return -this.h * Math.PI / 2; }

  // ---------- content on the last platform
  spawn(f = 0.25) { const [x, y, z] = this.pt(0, f); this.d.spawn = { x, y, z, yaw: this.yaw() }; return this; }
  checkpoint(r = 0, f = 0.3) { const [x, y, z] = this.pt(r, f); this.d.checkpoints.push({ x, y, z, yaw: this.yaw() }); return this; }
  goal(f = 0.6) { const [x, y, z] = this.pt(0, f); this.d.goal = { x, y, z }; return this; }
  ember(r = 0, f = 0.5, up = 0.9) { const [x, y, z] = this.pt(r, f, up); this.d.pickups.push({ type: 'ember', x, y, z }); return this; }
  /** A line of embers along the last platform. */
  embers(n: number, r = 0, f0 = 0.15, f1 = 0.85) {
    for (let i = 0; i < n; i++) this.ember(r, n === 1 ? (f0 + f1) / 2 : f0 + (f1 - f0) * i / (n - 1));
    return this;
  }
  /** An arc of embers over the gap ahead of the cursor - shows the player the jump. */
  arc(n: number, dist: number, height = 2, dy = 0) {
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n;
      this.d.pickups.push({ type: 'ember', x: this.cx + this.fx * dist * t, y: this.y + 0.9 + dy * t + 4 * height * t * (1 - t), z: this.cz + this.fz * dist * t });
    }
    return this;
  }
  relic(r = 0, f = 0.5, up = 1.2) {
    const [x, y, z] = this.pt(r, f, up);
    this.d.pickups.push({ type: 'relic', x, y, z, index: this.relicN++ });
    return this;
  }
  heart(r = 0, f = 0.5) { const [x, y, z] = this.pt(r, f, 1); this.d.pickups.push({ type: 'heart', x, y, z }); return this; }
  power(power: PowerType, r = 0, f = 0.5) { const [x, y, z] = this.pt(r, f, 1.1); this.d.pickups.push({ type: 'power', x, y, z, power }); return this; }
  crystal(r = 0, f = 0.5) { const [x, y, z] = this.pt(r, f, 0); this.d.pickups.push({ type: 'crystal', x, y, z }); return this; }
  enemy(type: EnemyType, r = 0, f = 0.5) {
    const [x, y, z] = this.pt(r, f);
    const s = this.last.spec, m = 0.7;
    this.d.enemies.push({ type, x, y: type === 'bat' ? y + 2.3 : y, z, bounds: [s.x - s.sx / 2 + m, s.x + s.sx / 2 - m, s.z - s.sz / 2 + m, s.z + s.sz / 2 - m] });
    return this;
  }
  private rect(r0: number, r1: number, f0: number, f1: number) {
    const a = this.pt(r0, f0), b = this.pt(r1, f1);
    return { minX: Math.min(a[0], b[0]), maxX: Math.max(a[0], b[0]), minZ: Math.min(a[2], b[2]), maxZ: Math.max(a[2], b[2]) };
  }
  spikes(f0: number, f1: number, r0 = -1, r1 = 1) { this.d.hazards.push({ type: 'spikes', ...this.rect(r0, r1, f0, f1), y: this.last.y }); return this; }
  fire(r = 0, f = 0.5, period = 3.2, phase = 0) { const [x, y, z] = this.pt(r, f); this.d.hazards.push({ type: 'fire', x, y, z, period, phase }); return this; }
  /** A saw that slides across the platform's width at position f. */
  saw(f = 0.5, period = 2.6, phase = 0) {
    const a = this.pt(-0.8, f), b = this.pt(0.8, f);
    this.d.hazards.push({ type: 'saw', x: a[0], y: a[1], z: a[2], dx: b[0] - a[0], dz: b[2] - a[2], period, phase });
    return this;
  }
  /** A saw that slides along the platform's length on line r. */
  sawAlong(r = 0, f0 = 0.1, f1 = 0.9, period = 3.4, phase = 0) {
    const a = this.pt(r, f0), b = this.pt(r, f1);
    this.d.hazards.push({ type: 'saw', x: a[0], y: a[1], z: a[2], dx: b[0] - a[0], dz: b[2] - a[2], period, phase });
    return this;
  }
  crusher(f = 0.5, period = 3, phase = 0, depth = 2.4) {
    const [x, y, z] = this.pt(0, f);
    const ns = this.last.h % 2 === 0;
    this.d.hazards.push({ type: 'crusher', x, y, z, sx: ns ? this.last.wid : depth, sz: ns ? depth : this.last.wid, period, phase });
    return this;
  }
  /** Wind over the last platform. r/f = push to the right / forward. period 0 = constant. */
  wind(r: number, f: number, period = 4, height = 6) {
    const q = this.rect(-1.6, 1.6, -0.1, 1.1), h = this.last.h;
    this.d.winds.push({ ...q, minY: this.last.y - 0.5, maxY: this.last.y + height, fx: FX[h] * f + FX[(h + 1) % 4] * r, fy: 0, fz: FZ[h] * f + FZ[(h + 1) % 4] * r, period });
    return this;
  }
  /** A rising column of air ahead of the cursor that lifts the player. */
  updraft(size: number, height: number, dist = 0) {
    const x = this.cx + this.fx * (dist + size / 2), z = this.cz + this.fz * (dist + size / 2);
    this.d.winds.push({ minX: x - size / 2, maxX: x + size / 2, minZ: z - size / 2, maxZ: z + size / 2, minY: this.y - 6, maxY: this.y + height + 1.6, fx: 0, fy: 14, fz: 0, period: 0 });
    return this;
  }
  boss(spec: Omit<BossSpec, 'x' | 'y' | 'z' | 'bounds'>) {
    const s = this.last.spec;
    this.d.boss = { ...spec, x: s.x, y: s.y, z: s.z, bounds: [s.x - s.sx / 2, s.x + s.sx / 2, s.z - s.sz / 2, s.z + s.sz / 2] };
    this.d.goal = { x: s.x, y: s.y, z: s.z };
    return this;
  }

  build(): LevelData {
    let low = Infinity;
    for (const s of this.d.solids) low = Math.min(low, s.y + Math.min(0, s.mover?.dy ?? 0));
    this.d.killY = low - 14;
    // ground enemies must not walk through terraces: trim each patrol area around them
    for (const e of this.d.enemies) {
      if (e.type === 'bat') continue;
      for (const { t } of this.terraces) {
        if (Math.abs(t.y - t.sy - e.y) > 0.01) continue; // not standing on the same floor
        const m = 0.75, x0 = t.x - t.sx / 2 - m, x1 = t.x + t.sx / 2 + m, z0 = t.z - t.sz / 2 - m, z1 = t.z + t.sz / 2 + m, b = e.bounds;
        if (x1 < b[0] || x0 > b[1] || z1 < b[2] || z0 > b[3]) continue;
        const area = (q: number[]) => Math.max(0, q[1] - q[0]) * Math.max(0, q[3] - q[2]);
        const opts: [number, number, number, number][] = [];
        if (e.x < x0) opts.push([b[0], x0, b[2], b[3]]); if (e.x > x1) opts.push([x1, b[1], b[2], b[3]]);
        if (e.z < z0) opts.push([b[0], b[1], b[2], z0]); if (e.z > z1) opts.push([b[0], b[1], z1, b[3]]);
        if (!opts.length) throw new Error(`enemy ${e.type} placed inside a terrace in level ${this.d.id}`);
        e.bounds = opts.sort((p, q) => area(q) - area(p))[0];
      }
    }
    this.d.relicCount = this.relicN;
    return this.d;
  }
}
