# Embertail — Game Design

## Idea in one line
A fast, friendly 3D platformer: cross floating islands, beat frost creatures, relight each world's beacon.

## Reference
The brief pointed to a browser 3D "run, jump and fight" game. We studied its genre only: third-person camera, floating platforms, simple combat, short stages. Name, hero, enemies, art, music, levels and code here are all new.

## Story
The Frost Warden has put out the four beacons that keep the sky islands warm. Kiva, the last ember fox, carries a spark in her tail and climbs from the meadow to the summit to light them again.

## Hero moves
| Move | Use |
|---|---|
| Run / sprint | Sprint is faster and jumps further |
| Jump, double jump | Hold jump to go higher; second jump in the air |
| Ledge grab | If a jump falls a little short, Kiva catches the edge. Push forward or jump to climb up, pull back to let go. Nothing can hurt her while she hangs or climbs |
| Tail whip | Short spin attack around Kiva |
| Dash | Quick burst; no damage taken during it |
| Air slam | Dive to the ground and hit everything nearby |
| Stomp | Landing on top of most enemies beats them and bounces Kiva up |

5 hearts, 5 lives. A hit knocks Kiva back and gives a short safe time. Landing from a jump or climbing a ledge also gives a short safe moment, and enemies pause to "notice" Kiva before they chase, so there is always time to react. Falling costs one heart and returns her to the last checkpoint. Losing all lives ends the run.

## Enemies
| Enemy | Behaviour | How to beat |
|---|---|---|
| Frostling | Walks a beat, chases when it sees you | Any attack or a stomp |
| Spikeback | Slow, spiked back | Whip or slam only — do not jump on it |
| Bat | Flies, swoops down | Hit it when it dives |
| Spitter | Stands still, shoots | Dodge shots, get close |
| Guard | Holds a shield in front that blocks the whip | Whip from behind, or stomp / slam from above |
| Charger | Runs at you in a line (whip is blocked while it runs), stuns itself on edges | Step aside, hit while stunned |
| Hopper | Jumps onto you | Move, then hit when it lands |

All enemies patrol, notice the player, chase, attack, react to hits and have a death animation.

## Bosses
Each boss sleeps until you enter the arena, then cycles: warn → attack → tired. It can only be hurt while tired. At lower health it enters a new phase with more and faster attacks.

| World | Boss | Attacks |
|---|---|---|
| 1 Meadow | Mossback (golem) | Ground slam, charge; later falling rocks |
| 2 Aqueduct | Tidecoil (serpent) | Shot volleys, sweep; later rain and helpers |
| 3 Foundry | Cinderjack (colossus) | Charge, volleys; later sweep, helpers, slam, rain |
| 4 Summit | The Frost Warden | Volleys, slam, rain, sweep, helpers; blinks to a new spot before each attack |

Every boss has three phases.

## Worlds and stages
| World | Theme | New things |
|---|---|---|
| 1 Ember Meadow | Green islands | Moving and crumbling platforms, bounce pads |
| 2 Sunken Aqueduct | Stone and water | Conveyors, saws, updrafts, guards |
| 3 Cinder Foundry | Metal over lava | Fire jets, crushers, chargers |
| 4 Frost Summit | Ice and wind | Slippery ice, side wind, hoppers |

Each world has two adventure stages and one boss stage. Adventure stages are not straight lines: they turn corners, climb and drop, have hills and raised blocks on the big platforms, and split into optional side paths. Each has 3 checkpoints and 3 relics, with side paths and raised spots hiding relics and bonus crystals.

## Pick-ups
- **Embers** — points; they pull toward you with the magnet.
- **Relics** — 3 per stage, usually off the main path.
- **Hearts** — heal one heart.
- **Crystals** — big score bonus.
- **Power-ups** — Shield (blocks one hit), Magnet (pulls embers), Swift (faster run).

## Score and stars
Score comes from embers, relics, crystals and enemies beaten, plus a time bonus and a bonus for losing no lives.
Stars: 1 for finishing, +1 for finding all relics (boss stages: losing no lives), +1 for beating the target time.

## Difficulty
Stage 1-1 teaches each move with on-screen hints. Each later stage adds one or two new dangers and mixes them with earlier ones. World 4 mixes everything. Jumps on the main path never need sprint or dash (checked by an automatic player), so the challenge comes from timing, enemies and traps rather than unfair gaps.

## Screens
Loading, main menu (Continue, New Game, Stage select, Achievements, Settings, How to play), pause, stage complete, game over, confirm boxes, error screen. During play: lives, hearts, embers, relics, score, timer, stage progress bar, boss health bar, hints, power-up timers.

## Sound
All sound effects and the four world music tracks plus boss music are made by code in the browser (no audio files). Music and effects have separate volume sliders.

## Saving
All 12 stages are open from the start in Stage select. Saved in the browser: progress, best score/time/stars/relics per stage, achievements, totals, settings. "Reset progress" in Settings wipes it after a confirmation.
