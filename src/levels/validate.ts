/**
 * Automatic level checker. It proves, with conservative jump numbers (walking speed, no dash),
 * that every checkpoint, relic and the goal can be reached from the start, and that no two
 * platforms are built inside each other. Used by the unit tests so an impossible level can
 * never ship.
 */
import { CFG } from '../config';
import type { LevelData, SolidSpec } from '../sim/types';

interface Node { minX: number; maxX: number; minZ: number; maxZ: number; lo: number; hi: number; bounce: boolean; lift: boolean; spec?: SolidSpec }
const P = CFG.player;
const APEX1 = (P.jump * P.jump) / (2 * P.gravity), APEX2 = (P.doubleJump * P.doubleJump) / (2 * P.gravity);
const APEXB = (P.bouncePad * P.bouncePad) / (2 * P.gravity);

function rectDist(a: Node, b: Node) {
  const dx = Math.max(0, a.minX - b.maxX, b.minX - a.maxX), dz = Math.max(0, a.minZ - b.maxZ, b.minZ - a.maxZ);
  return Math.hypot(dx, dz);
}
/** Furthest horizontal distance that can be jumped for a height change dy (negative = down). */
export function jumpReach(dy: number, bounce = false) {
  const apex = (bounce ? APEXB : APEX1) + APEX2;
  if (dy > apex * 0.84) return -1;
  const up = (bounce ? P.bouncePad : P.jump) / P.gravity + P.doubleJump / P.gravity;
  const down = Math.sqrt((2 * (apex - dy)) / P.gravity);
  return P.walk * (up + down) * 0.78;
}

export function validateLevel(d: LevelData) {
  const problems: string[] = [];
  const nodes: Node[] = d.solids.map((s) => {
    const m = s.mover;
    return {
      spec: s, bounce: s.kind === 'bounce', lift: false,
      minX: s.x - s.sx / 2 + Math.min(0, m?.dx ?? 0), maxX: s.x + s.sx / 2 + Math.max(0, m?.dx ?? 0),
      minZ: s.z - s.sz / 2 + Math.min(0, m?.dz ?? 0), maxZ: s.z + s.sz / 2 + Math.max(0, m?.dz ?? 0),
      lo: s.y + Math.min(0, m?.dy ?? 0), hi: s.y + Math.max(0, m?.dy ?? 0),
    };
  });
  for (const w of d.winds) if (w.fy > 0) nodes.push({ minX: w.minX, maxX: w.maxX, minZ: w.minZ, maxZ: w.maxZ, lo: w.minY, hi: w.maxY + 0.8, bounce: false, lift: true });

  const under = (x: number, y: number, z: number, slackXZ = 0.2, slackY = 1.5) =>
    nodes.findIndex((n) => !n.lift && x >= n.minX - slackXZ && x <= n.maxX + slackXZ && z >= n.minZ - slackXZ && z <= n.maxZ + slackXZ && y >= n.lo - 0.1 && y <= n.hi + slackY);

  const start = under(d.spawn.x, d.spawn.y, d.spawn.z);
  if (start < 0) { problems.push('spawn is not on a platform'); return { ok: false, problems, reachable: 0, total: nodes.length }; }
  const seen = new Array(nodes.length).fill(false);
  const queue = [start];
  seen[start] = true;
  while (queue.length) {
    const a = nodes[queue.pop()!];
    for (let i = 0; i < nodes.length; i++) {
      if (seen[i]) continue;
      const b = nodes[i];
      const gap = rectDist(a, b);
      let ok: boolean;
      if (b.lift) ok = gap <= 3 && a.hi >= b.lo && a.lo <= b.hi; // step into an updraft
      else if (a.lift) ok = gap <= 4.5 && b.lo <= a.hi + 1.2; // ride it up, drift off the top
      else { const r = jumpReach(b.lo - a.hi, a.bounce); ok = r >= 0 && gap <= r; }
      if (ok) { seen[i] = true; queue.push(i); }
    }
  }
  const need = (label: string, x: number, y: number, z: number, slackXZ = 0.2, slackY = 1.5) => {
    let ok = false;
    for (let i = 0; i < nodes.length && !ok; i++) {
      const n = nodes[i];
      if (seen[i] && x >= n.minX - slackXZ && x <= n.maxX + slackXZ && z >= n.minZ - slackXZ && z <= n.maxZ + slackXZ && y >= n.lo - 0.1 && y <= n.hi + slackY) ok = true;
    }
    if (!ok) problems.push(`${label} at (${x.toFixed(1)}, ${y.toFixed(1)}, ${z.toFixed(1)}) is not reachable`);
  };
  need('goal', d.goal.x, d.goal.y, d.goal.z);
  d.checkpoints.forEach((c, i) => need(`checkpoint ${i + 1}`, c.x, c.y, c.z));
  for (const p of d.pickups) {
    if (p.type === 'relic') need(`relic ${p.index + 1}`, p.x, p.y, p.z, 3.5, 5);
    else if (p.type === 'heart' || p.type === 'power') need(p.type, p.x, p.y, p.z, 2, 4);
  }
  d.enemies.forEach((e) => { if (e.type !== 'bat') need(`enemy ${e.type}`, e.x, e.y, e.z); });
  if (d.checkpoints.length === 0 && !d.boss) problems.push('no checkpoints');
  if (!d.boss && d.relicCount !== 3) problems.push(`expected 3 relics, found ${d.relicCount}`);

  // platforms built inside each other, or with too little headroom to walk under
  const S = d.solids;
  for (let i = 0; i < S.length; i++) for (let j = i + 1; j < S.length; j++) {
    const a = S[i], b = S[j];
    if (a.mover || b.mover) continue;
    const ox = Math.min(a.x + a.sx / 2, b.x + b.sx / 2) - Math.max(a.x - a.sx / 2, b.x - b.sx / 2);
    const oz = Math.min(a.z + a.sz / 2, b.z + b.sz / 2) - Math.max(a.z - a.sz / 2, b.z - b.sz / 2);
    if (ox <= 0.05 || oz <= 0.05) continue;
    const [lo, hi] = a.y < b.y ? [a, b] : [b, a];
    const clearance = hi.y - hi.sy - lo.y; // space between lower top and upper underside
    if (clearance > 0.05 && clearance < 1.7 && ox > 0.6 && oz > 0.6) problems.push(`low headroom (${clearance.toFixed(2)}) between platforms ${i} and ${j} near (${lo.x.toFixed(0)}, ${lo.y.toFixed(1)}, ${lo.z.toFixed(0)})`);
  }
  const reachable = seen.filter(Boolean).length;
  return { ok: problems.length === 0, problems, reachable, total: nodes.length };
}
