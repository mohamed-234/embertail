/** World 1 - Sunpetal Meadows: floating grass islands, bounce caps and the first enemies. */
import { LevelBuilder } from './LevelBuilder';

export function level_1_1() {
  const b = new LevelBuilder('1-1', 'First Light', 'Run, jump and whip', 1, 'meadow', 95,
    'Press jump again in the air for a double jump. Fall short? Kiva grabs the edge — push forward to climb up.');
  b.plat(10, 7).spawn().embers(4)
    .gap(2.6).arc(3, 2.6, 1.2).plat(7, 5).enemy('frostling', 0, 0.6)
    .gap(3).up(1.2).plat(5, 4).embers(3)
    .corner('R', 2.6, 1.2).plat(8, 4).crystal(0.5, 0.6).embers(3, -0.4)
    .gap(3.6).arc(3, 3.6, 1.6).plat(6, 5).enemy('spikeback')
    .corner('L', 3, 1.5).plat(9, 5).checkpoint().embers(3, 0, 0.5, 0.9)
    .branch((s) => s.exit('L', 0.6).gap(3.4).up(-2.2).plat(4, 4).relic().crystal(-0.5, 0.3)) // secret ledge below
    .gap(2.4).bounce().arc(4, 5, 2.5, 5)
    .gap(3).up(5).plat(7, 5).enemy('frostling').embers(3)
    .corner('R', 2.8).crumble().ember().gap(2.3).crumble().ember().gap(2.3).crumble().ember()
    .gap(2.6).up(1).plat(7, 6).heart(0.5, 0.5).enemy('bat', 0, 0.5)
    .corner('R', 3, 1.5).plat(6, 4).embers(3)
    .mover(4, 4, { f: 8, period: 5 })
    .gap(2).plat(9, 7).checkpoint().enemy('frostling', 0.4, 0.75).enemy('spikeback', -0.4, 0.5)
    .branch((s) => s.exit('R', 0.5).gap(3).up(1.8).plat(3, 3).gap(3).up(1.8).plat(3, 3).ember().gap(3.2).up(1.6).plat(4, 4).relic().power('shield', 0, 0.2))
    .corner('L', 3, 2).plat(5, 4).embers(2)
    .steps(4, 3, 3.4, 2.8, 1.7)
    .gap(3).up(1).plat(9, 8).enemy('frostling', -0.5, 0.4).enemy('bat', 0.4, 0.7).crystal(0.6, 0.3).crystal(-0.6, 0.8)
    .branch((s) => s.exit('L', 0.5).gap(2.5).crumble().gap(2.5).crumble().gap(2.8).up(1).plat(3.5, 3.5).relic())
    // act 2: the hilltop garden
    .corner('R', 3, 0).plat(13, 11).checkpoint(0, 0.12)
    .terrace(-0.6, 0.45, 3.2, 3.2, 1.0).ember().base()
    .terrace(0.55, 0.6, 3.6, 3.6, 1.9).crystal().base()
    .terrace(0.6, 0.2, 2.6, 2.6, 0.45).base()
    .enemy('frostling', -0.1, 0.8).enemy('spikeback', 0, 0.42)
    .gap(3.2).up(1).plat(4, 4).embers(2)
    .corner('L', 3, 1.2).mover(3.6, 3.6, { f: 7, u: 2, period: 5 })
    .gap(2).plat(6, 5).enemy('bat')
    .gap(2.4).bounce().arc(3, 4, 2.5, 5)
    .gap(3).up(5.2).plat(7, 6).heart(0.5, 0.3).enemy('frostling', 0, 0.6)
    .gap(4.5).arc(4, 4.5, 1.5, -4).up(-4).plat(11, 9).embers(5).goal(0.7);
  return b.build();
}

export function level_1_2() {
  const b = new LevelBuilder('1-2', 'Windmill Heights', 'Climb to the mill', 1, 'meadow', 110,
    'Bounce caps launch you high. Spiky enemies cannot be stomped - whip them.');
  b.plat(8, 6).spawn().embers(3)
    .steps(2, 4, 4, 3, 1.6).enemy('frostling')
    .corner('L', 3, 1.5).plat(7, 4).embers(3).enemy('spikeback', 0, 0.7)
    .mover(3.6, 3.6, { u: 6.5, period: 6 })
    .gap(1.6).plat(8, 6).checkpoint().enemy('frostling', 0, 0.75)
    .branch((s) => s.exit('R', 0.5).gap(4).up(1).crumble().gap(3.2).up(1.2).plat(4, 4).relic().enemy('bat', 0, 0.5))
    .corner('L', 3, 0).mover(3.5, 3.5, { r: 5, period: 4 }).ember()
    .gap(3).mover(3.5, 3.5, { r: -5, period: 4, phase: 0.5 }).ember()
    .gap(3).up(0.8).plat(6, 5).enemy('bat', 0, 0.5).embers(3)
    .corner('R', 3, 1.2).plat(5, 4).spikes(0.35, 0.65).embers(2, 0, 0.1, 0.2)
    .gap(3.4).up(1.2).plat(5, 4).spikes(0.3, 0.7, -1, 0).embers(3, 0.5)
    .gap(2.4).bounce().arc(4, 6, 2.5, 5.5)
    .gap(3).up(5.4).plat(8, 7).checkpoint().heart(0.6, 0.7).enemy('spikeback', -0.4, 0.6)
    .branch((s) => s.exit('L', 0.3).gap(3.5).up(-1.5).plat(3, 3).gap(3.5).up(-1.5).plat(3, 3).ember().gap(3).up(-1).plat(5, 5).relic().crystal(0.5, 0.5).crystal(-0.5, 0.5).bounce())
    .corner('R', 3.2, 1).crumble(3, 3).gap(2.6).up(1).crumble(3, 3).gap(2.6).up(1).crumble(3, 3).ember()
    .gap(2.8).up(1).plat(6, 5).enemy('frostling').enemy('bat', 0.5, 0.8)
    .corner('L', 3, 0).plat(3, 3).updraft(4, 9, 1.5).arc(4, 4, 0, 8)
    .gap(7).up(9).plat(8, 6).embers(4).power('magnet', 0, 0.3)
    .mover(4, 4, { f: 9, u: 2, period: 6 }).ember(0, 0.5)
    .gap(2).plat(6, 5).enemy('spikeback').enemy('frostling', 0.5, 0.3)
    .branch((s) => s.exit('R', 0.5).gap(5.5).up(0.5).plat(3, 3).gap(5).up(1.5).plat(4, 4).relic())
    .corner('L', 3, 1.5).plat(4, 4).ember().steps(3, 3.2, 3.4, 3, 1.8)
    // act 2: the mill yard
    .gap(3).up(1).plat(11, 9).checkpoint(0, 0.15)
    .terrace(0.6, 0.5, 3, 3, 1.4).ember().base().terrace(-0.6, 0.7, 3, 3, 0.45).base()
    .enemy('frostling', -0.3, 0.35).enemy('bat', 0.3, 0.8)
    .corner('R', 3.2, 0.5).crumble(3, 3).gap(2.6).up(0.8).crumble(3, 3).gap(2.6).up(0.8).plat(4, 4).enemy('spikeback')
    .corner('L', 3.2, 1).mover(3.4, 3.4, { r: 5, period: 4 }).gap(3).up(1).mover(3.4, 3.4, { f: 6, period: 4.4 })
    .gap(2.4).plat(5, 5).embers(3).enemy('bat')
    .corner('L', 3, 1.4).plat(5, 4).spikes(0.3, 0.7, -1, 0).embers(2, 0.5)
    .gap(3).up(1).plat(12, 10).embers(5).goal(0.65);
  return b.build();
}

export function level_1_B() {
  const b = new LevelBuilder('1-B', 'Mossback', 'Guardian of the meadow', 1, 'meadow', 120,
    'Jump over shockwaves. When the boss is dizzy, whip it!');
  b.plat(9, 6).spawn().embers(3)
    .gap(3.2).up(1).plat(5, 5).power('shield')
    .gap(3.2).up(1).plat(6, 6).checkpoint(0, 0.4).heart(0.5, 0.7)
    .gap(2.5).plat(30, 30, { thick: 7, arena: true })
    .boss({ kind: 'golem', name: 'MOSSBACK', hp: 6, speed: 2.6, phases: [['slam', 'charge'], ['slam', 'rain', 'charge'], ['rain', 'slam', 'charge', 'slam']] });
  return b.build();
}
