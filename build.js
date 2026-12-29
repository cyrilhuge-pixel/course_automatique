// Assemble index.html à partir de index.src.html, data.js et app.js : node build.js
const f=require('fs'),p=require('path'),r=n=>f.readFileSync(p.join(__dirname,n),'utf8');
f.writeFileSync(p.join(__dirname,'index.html'),r('index.src.html').replace('/*DATA*/',()=>r('data.js')+'\n// Médianes Open Prices (prices.openfoodfacts.org), licence ODbL : ingrédient -> [nombre de relevés, prix]\nconst RELEVES='+r('releves.json')+';').replace('/*PHOTOS*/',()=>f.existsSync(p.join(__dirname,'photos.json'))?'const PHOTOS='+r('photos.json')+';':'').replace('/*APP*/',()=>r('app.js')));
