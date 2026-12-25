import {T,pi,tau,sin,cos,abs,clamp,sat,mix,smooth,fade,V,seeded,mat,group,mesh,box,oval,drum,rod,thread,tri,quad,bake,contact,stock,ink,paper,brass,dark,teal,verm,blue,sheet,cottonN,news,fold} from './workshop.js'
const r=seeded(2003)
export function crane(id=0,distant=false){
 const g=group(),q=group(g),wings=[]
 const cover=news[id%5],other=news[(id+2)%5],bias=id%3===0?verm:ink,top=[-.32,.38,0],front=[.92,.1,0],belly=[-.08,-.43,0],tail=[-2.32,1.03,0],fold1=[1.29,1.94,0],beak=[2.19,1.48,0]
 for(let j of [-1,1]){
 let a=[-.7,.04,.32*j],b=[.6,.01,.231*j],c=[1.385,1.762,.081*j],d=[1.085,1.774,.054*j]
 tri(q,cover,a,b,belly);tri(q,other,b,top,a);tri(q,fold,belly,front,b)
 tri(q,sheet,tail,a,top);tri(q,cover,a,tail,belly);tri(q,fold,a,belly,top)
 tri(q,bias,tail,[-1.41,.63,.104*j],[-1.62,.49,.064*j])
 tri(q,sheet,[.21,.1,.132*j],b,d);tri(q,cover,b,c,d)
 tri(q,paper,d,c,fold1);tri(q,verm,d,fold1,[1.34,1.85,.098*j])
 tri(q,fold,c,front,b);tri(q,paper,fold1,c,beak);tri(q,ink,[1.52,1.82,.061*j],c,beak)
 tri(q,sheet,top,[.019,.76,0],b)
 if(!distant)oval(q,ink,1.308,1.811,.09*j,.033,.031,.011)
 let hinge=group(g);wings.push({hinge,j})
 let base=[.51,.063,.16*j],tip=[-1.42,.156,3.54*j],joint=[-.197,.29,1.364*j],rear=[-1.07,.043,.15*j],forward=[.45,.102,1.11*j],aft=[-1.55,-.043,1.63*j]
 tri(hinge,cover,base,joint,forward)
 tri(hinge,other,joint,tip,forward)
 tri(hinge,paper,base,rear,joint);tri(hinge,cover,joint,rear,aft);tri(hinge,other,joint,aft,tip)
 tri(hinge,bias,tip,[.408,.109,1.169*j],[.28,.116,1.083*j])
 tri(hinge,fold,joint,[-1.32,-.027,1.39*j],rear)
 tri(hinge,cover,[-.62,.051,.23*j],[-.55,.059,.98*j],[-1.72,.05,.79*j])
 tri(hinge,verm,[-1.42,.166,3.54*j],[-1.43,.144,3.26*j],[-1.19,.166,3.27*j])
 bake(hinge)
 }
 bake(q)
 return {g,wings}
}
// Preserve the folded silhouette and the two independent hinges, batch the flock in three passes.
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
function migration(scene,count){
 let model=crane(2,true).g,parts=[]
 const matte=new T.MeshStandardMaterial({color:0xffffff,roughness:.92,side:T.DoubleSide,vertexColors:true})
 for(let p of model.children){
 let batch=[]
 for(let o of p.children){
 let g=o.geometry.clone(),attr=g.attributes.position
 let c=o.material.color.clone(),data=new Float32Array(attr.count*3)
 if(o.material.map)c.multiplyScalar(.72)
 for(let i=0;i<attr.count;i++)c.toArray(data,3*i)
 g.setAttribute('color',new T.BufferAttribute(data,3));batch.push(g)
 }
 let f=new T.InstancedMesh(mergeGeometries(batch),matte,count)
 f.frustumCulled=false;f.instanceMatrix.setUsage(T.DynamicDrawUsage);scene.add(f)
 parts.push(f)
 }
 let obj=new T.Object3D(),axis=new T.Matrix4(),local=new T.Matrix4(),i=0
 function add(x,y,z,rx,ry,rz,size,stroke){
 obj.position.set(x,y,z);obj.rotation.set(rx,ry,rz,'YZX');obj.scale.setScalar(size)
 obj.updateMatrix();parts[0].setMatrixAt(i,obj.matrix)
 for(let j=1;j<=2;j++){
 axis.makeRotationX(j===1?stroke:-stroke)
 local.multiplyMatrices(obj.matrix,axis);parts[j].setMatrixAt(i,local)}
 i++
 }
 function flush(){
 for(let part of parts){part.count=i;part.instanceMatrix.needsUpdate=true}
 i=0
 }
 return {add,flush}
}
export function flock(parent){
 const flock=group(parent),templates=[0,1,2,3,4].map(i=>crane(i)),birds=[]
 function add(i,x,y,z,size,pace,phase,yaw,near=false){
 const g=near?templates[i%5].g.clone(true):null;if(g){flock.add(g);g.scale.setScalar(size)
 g.traverse(o=>{if(o.isMesh){o.castShadow=near;o.receiveShadow=near}})}
 birds.push({g,x,y,z,size,pace,phase,yaw,near})
 }
 // The lead bird fills the cut between the first two roofs. Keep the runner in front of its neck.
 add(0,8.7,-1.83,-12.1,4.52,1.12,-.78,.11,true)
 add(3,19.5,2.38,-17,3.13,.91,1.88,-.24,true)
 for(let i=0;i<18;i++)add(i,27+i*21,rng(-5,5),rng(-21,-13),rng(1.7,3.3),rng(.74,1.38),rng(0,tau),rng(-.42,.42),true)
 const formations=migration(parent,152)
 for(let row=0;row<8;row++){
 let X=rng(-45,123),Z=-r(50,119),y=r(-12,39)
 for(let i=0;i<19;i++){let k=i%2?1:-1;add(row+i,X-i*3.93+r(-1.3,1.3),y-i*.46+k*r(.4,2.4),Z-i*1.43*k,r(.58,1.19),r(.92,1.24),row*2.7+.23*i,.035*row-.12)}
 }
 function update(x,t){
 for(let b of birds){
 let {g,phase,pace}=b,h=phase+t*pace
 let px=b.x+(b.near?3.2*t:(x*.946+t*.73))
 if(b.near&&b.x>25)px=b.x+sin(t*.4+phase)*7
 let vis=px>x-(b.near?25:73)&&px<x+(b.near?52:152)
 if(g)g.visible=vis
 if(!vis)continue
 let py=b.y+1.23*sin(.86*h)+.21*sin(h*2.11),pz=b.z+1.52*cos(.57*h+.36)
 let stroke=.16+.64*sin(1.63*h)+.085*sin(3.26*h+.65)
 if(!g){formations.add(px,py,pz,.194*sin(h*.53),b.yaw+.1*cos(h*.24),.076*cos(h),b.size,stroke);continue}
 g.position.set(px,py,Math.min(pz,-4.76-b.size*3.69))
 g.rotation.set(.194*sin(h*.53),b.yaw+.1*cos(h*.24),.076*cos(h),'YZX')
 g.children[1].rotation.x=stroke;g.children[2].rotation.x=-stroke
 }
 formations.flush()}
 return update
}
function rng(a,b){return r(a,b)}

