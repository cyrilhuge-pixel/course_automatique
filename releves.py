#!/usr/bin/env python3
"""Télécharge les prix 2026 relevés en France sur Open Prices (ODbL) et calcule des médianes par ingrédient.
Usage : python3 releves.py DOSSIER_CACHE  -> écrit releves.json à côté de ce script."""
import json,sys,os,re,time,statistics as st,urllib.request,urllib.parse,collections,unicodedata
C=sys.argv[1];H=os.path.dirname(os.path.abspath(__file__))
# ingrédient : (catégories, mots exigés, mots exclus, conditionnement en g, ml ou pièces, mode)
# mode q = au poids du paquet, u = à la pièce ; les catégories brutes (rayon frais) donnent un prix au kilo ou à la pièce
T={'poireau':('leeks','','surgel|soupe',1000),'champi':('mushrooms,button-mushrooms,champignon-mushrooms','','surgel|conserve|sech|boite|pied',250),'chou':('white-cabbages,cabbages','','rouge|fleur|bruxelles|chouc',1000),'endive':('endives,chicory-endives','','salade',1000),'brocoli':('broccoli','','surgel',500),'patdouce':('sweet-potatoes','','frite|chips|puree|surgel',1000),
'poulet':('chicken-breasts,chicken-cutlets','','fume|pane|cuit|tranche|nugget|roti',500),'cuisse':('chicken-thighs,chicken-legs','','cuit|roti|fume',1000),'dinde':('turkey-cutlets,turkey-breasts','','fume|cuit|tranche|pane|jambon|blanc de dinde',480),'hache':('ground-beef-steaks,ground-beef,ground-beef-meats','','vegetal|bolo',500),
'merguez':('merguez-sausages,merguez','','',330),'saucisse':('smoked-sausages,strasbourg-sausages,frankfurter-sausages,knacks','','veg|apero|mini',400),'lardon':('lardons,bacon-lardons,matchsticks-lardons,smoked-lardons','','veg|volaille|dinde|saumon',200),'jambon':('white-hams','','dinde|volaille|poulet|des |allum|sandwich|croque|pizza|suedois',160),'chorizo':('chorizo','','pizza|apero',225),
'saumonf':('smoked-salmons','','ravioli|des ',120),'creme':('creams','frai','chanti|dessert|soja|coco|avoine|legere fluide',200),'lait':('semi-skimmed-milks','','sans lactose|chevre|croiss|chocolat|poudre',1000),'beurre':('unsalted-butters,sweet-cream-butters,butters','','sale|alleg|cacahu|ail',250),
'emmental':('grated-emmental,emmental','rap','',200),'feta':('feta','','',200),'mozza':('mozzarella','','rap|billes|panee|pizza',125),'chevre':('goat-cheeses','buche','',200),'parmesan':('parmigiano-reggiano,grated-hard-cheeses,grana-padano','rap','',100),'yaourt':('plain-yogurts','','soja|coco|a boire',500),'raclette':('raclette','','pdt',400),'tofu':('plain-tofu,tofu','','fume|soyeux|basilic|olive|curry|sesame',250),
'pain':('country-breads,breads','campagne','',400),'gnocchi':('gnocchi','','farci',500),'pates':('pastas,dry-pastas','','fraiche|ravio|tortel|sans gluten|oeuf|lentil|pois|complet|sauce|gnocch|bolo|carbo',500),'riz':('long-grain-rices,rices','','basmati|cuit|express|micro|lait|galette|rond|risotto|complet|min|cuisin',1000),'semoule':('couscous,semolinas,wheat-semolinas','','cuisin|royal|lait|vanill|taboul|dessert',500),'boulgour':('bulgur,bulgurs','','cuisin|quinoa|micro',500),
'lentille':('green-lentils','','cuisin|conserve|cuite|saucisse|boite',500),'corail':('red-lentils,coral-lentils','','cuisin|chips|pates|soupe',500),'nouilleriz':('rice-noodles,rice-vermicelli','','cuisin|soupe',250),
'arachide':('peanuts','','enrob|beurre|chocol',200),'noix':('walnut-kernels,walnuts','','cajou|bres|pecan',125),'pois':('canned-chickpeas,chickpeas','','sec|houmous|farine|chips',400),'rouge':('canned-red-beans,red-beans,red-kidney-beans','','sec|chili',400),'mais':('canned-sweet-corn,sweet-corn,canned-corn','','pop|surgel|soufl',285),'pelee':('crushed-tomatoes,canned-tomatoes,tomato-pulps,peeled-tomatoes,chopped-tomatoes','','sech|sauce|coulis|concentr',400),
'thon':('canned-tunas,tunas-in-brine,canned-tuna','naturel','',140),'coco':('coconut-milks,coconut-milks-for-cooking','','boisson|poudre|legere',400),'pesto':('pestos,green-pestos','','rosso|rouge|calabr',190),'olive':('black-olives','','tapenade|farci',150),
'poisson':('frozen-fishes,frozen-fish-fillets,colin-fillets','colin|cabillaud|merlu|lieu','pane|cuisin|sauce',400),'saumon':('salmon-fillets,frozen-salmons,salmons','pave','fume',250),'pane':('breaded-fish,fish-fingers','','',400),'crevette':('shrimps,frozen-shrimps,cooked-shrimps','decort','chips|beignet|sauce',200),'petitpois':('frozen-peas,frozen-green-peas','','carotte',1000),'haricot':('frozen-green-beans','','cuisin',1000),'epinardsurg':('frozen-spinachs,frozen-spinach,frozen-chopped-spinachs','','creme',1000),'frite':('frozen-french-fries,frozen-fries','','',1000),'wok':('frozen-mixed-vegetables,frozen-vegetable-mixes','wok|poel','',750),
'huile':('extra-virgin-olive-oils','','spray|arom',750),'farine':('wheat-flours','','sarra|complet|pizza',1000),'moutarde':('dijon-mustards','','',370),'soja':('soy-sauces','','sucre',150),'curry':('curry-powders','','pate',40),'cumin':('ground-cumin,cumin','','',40),'paprika':('paprika','','fume',40),'concentre':('tomato-pastes,tomato-concentrates','','',140)}
UNIT={'avocat':('avocados',2)}
PACK={'oeuf':('chicken-eggs,free-range-chicken-eggs',6,r'\b(6|x6|six)\b','plein air'),'feuillete':('puff-pastry-sheets,puff-pastry',1,'','mini|petit|surgel'),'brisee':('shortcrust-pastry,pie-dough,pie-doughs',1,'brisee','mini'),'wrap':('wheat-tortillas,tortillas,wraps',8,r'\b(8|x8)\b','mais'),'burger':('hamburger-buns',4,r'\b(4|x4)\b',''),'naan':('naan',4,'','')}
nz=lambda s:unicodedata.normalize('NFD',(s or '').lower().replace('œ','oe')).encode('ascii','ignore').decode()
def get(kind,cat):
    f=os.path.join(C,f'{kind}-{cat}.json')
    if os.path.exists(f):return json.load(open(f))
    out=[];p=1
    while p<=25:
        q={'currency':'EUR','location__osm_address_country_code':'FR','date__gte':'2026-01-01','size':100,'page':p,'order_by':'-date','duplicate_of__isnull':'true'}
        q['category_tag' if kind=='cat' else 'product__categories_tags__contains']='en:'+cat
        for a in range(4):
            try:d=json.load(urllib.request.urlopen(urllib.request.Request('https://prices.openfoodfacts.org/api/v1/prices?'+urllib.parse.urlencode(q),headers={'User-Agent':'price-median-script/1.0'}),timeout=60));break
            except Exception as e:
                if a==3:raise
                time.sleep(5*(a+1))
        for x in d['items']:
            pr=x.get('product') or {};l=x.get('location') or {}
            out.append(dict(p=x['price'],w=x.get('price_without_discount'),disc=x['price_is_discounted'],per=x['price_per'],n=pr.get('product_name'),q=pr.get('product_quantity'),qu=pr.get('product_quantity_unit'),qs=pr.get('quantity'),lab=(pr.get('labels_tags') or [])+(x.get('labels_tags') or []),shop=l.get('osm_name'),lid=x['location_id'],d=x['date'],id=x['id']))
        if p>=d['pages']:break
        p+=1;time.sleep(.3)
    json.dump(out,open(f,'w'));return out
# rayon frais : seulement les prix notés au kilo, car les produits emballés y mêlent des conserves
FRAIS=('poireau','champi','brocoli','patdouce','chou','endive')
R={}
def add(i,k,x,v):R.setdefault(i,{})[x['id']]=(v,None,x['d'],x['lid'],x['n'])
def base(x):
    if any('organic' in l or 'bio' in l for l in x['lab']):return None
    return x['w'] if x['disc'] and x['w'] else None if x['disc'] else x['p']
for i,(cats,inc,exc,size) in T.items():
    for c in cats.split(','):
        for x in get('prod',c):
            v=base(x);n=nz(x['n']);q=x['q']
            if v is None or not q or not n or 'bio' in n.split() or(inc and not re.search(inc,n))or(exc and re.search(exc,n)):continue
            if x['qu'] not in('g','ml') or not .45*size<=q<=2.2*size:continue
            if i not in FRAIS:add(i,'p',x,v/q*size)
        if i in FRAIS:
            for x in get('cat',c):
                v=base(x)
                if v is not None and x['per']=='KILOGRAM':add(i,'c',x,v*size/1000)
for i,(c,n) in UNIT.items():
    for x in get('cat',c):
        v=base(x)
        if v is not None and x['per']=='UNIT':add(i,'c',x,v*n)
for i,(cats,n,inc,exc) in PACK.items():
    for c in cats.split(','):
        for x in get('prod',c):
            v=base(x);a=nz((x['n'] or '')+' '+(x['qs'] or ''))
            if v is None or not x['n'] or 'bio' in a.split():continue
            if i=='oeuf' and not re.search('plein air',a):continue
            if inc and not re.search(inc,a) or(i!='oeuf' and exc and re.search(exc,a)):continue
            add(i,'p',x,v)
out={'maj':max(r[2] for v in R.values() for r in v.values()),'v':{}}
def med(l):
    l=sorted(l);return round(st.median(l),2)
for i,v in R.items():
    # une observation par magasin et par prix, pour qu'un contributeur très actif ne pèse pas trop
    a=list({(r[0],r[3]):r for r in v.values()}.values())
    if len(a)<10:print('trop peu',i,len(a));continue
    m=med([r[0] for r in a]);a=[r for r in a if m/3<r[0]<m*3];out['v'][i]=[len(a),med([r[0] for r in a])];print(i,out['v'][i])
json.dump(out,open(os.path.join(H,'releves.json'),'w'),separators=(',',':'),sort_keys=True)
