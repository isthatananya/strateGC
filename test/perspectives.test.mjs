import test from 'node:test'
import assert from 'node:assert/strict'
import { act, catalog, create, join, sceneFor, tick, view } from '../server/game.mjs'
import india from '../server/content/india.mjs'
import wwii from '../server/content/wwii.mjs'
import world from '../server/content/world.mjs'
import fronts from '../server/content/fronts.mjs'

const events = Map.groupBy(catalog, room => room.event)
const route = room => room.event + '/' + room.id
const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

test('every published perspective has its own route, named side and consistent event title', () => {
  assert.equal(new Set(catalog.map(room => room.id)).size, catalog.length)
  const byRoute = new Map(catalog.map(room => [route(room), room]))
  for (const collection of [...india, ...wwii, ...world, ...fronts]) {
    for (const authored of collection.rooms) {
      const path = collection.event + '/' + authored.id
      assert.equal(byRoute.get(path)?.side, authored.side, 'Missing side at ' + path)
    }
  }
  for (const [event, rooms] of events) {
    assert.match(event, slug)
    assert.ok(rooms.length >= 2, event + ' needs opposing or complementary perspectives')
    assert.equal(new Set(rooms.map(r => r.side.trim().toLowerCase())).size, rooms.length, event)
    for (const room of rooms) {
      assert.match(room.id, slug)
      assert.match(room.side, /\p{L}/u, route(room))
      assert.equal(room.eventTitle, rooms[0].eventTitle, route(room))
      assert.equal(sceneFor(room.id).event, event)
    }
  }
  assert.ok(events.get('wwi').length >= 3, 'WWI includes the alliance, Indian press and Allied rooms')
})

test('India, WWII and the two atomic bombings each have discoverable viewpoints', () => {
  const tagged = (key, region) => {
    const rooms = events.get(key)
    assert.ok(rooms?.length >= 2, 'Missing perspectives for ' + key)
    assert.ok(rooms.every(room => room.regions.includes(region)), key + ' missing ' + region)
    return rooms
  }
  for (const id of ['in-khanwa', 'in-purandar', 'plassey', 'in-panipat-3', 'in-mysore', 'ww2-imphal',
                    'in-delhi-1857', 'in-salt', 'in-quit-india', 'in-independence', 'in-1971'])
    tagged(id, 'India')
  for (const id of ['ww2-poland', 'ww2-britain', 'ww2-pearl-harbor', 'ww2-imphal'])
    tagged(id, 'WWII')
  assert.ok(events.get('ww2-poland').some(r => r.side === 'Nazi Germany'))
  assert.ok(events.get('ww2-poland').some(r => r.side === 'Allies'))
  for (const [city, date] of [['Hiroshima','6 Aug 1945'], ['Nagasaki','9 Aug 1945']]) {
    const rooms = tagged('ww2-' + city.toLowerCase(), 'WWII')
    assert.ok(rooms.every(room => room.eventTitle.includes(city)))
    assert.ok(rooms.some(room => room.date === date))
    assert.ok(rooms.some(room => /relief/i.test(room.side)))
    assert.ok(rooms.some(room => /government/i.test(room.side)))
  }
})

test('public metadata omits role objectives, reply scripts and retrospective notes', () => {
  for (const card of catalog) {
    const raw = sceneFor(card.id)
    const payload = JSON.stringify(card)
    assert.doesNotMatch(payload, /"(?:brief|answer|challenge|opener|seed|votes|members)":/, card.id)
    for (const profile of raw.cast) {
      assert.ok(profile.brief?.trim(), profile.id)
      assert.ok(!payload.includes(JSON.stringify(profile.brief)), profile.id)
    }
    assert.deepEqual(card.notes, raw.notes.filter(note => !note.later))
    for (const note of raw.notes.filter(note => note.later))
      assert.ok(!payload.includes(JSON.stringify(note.text)), note.title)
  }
})

// The host can join both perspectives in a single browser. Guests are different.
// Exercise real commands on both sides with identical nonces and server times.
const start = 1_830_000_000_000
const command = (game, user, type, args = {}, now = start) => {
  act(game, user, {
    type, round:game.round, phase:game.phase, nonce:'perspective-' + type, ...args
  }, now)
}
function begin(room, code) {
  const game = create(code, room.id, 'private-host', false, start)
  join(game, 'private-' + code + '-one', start)
  join(game, 'private-' + code + '-two', start)
  command(game, 'private-host', 'start')
  return game
}
const actorIds = game => sceneFor(game.room).cast.map(p => p.id)
const botId = game => actorIds(game).find(id => !game.members.some(m => m.actor === id))

function checkPrivate(game) {
  const room = sceneFor(game.room)
  for (const member of game.members) {
    const {me, myVote, ...shared} = view(game, member.user, game.updated)
    const profile = room.cast.find(p => p.id === member.actor)
    assert.equal(me.id, member.actor)
    assert.equal(me.brief, member.outsider ? null : profile.brief)
    assert.equal(myVote, game.phase === 'vote' ? game.votes[member.actor] ?? null : undefined)
    const payload = JSON.stringify(shared)
    assert.doesNotMatch(payload, /private-|"(?:members|roles|votes|queue|seed|result|later|brief|outsider)":/)
    assert.deepEqual(shared.ballots, [])
    for (const p of room.cast) assert.ok(!payload.includes(JSON.stringify(p.brief)))
    for (const n of room.notes.filter(note => note.later)) assert.ok(!payload.includes(JSON.stringify(n.text)))
  }
}

function discuss(game, text) {
  command(game, 'private-host', 'send', {text})
  checkPrivate(game)
  tick(game, start + 10_000)
  const post = game.messages.find(m => m.text === text)
  assert.equal(post.from, game.members[0].actor)
  assert.ok(game.messages.some(m => m.from === botId(game) && m.at > start), game.room)
  assert.ok(game.messages.every(m => actorIds(game).includes(m.from)))
  return post.id
}

function openBallot(game) {
  for (const m of game.members) command(game, m.user, 'call', {}, start + 11_000)
  assert.equal(game.phase, 'vote')
  assert.deepEqual(game.candidates, actorIds(game))
  checkPrivate(game)
}

function decide(game, loser) {
  // All three humans can vote for the bot. To expel the outsider, the two
  // insiders vote together and the outsider votes for the bot. The bot cannot
  // vote for itself, so nobody else can tie the outsider in this configuration.
  for (const [i, m] of game.members.entries()) {
    const target = m.actor === loser ? botId(game) : loser
    command(game, m.user, 'vote', {target}, start + 12_000)
    if (i < 2) checkPrivate(game)
  }
  assert.equal(game.phase, 'result')
  for (const m of game.members) {
    const s = view(game, m.user, game.updated)
    assert.equal(s.result.loser, loser)
    assert.deepEqual(Object.keys(s.result.roles), actorIds(game))
    assert.deepEqual(Object.keys(s.ballots[0].counts), actorIds(game))
    assert.equal(Object.values(s.ballots[0].counts).reduce((a,b) => a+b, 0), 4)
    assert.equal(s.ballots.length, 1)
    assert.doesNotMatch(JSON.stringify(s), /private-|"(?:votes|myVote|members|queue|seed)":/)
  }
}

for (const [event, rooms] of events) {
  for (const [index, first] of rooms.entries()) for (const second of rooms.slice(index+1)) {
    test(event + ' isolates ' + first.side + ' and ' + second.side + ' through both verdicts', () => {
      const a = begin(first, 'ABCDEF')
      const b = begin(second, 'GHJKLM')
      assert.notEqual(a.round, b.round)
      const pristine = structuredClone(b)
      const messageA = discuss(a, 'Report from the first discussion')
      assert.deepEqual(b, pristine)
      assert.throws(() => view(b, a.members[1].user), {status:403})
      assert.throws(() => command(b, 'private-host', 'send', {text:'Wrong room', round:a.round}), {status:409})
      assert.throws(() => command(b, 'private-host', 'send', {text:'Wrong quote', replyTo:messageA}), {status:400})
      assert.throws(() => command(b, 'private-host', 'react', {target:messageA, emoji:'👀'}), {status:400})
      assert.deepEqual(b, pristine)
      const messageB = discuss(b, 'Report from the second discussion')
      assert.ok(!a.messages.some(m => m.id === messageB || m.text === 'Report from the second discussion'))
      assert.ok(!b.messages.some(m => m.id === messageA || m.text === 'Report from the first discussion'))
      openBallot(a)
      assert.equal(b.phase, 'chat')
      openBallot(b)
      const pending = structuredClone(b)
      const opposite = a.candidates.find(id => !b.candidates.includes(id))
      assert.ok(opposite, 'Opposing sides need their own set of candidates')
      assert.throws(() => command(b, 'private-host', 'vote', {target:opposite}, start + 12_000), {status:400})
      decide(a, botId(a))
      assert.deepEqual(b, pending)
      const completed = structuredClone(a)
      decide(b, b.members.find(m => m.outsider).actor)
      assert.deepEqual(a, completed)
    })
  }
}
