# Twin Gallery — Spot the Difference

[![make.fun competition](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/a1409769526-code/makefun-twin-gallery-20261216/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/a1409769526-code/makefun-twin-gallery-20261216/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

Entered in [Make the best spot the difference game](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400) on make.fun.

![Twin Gallery gameplay](screenshots/1-cover.jpg)

Two paintings. A handful of lies. Find them all.

**Twin Gallery** is a spot-the-difference game set in a quiet night gallery. Eight diptychs
hang on the wall; each twin quietly hides a few differences — a window gone dark, a flag
turned the other way, a fish swimming against its school. Every painting is drawn
procedurally with Canvas 2D at runtime: no image assets, no audio files, no network
requests. One self-contained HTML file, fully offline.

## How to play

- Compare the left (Original) and right (Twin) paintings.
- Click or tap a difference on **either** panel — both sides are ringed in gold and the
  frame lamps light up.
- A wrong click costs **5 seconds** and breaks your combo. Clicking an already-found
  difference is free.
- Consecutive finds build a combo worth bonus points.
- **3 hints** per level pulse near a remaining difference (−40 points each).
- Beat the clock: clearing a level earns a time bonus and a 1–3 star rating based on
  accuracy and time to spare. If time runs out, one **revival** (+30s, −200 points) is
  available per level.
- After clearing, open the **reveal overview** to see every difference ringed and listed.
- Progress, stars and best score are saved in `localStorage` (with graceful fallback).

### Controls

| Input | Action |
|---|---|
| Mouse / touch | Click a difference on either painting |
| Arrow keys / WASD | Move the keyboard crosshair |
| Tab | Switch crosshair between paintings |
| Enter / Space | Confirm the crosshair position |
| Hold Shift + hover | Magnifier |
| H / P | Hint / Pause |

## Levels

| # | Painting | Differences | Time |
|---|---|---|---|
| 1 | Seaside Sunset | 3 | 90s |
| 2 | City Night | 4 | 90s |
| 3 | Forest Cabin | 5 | 100s |
| 4 | Desert Oasis | 5 | 90s |
| 5 | Snow Camp | 6 | 100s |
| 6 | Under the Sea | 6 | 90s |
| 7 | Space Station | 7 | 110s |
| 8 | Four Seasons Garden | 8 | 120s |

Differences are hand-placed on natural details — colour changes, objects appearing or
vanishing, direction flips, counts and sizes — never random noise, and never colour-only
where shape can carry the clue.

## Run it

Open `game/index.html` in any desktop browser. That's it — no server, no build, no install.

For the make.fun entry program (Node 22, standard library only):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This copies `game/` and `screenshots/` to `out/` and writes a deterministic
`out/dossier.json` using the vendored make.fun library in `vendor/makefun-game.ts`.

## Tech notes

- Single-file game (`game/index.html`, well under 1 MiB), zero dependencies.
- Each scene is a pure drawing function rendered to two offscreen panels in a logical
  640×480 coordinate space; the twin panel activates that level's difference set.
  Display scaling uses `devicePixelRatio`, and clicks are converted back to logical
  coordinates, so hit-testing is resolution-independent (hit radius 34 logical px).
- Seeded pseudo-random detail (stars, flowers, sparkle) keeps every render identical.
- Sound effects are synthesized with WebAudio; mutable from the HUD.
- Screenshot hooks: `?shot=play&level=3&found=2`, `?shot=home`, `?shot=clear&level=8`.

## Screenshots

![Gallery home](screenshots/2-home.jpg)
![Under the Sea](screenshots/3-undersea.jpg)
![Level clear](screenshots/4-clear.jpg)

## License

MIT — see [LICENSE](LICENSE).
