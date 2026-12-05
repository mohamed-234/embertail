/** World 2 - Sunken Aqueduct: gliding platforms, water channels that push you, saws and shield guards. */
import { LevelBuilder } from './LevelBuilder';
const S = { style: 'stone' as const };

export function level_2_1() {
  const b = new LevelBuilder('2-1', 'Sunken Arches', 'Ride the old waterways', 2, 'aqueduct', 115,
    'Shield guards block whips from the front. Stomp them, slam them, or get behind.');
  b.plat(9, 6, { style: 'stone' }).spawn().embers(3)
    .gap(3.4).arc(3, 3.4, 1.4).plat(6, 4, { style: 'stone' }).enemy('spitter', 0, 0.8)
    .corner('L', 3, 1).conveyor(9, 3.5, 3.5).embers(4)
    .gap(3.4).up(0.5).plat(5, 5, { style: 'stone' }).enemy('guard')
    .mover(3.6, 3.6, { f: 7, period: 4.6 }).ember()
    .gap(3).mover(3.6, 3.6, { r: 6, u: 2, period: 5 }).ember()
    .gap(2.5).plat(8, 6, { style: 'stone' }).checkpoint().enemy('frostling', 0.5, 0.7)
    .branch((s) => s.exit('L', 0.5).gap(3).up(-1.2).conveyor(7, 3, -3.2).gap(3).up(-0.5).plat(4, 4, { style: 'stone' }).relic().crystal(0.5, 0.7))
    .corner('R', 3.2, 1.2).plat(9, 4, { style: 'stone' }).saw(0.35, 2.4).saw(0.7, 2.4, 0.5).embers(3, 0, 0.45, 0.6)
    .gap(4).arc(3, 4, 1.6).up(1).plat(4, 4, { style: 'stone' }).enemy('spitter')
    .corner('R', 3.4, 1.4).conveyor(8, 3.2, -3).embers(4)
    .gap(3.2).up(1).plat(4, 4, { style: 'stone' }).gap(3.4).up(1.8).plat(4, 4, { style: 'stone' }).enemy('bat')
    .corner('L', 3, 1.6).plat(8, 6, { style: 'stone' }).checkpoint().heart(-0.5, 0.6).enemy('guard', 0.3, 0.75)
    .branch((s) => s.exit('R', 0.6).gap(3).mover(3, 3, { f: 6, u: 4, period: 5.5 }).gap(2).plat(4, 4, { style: 'stone' }).relic().power('swift', 0, 0.25))
    .gap(3).mover(3.4, 3.4, { f: 6, period: 4 }).gap(3).mover(3.4, 3.4, { f: -6, period: 4 }).gap(9.5)
    .plat(5, 5, { style: 'stone' }).enemy('spitter', 0, 0.7).crystal(-0.6, 0.3)
    .corner('L', 3, 0).crumble().gap(2.6).up(1).crumble().gap(2.6).up(1).crumble().gap(2.6).up(1).crumble()
    .gap(2.8).plat(7, 6, { style: 'stone' }).enemy('guard').enemy('bat', 0.6, 0.3)
    .branch((s) => s.exit('L', 0.5).gap(5.5).up(1).plat(3, 3, { style: 'stone' }).spikes(0, 0.4).gap(5).up(1.4).plat(4, 4, { style: 'stone' }).relic())
    // act 2: the pump court
    .corner('R', 3.2, 1).plat(12, 10, S).checkpoint(0, 0.12)
    .terrace(-0.55, 0.5, 3.4, 3.4, 1.6).enemy('spitter').base()
    .terrace(0.6, 0.75, 3, 3, 0.45).base()
    .enemy('guard', 0.25, 0.35)
    .gap(3.4).conveyor(8, 3.2, -3).saw(0.5, 2.2).embers(3, 0, 0.7, 0.9)
    .gap(3.6).up(1).plat(4, 4, S).enemy('bat')
    .corner('L', 3.4, 1).mover(3.4, 3.4, { u: 6, period: 5.5 })
    .gap(1.8).plat(6, 4, S).spikes(0.4, 0.6).embers(2, 0, 0.75, 0.9)
    .corner('R', 3.4, 0).mover(3.2, 3.2, { f: 6, period: 3.8 }).gap(3).mover(3.2, 3.2, { r: 5, period: 3.8 })
    .gap(3).up(0.8).plat(6, 6, S).enemy('guard').heart(0.6, 0.3)
    .gap(2.4).bounce().arc(3, 5, 2.5, 5)
    .gap(3).up(5.4).plat(12, 9, { style: 'stone' }).embers(5).goal(0.65);
  return b.build();
}

export function level_2_2() {
  const b = new LevelBuilder('2-2', 'Cistern Tower', 'Spiral to the top', 2, 'aqueduct', 120,
    'Dash through tight timing. An air dash can save a jump that falls short.');
  b.plat(8, 7, { style: 'stone' }).spawn().embers(3);
  // spiral climb around the tower
  for (let i = 0; i < 3; i++) {
    b.corner('R', 3, 1.6).plat(7, 4, { style: 'stone' }).embers(2);
    if (i === 0) b.enemy('frostling', 0, 0.7); else if (i === 1) b.saw(0.5, 2.2); else b.enemy('guard', 0, 0.6);
    b.gap(3.6).up(1.6).plat(4, 4, { style: 'stone' });
    if (i === 1) b.enemy('spitter');
  }
  b.corner('R', 3, 1.6).plat(8, 6, { style: 'stone' }).checkpoint().heart(0.6, 0.7)
    .branch((s) => s.exit('L', 0.5).gap(3.2).up(-1.4).crumble().gap(3).up(-1.2).crumble().gap(3).up(-1).plat(4, 4, { style: 'stone' }).relic().bounce())
    .mover(3.4, 3.4, { u: 7, period: 6 })
    .gap(1.8).plat(5, 4, { style: 'stone' }).enemy('spitter', 0, 0.7)
    .corner('L', 3.4, 0).conveyor(8, 3, -3.4).saw(0.6, 2).embers(3, 0, 0.1, 0.4)
    .gap(3.8).up(1.2).plat(4, 4, { style: 'stone' }).enemy('bat')
    .corner('L', 3.4, 1.4).mover(3.4, 3.4, { r: 5, period: 3.6 }).gap(3.2).mover(3.4, 3.4, { r: -5, period: 3.6 }).gap(3.2).mover(3.4, 3.4, { r: 5, period: 3.6, phase: 0.25 })
    .gap(3).up(1).plat(8, 6, { style: 'stone' }).checkpoint().enemy('guard', 0, 0.7).crystal(0.6, 0.4)
    .branch((s) => s.exit('R', 0.5).gap(6.2).plat(3, 3, { style: 'stone' }).ember().gap(6).up(1).plat(4, 4, { style: 'stone' }).relic().enemy('spikeback'))
    .corner('L', 3, 1.5).plat(10, 4, { style: 'stone' }).sawAlong(0, 0.15, 0.85, 3).spikes(0.42, 0.58, -1, -0.2).embers(4, 0.6)
    .gap(4.4).up(1.5).plat(4, 4, { style: 'stone' }).enemy('spitter')
    .corner('R', 3.2, 0).plat(3, 3, { style: 'stone' }).updraft(4, 10, 1.6).arc(4, 4, 0, 9)
    .gap(7.2).up(10).plat(7, 6, { style: 'stone' }).power('shield', 0, 0.4).enemy('guard', 0, 0.8)
    .branch((s) => s.exit('L', 0.5).gap(3).up(1.6).crumble().gap(3).up(1.6).crumble().gap(3).up(1.6).plat(3.5, 3.5, { style: 'stone' }).relic())
    .gap(4.8).arc(3, 4.8, 1.6).plat(4, 4, { style: 'stone' }).gap(5).arc(3, 5, 1.6).up(1).plat(4, 4, { style: 'stone' }).enemy('bat')
    // act 2: the high reservoir
    .gap(4).up(1.2).plat(10, 9, S).checkpoint(0, 0.15)
    .terrace(0.55, 0.6, 3.4, 3.4, 1.8).crystal().base().terrace(-0.6, 0.35, 2.8, 2.8, 0.9).ember().base()
    .enemy('guard', -0.15, 0.78)
    .corner('L', 3.4, 1.2).conveyor(7, 3, 3.6).saw(0.6, 2).embers(2, 0, 0.1, 0.3)
    .gap(4).up(1).crumble(3, 3).gap(3).up(1.2).crumble(3, 3).gap(3).up(1.2).plat(4, 4, S).enemy('spitter')
    .corner('R', 3.4, 1).mover(3.2, 3.2, { f: 7, u: 3, period: 5 })
    .gap(2.2).plat(5, 5, S).enemy('bat').embers(3)
    .gap(4).up(1.2).plat(12, 10, { style: 'stone' }).embers(5).goal(0.65);
  return b.build();
}

export function level_2_B() {
  const b = new LevelBuilder('2-B', 'Tidecoil', 'Serpent of the deep cistern', 2, 'aqueduct', 150,
    'Jump the sweeping beam. Whip incoming orbs to break them.');
  b.plat(8, 6, { style: 'stone' }).spawn().embers(3)
    .mover(3.6, 3.6, { f: 6, u: 2, period: 5 })
    .gap(2).plat(6, 6, { style: 'stone' }).checkpoint(0, 0.4).heart(0.5, 0.7).power('shield', -0.5, 0.7)
    .gap(2.5).plat(30, 30, { thick: 7, arena: true, style: 'stone' })
    .boss({ kind: 'serpent', name: 'TIDECOIL', hp: 7, speed: 3, phases: [['volley', 'sweep'], ['volley', 'rain', 'sweep'], ['sweep', 'volley', 'summon', 'rain']] });
  return b.build();
}
