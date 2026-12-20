const paths={
 trophy:'M6 3h12v6a6 6 0 0 1-12 0zM6 5H2v2q0 5 5 5M18 5h4v2q0 5-5 5M12 15v4m-5 2h10m-8-1h6',
 target:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M18 12a6 6 0 1 1-12 0 6 6 0 1 1 12 0M13 12a1 1 0 1 1-2 0 1 1 0 1 1 2 0',
 cards:'M7 6h13v15H7zM4 17H2V2h13v1M10 17q3.5-5 7 0M16 11a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0',
 shield:'M12 2 3.5 5v6q0 7 8.5 11 8.5-4 8.5-11V5zM8.5 11.5l2.4 2.4 4.8-5',
 moon:'M21 13a9 9 0 1 1-10-10A7.5 7.5 0 0 0 21 13Z',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5',
 display:'M3 4h18v13H3zM12 17v3M7 20h10',
 home:'M3 10 12 3l9 7v11h-6v-7H9v7H3Z',
 timeline:'M5 3v18M9 6h11M9 12h8M9 18h11M3 6h4M3 12h4M3 18h4',
 globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2c6 5 6 15 0 20-6-5-6-15 0-20Z',
 share:'M8 10l8-5M8 14l8 5M8 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0M22 5a3 3 0 1 1-6 0 3 3 0 0 1 6 0M22 19a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
 hand:'M8 12V4a1.5 1.5 0 0 1 3 0v7-8a1.5 1.5 0 0 1 3 0v8-6a1.5 1.5 0 0 1 3 0v7-4a1.5 1.5 0 0 1 3 0v6a8 8 0 0 1-14 5l-4-6c-1-2 1-3 3-2l3 3z',
 swap:'M3 8h18l-5-5M21 16H3l5 5',
 account:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M15.4 9a3.4 3.4 0 1 1-6.8 0 3.4 3.4 0 0 1 6.8 0M5 19q7-9 14 0',
 search:'M21 21l-5-5M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0',
 filter:'M3 7h3m4 0h11M3 17h11m4 0h3M10 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0m8 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
 help:'M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0M9.2 9a3 3 0 0 1 5.8 1c0 2-3 2-3 4m0 3h.01',
 plus:'M5 12h14M12 5v14',
 users:'M16 21v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2m11-14a4 4 0 1 1-8 0 4 4 0 1 1 8 0m4-3a4 4 0 0 1 0 7m2 4q3 1 3 5',
 join:'M11 4h7a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-7m-8-8h12m-5-5 5 5-5 5',
 settings:'M10 2h4l.6 2.5 2.4 1.4 2.5-.6 2 3.4-1.9 2.1v2.5l1.9 2.1-2 3.4-2.6-.7-2.3 1.4L14 22h-4l-.6-2.5-2.3-1.4-2.6.7-2-3.4 1.9-2v-2.6l-1.9-2.1 2-3.4 2.6.6 2.3-1.4L10 2ZM15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0',
 back:'m14 5-7 7 7 7',arrow:'m9 5 7 7-7 7',down:'m5 9 7 7 7-7',x:'M6 6l12 12m0-12L6 18',
 smile:'M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0M8 14q4 5 8 0M9 9h.01M15 9h.01',
 send:'M2.5 2.4 22 12 2.5 21.6 2 14l13-2L2 10z',
 pin:'M15 3l6 6m-7-5-5 5-4 1-1 1 9 9 1-1 1-4 5-5M9 15l-6 6',
 vote:'M5 11l-3 5v4h20v-4l-3-5M2 16h20M7 12V3h10v9m-7-5 1.5 1.5 3-3M5 12h14',
 info:'M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0M12 16v-5m0-3v-.2',
 dots:'M12 5h.01M12 12h.01M12 19h.01',
 lock:'M6 10h12v10H6zM8 10V7a4 4 0 0 1 8 0v3m-4 4v2',
 eye:'M2 12q10-16 20 0-10 16-20 0M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 hide:'M3 3l18 18M10 5.5Q17 4 22 12l-3.4 4.3M14 18q-6 2-12-6l3-4m4.5 2a3 3 0 0 0 4 4',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 save:'M6 3h12v18l-6-4-6 4V3Z',
 copy:'M8 8h12v13H8zM4 16H3V3h12v1',
 again:'M3 11a9 9 0 1 1 2 7m-2-13v6h6',
 link:'M9 15l6-6m-4-2 3-3a4.24 4.24 0 1 1 6 6l-3 3m-4 4-3 3a4.24 4.24 0 1 1-6-6l3-3',
 clock:'M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0M12 6v6l4 2',
 calendar:'M3 5h18v16H3zM3 10h18M7 3v4m10-4v4',
 reply:'M9 5 2 12l7 7v-4q8-1 12 4-1-11-12-10V5',
 download:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
 check:'m4 12 5 5L20 6', tick:'m2 12 5 5 10-11m-5 9 2 2 8-9',
 chat:'M21 11a9 8 0 0 1-9 8l-4-.7L3 21l.9-6A9 8 0 1 1 21 11Z',
 star:'M12 2Q13 11 22 12 13 13 12 22 11 13 2 12 11 11 12 2Z',
 person:'M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M2 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2m0-11h6m-3-3v6'
}
export const icon=(name,size=20)=>'<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(name==='dots'?3.6:1.8)+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[name]+'"/></svg>'
export const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;")
const scenes=new Set(['triple-alliance','telegraph-desk','nawabs-council','terms'])
const pictures=new Map()
const portraits=new Map(Object.entries({
  'Mohandas Gandhi':'por-gandhi', 'Shivaji':'por-shivaji','Jawaharlal Nehru':'por-nehru',
  'Babur':'por-babur','Napoleon Bonaparte':'por-napoleon','George Washington':'washington',
  'Charles Cornwallis':'cornwallis','Comte de Rochambeau':'rochambeau','Neville Chamberlain':'por-chamberlain'
}))
const palette=['#15695f','#924122','#344c81','#7d415c','#896126','#3f6750','#5f4b85','#365d74']
function seal(label,shade,group=false){
  const initials=label.split(/\s+/).filter(w=>/^\p{L}/u.test(w)).slice(0,2).map(w=>w[0]).join('').toUpperCase()
  const color=palette[shade%palette.length]
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128">
    <rect width="128" height="128" fill="${color}"/><circle cx="64" cy="64" r="56" fill="none" stroke="#ffefd0" stroke-width="2" opacity=".5"/>
    <g fill="#ffefd0"><path d="M64 15l5 7-5 7-5-7zm0 84 5 7-5 7-5-7z"/>
    <text x="64" y="81" text-anchor="middle" font-family="${group?'Georgia,serif':'Arial,sans-serif'}" font-weight="bold" font-size="48">${esc(initials)}</text></g></svg>`
  return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)
}
export function registerArt(rooms){
  rooms.forEach((r,i)=>{
    const legacy=scenes.has(r.id)
    pictures.set(r.id,legacy?'/art/'+r.id+'.svg':seal(r.title,i,true))
    r.cast.forEach((c,j)=>{
      const image=legacy?c.id:portraits.get(c.name)
      pictures.set(c.id,image?'/art/'+image+'.webp':seal(c.name,i+j*3))
    })
  })
}
export const artUrl=(id,ext='.webp')=>pictures.get(id)||'/art/'+encodeURIComponent(id)+ext
export const art=id=>'<img class="avatar" src="'+esc(artUrl(id))+'" alt="">'
export const btn=(action,text,style='secondary',attrs='')=>'<button type="button" class="'+style+'" data-do="'+action+'" '+attrs+'>'+text+'</button>'
export const ib=(a,i,label,attrs='')=>btn(a,icon(i),'icon','title="'+esc(label)+'" aria-label="'+esc(label)+'" '+attrs)
export const ruleCopy=`
 <p class="lead">One outsider. One kick. Three winners.</p>
 <div class="step"><b>1</b><div><strong>Check your secret role</strong><p>One human plays as themselves under a borrowed name. The other humans play historical figures with private goals. Scripted bots fill the four seats.</p></div></div>
 <div class="step"><b>2</b><div><strong>Talk your way in</strong><p>Question suspicious replies and defend your cover. Friends get two minutes. Everyone can call a vote early after the first message. Practice gives you up to six messages, with no chat timer.</p></div></div>
 <div class="step"><b>3</b><div><strong>Vote to kick</strong><p>Vote for another profile within 30 seconds. Bots vote too. Miss the deadline and you abstain. Most votes loses. A tie gets a 20-second runoff, then a draw if still tied.</p></div></div>
 <div class="step"><b>4</b><div><strong>Survive the first kick</strong><p>Whoever gets kicked loses, even a bot or an innocent insider. Everyone left wins, including an outsider who fooled the room.</p></div></div>
 <div class="step"><b>${icon('shield',16)}</b><div><strong>Respect the other players</strong><p>The automated moderator blocks personal attacks, threats and repeated spam. One private warning. A second violation in the same round ends the game with your removal.</p></div></div>`
