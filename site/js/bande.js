// La bande : une seule fenêtre, toujours là, qui change de place, de forme et d'image au fil du défilement.
const calme = matchMedia('(prefers-reduced-motion:reduce)').matches, BASE = document.documentElement.dataset.base || '';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const borne = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, mix = (a, b, t) => a + (b - a) * t;
const tactile = matchMedia('(pointer:coarse)').matches;
const doux = t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2, sort = t => 1 - (1 - t) ** 4;
const petit = () => innerWidth < 760 || innerWidth / innerHeight < .85;
var page = null;

// Le point de chaque photo à garder visible quand la fenêtre se resserre (de gauche à droite, de haut en bas)
const POINT = {
  terrain: [.79, .62], 'japon-train': [.5, .55], 'roland-garros-2025': [.45, .55], 'roland-garros-terre': [.45, .62], 'roland-garros-soir': [.5, .6], 'lyon-stade': [.4, .55], 'lyon-loge': [.5, .42], 'lyon-maillot': [.42, .42], 'suisse-trophees': [.5, .52],
  'copenhague-design': [.45, .55], 'copenhague-toits': [.5, .75], 'copenhague-metro': [.5, .55], 'copenhague-nyhavn': [.5, .52], 'tokyo-chiens': [.55, .6], 'tokyo-skytree': [.4, .5], 'osaka-rue': [.5, .55], 'kyoto-torii': [.5, .5], 'kyoto-nuit': [.5, .55], 'chefchaouen-ville': [.5, .5],
  'fond-adidas': [.5, .32], 'fond-lacoste': [.75, .5], regarder: [.42, .36]
};

// ---- les formes : le même nombre de points pour toutes, on peut donc passer de l'une à l'autre
// Chaque forme se parcourt depuis le bas à gauche : 8 points qui montent, 32 pour le haut, 8 qui descendent.
const ligne = (a, b, n) => Array.from({ length: n }, (_, i) => [mix(a[0], b[0], i / (n - 1)), mix(a[1], b[1], i / (n - 1))]);
const arc = (cx, cy, rx, ry, a, b, n) => Array.from({ length: n }, (_, i) => { const t = mix(a, b, i / (n - 1)) * Math.PI / 180; return [cx + rx * Math.cos(t), cy - ry * Math.sin(t)] });
const FORMES = {
  rect: (w, h) => [...ligne([0, h], [0, 0], 8), ...ligne([0, 0], [w, 0], 32), ...ligne([w, 0], [w, h], 8)],
  cercle: (w, h) => [...arc(w / 2, h / 2, w / 2, h / 2, 268, 180, 8), ...arc(w / 2, h / 2, w / 2, h / 2, 180, 0, 32), ...arc(w / 2, h / 2, w / 2, h / 2, 0, -88, 8)],
  arche: (w, h) => { const r = w / 2, a = 38, d = r * (1 - Math.cos(a * Math.PI / 180)), y = Math.min(h, r * (1 + Math.sin(a * Math.PI / 180))); return [...ligne([d, h], [d, y], 8), ...arc(r, r, r, r, 180 + a, -a, 32), ...ligne([w - d, y], [w - d, h], 8)] },
  pignon: (w, h) => { const n = 4, bas = h * .46, dx = w * .4 / n, dy = bas / n, G = []; for (let i = 0; i < n; i++) { const y = bas - i * dy, x = i * dx; G.push([x, y], [x, y - dy], [x + dx, y - dy]) } const m = [w * .4, 0]; while (G.length < 16) G.push(m); const D = G.map(([x, y]) => [w - x, y]).reverse(); return [...ligne([0, h], [0, bas], 8), ...G, ...D, ...ligne([w, bas], [w, h], 8)] },
  cintre: (w, h) => { const r = Math.min(h, w * .5); return [...ligne([0, h], [0, r], 8), ...arc(w / 2, r, w / 2, r, 180, 0, 32), ...ligne([w, r], [w, h], 8)] }
};

const Bande = {
  el: null, couches: new Map, arrets: [], boite: [0, 100, 0, 0], y: 0, force: null, survol: null, globe: { lon: 2, lat: 40, zoom: 1, trait: 0, pays: 0, etapes: [] },
  init() { this.el = $('#bande'); this.voile = $('#voile') },

  couche(nom) {
    if (this.couches.has(nom)) return this.couches.get(nom);
    const c = { nom, w: 1000, h: 1333, p: POINT[nom] || [.5, .5] }; let el;
    if (nom == 'terrain') { el = document.createElement('video'); Object.assign(el, { muted: true, loop: true, playsInline: true, autoplay: !calme, poster: BASE + 'video/terrain.webp', src: BASE + 'video/terrain.mp4' }); el.setAttribute('muted', ''); c.w = 1080; c.h = 1134 }
    else if (nom == 'globe') { el = document.createElement('canvas'); c.globe = true }
    else if (nom[0] == '#') { el = document.createElement('div'); el.style.background = nom; c.plat = true }
    else { el = new Image; el.decoding = 'async'; el.alt = ''; el.onload = () => { c.w = el.naturalWidth; c.h = el.naturalHeight; el.style.width = c.w + 'px'; el.style.height = c.h + 'px'; c.vu = '' }; el.src = BASE + (nom.includes('/') ? nom : `photos/${petit() ? 'petites/' : ''}${nom}.webp`) }
    if (!c.globe && !c.plat) { el.style.width = c.w + 'px'; el.style.height = c.h + 'px' }
    el.className = 'couche'; c.el = el; this.el.prepend(el); this.couches.set(nom, c); return c
  },

  // data-k : « progression | haut droite bas gauche | image | voile | coupe | forme », les étapes séparées par des points-virgules
  // La place peut aussi être un élément de la page : « @.sa-classe »
  lire(sec) {
    const m = petit(), k = (m && sec.dataset.km) || sec.dataset.k;
    if (k) return k.split(';').map(s => { const [p, b, i, v, c, f] = s.trim().split('|'), at = b.trim()[0] == '@'; return { p: +p, b: at ? [0, 0, 0, 0] : b.trim().split(' ').map(Number), at: at && b.trim().slice(1), i: i.trim(), v: +(v || 0), coupe: !!(c && c.trim()), f: (f || 'rect').trim() } });
    const b = (m && sec.dataset.bm) || sec.dataset.b; if (!b) return null; const o = { b: b.split(' ').map(Number), i: sec.dataset.i, v: +(sec.dataset.v || 0), f: 'rect' }; return [{ ...o, p: 0 }, { ...o, p: 1 }]
  },
  mesurer() {
    const W = innerWidth, H = innerHeight, A = []; if (!page) return;
    for (const s of $$('[data-k],[data-b]', page)) {
      const L = this.lire(s); if (!L) continue; const r = s.getBoundingClientRect(), t = r.top + scrollY, jeu = r.height - H;
      for (const a of L) {
        let y = jeu > 0 ? t + a.p * jeu : t + jeu / 2; if (a.p == 0 && jeu > H * .2 && s.dataset.b) y -= H * .12; const o = { ...a, y, s };
        if (a.at) { const e = $(a.at, s), c = e && e.getBoundingClientRect(), q = e && e.closest('.colle').getBoundingClientRect(); if (!c || !c.width) { if (a.p == 0) A.push({ ...o, b: [0, 0, 0, 88], f: 'rect' }, { ...o, y: t + Math.max(0, jeu), b: [0, 0, 0, 88], f: 'rect' }); continue } o.b = [(c.top - q.top) / H * 100, 100 - c.right / W * 100, 100 - (c.bottom - q.top) / H * 100, c.left / W * 100] }
        A.push(o)
      }
    }
    A.sort((a, b) => a.y - b.y); this.arrets = A
  },
  etat(y) { // où en est la bande à cette hauteur de page
    const A = this.arrets; if (!A.length) return { b: [0, 100, 0, 0], a: '#ffffff', z: null, p: 0, v: 0, f: 'rect', g: 'rect', q: 0 };
    let i = 0; while (i < A.length - 1 && A[i + 1].y <= y) i++; const a = A[i], z = A[i + 1]; if (y <= A[0].y || !z) return { b: a.b, a: a.i, z: null, p: 0, v: a.v, f: a.f, g: a.f, q: 0 };
    const t = borne((y - a.y) / Math.max(1, z.y - a.y)), aire = b => Math.max(0, 100 - b[1] - b[3]) * Math.max(0, 100 - b[0] - b[2]), g = aire(z.b) > aire(a.b), q = a.s == z.s ? doux(t) : doux(g ? borne((t - .25) / .75) : borne(t / .75));
    return { b: a.b.map((v, j) => mix(v, z.b[j], q)), a: a.i, z: z.i == a.i ? null : z.i, p: z.coupe ? (t < .5 ? 0 : 1) : a.s == z.s ? doux(t) : doux(borne(g ? (t - .1) / .8 : t / .85)), v: mix(a.v, z.v, q), f: a.f, g: z.f, q }
  },

  poser(c, B, gliss, haut) {
    const W = innerWidth, H = innerHeight, l = B[3] / 100 * W, t = B[0] / 100 * H, bw = Math.max(1, W - l - B[1] / 100 * W), bh = Math.max(1, H - t - B[2] / 100 * H), cle = [l, t, bw, bh, gliss, W, H].map(v => v.toFixed(2)).join(); c.el.style.visibility = 'visible'; c.el.style.zIndex = haut ? 2 : 1;
    if (c.globe) { dessinerGlobe(c, l, t, bw, bh); c.el.style.transform = `translateY(${gliss * bh}px)`; return }
    if (c.vu == cle) return; c.vu = cle;
    if (c.plat) { c.el.style.width = W + 'px'; c.el.style.height = H + 'px'; c.el.style.transform = `translateY(${gliss * H}px)`; return }
    const s = Math.max(bw / c.w, bh / c.h) * 1.03, x = l + (bw - c.w * s) * c.p[0], y0 = t + (bh - c.h * s) * c.p[1], y = y0 + gliss * bh; c.el.style.transform = `translate3d(${x}px,${y}px,0) scale(${s})`;
    c.el.style.clipPath = gliss > 0 ? `inset(${Math.max(0, (t - y0) / s)}px 0 0 0)` : 'none'
  },
  decoupe(b, f, g, q) { // la silhouette de la fenêtre
    if (f == 'rect' && g == 'rect') return `inset(${b[0]}% ${Math.max(0, b[1])}% ${b[2]}% ${Math.max(0, b[3])}%)`;
    const W = innerWidth, H = innerHeight, x = b[3] / 100 * W, y = b[0] / 100 * H, w = Math.max(1, W - x - b[1] / 100 * W), h = Math.max(1, H - y - b[2] / 100 * H); if (f == 'cercle' && g == 'cercle') return `ellipse(${w / 2}px ${h / 2}px at ${x + w / 2}px ${y + h / 2}px)`; // un vrai cercle dès qu'il est formé
    const A = FORMES[f](w, h), Z = f == g ? null : FORMES[g](w, h);
    return `polygon(${A.map((p, i) => `${(x + (Z ? mix(p[0], Z[i][0], q) : p[0])).toFixed(1)}px ${(y + (Z ? mix(p[1], Z[i][1], q) : p[1])).toFixed(1)}px`).join()})`
  },
  rendre(e) {
    const { b } = e; this.boite = b; this.forme = e.q > .5 ? e.g : e.f; const vide = 100 - b[1] - b[3] <= .05 || 100 - b[0] - b[2] <= .05; this.el.style.visibility = vide ? 'hidden' : 'visible';
    this.el.style.clipPath = this.decoupe(b, e.f || 'rect', e.g || 'rect', e.q || 0); this.voile.style.opacity = e.v; if (vide) { for (const c of this.couches.values()) c.el.style.visibility = 'hidden'; return }
    const A = this.couche(e.a), Z = e.z ? this.couche(e.z) : null; for (const c of this.couches.values()) if (c != A && c != Z) c.el.style.visibility = 'hidden';
    if (Z && e.p >= 1) { A.el.style.visibility = 'hidden'; this.poser(Z, b, 0, true) } else { this.poser(A, b, Z ? -.3 * e.p : 0, false); if (Z) { if (e.p <= 0) Z.el.style.visibility = 'hidden'; else this.poser(Z, b, 1 - e.p, true) } }
    const v = this.couches.get('terrain'); if (v && !calme) { const on = v.el.style.visibility == 'visible'; if (on && v.el.paused) v.el.play().catch(() => 0); else if (!on && !v.el.paused) v.el.pause() }
  },
  prevoir(y) { // charger les prochaines images, oublier les plus lointaines
    const A = this.arrets; let i = A.findIndex(a => a.y > y); if (i < 0) i = A.length; for (const a of A.slice(Math.max(0, i - 2), i + 5)) this.couche(a.i);
    if (this.couches.size > 16) { const garde = new Set(A.slice(Math.max(0, i - 4), i + 6).map(a => a.i)); for (const [n, c] of this.couches) if (!garde.has(n) && c.el.style.visibility == 'hidden' && n != 'globe' && n != 'terrain') { c.el.remove(); this.couches.delete(n) } }
  },

  image(t) {
    const cible = scrollY, dt = Math.min(50, t - (this.t || t - 16)); this.t = t; if (this.y !== this.pose) { this.page = this.y; Plans.placer(this.y) } // placée d'un coup par un lien ou un retour
    this.page = calme || Math.abs(cible - this.page) > innerHeight * 3 ? cible : mix(this.page, cible, 1 - Math.exp(-dt / 75)); if (Math.abs(cible - this.page) < .3) this.page = cible; // la même souplesse sur tous les écrans
    if (Math.abs(this.page - (Plans.av ?? this.page)) > innerHeight * 2.5) Plans.placer(this.page); Plans.image(this.page, t, dt); this.pose = this.y = this.page;
    if (this.force) { const F = this.force, p = borne((t - F.t0) / F.d), q = doux(p); this.rendre({ b: F.de.map((v, j) => mix(v, F.a[j], q)), a: F.i0, z: F.i1 == F.i0 ? null : F.i1, p: F.glisse ? q : 1, v: mix(F.v0, F.v1, q), f: F.f0, g: F.f1, q }); if (p >= 1) { const f = F.fin; if (!F.tenir) this.force = null; if (f) { F.fin = null; f() } this.im = F.i1; this.ech = this.paire = this.rac = null; this.src = '' } return }
    const e = calme ? this.etat(this.y) : this.parPlans(this.y, t, dt); this.rendre(this.dernier = this.survol ? { ...e, ...this.survol(e) } : e)
  },
  vers(a, img, d, o = {}) { return new Promise(r => { if (calme) d = 1; const e = this.dernier || this.etat(this.y); this.force = { de: [...this.boite], a, i0: o.i0 || (e.z && e.p > .5 ? e.z : e.a), i1: img, v0: +this.voile.style.opacity || 0, v1: o.v || 0, f0: o.f0 || this.forme || 'rect', f1: o.f1 || 'rect', d, t0: performance.now(), glisse: o.glisse, tenir: o.tenir, fin: r } }) }
};

// ---- le globe, dessiné dans la bande
const rad = Math.PI / 180, vec = ([o, a]) => [Math.cos(a * rad) * Math.cos(o * rad), Math.cos(a * rad) * Math.sin(o * rad), Math.sin(a * rad)];
const affiner = L => L.map(R => { const o = []; R.forEach((c, i) => { const a = R[i - 1]; if (a && Math.abs(c[0] - a[0]) < 180) { const n = Math.ceil(Math.hypot(c[0] - a[0], c[1] - a[1]) / 5); for (let t = 1; t < n; t++)o.push(vec([a[0] + (c[0] - a[0]) * t / n, a[1] + (c[1] - a[1]) * t / n])) } o.push(vec(c)) }); return o });
const TERRES = affiner(TERRE), VISITES = affiner(PAYS);
function dessinerGlobe(c, l, t, bw, bh) {
  const D = Math.min(2, devicePixelRatio || 1), W = innerWidth, H = innerHeight, cv = c.el, G = Bande.globe, E = G.etapes; if (c.cw != W || c.ch != H) { c.cw = W; c.ch = H; cv.width = W * D; cv.height = H * D; cv.style.width = W + 'px'; cv.style.height = H + 'px'; c.sig = '' }
  const sig = [l, t, bw, bh, G.lon, G.lat, G.zoom, G.trait, G.pays].map(v => v.toFixed(2)).join() + E.length; if (sig == c.sig) return; c.sig = sig;
  const k = cv.getContext('2d'); k.setTransform(D, 0, 0, D, 0, 0); k.fillStyle = '#ffc9d6'; k.fillRect(l, t, bw, bh);
  const r = Math.max(bw, bh) * .5 * G.zoom, cx = l + bw / 2, cy = t + bh / 2, a = G.lon * rad, b = G.lat * rad, ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
  const pr = v => { const x = v[0] * ca + v[1] * sa, y = -v[0] * sa + v[1] * ca; return [y, v[2] * cb - x * sb, v[2] * sb + x * cb] };
  const plein = (L, coul, bord = 1) => { // les terres débordent un peu du disque : même couleur que le fond, aucun liseré
    k.fillStyle = coul; for (const R of L) { let n = 0; const P = R.map(v => { const q = pr(v); if (q[2] >= 0) { n++; return q } const s = (Math.hypot(q[0], q[1]) || 1) / bord; return [q[0] / s, q[1] / s] }); if (!n) continue; k.beginPath(); P.forEach((q, j) => k[j ? 'lineTo' : 'moveTo'](cx + q[0] * r, cy - q[1] * r)); k.fill() } };
  k.fillStyle = '#f0401c'; k.beginPath(); k.arc(cx, cy, r, 0, 7); k.fill(); plein(TERRES, '#ffc9d6', 1.04); if (G.pays > .01) { k.globalAlpha = G.pays; plein(VISITES, '#0c3b2e'); k.globalAlpha = 1 }
  if (E.length < 2 || G.trait <= -.5) return;
  k.strokeStyle = '#0c3b2e'; k.lineWidth = Math.max(3, r * .008); k.lineJoin = k.lineCap = 'round'; k.beginPath(); let trace = false; for (let i = 0; i < E.length - 1; i++) for (let j = 0; j <= 24; j++) { const T = i + j / 24; if (T > G.trait) break; const u = vec(E[i]), w = vec(E[i + 1]), q = [0, 1, 2].map(z => mix(u[z], w[z], j / 24)), n = Math.hypot(...q), lev = 1 + .035 * Math.sin(Math.PI * j / 24), p = pr(q.map(z => z / n * lev)); k[trace ? 'lineTo' : 'moveTo'](cx + p[0] * r, cy - p[1] * r); trace = true } k.stroke();
  E.forEach((e, i) => { const p = pr(vec(e)); if (p[2] < 0 || i > G.trait + .02 || i == 0 && G.trait > .02) return; k.fillStyle = '#0c3b2e'; k.beginPath(); k.arc(cx + p[0] * r, cy - p[1] * r, Math.max(6, r * .016), 0, 7); k.fill() })
}
