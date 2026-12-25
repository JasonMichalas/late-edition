const fs=require('fs'),esbuild=require('esbuild')
const path=require('path')
const three=path.resolve(path.dirname(require.resolve('three')),'..')
const get=f=>fs.readFileSync(f,'utf8')
let r=esbuild.buildSync({loader:{'.m4a':'base64'},entryPoints:['main.js'],outfile:'boot.js',platform:'browser',format:'iife',bundle:true,write:false,minify:true,legalComments:'inline'}).outputFiles[0].text
fs.writeFileSync('index.html',(get('shell.html')+'\n<!--\n'+get(path.join(three,'LICENSE'))+'\n'+get(path.join(three,'examples/fonts/LICENSE'))+'\n-->').replace('/*APP*/',()=>r.replace(/<\/script/gi,'<\\/script')))
