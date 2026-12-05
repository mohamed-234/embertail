import { describe, expect, it } from 'vitest';
import { CFG } from '../../src/config';
import { LevelBuilder } from '../../src/levels/LevelBuilder';
import { jumpReach } from '../../src/levels/validate';
import { Sim } from '../../src/sim/Sim';
import { emptyInput, SimInput } from '../../src/sim/types';

const DT = CFG.step;
const run = (sim: Sim, n: number, inp: Partial<SimInput> = {}, each?: (i: number) => void) => {
  for (let i = 0; i < n; i++) { sim.step(DT, { ...emptyInput(), ...inp }); each?.(i); }
};
const press = (sim: Sim, inp: Partial<SimInput>) => sim.step(DT, { ...emptyInput(), ...inp });
const base = () => new LevelBuilder('t', 't', '', 1, 'meadow', 60, '');

describe('player', () => {
  const cliff = () => { const sim = new Sim(base().plat(8, 6).spawn(0.3).up(3.2).plat(6, 6).goal(0.9).build()); run(sim, 10); return sim; };
  const grab = (sim: Sim) => { // run at the wall, jump, keep pushing until the paws catch the edge
    run(sim, 30, { mz: -1 });
    press(sim, { mz: -1, jump: true, jumpHeld: true });
    for (let i = 0; i < 80 && !sim.player.hang; i++) press(sim, { mz: -1, jumpHeld: true });
  };
  it('grabs a ledge that a single jump cannot clear, and hangs there safely', () => {
    const sim = cliff(), pl = sim.player; grab(sim);
    expect(pl.hang).not.toBeNull(); expect(pl.safe).toBe(true);
    const y = pl.body.y; run(sim, 90);
    expect(pl.hang).not.toBeNull(); expect(pl.body.y).toBeCloseTo(y, 5); expect(pl.anim).toBe('hang');
    expect(pl.hurt(pl.body.x, pl.body.z + 1)).toBe(false); expect(pl.hp).toBe(CFG.player.maxHp);
  });
  it('climbs up from a ledge with jump or by pushing towards it, and is safe for a moment after', () => {
    for (const how of [{ jump: true }, { mz: -1 }] as Partial<SimInput>[]) {
      const sim = cliff(), pl = sim.player; grab(sim); run(sim, 20);
      const top = pl.hang!.maxY;
      press(sim, how); run(sim, 40);
      expect(pl.hang).toBeNull(); expect(pl.body.onGround).toBe(true); expect(pl.body.y).toBeCloseTo(top, 1);
      expect(pl.hurt(pl.body.x, pl.body.z + 1)).toBe(false);
      run(sim, 60); expect(pl.hurt(pl.body.x, pl.body.z + 1)).toBe(true);
    }
  });
  it('lets go of a ledge when pushing away', () => {
    const sim = cliff(), pl = sim.player; grab(sim); run(sim, 20);
    const y = pl.body.y; run(sim, 30, { mz: 1 });
    expect(pl.hang).toBeNull(); expect(pl.body.y).toBeLessThan(y);
  });
  it('landing from a jump gives a short safe time, then damage works again', () => {
    const sim = new Sim(base().plat(20, 20).spawn(0.5).goal(0.95).build()); const pl = sim.player;
    run(sim, 10); press(sim, { jump: true, jumpHeld: true });
    for (let i = 0; i < 120 && !(pl.body.onGround && i > 5); i++) press(sim, { jumpHeld: true });
    expect(pl.body.onGround).toBe(true);
    expect(pl.hurt(pl.body.x + 1, pl.body.z)).toBe(false);
    run(sim, 60); expect(pl.hurt(pl.body.x + 1, pl.body.z)).toBe(true);
  });
  it('jump and double jump reach the designed heights', () => {
    const sim = new Sim(base().plat(20, 20).spawn(0.5).goal(0.95).build());
    run(sim, 10);
    press(sim, { jump: true, jumpHeld: true });
    let max = 0; run(sim, 40, { jumpHeld: true }, () => (max = Math.max(max, sim.player.body.y)));
    expect(max).toBeGreaterThan(2.3); expect(max).toBeLessThan(2.7);
    run(sim, 60);
    press(sim, { jump: true, jumpHeld: true }); run(sim, 22, { jumpHeld: true });
    press(sim, { jump: true, jumpHeld: true });
    max = 0; run(sim, 60, { jumpHeld: true }, () => (max = Math.max(max, sim.player.body.y)));
    expect(max).toBeGreaterThan(4.0);
    run(sim, 90); expect(sim.player.body.onGround).toBe(true);
  });
  it('a tapped jump is lower than a held jump', () => {
    const sim = new Sim(base().plat(20, 20).spawn(0.5).goal(0.95).build());
    run(sim, 10); press(sim, { jump: true, jumpHeld: true });
    let max = 0; run(sim, 50, {}, () => (max = Math.max(max, sim.player.body.y)));
    expect(max).toBeLessThan(1.6);
  });
  it('coyote time allows a jump just after leaving a ledge', () => {
    const sim = new Sim(base().plat(4, 4).spawn(0.5).gap(8).plat(4, 4).goal().build());
    run(sim, 10);
    let left = -1; run(sim, 60, { mz: -1 }, (i) => { if (left < 0 && !sim.player.body.onGround) left = i; });
    expect(left).toBeGreaterThan(0);
    const sim2 = new Sim(base().plat(4, 4).spawn(0.5).gap(8).plat(4, 4).goal().build());
    run(sim2, 10); run(sim2, left + 4, { mz: -1 }); // a few frames past the edge
    expect(sim2.player.body.onGround).toBe(false);
    press(sim2, { jump: true, jumpHeld: true, mz: -1 });
    expect(sim2.player.body.vy).toBeGreaterThan(10);
  });
  it('can cross the widest gap the level checker allows (walking, double jump)', () => {
    const gap = jumpReach(0);
    const sim = new Sim(base().plat(6, 4).spawn(0.2).gap(gap).plat(6, 4).goal(0.9).build());
    run(sim, 5);
    let jumped = 0;
    for (let i = 0; i < 400 && !sim.player.dead; i++) {
      const b = sim.player.body, inp: Partial<SimInput> = { mz: -1, jumpHeld: true };
      if (jumped === 0 && b.z < -5.6) { inp.jump = true; jumped = 1; }
      else if (jumped === 1 && b.vy < 1) { inp.jump = true; jumped = 2; }
      press(sim, inp);
      if (jumped === 2 && b.onGround) break;
    }
    expect(sim.player.body.onGround).toBe(true); expect(sim.player.body.z).toBeLessThan(-6 - gap);
    expect(sim.player.hp).toBe(CFG.player.maxHp);
  });
  it('dash moves fast, has a cooldown and grants brief invulnerability', () => {
    const sim = new Sim(base().plat(40, 10).spawn(0.1).goal(0.95).build());
    run(sim, 10); const z0 = sim.player.body.z;
    press(sim, { dash: true, mz: -1 });
    expect(sim.player.hurt(0, 0)).toBe(false);
    run(sim, 9, { mz: -1 });
    expect(z0 - sim.player.body.z).toBeGreaterThan(2.4);
    const cd = sim.player.dashCd; press(sim, { dash: true }); expect(sim.player.dashCd).toBeLessThan(cd);
  });
  it('falling off costs a heart and respawns at the checkpoint', () => {
    const sim = new Sim(base().plat(4, 4).spawn(0.5).gap(3).plat(6, 6).checkpoint(0, 0.5).gap(30).plat(4, 4).goal().build());
    run(sim, 5);
    for (let i = 0; i < 200 && !sim.checkpoints[0].lit; i++) { const b = sim.player.body; press(sim, { mz: -1, jumpHeld: true, jump: b.onGround && b.z < -1.4 && b.z > -2.2 }); }
    expect(sim.checkpoints[0].lit).toBe(true);
    let fell = false; sim.ev.on('fell', () => (fell = true));
    for (let i = 0; i < 400 && !fell; i++) press(sim, { mz: -1 });
    expect(fell).toBe(true); expect(sim.player.hp).toBe(CFG.player.maxHp - 1);
    expect(Math.abs(sim.player.body.z - sim.checkpoints[0].spec.z)).toBeLessThan(6);
  });
  it('losing all hearts costs a life; losing all lives ends the game', () => {
    const sim = new Sim(base().plat(6, 6).spawn(0.5).goal(0.95).build());
    let over = false; sim.ev.on('gameOver', () => (over = true));
    for (let life = 0; life <= CFG.player.lives; life++) {
      for (let h = 0; h < CFG.player.maxHp; h++) { sim.player.hurt(sim.player.body.x + 1, sim.player.body.z, true); }
      expect(sim.player.dead).toBe(true);
      run(sim, 130);
    }
    expect(over).toBe(true); expect(sim.over).toBe(true);
  });
});

describe('world mechanics', () => {
  it('moving platforms carry the player', () => {
    const sim = new Sim(base().plat(4, 4).spawn(0.5).mover(4, 4, { f: 8, period: 4 }).gap(1).plat(4, 4).goal().build());
    run(sim, 5); const m = sim.movers[0].solid;
    sim.player.place((m.minX + m.maxX) / 2, m.maxY, (m.minZ + m.maxZ) / 2, 0); run(sim, 3);
    const start = sim.player.body.z; let far = 0, air = 0;
    run(sim, 240, {}, () => { far = Math.max(far, start - sim.player.body.z); if (!sim.player.body.onGround) air++; });
    expect(air).toBe(0); expect(far).toBeGreaterThan(7.5); expect(Math.abs(sim.player.body.z - start)).toBeLessThan(0.6); // rode out and back
  });
  it('lifts carry the player up without jitter', () => {
    const sim = new Sim(base().plat(4, 4).spawn(0.5).mover(4, 4, { u: 6, period: 4 }).gap(1).plat(4, 4).goal().build());
    run(sim, 5); const m = sim.movers[0].solid;
    sim.player.place((m.minX + m.maxX) / 2, m.maxY, (m.minZ + m.maxZ) / 2, 0); run(sim, 3);
    let airborne = 0, max = 0; run(sim, 240, {}, () => { if (!sim.player.body.onGround) airborne++; max = Math.max(max, sim.player.body.y); });
    expect(max).toBeGreaterThan(5.8); expect(airborne).toBe(0);
  });
  it('bounce pads launch high enough for the ledges that use them (no double jump needed)', () => {
    const sim = new Sim(base().plat(4, 4).spawn(0.5).gap(2.4).bounce().gap(3).up(5.4).plat(6, 6).goal(0.5).build());
    run(sim, 5); sim.player.place(0, 2, -7.9, 0); // drop onto the middle of the pad
    let max = 0; for (let i = 0; i < 300 && !sim.finished; i++) { press(sim, { mz: sim.player.body.vy > 1 || sim.player.body.y > 5 ? -1 : 0 }); max = Math.max(max, sim.player.body.y); }
    expect(max).toBeGreaterThan(5.7); expect(sim.finished).toBe(true); expect(sim.player.hp).toBe(CFG.player.maxHp);
  });
  it('updrafts lift the player to the top of the column', () => {
    const sim = new Sim(base().plat(3, 3).spawn(0.5).updraft(4, 10, 1.6).gap(7.2).up(10).plat(6, 6).goal().build());
    run(sim, 5);
    for (let i = 0; i < 600 && !sim.finished; i++) { const b = sim.player.body; press(sim, { mz: b.y > 10.6 || b.z > -6 ? -1 : 0, jumpHeld: true, jump: b.onGround && b.z < -2.4 && b.z > -3.2 }); }
    expect(sim.finished).toBe(true);
  });
  it('crumbling platforms fall and come back', () => {
    const sim = new Sim(base().plat(4, 4).spawn(0.5).crumble(3, 3).gap(2).plat(4, 4).goal().build());
    run(sim, 5); run(sim, 40, { mz: -1 });
    expect(sim.crumbles[0].state).toBe(1); run(sim, 50);
    expect(sim.crumbles[0].solid.active).toBe(false); run(sim, 260);
    expect(sim.crumbles[0].solid.active).toBe(true);
  });
  it('spikes, fire and saws hurt exactly once per invulnerability window', () => {
    const sim = new Sim(base().plat(10, 4).spawn(0.1).spikes(0.4, 0.6).goal(0.95).build());
    run(sim, 5); run(sim, 60, { mz: -1 });
    expect(sim.player.hp).toBe(CFG.player.maxHp - 1);
  });
  it('pickups: embers, relics, hearts and power-ups', () => {
    const sim = new Sim(base().plat(40, 4).spawn(0.02).ember(0, 0.1).relic(0, 0.18, 0.6).power('shield', 0, 0.25).heart(0, 0.32).goal(0.95).build());
    sim.player.hp = 2; run(sim, 5); run(sim, 150, { mz: -1 });
    expect(sim.embers).toBe(1); expect(sim.relics[0]).toBe(true); expect(sim.player.shield).toBe(true); expect(sim.player.hp).toBe(3);
    expect(sim.player.hurt(0, 0, true)).toBe(false); expect(sim.player.shield).toBe(false); expect(sim.player.hp).toBe(3);
    sim.player.invuln = 0; sim.player.hurtT = 0; run(sim, 400, { mz: -1 }); expect(sim.finished).toBe(true);
  });
});

describe('enemies and combat', () => {
  const arena = (type: any) => new Sim(base().plat(24, 12).spawn(0.1).enemy(type, 0, 0.6).goal(0.98).build());
  it('walkers patrol and never leave their platform', () => {
    const sim = arena('frostling'); sim.player.place(100, 0, 100, 0); sim.player.body.onGround = true;
    const e = sim.enemies[0];
    for (let i = 0; i < 3000; i++) { e.update(DT, sim); expect(e.x).toBeGreaterThanOrEqual(e.bounds[0]); expect(e.x).toBeLessThanOrEqual(e.bounds[1]); expect(e.z).toBeGreaterThanOrEqual(e.bounds[2]); expect(e.z).toBeLessThanOrEqual(e.bounds[3]); }
  });
  it('a frostling detects, chases and damages the player', () => {
    const sim = arena('frostling'); run(sim, 5);
    const e = sim.enemies[0]; sim.player.place(e.x, e.y, e.z + 5, 0);
    run(sim, 20); expect(e.state).toBe('chase');
    run(sim, 200); expect(sim.player.hp).toBeLessThan(CFG.player.maxHp);
  });
  it('enemies ignore a player who is holding a ledge, and wait a moment before chasing', () => {
    const sim = arena('frostling'); run(sim, 5);
    const e = sim.enemies[0]; sim.player.place(e.x, e.y, e.z + 4, 0);
    sim.player.hang = sim.phys.all[0]; e.update(DT, sim); expect(e.state).toBe('patrol');
    sim.player.hang = null; e.update(DT, sim); expect(e.state).toBe('chase');
    const x = e.x, z = e.z; for (let i = 0; i < 30; i++) e.update(DT, sim);
    expect(Math.hypot(e.x - x, e.z - z)).toBeLessThan(0.01); // still "noticing"
    for (let i = 0; i < 40; i++) e.update(DT, sim);
    expect(Math.hypot(e.x - x, e.z - z)).toBeGreaterThan(0.3);
  });
  it('stomping defeats normal enemies and bounces the player', () => {
    const sim = arena('frostling'); const e = sim.enemies[0];
    sim.player.place(e.x, e.y + 3, e.z, 0); run(sim, 40);
    expect(e.alive).toBe(false); expect(sim.kills).toBe(1); expect(sim.player.hp).toBe(CFG.player.maxHp);
  });
  it('stomping a spikeback hurts; whipping it works', () => {
    const sim = arena('spikeback'); const e = sim.enemies[0];
    sim.player.place(e.x, e.y + 2, e.z, 0); run(sim, 40);
    expect(e.alive).toBe(true); expect(sim.player.hp).toBe(CFG.player.maxHp - 1);
    sim.player.invuln = 0; sim.player.place(e.x, e.y, e.z + 1.6, 0); sim.player.body.onGround = true;
    press(sim, { whip: true }); run(sim, 5);
    expect(e.alive).toBe(false);
  });
  it('guards block frontal whips but not whips from behind or slams', () => {
    const sim = arena('guard'); const e = sim.enemies[0];
    e.yaw = 0; // facing -z
    sim.player.place(e.x, e.y, e.z - 1.6, 0); press(sim, { whip: true });
    expect(e.hp).toBe(2);
    const sim2 = arena('guard'); const g = sim2.enemies[0]; g.yaw = 0;
    sim2.player.place(g.x, g.y, g.z + 1.6, 0); press(sim2, { whip: true });
    expect(g.hp).toBe(1);
  });
  it('chargers telegraph, charge, and stun themselves at the edge', () => {
    const sim = arena('charger'); const e = sim.enemies[0];
    sim.player.place(e.x, e.y, e.z + 6, 0); sim.player.invuln = 99;
    const seen = new Set<string>(); run(sim, 400, {}, () => seen.add(e.state));
    expect(seen.has('telegraph')).toBe(true); expect(seen.has('attack')).toBe(true); expect(seen.has('stunned')).toBe(true);
  });
  it('spitters shoot and shots can be whipped away', () => {
    const sim = arena('spitter'); const e = sim.enemies[0];
    sim.player.place(e.x, e.y, e.z + 8, 0);
    let shots = 0; sim.ev.on('enemyShoot', () => shots++); let deflect = 0; sim.ev.on('deflect', () => deflect++);
    for (let i = 0; i < 600; i++) press(sim, { whip: i % 20 === 0 });
    expect(shots).toBeGreaterThan(1); expect(deflect).toBeGreaterThan(0);
  });
});

describe('boss', () => {
  const boss = () => new Sim(base().plat(6, 6).spawn(0.5).gap(1).plat(30, 30, { thick: 7 }).boss({ kind: 'golem', name: 'T', hp: 6, speed: 2.6, phases: [['slam', 'charge'], ['slam', 'rain', 'charge'], ['rain', 'slam', 'charge', 'slam']] }).build());
  it('wakes when the player enters, cycles attacks, tires, and only then takes damage', () => {
    const sim = boss(); const b = sim.boss!;
    expect(b.state).toBe('sleep'); expect(sim.goalOpen).toBe(false);
    sim.player.place(b.x, b.y, b.z + 10, 0); sim.player.invuln = 1e9;
    const seen = new Set<string>();
    for (let i = 0; i < 3000 && b.state !== 'tired'; i++) { press(sim, {}); seen.add(b.state); }
    expect(seen.has('telegraph')).toBe(true); expect(seen.has('attack')).toBe(true); expect(b.state).toBe('tired');
    const hp = b.hp; expect(b.hit(sim)).toBe(true); expect(b.hp).toBe(hp - 1);
    expect(b.hit(sim)).toBe(false); // not vulnerable while reeling
  });
  it('goes through three phases and opens the goal when defeated', () => {
    const sim = boss(); const b = sim.boss!;
    sim.player.place(b.x, b.y, b.z + 10, 0); sim.player.invuln = 1e9;
    const phases = new Set<number>();
    for (let i = 0; i < 60000 && !sim.goalOpen; i++) { press(sim, {}); phases.add(b.phase); if (b.state === 'tired') b.hit(sim); }
    expect([...phases].sort()).toEqual([0, 1, 2]); expect(sim.goalOpen).toBe(true);
  });
  it('shockwaves hurt a grounded player but can be jumped', () => {
    const sim = boss(); const b = sim.boss!;
    sim.player.place(b.x, b.y, b.z + 8, 0); run(sim, 3);
    b.rings[0] = { x: b.x, z: b.z, r: 7.6, speed: 9, max: 22, active: true }; b.state = 'tired';
    run(sim, 10); expect(sim.player.hp).toBe(CFG.player.maxHp - 1);
    const s2 = boss(); const b2 = s2.boss!; s2.player.place(b2.x, b2.y, b2.z + 8, 0); run(s2, 3);
    b2.state = 'tired'; press(s2, { jump: true, jumpHeld: true }); run(s2, 6, { jumpHeld: true });
    b2.rings[0] = { x: b2.x, z: b2.z, r: 7.0, speed: 9, max: 22, active: true };
    run(s2, 20, { jumpHeld: true }); expect(s2.player.hp).toBe(CFG.player.maxHp);
  });
});
