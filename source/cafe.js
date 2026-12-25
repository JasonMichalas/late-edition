import {T,V,pi,sin,cos,tau,abs,seeded,clamp,sat,mix,fade,mat,group,mesh,pane,box,oval,drum,rod,thread,tri,quad,bake,ink,paper,brass,dark,teal,verm,blue,sheet,cottonN,news,fold,imprint,text,paint,noise,contact,soft} from './workshop.js'
import {courier} from './kit.js'
import {crane} from './cranes.js'
import {fresh} from './route.js'
const random=seeded(623452)
function oak(){
 let colour=paint(1536,768,(g,w,h)=>{
 let img=g.createImageData(w,h),a=img.data
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
 let k=4*(y*w+x),x1=x/w*4,y1=y/h*6
 let curl=noise(x1*1.72,y1*2.15)-.5
 let u=y1+.105*noise(x1,y1*1.71)+.038*curl+.012*sin(4*y1+x1)+.022*sin(tau*x1+.313*y1)
 let grain=pow(.5+.5*sin(u*61+3.1*noise(x1*3.1,y1*9)),8)
 let b=noise(x1*1.22,u*36),c=noise(x1*21,u*98)
 let v=.85-.216*grain+.333*(b-.5)+.208*(c-.5)+.173*curl+random(-.039,.042)
 let seam=abs((y1%1)-.5)
 if(seam>.491)v*=seam>.497?.24:1.118
 a[k]=154*v;a[k+1]=81*v;a[k+2]=41*v;a[k+3]=255
 }
 g.putImageData(img,0,0)
 for(let j=0;j<525;j++){
 g.fillStyle=j%3?'#1b080e21':'#f0a25638';g.fillRect(random(0,w),random(0,h),random(.6,21),random(.39,1.14))}
 for(let i=0;i<5;i++){
 g.strokeStyle=i===0?'#2812083c':'#d99d7232'
 g.lineWidth=random(.52,1.28);g.beginPath();g.arc(w*.712,h*.462,64+.9*i,.1,5.51-i*.032);g.stroke()
 }
 })
 return mat(0xbb8261,.726,.017,{map:colour,roughnessMap:cottonN,normalMap:cottonN,normalScale:new T.Vector2(.143,.04)})
}
const pow=Math.pow
const ivory=mat(0xffeed3,.199,.029),gold=mat(0xb78a41,.265,.721),silver=mat(0xacafaf,.114,.882),ceramic=mat(0x2d544d,.233,.173)
function porcelain(parent){
 let p=group(parent),fixed=group(p)
 function shape(m,path){
 let g=new T.LatheGeometry(path.map(a=>new T.Vector2(...a)),96)
 let object=mesh(fixed,g,m);object.rotation.x=pi*.5
 }
 function ring(m,r,z,w=.005){mesh(fixed,new T.TorusGeometry(r,w,8,90),m,0,0,z)}
 shape(ivory,[[.001,.005],[.171,.005],[.26,.012],[.356,.034],[.438,.066],[.464,.071],[.465,.08],[.433,.09],[.369,.077],[.32,.059],[.279,.055],[.195,.044],[.001,.044]])
 ring(gold,.446,.09,.006);ring(ceramic,.407,.088,.004)
 shape(ivory,[[.001,.044],[.183,.044],[.184,.057],[.193,.064],[.217,.073],[.248,.103],[.269,.142],[.281,.212],[.288,.336],[.284,.359],[.278,.364],[.268,.353],[.267,.262],[.259,.173],[.236,.134],[.201,.112],[.001,.112]])
 ring(gold,.281,.361,.006);ring(ceramic,.286,.333,.003)
 for(let j=0;j<31;j++){
 let a=j*tau/31
 let o=oval(fixed,ceramic,.287*cos(a),.287*sin(a),.302,.009,.006,.013);o.rotation.z=a
 }
 thread(fixed,ivory,[V(.256,0,.303),V(.361,0,.311),V(.415,0,.273),V(.411,0,.215),V(.353,0,.152),V(.238,0,.142)],.034,12)
 const crema=paint(512,512,(g,w,h)=>{
 let im=g.createImageData(w,h),d=im.data
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
 let k=(j*w+i)*4,a=i/256-1,b=j/256-1,r=Math.hypot(a,b),theta=Math.atan2(a,b)
 let swirl=theta+2.013*r
 let x=sin(swirl)*r,y=cos(swirl)*r,u=noise(6*x,6*y)
 let n=.78*noise(16*x+u,14*y+u)+.17*noise(36*x,36*y)+random(-.032,.039)
 let f=fade(.537,.792,n+fade(.73,.982,r)*.355)
 let dark=fade(.956,1,r)
 d[k]=(71+135*f)*(1-dark*.73);d[k+1]=20+98*f;d[k+2]=7+58*f;d[k+3]=255
 }
 g.putImageData(im,0,0)
 for(let k=0;k<476;k++){
 let a=random(0,tau),r=random(.856,.974)*256,r0=random(.36,2.77),x=256+r*sin(a),y=256+r*cos(a)
 g.fillStyle='#62270a99';g.beginPath();g.arc(x,y,r0,0,tau);g.fill();g.fillStyle='#ffdcacb3';g.fillRect(x,y-r0,r0,.9)}
 })
 let joe=mat(0xffffff,.223,.023,{map:crema})
 mesh(fixed,new T.CircleGeometry(.27,96),joe,0,0,.316)
 ring(gold,.266,.316,.003)
 let spoon=group(fixed,-.192,-.294,.099)
 spoon.rotation.z=-.66
 oval(spoon,silver,0,-.026,0,.059,.093,.017)
 rod(spoon,silver,V(0,.044,.001),V(0,.452,.031),.009,.022,14)
 oval(spoon,silver,0,.474,.032,.029,.074,.009)
 bake(spoon);bake(fixed);p.rotation.z=-.19
 const steam=[]
 for(let k=0;k<5;k++){
 const m=new T.MeshBasicMaterial({map:soft,color:0xffe6c8,blending:T.AdditiveBlending,transparent:true,opacity:.04,depthWrite:false})
 let o=mesh(p,new T.PlaneGeometry(1,1),m,0,0,.5,false)
 steam.push(o)
 }
 return {p,tick(t){
 for(let [i,o] of steam.entries()){
 let u=(t*.356+i*.2)%1,k=sin(u*pi)
 o.material.opacity=.078*k;o.rotation.x=.21+.38*k
 o.position.set(.079*sin(i*7+u*4),u*.157,.34+u*.44);o.scale.set(.173+u*.14,.249+u*.37,.1)
 }
 }}
}
function pencil(parent){
 let p=group(parent)
 const b=(m,a,l,r,s=r,n=6)=>rod(p,m,V(a,0,0),V(a+l,0,0),r,s,n)
 b(verm,-.727,1.449,.049)
 b(fold,.722,.21,.048,.009)
 b(dark,.922,.039,.011,.002)
 b(brass,-.84,.119,.052,.052,18)
 for(let j=0;j<6;j++)b(j%3?gold:silver,-.841+.017*j,.012,.054,.054,18)
 b(ink,-.914,.091,.045,.045,18)
 for(let j=0;j<6;j++){
 const a=tau*(j+.5)/6
 rod(p,gold,V(-.721,.039*sin(a),.039*cos(a)),V(.708,.039*sin(a),.039*cos(a)),.002)
 }
 bake(p);return p
}
function cafeTable(g){
 let table=group(g,0,0,-.139),board=mesh(table,new T.PlaneGeometry(8,5.9),oak())
 board.rotation.z=.091
 let cup=porcelain(table)
 cup.p.position.set(1.411,.367,.002)
 let pencil1=pencil(table);pencil1.position.set(1.191,-.711,.06);pencil1.rotation.z=-2.804
 // A dog-eared copy of yesterday's paper on the other side of the table.
 for(let j=0;j<4;j++){
 let old=pane(table,j===3?news[2]:j%2?fold:paper,-1.899+.018*j,-.125+j*.009, .012+j*.009,1.723,2.554)
 old.rotation.z=.236+j*.01
 }
 for(let [x,y,z,w,h,k] of [[1.387,.343,.007,1.29,1.093,.912],[1.543,.244,.009,1.577,1.121,.735],[1.214,-.73,.019,2.226,.218,.861]]){
 let a=contact(table,x,y,z,w,h,k);a.rotation.x=0;a.rotation.z=w>2?.337:0
 }
 const layers=group(g)
 for(let j=0;j<5;j++){
 let page=mesh(layers,new T.BoxGeometry(2.762,1.833,.016),j%2?paper:fold,0,0,-.019*j-.042)
 page.rotation.z=.026*sin(19*j)
 }
 const shade=paint(1024,1024,(ctx,w,h)=>{
 ctx.fillStyle='#000';ctx.fillRect(0,0,w,h)
 ctx.filter='blur(12px)'
 ctx.fillStyle='#fff'
 for(let i=0;i<6;i++)ctx.fillRect(32+i*213,-29,36,1100)
 ctx.fillRect(0,437,1024,83)
 })
 let shaft=new T.MeshBasicMaterial({color:0x160d08,alphaMap:shade,transparent:true,opacity:.224,depthWrite:false})
 let o=mesh(table,new T.PlaneGeometry(10.6,10.6),shaft,.04,.05,.024,false)
 o.rotation.z=.502
 return {cup,layers}
}


function debut(cafe){
 const pivot=group(cafe),kit=courier(pivot)
 pivot.position.set(.118,-.692,.061);pivot.rotation.x=pi*.5
 const floor=contact(pivot,0,.005,0,1.56,1.045,.832)
 let initial=fresh()
 return (t)=>{
 const enter=fade(1.09,1.91,t),bow=fade(2.134,2.994,t)*(1-fade(3.393,4.413,t))
 pivot.visible=t>1.085
 if(!pivot.visible)return
 let q={...initial,age:t,x:0,step:1.415}
 kit.pose(q)
 pivot.position.z=.05+.106*sin(pi*enter)
 pivot.scale.setScalar(.32*(.002+enter))
 pivot.rotation.y=-.45-1.41*enter+.104*sin(.87*t)
 let pelvis=.973-.086*bow-.128*(1-enter)+.006*sin(7*t)
 kit.body.position.set(-.05-.039*bow,pelvis,0)
 kit.body.rotation.set(.018,.075,-.121-1.039*bow,'ZXY')
 kit.head.rotation.set(.02,-.039,.078+.193*bow+.083*sin(3*t))
 kit.bag.rotation.z=-.106*bow
 for(let b of kit.limbs){
 let {arm,hand,elbow,top,foot,shin,s}=b
 let knee=Math.acos(sat((pelvis-.114)/.902))
 top.position.set(-.05-.039*bow,pelvis,.119*s)
 top.rotation.set(-s*.017,0,knee-.106*s)
 shin.rotation.z=-2*knee;foot.rotation.z=knee+.106*s
 if(s===1){
 arm.rotation.set(-.223,-.183,.065+.51*bow,'ZXY')
 elbow.rotation.set(.232,-1.37,1.24+.617*bow,'XZY')
 hand.rotation.set(.23,.36,.33)
 }else{
 arm.rotation.set(.269,-.024,-.256+.686*bow,'ZXY')
 elbow.rotation.set(-.25,.094,.418+.013*bow,'XZY')
 hand.rotation.set(.066,-.24,.11)
 }
 }
 }
}
export function cafe(scene,environment){
 const g=group(scene),desk=group(g),{cup,layers}=cafeTable(desk)
 // Extend the tabletop under the tall camera so that a rotated phone has a complete background.
 const extension=mesh(desk,new T.PlaneGeometry(34,34),desk.children[0].children[0].material.clone(),0,0,-.146,false)
 extension.material.map=extension.material.map.clone();extension.material.map.repeat.set(34/8,34/5.9)
 extension.material.map.offset.set(.5-.5*34/8,.5-.5*34/5.9);extension.material.map.needsUpdate=true
 extension.rotation.z=.091
 const miniature=debut(g)
 const paperbirds=[crane(1),crane(2),crane(3)]
 for(let b of paperbirds)g.add(b.g)
 const sun=new T.DirectionalLight(0xffe6bd,3.717)
 sun.position.set(-2.39,3.487,4.371);sun.castShadow=true
 Object.assign(sun.shadow.camera,{left:-2.37,right:2.37,top:2.21,bottom:-2.21,near:.2,far:16})
 sun.shadow.camera.updateProjectionMatrix();sun.shadow.mapSize.set(2048,2048)
 sun.shadow.bias=-.000172;sun.shadow.normalBias=.003
 scene.add(sun,sun.target,new T.HemisphereLight(0xfaf1d1,0xa8d8fb,1.24))
 scene.environment=environment;scene.environmentIntensity=.347
 let pageCenter=V(-.294,.047,0)
 const shadows=paperbirds.map(()=>{let o=contact(g,0,0,.063,.376,.247,.46);o.rotation.x=0;return o})
 return {g,pose(t,q,lens,stock){
 let pass=fade(.022,1.407,t),table=fade(.117,1.123,t)
 let settle=fade(1.152,5.51,t),portrait=fade(1.44,.58,lens.aspect),lift=fade(3.21,6.17,t)
 let dip=sin(pi*fade(.891,1.255,t))
 let focus=V(-.394,-.326,0),aperture=1.008/(2*Math.tan(18*pi/180))
 let roll=.029*sin(t*.915)
 stock.rotation.set(.046*sin(table*pi),-.082*sin(table*pi),.107*table+.041*settle)
 stock.position.copy(pageCenter).multiplyScalar(table)
 stock.position.z=.019+.281*sin(pi*table)*sin(pi*table)-.029*dip
 layers.position.copy(stock.position);layers.rotation.copy(stock.rotation)
 let center=focus.clone().lerp(V(-.018,.004,.021),pass)
 let tilt=(.482*pass+.246*settle-.169*lift)*(1-.739*portrait)
 let reach=mix(aperture,4.154,pass)-.302*settle-.415*lift
 let fit=Math.max(1,1.543/lens.aspect)
 reach=mix(reach,reach*fit,pass)
 center.x-=.056*settle+.197*lift+.218*portrait*pass;center.y-=.03*settle-.062*lift
 lens.position.copy(center).add(V(.086*pass-.213*settle,-sin(tilt)*reach,cos(tilt)*reach))
 lens.lookAt(center);lens.rotateZ(.082*pass-.034*settle+roll*.42)
 cup.tick(t);miniature(t)
 for(let [i,b] of paperbirds.entries()){
 let start=1.215+.303*i,v=t-start,u=fade(0,1.496,v)
 let active=i<q.winglets.length&&v>0
 b.g.visible=shadows[i].visible=active
 if(!active)continue
 let x=-1.24+i*.367-1.416*(1-u),y=.788+.088*i+.493*(1-u),z=.096+.664*(1-u)+.094*sin(pi*2*u)
 b.g.position.set(x,y,z);b.g.scale.setScalar(.078+.069*(1-u))
 b.g.rotation.set(pi*.5,-.323-.108*i+.183*sin(u*pi),.09*cos(2*t))
 for(let a of b.wings)a.hinge.rotation.x=-a.j*((1-u)*.681*sin(v*17)+.244*u+.08*cos(t*4+i))
 shadows[i].position.set(x,y,.06);shadows[i].material.opacity=.479*u
 // The bird nearest the mirror edge sets off on its next delivery as Kit finishes the bow.
 if(i===0&&t>3.342){
  let dt=t-3.342,H=fade(0,.329,dt),loft=fade(0,2.13,dt)
  let launch=fade(.21,2.283,dt),flutter=sin(dt*14.1)*H
  let flight=V(x+.079*loft+.486*launch,y-.271*loft-2.041*launch,z+.29*loft+1.21*launch+.033*flutter)
  b.g.position.copy(flight)
  b.g.scale.setScalar(.078+.048*loft)
  b.g.rotation.set(pi*.5+.249*loft,-.323+1.051*H,-.084*loft+.09*cos(2*t))
  for(let a of b.wings)a.hinge.rotation.x=-a.j*((1-H)*(.244+.08*cos(t*4))+.666*flutter)
  shadows[i].position.x=flight.x;shadows[i].position.y=flight.y
  shadows[i].material.opacity=.479*(1-fade(0,1.252,dt))
 }
 }
 }}
}
