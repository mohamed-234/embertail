/** Central gameplay tuning. Every "feel" number lives here so balancing never means hunting through code. */
export const CFG = {
  step: 1 / 60, // fixed simulation step (seconds)
  player: {
    halfWidth: 0.34, height: 1.15,
    walk: 7.2, sprint: 10.6,
    accelGround: 70, accelAir: 34, accelIce: 7,
    gravity: 32, terminal: -30,
    jump: 12.6, doubleJump: 11.2, jumpCut: 8.5, // jumpCut: speed kept when jump is released early (a quick tap still gives a useful hop)
    coyote: 0.11, jumpBuffer: 0.13,
    dashSpeed: 19, dashTime: 0.17, dashCooldown: 0.7,
    whipTime: 0.3, whipCooldown: 0.42, whipRadius: 1.9,
    slamSpeed: -27, slamRadius: 3.0,
    maxHp: 5, lives: 5, invuln: 1.8, hurtStun: 0.32,
    landGrace: 0.75, // no damage for a moment after landing from a jump or climbing a ledge
    hangDrop: 1.0, climbTime: 0.2, // ledge grab: how far the feet hang below the edge, and how long the pull-up takes
    bounceStomp: 10.5, bouncePad: 19.5,
  },
  power: { magnet: 15, swift: 12, magnetRadius: 6, swiftMul: 1.28 },
  score: { ember: 10, enemy: 100, crystal: 50, relic: 500, boss: 2500, noDeath: 1000 },
  camera: { dist: 9.5, pitch: 0.42, height: 1.3, autoYaw: 1.15 },
  activeRange: 48, // enemies further than this from the player are frozen and hidden (cheap LOD)
};
