import {T,pi,tau,sin,cos,abs,clamp,sat,mix,smooth,fade,V,seeded,mat,group,mesh,box,oval,drum,rod,thread,tri,quad,bake,contact,stock,ink,paper,brass,dark,teal,verm,blue,sheet,cottonN,paint,noise} from './workshop.js'
import {roll} from './roll.js'
import {portrait} from './portrait.js'
import {armature,panels,deck} from './route.js'
import {movement} from './motion.js'
const twill=paint(512,512,(g,w,h)=>{
 let im=g.createImageData(w,h),d=im.data
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
 let i=(x+w*y)*4,a=.5+.5*cos(tau*(x+y)/5.333333),b=.5+.5*cos(tau*(y-x)/8),birth=noise(x/34,y/65),p=193+17*a+14*b+27*birth
 d[i]=p;d[i+1]=p+2;d[i+2]=p+3;d[i+3]=255}
 g.putImageData(im,0,0)})
const cloth=(c,r=.92,k=.28)=>mat(c,r,0,{map:twill,normalMap:cottonN,normalScale:new T.Vector2(k,k),roughnessMap:twill,side:T.DoubleSide})
const wool=cloth(0x233d52),denim=cloth(0x314d60),foldBlue=cloth(0x486073),hide=cloth(0x622816,.52),sole=cloth(0x291e1a,.61),bagred=cloth(0xb22113,.44),scarlet=cloth(0xe63c21,.52),strap=cloth(0x6a2317,.42),cuff=cloth(0xf4ddae,.85),linen=cloth(0xfdf2d4,.89),skin=mat(0xb96945,.79),blush=mat(0x8e4633,.8),copper=mat(0x84311c,.72),curl=mat(0x55231a,.8),brow=mat(0x2d1f1b),sclera=mat(0xffefd5,.6),iris=mat(0x365132,.2,.1),spark=mat(0xfffaf0,.3),pinMat=mat(0xefd591,.29,.45)
const rnd=seeded(901)
for(let m of [bagred,scarlet,strap,hide]){
 m.onBeforeCompile=shader=>{
 shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
 float grazing=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.8);
 outgoingLight+=grazing*vec3(.117,.079,.049)*(.35+roughnessFactor);
 #include <opaque_fragment>`)
 }
}
// Each row describes the silhouette at a particular height, from bottom to top.
// A shifted oval gives the front and back of a joint different outlines.
function form(p,m,rows,wrinkle=0,sides=22){
 let pos=[],uv=[],ix=[],N=rows.length
 rows=rows.slice().sort((a,b)=>a[0]-b[0])
 for(let i=0;i<N;i++){
 let [y,rx,rz,x=0,z=0]=rows[i]
 for(let j=0;j<=sides;j++){
 let a=tau*j/sides,k=1+wrinkle*(.58*sin(a*5+y*20)+.39*sin(a*9+y*73)+.21*cos(a*3+i*1.1))
 pos.push(x+k*rx*cos(a),y+wrinkle*.061*sin(a*4+i*.84),z+rz*k*sin(a))
 uv.push(j/sides,i/(N-1));if(!i||!j)continue
 let t=i*(sides+1)+j;ix.push(t-sides-2,t-1,t,t-sides-2,t,t-sides-1)
 }}
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals()
 let a=g.attributes.normal
 for(let i=0;i<N;i++){let j=i*(sides+1),n=V().fromBufferAttribute(a,j).add(V().fromBufferAttribute(a,j+sides)).normalize();a.setXYZ(j,n.x,n.y,n.z);a.setXYZ(j+sides,n.x,n.y,n.z)}
 return mesh(p,g,m)
}
function makeShoe(p,side){
 let outline=[[-.117,.12,.064,.036],[-.108,.145,.069,.056],[-.091,.143,.068,.056],[-.08,.145,.066,.056],[-.053,.14,.065,.057],[-.037,.122,.061,.041],[-.024,.103,.057,.024],[-.004,.088,.054,.008],[.046,.072,.054,-.008],[.06,.06,.052,-.007],[.066,0,0]]
 form(p,hide,outline,.012)
 form(p,sole,[[-.117,0,0],[-.115,.141,.064,.055],[-.094,.15,.07,.055],[-.086,.145,.07,.055],[-.083,0,0]],0)
 form(p,cuff,[[-.092,.147,.069,.055],[-.085,.15,.07,.055],[-.077,.146,.069,.055]])
 for(let k=0;k<6;k++){
 let x=.112-k*.014,y=-.035+k*.014
 for(let s of [-1,1]){
 let a=V(x,y,.031*s),b=V(x-.013,y+.015,-.031*s)
 rod(p,cuff,a,b,.0025);oval(p,brass,x,y,.033*s,.005,.005,.004)}
 }
 for(let s of [-1,1])thread(p,sole,[V(-.055,.031,.042*s),V(-.03,-.036,.058*s),V(.085,-.067,.065*s)],.004)
 bake(p)
}
function makeFace(p){
 const eyes=portrait(p)
 // Cloth newspaper cap with a hand-stitched peak and five curved panel seams
 form(p,wool,[[.133,.148,.118,-.008],[.153,.154,.132,-.006],[.185,.173,.147,.006],[.21,.163,.137,.004],[.241,.129,.117,-.016],[.269,.077,.061,-.026],[.28,.001,.001,-.034]],.013,30)
 oval(p,wool,.103,.144,0,.109,.015,.122).rotation.z=-.089
 oval(p,brass,-.03,.282,0,.014,.008,.014)
 for(let n=0;n<6;n++){
 let a=tau*n/6,points=[]
 for(let k=0;k<=9;k++){let phi=k*.166
 points.push(V(-.033+.036*sin(phi)+.17*cos(a)*sin(phi),.28-.093*(1-cos(phi)),.146*sin(a)*sin(phi)))}
 thread(p,foldBlue,points,.0023)}
 oval(p,brass,.012,.171,.132,.022,.022,.006)
 bake(p)
 return eyes
}
function satchel(p){
 let main=group(p,-.138,.29,-.008)
 main.rotation.y=.021;main.rotation.z=.07;main.scale.set(.74,.97,.864)
 box(main,strap,-.035,-.012,.006,.16,.297,.344,.028)
 box(main,bagred,-.066,.001,.007,.181,.268,.34,.031)
 box(main,scarlet,-.148,.059,0,.054,.163,.342,.023)
 box(main,hide,-.17,-.017,0,.013,.015,.325)
 box(main,scarlet,-.035,.13,.003,.181,.036,.34,.011)
 for(let s of [-1,1]){
 box(main,strap,-.175,.038,.113*s,.018,.205,.031)
 box(main,pinMat,-.188,.013,.113*s,.012,.035,.045,.004)
 box(main,hide,-.196,.018,.113*s,.003,.018,.023)
 box(main,verm,-.062,.004,.182*s,.116,.14,.018,.008)
 oval(main,pinMat,-.065,.046,.196*s,.012,.012,.005)
 for(let n=0;n<14;n++)box(main,cuff,-.182,.096,.011*s*n,.005,.003,.005)
 }
 box(main,linen,-.18,.047,0,.005,.053,.133)
 for(let k=0;k<4;k++)box(main,ink,-.183,.029+.01*k,0,.002,.003,.093-.005*k)
 // Buckled straps carry the strap load, while the top flap and the queued copy move separately.
 for(let s of [-1,1]){
  const lo=V(-.045,-.081,s*.186),hi=V(-.028,.051,s*.186)
  thread(main,hide,[lo,V(-.071,-.059,s*.198),V(-.073,-.015,s*.196),hi],.0054)
  for(let j=0;j<4;j++)oval(main,brass,-.176,-.068+.029*j,.168*s,.006,.006,.006)
 }
 bake(main)
 let flap=group(main,-.135,.121,0)
 let insert=group(flap)
 box(insert,linen,.016,.045,-.012,.011,.106,.23,.004)
 for(let i=0;i<5;i++)box(insert,i===4?verm:ink,.009,.057+i*.008,-.009,.002,.003,.209-i*.011)
 for(let z of [-.114,.089])box(insert,cuff,.008,.062,z,.003,.056,.003)
 bake(insert)
 main.userData.copy=flap
 return main
}
// Two-link solve from the shoulder to a fixed wrist. Work in the actor's support frame.
const down=V(0,-1,0),quat=()=>new T.Quaternion(),align=d=>quat().setFromUnitVectors(down,d.normalize())
function support(body,{arm,elbow,hand},wrist,pole,palm,blend,overhead=false){
 if(blend<.0001)return
 const shoulder=arm.position.clone().applyQuaternion(body.quaternion).add(body.position)
 let d=wrist.clone().sub(shoulder),l=clamp(d.length(),.082,.5457);d.normalize()
 pole.addScaledVector(d,-d.dot(pole)).normalize()
 const a=.304,b=.242,proj=(l*l+a*a-b*b)/(2*l)
 let hinge=shoulder.clone().addScaledVector(d,proj).addScaledVector(pole,Math.sqrt(Math.max(.000002,a*a-proj*proj)))
 const steer=dir=>{
 // Explicit bend plane avoids the antipodal flip in a shortest-path quaternion when arms go overhead.
 if(!overhead)return align(dir)
 dir.normalize()
 let rz=Math.atan2(dir.x,-dir.y)
 return quat().setFromEuler(new T.Euler(-Math.asin(clamp(dir.z,-1,1)),0,rz,'ZXY'))
 }
 let upper=steer(hinge.clone().sub(shoulder)),fore=steer(wrist.clone().sub(hinge))
 let U=body.quaternion.clone().invert().multiply(upper),F=upper.clone().invert().multiply(fore)
 let H=fore.clone().invert().multiply(palm)
 arm.quaternion.slerp(U,blend);elbow.quaternion.slerp(F,blend);hand.quaternion.slerp(H,blend)
}
export function courier(parent){
 let root=group(parent),body=group(root),head=group(body,.005,.552,0),bag=satchel(body)
 form(body,wool,[[-.075,.087,.135],[.004,.123,.155,-.01],[.125,.107,.147,-.008],[.163,.111,.149,-.005],[.176,.118,.145,-.005],[.185,.111,.146,-.004],[.239,.117,.154],[.292,.131,.17],[.338,.138,.187,.01],[.396,.12,.199],[.437,.102,.197],[.451,.089,.168],[.458,.038,.06]],.028)
 oval(body,denim,-.004,-.02,0,.13,.117,.17)
 form(body,hide,[[.041,.128,.173],[.088,.129,.174]],.008)
 box(body,brass,.131,.066,0,.015,.044,.065,.004)
 box(body,hide,.14,.066,0,.006,.029,.048)
 for(let s of [-1,1]){
 for(let i=0;i<3;i++){
 let ang=(i+.54)*pi/3
 box(body,denim,.132*cos(ang),.063,.176*sin(ang)*s,.017,.058,.021).rotation.y=-s*ang
 }
 }
 // Insert a tapered silk knot and split placket into the front of the vest.
 form(body,linen,[[.237,.141,.029],[.349,.15,.062],[.434,.113,.082],[.464,.093,.045]],.008)
 for(let s of [-1,1])thread(body,wool,[V(.104,.449,.094*s),V(.143,.393,.068*s),V(.15,.322,.039*s),V(.144,.248,.007*s)],.008)
 form(body,linen,[[.419,.121,.189],[.447,.114,.196],[.464,.109,.173],[.477,.093,.132],[.48,.074,.089]],.009)
 form(body,cuff,[[.455,.08,.113],[.478,.086,.105],[.495,.079,.092],[.502,.075,.081]],.003)
 thread(body,cuff,[V(.076,.478,.071),V(.09,.484,.033),V(.094,.485,0),V(.087,.484,-.068)],.004)
 form(body,skin,[[.44,.073,.069],[.488,.069,.069],[.537,.066,.062],[.581,.075,.068]])
 for(let s of [-1,1]){
 quad(body,linen,[.056,.487,.111*s],[.127,.466,.009*s],[.146,.318,.001*s],[.137,.399,.093*s])
 tri(body,cuff,[.068,.49,.108*s],[.135,.447,.014*s],[.148,.377,.071*s])
 
 thread(body,foldBlue,[V(.025,.079,.152*s),V(.046,.221,.151*s),V(.063,.356,.173*s)],.004)
 }
 for(let k=0;k<4;k++)oval(body,brass,.129,.116+.061*k,0,.006,.009,.009)
 // Folded silk tie, messenger strap and brass adjustment buckle
 rod(body,verm,V(.138,.448,0),V(.15,.411,0),.024,.016)
 quad(body,verm,[.15,.411,-.014],[.15,.411,.014],[.154,.317,.023],[.154,.317,-.023])
 tri(body,verm,[.154,.317,-.023],[.154,.317,.023],[.149,.292,0])
 const sash=new T.CatmullRomCurve3([V(-.164,.331,.123),V(-.118,.459,.121),V(-.011,.506,.134),V(.067,.499,.128),V(.143,.443,.101),V(.165,.367,.061),V(.175,.313,.006),V(.144,.237,-.064),V(.098,.173,-.121),V(.007,.139,-.161),V(-.096,.158,-.112),V(-.158,.213,-.069)])
 let stitches=[[],[]],last=null
 for(let i=0;i<=60;i++){
 const u=i/60,a=sash.getPointAt(u),t=sash.getTangentAt(u),side=V(-.005,t.x*.45*-sin(u*pi),.8).normalize()
 if(u>.3)side.lerp(V(-t.z,1.35,t.x),fade(.3,.71,u))
 side.addScaledVector(t,-side.dot(t)).normalize()
 const normal=side.clone().cross(t).normalize()
 const w=a.clone().addScaledVector(side,-.023),v=a.clone().addScaledVector(side,.023)
 if(last)quad(body,hide,last[0].toArray(),last[1].toArray(),v.toArray(),w.toArray())
 stitches[0].push(v);stitches[1].push(w)
 last=[w,v]
 }
 for(let line of stitches){
 thread(body,strap,line,.003,5)
 for(let n=0;n<56;n+=2){
 let a=line[n],b=line[n+1]
 rod(body,cuff,a.clone().lerp(b,.2),b,.00318,.00318,5)}
 }
 box(body,pinMat,.168,.393,.087,.018,.046,.066,.008).rotation.x=.64
 box(body,hide,.176,.393,.087,.007,.022,.041,.002).rotation.x=.64
 head.scale.set(.783,.845,.82)
 const eyes=makeFace(head);bake(body)
 let limbs=[]
 for(let s of [-1,1]){
 let arm=group(body,0,.401,.203*s),elbow=group(arm,0,-.304),top=group(root),shin=group(top,0,-.455),foot=group(shin,0,-.447)
 form(arm,linen,[[.079,.001,.002],[.074,.042,.038],[.053,.066,.062],[.036,.08,.07],[.011,.086,.086],[-.039,.089,.081],[-.088,.078,.075,.006],[-.113,.086,.078,.01],[-.129,.076,.073,.005],[-.143,.071,.074],[-.154,.076,.079],[-.164,.072,.073],[-.185,.079,.076],[-.211,.069,.068],[-.242,.062,.064],[-.25,.04,.05]],.041)
 form(arm,cuff,[[-.186,.076,.074],[-.194,.082,.08],[-.204,.073,.067],[-.221,.082,.077],[-.234,.075,.072],[-.25,.076,.071],[-.257,.067,.063]],.031)
 thread(arm,cuff,[V(-.018,.044,.067*s),V(-.011,.009,.088*s),V(-.003,-.095,.079*s),V(.017,-.179,.074*s)],.0035)
 form(arm,skin,[[-.214,.062,.058],[-.288,.057,.054],[-.328,.043,.041]],.009)
 form(elbow,skin,[[.05,.034,.033],[0,.055,.052],[-.079,.054,.051,.003],[-.182,.037,.036],[-.247,.031,.029]],.013)
 let hand=group(elbow,0,-.242)
 oval(elbow,skin,.002,-.239,0,.0315,.032,.0315)
 form(hand,skin,[[.009,.03,.029],[0,.032,.029],[-.021,.034,.029,.004],[-.041,.033,.036,.006],[-.079,.012,.026,.008]],.009,16)
 oval(elbow,skin,.002,.003,0,.055,.054,.054)
 oval(top,denim,.002,-.456,0,.075,.075,.071)
 oval(hand,skin,.009,-.051,0,.034,.049,.036)
 let fingers=[]
 for(let j=0;j<4;j++){
 let z=s*(j-1.52)*.016
 let knuckle=group(hand,.005,-.078+.003*(j-1)**2,z),tip=group(knuckle,0,-.038)
 oval(knuckle,skin,0,-.016,0,.011,.029,.0105)
 oval(tip,skin,0,-.015,0,.01,.024,.0097)
 oval(tip,blush,-.008,-.024,0,.002,.009,.006)
 knuckle.scale.setScalar(1-.064*(j-1)**2)
 fingers.push({knuckle,tip,j})
 }
 oval(hand,skin,.042,-.048,.022*s,.018,.039,.015).rotation.z=.46
 if(s===1){drum(elbow,sole,0,-.195,0,.041,.036);oval(elbow,pinMat,.008,-.199,.035,.026,.024,.01);oval(elbow,ink,.008,-.199,.045,.019,.018,.004)}
 bake(hand);bake(arm);bake(elbow)
 form(top,denim,[[.05,.079,.072],[-.034,.112,.094],[-.122,.107,.091,.012],[-.216,.099,.085,.022],[-.29,.087,.083,.012],[-.368,.076,.077],[-.414,.082,.079],[-.461,.073,.066],[-.484,.052,.059]],.046)
 thread(top,foldBlue,[V(-.052,-.03,.076*s),V(-.042,-.13,.089*s),V(-.019,-.28,.082*s),V(.004,-.441,.072*s)],.003)
 form(shin,denim,[[.041,.066,.057],[-.014,.079,.074],[-.059,.069,.067],[-.14,.083,.071,-.014],[-.226,.074,.065,-.015],[-.322,.066,.056,-.004],[-.356,.058,.056],[-.377,.053,.049]],.032)
 form(shin,foldBlue,[[-.323,.064,.062],[-.339,.069,.067],[-.373,.062,.059],[-.377,.052,.048]],.03)
 drum(shin,cuff,0,-.406,0,.045,.104)
 oval(shin,denim,0,-.01,0,.075,.065,.069)
 // Tailor diagonal compression folds away from the back of the knee.
 for(let j=0;j<3;j++){
 let z=s*.059
 thread(top,j===1?wool:foldBlue,[V(-.054,-.329-.047*j,z*.72),V(.004,-.36-.039*j,z*1.25),V(.05,-.348-j*.04,z*.88)],.0037,5)
 }
 // Envelope of cloth gathers more tightly at the inside of a bent knee.
 const pleats=group(top,.008,-.405,.005*s)
 for(let i=0;i<5;i++){
  const y=.035-.016*i,z=s*(.076-i*.0021)
  thread(pleats,i===1||i===4?foldBlue:denim,[V(-.075,y+.016,.027*s),V(-.043,y,z*.854),V(.005,y-i*.001,z),V(.034,y+.004,z*.928)],.0036+i*.00048)
 }
 bake(pleats);top.userData.pleats=pleats
 thread(shin,foldBlue,[V(-.031,-.072,.066*s),V(-.04,-.127,.068*s),V(-.013,-.254,.064*s),V(.002,-.341,.058*s)],.0024,4)
 for(let i=0;i<2;i++){
 let y=-.341-i*.021
 thread(shin,wool,[V(-.064,y,.022*s),V(-.032,y+.003,.057*s),V(0,y,.066*s),V(.039,y+.003,.05*s),V(.064,y,.019*s)],.0019,4)
 }
 makeShoe(foot,s);bake(top);bake(shin)
 limbs.push({s,arm,elbow,hand,top,shin,foot,fingers})
 }
 function pose(q){
 const m=movement(q)
 root.position.set(q.x,q.y,0);root.rotation.z=m.pitch
 body.position.set(m.hipX,m.hips,m.weight)
 body.rotation.set(m.lean,m.yaw,m.bodyRoll,'ZXY')
 head.position.set(.005,.552,0)
 let upcoming=q.ground>=0?deck(q.ground,q.age).end-q.x:20
 let sight=fade(4.29,1.56,upcoming)*(1-fade(1.09,.05,upcoming))
 let aim=m.land+.72*sight+.283*m.slide
 let blink=Math.min(1,abs((q.age+.9)%3.58-1.79)*15,abs(q.sincePlant-.027)*20.8+.46+.156*cos(q.step))
 let breath=.5+.5*sin(q.age*7.9+1.6)
 for(let eye of eyes){
 eye.scale.y=.091+(.839-.137*m.slide-.074*sight)*smooth(blink)
 eye.userData.iris.position.set(0,-.00126*aim+.00076*m.gather,-Math.sign(eye.position.z)*.0021+.0017*sin(1.33*q.age))
 eye.userData.brow.position.y=.0012*breath+.0017*m.gather-.0033*m.slide+.0036*m.hang
 }
 let opening=.46*breath+.84*m.gather+.57*m.drop+.497*m.suspend
 eyes.jaw.position.y=-.0039*opening
 eyes.breath.scale.y=1+.8*opening
 eyes.breath.position.y=-.015-.0018*opening
 head.rotation.set(-m.lean*.74,-m.yaw*.82-.034+.059*sin(.72*q.age)-.102*sight-.063*m.slide,m.nod+.05-.092*aim+.054*m.suspend,'ZYX')
 bag.rotation.z=m.bagRoll;bag.position.y=m.bagY
 bag.rotation.y=.021+.046*sin(q.step*tau-1.11)*(1-m.flight)*(1-m.slide)+m.drop*.024
 bag.position.z=-.008-.218*m.weight
 let copy=bag.userData.copy
 copy.rotation.z=.263+.114*sin(tau*q.step*2.0-2.013)*(1-m.flight)+m.flight*.224-.274*m.drop+.034*sin(27*q.age)
 copy.position.y=.118+.016*m.flight+.009*cos(tau*q.step*2-2.281)
 copy.rotation.x=.072*sin(8*q.age)
 for(let i=0;i<2;i++){
 let {s,arm,elbow,hand,top,shin,foot,fingers}=limbs[i]
 let f=m.legs[i]
 top.position.set(f.ax,f.ay,.089*s+m.weight*.87)
 top.rotation.set(-.018*s,0,f.thigh,'ZXY')
 shin.rotation.z=f.knee;foot.rotation.z=f.tilt-f.thigh-f.knee
 arm.rotation.set(-s*f.spread,-s*.058,f.arm,'ZXY')
 elbow.rotation.set(s*.192,s*.12,f.elbow,'XZY')
 hand.rotation.set(s*.046,.24*s,f.wrist)
 // Keep the clavicle active under wrist and elbow movement.
 arm.position.y=.401+.012*sin(tau*q.step+1.14)*s*(1-m.flight)*(1-m.slide)+.013*m.suspend
 arm.position.x=.016*sin(.169+q.step*tau)*s*(1-m.slide)
 let plant=s>0?fade(.32,.983,m.slide):0
 if(plant){
 const aim=V(-.699,.074,.396)
 support(body,limbs[i],aim,V(-.64,.13,1),quat().setFromEuler(new T.Euler(.1,-.28,-1.23,'YZX')),plant)
 }
 if(m.hang){
 let lip=deck(q.lip,q.age)
 let u=fade(.103,.263,q.vault),alpha=fade(.061,.163,q.hang||1)*(1-fade(.162,.287+s*.023,q.vault))
 let w=V(lip.x-q.x-.014,lip.y-q.y+.043,s*.239).applyAxisAngle(V(0,0,1),-m.pitch)
 support(body,limbs[i],w,V(-1,-.28,.49*s),quat().setFromEuler(new T.Euler(0,0,1.67-.209*u)),alpha,true)
 }
 if(q.x>345.5&&q.x<353&&s>0){
 const reaching=fade(346.719,347.992,q.x)*(1-fade(349.753,352.612,q.x))
 const take=V(.619,1.307+.094*sin(q.age*7),.312)
 support(body,limbs[i],take,V(-.19,-1,.37),quat().setFromEuler(new T.Euler(.1,-.169,1.19)),reaching)
 }
 if(m.suspend||m.prepare){
 let ready=mix(.336*m.prepare,1,fade(0,.88,m.suspend))
 arm.rotation.set(-s*mix(f.spread,.251,ready),-s*.058*(1-ready),mix(f.arm,2.426,ready),'ZXY')
 elbow.rotation.set(s*.192*(1-ready),s*.12,mix(f.elbow,.729,ready),'XZY')
 const a=armature(q),w=q.swing?V(a.x-q.x,a.y-q.y-.075,s*.198):V(.076,1.589+.105*m.suspend,s*.213)
 support(body,limbs[i],w,V(-.85,-.089,s*.745),quat().setFromEuler(new T.Euler(0,0,2.694)),fade(.442,1,m.suspend),true)
 }
 let open=Math.max(plant,m.flight*.86,m.slide*.62,q.rolling?.88:0)
 for(let {knuckle,tip,j} of fingers){
 let curl=mix(.69+.08*j+.055*sin(q.step*tau),.141+.024*j,open)+.329*m.hang
 knuckle.rotation.set(-s*(j-1.4)*.068*open,0,curl)
 tip.rotation.z=.187+curl*1.1
 }
 }
 if(q.rolling)roll(q,m,root,body,head,limbs,bag)
 copy.scale.y=q.rolling?1-.89*fade(0,.132,q.sincePlant)*(1-fade(.631,.728,q.sincePlant)):1
 copy.visible=true
 for(let b of limbs){
 let u=fade(.38,2.1,-b.shin.rotation.z)
 b.top.userData.pleats.scale.set(.91+.102*u,1-.229*u,.961+.083*u)
 b.top.userData.pleats.rotation.z=-.14*u
 }
 return m
 }
 return {root,body,limbs,pose,bag,head}
}
