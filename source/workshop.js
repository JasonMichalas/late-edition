import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
export {T}
export const pi=Math.PI,tau=2*pi,sin=Math.sin,cos=Math.cos,abs=Math.abs,clamp=(x,l,h)=>Math.max(l,Math.min(x,h)),sat=t=>clamp(t,0,1),mix=(a,b,t)=>a+(b-a)*t,smooth=t=>sat(t)**2*(3-2*sat(t)),fade=(a,b,t)=>smooth((t-a)/(b-a)),bump=(x,a,b,d=1)=>fade(a-d,a,x)*(1-fade(b,b+d,x)),V=(...x)=>new T.Vector3(...x)
export function seeded(seed){return (a=0,b=1)=>a+(b-a)*(seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296}
export function paint(w,h,fn,raw=false){
 const e=document.createElement('canvas');e.width=w;e.height=h
 const g=e.getContext('2d',{willReadFrequently:true});fn(g,w,h)
 const map=new T.CanvasTexture(e)
 if(!raw)map.colorSpace=T.SRGBColorSpace
 map.wrapS=map.wrapT=T.RepeatWrapping;map.anisotropy=8
 return map
}
export function noise(x,y,k=1024){
 let i=Math.floor(x),j=Math.floor(y),u=smooth(x-i),v=smooth(y-j)
 let hash=(a,b)=>{let h=Math.imul(a&(k-1),374761393)+Math.imul(b&(k-1),668265263);h=Math.imul(h^h>>>13,1274126177);return ((h^h>>>16)>>>0)/4294967295}
 return mix(mix(hash(i,j),hash(i+1,j),u),mix(hash(i,j+1),hash(i+1,j+1),u),v)
}
export const mat=(color,r=.7,metalness=0,props={})=>new T.MeshStandardMaterial({color,roughness:r,metalness,...props})
export const group=(p,x=0,y=0,z=0)=>{let o=new T.Group();p?.add(o);o.position.set(x,y,z);return o}
export function mesh(p,g,m,x=0,y=0,z=0,shadows=true){let o=new T.Mesh(g,m);p.add(o);o.position.set(x,y,z);o.castShadow=o.receiveShadow=shadows;return o}
const cub=new T.BoxGeometry(1,1,1),sphere=new T.SphereGeometry(1,18,14),plane=new T.PlaneGeometry(1,1),cyl=new T.CylinderGeometry(1,1,1,18)
export function box(p,m,x,y,z,w,h,d,r=0){if(r>0)return mesh(p,new RoundedBoxGeometry(w,h,d,2,Math.min(r,w/2,h/2,d/2)),m,x,y,z)
 let o=mesh(p,cub,m,x,y,z);o.scale.set(w,h,d);return o}
export function oval(p,m,x,y,z,w,h,d){let o=mesh(p,sphere,m,x,y,z);o.scale.set(w,h,d);return o}
export function pane(p,m,x,y,z,w,h,ang=0){let o=mesh(p,plane,m,x,y,z);o.scale.set(w,h,1);o.rotation.x=ang;return o}
export function drum(p,m,x,y,z,r,h,segments=18){let o=mesh(p,segments===18?cyl:new T.CylinderGeometry(1,1,1,segments),m,x,y,z);o.scale.set(r,h,r);return o}
const up=V(0,1,0)
export function rod(p,m,a,b,r=.01,rr=r,n=8){
 let v=b.clone().sub(a);let o=mesh(p,new T.CylinderGeometry(rr,r,v.length(),n),m)
 o.position.lerpVectors(a,b,.5);o.quaternion.setFromUnitVectors(up,v.normalize());return o
}
export function thread(p,m,points,r=.01,n=4){return mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(points),Math.max(6,points.length*3),r,n,false),m)}
export function tri(p,m,a,b,c,uv=[0,0,1,0,1,1]){
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([...a,...b,...c],3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();return mesh(p,g,m)
}
export function quad(p,m,a,b,c,d,uv=[0,0,1,0,1,1,0,1]){
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([...a,...b,...c,...d],3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex([0,1,2,0,2,3]);g.computeVertexNormals();return mesh(p,g,m)
}
export function bake(p){
 let dict=new Map()
 for(const o of p.children.slice()){
 if(!o.isMesh||o.material.transparent||o.children.length||o.userData.dynamic)continue
 o.updateMatrix()
 let g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()
 g.applyMatrix4(o.matrix);g.clearGroups()
 if(!dict.has(o.material))dict.set(o.material,[])
 dict.get(o.material).push(g);p.remove(o)}
 for(let [m,gs] of dict){let g=mergeGeometries(gs,false);mesh(p,g,m);for(let old of gs)old.dispose()}
}
export const soft=paint(96,96,g=>{let b=g.createRadialGradient(48,48,1,48,48,48);for(let [pos,a] of [[0,1],[.3,.73],[.69,.2],[1,0]])b.addColorStop(pos,'rgba(255,255,255,'+a+')');g.fillStyle=b;g.fillRect(0,0,96,96)})
export function contact(p,x,y,z,w,d,a){
 let m=new T.MeshBasicMaterial({color:0x321f18,map:soft,transparent:true,opacity:a,depthWrite:false})
 let o=pane(p,m,x,y,z,w,d,-pi/2);o.castShadow=o.receiveShadow=false;o.renderOrder=1;return o
}
const r=seeded(709)
const fib=paint(512,512,(g,w,h)=>{
 g.fillStyle='#888';g.fillRect(0,0,w,h)
 for(let i=0;i<86000;i++){
 let x=r(-8,512),y=r(-6,512);g.strokeStyle=r()<.5?'rgba(26,16,6,.41)':'rgba(254,253,237,.45)'
 g.beginPath();g.moveTo(x,y);g.lineTo(x+r(-2,6),y+r(-2,2));g.lineWidth=r(.3,1.3);g.stroke()}
},true)
function shadeData(img,scale=.48){
 const a=img.image,g=a.getContext('2d'),w=a.width,h=a.height,src=g.getImageData(0,0,w,h).data
 return paint(w,h,ctx=>{
 let im=ctx.createImageData(w,h),data=im.data
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
 let i=(x+y*w)*4,dx=src[4*(y*w+((x+1)%w))]-src[4*(y*w+(x+w-1)%w)],dy=src[4*(((y+1)%h)*w+x)]-src[4*(((y+h-1)%h)*w+x)]
 data[i]=128-dx*scale;data[i+1]=128+dy*scale;data[i+2]=253;data[i+3]=255}
 ctx.putImageData(im,0,0)},true)
}
export const cottonN=shadeData(fib)
export function stock(col,map=null,gloss=.92,bump=.26){
 let m=mat(col,gloss,0,{map,roughnessMap:fib,normalMap:cottonN,normalScale:new T.Vector2(bump,bump),side:T.DoubleSide})
 m.onBeforeCompile=shader=>{
 shader.fragmentShader=shader.fragmentShader.replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor+.23,.23,.98);').replace('#include <opaque_fragment>',`
 float back=smoothstep(.04,.86,-dot(normal,normalize((viewMatrix*vec4(10.,9.,-7.,0.)).xyz)));
 float tissue=(.32+.68*texture2D(roughnessMap,vRoughnessMapUv).g);
 vec3 pass=diffuseColor.rgb;
 #ifdef USE_MAP
 pass*=.58+.42*texture2D(map,vec2(1.-vMapUv.x,vMapUv.y)).rgb;
 #endif
 outgoingLight+=back*tissue*pass*vec3(.38,.21,.091);
 #include <opaque_fragment>`)
 }
 return m
}
export const sheet=stock(0xffedc9),paper=stock(0xfff8de),fold=stock(0xdac597),ink=stock(0x162639),brass=mat(0xdb9f47,.37,.69),dark=mat(0x261d1e,.48,.06),teal=stock(0x1b5462),verm=stock(0xb72d1e),blue=stock(0x1c3e60)
export function imprint(w,h,make){return stock(0xfff7df,paint(w,h,(g,w,h)=>{g.fillStyle='#fff7e4';g.fillRect(0,0,w,h);make(g,w,h)}))}
export function text(g,title,x,y,size,color='#1e2732',max=900,family='Georgia',align='center'){
 g.textAlign=align;g.fillStyle=color;g.font='900 '+size+'px '+family;g.fillText(title,x,y,max)
}
function article(id){
 let r=seeded(id*66547+15)
 return imprint(1024,1024,(g,w,h)=>{
 let navy='#253343',carmine='#9e291c'
 text(g,['THE   MORNING   FLIGHT','LATE  EDITION','THE  CITY  POST','THE   WEATHER','MORNING  JOURNAL'][id],512,120,128,navy,958)
 g.fillStyle=navy;g.fillRect(34,141,958,8);g.fillRect(34,155,958,3)
 text(g,'FLIGHT   Nº  07       /       THE  DAILY  REPORT       /       MONDAY    •    SECOND  PRINTING',512,187,17,navy,955,'Arial')
 for(let j=0;j<5;j++){
 let l=37+193*j,k=200
 for(let i=0;i<63;i++){
 if(i%21===0){
 let title=['New skies','Over the bay','Crosswinds','On the wing','The market','The letter','New routes'][Math.floor(r(0,7))]
 text(g,title,l,k+21,28,i===0&&j===0?carmine:navy,168,'Georgia','left')
 k+=32
 }
 if(k>1006)break
 for(let x=0;x<160;){
 let len=r(9,43)
 g.fillStyle=r()<.51?'#5c5449':'#857561';g.fillRect(l+x,k,Math.min(len,171-x),r(2.4,5.2));x+=len+4}
 k+=11.6
 }
 g.fillStyle='#a79675';g.fillRect(l-9,213,1.2,775)
 }
 if(id%2===0){g.save();g.translate(659,605);g.rotate(-.16);g.strokeStyle=carmine;g.lineWidth=7;g.strokeRect(-152,-50,304,100);text(g,'EXPRESS',0,22,65,carmine,284,'Arial');g.restore()}
 for(let i=0;i<42000;i++){
 g.fillStyle=r()<.55?'#6740270c':'#fff8df18';g.fillRect(r(0,w),r(0,h),r(1,3),1)}
 })}
export const news=Array.from({length:5},(_,i)=>article(i))
