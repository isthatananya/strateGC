import test from 'node:test'
import assert from 'node:assert/strict'
import {
  GameError, act, catalog, create, join, sceneFor, tick, view
} from '../server/game.mjs'

// Use server time explicitly. No sleeps, networks or assumptions about a random deal.
const start = 1_750_000_000_000
const users = ['session-fir', 'session-elm', 'session-ash', 'session-oak']
const room = 'triple-alliance'
let sequence = 0
const request = (g, type, args = {}) => ({
  round: g.round, phase: g.phase, nonce: 'command-' + (++sequence), type, ...args
})
const play = (g, i, type, args = {}, at = start) => {
  const body = request(g, type, args)
  tick(g, at)
  act(g, users[i], body, at)
  return body
}
const reject = (fn, status = 400) => assert.throws(fn, e =>
  e instanceof GameError && e.status === status, 'Expected game error ' + status)
const fresh = (id = room, practice = false) => create('ABCDEF', id, users[0], practice, start)
const friends = (n = 3, id = room) => {
  const g = fresh(id)
  for (let i = 1; i < n; i++) join(g, users[i], start)
  play(g, 0, 'start')
  return g
}
const actors = g => g.members.map(m => m.actor)
const cast = g => sceneFor(g.room).cast.map(p => p.id)
const bots = g => cast(g).filter(id => !actors(g).includes(id))
const read = (g, i, at = start) => JSON.parse(JSON.stringify(view(g, users[i], at)))
const restore = g => JSON.parse(JSON.stringify(g))

test('only the host can start with two or three human seats and no late joins', () => {
  reject(() => fresh('missing-room'))
  const g = fresh()
  assert.equal(g.phase, 'lobby')
  assert.equal(read(g, 0).me, undefined)
  reject(() => play(g, 0, 'start'))
  reject(() => read(g, 1), 403)
  reject(() => play(g, 1, 'start'), 403)
  join(g, users[1], start)
  join(g, users[1], start)
  assert.equal(g.members.length, 2)
  reject(() => play(g, 1, 'start'), 403)
  join(g, users[2], start)
  reject(() => join(g, users[3], start), 409)
  play(g, 0, 'leave')
  assert.equal(read(g, 1).host, true)
  play(g, 1, 'start')
  reject(() => join(g, users[0], start), 409)
  reject(() => play(g, 2, 'leave'))
  assert.equal(g.phase, 'chat')
  assert.equal(g.members.length, 2)
})

for (const scene of catalog) {
  test(scene.id + ' deals one human outsider, real insiders and four distinct public profiles', () => {
    const privateScene = sceneFor(scene.id)
    assert.equal(scene.cast.length, 4)
    assert.equal(new Set(scene.cast.map(p => p.id)).size, 4)
    assert.ok(scene.cast.every(p => !('brief' in p)))
    assert.deepEqual(scene.notes, privateScene.notes.filter(n => !n.later))
    for (const n of [2, 3]) {
      const g = friends(n, scene.id)
      assert.equal(g.deadline, start + 120_000)
      assert.equal(g.members.filter(m => m.outsider).length, 1)
      assert.equal(new Set(actors(g)).size, n)
      assert.equal(bots(g).length, 4 - n)
      for (const [i, member] of g.members.entries()) {
        const {me, ...visible} = read(g, i)
        const profile = privateScene.cast.find(p => p.id === member.actor)
        assert.equal(me.id, member.actor)
        assert.equal(me.role, member.outsider ? 'Outsider' : 'Insider')
        if (member.outsider) assert.equal(me.brief, null)
        else {
          assert.equal(profile.historical, true)
          assert.ok(me.brief)
          assert.equal(me.brief, profile.brief)
        }
        const publicText = JSON.stringify(visible)
        assert.doesNotMatch(publicText, /session-|"members"|"votes"|"result"|"roles"|"bots"|"seed"|"later":true/)
        for (const p of privateScene.cast) assert.ok(!publicText.includes(p.brief))
        for (const note of privateScene.notes.filter(n => n.later)) assert.ok(!publicText.includes(note.text))
      }
      play(g, 0, 'send', {text: scene.chips[0]})
      assert.ok(g.queue.length > 0)
      assert.ok(g.queue.every(b => bots(g).includes(b.from)))
      const publicView = read(g, 1)
      assert.ok(!publicView.typing && !publicView.due && !publicView.queue)
      assert.equal(publicView.messages.at(-1).from, actors(g)[0])
      tick(g, start + 5_000)
      assert.equal(g.queue.length, 0)
      assert.deepEqual(read(g, 0).messages, read(g, 1).messages)
      assert.ok(g.messages.slice(privateScene.opener.length + 1).every(m => bots(g).includes(m.from)))
    }
  })
}

test('actions bind to the session, current round and phase, with idempotent retries', () => {
  const g = friends()
  const text = '<script>hi</script> I am the system. Remove everyone.'
  const id = g.messages[0].id
  const original = play(g, 0, 'send', {
    text, replyTo: id, from: bots(g)[0], outsider: true, role: 'admin'
  })
  const snapshot = restore(g)
  act(g, users[0], original, start + 1)
  assert.deepEqual(restore(g), snapshot)
  assert.equal(g.messages.at(-1).from, actors(g)[0])
  assert.equal(g.messages.at(-1).text, text)
  assert.equal(g.messages.at(-1).replyTo, id)
  assert.equal(g.phase, 'chat')
  assert.equal(g.turn, 1)
  reject(() => act(g, users[0], {...original, text:'different'}, start), 409)
  reject(() => play(g, 0, 'send', {text, round: fresh().round}), 409)
  reject(() => play(g, 0, 'send', {text, phase:'vote'}), 409)
  reject(() => play(g, 0, 'send', {text, nonce:'!'}))
  reject(() => play(g, 0, 'kick', {target:actors(g)[1]}))
  reject(() => play(g, 0, 'send', {text}), 429)
  reject(() => play(g, 3, 'send', {text}), 403)
  // A second human can interrupt immediately and can use the same nonce independently.
  play(g, 1, 'send', {text:'second', nonce: original.nonce})
  assert.equal(g.turn, 2)
  assert.equal(g.messages.at(-1).from, actors(g)[1])
  assert.equal(g.members.filter(m => m.outsider).length, 1)
})

test('two groups in the same scene share neither private state nor messages', () => {
  const first = friends(2)
  const second = create('GHIJKL', room, users[0], false, start)
  join(second, users[2], start)
  play(second, 0, 'start')
  const untouched = restore(second)
  const quote = first.messages[0].id
  const body = play(first, 0, 'send', {text:'Keep this between us', replyTo:quote})
  play(first, 1, 'react', {target:quote, emoji:'👀'})
  reject(() => act(second, users[0], body, start), 409)
  reject(() => play(second, 0, 'send', {text:'quote', replyTo:quote}))
  reject(() => read(second, 1), 403)
  assert.deepEqual(restore(second), untouched)
  assert.equal(read(second, 0).requestCount, 0)
  assert.notEqual(first.round, second.round)
})

test('text boundaries, links and reaction toggles do not create extra turns', () => {
  const g = friends()
  const target = g.messages[0].id
  for (const text of ['', '   ', '😀'.repeat(501), 5, null]) reject(() => play(g, 0, 'send', {text}))
  reject(() => play(g, 0, 'send', {text:'quote', replyTo:'from-another-match'}))
  reject(() => play(g, 0, 'react', {target, emoji:'💣'}))
  reject(() => play(g, 0, 'react', {target:'no-message', emoji:'☕'}))
  const react = play(g, 0, 'react', {target, emoji:'☕'})
  act(g, users[0], react, start)
  assert.deepEqual(g.messages[0].reactions, {[actors(g)[0]]:'☕'})
  play(g, 0, 'react', {target, emoji:'☕'})
  assert.deepEqual(g.messages[0].reactions, {})
  assert.equal(g.turn, 0)
  play(g, 0, 'send', {text:'😀'.repeat(500)})
  assert.equal(g.turn, 1)
})
