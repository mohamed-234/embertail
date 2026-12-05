import { beforeEach, describe, expect, it } from 'vitest';
import { LEVELS } from '../../src/levels';
import { checkAchievements } from '../../src/save/achievements';
import { Save } from '../../src/save/Save';

const store = new Map<string, string>();
(globalThis as any).localStorage = { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => store.set(k, v), removeItem: (k: string) => store.delete(k) };

describe('save system', () => {
  beforeEach(() => store.clear());
  it('starts with only the first level unlocked', () => { const s = new Save(); s.load(); expect(s.isUnlocked(0)).toBe(true); expect(s.isUnlocked(1)).toBe(false); });
  it('completing a level unlocks the next and persists across reloads', () => {
    const s = new Save(); s.load();
    expect(s.complete('1-1', 5000, 80, [true, false, true], 2)).toBe(true);
    const t = new Save(); t.load();
    expect(t.isUnlocked(1)).toBe(true); expect(t.record('1-1').best).toBe(5000); expect(t.data.last).toBe('1-2');
  });
  it('keeps the best score, best time, best stars and merges relics', () => {
    const s = new Save(); s.load();
    s.complete('1-1', 5000, 80, [true, false, false], 2);
    expect(s.complete('1-1', 3000, 60, [false, true, false], 1)).toBe(false);
    const r = s.record('1-1');
    expect(r.best).toBe(5000); expect(r.time).toBe(60); expect(r.stars).toBe(2); expect(r.relics).toEqual([true, true, false]);
  });
  it('survives corrupted or hostile save data', () => {
    store.set('embertail.save.v1', '{not json'); let s = new Save(); s.load(); expect(s.data.unlocked).toBe(1);
    store.set('embertail.save.v1', JSON.stringify({ v: 1, unlocked: 9999, last: '<script>', settings: { music: 'loud', quality: 'ultra' }, levels: null }));
    s = new Save(); s.load();
    expect(s.data.unlocked).toBe(LEVELS.length); expect(s.data.last).toBe('1-1'); expect(s.data.settings.music).toBe(0); expect(s.data.settings.quality).toBe('auto'); expect(s.data.levels).toEqual({});
  });
  it('reset clears progress but keeps settings', () => {
    const s = new Save(); s.load(); s.data.settings.music = 0.2; s.complete('1-1', 1, 1, [], 1); s.reset();
    expect(s.data.unlocked).toBe(1); expect(s.data.settings.music).toBe(0.2);
  });
  it('achievements unlock once', () => {
    const s = new Save(); s.load(); s.complete('1-1', 1, 50, [true, true, true], 3);
    const run = { id: '1-1', boss: false, hits: 0, deaths: 0, time: 50, par: 110, relicsAll: true };
    const got = checkAchievements(s, run).map((a) => a.id);
    expect(got).toEqual(expect.arrayContaining(['first', 'relics', 'nohit', 'par']));
    expect(checkAchievements(s, run)).toEqual([]);
  });
});
