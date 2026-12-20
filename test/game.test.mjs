import test from 'node:test'
import assert from 'node:assert/strict'
import {
  GameError, act, catalog, create, join, sceneFor, view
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
    }
  })
}
