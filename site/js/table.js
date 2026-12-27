// La table des inspirations : les images arrivent en pile, le défilement les range par famille,
// puis la caméra passe de l'une à l'autre. On peut attraper une image et la lancer, ou tirer le fond pour se promener.
// Rien n'est placé à la main : une image ajoutée dans les textes trouve sa place toute seule.
const Table = {
  S: null, L: [], F: [], pas: [], cam: { x: 0, y: 0, z: 1 }, off: { x: 0, y: 0, vx: 0, vy: 0 }, penche: { x: 0, y: 0, cx: 0, cy: 0 }, foyer: -1, vise: -1, ordre: 40, t0: -1e9, ouvrir() { },

  init(sec) {
    const el = this.el = $('.colle', sec); this.sec = sec; this.S = null; this.vol = null; this.foyer = this.vise = -1; Object.assign(this.off, { x: 0, y: 0, vx: 0, vy: 0, tenu: false });
    this.F = $$('.m-mot', el).map((m, i) => ({ m, i, c: m.dataset.couleur, phrase: $(`.m-phrase[data-fam="${m.dataset.fam}"]`, el), L: [] })); const parNom = Object.fromEntries(this.F.map(f => [f.m.dataset.fam, f])); this.intro = $('.m-intro', el);
    this.L = $$('button', el).map((b, i) => { const f = parNom[b.dataset.fam], o = { b, i, f, r: +b.dataset.r, c: b.dataset.couleur, h1: Math.sin(i * 12.9898) * 43758.5453 % 1, h2: Math.sin(i * 78.233 + 1) * 12543.123 % 1, dx: 0, dy: 0, sx: 0, sy: 0, vx: 0, vy: 0, dr: 0, vr: 0 }; f.L.push(o); b.style.zIndex = i + 1; if (!o.c) { const im = $('img', b), lire = () => o.c = dominante(im); im.complete && im.naturalWidth ? lire() : im.addEventListener('load', lire) } return o });
    this.pas = [{ d: .9 }, { d: 1 }, ...this.F.flatMap(f => [{ f, d: 1.2 }, ...f.L.map(o => ({ f, o, d: .85 }))])]; let c = 0; this.pas.forEach((p, i) => { if (i) c += (this.pas[i - 1].d + p.d) / 2; p.c = c }); this.long = c; sec.style.height = `calc(100vh + ${Math.round(c * 64)}vh)`;
    if (!petit()) addEventListener('load', () => this.affiner(), { once: true }), document.readyState == 'complete' && this.affiner(); let g = null, bouge = false;
    el.addEventListener('pointerdown', e => { if (e.button || e.target.closest('a')) return; const b = e.target.closest('button'); g = { id: e.pointerId, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, t: performance.now(), o: b ? this.L[b.dataset.i] : null }; bouge = false });
    el.addEventListener('pointermove', e => {
      if (e.pointerType == 'mouse') { this.penche.cx = e.clientX / innerWidth - .5; this.penche.cy = e.clientY / innerHeight - .5 }
      if (!g || e.pointerId != g.id) return; if (!bouge && Math.hypot(e.clientX - g.x0, e.clientY - g.y0) < 7) return;
      if (!bouge && e.pointerType == 'touch' && Math.abs(e.clientY - g.y0) > Math.abs(e.clientX - g.x0)) { g = null; return } // un doigt qui monte ou descend fait défiler, il n'attrape rien
      if (!bouge) { bouge = true; el.setPointerCapture(e.pointerId); el.classList.add('prise'); if (g.o) g.o.z = ++this.ordre; g.x = e.clientX; g.y = e.clientY; g.t = performance.now(); return }
      const t = performance.now(), dt = Math.max(4, t - g.t), z = this.cam.z, mx = (e.clientX - g.x) / z, my = (e.clientY - g.y) / z; g.x = e.clientX; g.y = e.clientY; g.t = t;
      const o = g.o || this.off, k = g.o ? 1 : -1; o.tenu = true; if (g.o) { o.dx += mx; o.dy += my; o.dr += borne(mx * z * .06, -2, 2) } else { o.x -= mx; o.y -= my } o.vx = mix(o.vx, k * mx / dt, .4); o.vy = mix(o.vy, k * my / dt, .4)
    });
    const fin = e => { if (!g) return; const annule = e.type == 'pointercancel'; const o = g.o || this.off; o.tenu = false; if (annule || performance.now() - g.t > 90) o.vx = o.vy = 0; if (g.o) g.o.vr = borne(g.o.vx * 2.4, -4, 4); g = null; el.classList.remove('prise') };
    el.addEventListener('pointerup', fin); el.addEventListener('pointercancel', fin);
    el.addEventListener('click', e => { const b = e.target.closest('button'); if (bouge) { bouge = false; return } if (!b) return; const i = +b.dataset.i; i == this.foyer && this.net > .8 ? this.ouvrir(i, b) : this.voler(i) });
    el.addEventListener('focusin', e => { const b = e.target.closest('button'); if (b && b.matches(':focus-visible') && +b.dataset.i != this.foyer) this.voler(+b.dataset.i) });
    el.addEventListener('scroll', () => { el.scrollLeft = el.scrollTop = 0 })
  },

  async affiner() { for (const o of this.L) { const im = $('img', o.b), g = im.dataset.grande; if (!g || im.src.endsWith(g)) continue; const n = new Image; n.src = g; try { await n.decode() } catch { continue } if (!im.isConnected) return; im.src = g } }, // les petites d'abord, puis les grandes

  mesurer(s) {
    this.S = s; const W = this.W = innerWidth, hh = 56, H = this.H = this.el.clientHeight - hh, P = this.P = petit(), hb = H * (P ? .8 : .88), lb = W * (P ? .84 : .8); this.cx = W / 2; this.cy = hh + H / 2; this.u = Math.min(W, H);
    this.unite = innerHeight * .64; const lf = W * (P ? .9 : .86), hf = H * (P ? .63 : .67); let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    for (const f of this.F) {
      // le grand mot, puis les images posées dessus
      f.m.style.fontSize = '100px'; const lm = f.m.offsetWidth, n = f.L.length, fs = Math.min(lf / lm * 100, H * (P ? .2 : .3)), larg = lm * fs / 100, cx = (f.i % 2 - .5) * W * (P ? 1.04 : 1.02), cy = ((f.i >> 1) - (Math.ceil(this.F.length / 2) - 1) / 2) * H * (P ? 1.08 : 1.02); f.m.style.fontSize = fs + 'px';
      const haut = cy - H * (P ? .47 : .46), rangs = P ? Math.ceil(n / 2) : Math.ceil(n / 5), parR = Math.ceil(n / rangs), deb = haut + fs * (P ? .62 : .46), dispo = haut + hf + H * (P ? .02 : .05) - deb, hr = dispo / rangs * (rangs > 1 ? 1.1 : 1); f.x = cx - larg / 2; f.y = haut; f.fs = fs; f.cx = cx; f.cy = cy;
      for (let r = 0; r < rangs; r++) {
        const R = f.L.slice(r * parR, (r + 1) * parR); let tot = 0; for (const o of R) { o.h = Math.min(hb, lb / o.r); o.w = o.h * o.r; const h = Math.min(Math.sqrt(hr * hr * .8 * .74 / o.r), hr * .98); o.s = h / o.h; tot += o.w * o.s }
        const max = lf * (P ? .98 : .92), k = Math.min(1, max / tot); let x = cx - max / 2; const vide = (max - tot * k) / R.length;
        R.forEach((o, j) => { o.s *= k; const w = o.w * o.s, h = o.h * o.s; o.x = R.length == 1 ? cx + W * (r % 2 ? .12 : 0) : x + vide / 2 + w / 2; x += w + vide; o.y = deb + r * dispo / rangs + hr / 2 + ((j + r) % 2 ? .035 : -.03) * H * (rangs > 1 ? .4 : 1); o.rot = (((o.i + f.i) % 2) ? 1 : -1) * (2 + Math.abs(o.h1) * 3.4); o.b.style.width = o.w + 'px'; o.b.style.height = o.h + 'px'; x0 = Math.min(x0, o.x - w / 2); x1 = Math.max(x1, o.x + w / 2); y0 = Math.min(y0, o.y - h / 2); y1 = Math.max(y1, o.y + h / 2) })
      }
      x0 = Math.min(x0, f.x); x1 = Math.max(x1, f.x + larg); y0 = Math.min(y0, f.y); y1 = Math.max(y1, f.y + fs)
    }
    this.bords = [x0, y0, x1, y1]; this.large = { x: (x0 + x1) / 2, y: (y0 + y1) / 2, z: Math.min(W * .95 / (x1 - x0), H * .95 / (y1 - y0)) };
    this.pile = P ? { x: 0, y: H * .235, h: H * .4, w: W * .62 } : { x: W * .245, y: H * .01, h: H * .66, w: W * .36 }
  },
  arret(k) { return this.S ? this.S.t + this.pas[k].c * this.unite : 0 },           // la hauteur de page d'une étape
  etape(i) { return this.pas.findIndex(p => p.o && p.o.i == i) },                      // l'étape d'une image
  ou(y) { const d = (y - this.S.t) / this.unite, P = this.pas; let i = 0; while (i < P.length - 2 && P[i + 1].c <= d) i++; return i + borne((d - P[i].c) / (P[i + 1].c - P[i].c)) },
  lieu(k) { const p = this.pas[k]; if (!p || k < 2) return this.large; if (p.o) return { x: p.o.x + p.o.sx, y: p.o.y + p.o.sy, z: 1 / p.o.s }; return { x: p.f.cx, y: p.f.cy, z: 1 } },
  chemin(u) { const n = this.pas.length - 1, i = Math.min(n - 1, Math.floor(u)), q = doux(borne((u - i - .2) / .6)), a = this.lieu(i), b = this.lieu(i + 1), deux = this.pas[i].o && this.pas[i + 1].o, d = Math.min(1, Math.hypot(a.x - b.x, a.y - b.y) / this.u), recul = i > 1 ? 1 - (deux ? .4 : .22) * d * Math.sin(Math.PI * q) : 1; return { x: mix(a.x, b.x, q), y: mix(a.y, b.y, q), z: mix(a.z, b.z, q) * recul } },

  droit(s) { const a = this.lieu(s.a), b = this.lieu(s.b), d = Math.min(1, Math.hypot(a.x - b.x, a.y - b.y) / this.u); return { x: mix(a.x, b.x, s.q), y: mix(a.y, b.y, s.q), z: mix(a.z, b.z, s.q) * (1 - (s.a > 1 ? .5 : 0) * d * Math.sin(Math.PI * s.q)) } }, // d'une image à une autre plus loin : on recule, on passe au-dessus, on se pose
  arriver() { this.t0 = performance.now() + 420; this.off.x = this.off.y = 0; this.vol = null },
  aller(k) { if (!this.S) return; k = borne(k, 0, this.pas.length - 1); const y = this.arret(k), p = this.pas[k]; this.vise = p.o ? p.o.i : -1; this.vol = calme ? null : { de: { ...this.cam }, t0: performance.now(), d: 950 }; Object.assign(this.off, { x: 0, y: 0, vx: 0, vy: 0 }); scrollTo(0, y); Bande.y = y },
  voler(i, court) { if (court && i == this.foyer) return; this.aller(this.etape(i)) },
  teinte() { if (!this.S) return '#ffffff'; if (this.foyer >= 0) return this.L[this.foyer].c || '#ffffff'; const p = this.pas[Math.round(this.pos)]; return p && p.f && !p.o ? p.f.c : p && p.f ? p.f.c : '#ffffff' },

  image(y, t, saut) {
    if (!this.S) return; const dt = Math.min(50, t - (this.t || t)), f = Math.pow(.9955, dt), O = this.off, U = this.u, [x0, y0, x1, y1] = this.bords, W = this.W, H = this.H; this.t = t;
    // l'élan : on lâche, ça glisse, ça s'arrête
    if (!O.tenu) { O.x += O.vx * dt; O.y += O.vy * dt; O.vx *= f; O.vy *= f; if (Math.abs(y - (this.yy ?? y)) > .6) { O.x *= .93; O.y *= .93 } } this.yy = y;
    for (const o of this.L) if (!o.tenu) { o.dx += o.vx * dt; o.dy += o.vy * dt; o.dr += o.vr * dt / 16; o.vx *= f; o.vy *= f; o.vr *= f; const X = o.x + o.dx, Y = o.y + o.dy, m = U * .4; if (X < x0 - m || X > x1 + m) { o.vx *= -.6; o.dx = borne(X, x0 - m, x1 + m) - o.x } if (Y < y0 - m || Y > y1 + m) { o.vy *= -.6; o.dy = borne(Y, y0 - m, y1 + m) - o.y } const k = 1 - Math.pow(.94, dt / 16); o.sx = mix(o.sx, o.dx, k); o.sy = mix(o.sy, o.dy, k); if (Math.abs(o.vr) < .02) o.dr *= Math.pow(.97, dt / 16) }
    const u = this.pos = saut ? mix(saut.a, saut.b, saut.q) : this.ou(y), c = saut ? this.droit(saut) : this.chemin(u), uf = saut ? (saut.q < .5 ? saut.a + saut.q * .9 : saut.b - (1 - saut.q) * .9) : u; if (u > .9) { c.x = borne(c.x + O.x, x0 - U * .3, x1 + U * .3); c.y = borne(c.y + O.y, y0 - U * .3, y1 + U * .3) }
    if (this.vol) { const V = this.vol, p = borne((t - V.t0) / V.d), q = doux(p), l = borne(Math.hypot(c.x - V.de.x, c.y - V.de.y) / U / 1.5); c.x = mix(V.de.x, c.x, q); c.y = mix(V.de.y, c.y, q); c.z = mix(V.de.z, c.z, q) * (1 - .5 * l * Math.sin(Math.PI * q)); if (p >= 1) this.vol = null }
    this.cam = c; const p = this.penche; p.x = mix(p.x, p.cx, .06); p.y = mix(p.y, p.cy, .06);
    const donne = calme ? (u > .5 ? 1 : 0) : borne((u - .08) / .84), n = this.L.length, zoome = borne((c.z - 1.12) / .5), A = this.pile; let F = -1, fm = .34;
    for (const o of this.L) {
      const e = doux(borne(donne * 1.7 - o.i / n * .7)), prof = .6 + (o.i * 7 % 5) * .28; let px = (o.x + o.dx - c.x) * c.z, py = (o.y + o.dy - c.y) * c.z, s = o.s * c.z; const pres = borne(1.25 - Math.hypot(px / (o.w * .5 + 60), py / (o.h * .5 + 60))) * zoome * (e >= 1); if (pres > fm) { fm = pres; F = o.i } const libre = 1 - borne(pres * 1.4);
      if (!calme) { px -= p.x * 40 * prof * (1 - zoome * .5); py -= p.y * 28 * prof * (1 - zoome * .5); px += Math.sin(t / 1900 + o.i * 1.7) * 4 * libre; py += Math.cos(t / 2300 + o.i * 2.3) * 5 * libre }
      let rot = o.rot * libre + o.dr + (calme ? 0 : Math.sin(t / 2700 + o.i) * .8 * libre);
      if (e < 1) { const a = calme ? 1 : sort(borne((t - this.t0 - o.i * 75) / 620)), k = 1 - e, sp = Math.min(A.h / o.h, A.w / o.w) * (1 + (1 - a) * .7), qx = A.x + o.h1 * U * .05 - p.x * 22 * prof + (1 - a) * W * (.5 + o.h2 * .3), qy = A.y + o.h2 * U * .04 - p.y * 16 * prof + (1 - a) * H * (.7 * o.h1 + .3), qr = o.h1 * 13 + (1 - a) * 50 * o.h2; const saut = Math.sin(Math.PI * e); px = mix(qx, px, e); py = mix(qy, py, e) - saut * H * .05; s = mix(sp, s, e) * (1 + saut * .08); rot = mix(qr, rot, e) + saut * 10 * (o.h2 > 0 ? 1 : -1) * k }
      o.b.style.transform = `translate3d(${this.cx + px - o.w / 2}px,${this.cy + py - o.h / 2}px,0) rotate(${rot}deg) scale(${s})`; const zi = pres > .34 && F == o.i ? 150 : o.z || o.i + 1; if (o.zi != zi) o.b.style.zIndex = o.zi = zi
    }
    this.foyer = F; this.net = fm; if (!this.vol) this.vise = F;
    for (const g of this.F) { // les grands mots et leur phrase
      const q = calme ? donne : sort(borne((donne - .42 - g.i * .09) / .34)), k = 2 + this.pas.slice(2).findIndex(p => p.f == g), d = Math.abs(uf - k), v = borne(1.5 - d * 3.4); g.m.style.transform = `translate(${this.cx + (g.x - c.x) * c.z}px,${this.cy + (g.y - c.y) * c.z}px) scale(${c.z})`; g.m.style.clipPath = q >= 1 ? 'none' : `inset(${(1 - q) * 100}% -5% 0 -5%)`; g.m.style.visibility = q > 0 ? 'visible' : 'hidden';
      g.phrase.style.visibility = v > 0 ? 'visible' : 'hidden'; g.phrase.style.opacity = v; g.phrase.style.transform = calme ? 'none' : `translateY(${(1 - v) * 26 * (u > k ? -1 : 1)}px)`
    }
    const v = borne(1 - u * 3.2); this.intro.style.visibility = v > 0 ? 'visible' : 'hidden'; this.intro.style.opacity = v; this.intro.style.transform = calme ? 'none' : `translateX(${-(1 - v) * 6}vw)`
  }
};

// la couleur d'une image ajoutée plus tard : la plus franche parmi celles qu'on y voit le plus
function dominante(im) {
  try {
    const c = document.createElement('canvas'), k = c.getContext('2d', { willReadFrequently: true }), n = 24; c.width = c.height = n; k.drawImage(im, 0, 0, n, n); const d = k.getImageData(0, 0, n, n).data, T = new Map;
    for (let i = 0; i < d.length; i += 4) { const [r, v, b] = [d[i], d[i + 1], d[i + 2]], cle = [r >> 5, v >> 5, b >> 5].join(), s = (Math.max(r, v, b) - Math.min(r, v, b)) / 255, o = T.get(cle) || { n: 0, r: 0, v: 0, b: 0, s: 0 }; o.n++; o.r += r; o.v += v; o.b += b; o.s += s; T.set(cle, o) }
    const m = [...T.values()].sort((a, z) => z.n * (.25 + z.s / z.n) - a.n * (.25 + a.s / a.n))[0]; return '#' + [m.r, m.v, m.b].map(x => Math.round(x / m.n).toString(16).padStart(2, '0')).join('')
  } catch { return '#1f4fd0' }
}
