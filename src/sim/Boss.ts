/**
 * Boss logic shared by all four bosses. A boss cycles: idle -> telegraph -> attack, and after
 * a few attacks becomes "tired" - the only time it can be damaged. Losing health moves it
 * through three phases; each phase unlocks a longer attack rotation and a faster pace.
 */
import { clamp, dampAngle, TAU } from '../core/math';
import type { Sim } from './Sim';
import type { BossAttack, BossSpec } from './types';

export type BossState = 'sleep' | 'intro' | 'idle' | 'telegraph' | 'attack' | 'tired' | 'hurt' | 'phase' | 'dying' | 'dead';
export interface Ring { x: number; z: number; r: number; speed: number; max: number; active: boolean }
export interface RainMark { x: number; z: number; t: number; active: boolean }

export class Boss {
  x: number; y: number; z: number; yaw = Math.PI;
  hp: number; maxHp: number;
  phase = 0;
  state: BossState = 'sleep';
  t = 0;
  attack: BossAttack | null = null;
  atkIdx = 0; atkCount = 0;
  rings: Ring[] = [];
  rain: RainMark[] = [];
  sweepOn = false; sweepAng = 0; sweepDir = 1; sweepLen = 13;
  cdx = 0; cdz = 0;
  flash = 0;
  radius = 1.9; height = 3.6;
  private fired = 0;
  private seed = 1;
  lastWhip = -1;

  constructor(public spec: BossSpec) {
    this.x = spec.x; this.y = spec.y; this.z = spec.z;
    this.hp = this.maxHp = spec.hp;
    for (let i = 0; i < 4; i++) this.rings.push({ x: 0, z: 0, r: 0, speed: 0, max: 0, active: false });
    for (let i = 0; i < 10; i++) this.rain.push({ x: 0, z: 0, t: 0, active: false });
  }

  get vulnerable() { return this.state === 'tired'; }
  get dangerous() { return this.state === 'idle' || this.state === 'telegraph' || this.state === 'attack' || this.state === 'phase'; }
  get defeated() { return this.state === 'dying' || this.state === 'dead'; }

  private rand() { this.seed = (this.seed * 16807) % 2147483647; return this.seed / 2147483647; }
  private set(s: BossState) { this.state = s; this.t = 0; }
  private ring(speed: number) {
    const r = this.rings.find((q) => !q.active);
    if (r) { r.x = this.x; r.z = this.z; r.r = 1.5; r.speed = speed; r.max = 22; r.active = true; }
  }

  /** Called when the player respawns: clear attacks so the fight restarts cleanly (health is kept). */
  reset() {
    for (const r of this.rings) r.active = false;
    for (const m of this.rain) m.active = false;
    this.sweepOn = false; this.atkCount = 0;
    if (!this.defeated && this.state !== 'sleep') this.set('idle');
  }

  /** Try to damage the boss. Returns false when the hit was blocked. */
  hit(sim: Sim): boolean {
    if (this.state !== 'tired') return false;
    this.hp--;
    this.flash = 0.35;
    sim.ev.emit('bossHit', this.x, this.y, this.z, this.hp / this.maxHp);
    if (this.hp <= 0) {
      this.set('dying');
      for (const r of this.rings) r.active = false;
      for (const m of this.rain) m.active = false;
      this.sweepOn = false;
      sim.ev.emit('bossDying', this.x, this.y, this.z);
    } else this.set('hurt');
    return true;
  }

  update(dt: number, sim: Sim) {
    this.t += dt;
    if (this.flash > 0) this.flash -= dt;
    const p = sim.player.body;
    const b = this.spec.bounds;
    const dx = p.x - this.x, dz = p.z - this.z, dist = Math.hypot(dx, dz) || 1;
    const ph = this.phase;

    // moving attack objects are simulated in every state so they finish naturally
    for (const r of this.rings) if (r.active) { r.r += r.speed * dt; if (r.r > r.max) r.active = false; }
    for (const m of this.rain) if (m.active) {
      m.t -= dt;
      if (m.t <= 0) { m.active = false; sim.ev.emit('rainHit', m.x, this.y, m.z); if (Math.hypot(p.x - m.x, p.z - m.z) < 1.7 && p.y < this.y + 3) sim.player.hurt(m.x, m.z); }
    }

    switch (this.state) {
      case 'sleep':
        if (p.x > b[0] && p.x < b[1] && p.z > b[2] && p.z < b[3] && p.y > this.y - 1) { this.set('intro'); sim.ev.emit('bossStart', this.spec.name); }
        return;
      case 'intro':
        this.yaw = dampAngle(this.yaw, Math.atan2(-dx, -dz), 5, dt);
        if (this.t > 2.2) this.set('idle');
        return;
      case 'idle': {
        this.yaw = dampAngle(this.yaw, Math.atan2(-dx, -dz), 6, dt);
        if (this.spec.kind === 'warden') {
          if (this.t - dt <= 0 && this.atkCount > 0) { // blink to a new spot before each attack
            sim.ev.emit('bossTeleport', this.x, this.y, this.z);
            this.x = b[0] + 3 + this.rand() * (b[1] - b[0] - 6); this.z = b[2] + 3 + this.rand() * (b[3] - b[2] - 6);
            sim.ev.emit('bossTeleport', this.x, this.y, this.z);
          }
        } else if (dist > 5) {
          const sp = this.spec.speed * (1 + ph * 0.2) * dt;
          this.x = clamp(this.x + dx / dist * sp, b[0] + 2, b[1] - 2); this.z = clamp(this.z + dz / dist * sp, b[2] + 2, b[3] - 2);
        }
        if (this.t > 1.25 - ph * 0.25) {
          const list = this.spec.phases[Math.min(ph, this.spec.phases.length - 1)];
          this.attack = list[this.atkIdx++ % list.length];
          this.set('telegraph');
          sim.ev.emit('bossTelegraph', this.x, this.y, this.z, this.attack);
        }
        return;
      }
      case 'telegraph':
        this.yaw = dampAngle(this.yaw, Math.atan2(-dx, -dz), 8, dt);
        if (this.t > 0.85 - ph * 0.1) {
          this.fired = 0;
          if (this.attack === 'charge') { this.cdx = dx / dist; this.cdz = dz / dist; }
          if (this.attack === 'sweep') { this.sweepOn = true; this.sweepAng = Math.atan2(dx, dz) + Math.PI * 0.6 * this.sweepDir; this.sweepDir = -this.sweepDir; }
          if (this.attack === 'rain') {
            const n = 4 + ph * 2;
            for (let i = 0; i < n; i++) {
              const m = this.rain[i]; const a = this.rand() * TAU, rr = i === 0 ? 0 : 2 + this.rand() * 5.5;
              m.x = clamp(p.x + Math.cos(a) * rr, b[0] + 1, b[1] - 1); m.z = clamp(p.z + Math.sin(a) * rr, b[2] + 1, b[3] - 1);
              m.t = 1.15 + i * 0.16; m.active = true;
            }
            sim.ev.emit('rainMark');
          }
          this.set('attack');
          sim.ev.emit('bossAttack', this.x, this.y, this.z, this.attack);
        }
        return;
      case 'attack': {
        let done = false;
        switch (this.attack) {
          case 'slam':
            if (this.fired === 0 && this.t > 0.4) { this.fired = 1; this.ring(9 + ph); sim.ev.emit('bossSlam', this.x, this.y, this.z); }
            if (this.fired === 1 && ph >= 1 && this.t > 0.95) { this.fired = 2; this.ring(11 + ph); sim.ev.emit('bossSlam', this.x, this.y, this.z); }
            done = this.t > (ph >= 1 ? 1.5 : 1.0);
            break;
          case 'volley': {
            const bursts = 1 + ph;
            if (this.fired < bursts && this.t > 0.15 + this.fired * 0.55) {
              const n = 3 + (this.fired % 2), base = Math.atan2(dx, dz), sp = 10 + ph;
              for (let i = 0; i < n; i++) {
                const a = base + (i - (n - 1) / 2) * 0.3;
                sim.shoot(this.x + Math.sin(a) * 2, this.y + 1.1, this.z + Math.cos(a) * 2, Math.sin(a) * sp, 0, Math.cos(a) * sp);
              }
              this.fired++;
              sim.ev.emit('enemyShoot', this.x, this.y + 1.5, this.z);
            }
            done = this.t > 0.5 + bursts * 0.55;
            break;
          }
          case 'charge': {
            const sp = (14 + ph * 2) * dt;
            const nx = this.x + this.cdx * sp, nz = this.z + this.cdz * sp;
            this.x = clamp(nx, b[0] + 2, b[1] - 2); this.z = clamp(nz, b[2] + 2, b[3] - 2);
            if (this.x !== nx || this.z !== nz) { sim.ev.emit('bossSlam', this.x, this.y, this.z); done = true; }
            if (this.t > 1.3) done = true;
            break;
          }
          case 'rain':
            done = this.t > 1.2;
            break;
          case 'summon':
            if (this.fired === 0 && this.t > 0.4) {
              this.fired = 1;
              const alive = sim.enemies.filter((e) => e.minion && e.alive).length;
              for (let i = 0; i < 2 && alive + i < 3; i++) {
                const a = this.rand() * TAU;
                sim.spawnMinion(this.spec.kind === 'warden' || this.spec.kind === 'colossus' ? 'hopper' : 'frostling',
                  clamp(this.x + Math.cos(a) * 4, b[0] + 1, b[1] - 1), this.y, clamp(this.z + Math.sin(a) * 4, b[2] + 1, b[3] - 1), b);
              }
            }
            done = this.t > 0.9;
            break;
          case 'sweep':
            this.sweepAng += (1.55 + ph * 0.25) * -this.sweepDir * dt;
            if (this.t > 3.0) { this.sweepOn = false; done = true; }
            break;
          default:
            done = true;
        }
        if (done) {
          this.atkCount++;
          if (this.atkCount >= 2 + ph) { this.atkCount = 0; this.set('tired'); sim.ev.emit('bossTired', this.x, this.y, this.z); }
          else this.set('idle');
        }
        return;
      }
      case 'tired':
        if (this.t > 3.0 - ph * 0.35) this.set('idle');
        return;
      case 'hurt':
        if (this.t > 0.9) {
          const np = Math.min(2, Math.floor((1 - this.hp / this.maxHp) * 3));
          if (np > this.phase) { this.phase = np; this.atkIdx = 0; this.set('phase'); this.ring(12); sim.ev.emit('bossPhase', this.x, this.y, this.z, np); }
          else this.set('idle');
        }
        return;
      case 'phase':
        if (this.t > 1.3) this.set('idle');
        return;
      case 'dying':
        if (this.t > 2.2) { this.set('dead'); sim.ev.emit('bossDefeated', this.x, this.y, this.z); }
        return;
    }
  }

  /** Damage checks against the player for rings, the sweep beam and body contact. */
  touch(sim: Sim) {
    const pl = sim.player, p = pl.body;
    if (pl.dead || this.defeated || this.state === 'sleep') return;
    const low = p.y < this.y + 0.75;
    for (const r of this.rings) if (r.active && low) {
      const d = Math.hypot(p.x - r.x, p.z - r.z);
      if (Math.abs(d - r.r) < 0.5) pl.hurt(r.x, r.z);
    }
    const dx = p.x - this.x, dz = p.z - this.z, dist = Math.hypot(dx, dz);
    if (this.sweepOn && low && dist > 1.2 && dist < this.sweepLen) {
      const ax = Math.sin(this.sweepAng), az = Math.cos(this.sweepAng);
      const along = dx * ax + dz * az, perp = Math.abs(dx * az - dz * ax);
      if (perp < 0.5 && (along > 0 || this.phase >= 2)) pl.hurt(p.x - az, p.z + ax);
    }
    if (dist < this.radius + 0.3 && p.y < this.y + this.height) {
      const above = p.y > this.y + this.height * 0.6 && p.vy < 0;
      if (above || pl.slamming) {
        const wasSlam = pl.slamming;
        if (this.vulnerable) this.hit(sim); else sim.ev.emit('clang', this.x, this.y + this.height, this.z);
        pl.bounce(12); p.vx = (dx / (dist || 1)) * 7; p.vz = (dz / (dist || 1)) * 7;
        if (wasSlam) sim.ev.emit('slamLand', p.x, p.y, p.z);
      } else if (this.dangerous) pl.hurt(this.x, this.z);
      else { const d = dist || 1; p.x = this.x + dx / d * (this.radius + 0.32); p.z = this.z + dz / d * (this.radius + 0.32); }
    }
  }
}
