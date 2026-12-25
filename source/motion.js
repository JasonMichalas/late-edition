// Distances in metres, angles in radians, time in seconds. 
// The foot, hip and landing calculations are independent of Three.js for repeatable tests.
import {deck,panels,at} from './route.js'
const {cos,sin,abs,acos,atan2,PI,hypot}=Math,T=2*PI
const clip=(x,l=0,h=1)=>Math.max(l,Math.min(x,h)),mix=(x,y,k)=>x+(y-x)*k
function ease(a,b,x){const t=clip((x-a)/(b-a));return t*t*(3-2*t)}
export const stride=3.89,stance=.196,sole=.115,toe=.199,reach=.304
function hermite(x,x0,x1,y0,y1,m0,m1){
 let span=x1-x0,t=clip((x-x0)/span),t2=t*t,t3=t*t2
 return y0*(2*t3-3*t2+1)+y1*(3*t2-2*t3)+span*(m0*(t3-2*t2+t)+m1*(t3-t2))
}
// Smooth excursions through hand-keyed poses, with independent tangents at each key.
function curve(t,keys){
 for(let i=1;i<keys.length;i++)if(t<=keys[i][0]){
 let a=keys[i-1],b=keys[i]
 return hermite(t,a[0],b[0],a[1],b[1],a[2]||0,b[2]||0)
 }
 return keys.at(-1)[1]
}
function plant(h){
 // Pivot around the toe. Keep the contact point locked in local deck space.
 let tilt=-.55*ease(.119,stance,h)
 return {x:reach-h*stride+toe*(1-cos(tilt))-sole*sin(tilt),y:sole-toe*sin(tilt)+sole*cos(tilt)-sole,tilt}
}
const heel=plant(stance)
const freeX=[[stance,heel.x,-stride],[.325,-.682],[.49,-.41,3.8],[.663,.172,2.4],[.863,.532],[1,reach,-stride]]
const freeY=[[stance,heel.y,0],[.28,.411,3.13],[.401,.672],[.584,.477,-1.34],[.786,.289,-.9],[.955,.131,-.62],[1,sole,0]]
const freeR=[[stance,heel.tilt,0],[.363,-1.43],[.569,-1.174,1.9],[.794,-.012,2.39],[.891,.126],[1,0]]
export function footAt(h){
 if(h<=stance)return plant(h)
 return {x:curve(h,freeX),y:curve(h,freeY),tilt:curve(h,freeR)}
}
export function bend(x,y,A,B,elbow=false){
 let r=clip(hypot(x,y),abs(A-B)+.018,A+B-.0013)
 let dir=elbow?-1:1,phi=atan2(x,y)
 return [phi+dir*acos(clip((A*A+r*r-B*B)/(2*A*r),-1,1)),-dir*acos(clip((r*r-A*A-B*B)/(2*A*B),-1,1))]
}
// Predict when the jumping foot will touch the next real moving surface. No camera state.
export function impact(q,forecast){
 if(q.ground>=0||q.dy>=0||q.hang)return 3
 for(let p of panels){
 if(p.x>q.x+q.spd*.29)break
 if(p.x+p.len<q.x-.03)continue
 let t=0,d
 for(let j=0;j<3;j++){
 d=deck(p.i,q.age+t)
 let h=q.y-at(d,q.x+t*q.spd)
 t=clip((q.dy+Math.sqrt(Math.max(0,q.dy*q.dy+48*h)))/24,0,.4)
 }
 if(q.x+q.spd*t>=p.x-.1&&q.x+q.spd*t<=d.end+.1&&q.y-at(d,q.x)>(p.i===1?-.22:-.088)){
 if(forecast)forecast.panel=p.i
 return t
 }
 }
 return 3
}
export function movement(q){
 const p=q.step%1,run=T*p,slide=ease(0,1,q.slide),time=q.age
 const air=q.ground<0,target={},dist=impact(q,target),rise=ease(0,.203,q.air),land=1-ease(.0,.225,dist)
 let pitch=q.angle,hinge=null,kneeDistance=0
 if(q.ground<0&&q.ground!==-2&&dist<.24){
 let d=deck(target.panel,time+dist),theta=d.angle
 if(target.panel===1)theta*=ease(-.8,1.42,(q.x+q.spd*dist-d.x)/d.c)
 pitch=mix(pitch,theta,land)
 }
 if(q.ground===0||q.ground===1){
  hinge=deck(1,time)
  kneeDistance=(q.x-5.5)/(q.ground===1?hinge.c:1)
  pitch=ease(-.8,1.42,kneeDistance)*hinge.angle
 }
 const flight=air?rise*(1-land):0
 const uphill=ease(.266,.994,pitch)*(1-flight)
 const gather=air?(1-rise)*q.coil:ease(2.31,.86,deck(q.ground,time).end-q.x)*(q.ground!==0)
 const drive=air?Math.sin(PI*clip(q.air/.38)):0
 // Let takeoff have one fast impulse, then unfold in the air as the athlete looks for a roof.
 const liftArc=air?rise*(1-ease(.264,.588,q.air)):0
 const counter=(air?ease(.142,.398,q.air)*(1-ease(.429,.71,q.air)):0)*flight
 const drop=ease(0,.062,q.sincePlant)*(1-ease(.062,.252,q.sincePlant))*clip(q.impact/9.3,.55,1.12)
 const glide=ease(3.5,-4,q.hang?q.grabV:q.dy)
 const catchK=q.hang?ease(0,.175,q.hang):0
 const recovery=q.vault>0?1-ease(.399,.639,q.vault):0
 const hang=catchK+recovery,up=ease(.038,.389,q.vault),pull=ease(.018,.285,q.vault)
 const kick=ease(.151,.37,q.vault),release=ease(.339,.456,q.vault)
 const suspend=q.swing>0?ease(.012,q.pullTime,q.swing):q.swingRelease>=0?1-ease(0,.341,time-q.swingRelease):0
 // Preserve the phase at which the grip was released. A short hold drops
 // the hips beneath the handle before the forward kick is complete.
 const pend=q.swing>0?ease(q.pullTime+.1,q.pullTime+.673,q.swing):q.swingRelease>=0&&q.exitBend<1?mix(q.exitBend,1,ease(0,.381,time-q.swingRelease)):1
 const turn=air?(1-land)*q.footLead:0
 const power=clip((q.spd-7)/1.35)
 // Approach the hinge with a curved body trajectory. The toe stays in deck coordinates.
 let htwist=.158*cos(run-.591)*(1-slide)*(1-flight)+.181*turn*flight
 htwist+=.063*turn*counter
 let weight=sin(run+.87)*(1-slide)*(.026-.018*flight)
 let hips=.909-.046*cos(2*run-1.25)-.104*drop-.048*gather
 hips-=.092*uphill
 hips=mix(hips,.905-.051*sin(PI*clip(q.air/.78)),flight)
 hips=mix(hips,.217,slide)
 hips=mix(hips,.44+.225*pull-.031*up,hang)
 hips=mix(hips,.818+.018*pend,suspend)
 let hipX=-.035*gather-.078*slide+.033*pitch+suspend*(-.137+.188*pend)+(.013+.039*pull-.052*up)*hang
 let bodyRoll=(-.293-.058*power+.03*cos(2*run+.45)-.32*drop-.168*gather)
 bodyRoll=mix(bodyRoll,-.165-.261*glide+.101*drive,flight)
 bodyRoll+=.075*counter-.043*liftArc*(1-suspend)
 bodyRoll-=(.929+.055*uphill)*pitch
 bodyRoll=mix(bodyRoll,.97,slide)
 bodyRoll=mix(bodyRoll,-.195-.913*pull+.248*up,hang)
 bodyRoll=mix(bodyRoll,-.184+.365*pend,suspend);htwist*=1-suspend
 let yaw=-1.24*htwist+.051*sin(run+.37)*(1-slide)*(1-flight)
 let nod=-bodyRoll*.81-.81*pitch-.071*drop-.135*land+.084*uphill+.22*gather+.026*sin(2*run-.52)*(1-flight)
 nod=mix(nod,-.67,slide)
 nod=mix(nod,.337+.279*pull,hang)
 nod=mix(nod,.133-.29*pend,suspend)
 let lean=.062*sin(run-.456)*(1-flight)*(1-slide)+slide*.126
 let bagY=.291+.0175*cos(2*run-1.94)*(1-flight)*(1-slide)+.043*flight+.038*drop
 let bagRoll=.027-.051*cos(2*run-2.37)*(1-slide)-.16*flight-.086*drop
 let impulse=clip(q.impact/9.81)*Math.exp(-q.sincePlant*9.15)*sin(q.sincePlant*34)
 bagY+=.016*impulse
 bagRoll+=.092*impulse-.089*counter
 let legs=[]
 for(let s of [-1,1]){
 let h=(p+(s===1?0:.5))%1,k=h*T,lead=s===q.footLead
 let {x,y,tilt}=footAt(h)
 // On a steep page clear the knee early and recover the leg underneath the pelvis.
 // The planted portion remains unchanged in support space.
 let lift=uphill*ease(.228,.442,h)*(1-ease(.709,.978,h))
 x-=lift*(.172*ease(.483,.717,h)-.082)
 y+=lift*(.148*ease(.379,.729,h)-.046)
 tilt-=lift*.221
 let ax=hipX+.09*s*sin(htwist),ay=hips+s*.012*cos(run-.6)*(1-flight)*(1-slide)
 let front=lead?.46:-.656
 x=mix(x,lead?front+.074*glide:front+.251*glide,flight)
 y=mix(y,lead?.527-.273*glide:.509+.062*glide,flight)
 tilt=mix(tilt,lead?-.639+.732*glide:-1.085+.212*glide,flight)
 // The inside leg compresses first, the far ankle travels under the hip on the descent.
 x+=lead?-.044*counter:.137*counter
 y+=lead?.064*counter:.117*counter
 tilt+=lead?-.183*counter:-.239*counter
 // Keep the heel beneath the moving hips during the slide transition.
 let inFront=s===q.slideLeg
 let travel=ease(0,.84,q.slide)
 x=mix(x,inFront?.776:.195,travel);y=mix(y,inFront?.145:.122,travel);tilt=mix(tilt,inFront?.324:.057,travel)
 if(hinge&&abs(kneeDistance)<1.9){
 let a=hinge.angle,b=kneeDistance,v=x+b,local=ease(-.55,.59,v)*a
 let dx=v*cos(local)-Math.max(0,b)*cos(a)-Math.min(b,0)-y*sin(local)
 let dy=v*sin(local)-Math.max(0,b)*sin(a)+y*cos(local)
 x=cos(pitch)*dx+sin(pitch)*dy;y=-sin(pitch)*dx+cos(pitch)*dy
 tilt+=local-pitch
 }
 const legHold=hang*(s>0?1-release:1-ease(.374,.558,q.vault))
 x=mix(x,s>0?-.077+.551*kick:-.552+.119*up,legHold)
 y=mix(y,s>0?-.359+.749*kick:-.196+.453*up,legHold)
 tilt=mix(tilt,s>0?-.833+.81*kick:-1.106+.833*up,legHold)
 x=mix(x,s>0?-.63+1.235*pend:-.538+.901*pend,suspend)
 y=mix(y,s>0?.36+.16*pend:.53-.316*pend,suspend)
 tilt=mix(tilt,-.88+1.13*pend,suspend)
 let [thigh,knee]=bend(x-ax,ay-y,.455,.447)
 // Delayed arm reversal. Larger shoulder opening on fast steps, hand passes the outer ribs.
 const pump=-cos(k-.49),fold=-cos(k-.71)
 let arm=-.194+(.896+.079*power)*pump+.067*sin(k*2-.5)
 let elbow=1.42+.193*fold+.078*sin(k*2+1.4)
 arm+=.246*pump+.173+uphill*(.418+.151*pump)
 elbow+=.081*pump+.081*uphill
 arm=mix(arm,lead?-1.26+.54*glide:1.034-.947*glide,flight)
 elbow=mix(elbow,lead?.516+.327*glide:1.117-.312*glide,flight)
 arm+=lead?-.16*counter:.136*counter
 elbow+=lead?.156*counter:-.137*counter
 let spread=.172+.136*(1-pump)*.5+flight*(.18+.36*glide)
 arm=mix(arm,s===1?-1.51:.27,slide);elbow=mix(elbow,s===1?.146:.78,slide)
 spread=mix(spread,s===1?.365:.56,slide)
 arm=mix(arm,1.53-.629*pull-.55*s*pull,hang);elbow=mix(elbow,1.207-.27*pull,hang);spread=mix(spread,.047,hang)
 spread+=lead?.04*liftArc:.077*counter
 let wrist=.112*sin(k-.5)+.163*slide+.156*flight
 legs.push({s,h,x,y,ax,ay,thigh,knee,tilt,arm,elbow,wrist,spread})
 }
 let approach=q.swing?q.pullStart:q.x
 let prepare=(q.ground===6||q.swing>0)&&!q.torn?ease(120.54,122.25,approach)*(1-ease(122.34,123.89,approach)):0
 return {prepare,suspend,pend,pitch,hips,hipX,weight,yaw,bodyRoll,nod,lean,bagY,bagRoll,legs,slide,flight,land,hang,htwist,drop,gather}
}
