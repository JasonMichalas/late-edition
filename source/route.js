const sin=Math.sin,cos=Math.cos,abs=Math.abs,clamp=(x,l,h)=>Math.max(l,Math.min(x,h))
const fade=(a,b,t)=>{let u=clamp((t-a)/(b-a),0,1);return u*u*(3-2*u)}
export const HZ=120,dt=1/HZ
// X is metres to the right. Every visible deck is pivoted at its left end.
// The same angle and height functions drive the collider and the drawing.
export const panels=[
 [-14,19.5,0,'masthead'],[5.5,6.1,0,'crease'],[11.28,24.6,3.35,'arcade'],
 [38.95,21.5,3.52,'market'],[63.5,20,2.4,'tram'],[86,14.25,1.67,'market'],
 [105.1,19.7,.89,'classified'],[127.3,18.3,.16,'weather'],[148.5,19,-.37,'rain'],
 [170.6,19,0,'press'],[192.55,17.33,.54,'arcade'],[213.1,22.2,1.07,'cylinder'],
 [238,17.1,2.02,'print'],[258,22.6,1.7,'tram'],[284.5,19.48,1.34,'pilot'],
 [306.66,17.52,1.4,'market'],[327.27,19.2,1.69,'headline'],[350.33,27,1.24,'finale']
].map(([x,len,y,type],i)=>({x,len,y,type,i}))
export const finish=365.1
export const exposures=[188.86,190.94,193.09]
export const hazards=[25.55,49,77.4,116.3,158.7,181.6,203,248,275,316,337].map((x,i)=>({x,bottom:1.04,width:1.51,type:i===5?'stamp':'type'}))
export function deck(i,t){
 let p=panels[i],a=0,y=p.y
 if(i===1)a=1.046*fade(.33,1.12,t)
 if(i>=2){
 let freq=1.51+.05*(i%3)
 y+=.168*sin(freq*t+1.47*i)
 a=.024*sin(.818*freq*t+1.54*i)
 if(i===11)y+=.79*sin(t*1.65)
 if(i===14)a=.071*sin(t*1.51)
 }
 let c=cos(a),sy=sin(a)
 return {x:p.x,y,angle:a,c,sy,slope:sy/c,end:p.x+p.len*c,top:y+p.len*sy,len:p.len}
}
export const at=(d,x)=>d.y+(x-d.x)*d.slope
export function surface(x,t){
 for(let i=panels.length-1;i>=0;i--){
 if(panels[i].x>x)continue
 let d=deck(i,t)
 if(x<d.end)return {...d,h:at(d,x),i}
 if(i!==2)return null
 }
 return null
}
// A strip of the classified edition is fixed to a press wheel over the gutter.
export const bar={x:125.99,length:3.34,start:-.636,elapsed:.872,reach:1.757}
export function armature(q){
 let age=q.swingOrigin>=0?q.swingOrigin:q.age
 const d=deck(6,age)
 const base=at(d,bar.x+bar.length*sin(bar.start))
 let u=clamp((q.swing-(q.pullTime||0))/bar.elapsed,0,1),theta=bar.start+1.686*u-.036*sin(2*Math.PI*u)
 let turn=q.swingRelease>=0?q.age-q.swingRelease:0
 if(q.swingRelease>=0)theta=q.releasedAngle*Math.cos(2.94*turn)*Math.exp(-1.23*turn)
 const py=.33+base+bar.reach+bar.length*cos(bar.start)
 return {x:bar.x+bar.length*sin(theta),y:py-bar.length*cos(theta),py,theta}
}
export function fresh(){return {x:0,y:0,t:0,run:0,age:0,n:0,ground:0,angle:0,spd:7.08,dy:0,step:0,bob:0,losses:0,cp:0,dead:0,deathX:0,lastsafe:0,land:0,slide:0,hang:0,buffer:0,grace:.09,jumps:0,done:false,winT:0,log:[],crushed:'',cleared:new Set(),stamp:false,route:'',apex:0,held:false,startX:0,air:0,
 swing:0,swingOrigin:-1,swingRelease:-1,releasedAngle:0,torn:false,rolling:false,footLead:1,coil:0,sincePlant:4,impact:0,vault:0,airStart:0,winglets:[],corrected:-1,correctionY:0,correctionX:0,missed:false,lip:-1,launched:false,minLift:.22,reachFor:0,grabX:0,grabY:0,grabV:0}}
function lead(q){
 q.coil=q.ground>0?fade(2.31,.86,deck(q.ground,q.age).end-q.x):0
 q.footLead=cos(q.step*Math.PI*2+.69)>0?1:-1
 q.airStart=q.step;q.vault=0;q.landStep=Math.floor(q.step)+(q.footLead>0?1:.5)
}
function event(q,what,x=0){
 let e=[Math.round(q.t*1000),what,x]
 if(['shoe','plant','skid','roll','jump'].includes(what)){
 let d=deck(x,q.age)
 let u=(q.x-d.x)/d.c
 e.push(u+(what==='shoe'?.327-3.89*(q.step%.5):what==='plant'?.328:what==='jump'?-.119:.145),q.step%1<.5?1:-1,q.spd)
 }
 q.log.push(e)
}
function die(q,cause){
 if(q.dead||q.done)return
 q.crushed=cause;q.dead=1.54;q.losses++;q.deathX=q.x;q.held=false
 if(cause==='PRESS')q.stamp=true
 event(q,'reprint',q.x)
}
function recover(q){
 let p=panels[q.cp];q.x=q.cp?p.x+1.78:0;q.ground=q.cp
 if(!q.cp)q.age=0
 let d=deck(q.cp,q.age)
 q.angle=d.angle;q.y=at(d,q.x);q.dead=0
 q.winglets=q.winglets.filter(d=>d.cp<q.cp)
 if(q.cp<=16){q.corrected=-1;q.missed=false}
 if(q.cp<=6){q.torn=false;q.swingOrigin=-1;q.swingRelease=-1}
 q.swing=0;q.dy=q.hang=q.air=q.slide=q.buffer=0;q.land=.12;q.spd=7.08;q.held=false
 q.rolling=false;q.crushed='';q.grace=.095;q.step=0;q.sincePlant=4;q.impact=q.vault=0;q.lip=-1;q.reachFor=0;q.launched=false
 event(q,'resume',q.cp)
}
// The new copy starts to unfold behind the departing sheet just before input resumes.
export function previewRecovery(q){
 const p={...q,log:[],winglets:q.winglets.slice()}
 recover(p)
 return p
}
function hatch(q,cp,z){
 if(!q.winglets.some(v=>v.cp===cp))q.winglets.push({id:q.winglets.length,age:q.age,cp,x:q.x,y:q.y,z})
}
export function pilot(q){
 let duck=hazards.some((o,i)=>o.x-q.x<2.8&&o.x-q.x>-1.47&&(i!==5||q.stamp))
 let jump=false
 if(q.ground>=1&&q.ground<panels.length-1)jump=deck(q.ground,q.age).end-q.x<.88
 if(q.air&&q.air<.38&&q.held)jump=true
 if(q.ground===6&&q.x>122.23||q.swing>0&&q.swing<q.pullTime+.732)jump=true
 if(q.ground<0&&q.dy<-4&&((q.x>84&&q.x<96)||(q.x>255&&q.x<265)))duck=true
 if(q.trial>0&&q.cp===2&&q.x>32&&q.x<42)jump=q.x>37.32&&q.x<38.34
 return {duck,jump,urge:q.trial===2&&q.x>40.7&&q.x<62.2}
}
// The wrists reach the lip before the weight swings beneath it, then the
// front knee drives up onto the page. Approach speed is recovered on exit.
function climb(q,t){
 q.vault+=dt
 let s=q.vault,d=deck(q.lip,t),rise=fade(.0,.323,s)
 let u=-.343-.241*fade(.012,.153,s)+.584*fade(.233,.477,s)+q.spd*(s<.516?Math.max(0,s-.291)**2/.45:s-.4035)
 q.x=d.x+u*d.c;q.y=d.y+u*d.sy-1.236*(1-rise)
 q.angle=d.angle*fade(.013,.418,s)
 q.step=q.sidestep+(Math.ceil(q.sidestep)+(s-.456)*q.spd/3.89-q.sidestep)*fade(.105,.396,s)
 q.grace=.094;q.buffer=0;q.slide=0
 if(s>=.456&&s-dt<.456)event(q,'plant',q.lip)
 if(s>.639){q.vault=0;q.cp=q.lip;q.lip=-1;q.impact=0}
}
export function step(q,input){
 q.n++;q.t=q.n*dt
 if(q.done)return
 if(q.dead>0){q.dead-=dt;if(q.dead<=0)recover(q);return}
 let beforeX=q.x,t=q.age,ot=t;q.age+=dt;t=q.age
 q.sincePlant+=dt
 if(q.vault){climb(q,t);return}
 let press=input.jump&&!q.held;q.held=input.jump
 q.land=Math.max(0,q.land-dt)
 if(press&&q.ground===-1&&q.dy<1.6)q.reachFor=.239
 else q.reachFor=Math.max(0,q.reachFor-dt)
 if(press)q.buffer=.12;else q.buffer=Math.max(0,q.buffer-dt)
 if(q.sincePlant>.733)q.rolling=false
 // Momentum holds an established slide until both shoulders clear the press.
 // A late tap still misses, and the player still has to read the next gap.
 let under=q.slide>.76&&hazards.some(h=>h.x-q.x<1.83&&h.x-q.x>-.956)
 let want=(input.duck||under)&&q.ground>=0&&!q.hang&&!q.rolling
 if(want&&q.slide===0){q.slideLeg=cos(q.step*Math.PI*2+.1)>0?1:-1;event(q,'skid',q.ground)}
 if(ot<.34&&t>=.34)event(q,'hinge',q.ground)
 q.slide=clamp(q.slide+dt*(want?4.05+.71*clamp(q.spd-7.08,0,1.25):-3.24),0,1)
 q.spd+=((input.urge?8.33:7.08)-q.spd)*dt*6.4
 if(q.ground===6&&q.x>121.75&&q.x<123.93&&(press||q.buffer>0)&&!q.swing&&!q.torn&&q.slide<.22){
 q.swing=.001;q.swingOrigin=t;q.swingRelease=-1;q.buffer=0;q.grace=0
 q.pullStart=q.x;q.pullY=q.y;q.swingStep=q.step;q.pullTime=Math.max(.107,(bar.x+bar.length*sin(bar.start)-.064-q.x)/q.spd)
 lead(q);q.ground=-2;event(q,'grip',q.x)
 }
 if(q.swing){
 q.swing+=dt
 const pre=armature(q),up=fade(.007,q.pullTime,q.swing),from=q.pullStart+q.spd*q.swing
 q.x=from+(pre.x-.066-from)*up
 q.y=q.pullY+(pre.y-bar.reach-q.pullY)*up
 q.dy=0;q.air=.0;q.angle*=.934
 q.step=q.swingStep+(.157*(1-Math.exp(-q.swing*11)))
 if((!input.jump&&q.swing>q.pullTime+.145)||q.swing>=bar.elapsed+q.pullTime){
 q.exitBend=fade(q.pullTime+.1,q.pullTime+.673,q.swing)
 q.releasedAngle=pre.theta;q.swingRelease=t;q.torn=true;q.swing=0;q.ground=-1
 q.air=.018;q.dy=3.2+sin(pre.theta)*4.4;q.buffer=0;q.startX=q.x;q.jumps++
 hatch(q,6,0)
 lead(q);event(q,'tear',q.x)
 }
 return
 }
 if(q.hang){
 q.hang+=dt
 const lip=deck(q.lip,t),ease=fade(0,.176,q.hang)
 const v=q.grabV*q.hang*Math.exp(-q.hang*8.13)
 q.y=(q.grabY+v)*(1-ease)+(lip.y-1.236-.034*sin(17*q.hang)*Math.exp(-5*q.hang))*ease
 q.x=(q.grabX+(lip.x-.343-q.grabX)*Math.min(1,5.97*q.hang))*(1-ease)+(lip.x-.343)*ease
 q.angle*=.911;q.buffer=0
 if((!q.held&&q.hang>.262)||q.hang>.533){
 q.hang=0;q.dy=0;q.vault=.0001;q.air=0;q.ground=q.lip;q.impact=0;q.sincePlant=4;q.sidestep=q.step;event(q,'vault',q.x)
 }
 return
 }
 if(q.buffer>0&&(q.ground>=0||q.grace>0)&&q.slide<.47&&!q.rolling){
 q.buffer=0;q.grace=0;q.air=.001
 const origin=q.ground>=0?q.ground:q.cp
 // Lift from the trailing edge of the exposed archive and press wings.
 let lift=origin===5?.792:origin===10?.376:origin===13?.516:0
 q.dy=7.85+sin(q.angle)*.46+([11,14].includes(origin)?1.45:lift)
 q.minLift=origin===1?.139:.216
 // Release in the same smoothed support frame used by the loaded foot at the hinge.
 if(origin===1&&q.x<6.92){let r=deck(1,t);q.angle*=fade(-.8,1.42,(q.x-r.x)/r.c)}
 q.launched=true
 event(q,'jump',q.ground>=0?q.ground:q.cp);lead(q);q.ground=-1;q.jumps++;q.startX=q.x
 }
 if(q.ground>=0){
 let i=q.ground,d=deck(i,t),p=deck(i,ot)
 let u=(q.x-d.x)/p.c+dt*q.spd
 q.x=d.x+u*d.c;q.y=d.y+u*d.sy
 const from=Math.floor(2*q.step)
 q.angle=d.angle;q.step+=dt*q.spd/3.89;q.run+=dt*q.spd
 if(from!==Math.floor(2*q.step)&&q.slide<.08&&q.sincePlant>.15&&!q.rolling)event(q,'shoe',q.ground)
 q.grace=.095
 if(u>=d.len){
 if(i===0){q.ground=1;q.x=panels[1].x+(u-d.len)*deck(1,t).c;q.y=(u-d.len)*deck(1,t).sy}
 else{lead(q);q.launched=false;q.ground=-1;q.air=.00001;q.dy=0;q.startX=q.x}
 }
 if(i>1&&q.x>d.x+.94)q.cp=i
 }else{
 q.grace=Math.max(0,q.grace-dt);q.air+=dt
 let last=q.y,px=q.x
 q.x+=q.spd*dt;q.dy-=((input.jump||q.launched&&q.air<q.minLift)&&q.dy>0?16.8:24)*dt;q.y+=q.dy*dt
 q.angle*=Math.exp(-dt*5*fade(0,.1,q.air))
 let d=surface(q.x,t)
 // Test a moving surface in its previous frame too. The lip can cross a falling
 // foot between samples before the current height check sees the contact.
 const swept=d&&d.i===1&&px>=d.x&&last>=at(deck(1,ot),px)-.004
 if(d&&q.dy<0&&(last>=d.h-.064||swept)&&q.y<=d.h+.002){
 q.sincePlant=0;q.impact=-q.dy
 q.rolling=input.duck&&q.impact>8.3&&d.end-q.x>7.72&&hazards.every(h=>h.x<q.x||h.x-q.x>7.69)
 if(q.rolling){event(q,'roll',d.i);hatch(q,d.i,-.41)}
 q.step=Math.floor(q.step)+(q.footLead>0?0:.5)
 q.x=Math.max(q.x,d.x);q.y=d.h;q.ground=d.i;q.dy=0;q.grace=.095;q.air=0;q.land=.21;q.angle=d.angle;event(q,'plant',q.ground)
 }
 const assisted=q.launched&&q.air>.512
 if(!d&&q.dy<0&&(assisted||q.reachFor>0||input.jump&&q.air>.253)){
 let next=panels.find(p=>p.x>q.x&&p.x-q.x<(assisted?.912:1.49))
 if(next){
 let y=deck(next.i,t).y
 if(q.y>=y-(q.reachFor>0||input.jump?1.737:1.176)&&q.y<=y-.052){
 q.launched=false;q.lip=next.i;q.hang=.0001;q.grabX=q.x;q.grabY=q.y;q.grabV=q.dy;q.dy=0;q.reachFor=q.grace=0
 event(q,'catch',q.x)
 }
 }
 }
 if(q.ground<0){
 
 let h=q.airStart+.27*(1-Math.exp(-q.air*7))
 q.step=h+(q.landStep-h)*fade(.12,.32,q.air)
 }
 if(q.y<-4.2||q.y<(panels[q.cp]?.y||0)-4.5)die(q,'INK')
 }
 if(q.x>188.8&&beforeX<193.15){
 for(let i=0;i<exposures.length;i++)if(beforeX<exposures[i]&&q.x>=exposures[i])event(q,'photo',i)
 }
 for(let o of hazards){
 if(abs(q.x-o.x)<o.width*.5+.09&&q.slide<.79&&q.ground>=0)die(q,o.type==='stamp'?'PRESS':'TYPE')
 if(abs(q.x-o.x)<o.width*.5+.09&&q.ground<0&&q.y>(surface(q.x,t)?.h||0)-.5)die(q,'TYPE')
 }
 if(q.corrected<0&&q.x>347.765&&q.x<349.831&&q.y>2.66&&q.ground===-1){
 q.corrected=q.age;q.correctionY=4.985;q.correctionX=348.734;event(q,'correct',1)
 }
 if(q.corrected<0&&q.x>353.7&&q.ground===17){
 // A low landing misses the first catch. The wind has pinned the slip against the next fold.
 q.corrected=q.age;q.correctionX=354.44;q.correctionY=q.y+.46;q.missed=true;event(q,'correct',0)
 }
 if(q.x>=finish&&!q.done){q.done=true;q.winT=q.t;event(q,'win',q.losses)}
}
