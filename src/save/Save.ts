/** Persistent progress, settings and achievements (localStorage, versioned, validated on load). */
import { LEVELS } from '../levels';
import type { QualitySetting } from '../render/Renderer';

export interface LevelRecord { done: boolean; best: number; time: number; relics: boolean[]; stars: number }
export interface Settings { music: number; sfx: number; quality: QualitySetting; shake: boolean; touch: 'auto' | 'on' | 'off'; sensitivity: number; invertX: boolean }
export interface SaveData {
  v: 1;
  unlocked: number; // number of levels unlocked (1 = only the first)
  last: string; // level to continue from
  levels: Record<string, LevelRecord>;
  settings: Settings;
  achievements: Record<string, number>;
  stats: { embers: number; kills: number; deaths: number; playtime: number };
}
const KEY = 'embertail.save.v1';
const defaults = (): SaveData => ({
  v: 1, unlocked: 1, last: LEVELS[0].id, levels: {},
  settings: { music: 0.6, sfx: 0.8, quality: 'auto', shake: true, touch: 'auto', sensitivity: 1, invertX: false },
  achievements: {}, stats: { embers: 0, kills: 0, deaths: 0, playtime: 0 },
});

export class Save {
  data: SaveData = defaults();
  /** False when the browser blocks storage (private mode): the game still works, progress is just not kept. */
  available = true;

  load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return;
      const d = JSON.parse(raw);
      if (!d || d.v !== 1 || typeof d !== 'object') return;
      const def = defaults();
      this.data = {
        v: 1,
        unlocked: Math.max(1, Math.min(LEVELS.length, Number(d.unlocked) || 1)),
        last: LEVELS.some((l) => l.id === d.last) ? d.last : def.last,
        levels: typeof d.levels === 'object' && d.levels ? d.levels : {},
        settings: { ...def.settings, ...(d.settings || {}) },
        achievements: typeof d.achievements === 'object' && d.achievements ? d.achievements : {},
        stats: { ...def.stats, ...(d.stats || {}) },
      };
      const s = this.data.settings;
      s.music = Math.max(0, Math.min(1, Number(s.music))) || 0; s.sfx = Math.max(0, Math.min(1, Number(s.sfx))) || 0;
      if (!['auto', 'low', 'medium', 'high'].includes(s.quality)) s.quality = 'auto';
    } catch { this.available = false; }
  }
  persist() {
    try { localStorage.setItem(KEY, JSON.stringify(this.data)); } catch { this.available = false; }
  }
  reset() { const s = this.data.settings; this.data = defaults(); this.data.settings = s; this.persist(); }

  record(id: string): LevelRecord { return this.data.levels[id] || { done: false, best: 0, time: 0, relics: [], stars: 0 }; }
  /** Every stage is open from the start (owner's choice). `data.unlocked` still records how far the player has got. */
  isUnlocked(_index: number) { return true; }

  /** Merge a finished run into the save. Returns true when it is a new high score. */
  complete(id: string, score: number, time: number, relics: boolean[], stars: number) {
    const r = this.record(id), idx = LEVELS.findIndex((l) => l.id === id);
    const newBest = score > r.best;
    this.data.levels[id] = {
      done: true, best: Math.max(r.best, score), time: r.time > 0 ? Math.min(r.time, time) : time,
      relics: relics.map((v, i) => v || !!r.relics[i]), stars: Math.max(r.stars, stars),
    };
    this.data.unlocked = Math.max(this.data.unlocked, Math.min(LEVELS.length, idx + 2));
    this.data.last = LEVELS[Math.min(LEVELS.length - 1, idx + 1)].id;
    this.persist();
    return newBest;
  }
  totalRelics() { let n = 0; for (const k in this.data.levels) n += this.data.levels[k].relics.filter(Boolean).length; return n; }
  totalStars() { let n = 0; for (const k in this.data.levels) n += this.data.levels[k].stars; return n; }
}
