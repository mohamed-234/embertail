/**
 * Owns the WebGL renderer, scene, lights, sky, sea and background, and the graphics-quality
 * logic (manual presets plus automatic scaling when the frame rate drops).
 */
import * as THREE from 'three';
import { rng } from '../core/math';
import { Theme, THEMES } from './themes';
import type { ThemeId } from '../sim/types';

export type Quality = 'low' | 'medium' | 'high';
export type QualitySetting = Quality | 'auto';

const SKY_VS = `varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`;
const SKY_FS = `uniform vec3 top, hor, bot, sunDir, sunCol; varying vec3 vDir;
void main(){ vec3 d = normalize(vDir); float h = d.y;
  vec3 c = h > 0.0 ? mix(hor, top, pow(h, 0.55)) : mix(hor, bot, pow(-h, 0.45));
  float s = max(dot(d, normalize(sunDir)), 0.0);
  c += sunCol * (pow(s, 220.0) * 1.4 + pow(s, 12.0) * 0.22);
  gl_FragColor = vec4(c, 1.0); }`;
const SEA_VS = `varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`;
const SEA_FS = `uniform vec3 c1, c2, fogCol, camPos; uniform float time, glow, fogNear, fogFar; varying vec3 vW;
float n(vec2 p){ return sin(p.x*0.21+time*0.6)*sin(p.y*0.17-time*0.45) + 0.5*sin(p.x*0.53-time*0.9+p.y*0.31) + 0.25*sin(p.y*1.1+time*1.3+p.x*0.7); }
void main(){ float v = n(vW.xz)*0.5+0.5; float veins = smoothstep(0.62, 0.9, v);
  vec3 c = mix(c1, c2, veins*(0.6+glow*0.4)+v*0.25);
  float d = distance(camPos, vW); float f = smoothstep(fogNear*1.5, fogFar*2.2, d);
  c = mix(c, fogCol, f*(1.0-glow*0.5));
  gl_FragColor = vec4(c, 1.0); }`;

export class Renderer {
  readonly gl: THREE.WebGLRenderer;
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.PerspectiveCamera(60, 1, 0.3, 600);
  quality: Quality = 'high';
  setting: QualitySetting = 'auto';
  theme: Theme = THEMES.meadow;
  private sun = new THREE.DirectionalLight(0xffffff, 2);
  private hemi = new THREE.HemisphereLight(0xffffff, 0x444444, 1);
  private sky: THREE.Mesh;
  private sea: THREE.Mesh;
  private backdrop = new THREE.Group();
  private clouds: THREE.Mesh[] = [];
  private scale = 1; // dynamic resolution scale
  private fpsAcc = 0; private fpsN = 0; private goodT = 0;
  fps = 60;
  contextLost = false;
  onContextChange: (lost: boolean) => void = () => {};

  constructor(public canvas: HTMLCanvasElement) {
    this.gl = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', stencil: false });
    this.gl.outputColorSpace = THREE.SRGBColorSpace;
    this.gl.toneMapping = THREE.ACESFilmicToneMapping;
    this.gl.shadowMap.type = THREE.PCFSoftShadowMap;
    canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); this.contextLost = true; this.onContextChange(true); });
    canvas.addEventListener('webglcontextrestored', () => { this.contextLost = false; this.onContextChange(false); });

    this.sun.shadow.camera.near = 1; this.sun.shadow.camera.far = 120;
    const sc = this.sun.shadow.camera; sc.left = -26; sc.right = 26; sc.top = 26; sc.bottom = -26;
    this.sun.shadow.bias = -0.0006; this.sun.shadow.normalBias = 0.04;
    this.scene.add(this.sun, this.sun.target, this.hemi);

    this.sky = new THREE.Mesh(new THREE.SphereGeometry(500, 24, 16), new THREE.ShaderMaterial({
      vertexShader: SKY_VS, fragmentShader: SKY_FS, side: THREE.BackSide, depthWrite: false, fog: false,
      uniforms: { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, bot: { value: new THREE.Color() }, sunDir: { value: new THREE.Vector3() }, sunCol: { value: new THREE.Color() } },
    }));
    this.sky.frustumCulled = false; this.sky.renderOrder = -10;
    this.sea = new THREE.Mesh(new THREE.PlaneGeometry(1400, 1400).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({
      vertexShader: SEA_VS, fragmentShader: SEA_FS, fog: false,
      uniforms: { c1: { value: new THREE.Color() }, c2: { value: new THREE.Color() }, fogCol: { value: new THREE.Color() }, camPos: { value: new THREE.Vector3() }, time: { value: 0 }, glow: { value: 0 }, fogNear: { value: 40 }, fogFar: { value: 150 } },
    }));
    this.scene.add(this.sky, this.sea, this.backdrop);
    this.scene.fog = new THREE.Fog(0xffffff, 40, 150);
    this.detect();
    this.resize();
    window.addEventListener('resize', () => this.resize());
    window.addEventListener('orientationchange', () => setTimeout(() => this.resize(), 250));
  }

  /** Pick a starting quality from the device (phones start lower). */
  private detect(): Quality {
    const coarse = matchMedia('(pointer: coarse)').matches;
    const cores = navigator.hardwareConcurrency || 4;
    const small = Math.min(screen.width, screen.height) < 500;
    return coarse ? (small || cores <= 4 ? 'low' : 'medium') : cores <= 2 ? 'medium' : 'high';
  }

  setQuality(s: QualitySetting) {
    this.setting = s;
    this.quality = s === 'auto' ? this.detect() : s;
    this.scale = 1;
    this.applyQuality();
  }

  private applyQuality() {
    const q = this.quality;
    const shadows = q !== 'low';
    if (this.gl.shadowMap.enabled !== shadows) { this.gl.shadowMap.enabled = shadows; this.scene.traverse((o) => { const m = (o as THREE.Mesh).material as THREE.Material | undefined; if (m && !Array.isArray(m)) m.needsUpdate = true; }); }
    this.sun.castShadow = shadows;
    const size = q === 'high' ? 2048 : 1024;
    if (this.sun.shadow.mapSize.x !== size) { this.sun.shadow.mapSize.set(size, size); this.sun.shadow.map?.dispose(); this.sun.shadow.map = null as any; }
    this.resize();
  }

  resize() {
    const w = window.innerWidth, h = window.innerHeight;
    const cap = this.quality === 'high' ? 2 : this.quality === 'medium' ? 1.5 : 1;
    this.gl.setPixelRatio(Math.min(window.devicePixelRatio || 1, cap) * this.scale);
    this.gl.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.fov = w < h ? 78 : 60; // portrait phones need a wider view
    this.camera.updateProjectionMatrix();
  }

  /** Decoration density multiplier and particle budget for the current quality. */
  get density() { return this.quality === 'high' ? 1 : this.quality === 'medium' ? 0.6 : 0.3; }
  get particleBudget() { return this.quality === 'high' ? 900 : this.quality === 'medium' ? 500 : 260; }

  setTheme(id: ThemeId, seaY: number) {
    const t = (this.theme = THEMES[id]);
    const su = (this.sky.material as THREE.ShaderMaterial).uniforms;
    su.top.value.setHex(t.skyTop); su.hor.value.setHex(t.skyHorizon); su.bot.value.setHex(t.skyBottom);
    su.sunDir.value.set(...t.sunDir).normalize(); su.sunCol.value.setHex(t.sun);
    const fog = this.scene.fog as THREE.Fog;
    fog.color.setHex(t.fog); fog.near = t.fogNear; fog.far = t.fogFar;
    this.camera.far = 600;
    this.sun.color.setHex(t.sun); this.sun.intensity = t.sunI;
    this.hemi.color.setHex(t.hemiSky); this.hemi.groundColor.setHex(t.hemiGround); this.hemi.intensity = t.hemiI;
    this.gl.toneMappingExposure = t.exposure;
    const u = (this.sea.material as THREE.ShaderMaterial).uniforms;
    u.c1.value.setHex(t.sea); u.c2.value.setHex(t.sea2); u.fogCol.value.setHex(t.fog); u.glow.value = t.seaGlow; u.fogNear.value = t.fogNear; u.fogFar.value = t.fogFar;
    this.sea.position.y = seaY;

    // distant silhouettes + clouds
    for (const c of [...this.backdrop.children]) { this.backdrop.remove(c); const m = c as THREE.Mesh; m.geometry.dispose(); (m.material as THREE.Material).dispose(); }
    this.clouds.length = 0;
    const r = rng(id.length * 131 + 7);
    const col = new THREE.Color(t.mountain).lerp(new THREE.Color(t.skyHorizon), 0.45);
    const mat = new THREE.MeshBasicMaterial({ color: col, fog: false });
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2 + r() * 0.3, d = 300 + r() * 110, hh = 90 + r() * 140;
      const geo = id === 'foundry' ? new THREE.CylinderGeometry(8 + r() * 10, 18 + r() * 20, hh, 6) : new THREE.ConeGeometry(60 + r() * 70, hh, 5 + ((r() * 3) | 0));
      const m = new THREE.Mesh(geo, mat.clone());
      (m.material as THREE.MeshBasicMaterial).color.lerp(new THREE.Color(t.skyHorizon), r() * 0.35);
      m.position.set(Math.cos(a) * d, seaY + hh / 2 - 12, Math.sin(a) * d);
      m.rotation.y = r() * 6;
      this.backdrop.add(m);
    }
    mat.dispose();
    const cmat = new THREE.MeshBasicMaterial({ color: id === 'foundry' ? 0x4a2a26 : 0xffffff, transparent: true, opacity: id === 'foundry' ? 0.5 : 0.8, fog: false, depthWrite: false });
    const cgeo = new THREE.SphereGeometry(1, 10, 8);
    for (let i = 0; i < 14; i++) {
      const m = new THREE.Mesh(cgeo, cmat);
      m.scale.set(30 + r() * 40, 6 + r() * 6, 16 + r() * 18);
      m.position.set((r() - 0.5) * 520, seaY + 70 + r() * 90, (r() - 0.5) * 520);
      m.userData.sp = 1 + r() * 2;
      this.backdrop.add(m); this.clouds.push(m);
    }
  }

  /** Per-frame update: keeps sky/sea/shadows centred on the player and runs adaptive resolution. */
  update(dt: number, time: number, focus: THREE.Vector3) {
    const cam = this.camera.position;
    this.sky.position.copy(cam);
    this.sea.position.x = Math.round(focus.x / 20) * 20; this.sea.position.z = Math.round(focus.z / 20) * 20;
    this.backdrop.position.set(focus.x, 0, focus.z);
    const su = (this.sea.material as THREE.ShaderMaterial).uniforms;
    su.time.value = time; su.camPos.value.copy(cam);
    for (const c of this.clouds) { c.position.x += c.userData.sp * dt; if (c.position.x > 280) c.position.x = -280; }
    const d = this.theme.sunDir;
    this.sun.target.position.copy(focus);
    this.sun.position.set(focus.x + d[0] * 50, focus.y + d[1] * 50, focus.z + d[2] * 50);

    // adaptive resolution (only in Auto): drop resolution when slow, restore when comfortably fast
    this.fpsAcc += dt; this.fpsN++;
    if (this.fpsAcc >= 1) {
      this.fps = this.fpsN / this.fpsAcc; this.fpsAcc = 0; this.fpsN = 0;
      if (this.setting === 'auto') {
        if (this.fps < 48) {
          this.goodT = 0;
          if (this.scale > 0.62) { this.scale = Math.max(0.6, this.scale - 0.12); this.resize(); }
          else if (this.quality !== 'low') { this.quality = this.quality === 'high' ? 'medium' : 'low'; this.scale = 0.85; this.applyQuality(); }
        } else if (this.fps > 57 && this.scale < 1) { if (++this.goodT > 4) { this.goodT = 0; this.scale = Math.min(1, this.scale + 0.1); this.resize(); } }
      }
    }
  }

  render() { if (!this.contextLost) this.gl.render(this.scene, this.camera); }
}
