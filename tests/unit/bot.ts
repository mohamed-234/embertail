/**
 * Autopilot used by the automated tests: it plays a level from spawn to goal through the real
 * simulation (real physics, moving platforms, wind, ice, crumbling blocks). It is invulnerable to
 * enemies and traps - it proves that the route itself can be travelled - and it only walks
 * (never sprints or dashes), so a human always has more reach than the bot.
 */
import { CFG } from '../../src/config';
import { jumpReach } from '../../src/levels/validate';
import type { Solid } from '../../src/physics/world';
import { Sim } from '../../src/sim/Sim';
import { emptyInput, LevelData } from '../../src/sim/types';

export interface BotResult { finished: boolean; time: number; falls: number; stuckAt: string; fallsAt: Record<number, number> }

export function runBot(data: LevelData, maxSeconds = 900, trace?: (line: string) => void): BotResult {
  const sim = new Sim(data);
  sim.enemies.length = 0; // enemy behaviour is covered by its own tests; here they would only knock the autopilot around
  const solids = sim.phys.all, pl = sim.player, b = pl.body, g = CFG.player.gravity;
  const path: Solid[] = [];
  data.solids.forEach((s, i) => { if (!s.branch) path.push(solids[i]); });
  let pi = 0, falls = 0, wasAir = false, airT = 0, stuckT = 0, lx = 0, lz = 0;
  const pathIndexAt = (x: number, y: number, z: number) => path.findIndex((s) => x >= s.minX - 0.1 && x <= s.maxX + 0.1 && z >= s.minZ - 0.1 && z <= s.maxZ + 0.1 && Math.abs(s.maxY - y) < 0.6);
  const fallsAt: Record<number, number> = {};
  sim.ev.on('fell', () => { falls++; fallsAt[pi] = (fallsAt[pi] || 0) + 1; });
  sim.ev.on('respawn', (x: number, y: number, z: number) => { const k = pathIndexAt(x, y, z); pi = Math.max(0, k); airT = -0.5; });
  sim.ev.on('bouncePad', (x: number, _y: number, z: number) => { const k = path.findIndex((q) => q.kind === 'bounce' && x >= q.minX - 0.5 && x <= q.maxX + 0.5 && z >= q.minZ - 0.5 && z <= q.maxZ + 0.5); if (k >= 0) pi = k; });
  const inp = emptyInput();
  const steps = Math.round(maxSeconds / CFG.step);
  let bossKilled = false;
  for (let n = 0; n < steps && !sim.finished; n++) {
    pl.invuln = 5; pl.hp = CFG.player.maxHp; sim.lives = 3;
    if (sim.boss && !bossKilled && sim.boss.state !== 'sleep') { // the fight itself is covered by unit tests; here we only need the arena to open
      const bo = sim.boss; bo.state = 'tired'; if (bo.hit(sim) && bo.hp <= 0) bossKilled = true; bo.state = bo.hp > 0 ? 'tired' : bo.state;
    }
    if (b.onGround && b.ground) {
      let k = path.indexOf(b.ground);
      // standing on a hill block: count it as the platform underneath
      if (k < 0) k = path.findIndex((s) => b.x >= s.minX && b.x <= s.maxX && b.z >= s.minZ && b.z <= s.maxZ && s.maxY < b.y && b.y - s.maxY < 2.6);
      if (k >= 0) pi = k;
    }
    const cur = path[pi], next: Solid | undefined = path[pi + 1];
    const goal = data.goal;
    let tx: number, tz: number, top: number, d: number;
    if (next) {
      const m = Math.min(0.8, (next.maxX - next.minX) / 2 - 0.05, (next.maxZ - next.minZ) / 2 - 0.05);
      tx = Math.min(Math.max(b.x, next.minX + m), next.maxX - m); tz = Math.min(Math.max(b.z, next.minZ + m), next.maxZ - m); top = next.maxY;
      d = Math.hypot(Math.max(0, next.minX - b.x, b.x - next.maxX), Math.max(0, next.minZ - b.z, b.z - next.maxZ));
    } else { tx = goal.x; tz = goal.z; top = goal.y; d = 0; }
    const dy = top - b.y;
    // tall climbs use an updraft: ride it first
    let lift = false;
    if (next && dy > 3.4) for (const w of sim.winds) if (w.fy > 0 && Math.hypot((w.minX + w.maxX) / 2 - b.x, (w.minZ + w.maxZ) / 2 - b.z) < 14 && b.y < w.maxY - 0.6) { tx = (w.minX + w.maxX) / 2; tz = (w.minZ + w.maxZ) / 2; lift = true; d = Math.max(0, Math.hypot(tx - b.x, tz - b.z) - 1.5); }
    let mx = tx - b.x, mz = tz - b.z; const ml = Math.hypot(mx, mz);
    if (ml > 0.15) { mx /= ml; mz /= ml; } else { mx = mz = 0; }
    inp.jump = false; inp.jumpHeld = true;
    if (b.onGround) {
      airT = 0;
      const gr = b.ground!;
      // first walk to the spot on this platform that is closest to the target, then leave from there
      const wx = Math.min(Math.max(tx, gr.minX + 0.3), gr.maxX - 0.3), wz = Math.min(Math.max(tz, gr.minZ + 0.3), gr.maxZ - 0.3);
      const wl = Math.hypot(wx - b.x, wz - b.z);
      if (next && !lift && wl > 0.5 && gr !== next) { mx = (wx - b.x) / wl; mz = (wz - b.z) / wl; }
      const ax = b.x + mx * 0.55, az = b.z + mz * 0.55;
      const leaving = !(ax > gr.minX && ax < gr.maxX && az > gr.minZ && az < gr.maxZ);
      const reach = lift ? 3.2 : jumpReach(dy) / 0.78 * 0.8;
      const moving = !!next && next.dynamic && next.kind !== 'crumble';
      const vertical = moving && Math.abs(sim.movers.find((q) => q.solid === next)?.spec.mover?.dy ?? 0) > 0.5;
      const ok = next ? next.active && reach >= 0 && d <= (moving ? Math.min(reach, 4.6) : reach) && (!vertical || dy < 1.2) : true;
      if (leaving && next) {
        if (dy <= 0.45 && d <= 0.3) { /* just walk across */ }
        else if (ok) inp.jump = !wasAir || true;
        else { // wait (stay near the middle of a moving platform, stand still otherwise)
          if (gr.dynamic) { mx = (gr.minX + gr.maxX) / 2 - b.x; mz = (gr.minZ + gr.maxZ) / 2 - b.z; const l = Math.hypot(mx, mz); if (l > 0.3) { mx /= l; mz /= l; } else mx = mz = 0; }
          else { mx = -mx * 0.2; mz = -mz * 0.2; }
        }
      }
    } else {
      airT += CFG.step;
      const fallT = Math.sqrt((2 * Math.max(0, b.y - top)) / g);
      const short = d > CFG.player.walk * fallT * 0.75 || b.y < top + 0.15;
      const overCur = !!cur && b.x > cur.minX && b.x < cur.maxX && b.z > cur.minZ && b.z < cur.maxZ && b.y > cur.maxY; // still above the platform it left (hopping a hill)
      if (!lift && !overCur && pl.jumpsLeft > 0 && b.vy < 1 && short && airT > 0.12) inp.jump = true;
    }
    // blocked by a hill block: hop over it
    if (b.onGround && (mx || mz) && Math.hypot(b.x - lx, b.z - lz) < CFG.step * 1.5) { stuckT += CFG.step; if (stuckT > 0.25) { inp.jump = true; stuckT = 0; } } else stuckT = 0;
    lx = b.x; lz = b.z;
    wasAir = !b.onGround;
    inp.mx = mx; inp.mz = mz;
    trace?.(`pi=${pi} x=${b.x.toFixed(2)} y=${b.y.toFixed(2)} z=${b.z.toFixed(2)} vy=${b.vy.toFixed(1)} g=${b.onGround ? 1 : 0} j=${inp.jump ? 1 : 0} m=(${mx.toFixed(2)},${mz.toFixed(2)}) d=${d.toFixed(2)} dy=${dy.toFixed(2)} falls=${falls}`);
    sim.step(CFG.step, inp);
  }
  const nx = path[pi + 1];
  const info = nx ? ` next: ${nx.kind}${nx.dynamic ? ' moving' : ''} top=${nx.maxY.toFixed(1)} x=${nx.minX.toFixed(1)}..${nx.maxX.toFixed(1)} z=${nx.minZ.toFixed(1)}..${nx.maxZ.toFixed(1)}; cur top=${path[pi].maxY.toFixed(1)} x=${path[pi].minX.toFixed(1)}..${path[pi].maxX.toFixed(1)} z=${path[pi].minZ.toFixed(1)}..${path[pi].maxZ.toFixed(1)}` : '';
  const where = path[pi] ? `path platform ${pi}/${path.length - 1} near (${b.x.toFixed(1)}, ${b.y.toFixed(1)}, ${b.z.toFixed(1)})` + info : '?';
  return { finished: sim.finished, time: sim.time, falls, stuckAt: sim.finished ? '' : where, fallsAt };
}
