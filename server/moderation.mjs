// Deliberately narrow chat rules. This module sees no role, vote or identity.
// Fold spelling variations only for known words, never for arbitrary substrings
// (e.g. "class", "assassination", or "Scunthorpe").
const words = new Map()
const spelling = s => s.replace(/[01345]/g, n => ({0:'o',1:'i',3:'e',4:'a',5:'s'})[n])
  .replace(/([a-z])\1+/g, '$1')
const insults = [
  'idiot', 'idiots', 'moron', 'morons', 'asshole', 'assholes', 'arsehole',
  'dumbass', 'dickhead', 'shithead', 'fuckface', 'bitch', 'bitches',
  'motherfucker', 'bastard', 'cunt',
  'chutiya', 'chutiye', 'chutya', 'chutiyah', 'gandu', 'bhosdike', 'bhosdiwale',
  'madarchod', 'maderchod', 'behenchod', 'bhenchod', 'benchod', 'bhosdika', 'bsdk',
  'harami', 'kamina', 'kamine', 'kaminey', 'lodu', 'bhadwe', 'bkl'
]
const vocabulary = [
  ...insults, 'loser', 'stupid', 'dumb', 'useless',
  'you', 'youre', 'yourself', 'ur', 'are', 'will', 'ill', 'gonna',
  'kill', 'murder', 'shoot', 'stab', 'hurt', 'rape', 'die', 'kys',
  'fuck', 'fck', 'fucking', 'fkin', 'shit', 'stfu', 'off',
  'tujhe', 'tumhe', 'tujhko', 'tumko', 'maar', 'dunga', 'dungi', 'dalunga', 'dalungi'
]
for (const word of vocabulary) words.set(spelling(word), word)

function normalize(text) {
  const line = text.normalize('NFKC').toLowerCase().replace(/\p{Cf}/gu,'')
    .replace(/[‘’]/g,"'").replace(/\bwe'll\b/g,'we will').replace(/\bwe're\b/g,'we are')
    .replace(/\b(?:said|says|wrote|shouted|quoted|called me)\s*[:,]?\s*["“][^"”\n]*["”]/g,' ')
    .replace(/\b(?:said|says|wrote|shouted|quoted|called me)\s*[:,]?\s*'(?:[^'\n]|'(?=\w))*'/g,' ')
    .replace(/@\w+/g,' you ').replace(/'/g,'')
  const parts = line.match(/[\p{L}\p{N}]+/gu) || []
  const output = []
  for (let i=0; i<parts.length; i++) {
    let joined = '', end = i, term = parts[i]
    // Recover a word split by spaces/punctuation, bounded even for long input.
    for (let j=i; j<Math.min(i+14,parts.length); j++) {
      joined = spelling(joined + parts[j])
      if (joined.length > 14) break
      const match = words.get(joined)
      // Preserve the ordinary preposition in "piece of ...".
      if (match && !(match === 'off' && parts[i] === 'of' && j === i)) {
        term = match
        end = j
      }
    }
    output.push(term)
    i = end
  }
  return output.join(' ')
}

const intent = /\b(?:i will|i shall|i want to|we will|ill|(?:i am|im|we are) (?:going to|gonna)|^gonna) (?:fucking )?/
const threats = [
  new RegExp(intent.source + /(?:kill|murder|stab|rape|hurt) (?:you|u)\b(?! (?:at|in) (?:chess|the game))/.source),
  new RegExp(intent.source + /shoot (?:you|u)\b(?! (?:a|an|the) (?:letter|message|note|text|email))/.source),
  new RegExp(intent.source + /(?:(?:beat|fuck) (?:you|u) up|hunt (?:you|u) down|break your neck)\b/.source),
  /\b(?:i hope (?:you|u) die|kys)\b/,
  /^(?:(?:you|please|just|go|and|now|fucking) ){0,4}(?:kill yourself|drop dead|go (?:and )?die)\b/,
  /\b(?:tujhe|tumhe|tujhko|tumko|tere ko|tum ko) (?:jaan se )?maar (?:dunga|dungi|dalunga|dalungi)\b/,
  /\bmaar (?:dunga|dungi|dalunga|dalungi) (?:tujhe|tumhe|tujhko|tumko|tere ko)\b/
]
const strong = '(?:' + insults.join('|') + '|piece of shit|dumb fuck)'
const abuse = [
  /\b(?:you are|youre|u r|ur) (?:fucking )?(?:shit|trash|garbage)$/,
  /\b(?:(?:fuck|fck) (?:you|u|off|yourself)|shut the (?:fuck|fck) up|stfu)\b/,
  /^(?:fuck|fck|shit)(?: (?:fuck|fck|shit)){2,}$/,
  new RegExp('^(?:(?:hey|abe|oye|oi|saala|saale|sala|shut up|stupid|fucking) ){0,2}' + strong + '(?: (?:bro|man|hai|ho|kya|saale|shut up|' + strong + '))*$'),
  new RegExp('\\b(?:you|u|youre|ur|yall|tu|tum|aap|he is|she is|everyone here is|all of you)' +
    '(?: (?:are|r|all|such|a|an|so|total|complete|absolute|really|just|fucking|fkin|bloody|ek|bahut|kya|saala|sala)){0,5} ' +
    '(?:' + strong + '|stupid|dumb|useless|loser)\\b'),
  /\b(?:tu|tum|aap) (?:mc|bc) (?:hai|ho)\b/,
  /\b(?:teri maa ki|teri ma ki|teri maa ka bhosda)\b$/
]

function spamKey(text) {
  return text.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}\p{M}]/gu,'')
    .replace(/(.)\1{2,}/gu,'$1')
}

export function violation(text, priorTexts = [], cast = []) {
  // Recognize a direct address to a character without treating historical
  // discussion about a third party as a threat to a player.
  let line = normalize(text)
  for(const character of cast) {
    for(const label of [character.name,character.short]) {
      const name=normalize(label)
      if(!name || !line.startsWith(name+' '))continue
      const rest=line.slice(name.length+1)
      if(abuse.some(rule=>rule.test(rest)))return 'abuse'
      if(rest.startsWith('is '))line='you are '+rest.slice(3)
      else if(rest.startsWith('you '))line=rest
    }
  }
  if (threats.some(rule => rule.test(line))) return 'threat'
  if (abuse.some(rule => rule.test(line))) return 'abuse'
  if (priorTexts.length < 2) return null
  const key = spamKey(text)
  if ([...key].length < 12 || new Set(key).size < 4) return null
  return priorTexts.slice(-2).every(previous => spamKey(previous) === key) ? 'spam' : null
}
