import { randomInt, randomUUID } from 'node:crypto'
import { rooms } from './scenes.mjs'

export const TTL = 24*60*60*1000
export class GameError extends Error {
  constructor(message,status=400){ super(message); this.status=status }
}
export const check=(condition, message, status)=>{ if(!condition) throw new GameError(message, status) }
export const sceneFor = id=>rooms.find(room=>room.id===id)
export const catalog = rooms.map(({cast,notes,opener,...rest})=>({
  ...rest, cast:cast.map(({brief,...publicCard})=>publicCard),
  notes:notes.filter(n=>!n.later), preview:opener.at(-1).text
}))
const pick = a=>a[randomInt(a.length)]
const uniqueId = ()=>randomUUID().slice(0,12)
const getMember = (g,user)=>g.members.find(m=>m.user===user)
const profiles = g=>sceneFor(g.room).cast.map(p=>p.id)
const human = (g,actor)=>g.members.find(m=>m.actor===actor)
const bots = g=>profiles(g).filter(p=>!human(g,p))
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

// Each request is serialized on the single server. Retried commands are idempotent.
export function act(g,user,body,now=Date.now()){
  const m=getMember(g,user)
  check(m,'Join with the invite code first.',403)
  check(body.round===g.round,'This round has changed. Refresh to reconnect.',409)
  check(typeof body.nonce==='string'&&/^[\w-]{8,64}$/.test(body.nonce),'Missing request ID.')
  const fingerprint=JSON.stringify([body.type,body.text,body.target,body.emoji,body.replyTo,body.phase])
  const previous=g.seen.find(s=>s.id===body.nonce && s.user===user)
  if(previous){
    check(previous.fingerprint===fingerprint,'This request ID was used already.',409)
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
    me:{id:m.actor,role:m.outsider?'Outsider':'Insider',brief:m.outsider?null:profile.brief},
    messages:g.messages,turn:g.turn,started:g.started,ballots:g.ballots,
  })
  if(phase==='chat') Object.assign(state,{
    requested:g.requests.includes(m.actor),requestCount:g.requests.length,
    typing:g.practice ? g.queue[0]?.from || null : null, due:g.practice ? g.queue[0]?.at||null : null,
    chips:source.chips
  })
  return state
}
