import {T,V,sat,mix,pi,tau,sin,cos,bump,mesh,group,fade,clamp,seeded} from './workshop.js'
// The shadow projection spans a fixed square about the moving point of interest.
// Lay its centre on whole light-space pixels. An independent translation along
// the sunlight direction leaves the light-space XY footprint unchanged.
export function keyLight(sun,sky,bounce){
 const D=V(10,9,-7),unit=D.clone().normalize(),right=V(0,1,0).cross(unit).normalize(),up=unit.clone().cross(right)
 const px=20/sun.shadow.mapSize.x,py=22/sun.shadow.mapSize.y
 const round=(n,k)=>Math.round(n/k)*k
 const morning=new T.Color(0xffdfae),monsoon=new T.Color(0xcfe8ff),dusk=new T.Color(0xffd5a1)
 const cool=new T.Color(0xc8ddf9),grey=new T.Color(0xc2ecff),amber=new T.Color(0xf7cb98)
 return (x,y,t)=>{
 let center=sun.target.position.set(x+1.44,y,-.6)
 let dx=center.dot(right),dy=center.dot(up)
 center.addScaledVector(right,round(dx,px)-dx).addScaledVector(up,round(dy,py)-dy)
 sun.position.copy(center).add(D)
 const rain=bump(x,131,164,14),evening=fade(259,360,x)
 sun.color.copy(morning).lerp(monsoon,rain*.877).lerp(dusk,evening)
 const cloud=.5+.5*cos(.217*x-t*.349)
 sun.intensity=4.476-.566*cloud-1.855*rain
 bounce.intensity=.84+.165*cloud+.114*rain
 sky.color.copy(cool).lerp(grey,rain*.593)
 sky.intensity=.911+.26*rain
 }
}
// Integrate the warm dust in the printing hall in object space. Its front
// plane is behind the actor. Paper in front of it and the wheels cast shadows.
export function skylight(p,l,startY=0){
 const clock={value:0},extent={value:V(l/2,4.777,1.016)}
 const fog=new T.ShaderMaterial({
 uniforms:{clock,extent},
 transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexShader:`
 varying vec3 pos;
 varying vec3 eye;
 void main(){
 pos=position;
 eye=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,
 fragmentShader:`
 uniform vec3 extent;
 uniform float clock;
 varying vec3 pos;
 varying vec3 eye;
 float windowBeam(vec3 p){
 float q=p.x+.925*p.y+.035*sin(p.z*1.257+clock*.82);
 float a=abs(mod(q+.222*p.z,5.448)-2.724);
 float mainLight=1.-smoothstep(.342,.932,a);
 float sliver=1.-smoothstep(.097,.315,abs(a-1.256));
 float filt=.71+.242*sin(q*2.39+clock*.527)+.051*sin(clock*1.709-2.147*p.z-q*17.);
 float motes=.847+.117*sin(dot(p,vec3(.991,-1.086,.683))+.749*clock)+.069*cos(2.701*p.z+1.128*p.y+clock);
 return (mainLight+.353*sliver)*motes*filt*smoothstep(-3.52,2.4,p.y);
 }
 void main(){
 vec3 d=normalize(pos-eye);
 vec3 depth=(sign(d)*extent-pos)/d;
 float travel=clamp(min(depth.x,min(depth.y,depth.z)),0.,6.);
 float density=0.;
 for(int i=0;i<8;i++){
 vec3 p=pos+d*travel*((float(i)+.5)/8.);
 density+=windowBeam(p);
 }
 float fog=1.-exp(-density*travel*.0139);
 gl_FragColor=vec4(1.,.736,.371,fog);
 }`
 })
 const g=group(p,l*.5,2.484+startY,-1.484)
 let air=mesh(g,new T.BoxGeometry(l,9.554,2.032),fog,0,0,0,false);air.renderOrder=3
 const rand=seeded(33),n=213,a=new Float32Array(n*3)
 for(let i=0;i<n;i++){
 let k=i*3;a[k]=rand(-l/2,l/2);a[k+1]=rand(-3.05,3.8);a[k+2]=rand(-.75,1.19)
 }
 const pts=new T.BufferGeometry();pts.setAttribute('position',new T.BufferAttribute(a,3))
 let shader=new T.ShaderMaterial({uniforms:{clock},transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexShader:`
 uniform float clock; varying float opacity;
 void main(){
 vec3 pos=position;
 pos.x+=sin(clock*1.3+2.35*pos.z)*.166;
 pos.y+=.237*sin(clock*1.75+pos.x);
 float gap=abs(mod(pos.x+.925*pos.y+.222*pos.z,5.448)-2.724);
 opacity=.622*(1.-smoothstep(.48,1.,gap));
 vec4 m=modelViewMatrix*vec4(pos,1.);
 gl_Position=projectionMatrix*m;
 gl_PointSize=clamp(16./max(1.,-m.z),1.,4.);
 }`,fragmentShader:`varying float opacity;
 void main(){gl_FragColor=vec4(1.,.848,.537,opacity*(1.-smoothstep(.212,.5,length(gl_PointCoord-.5))));}`})
 g.add(new T.Points(pts,shader))
 return q=>clock.value=q.age
}

