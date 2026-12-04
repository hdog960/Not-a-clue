'use strict';

// These village stories open after the first supper.
function sisterVisit() {
  const v = G.village;
  const sisters = v.sisters ||= { invitation: 0, booth: false };
  if (!sisters.invitation) {
    villageSheet('Beatrice Purl', scenePortrait('sister', 'I had a sister once. Left me her good needles and took the matching saucers to the grave. Very like Dot.') +
      '<p>From the other side of the wall comes a distinct clink.</p>', [
        ['Lay a second saucer tomorrow', () => {
          sisters.invitation = G.day; saveGame();
          UI.toast('Two saucers at the lamp on a later night.', 'plate');
        }], ['Let Bea finish her tea', () => {}]
      ]);
  } else if (!sisters.booth && sisters.invitation < G.day) {
    villageSheet('The Purl sisters', scenePortrait('sister', 'Dot! Those are the wrong saucers.') +
      '<p>“And those are my needles.” Dot sets one saucer down. Bea slides the sugar across the table. Neither mentions who moved first.</p>', [
        ['Save them a booth', () => {
          sisters.booth = true; saveGame();
          villageLetter('Bea & Dot', 'Our usual', 'Thank you for the booth. We shall be in every evening. There is a little brass bell for Alf’s bench if you want it. It only rings when somebody has the last word.');
          saveGame();
        }]
      ]);
  } else villageSheet('Beatrice Purl', scenePortrait('sister', sisters.booth ? 'We agree on everything except pastry, pudding, and the weather. A remarkable improvement.' : 'Two saucers tomorrow. I’m only coming to count them.'),
    [['Leave the sugar', () => {}]]);
}
function eveningBooth() {
  if (!G.village.sisters?.booth || G.phase !== 'evening') return;
  addSprite(E.B.spr, 'table', 9.1, 4.0, { flat: 0.6 });
  drawGuest('sister', 8.55, 3.55); drawGuest('dot', 9.65, 3.55);
}
function memorialDetails() {
  const b = G.village.bench;
  const choices = [];
  if (cupsReady() && !b.mint) choices.push(['Plant Alf’s sprig of mint', () => { b.mint = true; saveGame(); UI.toast('Pudding has his nose in the air.', 'p_cat'); }]);
  if (G.village.sisters?.booth && !b.bell) choices.push(['Hang the sisters’ brass bell', () => { b.bell = true; saveGame(); }]);
  return choices;
}
function mintForPudding() {
  const b = G.village.bench;
  if (!b?.mint || W.sceneName !== 'out' || !W.cat.vis || W.cat.path || b.catDay === G.day) return false;
  const spot = memorialSpot();
  if (Math.hypot(W.ivy.x - spot.x, W.ivy.z - spot.z) > 5) return false;
  W.cat.walkTo(spot.x, spot.z + 0.7, ok => {
    if (!ok || W.sceneName !== 'out') return;
    b.catDay = G.day; W.cat.sit = true; W.cat.t = 4;
    floatLabel('Mrrp. Mint!', W.cat.x, 1, W.cat.z);
    saveGame();
  });
  return true;
}
function sistersPassing(dt) {
  const b = G.village.bench;
  if (!b?.bell || W.sceneName !== 'out' || G.phase !== 'night') return;
  const spot = memorialSpot();
  if (b.bellDay === G.day || Math.hypot(W.ivy.x - spot.x, W.ivy.z - spot.z) > 4) return;
  W.sisterWalk = (W.sisterWalk || 0) + dt;
  if (W.sisterWalk >= 3.5) {
    W.sisterWalk = 0; b.bellDay = G.day; AU.play('bell'); floatLabel('Ting!', spot.x, 1.2, spot.z); saveGame();
  }
}
function drawMemorialDetails(spot) {
  const b = G.village.bench;
  if (!b) return;
  if (b.mint) addSprite(E.B.spr, 'plant', spot.x + 0.48, 0, spot.z + 0.1, { s: 0.55 });
  if (b.bell) addSprite(E.B.spr, 'teaBell', spot.x - 0.4, 0.58, spot.z + 0.04);
  if (b.bell && G.phase === 'night' && b.bellDay !== G.day && W.sisterWalk > 0) {
    drawGuest('sister', spot.x - 1.8 + W.sisterWalk * 0.72, spot.z + 1.1);
    drawGuest('dot', spot.x - 2.6 + W.sisterWalk * 0.72, spot.z + 1.18);
  }
}
function gazetteVisit() {
  const v = G.village;
  const batch = v.stock[0];
  if (!v.criticDue || v.review || G.day < v.criticDue || !batch || v.criticDeferred === G.day) return false;
  villageSheet('A table for the Gazette', recipeCard(batch.recipe) +
    '<p>A little notebook appears beside a water glass. “Readers keep writing in about this particular pie. One slice, exactly as you serve it.”</p>', [
      ['Send out the house special', () => {
        if (removeServing(batch.recipe)) {
          recordTableSale(piePrice());
          v.review = { recipe: { ...batch.recipe }, day: G.day };
          saveGame();
        }
        openingGuests();
      }],
      ['Invite the critic another night', () => { v.criticDeferred = G.day; saveGame(); openingGuests(); }]
    ]);
  return true;
}
function gazetteMorning() {
  const v = G.village;
  if (v.feast?.last?.finished && !v.criticDue) {
    v.criticDue = G.day + 1;
    villageLetter('The Hollowmere Gazette', 'A request from the food column', 'Our readers have started asking for your pie by name. I’ll call from tomorrow evening. Please keep a slice of a house special for me.');
  }
  if (v.review && !v.review.printed && G.day > v.review.day) {
    const r = v.review.recipe;
    villageLetter('The Hollowmere Gazette', 'Review · ' + r.name,
      'A ' + VENTS[r.vent].toLowerCase() + ' in the crust. A hint of ' + r.accent.toLowerCase() + '. The kitchen knows precisely when to take it out. ' +
      (v.plum?.state === 'kept' ? 'Even more impressive: a regular’s parcel stayed behind the counter until she came for it. ' : '') +
      'If you have ears, listen by the oven. If you have a fork, order ' + r.name + '.');
    v.review.printed = true;
  }
}
