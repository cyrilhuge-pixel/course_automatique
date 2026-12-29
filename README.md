# Sept soirs

Application web de planification des dîners et de budget courses : 7 dîners, une liste triée par rayon et une comparaison de 13 enseignes.

## Fichiers

- `data.js` : recettes, ingrédients, prix moyens et écarts de prix des enseignes.
- `app.js` : génération des menus, calculs, écrans et sauvegarde.
- `index.src.html` : structure et styles.
- `index.html` : application assemblée, à ouvrir dans un navigateur. Ne pas la modifier à la main.
- `photos/` et `photos.json` : photos des plats, avec auteur, licence et page d'origine.
- `test.js` : parcours complet dans un navigateur.

## Commandes

```
npm install
npm run build
npm test
python3 releves.py DOSSIER_CACHE   # actualise les relevés, puis npm run build
```

## Repas et courses

- Glisser un plat vers la gauche en propose un autre, vers la droite revient au précédent. Le toucher ouvre la recette.
- Un légume ou tout autre ingrédient peut être ajouté à un plat ; il passe dans la liste de courses.
- La recherche de recettes sur le web, l'import d'une recette et la lecture d'une liste en photo passent par Claude : ils ne marchent que dans la version publiée comme artefact.

## Photos

Les photos viennent de [Wikimedia Commons](https://commons.wikimedia.org) et sont recadrées. Elles illustrent le type de plat, pas la recette exacte. Chaque photo garde sa propre licence, indiquée dans `photos.json` et sous la recette. Un plat sans photo garde un dessin.

## Prix

Les prix sont des estimations : un prix de référence par article, multiplié par l'écart de prix de chaque enseigne. Dix fruits et légumes viennent de l'observatoire de Familles Rurales (juin 2026). La plupart des autres sont des médianes de prix relevés en magasin en 2026, calculées par `releves.py` à partir d'[Open Prices](https://prices.openfoodfacts.org) (Open Food Facts, licence ODbL) et rangées dans `releves.json`. Le reste est estimé. La source de chaque écart est notée dans `data.js`. Les prix saisis par l'utilisateur remplacent les estimations.

## Sauvegarde des données

Publiée comme artefact Claude, l'application garde les menus dans l'espace privé du compte. Ouverte ailleurs, elle les garde dans le navigateur.
