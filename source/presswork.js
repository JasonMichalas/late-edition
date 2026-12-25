// The colour, glancing highlight width and displaced print edge all come from the same press plate.
import {T,pi,tau,sin,cos,abs,clamp,sat,mix,smooth,fade,V,seeded,mat,group,mesh,box,oval,drum,rod,thread,tri,quad,bake,contact,stock,ink,paper,brass,dark,teal,verm,blue,sheet,cottonN,news,fold,noise,paint,imprint,text} from './workshop.js'
const palette=[
 ['#192733','#a62419','#ede1c5','THE MORNING FLIGHT','FRIDAY   24   APRIL   /   FIRST EDITION','COURIER TAKES TO THE SKIES'],
 ['#413122','#782d1a','#d2aa70','The Old Gazette','THE ARCHIVE   /   17   SEPTEMBER   1893','The vanishing winter colony'],
 ['#163343','#a82e23','#c8d6d3','COASTAL WEATHER','WEATHER   SERVICE   /   BAY   DISTRICT','EAST WIND BRINGS SHOWERS'],
 ['#172734','#b42b20','#f1e4c9','LATE EDITION','LATEST   FROM   THE   PRESS   /   N°   17','TOWN AWAITS A CORRECTION']
]
const titles=[
 ['First wing across the bay','A letter for the press','Sunrise at the quays','Eastbound traffic'],
 ['One hundred winters','A naturalist’s notes','An atlas of flight','The first printing'],
 ['Ferry boats return','Wind shifts east','A change of pressure','Heavy rain at sea'],
 ['The missing word','A correction arrives','New flight record','Delivery at dusk']
]
const stories=[
 'At six this morning the first wing swung out across the bay. Nobody looked up until the lights along the pier began to move. The city had left the ground with its clocks running, and breakfast in all the windows. The message in the parcel had been delayed by a curious misprint.',
 'In the autumn of the year the colony gathered at the river mouth. Our correspondent, a patient observer of the great migration, saw the wings move as one in the first light of dawn. He wrote down the number of the birds on a slip of common paper and pinned it inside his coat.',
 'A light fall of rain is expected over the eastern district after the change of wind. Boatmen have been advised to keep the near shore in sight until the bank of cloud has lifted. An hour of clear air may follow, with good visibility along the southern route.',
 'The press has been held for a correction to the late edition. A courier was seen crossing the rooftops above the town carrying a single word in a scarlet dispatch bag. The editor has placed a watch at the last window on the square and awaits the arrival of the letter.'
]
const archiveTitles=[['A passage to the north','The King of Cranes','From the air','Bay dispatch'],['The large expedition','The morning song','In other towns','The weekly post']]
function typeset(g,id,k,x,y,variant){
 let words=stories[id].split(' '),i=(17*k+variant*23+id*13)%words.length
 g.font=(id===1?'16px Georgia':'15px Georgia')
 g.fillStyle=id===1?'#432e22e6':'#26333be3';g.textAlign='left'
 for(let row=0;y<1097;y+=17.4,row++){
 let line=[],w=0,limit=(row%12===11?218:325)
 while(w<limit){
 let word=words[i%words.length],len=g.measureText(word).width
 if(w+len>limit)break
 line.push([word,len]);w+=len+3;i++}
 let sep=(limit-(w-3*line.length))/Math.max(1,line.length-1)
 let u=x
 for(let [word,len] of line){g.fillText(word,u,y);u+=len+sep}
 }
}
function inkArt(g,id,w,h,variant=0){
 let [black,red,base,name,date,story]=palette[id]
 const r=seeded(id*3751+6217+variant*612)
 if(variant){
 date=variant===1?'THE ARCHIVE   /   9   OCTOBER   1887':'THE ARCHIVE   /   6   MARCH   1914'
 name=variant===1?'The Evening Star':'Air Mail Journal'
 story=variant===1?'Strange wings over the bay':'The year of the long crossing'
 }
 const line=(x,y,l,b,col=black)=>{g.fillStyle=col;g.fillRect(x,y,l,b)}
 g.fillStyle=base;g.fillRect(0,0,w,h)
 g.save();g.scale(w/1600,h/1200)
 for(let x of [51,1549]){line(x,41,2,1118);line(x-4,41,1,1118)}
 for(let y of [41,1157]){line(43,y,1514,2);line(43,y-5,1514,1)}
 for(let y of [93,310,322,421,1111])line(81,y,1438,y===310?6:2)
 for(let x of [136,1464]){
  g.strokeStyle=black;g.lineWidth=2;g.beginPath();g.arc(x,64,14,0,tau);g.stroke();line(x-11,64,22,1);line(x,53,1,22)
 }
 text(g,date,800,77,29,black,1080)
 text(g,name,800,263,203,black,1412,'Georgia')
 text(g,story,800,399,74,id===1?black:red,1297)
 let x0=83
 for(let k=0;k<4;k++){
 let x=x0+k*364,y=452
 if(k)line(x-14,436,1.35,653)
 text(g,variant?archiveTitles[variant-1][k]:titles[id][k],x,y+27,39,black,328,'Georgia','left')
 line(x,y+47,327,1.3);y+=70
 if(k===1||k===(variant===2?3:2)){
 g.save();g.beginPath();g.rect(x,y,328,202);g.clip()
 for(let n=0;n<63;n++){
 let z=n*3.4
 g.lineWidth=r(.68,1.8);g.strokeStyle=black;g.beginPath()
 for(let a=0;a<345;a+=2.4){
 let b=y+z+sin(a*.027+k)*cos(n*.085)*36+sin(n*.036+a*.01)*17+8*noise(a*.068,n*.06)
 g.lineTo(x+a,b)}
 g.stroke()
 }
 if(k===1){g.fillStyle=base;g.beginPath();g.arc(x+204,y+79,43,0,tau);g.fill()}
 g.fillStyle=black
 for(let i=0;i<5;i++){
 let xx=x+r(30,239),yy=y+r(40,195)
 g.beginPath();g.moveTo(xx,yy);g.lineTo(xx-27,yy-12);g.lineTo(xx+6,yy-6);g.lineTo(xx+30,yy-29);g.lineTo(xx+9,yy);g.fill()}
 g.restore();y+=231
 }
 typeset(g,id,k,x,y+12,variant)
 }
 text(g,'PRICE  TWO  CENTS      •      PRINTED  IN  THE  AIR      •      VOL.  LXIV      •      THE  MORNING  PRESS',800,1141,18,black,1320,'Arial')
 if(id===1||id===3){
 g.translate(variant===1?413:1260,variant===2?722:846);g.rotate(variant===1?.165:-.255);g.strokeStyle=red;g.lineWidth=6
 g.strokeRect(-197,-66,394,132);g.lineWidth=2;g.strokeRect(-189,-57,378,114)
 text(g,id===1?'ARCHIVE':'URGENT',0,26,74,red,348,'Arial')
 }
 g.restore()
}
const W=1024,H=768
// A common height field for the surface of stock, with fine fibres, two large creases and crushed edges.
function body(){
 let base=new Float32Array(W*H),r=seeded(27597)
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
 let u=x/W,v=y/H
 let u0=u+.0035*noise(v*21,2.4),v0=v+.004*noise(4,u*23)
 let fx=abs(u0-.502)*W,fy=abs(v0-.383)*H
 let fold=Math.max(0,1-fx/11)*6+Math.max(0,1-fy/7)*4.3
 let ripple=noise(12*u+2.7*noise(5*u,5*v),16*v)*4.2+noise(47*u,57*v)*1.6+noise(231*u,130*v)*.81
 base[x+y*W]=18+ripple-fold+r(-.48,.5)
 }
 return base
}
const basis=body()
function make(id,variant=0){
 const r=seeded(421+id+variant*871),antique=id===1,damp=id===2
 let map=paint(W*2,H*2,(g,w,h)=>{
 inkArt(g,id,w,h,variant)
 if(antique){
 let stain=g.createRadialGradient(w/2,h/2,115,w/2,h/2,w*.624)
 stain.addColorStop(.0,'#fffac43e');stain.addColorStop(.703,'#86522908');stain.addColorStop(.83,'#60341621');stain.addColorStop(1,'#4820066b')
 g.fillStyle=stain;g.fillRect(0,0,w,h)
 for(let i=0;i<2250;i++){
 let xx=r(0,w),yy=r(0,h),s=r(.25,4.7)
 if(i<1270)xx=i%2?r(0,w*.1):r(w*.88,w)
 g.fillStyle=i%3?'#894f1936':'#7a361c1f';g.beginPath();g.ellipse(xx,yy,s,.75*s,r(0,6),0,tau);g.fill()
 }
 for(let i=0;i<390;i++){
 let rad=r(3,78),x=r(0,w),y=r(0,h)
 if(i<220)y=r()<.5?r(0,140):h-r(0,148)
 const b=g.createRadialGradient(x,y,1,x,y,rad)
 b.addColorStop(0,'#74290522');b.addColorStop(.8,'#6127060e');b.addColorStop(.91,'#74330311');b.addColorStop(1,'#813c0c00')
 g.fillStyle=b;g.fillRect(x-rad,y-rad,2*rad,2*rad)
 }
 for(let i=0;i<3;i++){g.strokeStyle='#5e230d38';g.lineWidth=3+i*2;g.beginPath();g.arc(360,1128,223+i*5,r(0,2.4),tau-r(0,2));g.stroke()}
 }
 if(damp)for(let i=0;i<92;i++){
 let x=r(0,w),y=r(0,h),R=r(4,19)
 let pat=g.createRadialGradient(x,y,.1,x,y,R);pat.addColorStop(0,'#0e29384a');pat.addColorStop(.91,'#15233962');pat.addColorStop(1,'#26262c00')
 g.fillStyle=pat;g.fillRect(x-R,y-R,2*R,2*R)
 }
 for(let i=0;i<52000;i++){
 g.fillStyle=i%2?'#250e0625':'#fff4cd47'
 g.fillRect(r(0,w),r(0,h),r(.3,4),r(.5,1.4))}
 for(let k=0;k<2;k++){
 let x=k?0:w*.502,y=k?h*.383:0
 let grad=g.createLinearGradient(x-(!k)*36,y-k*17,x+(!k)*36,y+k*17)
 for(let [a,c] of [[0,'#57250400'],[.47,'#69370827'],[.509,'#40240759'],[.54,'#ffffff51'],[1,'#ffffff00']])grad.addColorStop(a,c)
 g.fillStyle=grad;g.fillRect(0,0,w,h)}
 })
 const info=paint(W,H,(g,w,h)=>g.drawImage(map.image,0,0,w,h),true)
 let ctx=info.image.getContext('2d'),src=ctx.getImageData(0,0,W,H),d=src.data,heights=new Float32Array(basis.length)
 for(let i=0;i<heights.length;i++){
 let k=i*4,ink=1-fade(55,antique?157:194,d[k+1])
 let u=i%W,v=(i-u)/W,edge=Math.min(u,W-1-u,v,H-v)
 let age=sat((basis[i]-17.95)*.14),aoed=1-fade(0,antique?65:34,edge)
 d[k]=255-aoed*(antique?68:38)-(1-age)*(antique?41:23)-ink*9
 d[k+1]=(damp?83:antique?209:167)+age*41-ink*(antique?19:46)
 d[k+2]=193+age*56
 heights[i]=basis[i]*(antique?.9:.63)-ink*1.52-aoed*.57
 }
 ctx.putImageData(src,0,0);info.needsUpdate=true
 let normal=paint(W,H,(g,w,h)=>{
 let im=g.createImageData(w,h),a=im.data
 for(let i=0;i<w*h;i++){
 let k=i*4
 a[k]=128+((heights[i-1]-heights[i+1])||0)*42
 a[k+1]=128+((heights[i+w]-heights[i-w])||0)*42;a[k+2]=246;a[k+3]=255}
 g.putImageData(im,0,0)},true)
 let m=mat(0xffffff,.99,0,{map,roughnessMap:info,aoMap:info,normalMap:normal,normalScale:new T.Vector2(.47,.47)})
 m.aoMapIntensity=1
 return m
}
const papers=palette.map((a,i)=>make(i)),archive=[papers[1],make(1,1),make(1,2)]
export const rainInk=papers[2].map
export const ageOf=i=>[0,0,0,0,1,1,1,2,2,3,3,3,3,1,1,0,3,3][i]||0
const antiqueScale=id=>id===1?.637:1
export function pavement(p,index,j,x,w){
 let id=ageOf(index),m=id===1?archive[(j+index+2)%3]:papers[id]
 // Deck collider coincides with the middle. Turn over the two free edges. 
 let g=new T.PlaneGeometry(w,3.54,34,26),attr=g.attributes.position
 for(let i=0;i<attr.count;i++){
 let u=attr.getX(i),v=attr.getY(i)
 let cr=fade(1.02,1.78,abs(v)),side=fade(w*.36,w*.51,abs(u))
 let brittle=id===1?fade(1.34,1.77,abs(v)):0
 let ageCut=brittle*(.015+.054*noise(38*u,6*x)+.027*noise(u*12,5))
 let corner=fade(w*.298,w*.501,abs(u))*brittle
 attr.setY(i,v-Math.sign(v)*ageCut)
 let lift=.14*corner*(.55+.45*sin(u*6+x))+cr*(.019+.097*noise(x+u*1.75,v*.85)+side*.192)
 let n=(noise(u+5,v*2)-.5)*.014
 attr.setZ(i,lift+n*cr+.004*sin(u*5+v)*side)
 }
 g.computeVertexNormals()
 let a=mesh(p,g,m,x,.006,-.55);a.rotation.x=-pi/2
 // The free edge breathes with wind and response to the nearest contact.
 // Keep a flat strip around the actual planted feet. Do not bend the collider away from them.
 if(id!==2&&j%2===0){
 a.userData.dynamic=true
 let verts=[]
 for(let k=0;k<attr.count;k++){
 let offset=attr.getY(k),u=attr.getX(k)
 let amt=fade(offset<0?1.002:1.381,1.77,abs(offset))
 if(amt===0)continue
 verts.push([k,u,offset,attr.getZ(k),amt])
 }
 let clock=-1
 p.userData.twitch??=[]
 p.userData.twitch.push((t,xpos)=>{
 let dx=xpos-x
 if(abs(dx)>w+5||clock===t)return
 clock=t
 for(let [k,u,v,z,c] of verts){
 let phi=sin(.91*u+t*4.838+index)+.498*sin(u*3.79-t*6.35)
 let footfall=Math.exp(-.831*(dx-u-1.11)**2)
 let flutter=(.049+.032*phi+.076*footfall)*(antiqueScale(id))*c
 attr.setZ(k,z+flutter)
 attr.setY(k,v-Math.sign(v)*flutter*.351)
 }
 attr.needsUpdate=true
 })
 }
 // This edge is where the eye can read the individual leaves of the book.
 for(let k=0;k<3;k++){
 let z=1.145+k*.014,y=-.078+.024*k
 let tab=mesh(p,new T.PlaneGeometry(w,.128,22,3),k===2?sheet:fold,x,y,z)
 let b=tab.geometry.attributes.position
 for(let t=0;t<b.count;t++)b.setZ(t,.026*sin(2.4*b.getX(t)+.3*k)+.006*sin(13*b.getX(t)))
 tab.geometry.computeVertexNormals();tab.rotation.x=-.58
 }
}
