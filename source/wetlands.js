import {T,V,sin,cos,pi,tau,abs,seeded,clamp,sat,fade,mat,group,mesh,bake,noise,rod,box,oval} from './workshop.js'
// Long intertwined rice terraces under the flight path. Neighbouring berms
// share the same warped coordinates so overlapping ovals cannot break the water.
const bend=(x,z)=>[x+4.78*sin(.086*z+.034*x)+1.4*cos(.173*x-.19*z),z+2.67*sin(.096*x+.047*z)+.71*sin(.219*x-.092*z)]
const h=(x,z)=>-20.32+.672*sin(.056*x-.061*z)+.275*cos(.117*x+.213*z)
const scale=[.084,.111,.193,.275,.522,.614,.891]
const palette=[0x5d752f,0x96643b,0x687736,0x3f582b,0x668045,0x7d803b,0x929340].map(k=>new T.Color(k))
const mud=new T.MeshStandardMaterial({roughness:.868,side:T.DoubleSide,vertexColors:true})
const pine=mat(0x263e2b,.783),tips=mat(0x495c2c,.864),reed=mat(0x9b9241,.91)
function ridge(p,rand,side,other,len,across=false){
 let points=[],tones=[],idx=[],N=Math.ceil(len*.72)
 const rows=[[-.597,-2.433,0],[-.441,-.077,0],[-.269,.093,1],[-.183,.161,3],[.063,.192,5],[.263,.113,2],[.426,.036,2],[.534,-2.117,3]]
 for(let i=0;i<=N;i++){
 let u=len*i/N,w=.692+.24*sin(u*.931)+.28*noise(.327*u,other)
 let [x,z]=across?[side,other+u]:[side+u,other],height=h(x,z)
 for(let j=0;j<rows.length;j++){
 let [off,y,k]=rows[j],b=off*w*(across?.67:1.074)
 let [a,c]=bend(x+(across?b:0),z+(across?0:b))
 points.push(a,height+y+.017*sin(i*3.18+j*.22),c)
 const e=palette[k].clone().multiplyScalar(.534+.865*noise(x*.196,z*.19))
 tones.push(e.r,e.g,e.b)
 if(j&&i){
 let t=i*rows.length+j;idx.push(t-1,t,t-rows.length,t-1,t-rows.length,t-rows.length-1)
 }
 }
 let [a,c]=bend(x,z)
 if(rand()<.21){
 let height2=rand(.242,.74)
 for(let k=0;k<4;k++){
 let w=rand(.025,.107),offset=rand(-.19,.224),y=height+rand(.172,.362)
 let t=points.length/3,lean=rand(-.17,.142)
 points.push(a+offset,y,c-w,a+offset+w,y,c+w,a+offset+w-.039+lean,y+height2,c+.21)
 for(let q=0;q<3;q++){let e=palette[k%2?6:5];tones.push(e.r,e.g,e.b)}
 idx.push(t,t+1,t+2)
 }
 }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(points,3))
 g.setAttribute('color',new T.Float32BufferAttribute(tones,3));g.setIndex(idx);g.computeVertexNormals()
 mesh(p,g,mud,0,0,0,false)
}
export function delta(scene,base){
 let rand=seeded(91212)
 let water=new T.PlaneGeometry(635,159,236,48),pos=water.attributes.position
 for(let i=0;i<pos.count;i++){
 let x=pos.getX(i)+180,z=-pos.getY(i)-43,[a,b]=bend(x,z)
 pos.setXYZ(i,a,h(x,z)-.207,b)
 }
 water.computeVertexNormals()
 mesh(scene,water,base,0,0,0,false)
 let clump1=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),pine,1512),clump2=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),tips,1512)
 let index=0,helper=new T.Object3D()
 scene.add(clump1,clump2)
 for(let range=0;range<6;range++){
 const g=group(scene)
 let offset=-72+range*94
 for(let i=0;i<13;i++){
 let a=offset,z=7-5.67*i
 ridge(g,rand,a,z,94)
 for(let x=a+rand(1,9);x<a+94;x+=rand(10.21,26.3)){
 ridge(g,rand,x,z-5.67,5.67,true)
 if(rand()>.263)continue
 for(let k=0;k<rand(2,7);k++){
 let xx=x+.827*k,[u,v]=bend(xx,z)
 let height=rand(.827,2.1),sz=rand(.42,.91)
 helper.rotation.set(.053*rand(-1,1),rand(-3,3),rand(-.11,.12))
 helper.scale.set(sz,height*.87,sz)
 helper.position.set(u,h(xx,z)+height*.76,v)
 helper.updateMatrix();clump1.setMatrixAt(index,helper.matrix)
 helper.scale.set(sz*.813,height*.542,sz*.82)
 helper.position.y+=height*.58;helper.position.x+=.116;helper.updateMatrix();clump2.setMatrixAt(index++,helper.matrix)
 }
 }
 }
 bake(g);g.traverse(o=>{o.castShadow=o.receiveShadow=false})
 }
 for(let o of [clump1,clump2]){o.count=index;o.computeBoundingSphere()}
}

