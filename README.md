# Twin Lanterns — Spot the Difference

A spot-the-difference game in four hand-drawn scenes. Every scene is painted
with canvas vector art at runtime — no image assets, no libraries, no network.

- Harbor Dawn — 5 differences, 120 seconds
- Night Market — 6 differences, 110 seconds
- Alpine Tea House — 7 differences, 100 seconds
- Observatory Garden — 8 differences, 90 seconds

Click a difference on either picture. Found differences are ringed on both
panels and counted down in the header. A wrong click costs 5 seconds and
breaks your combo; a hint (button or H) rings one hidden difference for 150
points. Finishing early converts leftover seconds into score and stars.

Keyboard: arrow keys move the marker (Shift for bigger steps), Enter or
Space marks, H asks for a hint, P or Esc pauses.

## Run

Open `game/index.html` in a desktop browser, or serve it:

    node serve.ts        # then http://localhost:8080

## Layout

- `main.ts` — entry point that assembles the submission dossier
- `vendor/makefun-game.ts` — vendored make.fun library, copied unchanged
- `game/src/scenes.js` — the four scene painters and their difference lists
- `game/src/render.js` — HUD, panels, markers and overlay screens
- `game/src/main.js` — game state, clock and input
- `game/src/art.js` — shared drawing primitives
- `game/src/audio.js` — synthesized WebAudio chimes
- `game/src/shots.js` — deterministic screenshot states (?shot=cover etc.)
- `screenshots/` — real browser renders of the game

MIT licensed; see LICENSE.

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/jijin1987boy-stack/twin-lanterns-spot-the-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/jijin1987boy-stack/twin-lanterns-spot-the-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
