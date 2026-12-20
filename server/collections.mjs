// One event may have two or more separate four-person conversations.
// Never import the scripts in the browser. The game publishes a filtered catalog.
export function expand(collections) {
  return collections.flatMap(({event,eventTitle,regions,aliases=[],rooms}) => rooms.map(input => {
    const {id,cast,opener,notes,...details}=input
    const people=cast.map(([slug,name,short,job,brief,answer,challenge,historical])=>({
      id:id+'-'+slug, name,short,job,brief,answer,challenge,historical
    }))
    const facts=notes.map((n,i)=>({...n,id:'H'+(i+1)}))
    const note=facts.find(n=>!n.later)?.id
    const tags=new Set(regions)
    if(tags.has('India')) tags.add('South Asia')
    if(event.startsWith('ww2-')) tags.add('WWII')
    return {id,event,eventTitle,regions:[...tags],aliases:[...aliases,
      ...tags.has('WWII')?['World War II','World War 2','WW2','Second World War']:[],
      ...tags.has('India')?['Bharat','भारत','Indian history']:[]],
      ...details,cast:people,pinBy:people[0].id,notes:facts,
      opener:opener.map((text,i)=>({from:people[i].id,text,...i===0&&{note}}))}
  }))
}

const modern=/\b(wifi|tiktok|instagram|whatsapp|laptop|google|netflix|selfie|discord|chatgpt|iphone|twitter|202\d)\b/i
const suspicion=/\b(outsider|impost[oe]r|bot|sus|spy|liar|vote|fake|reveal roles|pretend\w*)\b/i
const question=/[?？]|\b(why|what|where|how|who|when|explain|tell)\b/i
const follow=[
  ['Who can confirm that?', 'Which detail changed?'],
  ['Where did you hear this?', 'Who else was there?'],
  ['Which account do you trust?', 'What do you remember?'],
  ['Who is avoiding the question?', 'What did you see yourself?'],
  ['Can you vouch for anyone?', 'Who gave two different answers?']
]
export const nextPrompts=turn=>follow[(turn-1)%follow.length]

export function answerInRole({room,available,messages,latest,text,variation,directed}){
  const candidates=available.map(id=>room.cast.find(c=>c.id===id))
  const seen=new Set(messages.slice(room.opener.length).map(m=>m.text))
  const offset=variation%candidates.length
  const speakers=candidates.slice(offset).concat(candidates.slice(0,offset))
  const words=new Set(text.match(/[\p{L}\p{N}]{4,}/gu))
  const relevance=c=>[...words].filter(w=>!['what','have','which','that','with','were','they','from','about'].includes(w)
    && (c.job+' '+c.answer+' '+c.challenge).toLowerCase().includes(w)).length
  speakers.sort((a,b)=>relevance(b)-relevance(a))
  const selected=speakers.find(c=>c.id===directed)
  const order=selected?[selected]:speakers
  const intrusion=modern.test(text)
  const press=intrusion || suspicion.test(text)
  const ask=question.test(text)&&!press
  const options=order.flatMap(c=>{
    const options=ask || (!press&&variation%2) ? [c.answer,c.challenge] : [c.challenge,c.answer]
    return options.map(line=>({from:c.id,text:line}))
  })
  const member=room.cast.find(c=>c.id===latest.from)
  const fallback=[
    member.short+', who else heard your account?',
    'I’ve heard two versions. Which one will you stand by?',
    'You seem certain. Did you see that yourself?',
    'Whose account would you put beside yours?',
    'I would like a second witness before I accept that.',
    'What would the others say if I asked them separately?'
  ]
  const mismatch=intrusion && 'That word is unfamiliar here. Where did you hear it?'
  const response=(mismatch&&!seen.has(mismatch)?{from:order[0].id,text:mismatch}:null)
    || options.find(line=>!seen.has(line.text))
    || {from:order[0].id,text:fallback.find(line=>!seen.has(line))||order[0].challenge}
  if(latest.id!=null)response.replyTo=latest.id
  if(ask && !messages.slice(4).some(m=>m.note)) response.note=room.notes.find(n=>!n.later).id
  return [response]
}
