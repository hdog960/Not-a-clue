# Hollowmere development roadmap

**Implementation status.** All five milestones are playable in the village expansion. The original plan started at commit `c286e0c`. The table records where each milestone enters play.

| Milestone | Playable entry point |
|---|---|
| Midnight table | Bury Mabel from day 3, then light the diner lamp at night. Her visit can wait. |
| House special | Choose a vent with Mabel, use the diner chalkboard, then roll and bake. Mrs. Plum can reserve a serving from a batch with two slices left. |
| Village gossip | Open evening service from day 3 after night digging has drawn attention. A pumpkin story buys two quiet nights and a committee letter. |
| Memorial | Bury Alf from day 5, open the parcel beside his plot, and turn the bench east. Come back after sunrise. |
| Absent Friends | Meet Cecil at the midnight lamp after his burial from day 6. His invitation gives three days to prepare for the first supper. Further suppers recur every seven days. |

The Purl sisters, their booth and bell, Pudding’s mint visit, and the Gazette’s personalized review continue the village stories. Existing saves pick up named arrivals at their next eligible job. [Code map](CODE_MAP.md)

## Playtest record

A fresh game ran through Barnaby’s opening, the first burial, night work, evening service, and Mabel’s day-three funeral and first visit. Browser checks also loaded a save from the previous build in the middle of a burial. Later scenes used prepared saves and simulated some mini-game results to reach choices on both branches.

| Story | What the browser checks exercised |
|---|---|
| Mabel and the special | Postpone a visit, return, pick a vent, bake the special, and earn Mabel’s oven help. Save and reload a named recipe. Honor Mrs. Plum’s reservation or take the double offer. |
| Constable Pockets | Follow the patrol change across two nights, receive the committee letter once, and resolve the visit. |
| Alf’s bench | Turn the bench, return after sunrise, and inspect the cups after plot reuse. Check walking routes for both bench positions at all twenty plots. |
| Absent Friends | Try both of Cecil’s seatings, reload during supper, open ordinary service afterward, and skip ahead to the next invitation. |
| Later regulars | Follow the Purl sisters through their visits and give the Gazette critic a named pie to review. |

Chromium phone emulation caught a second tap event that closed a sheet as soon as it opened. After the fix, touchscreen taps reached the lamp, chalkboard, and cups in the rendered world. The tests covered portrait and landscape. Physical iPhone Safari and whether players voluntarily return over several real days remain unverified.

Run the five saved-state regression tests with `node --test tests/village.test.cjs`.

**Design goal.** By the time the player knows how to run a day, they should have a personal reason to start another one. A promise from last night, a pie someone asked for, or a small change at a familiar grave can do that work. Give each new feature a setup the player can notice, a choice they can make, and a later moment when Hollowmere remembers.

## 1. The retired baker and the midnight table

**First playable story.** Around day three, Ivy receives a burial request for the village baker. The family mentions that her pear pies used to whistle in the oven. That night the lamp on one diner table flickers. Light it, and the baker appears with an opening line: “My funeral was lovely, dear. The crust needs work.” Ivy can stay for the conversation or go home. The chair will be there another night.

On the next visit, the baker asks Ivy to cut a vent in a pie. Pick a pattern, bake it, and hear its little whistle. Later, the baker keeps her promise to help in the kitchen. Her whistle and a visible puff of steam cue the oven's golden zone. This introduces a guest, one personal touch on a pie, and one lasting consequence in a single short story.

**Build in this order**

1. Give the baker a stable story ID. Route her burial through the existing job, hearse, plot, service, and payday. Record her identity independently of the plot so reusing it later keeps her history intact.
2. Add one lamp interaction to the diner at night and one seated ghost sprite. Offer the visit after the funeral on any eligible night, including for a player loading a later-day save. Keep the cottage and the normal kitchen stations available.
3. Add the baker's pattern choice to one batch, carry it through baking, and bring her back for the promised payoff. Save at each completed story beat. Use the office, dialogue box, and existing bake mini-game for the first pass.
4. Play a fresh game through the first return visit. Also load an older save during a burial, postpone the invitation, and reload after choosing a pattern. Check that the invitation stays available, the reward happens once, and both the visual and sound cues work on a phone with sound toggled.

**Playtest question.** After the first visit, can the player name something they want to come back for? If the next visit feels like an errand, revise the baker's promise or payoff before writing more ghosts.

## 2. The house special and the first regular

Give the player one chalkboard slot. They choose a filling accent, draw or tap a vent pattern, and name the special. Show that pattern on the board, on the pie, and in a customer's order. Reuse the baker's pattern as the first available design. Keep the first menu small enough to read during the rush.

Start with Mrs. Plum. She tries the pie, then asks Ivy to hold one for her tomorrow. During service another customer offers double for the last slice. Either choice earns a distinct follow-up from Mrs. Plum. This is the first test of a regular remembering something the player chose.

**Ready when** a named pie survives reload, a returning customer asks for the right version, and the reserved pie can only be sold once. Today's game pools pie stock and quality. Track the reserved serving and its recipe before spending time on extra flavors. Renaming tomorrow's special should still let Ivy honor yesterday's order.

## 3. Suspicion becomes village gossip

Build one complete rumor for Constable Pockets. Someone hears digging at night. A diner asks whether Ivy grows giant pumpkins. Ivy can encourage the story and enjoy a quieter patrol. Two mornings later, the harvest committee writes asking to see her entry. If she lets the rumor pass, ordinary patrols continue.

Use the existing suspicion meter, mail, and diner dialogue. Let the player see the connection between the lie and the invitation. Resolve the committee visit with a short scene before adding other rumors. A skipped visit or a quiet night should still leave a route back into the story.

**Ready when** both replies play through to a coherent outcome, the patrol change expires, and reloading on the morning the letter is due delivers it exactly once.

## 4. A cemetery worth visiting in daylight

Give one family a memorial request. The village gardener always drank his tea facing east. Ivy can place and turn a bench near his grave. Return the next morning and there are two cups on it. Give the cups a tap interaction and leave the player room to draw their own conclusion.

Give the gardener his own persistent ID using the same approach as the baker. Make the bench and cups readable at phone scale and keep walking routes clear. Once the first memorial feels worth revisiting, try mint that attracts Pudding or a bell that rings when the feuding sisters pass.

**Ready when** the bench remembers its orientation, the cups appear on a later visit, and Ivy can still reach nearby graves after exhumation, plot reuse, and a save reload.

## 5. The Supper for Absent Friends

Bring the earlier features together in one recurring village evening. Announce it by mail several days ahead. Ivy chooses a house special, invites a ghost she has met, and sets an extra place beside a living guest. Begin with one table and two authored seating outcomes. An organist beside his widow quietly finishes a tune with her. Beside his former choirmaster, the same organist starts an argument about tempo.

Introduce the organist through a midnight visit first. Once several ghosts qualify, let Ivy choose one guest each night at the lamp and remember each guest's last visit. Use a small seating sheet before opening the doors for the supper. Let the player linger through the scene and see the aftermath in the village the next day. Give players who skip the supper another chance the following week. Add more guest pairs once the second seating choice is worth trying on its own.

**Ready when** the invitation works on a continuing save, the selected guest and dish appear, two seating choices produce recognizably different evenings, and ordinary service resumes afterward.

## Original development sequence

- **First work session:** Build and play just the baker's burial and first lamp encounter. The stopping point is Ivy walking home with a promise for tomorrow. Finish that encounter before expanding the menu or writing a second guest.
- **Code entry points:** Start with `notifyJob()` and `payBurial()` for the funeral, `interactables()` for the lamp, and `freshState()`, `loadState()`, and `saveGame()` for story progress. The kitchen hooks are `usePieTable()` and `useOven()`. [Code map](CODE_MAP.md)
- **For each milestone:** Play its new scene inside an ordinary day. Check Barnaby's tutorial, an existing save, and a reload at the new choice or reward. Touch targets, custom pie names, and the seating sheet deserve a real iPhone pass as they arrive. Record build status and findings in the repository as each milestone lands.
- **Later story material:** The feuding sisters can earn their shared booth across two visits. The Gazette critic can arrive once readers have a house special to ask for. Give those stories room after the baker, the first regular, and the first supper have each earned a return visit.
