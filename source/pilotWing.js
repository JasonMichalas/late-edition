import {T,V,group,tri,quad,box,rod,thread,mesh,oval,drum,pi,tau,sin,cos,abs,fade,bump,mix,mat,bake,ink,fold,verm,sheet,paper,teal,news,imprint,text} from './workshop.js'
// An older crane carries the sepia issue. The far wing, neck, eyelid and bill fold independently.
export function pilotWing(g){
 const spot=[11.6,-1.69,-3.05],n=group(g,...spot),base=group(g),p=group(n),w=group(g,8,-.52,-2.36)
 let materials=[paper,news[3],sheet,verm,ink]
 for(let j of [-1,1]){
 const root=[8,-.468,-2.22+j*.48],rump=[1.36,-.864,-2.17+j*.18],chest=[14.45,-1.39,-2.51+j*.18]
 tri(base,news[4],root,[7.1,-4.43,-2.21],rump)
 tri(base,sheet,root,chest,[7.1,-4.43,-2.21])
 tri(base,paper,root,[9,-.173,-1.3],chest)
 tri(base,fold,rump,[4.39,-.14,-1.35],root)
 tri(base,paper,root,[4.39,-.14,-1.35],[9,-.173,-1.3])
 const back=[-2,-.53,.39*j],head=[2.6,5.75,.23*j],front=[2.19,-.4,.74*j],chin=[4.157,5.43,.29*j],throat=[2.71,2.664,.622*j]
 quad(p,news[2],back,front,chin,head)
 tri(p,sheet,head,chin,[3.32,6.17,.071*j])
 tri(p,verm,head,[3.35,6.187,.07*j],[4.173,5.936,.18*j])
 tri(p,paper,head,[4.173,5.936,.18*j],[4.425,5.498,.061*j])
 tri(p,paper,head,[4.425,5.498,.061*j],[3.032,5.179,.313*j])
 tri(p,fold,chin,front,throat)
 tri(p,sheet,throat,front,[-1.85,-.251,.77*j])
 tri(p,ink,[4.084,5.595,.256*j],[4.289,5.631,.202*j],[4.132,5.481,.281*j])
 tri(p,verm,[3.264,6.17,.074*j],[2.774,5.813,.245*j],[3.239,5.814,.25*j])
 tri(p,verm,[2.795,5.786,.246*j],[2.161,4.992,.351*j],[3.294,5.829,.248*j])
 tri(p,fold,[-2,-.53,.39*j],[2.6,5.75,.23*j],[.443,1,.896*j])
 tri(p,news[3],[-1.82,-.531,.394*j],[2.63,5.712,.231*j],[3.18,5.237,.366*j])
 }
 quad(p,fold,[2.19,-.4,.74],[2.19,-.4,-.74],[4.157,5.43,-.29],[4.157,5.43,.29])
 tri(p,paper,[2.612,5.751,-.233],[2.612,5.751,.233],[3.32,6.17,0])
 let eye=group(n,3.669,5.648,.295)
 // The admission ring doubles as the O in the masthead.
 const cipher=imprint(800,192,(c,w,h)=>{
 c.fillStyle='#192737';c.fillRect(4,8,w-8,6);c.fillRect(4,177,w-8,2)
 text(c,'CITY  P    ST',401,148,142,'#142433',749)
 })
 quad(p,cipher,[2.52,5.421,.348],[4.181,5.421,.371],[4.181,5.874,.301],[2.52,5.874,.274])
 eye.position.set(3.652,5.644,.357)
 oval(eye,ink,0,0,.014,.134,.159,.039)
 oval(eye,paper,0,0,.028,.105,.127,.046)
 oval(eye,ink,.028,-.008,.05,.083,.101,.038)
 oval(eye,paper,.052,.04,.096,.018,.018,.011)
 const beak=[]
 for(let k of [-1,1]){
 let b=group(n,4.082,5.529,0)
 let tip=[3.195,-.148,0],heel=[-.11,k*.386,0],inner=[.043,0,0]
 for(let j of [-1,1]){
 let corner=[.019,k*.013,.24*j]
 tri(b,k>0?ink:teal,corner,tip,heel)
 tri(b,verm,corner,tip,inner)
 tri(b,fold,corner,inner,heel)
 tri(b,ink,corner,[.356,k*.291,.022*j],tip)
 }
 bake(b);beak.push(b)
 }
 const tip=[-6,.37,-17.29],f=[5,0,0],a=[-4.9,.186,0],j=[.742,.756,-5.7],p1=[4.217,.1,-5.32],p2=[-7,-.66,-7.33]
 tri(w,sheet,a,f,j);tri(w,news[1],j,p1,f);tri(w,news[3],a,j,p2)
 tri(w,paper,tip,j,p1);tri(w,news[1],tip,j,p2)
 tri(w,verm,[-5.991,.393,-17.2],[4.284,.132,-5.27],[2.936,.368,-5.4])
 tri(w,verm,[-5.991,.393,-17.2],[-7.103,-.588,-7.283],[-5.776,-.369,-7.87])
 for(let x of [base,p,w,eye])bake(x)
 return q=>{
 let d=q.x-284.5,t=q.age
 let look=bump(d,9.54,16.9,5.75)
 w.rotation.x=.122+.493*sin(t*1.51-.153)
 n.rotation.z=.049*sin(t*1.51+.7)-.182*look
 n.rotation.y=-.068*look
 eye.scale.y=1-.986*bump(d,11.38,11.49,.47)
 let open=bump(d,12.41,16.574,2.104)
 beak[0].rotation.z=-.286*open-.017*(sin(t*3)+1)
 beak[1].rotation.z=.157*open
 }
}
