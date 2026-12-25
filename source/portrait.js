import {T,V,group,mesh,tau,pi,sin,cos,abs,clamp,sat,mix,fade,mat,rod,thread,oval,bake,seeded,cottonN} from './workshop.js'
const skin=mat(0xe5a279,.675,0,{vertexColors:true,normalMap:cottonN,normalScale:new T.Vector2(.143,.132)})
const flesh=mat(0xc87b54,.713),crease=mat(0x683523,.93),flush=mat(0xad5844,.552)
const inner=mat(0x46281f,.81),sun=mat(0xdf9576,.73),light=mat(0xf7debe,.42)
const iris=mat(0x405045,.24),dark=mat(0x251714,.64),brow=mat(0x41221c,.84),brown=mat(0x6a2c15,.718),copper=mat(0x8c4122,.67),gleam=mat(0xc76c36,.68)
const white=mat(0xfff9ea,.127,.1,{emissive:0x9c8462})
const profile=[
 // height, X centre, X radius, transverse radius
 [-.062,.081,.008,.017],[-.056,.057,.055,.041],[-.047,.042,.078,.062],
 [-.033,.025,.098,.079],[-.018,.007,.114,.091],[.001,.001,.12,.099],
 [.018,-.003,.126,.103],[.041,-.005,.124,.108],[.057,-.007,.122,.109],[.073,-.006,.122,.109],
 [.089,-.007,.128,.108],[.118,-.011,.133,.107],[.158,-.016,.134,.107],
 [.189,-.019,.113,.095],[.212,-.025,.084,.069],[.23,-.032,.006,.003]]
const gauss=(x,y)=>Math.exp(-x*x-y*y)
// A soft wrap from the warm backlight picks out skin at grazing angles.
for(let m of [skin,flesh,flush,sun]){
 m.onBeforeCompile=shader=>{
 shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
 float wrap=clamp(dot(normal,-normalize((viewMatrix*vec4(10.,9.,-7.,0.)).xyz))+.215,0.,1.);
 float edge=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.);
 outgoingLight+=diffuseColor.rgb*vec3(.317,.129,.072)*wrap*(.48+edge);
 #include <opaque_fragment>`)
 }
}
function section(y){
 let n=profile.findIndex(p=>p[0]>=y)
 if(n<1)n=n===0?1:profile.length-1
 let a=profile[n-1],b=profile[n],h=clamp((y-a[0])/(b[0]-a[0]),0,1)
 return [mix(a[1],b[1],h),mix(a[2],b[2],h),mix(a[3],b[3],h)]
}
function depth(z,y){
 const v=abs(z)
 return .018*gauss((y-.036)/.041,v/.015)+.021*gauss((y-.017)/.012,v/.016)
 +.012*gauss((y-.011)/.007,(v-.016)/.009)
 +.007*gauss((y-.089)/.014,(v-.043)/.035)
 -.009*gauss((y-.064)/.016,(v-.043)/.023)
 +.008*gauss((y-.037)/.017,(v-.056)/.024)
 -.006*gauss((y-.009)/.031,(v-.068)/.024)
 +.006*gauss((y+.012)/.018,v/.038)
 -.004*gauss((y+.028)/.007,v/.033)+.005*gauss((y+.042)/.016,v/.035)
}
function faceX(z,y){
 let [cx,r,w]=section(y);return cx+r*Math.sqrt(Math.max(0,1-(z/w)**2))+depth(z,y)
}
function skull(parent){
 const g=new T.BufferGeometry(),pos=[],uv=[],ix=[],color=[],ring=112,rows=76
 const r=seeded(245)
 for(let row=0;row<=rows;row++){
 let y=mix(-.062,.23,row/rows),[cx,rx,rz]=section(y)
 for(let j=0;j<=ring;j++){
 let a=(j/ring-.5)*tau,z=rz*sin(a),v=abs(z),f=fade(0,.32,cos(a)),x=cx+rx*cos(a)+depth(z,y)*f
 let rouge=(.15*gauss((y-.032)/.019,(v-.059)/.034)+.118*gauss((y-.019)/.022,v/.024))*f
 let hollow=.274*gauss((y-.064)/.017,(v-.044)/.025)*f
 let stubble=(1-fade(-.025,.026,y))*(.53+.47*fade(.049,.079,v))*f
 let tint=(.86+.04*r()-.29*fade(.085,.14,y)-hollow)
 let shade=.26*stubble*r(.62,1.34)
 color.push(tint-shade,tint*(.702-rouge)-shade*.46,tint*(.635-rouge)-shade*.216)
 pos.push(x,y,z);uv.push(j/ring,row/rows)
 if(!j||!row)continue
 let t=pos.length/3-1;ix.push(t-ring-2,t-1,t,t-ring-2,t,t-ring-1)
 }}
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setAttribute('color',new T.Float32BufferAttribute(color,3));g.setIndex(ix);g.computeVertexNormals()
 mesh(parent,g,skin)
}
function strand(p,m,path,width,tip=.0003,facets=6){
 let shape=new T.CatmullRomCurve3(path),g=new T.TubeGeometry(shape,11,1,facets,false)
 const pos=g.attributes.position
 for(let k=0;k<=11;k++){
 let t=k/11,v=shape.getPointAt(t),size=tip+(width-tip)*Math.pow(Math.max(.001,sin(pi*(.156+.844*t))),.615)
 for(let j=0;j<=facets;j++){
 let i=k*(facets+1)+j,pt=V().fromBufferAttribute(pos,i)
 pt.sub(v).multiplyScalar(size).add(v);pos.setXYZ(i,pt.x,pt.y,pt.z)
 }}
 g.computeVertexNormals();mesh(p,g,m)
}
export function portrait(p){
 skull(p)
 const r=seeded(486),eyes=[]
 for(let s of [-1,1]){
 let ear=group(p,-.021,.043,s*.105)
 oval(ear,flesh,0,.001,0,.024,.044,.014).rotation.z=-.16
 oval(ear,flush,-.002,.003,.011*s,.017,.031,.006)
 thread(ear,sun,[V(.011,.005,.014*s),V(.012,.026,.014*s),V(.002,.036,.014*s),V(-.013,.028,.014*s),V(-.018,.012,.014*s),V(-.013,-.012,.013*s)],.0037,6)
 thread(ear,flesh,[V(.006,.013,.017*s),V(-.004,.012,.018*s),V(-.008,-.006,.018*s)],.0024,4)
 oval(ear,crease,.004,-.001,.016*s,.006,.009,.003)
 bake(ear)
 const E=group(p,faceX(.042,.063)+.002,.063,s*.042)
 E.rotation.y=-.402*s
 oval(E,inner,.001,0,0,.008,.0098,.0235)
 oval(E,light,.002,-.0004,0,.0086,.0083,.022)
 let pupil=group(E)
 E.userData.iris=pupil
 oval(pupil,brow,.0096,0,-.001*s,.0023,.0081,.0088)
 oval(pupil,iris,.01,.0001,-.001*s,.0024,.0073,.0075)
 oval(pupil,dark,.0124,.0002,-.001*s,.0015,.0052,.0047)
 oval(pupil,white,.014,.0021,.002*s,.001,.0016,.0014)
 let top=[],bottom=[],creaseLine=[]
 for(let j=-5;j<=5;j++){
 let t=j/5,z=t*s*.023,k=1-t*t
 top.push(V(.003+.007*k,.0076*k+.0028*t,z));bottom.push(V(.003+.006*k,-.0075*k+.002*t,z))
 creaseLine.push(V(.004+.003*k,.013*k+.006+.002*t,z))
 }
 strand(E,brow,top,.0023);strand(E,flesh,bottom,.0026);strand(E,crease,creaseLine,.001)
 bake(pupil);bake(E);eyes.push(E)
 let P=(z,y,d=.002)=>V(faceX(z,y)+d,y,z*s)
 let browPath=[P(.014,.081),P(.027,.084),P(.046,.089),P(.063,.088),P(.076,.083)]
 let arch=group(p);E.userData.brow=arch;strand(arch,brow,browPath,.0043,.0008)
 for(let j=0;j<7;j++){
 let a=.016+.007*j
 strand(arch,brown,[P(a,.08+.005*sin(j*.48),.004),P(a+.008,.088+.004*sin(j*.51),.004),P(a+.012,.089+.004*sin(j*.69))],.0011)
 }
 bake(arch)
 strand(p,crease,[P(.007,.006),P(.013,.006),P(.017,.008),P(.019,.011)],.0019)
 strand(p,flesh,[P(.005,.017),P(.014,.014),P(.018,.014),P(.021,.01)],.0015)
 for(let j=0;j<24;j++){
 let z=r(.024,.068),y=r(.029,.049)
 let rad=r(.00038,.00115)
 oval(p,crease,faceX(z,y)+.0001,y,s*z,rad,rad,rad)
 }
 }
 let lip=[],lower=[],mouth=[]
 for(let j=-9;j<=9;j++){
 let u=j/9,z=u*.033,k=1-u*u
 let y=-.014-.0018*k+.001*sin(4*u)
 mouth.push(V(faceX(z,y)+.003,y,z))
 lip.push(V(faceX(z,y)+.0015,y+.0035*k-.0019*gauss(u*6,0),z))
 lower.push(V(faceX(z,y)+.001,y-.0042*k,z))
 }
 const jaw=group(p),breath=group(p,0,-.015,0)
 eyes.jaw=jaw;eyes.breath=breath
 strand(p,flush,lip,.0029);strand(jaw,flush,lower,.0037)
 strand(breath,inner,mouth.map(v=>v.clone().add(V(0,.015,0))),.0019)
 oval(p,brow,-.056,.112,0,.102,.107,.115)
 for(let j=0;j<64;j++){
 let a=(j/64-.5)*tau
 const x=cos(a),z=sin(a)
 let low=.039+.079*fade(-.24,.96,x)+r(-.019,.018)+.037*gauss((x+.056)/.195,0)+.012*sin(a*7)
 let variation=r(-.079,.088)
 const loc=(y,h,t)=>V(-.021+h*cos(t)*.144,y,h*sin(t)*.114)
 let pts=[loc(.171,.985,a+.13),loc(.142,1.07,a+.095),loc(mix(low,.14,.53),1.077,a+variation*.56),loc(low,1.019,a-.05+variation)]
 strand(p,j%4?brown:brow,pts,r(.009,.015))
 for(let n=0;n<3;n++)strand(p,n===0?copper:n===1?brown:brow,pts.map(v=>v.clone().add(V(.011*x,r(-.007,.005),.011*z))),r(.0012,.0033))
 }
 for(let j=0;j<21;j++){
 let a=r(-pi,pi),t=.089+r(-.054,.031),sg=sin(a)>0?1:-1
 if(cos(a)<-.3)t-=.021
 let base=V(-.01+.145*cos(a),.154,.121*sin(a))
 let tip=V(-.025+.149*cos(a-.1),t,.114*sin(a-.1))
 strand(p,j%3?brown:gleam,[base,base.clone().lerp(tip,.68).add(V(-.014,0,.011*sg)),tip],.0021,.00014,4)
 }
 // A swept lock sits below the cap, with a few bright breakaway hairs.
 for(let j=0;j<15;j++){
 let u=(j/14-.5)*.11
 let pts=[V(.082,.151,u-.026),V(.126,.127,u-.018),V(.131,.114,u+.014),V(.105,.091+.013*sin(j*.28),u+.048)]
 strand(p,j%4?brown:copper,pts,.008);strand(p,j%2?copper:gleam,pts.map(a=>a.clone().add(V(.006,0,.001))),.0013)
 }
 return eyes
}
