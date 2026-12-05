/** Art direction for each world: sky, light, fog, surface materials and decoration set. */
import type { ThemeId } from '../sim/types';

export interface Theme {
  skyTop: number; skyHorizon: number; skyBottom: number;
  fog: number; fogNear: number; fogFar: number;
  sun: number; sunI: number; sunDir: [number, number, number];
  hemiSky: number; hemiGround: number; hemiI: number;
  sea: number; sea2: number; seaGlow: number; // seaGlow: 0 = water/mist, 1 = glowing lava
  top: string; side: string; // default texture names
  accent: number; // glow colour for movers, pads, signs
  motes: number; moteMode: 'drift' | 'rise' | 'fall';
  mountain: number;
  exposure: number;
}

export const THEMES: Record<ThemeId, Theme> = {
  meadow: {
    skyTop: 0x3f8fe0, skyHorizon: 0xcfeaff, skyBottom: 0xa8d8c0, fog: 0xbfe2f2, fogNear: 45, fogFar: 170,
    sun: 0xfff1cc, sunI: 2.6, sunDir: [0.5, 1, 0.35], hemiSky: 0xcfe8ff, hemiGround: 0x4a6a2a, hemiI: 0.95,
    sea: 0xdff3ff, sea2: 0xaad4ee, seaGlow: 0, top: 'grass', side: 'dirt', accent: 0xffd34d,
    motes: 0xfff2a0, moteMode: 'drift', mountain: 0x8fc0a8, exposure: 1.0,
  },
  aqueduct: {
    skyTop: 0x2a5d7c, skyHorizon: 0xf2c79a, skyBottom: 0x3a8a8a, fog: 0x9cc4c0, fogNear: 40, fogFar: 150,
    sun: 0xffd9a8, sunI: 2.3, sunDir: [-0.55, 0.8, 0.3], hemiSky: 0xbfe6e0, hemiGround: 0x2a4a4a, hemiI: 0.9,
    sea: 0x2f9aa8, sea2: 0x7fe0d8, seaGlow: 0.15, top: 'stoneTop', side: 'stoneSide', accent: 0x58f0d8,
    motes: 0xc8fff0, moteMode: 'rise', mountain: 0x5f8f96, exposure: 1.0,
  },
  foundry: {
    skyTop: 0x16101c, skyHorizon: 0x7a3420, skyBottom: 0x2a0c08, fog: 0x3a1c18, fogNear: 30, fogFar: 130,
    sun: 0xffb884, sunI: 1.9, sunDir: [0.3, 0.9, -0.4], hemiSky: 0x8a6a6a, hemiGround: 0x6a2410, hemiI: 1.1,
    sea: 0xff5a14, sea2: 0xffd23a, seaGlow: 1, top: 'metalTop', side: 'metalSide', accent: 0xff9a2a,
    motes: 0xffa040, moteMode: 'rise', mountain: 0x2a1a1c, exposure: 1.15,
  },
  summit: {
    skyTop: 0x27407c, skyHorizon: 0xd8ecff, skyBottom: 0x9cc0e8, fog: 0xcfe2f6, fogNear: 38, fogFar: 150,
    sun: 0xeaf4ff, sunI: 2.4, sunDir: [-0.4, 0.9, -0.3], hemiSky: 0xdcefff, hemiGround: 0x6a86a8, hemiI: 1.0,
    sea: 0xf2f8ff, sea2: 0xbcd6f0, seaGlow: 0, top: 'iceTop', side: 'iceSide', accent: 0x7fe6ff,
    motes: 0xffffff, moteMode: 'fall', mountain: 0x8aa8d0, exposure: 1.0,
  },
};

export const STYLE_TEX: Record<string, [string, string]> = {
  ground: ['grass', 'dirt'], stone: ['stoneTop', 'stoneSide'], metal: ['metalTop', 'metalSide'], ice: ['iceTop', 'iceSide'], wood: ['wood', 'wood'],
};
