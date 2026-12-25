import {T,V,pi,sin,cos,tau,abs,seeded,sat,fade,mat,group,mesh,pane,box,oval,drum,rod,thread,tri,quad,bake,ink,paper,brass,dark,teal,verm,blue,sheet,cottonN,news,fold,imprint,text,paint} from './workshop.js'
import {deck,at,panels} from './route.js'
import {ageOf} from './presswork.js'
// Boot ink has to travel with its hinge, even when the hinge rotates sixty degrees.
function solePlate(){
 return paint(256,128,(g,w,h)=>{
 let r=seeded(673)
 g.fillStyle='#422b1f'
 g.beginPath();g.ellipse(51,64,43,45,0,0,tau);g.fill()
 g.beginPath();g.ellipse(167,64,82,52,0,0,tau);g.fill()
 g.globalCompositeOperation='destination-out'
 g.fillStyle='#000'
 for(let i=0;i<18;i++){
 let x=i*14
 g.beginPath();g.moveTo(x-15,0);g.lineTo(x,64);g.lineTo(x-15,128);g.lineWidth=i%4?3.5:5.7;g.stroke()
 }
 for(let j=0;j<2400;j++){
 g.fillStyle=j%3?'#0006':'#000e'
 g.fillRect(r(0,256),r(0,128),r(.3,5.6),r(.4,4.7))
 }
 })
}
export function scuffs(scene){
 const map=solePlate()
 const prints=Array.from({length:11},()=>{
 let m=new T.MeshBasicMaterial({map,transparent:true,opacity:.227,depthWrite:false})
 let p=pane(scene,m,0,0,0,.32,.147,-pi/2)
 p.castShadow=p.receiveShadow=false;p.rotation.order='ZXY';p.renderOrder=.1
 return p
 })
 const fibre=new T.InstancedMesh(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute([-.52,-.193,-.16,.5,0,.216,-.23,.33,.2],3)),mat(0xe4c89e,.93,0,{side:T.DoubleSide}),144)
 fibre.frustumCulled=false;fibre.setColorAt(0,new T.Color(0xffffff));scene.add(fibre)
 const r=seeded(653),seed=[],obj=new T.Object3D()
 const tint=[0xa77749,0x96643b,0xf5eddc,0xefe1c9,0xcbbb9e,0x453123].map(a=>new T.Color(a))
 for(let i=0;i<24;i++)seed.push([r(.018,.056),r(-1,1),r(.83,2.38),r(-1,1),r()])
 return q=>{
 let count=0,id=0
 for(let k=q.log.length-1;k>=0;k--){
 let [ms,name,i,u,side,v]=q.log[k],age=q.t-ms*.001
 if(age>2.368)break
 if(age<0||!['shoe','plant','skid','jump'].includes(name)||i===7||i===8)continue
 let def=panels[i],d=deck(i,q.age)
 if(u>=d.len-.096||u<.12)continue
 let old=ageOf(i)===1,l=name==='plant',low=name==='skid',big=low||l||name==='jump'
 if(id<prints.length&&!low){
 let p=prints[id++]
 p.visible=true
 p.position.set(d.x+u*d.c-.011*d.sy,d.y+u*d.sy+.014,side*.098)
 p.rotation.set(-pi/2,side*.047,d.angle,'ZXY')
 p.material.opacity=(old?.152:.233)*(1-fade(.678,1.67,age))*fade(0,.053,age)
 }
 if(age>.88)continue
 let n=low?20:old&&big?17:big?10:old?5:3
 for(let j=0;j<n;j++){
 let [size,dx,vy,dz,off]=seed[(j+k)%24],t=age-off*.058-(low?.37*off:0)
 if(t<0)continue
 let h=t*vy*(big?1.27:.733)-4.5*t*t
 if(h<0||count>=144)continue
 let xc=u+t*(dx*1.838-1.6)+(low?.53+v*.37*off:0)
 obj.position.set(d.x+xc*d.c,d.y+xc*d.sy+.038+h,side*.09+t*dz*1.118)
 obj.scale.setScalar(size*(old?1.243:.965)*(1-fade(.213,.51,t)))
 obj.rotation.set(k*11+23*t,j*41+12*t,dx*t*18+off*25)
 obj.updateMatrix();fibre.setColorAt(count,tint[(old?0:2)+j%(old?5:4)]);fibre.setMatrixAt(count++,obj.matrix)
 }
 }
 fibre.count=count;fibre.instanceMatrix.needsUpdate=true
 if(fibre.instanceColor)fibre.instanceColor.needsUpdate=true
 for(;id<prints.length;id++)prints[id].visible=false
 }
}

