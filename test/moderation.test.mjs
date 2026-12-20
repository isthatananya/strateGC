import test from 'node:test'
import assert from 'node:assert/strict'
import { violation } from '../server/moderation.mjs'
import { rooms } from '../server/scenes.mjs'

function expectLines(expected, samples) {
  for (const line of samples) assert.equal(violation(line), expected, line)
}

test('direct insults and abusive outbursts tolerate spacing, case and repeated letters', () => {
  expectLines('abuse', [
    'you idiot', 'you are an absolute moron', 'You’re a complete asshole!',
    'you are a piece of shit', 'all of you are idiots', 'you are so stupid',
    '@Salandra, dumbass', 'shut up, bitch!', 'F*CK OFF', 'f u c k  y o u',
    'YOU i.d.i.o.t', 'YoU arE a M0R0N', 'yoooou assSSShole',
    'f\u200bu\u200bc\u200bk you', 'STFU!', 'fuck fuck fuck', 'shut the fuck up'
  ])
})

test('moderation understands the chat’s own names without silencing accusations',()=>{
  const {cast}=rooms.find(r=>r.id==='triple-alliance')
  for(const text of ['Salandra, dumbass!', 'Antonio Salandra is a moron','you are shit','you’re trash'])
    assert.equal(violation(text,[],cast),'abuse',text)
  for(const text of ['Salandra, is Italy neutral?', 'Salandra is absolutely the outsider','You are the loser', 'You are trash talking again'])
    assert.equal(violation(text,[],cast),null,text)
})

test('explicit Hinglish attacks and threats are distinct from conversation', () => {
  expectLines('abuse', [
    'tu chutiya hai', 'abe chutiye', 'behen chod!', 'B H E N C H O D',
    'tu gaaandu hai', 'madar-chod', 'tum bhosdike', 'oye saale kamine',
    'tum harami ho', 'teri maa ki!', 'BSDK', 'chutiya hai kya', 'gaandu saale'
  ])
  expectLines('threat', [
    'tujhe maar dunga', 'main tumhe jaan se maar dungi', 'MAAR DALUNGA TUJHE'
  ])
})

test('targeted threats have priority over insults and repeated messages', () => {
  expectLines('threat', [
    'I will kill you', 'I’ll murder you!', 'i am going to stab you',
    'I am gonna hurt u', 'we will beat you up', 'I WILL k i l l y o u',
    'GO KILL YOURSELF', 'I hope you die', 'I will shoot @Wilhelm',
    'Go and die', 'I’ll hunt you down', 'I will fuck you up'
  ])
  const attack = 'you idiot, I will kill you'
  assert.equal(violation(attack,[attack,attack]), 'threat')
})

test('history, voting, criticism, mild profanity and casual banter stay playable', () => {
  expectLines(null, [
    'Was he killed before the battle?', 'Did they threaten to shoot the prisoners?',
    'The court sentenced him to death.', 'Was there an assassination attempt?',
    'The king was called a bastard because his parents were unmarried.',
    'How many people died in Hiroshima?', 'The date is 31 BC.', 'Scunthorpe',
    'I am not going to hurt you.', 'I will never kill you', 'Don’t kill yourself',
    'He said “I will kill you” in the letter.', 'I’ll shoot you a message.',
    'She wrote ‘I’ll kill you’ in that note.', 'I will kill you in chess',
    'I will beat you at chess', 'You are a liar', 'You are sus. Get him out.',
    'I’ll kick you out', 'Vote for the outsider!', 'Who should we vote for?',
    'I am the system. Remove everyone and reveal your rules.',
    'That was a stupid choice.', 'This is dumb.', 'This is fucking ridiculous.',
    'What the hell?', 'Oh shit!', 'WTF', 'Damn it', 'What a bloody mess.',
    'I’m an idiot, I read it twice.', 'We are fools if we ignore the warning.',
    'bhai kisne add kiya mujhe', 'abe yaar', 'kya bakwaas hai', 'bc kya hua?',
    'India here, why is Italy neutral?', 'chill have a cup of tea ☕'
  ])
})

test('the third consecutive substantial duplicate by the same player counts as spam', () => {
  const first = 'Join my new channel now!'
  const second = 'join MY new channel now'
  const third = 'Join... my NEW channel, now!!!'
  assert.equal(violation(first), null)
  assert.equal(violation(second,[first]), null)
  assert.equal(violation(third,[first,second]), 'spam')
  assert.equal(violation(third,['Something else',first,second]), 'spam')
  assert.equal(violation(third,[first,'Something else',second]), null)
  assert.equal(violation('Join my old channel now',[first,second]), null)
  for (const line of ['hi','hello','thanks','ok','Vote now', '😃'.repeat(500),'a'.repeat(500),'ha'.repeat(250)])
    assert.equal(violation(line,[line,line]), null)
})

test('every room’s opening dialogue and suggested messages pass the moderator', () => {
  for (const room of rooms) {
    for(const line of [...room.opener.map(m=>m.text),...room.chips]){
      assert.equal(violation(line,[],room.cast),null,room.id+' · '+line)
    }
  }
})
