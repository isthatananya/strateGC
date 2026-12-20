import {icon,art,registerArt,artUrl,esc,btn,ib,ruleCopy} from './ui.js'
import {receipt} from './receipt.js'
import {discovery} from './feed.js'
import {currentProgress,levelFor} from './progress.js'

const $=s=>document.getElementById(s)
const stage=$('stage'),dialog=$('modal'),input=$('text'),log=$('log')
const pathFor=r=>'/events/'+r.event+'/'+r.id
const gameUrl=c=>'/api/game/'+c
const nonce=()=>Array.from(crypto.getRandomValues(new Uint8Array(12)),b=>b.toString(16).padStart(2,'0')).join('')
const person=id=>room.cast.find(c=>c.id===id)
const name=id=>person(id)?.name||'Unknown'
const msg=id=>state.messages.find(m=>m.id===id)
const norm=t=>t.normalize('NFD').replace(/\p{Diacritic}|[^\p{Letter}\p{Number}]/gu,'').toLowerCase()
const noteList=()=>room.notes.concat(state?.later||[])
const current=()=>state?.round
const draftKey=()=> 'draft-'+current()
const saved=(key,val)=>val==null?localStorage.getItem('wam-'+key):localStorage.setItem('wam-'+key,val)
const regions=['All','India','WWII','South Asia','Europe','North America','Africa','Oceania']
const ballot=()=>['vote','runoff'].includes(state?.phase)
const roleVisible=()=>sessionStorage.getItem('hide-role')!=='yes'
let state,room,rooms=[],lanOrigin,offset=0,pollTimer,generation=0,working=false,activeSheet='',replyTo,noticeTimer,offline=false,selected='',region='All',showingList=false,follow=true
let pending, retried=false, accessibleCount=0, leaveAction,feed,unlocked,prediction=''
document.querySelectorAll('[data-icon]').forEach(e=>e.innerHTML=icon(e.dataset.icon))
const appearance=()=>document.documentElement.dataset
function updateThemeTools(){
  const dark=appearance().theme==='dark'
  const label=dark?'Switch to light mode':'Switch to dark mode'
  for(const button of document.querySelectorAll('[data-do="theme"]')){
    button.title=label
    button.setAttribute('aria-label',label)
    button.innerHTML=icon(dark?'sun':'moon',20)+(button.classList.contains('menu')?label:'')
  }
  for(const button of document.querySelectorAll('[data-do="palette"]')){
    button.setAttribute('aria-pressed',String(button.dataset.value===appearance().appearance))
  }
}
function palette(){
  return '<h3>Appearance</h3><div class="palette" role="group" aria-label="Appearance">'+
    [['system','display','Device'],['light','sun','Light'],['dark','moon','Dark']].map(([value,i,label])=>
      btn('palette',icon(i,17)+label,'','data-value="'+value+'"')).join('')+'</div>'
}
window.addEventListener('appearancechange',updateThemeTools)
updateThemeTools()
function notice(text,delay=3500){
  clearTimeout(noticeTimer)
  $('toast').textContent=text
  $('toast').hidden=false
  noticeTimer=setTimeout(()=>$('toast').hidden=true,delay)
}
function close(){
  dialog.close(); activeSheet=''
}
function sheet(id,title,html){
  $('mtitle').textContent=title
  $('content').innerHTML=html
  activeSheet=id
  updateThemeTools()
  if(!dialog.open) dialog.showModal()
  dialog.scrollTop=0
}
dialog.oncancel=()=>{activeSheet=''}
dialog.onclick=e=>{if(e.target===dialog){
  const b=dialog.getBoundingClientRect()
  if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom) close()
}}
async function request(url,data){
  const resp=await fetch(url,{...data&&{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)},signal:AbortSignal.timeout(8500)})
  const body=await resp.json()
  if(!resp.ok) throw Object.assign(Error(body.error||'Room unavailable'),{status:resp.status})
  return body
}
function warning(err){notice(err.status?err.message:'Connection interrupted. Please retry.')}
function route(url,replace=false){
  if(url!==location.pathname) history[replace?'replaceState':'pushState'](null,'',url)
}
function remember(){
  if(current()&&state.me){
    sessionStorage.setItem(draftKey(),input.value)
    sessionStorage.setItem('scroll-'+current(),JSON.stringify({pos:log.scrollTop,follow}))
  }
}
function setList(value){
  showingList=value
  $('shell').hidden=value
  $('discover').hidden=!value
  if(value)feed.show()
}
function archive(){
  const q=norm($('search').value)
  const pool=feed.events.flatMap(g=>g.rooms).filter(r=>(region==='All'||r.regions.includes(region)) &&
    norm([r.title,r.side,r.event,r.eventTitle,r.date,r.location,...r.aliases,...r.cast.map(c=>c.name)].join(' ')).includes(q))
  $('regions').innerHTML=regions.map(v=>btn('region',v,v===region?'chosen':'','data-value="'+v+'"')).join('')
  $('events').innerHTML=pool.map((r,i)=>`
    ${pool[i-1]?.event!==r.event?`<h3>${esc(r.eventTitle)}<span>${esc(r.date.split(' ').slice(2).join(' '))}</span></h3>`:''}
    <button data-do="open" data-id="${r.id}" class="event ${room===r?'active':''}" ${room===r?'aria-current="page"':''}>
      ${art(r.id)}<span class="eventtext"><strong>${esc(r.side)}</strong><small>${esc(r.title)}</small></span><span class="eventdate">${r.date.split(' ').slice(0,2).join(' ')}</span>
    </button>`).join('')||'<div class="empty">No matching events.'+btn('clear','Clear search')+'</div>'
  const live=saved('party')
  $('party').innerHTML=btn('friends',icon('users')+'Play with friends','primary')+
    (live&&live!==state?.code?btn('resume',icon('join',17)+'Return to '+esc(live),'resume'): '')
}
async function loadPage(){
  const path=location.pathname
  if(path==='/'||path==='/events'||path.startsWith('/events/view/')){
    listPage(true)
    if(path.startsWith('/events/view/'))feed.openEvent(path.split('/')[3])
    return
  }
  if(path.startsWith('/play/')) return openCode(path.split('/')[2],true)
  if(path.startsWith('/join/')){
    await practice(rooms[0],true,true)
    return friends('join',path.split('/')[2])
  }
  const r=rooms.find(x=>pathFor(x)===path)
  if(!r){
    await practice(rooms[0],true)
    sheet('missing','That invite doesn’t exist',`<p>Choose any room from the events list to play.</p>${btn('events','All events','primary')}`)
    return
  }
  await practice(r,true)
}
async function practice(r,replace=false,keepPath=false,reset=false){
  const gen=++generation
  clearTimeout(pollTimer)
  const savedCode=saved('practice-'+r.id)
  try{
    let game
    if(savedCode&&!reset){
      try{game=await request(gameUrl(savedCode))}catch(e){if(![403,404,410].includes(e.status)) throw e}
    }
    if(!game||!game.practice) game=await request('/api/create',{room:r.id,practice:true})
    if(gen===generation) enter(game,replace,keepPath)
  }catch(e){if(gen===generation) recovery(e)}
}
async function openCode(code,replace=false){
  const gen=++generation
  try{
    const game=await request(gameUrl(code))
    if(gen===generation) enter(game,replace)
  }catch(e){if(gen===generation) recovery(e)}
}
function recovery(e){
  if(!state) {room=rooms[0];archive()}
  if([403,404,410].includes(e.status)) saved('party','')
  sheet('error','Room unavailable',`<p>${esc(e.status?e.message:'Couldn’t reach the game server.')}</p><div class="row">${btn('reload','Retry')}${btn('practice','Open practice','primary')}</div>`)
}
function enter(game,replace=false,keepPath=false){
  remember();close();setList(false)
  clearTimeout(pollTimer)
  room=rooms.find(r=>r.id===game.room)
  state=null;working=false;replyTo=null;pending=null;retried=false;offline=false;selected=''
  saved('room',room.id)
  feed.visit(room)
  if(game.practice) saved('practice-'+room.id,game.code)
  else saved('party',game.code)
  if(!keepPath) route(game.practice?pathFor(room):'/play/'+game.code,replace)
  apply(game)
  archive()
  requestAnimationFrame(()=>$('events').querySelector('.active')?.scrollIntoView({block:'nearest'}))
}
async function poll(gen){
  if(gen!==generation || !state) return
  try {
    const data=await request(gameUrl(state.code))
    if(gen!==generation||current()!==data.round)return
    if(offline){notice('Back in the chat');offline=false}
    if(data.rev>state.rev) apply(data)
    else schedule()
  }catch(e){
    if(gen!==generation)return
    if(e.status===404||e.status===410||e.status===403) return recovery(e)
    if(!offline) notice('Connection lost. Reconnecting…')
    offline=true;pollTimer=setTimeout(()=>poll(gen),2000)
  }
}
function schedule(){
  clearTimeout(pollTimer)
  if(!state||state.phase==='result') return
  const delay=state.due||state.deadline
  if(state.practice&&!delay)return
  const gen=generation
  pollTimer=setTimeout(()=>poll(gen),Math.max(70,Math.min(850,(delay||Infinity)-Date.now()-offset+50)))
}
async function command(type,extra={},retry=null){
  if(working)return
  working=true
  const gen=generation,game=state
  const body=retry||{type,nonce:nonce(),round:game.round,phase:game.phase,...extra}
  if(type==='send'){
    pending=body;retried=false; sizeInput()
  }
  try{
    const data=await request(gameUrl(game.code),body)
    if(gen!==generation)return
    if(type==='leave'){saved('party','');return practice(room,true)}
    if(type==='rematch'){generation++;return enter(data)}
    if(type==='send'){
      if(input.value.trim()===body.text) input.value=''
      sessionStorage.setItem(draftKey(),input.value)
      pending=null;replyTo=null;follow=true
    }
    if(data.rev>=state.rev)apply(data)
    if(type==='predict'&&state.phase==='chat'&&activeSheet==='predict'){
      close()
      notice('Prediction locked. Only you can see it.')
    }
  }catch(err){
    if(gen!==generation)return
    if(type==='send'){
      if(!err.status){retried=true;notice('Message not confirmed. Retry to check delivery.')}
      else {pending=null;warning(err)}
    } else warning(err)
    poll(gen)
  }finally{
    if(gen===generation){
      working=false
      if(state.phase==='chat'){composer();if(type==='send'&&matchMedia('(min-width:820px)').matches) input.focus()}
    }
  }
}
function apply(game){
  const old=state, transition=old?.phase!==game.phase
  const fresh=transition||!old
  offset=game.now-Date.now()
  if(fresh){
    close();selected=''
    if(old?.phase==='chat')remember()
  }
  state=game
  if(fresh&&game.phase==='result')unlocked=feed.finish(game)
  if(game.phase==='chat'&&old?.phase==='chat'&&!old.me.mission?.questioned&&game.me.mission?.questioned){
    notice('Question complete. Finish the vote to earn your card.')
  }
  if(transition && old){
    const announcement=document.createElement('div')
    announcement.textContent=({chat:'Discussion is open.',vote:'Voting is open.',runoff:'The vote tied. A runoff is open.',result:'Round over. '+name(game.result?.loser)+(game.result?.reason==='moderation'?' was removed by the moderator.':' was kicked.')})[game.phase] || ''
    $('spoken').append(announcement)
  }
  document.title=room.title+' · strateGC'
  stage.className=game.phase
  $('foot').hidden=game.phase==='lobby'
  if(game.phase==='lobby') lobby()
  else {
    if(fresh){
      header()
      if(game.phase==='chat'){
        const stored=JSON.parse(sessionStorage.getItem('scroll-'+current())||'null')
        follow=stored?.follow??true
        input.value=sessionStorage.getItem(draftKey())||''
        accessibleCount=game.messages.length
        if(!old)$('spoken').replaceChildren()
        if(stored&&!follow) requestAnimationFrame(()=>log.scrollTop=stored.pos)
      }else follow=true
    }
    renderSide()
    renderMessages(fresh)
    actions()
    updateTimer()
    if(old?.phase==='lobby'&&game.phase==='chat') roleSheet()
    if(game.phase==='result'&&saved('party')===game.code){saved('party','');archive()}
  }
  schedule()
}
function header(){
  $('top').innerHTML=ib('events','back','All events','id="back"')+
    `<button class="nameplate" data-do="info">${art(room.id)}<span><strong>${esc(room.title)} ${icon('lock',15)}</strong><small>${room.date}<i>·</i>4 members</small></span></button>
    <div id="headTools"></div>${ib('info','info','Room information','id="info"')}${ib('menu','dots','More options')}`
  $('pin').innerHTML=icon('pin',17)+'<span>'+esc(room.pin)+'</span>'+icon('down',15)
}
function roleMarkup(){
  const {me}=state,seen=roleVisible()
  const out=me.role==='Outsider'
  return `<section class="role ${seen?out?'outsider':'insider':'concealed'}">
    <div class="eyebrow">${icon('lock',14)}Your role ${ib('hideRole',seen?'eye':'hide',seen?'Hide role':'Show role')}</div>
    ${seen?`${out?'':art(me.id)}<h2>${me.role}</h2><div class="as">${out?'Your cover':'Playing as'}<br><strong>${esc(name(me.id))}</strong></div>
    <p>${out?'Speak as yourself behind a borrowed name. Blend in and survive the vote.':esc(me.brief)}</p>`:`<h2>Hidden</h2><p>Tap the eye to see your private role.</p>`}
  </section>`
}
function renderSide(){
  const {me,result}=state
  const mission=state.phase==='chat'&&me.mission&&roleVisible()?missionPreview():''
  $('side').innerHTML=`<div class="sideTitle"><h2>Group info</h2>${ib('rules','help','How to play')}</div>`+roleMarkup()+mission+`<div class="cast"><h3>Group members <span>4</span></h3>`+
    room.cast.map(c=>`<button class="person" data-do="person" data-id="${c.id}">${art(c.id)}
      <span><strong>${esc(c.name)}${me.id===c.id?' <em>You</em>':''}</strong><small>${result?result.roles[c.id]+' · '+(result.loser===c.id?'Kicked':'Winner'):esc(c.job)}</small></span></button>`).join('')+
    `</div><button class="history" data-do="notes">${icon('book')}<span>What was real?</span>${icon('arrow',16)}</button>
    ${btn('switchSide',icon('swap',18)+'Other perspectives','secondary full')}
    ${btn('moderator',icon('shield',16)+'Chat moderator','modInfo')}
    <div class="disclosure">Fictional reenactment · Scripted bots</div>`
}
function roleSheet(){
  sheet('role','Your secret role',roleMarkup()+`<p>Find the outsider and keep suspicion off yourself. Whoever gets kicked loses. Everyone else wins.</p>
    <small>Open Missions for a private prediction and a character challenge. The moderator warns once before removing a player for abuse or spam.</small>
    <small class="questFine">Fictional reenactment · ${4-state.players} scripted bot${state.players===3?'':'s'}</small>`+btn('close','Back to chat','primary full'))
}
function missionPreview(){
  const {contact,questioned,prediction}=state.me.mission
  return btn('missions',`${icon('trophy',20)}<span><strong>${!questioned?'Question '+esc(person(contact).short):!prediction?'Predict the kick':'Both tasks locked'}</strong><small>${!questioned?'Reply to earn a cast card':!prediction?'Lock in a private guess':'Finish the round for XP'}</small></span>${icon('arrow',15)}`,'questPreview')
}
function missions(){
  const {contact,questioned,prediction}=state.me.mission
  const target=person(contact)
  sheet('missions','Side missions',`<div class="missionIntro">${icon('trophy',24)}<span><b>Up to 80 XP</b><small>Private to you · Optional</small></span></div>
    <div class="taskHead">${art(contact)}<strong>Question ${esc(target.short)}</strong><b>+20 XP</b></div>
    <p>Reply to ${esc(target.short)} with a question. Use at least three letters and end with a question mark to earn this character’s card.</p>
    ${questioned?`<div class="taskDone">${icon('check',17)} Question complete</div>`:btn('interview',icon('reply',17)+'Reply to '+esc(target.short),'primary full')}
    <div class="taskHead">${icon('target',24)}<strong>Predict the kick</strong><b>+20 XP</b></div>
    <p>Before voting begins, predict who will be kicked. Get it right to score. Your prediction has no effect on the ballot.</p>
    ${prediction?`<div class="taskDone">${icon('lock',16)} Locked · ${esc(name(prediction))}</div>`:btn('predict','Make a prediction','secondary full')}
    <small class="questFine">Earn 10 XP for joining the discussion and 30 more for surviving. XP and cards require a message that makes it into chat and a round decided by vote.</small>`)
}
function predictSheet(){
  sheet('predict','Predict the kick',`<p>Who will be voted out? You can pick yourself. Lock one private guess for this round.</p>
    <div class="choices">${room.cast.map(c=>`<button data-do="pickGuess" data-id="${c.id}" class="choice ${c.id===prediction?'chosen':''}" aria-pressed="${c.id===prediction}">
      ${art(c.id)}<span>${esc(c.name)}${c.id===state.me.id?' · You':''}<small>${esc(c.job)}</small></span>${c.id===prediction?icon('check'):'<i></i>'}</button>`).join('')}</div>
    ${btn('lockGuess',icon('lock',16)+'Lock prediction','primary full',prediction?'':'disabled')}${btn('missions','Back to missions','bare full')}`)
}
function earned(){
  const {reward,me,result}=state
  if(!reward)return ''
  if(!reward.total)return '<small class="noReward">'+(result.reason==='moderation'?'Moderator removals award no XP or cards.':'Send a message next round to earn XP.')+'</small>'
  const {xp}=currentProgress()
  const points=[[reward.participation,'Chat'],[reward.question,'Question'],[reward.prediction,'Prediction'],[reward.survival,'Survival']]
  const label=unlocked?.level?'Level up!':'Level'
  return `<div class="xpReward">
    <div>${icon('trophy',19)}<strong>+${reward.total} XP</strong><b>${label} ${levelFor(xp)}</b></div>
    <small>${points.filter(([v])=>v).map(([v,t])=>t+' +'+v).join(' · ')}</small>
    ${me.mission.prediction?`<small>Your prediction · ${esc(name(me.mission.prediction))} ${reward.prediction?'✓':'(missed)'}</small>`:''}
    ${unlocked?.card?`<div class="cardEarned">${art(me.mission.contact)}${esc(name(me.mission.contact))} · Card unlocked</div>`:''}
  </div>`
}
function moderationNotice(){
  const warning=state.me.warning
  if(!warning)return ''
  const cause={abuse:'Personal attack',spam:'Repeated message',threat:'Threat'}[warning]
  return `<div role="alert" class="modNotice">${icon('shield',21)}
    <div><strong>Moderator warning · ${cause.toLowerCase()} blocked</strong><small>Only you see this. Another violation gets you kicked.</small></div>
    ${ib('moderator','info','Moderator rules')}</div>`
}
function moderationSheet(){
  sheet('moderator','Chat moderator',`<p class="lead">Challenge the story. Respect the player.</p>
    <p>The automated moderator checks for personal attacks, threats and repeated spam. It can miss context. Friendly teasing, disagreement and asking for a vote are part of the game.</p>
    <p><strong>First violation</strong><br>Your message is blocked and you get a private warning. It doesn’t use a turn.</p>
    <p><strong>Second violation in the same round</strong><br>The moderator removes you immediately. The other three profiles win without a vote. A rematch starts fresh.</p>
    <small>The moderator has no seat or vote. The host can’t remove a player.</small>`+btn('close','Got it','primary full'))
}
function actions(){
  const {phase,turn,practice,me,result,requested,requestCount}=state
  const chat=phase==='chat'
  $('compose').hidden=!chat
  const task=me.mission
  $('missions').hidden=!chat||!task
  if(chat&&task){
    const count=Number(task.questioned)+Number(!!task.prediction)
    $('missions').innerHTML=icon('trophy',17)+'Missions <b>'+count+'/2</b>'
  }
  const role=roleVisible()?me.role:'Your role'
  $('headTools').innerHTML=chat?btn('call',icon('vote',18)+(requested?'Called':'Vote'),'votebtn','title="Call a vote"'+(requested?' disabled':'')):''
  const label=chat?(practice?`Practice <i>·</i> ${turn}/6 messages`:`Discussion <i>·</i> <b class="time"></b>${requestCount?' · '+requestCount+'/'+state.players+' called a vote':''}`):phase==='result'?'Round over':`${phase==='vote'?'Voting':'Runoff'} <b class="time"></b>`
  $('status').innerHTML=`<div class="line"></div><button data-do="rules" class="roundlabel">${chat?icon(practice?'chat':'clock',15):icon('vote',16)}${label}</button>${btn('role',icon('lock',13)+role,'mobileRole')}<div class="line"></div>`
  if(chat){
    if($('action').dataset.warning!==(me.warning||'')||!$('action').hasChildNodes()){
      $('action').innerHTML=moderationNotice()
      $('action').dataset.warning=me.warning||''
    }
    composer();return
  }
  delete $('action').dataset.warning
  if(ballot()){
    const voted=state.myVote
    $('action').innerHTML=`<div class="outcome"><div><strong>${voted?'Vote locked':phase==='vote'?'Who doesn’t belong?':'Tie · Vote again'}</strong><p>${voted?'You voted for '+esc(name(voted))+'.':'Choose one profile to kick.'} <b class="time"></b></p></div>${btn('ballot',voted?'View vote':'Cast vote',voted?'secondary':'primary')}</div>`
  }else{
    const lost=me.id===result.loser
    const reason=result.reason==='moderation'?'Moderator removed '+esc(name(result.loser))+'.':lost?'The other three players win.':esc(name(result.loser))+' was kicked.'
    $('action').innerHTML=`<div class="outcome"><div><strong class="${lost?'lost':'won'}">${lost?'You were kicked':'You won!'}</strong><p>${reason}</p></div>${btn('results','Results')+btn('again','Play again','primary')}</div>`
  }
  if(!activeSheet) ballot()?ballotSheet():resultSheet()
  else if(activeSheet==='ballot'&&state.myVote) ballotSheet()
}
function updateTimer(){
  if(!state?.deadline) return
  const secs=Math.max(0,Math.ceil((state.deadline-Date.now()-offset)/1000))
  for(const t of document.querySelectorAll('.time')){
    t.textContent=Math.floor(secs/60)+':'+String(secs%60).padStart(2,'0')
    t.classList.toggle('urgent',secs<=10)
  }
}
setInterval(updateTimer,250)

const reacts=['☕','👀','😂','🤝']
function bubble(m,i){
  const mine=state.me.id===m.from&&m.at>=state.started,c=person(m.from)
  const quoted=m.replyTo&&msg(m.replyTo)
  const ts=new Date(m.at)
  const t=ts.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'})
  const reactions=Object.values(m.reactions)
  const style='color'+room.cast.indexOf(c)
  return `<div class="message ${mine?'mine':''}" id="m${m.id}">
    ${mine?'':btn('person',art(m.from),'face','data-id="'+m.from+'" aria-label="'+esc(c.name)+'"')}
    <div class="bubble">
      <button class="body" data-do="message" data-id="${m.id}">
       ${mine?'':`<span class="author ${style}">${esc(c.name)}</span>`}
       ${quoted?`<span class="quoted"><b>${esc(name(quoted.from))}</b> ${esc(quoted.text.slice(0,100))}</span>`:''}
       <span class="words" dir="auto">${esc(m.text)}</span><time>${t}${mine?icon('tick',15):''}</time>
      </button>
      ${reactions.length?`<div class="reactions">${[...new Set(reactions)].map(e=>btn('react',e+' '+reactions.filter(r=>r===e).length,m.reactions[state.me.id]===e?'chosen':'','data-id="'+m.id+'" data-value="'+e+'"')).join('')}</div>`:''}
    </div>
    ${m.note?ib('note','save','Read the related history','data-id="'+m.note+'"') :''}
    </div>`
}
function renderMessages(fresh){
  const {messages,typing,me,practice}=state
  const atEnd=follow
  const joinIndex=messages.filter(m=>m.at<state.started).length
  const joined=`<div class="joinline">${icon('person',16)}${practice?'You joined as <b>'+esc(name(me.id))+'</b>':'You’re playing as <b>'+esc(name(me.id))+'</b>'}</div>`
  const html=messages.map((m,i)=>bubble(m,i)+(i===joinIndex-1?joined:'')).join('')
  const focus=$('messages').contains(document.activeElement)?document.activeElement.dataset.id:null
  $('messages').innerHTML=html+(practice&&!state.turn&&roleVisible()?`<button class="tip" data-do="role"><b>You’re the outsider</b><span>Blend in with three scripted bots. The first one kicked loses.</span></button>`:'')
  if(focus) $('messages').querySelector('[data-id="'+focus+'"]')?.focus({preventScroll:true})
  $('typing').innerHTML=typing?`${esc(person(typing).short)} is typing<span>…</span>`:''
  if(!fresh){
    for(const m of messages.slice(accessibleCount)){
      const line=document.createElement('div')
      line.textContent=name(m.from)+'. '+m.text
      $('spoken').append(line)
    }
  }
  accessibleCount=messages.length
  if(atEnd) requestAnimationFrame(latest)
  else $('latest').hidden=false
}
function latest(){
  log.scrollTop=log.scrollHeight
  follow=true;$('latest').hidden=true
}
log.onscroll=()=>{follow=log.scrollHeight-log.scrollTop-log.clientHeight<=58;$('latest').hidden=follow}
function sizeInput(){
  input.style.height='auto'
  input.style.height=Math.min(input.scrollHeight,98)+'px'
  const len=[...input.value].length
  $('counter').textContent=len>=420?len+'/500':''
  $('counter').classList.toggle('urgent',len>500)
  $('send').disabled=!!pending||!input.value.trim()||len>500||!!state?.typing||state?.practice&&state?.turn>=6
  $('suggest').hidden=!!input.value||!!replyTo
}
function composer(){
  const quote=replyTo&&msg(replyTo)
  $('quote').hidden=!quote&&!retried
  $('quote').innerHTML=retried?'Check message delivery '+btn('retry','Retry'):quote?`<span><b>${esc(name(quote.from))}</b> ${esc(quote.text)}</span>${ib('cancelReply','x','Cancel reply')}`:''
  $('suggest').innerHTML=state.chips.map((s,i)=>btn('chip',esc(s),'chip','data-id="'+i+'"')).join('')
  sizeInput()
}
input.oninput=()=>{sizeInput();sessionStorage.setItem(draftKey(),input.value)}
input.onkeydown=e=>{
  if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();if(!$('send').disabled)$('compose').requestSubmit()}
}
$('compose').onsubmit=e=>{
  e.preventDefault()
  if(!$('send').disabled)command('send',{text:input.value.trim(),replyTo})
}
function messageSheet(m){
  sheet('message',name(m.from),`<blockquote>${esc(m.text)}</blockquote>
    ${state.phase==='chat'?`<div class="emojis">${reacts.map(e=>btn('react',e,m.reactions[state.me.id]===e?'chosen':'','data-id="'+m.id+'" data-value="'+e+'" aria-label="React '+e+'"')).join('')}</div>
    ${btn('reply',icon('reply')+'Reply','menu','data-id="'+m.id+'"')}`:''}
    ${m.replyTo?btn('original',icon('arrow')+'Jump to original','menu','data-id="'+m.replyTo+'"'):''}
    ${m.note?btn('note',icon('book')+'Related history','menu','data-id="'+m.note+'"'):''}
    ${btn('close','Back to chat','secondary full')}`)
}
function ballotSheet(){
  const {candidates,myVote,me,phase}=state
  const tied=phase==='runoff'
  sheet('ballot',tied?'Runoff vote':'Vote to kick',`
    <div class="row"><span class="tag">${icon('clock',16)}<b class="time"></b></span><small>Secret ballot</small></div>
    <p>${myVote?'Your vote is locked. Waiting for the others.':tied?'The vote tied. Pick one of the tied profiles. A second tie goes to a random draw.':'Who doesn’t belong? The profile with the most votes loses. Everyone else wins.'}</p>
    <div class="choices">${room.cast.filter(c=>candidates.includes(c.id)).map(c=>`
    <button data-do="select" data-id="${c.id}" class="choice ${(myVote||selected)===c.id?'chosen':''}" ${myVote||me.id===c.id?'disabled':''} aria-pressed="${(myVote||selected)===c.id}">
    ${art(c.id)}<span>${esc(c.name)}<small>${tied?state.ballots[0].counts[c.id]+' initial vote(s)':esc(c.job)}</small></span>${me.id===c.id?'You':(myVote||selected)===c.id?icon('check'):'<i></i>'}</button>`).join('')}</div>
    ${myVote?'':btn('lock','Lock vote','primary full',selected?'':'disabled')}
    ${btn('close','Review the chat','bare full')}`)
  updateTimer()
}
function resultSheet(){
  const {result,me,ballots}=state
  const lost=me.id===result.loser
  const newcomer=room.cast.find(p=>result.roles[p.id]==='Outsider')
  const last=ballots.at(-1)
  const moderated=result.reason==='moderation'
  const detail=moderated?'The moderator removed '+esc(name(result.loser))+' after a second violation. No vote was held.':
    esc(name(result.loser))+' was kicked. '+(result.draw?'A draw settled the runoff.':'')
  const title=lost?'You were kicked':'You won!'
  sheet('results','Round results',`
    <div class="reveal">${art(result.loser)}
    <h2 class="${lost?'lost':'won'}">${title}</h2>
    <p>${detail}<br>
    ${esc(newcomer.name)} was the outsider.</p></div>
    ${earned()}
    <div class="choices">${room.cast.map(c=>`<div class="choice">
      ${art(c.id)}<span>${esc(c.name)}${me.id===c.id?' · You':''}<small>${result.roles[c.id]}${!last?'':last.counts[c.id]===undefined?' · Not in runoff':' · '+last.counts[c.id]+' vote'+(last.counts[c.id]===1?'':'s')}</small></span>
      <b class="${c.id===result.loser?'lost':'won'}">${c.id===result.loser?'Kicked':'Winner'}</b></div>`).join('')}
    </div>
    ${ballots.map((b,i)=>`<details><summary>${i?'Runoff':'First vote'} · ${b.abstained} abstained</summary><p>${Object.entries(b.counts).map(([id,n])=>esc(person(id).short)+' '+n).join(' · ')}</p></details>`).join('')}
    <div class="row controls">${btn('again',icon('again',17)+'Play again','primary')}${btn('receipt',icon('download',17)+'Receipt')}</div>
    ${btn('notes',icon('book',18)+'What was real?','bare full')}`)
}
function friends(tab='create',code='',selectedRoom=room?.id,event=''){
  sheet('friends','Play with friends',`
    <div class="tabs">${btn('friends','Create room',tab==='create'?'chosen':'')+btn('joinTab','Join room',tab==='join'?'chosen':'')}</div>
    ${tab==='create'?`<p>Invite one or two friends. One of you will be the outsider. Bots take the remaining seats.</p>
    <label>Historical chat<select id="scene">${feed.events.filter(g=>!event||event===g.id).map(g=>`<optgroup label="${esc(g.title)}">${g.rooms.map(r=>`<option value="${r.id}" ${r.id===selectedRoom?'selected':''}>${esc(r.side)} · ${esc(r.title)} · ${esc(r.date)}</option>`).join('')}</optgroup>`).join('')}</select></label>
    ${btn('create',icon('plus')+'Create private room','primary full')}`:
    `<p>Enter the six-character code from your host.</p>
    <form id="join"><label>Room code<input id="code" autocomplete="off" class="code" maxlength="6" value="${esc(code.slice(0,6))}" placeholder="ABC123" required></label>
    <button class="primary full">Join room</button></form>`}
    <small class="fine">Use separate devices or browser profiles connected to the same game server.</small>`)
  if(tab==='join'){
    $('join').onsubmit=e=>{e.preventDefault();startParty('join')}
    $('code').focus()
  }
}
async function startParty(action){
  if(working)return
  const gen=generation
  working=true
  try{
    const data=action==='join'?{code:$('code').value.trim().toUpperCase()}:{room:$('scene').value,practice:false}
    const game=await request('/api/'+action,data)
    if(gen!==generation)return
    generation++
    enter(game)
  }catch(e){warning(e);if(dialog.open){const p=document.createElement('p');p.className='lost';p.textContent=e.status?e.message:'Connection interrupted.';$('content').querySelector('p.lost')?.remove();$('content').append(p)}}finally{working=false}
}
function lobby(){
  const {players,host,code}=state
  $('pin').innerHTML=''
  $('status').innerHTML=''
  $('top').innerHTML=`<div class="nameplate">${art(room.id)}<span><strong>${esc(room.title)}</strong><small>${room.date}</small></span></div>${ib('rules','help','How to play')}`
  $('side').innerHTML=`<h2>How to play</h2>`+ruleCopy
  $('messages').innerHTML=`<div class="lobbyCard">
    <div class="tag">${icon('lock',14)}Private room</div>
    <h1>${host?'Invite your friends':'You’re in!'}</h1>
    <p>Share this code to bring up to three humans into the chat.</p>
    <div class="shareCode">${code}</div>
    <div class="row">${btn('copyCode',icon('copy',16)+'Copy code')+btn('copyLink',icon('link',16)+'Invite link')}</div>
    <div id="summary">${players} of 3 players joined</div>
    <div class="seats">${[1,2,3].map(i=>`<span class="${i<=players?'occupied':''}">${icon(i<=players?'check':'plus',17)}${i===state.seat?'You':i<=players?i===1?'Host':'Player '+i:'Open'}</span>`).join('')}</div>
    ${host?btn('start','Start game','primary full',players<2?'disabled':''):''}
    <small>${!host?'Waiting for the host to start.':players<2?'At least one friend must join to start.':'Roles are dealt privately when you start.'}</small>
    ${btn('leave','Leave lobby','bare full')}</div>`
  $('typing').innerHTML=''
  $('foot').hidden=true
  $('latest').hidden=true
}
async function copyText(value){
  try{
    await navigator.clipboard.writeText(value)
    notice('Copied to clipboard')
  }catch{
    sheet('copy','Copy link or code','<input id="copyText" readonly value="'+esc(value)+'">'+btn('close','Done','primary full'))
    $('copyText').select()
  }
}
function fact(n,open=false){
  return `<details ${open?'open':''}><summary>${esc(n.title)}</summary><p>${esc(n.text)}</p>
    <a target="_blank" rel="noopener noreferrer" href="${esc(n.url)}">${esc(n.source)} ↗</a></details>`
}
function notes(){
  sheet('notes','What was real?',`<p>These messages are invented. The notes explain the history behind them.</p>
  ${noteList().map(n=>fact(n)).join('')}${btn('close','Back to chat','secondary full')}`)
}
function roomInfo(){
  sheet('info',room.title,`<div class="row">${art(room.id)}<span>${room.eventTitle}<small>${room.location} · ${room.date}</small></span></div>
    <p>${esc(room.context)}</p>
    ${btn('switchSide',icon('swap')+'Other perspectives','menu')+btn('role',icon('lock')+'Your role','menu')+btn('notes',icon('book')+'What was real?','menu')}
    <p>Fictional reenactment · ${state.players} human${state.players>1?'s':''} · ${4-state.players} scripted bot${state.players<3?'s':''}</p>
    ${room.cast.map(c=>`<button class="person" data-do="person" data-id="${c.id}">${art(c.id)}<span><strong>${esc(c.name)}</strong><small>${esc(c.job)} · ${c.historical?'Historical figure':'Fictional composite'}</small></span></button>`).join('')}`)
}
function away(next){
  if(!state||state.practice||state.phase==='lobby'||state.phase==='result')return next()
  leaveAction=next
  sheet('away','Leave this match?',`<p>The clock keeps running. Your seat stays reserved and any vote you miss counts as an abstention.</p>${btn('close','Stay in the match','primary full')}${btn('away','Continue','bare full')}`)
}
function listPage(keepPath=false){
  remember();close()
  generation++;clearTimeout(pollTimer)
  state=null;room=null;working=false
  if(!keepPath)route('/events')
  setList(true)
}
async function click(b){
  const {do:action,id,value}=b.dataset
  if(feed?.handle(b))return
  switch(action){
    case 'close':return close()
    case 'events':return away(listPage)
    case 'switchSide':return feed.openEvent(room.event)
    case 'moderator':return moderationSheet()
    case 'missions':if(state.phase==='chat'&&state.me.mission)missions();return
    case 'interview':{
      if(state.phase!=='chat')return
      const target=state.me.mission.contact
      replyTo=state.messages.findLast(m=>m.from===target)?.id
      close();composer();input.focus();return
    }
    case 'predict':prediction='';return predictSheet()
    case 'pickGuess':
      prediction=id;predictSheet()
      $('content').querySelector('[data-id="'+id+'"]')?.focus();return
    case 'lockGuess':if(prediction&&state.phase==='chat')return command('predict',{target:prediction});return
    case 'away':close();return leaveAction?.()
    case 'rules':return sheet('rules','How to play',ruleCopy+btn('close','Got it','primary full'))
    case 'theme':return window.setAppearance(appearance().theme==='dark'?'light':'dark')
    case 'palette':return window.setAppearance(value)
    case 'settings':return sheet('settings','Settings',palette()+`<p>Practice games resume on this browser. Private seats stay reserved through the round. The server keeps rooms for up to 24 hours after activity.</p>
      <p>Saved events, followed topics, recent chats, XP, cards and win streaks stay in this browser. Clearing history removes them too.</p>
      <p>“I’m in” adds to an anonymous count on this server for 24 hours. Tap again to withdraw. Clearing local history leaves these signals in place until they expire.</p>
      <p>Chat is fictional. Bots use scripted responses. No messages go to a model provider.</p>${btn('forget','Forget local game history','secondary full')}`)
    case 'forget':
      for(const k of Object.keys(localStorage)) if(k.startsWith('wam-')) localStorage.removeItem(k)
      for(const k of Object.keys(sessionStorage))if(/^(draft-|scroll-|hide-role)/.test(k))sessionStorage.removeItem(k)
      location.replace('/');return
    case 'clear':$('search').value='';region='All';archive();return
    case 'filter':$('regions').hidden=!$('regions').hidden;return
    case 'region':region=value;archive();return
    case 'open':
      if(room?.id===id&&state?.phase!=='lobby'&&state){close();setList(false);route(state.practice?pathFor(room):'/play/'+state.code);return}
      return away(()=>practice(rooms.find(r=>r.id===id)))
    case 'reload':return location.reload()
    case 'practice':return away(()=>practice(room||rooms[0]))
    case 'resume':return openCode(saved('party'))
    case 'friends':return activeSheet==='friends'?friends():away(()=>friends())
    case 'joinTab':return friends('join')
    case 'create':return startParty('create')
    case 'start':case 'leave':return command(action)
    case 'copyCode':return copyText(state.code)
    case 'copyLink':return copyText((lanOrigin||location.origin)+'/join/'+state.code)
    case 'role':return roleSheet()
    case 'hideRole':
      sessionStorage.setItem('hide-role',roleVisible()?'yes':'no')
      renderSide();actions();renderMessages(false)
      if(activeSheet==='role')roleSheet()
      return
    case 'info':return roomInfo()
    case 'person':{
      const c=person(id)
      const label=artUrl(id).startsWith('data:')?' · Monogram':id==='mohan'||!c.historical?' · Illustrative portrait':''
      return sheet('person',c.name,`<div class="profile">${art(id)}<strong>${esc(c.job)}</strong><small>${c.historical?'Historical figure':'Fictional composite'}${label}</small></div><p>${esc(room.context)}</p>`+btn('notes',icon('book')+'Historical notes','menu')+btn('close','Back to chat','secondary full'))
    }
    case 'menu':
      return sheet('menu','Chat options',
      btn('info',icon('info')+'Room information','menu')+btn('switchSide',icon('swap')+'Other perspectives','menu')+btn('role',icon('lock')+'Your secret role','menu')+
      (state.phase==='chat'&&state.me.mission?btn('missions',icon('trophy')+'Side missions','menu'):'')+
      btn('moderator',icon('shield')+'Chat moderator','menu')+btn('theme','','menu')+btn('settings',icon('settings')+'Settings','menu')+
      btn('rules',icon('help')+'How to play','menu')+btn('receipt',icon('download')+'Save receipt','menu')+
      (state.practice?btn('restart',icon('again')+'Restart practice','menu'):btn('practice',icon('back')+'Return to practice','menu'))+
      btn('friends',icon('users')+'Play with friends','menu'))
    case 'receipt':
      sheet('receipt','Save receipt','')
      return receipt($('content'),room,state)
    case 'restart':return sheet('restart','Restart practice?','<p>This replaces the current practice round in this room.</p>'+btn('again','Restart practice','primary full')+btn('close','Cancel','bare full'))
    case 'again':
      if(state.practice)return practice(room,true,false,true)
      close();return command('rematch')
    case 'pin':return sheet('pin','Pinned by '+name(room.pinBy),'<blockquote>'+esc(room.pin)+'</blockquote><p>'+esc(room.context)+'</p>'+btn('notes',icon('book')+'What was real?','menu'))
    case 'note':return sheet('note','Historical context',fact(noteList().find(n=>n.id===id),true)+btn('close','Back to chat','secondary full'))
    case 'notes':return notes()
    case 'message':return messageSheet(msg(id))
    case 'react':
      close()
      if(state.phase==='chat') return command('react',{target:id,emoji:value})
      return
    case 'reply':close();replyTo=id;composer();input.focus();return
    case 'original':close();$('m'+id)?.scrollIntoView({block:'center'});$('m'+id)?.querySelector('.body')?.focus();return
    case 'cancelReply':replyTo=null;composer();input.focus();return
    case 'latest':return latest()
    case 'chip':
      input.value=state.chips[id];input.oninput();input.focus();return
    case 'emoji':return sheet('emoji','Emoji','<div class="emojis">'+[...reacts,'🫡','😅','🧐','🤫','🕵️','😬','👏','🫣'].map(e=>btn('insert',e,'','data-value="'+e+'"')).join('')+'</div>')
    case 'insert':close();input.setRangeText(value,input.selectionStart,input.selectionEnd,'end');input.oninput();input.focus();return
    case 'retry':return command('send',{},pending)
    case 'call':
      if(!state.turn)return notice('Send a message first, then call a vote.')
      return sheet('call','Call a vote?',`<p>${state.practice?'Discussion will end now. Choose a profile to kick in the next 30 seconds.':'When every human agrees, discussion ends and the 30-second ballot opens. Your request stays active.'}</p>${btn('confirmVote','Call vote','primary full')+btn('close','Keep chatting','bare full')}`)
    case 'confirmVote':close();return command('call')
    case 'select':selected=id;ballotSheet();$('content').querySelector('[data-id="'+id+'"]').focus();return
    case 'ballot':return ballotSheet()
    case 'lock':if(selected&&!state.myVote) return command('vote',{target:selected});return
    case 'results':return resultSheet()
  }
}
document.addEventListener('click',e=>{
  const trigger=e.target.closest('button[data-do]')
  if(trigger&&!trigger.disabled)click(trigger)
})
$('search').oninput=archive
window.onpopstate=()=>{close();loadPage()}
window.addEventListener('pagehide',remember)
document.addEventListener('visibilitychange',()=>{if(document.hidden)remember();else if(state)poll(generation)})
async function main(){
  try{
    const data=await request('/api/catalog')
    rooms=data.rooms;lanOrigin=data.lanOrigin
    registerArt(rooms)
    feed=discovery({rooms,notice,sheet,close,copyText,origin:lanOrigin||location.origin,fact,friends,request})
    await loadPage()
  }catch(e){sheet('error','Unable to connect','<p>Please check the game server and try again.</p>'+btn('reload','Retry','primary full'))}
}
main()
