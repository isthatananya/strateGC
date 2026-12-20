// Only the game service owns room state. Vercel handles the browser session on this host.
const service='https://strategc-production.up.railway.app'
const cache={'Cache-Control':'private, no-store'}
const error=(status,message)=>Response.json({error:message},{status,headers:cache})
const session=/(?:^|;\s*)(wam=[a-f0-9]{48})(?:;|$)/

export async function handle(request,send=fetch){
  const url=new URL(request.url)
  // Rewrites can preserve the original path or expose the internal destination.
  const route=url.pathname==='/api/gateway' ? url.searchParams.get('path') : url.pathname.slice(5)
  const game=/^game\/[A-Z2-9]{6}$/.test(route)
  const post=request.method==='POST'
  if(!post && request.method!=='GET') return error(405,'Unsupported method.')
  if(!game && route!=='interest' && !(post?['create','join']:['catalog']).includes(route))
    return error(404,'Unknown route.')

  const headers={accept:'application/json'}
  const cookie=request.headers.get('cookie')?.match(session)?.[1]
  if(cookie) headers.cookie=cookie
  let body
  if(post){
    if(request.headers.get('origin')!==url.origin) return error(403,'Use this site to play.')
    if(request.headers.get('content-type')?.split(';')[0].trim().toLowerCase()!=='application/json')
      return error(415,'Expected JSON.')
    if(Number(request.headers.get('content-length'))>8192) return error(413,'Request too large.')
    body=await request.arrayBuffer()
    if(body.byteLength>8192) return error(413,'Request too large.')
    headers.origin=service
    headers['content-type']='application/json'
  }

  try{
    const response=await send(service+'/api/'+route,{
      method:request.method,headers,body,redirect:'error',signal:AbortSignal.timeout(20000)
    })
    if(response.headers.get('content-type')?.split(';')[0]!=='application/json')
      return error(502,'Game service unavailable. Please retry.')
    const reply=new Headers({...cache,'Content-Type':'application/json; charset=utf-8'})
    const issued=response.headers.get('set-cookie')?.match(session)?.[1]
    if(route==='catalog' && response.ok && issued)
      reply.set('Set-Cookie',issued+'; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=172800')
    return new Response(response.body,{status:response.status,headers:reply})
  }catch{
    return error(502,'Game service unavailable. Please retry.')
  }
}

export default {fetch:request=>handle(request)}
