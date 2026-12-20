// Each side is a separate room. The fourth through seventh cast fields are
// role, private objective, short reply and follow-up. Only the final flag
// decides whether a player can receive this profile as a historical insider.
export default [
  {
    event:'in-khanwa', eventTitle:'Battle of Khanwa', regions:['India'],
    aliases:['Khanua','Khanwah','Rajput','Mewar','Mewat','Babur','Mughal','Rajasthan'],
    rooms:[
      {
        id:'mewar-roll', side:'Mewar and allies', title:'Who Speaks for Mewat?',
        date:'17 Mar 1527', location:'Khanwa',
        context:'Rana Sanga has brought several rulers together. The court poet has put them all under one banner.',
        pin:'Each ally gets a line in the roll.',
        cast:[
          ['sanga','Rana Sanga','Sanga','Ruler of Mewar','Keep the allies together. Ask each messenger whom they represent.','Mewar called the council. The others came on their own terms.','Whose seal did you bring?',true],
          ['hasan','Hasan Khan Mewati','Hasan Khan','Ruler of Mewat','Insist that Mewat gets its own entry.','I joined the Rana. Mewat still has a name.','Who filed my reply under Mewar?',true],
          ['bard','Court poet','Poet','Court poet','Defend your short verse until someone names the missing ally.','I can fit another name if I lose an adjective.','Can we spare one “glorious”?',false],
          ['herald','Council herald','Herald','Herald','Read the roll back and check every title.','I announce people in the order they arrive.','Which court sent you?',false]
        ],
        opener:['Read me the names of our allies.','Mine seems to have lost three letters.','I shortened Mewat.','You wrote “Me”.'],
        chips:['Give Mewat its own line.','Who else joined Sanga?'],
        notes:[{title:'Who stood with the Rana?', text:'Rana Sanga of Mewar led a coalition against Babur. Hasan Khan Mewati was among his allies.', source:'Himachal Pradesh University · History', url:'https://www.hpuniv.ac.in/hpuniv/upload/uploadfiles/files/M_A_%20History%20%20Sem_II%2C%20C-%20222.pdf#page=178', later:false}]
      },
      {
        id:'baburs-journal', side:'Mughal camp', title:'A Page for Khanwa',
        date:'17 Mar 1527', location:'Khanwa',
        context:'Babur wants an account of preparations at Khanwa. A copied entry still carries the name Panipat.',
        pin:'A fresh page for every place.',
        cast:[
          ['babur','Babur','Babur','Mughal ruler','Catch anyone passing off an old account as today’s news.','I remember Panipat. I also remember leaving it.','Where were you when you wrote that?',true],
          ['ustad','Ustad Ali','Ustad Ali','Artillery specialist','Make the writer acknowledge the weeks of preparation.','Mustafa and I have been at this for weeks.','Who says we arrived this morning?',true],
          ['scribe','Journal keeper','Scribe','Scribe','Find the first line that belongs to another day.','The old heading was still legible.','Which word first gave it away?',false],
          ['binder','Bookbinder','Binder','Bookbinder','Stop the scribe binding two campaigns together.','One book can have two chapters.','Why are both marked chapter one?',false]
        ],
        opener:['Where does the entry for Khanwa begin?','After the page about our preparations.','That page says Panipat.','I warned you about using the old bookmarks.'],
        chips:['Why does this say Panipat?','Ask Ustad Ali how long it took.'],
        notes:[{title:'Who prepared Babur’s camp?', text:'Ustad Ali and Ustad Mustafa helped with preparations before Babur faced Rana Sanga at Khanwa in March 1527.', source:'IGNOU · Growth of Mughal Empire', url:'https://egyankosh.ac.in/bitstream/123456789/77567/1/Unit-5.pdf#page=9', later:false}]
      }
    ]
  },
  {
    event:'in-purandar', eventTitle:'Treaty of Purandar', regions:['India'],
    aliases:['Purandhar','Pune','Maharashtra','Shivaji Maharaj','Maratha','Mughal','Deccan'],
    rooms:[
      {
        id:'purandar-ledger', side:'Maratha delegation', title:'The Fort Ledger',
        date:'12 Jun 1665', location:'Purandar',
        context:'Shivaji’s delegation is checking two lists. A copyist has put the same fort on both.',
        pin:'Twenty-three to cede. Twelve to retain.',
        cast:[
          ['shivaji','Shivaji','Shivaji','Maratha ruler','Protect the list of forts you retain. Make someone read the totals.','The twelve we keep matter as much as the twenty-three we cede.','Which list did you count twice?',true],
          ['raghu','Raghunath Pandit','Raghunath','Maratha envoy','Distinguish your first approach to Jai Singh from the agreed terms.','I carried an inquiry in May. This is the agreement.','Why are you quoting the first message?',true],
          ['ledger','Ledger keeper','Keeper','Accountant','Ask for two separate totals before closing the book.','A fort cannot appear in both columns.','Did anyone add up this page?',false],
          ['seal','Seal keeper','Seal keeper','Custodian','Refuse to seal a copy with a missing entry.','A seal fixes the words in place. It cannot fix the sum.','Which copy should I seal?',false]
        ],
        opener:['Read the twelve we retain.','I count thirteen here.','One is also among the twenty-three.','Now I see why you asked for two seals.'],
        chips:['Which entry is duplicated?','Was that the May proposal?'],
        notes:[
          {title:'What did the terms say?', text:'Under the June 1665 agreement, Shivaji would cede 23 forts to the Mughals and retain 12.', source:'Maharashtra State Gazetteer', url:'https://gazetteers.maharashtra.gov.in/cultural.maharashtra.gov.in/english/gazetteer/History%20Part/History_III/chapter_1.pdf#page=12', later:false},
          {title:'Who carried the early message?', text:'Shivaji sent Raghunath Pandit to approach Jai Singh in May, ahead of the June talks.', source:'New History of the Marathas · LBSNAA Library', url:'https://gsl.lbsnaa.gov.in/opac-tmpl/bootstrap/Books/115736.pdf#page=144', later:false}
        ]
      },
      {
        id:'jai-singh-audience', side:'Mughal delegation', title:'An Audience at Purandar',
        date:'12 Jun 1665', location:'Purandar',
        context:'Jai Singh and Diler Khan have each met Shivaji. Both have been credited with arranging the same meeting.',
        pin:'Record each audience in order.',
        cast:[
          ['jai','Mirza Raja Jai Singh','Jai Singh','Mughal commander','Keep yesterday’s meeting distinct from today’s courtesies.','Shivaji came to my camp yesterday.','Who moved that audience to today?',true],
          ['diler','Diler Khan','Diler Khan','Mughal commander','Demand a separate entry for your own meeting with Shivaji.','I received him today. Ask who accompanied him.','Does the list mention Raja Rai Singh?',true],
          ['door','Tent steward','Steward','Steward','Identify the visitor by the person who escorted him.','I know the escort better than the titles.','Who came back with him?',false],
          ['gifts','Gift recorder','Recorder','Record keeper','Use the gifts to distinguish visits.','The horses have separate entries.','May I give the men the same courtesy?',false]
        ],
        opener:['Yesterday’s guest is listed as a new arrival.','He was my guest today.','Same guest. Different tent.','Finally, an explanation for the horses.'],
        chips:['Who hosted him first?','Count the visits, not the visitors.'],
        notes:[{title:'Were there two meetings?', text:'Shivaji met Jai Singh on 11 June and visited Diler Khan the following day during the Purandar negotiations.', source:'Shivaji · IGNCA digital archive', url:'https://ignca.gov.in/Asi_data/29442.pdf#page=148', later:false}]
      }
    ]
  },
  {
    event:'plassey', eventTitle:'Battle of Plassey', regions:['India'],
    aliases:['Palashi','Bengal','Calcutta','Kolkata','East India Company','Clive'],
    rooms:[
      {
        id:'company-grove', side:'East India Company', title:'The Mango Grove',
        date:'23 Jun 1757', location:'Bengal',
        context:'Rain has interrupted the fighting at Plassey. Everyone in the Company camp has read the same report under a different name.',
        pin:'Two copies can still mean one witness.',
        cast:[
          ['clive','Robert Clive','Clive','Company commander','Trace the report to its original witness. Keep the outcome open.','I asked for another account. This is the same hand.','Who actually saw the rain ease?',true],
          ['coote','Eyre Coote','Coote','British officer','Challenge confident claims about the other camp.','I can speak for what I saw in the grove.','Did you see that yourself or read it here?',true],
          ['writer','Company writer','Writer','Company clerk','Defend your copies without inventing another witness.','I was asked for two copies. I supplied both.','When did copies become witnesses?',false],
          ['runner','Grove messenger','Runner','Messenger','Explain why you brought back the very same note.','The other messenger handed it straight back.','Who put my name on the report?',false]
        ],
        opener:['Two reports. Exactly the same words.','Even the stain is in the same place.','That is a map of the river.','It grew on the way here.'],
        chips:['I only see one witness.','What did Coote actually see?'],
        notes:[
          {title:'Why did the reports stop?', text:'A heavy downpour interrupted the Battle of Plassey, where Robert Clive commanded the Company force against Siraj-ud-Daulah.', source:'National Army Museum · Battle of Plassey', url:'https://www.nam.ac.uk/explore/battle-plassey', later:false},
          {title:'Was Coote there?', text:'Eyre Coote was a British officer who took part in the battle at Plassey.', source:'National Army Museum · Eyre Coote', url:'https://collection.nam.ac.uk/detail.php?acc=1995-05-196-1', later:false},
          {title:'What changed after Plassey?', text:'The Company won and Mir Jafar became nawab. Company influence in Bengal grew substantially.', source:'National Army Museum · Battle of Plassey', url:'https://www.nam.ac.uk/explore/battle-plassey', later:true}
        ]
      }
    ]
  },
  {
    event:'in-panipat-3', eventTitle:'Third Battle of Panipat', regions:['India'],
    aliases:['Panipat III','Haryana','Maratha','Peshwa','Abdali','Durrani','Afghanistan','Awadh'],
    rooms:[
      {
        id:'bhau-register', side:'Maratha camp', title:'The Missing Column',
        date:'14 Jan 1761', location:'Panipat',
        context:'A register claims to count everyone in camp. Pilgrims and families are asking where their names went.',
        pin:'Every person in camp counts.',
        cast:[
          ['bhau','Sadashivrao Bhau','Bhau','Maratha commander','Make the clerk explain what the final number measures.','That roll covers the army. We have families here too.','Who counted the people travelling with us?',true],
          ['vishwas','Vishwasrao','Vishwasrao','Son of the Peshwa','Find out who used your name to approve an incomplete roll.','My father is the Peshwa. My name belongs on my own line.','Who put me down as having checked this?',true],
          ['pilgrim','Pilgrim elder','Elder','Pilgrim representative','Get the missing travellers counted.','We gave you our names at the last stop.','Where did that sheet go?',false],
          ['counter','Register clerk','Clerk','Record keeper','Admit which column you used and ask for the missing sheet.','I inherited a roll headed “Army”.','Who changed the heading to “Everyone”?',false]
        ],
        opener:['Does this list include everyone?','It includes me twice.','It leaves our whole party out.','I see two different problems.'],
        chips:['Whose names are missing?','Read the original heading.'],
        notes:[
          {title:'Who travelled with the army?', text:'Many civilians, including pilgrims, travelled with the Maratha force commanded by Sadashivrao Bhau.', source:'District Administration, Panipat', url:'https://panipat.gov.in/third-battle/', later:false},
          {title:'Who was Vishwasrao?', text:'Vishwasrao, the Peshwa’s son, accompanied the Maratha force at Panipat.', source:'IGNCA · Panipat history', url:'https://ignca.gov.in/Asi_data/38167.pdf#page=308', later:false}
        ]
      },
      {
        id:'durrani-seals', side:'Durrani coalition', title:'Three Seals',
        date:'14 Jan 1761', location:'Panipat',
        context:'A proclamation for the allied camp mentions only one ruler. The other courts have sent it back.',
        pin:'Read the names before you praise the alliance.',
        cast:[
          ['ahmad','Ahmad Shah Durrani','Ahmad Shah','Afghan ruler','Find out which court has yet to be acknowledged.','Abdali and Durrani both refer to me.','How many rulers did you think I was?',true],
          ['shuja','Shuja-ud-Daula','Shuja','Nawab of Awadh','Demand recognition for Awadh alongside the Rohillas.','Awadh is here as an ally. Write that down.','Where is the Rohilla entry?',true],
          ['envoy','Rohilla envoy','Envoy','Representative','Make sure the secretary includes Najib-ud-Daula.','I speak for Najib-ud-Daula. Our line is missing.','Whose seal is still on your desk?',false],
          ['secretary','Camp secretary','Secretary','Secretary','Spot the ruler entered under two names.','I copied a name from each letter.','Could one man have sent two letters?',false]
        ],
        opener:['Why am I across the page from myself?','You are also occupying the space for Awadh.','We seem to have fallen off the page.','I thought Abdali was bringing Durrani.'],
        chips:['Abdali and Durrani are one person.','Who represents the Rohillas?'],
        notes:[{title:'Who made up the coalition?', text:'Ahmad Shah Durrani, also called Abdali, fought alongside Rohilla forces led by Najib-ud-Daula and the Nawab of Awadh, Shuja-ud-Daula.', source:'District Administration, Panipat', url:'https://panipat.gov.in/third-battle/', later:false}]
      }
    ]
  },
  {
    event:'in-mysore', eventTitle:'Third Anglo-Mysore War', regions:['India'],
    aliases:['Srirangapatna','Seringapatam','Karnataka','Tipu Sultan','Cornwallis','Mysore'],
    rooms:[
      {
        id:'mysore-letters', side:'Mysore court', title:'Letters from Home',
        date:'26 Feb 1792', location:'Srirangapatna',
        context:'Two of Tipu Sultan’s sons have been taken as hostages under the peace terms. The court wants news of their welfare.',
        pin:'The family is waiting for a personal message.',
        cast:[
          ['tipu','Tipu Sultan','Tipu Sultan','Ruler of Mysore','Ask for a first-hand account of your sons’ welfare.','The agreement tells me why they left. I am asking how they are.','Who has spoken to my sons?',true],
          ['ghulam','Ghulam Ali Khan','Ghulam Ali','Mysore court envoy','Keep the official handover separate from the message home.','The formal notice records their arrival.','Who will carry a private letter?',true],
          ['tutor','Palace tutor','Tutor','Tutor','Ask about the boys’ familiar books and daily routine.','I can send the books they know.','Does anyone have word from their attendants?',false],
          ['attendant','Household attendant','Attendant','Attendant','Seek confirmation before reassuring the household.','I have a message for the household, still unsigned.','Can the writer add a name?',false]
        ],
        opener:['The notice says they arrived. Is there anything else?','The rest is a list of officials.','No word from their tutors?','I will leave a page for the family.'],
        chips:['Who was there in person?','Keep the family letter separate.'],
        notes:[
          {title:'Why were the princes away?', text:'On 26 February 1792 two of Tipu Sultan’s sons were handed to Cornwallis as hostages under the peace terms.', source:'National Army Museum · The Mysore princes', url:'https://collection.nam.ac.uk/detail.php?acc=1997-04-118-1', later:false},
          {title:'Who was Ghulam Ali Khan?', text:'Ghulam Ali Khan served in Tipu Sultan’s court and was governor of Seringapatnam.', source:'President of India · Art collection', url:'https://www.presidentofindia.gov.in/node/1115', later:false}
        ]
      },
      {
        id:'cornwallis-record', side:'Company delegation', title:'The Reception Record',
        date:'26 Feb 1792', location:'Seringapatam',
        context:'The Governor-General’s staff are recording the reception of the Mysore princes. A polite phrase conceals why they are here.',
        pin:'Include the condition in the account.',
        cast:[
          ['lordcorn','Charles Cornwallis','Cornwallis','Governor-General','Explain the peace condition without dressing it up as a social visit.','The terms require their presence until the obligations are met.','Who called this a voluntary visit?',true],
          ['dirom','Alexander Dirom','Dirom','British officer','Distinguish what you saw from what someone told you to write.','I saw the princes arrive on elephants with their attendants.','Did anyone ask them whether they wished to come?',true],
          ['interpreter','Court interpreter','Interpreter','Interpreter','Keep the meaning of the agreement intact in both accounts.','“Guests” leaves out the condition.','Which word explains why they must stay?',false],
          ['copyist','Reception clerk','Clerk','Clerk','Ask which part of the ceremonial description is misleading.','The heading says “Reception”. I can add a second line.','Should it mention the peace terms?',false]
        ],
        opener:['Read the notice before sending it.','It describes the procession as I saw it.','It calls the two princes visiting guests.','What is missing from that line?'],
        chips:['They are hostages under the terms.','What did Dirom witness?'],
        notes:[{title:'Who recorded the arrival?', text:'Major Alexander Dirom saw the princes arrive in procession. Cornwallis required them as a guarantee of the settlement.', source:'National Army Museum · Eyewitness account', url:'https://collection.nam.ac.uk/detail.php?acc=1997-04-118-1', later:false}]
      }
    ]
  },
  {
    event:'in-delhi-1857', eventTitle:'Uprising of 1857 · Delhi', regions:['India'],
    aliases:['First War of Independence','Indian Rebellion','Sepoy Mutiny','Siege of Delhi','Red Fort','Zafar','East India Company'],
    rooms:[
      {
        id:'red-fort-petitions', side:'Rebel court', title:'Petitions at the Red Fort',
        date:'14 Sep 1857', location:'Delhi',
        context:'The Mughal court receives a petition from Bareilly. Two officials have claimed the right to answer it.',
        pin:'One petition. One answer bearing the proper seal.',
        cast:[
          ['zafar','Bahadur Shah Zafar','Zafar','Mughal emperor','Insist that someone read the petition before debating titles.','I received Bakht Khan here in July.','Do you know what the petition actually asks?',true],
          ['bakht','Bakht Khan','Bakht Khan','Rebel commander','Establish why the letter from Bareilly reached you.','I came from Bareilly. The emperor gave me command in Delhi.','Who returned this letter to Bareilly?',true],
          ['munshi','Palace munshi','Munshi','Secretary','Resolve two endorsements on the same sheet.','Both officials wrote “referred to the other”.','Shall I send it round again?',false],
          ['petitioner','Petitioner','Petitioner','Resident of Delhi','Make the officials hear the request for news.','I asked whether my family’s letter had arrived.','Why are you sending my question back to me?',false]
        ],
        opener:['Why has this petition returned?','It went to Bareilly looking for me.','It says that is where you came from.','I can confirm he is standing right here.'],
        chips:['When did Bakht Khan reach Delhi?','Read the petition first.'],
        notes:[{title:'Why did Bareilly matter?', text:'Bakht Khan came from Bareilly to Delhi in July 1857. Bahadur Shah Zafar welcomed him and appointed him commander-in-chief.', source:'Ministry of Culture · Dictionary of Martyrs', url:'https://www.culture.gov.in/files/publications_documents/Martyrs_Vol_2_Part_I_06_03_2019_3.pdf#page=72', later:false}]
      },
      {
        id:'delhi-ridge', side:'British camp', title:'Dispatch from the Ridge',
        date:'14 Sep 1857', location:'Delhi',
        context:'At dawn a dispatch from the Delhi Ridge already describes the end of the day. Nobody will say who supplied the ending.',
        pin:'Every report must carry the hour of writing.',
        cast:[
          ['wilson','Archdale Wilson','Wilson','British commander','Demand a timestamp for every claim of success.','The assault begins today. I have no final account.','Who dated this report for tonight?',true],
          ['nicholson','John Nicholson','Nicholson','Brigadier-General','Query anyone who claims to know what happens after dawn.','I arrived with reinforcements from the Punjab.','Did you travel with us or join us here?',true],
          ['dispatch','Dispatch rider','Rider','Courier','Explain when the sealed packet changed hands.','It was still dark when they handed me this.','Who had the packet before dawn?',false],
          ['press','Press correspondent','Reporter','Correspondent','Own up to writing two possible endings.','That is a draft with a blank for the hour.','Who removed the word “if”?',false]
        ],
        opener:['The day has barely started. Who filed an evening report?','I would like to know how my morning went.','I delivered a sealed packet at dawn.','Did nobody see the word “draft”?'],
        chips:['Who can confirm that timestamp?','Ask the rider when it arrived.'],
        notes:[
          {title:'What began that morning?', text:'The British assault on Delhi began on 14 September. John Nicholson had come from the Punjab with reinforcements.', source:'National Army Museum · Indian Rebellion', url:'https://www.nam.ac.uk/explore/decisive-events-indian-mutiny', later:false},
          {title:'Who commanded the camp?', text:'General Wilson commanded the besieging force in the weeks before the September assault.', source:'Delhi · IGNCA digital archive', url:'https://ignca.gov.in/Asi_data/13016.pdf#page=151', later:false}
        ]
      }
    ]
  },
  {
    event:'in-salt', eventTitle:'Salt March', regions:['India'],
    aliases:['Dandi March','Salt Satyagraha','Sabarmati','Gujarat','Civil Disobedience','Mahatma Gandhi','British Raj'],
    rooms:[
      {
        id:'dandi-shore', side:'Satyagrahis', title:'A Handful at Dandi',
        date:'6 Apr 1930', location:'Dandi, Gujarat',
        context:'Gandhi has broken the salt law. A reporter wants to know what just changed on a beach full of salt.',
        pin:'Tell people why a pinch of salt matters.',
        cast:[
          ['gandhi','Mohandas Gandhi','Gandhi','Satyagraha leader','Explain the salt law through an ordinary household’s experience.','By picking up salt here, I defied the government’s monopoly.','Who cooks a meal without ever needing salt?',true],
          ['naidu','Sarojini Naidu','Naidu','Poet and activist','Make the reporter connect an ordinary object to civil disobedience.','The sea was here yesterday. Today we challenged a law.','What will your readers understand from a picture of sand?',true],
          ['marcher','Ashram marcher','Marcher','Volunteer','Make the distance from Sabarmati count in the story.','We left Sabarmati in March to reach this shore.','Which village did you join us in?',false],
          ['reporter','Local reporter','Reporter','Journalist','Get a short explanation for people inland.','My editor wants the law explained in one line.','Can someone give me that line?',false]
        ],
        opener:['The salt is in my hand.','And the question is on the reporter’s face.','We have walked all this way to answer it.','How does the sea belong to the government?'],
        chips:['Why choose salt?','Ask Naidu for the headline.'],
        notes:[
          {title:'What did Gandhi do?', text:'After marching from Sabarmati, Gandhi picked up salt at Dandi on 6 April 1930 in defiance of the salt law. Sarojini Naidu was there.', source:'Salt Commissioner’s Office · Photo archive', url:'https://saltcomindia.gov.in/PhotoGallery.aspx', later:false},
          {title:'Why was collecting salt a protest?', text:'The colonial government controlled salt production and sale. The march challenged that monopoly through civil disobedience.', source:'NCERT · Dandi March', url:'https://bhuvan-app1.nrsc.gov.in/moe_ncert/help/Dandi_march.pdf#page=2', later:false}
        ]
      },
      {
        id:'commons-salt', side:'British Parliament', title:'Question Number Six',
        date:'7 Apr 1930', location:'London',
        context:'A day after Dandi, Parliament wants to know the effect of Gandhi’s campaign. The India Secretary has a very short answer.',
        pin:'Question six concerns the effects of the campaign.',
        cast:[
          ['benn','William Wedgwood Benn','Benn','Secretary of State for India','Distinguish early reports from a judgment on the whole campaign.','We have reports from the Bombay Presidency. It is early to judge the effects.','Which districts does your report actually cover?',true],
          ['macdonald','Peter Macdonald','Macdonald','Member of Parliament','Press Benn for evidence behind his answer.','I asked about the effects of the campaign.','How much of this reply came from the route itself?',true],
          ['clerk','Table clerk','Clerk','Parliamentary clerk','Keep the question and the answer in their proper columns.','The question is six. The number of answers is another matter.','Who wrote “concluded” beside the campaign?',false],
          ['steno','Gallery reporter','Reporter','Parliamentary reporter','Catch anyone turning uncertainty into evidence of failure.','I heard “too early”. That is all I can print.','Who heard the minister predict an outcome?',false]
        ],
        opener:['My answer to question six is ready.','Does it cover the effect of Gandhi’s march?','It says the effect is too early to judge.','That was a short debate for such a long walk.'],
        chips:['Too early to judge what?','Which districts sent reports?'],
        notes:[{title:'Was this question really asked?', text:'On 7 April Peter Macdonald asked about Gandhi’s campaign in the Commons. Benn said its effects were still hard to assess.', source:'UK Parliament · Hansard, 7 April 1930', url:'https://hansard.parliament.uk/commons/1930-04-07/debates/a02c7ae5-7073-49a6-b39d-5b62ab8c77fa/CivilDisobedienceCampaign', later:false}]
      }
    ]
  },
  {
    event:'in-quit-india', eventTitle:'Quit India Movement', regions:['India'],
    aliases:['August Kranti','Bombay','Mumbai','Gowalia Tank','Congress','British Raj','Bharat Chhodo','Mahatma Gandhi'],
    rooms:[
      {
        id:'gowalia-tank', side:'Indian National Congress', title:'The August Resolution',
        date:'8 Aug 1942', location:'Bombay',
        context:'Congress has adopted its resolution in Bombay. A volunteer is trying to explain the call for British withdrawal to a crowd outside.',
        pin:'Keep the demand and the commitment to nonviolence together.',
        cast:[
          ['bapu','Mohandas Gandhi','Gandhi','Congress leader','Ask how the message will reach the crowd without losing its nonviolent intent.','Our appeal is for a nonviolent struggle for freedom.','What did you tell the people outside?',true],
          ['nehru','Jawaharlal Nehru','Nehru','Congress leader','Distinguish moving the resolution from the committee adopting it.','I moved the resolution. The committee decided it.','Are you reading my proposal or the adopted text?',true],
          ['delegate','Congress delegate','Delegate','Committee delegate','Ensure the call for immediate withdrawal stays in the summary.','The demand is for British rule to end now.','Why did you replace “now” with “eventually”?',false],
          ['volunteer','Hall volunteer','Volunteer','Volunteer','Repeat the message in plain words for the people outside.','The back of the crowd heard only the last two words.','Can you repeat the part about nonviolence?',false]
        ],
        opener:['What did the crowd outside hear?','They heard that I moved the resolution.','Did they hear that we adopted it?','They are still waiting for the verb.'],
        chips:['Who moved the resolution?','Keep nonviolence in the summary.'],
        notes:[
          {title:'What happened in Bombay?', text:'Gandhi launched the Quit India call on 8 August 1942, urging a struggle for independence from British rule.', source:'Press Information Bureau · Quit India', url:'https://www.pib.gov.in/newsite/printrelease.aspx?lang=2&reg=48&relid=169423', later:false},
          {title:'What was Nehru’s role?', text:'Jawaharlal Nehru moved the Quit India resolution at the All India Congress Committee meeting in Bombay.', source:'Prime Minister’s Office · Jawaharlal Nehru', url:'https://www.pmindia.gov.in/en/former_pm/shri-jawaharlal-nehru/', later:false}
        ]
      },
      {
        id:'india-office-wire', side:'British government', title:'The July Copy',
        date:'8 Aug 1942', location:'London',
        context:'The India Office has a July summary and a fresh report from Bombay. A junior clerk thinks they describe the same vote.',
        pin:'Check which Congress committee made each decision.',
        cast:[
          ['amery','Leo Amery','Amery','Secretary of State for India','Identify what your July answer to Parliament left open.','In July I said the Working Committee’s resolution awaited ratification.','Which committee met in Bombay?',true],
          ['churchill','Winston Churchill','Churchill','British prime minister','Demand an exact account of the request for withdrawal.','I need the wording of the demand and the date it was adopted.','Is that a fresh telegram or your previous briefing?',true],
          ['wire','Cable reader','Reader','Telegraph clerk','Trace the copy dated July and identify who sent the update.','I can read the dates even where the ink has run.','Which one says 8 August?',false],
          ['brief','Briefing secretary','Secretary','Ministerial secretary','Explain the difference between two similarly worded documents.','The two documents share a sentence. Their headings differ.','Who removed the committee names?',false]
        ],
        opener:['My July briefing has come back with today’s date.','Has the demand changed?','The name of the committee has.','That was the line I cut for space.'],
        chips:['Was the July decision final?','Read both committee names.'],
        notes:[{title:'What was still pending in July?', text:'On 30 July Amery told Parliament that the Congress Working Committee’s demand for immediate British withdrawal awaited approval by the wider committee.', source:'UK Parliament · Hansard, 30 July 1942', url:'https://hansard.parliament.uk/Commons/1942-07-30/debates/9d123dfc-37f5-410a-bf3d-ad2fd45bbe2d/PoliticalSituation', later:false}]
      }
    ]
  },
  {
    event:'in-independence', eventTitle:'Indian Independence', regions:['India'],
    aliases:['Partition','Transfer of power','Independence Day','British Raj','15 August 1947','Tryst with Destiny','Pakistan'],
    rooms:[
      {
        id:'midnight-assembly', side:'Constituent Assembly', title:'The Last Stroke',
        date:'14 Aug 1947', location:'New Delhi',
        context:'The Assembly meets late on 14 August. The clerk needs to date a pledge that will be taken after midnight.',
        pin:'The sitting and the pledge may carry different dates.',
        cast:[
          ['prasad','Rajendra Prasad','Prasad','Assembly president','Protect the order of proceedings and the moment of silence.','I opened this sitting on the fourteenth. It may run past midnight.','Which item follows the clock?',true],
          ['jawahar','Jawaharlal Nehru','Nehru','Assembly member','Explain why moving the pledge and taking it are separate acts.','I can move the pledge tonight. We will take it after midnight.','Which moment are you trying to date?',true],
          ['minute','Assembly clerk','Clerk','Minute keeper','Record both the opening date and the moment members take the pledge.','I have one page and a single space for the date.','May I draw another line?',false],
          ['clock','Hall attendant','Attendant','Timekeeper','Make everyone wait for the last stroke of the clock.','At the first stroke I still have eleven to count.','Who asked you to stand so soon?',false]
        ],
        opener:['The minutes should begin on 14 August.','The pledge must wait until after midnight.','Do I start a new page when the date changes?','You have eleven strokes to decide.'],
        chips:['Date the sitting and pledge separately.','Who moves the pledge?'],
        notes:[{title:'When was the pledge due?', text:'Rajendra Prasad chaired the 14 August sitting. Nehru proposed that members take their pledge after the final stroke of midnight.', source:'Constituent Assembly Debates · 14 August 1947', url:'https://www.constitutionofindia.net/debates/14-aug-1947/', later:false}]
      },
      {
        id:'last-viceroy', side:'British transfer office', title:'A Change of Title',
        date:'14 Aug 1947', location:'New Delhi and London',
        context:'The transfer of power takes effect at midnight. Two letters addressed to Mountbatten need different titles.',
        pin:'Use the office held on the delivery date.',
        cast:[
          ['mountbatten','Louis Mountbatten','Mountbatten','Viceroy of India','Make the staff distinguish your present office from tomorrow’s appointment.','I am Viceroy today. The letter for tomorrow concerns independent India.','When will the letter be delivered?',true],
          ['attlee','Clement Attlee','Attlee','British prime minister','Keep the two independent dominions distinct in the notice.','The Act provides for two independent dominions, India and Pakistan.','Which dominion is named on this letter?',true],
          ['protocol','Protocol officer','Protocol','Protocol officer','Match the title to the date and country on the envelope.','The governor-general’s stationery is ready.','Does this envelope say India?',false],
          ['post','Dispatch clerk','Clerk','Dispatch clerk','Prevent an old title from following a late letter across midnight.','I can hold the second envelope until morning.','Which office should sign for it?',false]
        ],
        opener:['Both envelopes are addressed to me.','One is for the office you leave tonight.','The other is for the office you take tomorrow.','Do I need two signatures?'],
        chips:['Which title changes tomorrow?','Check the delivery date.'],
        notes:[
          {title:'What changed at midnight?', text:'The transfer of power was brought forward to 15 August 1947. Mountbatten was Britain’s last viceroy in India.', source:'UK Parliament · The last viceroy', url:'https://www.parliament.uk/about/living-heritage/evolutionofparliament/legislativescrutiny/parliament-and-empire/collections1/collections2/mountbatten-the-last-viceroy/', later:false},
          {title:'What followed the transfer?', text:'The Act created the dominions of India and Pakistan. Mountbatten became India’s governor-general. Partition displaced millions of people.', source:'UK Parliament · Indian Independence Act', url:'https://www.parliament.uk/about/living-heritage/evolutionofparliament/legislativescrutiny/parliament-and-empire/collections1/collections2/1947-indian-independence-act/', later:true}
        ]
      }
    ]
  },
  {
    event:'in-1971', eventTitle:'1971 War · Dhaka', regions:['India'],
    aliases:['Indo-Pakistani War','Bangladesh Liberation War','Mukti Bahini','Vijay Diwas','Dacca','East Pakistan','India Pakistan'],
    rooms:[
      {
        id:'joint-command-dhaka', side:'Bangladesh and India', title:'Names on the Record',
        date:'16 Dec 1971', location:'Dhaka',
        context:'The joint delegation has reached Dhaka. A draft bulletin has room for one name where two forces must be acknowledged.',
        pin:'State who signs and whom they represent.',
        cast:[
          ['aurora','Jagjit Singh Aurora','Aurora','Joint forces commander','Keep the authority of the joint command clear.','I represent the Indian and Bangladesh forces in the eastern theatre.','Whose name is missing from the joint command?',true],
          ['khandker','A. K. Khandker','Khandker','Bangladesh forces representative','Ensure Bangladesh’s forces appear in the public record.','I am here on behalf of the Bangladesh forces.','Where does the draft acknowledge the Mukti Bahini?',true],
          ['radio','Radio editor','Editor','Broadcaster','Prepare a precise announcement without claiming the signing has happened.','I can announce the delegation’s arrival. I need confirmation for anything further.','Has anyone seen a signed copy?',false],
          ['liaison','Liaison officer','Liaison','Delegation liaison','Distinguish the representative list from the signature page.','The attendance sheet has more names than the instrument.','Which page are you reading from?',false]
        ],
        opener:['The bulletin says one army has arrived.','Then the bulletin has left us out.','I copied the name on the signature line.','That is the name of a person. Read the line beneath it.'],
        chips:['Who represents Bangladesh?','Read the joint command’s full name.'],
        notes:[
          {title:'Who represented the two forces?', text:'Aurora commanded the joint forces. Group Captain A. K. Khandker represented the Mukti Bahini in Dhaka.', source:'Banglapedia · War of Liberation', url:'https://en.banglapedia.org/index.php?title=War_of_Liberation%2C_The', later:false},
          {title:'Who signed?', text:'On 16 December 1971 Niazi signed the instrument of surrender in Dhaka. Aurora accepted it on behalf of the Indian and Bangladesh forces.', source:'Ministry of Defence · Government of India', url:'https://www.pib.gov.in/pressrelesedetailm.aspx?lang=2&prid=1782159&reg=48', later:true}
        ]
      },
      {
        id:'eastern-command-dhaka', side:'Pakistan Eastern Command', title:'The Witness Line',
        date:'16 Dec 1971', location:'Dhaka',
        context:'A ceasefire proposal and a draft surrender document are being discussed in Dhaka. A name appears on the first document as a witness.',
        pin:'Keep the two documents separate.',
        cast:[
          ['niazi','A. A. K. Niazi','Niazi','Eastern Command chief','Identify which document carries your signature and what it covers.','I signed the ceasefire proposal as commander in the east.','Is that the earlier proposal or the new draft?',true],
          ['farman','Rao Farman Ali','Farman Ali','Major general','Explain what you witnessed and check the record for overstatements.','My name appears as witness to the proposal.','What is written immediately above my name?',true],
          ['translator','Duty translator','Translator','Interpreter','Distinguish the words ceasefire and surrender in every copy.','A ceasefire and a surrender have different meanings.','Which term appears in your first paragraph?',false],
          ['records','Records officer','Records','Records officer','Keep the unsigned document from being filed as final.','I have one witnessed proposal and a separate draft.','Who placed the draft in the signed folder?',false]
        ],
        opener:['Identify the message before reading the names.','I witnessed the earlier proposal.','That one asks for a ceasefire.','Then I have attached the wrong cover sheet.'],
        chips:['Which document has a witness?','What is still a draft?'],
        notes:[
          {title:'What did Farman Ali witness?', text:'The published correspondence records Niazi’s ceasefire proposal with Major General Farman Ali listed as witness.', source:'Ministry of External Affairs · India–Pakistan documents', url:'https://www.mea.gov.in/Images/pdf/India-Pakistan-std.pdf#page=2253', later:false},
          {title:'What happened at the Racecourse?', text:'Niazi and Aurora signed the surrender document in Dhaka on 16 December, marking the end of Bangladesh’s Liberation War.', source:'Banglapedia · War of Liberation', url:'https://en.banglapedia.org/index.php?title=War_of_Liberation%2C_The', later:true}
        ]
      }
    ]
  }
]
