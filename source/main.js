import {T,V,group,mat,mesh,pi,tau,sin,cos,sat,mix,clamp,fade,bump,contact} from './workshop.js'
import {pictures} from './pictures.js'
import {keyLight} from './daylight.js'
import {scuffs} from './scuff.js'
import {couriers} from './couriers.js'
import {forecast} from './forecast.js'
import {newspaper} from './proof.js'
import {swing} from './swing.js'
import {courier} from './kit.js'
import {fresh,previewRecovery,step,pilot,dt,panels,deck,at,surface,finish,armature} from './route.js'
import {streets} from './pages.js'
import {flock} from './cranes.js'
import {horizon} from './dawn.js'
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js'
import {audioRig,cues} from './foley.js'
const sound=audioRig()
const $=s=>document.getElementById(s),c=$('flight'),url=new URLSearchParams(location.search),offline=url.has('probe')||url.has('master')
const renderer=new T.WebGLRenderer({canvas:c,antialias:true,powerPreference:'high-performance',preserveDrawingBuffer:offline})
renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=.89
renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.shadowMap.enabled=true
const world=new T.Scene(),camera=new T.PerspectiveCamera(43,1,.046,476)
world.fog=new T.FogExp2(0xf3dbbb,.0079)
const pm=new T.PMREMGenerator(renderer),room=new RoomEnvironment()
world.environment=pm.fromScene(room,.032).texture;world.environmentIntensity=.24
pm.dispose();room.dispose()
const sun=new T.DirectionalLight(0xffe6bd,4.29),sky=new T.HemisphereLight(0xd3e8ff,0xd39872,.83)
sun.castShadow=true;sun.shadow.mapSize.setScalar(url.has("master")?4096:2048)
Object.assign(sun.shadow.camera,{left:-10,right:10,bottom:-11,top:11,near:.3,far:69})
sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.012;sun.shadow.bias=-.00008
const bounce=new T.DirectionalLight(0xffe6bd,.89)
 bounce.position.set(-5.4,3.8,5.2)
 world.add(sun,sun.target,sky,bounce)
 const followLight=keyLight(sun,sky,bounce)
function resize(){
 let scale=Math.min(2,devicePixelRatio,Math.sqrt(2950000/(innerWidth*innerHeight)))
 let w=url.has('master')?3840:Math.round(innerWidth*scale),h=url.has('master')?2160:Math.round(innerHeight*scale)
 renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()
}
resize();window.addEventListener('resize',()=>{resize();if(!offline&&mode!=='film')draw()})
const shoes=scuffs(world),brood=couriers(world),rain=forecast(world,url.has("master")),proof=newspaper(renderer,c,world.environment),strap=swing(world),skyStep=horizon(world),birds=flock(world),road=streets(world),kit=courier(world)
const photo=pictures(world,renderer,kit.root)
const shadow=contact(world,0,0,0,1.31,.53,.69)
const nearShadow=[contact(world,0,0,0,.49,.221,.84),contact(world,0,0,0,.49,.221,.84)]
const spawn=()=>({...fresh(),trial:offline?(url.has('ledge')?1:url.has('ordinary')?0:2):0})
let q=spawn(),mode=offline?'film':'ready',auto=offline,pressed=new Set(),pointers=new Map(),timeline=0
let follow={x:0,y:0,angle:0},tapJump=0,tapSlide=0
let prev=null,lastFollow=null
const keep=['x','y','t','slide','age','angle','spd','step','sincePlant','air','dy','hang','vault','dead','swing']
function tap(button){
 if(button==='jump')tapJump=Math.max(tapJump,q.t+.067)
 if(button==='duck')tapSlide=Math.max(tapSlide,q.t+.625)
}
function reset(demo=false){
 if(!offline)sound.init(0,true);tapJump=tapSlide=0;prev=lastFollow=null;last=performance.now();q=spawn();if(demo&&!offline)q.trial=2;auto=demo;fair=!demo;follow={x:0,y:0,angle:0};mode='film';pressed.clear();pointers.clear();timeline=0;updateUI()
}
function sample(){
 let jump=pressed.has('Space')||pressed.has('ArrowUp')||pressed.has('KeyW'),duck=pressed.has('ArrowDown')||pressed.has('KeyS'),urge=pressed.has('ArrowRight')||pressed.has('KeyD')
 for(let v of pointers.values()){if(v==='jump')jump=true;else duck=true}
 return {jump:jump||q.t<tapJump,duck:duck||q.t<tapSlide,urge}
}
function advance(){
 if(!offline){prev={...q};lastFollow={...follow}}
 let old=q.dead
 step(q,auto?pilot(q):sample())
 if(old&&!q.dead){prev=null;tapJump=tapSlide=0;follow.x=q.x;follow.y=q.y;follow.angle=q.angle;pressed.clear();pointers.clear()}
 let D=surface(q.x,q.age)
 let target=q.y-.45*fade(.03,.34,q.air)
 follow.x=mix(follow.x,q.x,.137)
 follow.y=mix(follow.y,target+.21*(q.y-target),.079)
 follow.angle=mix(follow.angle,q.angle,.064)
 if(!offline)sound.run(q)
 if(q.done&&!offline&&q.t-q.winT>4.99&&mode==='film'){sound.finish();mode='done';updateUI()}
}
function paintFrame(q,follow){
 if(q.done&&proof.printed()&&q.t-q.winT>.0001)return proof(q)
 let original=q,renew=q.dead>0&&q.dead<=.426
 if(renew){
 q=previewRecovery(q)
 follow={x:q.x,y:q.y,angle:q.angle}
 }
 let x=follow.x,t=q.t,y=follow.y
 road(q);strap(q);kit.pose(q);birds(x,q.age);rain(q);brood(q);shoes(q)
 let d=surface(q.x,q.age)
 shadow.visible=!!d;shadow.position.set(q.x,d?d.h+.032:0,0);shadow.rotation.order='ZXY';shadow.rotation.z=d?d.angle:0
 shadow.material.opacity=.57*sat(1-(q.y-(d?.h||0))*.58)
 kit.root.updateMatrixWorld()
 photo(q)
 for(let i=0;i<2;i++){
 let foot=kit.limbs[i].foot.localToWorld(V(.025,-.113,0)),D=surface(foot.x,q.age),a=nearShadow[i]
 a.rotation.order='ZXY';a.visible=!!D
 if(D){a.position.set(foot.x,D.h+.029,foot.z);a.rotation.z=D.angle;a.material.opacity=.73*sat(1-(foot.y-D.h)/.23)}
 }
 kit.root.visible=!q.dead||q.dead>1.18
 kit.root.scale.set(1,renew?mix(.008,1,fade(.288,.004,original.dead)):q.dead?mix(.012,1,fade(1.17,1.54,q.dead)):1,1)
 let wide=bump(x,7,21,5),sp=1.14*wide+1.17*bump(x,76,99,9)+.82*bump(x,229,269,8)
 let overlook=bump(x,63,72,6.6)+.841*bump(x,259,267,7)
 let press=bump(x,216,231,7)
 sp+=overlook*2.355+press*2.649+1.426*bump(x,346,357,5)+1.971*bump(x,286,300,8)
 let behind=1.62+1.17*sin(.46*t+.2)+.43*wide-1.11*bump(x,4,10,3.8)
 behind=mix(behind,-.224,bump(x,176,185,5.73));behind=mix(behind,-.487,bump(x,347,359,5.41))
 // A brief camera lead during the archive sprint lets the eye line read before the jump.
 let tall=fade(1.176,.46,camera.aspect)
 let lead=bump(x,92.88,96.9,6.45)*(1-.845*tall)
 behind=mix(behind,-1.621,lead)
 let hgt=1.21+.53*sp+1.815*overlook+.193*cos(t*.62)-.418*bump(x,130,165,6)
 camera.position.set(x-behind,y+hgt-.329*lead,4.35+sp-1.74*lead+2.736*tall)
 camera.fov=38+4*sp+Math.max(0,1.68-camera.aspect)*24
 camera.updateProjectionMatrix()
 camera.lookAt(x+1.36-.276*lead-.115*tall-1.6*bump(x,357.21,360,3.8),y+.999+.529*bump(x,352,357,3.6)+.54*follow.angle-1.621*overlook,-.68)
 camera.rotateZ(-.118*follow.angle+.171*sin((x-222)*.222)*press)
 if(offline&&url.has('study')){
 const side=url.get('study')
 if(side==='face'){camera.position.set(q.x+1.31,q.y+1.44,.849);camera.lookAt(q.x+.098,q.y+1.317,0)}
 if(side==='track'){camera.position.set(q.x+.58,q.y+.957,3.83);camera.lookAt(q.x+.1,q.y+.876,0)}
 if(side==='low'){camera.position.set(q.x-1.42,q.y+.346,2.964);camera.lookAt(q.x+.12,q.y+.966,0)}
 }
 skyStep(t,camera)
 followLight(x,y,t)
 renderer.render(world,camera)
 proof(original)
 
}
function draw(){
 if(offline||!prev||prev.ground!==q.ground||prev.done!==q.done||!!prev.dead!==!!q.dead||!!q.hang!==!!prev.hang){paintFrame(q,follow);return}
 let t=sat(timeline/dt),render={...q},cam={}
 for(let k of keep)render[k]=mix(prev[k],q[k],t)
 for(let k of ['x','y','angle'])cam[k]=mix(lastFollow[k],follow[k],t)
 paintFrame(render,cam)
}
const bestKey='late.edition.record.v1'
let fair=true
function record(){
 let best=0
 try{
 best=parseFloat(localStorage.getItem(bestKey))||0
 if(q.done&&fair&&!auto&&!offline&&q.losses===0&&(!best||q.winT<best)){
 best=q.winT;localStorage.setItem(bestKey,String(best))
 }
 }catch{}
 return best
}
function updateUI(){
 $('ui').hidden=mode==='film';$('banner').textContent=mode==='ready'?'Late Edition':mode==='pause'?'On hold':'City saved'
 const best=record()
 const touch=navigator.maxTouchPoints>0&&matchMedia('(pointer:coarse)').matches
 $('issue').textContent=mode==='done'?(q.losses?q.losses+(q.losses===1?' reprint':' reprints'):'Clean edition')+'  /  '+q.winT.toFixed(2)+' s':'Flight 01  /  Morning press'+(best?'   •   Best  '+best.toFixed(2)+' s':'')
 $('controls').textContent=mode==='done'?(auto?'That was the demonstration. Run it yourself to set a clean time.':q.losses?'Try it without a reprint to set a clean time.':'Delivered without a reprint.'+(best?'   Best clean time  '+best.toFixed(2)+' s':'')):touch?'Hold the right side to jump or swing. Tap the left third to slide under a press.':'Hold Space to jump or swing. Press S to slide, or hold it before a hard landing to roll. Sprint with D.'
 $('pause').hidden=mode!=='film'||offline
 $('music').hidden=offline||mode==='film'
 $('replay').hidden=mode==='pause'
 $('replay').textContent='Watch a run'
 $('go').textContent=mode==='pause'?'Resume':mode==='done'?'Run again':'Run  ↗'
}
function pause(){
 if(mode==='film'){mode='pause';sound.pause()}else if(mode==='pause'){mode='film';sound.init(q.t)}
 pressed.clear();pointers.clear();updateUI()
}
$('pause').onclick=pause
$('audio').onclick=()=>$('audio').textContent=sound.power(q.t)?'Sound on':'Muted'
$('audio').hidden=offline
$('music').onclick=()=>$('music').textContent=sound.toggleScore()?'Music on':'Music off'
$('go').onclick=()=>mode==='pause'?pause():reset(false);$('replay').onclick=()=>reset(true)
window.onkeydown=e=>{
 let k=e.code;if(e.repeat)return
 if(e.target?.tagName==='BUTTON'&&(k==='Space'||k==='Enter')&&!$('ui').hidden&&mode==='pause')return
 if(['Space','ArrowUp','ArrowDown'].includes(k))e.preventDefault()
 if(k==='KeyF'){$('music').click();return}
 if(k==='KeyM'){$('audio').click();return}
 if(k==='KeyR'||k==='Enter'){reset(false);return}
 if(k==='KeyP'||k==='Escape'){pause();return}
 if((mode==='ready'||mode==='done')&&k==='Space'){reset(false);return}
 if(mode!=='film')return
 if(['Space','ArrowUp','KeyW'].includes(k))tap('jump')
 if(['KeyS','ArrowDown'].includes(k))tap('duck')
 if(['Space','ArrowUp','KeyW','KeyS','ArrowDown','KeyD','ArrowRight'].includes(k)){auto=false;pressed.add(k)}
}
window.onkeyup=e=>pressed.delete(e.code)
c.onpointerdown=e=>{if(mode!=='film')return;auto=false;c.setPointerCapture(e.pointerId);let action=e.clientX<innerWidth*.34?'duck':'jump';tap(action);pointers.set(e.pointerId,action)}
c.onpointerup=c.onpointercancel=e=>pointers.delete(e.pointerId)
document.addEventListener('visibilitychange',()=>{if(!offline&&document.hidden&&mode==='film')pause()})
function play(now){
 if(mode==='film'){
 let target=clamp((now-last)*.001,0,.085);timeline+=target
 while(timeline>=dt){advance();timeline-=dt}
 draw()
 }
 last=now;requestAnimationFrame(play)
}
let last=0
function warmPages(){
 const orig=renderer.getViewport(new T.Vector4())
 renderer.setViewport(0,0,48,27);renderer.shadowMap.autoUpdate=false
 // A real shadow map must exist before training the mirror and lit droplet programs.
 renderer.shadowMap.needsUpdate=true
 for(let k=0;k<panels.length;k+=2){
 let x=panels[k].x+3
 road({...q,x});birds(x,0);rain({...q,x})
 camera.position.set(x-2,3,7.1);camera.lookAt(x+7,2.4,-.14);renderer.render(world,camera)
 }
 renderer.shadowMap.autoUpdate=true
 const warm=fresh()
 for(const t of [16.4,18.16,19.373,21.88,22.72]){
 while(warm.t<t)step(warm,pilot(warm))
 paintFrame(warm,{x:warm.x-.4,y:warm.y,angle:warm.angle})
 }
 photo.warm(warm);photo({...warm,x:195.9});renderer.render(world,camera)
 renderer.setViewport(orig);renderer.compile(world,camera)
}
window.poseAt=frame=>{if(frame<=q.n/2)reset(true);while(q.n<frame*2)advance();draw();return {x:q.x,y:q.y,t:q.t,ground:q.ground,angle:q.angle,fails:q.losses,tri:renderer.info.render.triangles,calls:renderer.info.render.calls}}
if(offline)window.measureRun=()=>{
 reset(true)
 const max={},min={},event={},previous={}
 const scope=(k,x)=>{if(max[k]===undefined||max[k]<x){max[k]=x;event[k]=q.t};if(min[k]===undefined||min[k]>x)min[k]=x}
 const track=(key,point)=>{
 if(previous[key])scope(key,previous[key].distanceTo(point)*1000)
 previous[key]=point.clone()
 }
 for(let frame=0;frame<6900&&!q.done;frame++){
 const m=kit.pose(q)
 kit.root.updateMatrixWorld()
 if(!q.dead){
 track('head',kit.head.localToWorld(V(0,.084,0)))
 track('shoulder',kit.body.localToWorld(V(0,.45,0)))
 for(let [i,b] of kit.limbs.entries()){
 let f=m.legs[i],s=b.s
 const toe=b.foot.localToWorld(V(.199,-.115,0))
 const wrist=b.hand.localToWorld(V()),palm=b.hand.localToWorld(V(.019,-.084,0))
 track('toe'+s,toe);track('wrist'+s,wrist)
 if(q.swing>=q.pullTime&&q.swing>0){
 let a=armature(q)
 scope('grip',palm.distanceTo(V(a.x,a.y,s*.198))*1000)
 }
 if(q.slide===1&&s===1){
 let deckY=surface(palm.x,q.age)
 if(deckY)scope('slidePalm',(palm.y-deckY.h)*1000)
 }
 if(q.ground>=0&&!q.slide&&!q.rolling&&f.h<=.196){
 let D=deck(q.ground,q.age)
 scope('footY',(toe.y-at(D,toe.x))*1000)
 }
 if(q.slide<.04&&!q.hang){
 let pts=[wrist,b.elbow.localToWorld(V()),palm,b.elbow.localToWorld(V(0,-.116,0))]
 for(let a of pts){
 kit.bag.worldToLocal(a)
 let b=Math.max(Math.abs(a.x+.077)-.103,Math.abs(a.y)-.149,Math.abs(a.z)-.176)
 scope('bagGap',b*1000)
 }
 }
 }
 }else for(let k in previous)previous[k]=null
 advance()
 }
 return {min,max,event}
}
window.view=()=>({q,follow});window.cueSheet=()=>cues(q.log);window.loaded=Promise.resolve().then(()=>{updateUI();proof.warm();draw();if(!offline){warmPages();draw()}if(!offline)requestAnimationFrame(play);$('firstprint').remove();return true})

