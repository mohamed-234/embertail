import { describe, expect, it } from 'vitest';
import { LEVELS, loadLevel } from '../../src/levels';
import { validateLevel } from '../../src/levels/validate';

describe('levels', () => {
  for (const info of LEVELS) {
    it(`${info.id} ${info.name} is completable and well formed`, async () => {
      const d = await loadLevel(info.id);
      const r = validateLevel(d);
      if (!r.ok) console.log(info.id, r.problems);
      expect(r.problems).toEqual([]);
      expect(r.reachable).toBe(r.total); // no orphan platforms
      expect(!!d.boss).toBe(info.boss);
    });
  }
});
