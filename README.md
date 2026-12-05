# Embertail

An original 3D platform-adventure game that runs in the browser.
You play **Kiva**, a small ember fox, and relight the beacons of four floating worlds.

- 4 worlds, 12 stages (8 adventure stages + 4 boss fights)
- Moves: run, sprint, jump, double jump, tail whip, dash, air slam
- 7 enemy types, 4 bosses with several phases
- Moving, crumbling, bouncy, icy and conveyor platforms, wind, spikes, fire, saws, crushers
- Hidden relics, secret side paths, power-ups, checkpoints, 15 achievements
- Keyboard + mouse, touch screens and game controllers
- Progress saves by itself in the browser

All art, sound, music, levels and code were made for this project. No outside game assets are used.

## What you need

- Node.js 18 or newer (comes with `npm`)

## Install and play

```bash
npm install
npm run dev
```

Open the address shown in the terminal (normally http://localhost:5173).

## Controls

| Action | Keyboard / mouse | Controller | Touch |
|---|---|---|---|
| Move | WASD or arrow keys | Left stick | Left stick on screen |
| Jump / double jump | Space | A | JUMP |
| Sprint | Shift | Right trigger or right bumper | Push the stick fully |
| Tail whip | J, F or left click | X | WHIP |
| Dash | K, E or right click | B | DASH |
| Air slam (in the air) | L, C or Ctrl | Y | SLAM |
| Turn camera | Mouse drag, Q / R | Right stick | Drag the screen |
| Pause | Esc or P | Start | Pause button |

## Other commands

| Command | What it does |
|---|---|
| `npm run build` | Checks the code and makes the finished game in the `dist` folder |
| `npm run preview` | Serves the `dist` folder locally to try the finished build |
| `npm test` | Runs the 60 automatic logic tests |
| `npm run test:e2e` | Runs the 18 browser tests (run `npm run build` first; needs Playwright + Chromium installed on the machine) |

## Putting it online

The game is a plain static website. Nothing runs on a server.

1. Run `npm run build`.
2. Upload everything inside `dist` to any static host (GitHub Pages, Netlify, Cloudflare Pages, itch.io as an HTML game, or your own web server).
3. It works from any folder because all links are relative. It must be served over `http(s)`; opening `index.html` by double-click will not work.

The game has **not** been published anywhere.

## Documents

- [Game design](docs/GAME_DESIGN.md)
- [Technical notes](docs/TECHNICAL.md)
- [Test results](docs/TEST_RESULTS.md)
- [Known issues](docs/KNOWN_ISSUES.md)
- [Future ideas](docs/FUTURE.md)
