# Not a Clue

A cozy-spooky mobile web game set in Hollowmere. Ivy, an underpaid cemetery caretaker, buries the dead by day, serves mystery meat pies at her restaurant in the evening, and digs up fresh graves for her next batch at night.

[Play on GitHub Pages](https://hdog960.github.io/Not-a-clue/)

## Around Hollowmere

From day three, watch the office for Mabel Crimp’s funeral. Later that night, visit the lamp at the diner’s first table. Mabel’s pastry lessons lead to a house special you can name and put on the chalkboard. Other funerals, reservations, and letters open more stories, including a weekly Supper for Absent Friends. The objective at the bottom of the screen opens today’s tasks and village notes.

## Play locally

Open [`index.html`](index.html) in a browser with WebGL. To serve it locally, run `python3 -m http.server 3000` from the repository root and open [http://localhost:3000/](http://localhost:3000/).

Tap or click the ground to walk. Tap or click people and objects to interact. Old Barnaby guides new players through the daily routine. Settings lets you replay the tutorial and open the handbook.

On GitHub Pages, progress is saved in this browser's local storage under `notaclue.save.v1`. The original Claude artifact uses its own storage. Use a separate browser profile to play the archived v1 build with an independent save, since both versions use the same storage key.

## Project layout

| Path | Contents |
|---|---|
| [`index.html`](index.html) | Current game entry point, original engine, daily loop, and Barnaby tutorial. |
| [`game/`](game/) | Village characters, recipes, memorials, and suppers. Keep this directory beside the HTML file for local play. |
| [`archive/not-a-clue-v1-before-tutorial.html`](archive/not-a-clue-v1-before-tutorial.html) | Original v1 build, preserved for reference. |
| [`docs/DESIGN_BRIEF.md`](docs/DESIGN_BRIEF.md) | Original pitch, requirements, setting, and cast. |
| [`docs/DEVELOPMENT_STATUS.md`](docs/DEVELOPMENT_STATUS.md) | Original build history, features, test coverage, and known limits. |
| [`docs/CODE_MAP.md`](docs/CODE_MAP.md) | Source sections and entry points. |
| [`docs/ROADMAP.md`](docs/ROADMAP.md) | Village expansion milestones and implementation status. |
| [`docs/FUTURE_PLANS.md`](docs/FUTURE_PLANS.md) | Prior discussion, open questions, and uncommitted ideas. |

GitHub Pages serves the root of `main` as a static site. There is no build step. GLOAM 2.5D renders the world in WebGL, the game paints its pixel art during startup, and Web Audio generates the music and effects. The builds load fonts from Google Fonts. The original split source files are no longer available.

Run the village regression tests with `node --test tests/village.test.cjs`.

Original game built with Claude on 3 October 2026 and archived on 4 December 2026. [Original v2 Claude artifact](https://claude.ai/artifact/GVVJ2fjX9BNUNi5L1kLkoq).
