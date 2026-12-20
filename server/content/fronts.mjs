const campaign='https://www.nam.ac.uk/explore/battle-imphal'
const nam='National Army Museum'
const linkUp={title:'When did the road reopen?',text:'On 22 June 1944 troops coming south from Kohima met IV Corps. The siege of Imphal had lasted since early April.',url:campaign,source:nam,later:true}

export default [
  {event:'ww2-imphal',eventTitle:'Imphal & Kohima',regions:['India','WWII'],aliases:['Manipur','Nagaland','Burma','Northeast India','1944','U-Go','Indian National Army','INA'],
    rooms:[
      {id:'imphal-desk',side:'British Indian Army',title:'Imphal Dispatches',date:'12 Apr 1944',location:'Northeast India',
        context:'Imphal and Kohima are both under siege. An editor has combined two dispatches under one dateline. Families are waiting for news.',
        pin:'Keep the lists for the two garrisons separate.',
        cast:[
          ['slim','William Slim','Slim','Fourteenth Army commander','Make each speaker say which town they mean. Find the person who moves between them too easily.','I have two reports from two different towns. Both are under siege.','Which garrison sent your copy?',true],
          ['scoones','Geoffrey Scoones','Scoones','IV Corps commander','Defend the Imphal record. Ask how a Kohima dispatch got your signature.','My desk is at Imphal. Richards commands at Kohima.','Whose initials did you see on the Imphal sheet?',true],
          ['richards','Hugh Richards','Richards','Kohima garrison commander','Keep a record of the men at Kohima. Question any news that arrives without a date.','The Kohima list is ours. I have no list from Imphal.','Who told you the road was open?',true],
          ['dutta','Bina Dutta','Bina','Correspondence clerk','Ask for one signed copy before writing to families.','I have letters addressed to both places in the same bag.','Can you read back the town on that envelope?',false]],
        opener:['Who joined these two lists?','The heading says Imphal. The last page is from Kohima.','That page is mine. Keep the date with it.','I have families asking which address to use.'],
        chips:['Which list is from Kohima?','Who signed the first page?'],
        notes:[{title:'Who was surrounded?',text:'In early April 1944 the Japanese offensive isolated both garrisons. Scoones commanded IV Corps at Imphal and Richards commanded the Kohima garrison. Several Indian divisions fought at Imphal.',url:campaign,source:nam},linkUp]},
      {id:'fifteenth-dispatch',side:'Imperial Japanese Army',title:'The Missing Return',date:'12 Apr 1944',location:'Burma–India frontier',
        context:'The Japanese Fifteenth Army has advanced into northeast India. A dispute between commands has reached a clerk who must reconcile two accounts of the same delivery.',
        pin:'A dispatch slip proves only that something left the depot.',
        cast:[
          ['mutaguchi','Renya Mutaguchi','Mutaguchi','Fifteenth Army commander','Ask why the divisional return differs from the depot ledger. Hold the clerk to an exact date.','I have the dispatch entry in front of me. The column for receipt is empty.','Who marked the delivery complete?',true],
          ['sato','Kotoku Sato','Sato','31st Division commander','Dispute the figures sent from headquarters. Ask for a witness at the receiving end.','The figures in the ledger tell me nothing about what reached my division.','Can anyone here name the person who took delivery?',true],
          ['ito','Emi Ito','Ito','Records clerk','Trace the copies of the ledger. Ask who added the last line.','I left the last line blank. Someone filled it in after I made my copy.','Which version did you read?',false],
          ['hara','Akira Hara','Hara','Interpreter','Explain whether sent and delivered mean the same thing on the two copies.','My translation says it left the depot.','Where did you see the word received?',false]],
        opener:['The depot calls this a complete return.','Then let them show me a receipt.','There are two copies. Only one carries a date.','I translated the earlier one.'],
        chips:['What reached the division?','Who has the dated copy?'],
        notes:[{title:'Who led the offensive?',text:'Mutaguchi led Japan’s Fifteenth Army, with support from a division of the Indian National Army. Sato led the 31st Division at Kohima. The commanders clashed during the campaign. The ledger is fictional.',url:campaign,source:nam},linkUp]}
    ]},
  {event:'yorktown',eventTitle:'Siege of Yorktown',regions:['North America'],aliases:['American Revolution','British','Virginia'],
    rooms:[
      {id:'york-garrison',side:'British garrison',title:'White Flag',date:'17 Oct 1781',location:'Yorktown, Virginia',
        context:'The British have sent a flag of truce. A report has already reached the garrison calling it a surrender. The officers must settle what to tell their men.',
        pin:'Find out who called the proposal an agreement.',
        cast:[
          ['cornwallis','Charles Cornwallis','Cornwallis','British commander','Make clear what you requested and what remains undecided. Ask for the first account.','I asked Washington for time to discuss terms. We have no agreement yet.','Who says I signed anything?',true],
          ['ohara','Charles O’Hara','O’Hara','British second-in-command','Ask the garrison to distinguish a report from an order. Identify who has actually seen the letter.','A flag went up this morning. I have seen no terms from Washington.','Which words did the messenger use?',true],
          ['porter','Edmund Porter','Porter','Drummer','Remember the sound of the parley. Challenge anyone who claims to know the answer already.','I beat the parley. I was not present when the letter was read.','How could you have heard the reply from here?',false],
          ['bell','Thomas Bell','Bell','Garrison clerk','Separate what was sent from what was heard.','The register only records the outgoing letter.','Who added this note in the margin?',false]],
        opener:['Who sent word that we had signed?','Someone saw the white flag and ran ahead.','I was there. We asked for a parley.','I can strike out “agreed” if you give me a better word.'],
        chips:['What did Cornwallis request?','Has Washington answered?'],
        notes:[{title:'What was the flag for?',text:'A British drummer and an officer with a white flag signalled a request to negotiate on 17 October. Cornwallis proposed a pause and a meeting of officers.',source:'US National Park Service',url:'https://www.nps.gov/york/learn/historyculture/mooorehouseandarticle.htm'},
          {title:'Who led the surrender?',text:'On 19 October, O’Hara represented Cornwallis at the surrender ceremony.',source:'US National Park Service',url:'https://www.nps.gov/people/charles-cornwallis.htm',later:true}]}
    ]}
]
