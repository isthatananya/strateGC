// All dialogue is invented. The paired rooms may be set on different days.
// Each opener follows cast order. Last two seats are fictional composites.
export default [
  {
    event:'ww2-poland', eventTitle:'Invasion of Poland',
    regions:['Europe','WWII'], aliases:['World War II','WW2','1939','Second World War','Nazi Germany','Allies','Poland','Britain','France','Hitler'],
    rooms:[
      {
        id:'berlin-ultimatum', side:'Nazi Germany', title:'The Berlin Ultimatum',
        date:'3 Sep 1939', location:'Berlin, Germany',
        context:'Nazi Germany invaded Poland two days ago. Its propaganda falsely blamed Poland. Britain now demands a German withdrawal.',
        pin:'Read the British demand alongside the German reply.',
        cast:[
          ['ribbentrop','Joachim von Ribbentrop','Ribbentrop','German foreign minister','Account for the reply you gave the British ambassador. Expect questions about the missing pledge.','The ambassador has the government’s reply.','Which part of the note did London ask us to answer?',true],
          ['schmidt','Paul Schmidt','Schmidt','Foreign Office interpreter','Repeat the terms precisely. Point out any difference between receiving the note and accepting it.','I received the British note this morning. It required a commitment to withdraw.','Where does our reply promise to withdraw?',true],
          ['register','Registry clerk','Registry','Diplomatic records','Ask for the time of each exchange.','I have two entries, one for each document.','Which document arrived first?',false],
          ['translator','Translation editor','Editor','Translation office','Check whether the summary assigns responsibility accurately.','The translation says who sent the reply. The summary omits who invaded Poland.','Whose forces crossed the border?',false]
        ],
        opener:['Has the British ambassador received our reply?','Yes. His note asked for a withdrawal from Poland.','I have logged the exchange.','Who marked the demand as met?'],
        chips:['Did Germany promise to withdraw?','Read the original demand.'],
        notes:[
          {title:'Who invaded Poland?',text:'Nazi Germany invaded Poland on 1 September 1939. Nazi officials used fabricated allegations to justify the aggression. Britain and France declared war on Germany on 3 September.',source:'United States Holocaust Memorial Museum',url:'https://encyclopedia.ushmm.org/content/en/article/invasion-of-poland-fall-1939',later:false},
          {title:'Who received the ultimatum?',text:'Foreign Office interpreter Paul Schmidt later testified that he received Britain’s ultimatum. Foreign Minister Ribbentrop handled the German response.',source:'Yale Law School · Nuremberg testimony',url:'https://avalon.law.yale.edu/imt/03-28-46.asp',later:false}
        ]
      },
      {
        id:'london-deadline', side:'Allies', title:'Eleven in London',
        date:'3 Sep 1939', location:'London, Britain',
        context:'Britain’s deadline has passed. The public is waiting for an explanation of why Britain is at war with Germany.',
        pin:'The deadline was 11 a.m. British Summer Time.',
        cast:[
          ['chamberlain','Neville Chamberlain','Chamberlain','British prime minister','Explain what assurance Britain sought and why the deadline mattered.','I have told the country that we are at war with Germany.','Would our listeners know why Poland is central to this?',true],
          ['halifax','Lord Halifax','Halifax','British foreign secretary','Hold the draft to the instructions you sent to the ambassador in Berlin.','We required a clear undertaking to withdraw German forces from Poland.','When did that assurance have to reach London?',true],
          ['broadcast','Broadcast assistant','Broadcast','Radio desk','Ask what a listener who missed the opening needs to hear.','Listeners joining now have heard the hour but missed the reason.','Could we read the condition once more?',false],
          ['wire','Cable reader','Cables','Foreign Office cables','Check each dispatch against the deadline.','A reply reached the ambassador. It contained no promise of withdrawal.','Which cable contains an assurance?',false]
        ],
        opener:['The broadcast is over.','Keep the final note beside the transcript.','A listener asks whether Berlin replied.','They want to know if Germany agreed to leave Poland.'],
        chips:['What did Britain demand?','Which deadline mattered?'],
        notes:[
          {title:'What did the ultimatum require?',text:'Halifax instructed Britain’s ambassador to seek assurances of German withdrawal from Poland. They had to reach London by 11 a.m. on 3 September.',source:'Yale Law School · British War Blue Book, no. 118',url:'https://avalon.law.yale.edu/wwii/blbk118.asp',later:false},
          {title:'What did listeners hear?',text:'Chamberlain announced by radio that Britain was at war with Germany after the deadline passed without the required commitment.',source:'Yale Law School · Chamberlain’s broadcast',url:'https://avalon.law.yale.edu/wwii/gb3.asp',later:false}
        ]
      }
    ]
  },
  {
    event:'ww2-britain', eventTitle:'Battle of Britain',
    regions:['Europe','WWII'], aliases:['WW2','World War II','1940','Blitz','London','RAF','Germany','Luftwaffe','England'],
    rooms:[
      {
        id:'fighter-command', side:'Allies', title:'Fighter Command',
        date:'7 Sep 1940', location:'Southern England',
        context:'German aircraft have attacked London. Reports from across southeast England are reaching the same desk.',
        pin:'A second sighting could describe the same aircraft.',
        cast:[
          ['dowding','Hugh Dowding','Dowding','Head of RAF Fighter Command','Ask the desk to reconcile two accounts before accepting a total.','Fighter Command receives reports from several sources. They can overlap.','Do the times support two separate sightings?',true],
          ['park','Keith Park','Park','Commander of No. 11 Group','Explain what your group observed over southeast England. Challenge a sweeping conclusion.','My group covers the southeast. I can speak for our reports.','Who checked the London report against ours?',true],
          ['plotter','Operations plotter','Plotter','Operations room','Point out the time written on each slip.','The first slip arrived last. Look at the time in the margin.','When did the observer actually see them?',false],
          ['observer','Observer liaison','Liaison','Civilian reporting desk','Make sure the account from London is heard.','The London report describes the raid over the city.','Does the map show where people reported damage?',false]
        ],
        opener:['Why are there two entries here?','One came through 11 Group.','Both refer to London.','The times are only a minute apart.'],
        chips:['Compare the two sightings.','What did London report?'],
        notes:[
          {title:'Who led Fighter Command?',text:'Hugh Dowding led RAF Fighter Command. Keith Park commanded 11 Group, which bore much of the fighting over southeast England.',source:'Imperial War Museums · Battle of Britain memorial',url:'https://memorials.iwm.org.uk/memorial/38895',later:false},
          {title:'Why London?',text:'On 7 September the Luftwaffe began a period of large-scale raids on London by day and night.',source:'Royal Air Force Museum',url:'https://www.rafmuseum.org.uk/our-collection/supporting-research/online-exhibitions/introduction-to-the-phases-of-the-battle-of-britain/',later:false}
        ]
      },
      {
        id:'luftwaffe-estimates', side:'Nazi Germany', title:'Conflicting Estimates',
        date:'7 Sep 1940', location:'Occupied France',
        context:'As Nazi Germany bombs London, two German air commanders disagree about how many British fighters remain. The figures rest on inflated claims.',
        pin:'Identify the source of each estimate.',
        cast:[
          ['kesselring','Albert Kesselring','Kesselring','Commander of Air Fleet 2','Explain why you accepted the low estimate. Identify the assumption behind it.','I accepted the lower estimate from the intelligence staff.','Which figures do you dispute?',true],
          ['sperrle','Hugo Sperrle','Sperrle','Commander of Air Fleet 3','Question the reported losses. Ask whose evidence contradicts the estimate.','I doubt the lower figure. Other reports suggest more aircraft remain.','Who verified each claimed loss?',true],
          ['analyst','Records analyst','Analyst','Returns office','Trace the calculation back to the original claims.','The calculation subtracts every reported loss from a starting estimate.','Did anyone check for duplicate claims?',false],
          ['reader','Press reader','Reader','News desk','Ask what the figures leave out about civilians in London.','The figures tell us nothing about the people under the bombs.','Where are the reports of civilian harm?',false]
        ],
        opener:['The estimate has fallen again.','I still dispute it.','These losses come from crew reports.','Why is the draft calling them confirmed?'],
        chips:['Who checked the claims?','What happened to civilians?'],
        notes:[
          {title:'Why did the estimates differ?',text:'German intelligence overstated British losses and underestimated production. Kesselring accepted its low estimate of British fighter strength. Sperrle disputed it.',source:'RAF Historical Society · The Battle Re-thought',url:'https://assets.rafmuseum.org.uk/documents/Research/RAF-Historical-Society-Journals/Bracknell-No-1-Battle-of-Britain.pdf#page=35',later:false}
        ]
      }
    ]
  },
  {
    event:'ww2-pearl-harbor', eventTitle:'Attack on Pearl Harbor',
    regions:['Pacific','WWII'], aliases:['WW2','World War II','1941','Japan','United States','Hawaii','Hawaiʻi','Pearl Harbour','Oahu'],
    rooms:[
      {
        id:'hawaii-emergency', side:'United States', title:'The Governor’s Office',
        date:'7 Dec 1941', location:'Honolulu, Hawaiʻi',
        context:'After Japan’s attack on Pearl Harbor, officials in the US territory of Hawaiʻi must explain the transfer of power to the military.',
        pin:'Residents need to know who now exercises authority.',
        cast:[
          ['poindexter','Joseph Poindexter','Poindexter','Territorial governor','Explain the transfer of authority and answer questions about civilian rights.','I invoked emergency powers after the attack. Military authorities now govern the territory.','What have we told residents about the change?',true],
          ['short','Walter Short','Short','Military governor','State your new office clearly. Distinguish orders from reports.','As military governor, I am responsible for the orders issued under martial law.','Does the notice say who issued it?',true],
          ['civil','Civil clerk','Clerk','Territorial office','Ask which protections residents have lost.','I have questions from families about challenging a detention.','Where does the notice explain their rights?',false],
          ['bulletin','Bulletin editor','Editor','Public information','Demand plain language for the radio bulletin.','People are asking who is in charge tonight.','Can a listener tell where that authority came from?',false]
        ],
        opener:['The territory is under martial law.','The military has assumed control.','Families are asking about their rights.','Our notice only names the new governor.'],
        chips:['Who now governs Hawaiʻi?','What changed for residents?'],
        notes:[
          {title:'What changed in Hawaiʻi?',text:'After the attack, Governor Joseph Poindexter invoked emergency powers. Martial law placed Walter Short in control and suspended habeas corpus, a safeguard against unlawful detention.',source:'National Park Service · Detention in Hawaiʻi',url:'https://www.nps.gov/havo/learn/historyculture/japanese-detention.htm',later:false}
        ]
      },
      {
        id:'combined-fleet', side:'Imperial Japan', title:'The Fleet Report',
        date:'8 Dec 1941', location:'Pacific Ocean · Japan time',
        context:'Japan attacked Pearl Harbor on 7 December in Hawaiʻi. Across the date line, Japanese officers are reading incomplete accounts of the damage.',
        pin:'Check which ships were actually in port.',
        cast:[
          ['yamamoto','Isoroku Yamamoto','Yamamoto','Combined Fleet commander','Ask whether the report supports its conclusion about the whole US fleet.','My question concerns the whole Pacific Fleet. This account covers the harbor.','Which ships are missing from that account?',true],
          ['nagumo','Chūichi Nagumo','Nagumo','Carrier force commander','Keep the report within what the returning crews could see.','The crews reported battleships. They saw no US carriers in port.','Who supplied the claim about the carriers?',true],
          ['radio','Radio clerk','Radio','Fleet communications','Check the dates written on the messages.','The local date in Hawaiʻi was still the seventh.','Whose clock did the writer use?',false],
          ['logbook','Log keeper','Log keeper','Fleet records','Challenge anyone who converts an absence into a loss.','The carrier column is empty. I have no loss to record there.','What evidence would justify filling that space?',false]
        ],
        opener:['Whose account covers the carriers?','None appeared in the harbor reports.','I have checked the dates on both messages.','The draft still refers to the entire fleet.'],
        chips:['Which ships were absent?','Why are there two dates?'],
        notes:[
          {title:'What did the reports miss?',text:'The United States’ Pacific Fleet carriers were at sea when Japan attacked Pearl Harbor. Heavy damage to battleships left the carriers unaccounted for in reports from the harbor.',source:'National Park Service · Pearl Harbor',url:'https://www.nps.gov/wwii/learn/historyculture/pearl-harbor.htm',later:false},
          {title:'Who commanded the forces?',text:'Combined Fleet commander Isoroku Yamamoto developed the attack plan. Vice Admiral Chūichi Nagumo commanded the force that carried it out.',source:'US Naval History and Heritage Command',url:'https://www.history.navy.mil/research/library/online-reading-room/title-list-alphabetically/p/the-pearl-harbor-attack-7-december-1941.html',later:false}
        ]
      }
    ]
  },
  {
    event:'ww2-hiroshima', eventTitle:'Atomic Bombing of Hiroshima',
    regions:['East Asia','WWII'], aliases:['World War II','WW2','1945','Japan','United States','Red Cross','atomic bomb','Hiroshima survivors'],
    rooms:[
      {
        id:'hiroshima-announcement', side:'US government', title:'The Public Statement',
        date:'6 Aug 1945', location:'Washington, DC · US communications',
        context:'The United States has dropped an atomic bomb on Hiroshima. A presidential statement describes the attack. The civilian toll remains unknown.',
        pin:'Separate the government announcement from reports by witnesses.',
        cast:[
          ['truman','Harry S. Truman','Truman','US president','Identify what the official announcement establishes. Acknowledge its limits.','The statement announces that the United States used an atomic bomb on Hiroshima.','What have we heard from the city itself?',true],
          ['stimson','Henry Stimson','Stimson','US secretary of war','Distinguish the report you transmitted from any account of injuries in the city.','I sent the initial report to the President. It gives no full count of civilian casualties.','Who has supplied an independent account?',true],
          ['press','Press clerk','Press','White House press office','Point out where a draft implies knowledge the office lacks.','The statement identifies Hiroshima. We lack a full picture of conditions there.','Where would a reader find the source for that figure?',false],
          ['reporter','Press correspondent','Reporter','Washington press corps','Ask about the people whose homes and workplaces were in Hiroshima.','Readers will ask what happened to families in the city.','Has anyone spoken with a hospital in Hiroshima?',false]
        ],
        opener:['The announcement names Hiroshima.','We have confirmation of the bombing.','Reporters want a figure for civilian casualties.','Whose account from the city have you received?'],
        chips:['What does the statement confirm?','Who has heard from civilians?'],
        notes:[
          {title:'What did the US announce?',text:'On 6 August Truman announced the atomic bombing of Hiroshima. His statement described the city in military terms and gave no accounting of civilian casualties.',source:'Harry S. Truman Presidential Library',url:'https://www.trumanlibrary.gov/library/public-papers/93/statement-president-announcing-use-bomb-hiroshima',later:false}
        ]
      },
      {
        id:'hiroshima-relief', side:'Red Cross relief', title:'A Telegram from Hiroshima',
        date:'30 Aug 1945', location:'Hiroshima and Tokyo, Japan',
        context:'Weeks after the US atomic bombing, a Red Cross delegate reports the continuing needs of survivors in Hiroshima. His telegram reaches Tokyo.',
        pin:'Keep the urgent appeal attached to the witness report.',
        cast:[
          ['bilfinger','Fritz Bilfinger','Bilfinger','Red Cross delegate','Describe what you witnessed in Hiroshima. Keep requests for help prominent.','In Hiroshima I saw that survivors still urgently need medical help.','Has Tokyo received the appeal in full?',true],
          ['junod','Marcel Junod','Junod','Head of the ICRC delegation in Japan','Organize relief from Tokyo. Distinguish a request for supplies from a delivery.','I am arranging assistance from Tokyo. I need a clear account of what has arrived.','Who can confirm receipt in Hiroshima?',true],
          ['relief','Relief coordinator','Coordinator','Supplies desk','Check that the list distinguishes requested supplies from delivered ones.','This is the list of requests. The delivery column remains open.','Which entry comes from a receipt?',false],
          ['telegram','Telegram clerk','Clerk','Communications desk','Keep the date, sender and destination attached to the account.','I have a telegram addressed to Tokyo dated 30 August.','Did we acknowledge the message or the delivery?',false]
        ],
        opener:['People here still need urgent care.','I have your appeal in Tokyo.','Someone has written “received” on the list.','That stamp is for the telegram.'],
        chips:['What did Bilfinger witness?','Has any delivery been confirmed?'],
        notes:[
          {title:'What did the telegram request?',text:'Fritz Bilfinger arrived in Hiroshima on 29 August and appealed for urgent relief the next day. Marcel Junod organized the response from Tokyo.',source:'International Review of the Red Cross · Hiroshima report',url:'https://international-review.icrc.org/sites/default/files/irc97_18.pdf#page=1',later:false}
        ]
      }
    ]
  },
  {
    event:'ww2-nagasaki', eventTitle:'Atomic Bombing of Nagasaki',
    regions:['East Asia','WWII'], aliases:['World War II','WW2','1945','Japan','United States','Urakami','atomic bomb','Nagasaki survivors','Potsdam'],
    rooms:[
      {
        id:'nagasaki-relief', side:'Civilian relief', title:'The Urakami Register',
        date:'9 Aug 1945', location:'Nagasaki, Japan',
        context:'After the US atomic bombing of Nagasaki, medical workers care for survivors. This imagined exchange connects two separate institutions.',
        pin:'Preserve names and locations so families can find one another.',
        cast:[
          ['nagai','Takashi Nagai','Nagai','Nagasaki Medical College physician','Speak for the college relief team. Make sure records retain their place of origin.','Surviving staff from the medical college are caring for the injured.','Which entries came from our college team?',true],
          ['akizuki','Tatsuichirō Akizuki','Akizuki','Physician at an Urakami clinic','Distinguish patients already in your care from people arriving after the bombing.','There were patients in our clinic before the explosion. I have their register.','Does this copy include people already here this morning?',true],
          ['ward','Ward assistant','Assistant','Clinic records','Keep names on the original list until each entry can be checked.','I can match these names only if the location stays beside them.','Which building does this page belong to?',false],
          ['families','Family liaison','Liaison','Family inquiries','Ask how a family can trace someone across two lists. Protect private details.','Families need a place to ask for news in person.','Can we direct them to the right desk without posting names?',false]
        ],
        opener:['Please keep the college records together.','I have a separate register from the clinic.','One page has lost its heading.','Families are asking where to enquire.'],
        chips:['Which register is from the clinic?','How can families ask privately?'],
        notes:[
          {title:'Who organized relief at the college?',text:'Despite his injuries, physician Takashi Nagai led surviving medical college staff in caring for people hurt by the bombing.',source:'Nagasaki Atomic Bomb Museum',url:'https://qrkaisetsu.nagasakipeace.jp/index.php?lid=2&pid=27',later:false},
          {title:'Where was Dr Akizuki?',text:'Physician Tatsuichirō Akizuki was treating a patient at a tuberculosis clinic in Urakami when the atomic bomb exploded on 9 August.',source:'University of Nebraska–Lincoln · Beverly Keever, News Zero',url:'https://keever.unl.edu/wp-content/uploads/2021/12/ms0363-news-zero.pdf#page=80',later:false}
        ]
      },
      {
        id:'tokyo-council', side:'Japanese government', title:'The Night Council',
        date:'9 Aug 1945', location:'Tokyo, Japan',
        context:'News of the Nagasaki bombing and Soviet entry into the war against Japan has reached Tokyo. Japan’s leaders disagree over surrender terms.',
        pin:'Record which terms have been proposed and which have been accepted.',
        cast:[
          ['suzuki','Kantarō Suzuki','Suzuki','Japanese prime minister','Explain why the council still needs a decision. Ask which conditions divide it.','The council remains divided over the conditions for accepting the Potsdam Declaration.','Can anyone identify a position the whole council accepts?',true],
          ['togo','Shigenori Tōgō','Tōgō','Japanese foreign minister','Explain your proposal about the emperor. Challenge claims that Japan has already surrendered.','I favor accepting the declaration with a condition concerning the emperor.','Which other conditions are still being urged?',true],
          ['minute','Council recorder','Recorder','Council secretariat','Keep proposals separate from a decision in the minutes.','I have recorded a proposal. The decision line remains blank.','Who authorized the word “agreed”?',false],
          ['diplomatic','Diplomatic clerk','Clerk','Foreign ministry','Ask which message, if any, has been sent abroad.','The draft before me has no record of transmission.','Has any reply actually left this office?',false]
        ],
        opener:['We have yet to settle the terms.','My proposal concerns the position of the emperor.','I have recorded it under discussion.','The draft reply already says “agreed”.'],
        chips:['What is still disputed?','Has a decision been made?'],
        notes:[
          {title:'Why was the council divided?',text:'At a late meeting on 9 August, Japanese leaders debated conditions for accepting the Potsdam Declaration. The emperor’s position was a central question.',source:'National Security Archive · Zenshirō Hoshina’s account',url:'https://nsarchive.gwu.edu/documents/atomic-bomb-end-world-war-ii/075.pdf#page=1',later:false},
          {title:'How do historians interpret the decision?',text:'Historians continue to debate the relative weight of the atomic bombings, Soviet entry into the war and Japan’s internal political divisions in the surrender decision.',source:'National Security Archive · George Washington University',url:'https://nsarchive.gwu.edu/briefing-book/nuclear-vault/2025-08-05/atomic-bombings-japan-and-end-world-war-ii-80-years-later',later:true}
        ]
      }
    ]
  }
]
