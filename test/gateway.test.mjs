import test from 'node:test'
import assert from 'node:assert/strict'
import {handle} from '../api/gateway.js'

const site='https://game.example'
const service='https://strategc-production.up.railway.app'
const cookie='wam='+'1'.repeat(48)
const write=(path,origin=site,body='{}',type='application/json')=>new Request(site+path,{
  method:'POST',body,headers:{origin,'content-type':type,cookie:'unrelated=abc; '+cookie+'; other=xyz'}
})

test('Vercel forwards only the game cookie to the fixed service after checking the origin',async()=>{
  let call
  const result=await handle(write('/api/game/ABCDEF'),async(url,init)=>{
    call={url,...init}
    return Response.json({error:'Round over.'},{status:409})
  })
  assert.equal(call.url,service+'/api/game/ABCDEF')
  assert.equal(call.redirect,'error')
  assert.deepEqual(call.headers,{accept:'application/json',origin:service,'content-type':'application/json',cookie})
  assert.equal(Buffer.from(call.body).toString(),'{}')
  assert.equal(result.status,409)
  assert.deepEqual(await result.json(),{error:'Round over.'})
  assert.match(result.headers.get('cache-control'),/no-store/)
})

test('a catalog visit gets one secure host-only cookie and no cached session',async()=>{
  const result=await handle(new Request(site+'/api/gateway?path=catalog'),async url=>{
    assert.equal(url,service+'/api/catalog')
    return Response.json({rooms:[]},{headers:{'set-cookie':cookie+'; Domain=other.example','cache-control':'public'}})
  })
  assert.equal(result.status,200)
  assert.equal(result.headers.get('set-cookie'),cookie+'; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=172800')
  assert.match(result.headers.get('cache-control'),/no-store/)
})

test('invalid routes, methods, origins and payloads never reach the game service',async()=>{
  let called=false
  for(const [req,status] of [
    [write('/api/join','https://elsewhere.example'),403],
    [write('/api/create',site,'{}','text/plain'),415],
    [write('/api/interest',site,'a'.repeat(8193)),413],
    [write('/api/catalog'),404],
    [new Request(site+'/api/create'),404],
    [new Request(site+'/api/gateway?path=https://elsewhere.example'),404],
    [new Request(site+'/api/game/ABCDEF',{method:'DELETE'}),405]
  ]){
    const result=await handle(req,async()=>{called=true})
    assert.equal(result.status,status)
    assert.match(result.headers.get('cache-control'),/no-store/)
  }
  assert.equal(called,false)
})

test('a failed upstream never exposes network errors or HTML to players',async()=>{
  for(const send of [async()=>{throw Error('private')},async()=>new Response('private')]){
    const result=await handle(new Request(site+'/api/gateway?path=game%2FABCDEF'),send)
    assert.equal(result.status,502)
    assert.doesNotMatch(await result.text(),/private/)
  }
})
