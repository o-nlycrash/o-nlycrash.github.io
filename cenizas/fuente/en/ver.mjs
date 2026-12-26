import fs from 'fs'; const U=JSON.parse(fs.readFileSync('en/unid.json')); const ya=fs.existsSync('en/dic.json')?JSON.parse(fs.readFileSync('en/dic.json')):{};
for(const f of process.argv.slice(2)){const l=U.map((u,i)=>[i,u]).filter(([i,u])=>u[1][0]===f&&!(u[0] in ya)); if(l.length)console.log('## '+f); for(const[i,u]of l)console.log(i+'|'+u[0].replace(/\n/g,'⏎'))}
