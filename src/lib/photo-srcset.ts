/* ══════════════════════════════════════════════════════════════════════════
 * photo-srcset.ts — Mobile · sert une variante allégée des photos.
 *
 * Les photos du portfolio sortent de l'appareil (3 à 6 Mo, jusqu'à 4032px de
 * large). Sur mobile, la page /passions en réclamait plus de 100 Mo. Une copie
 * réduite de chaque photo vit dans public/assets/photos-mobile/ (voir
 * scripts/generate-mobile-photos.sh) et pèse ~250 Ko.
 *
 * C'est le navigateur qui arbitre, via `srcset` / `sizes` :
 *
 *   • ≥ 768px  → `sizes` vaut 4000px : seul le candidat `4000w` (l'original)
 *                est assez grand. Le desktop reçoit donc EXACTEMENT le même
 *                fichier qu'avant, quelle que soit la densité d'écran.
 *   • < 768px  → `sizes` vaut 400px : en densité 2x il faut 800px, en 3x il en
 *                faut 1200 — dans les deux cas le candidat `1200w`, c'est-à-dire
 *                la variante allégée, suffit et l'emporte.
 *
 * `src` reste renseigné : un navigateur qui ignorerait `srcset` charge
 * l'original, jamais une image cassée.
 *
 * Le rapport largeur/hauteur est identique entre les deux fichiers : aucune
 * mise en page ne bouge selon la variante choisie (important pour le rail
 * horizontal de /passions, dont la course est mesurée à partir de la largeur
 * réelle des images).
 * ══════════════════════════════════════════════════════════════════════════ */

const FULL_DIR = '/assets/photos/'
const MOBILE_DIR = '/assets/photos-mobile/'

/** Doit rester aligné sur JPEG_WIDTH de scripts/generate-mobile-photos.sh. */
const MOBILE_W = 1200

export type ResponsivePhoto = {
  src?: string
  srcSet?: string
  sizes?: string
}

/**
 * À étaler sur un <img> : `<img {...responsivePhoto(src)} alt="…" />`.
 * Tout chemin hors de /assets/photos/ est renvoyé tel quel, sans `srcset`.
 */
export function responsivePhoto(src: string | undefined): ResponsivePhoto {
  if (!src || !src.startsWith(FULL_DIR)) return { src }

  const mobile = MOBILE_DIR + src.slice(FULL_DIR.length)

  return {
    src,
    srcSet: `${mobile} ${MOBILE_W}w, ${src} 4000w`,
    sizes: '(max-width: 767px) 400px, 4000px',
  }
}
