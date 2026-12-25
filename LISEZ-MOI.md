# Portfolio de Nicolas Jan-Correia

En ligne : https://mon-cv-web.vercel.app

## Changer un texte

Tous les textes sont dans deux fichiers, avec les mêmes repères dans les deux :

- `textes/fr.txt` pour le français
- `textes/en.txt` pour l'anglais

Change ce que tu veux, sauf les lignes entre `[crochets]` et celles qui commencent par `@`.
Les villes affichées sur les photos sont tout en bas, sous `[photos]`.

**Le plus simple, sans rien installer :** sur GitHub, ouvre `textes/fr.txt`, clique sur le crayon,
modifie, puis « Commit changes ». Le site en ligne se met à jour tout seul en une minute environ.

**Sur l'ordinateur, pour voir le résultat avant :** ouvre un terminal dans ce dossier et lance

```bash
npm run dev
```

puis va sur http://localhost:3000. La page se recharge dès que tu enregistres un fichier.
Rien à installer à part [Node](https://nodejs.org).

## Ajouter une image à la page Inspirations

1. Dépose l'image dans `site/oeuvres` (jpg, png ou webp, environ 1200 pixels de haut).
2. Dans `textes/fr.txt` et `textes/en.txt`, sous `[oeuvres]`, ajoute une ligne dans la bonne famille :
   `nom-du-fichier = artiste, date`

Elle se place toute seule sur la table, et le fond prend une couleur assortie.
Pense à noter d'où elle vient dans `site/oeuvres/SOURCES.txt`.

## Changer un logo du panneau

Les logos sont dans `site/logos`, sur fond transparent si possible. Dépose le nouveau fichier sous le même nom, en webp.
Pour en ajouter un, il faut aussi une ligne dans la liste `LOGOS`, en haut de `construire.mjs`.

## Remplacer une photo

Les photos sont dans `site/photos`, au format webp ([Squoosh](https://squoosh.app) convertit gratuitement).
Garde exactement le même nom, et supprime l'ancienne version dans `site/photos/petites` et `site/photos/vignettes` :
le site utilisera la nouvelle partout.

## Changer le CV, l'adresse mail ou le téléphone

- Le CV : remplace `site/assets/Resume_Nicolas_Jan_Correia_2026.pdf` en gardant le nom.
- L'adresse mail et le téléphone : dans les deux fichiers de textes, sous `[contact]`.

## Revoir l'ancien site

```bash
npm run archive
```

puis http://localhost:3001. Les détails sont dans `archive/LISEZ-MOI.md`.

## Ce qu'il y a dans ce dossier

| Dossier ou fichier | Ce que c'est |
| --- | --- |
| `textes/` | tous les textes du site, à modifier librement |
| `site/` | la mise en page, les animations, les photos, les œuvres et les polices |
| `construire.mjs` | assemble les textes et `site/` pour fabriquer les pages |
| `vercel.json` | les réglages de la mise en ligne |
| `archive/` | l'ancien site, prêt à être consulté |
