// Only the server imports this file. Remove briefs and later notes from public views.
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
    location: 'Europe', regions: ['Global', 'Europe'],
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
    location: 'India', regions: ['Global', 'South Asia'],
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
    location: 'Bengal', regions: ['South Asia'],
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
    location: 'Virginia', regions: ['North America'],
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
  }
];
