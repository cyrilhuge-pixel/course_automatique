// Parcours complet dans un navigateur : npm install && npx playwright install chromium && npm test
const fs=require('fs'),OUT=require('path').join(require('os').tmpdir(),'sept-soirs');fs.mkdirSync(OUT,{recursive:true});
const{chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:390,height:844}});const p=await c.newPage();const er=[];p.on('pageerror',e=>er.push(e.message));p.on('console',m=>m.type()=='error'&&er.push(m.text()));
const shot=n=>p.screenshot({path:OUT+'/'+n+'.png'});const T=s=>p.click(s);const w=()=>p.evaluate(()=>document.documentElement.scrollWidth);
await p.goto('file://'+__dirname+'/index.html');await p.waitForSelector('#gen');await shot('0');await T('#gen');await p.waitForSelector('.day');await shot('1');console.log('w',await w(),await p.innerText('.bud'));
// contraintes : 60 essais
console.log(await p.evaluate(()=>{const t=__t,o=[];const D={omni:'',veg:'vPC',vegan:'vPCLOm',sansporc:'r',pesc:'v'};const sv=JSON.parse(JSON.stringify(t.P()));for(const diet of Object.keys(D))for(const al of [[],['G'],['L']])for(const lvl of [0,1,2])for(const bud of[35,60]){t.setP({diet,al,lvl,bud});const T0=performance.now(),g=t.generate('2027-01-04');const bad=g.d.filter(d=>[...D[diet],...al].some(c=>t.flags(t.RID[d.r]).has(c))).length;const c=t.sum(t.list(g.d,g.n,{}),'leclerc');o.push([diet,al.join(''),lvl,bud,c.toFixed(1),'bad'+bad,'uniq'+new Set(g.d.map(d=>d.r)).size,(performance.now()-T0|0)+'ms'].join(' '))}t.setP(sv);return o.filter(x=>!x.includes('bad0')||!x.includes('uniq7')||+x.split(' ').find(y=>/^\d+\.\d$/.test(y))>+(x.match(/ (35|60) /)[1])).join('\n')+'\n'+o[0]}));
const ok=(n,c)=>{console.log(c?'ok ':'ÉCHEC ',n);if(!c)er.push(n)};const name=i=>p.innerText(`#oi${i} h3`);
const swipe=async(i,dx)=>{const b=await p.locator('#o'+i).boundingBox(),x=b.x+b.width/2,y=b.y+b.height/2;await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(x+dx/2,y,{steps:4});await p.mouse.move(x+dx,y,{steps:4});await p.mouse.up();await p.waitForTimeout(450)};
const n0=await name(0),seen=new Set([n0]);for(let k=0;k<6;k++){await swipe(0,-150);seen.add(await name(0))}ok('6 swipes donnent 6 nouveaux plats',seen.size===7);ok('le swipe n’ouvre pas la recette',!await p.locator('#dlg').isVisible());
for(let k=0;k<6;k++)await swipe(0,150);ok('retour au premier plat',await name(0)===n0);await swipe(0,-20);ok('petit geste sans effet',await name(0)===n0);
await T('#oi0');ok('toucher ouvre la recette',(await p.innerText('#dt'))===n0);await T('#ad');await p.fill('#aq','courg');await T('#ax-courgette, #dbody .chips button >> nth=0');
const has=()=>p.evaluate(()=>__t.plan().d[0].x?.map(x=>x[0])||[]);ok('légume ajouté au plat',(await has()).length===1);await T('nav a[href="#courses"]');await p.waitForSelector('.aisle');ok('légume dans les courses',/Courgette/.test(await p.innerText('#app')));
await T('nav a[href="#semaine"]');await T('#s0');await p.fill('#aq','<i>Tahini</i>');await T('#axf');await T('nav a[href="#courses"]');await p.waitForSelector('.aisle');ok('ajout libre dans les courses',(await p.innerText('#app')).includes('<i>Tahini</i>'));
await T('nav a[href="#semaine"]');await T('#oi0');await shot('recette');await T('#fr-0');await T('[id^=xr-]');ok('ajouts retirés',(await has()).length===0);await T('#dclose');await shot('1b');await T('#o1');await shot('2');await T('#ch');await p.fill('#cq','riz');await shot('3');await T('#cl .pick:not([hidden])');
await T('nav a[href="#courses"]');await p.waitForSelector('.aisle');await p.screenshot({path:OUT+'/4.png',fullPage:true});console.log('w',await w());
const t0=await p.innerText('.bud strong');await T('.pr >> nth=0');await p.fill('#prv','9,99');await T('#prf .go');console.log(t0,'->',await p.innerText('.bud strong'));
await p.fill('#xn','<b>café</b>');await p.fill('#xp','3,5');await T('#xf button');await T('.it input[type=checkbox] >> nth=1');
await T('nav a[href="#magasins"]');await p.waitForSelector('.sh');await p.screenshot({path:OUT+'/5.png',fullPage:true});
await T('nav a[href="#courses"]');await T('#buyt');await T('#buya');console.log(await p.innerText('#app h2'),'|',await p.innerText('.bud'));
await T('nav a[href="#placard"]');await p.fill('#pq','300');await T('#pf button');await p.screenshot({path:OUT+'/6.png',fullPage:true});
await T('nav a[href="#semaine"]');await T('#c0');await T('#c1');await T('nav a[href="#courses"]');console.log('après cuisson:',await p.innerText('#app h2'));await T('nav a[href="#semaine"]');await T('#uc0');
await T('#nw');console.log('sem2',await p.innerText('.bud'));await T('nav a[href="#historique"]');await p.screenshot({path:OUT+'/7.png',fullPage:true});
await T('nav a[href="#semaine"]');await T('#breg');await T('label:has(#f-diet-vegan)');await T('#dclose');await shot('8');await T('#fix');console.log('fix',await p.$('#fix')===null);
await p.reload();await p.waitForSelector('.day');console.log('reload ok');
await p.setViewportSize({width:1200,height:900});await p.emulateMedia({colorScheme:'dark'});await shot('9');await p.setViewportSize({width:360,height:800});console.log('w360',await w());console.log('ERR',er);await b.close();if(er.length)process.exit(1)})().catch(e=>{console.log(e);process.exit(1)})
