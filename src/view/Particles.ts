/** Pooled particle system: one draw call, fixed memory, no allocations while playing. */
import * as THREE from 'three';
import { dotTexture } from '../render/textures';

const VS = `attribute float size; attribute vec4 tint; varying vec4 vT; uniform float scale;
void main(){ vT = tint; vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = size * scale / -mv.z; gl_Position = projectionMatrix * mv; }`;
const FS = `uniform sampler2D map; varying vec4 vT; void main(){ vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(vT.rgb, vT.a * t.a); if (gl_FragColor.a < 0.01) discard; }`;

export interface Burst { n: number; color: number; color2?: number; speed: number; up?: number; life: number; size: number; gravity?: number; spread?: number; drag?: number }

export class Particles {
  readonly points: THREE.Points;
  private n: number;
  private pos: Float32Array; private tint: Float32Array; private size: Float32Array;
  private vel: Float32Array; private life: Float32Array; private max: Float32Array; private grav: Float32Array; private drag: Float32Array; private base: Float32Array;
  private head = 0;
  private c1 = new THREE.Color(); private c2 = new THREE.Color();
  private geo = new THREE.BufferGeometry();

  constructor(max: number) {
    this.n = max;
    this.pos = new Float32Array(max * 3); this.tint = new Float32Array(max * 4); this.size = new Float32Array(max);
    this.vel = new Float32Array(max * 3); this.life = new Float32Array(max); this.max = new Float32Array(max); this.grav = new Float32Array(max); this.drag = new Float32Array(max); this.base = new Float32Array(max);
    this.geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    this.geo.setAttribute('tint', new THREE.BufferAttribute(this.tint, 4).setUsage(THREE.DynamicDrawUsage));
    this.geo.setAttribute('size', new THREE.BufferAttribute(this.size, 1).setUsage(THREE.DynamicDrawUsage));
    const m = new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, transparent: true, depthWrite: false, uniforms: { map: { value: dotTexture() }, scale: { value: 600 } } });
    this.points = new THREE.Points(this.geo, m);
    this.points.frustumCulled = false;
    this.points.renderOrder = 5;
  }

  setScale(viewportHeight: number) { (this.points.material as THREE.ShaderMaterial).uniforms.scale.value = viewportHeight * 0.9; }

  one(x: number, y: number, z: number, vx: number, vy: number, vz: number, color: THREE.Color, life: number, size: number, gravity = 0, drag = 0) {
    const i = this.head; this.head = (this.head + 1) % this.n;
    this.pos[i * 3] = x; this.pos[i * 3 + 1] = y; this.pos[i * 3 + 2] = z;
    this.vel[i * 3] = vx; this.vel[i * 3 + 1] = vy; this.vel[i * 3 + 2] = vz;
    this.tint[i * 4] = color.r; this.tint[i * 4 + 1] = color.g; this.tint[i * 4 + 2] = color.b; this.tint[i * 4 + 3] = 1;
    this.life[i] = this.max[i] = life; this.base[i] = size; this.grav[i] = gravity; this.drag[i] = drag;
  }

  burst(x: number, y: number, z: number, b: Burst) {
    this.c1.setHex(b.color); if (b.color2 !== undefined) this.c2.setHex(b.color2);
    const col = new THREE.Color();
    for (let k = 0; k < b.n; k++) {
      const a = Math.random() * 6.283, e = (Math.random() - 0.5) * (b.spread ?? 3.14), sp = b.speed * (0.4 + Math.random() * 0.6);
      col.copy(this.c1); if (b.color2 !== undefined) col.lerp(this.c2, Math.random());
      this.one(x, y, z, Math.cos(a) * Math.cos(e) * sp, Math.sin(e) * sp + (b.up ?? 0), Math.sin(a) * Math.cos(e) * sp, col, b.life * (0.6 + Math.random() * 0.4), b.size * (0.6 + Math.random() * 0.6), b.gravity ?? 0, b.drag ?? 0);
    }
  }

  update(dt: number) {
    const { pos, vel, life, max, tint, size, grav, drag, base } = this;
    for (let i = 0; i < this.n; i++) {
      if (life[i] <= 0) continue;
      life[i] -= dt;
      if (life[i] <= 0) { tint[i * 4 + 3] = 0; size[i] = 0; continue; }
      const d = 1 - drag[i] * dt;
      vel[i * 3] *= d; vel[i * 3 + 2] *= d; vel[i * 3 + 1] = vel[i * 3 + 1] * d - grav[i] * dt;
      pos[i * 3] += vel[i * 3] * dt; pos[i * 3 + 1] += vel[i * 3 + 1] * dt; pos[i * 3 + 2] += vel[i * 3 + 2] * dt;
      const k = life[i] / max[i];
      tint[i * 4 + 3] = Math.min(1, k * 2.2);
      size[i] = base[i] * (0.4 + 0.6 * k);
    }
    this.geo.attributes.position.needsUpdate = true; this.geo.attributes.tint.needsUpdate = true; this.geo.attributes.size.needsUpdate = true;
  }

  clear() { this.life.fill(0); this.size.fill(0); this.tint.fill(0); }
  dispose() { this.geo.dispose(); (this.points.material as THREE.Material).dispose(); }
}
