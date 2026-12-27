#!/usr/bin/env node
// Construit le site à partir des textes (textes/fr.txt et textes/en.txt) et du dossier site/.
//
//   node construire.mjs            le site complet, dans dist/
//   node construire.mjs --voir     la même chose, avec un aperçu sur ton ordinateur qui se met à jour tout seul
//   node construire.mjs --apercu   une version en une seule page, pour un aperçu privé (dans apercu/)
//
// Aucune dépendance à installer : Node suffit.
import { readFileSync, writeFileSync, existsSync, mkdirSync, rmSync, readdirSync, linkSync, copyFileSync, statSync, watch } from 'node:fs';
import { join, dirname, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'node:http';
import { createHash } from 'node:crypto';

const ICI = dirname(fileURLToPath(import.meta.url)), SITE = join(ICI, 'site');
const APERCU = process.argv.includes('--apercu'), VOIR = process.argv.includes('--voir');
const SORTIE = join(ICI, APERCU ? 'apercu' : 'dist');

// ---- les réglages
const ADRESSE = 'https://mon-cv-web.vercel.app';
const LINKEDIN = 'https://www.linkedin.com/in/nicolasjancorreia/';
const CV = 'assets/Resume_Nicolas_Jan_Correia_2026.pdf';
const LANGUES = ['fr', 'en'], PAGES = ['accueil', 'experiences', 'parcours', 'passions', 'inspirations'];
const MARQUES = {
  // f : le fond, e : l'encre, plan : la mise en page et la façon dont le nom arrive,
  // b : la place de la bande dans les trois moments (ordinateur, téléphone, image), en % depuis le haut, la droite, le bas et la gauche
  'adidas-kam': { v: 'adidas', f: '#000000', e: '#ffffff', plan: 'A', fond: 'fond-adidas', b: [['0 0 47 46', '7 0 52 0', 'fond-adidas'], ['0 74 0 0', '0 88 0 0', 'fond-adidas'], ['0 0 0 86', '0 0 0 90', 'lyon-maillot']] },
  sportfive: { v: 'sportfive', f: '#e8101a', e: '#ffffff', plan: 'B', fond: 'fond-sportfive', b: [['31 33 0 33', '40 0 9 0', 'fond-sportfive'], ['0 0 0 66', '0 0 0 88', 'lyon-stade'], ['0 90 0 0', '0 90 0 0', 'lyon-loge']] },
  'adidas-chair': { v: 'chaire', f: '#0a45c4', e: '#ffffff', plan: 'C', fond: 'suisse-trophees', b: [['0 52 28 0', '7 0 55 0', 'suisse-trophees'], ['0 82 0 0', '0 88 0 0', 'suisse-trophees'], ['0 0 0 86', '0 0 0 90', 'fond-adidas']] },
  m6: { v: 'm6', f: '#d9dbde', e: '#000000', plan: 'D', fond: 'fond-m6', b: [['0 0 0 52', '7 0 50 0', 'fond-m6'], ['0 78 0 0', '0 0 0 88', 'fond-m6'], ['0 0 0 86', '0 90 0 0', 'fond-m6']] },
  'roland-garros': { v: 'roland', f: '#c4511f', e: '#ffffff', plan: 'E', fond: 'roland-garros-terre', b: [['0 0 36 38', '7 0 50 0', 'roland-garros-terre'], ['0 64 0 0', '0 88 0 0', 'roland-garros-2025'], ['0 0 0 84', '0 0 0 90', 'fond-lacoste']] }
};
const ECOLES = {
  // ou : la longitude et la latitude, pour le globe ; forme : la fenêtre de la ville
  'essec-cergy': { ou: [2.06, 49.04], forme: 'cercle', image: 'globe', photo: 'suisse-trophees', formeP: 'rect' },
  'essec-rabat': { ou: [-6.84, 34.02], forme: 'arche', image: 'chefchaouen-ville', photo: 'chefchaouen-ville', formeP: 'arche' },
  'cbs-copenhague': { ou: [12.59, 55.69], forme: 'pignon', image: 'copenhague-nyhavn', photo: 'copenhague-nyhavn', formeP: 'pignon' },
  'dauphine-paris': { ou: [2.35, 48.86], forme: 'cintre', image: 'roland-garros-soir', photo: 'roland-garros-soir', formeP: 'cintre' }
};
const JAPON = ['kyoto-torii', 'tokyo-pagode', 'tokyo-chiens', 'osaka-chateau', 'osaka-namba', 'osaka-rue', 'kyoto-etang', 'kyoto-barque', 'tokyo-parc', 'japon-train', 'tokyo-skytree', 'kyoto-nuit'];
const COPENHAGUE = [['copenhague-nyhavn', 22], ['copenhague-lego', 9], ['copenhague-rosenborg', 27], ['copenhague-design', 3], ['copenhague-metro', 18], ['roskilde-cathedrale', 8], ['copenhague-toits', 25], ['malmo-hotel-de-ville', 13]];
const MAROC = ['chefchaouen-ville', 'tanger', 'chefchaouen-pot', 'essaouira', 'marrakech-souk', 'maroc-terrasse', 'chefchaouen-marches'];
// une photo pour l'ouverture, puis une par compétence, dans l'ordre des textes
const SAVOIRS = ['copenhague-design', 'copenhague-lego', 'tokyo-skytree', 'osaka-namba', 'tokyo-chiens', 'japon-train', 'marrakech-souk', 'osaka-rue'];
const VOILE = { 'tokyo-chiens': .3, 'copenhague-lego': .24, 'osaka-rue': .24 }; // les photos claires, un peu assombries sous le mot
// le panneau d'interview : le logo, la page où il mène, son nom
const LOGOS = [['adidas', 'experiences/adidas-kam', 'adidas'], ['essec', 'parcours/essec-cergy', 'ESSEC Business School'], ['sportfive', 'experiences/sportfive', 'Sportfive'], ['dauphine', 'parcours/dauphine-paris', 'Université Paris Dauphine, PSL'], ['m6', 'experiences/m6', 'M6'], ['cbs', 'parcours/cbs-copenhague', 'Copenhagen Business School'], ['roland-garros', 'experiences/roland-garros', 'Roland-Garros'], ['lacoste', 'experiences/roland-garros', 'Lacoste']];
const FAMILLES = { football: '#0f7a4a', tennis: '#c4511f', japon: '#1f4fd0', danemark: '#c8102e', maroc: '#ffc72c', medias: '#000000' };
const COULEURS = { rousseau: '#5d8f3a', giersing: '#d9a441', malevitch: '#ffffff', averse: '#f2c230', raijin: '#c9a24a', ryogoku: '#16305c', milton: '#1f4fd0', fischer: '#f4b8a5', versacrum: '#b5371f', poker: '#000000', inca: '#e3231b', bellows: '#1c4a22', liebermann: '#8fb4c9', hammershoi: '#4a4636', bindesboll: '#d9dbde', chefchaouen: '#1e55e0', sale: '#f2b8c0', ceinture: '#0c3b2e' };
const LIENS = { football: 'passions/sport', tennis: 'experiences/roland-garros', japon: 'passions/voyage', danemark: 'parcours/cbs-copenhague', maroc: 'passions/maroc', medias: 'experiences/m6' };

// ---- lire les textes
const soucis = [];
function lireTextes(langue) {
  const nom = `textes/${langue}.txt`, T = {}; let s = null, c = null;
  readFileSync(join(ICI, nom), 'utf8').replace(/^\uFEFF/, '').split(/\r\n|\r|\n/).forEach((brut, i) => {
    const l = brut.trim(); if (l[0] == '#') return; let m;
    if (m = l.match(/^\[(.+)\]$/)) { s = m[1].trim(); if (T[s]) soucis.push(`${nom}, ligne ${i + 1} : la partie [${s}] existe déjà plus haut.`); T[s] ??= {}; c = null; return }
    if (m = l.match(/^@\s*([\w-]+)$/)) { if (!s) { soucis.push(`${nom}, ligne ${i + 1} : « ${l} » arrive avant la première [partie].`); return } c = m[1]; T[s][c] = []; return }
    if (!s) { if (l) soucis.push(`${nom}, ligne ${i + 1} : ce texte n'est dans aucune [partie], il n'apparaîtra pas.`); return }
    (T[s][c ?? '_'] ??= []).push(l)
  });
  for (const S of Object.values(T)) for (const k in S) S[k] = S[k].join('\n').trim();
  return T
}
// les espaces et les apostrophes, comme dans un livre
const soigner = {
  fr: t => t.replace(/'/g, '’').replace(/\.\.\./g, '…').replace(/([^\s!?…(«])\s*([!?;])/g, '$1\u202f$2').replace(/\s+([!?;»])/g, '\u202f$1').replace(/«\s*/g, '«\u202f').replace(/\s+:/g, '\u00a0:').replace(/(\d) (?=(mois|jours|ans|M€|€|%))/g, '$1\u00a0').replace(/-(?=(nous|vous|moi|je|tu|il|elle|on|ce|ci|là)(?![\p{L}-]))/gu, '-\u2060'),
  en: t => t.replace(/(^|[\s(])"/g, '$1“').replace(/"/g, '”').replace(/'/g, '’').replace(/\.\.\./g, '…').replace(/(\d) (?=(months|days|years))/g, '$1\u00a0')
};
const echapper = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function outils(langue, T, F) {
  const brut = (s, c, facultatif) => {
    const v = T[s]?.[c]; if (v !== undefined && (v || facultatif)) return v;
    const f = F[s]?.[c]; if (f === undefined) { if (!facultatif) throw new Error(`Il manque « @${c} » dans la partie [${s}] de textes/fr.txt.`); return '' }
    if (v === undefined && langue != 'fr') soucis.push(`textes/${langue}.txt : il manque « @${c} » dans [${s}], j'affiche la version française.`); if (!f && !facultatif) soucis.push(`textes/fr.txt : « @${c} » est vide dans [${s}].`); return f
  };
  const t = x => echapper(soigner[langue](x));
  const o = {
    langue, brut, t,
    un: (s, c) => t(brut(s, c).replace(/\s*\n\s*/g, ' ')),                                  // un texte d'une traite
    lignes: (s, c, f) => brut(s, c, f).split('\n').map(x => x.trim()).filter(Boolean).map(t),        // une ligne par élément
    br: (s, c) => o.lignes(s, c).join('<br>'),
    paras: (s, c) => brut(s, c).split(/\n\s*\n/).map(p => t(p.replace(/\s*\n\s*/g, ' '))),         // des paragraphes
    p: (s, c) => o.paras(s, c).map(x => `<p>${x}</p>`).join(''),
    blocs: (s, c) => brut(s, c).split(/\n\s*\n/).map(b => b.split('\n').map(x => x.trim()).filter(Boolean).map(t)), // des blocs de plusieurs lignes
    lieu: n => { const lire = X => { const l = (X.photos?._ || '').split('\n').find(x => x.split('=')[0].trim() == n); return l === undefined ? undefined : l.slice(l.indexOf('=') + 1).trim() }; const v = lire(T) ?? lire(F); if (v === undefined) soucis.push(`textes/fr.txt : la photo « ${n} » n'est pas dans [photos].`); return t(v || '') },
    bouton: c => o.un('boutons', c)
  };
  return o
}

// ---- adresses
const base = APERCU ? '' : '/';
const adresse = (langue, va) => { const [p, a] = va.split('/'); if (APERCU) return `#${langue}/${p}${a ? '/' + a : ''}`; const d = (langue == 'fr' ? '' : '/' + langue) + (p == 'accueil' ? '' : '/' + p); return (d || '/') + (a ? '#' + a : '') };
const lien = (o, va, contenu, cl = '', plus = '') => `<a${cl ? ` class="${cl}"` : ''} href="${adresse(o.langue, va)}" data-va="${va}"${plus}>${contenu}</a>`;

// ---- images : leur taille se lit au début du fichier
function taille(f) {
  const b = readFileSync(f); if (b.toString('latin1', 0, 4) == 'RIFF') { const k = b.toString('latin1', 12, 16); if (k == 'VP8 ') return [b.readUInt16LE(26) & 16383, b.readUInt16LE(28) & 16383]; if (k == 'VP8L') { const n = b.readUInt32LE(21); return [(n & 16383) + 1, (n >> 14 & 16383) + 1] } return [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1] }
  if (b[0] == 137) return [b.readUInt32BE(16), b.readUInt32BE(20)];
  for (let i = 2; i < b.length;) { if (b[i] != 255) { i++; continue } const m = b[i + 1]; if (m >= 192 && m <= 207 && ![196, 200, 204].includes(m)) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)]; i += 2 + b.readUInt16BE(i + 2) } return [3, 4]
}
const petite = s => { const p = s.replace('oeuvres/', 'oeuvres/petites/'); return existsSync(join(SITE, p)) ? p : s };
const trouver = n => { for (const e of ['.webp', '.jpg', '.jpeg', '.png']) if (existsSync(join(SITE, 'oeuvres', n + e))) return 'oeuvres/' + n + e; return null };

// ---- petits morceaux de page
const marges = b => { const [, r, , l] = b.split(' ').map(Number), large = 100 - r - l; return large <= 0 || large >= 99 ? '--pl:0vw;--pr:0vw' : l == 0 ? `--pl:${large}vw;--pr:0vw` : `--pl:0vw;--pr:${100 - l}vw` };
const sec = (cl, f, e, [b, bm, i], plus = '') => `<section class="${cl}" data-f="${f}" data-e="${e}" data-b="${b}" data-bm="${bm}" data-i="${i}" data-md="${marges(b)}" data-mp="${marges(bm)}"${plus}>`;
const enLettres = (t, cl = () => '') => `<span class="cache">${t}</span><span aria-hidden="true">${[...t.replace(/&amp;/g, '&')].map((c, i) => `<span class="l${cl(c, i)}" style="--n:${i}">${c == '&' ? '&amp;' : c}</span>`).join('')}</span>`;
// le nom d'une entreprise, dans son lettrage : le 6 rouge de M6, la barre sous le V de Sportfive
const habit = v => v == 'm6' ? (c, i) => i == 1 ? ' six' : '' : v == 'sportfive' ? c => c.toLowerCase() == 'v' ? ' ve' : '' : () => '';
const marque = (v, nom) => v == 'm6' ? nom.replace('6', '<i class="six">6</i>') : v == 'sportfive' ? nom.replace(/v/i, m => `<i class="ve">${m}</i>`) : nom;

// ======================================================== les pages
const corps = {
  accueil(o) {
    const etoiles = brut => { let n = 0; const vers = ['', 'accueil/skills', 'experiences', 'passions']; return blanc => brut.split('*').map((b, i) => { if (i % 2 == 0) return o.t(b); const k = n++, c = `f f${k}`; return blanc || !vers[k] ? `<span class="${c}">${o.t(b)}</span>` : lien(o, vers[k], o.t(b), c) }).join('') };
    const SAUT = ' <span class="air"></span>', MANIF = o.brut('accueil', 'manifeste').replace(/\s*\n\s*\n\s*/g, ' ¶ ').replace(/\s*\n\s*/g, ' ');
    const manif = etoiles(MANIF); const m = manif(false); const m2 = manif(true).replace(/&#0;/g, '');
    const villes = Object.entries(ECOLES), tenir = .16, saut = (1 - tenir) / (villes.length - 1), pas = villes.flatMap(([, E], i) => [i * saut, i * saut + tenir].map(p => `${p.toFixed(3)}|@.v${i} .v-place|${E.image}|0||${E.forme}`));
    const savoirs = o.blocs('accueil', 'competences'), mots = o.blocs('accueil', 'mots');
    const arret = .07, ecart = (1 - arret) / savoirs.length, photos = [0, ...savoirs.keys()].map((k, i) => SAVOIRS[(i ? k + 1 : 0) % SAVOIRS.length]), fenetre = b => photos.flatMap((n, i) => [i * ecart, i * ecart + arret].map(p => `${p.toFixed(4)}|${b}|${n}|${VOILE[n] || .1}`)).join(';');
    const couper = t => { const M = t.split(' '); if (t.replace(/&amp;/g, '&').length < 10 || M.length < 2) return [t]; let k = 1, m = 1e9; for (let i = 1; i < M.length; i++) { const d = Math.abs(M.slice(0, i).join(' ').length - M.slice(i).join(' ').length); if (d < m) { m = d; k = i } } return [M.slice(0, k).join(' '), M.slice(k).join(' ')] };
    const enLignes = L => L.map(l => `<span class="s-l">${l}</span>`).join(' '), entete = o.lignes('accueil', 'competences-titre');
    return `
  <section class="ouv" data-f="#ffffff" data-e="#000000"
    data-k="0|0 43 0 43|terrain;.42|0 0 0 0|terrain;.66|0 0 0 0|terrain|.12;1|0 0 0 0|terrain|.3"
    data-km="0|0 32 0 32|terrain;.42|0 0 0 0|terrain;.66|0 0 0 0|terrain|.12;1|0 0 0 0|terrain|.3">
    <div class="colle">
      <h1 aria-label="Nicolas Jan-Correia"><span class="g" aria-hidden="true">Nicolas</span> <span class="d" aria-hidden="true">Jan-<br>Correia</span></h1>
      <p class="ouv-mot">${o.un('accueil', 'accroche')}</p>
    </div>
  </section>

  <section class="manif" id="manifeste" data-f="#ffffff" data-e="#000000"
    data-k="0|0 0 0 0|terrain|.3;.15|@.m-noir .f0|terrain|.12;.24|@.m-noir .f0|terrain|.12;.35|@.m-noir .f1|copenhague-design|.1;.44|@.m-noir .f1|copenhague-design|.1;.55|@.m-noir .f2|lyon-stade|.28;.64|@.m-noir .f2|lyon-stade|.28;.75|@.m-noir .f3|kyoto-torii|.12;.84|@.m-noir .f3|kyoto-torii|.12;1|0 0 0 0|lyon-loge|.45">
    <div class="colle"><div class="m-bloc"><p class="m-noir">${m.replace(/ ?¶ ?/g, SAUT)}</p><p class="m-blanc" aria-hidden="true">${m2.replace(/ ?¶ ?/g, SAUT)}</p></div></div>
  </section>

  <section class="annonce" id="experiences" data-f="#ffffff" data-e="#000000" data-b="0 0 0 72" data-bm="0 0 62 0" data-i="lyon-loge">
    <h2 class="gros">${o.un('accueil', 'experiences-titre')}</h2>
    <div class="txt">${o.p('accueil', 'experiences-texte')}<p>${lien(o, 'experiences', o.un('accueil', 'experiences-lien'), 'lien')}</p></div>
  </section>
  <section class="raies" data-f="#ffffff" data-e="#000000" data-b="0 0 0 100" data-bm="0 0 0 100" data-i="lyon-loge" aria-label="${o.un('menu', 'experiences')}">${Object.entries(MARQUES).map(([id, M]) => `<a data-va="experiences/${id}" data-couleur="${M.f}" href="${adresse(o.langue, 'experiences/' + id)}" style="--c:${M.f};--k:${M.e}" aria-label="${o.un(id, 'nom')}, ${o.un(id, 'poste')}"><img src="${base}photos/petites/${M.fond}.webp" alt="" loading="lazy"><b class="v-${M.v}">${o.brut(id, 'bandeau', true) ? o.un(id, 'bandeau') : marque(M.v, o.un(id, 'nom'))}</b></a>`).join('')}</section>

  <section class="villes" id="parcours" data-f="#0c3b2e" data-e="#ffc9d6" data-k="${pas.join(';')}">
    <div class="colle">
      <h2 class="gros">${o.br('accueil', 'parcours-titre')}</h2>
      ${villes.map(([id, E], i) => lien(o, 'parcours/' + id, `<span class="v-place"></span><span class="v-faits"><span class="v-quand">${o.un(id, 'quand')}</span><span class="v-ecole">${o.un(id, 'ecole')}</span><span>${o.un(id, 'diplome')}</span>${E.image == 'globe' ? '' : `<span class="v-lieu">${o.lieu(E.image)}</span>`}</span><b class="v-nom">${enLettres(o.un(id, 'ville'))}</b>`, `ville v${i}`, ` data-ou="${E.ou}"`)).join('\n      ')}
      ${lien(o, 'parcours', o.un('accueil', 'parcours-lien'), 'lien')}
    </div>
  </section>

  <section class="panneau" data-f="#ffffff" data-e="#000000" data-b="0 50 0 50" data-bm="0 50 0 50" data-i="${SAVOIRS[0]}" aria-label="${o.bouton('logos')}">
    <div class="colle">${[0, 1, 2, 3, 4, 5, 6].map(r => `<div class="p-rang"${r ? ' aria-hidden="true"' : ''}>${[0, 1, 2].flatMap(k => LOGOS.map((_, i) => LOGOS[(i + r * 3) % LOGOS.length]).map(([n, va, nom]) => lien(o, va, `<img src="${base}logos/${n}.webp" alt="${r || k ? '' : nom}" class="g-${n}" draggable="false">`, '', r || k ? ' tabindex="-1" aria-hidden="true"' : ''))).join('')}</div>`).join('')}</div>
  </section>

  <section class="savoirs" id="skills" data-f="#ffffff" data-e="#000000" style="--pas:${savoirs.length}" data-k="${fenetre('0 30 0 30')}" data-km="${fenetre('0 8 40 8')}">
    <div class="colle">
      <div class="s-pas s-tete"><h2>${enLignes(entete)}</h2><div class="s-texte"><p>${o.un('accueil', 'competences-texte')}</p></div></div>
      ${savoirs.map(([titre, ...r]) => `<div class="s-pas"><h3>${enLignes(couper(titre))}</h3><div class="s-texte">${r.length > 2 ? `<ul>${r.map(x => `<li>${x}</li>`).join('')}</ul>` : r.map((x, j) => `<p${j ? ' class="cles"' : ''}>${x}</p>`).join('')}</div></div>`).join('\n      ')}
      <div class="s-blanc" aria-hidden="true"><b class="s-t2">${enLignes(entete)}</b>${savoirs.map(([titre]) => `<b>${enLignes(couper(titre))}</b>`).join('')}</div>
    </div>
  </section>

  <section class="annonce droite" id="passions" data-f="#ffffff" data-e="#000000" data-b="0 66 0 0" data-bm="0 0 62 0" data-i="kyoto-torii">
    <h2 class="gros">${o.br('accueil', 'passions-titre')}</h2>
    <div class="txt"><p>${o.un('accueil', 'passions-texte')}</p></div>
  </section>
  <section class="coupes" data-f="#ffffff" data-e="#000000"
    data-k="0|0 0 0 0|kyoto-torii|.18;.2|0 0 0 0|kyoto-torii|.18;.26|0 0 0 0|roland-garros-terre|.18|c;.45|0 0 0 0|roland-garros-terre|.18;.51|0 0 0 0|#ffc4c0|0|c;.7|0 0 0 0|#ffc4c0|0;.76|0 0 0 0|regarder|.2|c;1|0 0 0 0|regarder|.2">
    <div class="colle">${mots.map(([mot, texte], i) => lien(o, ['passions/voyage', 'passions/sport', 'passions/journalisme', 'inspirations'][i], `<b>${mot}</b><span>${texte || ''}</span>`)).join('\n      ')}</div>
  </section>

  <section class="contact" id="contact" data-f="#ffffff" data-e="#000000" data-b="0 0 0 0" data-bm="0 0 0 0" data-i="regarder" data-v=".2">
    <h2 class="cache">${o.un('contact', 'titre')}</h2>
    <canvas id="tifo" data-mots="${o.lignes('contact', 'tifo').join('|')}" aria-hidden="true"></canvas>
    <div class="coord">
      <a class="mel" href="mailto:${o.brut('contact', 'email')}">${o.brut('contact', 'email')}</a>
      <ul><li><a href="${LINKEDIN}" target="_blank" rel="noopener">${o.un('contact', 'linkedin')}</a></li><li><a href="${APERCU ? ADRESSE + '/' : base}${CV}" target="_blank" rel="noopener">${o.un('contact', 'cv')}</a></li>${o.brut('contact', 'telephone', true) ? `<li><a href="tel:${o.brut('contact', 'telephone').replace(/[^+\d]/g, '')}">${o.brut('contact', 'telephone')}</a></li>` : ''}</ul>
      <p class="pied">${o.un('contact', 'pied')}</p>
    </div>
  </section>`
  },

  experiences(o) {
    const mission = ([id, M]) => {
      const v = 'v-' + M.v, nom = o.un(id, 'nom'), chiffres = o.lignes(id, 'chiffres').map(l => l.split('|').map(x => x.trim()));
      return `<article id="${id}" class="mission plan-${M.plan} m-${M.v}" data-plan="${nom}" data-voix="${v}">
  ${sec('m1', M.f, M.e, M.b[0])}<div class="colle"><div class="m-qui"><p class="m-role titre">${o.un(id, 'poste')}</p><p class="m-quand">${o.un(id, 'quand')}</p></div><h2 class="${v}" data-large="${M.v == 'm6' ? 47 : 96}">${enLettres(nom, habit(M.v))}</h2></div></section>
  ${sec('m2', M.f, M.e, M.b[1])}<h3 class="titre">${o.un(id, 'accroche')}</h3><div class="recit">${o.p(id, 'recit')}</div></section>
  ${sec('m3', M.f, M.e, M.b[2])}<ul class="chiffres">${chiffres.map(([a, b]) => `<li><b class="titre">${a}</b> <span>${b || ''}</span></li>`).join('')}</ul><div class="points">${o.blocs(id, 'points').map(([a, ...b]) => `<div><h4 class="titre">${a}</h4><p>${b.join(' ')}</p></div>`).join('')}</div><p class="bilan titre">${o.un(id, 'bilan')}</p></section>
</article>`
    };
    return `
  <section class="tete-page" data-f="#ffffff" data-e="#000000" data-b="0 0 0 0" data-bm="0 0 0 0" data-i="lyon-stade" data-v=".25"><h1>${o.br('experiences', 'titre')}</h1></section>
  <section class="sommaire" data-f="#ffffff" data-e="#000000" data-b="0 66 0 0" data-bm="0 0 70 0" data-i="lyon-stade">
    <div class="intro">${o.p('experiences', 'intro')}</div>
    <ul>${Object.entries(MARQUES).map(([id, M]) => `<li>${lien(o, 'experiences/' + id, `<b class="v-${M.v}">${marque(M.v, o.un(id, 'nom'))}</b><span>${o.un(id, 'annee')}</span>`, '', ` data-img="${M.b[0][2]}"`)}</li>`).join('')}</ul>
  </section>
  ${Object.entries(MARQUES).map(mission).join('\n  ')}
  <section class="suite" data-f="#0c3b2e" data-e="#ffc9d6" data-b="0 0 0 0" data-bm="0 0 0 0" data-i="japon-train" data-v=".3">${lien(o, 'parcours', `<b>${o.br('experiences', 'fin')}</b><span>${o.un('experiences', 'fin-lien')}</span>`)}</section>`
  },

  parcours(o) {
    const [t1, t2, t3] = o.lignes('parcours', 'onglets');
    const ecole = ([id, E], i) => {
      const pair = i % 2, ville = o.un(id, 'ville'), rang = o.brut(id, 'classement', true), volets = [[t1, o.p(id, 'texte')], [t2, `<ul>${o.lignes(id, 'cours').map(c => `<li>${c}</li>`).join('')}</ul>`]]; if (rang) volets.push([t3, `<p class="rang">${o.un(id, 'classement')}</p>`]);
      return `<article class="ecole" id="${id}" data-plan="${ville}" data-voix="v-nom2">
  ${sec('e1', '#0c3b2e', '#ffc9d6', [pair ? '0 46 0 0' : '0 0 0 46', '0 0 46 0', 'globe'], ` data-g="${i}" data-ou="${E.ou}"`)}<div class="colle"><h2 data-large="42">${enLettres(ville)}</h2><div><p>${o.un(id, 'quand')}</p><p class="dip">${o.un(id, 'ecole')}<br>${o.un(id, 'diplome')}</p></div></div></section>
  <section class="e2 ${pair ? 'a-gauche' : 'a-droite'}" data-f="#0c3b2e" data-e="#ffc9d6" data-k="0|@.e-place|${E.photo}|0||${E.formeP};1|@.e-place|${E.photo}|0||${E.formeP}" data-km="0|0 0 0 88|${E.photo};1|0 0 0 88|${E.photo}">
    <div class="e-fenetre"><div class="colle"><span class="e-place"></span><span class="e-lieu">${o.lieu(E.photo)}</span></div></div>
    <div class="e-texte"><h3>${o.un(id, 'accroche')}</h3>
      <div class="onglets" role="tablist" aria-label="${ville}">${volets.map(([t], j) => `<button role="tab" id="t${i}${j}" aria-controls="v${i}${j}" aria-selected="${!j}" tabindex="${j ? -1 : 0}">${t}</button>`).join('')}</div>
      ${volets.map(([, h], j) => `<div class="volet" role="tabpanel" id="v${i}${j}" aria-labelledby="t${i}${j}" tabindex="0"${j ? ' hidden' : ''}>${h}</div>`).join('')}</div>
  </section>
</article>`
    };
    return `
  <section class="tete-page" data-f="#0c3b2e" data-e="#ffc9d6" data-b="0 0 0 0" data-bm="0 0 0 0" data-i="japon-train" data-v=".2"><h1>${o.br('parcours', 'titre')}</h1></section>
  <section class="prologue" data-f="#0c3b2e" data-e="#ffc9d6" data-b="0 0 0 46" data-bm="0 0 52 0" data-i="globe" data-g="-1"><div>${o.p('parcours', 'intro')}</div></section>
  ${Object.entries(ECOLES).map(ecole).join('\n  ')}
  <section class="suite" data-f="#ffffff" data-e="#000000" data-b="0 0 0 0" data-bm="0 0 0 0" data-i="kyoto-nuit" data-v=".3">${lien(o, 'passions', `<b>${o.br('parcours', 'fin')}</b><span>${o.un('parcours', 'fin-lien')}</span>`)}</section>`
  },

  passions(o) {
    const lieu = (id, s, f, e, b, cl = '') => `<section class="lieu ${cl}" id="${id}" data-plan="${o.un(s, 'nom')}" data-f="${f}" data-e="${e}" data-b="${b[0]}" data-bm="${b[1]}" data-i="${b[2]}"><h2>${enLettres(o.un(s, 'nom'))}</h2><p class="cle">${o.un(s, 'accroche')}</p>${o.p(s, 'texte')}</section>`;
    const img = (n, plus = '') => `<img data-src="${n}" alt="${o.lieu(n)}"${plus}>`, nom = n => o.lieu(n) ? `<b>${o.lieu(n)}</b>` : '', cap = n => o.lieu(n) ? `<figcaption>${o.lieu(n)}</figcaption>` : '';
    const [av, etire, ap] = o.brut('journalisme', 'cri').split('*'), cri = soigner[o.langue](ap || '');
    return `
  <section class="trainee" data-f="#ffffff" data-e="#000000" data-k="0|0 50 0 50|globe|0||cercle;1|0 50 0 50|globe|0||cercle"><h1>${o.br('passions', 'titre')}</h1><div class="traces" aria-hidden="true"></div></section>
  <section class="terre" id="globe" data-f="#ffffff" data-e="#000000" data-k="0|@.t-place|globe|0||cercle;1|@.t-place|globe|0||cercle" data-libre>
    <div class="colle"><div class="t-place" role="img" aria-label="${o.un('passions', 'globe-titre')}"></div><div class="t-texte"><h2>${o.br('passions', 'globe-titre')}</h2><p>${o.un('passions', 'globe-texte')}</p></div></div>
  </section>

  ${lieu('voyage', 'japon', '#dc3412', '#ffffff', ['0 0 0 62', '0 0 62 0', 'kyoto-nuit'])}
  <section class="tunnel" data-f="#dc3412" data-e="#ffffff" data-k="0|0 0 0 100|kyoto-nuit;1|0 0 0 100|kyoto-nuit"><div class="colle">${JAPON.map(n => `<figure>${img(n)}${nom(n)}</figure>`).join('')}</div></section>

  ${lieu('copenhague', 'copenhague', '#ffc62e', '#000000', ['0 66 0 0', '0 0 62 0', 'copenhague-metro'], 'droite')}
  <section class="quai" data-f="#ffc62e" data-e="#000000" data-k="0|0 100 0 0|copenhague-metro;1|0 100 0 0|copenhague-metro"><div class="colle"><div class="facades">${COPENHAGUE.map(([n, h]) => `<figure style="--h:${h}">${img(n)}${nom(n)}</figure>`).join('')}</div></div></section>

  ${lieu('maroc', 'maroc', '#1f5de0', '#ffffff', ['0 0 0 62', '0 0 62 0', 'maroc-terrasse'])}
  <section class="escalier" data-f="#1f5de0" data-e="#ffffff" data-k="0|0 0 0 100|maroc-terrasse;1|0 0 0 100|maroc-terrasse"><div class="colle"><div class="pente">${MAROC.map(n => `<figure>${img(n)}${nom(n)}</figure>`).join('')}</div></div></section>

  <section class="court" id="sport" data-plan="${o.un('sport', 'nom')}" data-f="#c4511f" data-e="#ffffff" data-k="0|0 0 0 100|maroc-terrasse;1|0 0 0 100|lyon-stade">
    <div class="lignes-court" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div>
    <div class="balle" aria-hidden="true"><i></i><b></b></div>
    <div class="c1"><h2>${o.un('sport', 'nom')}</h2>${o.p('sport', 'texte')}</div>
    <figure class="c2" data-pl="-.05">${img('roland-garros-terre')}${cap('roland-garros-terre')}</figure>
    <figure class="c3" data-pl=".07">${img('roland-garros-soir')}${cap('roland-garros-soir')}</figure>
    <p class="c4">${o.un('sport', 'club')}</p>
    <figure class="c5" data-pl=".06">${img('lyon-maillot')}${cap('lyon-maillot')}</figure>
    <figure class="c6" data-pl="-.06">${img('lyon-loge')}${cap('lyon-loge')}</figure>
    <figure class="c7">${img('suisse-trophees')}${cap('suisse-trophees')}</figure>
  </section>

  <section class="but" id="journalisme" data-plan="${o.un('journalisme', 'nom')}" data-f="#ffc4c0" data-e="#000000" data-k="0|0 0 0 100|lyon-stade;1|0 0 0 100|lyon-stade"><div class="colle"><p class="cri" aria-label="${echapper(av + etire + ap)}"><i>${av}</i>${Array.from({ length: 21 }, (_, i) => `<i class="u c${i % 5}">${etire}</i>`).join('')}${[...cri].reduce((L, c) => { /\s/.test(c) ? L.push('&nbsp;') : /[!?]/.test(c) && L.length && L.at(-1) == '&nbsp;' ? L[L.length - 1] += c : L.push(c); return L }, []).map(c => `<i>${c}</i>`).join('')}</p></div></section>
  <section class="journal" data-f="#ffc4c0" data-e="#000000" data-k="0|0 0 0 100|lyon-stade;1|0 0 0 100|lyon-stade">
    <h2>${o.un('journalisme', 'titre')}</h2>
    <div class="cols">${o.blocs('journalisme', 'colonnes').map(([a, ...b]) => `<div><h3>${a}</h3>${b.join(' ').split('//').map(p => `<p>${p.trim()}</p>`).join('')}</div>`).join('')}</div>
  </section>
  <section class="suite" data-f="#ffffff" data-e="#000000" data-b="0 0 0 0" data-bm="0 0 0 0" data-i="regarder" data-v=".2">${lien(o, 'inspirations', `<b>${o.br('passions', 'fin')}</b><span>${o.un('passions', 'fin-lien')}</span>`)}</section>`
  },

  inspirations(o) {
    const F = Object.keys(FAMILLES), credits = {}; for (const f of F) for (const l of o.brut('oeuvres', f).split('\n').filter(l => l.includes('='))) { const [n, ...c] = l.split('='); credits[n.trim()] = [f, o.t(c.join('=').trim())] }
    const L = Object.entries(credits).map(([n, [f, c]]) => { const s = trouver(n); if (!s) { soucis.push(`L'image « ${n} » est dans [oeuvres] mais pas dans le dossier site/oeuvres.`); return null } const [w, h] = taille(join(SITE, s)); return { n, f, c, s, r: (w / h).toFixed(3) } }).filter(Boolean);
    const [bleu] = [FAMILLES.japon];
    return `
  <section class="mur" id="table" data-f="#ffffff" data-e="#000000" data-k="0|0 50 0 50|${bleu};1|0 50 0 50|${bleu}">
    <div class="colle">
      ${F.map(f => `<b class="m-mot" data-fam="${f}" data-couleur="${FAMILLES[f]}" aria-hidden="true">${o.lignes('inspirations', f)[0]}</b>`).join('')}
      ${L.map((x, i) => `<button data-i="${i}" data-fam="${x.f}" data-r="${x.r}" data-couleur="${COULEURS[x.n] || ''}" aria-label="${x.c}"><img src="${base}${petite(x.s)}" data-grande="${base}${x.s}" alt="" draggable="false" decoding="async"></button>`).join('\n      ')}
      <div class="m-intro"><h1>${o.br('inspirations', 'titre')}</h1><p>${o.un('inspirations', 'intro')}</p></div>
      ${F.map(f => { const [mot, texte, l] = o.lignes('inspirations', f); return `<div class="m-phrase" data-fam="${f}"><h2 class="cache">${mot}</h2><p>${texte}</p>${l && LIENS[f] ? lien(o, LIENS[f], l, 'lien') : ''}</div>` }).join('\n      ')}
    </div>
  </section>
  <section class="merci" data-f="#ffffff" data-e="#000000" data-b="0 0 0 64" data-bm="0 0 62 0" data-i="terrain">
    <h2 class="gros">${o.br('inspirations', 'merci-titre')}</h2><div class="txt"><p>${o.un('inspirations', 'merci-texte')}</p><p>${lien(o, 'accueil/contact', o.un('inspirations', 'merci-lien'), 'lien')}</p></div>
  </section>`
  }
};

// ---- ce qui entoure chaque page
const autre = l => LANGUES.find(x => x != l);
const titreDe = (o, p) => p == 'accueil' ? o.un('site', 'titre') : `${o.un('menu', p)}, ${o.un('site', 'titre')}`;
const tete = (o, p) => `<header id="tete">
  ${lien(o, 'accueil', 'Nicolas Jan-Correia', 'nom')}
  <button id="menu" aria-expanded="false" aria-controls="nav" data-ouvrir="${o.bouton('menu')}" data-fermer="${o.bouton('fermer')}">${o.bouton('menu')}</button>
  <nav id="nav" aria-label="${o.bouton('pages')}">${['experiences', 'parcours', 'passions', 'inspirations'].map(x => lien(o, x, o.un('menu', x), '', x == p ? ' aria-current="page"' : '')).join('')}${lien(o, 'accueil/contact', o.un('menu', 'contact'))}<a class="langue" href="${adresse(autre(o.langue), p)}" data-langue="${autre(o.langue)}" lang="${autre(o.langue)}" hreflang="${autre(o.langue)}" aria-label="${o.bouton('autre-langue-complet')}">${o.bouton('autre-langue')}</a></nav>
</header>`;
const principal = (o, p) => `<main id="p-${p}" class="page" data-page="${p}" data-langue="${o.langue}">${corps[p](o)}\n</main>`;
const cadre = o => `<div id="bande" aria-hidden="true"><div id="voile"></div><div id="grain"></div><i class="raie r"></i><i class="raie b"></i></div>`;
const bas = o => `<nav id="plan" aria-label="${o.bouton('plan')}" hidden><div></div></nav>
<div id="vue" role="dialog" aria-modal="true" hidden><button>${o.bouton('fermer')}</button><img alt=""><p></p></div>`;
const marqueVersion = () => createHash('md5').update(readdirSync(join(SITE, 'js')).sort().map(f => readFileSync(join(SITE, 'js', f))).join('') + readFileSync(join(SITE, 'style.css'))).digest('hex').slice(0, 8);
const chef = (o, p, v) => { const url = l => ADRESSE + (adresse(l, p) == '/' ? '' : adresse(l, p)); return `<meta charset="utf-8">
<title>${titreDe(o, p)}</title>
<meta name="description" content="${o.un('site', 'description')}">
<meta name="viewport" content="width=device-width,initial-scale=1">
${APERCU ? '' : `<link rel="canonical" href="${url(o.langue)}">
${LANGUES.map(l => `<link rel="alternate" hreflang="${l}" href="${url(l)}">`).join('\n')}
<meta property="og:type" content="website"><meta property="og:title" content="${titreDe(o, p)}"><meta property="og:description" content="${o.un('site', 'description')}"><meta property="og:url" content="${url(o.langue)}"><meta property="og:image" content="${ADRESSE}/assets/partage.jpg"><meta name="twitter:card" content="summary_large_image">
`}<link rel="icon" href="${base}assets/icone.svg" type="image/svg+xml">
<link rel="preload" href="${base}polices/Mattone-Black.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${base}polices/ClashDisplay-Semibold.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${base}style.css?v=${v}">
<script>${APERCU ? '' : `if(window.CSS&&CSS.supports('overflow','clip')&&CSS.supports('translate','0'))`}document.documentElement.classList.add('js')</script>` };
const document_ = (o, p, v, main, plus = '') => `<!DOCTYPE html>
<html lang="${o.langue}" data-base="${base}">
<head>
${chef(o, p, v)}
</head>
<body>
<a class="saut" href="#p-${p}">${o.bouton('contenu')}</a>
${cadre(o)}
${tete(o, p)}
${main}
${bas(o)}
${plus}<script src="${base}site.js?v=${v}" defer onerror="document.documentElement.classList.remove('js')"></script>
</body>
</html>
`;

// ---- Satoshi et Clash Display : leur licence permet de les héberger sur son site, mais pas de les déposer sur GitHub.
// La première fois, on va donc chercher les fichiers officiels chez Fontshare. Ils restent ensuite dans site/polices.
const FONTSHARE = { 'Satoshi-Medium': 'satoshi@500', 'Satoshi-Bold': 'satoshi@700', 'Satoshi-Black': 'satoshi@900', 'ClashDisplay-Semibold': 'clash-display@600' };
async function chercherPolices() {
  await Promise.all(Object.entries(FONTSHARE).map(async ([nom, police]) => {
    const ici = join(SITE, 'polices', nom + '.woff2'); if (existsSync(ici)) return;
    for (let essai = 1; ; essai++) try {
      const css = await (await fetch(`https://api.fontshare.com/v2/css?f[]=${police}&display=swap`, { signal: AbortSignal.timeout(15000) })).text(), u = css.match(/url\('([^']+\.woff2)'\)/)[1];
      const f = Buffer.from(await (await fetch(new URL(u, 'https://cdn.fontshare.com'), { signal: AbortSignal.timeout(15000) })).arrayBuffer()); if (f.toString('latin1', 0, 4) != 'wOF2') throw 0; writeFileSync(ici, f); return
    } catch { if (essai == 4) throw new Error(`la police ${nom} n'a pas pu être téléchargée chez Fontshare. Vérifie la connexion à internet, puis relance.`); await new Promise(r => setTimeout(r, essai * 1500)) }
  }))
}

// ---- écrire
function poser(de, vers) { // un lien plutôt qu'une copie : les photos ne prennent pas de place deux fois
  mkdirSync(dirname(vers), { recursive: true }); if (existsSync(vers)) rmSync(vers); if (APERCU) return copyFileSync(de, vers); try { linkSync(de, vers) } catch { copyFileSync(de, vers) }
}
const parcourir = (d, f, r = '') => { for (const e of readdirSync(join(d, r), { withFileTypes: true })) { if (e.name[0] == '.') continue; const c = join(r, e.name); e.isDirectory() ? parcourir(d, f, c) : f(c) } };
function construire() {
  soucis.length = 0; const t0 = Date.now(), F = lireTextes('fr'), O = Object.fromEntries(LANGUES.map(l => [l, outils(l, l == 'fr' ? F : lireTextes(l), F)])), v = marqueVersion();
  rmSync(SORTIE, { recursive: true, force: true }); mkdirSync(SORTIE, { recursive: true }); const pages = [];
  if (APERCU) { const T = LANGUES.flatMap(l => PAGES.map(p => `<template data-url="${l}/${p}" data-titre="${titreDe(O[l], p)}">${tete(O[l], p)}${principal(O[l], p)}${bas(O[l])}</template>`)).join('\n'); writeFileSync(join(SORTIE, 'index.html'), document_(O.fr, 'accueil', v, '<main id="p-accueil" class="page" hidden></main>', T + '\n')); pages.push('index.html') }
  else {
    for (const l of LANGUES) for (const p of PAGES) { const a = adresse(l, p), f = (a == '/' ? 'index' : a.slice(1)) + '.html'; mkdirSync(dirname(join(SORTIE, f)), { recursive: true }); writeFileSync(join(SORTIE, f), document_(O[l], p, v, principal(O[l], p))); pages.push(f) }
    const o = O.fr; writeFileSync(join(SORTIE, '404.html'), document_(o, 'accueil', v, `<main id="p-absente" class="page" data-page="absente" data-langue="fr"><section class="suite" data-f="#ffffff" data-e="#000000" data-b="0 0 0 0" data-bm="0 0 0 0" data-i="roland-garros-soir" data-v=".3">${lien(o, 'accueil', `<b>${o.bouton('absente')}</b><span>${o.bouton('absente-texte')} ${o.bouton('absente-lien')}</span>`)}</section></main>`));
    writeFileSync(join(SORTIE, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${LANGUES.flatMap(l => PAGES.map(p => `<url><loc>${ADRESSE}${adresse(l, p)}</loc></url>`)).join('')}</urlset>\n`);
    writeFileSync(join(SORTIE, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${ADRESSE}/sitemap.xml\n`)
  }
  parcourir(SITE, f => { if (f.startsWith('js/') || f == 'style.css' || f.endsWith('.txt')) return; if (APERCU && f.startsWith('assets/Resume')) return; poser(join(SITE, f), join(SORTIE, f)) });
  // une photo sans version réduite est servie telle quelle partout
  for (const f of readdirSync(join(SITE, 'photos')).filter(f => f.endsWith('.webp'))) for (const d of ['petites', 'vignettes']) if (!existsSync(join(SITE, 'photos', d, f))) poser(join(SITE, 'photos', f), join(SORTIE, 'photos', d, f));
  writeFileSync(join(SORTIE, 'style.css'), readFileSync(join(SITE, 'style.css')));
  writeFileSync(join(SORTIE, 'site.js'), `if (!document.documentElement.classList.contains('js')) throw new Error('Navigateur trop ancien : le site reste en version simple')\n` + ['terre', 'bande', 'tifo', 'table', 'regard', 'site'].map(f => readFileSync(join(SITE, 'js', f + '.js'), 'utf8')).join('\n'));
  for (const s of new Set(soucis)) console.log('  À regarder : ' + s);
  console.log(`${pages.length} pages prêtes en ${Date.now() - t0} ms, dans ${APERCU ? 'apercu' : 'dist'}/`)
}

// ---- l'aperçu sur l'ordinateur
function voir() {
  const port = +(process.env.PORT || 3000), types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp4': 'video/mp4', '.woff2': 'font/woff2', '.pdf': 'application/pdf', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8' }, abonnes = new Set;
  createServer((q, r) => {
    const u = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (u == '/__suivre') { r.writeHead(200, { 'content-type': 'text/event-stream', 'cache-control': 'no-store' }); r.write('\n'); abonnes.add(r); q.on('close', () => abonnes.delete(r)); return }
    if (u.includes('..')) { r.writeHead(400); return r.end() } let f = join(SORTIE, u == '/' ? 'index.html' : u), code = 200; if (!extname(f)) f += '.html'; if (!existsSync(f)) { f = join(SORTIE, '404.html'); code = 404 }
    const n = statSync(f).size, e = { 'content-type': types[extname(f)] || 'application/octet-stream', 'cache-control': 'no-cache', 'accept-ranges': 'bytes' }, m = (q.headers.range || '').match(/bytes=(\d+)-(\d*)/);
    if (m) { const a = +m[1], z = m[2] ? +m[2] : n - 1; r.writeHead(206, { ...e, 'content-range': `bytes ${a}-${z}/${n}`, 'content-length': z - a + 1 }); return r.end(readFileSync(f).subarray(a, z + 1)) }
    let c = readFileSync(f); if (extname(f) == '.html') c = c.toString().replace('</body>', '<script>new EventSource("/__suivre").onmessage=()=>location.reload()</script></body>'); r.writeHead(code, e); r.end(c)
  }).listen(port, () => console.log(`\nTon site est visible ici : http://localhost:${port}\nLaisse cette fenêtre ouverte : il se met à jour dès que tu enregistres un fichier. Ctrl+C pour arrêter.\n`));
  // on ne reconstruit que si un fichier a vraiment changé : relier les photos à dist/ réveille aussi la surveillance
  const etat = () => { let s = ''; for (const d of ['textes', 'site']) parcourir(join(ICI, d), f => { const x = statSync(join(ICI, d, f)); s += f + x.mtimeMs + x.size }); return s };
  let m, dernier = etat(); const refaire = () => { clearTimeout(m); m = setTimeout(() => { const e = etat(); if (e == dernier) return; dernier = e; try { construire(); for (const a of abonnes) a.write('data: ok\n\n') } catch (e) { console.log('\n  Problème : ' + e.message + '\n') } }, 150) }; for (const d of ['textes', 'site']) watch(join(ICI, d), { recursive: true }, refaire)
}

try { await chercherPolices(); construire(); if (VOIR) voir() } catch (e) { console.error('\nProblème : ' + (e.message || e) + '\n'); if (!/^(Il manque|la police)/.test(e.message)) console.error(e.stack); process.exit(1) }
