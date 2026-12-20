import { createHash, randomInt, randomUUID } from 'node:crypto'
import { violation } from './moderation.mjs'
import { isQuestion, missionFor, score } from './challenges.mjs'
import { rooms, respond, suggestions } from './scenes.mjs'

export const TTL = 24*60*60*1000
export class GameError extends Error {
  constructor(message,status=400){ super(message); this.status=status }
}
export const check=(condition, message, status)=>{ if(!condition) throw new GameError(message, status) }
export const sceneFor = id=>rooms.find(room=>room.id===id)
export const catalog = rooms.map(({cast,notes,opener,...rest})=>({
  ...rest, cast:cast.map(({id,name,short,job,historical})=>({id,name,short,job,historical})),
  notes:notes.filter(n=>!n.later), preview:opener.at(-1).text
}))
const pick = a=>a[randomInt(a.length)]
const uniqueId = ()=>randomUUID().slice(0,12)
const getMember = (g,user)=>g.members.find(m=>m.user===user)
const profiles = g=>sceneFor(g.room).cast.map(p=>p.id)
const human = (g,actor)=>g.members.find(m=>m.actor===actor)
const bots = g=>profiles(g).filter(p=>!human(g,p))
const activeBallot = g=>['vote','runoff'].includes(g.phase)
const mark = (g,now)=>{g.rev++; g.updated=now}

export function create(code,room,user,practice,now=Date.now()){
  check(sceneFor(room),'Choose an available event.')
  const g={code,room,practice,rev:1,created:now,updated:now,phase:'lobby',members:[{user}],round:randomUUID(),seen:[]}
  if(practice) deal(g,now)
  return g
}

export function join(g,user,now=Date.now()){
  if(getMember(g,user)) return
  check(g.phase==='lobby'&&!g.practice,'This round has already started.',409)
  check(g.members.length<3,'This group already has three players.',409)
  g.members.push({user})
  mark(g,now)
}

function deal(g,now){
  const room=sceneFor(g.room)
  const outsider=pick(g.members)
  const available=room.cast.filter(p=>p.historical).map(p=>p.id)
  for(const m of g.members){
    if(m===outsider) continue
    m.actor=available.splice(randomInt(available.length),1)[0]
  }
  // The fourth seat lets practice start just after the authored scene.
  outsider.actor=g.practice ? room.cast[3].id : pick(bots(g))
  outsider.outsider=true
  Object.assign(g,{
    phase:'chat',turn:0,seed:randomInt(2**30),started:now,
    deadline:g.practice?null:now+120000,
    messages:room.opener.map((b,i)=>({...b,id:uniqueId(),at:now-(room.opener.length-i)*60000,reactions:{}})),
    queue:[],ballots:[],requests:[]
  })
}

// A bot has the same evidence that a reader has. No access to controllers,
// role cards, presence, votes, private messages, or player identifiers.
export function botChoice(voter,candidates,lines){
  const scores=candidates.filter(id=>id!==voter).map(id=>{
    const speech=lines.filter(m=>m.from===id)
    let weight=10
    if(!speech.length) weight+=6
    if(speech.some(m=>/\b(?:wifi|tiktok|instagram|phone|laptop|whatsapp|discord|google|twitter|outsider|meme|selfie|app|internet|chatgpt|smartphone|youtube|netflix|iphone|202\d)\b/i.test(m.text))) weight+=28
    if(new Set(speech.map(m=>m.text.toLowerCase())).size<speech.length) weight+=9
    if(speech.some(m=>/\b(?:new here|who added me|invite link|what year|wrong chat)\b/i.test(m.text))) weight+=15
    return {id,weight}
  })
  if(!scores.length) return null
  let dart=randomInt(scores.reduce((a,b)=>a+b.weight,0))
  return scores.find(s=>(dart-=s.weight)<0).id
}
function deliver(g,all,now){
  while(g.queue.length && (all || g.queue[0].at<=now)){
    const {react,target,...line}=g.queue.shift()
    if(react) g.messages.find(m=>m.id===target).reactions[line.from]=react
    line.at=Math.min(line.at,now)
    g.messages.push(line)
    mark(g,now)
  }
}
function openVote(g,now,tied){
  deliver(g,true,now)
  g.phase=tied?'runoff':'vote'
  g.deadline=now+(tied?20000:30000)
  g.candidates=tied || profiles(g)
  g.votes={}
  const lines=g.messages.slice(sceneFor(g.room).opener.length).map(({from,text})=>({from,text}))
  for(const bot of bots(g)) g.votes[bot]=botChoice(bot,g.candidates,lines)
  mark(g,now)
}
export function countBallot(candidates,votes){
  const counts=Object.fromEntries(candidates.map(id=>[id,0]))
  for(const [voter,choice] of Object.entries(votes)){
    if(voter!==choice && candidates.includes(choice)) counts[choice]++
  }
  const top=Math.max(...Object.values(counts))
  return {counts,leaders:candidates.filter(id=>counts[id]===top)}
}
function closeVote(g,now){
  const {counts,leaders}=countBallot(g.candidates,g.votes)
  g.ballots.push({counts,abstained:profiles(g).length-Object.values(counts).reduce((a,b)=>a+b,0)})
  if(leaders.length>1&&g.phase==='vote') return openVote(g,now,leaders)
  g.draw=leaders.length>1
  g.loser=pick(leaders)
  g.phase='result'
  g.deadline=null
  mark(g,now)
}

// Advance against server deadlines, even across process restarts or suspended tabs.
export function tick(g,now=Date.now()){
  if(g.phase==='chat') deliver(g,false,now)
  while(g.deadline && now>=g.deadline){
    if(g.phase==='chat') openVote(g,g.deadline)
    else if(activeBallot(g)) closeVote(g,g.deadline)
    else break
  }
}
const allowedReactions=['☕','👀','😂','🤝']
function speak(g,m,body,now){
  const room=sceneFor(g.room)
  check(g.phase==='chat','Discussion has ended.',409)
  check(!g.practice||g.turn<6,'The ballot is opening.',409)
  check(!g.practice || !g.queue.length,'Wait for the next reply.',409)
  const text=typeof body.text==='string'?body.text.trim():''
  check(text&&[...text].length<=500,'Send between 1 and 500 characters.')
  check(!body.replyTo||g.messages.some(x=>x.id===body.replyTo),'That message is unavailable.')
  check(!m.last || now-m.last>=650,'Give the group a second.',429)
  check((m.sent||0)<60,'You’ve reached the message limit for this discussion.')
  const prior=g.messages.slice(room.opener.length).filter(x=>x.from===m.actor).slice(-2).map(x=>x.text)
  const flag=violation(text,prior,room.cast)
  if(flag){
    // Reject before broadcasting, counting a turn or giving the bots any text.
    // Return normally so the private warning and retry record survive a reload.
    m.last=now
    if(!m.warning){m.warning=flag;return}
    Object.assign(g,{phase:'result',reason:'moderation',loser:m.actor,draw:false,deadline:null,queue:[],requests:[]})
    return
  }
  const latest={id:uniqueId(),from:m.actor,text,replyTo:body.replyTo||null,at:now,reactions:{}}
  if(!m.questioned&&isQuestion(g,m,room,latest))m.questioned=true
  g.messages.push(latest)
  g.turn++; m.sent=(m.sent||0)+1; m.last=now
  const botIds=bots(g)
  const beats=respond({room,bots:botIds,messages:g.messages,turn:g.turn,seed:g.seed})
  let at=Math.max(now,g.queue.at(-1)?.at || 0)
  for(const b of beats.slice(0,2)){
    if(!botIds.includes(b.from) || !b.text || g.queue.length>=4) continue
    at+=g.practice?550+Math.min(300,b.text.length*4):1100+randomInt(900)
    // In a shared round, vary quotation habits so bots don't carry a unique UI marker.
    const quote=g.practice||body.replyTo||randomInt(3)===0
    g.queue.push({id:uniqueId(),from:b.from,text:b.text,at,reactions:{},
      note:g.practice?b.note:undefined,replyTo:quote?b.replyTo||null:null,react:b.react,target:latest.id})
  }
  if(g.practice&&g.turn>=6) g.deadline=at+850
}

// Each request is serialized on the single server. Retried commands are idempotent.
export function act(g,user,body,now=Date.now()){
  const m=getMember(g,user)
  check(m,'Join with the invite code first.',403)
  check(body.round===g.round,'This round has changed. Refresh to reconnect.',409)
  check(typeof body.nonce==='string'&&/^[\w-]{8,64}$/.test(body.nonce),'Missing request ID.')
  const payload=JSON.stringify([body.type,body.text,body.target,body.emoji,body.replyTo,body.phase])
  // Store only the digest. A blocked message must never be saved as a retry key.
  const fingerprint=createHash('sha256').update(payload).digest('hex')
  const previous=g.seen.find(s=>s.id===body.nonce && s.user===user)
  if(previous){
    check(previous.fingerprint===fingerprint||previous.fingerprint===payload,'This request ID was used already.',409)
    return
  }
  check(body.phase===g.phase,'The room has moved on.',409)
  switch(body.type){
    case 'start':
      check(g.phase==='lobby'&&g.members[0]===m,'Only the lobby host can start.',403)
      check(g.members.length>=2,'Invite at least one friend first.')
      deal(g,now)
      break
    case 'leave':
      check(g.phase==='lobby','Live seats stay reserved until the reveal.')
      g.members=g.members.filter(x=>x!==m)
      break
    case 'send':speak(g,m,body,now);break
    case 'predict':
      check(g.phase==='chat','Predictions close when voting begins.',409)
      check(!m.prediction,'Your prediction is already locked.',409)
      check(profiles(g).includes(body.target),'Pick a member of this chat.')
      m.prediction=body.target
      break
    case 'react': {
      const msg=g.messages?.find(x=>x.id===body.target)
      check(g.phase==='chat'&&msg&&allowedReactions.includes(body.emoji),'Reaction unavailable.')
      if(msg.reactions[m.actor]===body.emoji) delete msg.reactions[m.actor]
      else msg.reactions[m.actor]=body.emoji
      break
    }
    case 'call':
      check(g.phase==='chat'&&g.turn>0,'Send a message before calling a vote.')
      if(!g.requests.includes(m.actor)) g.requests.push(m.actor)
      if(g.requests.length===g.members.length) openVote(g,now)
      break
    case 'vote':
      check(activeBallot(g),'The ballot is closed.',409)
      check(!g.votes[m.actor],'Your vote is already locked.',409)
      check(g.candidates.includes(body.target)&&body.target!==m.actor,'Choose another eligible profile.')
      g.votes[m.actor]=body.target
      if(g.members.every(x=>g.votes[x.actor])) closeVote(g,now)
      break
    default: throw new GameError('Unknown action.')
  }
  g.seen.push({id:body.nonce,user,fingerprint})
  if(g.seen.length>600) g.seen.shift()
  mark(g,now)
}

export function view(g,user,now=Date.now()){
  const m=getMember(g,user)
  check(m,'Use the original browser or join with an invite code.',403)
  const {code,room,rev,phase,practice,deadline,round}=g
  const state={code,room,rev,phase,practice,deadline,round,now,players:g.members.length,host:m===g.members[0]}
  if(phase==='lobby') return {...state,seat:g.members.indexOf(m)+1}
  const source=sceneFor(room)
  const profile=source.cast.find(c=>c.id===m.actor)
  Object.assign(state,{
    me:{id:m.actor,role:m.outsider?'Outsider':'Insider',brief:m.outsider?null:profile.brief,
      mission:missionFor(g,m,source)},
    messages:g.messages,turn:g.turn,started:g.started,ballots:g.ballots,
  })
  if(phase==='chat'&&m.warning)state.me.warning=m.warning
  if(phase==='chat') Object.assign(state,{
    requested:g.requests.includes(m.actor),requestCount:g.requests.length,
    typing:g.practice ? g.queue[0]?.from || null : null, due:g.practice ? g.queue[0]?.at||null : null,
    chips:g.turn?suggestions({room:source,messages:g.messages,turn:g.turn}):source.chips
  })
  if(activeBallot(g)) Object.assign(state,{candidates:g.candidates,myVote:g.votes[m.actor]||null})
  if(phase==='result'){
    state.reward=score(g,m)
    state.result={loser:g.loser,draw:g.draw,reason:g.reason||'vote',
      roles:Object.fromEntries(profiles(g).map(id=>[id,human(g,id)?.outsider?'Outsider':human(g,id)?'Insider':'Bot']))}
    state.later=source.notes.filter(n=>n.later)
  }
  return state
}
