/* Model 3D Rove Creative.
   Setiap fungsi mengembalikan THREE.Group: lantai di y = 0, menghadap +z, satuan kira-kira meter.
   group.userData.tick(t, on) menjalankan animasi (t detik; on = 0..1 dari tombol aksi). */
import * as T from './lib/three.js';
import { LOGO } from './logo-shape.js';

const PI = Math.PI;
const std = (name, color, roughness, metalness, more) =>
  Object.assign(new T.MeshStandardMaterial({ color, roughness, metalness, ...more }), { name });

export const M = {
  body:   std('Hitam bodi', 0x1b1b1e, 0.42, 0.35),
  panel:  std('Hitam panel', 0x2a2a2f, 0.5, 0.3),
  rubber: std('Karet', 0x111113, 0.92, 0),
  metal:  std('Logam', 0xb4b6bd, 0.26, 1),
  dark:   std('Logam gelap', 0x4a4b52, 0.35, 0.9),
  yellow: std('Kuning Rove', 0xffc814, 0.38, 0, { envMapIntensity: 0.55 }),
  cloth:  std('Kain kuning', 0xffc814, 0.88, 0, { envMapIntensity: 0.6 }),
  white:  std('Putih', 0xe9e6df, 0.7, 0, { envMapIntensity: 0.6 }),
  wall:   std('Dinding', 0x26262a, 0.9, 0),
  floor:  std('Lantai', 0x8f8a82, 0.7, 0, { envMapIntensity: 0.6 }),
  wood:   std('Kayu', 0x9a6233, 0.62, 0),
  leaf:   std('Daun', 0x3f7a4a, 0.7, 0, { side: T.DoubleSide }),
  rec:    std('Lampu REC', 0xff2d20, 0.4, 0, { emissive: 0xff1a0a, emissiveIntensity: 0.55 }),
  glass:  Object.assign(new T.MeshPhysicalMaterial({ color: 0x101a3a, roughness: 0.03, metalness: 0.85, clearcoat: 1, clearcoatRoughness: 0.02, iridescence: 1, iridescenceIOR: 1.7, envMapIntensity: 1.8 }), { name: 'Kaca lensa' })
};

/* ---------- alat bantu ---------- */
const put = (parent, geo, mat, p = [0, 0, 0], r = [0, 0, 0]) => {
  const m = new T.Mesh(geo, mat); m.position.set(...p); m.rotation.set(...r);
  m.castShadow = m.receiveShadow = true; parent.add(m); return m;
};
const grp = (parent, p = [0, 0, 0], r = [0, 0, 0]) => {
  const g = new T.Group(); g.position.set(...p); g.rotation.set(...r); parent.add(g); return g;
};
const box = (w, h, d, r = 0.02) => new T.RoundedBoxGeometry(w, h, d, 4, Math.min(r, w / 2.05, h / 2.05, d / 2.05));
const cy = (r1, r2, h, s = 48, open = false) => new T.CylinderGeometry(r1, r2, h, s, 1, open);
const cz = (rFront, rBack, h, s = 72, open = false) => cy(rFront, rBack, h, s, open).rotateX(PI / 2);
const cx = (r1, r2, h, s = 48) => cy(r1, r2, h, s).rotateZ(-PI / 2);
const tube = (parent, a, b, r1, mat, r2 = r1, s = 20) => {
  const A = new T.Vector3(...a), B = new T.Vector3(...b), d = B.clone().sub(A);
  const m = put(parent, cy(r2, r1, d.length(), s), mat, A.clone().add(B).multiplyScalar(0.5).toArray());
  m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); return m;
};
/* roda bergerigi untuk cincin fokus */
const gear = (r, h, n) => {
  const s = new T.Shape();
  for (let i = 0; i < n; i++) for (const [k, q] of [[0, r], [0.45, r], [0.55, r * 0.955], [0.95, r * 0.955]]) {
    const a = (i + k) / n * PI * 2, x = Math.cos(a) * q, y = Math.sin(a) * q; i || k ? s.lineTo(x, y) : s.moveTo(x, y);
  }
  return new T.ExtrudeGeometry(s, { depth: h, bevelEnabled: false }).translate(0, 0, -h / 2);
};
const canvasTex = (w, h, draw) => {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t;
};
const face = (map, name, glow = 0) => std(name, glow ? 0x000000 : 0xffffff, glow ? 0.25 : 0.7, 0,
  glow ? { emissive: 0xffffff, emissiveMap: map, emissiveIntensity: glow } : { map });

let IMG = {};
export async function loadImages() {
  const get = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
  const [logo, set] = await Promise.all([get(new URL('./img/logo.png', import.meta.url)), get(new URL('./img/hero-poster.webp', import.meta.url))]);
  const c = document.createElement('canvas'); c.width = 961; c.height = 484; const g = c.getContext('2d');
  g.drawImage(logo, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = '#121214'; g.fillRect(0, 0, 961, 484);
  IMG = { logo, logoBlack: c, set };
}

/* ---------- 1. logo ---------- */
function logoMesh(width, depth, mat, only, from = 0) {
  const k = width / (only === 1 ? 262 : 961), parts = [];
  LOGO.filter(q => only === 1 || (from ? q.o[0][1] < -370 : q.o[0][1] > -370)).slice(0, only || 99).forEach(({ o, h }) => {
    const v = a => a.map(([x, y]) => new T.Vector2(x * k, y * k));
    const s = new T.Shape(v(o)); h.forEach(q => s.holes.push(new T.Path(v(q))));
    const b = Math.min(depth * 0.12, 3.2 * k);
    parts.push(new T.ExtrudeGeometry(s, { depth: depth - b * 2, bevelThickness: b, bevelSize: b, bevelOffset: -b, bevelSegments: 4, curveSegments: 1 }).translate(0, 0, b));
  });
  const geo = T.toCreasedNormals(T.mergeGeometries(parts), 0.6), p = geo.attributes.position, nn = geo.attributes.normal;
  /* muka depan dan belakang dibuat benar-benar rata */
  for (let i = 0; i < p.count; i += 3) if (Math.abs(p.getZ(i) - p.getZ(i + 1)) < 1e-6 && Math.abs(p.getZ(i) - p.getZ(i + 2)) < 1e-6) { const z = p.getZ(i) > depth / 2 ? 1 : -1; for (let j = 0; j < 3; j++) nn.setXYZ(i + j, 0, 0, z); }
  const m = new T.Mesh(geo, mat);
  m.castShadow = m.receiveShadow = true; m.name = 'Logo Rove'; return m;
}
export function logo() {
  const g = new T.Group(), W = 2.4, k = W / 961, D = 0.3;
  const l = logoMesh(W, D, M.yellow); l.position.set(-W / 2, 484 * k, -D / 2); g.add(l);
  const l2 = logoMesh(W, D * 0.4, M.yellow, 0, 1); l2.position.set(-W / 2, 484 * k, D * 0.1); g.add(l2);
  /* lubang huruf R adalah lensa kamera */
  const lens = grp(g, [-W / 2 + 124 * k, (484 - 131) * k, 0]); lens.name = 'Lensa R';
  put(lens, cz(80 * k, 80 * k, D * 0.7), M.body, [0, 0, -D * 0.1]);
  for (let i = 0; i < 3; i++) put(lens, new T.TorusGeometry((74 - i * 7) * k, 1.6 * k, 12, 80), i ? M.dark : M.metal, [0, 0, D * (0.27 - i * 0.012)]);
  const R = 95 * k, half = Math.asin(57 / 95);
  put(lens, new T.SphereGeometry(R, 64, 24, 0, PI * 2, 0, half).rotateX(PI / 2), M.glass, [0, 0, D * 0.24 - R * Math.cos(half)]);
  g.userData.tick = t => { lens.rotation.z = Math.sin(t * 0.8) * 0.5; };
  return g;
}

/* ---------- 2. kamera mirrorless (rancangan sendiri, berlambang R Rove) ---------- */
function cameraHead() {
  const g = new T.Group();
  /* bodi: siluet dari atas, menonjol di bagian genggaman (sisi -x) */
  const top = (o, only) => { const s = new T.Shape(), P = (x, z) => [x, -z];
    if (only) { s.moveTo(...P(-0.69 - o, -0.12)); s.lineTo(...P(-0.36, -0.12)); s.lineTo(...P(-0.31 + o, 0.1)); }
    else { s.moveTo(...P(-0.69, -0.2)); s.quadraticCurveTo(...P(-0.69, -0.3), ...P(-0.58, -0.3)); s.lineTo(...P(0.6, -0.3)); s.quadraticCurveTo(...P(0.72, -0.3), ...P(0.72, -0.18)); s.lineTo(...P(0.72, 0)); s.quadraticCurveTo(...P(0.72, 0.13), ...P(0.58, 0.13)); s.lineTo(...P(-0.24, 0.13)); }
    s.bezierCurveTo(...P(-0.32 + o, 0.16), ...P(-0.3 + o, 0.45 + o), ...P(-0.48, 0.47 + o)); s.bezierCurveTo(...P(-0.66, 0.48 + o), ...P(-0.7 - o, 0.3), ...P(-0.69 - o, only ? -0.12 : -0.2)); return s; };
  const slab = (s, h, bev, y) => T.toCreasedNormals(new T.ExtrudeGeometry(s, { depth: h - bev * 2, bevelThickness: bev, bevelSize: bev, bevelOffset: -bev, bevelSegments: 5, curveSegments: 20 }).rotateX(-PI / 2).translate(0, y + bev, 0), 0.7);
  put(g, slab(top(0), 0.86, 0.035, -0.45), M.body);
  put(g, slab(top(0.018, true), 0.6, 0.02, -0.38), M.rubber);
  put(g, box(0.72, 0.5, 0.03, 0.012), M.rubber, [0.33, -0.13, 0.13]);
  put(g, box(0.5, 0.03, 0.3, 0.012), M.dark, [0, -0.455, 0]);
  /* rumah jendela bidik */
  const hump = new T.Shape([[-0.31, 0], [0.31, 0], [0.2, 0.25], [-0.2, 0.25]].map(p => new T.Vector2(...p)));
  put(g, new T.ExtrudeGeometry(hump, { depth: 0.4, bevelThickness: 0.03, bevelSize: 0.03, bevelOffset: -0.02, bevelSegments: 5 }), M.body, [0.12, 0.38, -0.29]);
  const r = logoMesh(0.115, 0.02, M.yellow, 1); r.position.set(0.0625, 0.61, 0.135); g.add(r);
  put(g, box(0.3, 0.2, 0.1, 0.045), M.rubber, [0.12, 0.48, -0.37]); put(g, box(0.2, 0.11, 0.02, 0.01), M.glass, [0.12, 0.48, -0.418]);
  put(g, box(0.2, 0.025, 0.2, 0.006), M.metal, [0.12, 0.655, -0.1]);
  /* tombol dan roda di atas */
  const dial = (x, z, q, h, mat) => { const d = put(g, gear(q, h, 36).rotateX(PI / 2), mat, [x, 0.41 + h / 2, z]); put(g, cy(q * 0.8, q * 0.8, 0.01), M.panel, [x, 0.415 + h, z]); return d; };
  dial(-0.36, -0.14, 0.105, 0.08, M.dark); dial(-0.58, -0.16, 0.075, 0.06, M.dark); dial(0.58, -0.12, 0.085, 0.06, M.dark);
  put(g, box(0.012, 0.006, 0.07, 0.002), M.yellow, [-0.36, 0.497, -0.18]);
  put(g, cy(0.075, 0.085, 0.04), M.dark, [-0.5, 0.42, 0.27]); put(g, cy(0.05, 0.05, 0.035), M.metal, [-0.5, 0.45, 0.27]); put(g, cy(0.032, 0.032, 0.03), M.rec, [-0.46, 0.415, 0.06]);
  /* belakang: roda, tombol, layar putar yang dibuka ke samping */
  put(g, cz(0.1, 0.1, 0.03), M.dark, [-0.52, -0.12, -0.31]); put(g, cz(0.045, 0.045, 0.04), M.yellow, [-0.52, -0.12, -0.31]);
  for (const [x, y] of [[-0.42, 0.14], [-0.6, 0.14], [-0.4, -0.3], [-0.6, -0.3]]) put(g, cz(0.03, 0.03, 0.03, 24), M.metal, [x, y, -0.305]);
  put(g, box(0.86, 0.6, 0.02, 0.01), M.rubber, [0.2, -0.08, -0.3]);
  tube(g, [0.71, 0.16, -0.27], [0.71, -0.3, -0.27], 0.03, M.dark);
  const mon = grp(g, [0.73, -0.07, -0.29], [0, PI + 0.28, 0]); mon.name = 'Layar';
  put(mon, box(0.86, 0.6, 0.05, 0.025), M.body, [-0.45, 0, 0]);
  put(mon, new T.PlaneGeometry(0.78, 0.52), face(canvasTex(1024, 683, (c, w, h) => {
    c.drawImage(IMG.set, 80, 20, 1470, 980, 0, 0, w, h); c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 5;
    for (const [x, y, s, q] of [[60, 60, 1, 1], [w - 60, 60, -1, 1], [60, h - 60, 1, -1], [w - 60, h - 60, -1, -1]]) { c.beginPath(); c.moveTo(x + 80 * s, y); c.lineTo(x, y); c.lineTo(x, y + 60 * q); c.stroke(); }
    c.strokeStyle = '#FFCD2E'; c.strokeRect(300, 150, 150, 150); c.fillStyle = '#ff3b30'; c.beginPath(); c.arc(w / 2 - 60, 70, 15, 0, 7); c.fill(); c.fillStyle = '#fff'; c.font = '700 40px Poppins, sans-serif'; c.fillText('REC', w / 2 - 34, 85); c.font = '600 34px Poppins, sans-serif'; c.fillText('4K 24p', 90, h - 84);
  }), 'Layar kamera', 1), [-0.45, 0, 0.027]);
  for (const s of [-1, 1]) put(g, new T.TorusGeometry(0.045, 0.012, 10, 28).rotateY(PI / 2), M.metal, [s * 0.72, 0.31, -0.1]);

  /* lensa zoom */
  const L = grp(g, [0.12, -0.03, 0.13]); L.name = 'Lensa';
  put(L, cz(0.385, 0.4, 0.05), M.metal, [0, 0, 0.02]); put(L, cz(0.37, 0.37, 1.02), M.body, [0, 0, 0.53]);
  const zoom = grp(L, [0, 0, 0.3]); put(zoom, gear(0.4, 0.26, 72), M.rubber);
  const focus = grp(L, [0, 0, 0.72]); put(focus, gear(0.408, 0.18, 96), M.rubber, [0, 0, 0.06]);
  put(focus, cz(0.385, 0.385, 0.1), M.panel, [0, 0, -0.1]);
  for (let i = 0; i < 30; i++) { const a = i / 30 * PI * 2, big = i % 5 === 0; put(focus, box(0.011, 0.008, big ? 0.06 : 0.03, 0.003), big ? M.yellow : M.white, [Math.sin(a) * 0.386, Math.cos(a) * 0.386, -0.1], [0, 0, -a]); }
  put(L, cz(0.392, 0.392, 0.028), M.yellow, [0, 0, 0.91]); put(L, cz(0.42, 0.39, 0.12), M.body, [0, 0, 0.99]);
  put(L, new T.TorusGeometry(0.375, 0.022, 14, 90), M.dark, [0, 0, 1.05]); put(L, new T.TorusGeometry(0.31, 0.012, 12, 90), M.metal, [0, 0, 1.045]);
  put(L, cz(0.365, 0.365, 0.02), M.rubber, [0, 0, 1.03]); put(L, new T.SphereGeometry(0.5, 72, 28, 0, PI * 2, 0, 0.66).rotateX(PI / 2), M.glass, [0, 0, 0.645]);
  /* tudung lensa kelopak */
  const N = 120, pos = [], idx = [], edge = a => 0.24 + 0.13 * Math.cos(2 * a);
  for (let i = 0; i <= N; i++) { const a = i / N * PI * 2, z = edge(a), q = 0.425 + z * 0.14; pos.push(Math.sin(a) * 0.425, Math.cos(a) * 0.425, 0, Math.sin(a) * q, Math.cos(a) * q, z); if (i < N) { const k = i * 2; idx.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); } }
  const hood = new T.BufferGeometry(); hood.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); hood.setIndex(idx); hood.computeVertexNormals();
  put(L, hood, hoodMat, [0, 0, 1.04]);
  const rimPts = []; for (let i = 0; i < N; i++) { const a = i / N * PI * 2, z = edge(a), q = 0.425 + z * 0.14; rimPts.push(new T.Vector3(Math.sin(a) * q, Math.cos(a) * q, z)); }
  put(L, new T.TubeGeometry(new T.CatmullRomCurve3(rimPts, true), 180, 0.011, 8, true), M.body, [0, 0, 1.04]);

  /* mikrofon kecil berbulu di dudukan atas */
  const mic = grp(g, [0.12, 0.67, -0.1]); put(mic, box(0.13, 0.05, 0.13, 0.015), M.dark, [0, 0.02, 0]); tube(mic, [0, 0.03, 0], [0, 0.14, 0], 0.025, M.metal);
  put(mic, box(0.1, 0.05, 0.3, 0.02), M.body, [0, 0.15, 0]); for (const z of [-0.1, 0.1]) put(mic, new T.TorusGeometry(0.085, 0.014, 10, 32), M.yellow, [0, 0.24, z]);
  put(mic, cz(0.055, 0.055, 0.36), M.body, [0, 0.24, -0.06]);
  const fur = grp(mic, [0, 0.24, 0.36], [0, -PI / 2, 0]); furry(fur, 0.34, 0.105, 1500, 1.15, 0.12);
  g.userData.focus = [focus, zoom];
  return g;
}
const hoodMat = std('Tudung lensa', 0x19191b, 0.75, 0.1, { side: T.DoubleSide });
const furMat = std('Bulu', 0x6e6e76, 1, 0, { side: T.DoubleSide });
/* bulu peredam angin: ribuan helai kerucut kecil di permukaan kapsul sepanjang sumbu x */
function furry(parent, L, R, n, size = 1, droop = 0.3) {
  const hairs = [], up = new T.Vector3(0, 1, 0); let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  put(parent, new T.CapsuleGeometry(R, L, 12, 40).rotateZ(PI / 2), M.rubber);
  const one = new T.ConeGeometry(0.0062 * size, 0.062 * size, 3, 1, true).translate(0, 0.026 * size, 0);
  for (let i = 0; i < n; i++) {
    const u = (i + 0.5) / n * (L + 2 * R) - (L / 2 + R), th = i * 2.39996, over = Math.max(0, Math.abs(u) - L / 2), rr = Math.sqrt(Math.max(0, R * R - over * over));
    const nrm = new T.Vector3(Math.sign(u) * over, Math.cos(th) * rr, Math.sin(th) * rr).normalize();
    const dir = nrm.add(new T.Vector3((rnd() - 0.5) * 0.7 - 0.25, (rnd() - 0.5) * 0.7 - droop, (rnd() - 0.5) * 0.7)).normalize();
    hairs.push(one.clone().applyMatrix4(new T.Matrix4().compose(new T.Vector3(u, Math.cos(th) * rr, Math.sin(th) * rr), new T.Quaternion().setFromUnitVectors(up, dir), new T.Vector3(1, 0.7 + rnd() * 0.6, 1))));
  }
  put(parent, T.mergeGeometries(hairs), furMat).name = 'Bulu peredam';
}

function tripod(h) {
  const g = new T.Group();
  put(g, cy(0.075, 0.06, 0.09), M.dark, [0, h - 0.045, 0]); put(g, new T.SphereGeometry(0.055, 32, 16), M.metal, [0, h - 0.09, 0]);
  for (let i = 0; i < 3; i++) {
    const a = i * PI * 2 / 3 + PI / 6, c = Math.cos(a), s = Math.sin(a), at = (r, y) => [c * r, y, s * r], R = h * 0.42;
    for (const o of [-0.022, 0.022]) { const q = (r, y) => [c * r - s * o, y, s * r + c * o]; tube(g, q(0.07, h - 0.06), q(R * 0.62, h * 0.4), 0.013, M.body); }
    put(g, box(0.075, 0.05, 0.05, 0.012), M.yellow, at(R * 0.6, h * 0.43), [0, -a, 0]);
    tube(g, at(R * 0.4, h * 0.6), at(R, 0.03), 0.015, M.dark, 0.013);
    put(g, new T.SphereGeometry(0.028, 24, 16), M.rubber, at(R, 0.026)); tube(g, [0, h * 0.26, 0], at(R * 0.76, h * 0.25), 0.009, M.metal);
  }
  put(g, cy(0.035, 0.035, 0.03), M.dark, [0, h * 0.26, 0]);
  return g;
}
export function kamera(H = 0.72) {
  const g = new T.Group(), k = 0.4; g.add(tripod(H));
  const head = grp(g, [0, H, 0]);
  put(head, cy(0.07, 0.075, 0.05), M.body, [0, 0.025, 0]); put(head, box(0.15, 0.1, 0.13, 0.03), M.panel, [0, 0.09, 0]);
  for (const s of [-1, 1]) put(head, cx(0.045, 0.045, 0.02), M.yellow, [s * 0.082, 0.09, 0]);
  put(head, box(0.12, 0.025, 0.24, 0.01), M.dark, [0, 0.15, 0]);
  tube(head, [0.09, 0.09, -0.03], [0.17, -0.12, -0.5], 0.01, M.metal); tube(head, [0.15, -0.066, -0.38], [0.172, -0.125, -0.51], 0.018, M.rubber);
  const c = cameraHead(); c.scale.setScalar(k); c.position.set(-0.12 * k, 0.163 + 0.47 * k, -0.02); head.add(c);
  g.userData.tick = (t, on) => { const [f, w] = c.userData.focus; f.rotation.z = on * 1.5; w.rotation.z = -on * 0.8; head.rotation.y = Math.sin(t * 0.5) * 0.12; };
  return g;
}

/* ---------- 3. softbox ---------- */
function stand(h) {
  const g = new T.Group();
  tube(g, [0, 0.12, 0], [0, h * 0.5, 0], 0.022, M.body); tube(g, [0, h * 0.5, 0], [0, h, 0], 0.016, M.metal);
  for (const y of [0.42, h * 0.5]) { put(g, cy(0.034, 0.034, 0.07), M.body, [0, y, 0]); put(g, cx(0.018, 0.018, 0.05, 6), M.yellow, [0.05, y, 0]); }
  for (let i = 0; i < 3; i++) { const a = i * PI * 2 / 3 + PI / 2, c = Math.cos(a), s = Math.sin(a);
    tube(g, [c * 0.03, 0.44, s * 0.03], [c * 0.5, 0.025, s * 0.5], 0.014, M.body); tube(g, [c * 0.02, 0.16, s * 0.02], [c * 0.27, 0.225, s * 0.27], 0.009, M.metal); put(g, new T.SphereGeometry(0.024, 20, 12), M.rubber, [c * 0.5, 0.024, s * 0.5]); }
  /* karung pasir */
  const b = grp(g, [0, 0.27, 0.22], [0, 0.2, 0]);
  for (const s of [-1, 1]) { put(b, box(0.1, 0.2, 0.24, 0.045), M.cloth, [s * 0.075, -0.1, 0], [0, 0, s * 0.22]); put(b, box(0.104, 0.022, 0.244, 0.01), M.rubber, [s * 0.066, -0.05, 0], [0, 0, s * 0.22]); }
  put(b, box(0.15, 0.025, 0.2, 0.012), M.rubber, [0, 0.008, 0]); put(b, new T.TorusGeometry(0.045, 0.009, 10, 24, PI), M.rubber, [0, 0.018, 0], [0, PI / 2, 0]);
  return g;
}
const glowTex = () => canvasTex(512, 512, (c, w) => { const r = c.createRadialGradient(w / 2, w / 2, 10, w / 2, w / 2, w / 2); r.addColorStop(0, '#ffffff'); r.addColorStop(0.45, '#fff3d8'); r.addColorStop(1, '#ffd68a'); c.fillStyle = r; c.fillRect(0, 0, w, w); });
export function softbox(h = 1.85, tilt = 0.28) {
  const g = stand(h), N = 8, R = 0.62;
  const a = grp(g, [0, h + 0.02, 0], [tilt, 0, 0]);
  put(a, cy(0.035, 0.035, 0.1), M.dark); put(a, box(0.24, 0.26, 0.4, 0.05), M.body, [0, 0.06, -0.12]);
  put(a, box(0.245, 0.03, 0.3, 0.01), M.yellow, [0, 0.12, -0.12]); for (let i = 0; i < 6; i++) put(a, box(0.18, 0.014, 0.01, 0.004), M.rubber, [0, 0.16 - i * 0.03, -0.323]);
  put(a, cz(0.17, 0.17, 0.05), M.metal, [0, 0.06, 0.1]);
  const shell = std('Kain softbox', 0x17171a, 0.85, 0, { side: T.DoubleSide, flatShading: true });
  const s = grp(a, [0, 0.06, 0.12]); s.rotation.z = PI / N;
  put(s, cz(R, 0.16, 0.5, N, true), shell, [0, 0, 0.25]); put(s, cz(R, R, 0.07, N, true), shell, [0, 0, 0.535]);
  for (let i = 0; i < N; i++) { const q = i / N * PI * 2 + 0, x = Math.sin(q), y = Math.cos(q); tube(s, [x * 0.165, y * 0.165, 0], [x * (R + 0.008), y * (R + 0.008), 0.5], 0.008, M.dark); }
  const lit = face(glowTex(), 'Difuser menyala', 1.15);
  const d = put(s, new T.CircleGeometry(R - 0.008, N), lit, [0, 0, 0.525]); d.rotation.z = PI / 2; d.castShadow = false;
  const L = new T.PointLight(0xffe3b0, 0, 6, 2); L.position.set(0, 0, 0.9); s.add(L);
  g.userData.tick = (t, on) => { lit.emissiveIntensity = 1.15 * (1 - on) + 0.12 * on; L.intensity = 5 * (1 - on); };
  g.userData.lamp = L;
  return g;
}

/* ---------- 4. clapperboard ---------- */
export function clapper() {
  const g = new T.Group(), W = 1.2, H = 0.86, D = 0.05;
  const b = grp(g, [0, 0.02, 0], [-0.16, 0, 0]);
  put(b, box(W, H, D, 0.018), M.body, [0, H / 2, 0]);
  put(b, new T.PlaneGeometry(W - 0.05, H - 0.05), face(canvasTex(1472, 1036, (c, w, h) => {
    c.fillStyle = '#141416'; c.fillRect(0, 0, w, h); c.strokeStyle = '#f3f1ec'; c.fillStyle = '#f3f1ec'; c.lineWidth = 7;
    const line = (x1, y1, x2, y2) => { c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); };
    const t = (s, x, y, f) => { c.font = f; c.fillText(s, x, y); }, L = '600 38px Poppins, sans-serif', B = '700 128px Poppins, sans-serif';
    c.strokeRect(24, 24, w - 48, h - 48); [330, 620, 830].forEach(y => line(24, y, w - 24, y)); [500, 980].forEach(x => line(x, 330, x, 620)); line(840, 620, 840, h - 24);
    c.drawImage(IMG.logo, 60, 56, 480, 242); c.textAlign = 'right'; t('Production house', w - 64, 158, '600 58px Poppins, sans-serif'); t('Jakarta', w - 64, 234, '600 58px Poppins, sans-serif'); c.textAlign = 'left';
    [['Roll', 'A01', 56], ['Scene', '24', 532], ['Take', '1', 1012]].forEach(([a, v, x]) => { t(a, x, 392, L); c.fillStyle = '#FFCD2E'; t(v, x, 560, B); c.fillStyle = '#f3f1ec'; });
    t('Director', 56, 682, L); t('Rove Creative', 56, 778, '600 74px Poppins, sans-serif'); t('Camera', 872, 682, L); t('A', 872, 778, '600 74px Poppins, sans-serif');
    t('Capture. Create. Empower.', 56, 934, '600 50px Poppins, sans-serif'); t('24 fps', 872, 934, '600 58px Poppins, sans-serif');
  }), 'Papan tulis'), [0, H / 2, D / 2 + 0.002]);
  const stripes = (flip) => face(canvasTex(1472, 160, (c, w, h) => { c.fillStyle = '#f3f1ec'; c.fillRect(0, 0, w, h); for (let i = -1; i < 8; i++) { const x = i * 210; c.fillStyle = i % 2 ? '#FFC814' : '#141416'; c.beginPath(); const k = flip ? 90 : -90; c.moveTo(x, h); c.lineTo(x + 110, h); c.lineTo(x + 110 + k, 0); c.lineTo(x + k, 0); c.fill(); } }), 'Garis tongkat');
  const stick = (p, flip) => { put(p, box(W, 0.125, D, 0.012), M.body, [W / 2, 0.0625, 0]); for (const s of [1, -1]) put(p, new T.PlaneGeometry(W - 0.012, 0.113), stripes(flip), [W / 2, 0.0625, s * (D / 2 + 0.002)], [0, s < 0 ? PI : 0, 0]); };
  stick(grp(b, [-W / 2, H + 0.004, 0]), false);
  const arm = grp(b, [-W / 2, H + 0.133, 0]); arm.name = 'Tongkat atas'; stick(arm, true);
  put(b, box(0.13, 0.27, D + 0.024, 0.02), M.dark, [-W / 2 + 0.05, H + 0.12, 0]);
  for (const y of [0.05, 0.19]) put(b, cz(0.024, 0.024, D + 0.05, 24), M.metal, [-W / 2 + 0.05, H + y, 0]);
  /* penyangga */
  tube(b, [-0.35, H * 0.7, -D / 2], [-0.4, 0.13, -0.42], 0.014, M.metal); tube(b, [0.35, H * 0.7, -D / 2], [0.4, 0.13, -0.42], 0.014, M.metal); tube(b, [-0.4, 0.13, -0.42], [0.4, 0.13, -0.42], 0.014, M.metal);
  /* on naik 0..1 saat tombol ditekan: buka lalu menutup keras */
  g.userData.tick = (t, on) => { const o = 0.46; arm.rotation.z = on <= 0 || on >= 1 ? o : on < 0.35 ? o + on * 0.5 : on < 0.5 ? (o + 0.175) * (1 - (on - 0.35) / 0.15) : on < 0.75 ? 0 : o * (on - 0.75) / 0.25; };
  g.userData.tick(0, 0);
  return g;
}

/* ---------- 5. boom mic ---------- */
export function boom(h = 1.75) {
  const g = stand(h), a = grp(g, [0, h, 0], [0, 0, -0.16]);
  put(a, box(0.09, 0.1, 0.07, 0.02), M.dark); put(a, cz(0.03, 0.03, 0.12, 24), M.yellow);
  put(a, cx(0.013, 0.017, 1.3, 20), M.body, [-0.22, 0, 0]); put(a, cx(0.017, 0.019, 0.9, 20), M.body, [0.86 - 0.02, 0, 0]);
  for (const x of [0.4, 0.62]) put(a, cx(0.024, 0.024, 0.06, 24), M.yellow, [x, 0, 0]); put(a, cx(0.024, 0.024, 0.3, 24), M.rubber, [-0.72, 0, 0]);
  /* kabel melilit gagang */
  const cp = []; for (let i = 0; i <= 160; i++) { const q = i / 160; cp.push(new T.Vector3(-0.5 + q * 1.7, Math.cos(q * 52) * 0.026, Math.sin(q * 52) * 0.026)); }
  put(a, new T.TubeGeometry(new T.CatmullRomCurve3(cp), 640, 0.005, 6), M.rubber);
  const m = grp(a, [1.32, -0.02, 0], [0, 0, 0.16 - 0.32]); m.name = 'Mikrofon';
  put(m, box(0.05, 0.05, 0.05, 0.012), M.dark, [0, 0.0, 0]); tube(m, [0, 0, 0], [0, -0.1, 0], 0.012, M.metal);
  const c = [0.05, -0.21, 0]; furry(grp(m, c), 0.36, 0.1, 2600);
  put(m, cx(0.055, 0.045, 0.12, 32), M.body, [c[0] - 0.33, c[1], 0]); put(m, cx(0.057, 0.057, 0.025, 32), M.yellow, [c[0] - 0.3, c[1], 0]);
  g.userData.tick = t => { a.rotation.y = Math.sin(t * 0.6) * 0.1; a.rotation.z = -0.16 + Math.sin(t * 0.9) * 0.015; };
  return g;
}

/* ---------- 6. kursi sutradara ---------- */
export function kursi() {
  const g = new T.Group(), w = 0.3, d = 0.24, S = 0.62;
  for (const z of [d, -d]) { tube(g, [-w, 0.05, z], [w, S - 0.02, z], 0.021, M.body); tube(g, [w, 0.05, z - 0.045 * Math.sign(z)], [-w, S - 0.02, z - 0.045 * Math.sign(z)], 0.021, M.body); put(g, cz(0.02, 0.02, 0.12, 20), M.yellow, [0, 0.335, z - 0.022 * Math.sign(z)]); }
  for (const s of [-1, 1]) {
    put(g, box(0.05, 0.05, d * 2 + 0.14, 0.015), M.body, [s * w, 0.035, 0]); put(g, box(0.045, 0.05, d * 2 + 0.1, 0.015), M.body, [s * w, S, 0]);
    tube(g, [s * w, S, d], [s * w, S + 0.25, d], 0.019, M.body); tube(g, [s * w, S, -d], [s * w, S + 0.68, -d - 0.05], 0.019, M.body);
    put(g, box(0.075, 0.032, d * 2 + 0.16, 0.014), M.wood, [s * w, S + 0.262, 0]); put(g, new T.SphereGeometry(0.024, 20, 14), M.yellow, [s * w, S + 0.69, -d - 0.05]);
  }
  tube(g, [-w, 0.2, d + 0.03], [w, 0.2, d + 0.03], 0.017, M.body);
  /* kain: melengkung sedikit karena beban */
  const sheet = (W, H, sag, map) => { const p = new T.PlaneGeometry(W, H, 40, 1), q = p.attributes.position; for (let i = 0; i < q.count; i++) q.setZ(i, -sag * (1 - (2 * q.getX(i) / W) ** 2)); p.computeVertexNormals(); return p; };
  const both = m => { m.side = T.DoubleSide; return m; }, cloth = both(M.cloth.clone());
  put(g, sheet(w * 2 + 0.04, d * 2 + 0.02, 0.05).rotateX(-PI / 2), cloth, [0, S + 0.028, 0]);
  const tex = canvasTex(1024, 360, (c, W, H) => { c.fillStyle = '#FFC814'; c.fillRect(0, 0, W, H); c.strokeStyle = 'rgba(0,0,0,.28)'; c.lineWidth = 3; c.setLineDash([14, 9]); c.strokeRect(-20, 18, W + 40, H - 36); c.drawImage(IMG.logoBlack, W / 2 - 236, 62, 472, 238); });
  const mat = std('Sandaran', 0xffffff, 0.88, 0, { map: tex }), bk = grp(g, [0, S + 0.53, -d - 0.035], [-0.07, 0, 0]);
  put(bk, sheet(w * 2 + 0.05, 0.225, 0.035), mat, [0, 0, 0.004]); put(bk, sheet(w * 2 + 0.05, 0.225, -0.035).rotateY(PI), mat, [0, 0, -0.004]);
  for (const s of [-1, 1]) put(bk, cy(0.03, 0.03, 0.225, 24), M.cloth, [s * w, 0, 0]);
  return g;
}

/* ---------- 7. meja editing ---------- */
export function meja() {
  const g = new T.Group(), H = 0.74;
  put(g, box(1.7, 0.05, 0.75, 0.018), M.wood, [0, H, 0]);
  for (const x of [-0.74, 0.74]) { for (const z of [-0.29, 0.29]) tube(g, [x, 0.01, z * 1.12], [x * 0.95, H - 0.02, z], 0.02, M.body); }
  put(g, box(0.42, 0.42, 0.6, 0.02), M.body, [0.5, H - 0.25, 0]); for (let i = 0; i < 2; i++) { put(g, box(0.38, 0.18, 0.02, 0.01), M.panel, [0.5, H - 0.15 - i * 0.2, 0.305]); put(g, box(0.12, 0.015, 0.02, 0.006), M.yellow, [0.5, H - 0.1 - i * 0.2, 0.32]); }
  const top = H + 0.025, mon = grp(g, [-0.05, top + 0.42, -0.14]);
  put(g, box(0.34, 0.015, 0.22, 0.006), M.dark, [-0.05, top + 0.008, -0.18]); tube(g, [-0.05, top, -0.22], [-0.05, top + 0.36, -0.19], 0.022, M.dark);
  put(mon, box(1.12, 0.52, 0.035, 0.014), M.body);
  let seed = 11; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const ui = canvasTex(2048, 920, (c, w, h) => {
    c.fillStyle = '#141416'; c.fillRect(0, 0, w, h); c.fillStyle = '#1e1e22'; c.fillRect(20, 20, 560, 440); c.fillRect(600, 20, 900, 440); c.fillRect(1520, 20, 508, 440); c.fillRect(20, 480, w - 40, h - 500);
    for (let i = 0; i < 6; i++) c.drawImage(IMG.set, (i * 211) % 900, 100, 760, 460, 44 + (i % 3) * 176, 50 + (i / 3 | 0) * 200, 160, 98);
    c.drawImage(IMG.set, 0, 40, 1780, 860, 640, 40, 820, 396);
    [['#ff6a5a', 0], ['#ffcd2e', 1], ['#8ea2ff', 2]].forEach(([q, i]) => { const x = 1610 + i * 164, y = 150; c.lineWidth = 16; c.strokeStyle = '#3a3a42'; c.beginPath(); c.arc(x, y, 62, 0, 7); c.stroke(); c.strokeStyle = q; c.beginPath(); c.arc(x, y, 62, -2.2, 0.6 + i * 0.7); c.stroke(); c.fillStyle = '#fff'; c.beginPath(); c.arc(x + 10 - i * 9, y - 12 + i * 9, 8, 0, 7); c.fill(); });
    c.beginPath(); c.moveTo(1550, 430); for (let i = 0; i <= 90; i++) c.lineTo(1550 + i * 5, 430 - Math.abs(Math.sin(i * 0.09) * 90 + rnd() * 44)); c.lineTo(2000, 430); c.fillStyle = '#6d6d78'; c.fill();
    [['V2', '#ffffff', 0.5], ['V1', '#ffcd2e', 1], ['A1', '#8d8d99', 1], ['A2', '#57575f', 0.8]].forEach(([n, q, fill], r) => { const y = 520 + r * 88; c.fillStyle = '#8b8b95'; c.font = '600 30px Poppins, sans-serif'; c.fillText(n, 44, y + 50);
      for (let x = 120; x < w - 80;) { const len = 90 + rnd() * 250; if (rnd() < fill) { c.fillStyle = q; c.beginPath(); c.roundRect(x, y, Math.min(len, w - 60 - x) - 8, 74, 8); c.fill(); if (r > 1) { c.fillStyle = 'rgba(0,0,0,.5)'; for (let k = 8; k < len - 16 && x + k < w - 72; k += 7) { const a = 8 + rnd() * 46; c.fillRect(x + k, y + 37 - a / 2, 3.5, a); } } } x += len; } });
    c.fillStyle = '#ff3b30'; c.fillRect(1086, 486, 6, 400); c.beginPath(); c.moveTo(1068, 486); c.lineTo(1110, 486); c.lineTo(1089, 516); c.fill();
  });
  put(mon, new T.PlaneGeometry(1.09, 0.49), face(ui, 'Layar editing', 1), [0, 0, 0.019]);
  /* speaker, keyboard, mouse, panel warna, buku, headphone */
  for (const x of [-0.72, 0.63]) { const s = grp(g, [x, top + 0.14, -0.16], [0, x < 0 ? 0.35 : -0.35, 0]); put(s, box(0.16, 0.28, 0.17, 0.018), M.body); put(s, cz(0.055, 0.055, 0.012), M.yellow, [0, -0.045, 0.085]); put(s, new T.SphereGeometry(0.03, 24, 16).scale(1, 1, 0.5), M.rubber, [0, -0.045, 0.09]); put(s, cz(0.025, 0.025, 0.012), M.metal, [0, 0.075, 0.085]); }
  const kb = grp(g, [-0.22, top + 0.012, 0.2], [0.05, 0, 0]); put(kb, box(0.46, 0.018, 0.16, 0.008), M.panel);
  const keys = [[], []]; for (let r = 0; r < 4; r++) for (let i = 0; i < 13; i++) keys[(r * 7 + i * 3) % 11 === 0 ? 1 : 0].push(box(0.027, 0.012, 0.028, 0.004).translate(-0.204 + i * 0.034, 0.014, -0.054 + r * 0.036));
  put(kb, T.mergeGeometries(keys[0]), M.white); put(kb, T.mergeGeometries(keys[1]), M.yellow);
  put(g, new T.SphereGeometry(0.04, 32, 20).scale(0.8, 0.55, 1.35), M.body, [0.1, top + 0.012, 0.2]);
  const cp = grp(g, [0.4, top + 0.02, 0.17], [0.12, 0, 0]); put(cp, box(0.36, 0.03, 0.2, 0.012), M.body);
  for (let i = 0; i < 3; i++) { put(cp, cy(0.044, 0.046, 0.014), M.dark, [-0.11 + i * 0.11, 0.02, 0.02]); put(cp, new T.SphereGeometry(0.032, 28, 18), i === 1 ? M.yellow : M.white, [-0.11 + i * 0.11, 0.022, 0.02]); put(cp, cy(0.012, 0.012, 0.024, 20), M.metal, [-0.11 + i * 0.11, 0.024, -0.062]); }
  return g;
}

/* ---------- 8. studio: rumah produksi ---------- */
const place = (parent, m, p, ry = 0, s = 1) => { m.position.set(...p); m.rotation.y = ry; m.scale.setScalar(s); parent.add(m); return m; };
export function studio() {
  const g = new T.Group(), W = 6.4, D = 5, B = 0.42, wallH = 2.7, peak = 4.5, ticks = [];
  put(g, box(W + 0.5, 0.34, D + 0.5, 0.1), M.body, [0, 0.17, 0]); put(g, box(W + 0.52, 0.07, D + 0.52, 0.03), M.yellow, [0, 0.2, 0]); put(g, box(W, 0.1, D, 0.02), M.floor, [0, B - 0.05, 0]);
  const r = grp(g, [0, B, 0]);
  /* dinding belakang berbentuk rumah */
  const house = (w, h, p) => new T.Shape([[-w, 0], [w, 0], [w, h], [0, p], [-w, h]].map(q => new T.Vector2(...q)));
  put(r, new T.ExtrudeGeometry(house(W / 2, wallH, peak), { depth: 0.14, bevelEnabled: false }), M.wall, [0, 0, -D / 2]);
  put(r, box(0.14, wallH, D, 0.02), M.wall, [-W / 2 + 0.07, wallH / 2, 0]);
  /* rangka atap */
  const zs = [-D / 2 + 0.06, -0.75, 0.9, D / 2 - 0.1];
  zs.forEach((z, i) => { tube(r, [-W / 2 - 0.08, wallH - 0.04, z], [0, peak + 0.02, z], 0.065, M.body); tube(r, [W / 2 + 0.08, wallH - 0.04, z], [0, peak + 0.02, z], 0.065, M.body); if (i) tube(r, [W / 2 - 0.02, 0, z], [W / 2 - 0.02, wallH, z], 0.05, M.body); });
  tube(r, [0, peak + 0.02, -D / 2], [0, peak + 0.02, D / 2], 0.07, M.yellow);
  for (const x of [-W / 2, W / 2]) tube(r, [x, wallH, -D / 2], [x, wallH, D / 2], 0.06, M.body);
  for (const x of [-1.5, 1.5]) tube(r, [x, 3.38, zs[0]], [x, 3.38, zs[3]], 0.035, M.metal);
  /* logo besar di gevel */
  const lg = logo(); place(r, lg, [0, 2.62, -D / 2 + 0.24], 0, 1.02); ticks.push(lg);
  /* cyclorama putih */
  const c = new T.Shape(), Rr = 0.8, dp = 2.7, ht = 2.25; c.moveTo(0, ht); c.lineTo(0, Rr); c.absarc(Rr, Rr, Rr, PI, PI * 1.5); c.lineTo(dp, 0); c.lineTo(dp, -0.0); c.lineTo(dp, -0.03); c.lineTo(-0.05, -0.03); c.lineTo(-0.05, ht);
  put(r, T.toCreasedNormals(new T.ExtrudeGeometry(c, { depth: 2.9, bevelEnabled: false, curveSegments: 24 }).rotateY(-PI / 2), 0.5), M.white, [0.85, 0.035, -D / 2 + 0.2]);
  /* set wawancara */
  place(r, kursi(), [-0.6, 0.035, -1.05], 0.12, 1.12);
  const cam = kamera(1.25); place(r, cam, [-0.35, 0, 1.25], PI + 0.1, 1.15); ticks.push(cam);
  const s1 = softbox(1.75, 0.3); place(r, s1, [-2.35, 0, 0.1], 1.05, 1); const s2 = softbox(1.6, 0.25); place(r, s2, [1.15, 0, -0.15], -1.0, 0.85); ticks.push(s1, s2);
  const bm = boom(1.95); place(r, bm, [-2.5, 0, -1.35], -0.12, 1); ticks.push(bm);
  /* sudut editing */
  place(r, meja(), [2.2, 0, -1.75], 0, 1);
  const seat = grp(r, [2.15, 0, -0.85], [0, 0.5, 0]); put(seat, cy(0.2, 0.2, 0.07), M.cloth, [0, 0.5, 0]); tube(seat, [0, 0.06, 0], [0, 0.48, 0], 0.025, M.metal); for (let i = 0; i < 5; i++) { const a = i * PI * 0.4; tube(seat, [0, 0.09, 0], [Math.cos(a) * 0.24, 0.05, Math.sin(a) * 0.24], 0.016, M.body); put(seat, new T.SphereGeometry(0.03, 16, 12), M.rubber, [Math.cos(a) * 0.24, 0.03, Math.sin(a) * 0.24]); }
  /* panel akustik di dinding kiri */
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) put(r, new T.ConeGeometry(0.29, 0.13, 4).rotateY(PI / 4).rotateZ(-PI / 2), (i + j) % 3 ? M.panel : M.yellow, [-W / 2 + 0.2, 0.95 + j * 0.5, 0.35 + i * 0.5]);
  /* lampu gantung */
  for (const [x, z, y] of [[-1.5, -0.35, 0.5], [-1.5, 1.4, -0.4], [1.5, 0.5, 0.7], [1.5, 1.8, 0.3]]) { const f = grp(r, [x, 3.3, z]); put(f, box(0.05, 0.14, 0.05, 0.01), M.dark); const h = grp(f, [0, -0.2, 0], [0.75, x > 0 ? -y : y, 0]); put(h, cy(0.09, 0.12, 0.26), M.body); put(h, cy(0.125, 0.125, 0.02), M.yellow, [0, -0.13, 0]); put(h, cy(0.105, 0.105, 0.012), bulb, [0, -0.142, 0]); for (let i = 0; i < 4; i++) { const q = i * PI / 2; put(h, box(0.17, 0.12, 0.008, 0.003), M.body, [Math.sin(q) * 0.15, -0.19, Math.cos(q) * 0.15], [i % 2 ? 0 : (i ? 0.45 : -0.45), q, 0]); } }
  /* peti, clapper raksasa, tanaman, lampu REC, kabel */
  for (let i = 0; i < 2; i++) { const b = grp(r, [1.75, 0.11 + i * 0.22, 1.35], [0, -0.45 + i * 0.12, 0]); put(b, box(0.95, 0.2, 0.55, 0.015), i ? M.wood : M.body); }
  const cl = clapper(); place(r, cl, [1.75, 0.43, 1.4], -0.12, 0.78); ticks.push(cl);
  const pot = grp(r, [2.85, 0, 0.55]); put(pot, cy(0.17, 0.12, 0.3), M.yellow, [0, 0.15, 0]); put(pot, cy(0.15, 0.15, 0.02), M.rubber, [0, 0.29, 0]);
  const lf = new T.SphereGeometry(0.13, 16, 10).scale(0.5, 2.1, 0.09).translate(0, 0.27, 0); for (let i = 0; i < 12; i++) { const q = grp(pot, [0, 0.27, 0], [0, i * 2.4, 0]); put(q, lf, M.leaf, [0, 0, 0], [0.14 + (i % 4) * 0.2, 0, 0]).scale.setScalar(1.15 - (i % 4) * 0.12); }
  put(r, box(0.06, 0.2, 0.52, 0.02), M.body, [-W / 2 + 0.17, 2.4, 2.0]); put(r, box(0.03, 0.12, 0.44, 0.01), M.rec, [-W / 2 + 0.21, 2.4, 2.0]);
  const cable = (p, m) => put(r, new T.TubeGeometry(new T.CatmullRomCurve3(p.map(q => new T.Vector3(q[0], 0.018, q[1]))), 90, 0.018, 8), m);
  cable([[-0.3, 1.2], [0.2, 1.9], [0.9, 2.0], [0.9, 1.1], [1.7, 0.4], [2.5, -0.4], [2.6, -1.6]], M.rubber); cable([[-2.35, 0.2], [-2.7, 1.1], [-1.9, 1.9], [-1.1, 1.6], [-0.4, 1.3]], M.yellow);
  g.userData.tick = (t, on) => ticks.forEach(m => m.userData.tick(t, m === cl ? (t % 5 < 1 ? t % 5 : 0) : m === cam ? 0 : on));
  return g;
}
const bulb = std('Bohlam', 0x000000, 0.4, 0, { emissive: 0xfff0cc, emissiveIntensity: 1.6 });

export const MODELS = [
  { id: 'studio',  make: studio,  ground: '#FFCD2E', name: 'Studio Rove', use: 'Rumah produksi mini, lengkap dengan set syuting dan meja editing. Untuk layar pembuka: kamera terbang masuk ke studio saat pengunjung menggulir.', act: ['Matikan lampu set', 'Nyalakan lampu set'], view: [0.62, 0.42], fit: 0.92 },
  { id: 'logo',    make: logo,    ground: '#0B0B0C', name: 'Logo Rove', use: 'Dibentuk dari kontur logo asli. Lubang huruf R menjadi lensa kamera. Untuk animasi pembuka dan penutup.', view: [-0.42, 0.12], fit: 0.98 },
  { id: 'kamera',  make: () => kamera(),  ground: '#FFCD2E', name: 'Kamera mirrorless', use: 'Kamera modern berlambang R Rove, dengan layar putar dan mikrofon. Untuk babak Capture, lalu pengunjung masuk ke lensanya.', act: ['Putar fokus', 'Kembalikan fokus'], view: [-0.62, 0.12], fit: 1.12 },
  { id: 'softbox', make: softbox, ground: '#0B0B0C', name: 'Lampu softbox', use: 'Lampu studio oktagon seperti yang dipakai saat syuting. Untuk paket Production.', act: ['Matikan lampu', 'Nyalakan lampu'], view: [-0.6, 0.08], fit: 1.05 },
  { id: 'clapper', make: clapper, ground: '#FFCD2E', name: 'Clapperboard', use: 'Papan bertuliskan Rove Creative yang bisa ditepuk. Untuk peralihan antarbagian, atau saat tombol ditekan.', act: ['Tepuk'], once: true, view: [-0.45, 0.16], fit: 1.0 },
  { id: 'boom',    make: boom,    ground: '#F3F1EC', name: 'Boom mic', use: 'Mikrofon dengan bulu peredam angin. Untuk bagian audio, podcast, dan dokumenter.', view: [-0.35, 0.1], fit: 1.05 },
  { id: 'kursi',   make: kursi,   ground: '#0B0B0C', name: 'Kursi sutradara', use: 'Sandarannya memakai logo Rove. Untuk Academy: giliran pengunjung yang duduk di kursi ini.', view: [-0.5, 0.14], fit: 1.0 },
  { id: 'meja',    make: meja,    ground: '#F3F1EC', name: 'Meja editing', use: 'Monitor berisi timeline, panel warna, dan speaker. Untuk babak Create dan paket Premium.', view: [-0.5, 0.26], fit: 1.05 }
];
