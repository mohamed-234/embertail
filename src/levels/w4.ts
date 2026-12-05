/** World 4 - Frostspire Summit: slippery ice, gusting wind, fragile ledges and the Frost Warden. */
import { LevelBuilder } from './LevelBuilder';
const I = { style: 'ice' as const };

export function level_4_1() {
  const b = new LevelBuilder('4-1', 'Glacier Stair', 'Ice gives no grip', 4, 'summit', 165,
    'On ice you slide - start turning and stopping early. Wind blows in gusts: wait for the calm.');
  b.plat(9, 6, I).spawn().embers(3)
    .gap(3.6).up(1).ice(8, 4).embers(4).enemy('hopper', 0, 0.7)
    .corner('L', 3.4, 1.4).ice(6, 4).spikes(0.75, 1).embers(2, 0, 0.2, 0.4)
    .gap(4.4).arc(3, 4.4, 1.6).up(1).plat(5, 5, I).enemy('spitter', 0, 0.7)
    .corner('R', 3.4, 1.5).plat(10, 4, I).wind(5, 0, 4).embers(4)
    .gap(4.2).up(1).plat(8, 6, I).checkpoint().enemy('hopper', 0.4, 0.7).enemy('spikeback', -0.4, 0.5)
    .branch((s) => s.exit('L', 0.5).gap(3.4).up(-1.5).ice(6, 3).gap(3.6).up(-1).plat(4, 4, I).relic().crystal(0.5, 0.6).crystal(-0.5, 0.6))
    .corner('R', 3.2, 1.6).crumble(3, 3).gap(3).up(1.6).crumble(3, 3).gap(3).up(1.6).crumble(3, 3).gap(3).up(1.4)
    .plat(6, 5, I).enemy('guard')
    .corner('L', 3.6, 1).ice(9, 3.4).saw(0.5, 2.4).embers(3, 0, 0.7, 0.9)
    .gap(4.8).arc(3, 4.8, 1.6).up(0.5).mover(3.4, 3.4, { f: 7, u: 3, period: 5 })
    .gap(2.4).plat(8, 6, I).checkpoint().heart(0.6, 0.6).enemy('charger', -0.2, 0.7)
    .branch((s) => s.exit('R', 0.4).gap(3.2).up(1.8).crumble().gap(3.2).up(1.8).crumble().gap(3.2).up(1.8).plat(4, 4, I).relic().power('swift', 0, 0.25))
    .corner('L', 3.4, 1.4).plat(4, 4, I).wind(0, -4, 3.6)
    .gap(4.2).up(1.4).plat(4, 4, I).wind(4.5, 0, 3.6).gap(4.2).up(1.4).plat(4, 4, I).enemy('bat')
    .corner('R', 3.6, 1.2).ice(10, 4).enemy('hopper', 0, 0.4).enemy('hopper', 0, 0.8).spikes(0.45, 0.55, -1, 0)
    .branch((s) => s.exit('L', 0.5).gap(6.2).up(0.5).ice(3.5, 3.5).gap(6).up(1.2).plat(4, 4, I).relic())
    // act 2: the frozen terrace
    .corner('R', 3.4, 1).plat(12, 10, I).checkpoint(0, 0.12)
    .terrace(-0.55, 0.5, 3.4, 3.4, 1.6).enemy('spitter').base()
    .terrace(0.6, 0.7, 3, 3, 0.9).ember().base()
    .enemy('hopper', 0.25, 0.3)
    .gap(3.6).up(0.6).ice(8, 4.4).wind(-3.2, 0, 3.4).embers(3)
    .gap(4.2).up(1).crumble(3, 3).gap(3.2).up(1.2).crumble(3, 3).gap(3.2).up(1.2).plat(4, 4, I).enemy('bat')
    .corner('L', 3.6, 1.2).mover(3.2, 3.2, { r: 5, period: 3.6 }).gap(3.2).up(1).ice(6, 4).enemy('guard').heart(0.6, 0.3)
    .gap(2.4).bounce().arc(3, 5, 2.5, 5)
    .gap(3).up(5.4).plat(12, 9, I).embers(5).goal(0.65);
  return b.build();
}

export function level_4_2() {
  const b = new LevelBuilder('4-2', 'The Last Ascent', 'Everything you have learned', 4, 'summit', 145,
    'Stay calm. Every hazard here has a rhythm - watch one full cycle before you go.');
  b.plat(8, 6, I).spawn().embers(3)
    .gap(4).up(1.5).crumble(3, 3).gap(3.4).up(1.5).crumble(3, 3).gap(3.4).up(1.5).ice(6, 4).enemy('hopper')
    .corner('R', 3.6, 1.5).mover(3.2, 3.2, { r: 5, period: 3.4 }).gap(3.6).up(1).mover(3.2, 3.2, { r: -5, period: 3.4, phase: 0.4 })
    .gap(3.4).up(1).plat(7, 5, I).wind(-5, 0, 3.6).enemy('spitter', 0, 0.8)
    .corner('L', 3.6, 1.5).ice(9, 3.4).saw(0.3, 2.2).saw(0.7, 2.2, 0.5).embers(2, 0, 0.45, 0.55)
    .gap(4.6).up(1.2).plat(8, 6, I).checkpoint().heart(0.6, 0.7).enemy('guard', -0.2, 0.7)
    .branch((s) => s.exit('R', 0.5).gap(4).up(-1.5).crumble().gap(3.6).up(-1.5).crumble().gap(3.6).up(-1).plat(4, 4, I).relic().enemy('spikeback').bounce())
    .corner('L', 3.4, 0).plat(3, 3, I).updraft(4, 10, 1.6).arc(4, 4, 0, 9)
    .gap(7.2).up(10).plat(5, 5, I).enemy('bat')
    .corner('R', 3.8, 1.4).ice(8, 3.6).wind(4.5, 0, 3.2).spikes(0.45, 0.6, -1, -0.3).embers(3, 0.5)
    .gap(5).arc(3, 5, 1.6).up(1).plat(4, 4, I).crusher(0.5, 2.6)
    .gap(4.4).up(1.4).plat(4, 4, I).crusher(0.5, 2.6, 0.5).gap(4.4).up(1.4).plat(8, 6, I).checkpoint().enemy('charger', 0, 0.7)
    .branch((s) => s.exit('L', 0.5).gap(3.4).mover(3, 3, { f: 7, u: -3, period: 5 }).gap(2.4).ice(4, 4).relic().power('shield', 0, 0.25).crystal(0.6, 0.7))
    .corner('R', 3.4, 1.6).plat(3.4, 3.4, I).fire(0, 0.5, 2.4).gap(4.4).up(1.6).plat(3.4, 3.4, I).fire(0, 0.5, 2.4, 0.5)
    .gap(3.4).up(1.2).mover(3.2, 3.2, { f: 8, period: 4.2 })
    .gap(3).up(1).ice(9, 5).enemy('hopper', 0.4, 0.3).enemy('guard', 0, 0.7).wind(0, -3.5, 3.4)
    .branch((s) => s.exit('R', 0.5).gap(6.4).up(1).crumble(3, 3).gap(6).up(1.5).plat(4, 4, I).relic())
    .corner('L', 3.8, 1.5).crumble(3, 3).gap(3.6).up(1.6).crumble(3, 3).gap(3.6).up(1.6).crumble(3, 3).gap(3.6).up(1.6).crumble(3, 3)
    .gap(3.4).up(1.2).plat(6, 5, I).enemy('spitter', 0.5, 0.8).enemy('spikeback', -0.4, 0.5)
    // act 2: the Warden's doorstep
    .corner('R', 3.6, 1).plat(12, 10, I).checkpoint(0, 0.12)
    .terrace(0.55, 0.5, 3.4, 3.4, 1.8).enemy('spitter').base()
    .terrace(-0.6, 0.75, 3, 3, 0.9).crystal().base()
    .enemy('charger', -0.25, 0.28)
    .gap(3.8).up(0.6).ice(8, 3.2).saw(0.35, 2).saw(0.7, 2, 0.5).wind(4, 0, 3.2)
    .gap(4.4).up(1.2).mover(3.2, 3.2, { r: 5, period: 3.4 }).gap(3.4).up(1).mover(3.2, 3.2, { f: 7, period: 4 })
    .gap(2.6).plat(4, 4, I).crusher(0.5, 2.4)
    .corner('L', 3.8, 1.4).crumble(3, 3).gap(3.4).up(1.4).crumble(3, 3).gap(3.4).up(1.4).ice(6, 5).enemy('hopper', 0.4, 0.4).enemy('guard', -0.2, 0.7).heart(0.6, 0.8)
    .gap(5.4).arc(3, 5.4, 1.6).up(1).plat(12, 9, I).embers(5).goal(0.65);
  return b.build();
}

export function level_4_B() {
  const b = new LevelBuilder('4-B', 'The Frost Warden', 'Relight the final beacon', 4, 'summit', 165,
    'The Warden blinks around the arena. Keep moving and wait for it to tire.');
  b.plat(8, 6, I).spawn().embers(3)
    .gap(4).up(1.4).ice(5, 4).enemy('hopper')
    .gap(4).up(1.4).plat(6, 6, I).checkpoint(0, 0.4).heart(0.5, 0.7).power('shield', -0.5, 0.7)
    .gap(2.5).plat(32, 32, { thick: 7, arena: true, style: 'ice' })
    .boss({ kind: 'warden', name: 'THE FROST WARDEN', hp: 9, speed: 0, phases: [['volley', 'slam'], ['rain', 'sweep', 'volley', 'summon'], ['sweep', 'rain', 'slam', 'volley', 'summon']] });
  return b.build();
}
