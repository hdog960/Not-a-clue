'use strict';

const ACCENTS = ['Pear', 'Pepper', 'Rosemary'];
function sameRecipe(a, b) {
  if (!a || !b) return a === b;
  return a.name === b.name && a.accent === b.accent && a.vent === b.vent;
}
function pieSprite(recipe) {
  return recipe && VENTS[recipe.vent] ? 'crust_' + recipe.vent : 'pie';
}
function recipeCard(recipe) {
  return '<div class="chalk-special"><img alt="" src="' + iconURL(pieSprite(recipe)) + '"><div><b>' +
    esc(recipe.name) + '</b><small>' + esc(recipe.vent ? recipe.accent + ' · ' + VENTS[recipe.vent] + ' vent' : 'Hollowmere original') + '</small></div></div>';
}
function chalkboard() {
  const v = G.village;
  const recipe = v.special || doughRecipe();
  if (!recipe) return UI.toast('Today’s special: mystery. As usual.', 'pie');
  const options = (items, current) => items.map(([value, label]) => '<option value="' + esc(value) + '"' +
    (value === current ? ' selected' : '') + '>' + esc(label) + '</option>').join('');
  villageSheet('The chalkboard', recipeCard(recipe) +
    '<form class="recipe-form"><label>House special<input name="name" maxlength="32" autocomplete="off"></label>' +
    '<label>Filling accent<select name="accent">' + options(ACCENTS.map(a => [a, a]), recipe.accent) + '</select></label>' +
    '<label>Crust pattern<select name="vent">' + options(Object.entries(VENTS).map(([id, label]) => [id, VENT_MARKS[id] + ' ' + label]), recipe.vent) +
    '</select></label></form><p>The next batch you roll takes this recipe.</p>', [
      ['Chalk it up', () => {
        const fields = new FormData($('sheetBody').querySelector('form'));
        const name = String(fields.get('name')).trim().slice(0, 32) || 'Mabel’s pear pie';
        v.special = { name, accent: fields.get('accent'), vent: fields.get('vent') };
        saveGame(); UI.toast('On the board: ' + name, pieSprite(v.special));
      }]
    ]);
  const form = $('sheetBody').querySelector('form');
  form.elements.name.value = recipe.name;
  form.onsubmit = e => { e.preventDefault(); $('sheetBody').querySelector('.village-actions button').click(); };
}

// G.pies counts everything in the case. These batches describe the named
// servings inside that count. Older saves and plain pies need no batch record.
function putRecipe(stock, recipe, count) {
  if (!recipe || count <= 0) return;
  const batch = stock.find(b => sameRecipe(b.recipe, recipe));
  if (batch) batch.count += count;
  else stock.push({ recipe: { ...recipe }, count });
}
function takeRecipe(stock, recipe) {
  const index = recipe ? stock.findIndex(b => sameRecipe(recipe, b.recipe)) : 0;
  const batch = stock[index];
  if (!batch) return null;
  if (--batch.count <= 0) stock.splice(index, 1);
  return batch.recipe;
}
function plainCount() {
  return G.pies - G.village.stock.reduce((sum, b) => sum + b.count, 0);
}
function removeServing(recipe) {
  if (G.pies <= 0) return false;
  if (recipe ? !takeRecipe(G.village.stock, recipe) : plainCount() <= 0) return false;
  G.pies--;
  return true;
}
function recordTableSale(amount) {
  addCoins(amount);
  G.today.sales += amount;
  G.today.served++;
  G.stats.served++;
  G.rep = clamp(G.rep + 1, 0, 100);
  UI.hud();
}
function plumDue() {
  const order = G.village.plum;
  return order && order.state === 'reserved' && order.due <= G.day;
}
function serviceStock() {
  return G.pies + (plumDue() ? 1 : 0) + (bookedSupper() ? 1 : 0);
}
function plumTasting(batch) {
  const v = G.village, recipe = batch.recipe;
  villageSheet('Mrs. Plum’s usual table', recipeCard(recipe) +
    '<p>“That one, please. I like a pie I can recognize from the door.” She finishes it down to the last flake. “Could you wrap another for tomorrow? My sister simply must try it.”</p>', [
      ['Sell one and wrap one', () => {
        if (batch.count < 2 || !removeServing(recipe)) return openingGuests();
        removeServing(recipe);
        const price = piePrice();
        v.plum = { state: 'reserved', recipe: { ...recipe }, due: G.day + 1, price };
        recordTableSale(price); saveGame();
        UI.toast('One pie set aside for Mrs. Plum', pieSprite(recipe));
        openingGuests();
      }],
      ['Sell one slice today', () => {
        if (removeServing(recipe)) recordTableSale(piePrice());
        v.plumAsked = G.day; saveGame(); openingGuests();
      }]
    ]);
}
function reservedTable() {
  const order = G.village.plum;
  const decide = keep => {
    if (!plumDue()) return;
    order.state = keep ? 'kept' : 'sold';
    order.resolved = G.day;
    recordTableSale(order.price * (keep ? 1 : 2));
    saveGame();
    villageSheet('The parcel on the counter', recipeCard(order.recipe) + '<p>' + (keep ?
      'Mrs. Plum tucks it under her arm. “You remembered the little cuts. My sister counts those, you know.”' :
      'The stranger leaves twice the price. Mrs. Plum smooths out the empty wrapping paper. “Oh. I told her to expect it.”') + '</p>',
      [['Back to the room', openingGuests]]);
  };
  villageSheet('A pie with a name on it', recipeCard(order.recipe) + '<p>A traveler taps the parcel marked PLUM. “The last slice of that batch? I’ll give you double.” Through the window you see Mrs. Plum coming up the lane.</p>', [
    ['Keep your promise · ' + order.price + ' coins', () => decide(true)],
    ['Sell for double · ' + (2 * order.price) + ' coins', () => decide(false)]
  ]);
}
function openingGuests() {
  if (G.phase !== 'evening' || W.sceneName !== 'inn' || RUSH.active || UI.dlgOpen) return;
  if (G.today.rush) return toNight();
  if (bookedSupper()) return playSupper();
  if (plumDue()) return reservedTable();
  const batch = G.village.stock.find(b => b.count >= 2);
  if (batch && !G.village.plum && G.village.plumAsked !== G.day) return plumTasting(batch);
  if (openingRumor() || gazetteVisit() || regularOrder()) return;
  startRush();
}

const VENT_STROKES = {
  crescent: [[9,2,7,4], [7,4,8,6], [9,6,10,6]],
  star: [[8,2,8,7], [5,3,11,6], [11,3,5,6]],
  wheat: [[6,7,10,2], [7,5,5,3], [8,4,11,4]]
};
function drawVent(vent, line) {
  for (const stroke of VENT_STROKES[vent] || []) line(...stroke);
}
function paintRecipePies() {
  for (const vent of Object.keys(VENTS)) {
    paint('crust_' + vent, 17, 11, P => {
      P.ell(8, 7, 8, 3, '#85879a'); P.ell(8, 6, 8, 3, '#aa6939');
      P.ell(8, 5, 7, 4, '#e9b976'); P.rect(3, 5, 2, 1, '#f9d998');
      drawVent(vent, (x, y, u, v) => P.line(x, y, u, v, '#77402f'));
    });
  }
}



function caseRecipe(index) {
  for (const batch of G.village.stock) {
    if (index < batch.count) return batch.recipe;
    index -= batch.count;
  }
  return null;
}

function regularOrder() {
  const order = G.village.plum;
  if (!order?.followup || G.day < (order.lastVisit || order.resolved) + 3) return false;
  if (!G.village.stock.some(b => sameRecipe(b.recipe, order.recipe))) return false;
  const recipe = order.recipe;
  villageSheet('Two at Mrs. Plum’s table', recipeCard(recipe) + '<p>Mrs. Plum points out the cut in the crust to her sister. “That’s the one I told you about.”</p>', [
    ['Serve their usual', () => {
      if (removeServing(recipe)) recordTableSale(piePrice());
      order.lastVisit = G.day; saveGame(); openingGuests();
    }],
    ['Let them read the menu', () => { order.lastVisit = G.day; saveGame(); openingGuests(); }]
  ]);
  return true;
}
