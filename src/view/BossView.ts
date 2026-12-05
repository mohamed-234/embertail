/** Models, animation and attack visuals (shockwave rings, falling shards, sweep beam) for the four bosses. */
import * as THREE from 'three';
import { damp } from '../core/math';
import type { Boss } from '../sim/Boss';
import type { BossKind } from '../sim/types';
import { GEO, grp, mat, part, setFlash } from './build';

interface Rig { body: THREE.Group; head: THREE.Object3D; armL: THREE.Object3D; armR: THREE.Object3D; extra: THREE.Object3D[]; glow: number }

function eyes(parent: THREE.Object3D, y: number, z: number, gap: number, size: number, color: number) {
  for (const sx of [-1, 1]) part(parent, 'sphere', color, { s: [size, size * 0.7, size * 0.5], p: [gap * sx, y, z], em: color, emI: 2, shadow: false });
}

const BUILD: Record<BossKind, (root: THREE.Group) => Rig> = {
  golem: (root) => {
    const body = grp(root, [0, 1.5, 0]);
    part(body, 'rock', 0x7a7468, { s: [1.5, 1.4, 1.3], flat: true });
    part(body, 'dome', 0x5fae3c, { s: [1.45, 0.8, 1.25], p: [0, 0.7, 0.1], flat: true });
    for (let i = 0; i < 6; i++) part(body, 'sphere', 0xffd34d, { s: 0.09, p: [Math.cos(i) * 1.1, 1.05 + Math.sin(i * 3) * 0.15, Math.sin(i) * 0.9], shadow: false });
    const head = grp(body, [0, 1.25, -0.5]);
    part(head, 'rock', 0x8a8478, { s: [0.6, 0.5, 0.55], flat: true });
    eyes(head, 0.05, -0.45, 0.22, 0.12, 0xffe14a);
    const arm = (sx: number) => { const g = grp(body, [1.5 * sx, 0.5, -0.1]); part(g, 'rock', 0x6a6458, { s: [0.5, 0.9, 0.5], p: [0, -0.7, 0], flat: true }); part(g, 'rock', 0x8a8478, { s: 0.7, p: [0, -1.6, 0], flat: true }); return g; };
    const legs = [part(root, 'rock', 0x6a6458, { s: [0.6, 0.6, 0.7], p: [-0.7, 0.4, 0], flat: true }), part(root, 'rock', 0x6a6458, { s: [0.6, 0.6, 0.7], p: [0.7, 0.4, 0], flat: true })];
    return { body, head, armL: arm(-1), armR: arm(1), extra: legs, glow: 0xffe14a };
  },
  serpent: (root) => {
    const body = grp(root, [0, 0, 0]);
    const segs: THREE.Object3D[] = [];
    for (let i = 0; i < 9; i++) { const s = 1.0 - i * 0.07; const m = part(body, 'sphere', i % 2 ? 0x2f9aa8 : 0x1f6a88, { s: [s, s * 0.9, s], p: [0, 0.6 + i * 0.36, 0], rough: 0.3 }); part(m, 'cone4', 0x7fe0d8, { s: [0.12, 0.6, 0.5], p: [0, 0.6, 0.5], r: [0.6, 0, 0], shadow: false }); segs.push(m); }
    const head = grp(body, [0, 3.9, -0.3]);
    part(head, 'sphere', 0x2fb0b8, { s: [0.75, 0.6, 1.0], rough: 0.3 });
    part(head, 'sphere', 0xdff8f0, { s: [0.6, 0.3, 0.8], p: [0, -0.25, -0.15] });
    eyes(head, 0.2, -0.75, 0.36, 0.16, 0xfff27a);
    const finL = part(head, 'cone4', 0x7fe0d8, { s: [0.5, 1.0, 0.08], p: [-0.6, 0.2, 0.2], r: [0, 0, 1.2] }), finR = part(head, 'cone4', 0x7fe0d8, { s: [0.5, 1.0, 0.08], p: [0.6, 0.2, 0.2], r: [0, 0, -1.2] });
    for (const sx of [-1, 1]) part(head, 'cone6', 0xffffff, { s: [0.07, 0.3, 0.07], p: [0.25 * sx, -0.3, -0.8], r: [Math.PI, 0, 0] });
    return { body, head, armL: finL, armR: finR, extra: segs, glow: 0x7fffe8 };
  },
  colossus: (root) => {
    const body = grp(root, [0, 1.3, 0]);
    part(body, 'cyl', 0x5a606c, { s: [1.3, 2.0, 1.2], p: [0, -0.6, 0], metal: 0.6, rough: 0.45 });
    part(body, 'dome', 0x7a8290, { s: [1.3, 0.7, 1.2], p: [0, 1.4, 0], metal: 0.6, rough: 0.4 });
    const grill = part(body, 'box', 0xff8a1a, { s: [1.3, 0.8, 0.2], p: [0, 0.2, -1.12], em: 0xff5a00, emI: 2.2, shadow: false });
    for (let i = 0; i < 4; i++) part(body, 'box', 0x2a2e36, { s: [0.1, 0.85, 0.26], p: [-0.45 + i * 0.3, 0.2, -1.14] });
    const head = grp(body, [0, 1.5, -0.7]);
    part(head, 'box', 0x3a3e48, { s: [1.3, 0.34, 0.5], metal: 0.5 });
    eyes(head, 0, -0.27, 0.3, 0.14, 0xffb020);
    for (const sx of [-1, 1]) { part(body, 'cyl', 0x3a3e48, { s: [0.26, 1.0, 0.26], p: [0.8 * sx, 1.5, 0.5], metal: 0.5 }); part(body, 'cyl', 0xff8a1a, { s: [0.2, 0.06, 0.2], p: [0.8 * sx, 2.5, 0.5], em: 0xff5a00, emI: 2, shadow: false }); }
    const arm = (sx: number) => { const g = grp(body, [1.5 * sx, 0.9, 0]); part(g, 'sphere', 0xc8862a, { s: 0.42, metal: 0.5 }); part(g, 'cyl', 0x8a94a8, { s: [0.2, 1.1, 0.2], p: [0, -1.2, 0], metal: 0.7, rough: 0.3 }); part(g, 'box', 0x3a3e48, { s: [0.7, 0.6, 0.7], p: [0, -1.5, 0], metal: 0.5 }); return g; };
    const treads = [part(root, 'box', 0x23262c, { s: [0.7, 0.7, 2.3], p: [-1.0, 0.35, 0] }), part(root, 'box', 0x23262c, { s: [0.7, 0.7, 2.3], p: [1.0, 0.35, 0] }), grill];
    return { body, head, armL: arm(-1), armR: arm(1), extra: treads, glow: 0xffa030 };
  },
  warden: (root) => {
    const body = grp(root, [0, 1.2, 0]);
    part(body, 'cone', 0x3a4a8c, { s: [1.4, 3.0, 1.4], p: [0, -0.9, 0], rough: 0.6 });
    part(body, 'cone', 0xbfe6ff, { s: [1.5, 0.9, 1.5], p: [0, -1.0, 0], rough: 0.2, opacity: 0.7 });
    part(body, 'sphere', 0x2a3a70, { s: [0.9, 0.5, 0.8], p: [0, 1.1, 0] });
    const head = grp(body, [0, 1.75, -0.1]);
    part(head, 'sphere', 0x1a2040, { s: [0.55, 0.6, 0.55] });
    part(head, 'dome', 0x3a4a8c, { s: [0.66, 0.7, 0.68], p: [0, -0.05, 0.08] });
    eyes(head, 0.02, -0.5, 0.2, 0.11, 0x8ff0ff);
    for (let i = 0; i < 7; i++) { const a = (i / 7) * Math.PI - Math.PI / 2; part(head, 'cone6', 0xdff6ff, { s: [0.09, 0.5 + (i % 2) * 0.25, 0.09], p: [Math.sin(a) * 0.5, 0.5, Math.cos(a) * 0.3 - 0.1], r: [0, 0, -Math.sin(a) * 0.5], rough: 0.1, em: 0x4aa8d8, emI: 0.6 }); }
    const armL = grp(body, [-1.0, 0.9, 0]); part(armL, 'limb', 0x3a4a8c, { s: [0.2, 1.2, 0.2] }); part(armL, 'sphere', 0xbfe6ff, { s: 0.22, p: [0, -1.3, 0] });
    const armR = grp(body, [1.0, 0.9, 0]); part(armR, 'limb', 0x3a4a8c, { s: [0.2, 1.2, 0.2] });
    const staff = grp(armR, [0, -1.25, 0]);
    part(staff, 'cyl', 0xdff6ff, { s: [0.07, 3.2, 0.07], p: [0, -1.2, -0.2], rough: 0.2 });
    const orb = part(staff, 'oct', 0x8ff0ff, { s: 0.36, p: [0, 2.3, -0.2], em: 0x4ad0ff, emI: 2.5, shadow: false });
    return { body, head, armL, armR, extra: [orb], glow: 0x8ff0ff };
  },
};

export class BossView {
  root = new THREE.Group();
  fx = new THREE.Group(); // world-space attack visuals
  private rig: Rig;
  private rings: THREE.Mesh[] = []; private marks: THREE.Mesh[] = []; private shards: THREE.Mesh[] = [];
  private beam: THREE.Mesh; private halo: THREE.Mesh; private stars: THREE.Group;
  private t = 0;

  constructor(public boss: Boss) {
    this.rig = BUILD[boss.spec.kind](this.root);
    const glow = this.rig.glow;
    for (let i = 0; i < boss.rings.length; i++) { const m = new THREE.Mesh(GEO.ring(), mat(glow, { basic: true, add: true })); m.visible = false; this.fx.add(m); this.rings.push(m); }
    for (let i = 0; i < boss.rain.length; i++) {
      const m = new THREE.Mesh(GEO.disc(), mat(0xff4a3a, { basic: true, opacity: 0.45 })); m.visible = false; this.fx.add(m); this.marks.push(m);
      const s = new THREE.Mesh(GEO.cone6(), mat(glow, { em: glow, emI: 1.5 })); s.visible = false; this.fx.add(s); this.shards.push(s);
    }
    this.beam = new THREE.Mesh(GEO.box(), mat(glow, { basic: true, add: true })); this.beam.visible = false; this.fx.add(this.beam);
    this.halo = part(this.root, 'ring', 0xffffff, { basic: true, add: true, s: 2.6, p: [0, 0.15, 0], shadow: false });
    this.stars = grp(this.root, [0, 4.4, 0]);
    for (let i = 0; i < 4; i++) part(this.stars, 'oct', 0xfff27a, { s: 0.22, p: [Math.cos(i * 1.57) * 1.1, 0, Math.sin(i * 1.57) * 1.1], basic: true, shadow: false });
  }

  update(dt: number) {
    const b = this.boss, r = this.rig, kind = b.spec.kind;
    this.t += dt;
    const t = this.t, st = b.state;
    this.root.position.set(b.x, b.y, b.z);
    this.root.rotation.y = b.yaw;
    setFlash(this.root, b.flash > 0);
    const tele = st === 'telegraph', atk = st === 'attack', tired = st === 'tired';
    // generic pose
    let armUp = 0, lean = 0, bob = Math.sin(t * 2) * 0.06, scale = 1, shake = 0;
    if (st === 'sleep') { lean = 0.5; bob = 0; }
    if (st === 'intro') { armUp = 2.6 * Math.min(1, b.t); shake = 0.05; }
    if (tele) { armUp = b.attack === 'slam' || b.attack === 'rain' ? 2.8 : 1.2; shake = 0.04; lean = b.attack === 'charge' ? -0.35 : 0; }
    if (atk) { armUp = b.attack === 'slam' ? (b.t < 0.4 ? 2.8 : -0.4) : b.attack === 'sweep' ? 1.5 : 0.6; lean = b.attack === 'charge' ? 0.5 : b.attack === 'slam' && b.t > 0.4 ? 0.4 : 0; }
    if (tired) { lean = 0.55; armUp = -0.3; bob = Math.sin(t * 6) * 0.03; }
    if (st === 'hurt') { lean = -0.5; armUp = 1.5; }
    if (st === 'phase') { armUp = 2.9; shake = 0.1; scale = 1.1; }
    if (st === 'dying') { shake = 0.14; scale = Math.max(0.01, 1 - Math.max(0, b.t - 0.8) / 1.4); lean = 0.3; }
    if (st === 'dead') scale = 0.001;
    const base = kind === 'warden' ? 1.9 + Math.sin(t * 1.6) * 0.25 : kind === 'serpent' ? 0 : kind === 'golem' ? 1.5 : 1.3;
    r.body.position.set((Math.random() - 0.5) * shake, base + bob + (kind === 'golem' && atk && b.attack === 'slam' && b.t < 0.4 ? Math.sin(b.t / 0.4 * Math.PI) * 2 : 0), (Math.random() - 0.5) * shake);
    r.body.rotation.x = damp(r.body.rotation.x, -lean * (kind === 'serpent' ? 0.5 : 1), 8, dt);
    r.armL.rotation.x = damp(r.armL.rotation.x, -armUp, 10, dt); r.armR.rotation.x = damp(r.armR.rotation.x, -armUp, 10, dt);
    if (kind === 'serpent') {
      r.extra.forEach((s, i) => { s.position.x = Math.sin(t * 2.2 + i * 0.6) * (0.25 + i * 0.05); s.position.z = Math.cos(t * 1.7 + i * 0.5) * 0.2; });
      r.head.position.x = Math.sin(t * 2.2 + 5.4) * 0.7; r.head.position.y = 3.9 - (tired ? 1.6 : 0) + (tele ? 0.5 : 0);
      r.head.rotation.x = damp(r.head.rotation.x, tired ? 0.7 : tele ? -0.4 : 0, 8, dt);
    } else if (kind === 'colossus') { const g = r.extra[2] as THREE.Mesh; g.scale.y = 0.8 + Math.sin(t * 9) * 0.06; }
    else if (kind === 'warden') r.extra[0].rotation.y = t * 3;
    else if (kind === 'golem') { r.extra[0].position.z = Math.sin(t * 4) * (st === 'idle' ? 0.3 : 0); r.extra[1].position.z = -Math.sin(t * 4) * (st === 'idle' ? 0.3 : 0); }
    this.root.scale.setScalar(scale);
    this.halo.visible = tired; this.halo.scale.setScalar(2.6 + Math.sin(t * 8) * 0.2);
    this.stars.visible = tired; this.stars.rotation.y = t * 4;

    // attack visuals
    b.rings.forEach((q, i) => { const m = this.rings[i]; m.visible = q.active; if (q.active) { m.position.set(q.x, b.y + 0.3, q.z); m.scale.set(q.r, 5, q.r); } });
    b.rain.forEach((q, i) => {
      const m = this.marks[i], s = this.shards[i]; m.visible = s.visible = q.active;
      if (q.active) { m.position.set(q.x, b.y + 0.08, q.z); const k = 1 - Math.min(1, q.t / 1.2); m.scale.set(1.7 * (0.4 + k * 0.6), 0.3, 1.7 * (0.4 + k * 0.6)); s.position.set(q.x, b.y + 1.2 + q.t * 22, q.z); s.scale.set(0.5, -2.4, 0.5); }
    });
    this.beam.visible = b.sweepOn;
    if (b.sweepOn) {
      const two = b.phase >= 2, len = b.sweepLen * (two ? 2 : 1);
      this.beam.scale.set(0.5, 0.5, len);
      const off = two ? 0 : b.sweepLen / 2;
      this.beam.position.set(b.x + Math.sin(b.sweepAng) * off, b.y + 0.4, b.z + Math.cos(b.sweepAng) * off);
      this.beam.rotation.y = b.sweepAng;
    }
  }
}
