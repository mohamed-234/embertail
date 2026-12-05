/**
 * Gameplay simulation of one level: physics world, player, moving platforms, hazards,
 * pickups, checkpoints, enemies, projectiles and the boss. It has no knowledge of graphics,
 * audio or the DOM - it only emits events - so it can run headless in automated tests.
 */
import { CFG } from '../config';
import { Emitter } from '../core/events';
import { TAU } from '../core/math';
import { depenetrate, makeSolid, PhysWorld, Solid } from '../physics/world';
import { Boss } from './Boss';
import { Enemy } from './Enemy';
import { Player } from './Player';
import type { CheckpointSpec, EnemyType, HazardSpec, LevelData, PickupSpec, SimInput, SolidSpec, WindSpec } from './types';

export interface Mover { solid: Solid; spec: SolidSpec; bx: number; by: number; bz: number; dx: number; dy: number; dz: number }
export interface Crumble { solid: Solid; t: number; state: 0 | 1 | 2; shake: number } // 0 idle, 1 shaking, 2 fallen
export interface Hazard { spec: HazardSpec; x: number; y: number; z: number; on: boolean; warn: boolean; k: number }
export interface Pickup { spec: PickupSpec; x: number; y: number; z: number; taken: boolean }
export interface Projectile { x: number; y: number; z: number; vx: number; vy: number; vz: number; life: number; active: boolean }
export interface Checkpoint { spec: CheckpointSpec; lit: boolean }

export class Sim {
  ev = new Emitter();
  phys = new PhysWorld();
  player: Player;
  movers: Mover[] = [];
  crumbles: Crumble[] = [];
  hazards: Hazard[] = [];
  winds: WindSpec[] = [];
  pickups: Pickup[] = [];
  checkpoints: Checkpoint[] = [];
  enemies: Enemy[] = [];
  projectiles: Projectile[] = [];
  boss: Boss | null = null;
  respawnAt: CheckpointSpec;
  time = 0;
  lives = CFG.player.lives;
  score = 0; embers = 0; kills = 0; deaths = 0; hits = 0;
  totalEmbers = 0;
  relics: boolean[];
  goalOpen: boolean;
  finished = false;
  over = false;
  private deadT = 0;
  windOn = true;

  constructor(public data: LevelData) {
    this.player = new Player(this.ev);
    this.relics = new Array(data.relicCount).fill(false);
    let id = 1;
    for (const s of data.solids) {
      const solid = makeSolid(id++, s.x, s.y, s.z, s.sx, s.sy, s.sz, s.kind);
      if (s.conveyor) { solid.cvx = s.conveyor.vx; solid.cvz = s.conveyor.vz; }
      const dyn = !!s.mover || s.kind === 'crumble';
      this.phys.add(solid, dyn);
      if (s.mover) this.movers.push({ solid, spec: s, bx: s.x, by: s.y, bz: s.z, dx: 0, dy: 0, dz: 0 });
      if (s.kind === 'crumble') this.crumbles.push({ solid, t: 0, state: 0, shake: 0 });
    }
    for (const h of data.hazards) this.hazards.push({ spec: h, x: 'x' in h ? h.x : 0, y: h.y, z: 'z' in h ? h.z : 0, on: h.type !== 'fire', warn: false, k: 0 });
    this.winds = data.winds;
    for (const p of data.pickups) { this.pickups.push({ spec: p, x: p.x, y: p.y, z: p.z, taken: false }); if (p.type === 'ember') this.totalEmbers++; }
    for (const c of data.checkpoints) this.checkpoints.push({ spec: c, lit: false });
    for (const e of data.enemies) this.enemies.push(new Enemy(e));
    for (let i = 0; i < 48; i++) this.projectiles.push({ x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, life: 0, active: false });
    if (data.boss) this.boss = new Boss(data.boss);
    this.goalOpen = !data.boss;
    this.respawnAt = data.spawn;
    this.player.place(data.spawn.x, data.spawn.y, data.spawn.z, data.spawn.yaw);
    this.updateMovers(0);
  }

  shoot(x: number, y: number, z: number, vx: number, vy: number, vz: number) {
    const p = this.projectiles.find((q) => !q.active);
    if (!p) return;
    p.x = x; p.y = y; p.z = z; p.vx = vx; p.vy = vy; p.vz = vz; p.life = 3.2; p.active = true;
  }

  spawnMinion(type: EnemyType, x: number, y: number, z: number, bounds: [number, number, number, number]) {
    const e = new Enemy({ type, x, y, z, bounds });
    e.minion = true;
    this.enemies.push(e);
    this.ev.emit('enemySpawn', e);
  }

  addScore(n: number) { this.score += n; }

  private updateMovers(dt: number) {
    const pb = this.player.body;
    for (const m of this.movers) {
      const mv = m.spec.mover!;
      const k = 0.5 - 0.5 * Math.cos(TAU * (this.time / mv.period + mv.phase));
      const nx = m.bx + mv.dx * k, ny = m.by + mv.dy * k, nz = m.bz + mv.dz * k;
      const s = m.solid;
      const cx = (s.minX + s.maxX) / 2, cz = (s.minZ + s.maxZ) / 2;
      m.dx = nx - cx; m.dy = ny - s.maxY; m.dz = nz - cz;
      s.minX += m.dx; s.maxX += m.dx; s.minZ += m.dz; s.maxZ += m.dz; s.minY += m.dy; s.maxY += m.dy;
      if (dt > 0) {
        if (pb.ground === s) { pb.x += m.dx; pb.z += m.dz; pb.y = s.maxY; }
        else depenetrate(pb, s);
      }
    }
  }

  private updateCrumbles(dt: number) {
    const g = this.player.body.ground;
    for (const c of this.crumbles) {
      if (c.state === 0) { if (g === c.solid) { c.state = 1; c.t = 0; this.ev.emit('crumbleStart', c); } }
      else if (c.state === 1) { c.t += dt; c.shake = c.t; if (c.t > 0.65) { c.state = 2; c.t = 0; c.solid.active = false; this.ev.emit('crumbleFall', c); } }
      else { c.t += dt; if (c.t > 3.6) { c.state = 0; c.t = 0; c.shake = 0; c.solid.active = true; this.ev.emit('crumbleBack', c); } }
    }
  }

  private respawn() {
    const c = this.respawnAt, pl = this.player;
    pl.place(c.x, c.y + 0.05, c.z, c.yaw);
    pl.invuln = 2;
    for (const p of this.projectiles) p.active = false;
    this.boss?.reset();
    this.ev.emit('respawn', c.x, c.y, c.z, c.yaw);
  }

  private collect(p: Pickup) {
    const pl = this.player, S = CFG.score;
    const s = p.spec;
    if (s.type === 'heart' && pl.hp >= CFG.player.maxHp) return;
    p.taken = true;
    switch (s.type) {
      case 'ember': this.embers++; this.addScore(S.ember); break;
      case 'relic': this.relics[s.index] = true; this.addScore(S.relic); break;
      case 'heart': pl.hp++; break;
      case 'power':
        if (s.power === 'shield') pl.shield = true;
        else if (s.power === 'magnet') pl.magnetT = CFG.power.magnet;
        else pl.swiftT = CFG.power.swift;
        break;
    }
    this.ev.emit('pickup', p, p.x, p.y, p.z);
  }

  private breakCrystal(p: Pickup) {
    p.taken = true;
    this.embers += 5; this.addScore(CFG.score.crystal + 5 * CFG.score.ember);
    this.ev.emit('crystalBreak', p, p.x, p.y, p.z);
  }

  step(dt: number, inp: SimInput) {
    if (this.over || this.finished) { this.time += 0; this.player.update(dt, inp, this.phys); return; }
    this.time += dt;
    const pl = this.player, b = pl.body;
    this.updateMovers(dt);
    this.updateCrumbles(dt);

    // wind and updrafts
    for (const w of this.winds) {
      const gust = w.period <= 0 || (this.time % w.period) < w.period * 0.6;
      if (gust && b.x > w.minX && b.x < w.maxX && b.y > w.minY && b.y < w.maxY && b.z > w.minZ && b.z < w.maxZ && !pl.dead) {
        const k = b.onGround ? 0.35 : 1;
        b.x += w.fx * k * dt; b.z += w.fz * k * dt;
        if (w.fy > 0 && !pl.slamming) b.vy = Math.min(b.vy + (w.fy + CFG.player.gravity) * dt, 9.5);
      }
    }

    const wasSlam = pl.slamming;
    pl.update(dt, inp, this.phys);
    const slamLanded = wasSlam && !pl.slamming && b.onGround;

    // death / respawn flow
    if (pl.dead) {
      this.deadT += dt;
      if (this.deadT > 1.7) {
        this.deadT = 0; this.deaths++; this.lives--;
        if (this.lives < 0) { this.over = true; this.ev.emit('gameOver'); return; }
        pl.dead = false; pl.hp = CFG.player.maxHp; pl.anim = 'idle';
        this.respawn();
      }
    } else if (b.y < this.data.killY) {
      this.ev.emit('fell', b.x, b.y, b.z);
      pl.hp--; this.hits++;
      if (pl.hp <= 0) { pl.kill(); b.vx = b.vz = 0; }
      else { this.respawn(); this.ev.emit('playerHurt', b.x, b.y, b.z, pl.hp); }
    }

    // hazards
    for (const h of this.hazards) {
      const s = h.spec;
      if (s.type === 'spikes') {
        if (!pl.dead && b.x + b.hw > s.minX && b.x - b.hw < s.maxX && b.z + b.hw > s.minZ && b.z - b.hw < s.maxZ && b.y < s.y + 0.45 && b.y > s.y - 0.3)
          if (pl.hurt(b.x - b.vx, b.z - b.vz)) { this.hits++; b.vy = 9; }
      } else if (s.type === 'fire') {
        const ph = ((this.time / s.period + s.phase) % 1 + 1) % 1;
        h.on = ph > 0.55; h.warn = ph > 0.38 && !h.on; h.k = h.on ? Math.min(1, (ph - 0.55) * 12) : 0;
        if (h.on && !pl.dead && Math.hypot(b.x - s.x, b.z - s.z) < 0.85 && b.y < s.y + 3 && b.y + b.h > s.y)
          if (pl.hurt(s.x, s.z)) this.hits++;
      } else if (s.type === 'saw') {
        const k = 0.5 - 0.5 * Math.cos(TAU * (this.time / s.period + s.phase));
        h.x = s.x + s.dx * k; h.z = s.z + s.dz * k; h.k = this.time;
        if (!pl.dead && Math.hypot(b.x - h.x, b.z - h.z) < 1.05 && b.y < s.y + 1.3 && b.y + b.h > s.y - 0.2)
          if (pl.hurt(h.x, h.z)) this.hits++;
      } else {
        // crusher: waits up, slams down, rests, rises. h.k = 0 (up) .. 1 (down)
        const ph = ((this.time / s.period + s.phase) % 1 + 1) % 1;
        const was = h.k;
        h.warn = ph > 0.42 && ph < 0.55;
        h.k = ph < 0.55 ? 0 : ph < 0.6 ? (ph - 0.55) / 0.05 : ph < 0.78 ? 1 : 1 - (ph - 0.78) / 0.22;
        if (was < 1 && h.k >= 1) this.ev.emit('crusherHit', s.x, s.y, s.z);
        const bottom = s.y + (1 - h.k) * 3.6;
        if (!pl.dead && b.x + b.hw > s.x - s.sx / 2 && b.x - b.hw < s.x + s.sx / 2 && b.z + b.hw > s.z - s.sz / 2 && b.z - b.hw < s.z + s.sz / 2 && b.y + b.h > bottom && b.y < bottom + 2.5 && ph >= 0.55 && ph < 0.78)
          if (pl.hurt(b.x - b.vx, b.z - b.vz)) this.hits++;
      }
    }

    // pickups
    const whipActive = pl.whipT > 0;
    for (const p of this.pickups) {
      if (p.taken) continue;
      const dx = b.x - p.x, dy = b.y + 0.6 - p.y, dz = b.z - p.z;
      const d2 = dx * dx + dy * dy + dz * dz;
      if (p.spec.type === 'crystal') {
        const hd = Math.hypot(dx, dz);
        if ((whipActive && hd < CFG.player.whipRadius + 0.3 && Math.abs(dy) < 1.8) || (slamLanded && hd < CFG.player.slamRadius)) this.breakCrystal(p);
        else if (hd < 0.95 && dy > -1.4 && dy < 0.9 && !pl.dead) { // solid-ish: push the player out
          const d = hd || 1; b.x = p.x + dx / d * 0.95; b.z = p.z + dz / d * 0.95;
        }
        continue;
      }
      if (pl.dead) continue;
      if (p.spec.type === 'ember' && pl.magnetT > 0 && d2 < CFG.power.magnetRadius ** 2) {
        const d = Math.sqrt(d2) || 1, sp = 16 * dt;
        p.x += dx / d * sp; p.y += dy / d * sp; p.z += dz / d * sp;
      }
      if (d2 < 1.15) this.collect(p);
    }

    // checkpoints + goal
    for (const c of this.checkpoints) {
      if (!c.lit && Math.hypot(b.x - c.spec.x, b.z - c.spec.z) < 2 && Math.abs(b.y - c.spec.y) < 2.5 && !pl.dead) {
        c.lit = true; this.respawnAt = c.spec;
        if (pl.hp < CFG.player.maxHp) pl.hp++;
        this.ev.emit('checkpoint', c, c.spec.x, c.spec.y, c.spec.z);
      }
    }
    const g = this.data.goal;
    if (this.goalOpen && !pl.dead && Math.hypot(b.x - g.x, b.z - g.z) < 1.9 && Math.abs(b.y - g.y) < 3) {
      this.finished = true; pl.victory = true;
      this.ev.emit('goal', g.x, g.y, g.z);
    }

    // enemies
    const range2 = CFG.activeRange * CFG.activeRange;
    const P = CFG.player;
    for (let i = this.enemies.length - 1; i >= 0; i--) {
      const e = this.enemies[i];
      if (e.removed) { this.enemies.splice(i, 1); this.ev.emit('enemyRemoved', e); continue; }
      const dx = b.x - e.x, dz = b.z - e.z;
      if (dx * dx + dz * dz > range2) continue;
      e.update(dt, this);
      if (!e.alive) continue;
      const hd = Math.hypot(dx, dz), dy = b.y - e.y;
      if (whipActive && e.lastWhip !== pl.whipId && hd < P.whipRadius + e.st.radius * 0.5 && dy > -1.6 && dy < e.st.height + 0.8) {
        e.lastWhip = pl.whipId;
        if (e.blocks(b.x, b.z)) { this.ev.emit('clang', e.x, e.y + 0.8, e.z); const d = hd || 1; b.vx = dx / d * 7; b.vz = dz / d * 7; }
        else this.hitEnemy(e, 1);
        continue;
      }
      if (slamLanded && hd < P.slamRadius && Math.abs(dy) < 1.5) { this.hitEnemy(e, 2); continue; }
      if (pl.dead || hd > e.st.radius + b.hw || dy > e.st.height || dy < -b.h) continue;
      const stomp = pl.slamming || (b.vy < -1 && dy > e.st.height * 0.45);
      if (stomp && !e.st.spiky) {
        this.hitEnemy(e, pl.slamming ? 2 : 1);
        pl.bounce(inp.jumpHeld ? 13 : P.bounceStomp);
        this.ev.emit('stomp', e.x, e.y + e.st.height, e.z);
      } else if (e.dangerous) { if (pl.hurt(e.x, e.z)) this.hits++; }
    }

    // boss
    if (this.boss) {
      const bo = this.boss;
      bo.update(dt, this);
      if (!bo.defeated && bo.state !== 'sleep') {
        const dx = b.x - bo.x, dz = b.z - bo.z, hd = Math.hypot(dx, dz);
        if (whipActive && bo.lastWhip !== pl.whipId && hd < P.whipRadius + bo.radius && b.y < bo.y + bo.height) {
          bo.lastWhip = pl.whipId;
          if (!bo.hit(this)) { this.ev.emit('clang', bo.x, bo.y + 1.5, bo.z); const d = hd || 1; b.vx = dx / d * 9; b.vz = dz / d * 9; }
        } else if (slamLanded && hd < P.slamRadius + bo.radius && bo.vulnerable) bo.hit(this);
        const before = pl.hp;
        bo.touch(this);
        if (pl.hp < before) this.hits++;
      }
      if (bo.state === 'dead' && !this.goalOpen) { this.goalOpen = true; this.addScore(CFG.score.boss); for (const e of this.enemies) if (e.alive) e.damage(9, this, e.x, e.z); }
    }

    // projectiles
    for (const p of this.projectiles) {
      if (!p.active) continue;
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.life -= dt;
      const dx = b.x - p.x, dy = b.y + 0.55 - p.y, dz = b.z - p.z, d = Math.hypot(dx, dy, dz);
      if (p.life <= 0) p.active = false;
      else if (whipActive && d < P.whipRadius) { p.active = false; this.ev.emit('deflect', p.x, p.y, p.z); this.addScore(20); }
      else if (d < 0.75 && !pl.dead) { p.active = false; if (pl.hurt(p.x - p.vx, p.z - p.vz)) this.hits++; }
    }
  }

  private hitEnemy(e: Enemy, n: number) {
    const b = this.player.body;
    e.damage(n, this, b.x, b.z);
    if (!e.alive) { this.kills++; this.addScore(CFG.score.enemy); }
  }
}
