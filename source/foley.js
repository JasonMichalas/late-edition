import cuts from './pieces/addresses.json'
import score from './pieces/edition.m4a'
import valley from './pieces/valley.m4a'
import bytes from './pieces/paper.m4a'
import {ageOf} from './presswork.js'
// All sound is recorded material. The event list is also the source of the film's cue sheet.
export function cues(log){
 let sheet=[],step=0
 const put=(t,name,gain,speed=1,pan=0)=>sheet.push({t:Math.round(t),name,gain,speed,pan})
 for(const [t,id,index] of log){
 if(id==='shoe'||id==='plant'||id==='jump'){
 const surface=ageOf(index),wet=surface===2,old=surface===1,big=id==='plant',lift=id==='jump'
 let u=step++,pan=.042*(u%2?1:-1),pitch=[1.03,.96,1,.95,1.08,.975,1.054,.994][u%8]
 let g=big?.83:lift?.326:.347
 put(t,'step'+(u%4),g*(wet?.51:old?.56:.78),pitch*(big?.878:1.04),pan)
 put(t+7,(wet?'wet':'dry')+((u*5+1)%3),g*(wet?.85:old?.7:.225),pitch*(wet?.924:old?1.12:1.285),pan)
 if(big&&(index===4||index===13))put(t+173,'tram',.296,index===4?.94:1.123,-.27)
 if(big&&index===11)put(t,'gear',.276,1.025,.218)
 if(big&&index===7)put(t,'shower',.173,.792,.161)
 if(old&&big)put(t+13,'book',.184,.949,-.22)
 if(old&&!big&&u%3===0)put(t,'brittle',.136,pitch*1.168,pan)
 if(big||lift)put(t+25,big?'fold':'leaf'+u%2,big?.224:.144,big?.94:1.08,pan)
 }else if(id==='hinge')put(t,'fold',.447,.765,.15)
 else if(id==='photo'){put(t,'tack',.196,1.64,.188-index*.128);put(t+65,'leaf1',.164,1.286,.16-index*.063)}
 else if(id==='roll'){put(t+156,'slide',.234,1.71);put(t+362,'step1',.261,.741);put(t+615,'leaf0',.217,.91)}
 else if(id==='skid'){put(t,'slide',.268,1.395);if(ageOf(index)===1)put(t,'brittle',.226,1.017)}
 else if(id==='reprint'){
 put(t,'stamp',.593,.69)
 put(t+224,'rip',.524,.963)
 put(t+527,'stamp',.655,1.1)
 }else if(id==='resume'){put(t+18,'fold',.489,.92);put(t,'stamp',.246,1.307)}
 else if(id==='vault'||id==='tear')put(t,'rip',.48,id==='tear'?.822:1.13)
 else if(id==='catch')put(t,'tack',.427,1.19)
 else if(id==='grip')put(t+108,'tack',.385,.894)
 else if(id==='correct'){put(t,'rip',.377,1.124);put(t+205,'leaf1',.264)}
 else if(id==='win'){put(t,'fold',.354,.822);put(t+228,'scroll',.585,1.244);put(t+1035,'close',.697,.806);put(t+1440,'stamp',.366,1.06)}
 }
 return sheet.sort((a,b)=>a.t-b.t)
}
export function audioRig(){
 let ctx,buf,master,hidden=false,on=true,stack=[],cut=0,anchor=0,last=0,log=null,index=0
 let beds=[],generation=0,tracks,begin,withMusic=true,musicBus=null
 function restart(t){
 let serial=++generation
 for(let b of beds){try{b.stop()}catch{}}
 beds=[];begin=t;index=cut=last=0;log=null;stack=[]
 let launch=ctx.currentTime
 tracks.then(data=>{
 if(serial!==generation)return
 for(let i=0;i<2;i++){
 let b=ctx.createBufferSource(),g=ctx.createGain()
 b.buffer=data[i];b.loop=true
 g.gain.value=i===0?(withMusic?.752:0):2.354
 if(i===0)musicBus=g
 b.connect(g);g.connect(master)
 b.start(ctx.currentTime,(begin+ctx.currentTime-launch)%b.buffer.duration)
 beds.push(b)
 }
 }).catch(e=>console.warn(e))
 }
 function init(t,reset=false){
 if(!ctx){
 ctx=new AudioContext({latencyHint:'interactive'})
 master=ctx.createGain();master.gain.value=.635;master.connect(ctx.destination)
 tracks=Promise.all([score,valley].map(data=>ctx.decodeAudioData(Uint8Array.from(atob(data),c=>c.charCodeAt(0)).buffer)))
 ctx.decodeAudioData(Uint8Array.from(atob(bytes),c=>c.charCodeAt(0)).buffer).then(v=>buf=v).catch(e=>console.warn(e))
 }
 if(ctx.state==='suspended')ctx.resume()
 if(reset)restart(t)
 anchor=ctx.currentTime-t;last=t
 }
 function run(q){
 if(!ctx||!on||!buf)return
 if(q.log!==log||q.t<last){log=q.log;index=0;cut=0;anchor=ctx.currentTime-q.t;stack=[]}
 if(Math.abs(ctx.currentTime-q.t-anchor)>.075)anchor=ctx.currentTime-q.t
 if(q.log.length!==index){
 stack=cues(q.log);index=q.log.length
 }
 while(cut<stack.length&&stack[cut].t<1000*(q.t+.031)){
 let ev=stack[cut++],sec=ev.t*.001
 if(q.t-sec>.135)continue
 let source=ctx.createBufferSource(),gain=ctx.createGain(),pan=ctx.createStereoPanner()
 let [offset,length]=cuts[ev.name];source.buffer=buf;source.playbackRate.value=ev.speed
 gain.gain.value=ev.gain*.681;pan.pan.value=ev.pan
 source.connect(gain);gain.connect(pan);pan.connect(master)
 source.start(Math.max(ctx.currentTime,anchor+sec),offset,length)
 }
 last=q.t
 }
 const power=t=>{on=!on;if(ctx)master.gain.setTargetAtTime(on?.635:0,ctx.currentTime,.017);return on}
 const toggleScore=()=>{
 withMusic=!withMusic
 if(musicBus&&ctx)musicBus.gain.setTargetAtTime(withMusic?.752:0,ctx.currentTime,.042)
 return withMusic
 }
 return {init,power,run,toggleScore,finish(){
 for(let b of beds)b.loop=false
 },pause(){if(ctx&&ctx.state!=='closed')ctx.suspend()}}
}
