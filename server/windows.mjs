import { spawn } from 'node:child_process'
import { fileURLToPath } from 'node:url'
const lan=process.argv.includes('--lan')
process.env.HOST=lan?'0.0.0.0':'127.0.0.1'
process.env.PORT=lan?'4381':'4380'
process.env.ROOM_DB=fileURLToPath(new URL(lan?'../.data/friends.sqlite':'../.data/practice.sqlite',import.meta.url))
const address='http://127.0.0.1:'+process.env.PORT+'/'
const {server}=await import('./start.mjs')
function ready(){
  console.log(lan?'Hosting on your network. Share the invite link only with friends.':'Playing on this PC. Use Host on Wi-Fi.cmd for other devices.')
  console.log('Keep this window open while playing. Press Ctrl+C here to stop.')
  if(process.env.WAM_NO_BROWSER==='1') return
  const open=spawn('powershell.exe',['-NoProfile','-NonInteractive','-Command',"Start-Process -FilePath '"+address+"'"],{windowsHide:true,stdio:'ignore'})
  open.on('error',()=>console.log('Open '+address+' in your browser.'))
}
server.on('error',err=>{
  if(err.code==='EADDRINUSE') console.error('Port '+process.env.PORT+' is busy. Check for another game window.')
  else console.error('Could not start the game.',err.code)
  process.exitCode=1
})
if(server.listening) ready()
else server.once('listening',ready)
