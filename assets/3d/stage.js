/* Panggung 3D Rove.
   <div class="journey" data-scenes="logo,kamera,..."> : perjalanan scroll satu layar penuh, model bersambung.
   <div class="journey mini"><div class="tv"><div class="view"> : perjalanan yang sama di layar kecil (About Us).
   <div class="m3d" data-model="kamera">               : satu model yang berputar saat halaman digulir.
   Ubah urutan model di data-scenes; gerak kamera tiap model ada di SHOTS. */
import * as T from './lib/three.js';
import { MODELS, loadImages } from './models.js?v=202701020240';

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, small = Math.min(screen.width, innerWidth) < 760;
const FOV = 26, HALF = Math.tan(FOV * Math.PI / 360), PI = Math.PI;
const V = (x, y, z) => new T.Vector3(x, y, z), clamp = x => Math.min(1, Math.max(0, x));
const ss = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
/* posisi kamera: mengitari titik c dengan sudut az/el pada jarak d */
const at = (t, az, el, d, c) => [t, c.x + Math.sin(az) * Math.cos(el) * d, c.y + Math.sin(el) * d, c.z + Math.cos(az) * Math.cos(el) * d, c.x, c.y, c.z];
const spot = (m, name, z = 0) => { m.updateMatrixWorld(true); return m.getObjectByName(name).localToWorld(V(0, 0, z)); };

/* len: panjang babak (kali tinggi layar). out: cara keluar. keys: jalur kamera. on: animasi model 0..1. env: terang ruangan.
   cap: kapan judul tampil 0..1. Di layar lebar judul di samping model, selain itu di atasnya. */
const SHOTS = {
  logo:    { len: 1.5, out: 'lens', keys: (m, D, C, S) => { const L = spot(m, 'Lensa R', 0.11), D0 = S.free ? Math.max(2.75 / (2 * HALF * 0.9 * S.w / S.h), 1.35 / (2 * HALF * 0.84 * S.free / S.h)) : D; return [at(0, -0.3, 0.08, D0, C), at(0.42, 0.34, 0.06, D * 0.93, C), at(0.74, 0.14, 0.03, D * 0.42, L), at(1, 0, 0, 0.27, L)]; } },
  kamera:  { len: 2.4, cap: t => ss(0.24, 0.4, t), out: 'slide', keys: (m, D, C) => { const L = spot(m, 'Lensa', 1.145); return [at(0, 0, 0, 0.2, L), at(0.22, -0.2, 0.05, D * 0.42, L), at(0.44, -0.72, 0.14, D * 0.86, C), at(0.7, -1.9, 0.2, D * 0.88, C), at(1, -2.85, 0.22, D * 0.92, C)]; }, on: t => ss(0.2, 0.5, t) },
  softbox: { len: 2.1, out: 'white', keys: (m, D, C) => { const L = V(0, 1.749, 0.636); return [at(0, 0.75, 0.05, D, C), at(0.45, -0.4, 0.06, D * 0.9, C), at(0.75, -0.14, -0.12, D * 0.45, L), at(1, 0, -0.28, 0.62, L)]; }, on: t => 1 - ss(0.4, 0.5, t), env: t => 0.16 + 0.46 * ss(0.4, 0.5, t) },
  clapper: { len: 1.4, out: 'cut', keys: (m, D, C) => [at(0, -0.62, 0.22, D * 1.02, C), at(0.55, 0.3, 0.1, D * 0.92, C), at(1, 0, 0.05, D * 0.68, C)], on: t => t < 0.72 ? 0 : 0.35 * ss(0.72, 0.88, t) + 0.25 * clamp((t - 0.9) / 0.07) },
  meja:    { len: 2.5, cap: t => 1 - ss(0.56, 0.68, t), out: 'screen', keys: (m, D, C) => { const S = V(-0.05, 1.185, -0.121); return [at(0, -0.75, 0.34, D, C), at(0.45, 0.22, 0.26, D * 0.86, C), at(0.75, 0.05, 0.08, 1.7, S), at(1, 0, 0, 0.7, S)]; } },
  studio:  { len: 2.7, cap: t => ss(0.6, 0.76, t), out: 'slide', keys: (m, D, C) => [at(0, 0, 0, 0.7, V(2.15, 1.605, -1.871)), [0.2, 2.6, 2.35, 1.1, 1.5, 1.5, -1.8], [0.42, 0.5, 2.7, 4.6, 0, 1.9, -1], at(0.68, 0.18, 0.26, D * 0.82, C), at(1, 0.66, 0.42, D, C)], on: t => 1 - ss(0.5, 0.6, t), env: t => 0.4 + 0.2 * ss(0.5, 0.6, t) },
  boom:    { keys: (m, D, C) => turn(D, C, -0.35, 0.1) },
  kursi:   { keys: (m, D, C) => turn(D, C, -0.42, 0.14) }
};
const turn = (D, C, az, el) => [at(0, az - 1.1, el, D, C), at(0.5, az, el, D, C), at(1, az + 1.1, el, D, C)];
const VEIL = { lens: '#04110c', white: '#fff6e2', screen: '#141416' };

/* Interpolasi Hermite monoton: kamera mengalir melewati titik-titiknya tanpa melenceng */
function sample(k, t, out) {
  let i = 0; while (i < k.length - 2 && t > k[i + 1][0]) i++;
  const p1 = k[i], p2 = k[i + 1], p0 = k[i - 1] || p1, p3 = k[i + 2] || p2, h = p2[0] - p1[0], u = clamp((t - p1[0]) / h), u2 = u * u, u3 = u2 * u;
  for (let n = 1; n < 7; n++) {
    const d1 = (p2[n] - p1[n]) / h, d0 = p0 === p1 ? 0 : (p1[n] - p0[n]) / (p1[0] - p0[0]), d2 = p3 === p2 ? 0 : (p3[n] - p2[n]) / (p3[0] - p2[0]);
    const m1 = d0 * d1 > 0 ? 2 * d0 * d1 / (d0 + d1) * h : 0, m2 = d1 * d2 > 0 ? 2 * d1 * d2 / (d1 + d2) * h : 0;
    out[n - 1] = (2 * u3 - 3 * u2 + 1) * p1[n] + (u3 - 2 * u2 + u) * m1 + (-2 * u3 + 3 * u2) * p2[n] + (u3 - u2) * m2;
  }
  return out;
}
/* studio: ratusan bagian digabung per bahan supaya ringan di HP */
function bake(src) {
  src.userData.tick?.(0, 0); src.updateMatrixWorld(true);
  const by = new Map(), g = new T.Group(); g.userData.tick = (t, on) => src.userData.tick(0, on);
  src.traverse(o => {
    if (o.isPointLight) { const l = o; l.getWorldPosition(l.userData.p = V(0, 0, 0)); by.set(l, 0); return; }
    if (!o.isMesh) return;
    const q = (o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone()).applyMatrix4(o.matrixWorld);
    for (const a in q.attributes) if (!['position', 'normal', 'uv'].includes(a)) q.deleteAttribute(a);
    if (!q.attributes.uv) q.setAttribute('uv', new T.BufferAttribute(new Float32Array(q.attributes.position.count * 2), 2));
    q.clearGroups?.(); by.has(o.material) ? by.get(o.material).push(q) : by.set(o.material, [q]);
  });
  by.forEach((list, k) => { if (k.isPointLight) { k.position.copy(k.userData.p); g.add(k); return; } const m = new T.Mesh(T.mergeGeometries(list), k); m.castShadow = m.receiveShadow = true; g.add(m); });
  return g;
}

class Stage {
  constructor(el, ids, journey) {
    this.el = el; this.journey = journey; this.view = journey ? el.querySelector('.view') : el;
    this.mini = journey && el.classList.contains('mini'); this.pin = this.mini ? this.view.parentElement : this.view; this.bar = el.querySelector('.prog i'); this.up = journey && !this.mini ? 26 : 0;
    const R = this.R = new T.WebGLRenderer({ antialias: true, alpha: !journey, powerPreference: 'high-performance' });
    R.setPixelRatio(Math.min(devicePixelRatio, small ? 1.75 : 2)); R.toneMapping = T.NeutralToneMapping; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap; R.autoClear = false;
    this.view.prepend(R.domElement); this.intro = journey && el.querySelector('.intro');
    if (journey) { R.domElement.setAttribute('role', 'img'); R.domElement.setAttribute('aria-label', 'Animasi 3D: ' + ids.map(i => MODELS.find(m => m.id === i).name).join(', ')); }
    if (journey) this.view.append(this.veil = Object.assign(document.createElement('div'), { className: 'veil' }));
    this.env = new T.PMREMGenerator(R).fromScene(new T.RoomEnvironment(), 0.03).texture;
    this.cam = new T.PerspectiveCamera(FOV, 1, 0.05, 90); this.buf = [];
    let s = 0; this.acts = ids.map((id, i) => { const shot = SHOTS[id], a = { id, i, shot, def: MODELS.find(m => m.id === id), s }; a.len = shot.len || 1; a.cap = el.querySelector(`[data-cap="${id}"]`); a.e = s + a.len; const slide = shot.out === 'slide' && i < ids.length - 1; a.slide = slide; s = a.e - (slide ? 1 : 0); return a; });
    this.total = this.acts.at(-1).e;
    if (journey && !this.mini) el.style.height = `calc(${this.total + 1} * var(--vh3))`;
    this.pos = -1; this.mx = this.my = this.tx = this.ty = 0; this.time = 0;
    this.size(); addEventListener('resize', () => this.size());
    if (!reduce && matchMedia('(pointer:fine)').matches) addEventListener('pointermove', e => { this.tx = e.clientX / innerWidth - 0.5; this.ty = e.clientY / innerHeight - 0.5; });
    if (journey) this.view.addEventListener('click', () => { if (this.now?.id === 'clapper') this.clap = 0.001; });
    new IntersectionObserver(es => { const v = es[0].isIntersecting; if (v && !this.vis) { this.vis = true; this.last = performance.now(); requestAnimationFrame(n => this.loop(n)); } this.vis = v; }, { rootMargin: '15% 0px' }).observe(this.view);
  }
  size() {
    const w = this.view.clientWidth, h = this.view.clientHeight; if (!w || (w === this.w && h === this.h)) return;
    this.w = w; this.h = h; this.step = this.mini ? h * 0.8 : h;
    if (this.mini) { this.free = h * 0.74; const H = this.pin.offsetHeight; this.pin.style.setProperty('--tv', H + 'px'); this.el.style.height = Math.round(this.total * this.step + H) + 'px'; }
    /* ruang kosong untuk logo di antara menu dan judul pembuka */
    if (this.intro) { const free = this.intro.offsetTop - 73; this.free = Math.max(120, free); this.lift = h / 2 - 73 - free / 2; }
    this.R.setSize(w, h, false); this.acts?.forEach(a => a.model && this.path(a));
  }
  build(a) {
    if (a.model) return a;
    const raw = a.def.make(); a.model = a.id === 'studio' ? bake(raw) : raw;
    const src = a.id === 'studio' ? raw : a.model; a.src = src; a.model.userData.tick?.(0, a.shot.on ? a.shot.on(0) : 0);
    const b = new T.Box3().setFromObject(a.model), s = a.ball = b.getBoundingSphere(new T.Sphere()), r = s.radius, sc = a.scene = new T.Scene();
    sc.environment = this.env; sc.environmentIntensity = 0.62; sc.add(a.model);
    const key = a.key = new T.DirectionalLight(0xfff6ea, 1.75), rim = new T.DirectionalLight(0xffffff, 1.3); a.rim = rim;
    key.position.copy(s.center).add(V(1.1, 2.2, 1.7).multiplyScalar(r)); rim.position.copy(s.center).add(V(-1.8, 1.1, -1.6).multiplyScalar(r)); key.target.position.copy(s.center); rim.target.position.copy(s.center);
    key.castShadow = true; key.shadow.mapSize.setScalar(small ? 1024 : 2048); key.shadow.radius = 5; key.shadow.bias = -0.0004; key.shadow.normalBias = 0.012;
    Object.assign(key.shadow.camera, { left: -r * 1.3, right: r * 1.3, top: r * 1.3, bottom: -r * 1.3, near: r * 0.5, far: r * 6 }); sc.add(key, key.target, rim, rim.target);
    if (a.id === 'studio') { key.shadow.autoUpdate = false; key.shadow.needsUpdate = true; }
    const night = a.def.ground === '#0B0B0C', f = new T.Mesh(new T.PlaneGeometry(60, 60).rotateX(-PI / 2), new T.ShadowMaterial({ opacity: night ? 0.6 : 0.26 })); f.receiveShadow = true; sc.add(f);
    a.ground = new T.Color(a.def.ground); this.path(a); this.R.compile(sc, this.cam); return a;
  }
  path(a) { const asp = this.w / this.h; let D = a.ball.radius / (HALF * Math.min(asp, 1) * (this.journey ? (asp < 1 ? 1.02 : 0.92) : 0.9)) / Math.min(a.def.fit, 1.05); a.beside = asp > (a.id === 'kamera' ? 1.1 : 1.4); a.cap?.classList.toggle('side', a.beside); if (this.journey && a.cap && !a.beside && (asp > 1 || this.mini)) D *= 1.15; a.keys = a.shot.keys && (this.journey || a.shot.len === undefined) ? a.shot.keys(a.src, D, a.ball.center, this) : turn(D, a.ball.center, a.def.view[0], a.def.view[1]); }
  draw(a, t, shift, y0, y1) {
    this.build(a); const { R, cam, w, h } = this, k = sample(a.keys, t, this.buf), on = a.shot.on && this.journey ? a.shot.on(t) : 0;
    let o = on; if (a.id === 'clapper' && this.clap && !on) o = this.clap;
    a.model.userData.tick?.(reduce || a.id === 'kamera' && this.journey ? 0 : this.time, o);
    const e = a.shot.env && this.journey ? a.shot.env(t) : 0.62; a.scene.environmentIntensity = e; a.key.intensity = 1.75 * e / 0.62; a.rim.intensity = a.id === 'softbox' ? 0.9 : 1.3 * e / 0.62;
    cam.position.set(k[0], k[1], k[2]); const tg = V(k[3], k[4], k[5]); cam.lookAt(tg);
    const d = cam.position.distanceTo(tg); cam.translateX(this.mx * d * 0.16); cam.translateY(-this.my * d * 0.1); cam.lookAt(tg);
    /* judul dan ruangnya: model digeser menjauh dari tulisan */
    let dx = 0, dy = 0;
    if (a.cap) { const c = a.shot.cap(t); if (a.beside) dx = c * w * 0.18; else dy = c * h * (this.mini ? 0.1 : 0.075); const o = ss(0.6, 1, c); a.cap.style.opacity = o; a.cap.style.visibility = o < 0.02 ? 'hidden' : 'visible'; a.cap.style.transform = `translateY(${(1 - c) * 28 - shift}px)`; }
    cam.aspect = w / h; cam.near = Math.min(0.4, Math.max(0.03, d * 0.05)); cam.setViewOffset(w, h, -dx, shift - dy + (a.id === 'logo' && this.lift ? this.lift * (1 - ss(0.03, 0.4, t)) - 26 * ss(0.03, 0.4, t) * Math.min(1, d) : -this.up * Math.min(1, d)), w, h);
    if (this.journey) { R.setScissorTest(true); R.setScissor(0, h - y1, w, y1 - y0); R.setClearColor(a.ground, 1); } else R.setClearColor(0, 0);
    R.setViewport(0, 0, w, h); R.clear(); R.render(a.scene, cam);
  }
  loop(now) {
    if (!this.vis) return; requestAnimationFrame(n => this.loop(n));
    const dt = Math.min(0.05, (now - this.last) / 1000); this.last = now; this.time += dt;
    const box = this.el.getBoundingClientRect(), goal = this.journey ? Math.min(this.total - 1e-4, Math.max(0, (this.mini ? this.pin.getBoundingClientRect().top - box.top : -box.top) / this.step)) : clamp((innerHeight - box.top) / (innerHeight + box.height));
    this.pos = this.pos < 0 || reduce ? goal : this.pos + (goal - this.pos) * (1 - Math.exp(-dt * 9));
    this.mx += (this.tx - this.mx) * 0.06; this.my += (this.ty - this.my) * 0.06; if (this.clap) { this.clap += dt * 1.2; if (this.clap >= 1) this.clap = 0; }
    if (this.bar) this.bar.style.transform = `scaleX(${this.pos / this.total})`;
    const h = this.h, p = this.pos; for (const x of this.acts) if (x.cap) x.cap.style.visibility = 'hidden'; if (!this.journey) return this.draw(this.acts[0], p, 0, 0, h);
    if (this.intro) { const o = 1 - ss(0.04, 0.3, p); this.intro.style.opacity = o; this.intro.style.visibility = o < 0.02 ? 'hidden' : ''; }
    const a = this.acts.find(q => p < q.e), n = this.acts[a.i + 1], q = a.slide ? clamp(p - (a.e - 1)) : 0, cut = Math.round(h * (1 - q)); this.now = q > 0.5 ? n : a;
    if (cut > 0) this.draw(a, (p - a.s) / a.len, q * h, 0, cut);
    if (q > 0) this.draw(n, (p - n.s) / n.len, -(1 - q) * h, cut, h);
    /* tirai tipis di titik sambungan */
    let v = 0; for (const x of this.acts) if (VEIL[x.shot.out] && x.i < this.acts.length - 1) { const z = 1 - clamp(Math.abs(p - x.e) / 0.09); if (z > 0) { v = z; this.veil.style.background = VEIL[x.shot.out]; } } this.veil.style.opacity = v * 0.8;
  }
  async warm() { for (const a of this.acts) { if (!a.model) { await new Promise(r => setTimeout(r, 60)); this.build(a); } } }
}

const spots = [...document.querySelectorAll('.journey,.m3d')];
try {
  await Promise.all([loadImages(), ...['800', '700', '600'].map(w => document.fonts.load(w + ' 40px Poppins').catch(() => 0))]);
  const all = spots.map(el => { const j = el.classList.contains('journey'), s = new Stage(el, (el.dataset.scenes || el.dataset.model).split(','), j); s.build(s.acts[0]); el.classList.add('ready'); return s; });
  window.rove3d = all; document.documentElement.classList.add('is3d');
  for (const s of all) await s.warm();
  document.documentElement.classList.add('warm3d');
} catch (e) { console.error(e); document.documentElement.classList.add('no3d'); }
