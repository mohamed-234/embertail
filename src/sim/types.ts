/** Plain-data description of a level. Produced by LevelBuilder, consumed by Sim (logic) and LevelView (graphics). */
import type { SolidKind } from '../physics/world';

export type ThemeId = 'meadow' | 'aqueduct' | 'foundry' | 'summit';
export type EnemyType = 'frostling' | 'spikeback' | 'bat' | 'spitter' | 'guard' | 'charger' | 'hopper';
export type PowerType = 'shield' | 'magnet' | 'swift';
export type BossAttack = 'slam' | 'volley' | 'charge' | 'rain' | 'summon' | 'sweep';
export type BossKind = 'golem' | 'serpent' | 'colossus' | 'warden';

export interface MoverSpec { dx: number; dy: number; dz: number; period: number; phase: number }

export interface SolidSpec {
  x: number; y: number; z: number; // centre x/z, y = top surface
  sx: number; sy: number; sz: number;
  kind: SolidKind;
  style?: 'ground' | 'stone' | 'wood' | 'metal' | 'ice';
  mover?: MoverSpec;
  conveyor?: { vx: number; vz: number };
  island?: boolean; // draw a tapered underside so it reads as a floating island
  arena?: boolean;
  branch?: boolean; // part of an optional side path (secrets), not the main route
}

export interface EnemySpec { type: EnemyType; x: number; y: number; z: number; bounds: [number, number, number, number] }

export type HazardSpec =
  | { type: 'spikes'; minX: number; maxX: number; minZ: number; maxZ: number; y: number }
  | { type: 'fire'; x: number; y: number; z: number; period: number; phase: number }
  | { type: 'saw'; x: number; y: number; z: number; dx: number; dz: number; period: number; phase: number }
  | { type: 'crusher'; x: number; y: number; z: number; sx: number; sz: number; period: number; phase: number };

export interface WindSpec { minX: number; maxX: number; minY: number; maxY: number; minZ: number; maxZ: number; fx: number; fy: number; fz: number; period: number }

export type PickupSpec =
  | { type: 'ember'; x: number; y: number; z: number }
  | { type: 'relic'; x: number; y: number; z: number; index: number }
  | { type: 'heart'; x: number; y: number; z: number }
  | { type: 'power'; x: number; y: number; z: number; power: PowerType }
  | { type: 'crystal'; x: number; y: number; z: number };

export interface CheckpointSpec { x: number; y: number; z: number; yaw: number }

export interface BossSpec {
  kind: BossKind; name: string; hp: number;
  x: number; y: number; z: number;
  bounds: [number, number, number, number];
  phases: BossAttack[][]; // attack rotation for each phase
  speed: number;
}

export interface LevelData {
  id: string; name: string; subtitle: string; world: number; theme: ThemeId;
  hint: string;
  par: number; // target time in seconds for the third star
  spawn: CheckpointSpec;
  killY: number;
  solids: SolidSpec[];
  enemies: EnemySpec[];
  hazards: HazardSpec[];
  winds: WindSpec[];
  pickups: PickupSpec[];
  checkpoints: CheckpointSpec[];
  goal: { x: number; y: number; z: number };
  boss?: BossSpec;
  relicCount: number;
}

/** Input for one simulation step, already converted to world space by the game. */
export interface SimInput {
  mx: number; mz: number; // desired move direction, length 0..1
  jump: boolean; jumpHeld: boolean; // jump = pressed this step
  sprint: boolean; whip: boolean; dash: boolean; slam: boolean;
}
export const emptyInput = (): SimInput => ({ mx: 0, mz: 0, jump: false, jumpHeld: false, sprint: false, whip: false, dash: false, slam: false });
