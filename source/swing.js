import {T,pi,tau,sin,cos,abs,clamp,sat,mix,smooth,fade,V,seeded,mat,group,mesh,box,oval,drum,rod,thread,tri,quad,bake,contact,stock,ink,paper,brass,dark,teal,verm,blue,sheet,cottonN,news,fold,noise,paint,imprint,text,pane} from './workshop.js'
import {armature,bar} from './route.js'
const black=mat(0x261d1e,.48,.32),wax=mat(0x9c2013,.45),steel=mat(0x68707a,.34,.7)
export function swing(world){
 let rig=group(world,bar.x),arm=group(rig),L=bar.length,fixed=group(rig)
 let ad=imprint(768,2048,(g,w,h)=>{
 g.fillStyle='#be2c14';g.fillRect(18,33,w-36,183)
 text(g,'CLASSIFIED',384,164,132,'#f3edc5',655)
 let r=seeded(88)
 for(let row=0;row<8;row++){
  let y=286+row*218
  text(g,['PIANOS','LOST','AERIAL POST','COURIERS','ROOFS','INK','CRANES','HOLD FAST'][row],384,y,row===7?85:63,'#302623',640)
  g.fillStyle='#36302c';g.fillRect(44,y+19,680,5)
  for(let n=0;n<3;n++)for(let j=0;j<10;j++)for(let x=0;x<193;){
  let a=r(10,45);g.fillRect(60+n*222+x,y+43+14*j,Math.min(203-x,a),r(3,8));x+=a+6}
 }
 })
 // A double take-up wheel and its suspension bracket.
 for(let s of [-1,1]){
 let z=s*.571
 for(let [m,r,h,b] of [[black,.492,.14,0],[brass,.454,.037,.087],[ink,.424,.032,.116],[brass,.151,.121,.137],[steel,.095,.15,.182]]){
 drum(fixed,m,0,0,z+s*b,r,h,40).rotation.x=pi*.5
 }
 for(let n=0;n<12;n++){
 let a=n*tau/12
 rod(fixed,brass,V(0,0,z+.148*s),V(.416*sin(a),.416*cos(a),z+.148*s),.026,.018)
 }
 rod(fixed,ink,V(-3,4,z),V(0,0,z),.12)
 rod(fixed,ink,V(3,4,z),V(0,0,z),.12)
 box(arm,wax,0,-L*.483,z*.93,.07,L*.98,.068)
 box(arm,brass,0,-L+.142,z*.93,.118,.254,.101,.015)
 for(let i=0;i<11;i++)box(arm,fold,.045,-.264*i-.32,z*.93,.015,.066,.071)
 }
 drum(fixed,news[3],0,0,0,.331,1.08,36).rotation.x=pi*.5
 let ads=mesh(arm,new T.PlaneGeometry(1.055,L-.25,9,38),ad,0,-L*.5,0)
 ads.rotation.y=1.21;ads.scale.x=1.002
 const p=ads.geometry.attributes.position
 for(let i=0;i<p.count;i++)p.setZ(i,.039*sin(p.getY(i)*5.5)*cos(3*p.getX(i)))
 ads.geometry.computeVertexNormals()
 let a=group(arm,0,-L)
 rod(a,brass,V(0,0,-.674),V(0,0,.674),.042,.042,22)
 for(let s of [-1,1]){
 rod(a,black,V(0,0,s*.088),V(0,0,s*.34),.049,.049,22)
 for(let j=0;j<11;j++)rod(a,j%4?ink:brass,V(0,0,s*(.092+.021*j)),V(0,0,s*(.097+.021*j)),.052,.052,16)
 drum(a,wax,0,0,s*.582,.086,.092).rotation.x=pi/2
 }
 bake(a);bake(fixed);bake(arm)
 const torn=[]
 for(let i=0;i<19;i++){
 let g=group(world)
 tri(g,i%4?news[2]:verm,[-.09,0,0],[0,.165,-.028],[.087,.027,0])
 tri(g,paper,[-.09,0,0],[0,-.129,.031],[.087,.027,0])
 torn.push(g)}
 return q=>{
 rig.visible=q.x>102&&q.x<148
 let h=armature(q)
 rig.position.y=h.py;arm.rotation.z=h.theta
 for(let [i,g] of torn.entries()){
 let t=q.age-q.swingRelease-i*.004
 g.visible=q.swingRelease>=0&&t>=0&&t<1.6
 if(!g.visible)continue
 let sx=bar.x+L*sin(q.releasedAngle),sy=h.py-L*cos(q.releasedAngle)
 g.position.set(sx+t*(2+i%4)+.48*cos(i*24+t*4),sy+t*(3+i%2)-3.54*t*t,.31*sin(i*7)+t*cos(i)*1.054)
 g.rotation.set(t*9+i,t*6,-i+t*8)
 g.scale.setScalar((.35+.24*(i%3))*(1-fade(1,1.59,t)))
 }
 }
}
