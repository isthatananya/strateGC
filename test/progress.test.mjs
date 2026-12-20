import test from 'node:test'
import assert from 'node:assert/strict'
import {collect,startingProgress,levelFor} from '../public/progress.js'

const game=(round,win=true,id='sal')=>({
  round,me:{id:'wil',mission:{contact:id}},result:{loser:win?'leo':'wil'},
  reward:{question:20,survival:win?30:0,total:win?80:50},
  code:'ABCDEF',messages:[{text:'secret'}]
})
test('XP and cast cards accumulate independently of recent history and cannot be earned twice',()=>{
  const start=startingProgress()
  assert.equal(collect(start,{round:'pending'}),start)
  let progress=collect(start,game('one'))
  assert.equal(progress.xp,80)
  assert.equal(levelFor(progress.xp),1)
  assert.equal(collect(progress,game('one')),progress)
  progress=collect(progress,game('two'))
  assert.equal(levelFor(progress.xp),2)
  assert.deepEqual(progress.cards,['sal'])
  assert.equal(progress.streak,2)
  progress=collect(progress,game('three',false,'leo'))
  assert.deepEqual(progress.cards,['leo','sal'])
  assert.equal(progress.best,2)
  assert.equal(progress.streak,0)
  for(let i=0;i<202;i++) progress=collect(progress,game('old'+i))
  assert.equal(collect(progress,game('one')),progress)
  assert.doesNotMatch(JSON.stringify(progress),/ABCDEF|secret|wil/)
})
test('no card or XP for a moderator removal, no free streak for a silent survivor',()=>{
  const p=collect(startingProgress(),game('one'))
  const blocked=game('two',false,'new')
  blocked.reward={total:0,survival:0,question:0}
  const end=collect(p,blocked)
  assert.equal(end.streak,0)
  assert.equal(end.xp,80)
  assert.deepEqual(end.cards,['sal'])
  assert.equal(collect(end,{...blocked,round:'three',result:{loser:'leo'}}).streak,0)
})
