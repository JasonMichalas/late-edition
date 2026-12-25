const {chromium}=require('playwright-core'),path=require('path'),url=require('url')
;(async()=>{
let b=await chromium.launch({channel:'chrome',args:['--enable-gpu','--use-angle=d3d11','--disable-renderer-backgrounding','--mute-audio']})
try{
 let p=await b.newPage({viewport:{width:1280,height:720},hasTouch:true}),problems=[]
 p.on('pageerror',e=>problems.push(e.message));p.on('console',e=>{if(e.type()==='error')problems.push(e.text().slice(-1100))})
 await p.goto(url.pathToFileURL(path.resolve('index.html')).href)
 await p.evaluate(()=>window.loaded)
 console.log(await p.evaluate(()=>{
 let gl=document.querySelector('#flight').getContext('webgl2')
 return gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL)
 }))
 await p.click('#music')
 console.log('Foley only',await p.textContent('#music'))
 await p.keyboard.press('Space')
 await p.evaluate(()=>{
 window.samples=[];window.metrics=[]
 let last=0
 function snap(x){
 let {q}=view()
 if(last>0) samples.push(x-last)
 last=x
 if(!metrics.length||metrics.at(-1)[1]!==q.ground||metrics.at(-1)[2]!==q.crushed)metrics.push([q.t,q.ground,q.crushed])
 if(q.t<7)requestAnimationFrame(snap)
 }
 requestAnimationFrame(snap)
 })
 const time=t=>p.waitForFunction(t=>view().q.t>t,t,{timeout:40000})
 await time(1.195)
 await p.keyboard.down('Space')
 await time(1.712)
 await p.keyboard.up('Space')
 await time(3.21)
 await p.keyboard.down('s')
 await time(4.151)
 await p.keyboard.up('s')
 await time(6.72)
 console.log(await p.evaluate(()=>{
 let {q}=view(),a=samples.slice().sort((a,b)=>a-b),f=n=>a[Math.floor(n*(a.length-1))]
 return {events:q.log.filter(u=>u[1]!=='shoe'),performance:{count:a.length,median:f(.5),p95:f(.95),p99:f(.99),max:f(1)},metrics,clips:cueSheet().length}
 }))
 await p.keyboard.press('p')
 const stopped=await p.evaluate(()=>view().q.t)
 await p.keyboard.press('m')
 await p.keyboard.press('f')
 await p.waitForTimeout(100)
 if((await p.textContent('#music'))!=='Music on')throw Error('Music toggle')
 if(stopped!==await p.evaluate(()=>view().q.t))throw Error('Clock drift')
 console.log('pause & mute',await p.evaluate(()=>[view().q.t,document.querySelector('#audio').textContent]),stopped)
 await p.keyboard.press('r')
 await time(.26)
 await p.touchscreen.tap(118,538)
 await p.waitForTimeout(100)
 console.log('touch slide',await p.evaluate(()=>view().q.log.filter(u=>u[1]==='skid')))
 console.log('errors',problems)
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
