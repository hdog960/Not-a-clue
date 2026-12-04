'use strict';

const SUPPER_HOSTS = { widow: 'Ada Reed, organist’s widow', choirmaster: 'Mr. Pike, the choirmaster' };

function inviteToSupper() {
  if (G.village.feast) return;
  G.village.feast = { next: G.day + 3, announced: 0, last: null };
  announceSupper();
}
function announceSupper() {
  const f = G.village.feast;
  if (f.announced === f.next) return;
  f.announced = f.next;
  villageLetter('Hollowmere Parish Hall', 'Supper for Absent Friends · Day ' + f.next,
    'On the evening of day ' + f.next + ', bring a photograph and set an extra place. Choose a pie from the case, a guest you have met at midnight, and someone living to sit beside them. The diner door has the seating book. We gather every seven days.');
}
function supperMorning() {
  const f = G.village.feast;
  if (!f) return;
  const event = f.last;
  if (event?.finished && !event.thanked && G.day > event.day) {
    event.thanked = true;
    const memory = supperScene(event).after;
    villageLetter(event.host === 'widow' ? 'Ada Reed' : 'Mr. Pike', 'The extra place', memory + ' I shall remember the ' + event.recipe.name + '.');
  }
  while (f.next < G.day) f.next += 7;
  if (G.day >= f.next - 3) announceSupper();
}
function bookedSupper() {
  const event = G.village.feast?.last;
  return event?.day === G.day && !event.finished ? event : null;
}
function supperDue() {
  const f = G.village.feast;
  return f?.next === G.day && f.last?.day !== G.day && f.skipped !== G.day;
}
function supperBook() {
  const f = G.village.feast;
  const guests = Object.keys(G.village.visits);
  const dishes = G.village.stock.map(b => b.recipe);
  if (plainCount() > 0) dishes.push(null);
  if (!dishes.length || !guests.length) return toEvening();
  const options = items => items.map(([value, name]) => '<option value="' + esc(value) + '">' + esc(name) + '</option>').join('');
  villageSheet('Supper for Absent Friends', '<p>One table, two chairs, and a photograph propped against the salt.</p><form class="recipe-form">' +
    '<label>From the pie case<select name="dish">' + options(dishes.map((r,i) => [i, r ? r.name + ' · ' + VENTS[r.vent] : 'Mystery meat pie'])) + '</select></label>' +
    '<label>The empty chair<select name="ghost">' + options(guests.sort((a,b) => Number(b === 'organist') - Number(a === 'organist')).map(id => [id, villagerName(id)])) + '</select></label>' +
    '<label>The living guest<select name="host">' + options(Object.entries(SUPPER_HOSTS)) + '</select></label></form>', [
      ['Set the table', () => {
        const fields = new FormData($('sheetBody').querySelector('form'));
        const recipe = dishes[Number(fields.get('dish'))];
        if (!supperDue() || !removeServing(recipe)) return;
        f.last = { day: G.day, recipe: recipe || { name: 'Mystery meat pie' }, ghost: fields.get('ghost'), host: fields.get('host'), beat: 0, finished: false };
        saveGame(); toEvening();
      }],
      ['Open for ordinary service', () => { f.skipped = G.day; saveGame(); toEvening(); }]
    ]);
}
function supperScene(event) {
  const ada = event.host === 'widow';
  if (event.ghost === 'organist') return ada ? {
    lines: ['Ada unfolds a sheet of music. There is a thumbprint halfway down. “You always turned the page early, Cecil.” Across the table a second thumbprint appears.',
      'She taps four notes on the water glasses. The empty chair creaks. Four answering notes ring out, and for the first time in years the two of them reach the last bar together.'],
    after: 'I woke up humming the part I thought I had forgotten.'
  } : {
    lines: ['Mr. Pike sets a metronome beside his fork. From the chair opposite comes a firm, ghostly tick. It is appreciably slower.',
      '“Andante,” says Pike. “At your age, perhaps,” says Cecil. By dessert they have agreed to disagree in three-four time.'],
    after: 'The parish choir is finally rehearsing at two speeds. Attendance has doubled.'
  };
  if (event.ghost === 'baker') return {
    lines: ['Mabel folds her napkin into a little flour sack. ' + (ada ? 'Ada admits she still has one of Mabel’s baking tins.' : 'Mr. Pike holds a tuning fork over his slice.'),
      ada ? '“Keep the tin,” says Mabel. “Just bring it back full once a year.” The women shake on it. Or nearly.' : 'The crust whistles a perfect A. Pike asks whether it can manage a hymn. Mabel suggests starting with grace.'],
    after: ada ? 'I found the old tin. It still smells of pears.' : 'I have put the pie on the rehearsal schedule.'
  };
  if (event.ghost === 'sister') return {
    lines: ['Bea unwinds a length of silver yarn and measures the table. “Dot says it will never fit.”',
      ada ? 'Ada holds the needles while Bea casts on. By dessert the salt cellar has a new cardigan.' : 'The choirmaster conducts. Knit one, purl two. The sugar bowl gets a scarf in waltz time.'],
    after: 'I took the little garment home. It fits my teapot exactly.'
  };
  return {
    lines: ['Alf brings an invisible cutting for the centerpiece. His neighbor politely waters the empty vase.',
      ada ? 'By pudding a sprig of mint has taken root in Ada’s water glass. She wraps it in a handkerchief for the walk home.' : 'Pike discovers that the sprig bends toward a low note. He leaves humming, with a new recruit for the bass section.'],
    after: 'The cutting took. There are two new leaves on the windowsill.'
  };
}
function playSupper() {
  const event = bookedSupper();
  if (!event) return;
  const scene = supperScene(event);
  const next = () => {
    if (!bookedSupper()) return;
    event.beat++;
    if (event.beat >= scene.lines.length) {
      event.finished = true; saveGame(); openingGuests(); return;
    }
    saveGame();
    if (event.ghost === 'organist') {
      const notes = event.host === 'widow' ? [60, 64, 67, 72] : [60, 62, 60, 59];
      notes.forEach((note, i) => later(i * 0.24, () => AU.play('organ', note)));
    }
    playSupper();
  };
  villageSheet('Supper for Absent Friends', recipeCard(event.recipe) + scenePortrait(event.ghost, scene.lines[event.beat]),
    [[event.beat ? 'Clear the supper table' : 'Stay for another moment', next]]);
}
function drawSupper() {
  const event = bookedSupper();
  if (G.phase !== 'evening' || !event) return;
  drawGuest(event.ghost, 1.45, 7.7);
  addSprite(E.B.spr, event.host === 'widow' ? 'v4_d0' : 'v2_d0', 2.55, -0.28, 7.7);
  addSprite(E.B.spr, pieSprite(event.recipe), 2, 0.95, 8.2);
  addSprite(E.B.spr, 'lanternHeld', 2.5, 0.95, 8.2);
}
