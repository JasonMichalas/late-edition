import {T,V,pi,sin,cos,tau,abs,seeded,clamp,sat,mix,fade,mat,group,mesh,pane,box,oval,drum,rod,thread,tri,quad,bake,ink,paper,brass,dark,teal,verm,blue,sheet,cottonN,news,fold,imprint,text} from './workshop.js'
import {deck,at,finish} from './route.js'
import {crane} from './cranes.js'
export function fly(b,x,y,z,k,a,t,heading=0,glide=0){
 b.g.position.set(x,y,z);b.g.scale.setScalar(k)
 b.g.rotation.set(.136*sin(t*4.29+a),heading,-.025+.066*sin(t*5.36+a),'YZX')
 for(let w of b.wings)w.hinge.rotation.x=w.j*(-.136-.592*sin(t*12.98+a)*(1-glide)+.274*glide)
}
export const correction=imprint(1024,239,(g,w,h)=>{
 g.fillStyle='#9f2218';g.fillRect(0,0,w,h)
 g.strokeStyle='#ffecbf';g.lineWidth=4;g.strokeRect(13,13,w-26,h-26)
 text(g,'SAVED',512,189,193,'#fff2d6',904)
})
export function couriers(scene){
 const hatchlings=Array.from({length:3},(_,i)=>crane(i+1))
 for(let b of hatchlings)scene.add(b.g)
 let red=group(scene)
 box(red,verm,0,0,0,1.14,.322,.032,.011)
 pane(red,correction,0,0,.021,1.133,.35)
 bake(red)
 let large=crane(2);scene.add(large.g)
 let fin=group(scene)
 const letter=imprint(1936,400,(g,w,h)=>{
 g.fillStyle='#102c36';g.fillRect(10,9,w-20,14);g.fillRect(10,h-24,w-20,14)
 text(g,'CITY',w*.245,307,297,'#252629',w*.416)
 text(g,'LOST',w*.723,307,297,'#282425',w*.42)})
 const board=group(fin,5.627,2.362,-2.576)
 box(board,ink,0,0,-.071,4.873,1.155,.145,.041)
 pane(board,letter,0,0,.015,4.774,1.021)
 for(let s of [-1,1]){
 box(board,dark,2.219*s,-1.033,-.18,.117,2.419,.192)
 for(let y of [-.553,.554])drum(board,brass,s*2.39,y,.037,.023,.052,6).rotation.x=.5*pi
 }
 bake(board)
 // Correction track. A single tapered mark in vermilion ink across the last sheet.
 for(let j=0;j<68;j++){
 let t=j/68,v=(j+1)/68
 let edge=(t,s)=>[.416+t*20,.023,.663-.572*sin(pi*t*3.1)+s*(.026+.062*sin(pi*t))]
 quad(fin,verm,edge(t,-1),edge(v,-1),edge(v,1),edge(t,1))
 }
 bake(fin)
 return q=>{
 let x=q.x,t=q.age
 for(let [i,b] of hatchlings.entries()){
 let k=q.winglets[i]
 b.g.visible=!!k&&t>=k.age
 if(!b.g.visible)continue
 let sec=t-k.age,follow=fade(.084,1.31,sec),stage=fade(.116,.502,sec)
 let far=i===1?.71:1
 let X=x-(.893+i*.649)*far+.173*sin(4*sec+i)
 let Y=q.y+1.16+.475*cos(i*4.937+1.63*t)
 fly(b,mix(k.x+.09*sec,X,follow),mix(k.y+.116+1.534*stage,Y,follow),mix(k.z,-.81-.233*i+.35*cos(i*34.7+t*.684),stage),(.085+.064*stage)*(.1+.9*stage),i*1.6,t,-.097+.13*cos(t))
 }
 fin.visible=x>314;red.visible=x>327
 if(fin.visible){
 let d=deck(17,t)
 fin.position.set(d.x,d.y,0);fin.rotation.z=d.angle
 let lift=q.corrected<0?0:fade(.0,.116,t-q.corrected),release=q.corrected<0?0:fade(.246,.817,t-q.corrected)
 if(q.corrected<0){
 const fall=fade(349,353.56,x)
 red.position.set(348.734+fall*5.7,4.985+.126*sin(t*5.22)-fall*3.12,-.093)
 red.rotation.set(0,.14*sin(t*3),-.143+.087*sin(t*2.89));red.scale.setScalar(1.09)
 }else{
 let X=mix(q.correctionX,x+.981,lift),Y=mix(q.correctionY,q.y+1.377,lift)
 red.position.set(mix(X,d.x+6.688,release),mix(Y,at(d,d.x+6.688)+2.36,release)+.641*sin(release*pi),mix(.36,-2.412,release))
 red.rotation.set(1.26*sin(pi*release),.231*sin(pi*release),-.146*(1-lift)-.536*sin(pi*release)+.023*release+d.angle)
 red.scale.setScalar(1.09-.411*lift+1.427*release)
 }
 }
 let show=x>285&&x<320||x>340
 large.g.visible=show
 if(show){
 const last=x>340,anchor=last?360:293
 let y=(last?-2.41:-1.38)+.531*sin(t*1.83)
 large.g.position.set(anchor+.179*(x-anchor),y,-18.54)
 large.g.scale.setScalar(4.427)
 large.g.rotation.set(.064*sin(t),-.288+.104*sin(t*.71),-.052*cos(t*.62))
 for(let w of large.wings)w.hinge.rotation.x=w.j*(-.12-.46*sin(t*1.568))
 }
 }
}

