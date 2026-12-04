# Code map — `index.html`

The whole game is one HTML file (3,986 lines, about 320 KB): page markup and CSS at the top, then one inline script. Line numbers below are for the current version.

| From line | Section | Original source file |
|---|---|---|
| 1 | Page markup, CSS, title screen | `head.html` |
| 360 | Core utilities, synthesized audio and music, save system (`SAVE_KEY = 'notaclue.save.v1'`, line 541) | `a_core.js` |
| 583 | Pixel art: everything painted procedurally into one atlas at boot | art module |
| 1185 | GLOAM 2.5D renderer: sprites in a lit 3D diorama, depth of field, bloom, grading | engine module |
| 1570 | World: lighting presets, walk grid, actors, scenes | world module |
| 1820 | World runtime | world module |
| 2176 | Game state and flow: upgrade table `UPG` (line 2178), `freshState()`, day/evening/night, rush, mail, interactables, objectives | `e_game.js` |
| 2685 | UI: HUD, dialogs, office, shop, settings, ledger, today's tasks, handbook | `f_ui.js` |
| 2907 | Tutorial: Old Barnaby's `LESSONS` and coaching | `t_tutorial.js` |
| 3240 | Mini-games (nine, each with `title` and `short` instructions) | `g1_mini.js` |
| 3909 | Boot, input and main loop | `h_main.js` |

## Useful entry points
- `freshState()` — new-game defaults (20 coins, wage 10, reputation 8).
- `UPG` — every upgrade's name, levels, costs and description. Edit here to rebalance prices.
- `piePrice()`, `piesPerBody()`, `repStars()`, `jobsForDay()` — the main economy formulas.
- `dailyMail()` — scripted mail by day.
- `startRush()` / `updateRush()` — evening service, diner patience and spawn rate.
- `LESSONS` — tutorial steps.
- `MG.open(id, …)` — launches a mini-game.

## Cloud save
When run inside Claude, the game uses `window.claude.use('db')` and `use('user')` to save to `data/users/<id>/save`. Outside Claude it falls back to local storage only.
