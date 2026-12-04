const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');

// Run the shipped classic scripts in their HTML load order. The fixtures below
// supply the original game's clock, letters and pie counter without a renderer.
function village() {
  const root = path.resolve(__dirname, '..');
  const context = vm.createContext({});
  const evaluate = source => vm.runInContext(source, context);
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  for (const [, file] of html.matchAll(/<script src="(game\/[^"]+)"><\/script>/g)) {
    vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), context, { filename: file });
  }
  evaluate(`
    const G = { day: 3, phase: 'day', pies: 0, village: newVillage(), inbox: [], plots: [{x:3,z:12}] };
    function genDeceased() { return { name: 'A villager', motifs: ['cross'] }; }
    function addMsg(m) { G.inbox.push(m); }
  `);
  return evaluate;
}

test('a late save receives the baker before later stories and remembers a reused plot', () => {
  const run = village();
  run('G.day=25; const dec=nextArrival(); rememberBurial({dec,plot:0}); rememberBurial({dec,plot:0}); G.plots[0].x=9;');
  assert.equal(run('dec.storyId'), 'baker');
  assert.equal(run('G.village.graves.baker.x'), 3);
  assert.equal(run('G.inbox.length'), 1);
  assert.equal(run('nextArrival().storyId'), 'gardener');
});

test('named and plain slices share a case without losing the original recipe', () => {
  const run = village();
  run(`
    const pie={name:'Half Moon',accent:'Pepper',vent:'crescent'};
    putRecipe(G.village.stock,pie,3); G.pies=5;
    const original={...pie}; pie.name='New Moon';
  `);
  assert.equal(run('plainCount()'), 2);
  assert.equal(run('removeServing(pie)'), false);
  assert.equal(run('removeServing(original)'), true);
  assert.equal(run('removeServing(null)'), true);
  assert.equal(run('G.pies'), 3);
  assert.equal(run('G.village.stock[0].count'), 2);
  assert.equal(run('plainCount()'), 1);
  run("G.village.plum={state:'reserved',due:4,recipe:original}; G.day=4;");
  assert.equal(run('serviceStock()'), 4);
  run("G.village.plum.state='sold'");
  assert.equal(run('serviceStock()'), 3);
});

test('pumpkin cover lasts two nights and queues one committee letter', () => {
  const run = village();
  run("G.village.rumor={answer:'pumpkins', day:3}");
  assert.equal(run('quietPatrol()'), true);
  assert.equal(run('G.day=4; quietPatrol()'), true);
  assert.equal(run('G.day=5; quietPatrol()'), false);
  run('villageMorning(); villageMorning()');
  assert.equal(run('G.inbox.length'), 1);
  assert.equal(run('committeeWaiting()'), true);
  assert.equal(run("G.village.rumor.resolved='seed'; committeeWaiting()"), false);
});

test('the second cup waits for sunrise and follows the memorial after plot reuse', () => {
  const run = village();
  run("G.village.graves.gardener={x:3,z:12}; G.village.bench={side:'right',facing:'east',sunriseDay:3};");
  assert.equal(run('cupsReady()'), false);
  assert.equal(run('G.day++; cupsReady()'), true);
  assert.equal(run('memorialSpot().x'), 4.34);
});

test('supper invitations catch up after skipped weeks and acknowledge the chosen neighbor once', () => {
  const run = village();
  run('inviteToSupper(); inviteToSupper()');
  assert.equal(run('G.village.feast.next'), 6);
  assert.equal(run('G.inbox.length'), 1);
  run("G.day=6; G.village.feast.skipped=6");
  assert.equal(run('supperDue()'), false);
  run('G.day=18; supperMorning(); supperMorning()');
  assert.equal(run('G.village.feast.next'), 20);
  assert.equal(run('G.inbox.length'), 2);
  run(`const event={day:20,ghost:'organist',host:'widow',recipe:{name:'Half Moon'},finished:true};
    G.village.feast.last=event; G.day=21; supperMorning(); supperMorning();`);
  assert.equal(run("G.inbox.filter(m=>m.subject==='The extra place').length"), 1);
  assert.match(run("G.inbox.find(m=>m.subject==='The extra place').body"), /Half Moon/);
  assert.notEqual(run('supperScene(event).after'),run("supperScene({...event,host:'choirmaster'}).after"));
});
