/**
 * All surface textures are painted in code at start-up (no image downloads, no licences).
 * Each is a small tiling canvas built from layered value noise plus hand-drawn detail.
 */
import * as THREE from 'three';
import { rng } from '../core/math';

const SIZE = 256;
type Painter = (g: CanvasRenderingContext2D, r: () => number) => void;

function noise(g: CanvasRenderingContext2D, r: () => number, n: number, min: number, max: number, colors: string[], alpha = 0.5) {
  for (let i = 0; i < n; i++) {
    const s = min + r() * (max - min), x = r() * SIZE, y = r() * SIZE;
    g.globalAlpha = alpha * (0.4 + r() * 0.6);
    g.fillStyle = colors[(r() * colors.length) | 0];
    for (const ox of [-SIZE, 0, SIZE]) for (const oy of [-SIZE, 0, SIZE]) { g.beginPath(); g.ellipse(x + ox, y + oy, s, s * (0.5 + r() * 0.5), r() * 3, 0, 7); g.fill(); }
  }
  g.globalAlpha = 1;
}
function base(g: CanvasRenderingContext2D, c: string) { g.fillStyle = c; g.fillRect(0, 0, SIZE, SIZE); }
function bricks(g: CanvasRenderingContext2D, r: () => number, rows: number, cols: number, line: string, hi: string) {
  const h = SIZE / rows, w = SIZE / cols;
  for (let y = 0; y < rows; y++) for (let x = -1; x < cols; x++) {
    const ox = (y % 2) * w * 0.5;
    g.globalAlpha = 0.10 + r() * 0.16; g.fillStyle = r() > 0.5 ? '#000' : '#fff';
    g.fillRect(x * w + ox + 2, y * h + 2, w - 4, h - 4);
    g.globalAlpha = 0.55; g.strokeStyle = line; g.lineWidth = 3; g.strokeRect(x * w + ox + 1.5, y * h + 1.5, w - 3, h - 3);
    g.globalAlpha = 0.25; g.strokeStyle = hi; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x * w + ox + 4, y * h + 4.5); g.lineTo(x * w + ox + w - 4, y * h + 4.5); g.stroke();
  }
  g.globalAlpha = 1;
}

const PAINT: Record<string, Painter> = {
  grass: (g, r) => {
    base(g, '#5fae3c'); noise(g, r, 90, 8, 30, ['#4c9a30', '#74c44a', '#58a838', '#86cf58'], 0.5);
    for (let i = 0; i < 900; i++) { g.strokeStyle = r() > 0.5 ? '#3f8a2a' : '#9ada62'; g.globalAlpha = 0.5; g.lineWidth = 1.4; const x = r() * SIZE, y = r() * SIZE; g.beginPath(); g.moveTo(x, y); g.lineTo(x + r() * 4 - 2, y - 4 - r() * 5); g.stroke(); }
    g.globalAlpha = 1;
    for (let i = 0; i < 26; i++) { g.fillStyle = ['#fff3a8', '#ffffff', '#ffc6e0'][(r() * 3) | 0]; g.beginPath(); g.arc(r() * SIZE, r() * SIZE, 1.6, 0, 7); g.fill(); }
  },
  dirt: (g, r) => {
    base(g, '#8a5a3c'); noise(g, r, 70, 8, 34, ['#7a4c30', '#9c6a48', '#6e4229'], 0.55);
    for (let i = 0; i < 6; i++) { g.strokeStyle = '#5c3824'; g.globalAlpha = 0.35; g.lineWidth = 2 + r() * 3; const y = r() * SIZE; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(80, y + r() * 30 - 15, 170, y + r() * 30 - 15, SIZE, y); g.stroke(); }
    g.globalAlpha = 1; noise(g, r, 40, 2, 6, ['#b89070', '#5a3620'], 0.6);
  },
  stoneTop: (g, r) => { base(g, '#b9b39d'); noise(g, r, 60, 8, 30, ['#a9a48e', '#c9c4ae', '#9d9a88'], 0.5); bricks(g, r, 4, 4, '#6f6b5c', '#f2efdf'); noise(g, r, 30, 6, 16, ['#6f9a58'], 0.22); },
  stoneSide: (g, r) => { base(g, '#9a957f'); noise(g, r, 60, 8, 30, ['#8a866f', '#aaa58f'], 0.5); bricks(g, r, 6, 3, '#5a574a', '#e2dfcf'); noise(g, r, 20, 10, 24, ['#4f7a6a'], 0.25); },
  metalTop: (g, r) => {
    base(g, '#6c727c'); noise(g, r, 50, 10, 40, ['#5c626c', '#7c838e', '#646a74'], 0.5);
    for (let y = 0; y < 2; y++) for (let x = 0; x < 2; x++) { g.strokeStyle = '#3a3e46'; g.lineWidth = 4; g.strokeRect(x * 128 + 2, y * 128 + 2, 124, 124); g.fillStyle = '#b8bec8'; for (const [a, b] of [[14, 14], [114, 14], [14, 114], [114, 114]]) { g.beginPath(); g.arc(x * 128 + a, y * 128 + b, 4, 0, 7); g.fill(); } }
    g.globalAlpha = 0.25; g.strokeStyle = '#d9a23a'; g.lineWidth = 2; for (let i = -SIZE; i < SIZE; i += 22) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + SIZE, SIZE); g.stroke(); } g.globalAlpha = 1;
  },
  metalSide: (g, r) => {
    base(g, '#4a4f58'); noise(g, r, 50, 10, 40, ['#3e434b', '#575d67'], 0.5);
    for (let x = 0; x < SIZE; x += 64) { g.fillStyle = '#353941'; g.fillRect(x, 0, 6, SIZE); }
    g.fillStyle = '#c8862a'; g.globalAlpha = 0.8; g.fillRect(0, 0, SIZE, 10); g.globalAlpha = 1;
    for (let x = 16; x < SIZE; x += 32) { g.fillStyle = '#9aa0aa'; g.beginPath(); g.arc(x, 26, 3.5, 0, 7); g.fill(); }
    noise(g, r, 26, 6, 20, ['#7a4a2a'], 0.3);
  },
  iceTop: (g, r) => {
    base(g, '#e6f4fb'); noise(g, r, 60, 10, 40, ['#d2ebf8', '#f6fcff', '#c4e2f4'], 0.6);
    g.strokeStyle = '#a8d4ee'; g.globalAlpha = 0.6; g.lineWidth = 1.5;
    for (let i = 0; i < 14; i++) { let x = r() * SIZE, y = r() * SIZE; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 4; k++) { x += r() * 50 - 25; y += r() * 50 - 25; g.lineTo(x, y); } g.stroke(); }
    g.globalAlpha = 1;
  },
  iceSide: (g, r) => { base(g, '#8fb6d4'); noise(g, r, 70, 10, 40, ['#7ba6c8', '#a8cbe4', '#6a96ba'], 0.55); g.fillStyle = '#f2faff'; g.fillRect(0, 0, SIZE, 16); noise(g, r, 30, 6, 14, ['#f2faff'], 0.5); },
  wood: (g, r) => {
    base(g, '#a8763c');
    for (let y = 0; y < SIZE; y += 64) { g.fillStyle = r() > 0.5 ? '#9a6a34' : '#b68244'; g.fillRect(0, y, SIZE, 62); g.fillStyle = '#5c3a18'; g.fillRect(0, y + 62, SIZE, 2);
      for (let i = 0; i < 7; i++) { g.strokeStyle = '#7a5226'; g.globalAlpha = 0.5; g.lineWidth = 1.2; const yy = y + 6 + r() * 50; g.beginPath(); g.moveTo(0, yy); g.bezierCurveTo(80, yy + 5, 170, yy - 5, SIZE, yy); g.stroke(); } g.globalAlpha = 1; }
  },
  crumble: (g, r) => {
    base(g, '#b7a58a'); noise(g, r, 50, 8, 30, ['#a79478', '#c7b69c'], 0.5);
    g.strokeStyle = '#4a3c2c'; g.lineWidth = 2.5;
    for (let i = 0; i < 9; i++) { let x = r() * SIZE, y = r() * SIZE; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 5; k++) { x += r() * 70 - 35; y += r() * 70 - 35; g.lineTo(x, y); } g.stroke(); }
  },
  conveyor: (g) => {
    base(g, '#3a3f48'); g.fillStyle = '#f0b83a';
    for (let y = 0; y < SIZE; y += 64) { g.beginPath(); g.moveTo(SIZE / 2, y + 8); g.lineTo(SIZE - 40, y + 44); g.lineTo(SIZE - 70, y + 44); g.lineTo(SIZE / 2, y + 24); g.lineTo(70, y + 44); g.lineTo(40, y + 44); g.closePath(); g.fill(); }
    g.fillStyle = '#23262c'; g.fillRect(0, 0, 14, SIZE); g.fillRect(SIZE - 14, 0, 14, SIZE);
  },
  hazard: (g) => { base(g, '#2c2f36'); g.fillStyle = '#f2c230'; for (let i = -SIZE; i < SIZE * 2; i += 64) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + 32, 0); g.lineTo(i + 32 - SIZE, SIZE); g.lineTo(i - SIZE, SIZE); g.fill(); } },
};

const cache = new Map<string, THREE.CanvasTexture>();
export function texture(name: keyof typeof PAINT | string): THREE.CanvasTexture {
  let t = cache.get(name);
  if (!t) {
    const c = document.createElement('canvas');
    c.width = c.height = SIZE;
    const g = c.getContext('2d')!;
    PAINT[name](g, rng(name.length * 7919 + name.charCodeAt(0) * 31));
    t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    cache.set(name, t);
  }
  return t;
}
export const TEXTURE_NAMES = Object.keys(PAINT);

/** Soft round sprite used by the particle system. */
let dot: THREE.CanvasTexture | null = null;
export function dotTexture() {
  if (dot) return dot;
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d')!;
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grd.addColorStop(0, 'rgba(255,255,255,1)'); grd.addColorStop(0.4, 'rgba(255,255,255,.75)'); grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd; g.fillRect(0, 0, 64, 64);
  return (dot = new THREE.CanvasTexture(c));
}
