import {art,icon,esc,ib,btn} from './ui.js'
import {topics,groupRooms,selectEvents,recordRound} from './library.js'
import {currentProgress,saveProgress,levelFor} from './progress.js'

const $=id=>document.getElementById(id)
const views=[['home','home','Discover'],['timeline','timeline','Timeline'],['saved','save','Saved'],['recent','chat','My chats']]
const get=key=>JSON.parse(localStorage.getItem('wam-feed-'+key)||'[]')
const put=(key,value)=>localStorage.setItem('wam-feed-'+key,JSON.stringify(value))
const title=t=>esc(t)
const cover=g=>'/art/cover-'+g.id+'.webp'
const attr=(v)=>'data-value="'+esc(v)+'"'
const idFor=id=>'data-id="'+esc(id)+'"'
const topicArt=['in-salt','ww2-britain','wwi','world-waterloo','yorktown','world-waitangi','world-kempton']
const chips=['All','Indian history','World War II','World War I','Europe','Americas','Asia Pacific','Africa']

export function discovery({rooms,notice,sheet,close,copyText,origin,fact,friends,request}){
  const events=groupRooms(rooms),find=id=>events.find(e=>e.id===id)
  const byId=id=>rooms.find(r=>r.id===id)
  const recent=()=>get('recent').map(byId).filter(Boolean)
  let page='home',topic='',filtered=events,query='',following=get('following'),bookmarks=get('saved')
  const saved=id=>bookmarks.includes(id)
  const follow=t=>following.includes(t)
  let activity=new Map(),loading=false
  const interestLabel=id=>{
    const {mine,count}=activity.get(id)||{}
    return icon(mine?'check':'hand',18)+'<span>I’m in</span>'+(count?' <b>'+count+'</b>':'')
  }
  const interestAttrs=id=>idFor(id)+' aria-pressed="'+!!activity.get(id)?.mine+'" title="Show interest in playing for 24 hours. Only the total is shared."'
  let update=0
  async function refreshInterest(id){
    if(loading||(!id&&($('discover').hidden||document.hidden)))return
    const write=id?{event:id,active:!activity.get(id)?.mine}:null
    const rev=++update
    if(write)loading=true
    try{
      const response=await request('/api/interest',write)
      if(rev!==update)return
      activity=new Map(response.map(r=>[r.event,r]))
      for(const b of $('feedCards').querySelectorAll('[data-do="interest"]')){
        const key=b.dataset.id
        b.innerHTML=interestLabel(key)
        b.setAttribute('aria-pressed',String(!!activity.get(key)?.mine))
      }
      if(write)notice(write.active?'Counted for 24 hours. Only the total is shared.':'Your interest was removed.')
    }catch{if(write)notice('Couldn’t update interest. Please try again.')}
    finally{if(write)loading=false}
  }
  setInterval(()=>refreshInterest(),20000)
  document.addEventListener('visibilitychange',()=>refreshInterest())
  const stories=['Mohandas Gandhi','Napoleon Bonaparte','Shivaji','Wilhelm II','Jawaharlal Nehru','George Washington','Babur','Siraj-ud-Daulah','Bal Gangadhar Tilak','Franz Joseph I','Mir Jafar','Antonio Salandra']
    .map(name=>rooms.flatMap(r=>r.cast).find(c=>c.name===name)).filter(Boolean)
  const storyNames=['Gandhi','Napoleon','Shivaji','Wilhelm II','Nehru','Washington','Babur','Siraj','Tilak','Franz','Mir Jafar','Salandra']
  function renderStories(){
    $('stories').innerHTML=`<div class="strip">${stories.map((c,i)=>btn('story',`<span class="ring">${art(c.id)}</span>${esc(storyNames[i])}`,'story',idFor(c.id))).join('')}</div>`+
      ib('moreStories','arrow','More people')
    const strip=$('stories').querySelector('.strip')
    strip.onscroll=()=>$('stories').lastElementChild.classList.toggle('rewind',strip.scrollWidth-strip.clientWidth-strip.scrollLeft<3)
  }
  function renderNav(){
    $('feedNav').innerHTML=views.map(([id,i,t])=>btn('feedPage',icon(i,22)+t,'feedLink',attr(id)+(page===id||page==='following'&&id==='home'?' aria-current="page"':''))).join('')
    $('railMore').innerHTML=`<h3>My topics</h3>${following.map(t=>btn('topic',icon('globe',18)+esc(t),'feedLink',attr(t))).join('')}
      ${btn('topics',icon('plus',18)+(following.length?'Manage topics':'Follow topics'),'feedLink manage')}
      <div class="railBottom">${btn('rules',icon('help',18)+'How to play','feedLink')+btn('settings',icon('settings',18)+'Settings','feedLink')}</div>`
  }
  function followList(list){
    return list.map(t=>`<div class="track"><button type="button" data-do="topic" ${attr(t)}><img alt="" src="/art/cover-${topicArt[topics.indexOf(t)]}.webp">
      <span><strong>${esc(t)}</strong><small>${events.filter(g=>g.tags.includes(t)).reduce((count,g)=>count+g.rooms.length,0)} group chats</small></span></button>
      ${ib('follow',follow(t)?'check':'plus',(follow(t)?'Unfollow ':'Follow ')+t,attr(t)+' aria-pressed="'+follow(t)+'"')}</div>`).join('')
  }
  function profile(){
    const results=get('rounds')
    const {xp,cards,streak}=currentProgress()
    return `<div class="record"><div class="myname"><img src="/art/outsider.svg" alt=""><div><b>Level ${levelFor(xp)}</b><small>${xp} XP · ${100-xp%100} to level up</small></div></div>
      <progress class="xpBar" value="${xp%100}" max="100" aria-label="Progress toward next level"></progress>
      <div class="metrics">${[[results.length,'Played'],[results.filter(x=>x.won).length,'Wins'],[streak,'Streak']].map(([n,l])=>`<span><strong>${n}</strong>${l}</span>`).join('')}</div>
      ${btn('collection',icon('cards',18)+'Cast collection <b>'+cards.length+'</b>'+icon('arrow',14),'collectionLink')}</div>`
  }
  function collection(){
    const {cards,best}=currentProgress()
    const list=cards.map(id=>{
      const room=rooms.find(r=>r.cast.some(c=>c.id===id))
      if(!room)return ''
      const c=room.cast.find(c=>c.id===id)
      return btn('story',`${art(id)}<strong>${esc(c.name)}</strong><small>${esc(room.eventTitle)}</small>`,'castCard',idFor(id))
    }).join('')
    sheet('collection','Cast collection',`<p class="lead">${cards.length} card${cards.length===1?'':'s'} · Best streak ${best}</p>
      <p>In a group chat, open Missions and question the featured character. Finish the vote to collect their card. Each card links back to their story.</p>
      <div class="cardGrid">${list}</div>${btn('profile','My profile','secondary full')}`)
  }
  function renderRight(){
    $('mine').innerHTML=profile()+`<div class="tracks"><h2>Explore topics</h2>${followList(topics.slice(0,4))}${btn('topics','View all topics '+icon('arrow',15),'viewAll')}</div>`+
      `<div class="footNote">Fictional chats with scripted bots.<br>Open History on any event for sources.</div>`
  }
  function sideRow(r,detail=false){
    return `<button class="roomLine" data-do="open" ${idFor(r.id)}>
      ${art(r.id)}<span><strong>${esc(r.side)}<em>${esc(r.title)}</em></strong>
      <small>${detail?esc(r.date)+' · '+esc(r.location):esc(r.preview)}</small></span>
      ${icon('arrow',17)}</button>`
  }
  function saveButton(id){
    return ib('bookmark','save',saved(id)?'Remove from saved':'Save event',idFor(id)+' aria-pressed="'+saved(id)+'"')
  }
  function eventCard(g){
    const t=g.tags[0]
    const names=g.rooms.map(r=>r.side)
    return `<article class="post" data-event="${g.id}" aria-label="${title(g.title)}">
      <div class="landscape">
        <img loading="lazy" alt="" src="${cover(g)}">
        <div class="posterType"><span>${esc(t)}<i></i>${esc(g.date)}</span><h2>${title(g.title)}</h2></div>
        ${saveButton(g.id)}
      </div>
      <div class="perspectives" aria-label="Choose a chat">${g.rooms.map(r=>sideRow(r)).join('')}</div>
      <div class="socialActions">
        ${btn('interest',interestLabel(g.id),'interested',interestAttrs(g.id))}
        ${btn('feedInfo',icon('book',18)+'History','',idFor(g.id))}
        ${btn('shareEvent',icon('share',17)+'Share','',idFor(g.id))}
        ${btn('hostEvent',icon('users',18)+'Play together','',idFor(g.id)+' aria-label="Play together · '+esc(names.join(' or '))+'"')}
      </div>
    </article>`
  }
  function renderHead(){
    const landing=['home','following'].includes(page)
    $('stories').hidden=!landing||!!query
    const heading=query?'Search results':landing?'Discover':views.find(v=>v[0]===page)[2]
    $('feedHead').innerHTML=`<div class="headline"><h1>${heading}</h1>${landing?
        `<div class="switch">${btn('feedPage','For you',page==='home'?'on':'',attr('home'))+btn('feedPage','Following',page==='following'?'on':'',attr('following'))}</div>`:
        page==='timeline'?'Oldest first':page==='recent'?'On this device':bookmarks.length+' saved'}</div>`+
        (page!=='recent'?`<div class="filterStrip">${chips.map((t,i)=>btn('topic',i===0?'All events':t,(!i&&!topic||topic===t)?'on':'',attr(i?t:''))).join('')}</div>`:'')
    const row=$('feedHead').querySelector('.filterStrip')
    if(row&&topic)row.scrollLeft=Math.max(0,row.querySelector('.on').offsetLeft-100)
  }
  function renderCards(){
    filtered=selectEvents(events,{page,topic,query,following,bookmarks})
    const chats=recent().filter(r=>filtered.some(g=>g.id===r.event))
    const live=localStorage.getItem('wam-party')
    const open=page==='recent'?chats.length||live:filtered.length
    const group=page==='recent'?`<article class="post recentList">${chats.map(r=>sideRow(r,true)).join('')}</article>`:filtered.map(g=>eventCard(g)).join('')
    const empty=page==='following'&&!following.length
    const label=empty?'Follow topics to see their chats here.':topic||query?'No matches in this view.':page==='saved'?'Bookmark an event to find it here.':'Open a group chat to add it here.'
    $('feedCards').innerHTML=(live?btn('resume',icon('join',18)+'Return to private game '+esc(live),'resumeGame'):'')+
      (open?group:`<div class="noPosts">${icon('chat',32)}<p>${label}</p>${btn(empty?'topics':'resetFeed',empty?'Choose topics':'Explore all events','primary')}</div>`)
  }
  function draw(reset=false){
    renderNav();renderHead();renderRight();renderCards()
    if(reset)$('discover').scrollTop=0
  }
  function show(reset=false){
    query=$('find').value
    document.title='Discover · strateGC'
    draw(reset)
    refreshInterest()
  }
  function information(g){
    const notes=Array.from(new Map(g.rooms.flatMap(r=>r.notes).map(n=>[n.text,n])).values())
    sheet('event',g.title,`<p>Each group plays a separate round. All messages are fictional.</p>
      ${g.rooms.map(r=>sideRow(r,true)+`<p class="caseContext">${esc(r.context)}</p>`).join('')}
      <h2>Historical notes</h2>${notes.map(n=>fact(n)).join('')}`)
  }
  function chooseTopics(){
    sheet('topics','Follow topics',`<p>Your choices shape the Following feed on this browser.</p>${followList(topics)}${btn('feedPage','View following','primary full',attr('following'))}`)
  }
  function showStory(id){
    const c=rooms.flatMap(r=>r.cast).find(c=>c.id===id)
    const matches=rooms.filter(r=>r.cast.some(p=>p.name===c.name))
    sheet('story',c.name,`<div class="storyTop">${art(id)}<strong>${esc(c.job)}</strong></div>
      ${matches.map(r=>`<small>${esc(r.eventTitle)} · ${esc(r.date)}</small><p>${esc(r.context)}</p>${sideRow(r)}`).join('')}`)
  }
  function handle(b){
    const {do:action,id,value}=b.dataset
    const g=find(id)
    switch(action){
      case 'feedPage':
        close()
        topic=''
        page=value;query=$('find').value='';draw(true);break
      case 'topics':chooseTopics();break
      case 'topic':
        if(b.closest('dialog,#railMore,#mine')){close();page='home';query=$('find').value=''}
        topic=value;draw(true);break
      case 'resetFeed':page='home';topic=query=$('find').value='';draw(true);break
      case 'follow':
        following=follow(value)?following.filter(t=>t!==value):[value,...following]
        put('following',following);draw()
        if(b.closest('dialog'))chooseTopics()
        break
      case 'profile':
        sheet('profile','My profile',profile()+`<p>Play and win totals cover your last 200 rounds. XP, streaks and cast cards stay on this device. Earn a level every 100 XP.</p>`+
          btn('feedPage',icon('chat')+'My chats','menu',attr('recent'))+btn('topics',icon('globe')+'Follow topics','menu')+
          btn('rules',icon('help')+'How to play','menu')+btn('settings',icon('settings')+'Settings','menu'))
        break
      case 'collection':collection();break
      case 'bookmark':
        bookmarks=saved(id)?bookmarks.filter(s=>s!==id):[id,...bookmarks]
        put('saved',bookmarks)
        if(page==='saved')renderCards()
        else b.outerHTML=saveButton(id)
        renderRight();notice(saved(id)?'Saved to your collection':'Removed from saved',1600);break
      case 'shareEvent':
        copyText(origin+'/events/view/'+g.id);break
      case 'interest':refreshInterest(id);break
      case 'feedInfo':information(g);break
      case 'story':showStory(id);break
      case 'moreStories':$('stories').firstElementChild.scrollBy({left:b.classList.contains('rewind')?-1500:330,behavior:'smooth'});break
      case 'hostEvent':friends('create','',g.rooms[0].id,g.id);break
      default:return false
    }
    return true
  }
  $('find').oninput=e=>{query=e.target.value;renderHead();renderCards();$('discover').scrollTop=0}
  renderStories()
  return {show,handle,events,openEvent(id){if(find(id))information(find(id));else notice('Event unavailable')},
    visit(room){put('recent',[room.id,...get('recent').filter(id=>id!==room.id)].slice(0,52))},
    finish(game){put('rounds',recordRound(get('rounds'),game));return saveProgress(game)}
  }
}
