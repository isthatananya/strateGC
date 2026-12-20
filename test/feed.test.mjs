import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {catalog} from '../server/game.mjs'
import {registerArt,artUrl} from '../public/ui.js'
import {groupRooms,selectEvents,dateIndex,recordRound} from '../public/library.js'

const events=groupRooms(catalog)
const filter=(opts={})=>selectEvents(events,{page:'home',query:'',topic:'',...opts})
const get=id=>events.find(e=>e.id===id)

test('discovery groups every room once, and all posters and member art resolve locally',()=>{
  registerArt(catalog)
  assert.equal(events.length,25)
  assert.equal(catalog.length,52)
  assert.deepEqual(events.flatMap(e=>e.rooms).map(r=>r.id).sort(),catalog.map(r=>r.id).sort())
  for(const event of events){
    const file=readFileSync(new URL('../public/art/cover-'+event.id+'.webp',import.meta.url))
    assert.equal(file.toString('ascii',8,12),'WEBP')
    assert.ok(event.tags.length)
    for(const room of event.rooms){
      for(const {id} of [room,...room.cast]){
        const url=artUrl(id)
        if(url.startsWith('data:'))assert.match(decodeURIComponent(url),/<svg .*<text /s)
        else assert.ok(readFileSync(new URL('../public'+url,import.meta.url)).length>100)
      }
    }
  }
})
test('chronology sorts BCE, shared regional events and different scene dates correctly',()=>{
  const ordered=filter({page:'timeline'})
  assert.equal(ordered[0].id,'world-actium')
  assert.equal(ordered.at(-1).id,'world-kempton')
  assert.ok(ordered.every(g=>Number.isFinite(dateIndex(g.date))))
  assert.equal(get('in-salt').date,'6 Apr 1930')
  assert.equal(get('ww2-hiroshima').date,'6 Aug 1945')
  assert.equal(filter({topic:'World War II'}).length,6)
  assert.equal(filter({topic:'Indian history'}).length,12)
  const subscribed=filter({page:'following',following:['World War II','Indian history']})
  assert.equal(subscribed.filter(g=>g.id==='ww2-imphal').length,1)
  assert.equal(filter({page:'following'}).length,0)
  assert.equal(filter({following:['Indian history']})[0].id,'in-salt')
  assert.equal(filter({following:['Indian history','World War II']})[0].id,'ww2-imphal')
})
test('person, event, place and side searches preserve the other perspective',()=>{
  for(const [query,id] of [['Gandhi','in-salt'],['Nazi','ww2-britain'],['Dandi','in-salt'],['nagASAKI','ww2-nagasaki'],['भारत','in-purandar'],['WW2','ww2-pearl-harbor']]){
    const e=filter({query}).find(e=>e.id===id)
    assert.ok(e?.rooms.length>=2,query)
  }
  const bookmarks=['ww2-nagasaki','in-1971','ww2-poland']
  assert.deepEqual(filter({page:'saved',bookmarks}).map(g=>g.id),bookmarks)
})
test('local results count a finished round once without keeping chat, invite code or role',()=>{
  const game={round:'one',room:'whitehall',code:'secret',practice:true,me:{id:'a'},messages:['private'],result:{loser:'b'}}
  const first=recordRound([],game)
  assert.deepEqual(first,[{round:'one',room:'whitehall',won:true,practice:true}])
  assert.deepEqual(recordRound(first,game),first)
  assert.deepEqual(recordRound(first,{...game,round:'two',result:null}),first)
  assert.equal(recordRound(first,{...game,round:'two',result:{loser:'a'}})[0].won,false)
})
