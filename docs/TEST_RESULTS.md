# Embertail — Test Results

Run on 5 December 2026 in a Linux cloud machine with headless Chromium (software graphics, no graphics card).
Only tests that were really run are listed.

## 1. Logic tests — `npm test` — 65 of 65 passed
| Group | Tests | What is checked |
|---|---|---|
| Physics | 6 | Landing, walls, step-up, ceilings, riding moving platforms, grid lookups |
| Game rules | 29 | Jump heights, double jump, ledge grab and climb, safe landing, enemy reaction time, dash, whip, slam, damage and safe time, knockback, checkpoints, pick-ups, power-ups, every enemy type, boss phases and death, game over |
| Save | 6 | Saving, loading, repair of broken data, unlocks, best scores, reset |
| Stage checker | 12 | Every stage is well formed and each main-path jump is within the hero's reach |
| Automatic player | 12 | A robot plays every stage from start to goal with the real game rules, walking only (no sprint, no dash) |

Automatic player times (walking only, enemies removed):

| Stage | Time | Falls | Stage | Time | Falls |
|---|---|---|---|---|---|
| 1-1 | 53 s | 0 | 3-1 | 77 s | 2 |
| 1-2 | 64 s | 0 | 3-2 | 60 s | 0 |
| 2-1 | 61 s | 0 | 4-1 | 108 s | 4 |
| 2-2 | 60 s | 0 | 4-2 | 66 s | 1 |

Boss stages: the robot only checks that the arena opens and the stage ends when the boss is beaten (7–8 s). The fights themselves are covered by the game-rule tests.

## 2. Type check and build — passed
`npm run build` finishes with no errors. Output: about 690 kB on disk, main script 170 kB compressed.

## 3. Browser tests — `npm run test:e2e` — 18 of 18 passed
1. Game loads and shows the main menu
2. Every menu button opens its screen and Back returns
3. Stage select shows 12 stages, 11 locked on a new save
4. Settings are saved and survive a reload
5. Play starts stage 1-1 and the HUD appears
6. Keyboard moves the hero and jump works
7. Esc pauses, time stops, Resume continues
8. Pause menu: settings, how to play, restart, quit
9. All 12 stages load and draw (most in one frame: 196 draw calls, about 58,000 triangles)
10. Reaching the beacon shows results, saves, unlocks the next stage, Continue appears
11. Next stage button works
12. Damage removes a heart; losing all lives shows Game Over; Retry works
13. Boss health bar appears when a fight starts
14. 20 restarts in a row: no growth in graphics memory (28 → 28 geometries, 10 → 10 textures, 17 → 16 MB script memory)
15. Reset progress wipes the save after confirmation
16. Phone-size touch screen: menu fits, touch buttons show, JUMP works
17. Upright phone: "please rotate" message shows
18. No errors or warnings in the browser console in the whole run

## 4. Problems the tests found (all fixed)
- A stage goal that could not be reached (1-2).
- Updraft that stopped too low; bounce pad that needed a perfect jump; two moving-platform jumps that were too hard.
- A narrow icy bridge with strong side wind that was unfair (4-1).
- A new stage section that overlapped a secret path (4-1).
- A small memory leak on every stage restart.
- A harmless console warning.

## 5. Looked at by eye
Screenshots of the menu, all four worlds, two boss arenas and the phone layout were checked for visual faults.

## 6. Not tested (see Known issues)
Real phones and tablets, Safari and Firefox, a real game controller, real frame rate on a graphics card, sound by ear, long play sessions by a person.
