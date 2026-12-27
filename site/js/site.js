// Les pages : préparation, scènes au défilement, passages de l'une à l'autre.
Bande.init();
const APERCU = !BASE, PAGES = ['accueil', 'experiences', 'parcours', 'passions', 'inspirations'];
const attendre = ms => new Promise(r => setTimeout(r, ms)), encre = c => { const n = parseInt(c.slice(1), 16), l = (.299 * (n >> 16) + .587 * (n >> 8 & 255) + .114 * (n & 255)); return l > 150 ? '#000000' : '#ffffff' };
let E = {}, S = {}, zones = [], globes = [], ici = {}, tifo = null, tifoJoue = false;

// ======================================================== préparer une page
const enMots = (h, f) => { let n = 0; const aller = e => { for (const t of [...e.childNodes]) { if (t.nodeType == 1 && t.tagName != 'BR') { aller(t); continue } if (t.nodeType != 3 || !t.textContent.trim()) continue; const g = document.createElement('span'), x = t.textContent; g.innerHTML = (/^\s/.test(x) ? ' ' : '') + x.trim().split(/[ \n]+/).map(m => f(m.replace(/&/g, '&amp;'), n++)).join(' ') + (/\s$/.test(x) ? ' ' : ''); t.replaceWith(...g.childNodes) } }; aller(h); return n };
const oeil = new IntersectionObserver(L => L.forEach(o => { if (o.isIntersecting) { o.target.classList.add('lu'); oeil.unobserve(o.target) } }), { threshold: .3 });
const veille = new IntersectionObserver(L => L.forEach(o => { // les photos d'une scène se chargent quand on s'en approche
  if (!o.isIntersecting) return; veille.unobserve(o.target); const L = $$('[data-src]', o.target), suite = () => { const i = L.shift(); if (!i) return; i.decoding = 'async'; i.onload = i.onerror = suite; i.src = `${BASE}photos/${petit() ? 'petites/' : ''}${i.dataset.src}.webp`; i.removeAttribute('data-src') }; for (let i = 0; i < 4; i++) suite()
}), { rootMargin: '130% 0px' });

function preparer() {
  oeil.disconnect(); veille.disconnect(); tifo = null; tifoJoue = false; Bande.survol = null;
  const T = (c) => $$(c, page); E = { raies: T('.raies a'), rangs: T('.p-rang'), villes: T('.ville'), coupes: T('.coupes a'), fig: T('.tunnel figure'), fac: T('.facades figure'), marches: T('.pente figure'), cri: T('.cri i'), traces: $('.traces', page), bloc: $('.m-bloc', page), blanc: $('.m-blanc', page), noir: $('.m-noir', page), voir: $('.s-blanc', page) };
  if (E.voir) E.pas = T('.s-pas').map((c, i) => ({ L: [$$('.s-l', c), $$('.s-l', E.voir.children[i])], t: $('.s-texte', c), h: [$('h2,h3', c), E.voir.children[i]] }));
  T('.gros,.m2 h3,.e2 h3,.journal>h2,.cols h3,.lieu .cle,.terre h2').forEach(h => { enMots(h, (m, n) => `<span class="mot"><i style="--n:${n}">${m}</i></span>`); oeil.observe(h) });
  if (E.noir) { enMots(E.noir, m => `<span class="w">${m}</span>`); E.w = $$('.w', E.noir); E.rang = [0, 1, 2, 3].map(k => { const f = $$('.f' + k + ' .w', E.noir); return E.w.indexOf(f.at(-1)) }); E.traits = [1, 2, 3].map(k => $('.f' + k, E.noir)) }
  T('.tunnel,.quai,.escalier,.court').forEach(s => veille.observe(s));
  // les onglets des écoles
  for (const t of T('[role=tablist]')) { const B = $$('[role=tab]', t), V = B.map(b => document.getElementById(b.getAttribute('aria-controls'))); const montrer = j => { B.forEach((b, k) => { b.setAttribute('aria-selected', k == j); b.tabIndex = k == j ? 0 : -1; V[k].hidden = k != j }); if (!calme) V[j].animate([{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 350, easing: 'ease-out' }); mesurer() }; B.forEach((b, j) => { b.onclick = () => montrer(j); b.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { const k = (j + d + B.length) % B.length; montrer(k); B[k].focus() } } }) }
  // le sommaire des expériences : l'image suit la souris
  T('.sommaire a').forEach(a => { const on = () => { const i = a.dataset.img; Bande.couche(i); Bande.survol = () => ({ a: i, z: null, p: 0 }) }, off = () => Bande.survol = null; a.addEventListener('mouseenter', on); a.addEventListener('mouseleave', off); a.addEventListener('focus', on); a.addEventListener('blur', off); a.addEventListener('click', off) });
  if (E.traces) Trainee.brancher(E.traces); const tp = $('.t-place', page); if (tp) Libre.brancher(tp);
  const mur = $('.mur', page); if (mur) { Table.init(mur); Table.arriver() }
  Bande.globe.etapes = T('[data-ou]').map(e => e.dataset.ou.split(',').map(Number)); Bande.globe.pays = ici.p == 'passions' ? 1 : 0; Plan.poser()
}

// ---- la traînée d'images, au passage de la souris (ou toute seule)
const Trainee = {
  L: ['kyoto-torii', 'roland-garros-terre', 'chefchaouen-ville', 'copenhague-nyhavn', 'tokyo-chiens', 'lyon-maillot', 'marrakech-souk', 'tokyo-pagode', 'copenhague-lego', 'lyon-loge', 'kyoto-nuit', 'chefchaouen-pot', 'copenhague-design', 'osaka-chateau', 'suisse-trophees', 'maroc-terrasse'], n: 0, x: 0, y: 0, repos: 0, der: 0,
  src(i) { return `${BASE}photos/vignettes/${this.L[i % this.L.length]}.webp` },
  brancher(z) { this.z = z; if (calme) { for (let i = 0; i < 7; i++) { const m = new Image; m.src = this.src(i); m.alt = ''; m.style.cssText = `left:${10 + i * 13.5}%;top:${i % 2 ? 82 : 22}%`; z.append(m) } return } z.parentElement.addEventListener('pointermove', e => { this.repos = performance.now() + 2200; const r = z.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; if (Math.hypot(x - this.x, y - this.y) < Math.max(60, innerWidth * .055)) return; this.x = x; this.y = y; this.trace(x, y) }) },
  trace(x, y) { const i = new Image; i.src = this.src(this.n++); i.alt = ''; i.style.left = x + 'px'; i.style.top = y + 'px'; this.z.append(i); const r = (Math.random() - .5) * 22, a = i.animate([{ transform: `rotate(${r}deg) scale(.3)`, offset: 0 }, { transform: `rotate(${r}deg) scale(1.06)`, offset: .12 }, { transform: `rotate(${r}deg) scale(1)`, offset: .2 }, { transform: `rotate(${r * .6}deg) scale(1)`, offset: .72 }, { transform: `rotate(${r * .4}deg) scale(0)`, offset: 1 }], { duration: 1900, easing: 'ease-out' }); a.onfinish = () => i.remove(); while (this.z.children.length > 26) this.z.firstChild.remove() },
  seule(t) { if (calme || !vu(S.trainee, Bande.y) || Bande.y > innerHeight * .7 || t < this.repos || t - this.der < 230 || Bande.force) return; this.der = t; const a = t / 1150; this.trace(innerWidth * (.5 + .4 * Math.sin(a)), innerHeight * (.52 + .3 * Math.sin(a * 1.7 + .6))) }
};

// ---- le globe qu'on fait tourner à la main
const Libre = {
  lon: 8, lat: 36, vx: 0, vy: 0, tenu: false, t: 0,
  brancher(el) {
    let g = null; el.onpointerdown = e => { g = { x: e.clientX, y: e.clientY }; this.tenu = true; this.vx = this.vy = 0; el.classList.add('prise'); el.setPointerCapture(e.pointerId) };
    el.onpointermove = e => { if (!g) return; const k = 62 / (el.offsetWidth / 2), dx = (e.clientX - g.x) * k, dy = (e.clientY - g.y) * k; g = { x: e.clientX, y: e.clientY }; this.lon -= dx; this.lat = borne(this.lat + dy, -65, 78); this.vx = -dx; this.vy = dy };
    el.onpointerup = el.onpointercancel = () => { g = null; this.tenu = false; el.classList.remove('prise') }
  },
  image(t) { const dt = Math.min(50, t - (this.t || t)); this.t = t; if (!this.tenu) { this.lon += this.vx * dt / 16 + (calme ? 0 : dt * .0045); this.lat = borne(this.lat + this.vy * dt / 16, -65, 78); const f = Math.pow(.94, dt / 16); this.vx *= f; this.vy *= f } const G = Bande.globe; G.lon = this.lon; G.lat = this.lat; G.zoom = 1; G.trait = -1 }
};

// ======================================================== le rythme des scènes
// La page défile librement. Dans une scène fixe (.colle), le défilement décide seulement QUAND on passe à l'étape suivante ;
// le changement se joue ensuite à sa propre vitesse, puis l'étape reste le temps de lire ou de regarder, même si on fait défiler vite.
const Rythme = {
  Z: [], z: null, vu: null, i: 0, s: 0, y0: 0, t0: 0, avant: 0, v: 0, d: 0, souffle: 0,
  mesurer() { // d : durée d'un changement ; lire : temps de lecture garanti ensuite ; M : la partie de la scène où ça bouge vraiment ; prem : la première étape vient plus tôt
    this.Z = []; if (calme) return; const H = innerHeight, suite = (N, f) => Array.from({ length: N }, (_, i) => f(i)), T = {
      ouv: { M: [[0, .42], [.6, .84]], d: 1700, lire: 200, prem: .12 }, manif: { M: [[0, .15], [.24, .35], [.44, .55], [.64, .8], [.84, 1]], d: 1500, lire: 500, prem: .35 },
      villes: { M: [[.1, .3], [.44, .56], [.72, .84]], d: 1700, lire: 1100 }, coupes: { M: [[.2, .26], [.45, .51], [.7, .76]], d: 1500, lire: 900 }
    }, n = (E.pas || []).length - 1;
    if (n > 0) { const a = .07, k = (1 - a) / n; T.savoirs = { M: suite(n, i => [i * k + a, (i + 1) * k]), d: 1600, lire: 1300 } }
    if (S.tunnel) { const N = E.fig.length, r = i => Math.min(1, (i + .66) / (N - .4)); T.tunnel = { M: suite(N, i => [i ? r(i - 1) : 0, r(i)]), d: 1500, lire: 500, prem: .15, doux: 1 } }
    for (const [c, L, d] of [['quai', E.fac, 1300], ['escalier', E.marches, 1400]]) if (S[c]) { const N = L.length - 1; T[c] = { M: suite(N, i => [i / N, (i + 1) / N]), d, lire: 600, doux: 1 } }
    for (const [nom, o] of Object.entries(T)) { const s = S[nom]; if (!s) continue; const h = s.h - H, M = o.M.map(m => m.map(p => s.t + p * h)); if (h > H * .5) this.Z.push({ ...o, nom, t: s.t, f: s.t + h, M, R: [s.t, ...M.slice(1).map((m, i) => (M[i][1] + m[0]) / 2), s.t + h] }) }
    if (S.mur) { const R = Table.pas.map((p, k) => Table.arret(k)); this.Z.push({ nom: 'mur', t: S.mur.t, f: S.mur.t + S.mur.h - H, M: R.slice(1).map((y, i) => [R[i], y]), R, d: 1900, lire: 600 }) }
    if (this.z) { this.z = this.Z.find(z => z.nom == this.z.nom) || null; this.y0 = this.avant }
  },
  image(y, t, dt) { // y : la hauteur de la page ; ce qui sort : la hauteur que montrent les scènes
    const H = innerHeight, z = this.Z.find(z => y > z.t && y < z.f), av = this.avant; this.avant = y; this.v = Math.abs(y - av) > H * 2 ? 0 : mix(this.v, Math.abs(y - av) / Math.max(4, dt), 1 - Math.exp(-dt / 1800)); this.souffle = mix(this.souffle, z ? .02 * (1 - Math.cos((y - z.t) / H * 3.2)) : 0, 1 - Math.exp(-dt / 260)); // l'image respire un peu avec le doigt ou la molette, même entre deux étapes
    if (!z) { this.z = null; return this.vu = y }
    const L = z.M.length; if (z != this.z || this.vu === null) { const pose = this.vu === null || Math.abs(y - av) > H * 2; this.z = z; this.t0 = -1e9; this.d = z.d; this.i = pose ? z.R.reduce((m, r, i) => Math.abs(r - y) < Math.abs(z.R[m] - y) ? i : m, 0) : av <= z.t ? 0 : L; this.s = this.i; this.y0 = pose ? y : this.i ? z.f : z.t }
    const tenir = (reste, n) => borne(.85 * reste / Math.max(.05, this.v) / Math.max(1, n), 650, z.d + z.lire), // à cette allure, combien de temps peut rester chaque étape sans en sauter une ?
      garde = (reste, n) => t - this.t0 > tenir(reste, n), passer = (d, reste, n) => { this.i += d; this.y0 = y; this.t0 = t; this.d = borne(tenir(reste, n) * .8, 750, z.d) };
    if (this.i < L) { const pas = (z.f - this.y0) / (L - this.i + .95) * (this.i ? 1 : z.prem || 1); if (y > this.y0 + pas) garde(z.f - y, L - this.i) ? passer(1, z.f - y, L - this.i) : this.y0 = Math.max(this.y0, y - pas * .75) }
    if (this.i > 0) { const pas = (this.y0 - z.t) / (this.i + .7); if (y < this.y0 - pas) garde(y - z.t, this.i) ? passer(-1, y - z.t, this.i) : this.y0 = Math.min(this.y0, y + pas * .75) }
    const min = L - (z.f - y) / (H * .32), max = (y - z.t) / (H * (z.prem ? .08 : .2)); this.i = borne(this.i, Math.min(L, Math.ceil(min)), Math.max(0, Math.floor(max))); // on quitte la scène : elle a fini à temps
    const e = this.i - this.s; this.s = borne(this.s + Math.sign(e) * Math.min(Math.abs(e), dt / (this.d || z.d) * Math.max(1, Math.abs(e))), min, Math.max(0, max));
    const k = Math.min(L - 1, Math.floor(this.s)), q = this.s - k; if (this.s >= L) return this.vu = z.R[L]; if (q < 1e-4) return this.vu = z.R[k]; return this.vu = mix(z.M[k][0], z.M[k][1], z.doux ? doux(q) : q)
  }
};

// ---- la molette et le pavé tactile : un peu moins vite, avec un départ et un arrêt en douceur
const Roue = {
  but: null, y: 0, dit: 0,
  tourner(e) {
    if (calme || e.ctrlKey || e.metaKey || e.shiftKey || e.defaultPrevented || Math.abs(e.deltaX) > Math.abs(e.deltaY) || !$('#vue')?.hidden || $('#nav')?.classList.contains('ouvert') || e.target.closest?.('#plan')) return;
    e.preventDefault(); if (occupe) return; const d = e.deltaY * [1, 18, innerHeight][e.deltaMode], fin = document.documentElement.scrollHeight - innerHeight; if (this.but === null) this.but = this.y = this.dit = scrollY; this.but = borne(this.but + d * .72, 0, fin)
  },
  image(dt) {
    if (this.but === null) return; if (occupe || Math.abs(scrollY - this.dit) > 3) { this.but = null; return } // un lien, le clavier ou la barre de défilement ont repris la main
    this.y = mix(this.y, this.but, 1 - Math.exp(-dt / 130)); const fini = Math.abs(this.but - this.y) < .4; if (fini) this.y = this.but; scrollTo(0, this.y); this.dit = scrollY; if (fini) this.but = null
  }
};
addEventListener('wheel', e => Roue.tourner(e), { passive: false });

// ======================================================== mesures
function ajuster() {
  const W = innerWidth, H = innerHeight, P = petit(); document.documentElement.classList.toggle('petit', P); const bas = !P && H < 500; document.documentElement.classList.toggle('bas', bas); const m = parseFloat(getComputedStyle($('#tete')).paddingLeft) || 20;
  for (const s of $$('[data-md]', page)) s.style.cssText = P ? s.dataset.mp : s.dataset.md;
  for (const t of $$('[data-large]', page)) { t.style.fontSize = '100px'; const l = t.scrollWidth, L = +t.dataset.large, cible = (P ? 100 : L) / 100 * W - m * (P || L == 96 ? 2 : 1); t.style.fontSize = Math.min(cible / l * 100, H * (P ? (L == 47 ? .185 : .3) : bas ? .38 : .62)) + 'px' }
  for (const t of $$('.m2 h3,.e2 h3,.c1 h2,.c4,.lieu h2,.journal>h2,.cols h3,.gros,.points h4', page)) { t.style.fontSize = ''; for (let n = 0; n < 4 && t.scrollWidth > t.clientWidth + 1; n++) t.style.fontSize = parseFloat(getComputedStyle(t).fontSize) * Math.min(.97, t.clientWidth / t.scrollWidth) + 'px' }
  for (const b of $$('.raies b', page)) { b.style.fontSize = '100px'; const z = P ? b.offsetWidth : b.offsetHeight, a = b.parentElement, dispo = P ? W - 36 : a.offsetHeight - 40; b.style.fontSize = Math.min(dispo / z * 100, P ? a.offsetHeight * .74 : W / 5 * .84) + 'px' }
  for (const v of $$('.v-nom', page)) { v.style.fontSize = '100px'; v.style.fontSize = Math.min((W - 2 * m) / v.offsetWidth * 100, H * (P ? .17 : bas ? .27 : .4)) + 'px' }
  if (E.voir) { // les mots géants des compétences, tous de la même taille
    const L = E.pas.slice(1).flatMap(c => c.L[0]), T = E.pas.slice(1).flatMap(c => c.h); T.forEach(h => h.style.fontSize = '100px'); const max = Math.max(...L.map(l => l.offsetWidth)), f = Math.min((W - 2 * m) / max * 100, H * (P ? .13 : bas ? .17 : .2)); T.forEach(h => h.style.fontSize = f + 'px')
  }
  for (const u of $$('.chiffres', page)) { const L = $$('li', u), B = $$('b', u); B.forEach(b => b.style.fontSize = ''); for (let n = 0; n < 12 && L.some(l => l.scrollWidth > l.clientWidth + 1 || l.lastElementChild.offsetWidth < 90); n++) B.forEach(b => b.style.fontSize = parseFloat(getComputedStyle(b).fontSize) * .95 + 'px') }
  if (E.bloc) { const F = $$('.f', E.noir), dispo = E.bloc.parentElement.clientHeight - 56 - H * (P ? .06 : .05); let f = W * (P ? .092 : .062); do { f *= .975; E.bloc.style.fontSize = f + 'px' } while (f > 13 && (E.bloc.offsetHeight > dispo || F.some(x => x.offsetWidth > W - 1.6 * m))) }
}
const place = e => { const r = e.getBoundingClientRect(); return { el: e, t: r.top + scrollY, h: r.height } };
function mesurer() {
  if (!page) return; for (const l of $$('.l,.chiffres li', page)) l.style.transform = ''; if (tifo) tifo.pret = tifo.pret; ajuster(); const Q = { ...S }; S = {};
  for (const c of ['ouv', 'manif', 'raies', 'villes', 'panneau', 'savoirs', 'coupes', 'contact', 'trainee', 'terre', 'tunnel', 'quai', 'escalier', 'court', 'but', 'mur']) { const s = $('.' + c, page); if (s) S[c] = place(s) }
  zones = $$('[data-f]', page).map(s => ({ ...place(s), f: s.dataset.f, e: s.dataset.e })); globes = $$('[data-g]', page).map(s => { const p = place(s); return { y: p.t + Math.max(0, p.h - innerHeight) / 2, i: +s.dataset.g } });
  S.noms = $$('.m1', page).map(e => ({ ...place(e), plan: e.parentElement.className.match(/plan-(\w)/)[1], L: $$('.l', e) })); S.chiffres = $$('.chiffres li', page).map((e, i) => ({ ...place(e), i }));
  S.legendes = $$('.e2', page).map(e => ({ ...place(e), l: $('.e-lieu', e) }));
  S.lieux = $$('.lieu', page).map((e, i) => { const h = $('h2', e), T = place(e).t; return { ...place(h), i, T, a: Math.min(.55, (place(h).t - T) / innerHeight * .85), em: parseFloat(getComputedStyle(h).fontSize), L: $$('.l', h).map(l => ({ l, x: l.offsetLeft })) } });
  if (S.manif) { const c = E.bloc.parentElement.getBoundingClientRect(), r = E.blanc.getBoundingClientRect(); S.manif.r = { x: r.left, y: r.top - c.top, w: r.width, h: r.height } }
  if (S.court) { S.court.g = { y: $('.lignes-court').offsetTop, h: $('.lignes-court').offsetHeight }; S.court.p = $$('[data-pl]', page).map(f => ({ i: $('img', f), k: +f.dataset.pl, ...place(f) })) }
  if (S.but) S.but.l = $('.cri', page).scrollWidth; if (S.mur) Table.mesurer(S.mur); Rythme.mesurer(); Plan.mesurer(); Bande.mesurer(); if (tifo && S.contact) { tifo.mesurer(); tifo.tout() }
}
let teinteActuelle = '';
function teinter(y, net) { const m = y + innerHeight * .55; let z = zones[0]; for (const o of zones) if (o.t <= m) z = o; if (!z) return; let f = z.f, e = z.e; if (S.mur && z.t == S.mur.t) { f = Table.teinte(); e = encre(f) } if (teinteActuelle == f + e) return; teinteActuelle = f + e; const h = document.documentElement; if (net) h.classList.add('net'); h.style.setProperty('--f', f); h.style.setProperty('--e', e); h.style.setProperty('--t', encre(f)); if (net) setTimeout(() => h.classList.remove('net'), 60) }

// ======================================================== les scènes
const av = (s, y, d = 0, f = 0) => borne((y - s.t + d) / Math.max(1, s.h - innerHeight + d + f)), vu = (s, y) => s && y + innerHeight * 1.2 > s.t && y < s.t + s.h + innerHeight * .2;
function scenes(y, t) {
  const W = innerWidth, H = innerHeight, P = petit(), G = Bande.globe; let s;
  if (vu(s = S.ouv, y)) { const g = (P ? 32 : 43) - Bande.boite[3], p = av(s, y), k = P ? 2.6 : 1.08; $('.ouv .g').style.transform = `translateX(${-g * k}vw)`; $('.ouv .d').style.transform = `translateX(${g * k}vw)`; const m = $('.ouv-mot'), q = sort(borne((p - .62) / .2)); m.style.opacity = q > 0 ? 1 : 0; m.style.clipPath = `inset(-10% -5% ${(1 - q) * 110}% 0)`; m.style.transform = `translateY(${(1 - q) * 30}%)` }
  if (vu(s = S.manif, y)) { // la même phrase deux fois, en noir et en blanc : la blanche ne se voit que dans la fenêtre
    const [h, d, b, g] = Bande.boite, r = s.r, o = scrollY < s.t ? s.t - scrollY : Math.min(0, s.t + s.h - H - scrollY); E.blanc.style.clipPath = `inset(${h / 100 * H - o - r.y}px ${r.x + r.w - W + d / 100 * W}px ${o + r.y + r.h - H + b / 100 * H}px ${g / 100 * W - r.x}px)`;
    const p = av(s, y), R = E.rang, n = p < .24 ? mix(2, R[0], borne(p / .13)) : p < .44 ? mix(R[0], R[1], borne((p - .24) / .11)) : p < .64 ? mix(R[1], R[2], borne((p - .44) / .11)) : mix(R[2], E.w.length, borne((p - .64) / .15)), op = i => calme ? 1 : mix(.16, 1, borne(n - i + 1.5)); E.w.forEach((w, i) => w.style.opacity = op(i)); E.traits.forEach((f, k) => f.style.setProperty('--o', op(R[k + 1])))
  }
  if (vu(s = S.raies, y)) { const p = borne((y + H - s.t) / H); E.raies.forEach((r, i) => { const q = calme ? 1 : sort(borne((p - i * .07) / .72)); r.style.transform = q >= 1 ? 'none' : P ? `translateX(${(1 - q) * (i % 2 ? -100 : 100)}%)` : `translateY(${(1 - q) * 100}%)` }) }
  if (vu(s = S.villes, y)) { const p = av(s, y), i = y < s.t - H * .5 ? -1 : p < .22 ? 0 : p < .5 ? 1 : p < .78 ? 2 : 3; E.villes.forEach((v, j) => { v.classList.toggle('la', j == i); v.classList.toggle('fini', j < i) }); const q = doux(borne((p - .1) / .2)), A = G.etapes; if (A.length) { G.lon = mix(A[0][0] - 6, A[1][0], q) + (calme ? 0 : Math.sin(t / 3000) * 3); G.lat = mix(A[0][1] - 12, A[1][1], q); G.zoom = 1; G.trait = q } }
  if (vu(s = S.panneau, y) && !calme) { const p = (y + H - s.t) / (s.h + H); E.rangs.forEach((r, i) => r.style.transform = `translate3d(${-W * (P ? .5 : .28) + (i % 2 ? -1 : 1) * (p - .5) * W * (P ? .9 : .5)}px,0,0)`) }
  if (vu(s = S.savoirs, y)) { // les mots passent derrière la fenêtre et s'y inversent
    const n = E.pas.length - 1, a = .07, k = (1 - a) / n, p = av(s, y), i = Math.min(n, Math.floor(p / k + 1e-6)), q = i >= n ? 0 : doux(borne((p - i * k - a) / (k - a))), u = calme ? Math.round(i + q) : i + q, [h, d, b, g] = Bande.boite, o = scrollY < s.t ? s.t - scrollY : Math.min(0, s.t + s.h - H - scrollY);
    E.voir.style.clipPath = `inset(${h / 100 * H - o}px ${d / 100 * W}px ${b / 100 * H + o}px ${g / 100 * W}px)`;
    E.pas.forEach((c, j) => { const e = j - u, on = Math.abs(e) < 1; for (const X of c.L) X.forEach((l, z) => { l.style.visibility = on ? 'visible' : 'hidden'; if (on) l.style.transform = `translateX(${e * W * (z && j ? 1.3 : 1.04)}px)` }); const v = borne(1 - Math.abs(e) * 2.6); c.t.style.visibility = v > 0 ? 'visible' : 'hidden'; c.t.style.opacity = v; c.t.style.transform = calme ? 'none' : `translateX(${e * W * .16}px)` })
  }
  if (vu(s = S.coupes, y)) { const p = av(s, y), u = [[.2, .26], [.45, .51], [.7, .76]].reduce((n, [a, b]) => n + doux(borne((p - a) / (b - a))), 0), i = Math.round(u); E.coupes.forEach((c, j) => { const d = j - u, on = Math.abs(d) < .999 && y > s.t - H * .5; c.classList.toggle('la', on); c.style.pointerEvents = j == i ? '' : 'none'; c.style.clipPath = !on || !d ? 'none' : d > 0 ? `inset(${d * 100}% 0 0 0)` : `inset(0 0 ${-d * 100}% 0)`; if (on && !calme) $('b', c).style.transform = `translateY(${d * 34}%)` }) }
  if (vu(s = S.contact, y) && !tifoJoue && y + H * .6 > s.t) { tifoJoue = true; const c = $('#tifo'), M = c.dataset.mots.split('|'); tifo = new Tifo(c, { mots: [M, M.flatMap(m => m.length > 5 && / /.test(m.replace(/[\s\u202f][?!]$/, '')) ? m.split(' ') : [m]).flatMap(m => m == 'ON SE' ? ['ON', 'SE'] : [m])], pal: ['#1b3fa8', '#ffffff', '#d8202c'], dos: '#ffffff', haut: .74 }); tifo.entrer() }
  if (vu(s = S.tunnel, y)) { // chaque photo naît au centre de la précédente
    const F = E.fig, u = av(s, y) * (F.length - .4) - .6; F.forEach((f, i) => { const d = u - i, e = d >= 0 ? 1 : Math.exp(d * 2.5), on = d > -1.9 && d < 1.25; f.style.visibility = on ? 'visible' : 'hidden'; if (!on) return; f.style.zIndex = i; f.style.transform = `scale(${e})`; $('img', f).style.transform = `scale(${1 + .16 * borne(d, 0, 1.25)})` })
  }
  if (vu(s = S.quai, y)) { const u = av(s, y) * (E.fac.length - 1); E.fac.forEach((f, i) => { const o = Math.max(0, 1 - Math.abs(u - i)) ** 1.15; f.style.flexGrow = (.42 + (P ? 4.6 : 4.2) * o).toFixed(3); const b = f.lastElementChild; if (b.tagName == 'B') b.style.opacity = borne((o - .5) / .35) }) }
  if (vu(s = S.escalier, y)) { const p = av(s, y), dx = (P ? 46 : 34) / 100 * W, dy = (P ? 62 : 50) / 100 * H, x0 = (P ? 14 : 10) / 100 * W, y0 = (P ? 26 : 20) / 100 * H; E.marches.forEach((m, i) => { m.style.transform = `translate(${x0 + i * dx}px,${y0 + i * dy}px)` }); const n = p * (E.marches.length - 1); $('.pente').style.transform = `translate3d(${-n * dx}px,${-n * dy}px,0)` }
  if (vu(s = S.court, y) && !calme) for (const f of s.p) f.i.style.transform = `translateY(${borne((y + H - f.t) / (H + f.h)) * -15.2 * (f.k < 0 ? 1 : -1) - (f.k < 0 ? 0 : 15.2)}%)`;
  if (vu(s = S.but, y)) { const p = av(s, y, H * .55, H * .1), C = E.cri; $('.cri').style.transform = `translate3d(${mix(W * .9, W - s.l - W * .06, p)}px,0,0)`; if (!calme) C.forEach((c, i) => c.style.transform = `scaleY(${1 + (c.classList.contains('u') ? .34 * Math.sin(i * .9 + p * 26) * Math.sin(Math.PI * borne(i / C.length)) : 0)})`) }
  if (vu(s = S.mur, y)) Table.image(y, t);
  if (!P) for (s of S.legendes) if (vu(s, y)) s.l.style.opacity = borne(1 - Math.max(s.t - y, y - s.t - s.h + H) / (H * .1)); // le nom du lieu ne quitte pas sa photo
  if (!calme) { const dt = Math.min(50, t - (scenes.t || t)); scenes.t = t; scenes.y = Math.abs(y - (scenes.y ?? y)) > H * 2 ? y : mix(scenes.y ?? y, y, 1 - Math.exp(-dt / 190)); lettresEtMots(scenes.y, W, H, P) } // les noms arrivent avec plus de souplesse que la page
  if (ici.p == 'passions' && (vu(S.trainee, y) || vu(S.terre, y))) Libre.image(t);
  if (globes.length) { // d'une ville à l'autre, la Terre tourne et le trajet se dessine
    let i = 0; while (i < globes.length - 1 && globes[i + 1].y <= y) i++; const V = G.etapes, pos = g => g.i < 0 ? { lon: -38, lat: 30, zoom: .92, trait: -1 } : { lon: V[g.i][0] + (g.i % 2 ? 6 : -4), lat: V[g.i][1] - 6, zoom: P ? 1.25 : 1.35, trait: g.i }, a = pos(globes[i]), z = globes[i + 1] ? pos(globes[i + 1]) : a, q = globes[i + 1] ? doux(borne((y - globes[i].y) / (globes[i + 1].y - globes[i].y))) : 0, r = Math.sin(Math.PI * q); G.lon = mix(a.lon, z.lon, q) + (calme ? 0 : Math.sin(t / 3000) * 1.6); G.lat = mix(a.lat, z.lat, q); G.zoom = mix(a.zoom, z.zoom, q) - r * .2; G.trait = mix(a.trait, z.trait, q)
  }
}

// ---- chaque nom arrive à sa façon
function lettresEtMots(y, W, H, P) {
  const visible = (s, m = 0) => y + H + m > s.t && y < s.t + s.h + m;
  for (const s of S.noms) {
    if (!visible(s)) continue; const q = borne((y + H - s.t) / H), N = s.L.length, c = q.toFixed(3); if (s.c == c) continue; s.c = c; const e = (k, a = .34, d = .034, l = .42) => sort(borne((q - a - k * d) / l)), croix = s.plan == 'C' ? Math.max(0, s.L.findIndex(l => l.textContent == '×')) : 0;
    s.L.forEach((l, i) => {
      let v = 1, T = '';
      if (s.plan == 'A') { v = e(i, .3, .045, .4); T = `translateY(${(1 - v) * 130}%)` }
      else if (s.plan == 'B') { v = e(N - 1 - i, .22, .03, .5); T = `translateX(${-(1 - v) * W * .95}px) skewX(${-(1 - v) * 24}deg)` }
      else if (s.plan == 'C') { v = e(Math.abs(i - croix), .28, .02, .5); T = i == croix ? `rotate(${(1 - v) * 360}deg) scale(${v})` : `translateX(${(i < croix ? -1 : 1) * (1 - v) * W * .8}px)` }
      else if (s.plan == 'D') { v = e(0, .25, 0, .7); T = `translate(${(i ? 1 : -1) * (1 - v) * W * .3}px,${(1 - v) * H * .3}px) scale(${1 + (1 - v) * 2.6})` }
      else { v = borne((q - .16 - i * .026) / .5); T = `translateY(${-H * .62 * (1 - v) * Math.abs(Math.cos(v * Math.PI * 2.5))}px) rotate(${(1 - v) * (i % 2 ? 16 : -16)}deg)` }
      l.style.transform = v >= 1 ? 'none' : T
    })
  }
  for (const s of S.chiffres) { if (!visible(s, W * .2)) continue; const q = sort(borne((y + H - s.t) / (H * .62))), d = s.i % 2 ? 1 : -1; s.el.style.transform = q >= 1 ? 'none' : `translateX(${d * (1 - q) * (P ? 40 : 34)}vw)` }
  for (const s of S.lieux) {
    if (!visible(s, H * .4)) continue; const q = doux(borne(((y + H - s.T) / H - s.a) / (.94 - s.a))), k = 1 - q; s.L.forEach(({ l, x }, i) => { // le Japon s'écrit de haut en bas, Copenhague en toits, le Maroc en marches
      l.style.transform = !k ? 'none' : s.i == 0 ? `translate(${-x * k}px,${i * s.em * .86 * k}px)` : s.i == 1 ? `translateY(${-[22, 9, 27, 3, 18, 8, 25, 13][i % 8] / 100 * H * 1.5 * k}px)` : `translate(${i * s.em * .1 * k}px,${i * s.em * .6 * k}px)`
    })
  }
  const c = S.court; if (vu(c, y)) {
    const { y: h0, h } = c.g, bas = y + H * .78 - c.t - h0; $('.lignes-court').style.clipPath = `inset(-3% -4% ${borne(1 - bas / h, -.03, 1) * 100}% -4%)`;
    const p = (y + H * .56 - c.t - h0) / h, B = $('.balle'), on = p > .02 && p < .98; B.style.visibility = on ? 'visible' : 'hidden'; if (on) { const v = p * (P ? 9 : 7), n = Math.floor(v), f = v - n, X = n % 2 ? mix(.7, .3, f) : mix(.3, .7, f), saut = 4 * f * (1 - f); B.style.transform = `translate(${X * W}px,${h0 + p * h}px)`; $('b', B).style.transform = `translateY(${-saut * H * .17}px) scale(${1 + saut * .7})`; $('i', B).style.transform = `translate(${saut * 34}px,${saut * 26}px) scale(${1 - saut * .3})` }
  }
}

// ======================================================== la barre du bas : où l'on est dans la page, et comment aller ailleurs
const Plan = {
  pts: [], ici: -1, film: false,
  poser() {
    this.el = $('#plan'); this.dans = $('#plan>div'); const L = $$('[data-plan]', page), film = this.film = !!$('.mur', page); this.ici = -1; this.el.hidden = !L.length && !film; this.el.classList.toggle('film', film); document.documentElement.classList.toggle('a-plan', !this.el.hidden); if (this.el.hidden) { this.dans.innerHTML = ''; return }
    this.dans.innerHTML = '<span class="trait"></span>' + (film ? Table.F.map(f => `<span>${f.m.textContent}</span>` + f.L.map(o => `<button data-vol="${o.i}" aria-label="${o.b.getAttribute('aria-label')}"><img src="${$('img', o.b).src}" alt=""></button>`).join('')).join('') : L.map(s => `<button data-va="${ici.p}/${s.id}" class="${s.dataset.voix || 'v-nom2'}">${s.dataset.plan}</button>`).join('')); this.el.scrollLeft = 0; if (film) this.brancher()
  },
  brancher() { let tenu = false; const viser = e => { const r = this.el.getBoundingClientRect(), b = document.elementFromPoint(e.clientX, r.top + r.height / 2)?.closest('[data-vol]'); if (b && +b.dataset.vol != Table.vise) Table.voler(+b.dataset.vol) }; this.dans.onpointerdown = e => { tenu = true; viser(e); this.dans.setPointerCapture(e.pointerId) }; this.dans.onpointermove = e => tenu && viser(e); this.dans.onpointerup = this.dans.onpointercancel = () => tenu = false; this.dans.onclick = e => { const b = e.target.closest('[data-vol]'); if (b && e.detail == 0) Table.voler(+b.dataset.vol) } },
  mesurer() { if (!this.el || this.el.hidden) { this.pts = []; return } this.pts = $$('button', this.dans).map((b, i) => ({ b, x: b.offsetLeft + (this.film ? 2 : 0), w: b.offsetWidth - (this.film ? 4 : 0), y: this.film ? 0 : place(document.getElementById(b.dataset.va.split('/')[1])).t })); this.fin = document.documentElement.scrollHeight - innerHeight },
  image(y) {
    const P = this.pts, n = P.length; if (!n) return; const v = y + innerHeight * .3; let i = -1; while (i < n - 1 && P[i + 1].y <= v) i++; const T = $('.trait', this.dans); if (this.film) i = Table.foyer;
    T.style.visibility = i < 0 ? 'hidden' : 'visible'; if (i >= 0) { const a = P[i], z = P[i + 1], q = this.film ? 0 : z ? borne((v - a.y) / (z.y - a.y)) : 0, x = z ? mix(a.x, z.x, q > .85 ? (q - .85) / .15 : 0) : a.x, w = z ? mix(a.w, z.w, q > .85 ? (q - .85) / .15 : 0) : a.w; T.style.transform = `translateX(${x}px) scaleX(${w / 100})` }
    if (i != this.ici) { this.ici = i; P.forEach((p, j) => j == i ? p.b.setAttribute('aria-current', 'true') : p.b.removeAttribute('aria-current')); if (i >= 0 && this.el.scrollWidth > this.el.clientWidth) this.el.scrollTo({ left: P[i].x - innerWidth / 2 + P[i].w / 2, behavior: calme ? 'auto' : 'smooth' }) }
  }
};

// ======================================================== une image en grand
let avant, vueI = 0; const vue = () => $('#vue');
const grand = (i, de) => { vueI = i; const V = vue(), o = Table.L[i], c = o.c || '#ffffff', t = o.b.getAttribute('aria-label'), im = $('img', V); V.style.background = c; V.style.color = encre(c); const s = $('img', o.b), G = s.dataset.grande; im.src = s.src; if (G && !s.src.endsWith(G)) { const n = new Image; n.src = G; n.decode().then(() => { if (vueI == i) im.src = G }).catch(() => 0) } im.alt = t; V.setAttribute('aria-label', t); $('p', V).textContent = t; V.hidden = false; if (calme) return; V.animate([{ backgroundColor: 'transparent' }, { backgroundColor: c }], 350); if (de) im.decode().catch(() => 0).then(() => { const r = im.getBoundingClientRect(); im.animate([{ transform: `translate(${de.left + de.width / 2 - r.left - r.width / 2}px,${de.top + de.height / 2 - r.top - r.height / 2}px) scale(${de.width / r.width})` }, { transform: 'none' }], { duration: 520, easing: 'cubic-bezier(.2,.8,.2,1)' }) }) };
const fermer = () => { vue().hidden = true; Table.voler(vueI, true); avant && avant.focus({ preventScroll: true }) };
Table.ouvrir = (i, b) => { avant = b; grand(i, b.getBoundingClientRect()); $('button', vue()).focus({ preventScroll: true }) };
addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!vue().hidden) { if (e.key == 'Escape') fermer(); if (e.key == 'Tab') { e.preventDefault(); $('button', vue()).focus() } if (d) grand((vueI + d + Table.L.length) % Table.L.length) } else if (d && S.mur && !e.metaKey && !e.altKey && !e.target.closest('a')) { e.preventDefault(); Table.aller(Math.round(Table.ou(scrollY)) + d) } });

// ======================================================== d'une page à l'autre
const adresse = (l, p, a) => APERCU ? `#${l}/${p}${a ? '/' + a : ''}` : ((l == 'fr' ? '' : '/' + l) + (p == 'accueil' ? '' : '/' + p) || '/') + (a ? '#' + a : '');
const lireAdresse = () => { let h = ''; try { h = decodeURIComponent(location.hash.slice(1)) } catch { } if (APERCU) { const [l, p, a] = h.split('/'); return PAGES.includes(p) ? { l: l == 'en' ? 'en' : 'fr', p, a } : { l: 'fr', p: 'accueil' } } const m = location.pathname.split('/').filter(Boolean), l = m[0] == 'en' ? m.shift() : 'fr'; return { l, p: m[0] || 'accueil', a: h } };
const reserve = new Map;
function charger(l, p) { // le contenu d'une page, gardé en mémoire
  const cle = l + '/' + p; if (reserve.has(cle)) return reserve.get(cle); let r;
  if (APERCU) { const t = $(`template[data-url="${cle}"]`); r = Promise.resolve({ d: t.content, titre: t.dataset.titre }) } else r = fetch(adresse(l, p)).then(x => { if (!x.ok) throw 0; return x.text() }).then(h => { const d = new DOMParser().parseFromString(h, 'text/html'); return { d, titre: d.title } });
  reserve.set(cle, r); r.catch(() => reserve.delete(cle)); return r
}
function montrer({ d, titre }, l, p) { const prendre = s => document.importNode($(s, d), true); $('.page').replaceWith(page = prendre('main')); for (const s of ['#tete', '#plan', '#vue']) $(s).replaceWith(prendre(s)); document.title = titre; document.documentElement.lang = l; ici = { l, p }; brancherTete() }
const cibleY = a => { const e = a && document.getElementById(a); return e && page.contains(e) ? Math.round(place(e).t) : 0 };
const noter = (l, p, a, o) => { if (o.retour) return; try { history.replaceState({ y: scrollY }, ''); history.pushState({}, '', adresse(l, p, a)) } catch { } };
let occupe = false, ensuite = null;
async function aller(va, o = {}) {
  if (occupe) { ensuite = [va, { ...o, depuis: null }]; return } // on clique plus vite que le passage : la dernière demande part juste après
  try { await passer(va, o) } catch (e) { console.error(e); const [p, a] = va.split('/'); location.href = adresse(o.langue || ici.l, p, a); return }
  occupe = false; if (ensuite) { const n = ensuite; ensuite = null; aller(...n) }
}
async function passer(va, o) {
  const [p, a] = va.split('/'), l = o.langue || ici.l, meme = p == ici.p && l == ici.l; ouvrirMenu(false);
  if (meme && (calme || Math.abs((o.y ?? cibleY(a)) - scrollY) < innerHeight * 2.2)) { noter(l, p, a, o); scrollTo({ top: o.y ?? cibleY(a), behavior: calme || o.retour ? 'auto' : 'smooth' }); return }
  occupe = true; let neuf = null; if (!meme) { const c = charger(l, p).catch(() => 'rien'); neuf = await Promise.race([c, attendre(260)]); if (neuf == 'rien') { location.href = adresse(l, p, a); return } }
  // l'image qui passe d'une page à l'autre
  const garde = l != ici.l && p == ici.p ? { i: zones.findLastIndex(z => z.t <= scrollY + 2), y: scrollY } : null; if (garde && garde.i >= 0) garde.q = (scrollY - zones[garde.i].t) / zones[garde.i].h;
  let img = o.couleur; if (!img && garde) img = Bande.dernier?.a; if (!img) { const R = meme ? page : neuf && $('main', neuf.d), c = R && (a ? R.querySelector('#' + CSS.escape(a)) : null), s = R && (c ? (c.matches('[data-k],[data-b]') ? c : $('[data-b],[data-k]', c)) : $('[data-k],[data-b]', R)), i = s && Bande.lire(s)[0].i; img = a == 'contact' ? '#1b3fa8' : a == 'sport' ? '#c4511f' : a == 'journalisme' ? '#ffc4c0' : p == 'passions' && !a ? '#f0401c' : p == 'inspirations' ? '#1f4fd0' : i || '#ffffff' }
  if (o.depuis) { const r = o.depuis; Bande.boite = [r.top / innerHeight * 100, 100 - r.right / innerWidth * 100, 100 - r.bottom / innerHeight * 100, r.left / innerWidth * 100]; Bande.forme = 'rect' } Bande.couche(img); Bande.el.classList.add('dessus');
  await Bande.vers([0, 0, 0, 0], img, o.depuis ? 500 : 560, { i0: o.depuis ? img : undefined, glisse: !o.depuis, tenir: true });
  if (!meme) { if (!neuf) { neuf = await charger(l, p).catch(() => null); if (!neuf) { location.href = adresse(l, p, a); return } } noter(l, p, a, o); montrer(neuf, l, p); page.classList.add('part'); preparer() } else { noter(l, p, a, o); page.classList.add('part') }
  teinteActuelle = ''; mesurer(); let y = o.y ?? cibleY(a); if (garde && garde.i >= 0 && zones[garde.i]) y = Math.round(zones[garde.i].t + garde.q * zones[garde.i].h); scrollTo(0, y); Bande.y = y; if (S.mur) { Table.image(y, performance.now()); if (y < innerHeight * .4) Table.arriver() } teinter(y, true); await attendre(30); mesurer(); scenes(y, performance.now()); Bande.el.classList.remove('dessus'); page.classList.remove('part'); entree();
  const e = Bande.etat(y); Bande.couche(e.a); await Bande.vers(e.b, e.a, 620, { i0: img, glisse: img != e.a, v: e.v, f0: 'rect', f1: e.f }); if (ensuite) return; const h = $('h1,h2', a ? document.getElementById(a) || page : page); if (h && !garde) { h.tabIndex = -1; h.style.outline = 'none'; h.focus({ preventScroll: true }) }
}
function entree() { if (calme) return; for (const h of $$('h1,h2', page)) { const r = h.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight || h.classList.contains('cache') || h.querySelector('.l,.mot')) continue; h.animate([{ clipPath: 'inset(100% 0 -12% 0)', transform: 'translateY(-18%)' }, { clipPath: 'inset(-12% -4% -12% -4%)', transform: 'none' }], { duration: 900, delay: 120, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' }) } }

const ouvrirMenu = o => { const n = $('#nav'), b = $('#menu'); n.classList.toggle('ouvert', o); b.setAttribute('aria-expanded', o); b.textContent = o ? b.dataset.fermer : b.dataset.ouvrir };
function brancherTete() { $('#menu').onclick = () => ouvrirMenu(!$('#nav').classList.contains('ouvert')); vue().onclick = e => { if (e.target != $('img', vue())) fermer() } }
document.addEventListener('click', e => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.defaultPrevented) return; const L = e.target.closest('[data-langue]:not(main)'); if (L) { e.preventDefault(); aller(ici.p, { langue: L.dataset.langue }); return }
  const a = e.target.closest('[data-va]'); if (!a) return; e.preventDefault(); aller(a.dataset.va, a.dataset.couleur ? { couleur: a.dataset.couleur, depuis: a.getBoundingClientRect() } : {})
});
const devancer = e => { const a = e.target.closest?.('[data-va]'); if (!a) return; const p = a.dataset.va.split('/')[0]; if (p != ici.p) charger(ici.l, p).catch(() => 0) }; addEventListener('pointerover', devancer, { passive: true }); addEventListener('focusin', devancer);
addEventListener('popstate', e => { const { l, p, a } = lireAdresse(); if (!PAGES.includes(p)) { location.reload(); return } aller(p + (a ? '/' + a : ''), { retour: true, langue: l, y: e.state?.y }) });
addEventListener('keydown', e => { if (e.key == 'Escape' && $('#nav').classList.contains('ouvert')) { ouvrirMenu(false); $('#menu').focus() } });
let memoire; addEventListener('scroll', () => { clearTimeout(memoire); memoire = setTimeout(() => { if (!occupe) try { history.replaceState({ y: scrollY }, '') } catch { } }, 300) }, { passive: true });

// ======================================================== la boucle, et le premier affichage
function tour(t) { Roue.image(Math.min(50, t - (tour.t || t - 16))); tour.t = t; Bande.image(t); const y = Bande.y; scenes(y, t); teinter(y); Plan.image(y); if (E.traces) Trainee.seule(t); if ((tour.n = (tour.n || 0) + 1) % 8 == 0) Bande.prevoir(y); requestAnimationFrame(tour) }
let minuterie, cadre = [innerWidth, innerHeight]; addEventListener('resize', () => { if (tactile && innerWidth == cadre[0] && Math.abs(innerHeight - cadre[1]) < 130) return; cadre = [innerWidth, innerHeight]; clearTimeout(minuterie); minuterie = setTimeout(mesurer, 120) }); addEventListener('load', mesurer);
try { history.scrollRestoration = 'manual' } catch { }
(async () => {
  const { l, p, a } = lireAdresse(); if (APERCU) montrer(await charger(l, p), l, p); else { page = $('.page'); ici = { l: page.dataset.langue, p: page.dataset.page }; brancherTete() }
  preparer(); mesurer(); requestAnimationFrame(() => document.documentElement.classList.add('pret')); teinter(0, true);
  await Promise.race([Promise.all(['900 20px Mattone', '600 20px Clash', '500 20px Satoshi'].map(f => document.fonts.load(f))).catch(() => 0), attendre(2500)]); mesurer(); document.fonts.ready.then(mesurer); let y = a ? cibleY(a) : 0; try { y = history.state?.y ?? y } catch { } scrollTo(0, y); Bande.y = y; const e = Bande.etat(y); Bande.couche(e.a);
  if (ici.p == 'accueil' && y < 4 && !calme) { // le maillot se tisse, puis s'ouvre sur la vidéo
    const [, r, , g] = e.b, R = $('.raie.r'), B = $('.raie.b'), w = (100 - g - r) / 2; R.style.cssText = `display:block;left:${g}vw;width:${w + .1}vw`; B.style.cssText = `display:block;left:${g + w}vw;width:${w + .1}vw`; Bande.boite = [0, r, 100, g]; requestAnimationFrame(tour); entree(); await Bande.vers(e.b, e.a, 1000, { i0: e.a }); const o = { duration: 850, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'forwards' }; R.animate([{ transform: 'none' }, { transform: 'translateX(-101%)' }], o); await B.animate([{ transform: 'none' }, { transform: 'translateX(101%)' }], o).finished; R.style.display = B.style.display = 'none'
  } else { requestAnimationFrame(tour); entree() }
  if (!APERCU && !navigator.connection?.saveData) (window.requestIdleCallback || setTimeout)(() => PAGES.forEach(x => x != ici.p && PAGES.includes(ici.p) && charger(ici.l, x).catch(() => 0)))
})();
