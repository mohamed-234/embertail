/** Level catalogue. Level code is loaded on demand, one small chunk per world (lazy loading). */
import type { LevelData, ThemeId } from '../sim/types';

export interface LevelInfo { id: string; name: string; world: number; theme: ThemeId; boss: boolean }
export const WORLD_NAMES = ['Sunpetal Meadows', 'Sunken Aqueduct', 'Gearworks Foundry', 'Frostspire Summit'];
export const LEVELS: LevelInfo[] = [
  { id: '1-1', name: 'First Light', world: 1, theme: 'meadow', boss: false },
  { id: '1-2', name: 'Windmill Heights', world: 1, theme: 'meadow', boss: false },
  { id: '1-B', name: 'Mossback', world: 1, theme: 'meadow', boss: true },
  { id: '2-1', name: 'Sunken Arches', world: 2, theme: 'aqueduct', boss: false },
  { id: '2-2', name: 'Cistern Tower', world: 2, theme: 'aqueduct', boss: false },
  { id: '2-B', name: 'Tidecoil', world: 2, theme: 'aqueduct', boss: true },
  { id: '3-1', name: 'Slag Works', world: 3, theme: 'foundry', boss: false },
  { id: '3-2', name: 'Molten Lift', world: 3, theme: 'foundry', boss: false },
  { id: '3-B', name: 'Cinderjack', world: 3, theme: 'foundry', boss: true },
  { id: '4-1', name: 'Glacier Stair', world: 4, theme: 'summit', boss: false },
  { id: '4-2', name: 'The Last Ascent', world: 4, theme: 'summit', boss: false },
  { id: '4-B', name: 'The Frost Warden', world: 4, theme: 'summit', boss: true },
];

const loaders = [() => import('./w1'), () => import('./w2'), () => import('./w3'), () => import('./w4')];

export async function loadLevel(id: string): Promise<LevelData> {
  const info = LEVELS.find((l) => l.id === id);
  if (!info) throw new Error('Unknown level ' + id);
  const mod: Record<string, () => LevelData> = await loaders[info.world - 1]() as any;
  const fn = mod['level_' + id.replace('-', '_')];
  if (!fn) throw new Error('Level builder missing for ' + id);
  return fn();
}
