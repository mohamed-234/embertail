/** Tiny modelling toolkit: shared geometries + cached materials, used to sculpt every model in code. */
import * as THREE from 'three';

const geos: Record<string, THREE.BufferGeometry> = {};
const G = (k: string, f: () => THREE.BufferGeometry) => geos[k] || (geos[k] = f());
export const GEO = {
  sphere: () => G('sphere', () => new THREE.SphereGeometry(1, 20, 14)),
  low: () => G('low', () => new THREE.IcosahedronGeometry(1, 1)),
  rock: () => G('rock', () => new THREE.DodecahedronGeometry(1, 0)),
  box: () => G('box', () => new THREE.BoxGeometry(1, 1, 1)),
  cone: () => G('cone', () => new THREE.ConeGeometry(1, 1, 14).translate(0, 0.5, 0)),
  cone6: () => G('cone6', () => new THREE.ConeGeometry(1, 1, 6).translate(0, 0.5, 0)),
  cone4: () => G('cone4', () => new THREE.ConeGeometry(1, 1, 4).translate(0, 0.5, 0)),
  cyl: () => G('cyl', () => new THREE.CylinderGeometry(1, 1, 1, 16).translate(0, 0.5, 0)),
  limb: () => G('limb', () => new THREE.CapsuleGeometry(1, 2, 4, 10).translate(0, -2, 0).scale(1, 0.25, 1)), // hangs down from its origin: length 1, radius 1
  torus: () => G('torus', () => new THREE.TorusGeometry(1, 0.22, 8, 20)),
  ring: () => G('ring', () => new THREE.TorusGeometry(1, 0.06, 6, 40).rotateX(Math.PI / 2)),
  oct: () => G('oct', () => new THREE.OctahedronGeometry(1, 0)),
  dome: () => G('dome', () => new THREE.SphereGeometry(1, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2)),
  disc: () => G('disc', () => new THREE.CylinderGeometry(1, 1, 0.12, 20)),
  plane: () => G('plane', () => new THREE.PlaneGeometry(1, 1)),
};
export type GeoKey = keyof typeof GEO;

const mats = new Map<string, THREE.Material>();
export interface MatOpts { em?: number; emI?: number; rough?: number; metal?: number; flat?: boolean; opacity?: number; basic?: boolean; add?: boolean; double?: boolean }
export function mat(color: number, o: MatOpts = {}): THREE.Material {
  const key = color + '|' + JSON.stringify(o);
  let m = mats.get(key);
  if (!m) {
    if (o.basic) m = new THREE.MeshBasicMaterial({ color, transparent: o.opacity !== undefined || !!o.add, opacity: o.opacity ?? 1, blending: o.add ? THREE.AdditiveBlending : THREE.NormalBlending, depthWrite: !(o.add || o.opacity !== undefined), side: o.double ? THREE.DoubleSide : THREE.FrontSide, fog: !o.add });
    else m = new THREE.MeshStandardMaterial({ color, roughness: o.rough ?? 0.75, metalness: o.metal ?? 0, emissive: o.em ?? 0, emissiveIntensity: o.emI ?? 1, flatShading: !!o.flat, transparent: o.opacity !== undefined, opacity: o.opacity ?? 1, side: o.double ? THREE.DoubleSide : THREE.FrontSide });
    mats.set(key, m);
  }
  return m;
}
export const WHITE_FLASH = new THREE.MeshBasicMaterial({ color: 0xffffff });

type V3 = [number, number, number];
export interface PartOpts extends MatOpts { p?: V3; s?: V3 | number; r?: V3; shadow?: boolean }
export function part(parent: THREE.Object3D, geo: GeoKey, color: number, o: PartOpts = {}): THREE.Mesh {
  const { p, s, r, shadow, ...mo } = o;
  const m = new THREE.Mesh(GEO[geo](), mat(color, mo));
  if (p) m.position.set(p[0], p[1], p[2]);
  if (s !== undefined) typeof s === 'number' ? m.scale.setScalar(s) : m.scale.set(s[0], s[1], s[2]);
  if (r) m.rotation.set(r[0], r[1], r[2]);
  m.castShadow = shadow ?? !(mo.basic || mo.add);
  parent.add(m);
  return m;
}
export function grp(parent: THREE.Object3D, p?: V3, r?: V3): THREE.Group {
  const g = new THREE.Group();
  if (p) g.position.set(p[0], p[1], p[2]);
  if (r) g.rotation.set(r[0], r[1], r[2]);
  parent.add(g);
  return g;
}
/** Swap all materials for a white flash (hit feedback) and back. */
export function setFlash(root: THREE.Object3D, on: boolean) {
  if (!!root.userData.flash === on) return;
  root.userData.flash = on;
  root.traverse((o) => {
    const m = o as THREE.Mesh;
    if (!m.isMesh) return;
    if (on) { m.userData.mat = m.material; m.material = WHITE_FLASH; }
    else if (m.userData.mat) m.material = m.userData.mat;
  });
}
