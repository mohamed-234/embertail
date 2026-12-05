/**
 * Player controller (pure logic, no graphics).
 * Handles movement, jump / double jump with coyote time and input buffering, sprint,
 * dash, tail whip, ground slam, damage, knockback and invulnerability.
 */
import { CFG } from '../config';
import { approach, dampAngle } from '../core/math';
import type { Emitter } from '../core/events';
import { Body, makeBody, moveBody, PhysWorld } from '../physics/world';
import type { SimInput } from './types';

const P = CFG.player;
export type PlayerAnim = 'idle' | 'walk' | 'run' | 'jump' | 'fall' | 'land' | 'whip' | 'dash' | 'slam' | 'hurt' | 'dead' | 'victory';

export class Player {
  body: Body = makeBody(P.halfWidth, P.height);
  yaw = 0; // facing angle; 0 looks towards -z
  hp = P.maxHp;
  dead = false;
  victory = false;
  invuln = 0;
  hurtT = 0;
  jumpsLeft = 2;
  coyote = 0;
  buffer = 0;
  dashT = 0; dashCd = 0; airDashUsed = false; dashX = 0; dashZ = 0;
  whipT = 0; whipCd = 0; whipId = 0;
  slamming = false; slamRecover = 0;
  landT = 0;
  sprinting = false;
  shield = false; magnetT = 0; swiftT = 0;
  anim: PlayerAnim = 'idle';
  animT = 0;
  speed = 0; // horizontal speed, for animation
  stepDist = 0; // distance accumulator for footsteps
  private cutDone = false;

  constructor(private ev: Emitter) {}

  place(x: number, y: number, z: number, yaw: number) {
    const b = this.body;
    b.x = x; b.y = y; b.z = z; b.vx = b.vy = b.vz = 0; b.onGround = false; b.ground = null;
    this.yaw = yaw;
    this.dashT = 0; this.whipT = 0; this.slamming = false; this.hurtT = 0; this.jumpsLeft = 2;
  }

  /** Apply one hit. Returns true when damage was actually taken. */
  hurt(fromX: number, fromZ: number, force = false): boolean {
    if (this.dead || this.victory) return false;
    if (!force && (this.invuln > 0 || this.dashT > 0)) return false;
    const b = this.body;
    let dx = b.x - fromX, dz = b.z - fromZ;
    const d = Math.hypot(dx, dz) || 1;
    dx /= d; dz /= d;
    this.invuln = P.invuln;
    this.slamming = false; this.dashT = 0; this.whipT = 0;
    if (this.shield) {
      this.shield = false;
      b.vx = dx * 6; b.vz = dz * 6; b.vy = 6;
      this.ev.emit('shieldBreak', b.x, b.y, b.z);
      return false;
    }
    this.hp--;
    b.vx = dx * 8.5; b.vz = dz * 8.5; b.vy = 7.5;
    b.onGround = false;
    this.hurtT = P.hurtStun;
    this.ev.emit('playerHurt', b.x, b.y, b.z, this.hp);
    if (this.hp <= 0) this.kill();
    return true;
  }

  kill() {
    if (this.dead) return;
    this.dead = true;
    this.hp = 0;
    this.setAnim('dead');
    this.ev.emit('playerDied', this.body.x, this.body.y, this.body.z);
  }

  bounce(v: number) {
    this.body.vy = v;
    this.body.onGround = false;
    this.jumpsLeft = 1; // a stomp or bounce pad gives the double jump back
    this.airDashUsed = false;
    this.slamming = false;
    this.cutDone = true;
  }

  private setAnim(a: PlayerAnim) {
    if (this.anim !== a) { this.anim = a; this.animT = 0; }
  }

  update(dt: number, inp: SimInput, world: PhysWorld) {
    const b = this.body;
    this.animT += dt;
    if (this.invuln > 0) this.invuln -= dt;
    if (this.dashCd > 0) this.dashCd -= dt;
    if (this.whipCd > 0) this.whipCd -= dt;
    if (this.magnetT > 0) this.magnetT -= dt;
    if (this.swiftT > 0) this.swiftT -= dt;
    if (this.landT > 0) this.landT -= dt;
    if (this.slamRecover > 0) this.slamRecover -= dt;

    if (this.dead || this.victory) {
      b.vx = approach(b.vx, 0, 30 * dt); b.vz = approach(b.vz, 0, 30 * dt);
      b.vy = Math.max(b.vy - P.gravity * dt, P.terminal);
      moveBody(world, b, dt);
      this.setAnim(this.dead ? 'dead' : 'victory');
      return;
    }

    const wasGround = b.onGround;
    const control = this.hurtT <= 0 && this.slamRecover <= 0;
    if (this.hurtT > 0) this.hurtT -= dt;

    // --- timers for forgiving jumps
    if (b.onGround) { this.coyote = P.coyote; this.jumpsLeft = 2; this.airDashUsed = false; }
    else this.coyote -= dt;
    if (inp.jump) this.buffer = P.jumpBuffer;
    else this.buffer -= dt;

    // --- horizontal movement
    let mx = control ? inp.mx : 0, mz = control ? inp.mz : 0;
    const mag = Math.hypot(mx, mz);
    if (mag > 1) { mx /= mag; mz /= mag; }
    this.sprinting = inp.sprint && mag > 0.2;
    const top = (this.sprinting ? P.sprint : P.walk) * (this.swiftT > 0 ? CFG.power.swiftMul : 1);
    const ice = b.onGround && b.ground?.kind === 'ice';
    const accel = (ice ? P.accelIce : b.onGround ? P.accelGround : P.accelAir) * dt;

    if (this.dashT > 0) {
      this.dashT -= dt;
      b.vx = this.dashX * P.dashSpeed; b.vz = this.dashZ * P.dashSpeed; b.vy = 0;
      if (this.dashT <= 0) { b.vx *= 0.55; b.vz *= 0.55; }
    } else if (this.hurtT <= 0) {
      if (this.slamming) { b.vx = approach(b.vx, 0, 60 * dt); b.vz = approach(b.vz, 0, 60 * dt); }
      else { b.vx = approach(b.vx, mx * top, accel); b.vz = approach(b.vz, mz * top, accel); }
    }
    if (mag > 0.1 && this.dashT <= 0) this.yaw = dampAngle(this.yaw, Math.atan2(-mx, -mz), 16, dt);

    // --- dash
    if (control && inp.dash && this.dashCd <= 0 && this.dashT <= 0 && !this.slamming && (b.onGround || !this.airDashUsed)) {
      if (mag > 0.2) { this.dashX = mx / (mag > 1 ? 1 : mag); this.dashZ = mz / (mag > 1 ? 1 : mag); const n = Math.hypot(this.dashX, this.dashZ); this.dashX /= n; this.dashZ /= n; this.yaw = Math.atan2(-this.dashX, -this.dashZ); }
      else { this.dashX = -Math.sin(this.yaw); this.dashZ = -Math.cos(this.yaw); }
      this.dashT = P.dashTime; this.dashCd = P.dashCooldown;
      if (!b.onGround) this.airDashUsed = true;
      this.ev.emit('dash', b.x, b.y, b.z);
    }

    // --- jump / double jump
    if (control && this.buffer > 0 && !this.slamming) {
      if (this.coyote > 0) {
        b.vy = P.jump; this.jumpsLeft = 1; this.coyote = 0; this.buffer = 0; this.cutDone = false; this.dashT = 0;
        b.onGround = false;
        this.ev.emit('jump', b.x, b.y, b.z, 1);
      } else if (this.jumpsLeft > 0 && !wasGround) {
        b.vy = P.doubleJump; this.jumpsLeft = 0; this.buffer = 0; this.cutDone = false; this.dashT = 0;
        this.ev.emit('jump', b.x, b.y, b.z, 2);
      }
    }
    // releasing jump early gives a shorter hop
    if (!inp.jumpHeld && !this.cutDone && b.vy > P.jumpCut && !b.onGround) { b.vy = P.jumpCut; this.cutDone = true; }

    // --- slam (air only)
    if (control && inp.slam && !b.onGround && !this.slamming && this.dashT <= 0) {
      this.slamming = true; b.vy = P.slamSpeed; b.vx = 0; b.vz = 0;
      this.ev.emit('slamStart', b.x, b.y, b.z);
    }
    // --- whip
    if (control && inp.whip && this.whipCd <= 0 && !this.slamming) {
      this.whipT = P.whipTime; this.whipCd = P.whipCooldown; this.whipId++;
      this.ev.emit('whip', b.x, b.y, b.z);
    }
    if (this.whipT > 0) this.whipT -= dt;

    // --- gravity + integration
    if (this.dashT <= 0) b.vy = Math.max(b.vy - P.gravity * dt, this.slamming ? P.slamSpeed : P.terminal);
    const fallV = b.vy;
    if (b.onGround && b.ground?.kind === 'conveyor') { b.x += b.ground.cvx * dt; b.z += b.ground.cvz * dt; }
    moveBody(world, b, dt);

    // --- landing
    if (b.onGround && !wasGround) {
      if (this.slamming) {
        this.slamming = false; this.slamRecover = 0.22;
        this.ev.emit('slamLand', b.x, b.y, b.z);
      } else if (fallV < -6) {
        this.landT = 0.16;
        this.ev.emit('land', b.x, b.y, b.z, fallV);
      }
      if (b.ground?.kind === 'bounce') { this.bounce(P.bouncePad); this.ev.emit('bouncePad', b.x, b.y, b.z); }
    }

    // --- footsteps + animation state
    this.speed = Math.hypot(b.vx, b.vz);
    if (b.onGround && this.speed > 1) {
      this.stepDist += this.speed * dt;
      if (this.stepDist > (this.sprinting ? 2.3 : 1.9)) { this.stepDist = 0; this.ev.emit('step', b.x, b.y, b.z, b.ground?.kind ?? 'normal'); }
    }
    if (this.hurtT > 0) this.setAnim('hurt');
    else if (this.slamming || this.slamRecover > 0) this.setAnim('slam');
    else if (this.dashT > 0) this.setAnim('dash');
    else if (this.whipT > 0) this.setAnim('whip');
    else if (!b.onGround) this.setAnim(b.vy > 0 ? 'jump' : 'fall');
    else if (this.landT > 0) this.setAnim('land');
    else if (this.speed > 8.4) this.setAnim('run');
    else if (this.speed > 0.6) this.setAnim('walk');
    else this.setAnim('idle');
  }
}
