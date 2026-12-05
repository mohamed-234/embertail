# Embertail — Technical Notes

## Tools used
| Tool | Version | Why |
|---|---|---|
| three.js | 0.170 | 3D drawing (WebGL2). The only runtime library. |
| TypeScript | 5.6 | Catches mistakes before running |
| Vite | 5 | Dev server and build |
| Vitest | 2 | Automatic tests |

No physics engine, UI framework or audio library. Fewer parts means a smaller download (about 170 kB compressed) and fewer things to break.

## How the code is split
```
src/
  config.ts        all tuning numbers (speeds, jump height, damage, timers)
  core/            Game (main loop, screens flow), math helpers, event emitter
  physics/         box collision world and body movement
  sim/             game rules: Player, Enemy, Boss, Sim (one stage in play)
  levels/          LevelBuilder (stage-writing tool), validate (checks stages), w1..w4 (the stages)
  render/          Renderer (quality, lights, sky), themes, drawn textures
  view/            3D models and animation for player, enemies, bosses, stage, particles, camera
  input/           keyboard, mouse, touch, controller → one common input
  audio/           sound effects and music made with WebAudio
  save/            save file and achievements
  ui/              menus and HUD (plain HTML + CSS)
tests/unit/        logic tests and the automatic player
tests/e2e/         browser tests
```

### The main rule
`sim/` and `physics/` know nothing about graphics, sound or the web page. They only change numbers and send events ("enemy died", "ember picked"). `view/`, `audio/` and `ui/` listen and show them. This is why the whole game can be tested without a browser.

### Game loop
Game rules run in fixed steps of 1/60 second. Drawing happens as fast as the screen allows and blends between the last two steps, so movement stays the same on slow and fast devices.

### Collision
Everything solid is a box. Boxes are stored in a grid so each check only looks at nearby boxes. Bodies move one axis at a time, can step up small ledges, and ride moving platforms.

### Stages
Stages are written with `LevelBuilder`, a small "turtle" tool: `plat`, `gap`, `up`, `corner`, `mover`, `crumble`, `terrace` (hills), `branch` (side paths), `enemy`, `spikes` and so on. Each world's stages load only when needed.

`validate.ts` checks every stage: each main-path platform can be reached from the one before with the hero's real jump limits, nothing overlaps badly, pick-ups and enemies sit on ground, the goal exists.

### Graphics
- Textures are painted in code onto canvases (no image files).
- Static stage geometry is merged into a few meshes; decorations, embers and shots use instancing (one draw for many copies).
- Particles come from a fixed pool; nothing is created during play.
- Characters are built from simple shapes and animated in code by easing toward target poses.
- Things far from the player are not updated.

### Quality and performance
Quality can be Auto, Low, Medium or High. Auto watches the frame rate and lowers or raises resolution, shadows and particle count. If the graphics context is lost the game pauses and recovers. If WebGL2 is missing a clear message is shown.

### Input
All devices feed one input object. The game switches prompts by the last device used. Touch controls appear on touch devices (or always/never, by setting).

### Save data
One JSON entry in `localStorage` under `embertail.save.v1`. Bad or old data is repaired with defaults. If storage is blocked the game still runs and says progress will not be kept.

### Debug hook
Adding `?debug` to the address exposes `window.__game` for the browser tests. It is not available otherwise.

## Changing things
- Tuning: edit `src/config.ts`.
- New stage: add a function in a `w*.ts` file and list it in `levels/index.ts`; run `npm test` — the checker and the automatic player will tell you if it cannot be finished.
- New enemy: add a type in `sim/types.ts`, behaviour in `sim/Enemy.ts`, a model in `view/EnemyView.ts`.
