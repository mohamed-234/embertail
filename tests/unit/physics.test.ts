import { describe, expect, it } from 'vitest';
import { makeBody, makeSolid, moveBody, PhysWorld } from '../../src/physics/world';

const world = () => { const w = new PhysWorld(); w.add(makeSolid(1, 0, 0, 0, 10, 1, 10)); return w; };
const settle = (w: PhysWorld, b: ReturnType<typeof makeBody>, n = 120) => { for (let i = 0; i < n; i++) { b.vy -= 32 / 60; moveBody(w, b, 1 / 60); } };

describe('physics', () => {
  it('a falling body lands on a platform and stays there', () => {
    const w = world(), b = makeBody(0.34, 1.15); b.y = 5;
    settle(w, b);
    expect(b.onGround).toBe(true); expect(b.y).toBeCloseTo(0, 5);
  });
  it('never tunnels through a floor at terminal velocity', () => {
    const w = world(), b = makeBody(0.34, 1.15); b.y = 60; b.vy = -30;
    for (let i = 0; i < 300; i++) { b.vy = Math.max(-30, b.vy - 32 / 60); moveBody(w, b, 1 / 60); }
    expect(b.y).toBeCloseTo(0, 5);
  });
  it('walls stop horizontal movement', () => {
    const w = world(); w.add(makeSolid(2, 3, 3, 0, 1, 3, 10));
    const b = makeBody(0.34, 1.15); settle(w, b, 5);
    for (let i = 0; i < 120; i++) { b.vx = 8; b.vy -= 32 / 60; moveBody(w, b, 1 / 60); }
    expect(b.x).toBeLessThanOrEqual(2.5 - 0.34 + 1e-6); expect(b.hitWall).toBe(true);
  });
  it('small ledges are stepped up automatically, tall ones are not', () => {
    const w = world(); w.add(makeSolid(2, 3, 0.4, 0, 2, 0.4, 10)); w.add(makeSolid(3, -3, 1.2, 0, 2, 1.2, 10));
    const b = makeBody(0.34, 1.15); settle(w, b, 5);
    for (let i = 0; i < 30; i++) { b.vx = 6; b.vy -= 32 / 60; moveBody(w, b, 1 / 60); }
    expect(b.y).toBeCloseTo(0.4, 5);
    const c = makeBody(0.34, 1.15); settle(w, c, 5);
    for (let i = 0; i < 60; i++) { c.vx = -6; c.vy -= 32 / 60; moveBody(w, c, 1 / 60); }
    expect(c.y).toBeCloseTo(0, 5); expect(c.x).toBeGreaterThan(-2.01 + 0.34 - 1e-6);
  });
  it('ceilings stop upward movement', () => {
    const w = world(); w.add(makeSolid(2, 0, 3, 0, 4, 1, 4));
    const b = makeBody(0.34, 1.15); settle(w, b, 5); b.vy = 14;
    let hit = false; for (let i = 0; i < 20; i++) { moveBody(w, b, 1 / 60); hit = hit || b.hitCeil; }
    expect(b.y + b.h).toBeLessThanOrEqual(2 + 1e-6); expect(hit).toBe(true);
  });
  it('inactive solids are ignored and groundBelow finds the surface', () => {
    const w = world(); const s = makeSolid(2, 0, 4, 0, 2, 1, 2); w.add(s, true);
    expect(w.groundBelow(0, 6, 0)).toBe(4);
    s.active = false;
    expect(w.groundBelow(0, 6, 0)).toBe(0);
    expect(w.groundBelow(50, 6, 0)).toBe(-Infinity);
  });
});
