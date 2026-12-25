import {T,pi,tau,sin,cos,abs,clamp,sat,mix,smooth,fade,V,seeded,mat,group,mesh,box,oval,drum,rod,thread,tri,quad,bake,contact,stock,ink,paper,brass,dark,teal,verm,blue,sheet,cottonN,news,fold,noise,paint,imprint,text,pane} from './workshop.js'
const walnut=stock(0x563930),navy=stock(0x132330),carmine=stock(0x8e291c),slate=stock(0x193a41),rust=stock(0xd86828)
const light=mat(0xffcd6b,.35,.12,{emissive:0xffae54,emissiveIntensity:1.75})
const lamp=mat(0xffe7a5,.32,.01,{emissive:0xffd287,emissiveIntensity:2.43})
const patina=mat(0x365353,.46,.39),iron=mat(0x292a2a,.46,.65),limestone=stock(0xd8b582),frame=stock(0xc49861)
const labels=['BOOKBINDER','MARIS & SONS','CASA POSTA','CAFÉ TERRA','SEA MAIL','PRESS OFFICE','THE ATLAS','CAFFÈ VENTO','CITY DESK'].map((name,i)=>{
 let map=paint(768,164,(g,w,h)=>{
 g.fillStyle=['#113539','#812116','#1c3246'][i%3];g.fillRect(0,0,w,h)
 g.strokeStyle='#e7ae65';g.lineWidth=3;g.strokeRect(7,7,w-14,h-14)
 g.strokeStyle='#dca766';g.lineWidth=1;g.strokeRect(14,14,w-28,h-28)
 text(g,name,384,110,91,'#ffe6b4',640)
 })
 return mat(0xe4cfb0,.43,.031,{map,emissiveMap:map,emissive:0xe6964a,emissiveIntensity:.23})
})
const trim=[slate,navy,carmine,walnut]
const paneMaterial=Array.from({length:6},(_,i)=>{
 const lit=i===2||i===4
 let t=paint(358,512,(g,w,h)=>{
 const shade=g.createLinearGradient(0,0,85,512)
 shade.addColorStop(0,lit?'#4f2e21':'#1d292f')
 shade.addColorStop(.21,lit?'#d37539':'#395e6f')
 shade.addColorStop(.67,lit?'#e59b51':'#223643')
 shade.addColorStop(1,lit?'#573923':'#0d131b')
 g.fillStyle=shade;g.fillRect(0,0,w,h)
 let r=seeded(16742+i)
 for(let j=0;j<20;j++){
 let x=j*18,y=90+132*noise(j*.31,i+1)
 g.fillStyle=lit?'#48171641':'#b0def315';g.fillRect(x,y,18,512-y)}
 for(let j=0;j<2;j++){
 g.fillStyle=lit?'#451b1bc4':'#071c22b1'
 g.beginPath();g.moveTo(359*j,0)
 g.lineTo(j?233:118,0);g.quadraticCurveTo(j?289:54,232,j?348:15,330);g.lineTo(j?310:50,512);g.lineTo(359*j,512);g.fill()}
 if(i%3===0)for(let y=0;y<164;y+=17){g.fillStyle='#ffdaac63';g.fillRect(0,y,w,7)}
 g.globalAlpha=.6
 for(let j=0;j<240;j++){g.fillStyle='#efd08436';g.fillRect(r(0,357),0,r(.3,1),512)}
 })
 return mat(0xc8d7dc,.335,.47,{map:t,emissiveMap:t,emissive:lit?0xffde9c:0x9eaab9,emissiveIntensity:lit?1:.19})
})
const masonry=Array.from({length:4},(_,i)=>{
 let r=seeded(73464+i)
 let t=paint(512,512,(g,w,h)=>{
 g.fillStyle=['#d9b786','#b6ac8b','#c9694f','#e1b172'][i];g.fillRect(0,0,w,h)
 for(let k=0;k<8;k++){
 g.fillStyle='#5b2b1f26';g.fillRect(0,k*64,512,1.3)
 g.fillStyle='#6b3b2626'
 for(let j=0;j<4;j++)g.fillRect(j*150+(k%2?70:0),k*64,1,64)}
 for(let k=0;k<1500;k++){
 let x=r(-18,512),y=r(-19,512)
 g.fillStyle=r()<.5?'#5c240e0b':'#fbeec710'
 g.fillRect(x,y,r(6,82),r(2,27))
 }
 for(let k=0;k<130;k++){
 let x=r(0,512);g.fillStyle='#6435231b';g.fillRect(x,0,r(.6,3),r(5,79))}
 let shade=g.createLinearGradient(0,0,0,h)
 shade.addColorStop(0,'#2d1511aa');shade.addColorStop(.138,'#54402f05');shade.addColorStop(.754,'#24182004');shade.addColorStop(1,'#241821ae')
 g.fillStyle=shade;g.fillRect(0,0,w,h)
 let a=g.createLinearGradient(0,0,w,0)
 a.addColorStop(0,'#371d11aa');a.addColorStop(.123,'#2c140500');a.addColorStop(.911,'#2c140500');a.addColorStop(1,'#371d11aa')
 g.fillStyle=a;g.fillRect(0,0,w,h)
 })
 return mat(0xfdeac6,.753,0,{map:t,normalMap:cottonN,normalScale:new T.Vector2(.29,.29)})
})
const darkAwning=[slate,navy,carmine,walnut]
export function canopy(g,w,y,idx){
 let N=13,span=(w-.08)/N,r=seeded(163+idx*78)
 const side=darkAwning[idx%4]
 box(g,brass,0,y+.024,.15,w,.066,.147)
 let depth=1.061+.12*cos(idx),drop=.367
 for(let i=0;i<N;i++){
 let k=i%2?sheet:side,x=(i-6)*span
 let shape=new T.PlaneGeometry(span,1.0,6,9),pos=shape.attributes.position
 for(let n=0;n<pos.count;n++){
 let u=pos.getX(n),v=pos.getY(n)+.5
 pos.setXYZ(n,u,-v*drop-.101*sin(pi*v)+.023*cos(u/span*pi),v*depth)
 }
 shape.computeVertexNormals();mesh(g,shape,k,x,y,.197)
 let edge=new T.PlaneGeometry(span,.19,7,3),q=edge.attributes.position
 for(let n=0;n<q.count;n++){
 let u=q.getX(n),v=q.getY(n)
 q.setY(n,v-.062*cos(u/span*pi)+.009*cos(x))
 }
 edge.computeVertexNormals()
 let a=mesh(g,edge,k,x,y-drop-.062,.197+depth)
 a.rotation.x=r(-.06,.04)
 }
 for(let s of [-1,1]){
 let x=s*(w/2-.16)
 rod(g,patina,V(x,y-drop-.63,.215),V(x,y-drop-0.011,.168+depth),.026)
 rod(g,patina,V(x,y-drop-.018,.13),V(x,y-drop-.034,.179+depth),.03)
 }
 rod(g,brass,V(-w*.5,y-drop-.028,.169+depth),V(w*.5,y-drop-.028,.169+depth),.034)
}
export function storefront(g,w,h,id){
 let side=trim[id%4],r=seeded(7012*id+288)
 box(g,side,0,.898,.126,w-.094,1.824,.296)
 for(let k=-2;k<=2;k++){
 let x=k*(w-.29)/5
 box(g,walnut,x,.836,.28,w/5-.037,1.503,.062)
 pane(g,paneMaterial[(id+k+4)%6],x,.853,.32,w/5-.14,1.364)
 for(let s of [-1,1])box(g,limestone,x+s*(w/10-.067),.806,.364,.038,1.464,.063)
 box(g,frame,x,.674,.373,w/5-.076,.066,.075)
 box(g,brass,x,1.246,.366,w/5-.043,.025,.052)
 if(k!==0){
 let z=.413
 for(let j=0;j<8;j++){
 let l=r(.085,.301)
 box(g,[walnut,paper,carmine,fold,navy][Math.floor(r(0,5))],x+(j-3.5)*.084,.72+l/2,z,.074,l,.105).rotation.z=r(-.052,.07)
 }
 }
 }
 box(g,navy,0,1.608,.414,w-.12,.502,.244)
 pane(g,labels[id%labels.length],0,1.625,.544,w-.37,.48)
 for(let j of [-1,1]){
 let x=(w*.5-.337)*j
 box(g,iron,x,1.56,.613,.064,.42,.49)
 box(g,lamp,x,1.482,.799,.162,.26,.169)
 box(g,brass,x,1.631,.799,.23,.054,.21)
 box(g,navy,x,1.338,.799,.207,.062,.206)
 }
}
export function bay(g,x,y,w,k,id){
 const side=trim[id%4],r=seeded(924+id*39+k*771)
 box(g,walnut,x,y,.112,.933,1.48,.254)
 pane(g,paneMaterial[(k+id*3+5)%6],x,y,.258,.818,1.312)
 for(let j of [-1,1]){
 let ang=(.185+r(.16,.71))*j,xx=x+j*.467
 box(g,limestone,x+.416*j,y,.309,.053,1.384,.119)
 box(g,side,xx+.121*j,y,.486,.293,1.397,.084).rotation.y=-ang
 for(let l=0;l<9;l++) {
 let a=box(g,l%4?side:trim[(id+3)%4],xx+.112*j,y-.543+.134*l,.529,.241,.077,.075);a.rotation.set(.416,-ang,0,'YXZ')
 }
 for(let L of [-1,1])box(g,brass,xx+.035*j,y+.451*L,.425,.046,.057,.12)
 }
 box(g,sheet,x,y,.309,.034,1.322,.066)
 for(let l of [-1,0,1])box(g,fold,x,y+l*.417,.304,.84,.042,.063)
 box(g,frame,x,y+.765,.245,1.126,.101,.428)
 box(g,walnut,x,y-.821,.231,1.134,.14,.399)
 box(g,fold,x,y-.74,.294,1.15,.084,.608)
 if((k+id)%3===1){
 box(g,patina,x,y-.624,.576,.713,.172,.252)
 for(let n=0;n<14;n++){
 let u=x+r(-.333,.333),e=y-.51+r(.06,.232)
 tri(g,n%3?slate:teal,[u-.032,y-.622,.627],[u+.034,y-.622,.577],[u+r(-.155,.155),e,.702])
 if(n%3===2)box(g,rust,u+.016,e,.674,.067,.053,.054).rotation.z=r(-1,1)
 }
 }
}
export function flatten(dest,part){
 part.updateMatrix()
 for(const a of part.children.slice()){
 if(a.isGroup)flatten(part,a)
 }
 for(const a of part.children.slice()){
 a.applyMatrix4(part.matrix);dest.add(a)
 }
 part.removeFromParent()
}
export function casa(parent,x,y,z,w,h,id){
 let g=group(parent,x,y,z),side=trim[id%4],d=2.753,r=seeded(17825+id*54)
 let peak=id%2===0?1.12:.238
 box(g,masonry[id%4],0,h*.5,-d*.5,w,h,d)
 if(id%3===1)pane(g,news[id%5],0,h*.638,.014,w-.067,h*.447)
 tri(g,news[(id+1)%5],[-w*.5,h,.033],[0,h+peak,.033],[w*.5,h,.033])
 for(let j of [-1,1]){
 let slope=Math.atan2(peak,w*.5),len=Math.hypot(w*.5,peak)
 const e=box(g,side,j*w*.25,h+peak*.5,-d*.5,len+.392,.137,d+.813)
 e.rotation.z=-j*slope
 for(let k=0;k<7;k++)box(g,k%2?walnut:side,j*w*.25,h+peak*.5+.109,-d*.5+(k-3)*.527,len+.348,.084,.113).rotation.z=e.rotation.z
 box(g,limestone,j*(w*.5-.104),h*.5,.087,.207,h,.233)
 for(let n=0;n<10;n++)box(g,frame,j*(w*.5-.122),.531*n+.208,.173,.244,.193,.136)
 }
 box(g,navy,0,h,.226,w+.376,.226,.456)
 box(g,fold,0,h-.172,.19,w+.152,.113,.39)
 for(let j=-7;j<=7;j++)box(g,limestone,j*w/16,h-.295,.212,.118,.217,.227)
 const rows=h>5.99?2:1,cols=3
 for(let j=0;j<rows;j++){
 let yy=h-1.253-j*1.865
 box(g,side,0,yy-.882,.165,w+.142,.186,.29)
 for(let k=0;k<cols;k++)bay(g,(k-1)*1.451,yy,w,k+j*3,id)
 if(id%2===0&&j===0){
 let level=yy-.831
 box(g,walnut,0,level,.57,w,.122,1.09)
 for(let pos of [.08,.66]){
 rod(g,patina,V(-w*.5,level+pos,1.033),V(w*.5,level+pos,1.033),.025)}
 for(let n=-13;n<=13;n++)box(g,iron,n*w/27,level+.363,1.032,.023,.619,.048)
 }
 }
 let base=group(g,0,1.237,0);storefront(base,w,h,id);canopy(base,w,1.934,id);flatten(g,base)
 // A narrow return window and inset newsprint along the exposed end walls.
 for(let s of [-1,1]){
 let annex=group(g,s*(w*.5+.018),0,-d/2);annex.rotation.y=pi/2*s
 pane(annex,news[(id+3)%5],0,h*.535,0,d*.917,h*.827)
 bay(annex,0,h-1.27,w,0,id)
 box(annex,walnut,0,2.079,.089,d*.88,1.988,.091)
 pane(annex,labels[id%labels.length],0,2.1,.138,d*.847,.68)
 flatten(g,annex)
 }
 let cx=-w*.298
 box(g,carmine,cx,h+.824,-.73,.491,1.65,.528)
 for(let n=0;n<6;n++)box(g,frame,cx,h+.6+.188*n,-.73,.506,.031,.545)
 box(g,walnut,cx,h+1.68,-.73,.65,.165,.69)
 box(g,fold,cx,h+1.777,-.73,.59,.071,.654)
 bake(g)
 return g
}
