#!/usr/bin/env bash
# ══════════════════════════════════════════════════════════════════════════════
# generate-mobile-photos.sh
#
# Génère public/assets/photos-mobile/ — une réplique allégée, à l'identique en
# arborescence et en nom de fichier, de public/assets/photos/.
#
# POURQUOI : les originaux sortent de l'appareil photo (3 à 6 Mo pièce, jusqu'à
# 4032px de large). Sur desktop c'est indolore ; en 4G sur un téléphone, la page
# /passions demandait plus de 100 Mo d'images. Les variantes générées ici pèsent
# ~250 Ko et suffisent largement pour un écran de 400px de large, même en 3x.
#
# QUI CHOISIT QUOI : le navigateur, via l'attribut `srcset` posé par
# src/lib/photo-srcset.ts. Au-dessus de 768px l'original est servi tel quel —
# le rendu desktop est donc strictement inchangé.
#
# QUAND LE RELANCER : après avoir ajouté ou remplacé une photo dans
# public/assets/photos/. Le script est idempotent (il saute ce qui est déjà à
# jour) et ne modifie JAMAIS les originaux.
#
#   ./scripts/generate-mobile-photos.sh
#
# Dépendance : `sips`, livré avec macOS.
# ══════════════════════════════════════════════════════════════════════════════

set -euo pipefail

SRC_DIR="public/assets/photos"
OUT_DIR="public/assets/photos-mobile"

# Largeur cible. 1200px couvre un écran de 400px de large en densité 3x, ce qui
# est la borne haute des téléphones actuels. Doit rester cohérent avec le
# descripteur `1200w` déclaré dans src/lib/photo-srcset.ts.
JPEG_WIDTH=1200
JPEG_QUALITY=65

# Le seul PNG du dossier est la photo de profil, affichée dans une pastille de
# 84px de diamètre : 500px suffisent, et le format est conservé pour garder
# le canal alpha.
PNG_WIDTH=500

[ -d "$SRC_DIR" ] || { echo "Introuvable : $SRC_DIR" >&2; exit 1; }

made=0
skipped=0

while IFS= read -r -d '' src; do
  rel="${src#"$SRC_DIR"/}"
  base="$(basename "$rel")"

  # Fichiers système macOS
  case "$base" in .DS_Store|._*) continue ;; esac

  out="$OUT_DIR/$rel"

  # Déjà généré et plus récent que la source → on passe.
  if [ -f "$out" ] && [ "$out" -nt "$src" ]; then
    skipped=$((skipped + 1))
    continue
  fi

  mkdir -p "$(dirname "$out")"

  ext="$(printf '%s' "${base##*.}" | tr '[:upper:]' '[:lower:]')"

  # `sips --out` renormalise les noms de fichiers accentués en NFD (« é » écrit
  # e + accent combinant), alors que les chemins codés en dur dans src/lib/
  # sont en NFC : les variantes de « Musée Design Danois.jpg » & co partaient
  # alors en 404 sur mobile. On écrit donc dans un fichier temporaire, puis on
  # le déplace sous le nom exact — `mv` respecte les octets qu'on lui donne.
  tmp="$(dirname "$out")/.tmp-mobile-photo.${ext}"
  if [ "$ext" = "png" ]; then
    sips --resampleWidth "$PNG_WIDTH" -s format png "$src" --out "$tmp" >/dev/null
  else
    sips --resampleWidth "$JPEG_WIDTH" \
         -s format jpeg -s formatOptions "$JPEG_QUALITY" \
         "$src" --out "$tmp" >/dev/null
  fi
  mv -f "$tmp" "$out"

  made=$((made + 1))
  printf '  %s\n' "$rel"
done < <(find "$SRC_DIR" -type f -print0)

echo
echo "Variantes mobiles : $made générée(s), $skipped à jour."
du -sh "$SRC_DIR" "$OUT_DIR"
