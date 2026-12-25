import {T,V,pi,tau,sin,cos,abs,clamp,sat,mix,smooth,fade,mat,group,mesh,pane,box,oval,drum,rod,thread,tri,quad,bake,ink,paper,brass,dark,teal,verm,blue,sheet,cottonN,news,fold,imprint,text} from './workshop.js'
const black=mat(0x191a1d,.36,.63),paint=mat(0x194446,.28,.46,{normalMap:cottonN,normalScale:new T.Vector2(.116,.116)}),ring=mat(0xdcb57a,.286,.76)
const oxide=mat(0x82311d,.364,.49),base=mat(0x543b2d,.56,.58),rubber=mat(0x23201e,.707,.131)
let labels=['EXPRESS','THE POST','TRANSIT','FOR SALE','RAIN','STOP PRESS','GAZETTE','EDITION','OUTBOUND','MAIL','CITY'].map((a,i)=>imprint(768,302,(g,w,h)=>{
 g.fillStyle=i%3===0?'#142d37':'#7e261b'
 g.fillRect(7,8,w-14,h-16);g.strokeStyle='#e2b464';g.lineWidth=3
 g.strokeRect(21,22,w-42,h-44)
 text(g,a,384,190,124,'#fff0c8',629)
 text(g,'PRESS   N°   '+('0'+(i+1)).slice(-2),384,73,28,'#e8c48a',537,'Arial')
 text(g,'THE  MORNING  FLIGHT',384,245,24,'#edc290',605,'Arial')
}))
function sprocket(g,x,y,z,r,side,detailed){
 const axis=(m,x,y,z,r,l,n=22)=>rod(g,m,V(x,y,z),V(x,y,z+side*l),r,r,n)
 axis(black,x,y,z,r,.092,36)
 axis(brass,x,y,z+side*.093,r*.859,.021,36)
 axis(black,x,y,z+side*.115,r*.719,.027,36)
 axis(ring,x,y,z+side*.143,r*.337,.063)
 axis(base,x,y,z+side*.206,r*.219,.029,6)
 for(let n=0;n<12;n++){
 let a=n*tau/12
 box(g,brass,x+sin(a)*r*.987,y+cos(a)*r*.987,z+side*.056,r*.219,r*.241,.074).rotation.z=-a
 if(detailed)axis(ring,x+sin(a)*r*.529,y+cos(a)*r*.529,z+side*.139,.011,.015,6)
 }
}
export function machine(scene,h,index,x){
 let mast=group(scene,x,0,0),body=group(mast,0,0,0),w=h.width,t=group(body)
 const color=index%2?oxide:paint,crush=h.type==='stamp',front=.617
 // Perforated backing bracket. Keep the whole moving beam clear of the head path.
 for(let s of [-1,1]){
 let a=s*(w/2-.224)
 box(mast,black,a,2.073,-1.233,.184,4.217,.353)
 box(mast,ring,a,2.173,-1.037,.064,3.737,.06)
 for(let i=0;i<8;i++)box(mast,base,a,.434*i+.37,-1.016,.136,.045,.089)
 box(mast,color,a,.151,-1.227,.396,.306,.57)
 box(mast,black,a,.307,-1.209,.284,.064,.503)
 rod(mast,brass,V(a,3.376,-1.224),V(a,4.158,.364),.048,.056)
 rod(mast,black,V(a,4.152,-1.22),V(a,4.152,.387),.088)
 rod(mast,ring,V(a,4.146,.146),V(a,2.586,.146),.078)
 rod(t,black,V(a,2.033,.146),V(a,3.103,.146),.123)
 for(let j=0;j<5;j++)rod(t,j===0?brass:base,V(a,2.19+.169*j,.146),V(a,2.239+.169*j,.146),.143)
 rod(t,color,V(a,2.056,-1.194),V(a,2.056,.51),.111)
 }
 box(mast,color,0,4.14,-.153,w+.035,.194,1.303,.032)
 box(mast,ring,0,4.162,.512,w+.082,.055,.063)
 box(t,black,0,1.134,-.323,w,.14,1.96,.041)
 box(t,color,0,1.282,-.339,w+.098,.164,2.012,.037)
 box(t,ring,0,1.185,-.359,w+.123,.035,2.094)
 box(t,color,0,1.667,-.308,w*.944,.593,1.834,.043)
 box(t,brass,0,1.965,-.303,w+.023,.043,1.954,.019)
 box(t,black,0,2.041,-.329,w+.05,.111,1.925,.033)
 box(t,black,0,1.657,front,w*.854,.508,.1,.047)
 pane(t,labels[index],0,1.66,front+.056,w*.816,.46)
 for(let s of [-1,1]){
 let u=s*(w*.5-.056)
 for(let j=0;j<3;j++)rod(t,brass,V(u,1.381+.216*j,front-.047),V(u,1.381+.216*j,front+.052),.032,.032,6)
 for(let j=0;j<12;j++)box(t,black,u+s*.03,1.671,-1.154+j*.135,.074,.376,.039)
 sprocket(t,u*.674,2.209,front-.47,.148,1,true)
 }
 for(let n=0;n<18;n++)box(t,n%2?black:verm,(n-8.5)*.081,1.124,.666,.061,.092,.032).rotation.z=-.42
 let axle=null
 if(crush){
 axle=group(t,0,2.81,.441)
 sprocket(axle,0,0,0,.362,1,true);bake(axle)
 }
 bake(mast);bake(t)
 return q=>{
 let d=h.x-q.x
 const lower=fade(5.89,2.29,d)*(1-fade(1.63,3.55,-d))
 const drop=crush?.773*(1-fade(5.72,1.121,d)*(1-fade(1.661,3.54,-d))):(1-lower)*.612
 body.position.y=drop
 if(crush)axle.rotation.z=2.14*q.age+drop*3.79
 if(q.dead&&abs(d)<1.02&&q.crushed!=='INK')body.position.y=drop-(1.024+drop)*fade(1.532,1.226,q.dead)
 }
}

