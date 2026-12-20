// Deliberately narrow chat rules. This module sees no role, vote or identity.
// Fold spelling variations only for known words, never for arbitrary substrings
// (e.g. "class", "assassination", or "Scunthorpe").
const words = new Map()
const spelling = s => s.replace(/[01345]/g, n => ({0:'o',1:'i',3:'e',4:'a',5:'s'})[n])
  .replace(/([a-z])\1+/g, '$1')
const vocabulary = [
  'you', 'youre', 'yourself', 'ur', 'are', 'will', 'ill', 'gonna',
  'kill', 'murder', 'shoot', 'stab', 'hurt', 'rape', 'die', 'kys',
  'fuck', 'fck', 'fucking', 'fkin', 'shit', 'stfu', 'off',
  'idiot', 'idiots', 'moron', 'morons', 'asshole', 'assholes', 'arsehole',
  'dumbass', 'dickhead', 'shithead', 'fuckface', 'bitch', 'bitches',
  'motherfucker', 'bastard', 'cunt', 'loser', 'stupid', 'dumb', 'useless',
  'chutiya', 'chutiye', 'chutya', 'chutiyah', 'gandu', 'bhosdike', 'bhosdiwale',
  'madarchod', 'maderchod', 'behenchod', 'bhenchod', 'benchod', 'bhosdika', 'bsdk',
  'harami', 'kamina', 'kamine', 'kaminey', 'lodu', 'bhadwe', 'bkl',
  'tujhe', 'tumhe', 'tujhko', 'tumko', 'maar', 'dunga', 'dungi', 'dalunga', 'dalungi'
]
for (const word of vocabulary) words.set(spelling(word), word)

function normalize(text) {
  const line = text.normalize('NFKC').toLowerCase().replace(/\p{Cf}/gu,'')
    .replace(/’/g,"'").replace(/\bwe'll\b/g,'we will').replace(/\bwe're\b/g,'we are')
    .replace(/\b(?:said|says|wrote|shouted|quoted|called me)\s*[:,]?\s*["“][^"”\n]*["”]/g,' ')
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

const threats = [
  /\b(?:i will|i shall|i want to|we will|ill|(?:i am|im|we are) (?:going to|gonna)|^gonna) (?:fucking )?(?:(?:kill|murder|shoot|stab|rape|hurt) (?:you|u)(?! (?:a|an|the) (?:letter|message|note|text|email))|beat (?:you|u) up)\b/,
  /\b(?:i hope (?:you|u) die|kys)\b/,
  /^(?:(?:you|please|just|go|and|now|fucking) ){0,4}(?:kill yourself|drop dead|go die)\b/,
  /\b(?:tujhe|tumhe|tujhko|tumko|tere ko|tum ko) (?:jaan se )?maar (?:dunga|dungi|dalunga|dalungi)\b/,
  /\bmaar (?:dunga|dungi|dalunga|dalungi) (?:tujhe|tumhe|tujhko|tumko|tere ko)\b/
]
const strong = '(?:idiots?|morons?|assholes?|arsehole|dumbass|dickhead|shithead|fuckface|bitch|bitches|motherfucker|bastard|cunt|piece of shit|dumb fuck|chutiya|chutiye|chutya|chutiyah|gandu|bhosdike|bhosdika|bhosdiwale|bsdk|madarchod|maderchod|behenchod|bhenchod|benchod|harami|kamina|kaminey?|lodu|bhadwe|bkl)'
const abuse = [
  /\b(?:(?:fuck|fck) (?:you|u|off|yourself)|shut the (?:fuck|fck) up|stfu)\b/,
  /^(?:fuck|fck|shit)(?: (?:fuck|fck|shit)){2,}$/,
  new RegExp('^(?:(?:hey|abe|oye|oi|saala|saale|sala|shut up|stupid|fucking) ){0,2}' + strong + '(?: (?:bro|man|hai|ho|' + strong + '))*$'),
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

export function violation(text, priorTexts = []) {
  const line = normalize(text)
  if (threats.some(rule => rule.test(line))) return 'threat'
  if (abuse.some(rule => rule.test(line))) return 'abuse'
  if (priorTexts.length < 2) return null
  const key = spamKey(text)
  if ([...key].length < 12 || new Set(key).size < 4) return null
  return priorTexts.slice(-2).every(previous => spamKey(previous) === key) ? 'spam' : null
}
