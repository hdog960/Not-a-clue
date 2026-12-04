# Code map — `index.html`

GitHub Pages serves the game directly from the repository. The HTML loads five classic scripts from [`game/`](../game/) before initializing the original engine. Save data for the expansion lives in `G.village`. `loadState()` supplies defaults when opening an earlier save.

| File | Responsibility |
|---|---|
| [hollowmere.js](../game/hollowmere.js) | Named arrivals, burial memories, midnight guests, portrait art, Mabel’s lessons, oven cues and village notes |
| [diner.js](../game/diner.js) | Chalkboard, vent art, named batches, reserved pies and opening service |
| [parish.js](../game/parish.js) | Pockets, patrol timing, committee mail, memorial placement and the tea cups |
| [supper.js](../game/supper.js) | Invitations, seating, servings, scene progress, follow-up and weekly recurrence |
| [regulars.js](../game/regulars.js) | The sisters, their booth and bell, mint for Pudding and the Gazette review |

Inside [`index.html`](../index.html), search for the section comments `PIXEL ART`, `GLOAM 2.5D`, `WORLD RUNTIME`, `GAME STATE & FLOW`, `TUTORIAL`, `MINI-GAMES`, and `BOOT, INPUT & MAIN LOOP`. The village uses the same atlas, WebGL batches, touch interactions, sheets, and Web Audio as the original game.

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
