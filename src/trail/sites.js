// The real places of the Continental Divide Trail that are built by hand, and how. Local space: +z up the trail (northbound), +x the side that falls away; heights from c.h(x, z).
import * as THREE from 'three';
import * as D from '../data.js';
import { atmo, ATM } from '../sky.js';
import { Kit, mats } from '../build.js';
import { box, cyl, crag, label, block, cairn, tinted, plain, text, plainRoot, stones, placeAt } from '../sitekit.js';

export const GEYSER = { now: 0 };      // set to 1 to make Old Faithful go off right away (stops.js)
export const SITES = [
  { m: 0.006, kind: 'south', name: 'The Crazy Cook monument', span: 90 },
  { m: 14.31, kind: 'cache', name: 'Sheridan Canyon water cache' },
  { m: 25.91, kind: 'cache', name: 'Highway 81 water cache' }, { m: 45.43, kind: 'cache', name: 'Highway 9 water cache' }, { m: 58.29, kind: 'cache', name: 'Highway 113 water cache' }, { m: 78.26, kind: 'cache', name: 'Animas Road water cache' }, { m: 1623.9, kind: 'cache', name: 'Bridger Pass water cache' }, { m: 1660.2, kind: 'cache', name: 'Min X Road water cache' },
  { m: 797.36, kind: 'cumbres', name: 'Cumbres Pass and the steam railroad', span: 420 },
  { m: 963.7, kind: 'passSign', name: 'The high point of the Colorado Trail', lines: ['COLORADO TRAIL', 'HIGH POINT', '13,271 FEET'] },
  { m: 1085.6, kind: 'passSign', name: 'Monarch Pass', lines: ['CONTINENTAL DIVIDE', 'MONARCH PASS', 'ELEVATION 11,312 FT'] },
  { m: 1202.85, kind: 'passSign', name: 'Tennessee Pass', lines: ['CONTINENTAL DIVIDE', 'TENNESSEE PASS', 'ELEVATION 10,424 FT'] },
  { m: 1288.69, kind: 'summit', name: 'Grays Peak', lines: ['GRAYS PEAK', '14,278 FEET'] },
  { m: 1319.7, kind: 'passSign', name: 'Berthoud Pass', lines: ['CONTINENTAL DIVIDE', 'BERTHOUD PASS', 'ELEVATION 11,307 FT'] },
  { m: 1427.0, kind: 'lookout', name: 'The lookout on Parkview Mountain' },
  { m: 1536.5, kind: 'line', name: 'The Wyoming border', lines: ['WYOMING', 'COLORADO'] },
  { m: 1757.29, kind: 'ghosttown', name: 'South Pass City', span: 320 },
  { m: 1929.6, kind: 'passSign', name: 'Togwotee Pass', lines: ['CONTINENTAL DIVIDE', 'TOGWOTEE PASS', 'ELEVATION 9,658 FT'] },
  { m: 1968.377, kind: 'waters', name: 'Parting of the Waters' },
  { m: 2022.15, kind: 'pools', name: 'Shoshone Geyser Basin', n: 9, span: 320 },
  { m: 2032.55, kind: 'oldfaithful', name: 'Old Faithful', span: 700 },
  { m: 2033.92, kind: 'pools', name: 'Morning Glory Pool', n: 5, big: 1, span: 320 },
  { m: 2048.35, kind: 'line', name: 'The Montana and Idaho border', lines: ['MONTANA', 'WYOMING'] },
  { m: 2312.1, kind: 'passSign', name: 'Lemhi Pass', lines: ['LEMHI PASS', 'LEWIS AND CLARK, 1805', 'ELEVATION 7,373 FT'] },
  { m: 2748.4, kind: 'passSign', name: 'Rogers Pass', lines: ['ROGERS PASS', '70 BELOW ZERO', 'JANUARY 20, 1954'] },
  { m: 2925.6, kind: 'passSign', name: 'Marias Pass', lines: ['CONTINENTAL DIVIDE', 'MARIAS PASS', 'ELEVATION 5,213 FT'] },
  { m: 2968.7, kind: 'passSign', name: 'Triple Divide Pass', lines: ['TRIPLE DIVIDE PASS', 'PACIFIC · ATLANTIC', 'HUDSON BAY'] },
  { m: 3004.88, kind: 'manyglacier', name: 'Many Glacier Hotel', span: 420 },
  { m: 3013.67, kind: 'chalet', name: 'Granite Park Chalet', span: 620 },
  { m: 3040.36, kind: 'north', name: 'The northern terminus', span: 90 },
  ...Array.from({ length: 30 }, (_, i) => (i + 1) * 100).map((n) => ({ m: n + 0.01, kind: 'stones', n, name: `${n.toLocaleString()} miles`, quiet: 1 }))
];
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const white = (g) => { g.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 3).fill(1), 3)); return g; };
// a building kit standing at a real latitude and longitude, its front turned to the trail
function house(c, lat, lon, r, seed, turn = 0) { const [x, z] = placeAt(c, lat, lon); return houseAt(c, x, z, r, seed, turn); }
function houseAt(c, x, z, r, seed, turn = 0, face = null) { const g = new THREE.Group(), y = c.h(x, z); g.position.set(x, y, z); g.rotation.y = face ?? Math.atan2(-x, -z) + turn; c.G.add(g); c.clear(x, z, r + 8); c.flat(x, z, r, y); return [g, new Kit(seed), x, z, y]; }
// a wing with rows of framed windows on both long sides and a pitched roof
function wing(K, { len, dep, fl, x = 0, z = 0, ry = 0, wall = 0x6b5140, base = 0x8b8378, roof = 0x5d5a55, trim = 0xe8dfc8, kind = 'siding', pitch = 0.6, every = 3.6, stoneH = 1.4 }) {
  const F = K.frame.clone(); K.frame.multiply(new THREE.Matrix4().makeRotationY(ry).setPosition(x, 0, z)); const h = stoneH + fl * 3;
  K.box('stone', base, len, stoneH + 1.4, dep, 0, stoneH / 2 - 0.7, 0); K.box(kind, wall, len - 0.2, fl * 3, dep - 0.2, 0, stoneH + fl * 1.5, 0); K.gable('roof', roof, len, dep, dep * pitch, 0, h, 0, 0.8, kind, wall);
  const n = Math.floor(len / every); for (let i = 0; i < n; i++) { const X = -len / 2 + (i + 0.5) * len / n; for (const s of [-1, 1]) for (let f = 0; f < fl; f++) { const Y = stoneH + 1.6 + f * 3; K.box('paint', trim, 1.35, 1.6, 0.08, X, Y, s * (dep / 2 - 0.05)); K.box('pane', 0xffffff, 1.1, 1.35, 0.06, X, Y, s * (dep / 2 + 0.01)); } }
  K.frame.copy(F); return h;
}
// steam: soft puffs that rise, spread and fade. rate 0..1 is set by the caller
const PUFF = (() => { let t = null; return () => { if (t) return t; const k = document.createElement('canvas'); k.width = k.height = 64; const g = k.getContext('2d'), q = g.createRadialGradient(32, 32, 2, 32, 32, 32); q.addColorStop(0, 'rgba(255,255,255,.85)'); q.addColorStop(0.5, 'rgba(255,255,255,.35)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 64, 64); return (t = new THREE.CanvasTexture(k)); }; })();
function steam(G, n, o) {
  const m = []; for (let i = 0; i < n; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: PUFF(), transparent: true, opacity: 0, depthWrite: false, color: 0xffffff })); G.add(s); m.push({ s, p: i / n, a: (i * 2.399) % 6.283, r: ((i * 37) % 100) / 100 }); }
  return (t, k = 1, light = 1) => { const w = (ATM.uWind?.value || 0.3); for (const q of m) { const u = (t / o.life + q.p) % 1, e = o.top * k * (o.jet ? 1.6 * u - 0.6 * u * u * u : u); q.s.position.set(o.x + Math.cos(q.a) * (o.r * q.r + u * o.wide) + u * u * w * o.top * 0.5, o.y + e, o.z + Math.sin(q.a) * (o.r * q.r + u * o.wide)); const z = o.size * (0.35 + u * 1.5) * (0.5 + k * 0.5); q.s.scale.set(z, z * 1.15, 1); q.s.material.opacity = Math.min(1, u * 9) * (1 - u) ** 1.2 * o.op * Math.min(1, k * 2); q.s.material.color.setScalar(light); } };
}
const daylight = () => 0.12 + 0.88 * (1 - (ATM.uNight?.value || 0));
// a hot pool: a rim of white sinter, rings of yellow and orange, and a blue throat
let poolTex = null; function poolMap() { if (poolTex) return poolTex; const k = document.createElement('canvas'); k.width = k.height = 256; const g = k.getContext('2d'), q = g.createRadialGradient(128, 128, 8, 128, 128, 128); [[0, '#0b3f6e'], [0.3, '#1379a8'], [0.5, '#2fae9f'], [0.64, '#a9c24d'], [0.76, '#e0a52f'], [0.88, '#b8622a'], [1, 'rgba(214,204,186,0)']].forEach(([a, b]) => q.addColorStop(a, b)); g.fillStyle = q; g.fillRect(0, 0, 256, 256); poolTex = new THREE.CanvasTexture(k); poolTex.colorSpace = THREE.SRGBColorSpace; return poolTex; }
function pool(c, x, z, r, ticks) {
  const y = c.h(x, z), sinter = plain(0xcfc6b2, 0.95); c.clear(x, z, r * 1.7 + 1); c.flat(x, z, r * 1.35, y); const ring = new THREE.Mesh(white(new THREE.RingGeometry(r * 0.8, r * 1.55, 40)), sinter); ring.rotation.x = -Math.PI / 2; ring.position.set(x, y + 0.035, z); ring.receiveShadow = true; c.G.add(ring);
  const w = new THREE.Mesh(white(new THREE.CircleGeometry(r * 1.06, 40)), atmo(new THREE.MeshStandardMaterial({ map: poolMap(), transparent: true, roughness: 0.08, metalness: 0, vertexColors: true, polygonOffset: true, polygonOffsetFactor: -2 }), 'lmpool')); w.rotation.x = -Math.PI / 2; w.position.set(x, y + 0.05, z); c.G.add(w);
  const f = steam(c.G, 7, { x, y: y + 0.1, z, r: r * 0.6, wide: r * 0.6, top: 2.2 + r, life: 7, size: r * 0.9, op: 0.2 }); ticks.push((t) => f(t, 1, daylight()));
}
export const BUILD = {
  stones: (c) => stones(c, c.site.n),
  passSign(c) {
    const w = plain(0x7a6a54), x = 1.9, z = 0.8, y = c.h(x, z); c.clear(x, z, 2.2); for (const s of [-0.55, 0.55]) box(c.G, w, 0.12, 1.6, 0.12, x + s, y + 0.65, z); for (let i = 0; i < 3; i++) box(c.G, w, 1.4, 0.2, 0.05, x, y + 0.92 + i * 0.205, z - 0.08);
    text(c, c.site.lines, 1.34, 0.58, '#6d5c46', '#efe0b4', x, y + 1.125, z - 0.11); text(c, c.site.lines, 1.34, 0.58, '#6d5c46', '#efe0b4', x, y + 1.125, z - 0.05, 0); cairn(c.G, c.rock, x + 2.2, c.h(x + 2.2, z) + 0.1, z + 0.7, 0.42, 5);
  },
  line(c) {
    const w = plain(0x7a6a54), x = 1.5, z = 0, y = c.h(x, z); c.clear(x, z, 2.5); box(c.G, w, 0.15, 2.1, 0.15, x, y + 0.9, z); for (const [i, t] of c.site.lines.entries()) { const Y = y + 1.55 - i * 0.34; box(c.G, w, 1.0, 0.26, 0.05, x + (i ? -0.12 : 0.12), Y, z - 0.09); text(c, [i ? '← ' + t : t + ' →'], 0.94, 0.22, '#6d5c46', '#efe0b4', x + (i ? -0.12 : 0.12), Y, z - 0.12); text(c, [i ? t + ' →' : '← ' + t], 0.94, 0.22, '#6d5c46', '#efe0b4', x + (i ? -0.12 : 0.12), Y, z - 0.06, 0); } box(c.G, plain(0x4a5a48), 0.3, 0.36, 0.22, x + 0.9, y + 0.8, z); box(c.G, w, 0.09, 0.8, 0.09, x + 0.9, y + 0.32, z);
  },
  // a stepped stone monument with a plaque, a shade roof, and a barbed-wire border fence that sags
  south(c) {
    const st = tinted(c.rock, 0xcdbfa8), q = plain(0xb9b09c), x = 2.6, z = 1.2, y = c.h(x, z); c.clear(x, z, 6);
    box(c.G, q, 2.0, 0.3, 2.0, x, y + 0.08, z); for (let r = 0; r < 4; r++) for (let i = 0; i < 6; i++) { const a = (i + r * 0.5) / 6 * 6.283, k = 0.55 - r * 0.075; block(c.G, st, 0.5, 0.4, 0.38, x + Math.cos(a) * k, y + 0.42 + r * 0.37, z + Math.sin(a) * k, r * 7 + i, -a, 0.03); } cyl(c.G, q, 0.03, 0.34, 0.5, x, y + 2.0, z, 4);
    text(c, ['CONTINENTAL DIVIDE', 'NATIONAL SCENIC TRAIL', 'SOUTHERN TERMINUS'], 0.7, 0.5, '#5b4a2e', '#f0dda6', x - 0.76, y + 0.98, z, -Math.PI / 2); text(c, ['CONTINENTAL DIVIDE', 'NATIONAL SCENIC TRAIL', 'SOUTHERN TERMINUS'], 0.7, 0.5, '#5b4a2e', '#f0dda6', x, y + 0.98, z + 0.76, 0);
    const root = plainRoot(c), P = c.world(0, 0), zf = P[1] + 14, post = plain(0x6a5a48), wire = plain(0x8a8580, 0.5); let last = null;
    for (let i = -60; i <= 60; i++) { const X = P[0] + i * 3.4, Y = c.gy(X, zf), h = 1.3 + ((i * 7) % 5) * 0.03; cyl(root, post, 0.05, 0.065, h + 0.4, X, Y + h / 2 - 0.2, zf, 6); if (last) for (const k of [0.35, 0.75, 1.15]) { const l = Math.hypot(X - last[0], Y - last[1]), b = box(root, wire, l, 0.02, 0.02, (X + last[0]) / 2, (Y + last[1]) / 2 + k - 0.03, zf); b.rotation.z = Math.atan2(Y - last[1], X - last[0]); } last = [X, Y]; }
    c.pad({ x: P[0], z: zf, clear: true, r: 0, avoid: (wx, wz, k) => Math.abs(wz - zf) < 1.5 + k && Math.abs(wx - P[0]) < 205 });
    const X = -6, Z = 4, Y = c.h(X, Z), wd = plain(0x7a6448); c.clear(X, Z, 5); for (const a of [-1.6, 1.6]) for (const b of [-1.4, 1.4]) box(c.G, wd, 0.14, 2.6, 0.14, X + a, Y + 1.2, Z + b); const rf = box(c.G, plain(0x8b8f91, 0.4), 4.2, 0.07, 3.6, X, Y + 2.62, Z); rf.rotation.z = 0.09; box(c.G, wd, 2.6, 0.09, 0.45, X, Y + 0.48, Z + 0.7); for (const a of [-1.1, 1.1]) box(c.G, wd, 0.1, 0.5, 0.4, X + a, Y + 0.23, Z + 0.7);
  },
  // the border: a line cut through the forest down to the lake, a small stone obelisk in the middle of it
  north(c) {
    const st = plain(0xa8a69c), x = 2.2, z = 0.6, y = c.h(x, z); c.clear(x, z, 4); box(c.G, st, 0.95, 0.3, 0.95, x, y + 0.08, z); box(c.G, st, 0.55, 0.14, 0.55, x, y + 0.3, z); const ob = cyl(c.G, st, 0.18, 0.3, 1.35, x, y + 1.03, z, 4); ob.rotation.y = Math.PI / 4; const tip = cyl(c.G, st, 0.01, 0.18, 0.2, x, y + 1.8, z, 4); tip.rotation.y = Math.PI / 4;
    text(c, ['UNITED STATES'], 0.3, 0.1, '#9d9b91', '#2b2d29', x, y + 1.0, z - 0.225); text(c, ['CANADA'], 0.3, 0.1, '#9d9b91', '#2b2d29', x, y + 1.0, z + 0.225, 0);
    const w = plain(0x6f5a42), X = -2.6, Z = -1.4, Y = c.h(X, Z); c.clear(X, Z, 2.5); for (const s of [-0.62, 0.62]) box(c.G, w, 0.14, 2.1, 0.14, X + s, Y + 0.9, Z); box(c.G, w, 1.6, 0.95, 0.07, X, Y + 1.4, Z); text(c, ['CONTINENTAL DIVIDE TRAIL', 'NORTHERN TERMINUS', 'MEXICO 3,040 MILES'], 1.45, 0.8, '#5c4a33', '#f1e2b4', X, Y + 1.4, Z - 0.045);
    const P = c.world(0, 1); c.pad({ x: P[0], z: P[1], clear: true, r: 0, avoid: (wx, wz, k) => Math.abs(wz - P[1]) < 5.5 + Math.min(k, 2) && Math.abs(wx - P[0]) < 260 });
  },
  // a steel bear-proof box with jugs in it
  cache(c) {
    const st = plain(0x6e6f63, 0.5), x = 2.4, z = 0.6, y = c.h(x, z); c.clear(x, z, 3); box(c.G, st, 1.5, 0.75, 0.8, x, y + 0.36, z); box(c.G, plain(0x585a50, 0.5), 1.56, 0.06, 0.86, x, y + 0.76, z); box(c.G, plain(0x8b8d84, 0.3), 0.18, 0.05, 0.04, x, y + 0.5, z - 0.42); text(c, ['CDT WATER CACHE', 'FOR HIKERS'], 0.8, 0.3, '#1d4e89', '#f4efdf', x, y + 0.42, z - 0.415);
    const jug = plain(0xdfe8ea, 0.25), cap = plain(0x2f6fb0); for (let i = 0; i < 4; i++) { const X = x + 1.1 + (i % 2) * 0.24, Z = z - 0.2 + Math.floor(i / 2) * 0.26; cyl(c.G, jug, 0.08, 0.1, 0.26, X, c.h(X, Z) + 0.12, Z, 10); cyl(c.G, cap, 0.025, 0.025, 0.03, X, c.h(X, Z) + 0.265, Z, 8); }
  },
  summit(c) { const x = 2, z = 0.6; cairn(c.G, c.rock, x, c.h(x, z) + 0.1, z, 0.6, 4); const X = -1.7, Y = c.h(X, 0); c.clear(X, 0, 2); box(c.G, plain(0x7a6a54), 1.0, 0.36, 0.05, X, Y + 0.32, 0, 0, 0, 0); text(c, c.site.lines, 0.96, 0.33, '#6d5c46', '#efe0b4', X, Y + 0.32, -0.03); for (let i = 0; i < 26; i++) { const a = i / 26 * 5.2 + 0.5, r = 2.7, bx = 5.4 + Math.cos(a) * r, bz = 3 + Math.sin(a) * r; crag(c.G, c.rock, 0.36, 0.3, 0.3, bx, c.h(bx, bz) + 0.12 + (i % 2) * 0.24, bz, i, 0.35, a); } },
  // a little stone hut with a tin roof, wired down
  lookout(c) {
    const x = 6, z = 1, y = c.h(x, z), K = new Kit(14); c.flat(x, z, 3.4, y); c.clear(x, z, 5); K.at(x, y, z, -Math.PI / 2); K.box('stone', 0x8f867a, 3.6, 2.3, 3.2, 0, 1.05, 0); K.box('plank', 0x6b5a45, 0.95, 1.8, 0.08, -0.7, 0.95, 1.62); for (const X of [0.75]) { K.box('paint', 0xd9cdb4, 1.0, 0.85, 0.06, X, 1.35, 1.6); K.box('pane', 0xffffff, 0.85, 0.7, 0.05, X, 1.35, 1.64); } K.gable('metal', 0x7b7f80, 4.0, 3.5, 0.9, 0, 2.2, 0, 0.25, 'plank', 0x6b5a45);
    for (const s of [-1, 1]) for (const t of [-1, 1]) K.cyl('metal', 0x55585a, 0.012, 0.012, 3.4, s * 2.7, 1.2, t * 1.5, 5, 0, s * 0.65); K.build(mats(), c.G);
  },
  // the narrow-gauge railroad over Cumbres Pass: rails, a yellow depot, a water tank, and a black steam engine with two cars
  cumbres(c) {
    const [dx, dz] = placeAt(c, 37.01745, -106.4495), root = plainRoot(c), W = []; for (let o = -260; o <= 260; o += 5) W.push(D.pathPos(Math.max(0, Math.min(D.TOTAL_M, c.s + o)), {}));
    // a gently bent line through the pass, as close to the trail as it can lie without crossing it
    const m0 = W[W.length >> 1], a = W[W.length * 0.25 | 0], b = W[W.length * 0.75 | 0], hx = b.x - a.x, hz = b.z - a.z, hl = Math.hypot(hx, hz) || 1, ux = hx / hl, uz = hz / hl, lay = (off, turn) => { const o = []; for (let i = -40; i <= 40; i++) { const t = i * 4, q = turn * t * t / 900, cx = m0.x + ux * t - uz * (off + q), cz = m0.z + uz * t + ux * (off + q); o.push(V(cx, 0, cz)); } return o; }; let L = null, bd = 1e9;
    for (let off = 14; off < 90; off += 4) for (const sd of [1, -1]) for (const turn of [0, 1, -1, 2.5, -2.5]) { if (bd < off) continue; const l = lay(off * sd, turn * sd); let near = 1e9, steep = 0; for (const p of l) for (const w of W) near = Math.min(near, Math.hypot(w.x - p.x, w.z - p.z)); for (let i = 5; i < l.length; i += 5) steep = Math.max(steep, Math.abs(c.gy(l[i].x, l[i].z) - c.gy(l[i - 5].x, l[i - 5].z))); const v = off + steep * 6 + (near < 9 ? 500 : 0); if (v < bd || !L) { bd = v; L = l; } }
    for (const p of L) p.y = c.gy(p.x, p.z); for (let k = 0; k < 14; k++) for (let i = 1; i < L.length - 1; i++) L[i].y = (L[i - 1].y + L[i].y * 2 + L[i + 1].y) / 4; for (const p of L) p.y = Math.max(p.y, c.gy(p.x, p.z)) + 0.12;
    const cv = new THREE.CatmullRomCurve3(L), len = cv.getLength(), rail = plain(0x5d5650, 0.4), tie = plain(0x4a3d30), bal = plain(0x7b7166), n = Math.floor(len / 0.62), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), U = V(0, 1, 0), P = V(0, 0, 0), T = V(0, 0, 0); const ties = new THREE.InstancedMesh(white(new THREE.BoxGeometry(2.0, 0.16, 0.24)), tie, n), bed = new THREE.InstancedMesh(white(new THREE.BoxGeometry(3.1, 0.6, 0.66)), bal, n); ties.frustumCulled = bed.frustumCulled = false; ties.receiveShadow = bed.receiveShadow = true;
    for (let i = 0; i < n; i++) { cv.getPointAt(i / n, P); cv.getTangentAt(i / n, T); Q.setFromAxisAngle(U, Math.atan2(T.x, T.z)); ties.setMatrixAt(i, M.compose(P, Q, V(1, 1, 1))); bed.setMatrixAt(i, M.compose(V(P.x, P.y - 0.36, P.z), Q, V(1, 1, 1))); } root.add(ties, bed); for (const s of [-0.46, 0.46]) { const N = 120, r = []; for (let i = 0; i <= N; i++) { cv.getPointAt(i / N, P); cv.getTangentAt(i / N, T); r.push(V(P.x + T.z * s, P.y + 0.14, P.z - T.x * s)); } const g = white(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(r), N * 2, 0.045, 5)); root.add(new THREE.Mesh(g, rail)); }
    c.pad({ x: L[40].x, z: L[40].z, clear: true, r: 0, avoid: (x, z, k) => L.some((q) => Math.hypot(q.x - x, q.z - z) < 3.6 + Math.min(k, 1)) });
    const car = (u, build) => { const g = new THREE.Group(); cv.getPointAt(u, P); cv.getTangentAt(u, T); g.position.copy(P); g.position.y += 0.2; g.rotation.y = Math.atan2(T.x, T.z); g.rotation.x = -Math.asin(T.y) * 0; const K = new Kit(Math.round(u * 99)); build(K); K.build(mats(), g); root.add(g); return g; }, blk = 0x1d1e20, wheels = (K, Z, r) => { for (const z of Z) for (const s of [-0.5, 0.5]) K.cyl('metal', 0x2b2c2e, r, r, 0.1, s, r, z, 16, 0, Math.PI / 2); };
    // park the train where the line runs clear of the path
    let TANK, U0 = 0.5, best = -1; for (let i = 0; i <= 60; i++) { const u = 0.22 + i / 60 * 0.7; let near = 1e9; for (let k = -30; k <= 6; k += 3) { const v = u + k / len; if (v < 0.01 || v > 0.99) { near = 0; break; } cv.getPointAt(v, P); for (let o = -170; o <= 170; o += 4) { const q = D.pathPos(Math.max(0, Math.min(D.TOTAL_M, c.s + o)), {}); near = Math.min(near, Math.hypot(q.x - P.x, q.z - P.z)); } } const v = near < 8 ? near : 1000 - near; if (v > best) { best = v; U0 = u; } }
    const eng = car(U0, (K) => { K.cyl('metal', blk, 0.72, 0.72, 5.2, 0, 1.75, 1.2, 20, Math.PI / 2); K.cyl('metal', 0x33353a, 0.74, 0.74, 0.7, 0, 1.75, 4.0, 20, Math.PI / 2); K.cyl('metal', blk, 0.24, 0.19, 1.0, 0, 2.85, 3.7, 14); K.cyl('metal', blk, 0.3, 0.34, 0.6, 0, 2.6, 2.1, 14); K.cyl('metal', blk, 0.27, 0.31, 0.5, 0, 2.55, 0.8, 14); K.box('metal', blk, 2.1, 1.9, 1.9, 0, 2.2, -2.2); K.box('metal', 0x26282b, 2.4, 0.1, 2.4, 0, 3.2, -2.2); K.box('pane', 0xffffff, 2.14, 0.6, 0.8, 0, 2.55, -2.1); K.box('metal', 0x26282b, 1.6, 0.35, 7.4, 0, 1.0, 0.6); wheels(K, [-1.2, 0, 1.2, 2.4], 0.52); wheels(K, [3.7], 0.34); const cow = K.box('metal', 0x3a3c40, 1.7, 0.7, 0.5, 0, 0.5, 4.75, 0, -0.5); K.cyl('metal', 0xd8c37a, 0.15, 0.15, 0.2, 0, 2.7, 4.3, 12, Math.PI / 2); K.box('metal', blk, 1.9, 1.7, 4.2, 0, 1.75, -5.7); K.box('stone', 0x18181a, 1.6, 0.4, 3.0, 0, 2.7, -5.6); wheels(K, [-7, -5.9, -4.6], 0.34); });
    for (const u of [U0 - 13.5 / len, U0 - 25.5 / len]) if (u > 0.02) car(u, (K) => { K.box('siding', 0xc89a2c, 2.3, 2.0, 10.6, 0, 1.95, 0); K.box('roof', 0x4c4a47, 2.6, 0.25, 11, 0, 3.05, 0); K.box('roof', 0x4c4a47, 1.3, 0.35, 10.4, 0, 3.3, 0); K.box('metal', 0x2b2c2e, 1.7, 0.3, 10.8, 0, 0.8, 0); for (let i = 0; i < 9; i++) for (const s of [-1, 1]) K.box('pane', 0xffffff, 0.05, 0.85, 0.75, s * 1.16, 2.25, -4.4 + i * 1.1); wheels(K, [-4.2, -3, 3, 4.2], 0.34); });
    const sm = steam(eng, 16, { x: 0, y: 3.3, z: 3.7, r: 0.1, wide: 1.1, top: 8, life: 6, size: 1.6, op: 0.42 }); c.ticks.push((t) => sm(t, 1, 0.55 * daylight()));
    { const pt = (u, o) => { cv.getPointAt(u, P); cv.getTangentAt(u, T); const far = Math.hypot(P.x + T.z * o - m0.x, P.z - T.x * o - m0.z) > Math.hypot(P.x - T.z * o - m0.x, P.z + T.x * o - m0.z) ? 1 : -1; return c.local(P.x + T.z * o * far, P.z - T.x * o * far); }, depot = pt(U0 > 0.5 ? U0 - 0.42 : U0 + 0.3, 8), tk = c.local(P.x, P.z), faceD = Math.atan2(tk[0] - depot[0], tk[1] - depot[1]); TANK = pt(U0 > 0.5 ? U0 - 0.27 : U0 + 0.16, 5.4); const [g, K] = houseAt(c, ...depot, 8, 77, 0, faceD); K.box('siding', 0xd6a93a, 12, 3.2, 6, 0, 1.6, 0); K.box('siding', 0x7a4a22, 12.1, 1.0, 6.1, 0, 0.5, 0); K.gable('roof', 0x6a4a3a, 13.4, 7.6, 2.3, 0, 3.1, 0, 0.6, 'siding', 0xd6a93a); for (const X of [-4, -1.4, 3.6]) { K.box('paint', 0x7a4a22, 1.2, 1.5, 0.08, X, 1.95, 3.02); K.box('pane', 0xffffff, 1.0, 1.3, 0.06, X, 1.95, 3.06); } K.box('plank', 0x7a4a22, 1.1, 2.1, 0.08, 1.2, 1.05, 3.03); K.build(mats(), g); const p = label(['CUMBRES', 'ELEV. 10,015 FT'], 3, 0.8, '#f3ead0', '#2b2b2b'); p.position.set(0, 3.9, 3.95); p.userData.text = 1; g.add(p); }
    { const [X, Z] = TANK, Y = c.h(X, Z), K = new Kit(5); c.clear(X, Z, 6); K.at(X, Y, Z, 0); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283; K.box('plank', 0x6b4a34, 0.3, 4.2, 0.3, Math.cos(a) * 1.9, 2, Math.sin(a) * 1.9); } K.cyl('siding', 0x8d3a2a, 2.5, 2.6, 4, 0, 6, 0, 24); K.cyl('roof', 0x5a4438, 0.1, 2.9, 1.3, 0, 8.6, 0, 24); K.build(mats(), c.G); }
  },
  // a gold-rush town: log shops and false fronts on both sides of a dirt street
  ghosttown(c) {
    const NAMES = [['SOUTH PASS HOTEL', 0x8a8172, 1], ['CARISSA SALOON', 0x9a5a3a, 1], ['SMITH-SHERLOCK CO.', 0xcfc3a6, 1], ['EXCHANGE BANK', 0x7b8a86, 1], ['LIVERY', 0x7a6248, 0], ['JAIL', 0x6b5a48, 0], ['SCHOOL', 0xe2dccb, 0], ['BLACKSMITH', 0x6f5d49, 0]], [cx, cz] = placeAt(c, 42.46803, -108.79974), at = Math.abs(cx) < 120 ? [cx, cz] : [40, 0], al = Math.atan2(0, 1);
    NAMES.forEach(([n, col, front], i) => { const s = i % 2 ? 1 : -1, x = at[0] + (at[0] < 0 ? -6 : 6) + s * 8.5, z = at[1] - 24 + Math.floor(i / 2) * 15, w = 7.4 + (i * 3 % 4) * 0.6, d = 9, [g, K] = houseAt(c, x, z, 6, 40 + i, 0, s > 0 ? -Math.PI / 2 : Math.PI / 2);
      K.box(front ? 'siding' : 'plank', col, w, 3.4, d, 0, 1.6, 0); K.gable('roof', 0x6a5848, d, w, 1.9, 0, 3.25, 0, 0.3, front ? 'siding' : 'plank', col); if (front) { K.box('siding', col, w + 0.3, 5.2, 0.25, 0, 2.6, d / 2 + 0.05); K.box('paint', 0xefe6cf, w + 0.6, 0.25, 0.5, 0, 5.25, d / 2 + 0.05); }
      for (const X of [-w * 0.3, w * 0.3]) { K.box('paint', 0xefe6cf, 1.35, 1.7, 0.08, X, 1.75, d / 2 + 0.2); K.box('pane', 0xffffff, 1.1, 1.45, 0.06, X, 1.75, d / 2 + 0.24); } K.box('plank', 0x4f3c2c, 1.1, 2.2, 0.08, 0, 1.1, d / 2 + 0.2); K.box('plank', 0x8d7c66, w + 0.4, 0.2, 2.2, 0, 0.08, d / 2 + 1.2); if (front) { K.box('roof', 0x7a6a58, w + 0.4, 0.1, 2.4, 0, 3.0, d / 2 + 1.25, 0, 0.12); for (const X of [-w / 2, w / 2]) K.box('plank', 0x8d7c66, 0.14, 2.9, 0.14, X, 1.5, d / 2 + 2.2); }
      K.build(mats(), g); const p = label([n], Math.min(w - 0.6, n.length * 0.34 + 1), 0.62, front ? '#efe6cf' : '#5b4a38', front ? '#4a2f1c' : '#efe0b4'); p.position.set(0, front ? 4.3 : 2.9, d / 2 + (front ? 0.21 : 0.12)); p.userData.text = 1; g.add(p); });
  },
  // a tree with a board on it, where one creek becomes two
  waters(c) { const w = plain(0x5f4a36), x = 1.9, z = 0.8, y = c.h(x, z); c.clear(x, z, 2.5); cyl(c.G, w, 0.2, 0.27, 3.2, x, y + 1.4, z, 12); box(c.G, plain(0x7a5f42), 1.7, 0.75, 0.06, x, y + 1.95, z - 0.27); text(c, ['PARTING OF THE WATERS', '← ATLANTIC 3,488 MI', 'PACIFIC 1,353 MI →'], 1.6, 0.68, '#6b4f33', '#f4e8c6', x, y + 1.95, z - 0.31); },
  pools(c) { const R = c.R; let n = 0; if (c.site.big) { pool(c, 11, 2, 3.6, c.ticks); n = 1; } for (let k = 0; k < 160 && n < c.site.n; k++) { const x = (R() < 0.5 ? -1 : 1) * (7 + R() * 24), z = (R() - 0.5) * 90, r = 0.8 + R() * 1.9, W = c.world(x, z); let near = 1e9; for (let o = -60; o <= 60; o += 4) { const q = D.pathPos(Math.max(0, Math.min(D.TOTAL_M, c.s + o)), {}); near = Math.min(near, Math.hypot(q.x - W[0], q.z - W[1])); } if (near < r * 1.6 + 3 || Math.abs(c.h(x + 3, z) - c.h(x - 3, z)) > 1.6) continue; pool(c, x, z, r, c.ticks); n++; } },
  // Old Faithful: a low cone of sinter that steams, gurgles, and goes up 140 feet. The benches, the boardwalk, and the great log inn
  oldfaithful(c) {
    const [x, z] = placeAt(c, 44.46047, -110.82815), y = c.h(x, z), sin = plain(0xcfc8b8, 0.95), wd = plain(0x8d7b66), G = c.G; c.clear(x, z, 34); c.flat(x, z, 12, y);
    for (let i = 0; i < 4; i++) cyl(G, sin, 7.5 - i * 2.1, 9.6 - i * 2.2, 0.42, x, y + 0.1 + i * 0.36, z, 40); for (let i = 0; i < 18; i++) { const a = i * 2.4, r = 1 + (i % 5) * 0.55; crag(G, sin, 0.6, 0.28, 0.5, x + Math.cos(a) * r, y + 1.35, z + Math.sin(a) * r, i, 0.3, a); }
    const face = Math.atan2(-x, -z), R0 = 30; for (let i = -13; i <= 13; i++) { const a = face + i * 0.085, X = x + Math.sin(a) * R0, Z = z + Math.cos(a) * R0, Y = c.h(X, Z); const b = box(G, wd, 2.7, 0.14, 3.0, X, Y + 0.14, Z, a); if (i % 2 === 0) { box(G, plain(0x6f5d49), 2.1, 0.08, 0.42, X, Y + 0.62, Z, a); for (const s of [-0.8, 0.8]) box(G, plain(0x5a4a3a), 0.12, 0.45, 0.36, X + Math.cos(a) * s, Y + 0.38, Z - Math.sin(a) * s, a); } }
    const wisp = steam(G, 10, { x, y: y + 1.4, z, r: 0.5, wide: 1.6, top: 7, life: 7, size: 1.9, op: 0.3 }), jet = steam(G, 44, { x, y: y + 1.2, z, r: 0.35, wide: 2.3, top: 40, life: 2.6, size: 4.2, op: 0.8, jet: 1 }), cloud = steam(G, 26, { x, y: y + 12, z, r: 3, wide: 9, top: 34, life: 8, size: 13, op: 0.4 }); let t0 = null, k = 0;
    c.ticks.push((t) => { if (t0 === null) t0 = t + 25; if (GEYSER.now) { GEYSER.now = 0; t0 = t; } const e = t - t0; if (e > 40) t0 = t + 150; const want = e < 0 || e > 40 ? 0 : e < 5 ? 0.18 + 0.12 * Math.sin(e * 5) : e < 28 ? 0.92 + 0.08 * Math.sin(t * 2.1) : Math.max(0, (40 - e) / 12); k += (want - k) * 0.06; const l = daylight(); wisp(t, 1, l); jet(t, k, l); cloud(t, k > 0.3 ? k : k * 0.4, l); });
    { const [g, K] = house(c, 44.4599, -110.8313, 26, 2032); const lg = 0x5f432e, rf = 0x4c3b30; wing(K, { len: 30, dep: 30, fl: 1, wall: lg, roof: rf, pitch: 0.95, kind: 'plank', every: 4.2, stoneH: 1.8 }); wing(K, { len: 34, dep: 13, fl: 3, x: -31, z: 3, wall: lg, roof: rf, kind: 'roof' }); wing(K, { len: 34, dep: 13, fl: 3, x: 31, z: 3, wall: lg, roof: rf, kind: 'roof' });
      for (const s of [-1, 1]) for (const [X, Y] of [[-9, 8.5], [-3, 8.5], [3, 8.5], [9, 8.5], [-5, 14], [5, 14]]) { const Z = s * (15 - (Y - 5) * 0.52 * 1.05); K.box('roof', lg, 2.2, 2.2, 3, X, Y, Z); K.box('paint', 0xd9cdb4, 1.4, 1.5, 0.08, X, Y, Z + s * 1.5); K.box('pane', 0xffffff, 1.2, 1.3, 0.06, X, Y, Z + s * 1.55); K.box('roof', rf, 2.9, 0.18, 3.5, X, Y + 1.25, Z + s * 0.1, 0, s * 0.2); }
      K.box('plank', 0x4a3626, 9, 0.5, 9, 0, 33.6, 0); for (const X of [-4, 0, 4]) { K.cyl('metal', 0x55504a, 0.08, 0.1, 8, X, 37, 0, 6); K.box('paint', [0xb23b3b, 0x2f5f9f, 0xd9b23b][(X + 4) / 4], 2, 1, 0.05, X + 1, 40, 0); } K.box('stone', 0x7a7066, 3, 8, 3, 6, 32, 2); for (const X of [-6, 6]) for (const Y of [0]) K.cyl('plank', lg, 0.35, 0.4, 4.6, X, 2.3, 19, 8); K.box('plank', 0x5a4632, 15, 0.5, 7, 0, 4.6, 17.6); K.build(mats(), g); }
  },
  // the big brown hotel on Swiftcurrent Lake, all balconies and gables
  manyglacier(c) {
    const [x, z] = placeAt(c, 48.7968, -113.6579), w = Math.abs(x) < 34 ? (x < 0 ? -34 : 34) : x, [g, K] = houseAt(c, w, z, 24, 3005), q = { wall: 0x5a3f2b, trim: 0xe7d9a8, roof: 0x4b4640, base: 0x7d776c, fl: 4, pitch: 0.55, stoneH: 1.6 };
    wing(K, { ...q, len: 40, dep: 15 }); wing(K, { ...q, len: 34, dep: 13, x: -39, z: -4, ry: 0.18, fl: 3 }); wing(K, { ...q, len: 34, dep: 13, x: 39, z: -4, ry: -0.18, fl: 3 }); for (const X of [-12, 0, 12]) wing(K, { ...q, len: 17, dep: 8, x: X, z: 0, ry: Math.PI / 2, pitch: 0.75 });
    for (let f = 1; f < 4; f++) { K.box('plank', 0x6b4c33, 38, 0.16, 2, 0, 1.6 + f * 3, 9.3); K.box('paint', 0xc9a25a, 38, 0.1, 0.1, 0, 2.6 + f * 3, 10.2); for (let i = 0; i < 40; i++) K.box('paint', 0xc9a25a, 0.09, 0.9, 0.06, -18.7 + i * 0.96, 2.15 + f * 3, 10.2); } K.build(mats(), g);
  },
  // Granite Park Chalet, 1914: two floors of rough stone, a balcony, a long roof
  chalet(c) {
    const [g, K] = house(c, 48.77016, -113.76972, 11, 1914); wing(K, { len: 19, dep: 10, fl: 2, wall: 0x857a6a, base: 0x7a7063, roof: 0x5b3a30, kind: 'stone', pitch: 0.42, stoneH: 0.6 }); K.box('plank', 0x6b4c33, 19, 0.16, 2, 0, 3.6, 5.9); for (let i = 0; i < 7; i++) K.box('plank', 0x5a3f2b, 0.18, 6.4, 0.18, -9.2 + i * 3.07, 3.2, 6.8); K.box('plank', 0x6b4c33, 19, 0.1, 0.1, 0, 4.6, 6.8); K.box('stone', 0x7a7063, 1.2, 4, 1.2, 5, 9, 0);
    const X = 15; K.box('stone', 0x857a6a, 7, 2.6, 5, X, 1.2, -3); K.gable('roof', 0x5b3a30, 7.6, 5.4, 1.6, X, 2.5, -3, 0.4, 'stone', 0x857a6a); K.build(mats(), g);
  }
};
