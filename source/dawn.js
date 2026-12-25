import {T,pi,tau,sin,cos,abs,clamp,sat,mix,smooth,fade,bump,V,seeded,mat,group,mesh,box,oval,drum,rod,thread,tri,quad,bake,contact,stock,ink,paper,brass,dark,teal,verm,blue,sheet,cottonN,news,fold,noise,paint} from './workshop.js'
import {delta} from './wetlands.js'
const rand=seeded(5721)
export function horizon(scene){
 let mist=paint(512,512,(g,w,h)=>{
 let img=g.createImageData(w,h),pixels=img.data
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
 let k=(x+y*w)*4,l=.5,v=0
 for(let t=4;t<=256;t*=2){v+=l*noise(x/w*t,y/h*t,t);l*=.526}
 pixels[k]=v*244;pixels[k+1]=rand()*255;pixels[k+2]=rand()*255;pixels[k+3]=255}
 g.putImageData(img,0,0)},true)
 let seconds={value:0},monsoon={value:0},evening={value:0}
 let matSky=new T.ShaderMaterial({uniforms:{seconds,monsoon,evening,map:{value:mist}},side:T.BackSide,depthWrite:false,vertexShader:`
 varying vec3 dir;
 void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`
 varying vec3 dir;
 uniform float seconds,monsoon,evening;
 uniform sampler2D map;
 float n(vec2 p){return texture2D(map,p).r;}
 void main(){
 vec3 d=normalize(dir);vec3 sun=normalize(vec3(.88,.183,-1.));float a=distance(d,sun);
 float up=smoothstep(-.19,.47,d.y);
 vec3 c=mix(vec3(1.22,.765,.386),vec3(.035,.156,.284),pow(up,.58));
 vec2 q=vec2(atan(d.x,-d.z)*.69,d.y*1.35);
 vec2 p=q+vec2(.007*seconds,-.0012*seconds);
 float w=n(p+vec2(0.,.57));
 vec2 st=p+.138*vec2(w,n(p*2.7));
 float cloud=n(st*1.13)+.18*n(p*4.8)-d.y*.192;
 vec3 horizon=mix(vec3(.19,.254,.306),vec3(1.3,1.07,.794),smoothstep(.42,.79,cloud));
 float cover=smoothstep(.556,.713,cloud+.121*monsoon);
 float scatter=pow(max(0.,1.-a*.9),8.);
 horizon*=vec3(1.,.992,.96)+vec3(.09,.02,-.067)*evening;
 c=mix(c,horizon,cover*.88);
 c=mix(c,vec3(.051,.139,.243),.187*smoothstep(-.044,.326,d.y));
 c=mix(c,c*vec3(.729,.794,.881)+vec3(.172,.127,.097),evening);
 float rim=smoothstep(.465,.649,cloud+.06*n(p*18.472))*(1.-smoothstep(.575,.793,cloud));
 c+=vec3(.794,.456,.235)*rim*pow(max(0.,1.-a*.889),6.8);
 c+=vec3(1.14,.59,.19)*scatter+vec3(11.,6.,2.)*(1.-smoothstep(.032,.039,a));
 c+=vec3(.165,.098,.034)*pow(max(0.,1.-a*.86),2.);
 c+=vec3(.29,.11,.015)*exp(-a*21.)+vec3(1.12,.465,.17)*pow(max(0.,1.-abs(cloud-.55)),12.)*scatter;
 c=mix(c,c*vec3(.348,.568,.719)+vec3(.054,.087,.134),monsoon*.839);
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`})
 let sky=mesh(scene,new T.SphereGeometry(357,64,32),matSky,0,0,0,false)
 const heights=[0x395557,0x59716a,0x726760,0x927969].map(c=>mat(c,.94))
 for(let i=0;i<4;i++){
 let g=new T.PlaneGeometry(1,1,395,39),p=g.attributes.position
 for(let k=0;k<p.count;k++){
 let x=p.getX(k)*740+157,b=p.getY(k)+.5,z=-52-i*47-45*b
 let y=-25
 for(let a=1;a<44;a*=2.02)y+=(noise(.013*x*a,(-z+120)*.014*a)-.21)*((28+11*i)/a)
 p.setXYZ(k,x,-28+Math.sin(pi*b)*Math.max(3,28+y),z)}
 g.computeVertexNormals();mesh(scene,g,heights[i],0,0,0,false)
 }
 const ripple=new T.ShaderMaterial({uniforms:{tex:{value:mist},seconds},vertexShader:`
 varying vec3 pos;void main(){pos=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);}`,fragmentShader:`
 varying vec3 pos;uniform sampler2D tex;uniform float seconds;
 void main(){
 vec3 v=normalize(cameraPosition-pos);
 float n=texture2D(tex,pos.xz*vec2(.092,.42)+vec2(.013*seconds,.043)).r;
 float glint=pow(max(0.,dot(normalize(vec3(-.57,.33,1.)),normalize(v+vec3(n-.5,0.,0.)*.6))),38.);
 float fres=pow(1.-v.y,3.);
 float bank=texture2D(tex,pos.xz*.011+vec2(.007,-.009)*seconds).r;
 float shadow=smoothstep(.33,.73,bank);
 float sparkle=pow(max(0.,dot(normalize(v+vec3(n-.5,0.,n-.5)*.177),normalize(vec3(-.43,.715,1.)))),119.);
 vec3 col=mix(vec3(.094,.224,.28),vec3(.72,.79,.78),fres*.788+.221*n)+vec3(1.584,.983,.45)*glint;
 col*=.581+.618*shadow;
 col+=sparkle*vec3(2.4,1.61,.841);
 col=mix(col,vec3(.86,.64,.46),smoothstep(27.,165.,distance(pos,cameraPosition))*.8);
 gl_FragColor=vec4(col,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`})
 delta(scene,ripple)
 let specks=new Float32Array(660*3)
 for(let i=0;i<specks.length;i+=3){specks[i]=rand(-19,22);specks[i+1]=rand(-6,13);specks[i+2]=rand(-22,3)}
 const gg=new T.BufferGeometry();gg.setAttribute('position',new T.BufferAttribute(specks,3))
 let points=new T.Points(gg,new T.PointsMaterial({color:0xfff0cc,transparent:true,opacity:.65,size:.022,depthWrite:false,blending:T.AdditiveBlending}));scene.add(points)
 return (t,c)=>{sky.position.copy(c.position);seconds.value=t;monsoon.value=bump(c.position.x,129,161,13);evening.value=fade(239,356,c.position.x);points.position.x=c.position.x*.92;points.position.y=sin(.61*t)*.38}
}
