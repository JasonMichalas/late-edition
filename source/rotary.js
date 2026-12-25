import {T,V,pi,sin,cos,tau,abs,seeded,clamp,sat,fade,mat,group,mesh,pane,box,oval,drum,rod,thread,tri,quad,bake,ink,paper,brass,dark,teal,verm,blue,sheet,cottonN,news,fold,imprint,text} from './workshop.js'
import {FontLoader} from 'three/examples/jsm/loaders/FontLoader.js'
import alphabet from 'three/examples/fonts/helvetiker_bold.typeface.json'
const font=new FontLoader().parse(alphabet)
const black=mat(0x1d2123,.34,.612),metal=mat(0x283941,.379,.661),ruby=mat(0x8e2918,.352,.43),brass2=mat(0xe4b868,.36,.71),copper=mat(0xa3673b,.39,.66)
const mint=mat(0xf9dfaa,.381,.472,{emissive:0x9b4911,emissiveIntensity:.172})
const R=5.56
function rim(p,m,r,w,z,d){
 const g=new T.Shape()
 g.absarc(0,0,r,0,tau,false)
 const hole=new T.Path();hole.absarc(0,0,r-w,0,tau,true);g.holes.push(hole)
 mesh(p,new T.ExtrudeGeometry(g,{depth:d,bevelSize:.015,bevelThickness:.014,bevelSegments:1,curveSegments:56}),m,0,0,z)
}
function slug(p,ch){
 let g=new T.ExtrudeGeometry(font.generateShapes(ch,.733),{depth:.076,bevelThickness:.011,bevelSize:.01,bevelSegments:1,curveSegments:4})
 g.center()
 let j=mesh(p,g,mint,0,0,.409)
 j.scale.x=.84
}
function drumwork(assembly,num,n,letters=false){
 let wheel=group(assembly)
 let h=letters?1.32:.411,r=R
 rim(wheel,metal,r,h,-.62,.832)
 for(let [m,s] of [[brass,.086],[copper,h-.058]])rim(wheel,m,r-s,.061,.215,.079)
 let step=tau/n
 for(let i=0;i<n;i++){
 let a=i*step,z=.21,dist=r-h*.5
 box(wheel,metal,r*sin(a),r*cos(a),-.212,.251,.439,.491).rotation.z=-a
 box(wheel,brass,r*sin(a),r*cos(a),.053,.224,.47,.057).rotation.z=-a
 let v=(r-.164)
 drum(wheel,copper,v*sin(a),v*cos(a),.268,.053,.077,6).rotation.x=.5*pi
 if(letters&&i%2===0){
 let slugBase=group(wheel,dist*sin(a),dist*cos(a),.03)
 slugBase.rotation.z=-a
 let words='LATE•EDITION•CITY•LOST•PRESS•'
 let ch=words[(i/2)%words.length]
 box(slugBase,copper,0,0,.25,.893,1.103,.144)
 box(slugBase,ch==='•'?ruby:black,0,0,.308,.826,1.011,.092)
 if(ch==='•')drum(slugBase,mint,0,0,.43,.143,.095).rotation.x=pi*.5
 else slug(slugBase,ch)
 for(let s of [-1,1])box(slugBase,brass2,0,s*.439,.361,.626,.024,.016)
 // Make each raised piece a real extrusion but submit all of the type in one pass.
 slugBase.updateMatrix()
 for(let o of [...slugBase.children]){
 o.applyMatrix4(slugBase.matrix);wheel.add(o)
 }
 wheel.remove(slugBase)
 }
 }
 let count=letters?8:6
 for(let i=0;i<count;i++){
 let a=i*tau/count+.062
 let at=(m,x,y,z,w,h,d)=>box(wheel,m,x*cos(a)+y*sin(a),-x*sin(a)+y*cos(a),z,w,h,d).rotation.z=-a
 at(ruby,0,r*.5,-.344,.277,r-.61,.408)
 at(copper,0,r*.5,-.124,.186,r-1.11,.043)
 for(let j=0;j<5;j++)drum(wheel,brass,(.946+j*.71)*sin(a),(.946+j*.71)*cos(a),-.082,.058,.081,6).rotation.x=pi/2
 }
 for(let [m,r,z,d] of [[black,1.08,-.403,.74],[brass,.974,-.022,.15],[metal,.896,.056,.183],[copper,.587,.131,.118],[black,.506,.248,.191],[brass2,.213,.368,.12]]){
 drum(wheel,m,0,0,z,r,d,48).rotation.x=.5*pi
 }
 for(let j=0;j<13;j++){
 let a=j*tau/13
 drum(wheel,brass2,.733*sin(a),.733*cos(a),.199,.045,.089,6).rotation.x=pi/2
 }
 bake(wheel);return wheel
}
export function rotary(g,L){
 const center=group(g,L*.5,1.48,-3.951),fixed=group(g),cog=drumwork(center,0,58,true)
 const secondary=drumwork(center,1,39)
 secondary.position.set(-7.875,5.62,-.15);secondary.scale.setScalar(.68)
 const near=drumwork(center,2,43)
 near.position.set(8.984,-3.94,.09);near.scale.setScalar(.732)
 for(let x of [1.32,L-1.32]){
 box(fixed,black,x,1.217,-5,.637,15.932,.613)
 for(let j=0;j<22;j++){
 box(fixed,copper,x,.67*j-5.51,-4.65,.453,.23,.162)
 }
 rod(fixed,ruby,V(x,5.63,-5),V(L*.5,1.48,-5),.413,.368,14)
 rod(fixed,ruby,V(x,-3.63,-5),V(L*.5,1.48,-5),.413,.368,14)
 }
 for(let h of [-4.6,6.65]){
 box(fixed,metal,L*.5,h,-5.51,L+.2,.61,1.27)
 box(fixed,brass,L*.5,h-.212,-4.83,L+.2,.061,.076)
 }
 const drumHolders=[]
 for(let j=0;j<5;j++){
 const x=.119*L+j*.19*L,ax=group(g,x,-2.613,-.466)
 let r=1.521
 drum(ax,j%2?ruby:metal,0,0,0,r,2.966,44).rotation.x=pi/2
 for(let [m,R0,z] of [[brass,r,1.492],[black,r*.908,1.529],[copper,r*.752,1.573],[black,r*.659,1.615],[brass2,.231,1.661]])drum(ax,m,0,0,z,R0,.055,44).rotation.x=pi/2
 for(let k=0;k<8;k++){
 let a=k*tau/8
 box(ax,brass,.64*sin(a),.64*cos(a),1.659,.065,.709,.039).rotation.z=-a
 }
 bake(ax);drumHolders.push(ax)
 }
 bake(fixed)
 return q=>{
 const a=.507*q.age-.59
 cog.rotation.z=a
 secondary.rotation.z=-a*58/39+.05;near.rotation.z=-a*58/43
 drumHolders.forEach((g,i)=>g.rotation.z=q.age*(i%2?-1:1)*2.11)
 }
}

