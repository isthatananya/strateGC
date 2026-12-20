import test from 'node:test';
import assert from 'node:assert/strict';
import { rooms } from '../server/scenes.mjs';

test('all rooms have enough distinct historical figures, linked facts and playable openers', () => {
  assert.deepEqual(rooms.map(r => r.id), ['triple-alliance', 'telegraph-desk', 'nawabs-council', 'terms']);
  for (const room of rooms) {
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
