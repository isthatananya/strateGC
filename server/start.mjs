import { createServer } from 'node:http'
import { DatabaseSync } from 'node:sqlite'
import { readFileSync, mkdirSync } from 'node:fs'
import { dirname, extname, join as pathJoin } from 'node:path'
import { fileURLToPath } from 'node:url'
import { randomBytes, randomInt } from 'node:crypto'
import { networkInterfaces } from 'node:os'
import { isIP } from 'node:net'
import { act, catalog, check, create, GameError, join, tick, TTL, view } from './game.mjs'

const root=fileURLToPath(new URL('../public/',import.meta.url))
const port=Number(process.env.PORT || 4173)
const host=process.env.HOST || '127.0.0.1'
const path=process.env.ROOM_DB || fileURLToPath(new URL('../.data/rooms.sqlite',import.meta.url))
if(path!==':memory:') mkdirSync(dirname(path),{recursive:true})
const db=new DatabaseSync(path)
db.exec('CREATE TABLE IF NOT EXISTS games (code TEXT PRIMARY KEY, updated INTEGER, data TEXT)')
const read=db.prepare('SELECT data FROM games WHERE code=?')
const save=db.prepare('INSERT OR REPLACE INTO games VALUES(?,?,?)')
const remove=db.prepare('DELETE FROM games WHERE code=?')
const prune=db.prepare('DELETE FROM games WHERE updated<?')
db.exec('CREATE TABLE IF NOT EXISTS interest (event TEXT NOT NULL, user TEXT NOT NULL, updated INTEGER NOT NULL, PRIMARY KEY(event,user))')
const showInterest=db.prepare('SELECT event, COUNT(*) AS count, MAX(user=?) AS mine FROM interest WHERE updated>? GROUP BY event')
const putInterest=db.prepare('INSERT OR REPLACE INTO interest VALUES(?,?,?)')
const dropInterest=db.prepare('DELETE FROM interest WHERE event=? AND user=?')
const pruneInterest=db.prepare('DELETE FROM interest WHERE updated<=?')
const interests=user=>showInterest.all(user,Date.now()-TTL).map(({event,count,mine})=>({event,count,mine:!!mine}))
const alphabet='ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
const issue=()=>Array.from({length:6},()=>alphabet[randomInt(alphabet.length)]).join('')
const saveGame=g=>save.run(g.code,g.updated,JSON.stringify(g))
const load=code=>{
  const row=read.get(code)
  check(row,'This invite is missing or has expired.',404)
  const g=JSON.parse(row.data)
  if(Date.now()-g.updated>TTL){remove.run(code);throw new GameError('This invite expired.',410)}
  const rev=g.rev
  tick(g)
  if(g.rev!==rev) saveGame(g)
  return g
}
const limits=new Map()
function budget(key,cap){
  const now=Date.now()
  let item=limits.get(key)
  if(!item || item.until<now) limits.set(key,item={n:0,until:now+60000})
  check(++item.n<=cap,'Too many requests. Try again in a minute.',429)
}
function cleanup(){
  const now=Date.now()
  prune.run(now-TTL)
  pruneInterest.run(now-TTL)
  for(const [key,{until}] of limits) if(until<now) limits.delete(key)
}
cleanup()
setInterval(cleanup,600000).unref()

const types={'.html':'text/html','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.webp':'image/webp','.woff2':'font/woff2'}
const send=(res,content,status=200)=>{
  res.writeHead(status,{'Content-Type':'application/json; charset=utf-8'})
  res.end(JSON.stringify(content))
}
function staticFile(path,res){
  const page=path==='/'||path.startsWith('/events')||path.startsWith('/join/')||path.startsWith('/play/')
  const file=page?'index.html':path.slice(1)
  const ext=extname(file)
  check(/^(art\/)?[\w-]+\.[a-z0-9]+$/i.test(file)&&types[ext],'Not found.',404)
  let content
  try{content=readFileSync(pathJoin(root,file))}catch{throw new GameError('Not found.',404)}
  res.writeHead(200,{'Content-Type':types[ext]+(['.webp','.woff2'].includes(ext)?'':'; charset=utf-8'),
    'Cache-Control':file.startsWith('art/')?'public, max-age=3600':'no-cache'})
  res.end(content)
}
const localHost=Object.values(networkInterfaces()).flat().find(n=>n.family==='IPv4'&&!n.internal&&/^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(n.address))?.address
const lanOrigin=host==='0.0.0.0'&&localHost?'http://'+localHost+':'+port:null

// Railway sets X-Real-IP at its public edge. Direct LAN clients cannot set their own budget key.
export function clientAddress(req,railway=process.env.RAILWAY_ENVIRONMENT_ID){
  const forwarded=req.headers['x-real-ip']
  return railway && typeof forwarded==='string' && isIP(forwarded) ? forwarded : req.socket.remoteAddress
}

async function handle(req,res){
  res.setHeader('Cache-Control','no-store')
  res.setHeader('X-Content-Type-Options','nosniff')
  res.setHeader('Referrer-Policy','no-referrer')
  res.setHeader('Content-Security-Policy',"default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' blob: data:; frame-ancestors 'none'; base-uri 'none'; form-action 'self'")
  const pathname=new URL(req.url,'http://local').pathname
  if((req.method==='GET'||req.method==='HEAD')&&!pathname.startsWith('/api/')) return staticFile(pathname,res)
  const ip=clientAddress(req)
  const cookie=(req.headers.cookie||'').match(/(?:^|;\s*)wam=([a-f0-9]{48})(?:;|$)/)?.[1]
  if(req.method==='GET'&&pathname==='/api/catalog'){
    if(!cookie) res.setHeader('Set-Cookie','wam='+randomBytes(24).toString('hex')+'; HttpOnly; SameSite=Strict; Path=/; Max-Age=172800'+(req.headers['x-forwarded-proto']==='https'?'; Secure':''))
    return send(res,{rooms:catalog,lanOrigin:/^(127\.0\.0\.1|localhost)(:\d+)?$/.test(req.headers.host)?lanOrigin:null})
  }
  check(cookie,'Please reload to restore your session.',401)
  if(req.method==='GET'&&pathname==='/api/interest'){
    budget(ip+'read',1500)
    return send(res,interests(cookie))
  }
  const urlMatch=pathname.match(/^\/api\/game\/([A-Z2-9]{6})$/)
  if(req.method==='GET'&&urlMatch){
    budget(ip+'read',1500)
    return send(res,view(load(urlMatch[1]),cookie))
  }
  check(req.method==='POST','No such route.',404)
  const origin=req.headers.origin
  check(origin&&/^https?:\/\//.test(origin)&&new URL(origin).host===req.headers.host,'Use this site to play.',403)
  check(req.headers['content-type']?.split(';')[0]==='application/json','Expected JSON.',415)
  budget(ip+'write',300)
  let size=0
  const chunks=[]
  for await(const chunk of req){ size+=chunk.length; check(size<=8192,'Request too large.',413);chunks.push(chunk) }
  let body
  try { body=JSON.parse(Buffer.concat(chunks).toString()) } catch{ throw new GameError('Invalid JSON.') }
  check(body && typeof body==='object','Invalid request.')
  if(pathname==='/api/interest'){
    check(typeof body.active==='boolean'&&catalog.some(r=>r.event===body.event),'Choose an available event.')
    budget(cookie+'interest',60)
    if(body.active) putInterest.run(body.event,cookie,Date.now())
    else dropInterest.run(body.event,cookie)
    return send(res,interests(cookie))
  }
  // No awaits below: room updates and database writes run serially.
  let g
  if(pathname==='/api/create'){
    budget(cookie+'create',35)
    let code=issue()
    while(read.get(code)) code=issue()
    g=create(code,body.room,cookie,body.practice===true)
  } else if(pathname==='/api/join'){
    budget(ip+'invite',45)
    check(typeof body.code==='string'&&/^[A-Z2-9]{6}$/.test(body.code),'Enter a six-character room code.')
    g=load(body.code)
    join(g,cookie)
  } else if(urlMatch) {
    g=load(urlMatch[1])
    if(body.type==='rematch'){
      check(g.phase==='result'&&g.members.some(m=>m.user===cookie)&&body.round===g.round,'Finish the round first.',403)
      let next
      if(g.next && read.get(g.next)){
        next=load(g.next)
        join(next,cookie)
      } else {
        let code=issue()
        while(read.get(code)) code=issue()
        next=create(code,g.room,cookie,g.practice)
        g.next=code
        saveGame(g)
      }
      g=next
    } else {
      act(g,cookie,body)
      if(body.type==='leave'){
        if(g.members.length) saveGame(g);else remove.run(g.code)
        return send(res,{left:true})
      }
    }
  }else throw new GameError('Unknown route.',404)
  const state=view(g,cookie)
  saveGame(g)
  send(res,state)
}
export const server=createServer((req,res)=>handle(req,res).catch(e=>{
  if(!(e instanceof GameError)) console.error('Room service failure',e.name,e.code||'')
  if(!res.headersSent) send(res,{error:e instanceof GameError?e.message:'The room could not update. Try again.'},e.status||500)
  else res.end()
}))
server.listen(port,host,()=>{
  console.log('strateGC  http://'+(host==='0.0.0.0'?'localhost':host)+':'+server.address().port)
  if(lanOrigin) console.log('Same Wi-Fi: '+lanOrigin)
})
