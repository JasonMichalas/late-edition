import {T,pi,tau,sin,cos,abs,clamp,sat,mix,fade,V,mat,group,mesh,box,oval,drum,rod,thread,tri,quad,bake,contact,stock,ink,paper,brass,dark,teal,verm,blue,sheet,cottonN,news,fold,noise,paint,imprint,text,pane} from './workshop.js'
import {deck,exposures} from './route.js'
// Three live exposures of the body and carried items. Printed at a second camera on a separate layer.
// The exposure buffers stay on the GPU. They never enter storage or leave the machine.
export function pictures(world,renderer,actor){
 const g=group(world),s=group(g),cards=[]
 const lens=new T.OrthographicCamera(-1.045,1.045,1.045,-1.045,.02,8)
 lens.layers.set(6);actor.traverse(o=>o.layers.enable(6))
 const emulsion=new T.ShaderMaterial({
 vertexShader:`varying vec3 n;
 void main(){n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec3 n;
 void main(){
 vec3 N=normalize(n);float b=max(0.,dot(N,normalize(vec3(1.,1.,.04))));
 float edge=pow(1.-clamp(N.z,0.,1.),2.);
 float tint=.21*smoothstep(.35,.52,b)+.28*smoothstep(.84,.9,b)+.12*edge;
 gl_FragColor=vec4(mix(vec3(.017,.027,.049),vec3(.785,.407,.22),tint),1.);
 }`
 })
 const side=imprint(768,158,(g,w,h)=>{
 g.fillStyle='#A02A1E';g.fillRect(6,5,w-12,h-10)
 text(g,'PHOTO   DESK',385,119,114,'#fff2d6',706)
 })
 for(let xx of [1.737,9.259]){
 box(s,teal,xx,.974,-2.36,.129,3.98,.129,.013)
 box(s,ink,xx,-.046,-1.381,.281,.126,2.1)
 box(s,brass,xx,2.88,-2.36,.177,.09,.16)
 oval(s,brass,xx,3.037,-2.36,.085,.134,.093)
 }
 for(let z of [-2.38,-2.33])thread(s,ink,[V(1.73,2.881,z),V(5.47,2.66,z),V(9.27,2.881,z)],.016,6)
 box(s,teal,1.76,-.304,-1.718,2.1,.122,2.476,.023)
 box(s,ink,1.76,-.406,-1.718,2.144,.079,2.552)
 box(s,brass,1.76,-.314,-2.962,2.12,.019,.016)
 for(let x of [1,2.55]){
 rod(s,ink,V(x,-.391,-2.823),V(x,-1.32,-1.009),.043,.061)
 rod(s,brass,V(x,-.36,-1.886),V(x,-.794,-1.98),.017)
 }
 const kiosk=group(g,1.76,.49,-2.255)
 box(kiosk,teal,0,.444,-.26,1.661,2.433,1.01,.058)
 box(kiosk,brass,0,.454,.256,1.486,2.213,.05)
 box(kiosk,ink,0,.465,.281,1.374,2.112,.031)
 pane(kiosk,side,0,1.265,.307,1.334,.296)
 for(let [i,m] of [teal,brass,ink,brass,dark].entries())rod(kiosk,m,V(0,.638,.298+i*.074),V(0,.638,.379+i*.074),.428-.043*i,.432-.043*i,40)
 oval(kiosk,mat(0x162333,.18,.48),0,.638,.676,.234,.046,.225).rotation.x=pi*.5
 oval(kiosk,paper,-.086,.764,.711,.048,.042,.016)
 box(kiosk,brass,0,-.013,.318,1.198,.161,.106,.023)
 box(kiosk,dark,0,-.014,.378,1.094,.088,.012)
 box(kiosk,news[3],0,-.183,.482,.724,.434,.02).rotation.x=-.59
 for(let x of [-.619,.619])for(let y of [.123,1.48,-.463])oval(kiosk,brass,x,y,.319,.025,.025,.029)
 bake(s);bake(kiosk)
 for(let i=0;i<3;i++){
 const plate=new T.WebGLRenderTarget(512,512,{samples:4,generateMipmaps:true,minFilter:T.LinearMipMapLinearFilter})
 const px=3.785+1.995*i,height=2.68+(i===0?.046:i===2?.077:0)
 const card=group(g,px,height,-2.23)
 const sleeve=group(card,0,0,0)
 box(sleeve,ink,0,-1.163,-.017,1.917,2.294,.014)
 box(sleeve,paper,0,-1.15,.011,1.891,2.27,.022)
 box(sleeve,brass,0,-.058,.083,.086,.334,.073,.013).rotation.z=.227
 oval(sleeve,dark,.002,-.059,.121,.025,.023,.019)
 const foot=imprint(512,82,(g,w,h)=>{
 text(g,'0'+(i+1),8,68,67,'#98251a',84,'Georgia','left')
 text(g,'THE  MORNING  FLIGHT',491,56,30,'#20313a',376,'Georgia','right')
 g.fillStyle='#3a2a19';g.fillRect(103,14,386,2);g.fillRect(103,68,386,2)
 })
 pane(sleeve,foot,0,-2.085,.024,1.777,.263)
 let m=mat(0xffffff,.935,0,{map:plate.texture})
 pane(sleeve,m,0,-1.015,.026,1.731,1.731)
 bake(sleeve)
 cards.push({plate,card,when:-1,offset:i})
 }
 const clear=new T.Color(),field=new T.Color(0xe4c89d)
 function expose(c,q){
 const prev=renderer.getRenderTarget(),prior=world.overrideMaterial,auto=renderer.shadowMap.autoUpdate
 renderer.getClearColor(clear);const a=renderer.getClearAlpha(),bg=world.background
 renderer.shadowMap.autoUpdate=false
 world.overrideMaterial=emulsion;world.background=null;renderer.setClearColor(field,1)
 renderer.setRenderTarget(c.plate)
 const orbit=[-.276,.024,.522][c.offset]
 lens.position.set(q.x+3.8*sin(orbit),q.y+.804,3.8*cos(orbit));lens.lookAt(q.x,q.y+.804,0)
 renderer.render(world,lens)
 renderer.setRenderTarget(prev);renderer.setClearColor(clear,a)
 renderer.shadowMap.autoUpdate=auto;world.overrideMaterial=prior;world.background=bg
 }
 function run(q){
 if(q.x<187.81){for(let c of cards)c.when=-1}
 g.visible=q.x>162&&q.x<222
 if(!g.visible)return
 let d=deck(10,q.age)
 g.position.set(d.x,d.y,0);g.rotation.z=d.angle
 for(let c of cards){
 if(q.x>=exposures[c.offset]&&c.when<0&&q.x<203){expose(c,q);c.when=q.age}
 let dt=q.age-c.when
 c.card.visible=c.when>=0
 c.card.rotation.x=-1.482*(1-fade(0,.332,dt))-.237*sin(dt*12.44)*Math.exp(-dt*2.7)+.096*sin(4*q.age+c.offset*1.401)
 c.card.rotation.z=.052*sin(q.age*3+c.offset*3.85)
 c.card.scale.y=.035+.965*fade(0,.242,dt)
 }
 }
 run.warm=q=>{for(let c of cards){expose(c,q);c.when=-1;c.card.visible=true}}
 return run
}
