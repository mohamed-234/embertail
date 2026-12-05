/**
 * Turns a running Sim into graphics. Static platforms are merged into a handful of meshes,
 * decoration / embers / projectiles / spikes are GPU-instanced, and all effects come from one
 * pooled particle system, so a whole level costs only a few dozen draw calls.
 */
import * as THREE from 'three';
import { rng, TAU } from '../core/math';
import type { Renderer } from '../render/Renderer';
import { texture } from '../render/textures';
import { STYLE_TEX, Theme, THEMES } from '../render/themes';
import type { Crumble, Hazard, Pickup, Sim } from '../sim/Sim';
import type { SolidSpec } from '../sim/types';
import { BossView } from './BossView';
import { GEO, GeoKey, grp, mat, MatOpts, part } from './build';
import { EnemyView } from './EnemyView';
import { Particles } from './Particles';
import { PlayerView } from './PlayerView';

/** Collects quads per texture and bakes them into one mesh each. */
class QuadBatch {
  pos: number[] = []; nor: number[] = []; uv: number[] = []; idx: number[] = [];
  quad(a: number[], b: number[], c: number[], d: number[], uvs: number[]) {
    const i = this.pos.length / 3;
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = d[0] - a[0], vy = d[1] - a[1], vz = d[2] - a[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
    this.pos.push(...a, ...b, ...c, ...d);
    for (let k = 0; k < 4; k++) this.nor.push(nx, ny, nz);
    this.uv.push(...uvs);
    this.idx.push(i, i + 1, i + 2, i, i + 2, i + 3);
  }
  build() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.nor, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    g.setIndex(this.idx);
    return g;
  }
}

/** Collects instance matrices per (geometry, material) pair. */
class InstanceBatch {
  private map = new Map<string, { geo: GeoKey; color: number; o: MatOpts; m: THREE.Matrix4[] }>();
  private d = new THREE.Object3D();
  add(geo: GeoKey, color: number, o: MatOpts, x: number, y: number, z: number, sx: number, sy: number, sz: number, ry = 0, rx = 0, rz = 0) {
    const key = geo + color + JSON.stringify(o);
    let e = this.map.get(key);
    if (!e) this.map.set(key, (e = { geo, color, o, m: [] }));
    this.d.position.set(x, y, z); this.d.scale.set(sx, sy, sz); this.d.rotation.set(rx, ry, rz); this.d.updateMatrix();
    e.m.push(this.d.matrix.clone());
  }
  build(parent: THREE.Object3D, shadows: boolean) {
    for (const e of this.map.values()) {
      const im = new THREE.InstancedMesh(GEO[e.geo](), mat(e.color, e.o), e.m.length);
      e.m.forEach((m, i) => im.setMatrixAt(i, m));
      im.castShadow = shadows; im.receiveShadow = true;
      parent.add(im);
    }
  }
}

const TILE = 4;
const tmpM = new THREE.Matrix4(), tmpQ = new THREE.Quaternion(), tmpV = new THREE.Vector3(), tmpS = new THREE.Vector3(), tmpE = new THREE.Euler();

export class LevelView {
  group = new THREE.Group();
  player = new PlayerView();
  particles: Particles;
  private theme: Theme;
  private owned: { dispose(): void }[] = []; // level-specific GPU resources to free on unload
  private movers: THREE.Mesh[] = [];
  private crumbles = new Map<Crumble, THREE.Mesh>();
  private pads: { g: THREE.Group; s: SolidSpec; t: number }[] = [];
  private convTex: THREE.Texture | null = null;
  private embers!: THREE.InstancedMesh; private emberList: Pickup[] = [];
  private items = new Map<Pickup, THREE.Object3D>();
  private hazards: { h: Hazard; o: THREE.Object3D; o2?: THREE.Object3D }[] = [];
  private cps: { g: THREE.Group; flame: THREE.Object3D; lit: boolean }[] = [];
  private goal!: THREE.Group; private goalFlame!: THREE.Object3D; private goalLock!: THREE.Object3D;
  private enemies = new Map<object, EnemyView>();
  private boss: BossView | null = null;
  private shots!: THREE.InstancedMesh;
  private blob: THREE.Mesh;
  private time = 0; private moteAcc = 0;
  private col = new THREE.Color();
  shake = 0;

  constructor(private sim: Sim, private r: Renderer) {
    const d = sim.data;
    this.theme = THEMES[d.theme];
    this.particles = new Particles(r.particleBudget);
    this.particles.setScale(window.innerHeight);
    this.group.add(this.particles.points, this.player.root);
    this.blob = new THREE.Mesh(GEO.disc(), mat(0x000000, { basic: true, opacity: 0.32 }));
    this.blob.renderOrder = 2;
    this.group.add(this.blob);
    this.buildPlatforms();
    this.buildDecor();
    this.buildHazards();
    this.buildPickups();
    this.buildMarkers();
    for (const e of sim.enemies) this.addEnemy(e);
    if (sim.boss) { this.boss = new BossView(sim.boss); this.group.add(this.boss.root, this.boss.fx); }
    this.shots = new THREE.InstancedMesh(GEO.low(), mat(this.theme.accent, { em: this.theme.accent, emI: 2 }), sim.projectiles.length);
    this.shots.frustumCulled = false;
    this.group.add(this.shots);
    this.bind();
  }

  private own<T extends { dispose(): void }>(x: T) { this.owned.push(x); return x; }
  private tmat(name: string, o: THREE.MeshStandardMaterialParameters = {}) {
    return this.own(new THREE.MeshStandardMaterial({ map: texture(name), roughness: name.startsWith('ice') ? 0.35 : 0.85, metalness: name.startsWith('metal') ? 0.35 : 0, ...o }));
  }

  // ------------------------------------------------------------------ platforms
  private buildPlatforms() {
    const th = this.theme, rnd = rng(this.sim.data.id.charCodeAt(0) * 97 + this.sim.data.id.charCodeAt(2));
    const batches = new Map<string, QuadBatch>();
    const B = (k: string) => batches.get(k) || (batches.set(k, new QuadBatch()), batches.get(k)!);
    for (const s of this.sim.data.solids) {
      if (s.mover || s.kind === 'crumble' || s.kind === 'bounce' || s.kind === 'conveyor') { this.buildSpecial(s); continue; }
      const [topT, sideT] = s.style ? STYLE_TEX[s.style] : [th.top, th.side];
      const top = B(topT), side = B(sideT);
      const x0 = s.x - s.sx / 2, x1 = s.x + s.sx / 2, z0 = s.z - s.sz / 2, z1 = s.z + s.sz / 2, y1 = s.y, y0 = s.y - s.sy;
      const o = 0.13, lip = 0.32; // grassy / stone lip overhanging the body
      const X0 = x0 - o, X1 = x1 + o, Z0 = z0 - o, Z1 = z1 + o, yl = y1 - lip;
      top.quad([X0, y1, Z1], [X1, y1, Z1], [X1, y1, Z0], [X0, y1, Z0], [X0 / TILE, -Z1 / TILE, X1 / TILE, -Z1 / TILE, X1 / TILE, -Z0 / TILE, X0 / TILE, -Z0 / TILE]);
      const lipUV = (a: number, b: number) => [a / TILE, 0.02, b / TILE, 0.02, b / TILE, 0.1, a / TILE, 0.1];
      top.quad([X0, yl, Z1], [X1, yl, Z1], [X1, y1, Z1], [X0, y1, Z1], lipUV(X0, X1));
      top.quad([X1, yl, Z0], [X0, yl, Z0], [X0, y1, Z0], [X1, y1, Z0], lipUV(X1, X0));
      top.quad([X1, yl, Z1], [X1, yl, Z0], [X1, y1, Z0], [X1, y1, Z1], lipUV(Z1, Z0));
      top.quad([X0, yl, Z0], [X0, yl, Z1], [X0, y1, Z1], [X0, y1, Z0], lipUV(Z0, Z1));
      side.quad([X0, yl, Z0], [X1, yl, Z0], [X1, yl, Z1], [X0, yl, Z1], [0, 0, 1, 0, 1, 0.2, 0, 0.2]); // lip underside
      const sUV = (a: number, b: number, ya: number, yb: number) => [a / TILE, ya / TILE, b / TILE, ya / TILE, b / TILE, yb / TILE, a / TILE, yb / TILE];
      side.quad([x0, y0, z1], [x1, y0, z1], [x1, yl, z1], [x0, yl, z1], sUV(x0, x1, y0, yl));
      side.quad([x1, y0, z0], [x0, y0, z0], [x0, yl, z0], [x1, yl, z0], sUV(x1, x0, y0, yl));
      side.quad([x1, y0, z1], [x1, y0, z0], [x1, yl, z0], [x1, yl, z1], sUV(z1, z0, y0, yl));
      side.quad([x0, y0, z0], [x0, y0, z1], [x0, yl, z1], [x0, yl, z0], sUV(z0, z1, y0, yl));
      if (s.island) {
        // tapered rock underside: the platform reads as a floating island, not a box
        const dep = Math.min(s.sx, s.sz) * 0.5 + 1.2 + rnd() * 1.5, k = 0.3 + rnd() * 0.15;
        const cx = s.x + (rnd() - 0.5) * s.sx * 0.2, cz = s.z + (rnd() - 0.5) * s.sz * 0.2, yb = y0 - dep;
        const a0 = cx - s.sx * k / 2, a1 = cx + s.sx * k / 2, c0 = cz - s.sz * k / 2, c1 = cz + s.sz * k / 2;
        side.quad([a0, yb, c1], [a1, yb, c1], [x1, y0, z1], [x0, y0, z1], sUV(x0, x1, yb, y0));
        side.quad([a1, yb, c0], [a0, yb, c0], [x0, y0, z0], [x1, y0, z0], sUV(x1, x0, yb, y0));
        side.quad([a1, yb, c1], [a1, yb, c0], [x1, y0, z0], [x1, y0, z1], sUV(z1, z0, yb, y0));
        side.quad([a0, yb, c0], [a0, yb, c1], [x0, y0, z1], [x0, y0, z0], sUV(z0, z1, yb, y0));
        side.quad([a0, yb, c0], [a1, yb, c0], [a1, yb, c1], [a0, yb, c1], [0, 0, 0.3, 0, 0.3, 0.3, 0, 0.3]);
      } else side.quad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [0, 0, 1, 0, 1, 1, 0, 1]);
    }
    for (const [name, b] of batches) {
      const m = new THREE.Mesh(this.own(b.build()), this.tmat(name));
      m.receiveShadow = true; m.castShadow = true;
      this.group.add(m);
    }
  }

  private buildSpecial(s: SolidSpec) {
    const th = this.theme;
    if (s.kind === 'bounce') {
      const g = grp(this.group, [s.x, s.y, s.z]);
      part(g, 'cyl', 0xf2e6c8, { s: [s.sx * 0.22, 1, s.sx * 0.22], p: [0, -s.sy - 0.4, 0] });
      const cap = grp(g, [0, -s.sy, 0]);
      part(cap, 'dome', 0xe8483a, { s: [s.sx * 0.56, s.sy, s.sx * 0.56], rough: 0.4 });
      for (let i = 0; i < 6; i++) part(cap, 'sphere', 0xfff6e0, { s: [0.2, 0.06, 0.2], p: [Math.cos(i * 1.05) * s.sx * 0.32, s.sy * 0.82, Math.sin(i * 1.05) * s.sx * 0.32], shadow: false });
      part(cap, 'ring', th.accent, { s: s.sx * 0.5, p: [0, 0.05, 0], basic: true, add: true });
      this.pads.push({ g: cap, s, t: 1 });
      return;
    }
    if (s.kind === 'conveyor') {
      const body = new THREE.Mesh(GEO.box(), this.tmat('metalSide'));
      body.scale.set(s.sx, s.sy, s.sz); body.position.set(s.x, s.y - s.sy / 2 - 0.01, s.z); body.castShadow = body.receiveShadow = true;
      this.group.add(body);
      if (!this.convTex) { this.convTex = this.own(texture('conveyor').clone()); this.convTex.needsUpdate = true; }
      const len = Math.max(s.sx, s.sz), wid = Math.min(s.sx, s.sz), ns = Math.abs(s.conveyor!.vz) > 0;
      const geo = this.own(new THREE.PlaneGeometry(ns ? s.sx : s.sz, ns ? s.sz : s.sx).rotateX(-Math.PI / 2));
      const uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setY(i, uv.getY(i) * len / 2.5);
      const top = new THREE.Mesh(geo, this.own(new THREE.MeshStandardMaterial({ map: this.convTex, roughness: 0.6, metalness: 0.3 })));
      top.position.set(s.x, s.y + 0.005, s.z); top.rotation.y = Math.atan2(-s.conveyor!.vx, -s.conveyor!.vz); top.receiveShadow = true;
      void wid;
      this.group.add(top);
      return;
    }
    const tex = s.kind === 'crumble' ? 'crumble' : this.sim.data.theme === 'foundry' ? 'metalTop' : 'wood';
    const m = new THREE.Mesh(GEO.box(), this.tmat(tex));
    m.scale.set(s.sx, s.sy, s.sz); m.position.set(s.x, s.y - s.sy / 2, s.z); m.castShadow = m.receiveShadow = true;
    this.group.add(m);
    if (s.kind === 'crumble') { const c = this.sim.crumbles.find((q) => Math.abs((q.solid.minX + q.solid.maxX) / 2 - s.x) < 0.01 && Math.abs(q.solid.maxY - s.y) < 0.01 && Math.abs((q.solid.minZ + q.solid.maxZ) / 2 - s.z) < 0.01); if (c) this.crumbles.set(c, m); m.userData.y = m.position.y; }
    else { part(m, 'box', th.accent, { s: [0.9, 0.3, 0.9], p: [0, -0.55, 0], em: th.accent, emI: 1.6, shadow: false }); this.movers.push(m); }
  }

  // ------------------------------------------------------------------ decoration
  private buildDecor() {
    const d = this.sim.data, id = d.theme, rnd = rng(d.id.charCodeAt(0) * 331 + d.id.charCodeAt(2) * 17), den = this.r.density;
    const I = new InstanceBatch();
    const small = (x: number, y: number, z: number) => {
      const k = rnd(), s = 0.7 + rnd() * 0.7, ry = rnd() * 6;
      if (id === 'meadow') {
        if (k < 0.6) for (let i = 0; i < 3; i++) I.add('cone6', i ? 0x4c9a30 : 0x86cf58, {}, x + (rnd() - 0.5) * 0.3, y, z + (rnd() - 0.5) * 0.3, 0.07, 0.3 + rnd() * 0.3, 0.07, ry, (rnd() - 0.5) * 0.4, (rnd() - 0.5) * 0.4);
        else if (k < 0.85) { I.add('cyl', 0x4c9a30, {}, x, y, z, 0.025, 0.35 * s, 0.025); I.add('low', [0xffe14a, 0xff8ac0, 0xffffff, 0xb48cff][(rnd() * 4) | 0], {}, x, y + 0.38 * s, z, 0.1, 0.07, 0.1); }
        else I.add('rock', 0x9a968a, { flat: true }, x, y + 0.08, z, 0.25 * s, 0.18 * s, 0.22 * s, ry);
      } else if (id === 'aqueduct') {
        if (k < 0.5) for (let i = 0; i < 2; i++) I.add('cone6', 0x4f8a6a, {}, x + (rnd() - 0.5) * 0.3, y, z + (rnd() - 0.5) * 0.3, 0.06, 0.3 + rnd() * 0.25, 0.06, ry, (rnd() - 0.5) * 0.5, 0);
        else if (k < 0.75) I.add('disc', 0x58c8c0, { rough: 0.1, opacity: 0.7 }, x, y + 0.012, z, 0.4 * s, 0.1, 0.3 * s, ry);
        else I.add('rock', 0xb9b39d, { flat: true }, x, y + 0.1, z, 0.25 * s, 0.2 * s, 0.25 * s, ry);
      } else if (id === 'foundry') {
        if (k < 0.45) I.add('cyl', 0x9aa0aa, { metal: 0.6, rough: 0.4 }, x, y, z, 0.07, 0.07, 0.07);
        else if (k < 0.75) { I.add('cyl', 0x4a4f58, { metal: 0.5 }, x, y, z, 0.16, 0.3 * s, 0.16); I.add('cyl', 0xff8a1a, { em: 0xff5a00, emI: 2 }, x, y + 0.3 * s, z, 0.11, 0.03, 0.11); }
        else I.add('box', 0x5a4030, { metal: 0.3 }, x, y + 0.12, z, 0.3 * s, 0.24, 0.3 * s, ry);
      } else {
        if (k < 0.5) I.add('dome', 0xffffff, { rough: 0.9 }, x, y, z, 0.4 * s, 0.16 * s, 0.34 * s, ry);
        else if (k < 0.8) I.add('cone6', 0xbfe9ff, { rough: 0.1, em: 0x2a6a9a, emI: 0.5 }, x, y, z, 0.1, 0.45 * s, 0.1, ry, (rnd() - 0.5) * 0.5, (rnd() - 0.5) * 0.5);
        else I.add('rock', 0x9ab4cc, { flat: true }, x, y + 0.08, z, 0.25 * s, 0.18 * s, 0.22 * s, ry);
      }
    };
    const tall = (x: number, y: number, z: number, s: number) => {
      if (id === 'meadow') { I.add('cyl', 0x6a4a2c, {}, x, y, z, 0.22 * s, 2.2 * s, 0.22 * s); I.add('low', 0x4c9a30, { flat: true }, x, y + 2.9 * s, z, 1.5 * s, 1.2 * s, 1.5 * s, rnd() * 6); I.add('low', 0x74c44a, { flat: true }, x + 0.5 * s, y + 3.6 * s, z + 0.2 * s, 1.0 * s, 0.85 * s, 1.0 * s, rnd() * 6); }
      else if (id === 'aqueduct') { I.add('cyl', 0xb9b39d, {}, x, y, z, 0.5 * s, (2.5 + rnd() * 3) * s, 0.5 * s); I.add('box', 0xa9a48e, {}, x, y + 0.15, z, 1.4 * s, 0.3, 1.4 * s); }
      else if (id === 'foundry') { const h = (3 + rnd() * 4) * s; I.add('cyl', 0x4a4f58, { metal: 0.5 }, x, y, z, 0.55 * s, h, 0.55 * s); I.add('cyl', 0xff8a1a, { em: 0xff5a00, emI: 2 }, x, y + h, z, 0.42 * s, 0.08, 0.42 * s); I.add('torus', 0xc8862a, { metal: 0.5 }, x, y + h * 0.6, z, 0.6 * s, 0.6 * s, 0.6 * s, 0, Math.PI / 2); }
      else { I.add('cyl', 0x5a4030, {}, x, y, z, 0.16 * s, 0.9 * s, 0.16 * s); for (let i = 0; i < 3; i++) I.add('cone6', i % 2 ? 0xeaf6ff : 0x3f7a5a, { flat: true }, x, y + (0.7 + i * 0.85) * s, z, (1.2 - i * 0.3) * s, 1.4 * s, (1.2 - i * 0.3) * s, i); }
    };
    for (const s of d.solids) {
      if (s.mover || (s.kind !== 'normal' && s.kind !== 'ice')) continue;
      const n = Math.min(40, Math.round(s.sx * s.sz * 0.3 * den));
      for (let i = 0; i < n; i++) small(s.x + (rnd() - 0.5) * (s.sx - 0.3), s.y, s.z + (rnd() - 0.5) * (s.sz - 0.3));
    }
    // scenery islands scattered around (well away from) the route
    const side = new QuadBatch();
    const far = Math.round(26 * den) + 6;
    for (let i = 0, tries = 0; i < far && tries < 400; tries++) {
      const anchor = d.solids[(rnd() * d.solids.length) | 0], a = rnd() * TAU, dist = 17 + rnd() * 34;
      const x = anchor.x + Math.cos(a) * dist, z = anchor.z + Math.sin(a) * dist, y = anchor.y - 5 + rnd() * 12, w = 3.5 + rnd() * 6;
      if (d.solids.some((q) => Math.abs(q.x - x) < q.sx / 2 + w / 2 + 12 && Math.abs(q.z - z) < q.sz / 2 + w / 2 + 12)) continue;
      i++;
      I.add('cyl', id === 'meadow' ? 0x5fae3c : id === 'aqueduct' ? 0xb9b39d : id === 'foundry' ? 0x5c626c : 0xe6f4fb, { flat: true }, x, y - 0.5, z, w / 2, 0.5, w / 2, rnd() * 6);
      I.add('cone6', id === 'meadow' ? 0x8a5a3c : id === 'aqueduct' ? 0x8a866f : id === 'foundry' ? 0x3e434b : 0x7ba6c8, { flat: true }, x, y - 0.5, z, w / 2 * 0.96, -(w * 0.6 + 2), w / 2 * 0.96, rnd() * 6);
      tall(x + (rnd() - 0.5) * w * 0.3, y, z + (rnd() - 0.5) * w * 0.3, 0.8 + rnd() * 0.6);
      if (w > 6) tall(x + w * 0.25, y, z - w * 0.2, 0.6 + rnd() * 0.4);
    }
    void side;
    I.build(this.group, this.r.quality === 'high');
  }

  // ------------------------------------------------------------------ hazards
  private buildHazards() {
    const I = new InstanceBatch();
    for (const h of this.sim.hazards) {
      const s = h.spec;
      if (s.type === 'spikes') {
        const nx = Math.max(1, Math.round((s.maxX - s.minX) / 0.55)), nz = Math.max(1, Math.round((s.maxZ - s.minZ) / 0.55));
        I.add('box', 0x2c2f36, { metal: 0.4 }, (s.minX + s.maxX) / 2, s.y + 0.03, (s.minZ + s.maxZ) / 2, s.maxX - s.minX, 0.06, s.maxZ - s.minZ);
        for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) I.add('cone6', 0xd8dde6, { metal: 0.7, rough: 0.25 }, s.minX + (i + 0.5) * (s.maxX - s.minX) / nx, s.y, s.minZ + (j + 0.5) * (s.maxZ - s.minZ) / nz, 0.14, 0.5, 0.14);
      } else if (s.type === 'fire') {
        const g = grp(this.group, [s.x, s.y, s.z]);
        part(g, 'cyl', 0x2c2f36, { s: [0.55, 0.12, 0.55], metal: 0.5 });
        part(g, 'cyl', 0xff8a1a, { s: [0.32, 0.14, 0.32], em: 0xff5a00, emI: 1.5, shadow: false });
        const f = grp(g);
        part(f, 'cone', 0xff7a1a, { s: [0.7, 3.2, 0.7], basic: true, opacity: 0.75, shadow: false });
        part(f, 'cone', 0xffe14a, { s: [0.4, 2.3, 0.4], basic: true, add: true, shadow: false });
        this.hazards.push({ h, o: g, o2: f });
      } else if (s.type === 'saw') {
        const len = Math.hypot(s.dx, s.dz);
        I.add('box', 0x2c2f36, { metal: 0.5 }, s.x + s.dx / 2, s.y + 0.02, s.z + s.dz / 2, Math.abs(s.dx) + 0.3 || 0.2, 0.05, Math.abs(s.dz) + 0.3 || 0.2);
        void len;
        const g = grp(this.group, [s.x, s.y + 0.55, s.z]);
        const disc = grp(g); disc.rotation.x = Math.PI / 2; if (Math.abs(s.dz) > Math.abs(s.dx)) g.rotation.y = Math.PI / 2;
        part(disc, 'disc', 0xd8dde6, { s: [0.8, 0.7, 0.8], metal: 0.8, rough: 0.2 });
        for (let i = 0; i < 10; i++) part(disc, 'cone4', 0xd8dde6, { s: [0.16, 0.3, 0.05], p: [Math.cos(i * 0.628) * 0.78, 0, Math.sin(i * 0.628) * 0.78], r: [0, -i * 0.628, -Math.PI / 2], metal: 0.8, rough: 0.2 });
        part(disc, 'disc', 0xe8483a, { s: [0.3, 0.9, 0.3], em: 0x7a1a08 });
        this.hazards.push({ h, o: g, o2: disc });
      } else {
        const g = grp(this.group, [s.x, s.y, s.z]);
        const block = new THREE.Mesh(GEO.box(), this.tmat('hazard'));
        block.scale.set(s.sx * 0.96, 2.4, s.sz * 0.96); block.castShadow = true; g.add(block);
        part(g, 'cyl', 0x4a4f58, { s: [0.25, 12, 0.25], p: [0, 5, 0], metal: 0.6 });
        this.hazards.push({ h, o: g, o2: block });
      }
    }
    for (const w of this.sim.winds) if (w.fy > 0) {
      const m = new THREE.Mesh(GEO.cyl(), mat(0xffffff, { basic: true, opacity: 0.1, double: true }));
      m.scale.set((w.maxX - w.minX) / 2, w.maxY - w.minY, (w.maxZ - w.minZ) / 2); m.position.set((w.minX + w.maxX) / 2, w.minY, (w.minZ + w.maxZ) / 2);
      this.group.add(m);
    }
    I.build(this.group, true);
  }

  // ------------------------------------------------------------------ pickups + markers
  private buildPickups() {
    const acc = this.theme.accent;
    this.emberList = this.sim.pickups.filter((p) => p.spec.type === 'ember');
    this.embers = new THREE.InstancedMesh(GEO.oct(), mat(0xffb030, { em: 0xff7a10, emI: 1.6, rough: 0.3 }), Math.max(1, this.emberList.length));
    this.embers.frustumCulled = false;
    this.group.add(this.embers);
    for (const p of this.sim.pickups) {
      const s = p.spec;
      if (s.type === 'ember') continue;
      const g = grp(this.group, [p.x, p.y, p.z]);
      if (s.type === 'relic') {
        part(g, 'oct', 0xffe14a, { s: [0.34, 0.5, 0.34], em: 0xffa010, emI: 1.2, metal: 0.6, rough: 0.2 });
        part(g, 'ring', 0xfff6c0, { s: 0.6, basic: true, add: true }); part(g, 'ring', 0xfff6c0, { s: 0.6, basic: true, add: true, r: [Math.PI / 2, 0, 0] });
      } else if (s.type === 'heart') {
        for (const sx of [-1, 1]) part(g, 'sphere', 0xff4a6a, { s: 0.2, p: [0.13 * sx, 0.1, 0], em: 0xa01030, emI: 0.8 });
        part(g, 'cone', 0xff4a6a, { s: [0.3, 0.42, 0.2], p: [0, 0.06, 0], r: [Math.PI, 0, 0], em: 0xa01030, emI: 0.8 });
      } else if (s.type === 'power') {
        const c = s.power === 'shield' ? 0x58b8ff : s.power === 'magnet' ? 0xd86aff : 0xffe14a;
        part(g, 'sphere', c, { s: 0.3, em: c, emI: 0.9, rough: 0.2 });
        part(g, 'sphere', 0xffffff, { s: 0.42, basic: true, opacity: 0.22, shadow: false });
        if (s.power === 'shield') part(g, 'dome', 0xffffff, { s: [0.2, 0.26, 0.08], p: [0, -0.08, -0.26], basic: true, shadow: false });
        else if (s.power === 'magnet') part(g, 'torus', 0xffffff, { s: 0.16, p: [0, 0, -0.26], basic: true, shadow: false });
        else part(g, 'cone4', 0xffffff, { s: [0.12, 0.34, 0.04], p: [0, -0.16, -0.28], basic: true, shadow: false });
        part(g, 'ring', c, { s: 0.55, basic: true, add: true });
      } else {
        for (let i = 0; i < 4; i++) part(g, 'cone6', 0xa8e4ff, { s: [0.22 - i * 0.03, 1.2 - i * 0.22, 0.22 - i * 0.03], p: [Math.cos(i * 1.9) * 0.3 * Math.min(1, i), 0, Math.sin(i * 1.9) * 0.3 * Math.min(1, i)], r: [Math.sin(i * 1.9) * 0.3 * Math.min(1, i), 0, -Math.cos(i * 1.9) * 0.3 * Math.min(1, i)], em: 0x2a8ac8, emI: 0.9, rough: 0.1, opacity: 0.88 });
        part(g, 'sphere', 0xffb030, { s: 0.12, p: [0, 0.5, 0], em: 0xff7a10, emI: 2.5, shadow: false });
      }
      void acc;
      this.items.set(p, g);
    }
  }

  private brazier(parent: THREE.Object3D, s: number) {
    const g = grp(parent);
    part(g, 'cyl', 0x6a6458, { s: [0.2 * s, 1.1 * s, 0.2 * s], flat: true });
    part(g, 'cyl', 0x8a8478, { s: [0.5 * s, 0.14 * s, 0.5 * s], flat: true });
    part(g, 'dome', 0x4a4038, { s: [0.52 * s, 0.4 * s, 0.52 * s], p: [0, 1.45 * s, 0], r: [Math.PI, 0, 0], metal: 0.5, double: true });
    const f = grp(g, [0, 1.4 * s, 0]);
    part(f, 'cone', 0xff8a1a, { s: [0.4 * s, 1.1 * s, 0.4 * s], basic: true, opacity: 0.85, shadow: false });
    part(f, 'cone', 0xffe98a, { s: [0.22 * s, 0.7 * s, 0.22 * s], basic: true, add: true, shadow: false });
    f.visible = false;
    return { g, f };
  }

  private buildMarkers() {
    for (const c of this.sim.checkpoints) {
      const { g, f } = this.brazier(this.group, 1);
      g.position.set(c.spec.x, c.spec.y, c.spec.z);
      part(g, 'ring', this.theme.accent, { s: 1.5, p: [0, 0.06, 0], basic: true, add: true });
      this.cps.push({ g, flame: f, lit: false });
    }
    const gl = this.sim.data.goal;
    this.goal = grp(this.group, [gl.x, gl.y, gl.z]);
    part(this.goal, 'cyl', 0x8a8478, { s: [1.6, 0.35, 1.6], flat: true });
    part(this.goal, 'cyl', 0x9a968a, { s: [1.1, 0.7, 1.1], flat: true });
    const b = this.brazier(this.goal, 2.4);
    b.g.position.y = 0.7;
    this.goalFlame = b.f;
    part(this.goal, 'ring', 0xffe14a, { s: 1.9, p: [0, 0.4, 0], basic: true, add: true });
    this.goalLock = part(this.goal, 'cone6', 0xa8e4ff, { s: [1.5, 5.2, 1.5], p: [0, 0.6, 0], rough: 0.1, opacity: 0.55, em: 0x2a8ac8, emI: 0.5, shadow: false });
    this.goal.visible = this.sim.goalOpen;
  }

  private addEnemy(e: any) { const v = new EnemyView(e); this.enemies.set(e, v); this.group.add(v.root); }

  // ------------------------------------------------------------------ events -> effects
  private bind() {
    const ev = this.sim.ev, P = this.particles, acc = this.theme.accent;
    const dust = this.sim.data.theme === 'summit' ? 0xffffff : this.sim.data.theme === 'foundry' ? 0x8a8078 : 0xe8dcc0;
    ev.on('jump', (x, y, z, n) => P.burst(x, y + 0.1, z, n === 2 ? { n: 14, color: 0xffc23a, color2: 0xfff6c0, speed: 2.5, life: 0.45, size: 0.3, spread: 0.6, up: -1 } : { n: 6, color: dust, speed: 1.6, life: 0.35, size: 0.3, spread: 0.3 }));
    ev.on('land', (x, y, z) => P.burst(x, y + 0.05, z, { n: 9, color: dust, speed: 2.4, life: 0.4, size: 0.34, spread: 0.3 }));
    ev.on('step', (x, y, z) => P.burst(x, y + 0.05, z, { n: 2, color: dust, speed: 0.8, life: 0.3, size: 0.22, spread: 0.4 }));
    ev.on('dash', (x, y, z) => P.burst(x, y + 0.5, z, { n: 16, color: 0xff8a1a, color2: 0xffe98a, speed: 2.2, life: 0.4, size: 0.4 }));
    ev.on('whip', (x, y, z) => { for (let i = 0; i < 18; i++) { const a = (i / 18) * TAU; P.one(x + Math.cos(a) * 1.3, y + 0.55, z + Math.sin(a) * 1.3, Math.cos(a) * 3.5, 0.4, Math.sin(a) * 3.5, this.col.setHex(i % 2 ? 0xff8a1a : 0xffe98a), 0.32, 0.42, 0, 3); } });
    ev.on('slamLand', (x, y, z) => { this.shake = 0.45; for (let i = 0; i < 30; i++) { const a = (i / 30) * TAU; P.one(x, y + 0.15, z, Math.cos(a) * 9, 0.6, Math.sin(a) * 9, this.col.setHex(i % 3 ? 0xff8a1a : 0xfff6c0), 0.4, 0.55, 0, 4); } P.burst(x, y + 0.1, z, { n: 14, color: dust, speed: 4, life: 0.6, size: 0.5, spread: 0.5, up: 2, gravity: 6 }); });
    ev.on('playerHurt', (x, y, z) => { this.shake = 0.35; P.burst(x, y + 0.6, z, { n: 16, color: 0xff4a4a, color2: 0xffffff, speed: 4, life: 0.5, size: 0.36 }); });
    ev.on('playerDied', (x, y, z) => P.burst(x, y + 0.6, z, { n: 40, color: 0xff8a1a, color2: 0x4a4a4a, speed: 5, life: 0.9, size: 0.45, up: 2, gravity: 4 }));
    ev.on('shieldBreak', (x, y, z) => P.burst(x, y + 0.6, z, { n: 26, color: 0x7fd8ff, color2: 0xffffff, speed: 6, life: 0.5, size: 0.36 }));
    ev.on('respawn', (x, y, z) => P.burst(x, y + 0.6, z, { n: 26, color: 0xffc23a, color2: 0xffffff, speed: 3, life: 0.7, size: 0.4, up: 2 }));
    ev.on('pickup', (p: Pickup, x, y, z) => {
      const t = p.spec.type;
      P.burst(x, y, z, t === 'ember' ? { n: 6, color: 0xffb030, color2: 0xfff6c0, speed: 2, life: 0.35, size: 0.26 } : { n: 30, color: t === 'heart' ? 0xff4a6a : t === 'relic' ? 0xffe14a : acc, color2: 0xffffff, speed: 5, life: 0.7, size: 0.4 });
      const o = this.items.get(p); if (o) o.visible = false;
    });
    ev.on('crystalBreak', (p: Pickup, x, y, z) => { P.burst(x, y + 0.5, z, { n: 26, color: 0xa8e4ff, color2: 0xffffff, speed: 5, life: 0.6, size: 0.36, up: 2, gravity: 9 }); P.burst(x, y + 0.6, z, { n: 8, color: 0xffb030, speed: 3, life: 0.5, size: 0.34, up: 3 }); const o = this.items.get(p); if (o) o.visible = false; });
    ev.on('checkpoint', (_c, x, y, z) => P.burst(x, y + 1.5, z, { n: 40, color: 0xff8a1a, color2: 0xffe98a, speed: 4.5, life: 0.8, size: 0.45, up: 3 }));
    ev.on('goal', (x, y, z) => { for (let i = 0; i < 4; i++) P.burst(x, y + 3 + i, z, { n: 40, color: 0xffc23a, color2: 0xffffff, speed: 7, life: 1.4, size: 0.5, up: 4, gravity: 3 }); });
    ev.on('enemyDie', (x, y, z) => P.burst(x, y + 0.4, z, { n: 22, color: 0xbfe9ff, color2: 0xffffff, speed: 4.5, life: 0.55, size: 0.42, up: 1.5, gravity: 6 }));
    ev.on('enemyHit', (x, y, z) => P.burst(x, y + 0.5, z, { n: 10, color: 0xffffff, speed: 3.5, life: 0.3, size: 0.32 }));
    ev.on('stomp', (x, y, z) => P.burst(x, y, z, { n: 10, color: 0xfff6c0, speed: 3.5, life: 0.3, size: 0.32, spread: 0.3 }));
    ev.on('clang', (x, y, z) => P.burst(x, y, z, { n: 12, color: 0xfff6c0, color2: 0xffffff, speed: 6, life: 0.25, size: 0.26 }));
    ev.on('deflect', (x, y, z) => P.burst(x, y, z, { n: 10, color: acc, color2: 0xffffff, speed: 4, life: 0.3, size: 0.3 }));
    ev.on('enemyBonk', (x, y, z) => { P.burst(x, y + 0.8, z, { n: 12, color: 0xfff27a, speed: 3, life: 0.5, size: 0.3 }); });
    ev.on('enemyAlert', (x, y, z, type) => P.burst(x, y + (type === 'bat' ? 0.9 : 1.5), z, { n: 5, color: 0xff5a3a, speed: 1, life: 0.4, size: 0.34, up: 1.5 }));
    ev.on('enemyShoot', (x, y, z) => P.burst(x, y, z, { n: 8, color: acc, speed: 2.5, life: 0.3, size: 0.3 }));
    ev.on('enemySpawn', (e) => { this.addEnemy(e); P.burst(e.x, e.y + 0.5, e.z, { n: 20, color: 0xbfe9ff, speed: 3, life: 0.6, size: 0.4, up: 2 }); });
    ev.on('enemyRemoved', (e) => { const v = this.enemies.get(e); if (v) { this.group.remove(v.root); this.enemies.delete(e); } });
    ev.on('bouncePad', (x, _y, z) => { const p = this.pads.find((q) => Math.abs(q.s.x - x) < q.s.sx && Math.abs(q.s.z - z) < q.s.sz); if (p) p.t = 0; P.burst(x, _y, z, { n: 12, color: acc, color2: 0xffffff, speed: 3, life: 0.4, size: 0.34, up: 3 }); });
    ev.on('crumbleFall', (c: Crumble) => { const s = c.solid; P.burst((s.minX + s.maxX) / 2, s.maxY, (s.minZ + s.maxZ) / 2, { n: 14, color: 0xb7a58a, speed: 2.5, life: 0.6, size: 0.4, gravity: 9 }); });
    ev.on('crusherHit', (x, y, z) => { P.burst(x, y + 0.1, z, { n: 14, color: dust, speed: 5, life: 0.4, size: 0.4, spread: 0.2 }); const b = this.sim.player.body; if (Math.hypot(b.x - x, b.z - z) < 12) this.shake = Math.max(this.shake, 0.18); });
    ev.on('bossSlam', (x, y, z) => { this.shake = 0.6; P.burst(x, y + 0.2, z, { n: 40, color: dust, color2: acc, speed: 8, life: 0.7, size: 0.6, spread: 0.3, up: 2, gravity: 6 }); });
    ev.on('rainHit', (x, y, z) => { P.burst(x, y + 0.2, z, { n: 14, color: acc, color2: 0xffffff, speed: 5, life: 0.45, size: 0.4, up: 2, gravity: 8 }); });
    ev.on('bossHit', (x, y, z) => { this.shake = 0.5; P.burst(x, y + 2, z, { n: 50, color: 0xffe14a, color2: 0xffffff, speed: 9, life: 0.7, size: 0.5 }); });
    ev.on('bossTeleport', (x, y, z) => P.burst(x, y + 2, z, { n: 40, color: acc, color2: 0xffffff, speed: 5, life: 0.6, size: 0.5 }));
    ev.on('bossPhase', (x, y, z) => { this.shake = 0.8; P.burst(x, y + 2, z, { n: 70, color: 0xff5a3a, color2: acc, speed: 10, life: 0.9, size: 0.6 }); });
    ev.on('bossDying', () => { this.shake = 1; });
    ev.on('bossDefeated', (x, y, z) => { this.shake = 1; for (let i = 0; i < 3; i++) P.burst(x, y + 1 + i, z, { n: 60, color: 0xffe14a, color2: 0xffffff, speed: 10, life: 1.4, size: 0.6, up: 3, gravity: 4 }); });
  }

  // ------------------------------------------------------------------ per-frame
  update(dt: number, px: number, py: number, pz: number) {
    const sim = this.sim, P = this.particles, pl = sim.player, t = (this.time += dt);
    this.player.update(pl, dt, px, py, pz);
    if (this.shake > 0) this.shake = Math.max(0, this.shake - dt * 1.8);
    // flame trail from the tail while attacking / dashing
    if (pl.whipT > 0 || pl.dashT > 0 || pl.slamming) { const tp = this.player.tailTip; P.one(tp.x, tp.y, tp.z, (Math.random() - 0.5), 1, (Math.random() - 0.5), this.col.setHex(Math.random() > 0.5 ? 0xff8a1a : 0xffe98a), 0.35, 0.5); }
    else if (Math.random() < dt * 14) { const tp = this.player.tailTip; P.one(tp.x, tp.y, tp.z, 0, 0.9, 0, this.col.setHex(0xffb030), 0.4, 0.22); }
    if (pl.swiftT > 0 && pl.speed > 2 && Math.random() < dt * 30) P.one(px, py + 0.3, pz, 0, 0.5, 0, this.col.setHex(0xffe14a), 0.4, 0.3);
    if (pl.magnetT > 0 && Math.random() < dt * 14) { const a = Math.random() * TAU; P.one(px + Math.cos(a) * 1.2, py + 0.6, pz + Math.sin(a) * 1.2, -Math.cos(a) * 2, 0, -Math.sin(a) * 2, this.col.setHex(0xd86aff), 0.5, 0.26); }

    // blob shadow keeps jumps readable
    const gy = sim.phys.groundBelow(px, py + 0.2, pz);
    this.blob.visible = gy > -1e6 && !pl.dead;
    if (this.blob.visible) { const k = Math.max(0.25, 1 - (py - gy) * 0.09); this.blob.position.set(px, gy + 0.03, pz); this.blob.scale.set(0.5 * k, 0.1, 0.5 * k); }

    // moving / crumbling platforms, pads, conveyors
    for (let i = 0; i < sim.movers.length; i++) { const s = sim.movers[i].solid, m = this.movers[i]; m.position.set((s.minX + s.maxX) / 2, (s.minY + s.maxY) / 2, (s.minZ + s.maxZ) / 2); }
    for (const [c, m] of this.crumbles) {
      const y0 = m.userData.y as number;
      if (c.state === 0) { m.visible = true; m.position.y = y0; m.rotation.z = 0; const k = Math.min(1, m.scale.y / c.solid.maxY || 1); void k; }
      else if (c.state === 1) { m.rotation.z = Math.sin(t * 60) * 0.03; m.position.y = y0 + Math.sin(t * 47) * 0.03; }
      else { m.position.y = y0 - c.t * c.t * 16; m.visible = c.t < 1.2; }
    }
    for (const p of this.pads) { p.t = Math.min(1, p.t + dt * 4); p.g.scale.y = 1 - Math.sin(p.t * Math.PI) * 0.45 * (1 - p.t) * 2; }
    if (this.convTex) this.convTex.offset.y -= dt * 1.3;

    // hazards
    for (const { h, o, o2 } of this.hazards) {
      const s = h.spec;
      if (s.type === 'fire') {
        o2!.visible = h.on; if (h.on) o2!.scale.set(1 + Math.sin(t * 40) * 0.1, h.k * (1 + Math.sin(t * 31) * 0.08), 1 + Math.cos(t * 37) * 0.1);
        if (h.warn && Math.random() < dt * 40) P.one(s.x, s.y + 0.2, s.z, (Math.random() - 0.5) * 1.5, 2 + Math.random() * 2, (Math.random() - 0.5) * 1.5, this.col.setHex(0xffb030), 0.35, 0.24, 4);
        if (h.on && Math.random() < dt * 30) P.one(s.x, s.y + 2.6, s.z, (Math.random() - 0.5), 2, (Math.random() - 0.5), this.col.setHex(0x4a4a4a), 0.6, 0.5);
      } else if (s.type === 'saw') { o.position.x = h.x; o.position.z = h.z; o2!.rotation.z = t * 14; if (Math.random() < dt * 12) P.one(h.x, s.y + 0.1, h.z, (Math.random() - 0.5) * 3, 2.5, (Math.random() - 0.5) * 3, this.col.setHex(0xffe98a), 0.25, 0.16, 9); }
      else if (s.type === 'crusher') { o2!.position.y = (1 - h.k) * 3.6 + 1.2 + (h.warn ? Math.sin(t * 70) * 0.05 : 0); }
    }
    // wind streaks
    for (const w of sim.winds) {
      if (Math.abs((w.minX + w.maxX) / 2 - px) > 30 || Math.abs((w.minZ + w.maxZ) / 2 - pz) > 30) continue;
      const on = w.period <= 0 || (sim.time % w.period) < w.period * 0.6;
      if (on && Math.random() < dt * (w.fy > 0 ? 26 : 34)) {
        const x = w.minX + Math.random() * (w.maxX - w.minX), z = w.minZ + Math.random() * (w.maxZ - w.minZ);
        if (w.fy > 0) P.one(x, w.minY + 4 + Math.random() * 3, z, 0, 8, 0, this.col.setHex(0xffffff), 0.9, 0.22);
        else P.one(x - w.fx * 0.4, w.minY + 0.6 + Math.random() * 2.2, z - w.fz * 0.4, w.fx * 2.2, 0, w.fz * 2.2, this.col.setHex(0xffffff), 0.6, 0.2);
      }
    }
    // embers (instanced)
    for (let i = 0; i < this.emberList.length; i++) {
      const e = this.emberList[i];
      if (e.taken) tmpS.setScalar(0); else tmpS.set(0.2, 0.3, 0.2);
      tmpV.set(e.x, e.y + Math.sin(t * 3 + i) * 0.1, e.z); tmpQ.setFromEuler(tmpE.set(0, t * 2.5 + i, 0));
      this.embers.setMatrixAt(i, tmpM.compose(tmpV, tmpQ, tmpS));
    }
    this.embers.instanceMatrix.needsUpdate = true;
    for (const [p, o] of this.items) {
      if (p.taken) continue;
      if (p.spec.type !== 'crystal') { o.rotation.y = t * 1.8; o.position.y = p.y + Math.sin(t * 2.4 + p.x) * 0.12; }
      if (p.spec.type === 'relic' && Math.random() < dt * 8) P.one(p.x + (Math.random() - 0.5), p.y + (Math.random() - 0.5), p.z + (Math.random() - 0.5), 0, 0.6, 0, this.col.setHex(0xffe98a), 0.7, 0.2);
    }
    // checkpoints + goal
    sim.checkpoints.forEach((c, i) => {
      const v = this.cps[i]; v.flame.visible = c.lit;
      if (c.lit) { v.flame.scale.set(1 + Math.sin(t * 20 + i) * 0.12, 1 + Math.sin(t * 27 + i) * 0.15, 1 + Math.cos(t * 23) * 0.12); if (Math.random() < dt * 10) P.one(c.spec.x, c.spec.y + 2.2, c.spec.z, (Math.random() - 0.5) * 0.6, 1.8, (Math.random() - 0.5) * 0.6, this.col.setHex(0xffb030), 0.7, 0.22); }
    });
    this.goal.visible = sim.goalOpen || !!sim.boss;
    if (sim.boss) { this.goal.visible = sim.goalOpen; }
    this.goalLock.visible = false;
    this.goalFlame.visible = sim.finished;
    if (sim.finished) { this.goalFlame.scale.set(1 + Math.sin(t * 20) * 0.12, 1.2 + Math.sin(t * 27) * 0.2, 1 + Math.cos(t * 23) * 0.12); if (Math.random() < dt * 30) P.one(sim.data.goal.x, sim.data.goal.y + 5, sim.data.goal.z, (Math.random() - 0.5) * 3, 4, (Math.random() - 0.5) * 3, this.col.setHex(0xffc23a), 1.2, 0.35, 2); }
    else if (sim.goalOpen && Math.random() < dt * 10) { const a = Math.random() * TAU; P.one(sim.data.goal.x + Math.cos(a) * 1.8, sim.data.goal.y + 0.3, sim.data.goal.z + Math.sin(a) * 1.8, 0, 2.2, 0, this.col.setHex(0xffe14a), 1, 0.26); }

    // enemies (hidden when far away), boss, projectiles
    const R = 60 * 60;
    for (const [e, v] of this.enemies as Map<any, EnemyView>) {
      const near = (e.x - px) ** 2 + (e.z - pz) ** 2 < R;
      v.root.visible = near;
      if (near) v.update(dt);
    }
    this.boss?.update(dt);
    const b = sim.boss;
    if (b && b.state === 'tired' && Math.random() < dt * 20) P.one(b.x + (Math.random() - 0.5) * 3, b.y + 3.5 + Math.random(), b.z + (Math.random() - 0.5) * 3, 0, 1, 0, this.col.setHex(0xfff27a), 0.6, 0.3);
    if (b && b.state === 'dying' && Math.random() < dt * 60) P.burst(b.x + (Math.random() - 0.5) * 3, b.y + Math.random() * 3.5, b.z + (Math.random() - 0.5) * 3, { n: 5, color: this.theme.accent, color2: 0xffffff, speed: 4, life: 0.5, size: 0.4 });
    for (let i = 0; i < sim.projectiles.length; i++) {
      const p = sim.projectiles[i];
      tmpS.setScalar(p.active ? 0.3 + Math.sin(t * 30 + i) * 0.04 : 0); tmpV.set(p.x, p.y, p.z); tmpQ.identity();
      this.shots.setMatrixAt(i, tmpM.compose(tmpV, tmpQ, tmpS));
      if (p.active && Math.random() < dt * 30) P.one(p.x, p.y, p.z, 0, 0, 0, this.col.setHex(this.theme.accent), 0.3, 0.3);
    }
    this.shots.instanceMatrix.needsUpdate = true;

    // ambient motes drifting around the player
    this.moteAcc += dt * 18 * this.r.density;
    while (this.moteAcc > 1) {
      this.moteAcc--;
      const m = this.theme.moteMode, a = Math.random() * TAU, d = 4 + Math.random() * 22;
      P.one(px + Math.cos(a) * d, py + (m === 'fall' ? 6 + Math.random() * 6 : -2 + Math.random() * 8), pz + Math.sin(a) * d, (Math.random() - 0.5) * (m === 'fall' ? 2 : 0.6), m === 'rise' ? 1.2 : m === 'fall' ? -2.2 : 0.15, (Math.random() - 0.5) * 0.6, this.col.setHex(this.theme.motes), 3.5, m === 'fall' ? 0.16 : 0.13);
    }
    P.update(dt);
  }

  /** Free everything this level created on the GPU (prevents leaks across restarts). */
  dispose() {
    this.sim.ev.clear();
    this.group.traverse((o) => { const im = o as THREE.InstancedMesh; if (im.isInstancedMesh) im.dispose(); });
    for (const o of this.owned) o.dispose();
    this.particles.dispose();
    this.group.removeFromParent();
  }
}
