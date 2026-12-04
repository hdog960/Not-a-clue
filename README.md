# Not a Clue

A cozy-spooky mobile web game set in Hollowmere. Ivy, an underpaid cemetery caretaker, buries the dead by day, serves mystery meat pies at her restaurant in the evening, and digs up fresh graves for her next batch at night.

[Play on GitHub Pages](https://hdog960.github.io/Not-a-clue/)

## Play locally

Open [`index.html`](index.html) in a browser with WebGL. To serve it locally, run `python3 -m http.server 3000` from the repository root and open [http://localhost:3000/](http://localhost:3000/).

Tap or click the ground to walk. Tap or click people and objects to interact. Old Barnaby guides new players through the daily routine. Settings lets you replay the tutorial and open the handbook.

On GitHub Pages, progress is saved in this browser's local storage under `notaclue.save.v1`. The original Claude artifact uses its own storage. Use a separate browser profile to play the archived v1 build with an independent save, since both versions use the same storage key.

## Project layout

| Path | Contents |
|---|---|
| [`index.html`](index.html) | Current build (v2), with Old Barnaby's tutorial. It contains the complete game source. |
| [`archive/not-a-clue-v1-before-tutorial.html`](archive/not-a-clue-v1-before-tutorial.html) | Original v1 build, preserved for reference. |
| [`docs/DESIGN_BRIEF.md`](docs/DESIGN_BRIEF.md) | Original pitch, requirements, setting, and cast. |
| [`docs/DEVELOPMENT_STATUS.md`](docs/DEVELOPMENT_STATUS.md) | Original build history, features, test coverage, and known limits. |
| [`docs/CODE_MAP.md`](docs/CODE_MAP.md) | Source sections and entry points. |
| [`docs/ROADMAP.md`](docs/ROADMAP.md) | Proposed development sequence, first playable story, and milestone playtests. |
| [`docs/FUTURE_PLANS.md`](docs/FUTURE_PLANS.md) | Prior discussion, open questions, and uncommitted ideas. |

GitHub Pages serves the root of `main` as a static site. There is no build step. GLOAM 2.5D renders the world in WebGL, the game paints its pixel art during startup, and Web Audio generates the music and effects. The builds load fonts from Google Fonts. The original split source files are no longer available.

Built with Claude on 3 October 2026 and archived on 4 December 2026. [Original v2 Claude artifact](https://claude.ai/artifact/GVVJ2fjX9BNUNi5L1kLkoq).
