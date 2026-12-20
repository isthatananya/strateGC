import test from 'node:test'
import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { once } from 'node:events'

process.env.HOST='127.0.0.1'
process.env.PORT='0'
process.env.ROOM_DB=':memory:'
const {server,clientAddress}=await import('../server/start.mjs')
if(!server.listening)await once(server,'listening')
const root='http://127.0.0.1:'+server.address().port
const codePath=g=>'/api/game/'+g.code

test('only use single valid Railway edge addresses for player rate limits',()=>{
  const req={socket:{remoteAddress:'127.0.0.1'},headers:{'x-real-ip':'192.0.2.1'}}
  assert.equal(clientAddress(req,false),'127.0.0.1')
  assert.equal(clientAddress(req,true),'192.0.2.1')
  req.headers['x-real-ip']='2001:db8::1'
  assert.equal(clientAddress(req,true),'2001:db8::1')
  for(const value of [undefined,'bad','192.0.2.1, 192.0.2.2']){
    req.headers['x-real-ip']=value
    assert.equal(clientAddress(req,true),'127.0.0.1')
  }
})

test('static links support HEAD without creating a session',async()=>{
  const res=await fetch(root+'/events',{method:'HEAD'})
  assert.equal(res.status,200)
  assert.match(res.headers.get('content-type'),/^text\/html/)
  assert.equal(res.headers.has('set-cookie'),false)
  assert.equal(await res.text(),'')
})

async function browser(){
  const catalog=await fetch(root+'/api/catalog')
  const sid=catalog.headers.get('set-cookie')
  assert.match(sid,/HttpOnly/)
  const {rooms}=await catalog.json()
  assert.ok(rooms.length>=4)
  for(const r of rooms){
    assert.ok(r.cast.every(c=>!('brief' in c||'challenge' in c||'answer' in c)))
    assert.ok(r.notes.every(n=>!n.later))
  }
  return async(path,body,status=200,origin=root)=>{
    const res=await fetch(root+path,{method:body?'POST':'GET',
      headers:{cookie:sid.split(';')[0],origin,'content-type':'application/json'},
      body:body?JSON.stringify(body):undefined})
    const data=await res.json()
    assert.equal(res.status,status,path+' '+res.status+' '+(data.error||''))
    return data
  }
}
const action=(game,type,extra={})=>({round:game.round,phase:game.phase,nonce:randomUUID(),type,...extra})

test('event interest is aggregated, reversible and independent of private games',async()=>{
  const a=await browser(),b=await browser(),url='/api/interest'
  const data={event:'in-salt',active:true}
  assert.deepEqual(await b(url),[])
  await a(url,data)
  assert.deepEqual(await a(url,data),[{event:'in-salt',count:1,mine:true}])
  assert.deepEqual(await b(url),[{event:'in-salt',count:1,mine:false}])
  assert.deepEqual(await b(url,data),[{event:'in-salt',count:2,mine:true}])
  await a(url,{...data,active:false})
  assert.deepEqual(await a(url),[{event:'in-salt',count:1,mine:false}])
  await b(url,{...data,active:false})
  assert.deepEqual(await a(url),[])
  await a(url,{...data,event:'fake'},400)
  await a(url,{...data,active:1},400)
  await a(url,data,403,'https://foreign.invalid')
})
test.after(()=>server.close())

test('SQLite keeps predictions and warnings private and a moderator kick ends the game for everyone',async()=>{
  const [host,guest]=await Promise.all([browser(),browser()])
  const lobby=await host('/api/create',{room:'triple-alliance'})
  const url=codePath(lobby)
  await guest('/api/join',{code:lobby.code})
  const start=await host(url,action(lobby,'start'))
  const player=await guest(url)
  await guest(url,action(player,'predict',{target:start.me.id}))
  const bad=action(player,'send',{text:'Salandra is a moron'})
  await guest(url,bad)
  const again=await guest(url,bad)
  assert.equal(again.phase,'chat')
  assert.equal(again.me.warning,'abuse')
  assert.equal(again.me.mission.prediction,start.me.id)
  const other=await host(url)
  assert.ok(!other.me.warning&&!other.me.mission.prediction)
  assert.equal(other.messages.length,start.messages.length)
  await host(url,action(other,'kick',{target:player.me.id}),400)
  await new Promise(done=>setTimeout(done,680))
  const result=await guest(url,action(again,'send',{text:'you are an idiot'}))
  assert.equal(result.phase,'result')
  assert.equal(result.result.reason,'moderation')
  assert.equal(result.result.loser,player.me.id)
  const winner=await host(url)
  assert.deepEqual(winner.result,result.result)
  assert.equal(winner.reward.total,0)
  assert.equal(result.reward.total,0)
  assert.deepEqual(winner.ballots,[])
  assert.doesNotMatch(JSON.stringify(winner),/moron|idiot/)
  const next=await host(url,action(winner,'rematch'))
  await guest(url,action(result,'rematch'))
  await host(codePath(next),action(next,'start'))
  const fresh=await guest(codePath(next))
  assert.ok(!fresh.me.warning&&!fresh.me.mission.prediction)
})
test('the HTTP room service isolates sessions, locks voting and keeps results consistent across refresh and rematch',async ()=>{

  const [host,guest,third,other]=await Promise.all(Array.from({length:4},browser))
  const scene={room:'triple-alliance'}
  await host('/api/create',scene,403,'https://foreign.invalid')
  const lobby=await host('/api/create',scene)
  const url=codePath(lobby)
  const invite={code:lobby.code}
  await guest(url,null,403)
  await guest('/api/join',invite)
  await guest(url,action(lobby,'start'),403)
  await third('/api/join',invite)
  await other('/api/join',invite,409)
  const h=await host(url,action(lobby,'start'))
  const b=await guest(url)
  const c=await third(url)
  assert.equal(new Set([h.me.id,b.me.id,c.me.id]).size,3)
  assert.equal([h,b,c].filter(x=>x.me.role==='Outsider').length,1)
  await other(url,null,403)
  await other('/api/join',invite,409)
  await host(url,action(h,'send',{text:'a'.repeat(501)}),400)
  const submit=action(h,'send',{text:'Who has an iPhone?',from:c.me.id,role:'admin'})
  const [one,two]=await Promise.all([host(url,submit),host(url,submit)])
  assert.equal(one.turn,1);assert.equal(two.turn,1)
  assert.equal(one.messages.at(-1).from,h.me.id)
  assert.equal(one.typing,null)
  const synchronized=await guest(url)
  assert.equal(synchronized.turn,1)
  await host(url,action(h,'call'))
  await guest(url,action(b,'call'))
  const ballot=await third(url,action(c,'call'))
  assert.equal(ballot.phase,'vote')
  assert(ballot.messages.some(m=>m.text.includes('“iphone”')))
  await host(url,action(ballot,'vote',{target:h.me.id}),400)
  const target=ballot.candidates.find(id=>![h,b,c].some(p=>p.me.id===id))
  const vote=()=>action(ballot,'vote',{target})
  await guest(url,vote())
  const snapshot=await host(url)
  assert.equal(snapshot.myVote,null)
  assert.equal(snapshot.ballots.length,0)
  await guest(url,vote(),409)
  await host(url,vote())
  const result=await third(url,vote())
  assert.equal(result.result.loser,target)
  assert.equal(result.result.roles[target],'Bot')
  assert.equal(result.ballots[0].counts[target],3)
  assert.deepEqual((await host(url)).result,(await guest(url)).result)
  await third(url,action(result,'send',{text:'late'}),409)
  const rematches=await Promise.all([host,guest,third].map(fn=>fn(url,action(result,'rematch'))))
  assert.equal(new Set(rematches.map(g=>g.code)).size,1)
  assert.notEqual(rematches[0].code,lobby.code)
  assert.equal((await host(codePath(rematches[0]))).players,3)
  assert.equal((await host(url)).phase,'result')
  for(const path of ['/','/events','/events/wwi/triple-alliance','/join/'+lobby.code,'/art/wil.webp','/art/inter.woff2','/style.css','/app.js']){
    assert.equal((await fetch(root+path)).status,200)
  }
  assert.equal((await fetch(root+'/server/scenes.mjs')).status,404)
  const html=await (await fetch(root)).text()
  assert.match(html,/<title>strateGC<\/title>/)
  const {rooms}=await (await fetch(root+'/api/catalog')).json()
  const ids=new Set(rooms.flatMap(room=>room.cast.map(c=>c.id)))
  assert.equal(ids.size,rooms.length*4)
  for(const id of rooms.slice(0,4).flatMap(r=>r.cast.map(c=>c.id))){
    const portrait=await fetch(root+'/art/'+id+'.webp')
    assert.equal(portrait.status,200,id)
    assert.equal(portrait.headers.get('content-type'),'image/webp')
    const bytes=Buffer.from(await portrait.arrayBuffer())
    assert.equal(bytes.toString('ascii',8,12),'WEBP')
  }
})
