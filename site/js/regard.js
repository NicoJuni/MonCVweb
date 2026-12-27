// Le regard : la page défile librement, rien ici ne touche à la molette, au trackpad ou au doigt.
// Dans les scènes où de grandes images se succèdent, l'image affichée suit le défilement tant que l'œil peut suivre.
// Au-delà, elle ne va pas plus vite : elle passe en un seul mouvement à l'image où l'on est arrivé, sans rejouer celles du milieu.
const Regard = {
  E: {},
  // v : images par seconde au plus ; d : durée d'un passage direct ; repos : temps où l'image reste posée avant un passage direct (en ms)
  R: { savoirs: { v: 1.5, d: 850, repos: 260 }, tunnel: { v: 1.8, d: 800, repos: 200 }, quai: { v: 1.8, d: 750, repos: 200 }, escalier: { v: 1.7, d: 850, repos: 120 }, mur: { v: 1.3, d: 950, repos: 160 } },
  // chaque image ralentit quand elle est en place, et repart ; k = ce qu'il lui reste de mouvement à ce moment-là
  palier(x, k) { if (x < 0) return x; const i = Math.floor(x + 1e-6), f = x - i, g = borne((f - .22) / .56); return i + k * f + (1 - k) * g * g * (3 - 2 * g) },
  // où en est le défilement dans la scène, compté en images
  cible(nom, s, y) {
    const p = av(s, y); if (nom == 'mur') return Table.ou(y); if (nom == 'tunnel') return this.palier(p * (E.fig.length - .4) - .6, .25); if (nom == 'quai') return this.palier(p * (E.fac.length - 1), .3); if (nom == 'escalier') return this.palier(p * (E.marches.length - 1), .6);
    const n = E.pas.length - 1, a = .07, k = (1 - a) / n, i = Math.min(n, Math.floor(p / k + 1e-6)), q = i >= n ? 0 : doux(borne((p - i * k - a) / (k - a))); return calme ? Math.round(i + q) : i + q
  },
  oublier(nom) { if (nom) delete this.E[nom]; else this.E = {} },
  image(y, t) { for (const nom in this.R) { const s = S[nom]; if (vu(s, y)) this.suivre(nom, s, this.cible(nom, s, y), y, t); else if (this.E[nom]) { const e = this.E[nom]; if (nom == 'savoirs' && s && (e.saut || e.part)) this.suivre(nom, s, this.cible(nom, s, y), y, t); else delete this.E[nom] } } },
  loin(s, y) { const m = innerHeight * .15; return y < s.t - m ? -1 : y > s.t + s.h - innerHeight + m ? 1 : 0 }, // la scène est-elle en train de partir ? vers le haut, vers le bas
  suivre(nom, s, U, y, t) {
    const R = this.R[nom], H = innerHeight; let e = this.E[nom]; if (!e || calme || Math.abs(y - e.y) > H * 1.2) { this.E[nom] = { u: U, v: 0, saut: null, t, y, bouge: t }; return }
    const dt = Math.min(50, Math.max(0, t - e.t)); e.t = t; e.y = y; if (!dt) return;
    if (e.saut) { const x = e.saut, m = .5 - .5 * Math.cos(Math.PI * borne(x.p += dt / x.d * (this.loin(s, y) ? 2 : 1))); x.q = mix(x.q0, x.q1, m); e.u = mix(x.u, x.b, m); if (x.p >= 1) { e.u = x.b; e.v = 0; e.saut = null; e.bouge = t } return }
    const ecart = U - e.u, a = Math.round(e.u), reste = Math.abs(e.u - a), pose = a >= 0 && reste < (nom == 'escalier' ? .2 : .02); let but = U; if (!pose || Math.abs(e.v) > .15) e.bouge = t;
    if (this.loin(s, y)) { if (Math.abs(ecart) >= 1) but = Math.max(0, a) } // on est déjà parti : l'image reste avec sa scène
    else if (Math.abs(ecart) > 1.5) {
      const b = Math.max(0, Math.round(U)), n = Math.abs(b - a); if (!pose) but = a >= 0 && reste < .2 ? a : ecart > 0 ? Math.ceil(e.u) : Math.floor(e.u); else if (n < 2) but = b;
      else if (t - e.bouge < R.repos) but = e.u; else { const haut = b > a; e.saut = { b, u: e.u, lo: Math.min(a, b), hi: Math.max(a, b), q0: haut ? e.u - a : 1 + e.u - a, q1: haut ? 1 : 0, q: haut ? e.u - a : 1 + e.u - a, p: 0, d: R.d * (1 + .06 * Math.min(5, n - 2)) }; return }
    }
    // un ressort sans rebond, à vitesse plafonnée : il part et s'arrête en douceur, à l'identique sur un écran 60 ou 120 Hz
    const T = .1, h = dt / 1000, w = 2 / T, x = w * h, f = 1 / (1 + x + .48 * x * x + .235 * x * x * x), c = borne(e.u - but, -R.v * T, R.v * T), g = e.u - c, z = (e.v + w * c) * h; e.v = (e.v - w * z) * f; let u = g + (c + z) * f; if ((but - e.u > 0) == (u > but)) { u = but; e.v = 0 } e.u = u
  },
  // la distance entre l'image j et le regard ; pendant un passage direct, les images du milieu n'existent pas
  d(nom, j) { const { u, saut: x } = this.E[nom]; if (!x) return u - j; return j <= x.lo ? x.q + x.lo - j : j >= x.hi ? x.q - 1 + x.hi - j : 9 },
  u(nom, defaut) { return this.E[nom] ? this.E[nom].u : defaut },
  // les photos des compétences sont dans la bande : elles avancent avec leurs mots, et partent avec eux
  bande(o, y, t) {
    const e = this.E.savoirs, s = S.savoirs; if (!e || !s || calme) return o; const L = Bande.arrets.filter(a => a.s == s.el); if (!L.length) return o;
    const P = i => L[Math.min(L.length - 1, i * 2)], x = e.saut, i = Math.max(0, Math.floor(e.u + 1e-4)), q = x ? borne(x.q) : Math.max(0, e.u - i), A = P(x ? x.lo : i), Z = P(x ? x.hi : i + 1), cote = this.loin(s, y), dt = Math.min(50, t - (e.tb || t)), mi = q > .001 && q < .999, r = q >= .999 ? Z : A; e.tb = t; e.part = mi && cote > 0;
    if (cote <= 0 || mi) { e.p = 0; e.retard = cote > 0; if (!mi && r == P(y > s.t ? 1e3 : 0)) return o; return { ...o, a: mi ? A.i : r.i, z: mi ? Z.i : null, p: mi ? q : 0, v: y < s.t || cote ? o.v : mix(A.v, Z.v, q) } }
    if (r.i == P(1e3).i && !e.retard) return o; const but = o.a == P(1e3).i ? o.p : 1, z = o.a == P(1e3).i ? o.z : o.a; // partie avant la fin : sa photo laisse la place à celle de la section suivante
    e.p = mix(e.p || 0, but, 1 - Math.exp(-dt / 110)); e.part = Math.abs(but - e.p) > .004; if (!e.part) e.retard = false; return { ...o, a: r.i, z, p: z ? e.p : 0 }
  }
};
