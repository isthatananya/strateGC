import test from 'node:test'
import assert from 'node:assert/strict'
import {
  GameError, act, botChoice, catalog, countBallot, create, join, sceneFor, tick, view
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

function verifyResult(g, loser) {
  assert.equal(g.phase, 'result')
  assert.equal(g.deadline, null)
  const expectedRoles = Object.fromEntries(cast(g).map(id => {
    const m = g.members.find(x => x.actor === id)
    return [id, !m ? 'Bot' : m.outsider ? 'Outsider' : 'Insider']
  }))
  for (let i = 0; i < g.members.length; i++) {
    const s = read(g, i, g.updated)
    assert.equal(s.result.loser, loser)
    assert.deepEqual(s.result.roles, expectedRoles)
    assert.equal(Object.keys(s.result.roles).filter(id => id !== loser).length, 3)
    assert.deepEqual(s.later, sceneFor(g.room).notes.filter(n => n.later))
    assert.ok(!('votes' in s) && !('members' in s) && !('myVote' in s))
    assert.ok(!JSON.stringify(s).includes('session-'))
  }
}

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
  play(first, 0, 'call')
  play(first, 1, 'call')
  play(first, 0, 'vote', {target:bots(first)[0]})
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

test('an early ballot needs a human message and a distinct request from every human', () => {
  const g = friends()
  reject(() => play(g, 0, 'call'))
  reject(() => play(g, 0, 'vote', {target:bots(g)[0]}), 409)
  play(g, 0, 'send', {text:'Who added me?'})
  play(g, 0, 'call')
  play(g, 0, 'call')
  play(g, 1, 'call')
  assert.equal(read(g, 2).requestCount, 2)
  assert.equal(read(g, 2).requested, false)
  assert.equal(g.phase, 'chat')
  play(g, 2, 'call', {}, start + 100)
  assert.equal(g.phase, 'vote')
  assert.equal(g.deadline, start + 30_100)
  assert.deepEqual(g.candidates, cast(g))
  assert.deepEqual(Object.keys(g.votes), bots(g))
  assert.equal(g.queue.length, 0)
  const frozen = restore(g.messages)
  reject(() => play(g, 0, 'send', {text:'Late'}, start + 101), 409)
  reject(() => play(g, 0, 'react', {target:g.messages[0].id, emoji:'👀'}, start + 101))
  tick(g, start + 10_000)
  assert.deepEqual(restore(g.messages), frozen)
})

test('secret votes survive reconnection, exclude self and cannot be revised', () => {
  let g = friends()
  const deadline = g.deadline
  const [a, b, c] = actors(g)
  tick(g, deadline - 1)
  assert.equal(g.phase, 'chat')
  reject(() => play(g, 0, 'send', {text:'Just too late'}, deadline), 409)
  assert.equal(g.phase, 'vote')
  assert.equal(g.turn, 0)
  for (const target of [a, 'missing', null]) reject(() => play(g, 0, 'vote', {target}, deadline))
  const vote = play(g, 0, 'vote', {target:b}, deadline)
  const before = read(g, 0, deadline)
  g = restore(g)
  join(g, users[0], deadline + 1)
  act(g, users[0], vote, deadline + 1)
  assert.deepEqual(read(g, 0, deadline), before)
  assert.equal(before.myVote, b)
  const guest = read(g, 1, deadline)
  assert.equal(guest.myVote, null)
  assert.deepEqual(guest.ballots, [])
  assert.ok(!guest.votes && !guest.members && !guest.result)
  reject(() => play(g, 0, 'vote', {target:c}, deadline + 2), 409)
  reject(() => act(g, users[0], {...vote, target:c}, deadline + 2), 409)
  assert.equal(g.votes[a], b)
  assert.equal(g.members.length, 3)
})

test('a plurality is sufficient and invalid or self choices never count', () => {
  const all = ['a', 'b', 'c', 'd']
  assert.deepEqual(countBallot(all, {a:'b', b:'a', c:'a', d:'c'}), {
    counts:{a:2, b:1, c:1, d:0}, leaders:['a']
  })
  assert.deepEqual(countBallot(['a','d'], {a:'a', b:'c', c:'d'}), {
    counts:{a:0, d:1}, leaders:['d']
  })
  assert.deepEqual(countBallot(all, {}).leaders, all)
  assert.deepEqual(countBallot(all, {a:'b', b:'c', c:'d', d:'a'}).leaders, all)
})

for (const lostRole of ['Outsider', 'Insider', 'Bot']) {
  test(lostRole + ' can be the sole loser, regardless of the outsider’s survival', () => {
    const g = friends()
    tick(g, g.deadline)
    const [bot] = bots(g)
    const loser = lostRole === 'Bot' ? bot : g.members.find(m => !!m.outsider === (lostRole === 'Outsider')).actor
    // Hold the computer ballot fixed here to test each outcome independently of chance.
    g.votes[bot] = loser === bot ? actors(g)[0] : loser
    const at = g.deadline - 1
    let finalVote
    for (const [i,id] of actors(g).entries()) {
      finalVote = play(g, i, 'vote', {target:id === loser ? bot : loser}, at)
    }
    verifyResult(g, loser)
    assert.equal(g.ballots.length, 1)
    assert.equal(g.ballots[0].counts[loser], 3)
    assert.equal(g.draw, false)
    const snapshot = restore(g)
    act(g, users[2], finalVote, at + 1)
    reject(() => play(g, 0, 'vote', {target:bot}, at + 1), 409)
    reject(() => play(g, 0, 'send', {text:'One more'}, at + 1), 409)
    tick(g, at + 90_000)
    assert.deepEqual(restore(g), snapshot)
  })
}

function splitVote() {
  const g = friends()
  const at = g.deadline
  tick(g, at)
  const [a,b] = actors(g)
  g.votes[bots(g)[0]] = a
  play(g, 0, 'vote', {target:b}, at)
  play(g, 1, 'vote', {target:a}, at)
  play(g, 2, 'vote', {target:b}, at)
  assert.equal(g.phase, 'runoff')
  assert.equal(g.deadline, at + 20_000)
  assert.deepEqual(new Set(g.candidates), new Set([a,b]))
  assert.equal(g.ballots[0].counts[a], 2)
  assert.equal(g.ballots[0].counts[b], 2)
  assert.equal(read(g, 0, at).myVote, null)
  assert.deepEqual(Object.keys(g.votes), bots(g))
  return g
}

test('only tied leaders can be expelled in the runoff, but all four still vote', () => {
  const g = splitVote()
  const at = g.deadline - 1
  const [a,b,c] = actors(g)
  const botVote = g.votes[bots(g)[0]]
  assert.ok(g.candidates.includes(botVote))
  reject(() => play(g, 0, 'vote', {target:a}, at))
  reject(() => play(g, 0, 'vote', {target:c}, at))
  reject(() => play(g, 0, 'vote', {target:b, phase:'vote'}, at), 409)
  play(g, 0, 'vote', {target:b}, at)
  play(g, 1, 'vote', {target:a}, at)
  play(g, 2, 'vote', {target:botVote}, at)
  verifyResult(g, botVote)
  assert.equal(g.draw, false)
  assert.equal(g.ballots[1].counts[botVote], 3)
  assert.equal(g.ballots[1].abstained, 0)
})

test('a second tie draws once from the remaining leaders and survives reload', () => {
  const g = splitVote()
  const at = g.deadline - 1
  const [a,b] = actors(g)
  const other = g.votes[bots(g)[0]] === a ? b : a
  play(g, 0, 'vote', {target:b}, at)
  play(g, 1, 'vote', {target:a}, at)
  play(g, 2, 'vote', {target:other}, at)
  assert.equal(g.draw, true)
  assert.equal(g.ballots.length, 2)
  assert.ok([a,b].includes(g.loser))
  verifyResult(g, g.loser)
  const loaded = restore(g)
  tick(loaded, at + 3_600_000)
  assert.deepEqual(loaded, restore(g))
})

test('timeouts count only submitted choices and never replace absent humans', () => {
  const g = friends()
  const expires = g.deadline + 30_000
  tick(g, expires - 1)
  assert.equal(g.phase, 'vote')
  const soleChoice = g.votes[bots(g)[0]]
  reject(() => play(g, 0, 'vote', {target:actors(g)[1]}, expires), 409)
  assert.equal(g.ballots[0].abstained, 3)
  verifyResult(g, soleChoice)
  const slept = friends()
  tick(slept, start + 300_000)
  assert.equal(slept.ballots[0].abstained, 3)
  verifyResult(slept, slept.loser)
})

test('even an empty ballot and empty runoff resolve on the original schedule', () => {
  const g = friends()
  tick(g, start + 120_000)
  g.votes = {} // Simulate unavailable bot choices in this edge case.
  tick(g, start + 154_000)
  assert.equal(g.phase, 'runoff')
  assert.equal(g.deadline, start + 170_000)
  assert.deepEqual(g.candidates, cast(g))
  g.votes = {}
  tick(g, g.deadline)
  assert.equal(g.draw, true)
  assert.deepEqual(g.ballots.map(b => b.abstained), [4,4])
  assert.ok(cast(g).includes(g.loser))
  verifyResult(g, g.loser)
})

test('bots can target other bots and cannot vote for themselves or excluded candidates', () => {
  const lines = [{from:'a', text:'My phone says wrong chat'}, {from:'b', text:'What year?'}]
  assert.equal(botChoice('a', ['a'], lines), null)
  assert.equal(botChoice('a', ['a','b'], lines), 'b')
  const practice = fresh(room, true)
  const [a,b] = bots(practice)
  assert.equal(botChoice(a, [a,b], []), b)
  for (const n of [1,2,3]) {
    const g = n === 1 ? fresh(room, true) : friends(n)
    play(g, 0, 'send', {text:'My phone says wrong chat'})
    for (let i = 0; i < n; i++) play(g, i, 'call')
    assert.deepEqual(Object.keys(g.votes).sort(), bots(g).sort())
    for (const [voter, choice] of Object.entries(g.votes)) {
      assert.ok(g.candidates.includes(choice))
      assert.notEqual(voter, choice)
    }
  }
})

test('solo is untimed, supports one-message voting and automatically closes after six sends', () => {
  for (const scene of catalog) {
    const g = fresh(scene.id, true)
    assert.equal(read(g, 0).me.role, 'Outsider')
    assert.equal(g.deadline, null)
    const at = start + 600_000
    tick(g, at)
    reject(() => join(g, users[1], at), 409)
    reject(() => play(g, 0, 'call', {}, at))
    for (let i = 0; i < 6; i++) {
      const now = at + i * 5_000
      const body = play(g, 0, 'send', {text:scene.chips[i % 2]}, now)
      act(g, users[0], body, now)
      assert.equal(g.turn, i + 1)
      if (i === 0) {
        const early = restore(g)
        play(early, 0, 'call', {}, now)
        assert.equal(early.phase, 'vote')
        assert.equal(early.queue.length, 0)
      }
      if (i < 5) assert.equal(g.deadline, null)
    }
    const cutoff = g.deadline
    assert.ok(cutoff > at + 25_000)
    tick(g, cutoff - 1)
    assert.equal(g.queue.length, 0)
    reject(() => play(g, 0, 'send', {text:'Seventh'}, cutoff - 1), 409)
    tick(g, cutoff)
    assert.equal(g.turn, 6)
    assert.equal(g.phase, 'vote')
    play(g, 0, 'vote', {target:bots(g)[0]}, cutoff)
    if (g.phase === 'runoff') tick(g, g.deadline)
    verifyResult(g, g.loser)
  }
})
