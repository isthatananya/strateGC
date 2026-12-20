// Private objectives are based on the authored conversation. They do not
// depend on any other player's seat, vote or role.
export function missionFor(game,seat,scene){
  const voices=[...new Set(scene.opener.map(line=>line.from))].filter(id=>id!==seat.actor)
  const contact=voices[game.seed%voices.length]
  return {contact,questioned:!!seat.questioned,prediction:seat.prediction||null}
}

export function isQuestion(game,seat,scene,line){
  if(!line.replyTo||!/[?？؟]\s*$/u.test(line.text))return false
  if((line.text.match(/\p{Letter}/gu)||[]).length<3)return false
  const source=game.messages.find(m=>m.id===line.replyTo)
  return source?.from===missionFor(game,seat,scene).contact
}

export function score(game,seat){
  const eligible=game.phase==='result'&&game.reason!=='moderation'&&seat.sent>0
  const participation=eligible?10:0
  const question=eligible&&seat.questioned?20:0
  const prediction=eligible&&seat.prediction===game.loser?20:0
  const survival=eligible&&seat.actor!==game.loser?30:0
  return {participation,question,prediction,survival,total:participation+question+prediction+survival}
}
