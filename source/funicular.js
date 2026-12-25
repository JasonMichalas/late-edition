import {T,V,pi,tau,sin,cos,abs,clamp,sat,mix,fade,mat,group,mesh,pane,box,oval,drum,rod,thread,tri,quad,bake,ink,paper,brass,dark,teal,verm,blue,sheet,cottonN,news,fold,imprint,text,paint,stock,seeded} from './workshop.js'
const green=mat(0x174d45,.39,.39,{normalMap:cottonN,normalScale:new T.Vector2(.116,.113)})
const claret=mat(0x972d19,.388,.427,{normalMap:cottonN,normalScale:new T.Vector2(.118,.118)})
const bronze=mat(0xc2874a,.39,.682),rodM=mat(0x242737,.474,.38),rim=mat(0xfae0aa,.43,.13),oak=stock(0x7d4725)
const glass=mat(0x1e4d59,.197,.482,{emissive:0x565038,emissiveIntensity:.236})
const bulb=mat(0xe4c491,.193,.037,{emissive:0xffae42,emissiveIntensity:2.17})
const routes=['ARCHIVES     •     CITY PRESS','17   /   THE OLD GAZETTE','PARCELS     &     MAIL','AIR LINE    Nº   03']
const signs=routes.map((s,i)=>mat(0xffffff,.48,.121,{map:paint(1024,176,(g,w,h)=>{
 g.fillStyle=i%2?'#721909':'#143833';g.fillRect(0,0,w,h)
 g.strokeStyle='#e7b46b';g.lineWidth=7;g.strokeRect(6,6,w-12,h-12)
 g.lineWidth=2;g.strokeRect(17,17,w-34,h-34)
 text(g,s,w*.5,123,107,'#ffeecc',w-82)
})}))
function pulley(p,x,y,z,r){
 for(let [m,s,h,dz] of [[rodM,1,.156,0],[bronze,.885,.046,.09],[rodM,.691,.027,.12],[brass,.241,.077,.136]]){
 drum(p,m,x,y,z+dz,s*r,h,24).rotation.x=.5*pi}
 for(let i=0;i<8;i++){
 let a=i*tau/8
 box(p,bronze,x+.451*r*sin(a),y+.451*r*cos(a),z+.146,.029,.67*r,.034).rotation.z=-a
 }
}
function car(parent,len,variant,extra=false){
 let p=group(parent),painted=variant%2?claret:green
 // Three quarter round roof fascia, rain lip and riveted waist.
 box(p,painted,0,-1.691,0,len-.22,2.7,2.512,.212)
 box(p,oak,0,-1.243,0,len-.11,1.704,2.564,.09)
 box(p,green,0,-.224,0,len+.012,.364,2.847,.129)
 for(let [y,h,d,m] of [[-.065,.062,2.891,bronze],[-.367,.072,2.784,rim],[-.43,.033,2.782,bronze],[-1.966,.081,2.679,rim],[-2.045,.039,2.679,bronze],[-2.901,.058,2.58,bronze],[-3.034,.093,2.515,rodM]]){
 box(p,m,0,y,0,len-.066,h,d)
 }
 let n=Math.max(6,Math.round(len/1.125)),w=(len-.482)/n
 for(let k=0;k<n;k++){
 let x=w*(k-(n-1)*.5)
 const door=k===0||k===n-1
 box(p,door?oak:rim,x,-1.212,1.295,w-.073,1.463,.065)
 box(p,glass,x,-1.178,1.346,w-.149,1.288,.081)
 box(p,bronze,x,-.89,1.404,w-.153,.043,.045)
 box(p,bronze,x,-1.173,1.402,.031,1.236,.05)
 box(p,rodM,x,-1.874,1.409,w-.069,.054,.072)
 box(p,brass,x,-1.963,1.385,w-.075,.037,.081)
 // Ivory canvas blinds with aged paper ads.
 let size=.16+.073*sin(k*9)
 box(p,fold,x,-.545-size*.5,1.417,w-.16,size,.042)
 box(p,rodM,x,-.545-size,1.416,w-.144,.023,.039)
 if(!door){
 box(p,bronze,x,-2.476,1.235,w-.068,.739,.073)
 box(p,painted,x,-2.476,1.275,w-.132,.655,.041)
 if(k===1||k===n-2) pane(p,news[3],x,-2.478,1.315,w-.211,.545)
 for(let j of [-1,1])oval(p,bronze,x+j*(w*.5-.123),-2.453,1.314,.024,.024,.013)
 }else{
 box(p,oak,x,-2.458,1.297,w-.038,.866,.06)
 for(let j of [-1,1]){
 box(p,brass,x+j*w*.42,-1.671,1.444,.022,2.405,.051)
 box(p,rodM,x+j*w*.203,-2.46,1.356,w*.334,.626,.071)
 box(p,painted,x+j*w*.203,-2.46,1.393,w*.287,.57,.055)}
 for(let j=0;j<2;j++)box(p,rodM,x,-3.04-j*.146,1.267+j*.158,w+.08,.047,.18)
 }
 for(let j=0;j<5;j++)box(p,bronze,x+w*(j-2)/5,-.227,1.423,.032,.035,.034)
 }
 let span=Math.min(len-2.99,4.23)
 box(p,rodM,0,-2.462,1.333,span+.143,.763,.092)
 pane(p,signs[variant],0,-2.457,1.392,span,.679)
 for(let s of [-1,1]){
 let x=(len*.5-.087)*s
 box(p,rim,x,-1.263,0,.117,1.45,2.145)
 for(let a of [-1,1]){
 box(p,glass,x+.088*s,-1.26,.513*a,.092,1.325,.938)
 box(p,rodM,x+.138*s,-1.031,.513*a,.052,.045,.993)
 box(p,painted,x+.035*s,-2.385,.765*a,.196,.735,.764)
 for(let [m,r,k] of [[bronze,.166,.18],[rodM,.135,.215],[bulb,.125,.246]])drum(p,m,x+s*k,-2.346,.787*a,r,.084,18).rotation.z=pi/2
 }
 box(p,bronze,x+.182*s,-2.951,0,.179,.104,2.63)
 box(p,rodM,x,-3.192,0,.88,.211,.398)
 box(p,rodM,.55*x,-3.172,0,1.889,.316,1.977)
 for(let j of [-1,1])pulley(p,.55*x+j*.627,-3.273,1.016,.366)
 box(p,rodM,0,-3.646,1.032*s,len+.294,.066,.094)
 }
 box(p,rodM,0,-3.224,0,2.16,.333,1.76)
 for(let i=0;i<9;i++)box(p,bronze,(i-4)*.21,-3.236,.9,.03,.254,.052)
 bake(p)
 return p
}
function bracket(p,x,y,z,s){
 let bracket=group(p,x,y,z)
 for(let side of [-1,1]){
 rod(bracket,rodM,V(side*1.351,-2.616,0),V(side*.162,-.287,0),.078,.043)
 rod(bracket,bronze,V(side*1.314,-2.701,.041),V(side*.053,-.595,.041),.026,.018)
 box(bracket,rodM,side*1.31,-2.747,0,.611,.221,.313)
 for(let k=0;k<4;k++)drum(bracket,brass,side*1.31,-2.58+.057*k,0,.123,.02,10)
 pulley(bracket,side*.35,0,0,.298)
 }
 box(bracket,rodM,0,-.286,.151,1.538,.196,.312)
 box(bracket,bronze,0,-.284,.318,1.159,.062,.025)
 bake(bracket)
}
export function line(g,def){
 const l=def.len,other=def.i===13,mid=l*.5
 // One pair of antique cars carries the newspaper road. The rig, page and collision plane move together.
 for(let j=0;j<2;j++){
 let a=car(g,mid-.466,other?2:0)
 a.position.set((.5+j)*mid,-.199,-.242)
 }
 const fixed=group(g)
 for(let z of [.994,-1.34]){
 box(fixed,bronze,mid,-.252,z,l,.083,.162)
 box(fixed,rodM,mid,-3.864,z,l+.438,.128,.145)
 }
 for(let x=0;x<l;x+=.631){
 box(fixed,oak,x,-3.978,-.162,.166,.097,3.271)
 }
 for(let z of [-3.73,-2.975]){
 let path=[]
 for(let j=-5;j<=5;j++)path.push(V(mid+j*(mid+.55)/5,4.322+.000235*(j*(mid+.55)/5)**2,z))
 thread(fixed,rodM,path,.027,5)
 for(let s of [-1,1]){
 let x=mid+(mid+.55)*s
 rod(fixed,brass,V(x,4.417,z),V(x,-3.287,z),.052,.134)
 rod(fixed,rodM,V(x,-2.613,z),V(mid+(mid-.872)*s,-3.806,.048),.068,.121)
 }
 }
 bake(fixed)
 let aerial=group(g),tr=car(aerial,8.85,other?3:1,true)
 for(let x of [-2.386,2.386])bracket(tr,x,2.85,0,1)
 aerial.position.z=-3.544
 return q=>{
 let u=q.x-def.x,delta=(mid-u)*.828+(other?1:-.83)
 let v=mid+delta
 aerial.position.x=v
 aerial.position.y=1.729+delta*delta*.000235+.048*sin(q.age*2.311)
 aerial.rotation.z=-.014+.027*cos(q.age*2)
 aerial.rotation.x=.021*sin(q.age*1.77)
 }
}

