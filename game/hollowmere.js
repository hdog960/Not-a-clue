'use strict';

// Story progress belongs to Ivy's save. A burial plot can be used many times.
function newVillage() {
  return {
    graves: {}, visits: {}, seated: '', seatedDay: 0,
    baker: 'waiting', vent: '', special: null, dough: null, stock: [],
    plum: null, rumor: null, bench: null, feast: null
  };
}

const VILLAGERS = {
  sister: { first: 'Beatrice', last: 'Purl', age: 89, day: 9, bio: 'a championship knitter survived, in a manner of speaking, by her sister Dot' },
  baker: { first: 'Mabel', last: 'Crimp', age: 83, day: 3, bio: 'the baker whose pear pies whistled in the oven' },
  gardener: { first: 'Alf', last: 'Sorrel', age: 91, day: 5, bio: 'the gardener who always took his tea facing east' },
  organist: { first: 'Cecil', last: 'Reed', age: 76, day: 6, bio: 'the organist who left one duet unfinished' }
};
function villagerName(id) {
  const person = VILLAGERS[id];
  return person.first + ' ' + person.last;
}
function nextArrival() {
  const dec = genDeceased();
  const entry = Object.entries(VILLAGERS).find(([id, person]) => G.day >= person.day && !G.village.graves[id] && (id !== 'sister' || G.village.criticDue));
  if (!entry) return dec;
  const [id, person] = entry;
  return { ...dec, ...person, name: villagerName(id), storyId: id };
}
function villageLetter(from, subject, body) {
  addMsg({ type: 'note', from, subject, body });
}
function rememberBurial(job) {
  const id = job.dec.storyId;
  if (!id || G.village.graves[id]) return;
  const plot = G.plots[job.plot];
  G.village.graves[id] = { x: plot.x, z: plot.z, day: G.day };
  if (id === 'sister') villageLetter('Dot Purl', 'One chair, please', 'My sister Bea will call at your lamp. Kindly refrain from telling her where I keep my saucers.');
  if (id === 'baker') villageLetter('The Crimp family', 'The lamp by the little table', 'Mabel always said to leave a light on for the baker. After dark, look for the little lamp at the first table in your diner.');
  if (id === 'gardener') villageLetter('The Sorrel family', 'A place for his morning tea', 'We left a parcel beside Alf’s plot. Would you set his bench there? He liked to face the sunrise.');
  if (id === 'organist') villageLetter('Ada Reed', 'One more rehearsal', 'Cecil always took the late sitting. If your lamp brings him round, do tell him I still remember my half of the duet.');
}

// Sheets contain authored prose and escaped player-supplied text. Buttons always
// close their own sheet before invoking the next beat, including nested scenes.
function villageSheet(title, body, options) {
  if (W.sceneName === 'inn' && title !== 'The chalkboard') W.focus = { x: 2, z: 8.2 };
  UI.sheet(title, '<div class="village-page">' + body + '<div class="village-actions"></div></div>', '', 'village');
  const row = $('sheetBody').querySelector('.village-actions');
  for (const [label, action] of options) {
    const button = document.createElement('button');
    button.className = 'btn';
    button.textContent = label;
    button.onclick = () => { AU.play('tap'); UI.closeSheet(); action(); };
    row.append(button);
  }
}
function scenePortrait(id, text) {
  return '<div class="guest-line"><img class="px" alt="" src="' + iconURL('guest_' + id) + '"><p>' + esc(text) + '</p></div>';
}
const VENTS = { crescent: 'Crescent', wheat: 'Wheat ear', star: 'Star' };
const VENT_MARKS = { crescent: '☾', wheat: '❧', star: '✦' };
function visitLamp() {
  const v = G.village;
  if (v.seatedDay === G.day) return visitGuest(v.seated);
  const guests = Object.keys(v.graves).filter(id => VILLAGERS[id]);
  villageSheet('The midnight table', '<p>The wick catches. A chair scrapes back across the empty room.</p>',
    guests.map(id => [villagerName(id), () => visitGuest(id)]));
}
function visitGuest(id) {
  const v = G.village;
  v.seated = id;
  v.seatedDay = G.day;
  const first = !v.visits[id];
  v.visits[id] = G.day;
  saveGame();
  if (id === 'baker') {
    if (v.baker === 'waiting') {
      villageSheet('Mabel Crimp', scenePortrait(id, 'My funeral was lovely, dear. The crust needs work.') + '<p>She holds her palms above the lamp. The flame leans toward them.</p>', [
        ['Pull up a chair', () => {
          v.baker = 'promise'; v.promiseDay = G.day; saveGame();
          villageSheet('A promise for tomorrow', scenePortrait(id, 'Tomorrow night, bring those hands back to this table. I’ll show you how to make a pie sing.'), [['Goodnight, Mabel', () => {}]]);
        }],
        ['Leave the lamp burning', () => {}]
      ]);
      return;
    }
    if (v.baker === 'promise' && G.day > v.promiseDay) {
      villageSheet('A cut in the crust', scenePortrait(id, 'Steam wants a way home. Give it a little door. Which one shall we cut?'),
        Object.entries(VENTS).map(([key, name]) => [VENT_MARKS[key] + '  ' + name, () => {
          v.vent = key; v.baker = 'practice'; saveGame();
          villageLetter('Mabel Crimp', 'Your name on the chalkboard', 'Give your pie a name at the chalkboard just left of the display case. Roll and bake a batch with your chosen vent.');
          saveGame(); UI.toast('Roll a batch at the pie table. Mabel will listen.', 'pie');
        }]));
      return;
    }
    if (v.baker === 'baked' && G.day > v.bakedDay) {
      v.baker = 'helper'; saveGame();
      villageSheet('An ear for pastry', scenePortrait(id, 'Heard you all the way down the lane. From now on, watch for my steam and listen for me at the oven.') + '<p>She ties her apron twice. The first knot passes straight through her.</p>', [['Make room by the oven', () => {}]]);
      return;
    }
    const line = { promise: 'Tomorrow, dear. Even the dead let dough rest.', practice: 'Roll the pastry, then take it to the oven. I want to hear that little door sing.', baked: 'There it is! Save me this chair tomorrow night.', helper: 'Another batch? Good. Someone has to keep this village in crumbs.' };
    villageSheet('Mabel Crimp', scenePortrait(id, line[v.baker]), [['Finish your tea', () => {}]]);
    return;
  }
  otherGuestVisit(id, first);
}

function otherGuestVisit(id, first) {
  if (id === 'sister') return sisterVisit();
  if (id === 'organist' && first) { inviteToSupper(); saveGame(); }

  const text = id === 'gardener' ? 'First light on the china. That was the best bit of the day.' : 'Ada could always find the next note when I lost my place.';
  villageSheet(villagerName(id), scenePortrait(id, text), [['Sit a little longer', () => {}]]);
}
function storyInteractions(list) {
  if (W.sceneName === 'inn' && G.phase !== 'evening' && G.village.vent)
    list.push({ id: 'chalkboard', x: 0.45, z: 6.4, ax: 1.1, az: 6.9, w: 1.3, h: 1.8, use: chalkboard });
  if (W.sceneName === 'inn' && G.phase === 'night' && G.village.graves.baker)
    list.push({ id: 'midnightLamp', x: 2, z: 8.2, ax: 2, az: 8.9, w: 1.55, h: 1.6, use: visitLamp });
}
function paintVillage() {
  for (const id of [...Object.keys(VILLAGERS), 'dot']) {
    paint('guest_' + id, 19, 27, P => {
      const light = id === 'gardener' ? '#b7d7a9' : id === 'organist' ? '#c7b9ec' : '#bde9dd';
      P.ell(9, 24, 7, 2, '#61758b'); P.ell(9, 20, 6, 5, '#708d9a');
      P.rect(4, 14, 11, 7, light); P.ell(9, 9, 5, 5, light); P.rect(6, 12, 7, 2, '#8caabc');
      P.rect(6, 8, 2, 2, '#34354e'); P.rect(11, 8, 2, 2, '#34354e'); P.rect(9, 11, 2, 1, '#536379');
      if (id === 'baker') {
        P.disc(5, 4, 3, '#e6f4df'); P.disc(10, 3, 3, '#f2f4d4'); P.disc(14, 4, 3, '#e6f4df');
        P.rect(4, 5, 11, 2, '#d8e6d9'); P.rect(6, 16, 7, 6, '#e3ead9'); P.rect(8, 19, 4, 2, '#9bbab5');
      } else if (id === 'sister' || id === 'dot') {
        P.disc(id === 'dot' ? 14 : 4, 5, 3, '#ece2d2');
        P.rect(3, 15, 13, 3, id === 'dot' ? '#c6a6cd' : '#e0bd95');
        P.line(4, 20, 14, 14, '#efe6c4');
      } else if (id === 'gardener') {
        P.rect(1, 5, 17, 2, '#ced49a'); P.rect(5, 1, 9, 4, '#99a873'); P.rect(5, 15, 2, 4, '#566b65');
      } else {
        P.rect(5, 3, 10, 3, '#d4cfde'); P.rect(8, 15, 3, 5, '#49475c'); P.rect(4, 20, 10, 2, '#d8ced2');
      }
    });
  }
}
function drawVillageInn() {
  const v = G.village;
  if (v.vent) addSprite(E.B.spr, pieSprite(v.special || { vent: v.vent }), 0.45, 0.72, 6.44, { s: 0.67 });
  if (!v.graves.baker || G.phase !== 'night') return;
  addSprite(E.B.spr, 'lanternHeld', 2, 0.95, 8.2, { s: 1.3 });
  fxQuad(E.B.add, FXT.r.glow, 2, 1.3, 8.25, 1.3, 1.3, [0.7, 1, 0.8, 0.36 + Math.sin(W.t * 3) * 0.09]);
  if (v.seatedDay === G.day) drawGuest(v.seated, 1.45, 7.7);
  if (v.baker === 'helper' && !(v.seatedDay === G.day && v.seated === 'baker')) drawGuest('baker', 8.1, 1.9);
}
function drawGuest(id, x, z) {
  addSprite(E.B.ghost, 'guest_' + id, x, 0.12 + Math.sin(W.t * 2.2) * 0.045, z, { col: [0.85, 1, 1, 0.85] });
}
function bakerCue(st, inZone, dt) {
  if (!G.village.dough && G.village.baker !== 'helper') return;
  st.steam = Math.max(0, (st.steam || 0) - dt);
  if (inZone && !st.inGolden && st.t >= (st.nextWhistle || 0)) {
    AU.play('pastryWhistle');
    st.steam = 0.9;
    st.nextWhistle = st.t + 1.25;
  }
  st.inGolden = inZone;
}
function drawBakerSteam(g, st) {
  if (!st.steam) return;
  const rise = Math.round((1 - st.steam) * 14);
  for (let i = 0; i < 3; i++) {
    const x = st.cx - 14 + i * 13;
    LN(g, x, st.cy - rise, x + 2, st.cy - 4 - rise, '#eaffeb', 2);
    LN(g, x + 2, st.cy - 4 - rise, x, st.cy - 7 - rise, '#dee9ef', 1);
  }
}
function doughRecipe() {
  const v = G.village;
  if (v.special) return { ...v.special };
  return v.vent ? { name: 'Mabel’s pear pie', accent: 'Pear', vent: v.vent } : null;
}
function finishStoryBake(recipe, count) {
  putRecipe(G.village.stock, recipe, count);
  const v = G.village;
  if (recipe && v.baker === 'practice') {
    v.baker = 'baked'; v.bakedDay = G.day;
    villageLetter('Mabel Crimp', 'Heard it!', 'A proper whistle. Light my lamp another night and I’ll come lend a hand at the oven.');
    AU.play('pastryWhistle');
  }
  v.dough = null;
}

function villageNotes() {
  const v = G.village;
  const notes = [];
  if (v.graves.baker) notes.push('After dark, light the lamp at the first diner table to visit the departed.');
  if (v.baker === 'practice') notes.push('Roll and bake a batch with Mabel’s vent. The chalkboard by the display case lets you name it.');
  if (v.baker === 'baked') notes.push('Save Mabel a chair on a later night. She heard your oven whistle.');
  if (v.plum?.state === 'reserved') notes.push('Mrs. Plum’s parcel is wrapped. Open for service on or after day ' + v.plum.due + '.');
  if (committeeWaiting()) notes.push('The harvest secretary is waiting by the cemetery gate.');
  if (v.graves.gardener && !v.bench) notes.push('A parcel beside Alf Sorrel’s plot is waiting to be opened in daylight.');
  if (v.feast) notes.push('Supper for Absent Friends · Day ' + v.feast.next + '. Set the table at the diner door after your burials.');
  return notes.length ? '<h4>Around Hollowmere</h4>' + notes.map(note => '<p>' + esc(note) + '</p>').join('') : '';
}

function lampIsWaiting() {
  const v = G.village;
  if (G.phase !== 'night' || !v.graves.baker || v.seatedDay === G.day) return false;
  return v.baker === 'waiting' || v.baker === 'promise' && G.day > v.promiseDay ||
    v.baker === 'baked' && G.day > v.bakedDay || Object.keys(v.graves).some(id => !v.visits[id]) ||
    (v.sisters?.invitation && !v.sisters.booth && G.day > v.sisters.invitation);
}
