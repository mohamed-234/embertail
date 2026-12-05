/**
 * Enemy AI (pure logic). Each enemy is a small state machine:
 * patrol -> (detect player) -> chase / telegraph -> attack -> recover.
 * Ground enemies never leave the platform they were placed on, and every attack has a
 * visible wind-up, so encounters are readable and fair.
 */
import { angDiff, clamp, dampAngle } from '../core/math';
import type { Sim } from './Sim';
import type { EnemySpec, EnemyType } from './types';

export type EnemyState = 'patrol' | 'chase' | 'telegraph' | 'attack' | 'recover' | 'stunned' | 'dying';

interface Stats { hp: number; radius: number; height: number; speed: number; chase: number; detect: number; spiky?: boolean; flying?: boolean }
export const ENEMY_STATS: Record<EnemyType, Stats> = {
  frostling: { hp: 1, radius: 0.55, height: 0.9, speed: 1.5, chase: 2.7, detect: 6 },
  spikeback: { hp: 1, radius: 0.65, height: 0.8, speed: 1.3, chase: 0, detect: 0, spiky: true },
  bat: { hp: 1, radius: 0.55, height: 0.7, speed: 1.2, chase: 9, detect: 8, flying: true },
  spitter: { hp: 1, radius: 0.6, height: 1.2, speed: 0, chase: 0, detect: 15 },
  guard: { hp: 2, radius: 0.65, height: 1.3, speed: 1.3, chase: 2.3, detect: 6.5 },
  charger: { hp: 2, radius: 0.75, height: 1.1, speed: 1.4, chase: 10, detect: 8.5 },
  hopper: { hp: 1, radius: 0.55, height: 0.9, speed: 3.2, chase: 4, detect: 7 },
};

export class Enemy {
  type: EnemyType;
  st: Stats;
  x: number; y: number; z: number;
  homeX: number; homeY: number; homeZ: number;
  yaw = 0;
  hp: number;
  state: EnemyState = 'patrol';
  t = 0; // time in current state
  age = Math.random() * 10;
  dir = 1;
  axisX: boolean;
  vy = 0; air = false;
  tx = 0; ty = 0; tz = 0; // attack target / direction
  flash = 0;
  removed = false;
  lastWhip = -1;
  minion = false;
  constructor(spec: EnemySpec, public bounds = spec.bounds) {
    this.type = spec.type;
    this.st = ENEMY_STATS[spec.type];
    this.x = this.homeX = spec.x; this.y = this.homeY = spec.y; this.z = this.homeZ = spec.z;
    this.hp = this.st.hp;
    this.axisX = bounds[1] - bounds[0] >= bounds[3] - bounds[2];
    this.yaw = this.axisX ? -Math.PI / 2 : 0;
  }

  get alive() { return this.state !== 'dying' && !this.removed; }
  /** True while touching this enemy hurts the player. */
  get dangerous() { return this.state !== 'stunned' && this.state !== 'dying'; }

  /** Whether a tail whip coming from (px,pz) is blocked. */
  blocks(px: number, pz: number) {
    if (this.type === 'charger') return this.state === 'attack';
    if (this.type === 'guard' && this.state !== 'stunned') {
      const toP = Math.atan2(-(px - this.x), -(pz - this.z));
      return Math.abs(angDiff(this.yaw, toP)) < 1.0;
    }
    return false;
  }

  damage(n: number, sim: Sim, fromX: number, fromZ: number) {
    if (!this.alive) return;
    this.hp -= n;
    this.flash = 0.25;
    if (this.hp <= 0) {
      this.state = 'dying'; this.t = 0;
      sim.ev.emit('enemyDie', this.x, this.y, this.z, this.type);
    } else {
      this.state = 'stunned'; this.t = -0.4; // short extra stagger
      const dx = this.x - fromX, dz = this.z - fromZ, d = Math.hypot(dx, dz) || 1;
      this.move(dx / d * 1.2, dz / d * 1.2);
      sim.ev.emit('enemyHit', this.x, this.y, this.z, this.type);
    }
  }

  private move(dx: number, dz: number) {
    const b = this.bounds;
    const nx = clamp(this.x + dx, b[0], b[1]), nz = clamp(this.z + dz, b[2], b[3]);
    const blocked = nx !== this.x + dx || nz !== this.z + dz;
    this.x = nx; this.z = nz;
    return blocked;
  }
  private face(dx: number, dz: number, dt: number, rate = 10) {
    if (dx * dx + dz * dz > 1e-6) this.yaw = dampAngle(this.yaw, Math.atan2(-dx, -dz), rate, dt);
  }
  private set(s: EnemyState) { this.state = s; this.t = 0; }

  private patrol(dt: number) {
    const sp = this.st.speed * this.dir * dt;
    const blocked = this.axisX ? this.move(sp, 0) : this.move(0, sp);
    if (blocked) this.dir = -this.dir;
    this.face(this.axisX ? this.dir : 0, this.axisX ? 0 : this.dir, dt, 6);
  }

  update(dt: number, sim: Sim) {
    this.t += dt; this.age += dt;
    if (this.flash > 0) this.flash -= dt;
    if (this.state === 'dying') { if (this.t > 0.45) this.removed = true; return; }
    const p = sim.player.body;
    const dx = p.x - this.x, dz = p.z - this.z, dy = p.y - this.y;
    const dist = Math.hypot(dx, dz);
    const b = this.bounds;
    const seen = !sim.player.dead && !sim.player.safe && dist < this.st.detect && Math.abs(dy) < 3.2 &&
      (this.st.flying || this.type === 'spitter' || (p.x > b[0] - 1.5 && p.x < b[1] + 1.5 && p.z > b[2] - 1.5 && p.z < b[3] + 1.5));
    if (this.state === 'stunned') { if (this.t > 1.5) this.set('patrol'); return; }

    switch (this.type) {
      case 'spikeback':
        this.patrol(dt);
        break;
      case 'frostling':
      case 'guard':
        if (seen) {
          if (this.state !== 'chase') { this.set('chase'); sim.ev.emit('enemyAlert', this.x, this.y, this.z, this.type); }
          this.face(dx, dz, dt, this.type === 'guard' ? 4.5 : 10);
          if (dist > 0.7 && this.t > 0.7) this.move(dx / dist * this.st.chase * dt, dz / dist * this.st.chase * dt);
        } else { if (this.state === 'chase') this.set('patrol'); this.patrol(dt); }
        break;
      case 'hopper': {
        if (this.air) {
          this.vy -= 28 * dt; this.y += this.vy * dt;
          this.move(this.tx * dt, this.tz * dt);
          if (this.y <= this.homeY) { this.y = this.homeY; this.air = false; this.t = 0; sim.ev.emit('enemyLand', this.x, this.y, this.z); }
        } else if (this.t > (seen ? 0.9 : 1.2)) {
          let hx = this.axisX ? this.dir : 0, hz = this.axisX ? 0 : this.dir, sp = this.st.speed;
          if (seen && dist > 0.1) { hx = dx / dist; hz = dz / dist; sp = this.st.chase; }
          else {
            const edge = this.axisX ? (this.dir > 0 ? b[1] - this.x : this.x - b[0]) : (this.dir > 0 ? b[3] - this.z : this.z - b[2]);
            if (edge < 1.5) { this.dir = -this.dir; hx = -hx; hz = -hz; }
          }
          this.tx = hx * sp; this.tz = hz * sp; this.vy = 9; this.air = true;
          this.face(hx, hz, 1, 100);
        }
        break;
      }
      case 'charger':
        if (this.state === 'patrol') {
          this.patrol(dt);
          if (seen) { this.set('telegraph'); sim.ev.emit('enemyAlert', this.x, this.y, this.z, this.type); }
        } else if (this.state === 'telegraph') {
          this.face(dx, dz, dt, 12);
          if (this.t > 1.0) { const d = dist || 1; this.tx = dx / d; this.tz = dz / d; this.set('attack'); sim.ev.emit('enemyCharge', this.x, this.y, this.z); }
        } else if (this.state === 'attack') {
          const blocked = this.move(this.tx * this.st.chase * dt, this.tz * this.st.chase * dt);
          if (blocked || this.t > 1.6) { this.set('stunned'); this.t = 0; sim.ev.emit('enemyBonk', this.x, this.y, this.z); }
        }
        break;
      case 'spitter':
        if (dist > 0.1 && dist < this.st.detect) this.face(dx, dz, dt, 5);
        if (this.state === 'patrol') { if (seen && Math.abs(dy) < 6 && this.t > 0.6) this.set('telegraph'); }
        else if (this.state === 'telegraph') {
          if (this.t > 0.95) {
            const sx = this.x, sy = this.y + 0.9, sz = this.z;
            const ddx = p.x - sx, ddy = p.y + 0.5 - sy, ddz = p.z - sz, d = Math.hypot(ddx, ddy, ddz) || 1;
            sim.shoot(sx, sy, sz, ddx / d * 8, ddy / d * 8, ddz / d * 8);
            sim.ev.emit('enemyShoot', sx, sy, sz);
            this.set('recover');
          }
        } else if (this.t > 1.7) this.set('patrol');
        break;
      case 'bat':
        if (this.state === 'patrol') {
          this.x = this.homeX + Math.sin(this.age * 0.9) * 1.4; this.z = this.homeZ + Math.cos(this.age * 0.7) * 1.4;
          this.y = this.homeY + Math.sin(this.age * 2.2) * 0.25;
          this.face(dx, dz, dt, 4);
          if (seen && this.t > 1) { this.set('telegraph'); sim.ev.emit('enemyAlert', this.x, this.y, this.z, this.type); }
        } else if (this.state === 'telegraph') {
          this.face(dx, dz, dt, 14);
          this.y += dt * 1.2;
          if (this.t > 0.85) { this.tx = p.x; this.ty = p.y + 0.3; this.tz = p.z; this.set('attack'); }
        } else {
          const home = this.state === 'recover';
          const gx = home ? this.homeX : this.tx, gy = home ? this.homeY : this.ty, gz = home ? this.homeZ : this.tz;
          const ex = gx - this.x, ey = gy - this.y, ez = gz - this.z, d = Math.hypot(ex, ey, ez);
          const sp = (home ? 4.5 : this.st.chase) * dt;
          if (d <= sp || this.t > 2.5) { this.set(home ? 'patrol' : 'recover'); if (home) this.age = 0, this.homeX = this.x, this.homeZ = this.z - 1.4; }
          else { this.x += ex / d * sp; this.y += ey / d * sp; this.z += ez / d * sp; this.face(ex, ez, dt, 10); }
        }
        break;
    }
  }
}
