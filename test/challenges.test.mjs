import test from 'node:test'
import assert from 'node:assert/strict'
import {act, catalog, create, GameError, join, tick, view} from '../server/game.mjs'

const start = 1_770_000_000_000
const users = ['mission-host', 'mission-guest', 'mission-third']
const reload = obj => JSON.parse(JSON.stringify(obj))
const empty = {participation:0, question:0, prediction:0, survival:0, total:0}
let serial = 0
const read = (g, i) => reload(view(g, users[i], g.updated))
const mission = (g, i) => read(g, i).me.mission
const contactLine = (g, i) => g.messages.find(m => m.from === mission(g, i).contact).id
const ids = g => users.map((_,i) => read(g, i).me.id)
const bot = g => catalog.find(r => r.id === g.room).cast.find(p => !ids(g).includes(p.id)).id

function play(g, i, type, args = {}) {
  const now = g.updated + 1000
  const cmd = {round:g.round, phase:g.phase, nonce:'mission-' + ++serial, type, ...args}
  tick(g, now)
  act(g, users[i], cmd, now)
  return cmd
}
function match(room = 'triple-alliance') {
  const g = create('TESTCC', room, users[0], false, start)
  for (const user of users.slice(1)) join(g, user, start)
  assert.ok(!read(g, 0).me?.mission)
  play(g, 0, 'start')
  return g
}
function openVote(g) {
  for (const i of [0,1,2]) play(g, i, 'call')
  assert.equal(g.phase, 'vote')
}

test('every scene offers each human an opening speaker they can question, including in practice', () => {
  for (const room of catalog) {
    for (const g of [match(room.id), create('TESTDD', room.id, users[0], true, start)]) {
      for (const i of g.members.keys()) {
        const s = read(g, i)
        const task = s.me.mission
        assert.ok(task, room.id)
        assert.notEqual(task.contact, s.me.id, room.id)
        assert.ok(s.messages.some(m => m.from === task.contact && m.at < s.started), room.id)
        assert.equal(task.questioned, false)
        assert.equal(task.prediction, null)
        assert.ok(!s.reward)
      }
    }
  }
})

test('a private prediction locks once, survives reconnect and consumes no message or vote', () => {
  let g = match()
  const [self, second] = ids(g)
  const initial = mission(g, 1)
  const messages = reload(g.messages)
  for (const target of [null, '', 'not-an-actor', users[1]]) {
    assert.throws(() => play(g, 0, 'predict', {target}), GameError)
  }
  assert.equal(mission(g, 0).prediction, null)
  const body = play(g, 0, 'predict', {target:self, from:second, user:users[1]})
  const snapshot = reload(g)
  g = reload(g)
  join(g, users[0], g.updated)
  act(g, users[0], body, g.updated + 100)
  assert.deepEqual(g, snapshot)
  assert.throws(() => act(g, users[0], {...body, target:second}, g.updated + 200), GameError)
  for (const target of [self, second]) assert.throws(() => play(g, 0, 'predict', {target}), GameError)
  assert.equal(mission(g, 0).prediction, self)
  assert.deepEqual(mission(g, 1), initial)
  const {me, ...shared} = read(g, 1)
  assert.equal(me.mission.prediction, null)
  assert.doesNotMatch(JSON.stringify(shared), /"mission"|"prediction"|"questioned"|"contact"/)
  assert.deepEqual(g.messages, messages)
  assert.equal(g.turn, 0)
  assert.equal(g.queue.length, 0)
  assert.throws(() => play(g, 0, 'call'), GameError)
  play(g, 1, 'send', {text:'The minutes are here.'})
  openVote(g)
  assert.equal(mission(g, 0).prediction, self)
  assert.equal(read(g, 0).myVote, null)
  assert.throws(() => play(g, 2, 'predict', {target:self}), GameError)
  assert.equal(mission(g, 2).prediction, null)
})

test('only an accepted question addressed to the assigned contact completes the mission', () => {
  const g = match()
  const original = mission(g, 0)
  const quote = contactLine(g, 0)
  const wrong = g.messages.find(m => m.from !== original.contact).id
  const forged = {...original, questioned:true, prediction:original.contact}
  const attempts = [
    {text:'Why is Italy neutral?', mission:forged, questioned:true, reward:{total:999}},
    {text:'What happened?', replyTo:wrong, contact:original.contact},
    {text:'I have seen the note.', replyTo:quote},
    {text:'Hi?', replyTo:quote},
    {text:'fuck you?', replyTo:quote}
  ]
  for (const args of attempts) {
    play(g, 0, 'send', args)
    assert.deepEqual(mission(g, 0), original)
  }
  assert.equal(g.turn, 4)
  assert.equal(read(g, 0).me.warning, 'abuse')
  assert.throws(() => play(g, 0, 'send', {text:'Why?', replyTo:'missing'}), GameError)
  const accepted = play(g, 0, 'send', {text:'Why?', replyTo:quote})
  act(g, users[0], accepted, g.updated + 10)
  assert.deepEqual(mission(g, 0), {...original, questioned:true})
  assert.equal(g.turn, 5)
  assert.equal(mission(g, 1).questioned, false)
})

test('XP reflects each seat’s own accepted participation, question, prediction and survival', () => {
  const g = match()
  const target = bot(g)
  play(g, 0, 'predict', {target})
  play(g, 1, 'predict', {target:ids(g)[0]})
  play(g, 2, 'predict', {target})
  play(g, 0, 'send', {text:'Can you confirm that?', replyTo:contactLine(g, 0)})
  play(g, 0, 'send', {text:'Did anyone see the original?', replyTo:contactLine(g, 0)})
  play(g, 1, 'send', {text:'I brought the minutes.', prediction:target, questioned:true, total:900})
  play(g, 2, 'react', {target:g.messages[0].id, emoji:'👀'})
  const tasks = users.map((_, i) => mission(g, i))
  openVote(g)
  assert.ok(!read(g, 0).reward)
  for (const i of [0,1,2]) play(g, i, 'vote', {target})
  assert.equal(read(g, 0).result.loser, target)
  const expected = [
    {participation:10, question:20, prediction:20, survival:30, total:80},
    {...empty, participation:10, survival:30, total:40},
    empty
  ]
  for (const i of [0,1,2]) {
    const s = read(g, i)
    assert.deepEqual(s.me.mission, tasks[i])
    assert.deepEqual(s.reward, expected[i])
    assert.deepEqual(read(reload(g), i).reward, expected[i])
    assert.ok(!s.result.missions && !s.result.rewards)
  }
})

test('predicting your own removal earns prediction points but no survival points', () => {
  const g = match()
  const self = ids(g)[0]
  play(g, 0, 'predict', {target:self})
  play(g, 0, 'send', {text:'I will take the minutes.'})
  openVote(g)
  // Two humans vote against the host. The host abstains, leaving one bot ballot.
  for (const i of [1,2]) play(g, i, 'vote', {target:self})
  tick(g, g.deadline)
  assert.equal(read(g, 0).result.loser, self)
  assert.deepEqual(read(g, 0).reward, {...empty, participation:10, prediction:20, total:30})
  assert.deepEqual(read(g, 1).reward, empty)
})

test('a moderation ending gives no XP even for a completed mission and an accurate prediction', () => {
  const g = match()
  play(g, 0, 'predict', {target:ids(g)[1]})
  play(g, 0, 'send', {text:'Whose name is missing?', replyTo:contactLine(g, 0)})
  play(g, 1, 'send', {text:'I have a copy.'})
  for (let i = 0; i < 2; i++) play(g, 1, 'send', {text:'fuck you'})
  assert.equal(read(g, 0).result.reason, 'moderation')
  assert.equal(mission(g, 0).questioned, true)
  assert.equal(mission(g, 0).prediction, read(g, 0).result.loser)
  for (const i of [0,1,2]) assert.deepEqual(read(g, i).reward, empty)
})
