// Apply the saved palette before the stylesheets load, including on direct invite links.
;(() => {
  const media=matchMedia('(prefers-color-scheme: dark)')
  const key='strategc-appearance'
  const choices=['system','light','dark']
  const root=document.documentElement
  let preference='system'
  function read(){
    try{
      const value=localStorage.getItem(key)
      preference=choices.includes(value)?value:'system'
    }catch{preference='system'}
  }
  function apply(){
    const theme=preference==='system'?(media.matches?'dark':'light'):preference
    root.dataset.theme=theme
    root.dataset.appearance=preference
    document.querySelector('meta[name="theme-color"]').content=theme==='dark'?'#111b21':'#075e54'
    window.dispatchEvent(new Event('appearancechange'))
  }
  window.setAppearance=value=>{
    if(!choices.includes(value))return
    preference=value
    try{localStorage.setItem(key,preference)}catch{/* Keep the preference for this page. */}
    apply()
  }
  media.addEventListener('change',()=>{if(preference==='system')apply()})
  window.addEventListener('storage',e=>{if(e.key===key||e.key===null){read();apply()}})
  read()
  apply()
})()
