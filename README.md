# The Midnight Menagerie — Spot the Difference

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/MBOLANG30/midnight-menagerie-spot-20261216/rank.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/MBOLANG30/midnight-menagerie-spot-20261216/reward.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)

An original spot-the-difference game built for the
[make.fun](https://make.fun) bounty
[best-spot-the-difference-game-20261216-0400](https://make.fun/c/best-spot-the-difference-game-20261216-0400).

Four hand-painted procedural scenes — a lantern night market, a coral
aquarium, a wizard's kitchen, and alpine cable cars — each hiding 10–12
differences between two near-identical panels. Markers ring every find on
both pictures, a big counter always shows how many still hide, and the hunt
includes hints, a magnifying loupe, a keyboard ring, combo scoring,
wrong-click penalties, par-time stars, a level gallery, and synthesized
WebAudio chimes. Fully offline static files: open `game/index.html` in a
desktop browser and play.

## Layout

- `game/` — the playable game (HTML/CSS/JS, no build step, no network)
- `screenshots/` — renders of the game itself
- `main.ts` — hand-in program: copies `game/` + `screenshots/` to the output
  directory and writes `dossier.json` via `vendor/makefun-game.ts`

## Run the hand-in locally

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

MIT licensed — see `LICENSE`.
