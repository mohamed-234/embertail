/** Achievement definitions and unlock checks. */
import { LEVELS } from '../levels';
import type { Save } from './Save';

export interface RunSummary { id: string; boss: boolean; hits: number; deaths: number; time: number; par: number; relicsAll: boolean }
export interface Achievement { id: string; name: string; desc: string; test: (s: Save, r: RunSummary | null) => boolean }

const done = (s: Save, id: string) => !!s.data.levels[id]?.done;
export const ACHIEVEMENTS: Achievement[] = [
  { id: 'first', name: 'First Light', desc: 'Relight your first beacon.', test: (s) => done(s, '1-1') },
  { id: 'e100', name: 'Warm Glow', desc: 'Collect 100 embers in total.', test: (s) => s.data.stats.embers >= 100 },
  { id: 'e500', name: 'Bonfire', desc: 'Collect 500 embers in total.', test: (s) => s.data.stats.embers >= 500 },
  { id: 'k25', name: 'Thaw Patrol', desc: 'Defeat 25 enemies.', test: (s) => s.data.stats.kills >= 25 },
  { id: 'k100', name: 'Meltdown', desc: 'Defeat 100 enemies.', test: (s) => s.data.stats.kills >= 100 },
  { id: 'relics', name: 'Relic Hunter', desc: 'Find all 3 relics in one level.', test: (_s, r) => !!r && !r.boss && r.relicsAll },
  { id: 'allrelics', name: 'Archivist', desc: 'Find every relic in the game.', test: (s) => s.totalRelics() >= LEVELS.filter((l) => !l.boss).length * 3 },
  { id: 'nohit', name: 'Untouchable', desc: 'Finish a level without taking damage.', test: (_s, r) => !!r && r.hits === 0 && r.deaths === 0 },
  { id: 'par', name: 'Wildfire', desc: 'Beat a level under its target time.', test: (_s, r) => !!r && r.time <= r.par },
  { id: 'boss1', name: 'Stone Breaker', desc: 'Defeat Mossback.', test: (s) => done(s, '1-B') },
  { id: 'boss2', name: 'Tide Turner', desc: 'Defeat Tidecoil.', test: (s) => done(s, '2-B') },
  { id: 'boss3', name: 'Furnace Quencher', desc: 'Defeat Cinderjack.', test: (s) => done(s, '3-B') },
  { id: 'boss4', name: 'Emberheart', desc: 'Defeat the Frost Warden and relight the final beacon.', test: (s) => done(s, '4-B') },
  { id: 'flawless', name: 'Flawless Duel', desc: 'Beat a boss without losing a life.', test: (_s, r) => !!r && r.boss && r.deaths === 0 },
  { id: 'stars', name: 'Constellation', desc: 'Earn 30 stars.', test: (s) => s.totalStars() >= 30 },
];

/** Returns newly unlocked achievements and stores them. */
export function checkAchievements(save: Save, run: RunSummary | null): Achievement[] {
  const out: Achievement[] = [];
  for (const a of ACHIEVEMENTS) if (!save.data.achievements[a.id] && a.test(save, run)) { save.data.achievements[a.id] = Date.now(); out.push(a); }
  if (out.length) save.persist();
  return out;
}
