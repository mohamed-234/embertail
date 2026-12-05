/**
 * Kiva the ember fox: model built from primitives plus a procedural animation rig.
 * Every joint eases towards a target pose each frame, which gives smooth blending between
 * all animation states without baked clips.
 */
import * as THREE from 'three';
import { damp, lerp, TAU } from '../core/math';
import type { Player } from '../sim/Player';
import { grp, part } from './build';

const FUR = 0xf07a28, FUR_D = 0xc85a18, CREAM = 0xfff0d8, DARK = 0x3a2418, SCARF = 0x2fb8a8, FLAME = 0xffc23a;

export class PlayerView {
  root = new THREE.Group();
  private body: THREE.Group; private torso: THREE.Group; private head: THREE.Group;
  private armL: THREE.Group; private armR: THREE.Group; private legL: THREE.Group; private legR: THREE.Group;
  private tail: THREE.Group[] = []; private earL: THREE.Mesh; private earR: THREE.Mesh; private scarfTail: THREE.Mesh;
  private shield: THREE.Mesh; tailTip = new THREE.Vector3();
  private flame: THREE.Mesh;
  private phase = 0; private spin = 0; private t = 0;
  light = new THREE.PointLight(0xffb040, 0, 9, 2);

  constructor() {
    const b = (this.body = grp(this.root, [0, 0.5, 0]));
    const t = (this.torso = grp(b));
    part(t, 'sphere', FUR, { s: [0.27, 0.32, 0.24], p: [0, 0.12, 0] });
    part(t, 'sphere', CREAM, { s: [0.2, 0.25, 0.16], p: [0, 0.08, -0.11] });
    part(t, 'torus', SCARF, { s: [0.2, 0.2, 0.3], p: [0, 0.36, 0], r: [Math.PI / 2, 0, 0] });
    this.scarfTail = part(t, 'box', SCARF, { s: [0.12, 0.04, 0.42], p: [0.1, 0.34, 0.3] });
    const h = (this.head = grp(t, [0, 0.52, -0.02]));
    part(h, 'sphere', FUR, { s: [0.29, 0.26, 0.27], p: [0, 0.1, 0] });
    part(h, 'sphere', CREAM, { s: [0.2, 0.14, 0.16], p: [0, 0.0, -0.17] });
    part(h, 'cone', CREAM, { s: [0.1, 0.22, 0.1], p: [0, 0.0, -0.2], r: [-Math.PI / 2, 0, 0] });
    part(h, 'sphere', DARK, { s: 0.045, p: [0, 0.02, -0.43] });
    for (const sx of [-1, 1]) {
      part(h, 'sphere', 0x1a1210, { s: [0.05, 0.07, 0.04], p: [0.12 * sx, 0.14, -0.23] });
      part(h, 'sphere', 0xffffff, { s: 0.018, p: [0.13 * sx, 0.17, -0.265], basic: true });
      part(h, 'sphere', CREAM, { s: [0.1, 0.07, 0.08], p: [0.22 * sx, 0.02, -0.06] });
    }
    this.earL = part(h, 'cone4', FUR, { s: [0.1, 0.26, 0.07], p: [-0.16, 0.28, 0.02], r: [0, 0, 0.25] });
    this.earR = part(h, 'cone4', FUR, { s: [0.1, 0.26, 0.07], p: [0.16, 0.28, 0.02], r: [0, 0, -0.25] });
    part(this.earL, 'cone4', DARK, { s: [0.6, 0.45, 0.6], p: [0, 0.6, 0] });
    part(this.earR, 'cone4', DARK, { s: [0.6, 0.45, 0.6], p: [0, 0.6, 0] });
    const arm = (sx: number) => { const g = grp(t, [0.25 * sx, 0.3, 0]); part(g, 'limb', FUR, { s: [0.075, 0.3, 0.075] }); part(g, 'sphere', DARK, { s: 0.085, p: [0, -0.32, 0] }); return g; };
    this.armL = arm(-1); this.armR = arm(1);
    const leg = (sx: number) => { const g = grp(b, [0.13 * sx, -0.1, 0]); part(g, 'limb', FUR_D, { s: [0.09, 0.32, 0.09] }); part(g, 'sphere', DARK, { s: [0.1, 0.07, 0.15], p: [0, -0.36, -0.04] }); return g; };
    this.legL = leg(-1); this.legR = leg(1);
    // tail: three chained segments ending in a living flame
    let parent: THREE.Object3D = t; const sizes = [0.13, 0.17, 0.14];
    for (let i = 0; i < 3; i++) {
      const g = grp(parent, i === 0 ? [0, -0.02, 0.2] : [0, 0, 0.24]);
      part(g, 'sphere', i === 2 ? CREAM : FUR, { s: [sizes[i], sizes[i], 0.2], p: [0, 0, 0.12] });
      this.tail.push(g); parent = g;
    }
    this.flame = part(this.tail[2], 'cone', FLAME, { s: [0.13, 0.36, 0.13], p: [0, 0, 0.22], r: [Math.PI / 2, 0, 0], em: 0xff8a1a, emI: 2.2, shadow: false });
    part(this.flame, 'cone', 0xfff4c0, { s: [0.55, 0.6, 0.55], basic: true, shadow: false });
    this.shield = part(this.root, 'sphere', 0x7fd8ff, { s: 0.85, p: [0, 0.6, 0], basic: true, opacity: 0.28, shadow: false });
    this.shield.visible = false;
    this.root.add(this.light);
    this.light.position.set(0, 0.8, 0.5);
  }

  update(p: Player, dt: number, x: number, y: number, z: number) {
    this.t += dt;
    const a = p.anim, t = this.t, at = p.animT;
    this.root.position.set(x, y, z);
    this.phase += p.speed * dt * 1.55;
    const s = Math.sin(this.phase), c = Math.cos(this.phase);
    // target pose
    let lean = 0, bob = 0, armL = 0, armR = 0, armOut = 0.12, legL = 0, legR = 0, headX = 0, tailY = Math.sin(t * 2.2) * 0.35, tailX = -0.5, sq = 1, rollX = 0, lift = 0;
    switch (a) {
      case 'idle': bob = Math.sin(t * 2.4) * 0.012; headX = Math.sin(t * 1.1) * 0.06; armL = armR = 0.05; break;
      case 'walk': case 'run': {
        const k = a === 'run' ? 1.15 : 0.75;
        legL = s * k; legR = -s * k; armL = -s * k * 0.9; armR = s * k * 0.9; bob = Math.abs(c) * 0.05 * k; lean = a === 'run' ? 0.32 : 0.12; tailX = a === 'run' ? -0.1 : -0.35; tailY = s * 0.3;
        break;
      }
      case 'jump': legL = 0.9; legR = 0.4; armL = armR = -2.4; armOut = 0.5; tailX = 0.5; lean = 0.1; sq = 1.08; break;
      case 'fall': legL = -0.3; legR = 0.3; armL = armR = -1.2; armOut = 1.1; tailX = -1.0; headX = 0.15; break;
      case 'land': sq = 0.72; legL = legR = 0.5; armOut = 0.8; break;
      case 'whip': armOut = 1.3; tailX = 0.1; lean = 0.15; legL = 0.3; legR = -0.3; break;
      case 'dash': lean = 1.15; armL = armR = 1.4; legL = legR = -1.0; tailX = 0.2; lift = 0.1; break;
      case 'slam': rollX = p.slamming ? at * 16 : 0; sq = p.slamming ? 0.85 : 0.6; legL = legR = 1.6; armL = armR = -0.6; armOut = 0.3; break;
      case 'hang': armL = armR = -3.0; armOut = 0.25; legL = 0.25 + Math.sin(t * 3) * 0.12; legR = -0.1 - Math.sin(t * 3) * 0.12; tailX = -0.9; tailY = Math.sin(t * 2.2) * 0.35; headX = -0.3; break;
      case 'climb': armL = armR = -1.6 + at * 3; armOut = 0.4; legL = 1.1; legR = 0.3; lean = 0.45; tailX = 0.3; break;
      case 'hurt': lean = -0.6; armL = armR = -2; armOut = 1; legL = 0.6; legR = -0.4; headX = -0.4; break;
      case 'dead': lean = -Math.min(1.5, at * 4); armOut = 1.2; sq = Math.max(0.01, 1 - Math.max(0, at - 0.7) * 1.4); tailX = -1.2; break;
      case 'victory': { const j = Math.abs(Math.sin(at * 5)); lift = j * 0.45; armL = armR = -2.8; armOut = 0.6; legL = j * 0.5; legR = j * 0.5; tailY = Math.sin(at * 12) * 0.8; break; }
    }
    const L = 18;
    const b = this.body, tr = this.torso;
    b.position.y = damp(b.position.y, 0.5 + bob + lift - (1 - sq) * 0.2, L, dt);
    b.scale.y = damp(b.scale.y, sq, 22, dt); b.scale.x = b.scale.z = damp(b.scale.x, 1 + (1 - sq) * 0.5, 22, dt);
    tr.rotation.x = a === 'slam' && p.slamming ? rollX : damp(tr.rotation.x % TAU, -lean, L, dt);
    this.head.rotation.x = damp(this.head.rotation.x, headX + lean * 0.5, L, dt);
    this.armL.rotation.x = damp(this.armL.rotation.x, armL, L, dt); this.armR.rotation.x = damp(this.armR.rotation.x, armR, L, dt);
    this.armL.rotation.z = damp(this.armL.rotation.z, -armOut, L, dt); this.armR.rotation.z = damp(this.armR.rotation.z, armOut, L, dt);
    this.legL.rotation.x = damp(this.legL.rotation.x, legL, L, dt); this.legR.rotation.x = damp(this.legR.rotation.x, legR, L, dt);
    for (let i = 0; i < 3; i++) {
      this.tail[i].rotation.x = damp(this.tail[i].rotation.x, tailX * (i === 0 ? 0.8 : 0.5), 10, dt);
      this.tail[i].rotation.y = damp(this.tail[i].rotation.y, tailY * (0.5 + i * 0.3), 10, dt);
    }
    this.earL.rotation.x = this.earR.rotation.x = damp(this.earL.rotation.x, lean * 0.6 + (a === 'fall' ? -0.4 : 0), 10, dt);
    this.scarfTail.rotation.x = Math.sin(t * 6) * 0.15 + lean * 0.5; this.scarfTail.rotation.y = Math.sin(t * 4.3) * 0.2;
    // whip = full body spin
    if (a === 'whip') this.spin = (at / 0.3) * TAU; else this.spin = lerp(this.spin, 0, 1);
    this.root.rotation.y = p.yaw + this.spin + (a === 'victory' ? at * 3 : 0);
    // flame flicker + light
    const f = 1 + Math.sin(t * 23) * 0.12 + Math.sin(t * 37) * 0.08;
    this.flame.scale.set(0.13 * f, 0.36 * (a === 'whip' || a === 'dash' ? 1.9 : 1) * f, 0.13 * f);
    this.light.intensity = 5 * f;
    this.flame.getWorldPosition(this.tailTip);
    // invulnerability blink + shield bubble
    this.body.visible = !(p.invuln > 0 && !p.dead && Math.floor(t * 18) % 2 === 0);
    this.shield.visible = p.shield;
    if (p.shield) this.shield.scale.setScalar(0.85 + Math.sin(t * 5) * 0.04);
  }
}
