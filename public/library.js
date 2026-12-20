// Discovery state is local. Never store invite codes or message bodies in this index.
export const topics=['Indian history','World War II','World War I','Europe','Americas','Asia Pacific','Africa']
export const normal=s=>s.normalize('NFD').replace(/\p{Diacritic}|[^\p{Letter}\p{Number}]/gu,'').toLowerCase()
const feature=['ww2-britain','in-salt','ww2-hiroshima','in-delhi-1857','ww2-poland','ww2-nagasaki','in-purandar','world-actium','ww2-imphal','wwi','world-cuba','in-independence','world-waterloo']
const months='Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')
export function dateIndex(date){
  const [day,month,year]=date.split(' ')
  return Number(year)*(/BCE|BC\b/.test(date)?-1:1)*400+months.indexOf(month)*32+Number(day)
}
const order=e=>feature.includes(e.id)?feature.indexOf(e.id):100
export function groupRooms(rooms){
  const groups=new Map()
  for(const room of rooms){
    const {event:id,eventTitle:title}=room
    if(!groups.has(id))groups.set(id,{id,title,rooms:[],tags:new Set(),terms:''})
    const g=groups.get(id)
    g.rooms.push(room)
    const r=room.regions.join(' ')
    if(/India/.test(r))g.tags.add(topics[0])
    if(/WWII/.test(r))g.tags.add(topics[1])
    if(id==='wwi')g.tags.add(topics[2])
    if(/Europe/.test(r)||['world-actium','world-waterloo','world-reykjavik'].includes(id))g.tags.add(topics[3])
    if(/America/.test(r)||['world-cuba','world-appomattox'].includes(id))g.tags.add(topics[4])
    if(/Asia|Oceania|Pacific|India/.test(r)||['world-waitangi','ww2-pearl-harbor','ww2-hiroshima','ww2-nagasaki'].includes(id))g.tags.add(topics[5])
    if(/Africa/.test(r)||id==='world-kempton')g.tags.add(topics[6])
    g.terms+=normal([room.title,room.eventTitle,room.date,room.side,room.location,r,...room.aliases,...room.cast.map(c=>c.name)].join(' '))+' '
  }
  return [...groups.values()].map(g=>{
    const first=g.rooms.reduce((a,b)=>dateIndex(a.date)<=dateIndex(b.date)?a:b)
    const tags=[...g.tags]
    return {...g,date:first.date,tags,terms:g.terms+normal(tags.join(' '))}
  }).sort((a,b)=>order(a)-order(b))
}
export function selectEvents(events,{page,topic,query,following=[],bookmarks=[]}){
  const search=normal(query)
  const result=events.filter(g=>(!topic||g.tags.includes(topic))&&
    (page!=='following'||g.tags.some(t=>following.includes(t)))&&
    (page!=='saved'||bookmarks.includes(g.id))&&g.terms.includes(search))
  if(page==='home'&&!topic&&!search&&following.length){
    const rank=g=>g.tags.filter(t=>following.includes(t)).length
    result.sort((a,b)=>rank(b)-rank(a))
  }
  if(page==='timeline')result.sort((a,b)=>dateIndex(a.date)-dateIndex(b.date))
  if(page==='saved')result.sort((a,b)=>bookmarks.indexOf(a.id)-bookmarks.indexOf(b.id))
  return result
}
export function recordRound(results,game){
  if(!game.result||results.some(r=>r.round===game.round))return results
  return [{round:game.round,room:game.room,won:game.me.id!==game.result.loser,practice:game.practice},...results].slice(0,200)
}
