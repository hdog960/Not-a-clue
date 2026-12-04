'use strict';

function openingRumor() {
  const v = G.village;
  if (v.rumor || G.day < 3 || (!G.sus && !G.stats.exhumed)) return false;
  const reply = encouraged => {
    v.rumor = { answer: encouraged ? 'pumpkins' : 'quiet', day: G.day, letter: false, resolved: false };
    if (encouraged) {
      G.sus = Math.max(0, G.sus - 8);
      villageLetter('Constable Pockets', 'Patrol amendment', 'Giant squash require elbow room. For the next two nights my lantern and I shall keep to the far end of the lane. Good luck with the weighing-in.');
    }
    UI.hud(); saveGame(); openingGuests();
  };
  villageSheet('Something growing in Hollowmere', '<p>A diner lowers her fork. “Pockets heard a grinding noise behind the cemetery. My Cyril says you’re growing a giant pumpkin. Is it true?”</p>', [
    ['“Prize specimen. Frightfully shy.”', () => reply(true)],
    ['“It was the kitchen. Try the crust.”', () => reply(false)]
  ]);
  return true;
}
function quietPatrol() {
  const rumor = G.village.rumor;
  return rumor?.answer === 'pumpkins' && G.day >= rumor.day && G.day < rumor.day + 2;
}
function committeeWaiting() {
  const rumor = G.village.rumor;
  return G.phase === 'day' && rumor?.letter && !rumor.resolved;
}
function committeeVisit() {
  const finish = outcome => {
    const rumor = G.village.rumor;
    if (!committeeWaiting()) return;
    rumor.resolved = outcome;
    const judge = outcome === 'judge';
    villageLetter('Hollowmere Harvest Committee', judge ? 'Your judging rosette' : 'Smallest exhibit, first prize',
      judge ? 'Your pumpkin’s mysterious absence shows remarkable impartiality. We have appointed you judge. The rosette is hanging at the diner.' :
      'We accepted your single pumpkin seed in the miniature division. Pockets was disqualified for entering an orange.');
    saveGame();
    villageSheet('The harvest register', '<p>' + (judge ?
      'Pockets pins a rosette to Ivy’s apron. “I always suspected you had excellent judgement.” He has brought a measuring tape for the judge.' :
      'The secretary measures the seed twice. “A record in its class.” Pockets slowly puts his orange back in his pocket.') + '</p>', [['Sign the register', () => {}]]);
  };
  villageSheet('The harvest committee', '<p>A secretary waits at the cemetery gate beside a handcart and a scale. “We’ve come for the county’s most elusive pumpkin, Miss Ivy.”</p>', [
    ['Offer to judge instead', () => finish('judge')], ['Enter a single seed', () => finish('seed')], ['Come back later', () => {}]
  ]);
}
function villageMorning() {
  const v = G.village, rumor = v.rumor, order = v.plum;
  if (rumor?.answer === 'pumpkins' && !rumor.letter && G.day >= rumor.day + 2) {
    rumor.letter = true;
    villageLetter('Hollowmere Harvest Committee', 'Inspection of your prize specimen', 'We heard about your giant pumpkin from the constable. Our secretary will wait by the cemetery gate in daylight until you can spare a moment.');
  }
  if (order?.resolved && G.day > order.resolved && !order.followup) {
    order.followup = true;
    villageLetter('Mrs. Plum', order.state === 'kept' ? 'A plate returned' : 'About the parcel',
      order.state === 'kept' ? 'My sister recognized the pattern before I unwrapped ' + order.recipe.name + '. We washed the plate. I shall keep our table warm.' :
      'I brought my sister the paper from ' + order.recipe.name + '. Next time I shall bring her along and guard the pie in person.');
  }
  supperMorning();
  gazetteMorning();
}
function parishInteractions(list) {
  if (W.sceneName !== 'out') return;
  if (committeeWaiting()) list.push({ id: 'committee', x: 11.9, z: 19.2, w: 1, h: 1.7, ax: 11.4, az: 19.9, use: committeeVisit });
  const spot = memorialSpot();
  if (spot && G.phase === 'day') list.push({
    id: 'memorial', x: spot.x, z: spot.z, w: 1.1, h: 0.9, ax: spot.x, az: spot.z + 0.6, use: visitBench
  });
}
function memorialSpot() {
  const plot = G.village.graves.gardener;
  if (!plot) return null;
  const side = G.village.bench?.side || 'left';
  return { x: plot.x + (side === 'left' ? -0.34 : 1.34), z: plot.z + 0.2 };
}
function cupsReady() {
  const bench = G.village.bench;
  return bench && bench.sunriseDay && G.day > bench.sunriseDay;
}
function visitBench() {
  const v = G.village;
  if (!v.bench) {
    const place = side => {
      v.bench = { side, facing: 'west', sunriseDay: 0 };
      saveGame(); visitBench();
    };
    villageSheet('A parcel of oiled wood', '<p>Inside are a bench, two brass feet, and a note. “Dad took his tea facing east. Somewhere near his plot, if you would.”</p>', [
      ['Place left of the grave', () => place('left')], ['Place right of the grave', () => place('right')]
    ]);
    return;
  }
  const b = v.bench;
  const east = b.facing === 'east';
  const text = cupsReady() ? 'Two china cups stand on the seat. One holds cold tea. The other has a wet ring underneath, as though someone has just put it down.' :
    east ? 'The seat faces the sunrise. There is just room for two saucers.' : 'The last sunlight falls across the seat. His family mentioned morning tea.';
  villageSheet('Alf’s bench', '<p>' + text + '</p>', [
    ...(cupsReady() ? [['Look inside the blue cup', () => villageSheet('The blue cup', '<p>A curl of mint floats on top. The handle is still warm.</p>', [['Leave it for Alf', () => {}]])]] : []),
    ...memorialDetails(),
    [east ? 'Turn toward sunset' : 'Turn toward sunrise', () => {
      b.facing = east ? 'west' : 'east'; b.sunriseDay = east ? 0 : G.day;
      saveGame(); visitBench();
    }], ['Leave the bench', () => {}]
  ]);
}
function drawParish() {
  if (committeeWaiting()) {
    addSprite(E.B.spr, 'v3_d0', 11.9, 0, 19.2);
    addSprite(E.B.spr, 'pumpkinScale', 12.6, 0, 19.35);
  }
  const spot = memorialSpot();
  if (!spot) return;
  const bench = G.village.bench;
  addSprite(E.B.spr, bench ? 'teaBench' : 'benchParcel', spot.x, 0, spot.z, { flip: bench?.facing === 'west' });
  drawMemorialDetails(spot);
  if (cupsReady()) addSprite(E.B.spr, 'teaCups', spot.x, 0.46, spot.z + 0.035);
}
function paintParish() {
  paint('pumpkinScale', 16, 16, P => {
    P.rect(1, 13, 14, 3, '#666372'); P.rect(4, 11, 8, 2, '#a4a197');
    P.ell(7, 7, 6, 5, '#c87c39'); P.ell(8, 7, 3, 5, '#e4a34c'); P.rect(7, 0, 2, 3, '#798660');
  });
  paint('benchParcel', 15, 9, P => {
    P.rect(1, 1, 13, 7, '#c39562'); P.rect(5, 1, 2, 7, '#f1d89b'); P.rect(1, 3, 13, 1, '#785844');
    P.rect(9, 3, 4, 3, '#ede6bd');
  });
  paint('teaBench', 19, 13, P => {
    P.rect(2, 1, 3, 9, '#805e50'); P.rect(3, 1, 2, 4, '#dfb581'); P.rect(4, 6, 13, 3, '#c29361');
    P.line(4, 5, 15, 5, '#edc991'); P.rect(4, 9, 2, 4, '#796b63'); P.rect(15, 9, 2, 4, '#796b63');
  });
  paint('teaCups', 15, 7, P => {
    for (const x of [0, 8]) {
      P.rect(x, 2, 5, 3, x ? '#a9d6de' : '#fbedd4'); P.px(x + 5, 2, '#f6edcf'); P.px(x + 5, 4, '#e6dbbd');
      P.rect(x + 1, 2, 3, 1, '#936543'); P.rect(x, 5, 6, 1, '#91afc4');
    }
  });
  paint('teaBell', 8, 10, P => {
    P.rect(3, 0, 2, 2, '#eee1a8'); P.ell(4, 5, 3, 3, '#cc9d4f');
    P.rect(0, 7, 8, 1, '#f1d17c'); P.rect(3, 8, 2, 2, '#bc9d63');
  });
  paint('rosette', 11, 15, P => {
    P.rect(2, 7, 3, 7, '#ba5e72'); P.rect(6, 7, 3, 6, '#d67279');
    P.disc(5, 5, 5, '#c57567'); P.disc(5, 5, 3, '#f2ce76'); P.px(5, 4, '#fff2b9');
  });
}
