// ======================================================== le défilement
// Une image à la fois. Le défilement dit où l'on est ; la scène y va en UN SEUL changement, à sa vitesse, même si l'on a sauté plusieurs étapes.
// Tant que ça file, l'image tient. Dès que ça ralentit, elle passe directement à la bonne.
const VITE = 1, PATIENCE = 1300; // au-delà d'un écran par seconde on attend, mais jamais plus longtemps que PATIENCE
const Plans = {
  Z: [], z: null, v: 0, av: null,
  mesurer() { // d : durée d'un changement ; lire : temps de lecture garanti ensuite ; M : la partie de la scène où ça bouge vraiment ; prem : la première étape vient plus tôt
    const vieux = Object.fromEntries(this.Z.map(z => [z.nom, z])), L = []; this.Z = []; this.z = null; if (calme) return; const H = innerHeight, suite = (N, f) => Array.from({ length: N }, (_, i) => f(i)), T = {
      ouv: { M: [[0, .42], [.6, .84]], d: 1500, lire: 200, prem: .12 }, manif: { M: [[0, .15], [.24, .35], [.44, .55], [.64, .8], [.84, 1]], d: 1300, lire: 500, prem: .35 },
      villes: { M: [[.1, .3], [.44, .56], [.72, .84]], d: 1500, lire: 1100 }, coupes: { M: [[.2, .26], [.45, .51], [.7, .76]], d: 1300, lire: 900 }
    }, n = (E.pas || []).length - 1;
    if (n > 0) { const a = .07, k = (1 - a) / n; T.savoirs = { M: suite(n, i => [i * k + a, (i + 1) * k]), d: 1400, lire: 1200 } }
    if (S.tunnel) { const N = E.fig.length, r = i => Math.min(1, (i + .66) / (N - .4)); T.tunnel = { M: suite(N, i => [i ? r(i - 1) : 0, r(i)]), d: 1300, lire: 800, prem: .15, doux: 1 } }
    for (const [c, F, d] of [['quai', E.fac, 1150], ['escalier', E.marches, 1250]]) if (S[c]) { const N = F.length - 1; T[c] = { M: suite(N, i => [i / N, (i + 1) / N]), d, lire: 600, doux: 1 } }
    for (const [nom, o] of Object.entries(T)) { const s = S[nom]; if (!s) continue; const h = s.h - H, M = o.M.map(m => m.map(p => s.t + p * h)); if (h > H * .5) L.push({ ...o, nom, t: s.t, f: s.t + h, M, R: [s.t, ...M.slice(1).map((m, i) => (M[i][1] + m[0]) / 2), s.t + h] }) }
    if (S.mur) { const R = Table.pas.map((p, k) => Table.arret(k)); L.push({ nom: 'mur', t: S.mur.t, f: S.mur.t + S.mur.h - H, M: R.slice(1).map((y, i) => [R[i], y]), R, d: 1650, lire: 600 }) }
    this.Z = L.map(o => { const n = o.M.length, h = o.f - o.t, p = o.prem || .75, u = h / (n - 1 + p + .95), a = vieux[o.nom]; return { ...o, n, S: o.nom == 'mur' ? o.R.slice(1).map((y, i) => (y + o.R[i]) / 2) : o.M.map((_, k) => o.t + u * (p + k)), i: Math.min(n, a?.i || 0), j: Math.min(n, a?.i || 0), q: 0, fin: -1e9, att: 0, camera: 'ouv escalier'.includes(o.nom), finir: 'ouv manif'.includes(o.nom) } })
  },
  ou(z, y) { const m = z.i == z.j ? innerHeight * .05 : 0; return z.S.reduce((n, s, k) => n + (y > s + (k < z.i ? -m : m) ? 1 : 0), 0) },
  placer(y) { this.av = y; this.v = 0; for (const z of this.Z) { z.i = z.j = z.nom == 'mur' ? z.R.reduce((m, r, i) => Math.abs(r - y) < Math.abs(z.R[m] - y) ? i : m, 0) : y <= z.t ? 0 : y >= z.f ? z.n : this.ou(z, y); z.q = 0; z.fin = -1e9; z.att = 0 } },
  image(y, t, dt) {
    const H = innerHeight; this.v = mix(this.v, Math.abs(y - (this.av ?? y)) / dt * 1000 / H, 1 - Math.exp(-dt / 140)); this.av = y; this.z = this.Z.find(z => y > z.t && y < z.f) || null;
    for (const z of this.Z) {
      const ici = z == this.z; if (!ici && z.i == z.j && (y < z.t - H || y > z.f + H)) { z.i = z.j = y < z.t ? 0 : z.n; z.fin = -1e9; continue }
      const k = ici ? this.ou(z, y) : z.j;
      if (z.i != z.j) { z.q += dt / z.duree * (ici && k == z.i ? -1 : 1); if (z.q >= 1) { z.i = z.j; z.q = 0; z.fin = t; z.att = 0 } else if (z.q <= 0) { z.j = z.i; z.q = 0; z.fin = t } }
      else if (ici && k != z.i) { if (!z.att) z.att = t; if (!Bande.ech && t - z.fin > z.lire && (this.v < VITE || t - z.att > PATIENCE)) { z.j = k; z.q = .0001; z.duree = z.d * (z.camera ? 1 + .22 * (Math.abs(k - z.i) - 1) : 1) } }
      else if (z.finir && !ici && z.i != z.n && y >= z.f) { z.j = z.n; z.q = .0001; z.duree = z.d } // un texte qu'on quitte trop vite finit de s'écrire
      else z.att = 0
    }
  },
  garder(y, img) { // une scène qu'on quitte en route emporte sa photo : elle reste avec son mot jusqu'à la sortie
    for (const o of this.Z) { if (o == this.z || o.finir || o.nom == 'mur') continue; const bas = y >= o.f && y < o.f + innerHeight * 1.1 && o.j != o.n, haut = y <= o.t && y > o.t - innerHeight * 1.1 && o.j; if ((bas || haut) && img == Bande.figer(Bande.etat(o.R[bas ? o.n : 0])).a) return Bande.figer(Bande.etat(o.R[o.j])).a } return img
  },
  de(nom) { return this.Z.find(z => z.nom == nom) },
  // la hauteur que montre une scène, et le saut en cours s'il enjambe des étapes
  hauteur(nom, y) { const z = this.de(nom); if (!z) return y; if (z.i == z.j) return z.R[z.i]; const a = Math.min(z.i, z.j), b = Math.max(z.i, z.j), Q = z.i < z.j ? z.q : 1 - z.q; if (b - a == 1) return mix(z.M[a][0], z.M[a][1], z.doux ? doux(Q) : Q); return z.camera ? mix(z.R[a], z.R[b], doux(Q)) : z.R[Q < .5 ? a : b] },
  saut(nom) { const z = this.de(nom); if (!z || Math.abs(z.i - z.j) < 2 || z.camera) return null; return { a: Math.min(z.i, z.j), b: Math.max(z.i, z.j), q: doux(z.i < z.j ? z.q : 1 - z.q), ya: z.R[Math.min(z.i, z.j)], yb: z.R[Math.max(z.i, z.j)] } },
  bande(z) { const s = this.saut(z.nom); if (!s) return z.i == z.j ? Bande.figer(Bande.etat(z.R[z.i])) : Bande.etat(this.hauteur(z.nom)); const A = Bande.figer(Bande.etat(s.ya)), B = Bande.figer(Bande.etat(s.yb)); return { b: A.b.map((v, j) => mix(v, B.b[j], s.q)), a: A.a, z: B.a == A.a ? null : B.a, p: s.q, v: mix(A.v, B.v, s.q), f: A.f, g: B.f, q: s.q } }
};

// La fenêtre suit la page ; l'image dedans, elle, ne change que lorsqu'on ralentit, et une seule à la fois.
Object.assign(Bande, {
  im: null, ech: null, paire: null, src: null, rac: null, dep: 0,
  figer(e) { const n = e.z && e.p > .5, f = e.q > .5 ? e.g : e.f; return { ...e, a: n ? e.z : e.a, z: null, p: 0, f, g: f, q: 0 } },
  parPlans(y, t, dt) {
    const z = Plans.z; let e = z ? Plans.bande(z) : this.etat(y); const paire = z && e.z ? { lo: e.a, hi: e.z, bas: z.i < z.j, q: z.i < z.j ? e.p : 1 - e.p } : null; if (!paire) { const a = e.z && e.p > .5 ? e.z : e.a; e = { ...e, a: z ? a : Plans.garder(y, a), z: null, p: 0 } }
    const src = z ? z.nom : '-'; if (src != this.src) { if (this.src !== null || this.im) { if (Math.max(...e.b.map((v, j) => Math.abs(v - this.boite[j]))) > .8) this.rac = { b: [...this.boite], f: this.forme || 'rect', v: +this.voile.style.opacity || 0, t0: t } } this.src = src }
    if (this.rac) { const p = (t - this.rac.t0) / 800; if (p >= 1) this.rac = null; else { const q = doux(p), r = this.rac; e = { ...e, b: e.b.map((v, j) => mix(r.b[j], v, q)), v: mix(r.v, e.v, q), f: r.f, g: e.q > .5 ? e.g : e.f, q } } }
    const vide = 100 - e.b[1] - e.b[3] <= .05 || 100 - e.b[0] - e.b[2] <= .05;
    if (this.paire && !paire) { const P = this.paire, de = P.bas ? P.lo : P.hi, a = P.bas ? P.hi : P.lo; if (P.q > .96) this.im = a; else if (P.q < .04) this.im = de; else this.ech = { de, a, bas: P.bas, p: P.q, net: true }; this.paire = null }
    if (this.im === null || vide) { this.im = paire ? (paire.q > .5 == paire.bas ? paire.hi : paire.lo) : e.a; this.ech = null }
    if (this.ech) { this.ech.p += dt / 880; if (this.ech.p >= 1) { this.im = this.ech.a; this.ech = null } }
    if (!this.ech && paire && (paire.bas ? paire.lo : paire.hi) == this.im) { this.paire = paire; return e }
    if (!this.ech && !paire && e.a != this.im) { if (!this.dep) this.dep = t; const c = this.couche(e.a).el, pret = c.tagName != 'IMG' || c.complete; if ((Plans.v < VITE || t - this.dep > PATIENCE) && (pret || t - this.dep > 2500)) { this.ech = { de: this.im, a: e.a, bas: y >= (this.yav ?? y), p: 0 }; this.dep = 0 } } else this.dep = 0;
    if (Math.abs(y - (this.yav ?? 0)) > .5) this.yav = y;
    if (this.ech) { const x = this.ech, p = x.net ? x.p : doux(x.p); return { ...e, a: x.bas ? x.de : x.a, z: x.bas ? x.a : x.de, p: x.bas ? p : 1 - p } } return { ...e, a: this.im, z: null, p: 0 }
  }
});

// Le doigt : la page le suit exactement. Quand il lâche, l'élan part à sa vitesse mais se pose au bout d'un écran environ, au lieu de filer.
const Doigt = {
  g: null, elan: null,
  libre(e) { return calme || occupe || e.touches.length != 1 || !$('#vue')?.hidden || $('#nav')?.classList.contains('ouvert') || e.target.closest?.('#plan,.t-place') },
  debut(e) { const T = e.touches[0]; this.stop = !!this.elan && Math.abs(this.elan.reste) > 12; this.elan = null; this.g = this.libre(e) ? null : { x: T.clientX, y: T.clientY, y0: scrollY, L: [[e.timeStamp, T.clientY]], pris: false } },
  bouge(e) { const g = this.g; if (!g) return; const T = e.touches[0], dx = T.clientX - g.x, dy = T.clientY - g.y; if (e.touches.length > 1 || !e.cancelable && !g.pris) { this.g = null; return } if (!g.pris) { if (Math.abs(dx) > Math.abs(dy) || dy > 0 && scrollY <= 0) { this.g = null; return } g.pris = true } e.preventDefault(); g.L.push([e.timeStamp, T.clientY]); while (g.L.length > 2 && e.timeStamp - g.L[0][0] > 90) g.L.shift(); scrollTo(0, g.y0 - dy) },
  fin(e) { const g = this.g; this.g = null; if (this.stop && !g?.pris && e.cancelable) e.preventDefault(); if (!g?.pris || e.type == 'touchcancel') return; const [a, b] = [g.L[0], g.L.at(-1)], v = -(b[1] - a[1]) / Math.max(8, b[0] - a[0]); if (e.timeStamp - b[0] > 70 || Math.abs(v) < .06) return; const max = innerHeight * (Plans.z ? .92 : 1.32), D = Math.sign(v) * max * (1 - Math.exp(-Math.abs(v) * 500 / max)); this.elan = { y0: scrollY, D, T: borne(Math.abs(D / v), 230, 500), t0: null, reste: D, dit: scrollY } },
  image(t) { const E = this.elan; if (!E) return; if (occupe || Math.abs(scrollY - E.dit) > 3) { this.elan = null; return } E.t0 ??= t; const k = Math.exp(-(t - E.t0) / E.T); E.reste = E.D * k; scrollTo(0, E.y0 + E.D - E.reste); E.dit = scrollY; if (Math.abs(E.reste) < .5) this.elan = null }
};
addEventListener('touchstart', e => Doigt.debut(e), { passive: true }); addEventListener('touchmove', e => Doigt.bouge(e), { passive: false }); for (const x of ['touchend', 'touchcancel']) addEventListener(x, e => Doigt.fin(e), { passive: false });
