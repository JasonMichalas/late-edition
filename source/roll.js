import {V,tau,fade,sin,cos,mix,clamp,sat,pi} from './workshop.js'
// Plant, transfer through the shoulder, tuck the chin, lead out with one leg.
// Sample the actual pose against the deck rather than placing the head on a circular path.
export function roll(q,m,root,body,head,limbs,bag){
 const t=q.sincePlant/.733
 let load=fade(.022,.267,t)*(1-fade(.711,1,t)),sweep=fade(.111,.911,t),press=fade(.019,.21,t)*(1-fade(.26,.41,t))
 let twist=-tau*sweep
 const pelvis=mix(m.hips,.587,load),dx=mix(m.hipX,-.087,load)
 let row=fade(.3,.55,t),exit=fade(.53,.783,t)
 body.position.set(dx,pelvis,mix(m.weight,-.03,load))
 body.rotation.set(mix(m.lean,.367*sin(pi*sweep),load),mix(m.yaw,.221*sin(tau*sweep),load),mix(m.bodyRoll,-1.276,load),'ZXY')
 head.rotation.set(mix(head.rotation.x,.186,load),mix(head.rotation.y,-.32,load),mix(head.rotation.z,-.811,load),'ZYX')
 let tight=fade(.231,.342,t)*(1-fade(.577,.694,t))
 head.position.set(.005+.143*tight,.552-.109*tight,.068*tight)
 bag.rotation.z-=.18*load
 for(let b of limbs){
 let {s,arm,elbow,hand,top,shin,foot}=b
 top.position.set(mix(top.position.x,dx+.017*s,load),pelvis,.092*s)
 top.rotation.z=mix(top.rotation.z,1.034+.183*s+.083*exit,load)
 shin.rotation.z=mix(shin.rotation.z,-2.324+.146*s,load)
 foot.rotation.z=mix(foot.rotation.z,.627,load)
 arm.rotation.set(mix(arm.rotation.x,-s*.44,load),mix(arm.rotation.y,-s*.261,load),mix(arm.rotation.z,1.224+.312*press+.163*s,load),'ZXY')
 elbow.rotation.set(mix(elbow.rotation.x,.21*s,load),0,mix(elbow.rotation.z,.428+1.08*row-.835*exit,load),'XZY')
 hand.rotation.z=mix(hand.rotation.z,.958-.126*s,load)
 }
 // Soft lower envelope avoids a discontinuity when support moves between palms, back and heel.
 root.rotation.z=twist;root.position.set(0,0,0)
 root.updateMatrixWorld(true)
 let low=4
 const probe=(joint,x,y,z,r)=>{
 let pt=V(x,y,z).applyMatrix4(joint.matrixWorld)
 const d=pt.y-r
 let h=Math.max(0,.039-Math.abs(low-d))/.039
 low=Math.min(low,d)-h*h*.00975
 }
 for(let {s,hand,foot,elbow,shin} of limbs){
 probe(foot,.189,-.093,0,.026)
 probe(foot,-.074,-.093,0,.028)
 probe(hand,.02,-.082,0,.038);probe(hand,.035,-.137,0,.032)
 probe(elbow,0,0,0,.064)
 probe(shin,0,0,0,.089)
 probe(body,0,.426,s*.189,.09)
 probe(bag,-.175,.12,s*.152,.035)
 probe(bag,-.162,-.081,s*.151,.044)
 }
 probe(head,0,.096,0,.114)
 probe(head,-.03,.185,0,.054)
 probe(body,-.024,.029,0,.141)
 let lift=-low*fade(.064,.222,t)*(1-fade(.79,.981,t))
 let shift=load*(.143*(1-cos(twist))+.515*sin(twist))
 root.rotation.z=m.pitch+twist
 root.position.set(q.x+cos(m.pitch)*shift-sin(m.pitch)*lift,q.y+sin(m.pitch)*shift+cos(m.pitch)*lift,0)
}
