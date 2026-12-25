import {T,pi,tau,sin,cos,abs,clamp,sat,mix,smooth,fade,V,seeded,mat,group,mesh,box,oval,drum,rod,thread,tri,quad,bake,contact,stock,ink,paper,brass,dark,teal,verm,blue,sheet,cottonN,news,fold,noise,paint,imprint,text,pane} from './workshop.js'
import {cafe} from './cafe.js'
// Diegetic callback. The image printed by the press is sampled from this attempt.
const black='#272628',red='#a2251b',field='#f2e7cb'
function heading(g,src,q){
 let rng=seeded(211),win=q.done
 g.fillStyle=field;g.fillRect(0,0,1480,976)
 g.fillStyle=black;g.fillRect(38,42,1404,5);g.fillRect(38,93,1404,3);g.fillRect(38,105,1404,1)
 text(g,'THE MORNING FLIGHT',44,82,39,black,572,'Georgia','left')
 text(g,'Nº   '+String(q.losses+1).padStart(2,'0')+'      /      THE CITY DESK',1429,81,27,black,530,'Georgia','right')
 text(g,win?'CITY SAVED':q.crushed==='INK'?'LOST IN INK':q.crushed==='TYPE'?'OUT OF TYPE':'STOP PRESS',740,295,205,black,1397)
 g.fillStyle=black;g.fillRect(38,324,1404,9)
 g.fillStyle=black;g.fillRect(40,361,981,554)
 let a=win?'IN TIME':'UPDATE'
 text(g,a,1244,447,76,red,362)
 g.fillStyle=black;g.fillRect(1055,472,378,4)
 let l=win?q.winT.toFixed(2)+' s':'NO.  '+String(q.losses).padStart(2,'0')
 text(g,l,1246,563,91,black,359)
 text(g,win?(q.losses?q.losses+(q.losses===1?'  REPRINT':'  REPRINTS'):'CLEAN EDITION'):'REPRINT',1248,613,35,black,362,'Arial')
 if(win){
 g.fillRect(1055,648,378,3)
 text(g,q.winglets.length+'   '+(q.winglets.length===1?'FLEDGLING':'FLEDGLINGS'),1244,702,38,red,341,'Georgia')
 g.fillRect(1055,728,378,2)
 let lines=['The last word arrived','with seconds to spare.','At dawn the city flew.']
 for(let [n,line] of lines.entries())text(g,line,1244,788+50*n,38,black,349,'Georgia')
 if(!q.losses){g.strokeStyle='#bd771d';g.lineWidth=11;g.beginPath();g.moveTo(1328,245);g.lineTo(1362,268);g.lineTo(1450,155);g.stroke()}
 }else
 for(let j=0;j<13;j++){
 let y=649+j*19
 for(let k=0;k<369;){
 let len=rng(14,79);g.fillStyle='#474134';g.fillRect(1055+k,y,Math.min(369-k,len),rng(4,8));k+=len+rng(5,16)}
 }
 g.fillStyle=black;g.fillRect(38,935,1404,4)
 for(let i=0;i<1450;i++){
 g.fillStyle=i%2?'#ffffff24':'#72321c11';g.fillRect(rng(0,1480),rng(0,976),rng(1,4),1.2)}
}
function proofStamp(){
 const tex=paint(864,228,(g,w,h)=>{
 g.strokeStyle=red;g.lineWidth=19;g.strokeRect(12,13,w-24,h-26)
 g.lineWidth=5;g.strokeRect(31,32,w-62,h-64)
 g.shadowColor='#eed8ac';g.shadowBlur=6
 text(g,'REPRINT',432,173,167,red,776,'Arial')
 g.globalCompositeOperation='destination-out'
 let r=seeded(821)
 for(let i=0;i<2228;i++){g.fillStyle='#0009';g.fillRect(r(0,w),r(0,h),r(.7,4.1),r(.4,2.4))}
 })
 return new T.MeshBasicMaterial({map:tex,transparent:true,opacity:.955,depthWrite:false,toneMapped:false})
}
export function newspaper(renderer,source,environment){
 const scene=new T.Scene(),lens=new T.PerspectiveCamera(36,16/9,.13,25),paper=group(scene)
 lens.position.set(0,0,3.54)
 const map=paint(1480,976,()=>{}),geo=new T.PlaneGeometry(2.757,1.816,53,28),orig=geo.attributes.position.clone()
 const m=mat(0xffffff,.782,0,{map,side:T.DoubleSide,normalMap:cottonN,normalScale:new T.Vector2(.112,.112)})
 const page=mesh(paper,geo,m,0,0,0,false)
 let shadow=contact(paper,0,-.074,-.251,4.475,2.81,.87);shadow.rotation.x=0;shadow.renderOrder=-2
 let seal=mesh(paper,new T.PlaneGeometry(1.43,.373),proofStamp(),-.071,-.203,.05,false)
 seal.rotation.z=.192;seal.renderOrder=3
 let lamp=new T.DirectionalLight(0xffebce,2.62);lamp.position.set(-2.01,2.26,4.14);scene.add(lamp,new T.AmbientLight(0xd0e2f5,1.2))
 const finalScene=new T.Scene(),desk=cafe(finalScene,environment),mixAmount={value:1}
 const grab={value:null},scale={value:new T.Vector2(1,1)}
 function prep(){
  if(grab.value&&grab.value.image.width===source.width&&grab.value.image.height===source.height)return
  grab.value?.dispose()
  const t=new T.FramebufferTexture(source.width,source.height)
  t.minFilter=t.magFilter=T.LinearFilter
  grab.value=t
  const ar=source.width/source.height/(969/542)
  scale.value.set(Math.min(.771/ar,1),Math.min(.771,ar))
  renderer.initTexture(t)
 }
 prep()
 m.onBeforeCompile=shader=>{
 shader.uniforms.mixAmount=mixAmount;shader.uniforms.reprintPhoto=grab;shader.uniforms.reprintCrop=scale
 shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
 #include <opaque_fragment>
 `).replace('#include <colorspace_fragment>',`
 #include <colorspace_fragment>
 vec2 pageCoord=vMapUv*vec2(1480.,976.);
 vec2 fullPhoto=(pageCoord-vec2(46.,67.))/vec2(969.,542.);
 if(mixAmount<1.&&all(greaterThan(fullPhoto,vec2(0.))) && all(lessThan(fullPhoto,vec2(1.)))){
   vec2 centre=max(.5*reprintCrop,vec2(min(.405,1.-.5*reprintCrop.x),.487));
   vec2 registered=mix(fullPhoto,(fullPhoto-.5)*reprintCrop+centre,mixAmount);
   gl_FragColor.rgb=mix(texture2D(reprintPhoto,registered).rgb,gl_FragColor.rgb,smoothstep(.0,.56,mixAmount));
 }
 `)
 shader.fragmentShader='uniform float mixAmount;uniform sampler2D reprintPhoto;uniform vec2 reprintCrop;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
 #include <map_fragment>
 vec2 paperUV=vMapUv*vec2(1480.,976.);
 vec2 uvPhoto=(paperUV-vec2(46.,67.))/vec2(969.,542.);
 if(all(greaterThan(uvPhoto,vec2(0.))) && all(lessThan(uvPhoto,vec2(1.)))){
 vec2 offset=vec2(min(.405,1.-.5*reprintCrop.x),.487);
 offset=max(.5*reprintCrop,offset);
 vec2 p=mix(uvPhoto,(uvPhoto-.5)*reprintCrop+offset,mixAmount);
 vec3 frame=texture2D(reprintPhoto,p).rgb;
 float luma=dot(frame,vec3(.29,.59,.12));
 float lines=sin(.849*(paperUV.x+paperUV.y))*sin(.849*(paperUV.x-paperUV.y));
 float art=clamp((luma-.064)*1.145+.063*lines,0.,1.);
 diffuseColor.rgb=pow(mix(frame*vec3(.891,.96,1.05),mix(vec3(.12,.15,.17),vec3(.912,.84,.71),art),mixAmount),vec3(2.2));
 }
 `)
 }
 let last=-1,won=false
 function render(q){
 if(q.done){
 let t=q.t-q.winT
 if(!won){
 prep();renderer.copyFramebufferToTexture(grab.value)
 heading(map.image.getContext('2d'),source,q)
 map.needsUpdate=true
 finalScene.add(paper);shadow.visible=false;seal.visible=false
 won=true;last=-1
 }
 if(t<.001)return
 mixAmount.value=fade(.027,.669,t)
 lens.aspect=source.width/source.height;lens.updateProjectionMatrix()
 paper.scale.setScalar(1)
 desk.pose(t,q,lens,paper)
 let a=geo.attributes.position
 for(let i=0;i<a.count;i++){
 let x=orig.getX(i),y=orig.getY(i)
 let crease=fade(0,.993,t)*(.014*abs(x)+.0065*abs(y)+.0061*sin(y*5.4+x*4)+.0034*sin(y*8-x*7)-.005*fade(.086,.004,abs(x)))
 let curl=fade(.74,1.391,x)*(.093*fade(0,1.28,t)+.536*sin(pi*fade(.046,1.348,t)))+.058*fade(1,1.36,-x)*fade(0,1.05,t)
 a.setXYZ(i,x-curl*.297,y+.039*curl,crease+curl)
 }
 a.needsUpdate=true;geo.computeVertexNormals()
 renderer.render(finalScene,lens)
 return
 }
 if(won){scene.add(paper);shadow.visible=true;won=false;lens.position.set(0,0,3.54);lens.rotation.set(0,0,0);mixAmount.value=1}
 
 if(!q.dead){last=-1;return}
 let t=1.54-q.dead
 if(last!==q.losses){
 prep();renderer.copyFramebufferToTexture(grab.value)
 heading(map.image.getContext('2d'),source,q)
 map.needsUpdate=true;last=q.losses
 }
 if(t<.112)return
 let arrive=fade(.091,.437,t),depart=fade(1.151,1.525,t),stamp=fade(.451,.55,t)
 let press=sin(pi*fade(.507,.649,t))
 lens.aspect=source.width/source.height;lens.updateProjectionMatrix()
 const turn=fade(.899,1.117,t)*(1-fade(1.17,1.43,t))
 const frame=Math.min(1,.74*lens.aspect)*(.68+.32*arrive-.036*press+.075*t+.29*depart)
 paper.scale.setScalar(mix(frame,Math.max(1.563,.99*lens.aspect),turn))
 paper.rotation.set(.462*(1-arrive)+.038*sin(t*4.74)+.467*depart,.394*(1-arrive)-.931*depart,.117*(1-arrive)-.037-.726*depart,'ZYX')
 paper.position.set(.109-.122*t-Math.max(3.91,2.38*lens.aspect)*depart,2.79*(1-arrive)-.036*press-.266*depart,.041-.056*press+.143*depart+.032*turn)
 let a=geo.attributes.position
 for(let i=0;i<a.count;i++){
 let x=orig.getX(i),y=orig.getY(i),curl=fade(.43,1.42,x)*(.066+depart*.673+.592*(1-arrive))
 a.setXYZ(i,x-curl*.37,y+.011*sin(x*3.1+y),curl+.0157*sin(y*5+x)+.0065*cos(x*5))
 }
 a.needsUpdate=true;geo.computeVertexNormals()
 seal.visible=t>.454;seal.material.opacity=stamp*.97;seal.scale.setScalar(1+1.23*(1-stamp))
 renderer.autoClear=false;renderer.clearDepth();renderer.render(scene,lens);renderer.autoClear=true
 }
 render.printed=()=>won
 render.warm=()=>{
 const orig=renderer.getViewport(new T.Vector4())
 renderer.setViewport(0,0,48,27)
 seal.visible=true;renderer.render(scene,lens)
 finalScene.add(paper);desk.pose(3.21,{winglets:[1,2,3]},lens,paper)
 renderer.render(finalScene,lens);scene.add(paper)
 lens.position.set(0,0,3.54);lens.rotation.set(0,0,0)
 renderer.setViewport(orig)
 }
 return render
}
