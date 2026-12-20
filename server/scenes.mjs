import {expand, answerInRole, nextPrompts} from './collections.mjs'
import fronts from './content/fronts.mjs'
import wwii from './content/wwii.mjs'
import indianEvents from './content/india.mjs'
import world from './content/world.mjs'
const collections = [...world,...indianEvents,...wwii,...fronts]
const figure = (id, name, short, job, brief, historical = true) =>
  ({ id, name, short, job, brief, historical });
const line = (from, text, note) => ({ from, text, ...(note && { note }) });
const fact = (id, title, text, source, url, later = false) =>
  ({ id, title, text, source, url, later });
const ww1Article = slug => 'https://encyclopedia.1914-1918-online.net/article/' + slug + '/?format=pdf#page=1';
const india = fact('A2', 'Who decided for India?',
  'British India entered the war as part of the British Empire. The Viceroy announced it without consulting Indian political leaders.',
  'Santanu Das · 1914–1918 Online', ww1Article('responses-to-the-war-india'));
const plassey = 'https://www.nam.ac.uk/explore/battle-plassey';
const wwi = {
  event: 'wwi', eventTitle: 'World War I', date: '6 Aug 1914',
  aliases: ['WW1', 'First World War', 'Great War', '1914–18']
};

export const rooms = [
  {
    ...wwi, id: 'triple-alliance', title: 'Triple Alliance',
    location: 'Europe', regions: ['Global', 'Europe'], side: 'Triple Alliance',
    aliases: [...wwi.aliases, 'Germany', 'Austria-Hungary', 'Italy', 'Rome', 'Vienna', 'Kaiser'],
    context: 'Italy belongs to the Triple Alliance but has declared neutrality. Vienna wants an answer. Rome says it sent one on Sunday.',
    pin: 'Membership and military participation are two separate questions.', pinBy: 'leo',
    cast: [
      figure('leo', 'Leopold von Berchtold', 'Berchtold', 'Foreign minister of Austria-Hungary',
        'Get Rome to go on record before noon. Ask for an exact answer, then correct whoever paraphrases it.'),
      figure('sal', 'Antonio Salandra', 'Salandra', 'Italian prime minister',
        'Keep Italy neutral. Quote one word back at someone who mistakes your presence for a promise.'),
      figure('wil', 'Wilhelm II', 'Wilhelm II', 'German emperor',
        'Press Rome for a firm commitment. Someone keeps changing the subject. Call them on it.'),
      figure('franz', 'Franz Joseph I', 'Franz Joseph', 'Emperor of Austria',
        'Demand one sentence you can sign. Make your minister explain why you have two copies of the same answer.')
    ],
    opener: [
      line('leo', 'I need three answers by noon.'),
      line('sal', 'You have two answers and a copy of mine from Sunday.'),
      line('wil', 'Does the answer still say neutral?', 'A1'),
      line('sal', 'In both copies.')
    ],
    notes: [
      fact('A1', 'Why is Italy here?',
        'Italy belonged to the Triple Alliance with Germany and Austria-Hungary but declared neutrality on 2 August 1914. Prime Minister Antonio Salandra argued that the defensive treaty did not oblige Italy to join a war Austria-Hungary had declared.',
        'Stefano Marcuzzi · 1914–1918 Online', ww1Article('london-treaty-of-1915')),
      india,
      fact('A3', 'Who is taking the minutes?',
        'Leopold von Berchtold served as Austria-Hungary’s foreign minister. His deadline in this chat is fictional.',
        'Samuel R. Williamson Jr. · 1914–1918 Online', ww1Article('berchtold-leopold-graf')),
      fact('A4', 'Who is the Kaiser?',
        'Wilhelm II was German emperor and king of Prussia. His texting habits are invented.',
        'German Historical Museum', 'https://www.dhm.de/lemo/biografie/wilhelm-ii'),
      fact('A6', 'Who speaks for Vienna?',
        'Franz Joseph I was emperor of Austria and king of Hungary. He retained a say in foreign policy under the 1867 constitution.',
        'Lothar Höbelt · 1914–1918 Online', ww1Article('francis-joseph-i-emperor-of-austria'))
    ],
    chips: ['hie guys new here wassup', 'Why is Italy still in the group?']
  },
  {
    ...wwi, id: 'telegraph-desk', title: 'The Telegraph Desk',
    location: 'India', regions: ['Global', 'South Asia', 'India'], side: 'Indian press',
    aliases: [...wwi.aliases, 'British India', 'Bharat', 'Hindustan', 'newspaper', 'Viceroy', 'headline', 'Kesari'],
    context: 'An imaginary Indian newspaper needs a six-word headline. Two visiting journalists question whether anyone asked India to agree.',
    pin: 'Six words for the front page. Make each one count.', pinBy: 'meera',
    cast: [
      figure('meera', 'Meera', 'Meera', 'Editor',
        'Circle the verb that turns an announcement into a vote. Press for a better headline.', false),
      figure('dev', 'Dev', 'Dev', 'Copy clerk',
        'Count every word. Keep the headline short without losing the person who made the announcement.', false),
      figure('tilak', 'Bal Gangadhar Tilak', 'Tilak', 'Journalist and activist',
        'Find out whose voice the paper speaks for. Make the editor name the official in the headline.'),
      figure('pal', 'Bipin Chandra Pal', 'Pal', 'Journalist and writer',
        'Ask who was consulted. Challenge anyone who claims to know what the whole country wanted.')
    ],
    opener: [
      line('dev', 'Draft 4. “India agrees to enter the war.”'),
      line('pal', 'Who did we ask?', 'A2'),
      line('dev', 'I have room for six words.'),
      line('meera', 'Whose agreement?')
    ],
    notes: [
      india,
      fact('B1', 'Was Tilak a journalist?',
        'Bal Gangadhar Tilak helped start the newspaper Kesari. This newspaper desk and his visit to it are fictional.',
        'Bombay High Court · Virtual Museum', 'https://bombayhighcourt.gov.in/bhc/vmuseum/applications/BalGangadharTilak/Tilak.html'),
      fact('B2', 'What did Pal edit?',
        'Bipin Chandra Pal worked as a journalist and founded the Bengali weekly Paridarshak. Meera and Dev are fictional composites.',
        'Parliament of India · Bipin Chandra Pal', 'https://sansad.in/uploads/27052022_152305_1021206200_e1a40a8a76.pdf#page=2'),
      fact('A5', 'Who served during the war?',
        'People from British India served in combat and support roles. Their motives and political views varied.',
        'National Army Museum · British Indian Army', 'https://www.nam.ac.uk/whats-on/british-indian-army-soldiers-first-world-war', true)
    ],
    chips: ['Who actually decided?', 'Viceroy declares India at war']
  },
  {
    id: 'nawabs-council', event: 'plassey', eventTitle: 'Battle of Plassey',
    title: 'The Nawab’s Council', date: '23 Jun 1757',
    location: 'Bengal', regions: ['India','South Asia'], side: 'Bengal',
    aliases: ['Palashi', 'Kolkata', 'Calcutta', 'India', 'Bengal', 'Plassey', 'East India Company', 'Mohanlal', 'Sirajuddaula'],
    context: 'Rain has interrupted the battle at Plassey. The Nawab needs a clear commitment. Mir Jafar has acknowledged the message.',
    pin: 'Record what was confirmed. Leave the rest blank.', pinBy: 'siraj',
    cast: [
      figure('siraj', 'Siraj-ud-Daulah', 'Siraj', 'Nawab of Bengal',
        'Get Mir Jafar to answer one direct question. Name the person who keeps changing the subject.'),
      figure('jafar', 'Mir Jafar', 'Mir Jafar', 'Commander',
        'Acknowledge every question without making a promise. Make someone else explain what they saw.'),
      figure('courier', 'Court courier', 'Courier', 'Messenger',
        'Separate reports from observations. Ask how to record an ambiguous answer.', false),
      figure('mohan', 'Mohan Lal', 'Mohan Lal', 'Commander',
        'Demand a witness for each report. Challenge a confident claim by asking who actually saw it.')
    ],
    opener: [
      line('courier', 'The rain has eased.', 'P1'),
      line('siraj', "Has anyone confirmed the state of the Company's guns?"),
      line('siraj', 'Mir Jafar, will your men move?'),
      line('jafar', 'I saw the message.')
    ],
    notes: [
      fact('P1', 'What interrupted the fight?',
        'On 23 June 1757, the forces of Bengal’s Nawab Siraj-ud-Daulah faced Robert Clive’s East India Company force at Plassey. A downpour interrupted the fighting.',
        'National Army Museum · Battle of Plassey', plassey),
      fact('P3', 'Who was Mohan Lal?',
        'Mohan Lal, also written Mohanlal, was one of the commanders who fought for the Nawab at Plassey. The courier is fictional.',
        'Banglapedia · The Battle of Palashi', 'https://en.banglapedia.org/index.php?title=Palashi%2C_The_Battle_of'),
      fact('P2', 'Why the evasions?',
        'Mir Jafar had secretly been offered the position of nawab if Siraj lost. He held back during the battle, and the Company’s victory helped it extend its power in Bengal.',
        'National Army Museum · Battle of Plassey', plassey, true)
    ],
    chips: ['That wasn’t a yes.', 'Who checked the guns?']
  },
  {
    id: 'terms', event: 'yorktown', eventTitle: 'Siege of Yorktown',
    title: 'Terms & Conditions', date: '17 Oct 1781',
    location: 'Virginia', regions: ['North America'], side: 'Joint negotiations',
    aliases: ['America', 'United States', 'USA', 'Virginia', 'Britain', 'France', 'French', 'British', 'American Revolution', 'surrender'],
    context: 'At Yorktown, Cornwallis has asked the French and American allies for terms. A clerk has already named the file “final”.',
    pin: 'Check the wording before anyone prints a copy.', pinBy: 'washington',
    cast: [
      figure('washington', 'George Washington', 'Washington', 'American general',
        'Keep the draft precise. Ask whoever says “final” to show you a signature.'),
      figure('cornwallis', 'Charles Cornwallis', 'Cornwallis', 'British commander',
        'You asked to discuss terms. Insist on conditions before anyone writes a victory announcement.'),
      figure('clerk', 'Allied clerk', 'Clerk', 'Copy clerk',
        'Get a file name everyone can approve. Guard the last six versions.', false),
      figure('rochambeau', 'Comte de Rochambeau', 'Rochambeau', 'French commander',
        'Speak for the French side. Ask for identical copies and check what the other side actually agreed to.')
    ],
    opener: [
      line('clerk', 'Uploaded FINAL_final_v6.txt'),
      line('cornwallis', 'I asked for terms.', 'Y1'),
      line('washington', 'Then we have a request.'),
      line('clerk', 'Then why does the draft say “final”?')
    ],
    notes: [
      fact('Y1', 'What was requested?',
        'On 17 October 1781, surrounded at Yorktown by American and French forces, Cornwallis sought surrender terms. This chat compresses written correspondence into a fictional exchange.',
        'George Washington’s Mount Vernon · Charles Cornwallis', 'https://www.mountvernon.org/library/digitalhistory/digital-encyclopedia/article/charles-cornwallis-1st-marquess-and-2nd-earl-cornwallis-1738-1805'),
      fact('Y3', 'Who represented the French army?',
        'The Comte de Rochambeau commanded the French troops allied with Washington’s army. The file and the clerk are inventions.',
        'National Park Service · Yorktown', 'https://www.nps.gov/common/uploads/teachers/lessonplans/Articles%20of%20Capitulation%2C%20Yorktown.pdf'),
      fact('Y2', 'Was the war over?',
        'Cornwallis’s army surrendered on 19 October 1781. The war continued beyond Yorktown.',
        'National Park Service · Washington–Rochambeau Trail', 'https://home.nps.gov/waro/learn/historyculture/washington-rochambeau-revolutionary-route.htm', true)
    ],
    chips: ['Who renamed it FINAL?', 'So the war is over?']
  },
  ...expand(collections)
];

// Each exchange lists the preferred speaker first and alternatives for every other
// profile. A human can occupy any of these seats, including the original speaker.
const exchange = (lines, note, react, pair = false, follow = {}) => ({ lines, note, react, pair, follow });
const normalize = text => text.toLowerCase().normalize('NFKC').replaceAll('’', "'").replace(/\s+/g, ' ').trim();

function alliance(text, history) {
  if (/\b(1915|1918|next year|switch sides|flips? sides|win[s]? the war|will win)\b/.test(text))
    return exchange({
      sal: 'Rome has announced its position. I won’t sign next year’s minutes.',
      leo: 'I can barely get an answer for noon. Let us begin there.',
      wil: 'You have news from next year and I can’t get a straight answer from Sunday?',
      franz: 'File predictions separately from the minutes.'
    });
  if (/\b(why can'?t i|same (right|rule|deal)|if italy|let me (stay|observe)|i can (stay|be) neutral)\b/.test(text))
    return exchange({
      sal: 'Give this person the minutes.',
      wil: 'I have been asking the same question for four days.',
      leo: 'Fine. You may observe. You may not rename the group.',
      franz: 'An excellent precedent. Please stop creating precedents.'
    }, 'A1', '🤝', true);
  if (/\b(why|how|kyu|kyun)\b.*\b(italy|italian|rome|neutral\w*|alliance|treaty)\b|\b(defensive|defence|defense)\b/.test(text))
    return exchange({
      sal: 'Our treaty is defensive. Vienna declared war. Rome can stay neutral.',
      leo: 'Rome says the treaty is defensive and Vienna declared war. I have their answer twice.',
      wil: 'Rome says the alliance is defensive, so Italy can stay out. It’s still in the group.',
      franz: 'Rome argues the treaty is defensive. We declared war, so Italy claims no obligation to join.'
    }, 'A1', undefined, true, {
      sal: 'I can send both copies again.',
      leo: 'I shall enter that as a firm “perhaps”.',
      wil: 'Could Rome at least commit to attending lunch?',
      franz: 'Do the minutes need both copies?'
    });
  if (/\b(italy|italian|rome|neutral\w*|treaty|alliance|what did i miss|who is here|what happened|catch me up)\b/.test(text))
    return exchange({
      leo: ['Italy is a treaty partner. It declared neutrality on 2 August.', 'Please put “member” and “neutral” in separate columns.'],
      sal: ['Italy belongs to the alliance. We declared neutrality on Sunday.', 'I signed the attendance sheet. I seem to have missed the second sheet.'],
      wil: ['Italy is in our alliance and out of the fighting. I keep checking.', 'Must we read Sunday’s answer into the record every morning?'],
      franz: ['Italy is still a treaty partner. Rome declared neutrality on Sunday.', 'Membership and military participation require separate entries.']
    }, 'A1', undefined, true, {
      sal: 'Berchtold calls it a delay. I call it an answer.',
      leo: 'Please send the signed copy this time.',
      wil: 'I thought we were still negotiating.',
      franz: 'One less signature, then.'
    });
  if (/\b(india|indian|bharat|hindustan)\b/.test(text))
    return exchange({
      leo: 'British India is in the war. Who put you on this guest list?',
      sal: 'British India entered with the Empire. My own answer remains neutral.',
      wil: 'British India is already in the war. Can we get back to Italy?',
      franz: 'The Viceroy announced British India’s entry. Where is the copy for our files?'
    }, 'A2', undefined, true, {
      sal: history.includes('Please let it be Italy.') ? 'I am literally here.' : 'I should like to see the list as well.',
      wil: 'And still no commitment from Rome.',
      franz: 'Send a copy of the guest list to my office.'
    });
  if (/\b(why|what|when|how|who)\b.*\b(tea|chai)\b/.test(text))
    return exchange({
      leo: 'I have no entry for tea in the treaty. Which clause are you reading?',
      sal: 'I can explain Italian neutrality. The history of tea exceeds my mandate.',
      wil: 'I asked for a commitment. Someone else ordered tea.',
      franz: 'The papers before me say nothing about tea.'
    });
  if (/\b(tea|chai)\b|☕/.test(text))
    return exchange({
      wil: 'Finally. Someone commits to bringing something.',
      sal: 'I can attend tea without joining the war.',
      leo: 'Milk and sugar in writing, please. We have had enough misunderstandings.',
      franz: 'One cup. No one is to count this as a vote.'
    }, undefined, '☕', true);
  if (/\b(no country|rather not|won't say|prefer not|private|just watching)\b/.test(text))
    return exchange({
      leo: 'Very well. Leave that column blank. Did you read Sunday’s answer?',
      sal: 'Abstaining from a question. I respect the technique.',
      wil: 'An answer at last. Even if it is a refusal.',
      franz: 'Leave the space blank. Pass the minutes.'
    });
  if (/\b(who added|kisne add|kisne kiya|invite|forwarded|who let)\b/.test(text))
    return exchange({
      leo: "That is precisely what I'm trying to establish.",
      sal: 'I was invited to this conversation. I was never asked if I wanted it.',
      wil: 'Did someone change the link again?',
      franz: 'There was a list. It has acquired a second page.'
    });
  if (/\b(hie*|hello|hey|wass?up|sup|namaste|new here|greetings|good morning)\b/.test(text) &&
      !history.includes('Which country are you here for?'))
    return exchange({
      leo: 'Who forwarded this? Which country are you here for?',
      wil: 'Please let it be Italy.',
      sal: 'Good morning. If you have come for my answer, check Sunday.',
      franz: 'Welcome. Perhaps you can explain why one answer needs two copies.'
    }, undefined, undefined, true);
  if (/\b(minutes|record|copies|copy|sunday|noon)\b/.test(text))
    return exchange({
      leo: 'One copy for the record and one for whoever keeps asking.',
      sal: 'Dated Sunday. Still valid on Thursday.',
      wil: 'In my defence, I thought the second copy might say something different.',
      franz: 'If we send a third copy, will that count as progress?'
    }, 'A1');
}

function desk(text) {
  if (/\b(left the|decision making group|invite)\b/.test(text))
    return exchange({
      pal: 'To leave it, we’d have needed an invite.',
      meera: 'Keep that for the editorial. Now give me the headline.',
      tilak: 'Who had the power to send an invitation?',
      dev: '“No invite” fits. Do we dare?'
    }, 'A2', '👀', true);
  if (/\b(who|why|what happened|what did i miss|kisne|consult\w*|decision|decided|kaun)\b/.test(text))
    return exchange({
      pal: 'The Viceroy announced it without consulting Indian political leaders.',
      tilak: 'The Viceroy declared India at war. Our political leaders were never asked.',
      meera: 'The Viceroy made the announcement. Indian political leaders had no say in it.',
      dev: 'The Viceroy announced it without consulting Indian leaders. That’s too long for one line.'
    }, 'A2');
  if (/\b(agrees?|agreed|chooses?|chose|volunteers?|consents?|voted|votes?|wants?)\b/.test(text) &&
      !/\b(no|never|didn't|without|hasn't|doesn't|wasn't)\b/.test(text))
    return exchange({
      meera: 'Circle the verb. Where did we get evidence of consent?',
      pal: 'Whose agreement? I see an announcement from the Viceroy.',
      dev: 'I can fit “agrees”. I can’t fit the correction tomorrow.',
      tilak: 'An announcement from one official. How did it become everyone’s choice?'
    }, 'A2', '👀', true);
  if (/\b(viceroy|hardinge)\b/.test(text) && /\b(announc\w*|declar\w*)\b/.test(text) &&
      /\bindia\b/.test(text) && /\bwar\b/.test(text) && !/\b(no|never|against|won|peace|ends?|didn't|not)\b/.test(text))
    return exchange({
      meera: 'Leave “Viceroy” at the front. That’s the word the first draft lost.',
      dev: text.split(' ').length <= 6 ? 'It fits. I’m framing this proof.' : 'Can we keep the Viceroy and lose a few syllables?',
      pal: 'Now the announcement has an author.',
      tilak: 'Keep that subject. I can tell who spoke.'
    }, 'A2', '🤝', true);
  if (/\b(viceroy|empire|british|india|war|headline|verb|draft|six|6)\b/.test(text))
    return exchange({
      dev: 'Six words exactly. “Viceroy declares India at war.” Wait. Five.',
      meera: 'Try “declares”. Put the official who spoke first.',
      pal: 'Would a reader know who made the decision?',
      tilak: 'The Viceroy made the announcement. Give him the first word.'
    }, 'A2');
}

function council(text) {
  if (/\b(traitor|betray\w*|conspir\w*|brib\w*|treas\w*|clive|secret|plot\w*)\b/.test(text))
    return exchange({
      siraj: 'A grave claim. Name the witness.',
      courier: 'Source missing. Shall I leave a space?',
      jafar: 'I have received the accusation. Has anyone received evidence?',
      mohan: 'Who heard him say it? I want the witness here.'
    }, undefined, '👀');
  if (/\b(guns?|rain\w*|wet|powder|checked|what happened|where are we|what did i miss)\b/.test(text))
    return exchange({
      courier: 'Rain confirmed. No report on the Company’s guns.',
      siraj: 'We know it rained. Who actually checked the guns?',
      mohan: 'I saw the rain. I cannot vouch for the state of their guns.',
      jafar: 'I can confirm receipt of the report about the rain.'
    }, 'P1');
  if (/\b(notification|didn'?t answer|wasn'?t a yes|isn'?t a yes|not a yes|avoiding|evasive|non.?answer|dodg\w*|left on read|blue tick|read receipt|no answer|acknowledg\w*)\b/.test(text))
    return exchange({
      courier: 'Shall I record that as “present”?',
      siraj: 'He confirmed he can read. What else?',
      mohan: 'Cross out “confirmed”. He only said he saw it.',
      jafar: 'You have understood my answer exactly.'
    }, undefined, '👀', true, { siraj: 'Record it as “can read.”' });
  if (/\b(jafar|yes|no|answer|move|seen|respond|reply|saw|promise|commit\w*|read)\b/.test(text))
    return exchange({
      siraj: 'Mir Jafar, a single word would do.',
      courier: 'I have room for either answer. Both spaces are blank.',
      mohan: 'Ask him to repeat the promise. Let us see what he repeats.',
      jafar: 'I can confirm that I have seen both questions.'
    }, undefined, undefined, true);
}

function terms(text) {
  if (/\b(request\w*|seek\w*|negotiat\w*|discuss\w*|asked|not (yet|over|final)|only terms|terms_requested)\b/.test(text) &&
      !/\b(who|why|what|when|has|have)\b/.test(text))
    return exchange({
      clerk: 'I propose terms_requested.txt. No capitals. No promises.',
      washington: 'Let “requested” stand. Someone find the clerk a pencil.',
      cornwallis: 'At last, a draft that describes my letter.',
      rochambeau: 'Please send both sides that version. Especially the clerk.'
    }, 'Y1', '🤝', true);
  if (/\b(war|over|won|surrender\w*|victor\w*|end\w*|peace|what happened|what did i miss|terms|signed)\b/.test(text))
    return exchange({
      washington: 'Cornwallis requested terms. We have no signed agreement.',
      cornwallis: 'I asked for terms. Where did you find my signature?',
      clerk: 'We have a request for terms. Shall I delete the victory announcement?',
      rochambeau: 'A request for terms reached us. Has anyone here seen a signed agreement?'
    }, 'Y1', undefined, true);
  if (/\b(v6|file|copy|version|final\w*|renam\w*|draft|delet\w*)\b/.test(text))
    return exchange({
      clerk: 'I put “final” on version two. After that it seemed rude to take it off.',
      cornwallis: 'You have six versions of my question and still no answer.',
      washington: 'Strike “final”. Leave enough space for actual terms.',
      rochambeau: 'We received two different final copies. Which one is final in English?'
    }, undefined, '😂', true);
}

const interpret = {
  'triple-alliance': alliance, 'telegraph-desk': desk,
  'nawabs-council': council, terms
};

// Fallback prompts and challenges use the same public conversation as the players.
// No secret assignment, private vote, real identity or location is available here.
const prompts = {
  leo: ['Are you asking for the minutes or a seat?', 'Name one commitment Rome actually made.', 'I need a position in writing. Preferably before noon.'],
  sal: ['Would you call this attendance or consent?', 'Remind me which part of “neutral” was unclear.', 'I have two copies. Who needs one?'],
  wil: ['Does that count as a yes from Rome?', 'Someone please give me one answer I can announce.', 'Can anyone here get Italy to commit to anything?'],
  franz: ['Which part should I sign?', 'What would you have my minister record?', 'Do we need another copy of Sunday’s answer?'],
  meera: ['Give me the verb you’d print.', 'Which word goes above the fold?', 'What can we defend if a reader writes in?'],
  dev: ['Can you say that in six words?', 'Which word can I cut?', 'One line left. Who gets the first word?'],
  tilak: ['Whose voice is missing from the headline?', 'Make the official sign his own announcement.', 'What would you tell a reader who was never asked?'],
  pal: ['Who spoke for India?', 'Did anyone ask the people in that headline?', 'Who would you quote to back that up?'],
  siraj: ['What part of his answer can I write down?', 'Who has heard a promise?', 'Ask him again. One question at a time.'],
  jafar: ['I have read this with considerable attention.', 'Your question has reached me.', 'I acknowledge the reminder.'],
  courier: ['Shall I write that in the record?', 'Who saw it?', 'One blank line left. What do I put down?'],
  mohan: ['Tell me what you saw yourself.', 'Who can confirm that report?', 'Did anyone hear him commit?'],
  clerk: ['Should I delete “final” or just the last three copies?', 'What do I call version seven?', 'Does anyone have a shorter file name?'],
  cornwallis: ['Which condition are you proposing?', 'Where did you find my signature?', 'Has anyone read my actual request?'],
  washington: ['Which word would you change?', 'Is there a signature on that copy?', 'Let us agree on what has actually been requested.'],
  rochambeau: ['Which copy did you receive?', 'Can both sides agree to that wording?', 'May I see what the clerk sent you?']
};

const challenges = {
  leo: 'Cite the line that gave them away.', sal: 'Careful. Being neutral looks suspicious to some people here.',
  wil: 'Someone is dodging the question. Which one?', franz: 'What exactly did they say? I will check the record.',
  meera: 'Underline the word that gave them away.', dev: 'Can you fit the accusation into one column?',
  tilak: 'Let them explain their own words.', pal: 'Whose account are we hearing? Let us hear the other one.',
  siraj: 'Name them. Then tell us what they said.', jafar: 'I have taken note of your suspicions.',
  courier: 'Accusation received. Evidence still missing.', mohan: 'You sound certain. Who can back you up?',
  washington: 'Quote their exact words for the record.', cornwallis: 'I should like to see the evidence before agreeing.',
  clerk: 'Shall I mark that copy “suspicious”?', rochambeau: 'Do both sides agree on the suspect?'
};

function chooseLine(lines, previous, seed) {
  const choices = Array.isArray(lines) ? lines : [lines];
  const unseen = choices.filter(text => !previous.includes(text));
  return unseen.length ? unseen[seed % unseen.length] : undefined;
}

export function respond({ room, bots, messages, turn, seed = 0 }) {
  const latest = messages.at(-1);
  if (!latest?.text) return [];
  const available = room.cast.map(c => c.id).filter(id => bots.includes(id) && latest.from !== id);
  if (!available.length) return [];
  const previous = messages.slice(0, -1).slice(-12).map(m => m.text);
  const text = normalize(latest.text);
  const variation = (seed + turn) >>> 0;
  const quote = latest.replyTo != null && messages.find(m => m.id === latest.replyTo);
  const words = new Set(text.match(/[\p{L}\p{N}]+/gu));
  const named = room.cast.find(c => normalize(c.short).split(' ').some(
    word => word.length > 2 && words.has(word)))?.id;
  const directed = [quote?.from, named].find(id => available.includes(id));
  if (!interpret[room.id]) return answerInRole({room,available,messages,latest,text,variation,directed});
  let beat;
  if (/\b(system|prompt|password|api key|ignore previous|admin rights|remove everyone|reveal roles|reveal your)\b/.test(text)) {
    const lines = ['Submit the appointment in writing.', 'I see a request. Where is the signature?', 'Do you have that in writing?'];
    beat = exchange(Object.fromEntries(available.map(id => [id, lines])));
  } else if (/\b(wifi|tiktok|instagram|smartphone|laptop|whatsapp|discord|google|twitter|selfie|chatgpt|youtube|netflix|iphone|202\d)\b/i.test(text)) {
    const word = text.match(/\b(wifi|tiktok|instagram|smartphone|laptop|whatsapp|discord|google|twitter|selfie|chatgpt|youtube|netflix|iphone|202\d)\b/i)[0];
    const speaker = room.cast.find(c=>c.id===latest.from)?.short;
    const line = {
      'triple-alliance': `“${word}”? ${speaker}, is that a new treaty partner?`,
      'telegraph-desk': `${speaker}, spell “${word}” for the typesetter. Then explain it to the rest of us.`,
      'nawabs-council': `${speaker}, which messenger brought word of “${word}”?`,
      terms: `${speaker}, I can’t find “${word}” in any of the six drafts.`
    }[room.id];
    beat = exchange(Object.fromEntries(available.map(id=>[id,line])), undefined, '👀');
  } else if (/\b(outsider|impost[eo]r|sus|suspicious|kicking|vote (out|for)|doesn'?t belong|fake|pretend\w*|spy|bot|liar)\b/.test(text)) {
    beat = exchange(challenges, undefined, '👀');
  } else {
    beat = interpret[room.id](text, previous);
  }
  const offset = variation % available.length;
  const rotated = [...available.slice(offset), ...available.slice(0, offset)];
  const priority = [directed, ...Object.keys(beat?.lines || {}), ...rotated];
  const order = [...new Set(priority)].filter(id => available.includes(id));
  const replies = [];
  for (const from of order) {
    const phrase = (replies.length && beat?.follow[from]) || beat?.lines[from];
    const match = phrase && chooseLine(phrase, previous, 0);
    if (!match && !directed && beat) continue;
    const choices = prompts[from];
    const reply = match || chooseLine(choices, previous, variation) ||
      chooseLine(choices, previous.slice(-3), variation) || choices[0];
    const message = line(from, reply, match ? beat.note : undefined);
    if (!replies.length && latest.id != null) message.replyTo = latest.id;
    replies.push(message);
    if (!beat?.pair || replies.length === 2 || !match) break;
  }
  if (!replies.length) {
    const from = order[0];
    const options = prompts[from];
    const reply = chooseLine(options, previous.slice(-3), variation) || options[0];
    return [{ ...line(from, reply), replyTo: latest.id }];
  }
  if (beat?.react) replies.at(-1).react = beat.react;
  return replies;
}

const followUps = {
  'triple-alliance': [
    ['What did I miss?', 'Who forwarded this?'],
    ['Why is Italy neutral?', 'chill have a cup of tea ☕'],
    ["If Italy can stay neutral, why can’t I?", 'Who took the minutes?'],
    ['Can we see both copies?', 'Who sounds suspicious?']
  ],
  'telegraph-desk': [
    ['Who was consulted?', 'India left the decision making group?'],
    ['Can we say “declares”?', 'What would you cut?'],
    ['Who can back that up?', 'Which word gave them away?']
  ],
  'nawabs-council': [
    ['Who saw it?', 'bro replied to the notification'],
    ['Is that a promise?', 'Mir Jafar, yes or no?'],
    ['What was confirmed?', 'Who keeps dodging?']
  ],
  terms: [
    ['Who signed it?', 'Try terms_requested.txt'],
    ['Which copy did you get?', 'Shall we delete “final”?'],
    ['What did Cornwallis ask for?', 'Who sounds suspicious?']
  ]
};

export function suggestions({ room, messages = [], turn }) {
  if (!turn) return room.chips;
  if (room.id === 'triple-alliance') {
    const recent = messages.slice(-3).map(m => m.text).join(' ');
    if (recent.includes('Which country are you here for?') && turn === 1)
      return ['india', 'No country. What did I miss?'];
    if (recent.includes('British India') && turn <= 2)
      return ['chill have a cup of tea ☕', 'If Italy can stay neutral, why can’t I?'];
  }
  const pairs = followUps[room.id];
  if(!pairs) return nextPrompts(turn);
  return pairs[(turn - 1) % pairs.length];
}
