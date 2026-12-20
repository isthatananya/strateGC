// The server determines XP. The local collection only records finished results.
// Keep a separate receipt of round IDs so revisiting an old result cannot pay twice.
export const startingProgress=()=>({xp:0,cards:[],claimed:[],streak:0,best:0})
export const levelFor=xp=>Math.floor(xp/100)+1
export function collect(progress,game){
  const {round,me,result,reward}=game
  if(!result||!reward||progress.claimed.includes(round))return progress
  const id=me.mission?.contact
  const unlock=reward.question&&id&&!progress.cards.includes(id)
  const streak=reward.survival?progress.streak+1:result.loser===me.id?0:progress.streak
  return {
    xp:progress.xp+reward.total,
    cards:unlock?[id,...progress.cards]:progress.cards,
    claimed:[round,...progress.claimed],
    streak,best:Math.max(progress.best,streak)
  }
}
const key='wam-progress'
export const currentProgress=()=>JSON.parse(localStorage.getItem(key)||'null')||startingProgress()
export function saveProgress(game){
  const old=currentProgress(), updated=collect(old,game)
  if(updated!==old)localStorage.setItem(key,JSON.stringify(updated))
  return {card:old.cards.length<updated.cards.length,level:levelFor(old.xp)<levelFor(updated.xp)}
}
