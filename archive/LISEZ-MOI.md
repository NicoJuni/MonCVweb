# L'ancien site (en ligne jusqu'à la refonte)

`site-2026` contient le site tel qu'il était en ligne, sans le code qui ne servait plus.

## Le revoir

Depuis le dossier principal, sans rien installer :

```bash
npm run archive
```

puis http://localhost:3001.

## Ce qui a changé par rapport à l'original

- Les photos font 2200 pixels au maximum au lieu de 4032, sous les mêmes noms : le dossier passe de 139 à 24 Mo.
- Ce qui n'était jamais utilisé a été retiré : un composant, une police, un réglage et six images.
- Les textes, la mise en page et les animations sont identiques.

## Retrouver l'original exact, ou le remettre en ligne

La version d'origine, avec les photos en taille réelle, est gardée dans l'historique GitHub
sous le repère `v1-en-ligne-2026-08`.

## Le modifier (il faut connaître Next.js)

Le code est dans `site-2026/src` et les photos dans `site-2026/public`. Dans `site-2026` :
`npm install`, puis `npm run dev`. Le dossier `pret` est le résultat déjà construit.
