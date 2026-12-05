import { describe, expect, it } from 'vitest';
import { LEVELS, loadLevel } from '../../src/levels';
import { runBot } from './bot';

describe('autopilot playthrough (real physics, start to goal)', () => {
  for (const info of LEVELS) {
    it(`${info.id} ${info.name} can be finished`, async () => {
      const r = runBot(await loadLevel(info.id));
      console.log(`  ${info.id}: finished=${r.finished} time=${r.time.toFixed(0)}s falls=${r.falls} ${JSON.stringify(r.fallsAt)} ${r.stuckAt}`);
      expect(r.stuckAt).toBe('');
      expect(r.finished).toBe(true);
    }, 60000);
  }
});
