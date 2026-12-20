import test from 'node:test'
import assert from 'node:assert/strict'
import {act, create, GameError, join, tick, view} from '../server/game.mjs'

const start = 1_760_000_000_000
const abuse = 'fuck you'
const seats = ['host-session', 'second-session', 'third-session']
const reload = g => JSON.parse(JSON.stringify(g))
let serial = 0
const command = (g, type, extra = {}) => ({
  type, round:g.round, phase:g.phase, nonce:'referee-' + ++serial, ...extra
})
const send = (g, text = abuse) => command(g, 'send', {text})
function submit(g, seat, body, elapsed) {
  const now = start + elapsed
  tick(g, now)
  act(g, seats[seat], body, now)
}
function game(n = 3, code = 'TESTAA') {
  const g = create(code, 'triple-alliance', seats[0], n === 1, start)
  for (let i = 1; i < n; i++) join(g, seats[i], start)
  if (n > 1) submit(g, 0, command(g, 'start'), 0)
  return g
}
function assertClean(g) {
  // Include the serialized retry ledger as well as the public transcript.
  assert.ok(!JSON.stringify(g).includes(abuse))
  for (const m of g.members) assert.ok(!JSON.stringify(view(g, m.user, g.updated)).includes(abuse))
}
function assertModerated(g, seat) {
  assert.equal(g.phase, 'result')
  assert.equal(g.deadline, null)
  assert.deepEqual(g.queue, [])
  assert.deepEqual(g.ballots, [])
  const actor = g.members.find(m => m.user === seats[seat]).actor
  for (const m of g.members) {
    const s = view(g, m.user, g.updated)
    assert.equal(s.result.reason, 'moderation')
    assert.equal(s.result.loser, actor)
    assert.ok(s.result.roles[actor])
    assert.equal(Object.keys(s.result.roles).filter(id => id !== actor).length, 3)
    assert.deepEqual(s.ballots, [])
    assert.ok(!s.result.draw && !s.candidates && !s.myVote)
  }
  assertClean(g)
}

test('one blocked message gives only the sender a private warning and leaves chat playable', () => {
  const g = game()
  const opening = reload(g.messages)
  const deadline = g.deadline
  submit(g, 1, send(g), 1000)
  assert.equal(g.phase, 'chat')
  assert.equal(g.turn, 0)
  assert.equal(g.deadline, deadline)
  assert.deepEqual(g.queue, [])
  assert.deepEqual(reload(g.messages), opening)
  assert.equal(view(g, seats[1]).me.warning, 'abuse')
  for (const i of [0, 2]) {
    const other = view(g, seats[i])
    assert.ok(!other.me.warning)
    assert.ok(!JSON.stringify(other).includes('"abuse"'))
  }
  assert.throws(() => submit(g, 1, command(g, 'call'), 1100), GameError)
  submit(g, 1, send(g, 'Why is Italy neutral?'), 2000)
  assert.equal(g.turn, 1)
  assert.equal(g.messages.at(-1).text, 'Why is Italy neutral?')
  assert.equal(view(g, seats[1]).me.warning, 'abuse')
  assertClean(g)
})

test('reconnect and retries preserve one warning and one final removal', () => {
  let g = game(2)
  const first = send(g)
  submit(g, 1, first, 1000)
  g = reload(g)
  join(g, seats[1], start + 1500)
  const warned = reload(g)
  submit(g, 1, first, 2000)
  assert.deepEqual(g, warned)
  assert.equal(view(g, seats[1]).me.warning, 'abuse')
  assert.throws(() => submit(g, 1, {...first, text:'another message'}, 2500),
    e => e instanceof GameError && e.status === 409)
  const second = send(g)
  submit(g, 1, second, 3000)
  assert.equal(g.turn, 0)
  assertModerated(g, 1)
  const final = reload(g)
  g = reload(g)
  submit(g, 1, second, 4000)
  assert.throws(() => submit(g, 0, send(g), 5000), GameError)
  tick(g, start + 200_000)
  assert.deepEqual(g, final)
  assertModerated(g, 1)
})

test('warnings belong to the seat and round, including when the host is removed', () => {
  const g = game()
  const first = send(g)
  submit(g, 0, first, 1000)
  submit(g, 1, first, 2000) // Identical client ID from a different session.
  assert.equal(g.phase, 'chat')
  for (const i of [0, 1]) assert.equal(view(g, seats[i]).me.warning, 'abuse')
  assert.ok(!view(g, seats[2]).me.warning)
  submit(g, 0, {...send(g), from:g.members[2].actor, target:g.members[1].actor}, 3000)
  assertModerated(g, 0)
  const next = game(3, 'TESTBB')
  assert.notEqual(next.round, g.round)
  for (const id of seats) assert.ok(!view(next, id).me.warning)
  assert.throws(() => submit(next, 0, first, 4000), GameError)
  submit(next, 0, send(next), 5000)
  assert.equal(next.phase, 'chat')
  assert.equal(view(next, seats[0]).me.warning, 'abuse')
  assertClean(next)
})

test('a second violation cancels undelivered replies and pending early vote requests cannot reopen play', () => {
  const g = game()
  submit(g, 2, send(g), 1000)
  submit(g, 0, send(g, 'Who added me?'), 2000)
  assert.ok(g.queue.length > 0)
  submit(g, 1, command(g, 'call'), 2001)
  const lastRequest = command(g, 'call')
  const messages = reload(g.messages)
  submit(g, 2, send(g), 2050)
  assertModerated(g, 2)
  assert.throws(() => submit(g, 0, lastRequest, 2100), GameError)
  tick(g, start + 200_000)
  assert.equal(g.turn, 1)
  assert.deepEqual(reload(g.messages), messages)
  assertModerated(g, 2)
})

test('a send arriving at the discussion deadline cannot override the scheduled ballot', () => {
  const g = game()
  submit(g, 1, send(g), 1000)
  const late = send(g)
  const elapsed = g.deadline - start
  assert.throws(() => submit(g, 1, late, elapsed), e => e instanceof GameError && e.status === 409)
  assert.equal(g.phase, 'vote')
  const bot = g.candidates.find(id => !g.members.some(m => m.actor === id))
  for (let i = 0; i < 3; i++) submit(g, i, command(g, 'vote', {target:bot}), elapsed + 1000 + i)
  const s = view(g, seats[1])
  assert.equal(s.phase, 'result')
  assert.equal(s.result.loser, bot)
  assert.notEqual(s.result.reason, 'moderation')
  assert.equal(s.ballots[0].counts[bot], 3)
  assertClean(g)
})

test('practice can end by moderation before any accepted chat without using a turn', () => {
  const g = game(1)
  const opening = reload(g.messages)
  submit(g, 0, send(g), 1000)
  assert.equal(view(g, seats[0]).me.warning, 'abuse')
  assert.equal(g.deadline, null)
  submit(g, 0, send(g), 2000)
  assert.equal(g.turn, 0)
  assert.deepEqual(reload(g.messages), opening)
  assertModerated(g, 0)
})
