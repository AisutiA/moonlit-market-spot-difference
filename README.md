# Moonlit Market — Spot the Difference

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/AisutiA/moonlit-market-spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/AisutiA/moonlit-market-spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

A complete, original spot-the-difference game that plays offline in a desktop
browser from its own static files. Built for make.fun's
[Make the best spot the difference game](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
bounty.

## Play

Open `game/index.html` in Chrome, or serve the folder:

```sh
node serve.ts        # then open http://localhost:8080
```

## The game

Three hand-drawn scenes (all art is vector code, no images), easiest first:

1. **Moonlit Market** — 8 differences, 2:30 on the clock
2. **Harbor Dawn** — 10 differences, 3:00
3. **Firefly Observatory** — 12 differences, 3:30

The differences are small, fair details — a vanished smoke puff, a gold band
on a lantern, a price tag that appeared, a bird crossing the sun, a gull
landing on the lighthouse, a book on the picnic blanket — never whole areas
changing colour. Pip the hedgehog and a cat hide in every scene. Found
differences get a green ring and check on **both** pictures; a big counter
always shows how many are
left, with progress pips underneath. Quick finds chain into combos for bonus
points, wrong clicks cost 5 seconds and 25 points, and each scene gives you
3 hints that pulse a ring around a hiding difference. Finish with time to
spare for a time bonus and up to three stars; run out of time and the dashed
amber rings reveal what hid from you.

## Controls

- **Mouse:** click a difference in either picture. The cursor ring mirrors
  onto the other picture so you can compare the same spot.
- **Keyboard:** arrow keys move the ring (Shift for fine steps), Enter or
  Space marks it, Tab switches picture.
- **H** hint · **M** magnifier lens · **R** restart · **N** next scene ·
  **S** sound on/off · **1/2/3** jump to a scene.

Sound is synthesized with WebAudio — no audio files, no network requests.

## Layout

- `game/` — the playable static game (`index.html` + ES modules in `src/`,
  one job per file: scene painters, primitives, state, HUD, input, audio).
- `screenshots/` — four real renders of the game mid-hunt.
- `main.ts` — copies `game/` and `screenshots/` to `/output` and writes
  `dossier.json` via `vendor/makefun-game.ts` (the kit library, unchanged).
- `shots.json` — the `?shot=1..4` presets the screenshots were taken with.
