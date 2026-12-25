import {T,pi,tau,sin,cos,abs,clamp,sat,mix,smooth,fade,V,seeded,mat,group,mesh,box,oval,drum,rod,thread,tri,quad,bake,contact,stock,ink,paper,brass,dark,teal,verm,blue,sheet,cottonN,news,fold,noise,paint,imprint,text} from './workshop.js'
import {panels,hazards,at,deck} from './route.js'
import {pane} from './workshop.js'
import {pavement,ageOf} from './presswork.js'
let paperLabel=(a,id)=>imprint(2048,512,(g,w,h)=>{
 g.fillStyle=id%2?'#842417':'#282e33';g.fillRect(22,28,w-44,8);g.fillRect(22,44,w-44,3);g.fillRect(22,453,w-44,14);g.fillRect(22,481,w-44,3)
 text(g,a,1024,383,378,id%2?'#902820':'#162238',1975)
})
const names=['THE MORNING FLIGHT','LATE EDITION','THE CITY POST','THE WEATHER','REPORT','CITY LOST','MARKET','STOP PRESS','DAILY EXPRESS','THE EVENING NEWS','FINAL CALL','CITY SAVED']
const label=names.map(paperLabel)
const ob=paperLabel('↓     EXPRESS     ↓',1)
let charcoal=stock(0x28252c),redwood=stock(0x932b1f),windowM=mat(0x31434b,.3,.36),wall=[stock(0xf8e5be),stock(0xd19a70),stock(0xc85238),stock(0xebb862)],shade=[teal,blue,verm,ink]
import {pilotWing} from './pilotWing.js'
import {skylight} from './daylight.js'
import {rotary} from './rotary.js'
import {line} from './funicular.js'
import {machine} from './piston.js'
import {casa,flatten} from './casement.js'
function page(p,index){
 let def=panels[index],l=def.len,g=group(p),s=group(g),r=seeded(717+index*212)
 const count=Math.ceil(l/4.7),d=l/count
 for(let j=0;j<count;j++){
 let x=d*(j+.5)
 pavement(s,index,j,x,d)
 for(let k=0;k<6;k++){
 let z=1.12+r(-.054,.05),len=d+r(-.03,.024)
 box(s,k%3===1?fold:paper,x,-.043*k-.022,z-1.8,len,.043,3.6)
 box(s,k%3===0?dark:fold,x,-.043*k-.039,z+.005,len,.007,.024)
 }
 if(def.type!=='tram'){
 let c=[1,0,2,6,8,2,9,3,4,7,10,9,5,0,2,8,6,5][index]
 pane(s,j%2===0?label[c]:news[(index+j)%5],x,-.668,1.089,d-.043,.783)
 box(s,fold,x,-.605,1.047,d-.023,.91,.068)
 box(s,redwood,x,-1.088,1.065,d,.055,.09)
 let z=1.067,y=-1.109
 tri(s,news[(index+j)%5],[x-d/2,y,z],[x+d/2,y,z],[x-d*.16,y-1.44,.38])
 tri(s,paper,[x-d/2,y,z],[x-d*.16,y-1.44,.38],[x-d*.47,y-1.46,.21])
 }
 for(let k=0;k<12;k++)box(s,brass,x-d*.46+k*d*.082,-.141,1.157,.014,.025,.173)
 }
 for(let x=0;x<l-.3;x+=.457)box(s,verm,x+.13,.015,.96,.296,.009,.052)
 for(let side of [-1,1]){
 let x=side<0?.08:l-.08
 box(s,side<0?teal:verm,x,.021,-.51,.153,.022,3.48)
 if(side>0)for(let k=0;k<3;k++){
 for(let j of [-1,1])box(s,verm,l-1.4+k*.39,.018,j*.155,.36,.01,.065).rotation.y=j*.63}
 }
 g.userData.engines=[]
 if(index<17){
 // Bind the running printer's mark to the time remaining to the edge of the page.
 const rule=group(g,0,.026,0)
 const ruler=box(rule,verm,0,0,.564,1,.003,.021)
 const nib=group(rule,0,0,.564)
 tri(nib,verm,[.137,.003,0],[-.029,.003,-.073],[-.029,.003,.073])
 g.userData.engines.push(q=>{
 let dist=deck(index,q.age).end-q.x,span=Math.min(3.21,l*.61)
 let u=fade(5.013,1.382,dist)
 if(index===0)u=fade(0,.682,q.age)
 rule.visible=u>.001&&dist>-.991
 let width=u*span
 ruler.scale.x=width;ruler.position.x=l-span-.193+width*.5
 nib.position.x=l-span-.193+width
 })
 }
 if(def.type==='pilot')g.userData.engines.push(pilotWing(g))
 if(def.type==='tram')g.userData.engines.push(line(g,def))
 if(def.type==='cylinder')g.userData.engines.push(rotary(g,l))
 if([2,9,11,15].includes(index))g.userData.engines.push(skylight(g,l))
 for(let [index,h] of hazards.entries())if(h.x>=def.x&&h.x<def.x+l){
 g.userData.engines.push(machine(g,h,index,h.x-def.x))
 }
 // Every supporting fold belongs to the same transform as the cover and its collision strip.
 let x=l*.54
 if(def.type!=='tram'){
 tri(s,news[index%5],[.23,-.27,-1.25],[l-.2,-.26,-1.5],[x,-6,-2.36])
 tri(s,fold,[l-.2,-.26,-1.5],[l*.72,-3.22,.38],[x,-6,-2.36])
 }
 if(index>1&&index%3!==1&&index!==11&&index!==17&&index!==14){
 // The balconies continue into an underfold. Do not let the houses float above the deck.
 box(s,fold,l*.5,-1.615,-4.051,l,.437,5.57)
 box(s,ink,l*.5,-1.554,-1.262,l,.132,.28)
 for(let j=0;j<count;j++){
 let a=j*d
 quad(s,news[(j+index)%5],[a,-1.418,-3.93],[a+d,-1.418,-3.93],[a+d,-.19,-1.88],[a,-.19,-1.88])
 tri(s,paper,[a,-1.5,-4],[a,-1.5,-1.78],[a,-.19,-1.87])
 quad(s,news[(j+index+1)%5],[a,-1.84,-6.69],[a+d,-1.84,-6.69],[a+d,-4.706,-2.066],[a,-4.706,-2.066])
 }
 for(let a of [.026,l-.056]){
 quad(s,paper,[a,-1.84,-6.69],[a,-1.84,-1.29],[a,-3.37,-1.73],[a,-4.706,-2.066])
 }

 let facade=group(g)
 for(let j=index===2?1:0;j<Math.floor(l/4.85);j++){
 let h=casa(g,j*4.85+2.55,-1.113,-4.32-r(0,.41),4.77,r()<.4?r(4.87,5.25):r(6.43,7.88),index+j)
 h.rotation.y=r(-.064,.052);flatten(facade,h)
 if(j%2===1){bake(facade);facade=group(g)}
 }
 bake(facade)
 }
 if(s.userData.twitch)g.userData.engines.push(q=>{
 for(let tick of s.userData.twitch)tick(q.age,q.x-def.x)
 })
 bake(s)
 return g
}
export function streets(scene){
 let nodes=new Map()
 function update(q){
 for(let i=0;i<panels.length;i++){
 let def=panels[i],vis=def.x<q.x+58&&def.x+def.len>q.x-18
 if(!nodes.has(i)&&vis)nodes.set(i,page(scene,i))
 if(!nodes.has(i))continue
 let g=nodes.get(i);g.visible=vis;if(!vis)continue
 let p=deck(i,q.age);g.position.set(p.x,p.y,0);g.rotation.z=p.angle;for(let run of g.userData.engines)run(q)
 }}
 return update
}
