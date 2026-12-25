import assert from 'node:assert/strict'
import {step,pilot,fresh,previewRecovery,panels,at,deck,dt,hazards} from './route.js'
import {movement,footAt,stance,sole,toe,stride} from './motion.js'
const near=(a,b,tol=1e-5)=>assert.ok(Math.abs(a-b)<tol,'Expected '+a+' and '+b+' to differ by less than '+tol)
function run(trial,control,shouldFinish=true){
 let q=fresh(),frames=0,unstuck=0; q.trial=trial
 let cpTime=0,last=null
 while(!q.done&&q.t<80){
  const cmd=control(q,pilot(q))
  if(!cmd)break
  let before=q.dead
  let dest=before>0&&before<dt?previewRecovery(q):null
  step(q,cmd)
  if(q.dead&&!before)cpTime=q.t
  if(dest){
   near(q.x,dest.x);near(q.y,dest.y)
   near(q.t-cpTime,1.54,dt)
   assert.equal(q.losses,dest.losses)
   unstuck++
  }
  if(!q.dead){
   let m=movement(q)
   for(let f of m.legs)for(let k of ['thigh','knee','wrist','elbow','arm','tilt'])assert.ok(Number.isFinite(f[k]),'invalid '+k+' at '+q.n)
   if(q.ground>=0&&!q.vault){
    let d=deck(q.ground,q.age)
    near(q.y,at(d,q.x),.002)
   }
  }
  frames++
 }
 if(shouldFinish)assert(q.done)
 assert.equal(unstuck,q.losses)
 return q
}
for(let n=0;n<100;n++){
 const f=footAt(n*.01*stance),u=n*.01*stance
 near(f.y+toe*Math.sin(f.tilt)-sole*Math.cos(f.tilt),0)
 near(f.x+toe*Math.cos(f.tilt)+sole*Math.sin(f.tilt)+u*stride, .304+toe)
}
let film=run(2,(q,a)=>a)
assert.equal(film.losses,1);near(film.winT,54.73333)
let all=film.log.map(v=>v[1])
for(let k of ['catch','vault','tear','jump','photo','roll','correct','skid','reprint','resume','win'])assert(all.includes(k),'missing '+k)
assert.equal(film.winglets.length,3)
assert.equal(all.filter(k=>k==='photo').length,3)
let clean=run(0,(q,a)=>({...a,duck:a.duck||Math.abs(q.x-181.6)<2.78}))
assert.equal(clean.losses,0)
let sprint=run(0,(q,a)=>({...a,duck:a.duck||Math.abs(q.x-181.6)<2.78,urge:true}))
assert.equal(sprint.losses,0)
for(let type of ['INK','TYPE']){
 let failures=run(0,(q,a)=>q.losses>=2&&!q.dead?null:{...a,jump:type!=='INK'&&a.jump,duck:type==='INK'&&a.duck},false)
 let names=failures.log.filter(k=>k[1]==='reprint')
 assert.equal(names.length,2)
 for(let row of names)assert(type==='TYPE'?Math.abs(row[2]-hazards[0].x)<1:row[2]>35&&row[2]<43)
}
console.log('PASS. Film, both clean wins, repeat falls, repeat press, checkpoint restore, motion and planted toe invariants.',JSON.stringify({demo:film.winT,clean:clean.winT,boost:sprint.winT}))
