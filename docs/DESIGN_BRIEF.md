# Design brief

## Your original pitch (3 Oct 2026, in your words)

> I want you to build a game. The inspiration: graveyard keeper, cooking mama, overcooked. I want you to build a 2.5D gaming engine to make this game run well on iPhone. I want the graphics to be similar to that of Octopath Traveler. The premise: a young woman runs a spooky cemetary. She runs it all by herself, so she gets emails or phone calls about confirming and receiving the dead. She is responsible for digging the grave, burying the body, marking the grave, and holding the services to honor the departed. She earns a wage that is far less than what she deserves. Now the twist! Late at night she goes out to dig up the fresh bodies! She hauls them inside a newly purchased resturant next door! She processes these bodies into food for her customers! But the customers don't know the difference. The restraunts name is "Not a Clue". It's famous for its mystery meat pies. Now this is going to be a cozy game, I want small different mini games for the different mechanics for her jobs. I want upgrades for both the resturant and the cemetary to be available for purchase. I want you to be creative with the art. I want the cemetary to be dark and spooky and foggy, a little brighter.

Follow-up request: "I want you to add a detailed tutorial. I want the tutorial to help the player understand all of there daily tasks."

## How each requirement was met

| Requirement | As built |
|---|---|
| Graveyard Keeper / Cooking Mama / Overcooked | Cemetery management loop; nine tap-and-swipe mini-games; a timed restaurant rush |
| Own 2.5D engine that runs well on iPhone | GLOAM 2.5D, a custom WebGL1 renderer sized for phones |
| Octopath Traveler look | HD-2D: pixel sprites in a lit 3D diorama with depth of field, bloom and grading |
| Calls and emails about the dead | Rotary phone and CRT email in the cottage office, with reply choices that affect donations |
| Dig, bury, mark, hold services | Dig, Lower the coffin, Carve the headstone, Hold the service mini-games |
| Wage far less than deserved | 10 coins per burial, cut to 9 on day 3 and 8 on day 7, with sarcastic Parish Council mail |
| Night exhumation, haul to restaurant | Stealth dig avoiding Constable Pockets, sack hauled to the kitchen |
| Process into pies; customers don't know | Grind, roll, bake; diners rave ("Not a clue, but it is divine!") |
| Cozy | Warm humour, cat companion, no gore; everything happens off-screen |
| Upgrades for both places | 10 cemetery and 9 restaurant upgrades |
| Creative art; dark, spooky, foggy but brighter | Procedural pixel art, lantern-lit fog, warm restaurant interior |
| Detailed tutorial covering every daily task | Old Barnaby's guided lessons, task checklist and handbook |

## World

- **Hollowmere** — a foggy village. The cemetery, Ivy's cottage and the old diner (now Not a Clue) sit side by side.
- **Ivy** — the caretaker. Dry, underpaid, quietly scheming.
- **Pudding** — Ivy's cat. Says "Mrrp."
- **Old Barnaby** — ghost of the caretaker before Ivy (sixty years on the job). Tutorial guide; can be hired as the Ghostly gravedigger upgrade.
- **Constable Pockets** — patrols at night with a lantern; blames "very large, very tidy foxes."
- **Grimsby & Sons** — undertakers who send the jobs. "Mortality is up across the county!"
- **The Parish Council** — Ivy's stingy employer.
- **Mrs. Plum** — devoted regular who wants the recipe.
- **The Hollowmere Gazette** — its food critic has eaten eleven pies and still has not a clue.

## Tagline on the title screen

"Bury them by day. Bake them by night. A cozy cemetery and an even cozier pie shop."
