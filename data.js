// Données de Sept soirs. Prix : euros par conditionnement, niveau « moyenne du marché ».
// Ingrédient : [nom, rayon, unité, conditionnement, prix, conservation en jours, drapeaux, couleur, mois de saison, source]
// Drapeaux : v viande, r porc, m miel ; allergènes G gluten, L lait, O œufs, P poisson, C crustacés, A arachides,
// S soja, N fruits à coque, E céleri, M moutarde, T sésame, U sulfites. En cas de doute, l'allergène est noté.
const RAYONS=['Fruits et légumes','Boucherie et charcuterie','Poissonnerie','Crèmerie et œufs','Boulangerie et pâtes fraîches','Épicerie','Conserves et sauces','Surgelés','Fond de placard'];
const FR='fr';
const I={
carotte:['Carottes',0,'g',1000,2.08,18,'','#f08a24',0,FR],
oignon:['Oignons jaunes',0,'g',1000,2.37,40,'','#d9a441',0,FR],
pdt:['Pommes de terre',0,'g',2500,3.08,35,'','#ecc75c',0,FR],
tomate:['Tomates',0,'g',500,1.46,6,'','#e2382c',[6,7,8,9],FR],
courgette:['Courgettes',0,'g',500,1,7,'','#6b9e3f',[5,6,7,8,9],FR],
aubergine:['Aubergines',0,'g',500,1.45,7,'','#5a2a5e',[6,7,8,9],FR],
poivron:['Poivrons',0,'g',500,2.2,8,'','#d9352b',[6,7,8,9,10],FR],
concombre:['Concombre',0,'pc',1,1.31,7,'','#8cc06a',[5,6,7,8,9],FR],
salade:['Laitue',0,'pc',1,1.32,5,'','#7fb347',0,FR],
citron:['Citron jaune',0,'pc',1,.5,21,'','#ffdf3a',0,FR],
ail:['Ail',0,'pc',3,1.5,60,'','#f3ead2'],
poireau:['Poireaux',0,'g',1000,2.95,10,'','#9dbf6b',[9,10,11,12,1,2,3,4]],
potiron:['Potimarron',0,'g',1000,2.4,30,'','#ef7d1a',[9,10,11,12,1,2]],
champi:['Champignons de Paris',0,'g',250,1.5,5,'','#cdb497'],
epinard:['Épinards frais',0,'g',300,2.2,4,'','#3f8a3c',[3,4,5,9,10,11]],
chou:['Chou blanc',0,'g',1000,1.9,25,'','#d5e3a9',[10,11,12,1,2,3]],
endive:['Endives',0,'g',1000,2.8,9,'','#f0eeb4',[10,11,12,1,2,3,4]],
brocoli:['Brocoli',0,'g',500,1.7,6,'','#4b9140',[6,7,8,9,10,11,12]],
avocat:['Avocats',0,'pc',2,2.2,5,'','#a8c256'],
patdouce:['Patates douces',0,'g',1000,2.7,21,'','#e8743b'],
gingembre:['Gingembre',0,'g',100,.7,25,'','#e3c37a'],
poulet:['Filets de poulet',1,'g',500,6.5,3,'v','#edc08a'],
cuisse:['Cuisses de poulet',1,'g',1000,5.2,3,'v','#d9954f'],
dinde:['Escalopes de dinde',1,'g',480,6.1,3,'v','#efc79c'],
hache:['Bœuf haché 15 %',1,'g',500,7.2,2,'v','#8d4a32'],
saucisse:['Saucisses fumées',1,'g',400,3.6,14,'vrU','#c4573a'],
merguez:['Merguez',1,'g',330,3.9,3,'vU','#b5432c'],
lardon:['Lardons fumés',1,'g',200,1.9,14,'vr','#e58a80'],
jambon:['Jambon blanc',1,'g',160,2.2,8,'vr','#f3a9a4'],
chorizo:['Chorizo',1,'g',225,2.6,25,'vrL','#c9301f'],
porc:['Côtes de porc échine',1,'g',800,6.4,3,'vr','#dfa183'],
saumonf:['Saumon fumé',2,'g',120,4.2,10,'P','#f58b62'],
oeuf:['Œufs plein air',3,'pc',6,2.2,24,'O','#ffc928'],
creme:['Crème fraîche',3,'g',200,1.2,12,'L','#fdf6e3'],
lait:['Lait demi-écrémé',3,'ml',1000,1.2,20,'L','#ffffff'],
beurre:['Beurre doux',3,'g',250,2.4,40,'L','#ffe58a'],
emmental:['Emmental râpé',3,'g',200,1.9,18,'L','#f8d873'],
feta:['Feta',3,'g',200,2.4,18,'L','#fffdf4'],
mozza:['Mozzarella',3,'g',125,1.1,12,'L','#fffaf0'],
chevre:['Bûche de chèvre',3,'g',200,2.4,16,'L','#fff8e2'],
parmesan:['Fromage italien râpé',3,'g',100,2.3,30,'LO','#f5dd95'],
yaourt:['Yaourt nature',3,'g',500,1.1,16,'L','#ffffff'],
raclette:['Fromage à raclette',3,'g',400,4.4,16,'L','#f6cf62'],
tofu:['Tofu ferme',3,'g',250,2.3,20,'S','#f1e3c0'],
feuillete:['Pâte feuilletée',4,'pc',1,1.4,18,'GL','#dfa24a'],
brisee:['Pâte brisée',4,'pc',1,1.2,18,'GL','#dfa95a'],
wrap:['Tortillas de blé',4,'pc',8,1.9,40,'G','#efd5a0'],
naan:['Pains naan',4,'pc',4,2.4,15,'GL','#ecc98d'],
pain:['Pain de campagne',4,'g',400,2,4,'G','#c98a47'],
burger:['Pains burger',4,'pc',4,1.5,12,'GLOT','#d68f3f'],
gnocchi:['Gnocchi à poêler',4,'g',500,1.8,25,'GO','#f2d68b'],
ravioli:['Ravioli frais au fromage',4,'g',250,2.4,15,'GLO','#f4d994'],
pates:['Pâtes',5,'g',500,1.1,0,'G','#f5cf6b'],
riz:['Riz long',5,'g',1000,2.2,0,'','#fdfaf0'],
semoule:['Semoule',5,'g',500,1.2,0,'G','#f6d97d'],
boulgour:['Boulgour',5,'g',500,1.8,0,'G','#d9b064'],
lentille:['Lentilles vertes',5,'g',500,2,0,'','#7c7a42'],
corail:['Lentilles corail',5,'g',500,2.3,0,'','#ee8a4a'],
nouilleriz:['Nouilles de riz',5,'g',250,1.9,0,'','#fbf7ea'],
nouille:['Nouilles de blé',5,'g',250,1.2,0,'GO','#f3cc66'],
arachide:['Cacahuètes',5,'g',200,1.6,0,'A','#cf9850'],
noix:['Cerneaux de noix',5,'g',125,2.3,0,'N','#a87545'],
pois:['Pois chiches',6,'g',265,.8,0,'','#e3bd73'],
rouge:['Haricots rouges',6,'g',250,.8,0,'','#8c2b2b'],
blanc:['Haricots blancs',6,'g',250,.9,0,'','#f5ead0'],
mais:['Maïs doux',6,'g',285,1.1,0,'','#ffd02e'],
pelee:['Tomates concassées',6,'g',400,.9,0,'','#d8301f'],
thon:['Thon au naturel',6,'g',140,1.6,0,'P','#dcb59b'],
sardine:['Sardines à l’huile',6,'g',95,1.3,0,'P','#8fa3ad'],
coco:['Lait de coco',6,'ml',400,1.6,0,'U','#fffef8'],
pesto:['Pesto vert',6,'g',190,1.8,0,'LNO','#6d9a3a'],
olive:['Olives noires',6,'g',150,1.4,0,'U','#33262f'],
poisson:['Filets de colin',7,'g',400,4.6,0,'P','#fbf3ea'],
saumon:['Pavés de saumon',7,'g',250,6.5,0,'P','#f4845f'],
pane:['Poisson pané',7,'g',400,3.4,0,'GP','#df9a3f'],
crevette:['Crevettes décortiquées',7,'g',200,4.2,0,'CU','#f79a83'],
petitpois:['Petits pois',7,'g',1000,2.2,0,'','#7dbb45'],
haricot:['Haricots verts',7,'g',1000,2.1,0,'','#4f8f3b'],
epinardsurg:['Épinards hachés',7,'g',1000,2.2,0,'','#39783a'],
frite:['Frites au four',7,'g',1000,2.3,0,'','#f4c24a'],
wok:['Légumes pour wok',7,'g',750,2.9,0,'E','#7fae3e'],
huile:['Huile d’olive',8,'ml',750,6.5,0,'','#cdbb3a'],
sel:['Sel et poivre',8,'pc',1,1.8,0,'','#ddd'],
farine:['Farine',8,'g',1000,1,0,'G','#fff'],
moutarde:['Moutarde',8,'g',370,1.4,0,'MU','#dcae2a'],
vinaigre:['Vinaigre',8,'ml',750,1.4,0,'U','#a33'],
bouillon:['Bouillon de légumes en cube',8,'pc',12,1.5,0,'EG','#c90'],
soja:['Sauce soja',8,'ml',150,1.7,0,'SG','#4a2618'],
curry:['Curry en poudre',8,'g',40,1.6,0,'ME','#e0a020'],
cumin:['Cumin moulu',8,'g',40,1.5,0,'','#a97d3c'],
paprika:['Paprika',8,'g',40,1.5,0,'','#c23a1e'],
herbes:['Herbes de Provence',8,'g',20,1.3,0,'','#7a8a4a'],
sucre:['Sucre',8,'g',1000,1.5,0,'','#fff'],
concentre:['Concentré de tomate',8,'g',140,1,0,'','#b3241a']};

// Recette : nom | minutes | niveau 0 flemme, 1 simple, 2 cuisine | plat | ingrédients par adulte | étapes
const R0=`
carbo|Pâtes aux lardons et à la crème|15|0|bol|pates:110 lardon:50 creme:50 parmesan:15 sel:1|Fais cuire les pâtes dans l'eau bouillante salée./Fais dorer les lardons à la poêle, sans matière grasse, puis ajoute la crème hors du feu./Mélange avec les pâtes égouttées et le fromage. Poivre.
pesto|Pâtes au pesto et petits pois|12|0|bol|pates:110 pesto:40 petitpois:80|Fais cuire les pâtes et ajoute les petits pois surgelés 4 minutes avant la fin./Garde un peu d'eau de cuisson, puis égoutte./Mélange avec le pesto et un filet d'eau de cuisson.
thon|Pâtes au thon et à la tomate|15|0|bol|pates:110 pelee:130 thon:50 oignon:40 olive:15 huile:8 herbes:1 sel:1|Fais cuire les pâtes./Fais revenir l'oignon émincé dans l'huile 5 minutes, ajoute la tomate et les herbes, laisse mijoter 7 minutes./Ajoute le thon égoutté, les olives et les pâtes.
gnocchi|Gnocchi poêlés aux champignons|15|0|assiette|gnocchi:170 champi:100 creme:50 parmesan:15 ail:0.1 huile:8 sel:1|Fais dorer les champignons émincés et l'ail dans l'huile 6 minutes, puis réserve./Fais dorer les gnocchi dans la même poêle 5 minutes./Remets les champignons, ajoute la crème et le fromage.
ravioli|Ravioli aux épinards et à la crème|10|0|bol|ravioli:125 epinardsurg:100 creme:40 sel:1|Fais fondre les épinards surgelés dans une casserole 6 minutes./Ajoute la crème et poivre./Fais cuire les ravioli selon le paquet, égoutte et nappe de sauce.
omelette|Omelette aux pommes de terre et salade|20|0|poele|oeuf:2.5 pdt:200 oignon:50 salade:0.25 huile:12 vinaigre:4 sel:1|Coupe les pommes de terre en petits dés et fais-les dorer 12 minutes avec l'oignon./Verse les œufs battus et salés, cuis à feu doux 5 minutes en couvrant./Sers avec la salade assaisonnée.
croque|Croque-monsieur au four et salade|18|0|assiette|pain:110 jambon:50 emmental:45 creme:20 salade:0.25 vinaigre:4 huile:6|Préchauffe le four à 210 °C./Tartine le pain de crème, ajoute jambon et fromage, referme et couvre de fromage./Enfourne 10 minutes et sers avec la salade.
quesa|Quesadillas aux haricots rouges|15|0|assiette|wrap:2 rouge:100 mais:50 emmental:45 cumin:1 paprika:1|Écrase grossièrement les haricots rincés avec le cumin et le paprika./Garnis les tortillas de haricots, de maïs et de fromage, puis plie-les en deux./Dore 3 minutes par face à la poêle.
panes|Poisson pané, haricots verts et citron|20|0|assiette|pane:110 haricot:200 citron:0.25 beurre:8 sel:1|Fais cuire le poisson pané au four ou à la poêle selon le paquet./Fais cuire les haricots 8 minutes à l'eau bouillante salée./Ajoute le beurre aux haricots et sers avec le citron.
wokcrev|Wok de nouilles aux crevettes|15|0|bol|nouille:80 crevette:80 wok:180 soja:15 ail:0.1 huile:8|Réhydrate les nouilles selon le paquet./Saisis les légumes surgelés à feu vif 7 minutes avec l'ail et l'huile./Ajoute les crevettes 3 minutes, puis les nouilles et la sauce soja.
rizcanton|Riz sauté aux œufs et petits pois|20|0|bol|riz:75 oeuf:1.5 petitpois:80 carotte:60 soja:12 huile:8|Fais cuire le riz et égoutte-le./Fais revenir la carotte en petits dés et les petits pois 6 minutes dans l'huile./Pousse-les sur le côté, brouille les œufs, ajoute le riz et la sauce soja.
wokdinde|Émincé de dinde et légumes au wok|20|0|bol|riz:70 dinde:120 wok:180 soja:15 gingembre:5 huile:8|Lance la cuisson du riz./Saisis la dinde en lanières à feu vif jusqu'à ce qu'elle soit cuite à cœur, puis réserve./Cuis les légumes et le gingembre râpé 7 minutes, remets la dinde et la sauce soja.
saucisse|Saucisses, purée de carottes|20|0|assiette|carotte:180 pdt:180 saucisse:100 beurre:12 moutarde:6 sel:1|Coupe carottes et pommes de terre en petits morceaux et cuis-les 15 minutes à l'eau salée./Réchauffe les saucisses à la poêle 8 minutes./Écrase les légumes avec le beurre et sers avec la moutarde.
houmous|Assiette de pois chiches rôtis et semoule|20|0|assiette|semoule:70 pois:130 carotte:80 citron:0.25 huile:12 cumin:2 paprika:1 sel:1|Fais dorer les pois chiches rincés 10 minutes à la poêle avec l'huile et les épices./Verse le même volume d'eau bouillante sur la semoule et couvre 5 minutes./Ajoute la carotte râpée et le citron.
tartineschevre|Tartines de chèvre, noix et salade|12|0|assiette|pain:110 chevre:60 noix:15 salade:0.3 huile:8 vinaigre:4|Préchauffe le gril du four./Répartis le chèvre et les noix sur le pain, puis passe 5 minutes sous le gril./Sers avec la salade assaisonnée.
rizcoco|Riz coco aux haricots rouges|20|0|bol|riz:75 rouge:110 coco:100 oignon:50 paprika:1 huile:6 sel:1|Fais revenir l'oignon émincé dans l'huile avec le paprika./Ajoute le riz, le lait de coco et le même volume d'eau, puis couvre 13 minutes à feu doux./Ajoute les haricots rincés et laisse reposer 3 minutes.
tofusoja|Tofu croustillant, riz et légumes|20|0|bol|riz:75 tofu:110 wok:170 soja:15 huile:10|Lance la cuisson du riz./Fais dorer le tofu en dés à feu vif 8 minutes, puis réserve./Cuis les légumes 7 minutes, remets le tofu et ajoute la sauce soja.
patespois|Pâtes aux pois chiches et à la tomate|18|0|bol|pates:100 pois:90 pelee:130 ail:0.1 huile:8 herbes:1 sel:1|Fais cuire les pâtes./Fais revenir l'ail dans l'huile 1 minute, ajoute la tomate, les herbes et les pois chiches, mijote 10 minutes./Mélange avec les pâtes.
wrapfalaf|Wraps aux haricots rouges et à l'avocat|10|0|assiette|wrap:2 rouge:100 avocat:0.5 mais:50 citron:0.25 cumin:1 sel:1|Écrase l'avocat avec le citron et le sel./Réchauffe les haricots rincés et le maïs avec le cumin./Garnis les tortillas et roule-les.
patatedouce|Patate douce, haricots et avocat|20|0|assiette|patdouce:300 rouge:100 avocat:0.5 citron:0.25 paprika:1 huile:6 sel:1|Pique les patates douces et cuis-les 10 à 12 minutes au micro-ondes, jusqu'à ce qu'elles soient tendres./Réchauffe les haricots rincés avec l'huile et le paprika./Ouvre les patates, garnis de haricots et d'avocat citronné.
nouillecac|Nouilles de riz aux cacahuètes|15|0|bol|nouilleriz:75 wok:180 arachide:25 citron:0.25 ail:0.1 huile:8 sel:1|Réhydrate les nouilles selon le paquet./Saisis les légumes et l'ail 7 minutes à feu vif./Ajoute les nouilles, le citron et les cacahuètes concassées.
saladelent|Salade de lentilles et œuf mollet|20|1|bol|lentille:75 oeuf:1.5 carotte:60 oignon:20 moutarde:5 vinaigre:6 huile:10 sel:1|Cuis les lentilles 20 minutes dans l'eau non salée, puis égoutte./Cuis les œufs 6 minutes et passe-les sous l'eau froide./Mélange les lentilles avec la vinaigrette, l'oignon et la carotte râpée, puis pose l'œuf.
pouletcurry|Curry de poulet au lait de coco|25|1|bol|riz:75 poulet:125 coco:100 oignon:60 curry:3 huile:8 sel:1|Lance la cuisson du riz./Fais dorer l'oignon et le poulet en dés 6 minutes, puis ajoute le curry./Verse le lait de coco et mijote 10 minutes, jusqu'à ce que le poulet soit cuit à cœur.
dahl|Dahl de lentilles corail|25|1|bol|corail:80 riz:60 coco:100 pelee:100 oignon:50 ail:0.1 cumin:2 huile:8 sel:1|Fais revenir l'oignon, l'ail et le cumin dans l'huile./Ajoute lentilles, tomates, lait de coco et un verre d'eau par personne./Mijote 18 minutes en remuant et sers avec le riz.
chili|Chili con carne|35|1|bol|rouge:110 hache:100 pelee:130 riz:65 oignon:60 cumin:2 paprika:2 huile:6 sel:1|Fais revenir l'oignon et le bœuf jusqu'à ce qu'il soit bien cuit./Ajoute les épices, la tomate et les haricots rincés, puis mijote 20 minutes./Sers avec le riz.
chilisin|Chili sans viande au maïs|30|1|bol|rouge:130 pelee:130 mais:60 riz:70 oignon:60 cumin:2 paprika:2 huile:8 sel:1|Fais revenir l'oignon avec les épices dans l'huile./Ajoute la tomate, les haricots rincés et le maïs, puis mijote 20 minutes./Sers avec le riz.
bolo|Spaghetti à la bolognaise|35|1|bol|pates:110 hache:100 pelee:140 carotte:50 oignon:50 parmesan:12 huile:6 herbes:1 sel:1|Fais revenir l'oignon et la carotte en petits dés 5 minutes./Ajoute le bœuf, puis la tomate et les herbes. Mijote 25 minutes./Sers sur les pâtes avec le fromage.
bololent|Bolognaise de lentilles corail|30|1|bol|pates:100 corail:45 pelee:150 carotte:50 oignon:50 huile:8 herbes:1 sel:1|Fais revenir l'oignon et la carotte en petits dés./Ajoute les lentilles, la tomate et un verre d'eau par personne, puis mijote 18 minutes./Sers sur les pâtes.
soupecour|Velouté de potimarron et tartines au chèvre|35|1|bol|potiron:300 oignon:50 creme:30 pain:70 chevre:40 bouillon:0.3 huile:6|Fais revenir l'oignon, ajoute le potimarron en cubes et couvre d'eau avec le bouillon./Cuis 20 minutes et mixe avec la crème./Fais griller le pain avec le chèvre.
soupecorail|Soupe de carottes et lentilles corail|30|1|bol|carotte:180 corail:50 oignon:50 coco:60 cumin:2 huile:6 sel:1|Fais revenir l'oignon et le cumin dans l'huile./Ajoute les carottes en rondelles et les lentilles, puis couvre largement d'eau./Cuis 20 minutes et mixe avec le lait de coco.
quiche|Quiche aux poireaux et lardons|45|1|plat|brisee:0.25 poireau:180 lardon:40 oeuf:0.8 creme:50 emmental:20 lait:40 salade:0.2 huile:4 sel:1|Fais fondre les poireaux émincés 10 minutes avec les lardons./Étale la pâte, ajoute la garniture, puis les œufs battus avec la crème, le lait et le fromage./Enfourne 30 minutes à 190 °C et sers avec la salade.
quichethon|Tarte au thon et à la moutarde|40|1|plat|brisee:0.25 thon:50 pelee:100 oeuf:0.6 creme:35 moutarde:8 emmental:20 salade:0.25 huile:4|Étale la pâte et tartine-la de moutarde./Ajoute le thon, la tomate égouttée, puis les œufs battus avec la crème. Couvre de fromage./Enfourne 30 minutes à 190 °C et sers avec la salade.
gratinendive|Endives au jambon gratinées|45|1|plat|endive:300 jambon:80 lait:120 beurre:12 farine:10 emmental:30 sel:1|Cuis les endives 20 minutes à la vapeur et égoutte-les bien./Prépare une béchamel avec le beurre, la farine et le lait./Roule les endives dans le jambon, nappe, ajoute le fromage et gratine 15 minutes à 200 °C.
pouletroti|Cuisses de poulet et pommes de terre au four|55|1|plat|pdt:300 cuisse:250 oignon:60 ail:0.15 huile:12 herbes:2 sel:1|Mélange les pommes de terre en quartiers, l'oignon et l'ail avec l'huile et les herbes./Pose les cuisses de poulet par-dessus./Enfourne 45 minutes à 200 °C, jusqu'à ce que le jus soit clair.
saumonlent|Saumon, poireaux fondants et riz|30|1|assiette|riz:65 saumon:125 poireau:200 creme:40 citron:0.25 huile:6 sel:1|Fais fondre les poireaux émincés 15 minutes à feu doux avec l'huile./Lance la cuisson du riz./Cuis le saumon décongelé 8 minutes à la poêle, ajoute la crème et le citron aux poireaux.
colin|Colin au four, tomate et olives|30|1|plat|poisson:130 pelee:130 olive:20 riz:70 ail:0.1 huile:8 herbes:1 sel:1|Mélange la tomate, les olives, l'ail et les herbes dans un plat./Pose le poisson, sale et arrose d'huile./Enfourne 22 minutes à 200 °C et sers avec le riz.
couscous|Semoule aux merguez et légumes|35|1|bol|semoule:75 merguez:85 carotte:120 pois:70 pelee:80 oignon:40 cumin:2 huile:6 sel:1|Fais revenir l'oignon et la carotte en bâtonnets, puis ajoute la tomate, le cumin et un verre d'eau par personne./Mijote 20 minutes et ajoute les pois chiches./Grille les merguez à la poêle et sers sur la semoule.
tajine|Couscous de légumes d'hiver|35|1|bol|semoule:80 pois:100 carotte:120 potiron:150 oignon:40 pelee:80 cumin:2 huile:8 sel:1|Fais revenir l'oignon et le cumin dans l'huile./Ajoute carottes, potimarron, tomate et un verre d'eau par personne, puis mijote 25 minutes./Ajoute les pois chiches et sers sur la semoule.
burger|Burgers maison et frites au four|25|1|assiette|burger:1 hache:120 frite:200 emmental:20 oignon:20 salade:0.1 moutarde:5 sel:1|Enfourne les frites selon le paquet./Façonne les steaks et cuis-les à cœur 4 à 5 minutes par face./Monte les burgers avec le fromage, l'oignon et la salade.
hachis|Hachis parmentier|50|1|plat|pdt:300 hache:110 oignon:60 lait:50 beurre:12 emmental:20 sel:1|Cuis les pommes de terre et écrase-les avec le lait et le beurre./Fais revenir l'oignon et le bœuf jusqu'à cuisson complète./Monte en couches, ajoute le fromage et gratine 20 minutes à 200 °C.
choufarci|Chou sauté aux saucisses et pommes de terre|40|1|poele|chou:250 saucisse:100 pdt:220 oignon:50 cumin:1 huile:8 sel:1|Fais revenir l'oignon et le chou émincé 10 minutes dans l'huile avec le cumin./Ajoute les pommes de terre en dés et un verre d'eau, puis couvre 18 minutes./Ajoute les saucisses en rondelles pour les 8 dernières minutes.
chouchinois|Nouilles de riz sautées au chou et tofu|25|1|bol|nouilleriz:75 chou:180 tofu:100 carotte:60 gingembre:5 soja:15 huile:10|Réhydrate les nouilles selon le paquet./Fais dorer le tofu, réserve, puis saisis le chou et la carotte émincés 8 minutes avec le gingembre./Ajoute les nouilles, le tofu et la sauce soja.
boulgour|Boulgour, brocoli et feta|25|1|bol|boulgour:80 brocoli:200 feta:50 noix:15 citron:0.25 huile:8 sel:1|Cuis le boulgour selon le paquet./Cuis le brocoli en bouquets 6 minutes à la vapeur./Mélange avec la feta, les noix, l'huile et le citron.
shakshuka|Œufs à la tomate et aux épices|25|1|poele|oeuf:2 pelee:200 oignon:60 pain:80 ail:0.1 cumin:2 paprika:2 huile:8 sel:1|Fais revenir l'oignon, l'ail et les épices dans l'huile./Ajoute la tomate et mijote 12 minutes./Casse les œufs dans la sauce, couvre 6 minutes et sers avec le pain.
raclette|Raclette du dimanche|30|1|plat|pdt:300 raclette:180 jambon:80 salade:0.2 vinaigre:4 huile:6|Cuis les pommes de terre avec la peau 25 minutes à l'eau salée./Prépare la salade et répartis le jambon./Fais fondre le fromage à l'appareil ou sous le gril.
porcmout|Côtes de porc à la moutarde et haricots verts|25|1|assiette|haricot:200 porc:180 creme:35 moutarde:10 pdt:180 huile:6 sel:1|Cuis les pommes de terre en dés 15 minutes à l'eau salée et ajoute les haricots à mi-cuisson./Saisis le porc 5 minutes par face, jusqu'à ce qu'il soit cuit à cœur./Prépare la sauce dans la poêle avec la crème et la moutarde.
galettepdt|Galettes de pommes de terre au saumon fumé|35|1|assiette|pdt:280 saumonf:55 oeuf:0.5 creme:30 farine:10 salade:0.25 citron:0.25 huile:12 sel:1|Râpe les pommes de terre et presse-les bien./Mélange avec l'œuf et la farine, puis dore de petites galettes 5 minutes par face./Sers avec le saumon, la crème citronnée et la salade.
poelee|Poêlée de pommes de terre, champignons et œuf|30|1|poele|pdt:280 champi:100 oeuf:1 oignon:50 ail:0.1 huile:12 herbes:1 sel:1|Fais dorer les pommes de terre en dés 18 minutes dans l'huile./Ajoute l'oignon, les champignons et l'ail pour 8 minutes./Termine avec un œuf au plat par personne.
gratindouce|Patates douces rôties, pois chiches et sauce yaourt|40|1|plat|patdouce:280 pois:100 oignon:50 yaourt:80 citron:0.25 cumin:2 paprika:1 huile:12 sel:1|Coupe les patates douces et l'oignon, puis mélange avec les pois chiches, l'huile et les épices./Enfourne 30 minutes à 200 °C./Sers avec le yaourt citronné.
pdtlent|Ragoût de lentilles, carottes et pommes de terre|40|1|bol|lentille:75 carotte:100 pdt:150 oignon:50 concentre:10 ail:0.1 herbes:1 huile:8 sel:1|Fais revenir l'oignon, l'ail et les carottes dans l'huile./Ajoute lentilles, pommes de terre, concentré et herbes, puis couvre largement d'eau./Mijote 28 minutes et sale à la fin.
ratatouille|Ratatouille et riz|45|1|bol|courgette:150 aubergine:130 tomate:150 poivron:80 riz:75 oignon:50 ail:0.1 huile:14 herbes:2 sel:1|Fais dorer les légumes en dés l'un après l'autre dans l'huile./Réunis-les avec l'ail et les herbes, puis mijote 25 minutes./Sers avec le riz.
tomatemozza|Tarte fine tomate et mozzarella|35|1|plat|feuillete:0.3 tomate:180 mozza:60 moutarde:6 salade:0.25 huile:6 herbes:1|Étale la pâte et tartine-la de moutarde./Couvre de tomates en rondelles, de mozzarella et d'herbes./Enfourne 25 minutes à 200 °C et sers avec la salade.
patescourg|Pâtes aux courgettes et à la feta|20|0|bol|pates:100 courgette:180 feta:45 ail:0.1 huile:10 sel:1|Fais cuire les pâtes./Fais dorer les courgettes en rondelles avec l'ail 10 minutes./Mélange avec les pâtes et la feta émiettée.
pitagrec|Salade grecque aux pois chiches|12|0|bol|concombre:0.4 tomate:150 pois:110 feta:45 olive:20 pain:60 huile:10 vinaigre:5|Coupe le concombre et les tomates en dés./Ajoute les pois chiches rincés, la feta et les olives./Assaisonne et sers avec le pain.
risotto|Risotto aux champignons|40|2|assiette|riz:85 champi:120 oignon:40 parmesan:25 beurre:12 bouillon:0.3 huile:6|Fais dorer les champignons et réserve-les. Fais revenir l'oignon dans l'huile, puis nacre le riz./Ajoute le bouillon chaud louche par louche pendant 20 minutes en remuant./Hors du feu, ajoute le beurre, le fromage et les champignons.
lasagne|Pâtes au four façon lasagnes|60|2|plat|pates:90 hache:100 pelee:150 lait:120 beurre:12 farine:10 mozza:35 oignon:50 huile:6 sel:1|Prépare une sauce avec l'oignon, le bœuf et la tomate, 20 minutes./Prépare une béchamel avec le beurre, la farine et le lait. Cuis les pâtes aux deux tiers./Monte en couches, termine par la mozzarella et enfourne 25 minutes à 190 °C.
tikka|Poulet façon tikka et naan|50|2|bol|riz:60 poulet:130 yaourt:60 pelee:120 creme:35 naan:1 oignon:50 gingembre:5 curry:4 paprika:2 huile:8 sel:1|Fais mariner le poulet en dés avec le yaourt, le curry et le paprika 20 minutes au frais./Fais revenir l'oignon et le gingembre, puis saisis le poulet./Ajoute la tomate et la crème, mijote 15 minutes et sers avec le riz et les naans.
paella|Riz au chorizo, poulet et crevettes|45|2|poele|riz:85 chorizo:35 poulet:70 crevette:50 petitpois:50 pelee:70 oignon:40 paprika:2 huile:6 sel:1|Fais dorer le chorizo et le poulet, puis l'oignon./Ajoute le riz, le paprika, la tomate et deux fois et demie le volume d'eau du riz. Cuis 16 minutes sans remuer./Ajoute les petits pois et les crevettes pour les 5 dernières minutes.
parmentierveg|Parmentier de lentilles et patate douce|55|2|plat|patdouce:280 lentille:70 carotte:70 oignon:50 concentre:12 herbes:1 huile:12 sel:1|Cuis les lentilles 22 minutes. Cuis les patates douces 15 minutes et écrase-les avec la moitié de l'huile./Fais revenir l'oignon et la carotte, puis ajoute les lentilles, le concentré et les herbes./Monte en couches et enfourne 20 minutes à 200 °C.
currylegumes|Curry de légumes d'hiver et pois chiches|40|2|bol|riz:70 patdouce:150 pois:90 epinardsurg:70 coco:110 oignon:50 gingembre:5 curry:4 huile:8 sel:1|Fais revenir l'oignon et le gingembre, puis ajoute le curry./Ajoute la patate douce en cubes, le lait de coco et un peu d'eau, puis cuis 18 minutes./Ajoute les pois chiches et les épinards pour 7 minutes. Sers avec le riz.
boulettes|Boulettes de bœuf à la tomate et semoule|45|2|bol|semoule:75 hache:115 oeuf:0.25 pelee:170 oignon:60 ail:0.1 cumin:2 herbes:1 huile:8 sel:1|Mélange le bœuf, la moitié de l'oignon râpé, l'œuf et le cumin, puis façonne des boulettes./Dore-les et réserve. Fais revenir le reste d'oignon et l'ail, ajoute la tomate./Remets les boulettes et mijote 20 minutes. Sers avec la semoule.`;
const R=R0.trim().split('\n').map(l=>{const[id,n,t,l2,k,ing,st]=l.split('|');return{id,n,t:+t,l:+l2,k,i:ing.split(' ').map(x=>{const[a,q]=x.split(':');return[a,+q]}),s:st.split('/')}});

// Écarts de prix : E.Leclerc = 1. e:1 signifie que l'écart est une estimation, pas un chiffre publié pour ce format.
const K=.98; // niveau d'E.Leclerc par rapport à la moyenne du marché
const M={
lidl:['Lidl',.973,0,'Radin Malin, octobre à décembre 2026'],
aldi:['Aldi',.979,0,'Radin Malin, octobre à décembre 2026'],
netto:['Netto',.99,1,'Crompa, estimation'],
leclerc:['E.Leclerc',1,0,'Que Choisir, décembre 2026 (enseigne de référence)'],
hyperu:['Hyper U',1.028,0,'Distri Prix, décembre 2026'],
interh:['Intermarché Hyper',1.029,0,'Distri Prix, décembre 2026'],
inters:['Intermarché Super',1.051,0,'Crompa, d’après Que Choisir, mai-juin 2026'],
superu:['Super U',1.057,0,'Crompa, d’après Que Choisir, mai-juin 2026'],
auchan:['Auchan hypermarché',1.059,0,'Que Choisir, décembre 2026 (un peu moins de 6 %)'],
carrefour:['Carrefour hypermarché',1.067,0,'Que Choisir, décembre 2026'],
market:['Carrefour Market',1.085,1,'Estimation, d’après le classement de Radin Malin'],
auchans:['Auchan supermarché',1.133,0,'Que Choisir, décembre 2026 (20 € sur 150 €)'],
monoprix:['Monoprix',1.235,1,'Crompa, estimation d’après 60 Millions, fin 2024']};
