# Dino Run

A dinosaur runner for a round screen: jump over cacti, duck under birds, 10 levels.

**Play Dino Run:** https://oorhuri.github.io/Dino-run/
**Play Tabodi Run** (same game, its own cast of original characters): https://oorhuri.github.io/Dino-run/tabodi/

- **Solo** — clear a set number of obstacles to pass each level.
- **Online race (up to 8 players)** — the host creates a room and shares the 4-letter code; everyone else joins. All players race the same course; hitting an obstacle freezes you for a moment. Each level awards points by finishing order (10, 8, 6, 5, 4, 3, 2, 1) and after 10 levels the player with the most points wins (ties broken by 1st places, then 2nd, then 3rd). Uses PeerJS for direct browser-to-browser connections; if it fails on mobile data, try Wi-Fi.

- **Family game** — the host can switch it on in the race lobby. Every level, each player wins a different prize (fastest, most careful, jump king, highest jump, most time in the air, ducking champ, closest shaves, longest streak, bravest, enjoying the view), everyone gets the same points, and at the end everybody wins with their collection of prizes. No live ranking during the race.

Sounds are synthesized in the browser (no audio files); the 🔊 button mutes them.

`tabodi/index.html` is a copy of `index.html` with a different `GAME_THEME` block at the top (title, character set, storage keys). To make another variant, copy the file and change that block.

Controls: jump button / tap the screen / Space or ↑ — duck: ↓ button or key.

## Dino Run 3D

- https://oorhuri.github.io/Dino-run/3d/ and https://oorhuri.github.io/Dino-run/tabodi/3d/
- Same rules, physics and race rooms as the ordinary game (2D and 3D players can race together). Only the drawing is different (three.js).
- `3d/index.html`, `3d/gfx.js` and `tabodi/3d/index.html` are generated. Edit `3d/src/` (or the original `index.html`), then `cd 3d/src && npm i && npm run build`.
- Slow phones drop to lighter graphics by themselves. To force a level: `?q=2` (full), `?q=1`, `?q=0` (light).

## קארטושקעס! (Kartoshkes)

- https://oorhuri.github.io/Dino-run/kartoshkes/ : a 3D over-the-shoulder potato shooter. 4 heroes, 4 worlds, 8 levels, 4 bosses.
- To replace the computer voice, add your recording as `kartoshkes/my-shout.mp3`. The game picks it up by itself.
- Keyboard: arrows or A/D to move, Space to jump, F to fire, E for the mega potato, P to pause.
- Sources are in `kartoshkes/src/` (`npm i && npm run build` makes `kartoshkes/game.js`).
- High-score table: off until `kartoshkes/scores-config.js` has a Firebase Realtime Database address. The database rules to paste are in `kartoshkes/scores-rules.json`.

## פנקייקים! (Pancakes)

- https://oorhuri.github.io/Dino-run/pancakes/ : throw pancakes, French toast, ice cream, waffles and crepes at vegetables. 5 sweets, 4 worlds, 8 levels, 4 bosses, and an easy mode for small children. Graphics drop by themselves on slow phones; `?q=4` (everything) to `?q=0` (basic) sets a level.
- The kids' looks are in `pancakes/src/looks.mjs`, and `pancakes/src/bake.mjs` sculpts them (`npm run bake`, then `npm run build`). Own voice: `pancakes/my-shout.mp3`.
- Sources are in `pancakes/src/` (`npm i && npm run build` makes `pancakes/game.js`).
