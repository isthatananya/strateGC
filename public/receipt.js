import {artUrl} from './ui.js'
// Render and export the same bitmap, entirely on this device.
const teal = '#075e54', ink = '#111b21', muted = '#52636b', paper = '#efeae2'
const colors = ['#a0441e', '#1764a5', '#80439c', '#aa335e']
const family = 'system-ui, "Segoe UI", "Noto Sans", "Segoe UI Emoji", sans-serif'
const font = (size, weight = 400) => weight + ' ' + size + 'px ' + family
const segmenter = typeof Intl.Segmenter === 'function' && new Intl.Segmenter(undefined, {granularity:'grapheme'})
const characters = s => segmenter ? Array.from(segmenter.segment(s), part => part.segment) : Array.from(s)

function node(tag, text, styles, className) {
  const el = document.createElement(tag)
  if (text) el.textContent = text
  if (styles) Object.assign(el.style, styles)
  if (className) el.className = className
  return el
}

function loadArt(id, extension) {
  return new Promise(resolve => {
    const image = new Image()
    image.onload = () => resolve(image)
    image.onerror = () => resolve(null)
    image.src = artUrl(id,extension)
  })
}

// Keep whole words when possible. Long words and emoji sequences break only
// between graphemes, even when a message uses the entire 500-character limit.
function wrap(ctx, text, width) {
  const lines = []
  for (const paragraph of text.split(/\r?\n/)) {
    let line = ''
    for (const word of paragraph.trim().split(/\s+/)) {
      const candidate = line ? line + ' ' + word : word
      if (ctx.measureText(candidate).width <= width) {
        line = candidate
        continue
      }
      if (line) lines.push(line)
      line = ''
      for (const char of characters(word)) {
        if (line && ctx.measureText(line + char).width > width) {
          lines.push(line)
          line = ''
        }
        line += char
      }
    }
    lines.push(line)
  }
  return lines
}

function shorten(ctx, lines, limit, width) {
  if (lines.length <= limit) return lines
  const visible = lines.slice(0, limit)
  const last = visible.at(-1)
  const sentence = last.match(/^.*[.!?।。！？](?=\s|$)/u)
  const end = characters(sentence?.[0] || last)
  while (end.length && ctx.measureText(end.join('') + '…').width > width) end.pop()
  visible[limit - 1] = end.join('').trimEnd() + '…'
  return visible
}

function paint(canvas, room, state, art, focus, hide) {
  const ctx = canvas.getContext('2d')
  const profiles = new Map(room.cast.map((p,i) => [p.id, {...p, color:colors[i]}]))
  const box = (x,y,w,h,r,color) => {
    ctx.beginPath()
    ctx.roundRect(x,y,w,h,r)
    ctx.fillStyle = color
    ctx.fill()
  }
  const label = (text,x,y,color,type,max = 960,align = 'left') => {
    ctx.textAlign = align
    ctx.font = type
    ctx.fillStyle = color
    ctx.fillText(text,x,y,max)
  }
  const portrait = (id,x,y,size,initial) => {
    ctx.save()
    box(x-3,y-3,size+6,size+6,(size+6)/2,'#ffffffcf')
    box(x,y,size,size,size/2,'#d3eeea')
    ctx.clip()
    if (art[id]) ctx.drawImage(art[id], x,y,size,size)
    else label(initial,x+size/2,y+size*.65,teal,font(size*.45,650),size,'center')
    ctx.restore()
  }
  const bubble = (x,y,w,h,mine) => {
    ctx.save()
    // Reflect only the bubble outline so both tails point to the upper edge.
    ctx.translate(mine ? x+w : x,y)
    if (mine) ctx.scale(-1,1)
    const r = 24
    ctx.beginPath()
    ctx.moveTo(-17,0)
    ctx.lineTo(w-r,0)
    ctx.quadraticCurveTo(w,0,w,r)
    ctx.lineTo(w,h-r)
    ctx.quadraticCurveTo(w,h,w-r,h)
    ctx.lineTo(r,h)
    ctx.quadraticCurveTo(0,h,0,h-r)
    ctx.lineTo(0,30)
    ctx.lineTo(-21,8)
    ctx.quadraticCurveTo(-28,0,-17,0)
    ctx.closePath()
    ctx.shadowColor = '#2e3a3429'
    ctx.shadowBlur = 5
    ctx.shadowOffsetY = 3
    ctx.fillStyle = mine ? '#d9fdd3' : '#fff'
    ctx.fill()
    ctx.restore()
  }
  box(0,0,1080,1350,0,paper)
  if (art.pattern) {
    ctx.save()
    ctx.globalCompositeOperation = 'multiply'
    ctx.globalAlpha = .24
    ctx.fillStyle = ctx.createPattern(art.pattern,'repeat')
    ctx.fillRect(0,0,1080,1350)
    ctx.restore()
  }
  box(0,0,1080,205,0,teal)
  portrait(room.id,56,43,120,room.title[0])
  label(room.title,213,99,'#fff',font(61,650),810)
  label(room.eventTitle + '  ·  ' + room.date,215,149,'#d5f5eb',font(32,450),810)

  const own = message => message.from === state.me.id && message.at >= state.started
  const chatTop = 248, chatEnd = state.result ? 1092 : 1216
  const bodyWidth = 748, lineHeight = 49, padding = 88, gap = 26
  const linesAllowed = n => Math.floor((chatEnd - chatTop - gap * (n-1) - n * padding) / lineHeight)
  function rows(count) {
    const start = Math.max(0, Math.min(focus - 1, state.messages.length - count))
    return state.messages.slice(start, start+count).map((m,i) => {
      const mine = own(m), hidden = mine && hide
      const profile = profiles.get(m.from)
      const type = (hidden ? 'italic ' : '') + font(39)
      ctx.font = type
      const lines = wrap(ctx, hidden ? 'Message hidden' : m.text, bodyWidth)
      const emojis = hidden ? [] : Object.values(m.reactions || {})
      const reactions = [...new Set(emojis)].map(e => {
        const n = emojis.filter(x => e===x).length
        return n > 1 ? e + ' ' + n : e
      }).join('  ')
      return { mine, hidden, profile, lines, type, reactions, isFocus: start+i === focus,
        name: mine ? 'You' : profile.name, max:1 }
    })
  }
  let messages = rows(4)
  if (messages.reduce((sum,m) => sum + m.lines.length,0) > linesAllowed(4)) messages = rows(3)
  let extra = linesAllowed(messages.length) - messages.length
  const priority = [...messages].sort((a,b) => Number(b.isFocus) - Number(a.isFocus))
  while (extra > 0 && priority.some(m => m.lines.length > m.max)) {
    for (const m of priority) {
      if (extra && m.max < m.lines.length) { m.max++; extra-- }
    }
  }
  for (const m of messages) {
    ctx.font = m.type
    m.lines = shorten(ctx,m.lines,m.max,bodyWidth)
    m.h = padding + lineHeight * m.lines.length
    const textWidth = Math.max(...m.lines.map(l => ctx.measureText(l).width))
    ctx.font = font(30,700)
    const headWidth = ctx.measureText(m.name).width
    m.w = Math.min(bodyWidth, Math.max(180, textWidth, headWidth)) + 64
  }
  const space = chatEnd - chatTop - messages.reduce((sum,m) => sum + m.h,0)
  const spacing = Math.min(56, Math.floor(space / (messages.length + 1)))
  let y = chatTop + Math.floor((space - (messages.length-1)*spacing) / 2)
  for (const m of messages) {
    const x = m.mine ? 1004 - m.w : 186
    if (!m.mine) portrait(m.profile.id,46,y,100,m.name[0])
    bubble(x,y,m.w,m.h,m.mine)
    label(m.name,x+32,y+45,m.mine ? teal : m.profile.color,font(30,700),m.w-64)
    m.lines.forEach((l,i) => label(l,x+32,y+97+i*lineHeight,m.hidden ? '#475c59' : ink,m.type,bodyWidth))
    if (m.reactions) {
      ctx.save()
      ctx.font = font(27,600)
      const width = Math.min(m.w-44,ctx.measureText(m.reactions).width + 28)
      const left = m.mine ? x+m.w-width-24 : x+24
      ctx.shadowColor = '#162c2742'
      ctx.shadowBlur = 5
      ctx.shadowOffsetY = 2
      box(left,y+m.h-25,width,41,21,'#fff')
      ctx.restore()
      label(m.reactions,left+width/2,y+m.h+5,ink,font(27,600),width-28,'center')
    }
    y += m.h + spacing
  }

  let verdict = ''
  if (state.result) {
    const lost = state.me.id === state.result.loser
    const outcome = lost ? 'You lost' : 'You won'
    const kicked = profiles.get(state.result.loser).name
    const kick = state.result.reason === 'moderation'
      ? 'Moderator removed ' + (lost ? 'you' : kicked) + '.'
      : lost ? 'You were kicked out.' : kicked + ' was kicked out.'
    verdict = outcome + '. ' + kick
    ctx.save()
    ctx.shadowColor = '#2e3a3420'
    ctx.shadowBlur = 5
    ctx.shadowOffsetY = 3
    box(60,1118,960,103,29,'#fff')
    ctx.restore()
    box(74,1132,206,75,21,lost ? '#fee5e4' : '#d9fdd3')
    label(outcome,177,1182,lost ? '#a72735' : teal,font(35,700),180,'center')
    label(kick,313,1182,ink,font(33,500),670)
  }
  box(0,1255,1080,95,0,'#fafdfb')
  if (art.logo) ctx.drawImage(art.logo,52,1272,60,60)
  const footer = 'strateGC · Fictional reenactment'
  label(footer,130,1313,teal,font(31,600),660)
  label('Scripted bots',1024,1313,muted,font(28,500),210,'right')
  canvas.setAttribute('aria-label', [room.title, room.date,
    ...messages.map(m => m.name + ' · ' + m.lines.join(' ') + (m.reactions ? '. Reactions ' + m.reactions : '')),
    verdict, footer, 'Scripted bots'].filter(Boolean).join('. '))
}

export function receipt(container, room, state) {
  // A profile may already appear in the authored opening. Only count messages
  // the person actually sent after the round began.
  const own = state.messages.flatMap((m,i) => m.from===state.me.id && m.at>=state.started ? [i] : [])
  let selected = own.length - 1
  const canvas = node('canvas',null,{display:'block',width:'auto',height:'auto',maxWidth:'100%',maxHeight:'45dvh',
    margin:'0 auto',borderRadius:'14px',boxShadow:'0 0 0 1px #182e2321, 0 4px 15px #182e2312',background:paper})
  canvas.width = 1080
  canvas.height = 1350
  canvas.setAttribute('role','img')
  const controls = node('div',null,{display:'grid',gap:'9px',marginTop:'14px'})
  const captionColor = 'var(--sub, #52636b)'
  const row = {display:'flex',alignItems:'center',justifyContent:'space-between',gap:'8px'}
  const chooser = node('div',null,row)
  const button = (text,kind='secondary') => {
    const btn = node('button',text,{minHeight:'44px',minWidth:'44px',borderRadius:'24px'},kind)
    btn.type = 'button'
    return btn
  }
  const earlier = button('←'), later = button('→')
  earlier.setAttribute('aria-label','Earlier exchange')
  later.setAttribute('aria-label','Later exchange')
  for (const btn of [earlier,later]) Object.assign(btn.style,{width:'44px',padding:'0',fontSize:'21px'})
  const position = node('span',null,{fontSize:'14px',color:captionColor,fontWeight:'500'})
  position.setAttribute('aria-live','polite')
  chooser.append(earlier,position,later)
  const privacy = node('label',null,{...row,justifyContent:'center',minHeight:'44px',fontSize:'15px',cursor:'pointer'})
  const hide = node('input',null,{width:'20px',height:'20px',accentColor:teal})
  hide.type = 'checkbox'
  privacy.append(hide,'Hide my messages')
  const actions = node('div',null,row)
  const download = button('Download PNG','primary'), share = button('Share')
  share.style.flex = download.style.flex = '1 0 auto'
  download.disabled = true
  share.style.display = 'none'
  actions.append(share,download)
  const status = node('div','Preparing preview…',{fontSize:'13px',color:captionColor,textAlign:'center'})
  status.setAttribute('role','status')
  if (own.length > 1) controls.append(chooser)
  if (own.length) controls.append(privacy)
  controls.append(actions,status)
  container.replaceChildren(canvas,controls)

  let art, revision = 0, png, file
  const filename = 'strateGC-' + room.id + '.png'
  function refresh() {
    const rev = ++revision
    position.textContent = 'Your message ' + (selected + 1) + ' of ' + own.length
    earlier.disabled = selected <= 0
    later.disabled = selected >= own.length - 1
    download.disabled = share.disabled = true
    if (!art) return
    paint(canvas, room, state, art, own[selected] ?? state.messages.length-1, hide.checked)
    canvas.toBlob(blob => {
      if (rev !== revision) return
      if (!blob) { status.textContent = 'Couldn’t prepare this image. Reopen the preview to try again.'; return }
      png = blob
      download.disabled = false
      if (navigator.share && navigator.canShare && typeof File !== 'undefined') {
        file = new File([png],filename,{type:'image/png'})
        if (navigator.canShare({files:[file]})) {
          share.disabled = false
          share.style.display = ''
        }
      }
      status.textContent = state.practice ? '1080 × 1350 · Only this image is shared.' : '1080 × 1350 · Check your friends’ words before sharing.'
    },'image/png')
  }
  earlier.onclick = () => { if (selected > 0) { selected--; refresh() } }
  later.onclick = () => { if (selected < own.length-1) { selected++; refresh() } }
  hide.onchange = refresh
  download.onclick = () => {
    const link = node('a')
    const url = URL.createObjectURL(png)
    link.href = url
    link.download = filename
    container.append(link)
    link.click()
    link.remove()
    setTimeout(() => URL.revokeObjectURL(url), 30000)
  }
  share.onclick = async () => {
    try { await navigator.share({files:[file]}) }
    catch (error) {
      if (error.name !== 'AbortError') status.textContent = 'Sharing unavailable. Save the PNG instead.'
    }
  }
  refresh()
  const ids = ['logo','pattern',room.id,...room.cast.map(c => c.id)]
  Promise.all(ids.map(id => loadArt(id, room.cast.some(c => c.id === id) ? '.webp' : '.svg'))).then(images => {
    art = Object.fromEntries(ids.map((id,i) => [id,images[i]]))
    refresh()
  })
}
