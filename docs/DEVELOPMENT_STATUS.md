# Development status

**Archived handoff, 4 December 2026.** This describes the playable vertical slice at the end of the original Claude build. See the [repository README](../README.md) for the GitHub Pages build.

## Version history

| Version | Date | What changed |
|---|---|---|
| v1 | 3 Oct 2026 | First published build: engine, world, nine mini-games, evening rush, 19 upgrades, save system. Minimal teaching: objective bar, mini-game cards, first-time hints from Ivy, a "How to play" page. |
| v2 (current) | 3 Oct 2026 | Full guided tutorial with Old Barnaby; "Today's tasks" checklist; handbook in Settings; tutorial skip, replay and on/off. Plus fixes listed below. |

## What is built

### Engine — GLOAM 2.5D
- Custom WebGL1 renderer in the HD-2D style (Octopath Traveler-like): pixel-art sprites standing in a lit 3D diorama.
- Depth of field (depth encoded in alpha), quarter-resolution bloom, film colour grading, volumetric-style fog.
- All pixel art is painted procedurally into one texture atlas at boot. There are no image files.
- Music is generative and sound effects are synthesized in code. There are no audio files.
- Respects the reduced-motion setting.

### World and story
- Two outdoor/indoor scenes: Hollowmere Cemetery with Ivy's cottage, and the inside of Not a Clue (dining room and kitchen).
- Day / evening / night cycle, each with its own lighting and music.
- Cast: Ivy (caretaker), Pudding (her cat), Old Barnaby (ghost of the previous caretaker), Constable Pockets, Grimsby & Sons (undertakers), Mrs. Plum, the Parish Council, and the Hollowmere Gazette's food critic.
- Scripted mail on days 1–7 (wage cuts on days 3 and 7, the Gazette review, the constable's "foxes" notice) plus random flavour mail afterwards.

### Daily loop
- **Morning:** phone calls and emails at the cottage office (rotary phone and CRT screen) → hearse arrives → wheel the coffin to a staked plot → four burial mini-games → Parish wage plus mourners' donations.
- **Evening:** an Overcooked-style rush at Not a Clue. Grab pies from the display case, serve diners before their patience runs out, clear plates. Price plus tips; reputation (stars) rises or falls.
- **Night:** exhume a fresh grave while avoiding Constable Pockets' lantern → haul the sack to the kitchen → grind, roll, bake → bed and the day's ledger.

### Nine Cooking Mama-style mini-games
1. Stamp it (paperwork) 2. Dig the grave 3. Lower the coffin 4. Carve the headstone 5. Hold the service (hymn rhythm game) 6. A quiet dig (stealth exhumation) 7. Grind it up 8. Make the pies 9. Bake

### Economy and progression
- Coins from wages, donations, pie sales and tips.
- Reputation 0–100 shown as 1–5 stars; more stars bring more diners.
- Suspicion rises when spotted at night and cools each day. At 100 the constable searches the kitchen (and eats two pies "as evidence").
- Fresher graves make better pies; pie quality affects price.
- 19 permanent upgrades (10 cemetery, 9 restaurant), many of which visibly change the world:

| Cemetery | Restaurant |
|---|---|
| Sturdy shovel (3 levels) | Brass grinder (2) |
| Brass winch (2) | More pie tins (3) |
| Fine chisels (2) | Brick oven (2) |
| Pump organ (2) | Secret spice blend (2) |
| Lantern posts (2) | Extra tables (2) |
| New plot rows (2) | Serving tray (1) |
| Fog machine (2) | Cozy decor (2) |
| Quiet spade (2) | Neon sign (1) |
| Wheelbarrow (1) | String lights (1) |
| Ghostly gravedigger (1) | |

### Tutorial (v2)
- Old Barnaby guides the first two days with a pointing hand, highlighted targets and step cards that wait for the player to act.
- Lessons: Getting started, The office phone, The office computer, The burial, Payday, Opening time, Evening service, Night work, Caught!, The kitchen, Bedtime, Upgrades (day 2), Suspicion, and a closing routine recap.
- First-time tips and in-game coaching for each of the nine mini-games.
- Existing saves pick the tutorial up from the welcome tour.

### Saving
- Autosaves to local storage, and to a private per-user document in the Claude artifact database when played from the Claude link. Continue button on the title screen shows the day.
- Save retries on temporary network errors and gives up only on permanent ones.

## Testing done
- Tested in a headless Chrome browser simulating an iPhone (software WebGL), not on a real phone.
- Automated play-throughs covered: full burial cycles, night exhumation and cooking, the evening rush, shop purchases, save → reload → continue, and the complete tutorial across days 1 and 2 (finishing with the tutorial marked complete).
- Also checked: portrait and landscape, light and dark mode, retina (2×) resolution, skipping the tutorial (phone then rings straight away), replaying it, and turning it off.

## Fixes made during the build
Fog rendering bounds, depth-of-field tuning, mourner spawning, objective arrows during dialogs, separate tracking of donations and tips, interior lighting and street-fill gaps, a redrawn meat grinder, an invisible tutorial card (CSS animation conflict), timing of tutorial steps inside sheets, and job calls being held correctly while a lesson is running.

## Known limits and open questions
- **Never tested on a real iPhone.** Real-device frame rate, touch feel and audio unlock are unconfirmed.
- **Difficulty is untuned by real players.** Mini-game windows, diner patience and suspicion rates were set by design, not playtesting.
- **No ending or long-term goal.** Days continue indefinitely; scripted content runs out after day 7 and only random mail continues.
- **Web only.** No App Store / Play Store build, no monetization, no analytics.
- **Original split source files are gone** (see README). The single HTML file is the full source.
- The current artifact is shared publicly by link. The v1 artifact is private.
