// Parcours complet dans un navigateur : npm install && npx playwright install chromium && npm test
const fs=require('fs'),OUT=require('path').join(require('os').tmpdir(),'sept-soirs');fs.mkdirSync(OUT,{recursive:true});
const{chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:390,height:844}});const p=await c.newPage();const er=[];p.on('pageerror',e=>er.push(e.message));p.on('console',m=>m.type()=='error'&&er.push(m.text()));
const shot=n=>p.screenshot({path:OUT+'/'+n+'.png'});const T=s=>p.click(s);const w=()=>p.evaluate(()=>document.documentElement.scrollWidth);
await p.goto('file://'+__dirname+'/index.html');await p.waitForSelector('#gen');await shot('0');await T('#gen');await p.waitForSelector('.day');await shot('1');console.log('w',await w(),await p.innerText('.bud'));
// contraintes : 60 essais
console.log(await p.evaluate(()=>{const t=__t,o=[];const D={omni:'',veg:'vPC',vegan:'vPCLOm',sansporc:'r',pesc:'v'};const sv=JSON.parse(JSON.stringify(t.P()));for(const diet of Object.keys(D))for(const al of [[],['G'],['L']])for(const lvl of [0,1,2])for(const bud of[35,60]){t.setP({diet,al,lvl,bud});const T0=performance.now(),g=t.generate('2027-01-04');const bad=g.d.filter(d=>[...D[diet],...al].some(c=>t.flags(t.RID[d.r]).has(c))).length;const c=t.sum(t.list(g.d,g.n,{}),'leclerc');o.push([diet,al.join(''),lvl,bud,c.toFixed(1),'bad'+bad,'uniq'+new Set(g.d.map(d=>d.r)).size,(performance.now()-T0|0)+'ms'].join(' '))}t.setP(sv);return o.filter(x=>!x.includes('bad0')||!x.includes('uniq7')||+x.split(' ').find(y=>/^\d+\.\d$/.test(y))>+(x.match(/ (35|60) /)[1])).join('\n')+'\n'+o[0]}));
await T('#s2');await shot('1b');await T('#undo');await T('#o1');await shot('2');await T('#ch');await p.fill('#cq','riz');await shot('3');await T('#cl .pick:not([hidden])');
await T('nav a[href="#courses"]');await p.waitForSelector('.aisle');await p.screenshot({path:OUT+'/4.png',fullPage:true});console.log('w',await w());
const t0=await p.innerText('.bud strong');await T('.pr >> nth=0');await p.fill('#prv','9,99');await T('#prf .go');console.log(t0,'->',await p.innerText('.bud strong'));
await p.fill('#xn','<b>café</b>');await p.fill('#xp','3,5');await T('#xf button');await T('.it input >> nth=1');
await T('nav a[href="#magasins"]');await p.waitForSelector('.sh');await p.screenshot({path:OUT+'/5.png',fullPage:true});
await T('nav a[href="#courses"]');await T('#buyt');await T('#buya');console.log(await p.innerText('#app h2'),'|',await p.innerText('.bud'));
await T('nav a[href="#placard"]');await p.fill('#pq','300');await T('#pf button');await p.screenshot({path:OUT+'/6.png',fullPage:true});
await T('nav a[href="#semaine"]');await T('#c0');await T('#c1');await T('nav a[href="#courses"]');console.log('après cuisson:',await p.innerText('#app h2'));await T('nav a[href="#semaine"]');await T('#uc0');
await T('#nw');console.log('sem2',await p.innerText('.bud'));await T('nav a[href="#historique"]');await p.screenshot({path:OUT+'/7.png',fullPage:true});
await T('nav a[href="#semaine"]');await T('#breg');await T('label:has(#f-diet-vegan)');await T('#dclose');await shot('8');await T('#fix');console.log('fix',await p.$('#fix')===null);
await p.reload();await p.waitForSelector('.day');console.log('reload ok');
await p.setViewportSize({width:1200,height:900});await p.emulateMedia({colorScheme:'dark'});await shot('9');await p.setViewportSize({width:360,height:800});console.log('w360',await w());console.log('ERR',er);await b.close();if(er.length)process.exit(1)})().catch(e=>{console.log(e);process.exit(1)})
