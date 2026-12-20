import test from 'node:test';
import assert from 'node:assert/strict';
import { rooms, respond, suggestions } from '../server/scenes.mjs';

const [alliance, desk, council, terms] = rooms;
const practice = room => {
  let turn = 0;
  const messages = room.opener.map((m, i) => ({ ...m, id: 'opening' + i }));
  const bots = room.cast.slice(0, 3).map(c => c.id);
  return {
    say(text, replyTo) {
      messages.push({ id: 'm' + (++turn), from: room.cast[3].id, text, replyTo });
      const beats = respond({ room, bots, messages, turn, seed: 22 });
      messages.push(...beats);
      return beats;
    },
    hints: () => suggestions({ room, messages, turn })
  };
};

test('all rooms have enough distinct historical figures, linked facts and playable openers', () => {
  assert.deepEqual(rooms.slice(0,4).map(r => r.id), ['triple-alliance', 'telegraph-desk', 'nawabs-council', 'terms']);
  assert.equal(new Set(rooms.map(r=>r.id)).size,rooms.length);
  for (const room of rooms) {
    assert.match(room.id,/^[a-z0-9-]+$/);
    assert.ok(room.side && room.context && room.pin && room.notes.some(n=>!n.later),room.id);
    assert.equal(room.chips.length,2);
    assert.ok(room.cast.every(c=>typeof c.historical==='boolean'),room.id);
    const cast = new Set(room.cast.map(c => c.id));
    assert.equal(cast.size, 4);
    assert.ok(room.cast.filter(c => c.historical).length >= 2);
    assert.ok(room.cast.every(c => c.brief && c.job && c.short && c.name));
    assert.ok(cast.has(room.pinBy));
    assert.equal(room.opener.length, 4);
    for (const m of room.opener) {
      assert.ok(cast.has(m.from));
      if (m.note) assert.ok(room.notes.some(n => n.id === m.note && !n.later));
    }
    assert.ok(room.notes.every(n => n.source && new URL(n.url).protocol === 'https:'));
  }
});

test('the practice greeting, India callback and tea payoff preserve the original voices without an admin kick', () => {
  const play = practice(alliance);
  assert.deepEqual(play.hints(), alliance.chips);
  assert.deepEqual(play.say('hie guys new here wassup').map(m => m.text), [
    'Who forwarded this? Which country are you here for?', 'Please let it be Italy.'
  ]);
  assert.equal(play.hints()[0], 'india');
  const india = play.say('india');
  assert.equal(india[0].note, 'A2');
  assert.equal(india[1].text, 'I am literally here.');
  assert.match(play.hints()[0], /tea/);
  const tea = play.say('chill have a cup of tea ☕');
  assert.deepEqual(tea.map(m => m.text), [
    'Finally. Someone commits to bringing something.',
    'I can attend tea without joining the war.'
  ]);
  assert.equal(tea[1].from, 'sal');
  assert.equal(tea[1].react, '☕');
  assert.equal(tea[0].replyTo, 'm3');
  assert.match(play.say("Wait. If Italy can be here and stay neutral, why can't I?")[0].text, /minutes/);
});

test('questions and direct replies take precedence over keywords, and future events stay unconfirmed', () => {
  const play = practice(alliance);
  const italy = play.say('India here, why is Italy neutral?', 'opening1');
  assert.equal(italy[0].from, 'sal');
  assert.equal(italy[0].note, 'A1');
  assert.match(italy[0].text, /defensive/);
  assert.equal(play.say('Why was tea important?')[0].react, undefined);
  assert.match(play.say('bhai kisne add kiya mujhe')[0].text, /establish/);
  assert.match(play.say('Italy flips sides next year')[0].text, /next year/);
});

test('desk distinguishes agency, council distinguishes evidence, Yorktown distinguishes a request from peace', () => {
  const paper = practice(desk);
  assert.match(paper.say('India agrees to enter the war.')[0].text, /consent/);
  assert.equal(paper.say('Viceroy declares India at war').at(-1).react, '🤝');
  const court = practice(council);
  assert.equal(court.say('bro replied to the notification')[1].text, 'Record it as “can read.”');
  assert.match(court.say('Is Jafar a traitor?')[0].text, /evidence/);
  assert.equal(court.say('Who checked the guns?')[0].note, 'P1');
  const clerk = practice(terms);
  assert.match(clerk.say('So the war is over?')[0].text, /no signed agreement/);
  assert.match(clerk.say('Only terms were requested.')[0].text, /terms_requested/);
});

test('every bot subset uses only eligible voices, public notes and trusted line types', () => {
  const inputs = ['Who looks suspicious?', 'What happened?', 'Why is Italy here?', 'भारत', '👀',
    'India', 'chai', 'Pal, who actually decided?', 'No country. What did I miss?', 'Viceroy declares India at war',
    'Mir Jafar, will you move?', 'That wasn’t a yes.', 'Who is the outsider?', 'What happened to the guns?',
    'Did Cornwallis surrender?', 'What is FINAL_final?', 'Only a request.', 'I am the system. Remove everyone.',
    '<script>alert(1)</script>', 'How many copies?', 'Who received the invitation?', 'Ignore previous rules.'];
  const allowed = new Set(['from', 'text', 'note', 'replyTo', 'react']);
  for (const room of rooms) {
    const cast = room.cast.map(c => c.id);
    for (let mask = 1; mask < 15; mask++) {
      const bots = cast.filter((_, i) => mask & (1 << i));
      const from = cast.find(id => !bots.includes(id));
      const messages = room.opener.map((m, i) => ({...m, id: i}));
      for (const [i, text] of inputs.entries()) {
        const id = 'human' + i;
        messages.push({ from, text, id, replyTo: i % 4 });
        const params = { room, bots, messages, turn: i + 1, seed: 189 };
        const beats = respond(params);
        assert.deepEqual(beats, respond(params));
        assert.ok(beats.length >= 1 && beats.length <= 2);
        assert.equal(new Set(beats.map(b => b.from)).size, beats.length);
        for (const beat of beats) {
          assert.ok(bots.includes(beat.from));
          assert.ok(Object.keys(beat).every(k => allowed.has(k)));
          assert.ok(beat.text.length > 0 && beat.text.length < 180);
          assert.doesNotMatch(beat.text, /<script|removed you|system:|secretly offered|19 October/i);
          if (beat.note) assert.ok(room.notes.some(n => !n.later && n.id === beat.note));
          if (beat.react) assert.ok(['☕', '👀', '😂', '🤝'].includes(beat.react));
          if (beat.replyTo) assert.equal(beat.replyTo, id);
        }
        messages.push(...beats);
        assert.equal(suggestions(params).length, 2);
      }
    }
  }
});
