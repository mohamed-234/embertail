/** World 3 - Gearworks Foundry: conveyors, fire jets, crushers and charging rams above molten metal. */
import { LevelBuilder } from './LevelBuilder';
const M = { style: 'metal' as const };

export function level_3_1() {
  const b = new LevelBuilder('3-1', 'Slag Works', 'Mind the fire', 3, 'foundry', 135,
    'Fire jets sputter before they ignite. Rams stun themselves when they hit an edge.');
  b.plat(9, 6, M).spawn().embers(3)
    .gap(3.6).conveyor(10, 3.5, -2.6).fire(0, 0.35, 3).fire(0, 0.75, 3, 0.5).embers(3, 0.6, 0.45, 0.65)
    .gap(3.8).up(1).plat(9, 6, M).enemy('charger')
    .corner('R', 3.4, 1.4).plat(8, 4, M).crusher(0.35, 3).crusher(0.75, 3, 0.5).embers(2, 0, 0.5, 0.6)
    .gap(4.2).arc(3, 4.2, 1.6).up(1).plat(5, 5, M).enemy('spitter', 0, 0.7)
    .corner('L', 3.4, 1).mover(3.4, 3.4, { f: 8, period: 4.4 }).ember()
    .gap(2.6).plat(8, 6, M).checkpoint().enemy('guard', 0, 0.75)
    .branch((s) => s.exit('R', 0.5).gap(3.6).up(-1.5).conveyor(6, 3, 3.4).fire(0, 0.5, 2.6).gap(3.6).up(-0.5).plat(4, 4, M).relic().crystal(0.5, 0.6))
    .corner('L', 3.4, 1.5).plat(4, 4, M).fire(0, 0.5, 2.8)
    .gap(4).up(1.5).plat(4, 4, M).fire(0, 0.5, 2.8, 0.33).gap(4).up(1.5).plat(4, 4, M).fire(0, 0.5, 2.8, 0.66).ember(0.6, 0.2)
    .corner('R', 3.4, 1.2).conveyor(9, 3.2, 3.6).saw(0.5, 2).embers(3, 0, 0.6, 0.9)
    .gap(4.6).plat(10, 7, M).enemy('charger', 0, 0.6).enemy('frostling', 0.6, 0.3).heart(-0.6, 0.8)
    .branch((s) => s.exit('L', 0.7).gap(3).up(1.8).crumble().gap(3.2).up(1.8).crumble().gap(3.2).up(1.6).plat(4, 4, M).relic().power('magnet', 0, 0.25))
    .corner('R', 3.2, 0).mover(3.4, 3.4, { u: 7, period: 5.5 })
    .gap(1.8).plat(8, 5, M).checkpoint().spikes(0.6, 0.85)
    .gap(4.4).arc(3, 4.4, 1.6).plat(7, 4, M).crusher(0.5, 2.6).enemy('spitter', 0, 0.9)
    .corner('L', 3.4, 1.2).mover(3.2, 3.2, { r: 5, period: 3.4 }).gap(3.4).mover(3.2, 3.2, { r: -5, period: 3.4 }).gap(3.4).up(1)
    .plat(7, 6, M).enemy('guard').enemy('bat', 0.5, 0.3)
    .branch((s) => s.exit('L', 0.5).gap(6).up(0.5).plat(3, 3, M).fire(0, 0.5, 2.4).gap(5.6).up(1).plat(4, 4, M).relic())
    // act 2: the press hall
    .corner('R', 3.4, 1).plat(12, 10, M).checkpoint(0, 0.12)
    .terrace(0.55, 0.5, 3.4, 3.4, 1.7).enemy('spitter').base()
    .terrace(-0.6, 0.75, 3, 3, 0.9).ember().base()
    .enemy('charger', -0.25, 0.3)
    .gap(3.6).conveyor(9, 3.2, 3.4).crusher(0.35, 2.6).crusher(0.75, 2.6, 0.5)
    .gap(4).up(1).plat(4, 4, M).fire(0, 0.5, 2.6)
    .corner('L', 3.6, 1.4).mover(3.2, 3.2, { f: 7, period: 4 }).gap(3.2).up(1).mover(3.2, 3.2, { r: -5, period: 3.6 })
    .gap(3).up(1).plat(7, 6, M).enemy('guard').enemy('bat', 0.5, 0.3).heart(-0.6, 0.7)
    .gap(2.4).bounce().arc(3, 5, 2.5, 5)
    .gap(3).up(5.4).plat(12, 9, M).embers(5).goal(0.65);
  return b.build();
}

export function level_3_2() {
  const b = new LevelBuilder('3-2', 'Molten Lift', 'Down the shaft, up the stack', 3, 'foundry', 125,
    'Slam (in the air) hits everything around your landing spot - even shielded enemies.');
  b.plat(8, 6, M).spawn().embers(3)
    // descent into the shaft
    .gap(4.4).up(-2.5).arc(3, 4.4, 1, -2.5).plat(5, 5, M).enemy('frostling')
    .corner('R', 3.6, -2.5).plat(5, 5, M).fire(0.5, 0.5, 2.6).ember(-0.5, 0.5)
    .corner('R', 3.6, -2.5).conveyor(8, 3.4, 3.5).crusher(0.55, 2.8)
    .gap(4).up(-1.5).plat(8, 7, M).checkpoint().enemy('charger', 0, 0.7)
    .branch((s) => s.exit('L', 0.5).gap(4).up(-2).plat(3, 3, M).gap(4).up(-2).plat(4, 4, M).relic().crystal().bounce())
    // rotating saw hall
    .corner('L', 3.4, 0).plat(12, 5, M).saw(0.2, 2.2).saw(0.5, 2.2, 0.33).saw(0.8, 2.2, 0.66).embers(3, 0, 0.3, 0.4).embers(3, 0, 0.6, 0.7)
    .gap(4.8).arc(3, 4.8, 1.6).plat(5, 5, M).enemy('guard')
    // the stack: long climb
    .corner('L', 3.2, 0).mover(3.4, 3.4, { u: 8, period: 6 })
    .gap(1.8).plat(5, 4, M).enemy('spitter', 0, 0.7)
    .corner('R', 3.6, 1.6).crumble(3, 3).gap(3).up(1.6).crumble(3, 3).gap(3).up(1.6).crumble(3, 3).ember()
    .gap(3).up(1.2).plat(8, 6, M).checkpoint().heart(0.6, 0.7).enemy('charger', -0.2, 0.7)
    .branch((s) => s.exit('R', 0.5).gap(3.4).conveyor(7, 3, -4).fire(0, 0.4, 2.2).fire(0, 0.8, 2.2, 0.5).gap(4).up(1).plat(4, 4, M).relic().power('shield', 0, 0.25))
    .corner('L', 3.6, 1.5).plat(4, 4, M).fire(-0.5, 0.5, 2.4).fire(0.5, 0.5, 2.4, 0.5)
    .gap(4).up(1.4).mover(3.4, 3.4, { r: 6, period: 3.8 }).gap(4).up(1).mover(3.4, 3.4, { r: -6, period: 3.8, phase: 0.3 })
    .gap(3.2).up(1).plat(9, 5, M).crusher(0.3, 2.4).crusher(0.6, 2.4, 0.33).crusher(0.9, 2.4, 0.66).embers(2, 0, 0.42, 0.48)
    .corner('R', 3.4, 1.2).plat(7, 6, M).enemy('guard', 0.3, 0.6).enemy('spitter', -0.6, 0.85)
    .branch((s) => s.exit('L', 0.5).gap(6.4).up(1).plat(3, 3, M).gap(6.2).up(1.5).plat(4, 4, M).relic().enemy('spikeback'))
    .gap(3).plat(3, 3, M).updraft(4, 9, 1.6).arc(4, 4, 0, 8)
    .gap(7.2).up(9).plat(6, 5, M).enemy('charger')
    // act 2: the crown of the stack
    .corner('L', 3.6, 1).plat(11, 9, M).checkpoint(0, 0.15)
    .terrace(-0.55, 0.55, 3.2, 3.2, 1.8).crystal().base().terrace(0.6, 0.4, 2.8, 2.8, 0.9).ember().base()
    .enemy('guard', 0, 0.82)
    .gap(3.8).up(0.5).conveyor(8, 3, -3.6).fire(0, 0.3, 2.4).fire(0, 0.7, 2.4, 0.5)
    .gap(4).up(1.2).plat(4, 4, M).enemy('spitter')
    .corner('R', 3.6, 1.4).crumble(3, 3).gap(3.2).up(1.4).crumble(3, 3).gap(3.2).up(1.4).plat(5, 4, M).saw(0.5, 2)
    .corner('L', 3.6, 1).mover(3.2, 3.2, { f: 8, u: 2, period: 4.6 })
    .gap(2.4).plat(6, 6, M).enemy('charger')
    .gap(5).arc(3, 5, 1.6).up(1).plat(12, 9, M).embers(5).goal(0.65);
  return b.build();
}

export function level_3_B() {
  const b = new LevelBuilder('3-B', 'Cinderjack', 'The furnace that walks', 3, 'foundry', 170,
    'Side-step the charge. Clear the helpers quickly so they do not crowd you.');
  b.plat(8, 6, M).spawn().embers(3)
    .gap(4).up(1).plat(4, 4, M).fire(0, 0.5, 2.6)
    .gap(4).up(1).plat(6, 6, M).checkpoint(0, 0.4).heart(0.5, 0.7).power('shield', -0.5, 0.7)
    .gap(2.5).plat(30, 30, { thick: 7, arena: true, style: 'metal' })
    .boss({ kind: 'colossus', name: 'CINDERJACK', hp: 8, speed: 3.2, phases: [['charge', 'volley'], ['charge', 'sweep', 'summon', 'slam'], ['rain', 'charge', 'sweep', 'slam', 'volley']] });
  return b.build();
}
