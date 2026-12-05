/** Models and procedural animation for the seven enemy types. */
import * as THREE from 'three';
import { damp } from '../core/math';
import type { Enemy } from '../sim/Enemy';
import type { EnemyType } from '../sim/types';
import { grp, part, setFlash } from './build';

const ICE = 0x8fd4f0, ICE_D = 0x4a8ec0, NAVY = 0x2a3a66, EYE = 0xfff27a, RED = 0xff5a3a, SNOW = 0xf2f8ff, STEEL = 0x8a94a8;

interface Rig { root: THREE.Group; body: THREE.Object3D; a?: THREE.Object3D; b?: THREE.Object3D; c?: THREE.Object3D; d?: THREE.Object3D }

function eyes(parent: THREE.Object3D, y: number, z: number, gap: number, size = 0.07, angry = true) {
  for (const sx of [-1, 1]) {
    part(parent, 'sphere', EYE, { s: [size, size * 1.2, size * 0.6], p: [gap * sx, y, z], em: EYE, emI: 0.8, shadow: false });
    part(parent, 'sphere', 0x14141c, { s: size * 0.5, p: [gap * sx, y, z - size * 0.45], shadow: false });
    if (angry) part(parent, 'box', 0x14141c, { s: [size * 2.2, size * 0.5, size * 0.6], p: [gap * sx, y + size * 1.25, z - size * 0.2], r: [0, 0, 0.45 * sx], shadow: false });
  }
}

const BUILD: Record<EnemyType, () => Rig> = {
  frostling: () => {
    const root = new THREE.Group(), body = grp(root, [0, 0.45, 0]);
    part(body, 'sphere', ICE, { s: [0.5, 0.45, 0.48], rough: 0.35 });
    part(body, 'sphere', SNOW, { s: [0.36, 0.3, 0.3], p: [0, -0.1, -0.22] });
    eyes(body, 0.12, -0.42, 0.17);
    for (let i = 0; i < 5; i++) part(body, 'cone6', SNOW, { s: [0.08, 0.3 - Math.abs(i - 2) * 0.05, 0.08], p: [(i - 2) * 0.14, 0.36, 0.05], r: [0.3, 0, -(i - 2) * 0.22], rough: 0.2 });
    const a = part(root, 'sphere', ICE_D, { s: [0.16, 0.1, 0.22], p: [-0.22, 0.08, -0.05] }), b = part(root, 'sphere', ICE_D, { s: [0.16, 0.1, 0.22], p: [0.22, 0.08, -0.05] });
    return { root, body, a, b };
  },
  spikeback: () => {
    const root = new THREE.Group(), body = grp(root, [0, 0.1, 0]);
    part(body, 'dome', NAVY, { s: [0.62, 0.6, 0.68], flat: true });
    for (let i = 0; i < 11; i++) {
      const a = (i / 11) * 6.283, ring = i % 2 ? 0.34 : 0.14;
      part(body, 'cone6', RED, { s: [0.09, 0.34, 0.09], p: [Math.cos(a) * ring * 1.3, 0.5 - ring * 0.5, Math.sin(a) * ring * 1.3], r: [Math.sin(a) * ring * 2.4, 0, -Math.cos(a) * ring * 2.4], em: 0x7a1a08 });
    }
    part(body, 'cone6', RED, { s: [0.1, 0.38, 0.1], p: [0, 0.56, 0], em: 0x7a1a08 });
    const a = grp(body, [0, 0.16, -0.6]);
    part(a, 'sphere', ICE, { s: [0.22, 0.18, 0.22] });
    eyes(a, 0.05, -0.18, 0.09, 0.05);
    return { root, body, a };
  },
  bat: () => {
    const root = new THREE.Group(), body = grp(root, [0, 0.35, 0]);
    part(body, 'sphere', NAVY, { s: [0.3, 0.32, 0.3] });
    eyes(body, 0.06, -0.26, 0.11, 0.07);
    part(body, 'cone4', NAVY, { s: [0.08, 0.24, 0.06], p: [-0.16, 0.24, 0] }); part(body, 'cone4', NAVY, { s: [0.08, 0.24, 0.06], p: [0.16, 0.24, 0] });
    part(body, 'cone6', SNOW, { s: [0.04, 0.1, 0.04], p: [-0.06, -0.12, -0.26], r: [Math.PI, 0, 0] }); part(body, 'cone6', SNOW, { s: [0.04, 0.1, 0.04], p: [0.06, -0.12, -0.26], r: [Math.PI, 0, 0] });
    const wing = (sx: number) => { const g = grp(body, [0.22 * sx, 0.05, 0]); part(g, 'box', ICE_D, { s: [0.7, 0.03, 0.42], p: [0.36 * sx, 0, 0], rough: 0.4 }); part(g, 'cone4', ICE_D, { s: [0.12, 0.3, 0.02], p: [0.6 * sx, 0, 0.22], r: [Math.PI / 2, 0, 0] }); return g; };
    return { root, body, a: wing(-1), b: wing(1) };
  },
  spitter: () => {
    const root = new THREE.Group();
    part(root, 'cyl', ICE_D, { s: [0.4, 0.2, 0.4] });
    part(root, 'cyl', NAVY, { s: [0.14, 0.7, 0.14], p: [0, 0.15, 0] });
    const body = grp(root, [0, 0.95, 0]);
    part(body, 'sphere', ICE, { s: [0.42, 0.4, 0.42], rough: 0.3 });
    const a = part(body, 'cyl', NAVY, { s: [0.2, 0.3, 0.2], p: [0, 0, -0.3], r: [-Math.PI / 2, 0, 0] });
    part(body, 'sphere', RED, { s: 0.12, p: [0, 0, -0.52], em: RED, emI: 1.2, shadow: false });
    eyes(body, 0.22, -0.3, 0.16, 0.06);
    for (let i = 0; i < 4; i++) part(body, 'cone4', SNOW, { s: [0.1, 0.26, 0.04], p: [Math.cos(i * 1.57) * 0.3, 0.3, Math.sin(i * 1.57) * 0.3 + 0.05], r: [Math.sin(i * 1.57) * 0.7, 0, -Math.cos(i * 1.57) * 0.7] });
    return { root, body, a };
  },
  guard: () => {
    const root = new THREE.Group(), body = grp(root, [0, 0.55, 0]);
    part(body, 'cyl', STEEL, { s: [0.36, 0.6, 0.3], p: [0, -0.2, 0], metal: 0.5, rough: 0.4 });
    part(body, 'sphere', ICE_D, { s: [0.3, 0.28, 0.3], p: [0, 0.55, 0] });
    part(body, 'dome', STEEL, { s: [0.33, 0.3, 0.33], p: [0, 0.6, 0], metal: 0.5, rough: 0.4 });
    part(body, 'cone6', RED, { s: [0.06, 0.3, 0.06], p: [0, 0.88, 0] });
    eyes(body, 0.52, -0.27, 0.11, 0.055);
    const a = grp(body, [0, 0.1, -0.42]); // the shield
    part(a, 'cyl', 0x5a6c8c, { s: [0.5, 0.08, 0.62], r: [Math.PI / 2, 0, 0], p: [0, 0, 0], metal: 0.6, rough: 0.3 });
    part(a, 'cyl', EYE, { s: [0.16, 0.1, 0.16], r: [Math.PI / 2, 0, 0], p: [0, 0, 0.0], em: 0xffa020, emI: 0.6 });
    const b = part(root, 'sphere', NAVY, { s: [0.15, 0.1, 0.2], p: [-0.18, 0.08, 0] }), c = part(root, 'sphere', NAVY, { s: [0.15, 0.1, 0.2], p: [0.18, 0.08, 0] });
    return { root, body, a, b, c };
  },
  charger: () => {
    const root = new THREE.Group(), body = grp(root, [0, 0.55, 0]);
    part(body, 'sphere', 0x6a4c8c, { s: [0.55, 0.5, 0.75] });
    part(body, 'sphere', SNOW, { s: [0.5, 0.3, 0.5], p: [0, 0.3, 0.1] });
    const a = grp(body, [0, 0.05, -0.62]);
    part(a, 'sphere', 0x4a3468, { s: [0.34, 0.32, 0.34] });
    eyes(a, 0.1, -0.28, 0.14, 0.065);
    for (const sx of [-1, 1]) { part(a, 'torus', 0xf2e6c8, { s: [0.2, 0.2, 0.3], p: [0.3 * sx, 0.18, 0.02], r: [0, Math.PI / 2, 0], rough: 0.5 }); part(a, 'cone6', 0xf2e6c8, { s: [0.07, 0.26, 0.07], p: [0.3 * sx, 0.1, -0.24], r: [-1.3, 0, 0] }); }
    const legs: THREE.Object3D[] = [];
    for (const [x, z] of [[-0.3, -0.4], [0.3, -0.4], [-0.3, 0.4], [0.3, 0.4]]) { const g = grp(root, [x, 0.36, z]); part(g, 'limb', 0x4a3468, { s: [0.1, 0.34, 0.1] }); legs.push(g); }
    return { root, body, a, b: legs[0], c: legs[1], d: legs[2] };
  },
  hopper: () => {
    const root = new THREE.Group(), body = grp(root, [0, 0.4, 0]);
    part(body, 'sphere', SNOW, { s: [0.42, 0.42, 0.5], rough: 0.9 });
    part(body, 'sphere', SNOW, { s: 0.14, p: [0, 0.05, 0.48] });
    eyes(body, 0.14, -0.4, 0.15, 0.065);
    const a = part(body, 'limb', SNOW, { s: [0.08, 0.5, 0.05], p: [-0.14, 0.34, 0.05], r: [Math.PI + 0.3, 0, 0.15] }), b = part(body, 'limb', SNOW, { s: [0.08, 0.5, 0.05], p: [0.14, 0.34, 0.05], r: [Math.PI + 0.3, 0, -0.15] });
    part(a, 'limb', 0xffb0c0, { s: [0.5, 0.8, 0.4], p: [0, -0.08, -0.6], shadow: false }); part(b, 'limb', 0xffb0c0, { s: [0.5, 0.8, 0.4], p: [0, -0.08, -0.6], shadow: false });
    const c = part(root, 'sphere', ICE_D, { s: [0.14, 0.09, 0.3], p: [-0.24, 0.07, 0.05] }), d = part(root, 'sphere', ICE_D, { s: [0.14, 0.09, 0.3], p: [0.24, 0.07, 0.05] });
    return { root, body, a, b, c, d };
  },
};

export class EnemyView {
  rig: Rig;
  constructor(public e: Enemy) { this.rig = BUILD[e.type](); }
  get root() { return this.rig.root; }

  update(dt: number) {
    const e = this.e, r = this.rig, t = e.age, root = r.root;
    root.position.set(e.x, e.y, e.z);
    root.rotation.y = e.yaw;
    setFlash(root, e.flash > 0);
    let sy = 1, sxz = 1, tilt = 0;
    const tele = e.state === 'telegraph';
    if (e.state === 'dying') { const k = Math.min(1, e.t / 0.45); sy = Math.max(0.02, 1 - k); sxz = 1 + k * 0.6; }
    else if (e.state === 'stunned') { tilt = Math.sin(t * 9) * 0.18; root.rotation.y = e.yaw + Math.sin(t * 5) * 0.3; }
    else if (tele) { sy = 1 + Math.sin(e.t * 30) * 0.06; sxz = 1.08; }
    const walk = Math.sin(t * 9);
    switch (e.type) {
      case 'frostling': r.body.position.y = 0.45 + Math.abs(walk) * 0.07; r.body.rotation.z = walk * 0.1; r.a!.position.z = -0.05 + walk * 0.12; r.b!.position.z = -0.05 - walk * 0.12; break;
      case 'spikeback': r.body.rotation.z = Math.sin(t * 5) * 0.05; r.a!.position.z = -0.6 + Math.sin(t * 3) * 0.04; break;
      case 'bat': { const f = Math.sin(t * (e.state === 'attack' ? 30 : 16)) * 0.8; r.a!.rotation.z = f; r.b!.rotation.z = -f; r.body.rotation.x = e.state === 'attack' ? -0.6 : 0; break; }
      case 'spitter': r.body.rotation.x = damp(r.body.rotation.x, tele ? 0.35 : e.state === 'recover' && e.t < 0.2 ? -0.5 : 0, 14, dt); if (tele) sxz = 1 + e.t * 0.3; break;
      case 'guard': r.body.position.y = 0.55 + Math.abs(walk) * 0.04; r.b!.position.z = walk * 0.12; r.c!.position.z = -walk * 0.12; r.a!.rotation.x = e.state === 'stunned' ? 1.2 : 0; break;
      case 'charger': {
        const sp = e.state === 'attack' ? 22 : 8, w = Math.sin(t * sp) * (e.state === 'attack' ? 0.9 : 0.4);
        r.b!.rotation.x = w; r.c!.rotation.x = -w; r.d!.rotation.x = -w;
        r.a!.rotation.x = damp(r.a!.rotation.x, tele || e.state === 'attack' ? 0.5 : 0, 12, dt);
        r.body.position.z = tele ? -Math.abs(Math.sin(e.t * 14)) * 0.12 : 0;
        break;
      }
      case 'hopper': if (e.air) { sy = 1.2; sxz = 0.9; r.c!.position.y = 0.07 - 0.1; r.d!.position.y = -0.03; } else { sy = 0.82 + Math.min(0.18, e.t * 0.4); r.c!.position.y = r.d!.position.y = 0.07; } break;
    }
    root.rotation.z = tilt;
    root.scale.set(sxz, sy, sxz);
  }
}
