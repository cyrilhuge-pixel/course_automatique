# Sept soirs

Application web de planification des dîners et de budget courses : 7 dîners, une liste triée par rayon et une comparaison de 13 enseignes.

## Fichiers

- `data.js` : recettes, ingrédients, prix moyens et écarts de prix des enseignes.
- `app.js` : génération des menus, calculs, écrans et sauvegarde.
- `index.src.html` : structure et styles.
- `index.html` : application assemblée, à ouvrir dans un navigateur. Ne pas la modifier à la main.
- `test.js` : parcours complet dans un navigateur.

## Commandes

```
npm install
npm run build
npm test
```

## Prix

Les prix sont des estimations : un prix moyen par article, multiplié par l'écart de prix de chaque enseigne. Dix fruits et légumes viennent de l'observatoire de Familles Rurales (juin 2026). Les autres prix moyens sont estimés. La source de chaque écart est notée dans `data.js`. Les prix saisis par l'utilisateur remplacent les estimations.

## Sauvegarde des données

Publiée comme artefact Claude, l'application garde les menus dans l'espace privé du compte. Ouverte ailleurs, elle les garde dans le navigateur.
