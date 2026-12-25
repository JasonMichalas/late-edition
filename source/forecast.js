import {T,V,pi,sin,cos,tau,abs,seeded,clamp,sat,fade,mat,group,mesh,pane,box,oval,drum,rod,thread,tri,quad,bake,ink,paper,brass,dark,teal,verm,blue,sheet,cottonN,news,fold,imprint,text} from './workshop.js'
import {deck,panels,at} from './route.js'
import {Reflector} from 'three/examples/jsm/objects/Reflector.js'
import {rainInk} from './presswork.js'
const shader={
 name:'Rainwater in the weather page',
 uniforms:{...Reflector.ReflectorShader.uniforms,ink:{value:null},clock:{value:0},gust:{value:0},strokes:{value:Array.from({length:5},()=>new T.Vector3(-56,0,9))},span:{value:15}},
 vertexShader:`
 uniform mat4 textureMatrix;
 varying vec4 projected;
 varying vec3 wp;
 varying vec2 paper;
 varying vec3 worldN;
 void main(){
 projected=textureMatrix*vec4(position,1.);
 wp=(modelMatrix*vec4(position,1.)).xyz;
 paper=uv;
 worldN=normalize(mat3(modelMatrix)*normal);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,
 fragmentShader:`
 uniform sampler2D ink,tDiffuse;
 uniform float clock,gust,span;
 uniform vec3 strokes[5];
 varying vec4 projected;
 varying vec3 wp;
 varying vec3 worldN;
 varying vec2 paper;
 float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));a+=dot(a,a.yxz+33.33);return fract((a.x+a.y)*a.z);}
 vec2 drops(vec2 pos){
 vec2 cell=floor(pos),p=fract(pos)-.5;
 float h=hash(cell),age=fract(h+clock*(.66+.28*hash(cell.yx)));
 p-=vec2(h-.5,hash(cell+7.)-.5)*.49;
 float d=length(p);
 float a=age*.347-d;
 return p/(d+.012)*(exp(-abs(a)*24.)*cos(a*91.))*(1.-age)*smoothstep(0.,.093,age);
 }
 vec2 glitter(vec2 p){
 return vec2(sin(p.y*8.46+clock*2.7+sin(7.*p.x-clock)),cos(p.x*11.+clock*2.4+sin(3.2*p.y+clock)));
 }
 void main(){
 vec2 V=wp.xz;
 vec3 viewer=normalize(cameraPosition-wp);
 float shore=smoothstep(.0,.046,min(paper.y,1.-paper.y));
 vec2 slope=.014*glitter(V)+.0065*glitter(V.yx*2.31);
 slope+=.128*drops(V*vec2(1.43,1.71))+.079*drops(V.yx*2.11-1.);
 float foam=0.;
 for(int i=0;i<5;i++){
 vec3 foot=strokes[i];float t=foot.z;
 vec2 p=V-foot.xy;float radius=length(p),edge=radius-.914*t;
 float amp=smoothstep(0.,.08,t)*(1.-smoothstep(.19,.729,t));
 slope+=p/(radius+.028)*cos(51.*edge)*exp(-9.*abs(edge))*.217*amp;
 foam+=amp*exp(-abs(edge)*17.)*.45;
 }
 vec3 n=normalize(worldN+vec3(slope.x,.0,slope.y));
 float f=.052+.921*pow(1.-clamp(dot(viewer,n),0.,1.),4.38);
 vec2 p=clamp(projected.xy/projected.w+vec2(slope.x*.047,slope.y*.233),.002,.998);
 vec3 refl=texture2D(tDiffuse,p).rgb;
 // The dry text continues under the clear film of water.
 vec2 printUV=vec2(paper.x*ceil(span/4.7),paper.y*.792+.048);
 printUV+=slope*.074;
 vec3 base=texture2D(ink,printUV).rgb;
 vec2 cell=V*2.+.19*glitter(V*.58);
 float threads=abs(sin(cell.x*3.1+sin(cell.y*4.8-clock*.82))+sin(cell.y*3.6+cos(cell.x*3.+clock*.98)));
 float caustics=1.-smoothstep(.0,.286,threads);
 float light=pow(max(0.,dot(n,normalize(viewer+normalize(vec3(.86,.43,-.44))))),161.);
 vec3 water=base*vec3(.27,.613,.68)*(.88+.301*caustics+.066*glitter(V).x);
 vec3 c=mix(water,refl,.285+f*.711);
 c+=vec3(.71,.893,.967)*foam+vec3(3.66,2.38,1.07)*light;
 c+=vec3(.027,.059,.074);
 c*=.713+.287*shore;
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`
}
const zinc=mat(0x69787b,.412,.693),metal=mat(0x2d4648,.447,.72),stone=mat(0x8b7045,.48,.41)
export function forecast(scene,ultra=false){
 let wet=[7,8].map(i=>{
 const ref=new Reflector(new T.PlaneGeometry(panels[i].len,2.81),{clipBias:.0016,textureWidth:ultra?1920:768,textureHeight:ultra?1080:432,multisample:0,shader})
 let g=group(scene),edges=group(g),l=panels[i].len
 g.add(ref);ref.rotation.x=-pi/2;ref.position.set(l/2,.012,-.41)
 let u=ref.material.uniforms
 u.ink.value=rainInk;u.span.value=l
 for(let s of [-1,1]){
 let z=-.41+s*1.423
 box(edges,metal,l/2,.033,z,l,.125,.082)
 box(edges,zinc,l/2,.099,z,l,.012,.097)
 for(let n=0;n<16;n++){
 let x=l*(n+.5)/16
 box(edges,stone,x,.048,z,.097,.147,.152)
 box(edges,zinc,x,.131,z,.07,.019,.058)
 }
 }
 bake(edges)
 return {ref,g,u,i}
 })
 for(let item of wet){
 const raw=item.ref.onBeforeRender
 item.ref.onBeforeRender=(renderer,scene,cam,...rest)=>{
 for(let other of wet)if(other!==item)other.ref.visible=false
 raw.call(item.ref,renderer,scene,cam,...rest)
 for(let other of wet)if(other!==item)other.ref.visible=true
 }
 }
 // Falling drops around camera, concentrated under the cloud banks.
 const r=seeded(572),cnt=1162,points=new Float32Array(cnt*6)
 let g=new T.BufferGeometry(),lines=new T.LineSegments(g,new T.LineBasicMaterial({color:0xc2e9ff,transparent:true,opacity:.225,depthWrite:false}))
 g.setAttribute('position',new T.BufferAttribute(points,3))
 lines.frustumCulled=false;scene.add(lines)
 let seeds=Array.from({length:cnt},()=>[r(126,171),r(-14,1.8),r(.56,1.46),r(0,7.44)])
 let cloud=new T.InstancedMesh(new T.SphereGeometry(1,6,5),mat(0xbde1e0,.076,.073,{emissive:0x9cadbe,emissiveIntensity:.273}),180)
 cloud.frustumCulled=false;scene.add(cloud)
 let dot=new T.Object3D()
 let hits=[]
 return q=>{
 let active=q.x>113&&q.x<176
 lines.visible=cloud.visible=active
 hits.length=0
 if(active){
 for(let j=q.log.length-1;j>=0&&hits.length<5;j--){
 let [ms,name,idx,u,side,spd]=q.log[j]
 if(1000*q.t-ms>740)break
 if(idx!==7&&idx!==8)continue
 if(name==='shoe'||name==='plant'||name==='skid'){
 let age=q.t-ms*.001
 let p=deck(idx,q.age)
 hits.push([p.x+u*p.c,side*.1,age,name==='plant'?39:18,idx])
 if(name==='skid'&&age>.124){
 for(let j=0;j<3;j++){
 let elapsed=age-.118*(j+1)
 if(elapsed>0&&elapsed<.41)hits.push([p.x+u*p.c+spd*.118*(j+1)+.406,-side*.1,elapsed,14,idx])
 }
 }
 }
 }
 let count=0
 for(let [x,z,age,seeds,id] of hits)for(let k=0;k<seeds;k++){
 let t=age-k*.001,w=.0097+.006*sin(91*k),dy=t*(2.237+1.153*cos(k*8.17))-8.91*t*t
 if(t<0||dy<0||count>=180)continue
 let dd=deck(id,q.age)
 dot.position.set(x+t*(2.*sin(k*.54)+1.62),at(dd,x)+dy+.027,z+2.35*t*cos(k*3.45));dot.scale.set(w,w*1.85,w)
 dot.updateMatrix();cloud.setMatrixAt(count++,dot.matrix)
 }
 cloud.count=count;cloud.instanceMatrix.needsUpdate=true
 for(let k=0;k<cnt;k++){
 let [x,z,a,offset]=seeds[k],y=7.39-((q.age*a*8.61+offset)%7.56),u=k*6,xx=x+y*.178
 points[u]=xx;points[u+1]=y;points[u+2]=z
 points[u+3]=xx+.028*a;points[u+4]=y+.179*a;points[u+5]=z
 }
 g.attributes.position.needsUpdate=true
 }
 for(let {ref,g,u,i} of wet){
 let d=deck(i,q.age)
 g.visible=active&&q.x>d.x-13&&q.x<d.end+6
 if(!g.visible)continue
 g.position.set(d.x,d.y,0);g.rotation.z=d.angle
 u.clock.value=q.age
 for(let k=0;k<5;k++)u.strokes.value[k].set(...(hits[k]||[-565,0,10]))
 }
 }
}
