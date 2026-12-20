// Historical profiles come first. The dialogue and the supporting roles are fictional.
const nam = 'https://www.nam.ac.uk/explore/battle-waterloo';
const appomattox = 'https://www.nps.gov/apco/learn/historyculture/the-surrender-meeting.htm';
const crisis = 'https://microsites.jfklibrary.org/cmc/oct27/';
const kempton = 'https://www.justice.gov.za/legislation/constitution/history/INTERIM/NEGOTS-HARARE/92SEP26.PDF#page=1';

export default [
  {
    event: 'wwi', eventTitle: 'World War I', regions: ['Global', 'Europe'],
    aliases: ['WW1', 'First World War', 'Great War', 'Britain', 'Belgium', 'Germany', 'Triple Entente'],
    rooms: [{
      id: 'whitehall', side: 'Allies', title: 'The Cabinet Wire', date: '6 Aug 1914', location: 'London',
      context: 'Britain is at war. A cabinet summary says Germany promised to respect Belgium. The foreign secretary wants the original telegram.',
      pin: 'Read the promise from Berlin word for word.',
      cast: [
        ['asquith', 'Herbert Henry Asquith', 'Asquith', 'British prime minister', 'Keep your account to Parliament consistent. Ask whoever shortened the telegram what they left out.', 'I told the Commons we found that assurance unsatisfactory.', 'Which promise did I report to the House?', true],
        ['grey', 'Sir Edward Grey', 'Grey', 'British foreign secretary', 'Distinguish crossing a border from claiming the land. Press anyone who confuses the two.', 'Berlin spoke of annexation. Our question concerned neutrality.', 'Can a country cross a border and still promise to leave?', true],
        ['cipher', 'Cable clerk', 'Cable clerk', 'Foreign Office telegraph desk', 'Defend your copy of the telegram. Ask to see each edit.', 'I counted every word twice. The summary is somebody else’s.', 'Who took “annex” out of the cable?', false],
        ['hansard', 'Press secretary', 'Press secretary', 'Parliamentary press office', 'Get a plain sentence that will survive questions in the House.', 'The papers want an answer before the next edition.', 'What shall I say Britain asked for?', false]
      ],
      opener: ['Who wrote “Germany promised to respect Belgium”?', 'I asked about neutrality. Read the answer.', 'They promise not to annex Belgian territory.', 'So we have a promise about a different question.'],
      chips: ['What did Berlin actually promise?', 'Who shortened the cable?'],
      notes: [{title: 'What was the difference?', text: 'On 4 August Asquith told Parliament that Germany had disclaimed plans to annex Belgian territory. Britain had asked Germany to respect Belgian neutrality.', source: 'UK Parliament · Hansard', url: 'https://hansard.parliament.uk/Commons/1914-08-04/debates/006b6921-95e8-4d69-95d9-5d31b800ac32/ThePrimeMinisterSAnnouncement', later: false}]
    }]
  },
  {
    event: 'yorktown', eventTitle: 'Siege of Yorktown', regions: ['North America'],
    aliases: ['Virginia', 'American Revolution', 'British', 'French', 'United States', 'Cornwallis'],
    rooms: [{
      id: 'allied-dispatch', side: 'American & French', title: 'Flag of Truce', date: '17 Oct 1781', location: 'Virginia',
      context: 'A British drummer has signalled for talks. The American and French commanders need a reply before a rumour becomes a dispatch.',
      pin: 'Our answer must reach both camps.',
      cast: [
        ['george', 'George Washington', 'Washington', 'American commander', 'Separate the request for a pause from your reply. Ask for the exact length proposed.', 'Cornwallis asks for a day. I have yet to give him one.', 'Who says I agreed to twenty-four hours?', true],
        ['jean', 'Comte de Rochambeau', 'Rochambeau', 'French commander', 'Make sure the French copy conveys the same commitments as the English one.', 'The French copy says he proposes a meeting.', 'Where does your English copy say we accepted?', true],
        ['drum', 'Field musician', 'Musician', 'Allied drummer', 'Insist that you can identify a signal without knowing the letter.', 'I heard a call for parley. It had no second verse.', 'Have you ever heard a drum specify the hour?', false],
        ['scribe', 'Bilingual aide', 'Aide', 'Headquarters translator', 'Keep the time requested on a separate line from the time granted.', 'I have two columns. One is still empty.', 'What goes under “agreed”?', false]
      ],
      opener: ['The British propose a pause of twenty-four hours.', 'Our copy says the same.', 'The drummer across the field has stopped.', 'And someone has already started the clock.'],
      chips: ['Who agreed to a full day?', 'What did the drummer signal?'],
      notes: [
        {title: 'What did the flag mean?', text: 'On 17 October a British officer displayed a flag of truce as a drummer signalled for talks. Cornwallis asked Washington for a 24-hour pause and a meeting of officers.', source: 'National Park Service · Moore House', url: 'https://www.nps.gov/york/learn/historyculture/mooorehouseandarticle.htm', later: false},
        {title: 'Who led the allies?', text: 'Washington and Rochambeau brought American and French forces together at Yorktown.', source: 'National Park Service · Cornwallis', url: 'https://www.nps.gov/people/charles-cornwallis.htm', later: false}
      ]
    }]
  },
  {
    event: 'world-actium', eventTitle: 'Battle of Actium', regions: ['Europe', 'Africa'],
    aliases: ['Rome', 'Egypt', 'Alexandria', 'Greece', 'Roman Republic', 'Augustus', '31 BC'],
    rooms: [{
      id: 'actium-rome', side: 'Octavian', title: 'A Letter to Rome', date: '2 Sep 31 BCE', location: 'Western Greece',
      context: 'Octavian needs a name for his enemy. The Senate declared war on Cleopatra, yet a Roman general commands beside her.',
      pin: 'One line for the Senate. Leave space for a second name.',
      cast: [
        ['octavian', 'Octavian', 'Octavian', 'Roman leader', 'Keep the Senate focused on Egypt. Make a rival explain Antony’s allegiance.', 'Rome declared war on the queen of Egypt.', 'Whose standard does Antony follow today?', true],
        ['agrippa', 'Marcus Vipsanius Agrippa', 'Agrippa', 'Roman commander', 'Insist on naming the commanders you actually face. Distrust neat political labels.', 'I see Antony’s ships as well as the queen’s.', 'Does the Senate think Antony has gone home?', true],
        ['herald', 'Roman herald', 'Herald', 'Public announcer', 'Catch anyone who puts a private judgement in the Senate’s mouth.', 'I can proclaim a decree. I cannot improve it.', 'Can you point to that name in the decree?', false],
        ['tablet', 'Tablet keeper', 'Keeper', 'Recorder of correspondence', 'Get the room to agree on the address before sealing the tablet.', 'The wax still has room for Antony.', 'Do I erase a name or add one?', false]
      ],
      opener: ['Name our enemy in one line.', 'Cleopatra and Antony.', 'The Senate’s declaration names the queen.', 'Should I send Antony a copy in case he missed it?'],
      chips: ['Why leave Antony out?', 'Who declared war on whom?'],
      notes: [{title: 'Who was the declared enemy?', text: 'Rome’s Senate declared war on Cleopatra. Her ally Mark Antony was himself Roman. Agrippa served as a commander under Octavian.', source: 'Ohio State University · Actium', url: 'https://ehistory.osu.edu/battles/actium', later: false}]
    }, {
      id: 'actium-egypt', side: 'Cleopatra & Antony', title: 'The Royal Seal', date: '2 Sep 31 BCE', location: 'Gulf of Ambracia',
      context: 'The queen of Egypt and her Roman ally have a joint fleet. A report to Alexandria credits every ship to Antony.',
      pin: 'Alexandria is expecting a report from its queen.',
      cast: [
        ['cleo', 'Cleopatra VII', 'Cleopatra', 'Queen of Egypt', 'Protect Egypt’s independence. Make the writer acknowledge your authority over your ships.', 'Egypt brought its own ships and its own queen.', 'Why does Alexandria receive a letter without my seal?', true],
        ['antony', 'Mark Antony', 'Antony', 'Roman general', 'Defend the alliance while reminding the room that Romans fight on both sides.', 'My quarrel is with Octavian. Rome has many voices.', 'Which Roman are you calling the enemy?', true],
        ['pilot', 'Alexandrian pilot', 'Pilot', 'Navigator', 'Correct exaggerated claims about what can be seen from the water.', 'I can see two standards from this deck.', 'Can you read a seal from across the gulf?', false],
        ['seal', 'Palace secretary', 'Secretary', 'Royal correspondence', 'Ask for both names in a fixed order before copying the dispatch.', 'I had to start a second line for the titles.', 'Whose name goes first in Alexandria?', false]
      ],
      opener: ['Who called this “Antony’s fleet”?', 'Someone writing from Rome, I expect.', 'I am aboard an Egyptian ship.', 'The report is for Alexandria. This may come up.'],
      chips: ['Whose ships are these?', 'Can we use both seals?'],
      notes: [
        {title: 'Why did Egypt have a stake?', text: 'Cleopatra sought to preserve the independence of her kingdom. She allied with Antony in his rivalry with Octavian.', source: 'Cornell University · Barry Strauss', url: 'https://classics.cornell.edu/news/historian-delves-battle-shaped-roman-empire', later: false},
        {title: 'What happened on the water?', text: 'On 2 September 31 BCE, Cleopatra’s squadron left the battle and Antony followed. Historians disagree on what they had planned.', source: 'Ohio State University · Battle of Actium', url: 'https://ehistory.osu.edu/articles/battle-actium', later: true}
      ]
    }]
  },
  {
    event: 'world-waterloo', eventTitle: 'Battle of Waterloo', regions: ['Europe'],
    aliases: ['Belgium', 'Prussia', 'France', 'Napoleonic Wars', 'Hundred Days', 'Britain', 'Mont Saint Jean'],
    rooms: [{
      id: 'waterloo-french', side: 'French Empire', title: 'Beyond the Ridge', date: '18 Jun 1815', location: 'Waterloo',
      context: 'The morning report calls the far side of the ridge empty. Nobody in the room can see it.',
      pin: 'The Emperor wants an eyewitness.',
      cast: [
        ['napoleon', 'Napoleon Bonaparte', 'Napoleon', 'Emperor of the French', 'Find the author of the report. Ask what evidence supports the word “empty”.', 'I asked for a report on Wellington. You sent me a hill.', 'Who can see the other slope?', true],
        ['ney', 'Michel Ney', 'Ney', 'French marshal', 'Stand by your eyewitnesses while refusing to guarantee what lies out of sight.', 'My men described what they could see.', 'Who turned “out of sight” into “gone”?', true],
        ['glass', 'Field observer', 'Observer', 'Observer with a telescope', 'Speak only for the view from your telescope. Mention the wet ground.', 'The glass is clear. The ridge remains in the way.', 'Would a dry lens make the hill transparent?', false],
        ['copyist', 'Staff copyist', 'Copyist', 'Headquarters clerk', 'Admit you shortened a report. Negotiate a replacement of equal length.', '“Empty” was shorter than “nothing visible”.', 'Will “unknown” do?', false]
      ],
      opener: ['The far side of the ridge is empty?', 'My report said we saw nobody.', 'The hill rather limits the view.', 'I may have saved us two words too many.'],
      chips: ['What can we actually see?', 'Put “unknown” back in.'],
      notes: [{title: 'What did the ridge hide?', text: 'Wellington placed much of his army behind the ridge of Mont Saint Jean. The slope blocked the French view and offered shelter from artillery fire.', source: 'National Army Museum · Waterloo', url: nam, later: false}]
    }, {
      id: 'waterloo-coalition', side: 'Coalition', title: 'On My Way', date: '18 Jun 1815', location: 'Mont Saint Jean',
      context: 'Wellington is counting on Prussian reinforcements. A tired courier has mistaken a promise for an arrival.',
      pin: 'Check the time on every message from Blücher.',
      cast: [
        ['wellington', 'Duke of Wellington', 'Wellington', 'Anglo-Allied commander', 'Secure an honest answer about the Prussians. Keep your impatience dry.', 'I have their word. I am waiting for their boots.', 'Did you see the Prussians or the courier?', true],
        ['blucher', 'Gebhard von Blücher', 'Blücher', 'Prussian field marshal', 'Stand by your pledge without promising a precise hour.', 'I said we would come. I did not give you a minute hand.', 'Who claims I am already beside Wellington?', true],
        ['rider', 'Dispatch rider', 'Rider', 'Prussian courier', 'Explain that a rider can travel faster than an army.', 'One horse reached you. The rest take longer.', 'Did you count my horse as a regiment?', false],
        ['watch', 'Duty officer', 'Duty officer', 'Allied timekeeper', 'Insist on a time and a witness before marking anyone present.', 'I entered the arrival of one letter.', 'Which clock was the sender using?', false]
      ],
      opener: ['Are the Prussians here?', 'You have my promise.', 'And my horse.', 'I shall put the horse down as present.'],
      chips: ['Who has actually arrived?', 'When was that letter sent?'],
      notes: [{title: 'Why did Wellington wait?', text: 'Blücher’s Prussian army had promised support. Wellington chose to stand at Waterloo on 18 June while he waited for it.', source: 'National Army Museum · Waterloo', url: nam, later: false}]
    }]
  },
  {
    event: 'world-waitangi', eventTitle: 'Treaty of Waitangi', regions: ['Oceania'],
    aliases: ['Te Tiriti o Waitangi', 'Aotearoa', 'New Zealand', 'Māori', 'Britain', 'British Empire'],
    rooms: [{
      id: 'waitangi-rangatira', side: 'Māori discussion', title: 'The Evening Hui', date: '5 Feb 1840', location: 'Waitangi',
      context: 'The day’s speeches are over. Māori leaders continue to debate what the proposed agreement would mean for their people and land.',
      pin: 'Each speaker answers for their own people.',
      cast: [
        ['nene', 'Tāmati Wāka Nene', 'Nene', 'Ngāpuhi rangatira', 'Speak in favour of an agreement. Ask who will take responsibility for settlers already here.', 'Settlers are already coming. We need to decide who answers for them.', 'What do you propose we do without an agreement?', true],
        ['heke', 'Hōne Heke Pōkai', 'Heke', 'Ngāpuhi rangatira', 'Argue for a covenant with the Queen. Ask what she promises in return.', 'I favour a covenant. Both parties must understand their promises.', 'What obligation would the Queen accept?', true],
        ['delegate', 'Visiting speaker', 'Speaker', 'Visitor at the gathering', 'Keep questions about land in the discussion. Speak only for yourself.', 'I still have a question about our land.', 'Who heard an answer about the land?', false],
        ['listener', 'Young listener', 'Listener', 'Family representative', 'Carry different views home accurately. Ask who gave permission to claim agreement.', 'I heard people in favour and people with doubts.', 'Whose views am I carrying home?', false]
      ],
      opener: ['I spoke for an agreement today.', 'So did I. What promise do we take home?', 'I am still waiting for an answer about land.', 'Then I shall tell my family the discussion continues.'],
      chips: ['Who would answer for the settlers?', 'What did we hear about land?'],
      notes: [{title: 'Did the speakers agree?', text: 'On 5 February some rangatira questioned the need for a governor or feared losing land. Tāmati Wāka Nene and Hōne Heke spoke in favour of an agreement.', source: 'Manatū Taonga · NZ History', url: 'https://nzhistory.govt.nz/the-treaty-of-waitangi-is-signed', later: false}]
    }, {
      id: 'waitangi-crown', side: 'British delegation', title: 'Two Texts', date: '5 Feb 1840', location: 'Waitangi',
      context: 'The British delegation has presented a treaty translated overnight. A question from the gathering sends everyone back to the first article.',
      pin: 'Keep both versions open.',
      cast: [
        ['hobson', 'William Hobson', 'Hobson', 'Lieutenant-governor', 'Ask the translator to explain how the first article conveys your instructions about sovereignty.', 'My instructions concern sovereignty. I need the sense of the Māori text.', 'How would you explain the authority of a governor?', true],
        ['williams', 'Henry Williams', 'Williams', 'Missionary and translator', 'Explain the translation you prepared with your son. Acknowledge questions about authority.', 'Edward and I used kāwanatanga for the idea of government.', 'What authority will listeners understand that word to give?', true],
        ['reader', 'Document reader', 'Reader', 'English text reader', 'Read the corresponding articles aloud. Distinguish matching numbers from matching meanings.', 'Both versions have a first article. I can point to each.', 'Which wording did the gathering hear?', false],
        ['liaison', 'Meeting aide', 'Meeting aide', 'Assistant at the gathering', 'Bring questions from the gathering back to the delegation.', 'The question concerns who will decide, not the page number.', 'How shall I answer in plain language?', false]
      ],
      opener: ['Show me “sovereignty” in the translation.', 'The word we used is kāwanatanga.', 'The English and Māori texts are side by side.', 'The speakers outside still have two different questions.'],
      chips: ['What does kāwanatanga mean?', 'Who prepared the translation?'],
      notes: [{title: 'Why does one word matter?', text: 'Henry Williams and his son Edward translated the draft overnight. The English version uses “sovereignty” where the Māori version uses “kāwanatanga”, a term for governance.', source: 'Manatū Taonga · NZ History', url: 'https://nzhistory.govt.nz/politics/treaty/the-treaty-in-brief', later: false}]
    }]
  },
  {
    event: 'world-appomattox', eventTitle: 'American Civil War', regions: ['North America'],
    aliases: ['Appomattox Court House', 'United States', 'USA', 'Virginia', 'Confederacy', 'Union', 'surrender'],
    rooms: [{
      id: 'appomattox-union', side: 'Union', title: 'The Ink Copy', date: '9 Apr 1865', location: 'Appomattox Court House',
      context: 'In the McLean parlor, Grant’s staff must turn a rough draft into surrender terms. A proposed headline goes much further.',
      pin: 'Name the army covered by this letter.',
      cast: [
        ['grant', 'Ulysses S. Grant', 'Grant', 'Union general', 'Limit your offer to the army under Lee. Correct sweeping announcements about the entire war.', 'My letter addresses the army commanded by General Lee.', 'Who added every other army to my letter?', true],
        ['parker', 'Ely S. Parker', 'Parker', 'Lieutenant colonel on Grant’s staff', 'Prepare the formal copy in ink. Make every change traceable to Grant’s draft.', 'I can make the writing clearer. The terms are the general’s.', 'Where is that sentence in the draft?', true],
        ['dispatch', 'Union correspondent', 'Correspondent', 'Newspaper reporter', 'Seek a defensible headline and ask what you can report.', 'I have room for the name of the army if I drop the adjective.', 'Can I send this before the ink dries?', false],
        ['orderly', 'Headquarters orderly', 'Orderly', 'Dispatch runner', 'Sort the rough draft from the signed copy before leaving the room.', 'There are two sheets and only one envelope.', 'Which page bears the general’s signature?', false]
      ],
      opener: ['This offer covers Lee’s army.', 'I am copying the terms in ink.', 'May I send “The war is over”?', 'That would require a much larger envelope.'],
      chips: ['Which army does this cover?', 'Who has the signed copy?'],
      notes: [
        {title: 'Who held the pen?', text: 'Ely Parker, a Seneca officer on Grant’s staff, prepared the formal handwritten copy of the surrender terms for Grant to sign.', source: 'National Park Service · Ely Parker', url: 'https://www.nps.gov/apco/parker.htm', later: false},
        {title: 'What did the letters cover?', text: 'The exchange concerned the surrender of the Army of Northern Virginia under Robert E. Lee.', source: 'National Park Service · Surrender documents', url: 'https://www.nps.gov/apco/learn/historyculture/surrender-documents.htm', later: false}
      ]
    }, {
      id: 'appomattox-virginia', side: 'Confederate army', title: 'The Address', date: '9 Apr 1865', location: 'Appomattox Court House',
      context: 'Lee has asked Grant for a surrender meeting. His staff must send the exact address to a general who is already on his way.',
      pin: 'Appomattox Court House is the name of the village.',
      cast: [
        ['lee', 'Robert E. Lee', 'Lee', 'Commander of the Army of Northern Virginia', 'Ask Marshall for a suitable meeting place. Get a precise address to Grant.', 'General Grant has left the choice of a room to me.', 'What directions did you send him?', true],
        ['marshall', 'Charles Marshall', 'Marshall', 'Lieutenant colonel on Lee’s staff', 'Report the place offered by Wilmer McLean. Make sure the messenger understands it is a private home.', 'Mr McLean has offered his parlor.', 'Did the messenger take down the householder’s name?', true],
        ['runner', 'Mounted messenger', 'Messenger', 'Letter carrier', 'Ask for a door you can identify. Explain why the village name is insufficient.', 'I have reached the village. The address ends here.', 'Am I looking for a public building?', false],
        ['map', 'Map clerk', 'Map clerk', 'Staff map keeper', 'Help the rider distinguish a place name from a building.', 'The lettering covers the whole village on my map.', 'Which door will you knock on?', false]
      ],
      opener: ['Grant asks us to choose a place.', 'Mr McLean has offered us a room.', 'My note just says “Appomattox Court House”.', 'That gets you to the village. How will you find the parlor?'],
      chips: ['Is the meeting in a courthouse?', 'Whose house did Marshall find?'],
      notes: [{title: 'Where did the generals meet?', text: 'Appomattox Court House was the village. Lee sent Charles Marshall to find a meeting place there, and Wilmer McLean offered the parlor of his home.', source: 'National Park Service · The surrender meeting', url: appomattox, later: false}]
    }]
  },
  {
    event: 'world-cuba', eventTitle: 'Cuban Missile Crisis', regions: ['Global', 'North America', 'Europe'],
    aliases: ['Cuba', 'Caribbean', 'United States', 'USSR', 'Soviet Union', 'Russia', 'Turkey', 'Cold War'],
    rooms: [{
      id: 'cuba-washington', side: 'United States', title: 'Which Letter?', date: '27 Oct 1962', location: 'Washington, DC',
      context: 'Two messages from Khrushchev propose different terms. The White House must decide which letter to answer in public.',
      pin: 'Write the date of the letter we are answering.',
      cast: [
        ['jfk', 'John F. Kennedy', 'John Kennedy', 'US president', 'Keep a diplomatic solution possible. Ask what you could offer in reply to the first letter.', 'Yesterday’s proposal gives us a place to start.', 'Which letter can I answer without adding another dispute?', true],
        ['rfk', 'Robert F. Kennedy', 'Robert Kennedy', 'US attorney general', 'Keep any private discussion separate from the public reply. Ask about the new condition.', 'I can speak to the ambassador privately.', 'What changed between yesterday and today?', true],
        ['archive', 'Records officer', 'Records officer', 'White House correspondence', 'Keep the two incoming messages intact. Identify the one that mentions Turkey.', 'Turkey appears in the second message.', 'Why did someone staple these two together?', false],
        ['steno', 'Stenographer', 'Stenographer', 'Meeting recorder', 'Get the president to identify the intended letter before you type the reply.', 'I can retype the first sentence once we settle the date.', 'Do I put the twenty-sixth or the twenty-seventh?', false]
      ],
      opener: ['Draft a reply to the chairman’s letter.', 'Which one?', 'Yesterday’s and today’s propose different terms.', 'The draft begins “Thank you for your letter”. We got that far.'],
      chips: ['Which message mentions Turkey?', 'Can we answer the first one?'],
      notes: [{title: 'Why were there two offers?', text: 'Khrushchev’s message on 26 October proposed a way out of the crisis. His next message added a demand concerning US missiles in Turkey.', source: 'US Department of State · Office of the Historian', url: 'https://history.state.gov/milestones/1961-1968/cuban-missile-crisis', later: false}]
    }, {
      id: 'cuba-moscow', side: 'Soviet Union', title: 'Private Channel', date: '27 Oct 1962', location: 'Soviet Embassy, Washington',
      context: 'The Soviet embassy is waiting for an American response. Someone has prepared a public announcement from notes for a private conversation.',
      pin: 'Identify who actually made each promise.',
      cast: [
        ['khrushchev', 'Nikita Khrushchev', 'Khrushchev', 'Soviet premier', 'Ask for an explicit account of the American position. Separate proposals from promises.', 'We raised Turkey in our second message.', 'What assurance has Washington given about Cuba?', true],
        ['dobrynin', 'Anatoly Dobrynin', 'Dobrynin', 'Soviet ambassador to the US', 'Keep the conversation with the attorney general private. Ask which Kennedy is speaking.', 'I can report a conversation to Moscow without releasing it to the press.', 'Was that the president or his brother?', true],
        ['interpreter', 'Embassy interpreter', 'Interpreter', 'Diplomatic interpreter', 'Correct any translation that turns a possibility into a guarantee.', 'The verb I heard was conditional.', 'Who translated “might” as “will”?', false],
        ['attache', 'Press attaché', 'Attaché', 'Embassy press office', 'Find out what you are actually cleared to say publicly.', 'I have a room full of reporters and a blank statement.', 'May I even confirm a meeting?', false]
      ],
      opener: ['What did Kennedy say?', 'First tell me which Kennedy.', 'The note says “the attorney general”.', 'Someone has put the president’s name on the release.'],
      chips: ['Who can make a public promise?', 'Is this conversation private?'],
      notes: [
        {title: 'Why was Turkey in the discussion?', text: 'The second Soviet message called for the removal of American Jupiter missiles from Turkey.', source: 'John F. Kennedy Presidential Library · 27 October', url: crisis, later: false},
        {title: 'Who met that night?', text: 'Robert Kennedy and Anatoly Dobrynin privately discussed a US pledge against invading Cuba and the eventual removal of American missiles from Turkey.', source: 'John F. Kennedy Presidential Library · 27 October', url: crisis, later: true}
      ]
    }]
  },
  {
    event: 'world-reykjavik', eventTitle: 'World Chess Championship', regions: ['Europe', 'Global'],
    aliases: ['Reykjavik', 'Reykjavík', 'Iceland', 'Soviet Union', 'USSR', 'USA', 'Cold War', 'Fischer Spassky', 'Match of the Century'],
    rooms: [{
      id: 'reykjavik-challenger', side: 'Team Fischer', title: 'Quiet on Set', date: '16 Jul 1972', location: 'Reykjavík',
      context: 'Fischer forfeited game two after a dispute about filming. Before game three his team wants to know whether the challenger will take his seat.',
      pin: 'Game three needs two players.',
      cast: [
        ['fischer', 'Bobby Fischer', 'Fischer', 'American challenger', 'Get a quiet place to play. Demand a straight answer about the cameras.', 'I can hear the equipment from my chair.', 'Has anyone checked the sound from my seat?', true],
        ['lombardy', 'William Lombardy', 'Lombardy', 'Fischer’s chess second', 'Steer the discussion back to chess. Find out whether Bobby is prepared to play.', 'I have spent all morning preparing for Spassky.', 'Can we discuss an opening move before the clock starts?', true],
        ['lens', 'Camera technician', 'Technician', 'Broadcast crew', 'Distinguish switching a camera off from taking it out of the room.', 'I switched it off. It is still in the room.', 'Do you want silence or an empty corner?', false],
        ['usher', 'Hall attendant', 'Attendant', 'Match venue staff', 'Report which chair is empty. Keep an eye on the clock.', 'The board is ready. One chair is getting a rest.', 'May I tell the referee you are coming?', false]
      ],
      opener: ['Has anyone moved that camera?', 'I was hoping we might discuss moving a pawn.', 'The camera is off.', 'So far it is the only thing here that has followed instructions.'],
      chips: ['What happened in game two?', 'Has anyone tried sitting in his chair?'],
      notes: [
        {title: 'Why was one chair empty?', text: 'Fischer objected to the television equipment in Reykjavík. He forfeited the second game of the 1972 championship.', source: 'World Chess Hall of Fame · Bobby Fischer', url: 'https://worldchesshof.org/program/2012-03-09-bobby-fischer-icon-among-icons-photographs-by-harry-benson-cbe/', later: false},
        {title: 'Who helped Fischer prepare?', text: 'Grandmaster William Lombardy served as Fischer’s second. Fischer discussed the distraction of the cameras with him.', source: 'ChessBase · The 1972 match', url: 'https://en.chessbase.com/post/a-great-moment-in-che-part-2-', later: false}
      ]
    }, {
      id: 'reykjavik-champion', side: 'Team Spassky', title: 'The Third Board', date: '16 Jul 1972', location: 'Reykjavík',
      context: 'Spassky leads two games to none, but only one game has been played. His team must decide whether to accept a different room for game three.',
      pin: 'Two points so far. One scoresheet with moves.',
      cast: [
        ['spassky', 'Boris Spassky', 'Spassky', 'Soviet world champion', 'Try to get the match back to the board. Ask what would change if you agreed to a smaller room.', 'I came here to defend my title over the board.', 'If I accept the room, will he play?', true],
        ['geller', 'Efim Geller', 'Geller', 'Spassky’s chief chess second', 'Look after your player’s concentration. Ask what conditions will apply to both players.', 'My concern is the champion’s preparation.', 'Will both players see the new room before the clocks start?', true],
        ['record', 'Scoresheet keeper', 'Scorekeeper', 'Match recorder', 'Correct anyone who asks for the moves from the forfeited game.', 'I can show you the result of game two. The rest is blank.', 'Would you like to see my shortest scoresheet?', false],
        ['hall', 'Venue liaison', 'Liaison', 'Tournament office', 'Find out which location to announce and who actually approved it.', 'The board fits through the door. The audience will not.', 'Who has agreed to move?', false]
      ],
      opener: ['Let me see the games we have played.', 'Here is the first.', 'Here is the result of the second.', 'That explains why the champion has two points and one game.'],
      chips: ['Where are the moves from game two?', 'Would a smaller room help?'],
      notes: [
        {title: 'Why did the score read 2–0?', text: 'Spassky won the opening game. Fischer then forfeited game two, leaving Spassky two points ahead.', source: 'World Chess Hall of Fame · The 1972 championship', url: 'https://worldchesshof.org/program/2012-03-09-bobby-fischer-icon-among-icons-photographs-by-harry-benson-cbe/', later: false},
        {title: 'Who was on the champion’s team?', text: 'Efim Geller was Spassky’s chief second, a chess specialist who assisted the player during the match.', source: 'Chess.com · Fischer–Spassky 1972', url: 'https://www.chess.com/article/view/fischer-spassky-1972-highlights', later: false},
        {title: 'Where was game three played?', text: 'Game three began on 16 July in a smaller room away from the main stage. Fischer won it.', source: 'ChessBase · Game three', url: 'https://en.chessbase.com/post/bobby-fischer-in-iceland-50-years-ago-4', later: true}
      ]
    }]
  },
  {
    event: 'world-kempton', eventTitle: 'South Africa’s Transition', regions: ['Africa'],
    aliases: ['South Africa', 'Kempton Park', 'anti-apartheid', 'apartheid', 'African National Congress', 'ANC', 'Record of Understanding'],
    rooms: [{
      id: 'kempton-anc', side: 'African National Congress', title: 'Back to Talks', date: '26 Sep 1992', location: 'Kempton Park',
      context: 'After a summit with the South African government, the ANC delegation prepares a report for its national executive. One word overstates the decision.',
      pin: 'The executive still has a decision to make.',
      cast: [
        ['mandela', 'Nelson Mandela', 'Mandela', 'ANC president', 'Explain why negotiations could resume. Leave the decision with the executive.', 'We will take our recommendation to the executive.', 'Who has the authority to decide for the movement?', true],
        ['cyril', 'Cyril Ramaphosa', 'Ramaphosa', 'ANC secretary-general', 'Describe the obstacles you discussed with Meyer. Defend the distinction between agreement and implementation.', 'Meyer and I discussed what stood in the way of talks.', 'Which obstacle do you think the summit settled?', true],
        ['branch', 'Branch delegate', 'Delegate', 'Local ANC representative', 'Ask what the report means for the people who sent you.', 'People at home will want to know what they can count on.', 'What remains for the executive to decide?', false],
        ['minute', 'Minutes secretary', 'Secretary', 'Delegation recorder', 'Keep decisions and recommendations in separate sections.', 'I have an empty line under decisions.', 'Should I move this sentence to recommendations?', false]
      ],
      opener: ['Read the sentence about resuming negotiations.', 'It says we will recommend a return to talks.', 'My copy says we have already returned.', 'I need to know which version the executive will see.'],
      chips: ['Who still needs to decide?', 'Read the recommendation aloud.'],
      notes: [{title: 'What did the ANC delegation agree to?', text: 'The September summit opened a way back to negotiations. The ANC delegation said it would recommend resumption to its National Executive Committee.', source: 'South African Department of Justice · Summit record', url: kempton, later: false}]
    }, {
      id: 'kempton-government', side: 'South African government', title: 'The Blank Date', date: '26 Sep 1992', location: 'Kempton Park',
      context: 'The government delegation has agreed with the ANC on principles for a new constitution. The press wants an election date.',
      pin: 'The agreement leaves details for further talks.',
      cast: [
        ['deklerk', 'F. W. de Klerk', 'De Klerk', 'State president', 'Explain what the summit achieved without announcing a date the delegations never settled.', 'The document sets out principles for an elected body.', 'Who authorised an election announcement?', true],
        ['meyer', 'Roelf Meyer', 'Meyer', 'Minister of Constitutional Development', 'Explain the role of an elected assembly. Flag details still open for negotiation.', 'Ramaphosa and I discussed how the process could move forward.', 'Where in this record do you see a polling day?', true],
        ['law', 'Legal adviser', 'Adviser', 'Constitutional adviser', 'Keep the interim arrangements distinct from a completed constitution.', 'The proposed assembly would have to draft the constitution.', 'How could we have a final text before the assembly meets?', false],
        ['podium', 'Media officer', 'Media officer', 'Government press desk', 'Get a clear statement for reporters. Remove dates nobody can support.', 'I can describe the process. They will still ask when.', 'Which date can I put on the release?', false]
      ],
      opener: ['What have we agreed about the assembly?', 'It must be democratically elected.', 'The timetable still needs agreement.', 'The press has asked me for the date three times.'],
      chips: ['Who will draft the constitution?', 'Was a date actually agreed?'],
      notes: [{title: 'What was left to decide?', text: 'The Record of Understanding proposed an elected body to draft and adopt a constitution. It set out principles for the process and left details for negotiations.', source: 'South African Department of Justice · Record of Understanding', url: kempton, later: false}]
    }]
  }
];
