// Five biomes: ground, path, scenery, obstacles, sky. Everything is generated, no image files.
import * as THREE from 'three';
import { S, CO, CY, BX, CA, TO, paint, shade, merge, detail } from './chars.js';

export const L = 140;             // length of one ground chunk (two copies leapfrog)
export const BIOMES = [
  { id: 'meadow', top: '#2f86e8', mid: '#8fd0ff', low: '#fff0cf', sun: [0.55, 0.5, -0.6], sunCol: '#fff1cf', sunI: 3.1, hemi: ['#cfeaff', '#7fa04a', 1.0], env: 0.5, fog: ['#c7e6fb', 38, 125],
    g1: '#62b83c', g2: '#8fd04b', g3: '#4b9a35', path: '#e2b878', edge: '#f3e6cd', liquid: ['#1c8fd8', '#7fe3ff', 0], mount: ['#7fb0d8', '#ffffff'], cloud: '#ffffff', amb: 'petal', rim: '#9fd6ff', bloom: 0.18 },
  { id: 'canyon', top: '#4b2a7a', mid: '#ff7a4a', low: '#ffd37a', sun: [0.85, 0.2, -0.35], sunCol: '#ffb066', sunI: 3.4, hemi: ['#ffc7a0', '#a0522d', 0.85], env: 0.4, fog: ['#ff9d66', 34, 120],
    g1: '#d9763c', g2: '#eb9a52', g3: '#b9542c', path: '#f2b06a', edge: '#c4602f', liquid: null, mount: ['#b04a4a', '#e88457'], cloud: '#ffc3a0', amb: 'dust', rim: '#ff7a9a', bloom: 0.3 },
  { id: 'crystal', top: '#1b1147', mid: '#6b3fb5', low: '#ff8ec7', sun: [0.6, 0.35, 0.6], sunCol: '#ffc2f0', sunI: 2.2, hemi: ['#b79cff', '#3a2a6a', 1.1], env: 0.45, fog: ['#8a55c4', 30, 112],
    g1: '#5a3f9c', g2: '#7a55c2', g3: '#3f2c78', path: '#a68ae0', edge: '#d9c5ff', liquid: ['#17c9c0', '#b6fff4', 1.3], mount: ['#4b2f8f', '#c58bff'], cloud: '#c9a0f0', amb: 'firefly', rim: '#5ff5ff', bloom: 0.5, stars: 0.6 },
  { id: 'snow', top: '#050b2a', mid: '#12306b', low: '#3f7fb0', sun: [0.45, 0.6, -0.65], sunCol: '#cfe2ff', sunI: 2.3, hemi: ['#8fb4ff', '#31456e', 1.0], env: 0.4, fog: ['#24497c', 32, 118],
    g1: '#d5e6fa', g2: '#ffffff', g3: '#a9c4e6', path: '#9db9dc', edge: '#f4faff', liquid: ['#2f7fc4', '#c6f2ff', 0.25], mount: ['#33558c', '#eaf5ff'], cloud: '#5d7fb5', amb: 'snow', rim: '#6affd0', bloom: 0.42, stars: 1, aurora: 1 },
  { id: 'lava', top: '#120308', mid: '#5a0f14', low: '#ff5a1f', sun: [0.7, 0.4, 0.5], sunCol: '#ffb08a', sunI: 2.3, hemi: ['#ffb59a', '#6a2a2a', 1.7], env: 0.35, fog: ['#6b1a16', 28, 110],
    g1: '#4a2a30', g2: '#63363a', g3: '#2e1a22', path: '#7d5552', edge: '#33202a', liquid: ['#ff3d00', '#ffd24a', 2.6], mount: ['#2a1118', '#ff5a1f'], cloud: '#54202a', amb: 'ember', rim: '#ff5a2a', bloom: 0.55, stars: 0.25 },
];
const rng = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const gem = (c, r, h, x, y, z, rx = 0, rz = 0, boost = 1) => { const g = merge([paint(new THREE.CylinderGeometry(r * 0.75, r, h * 0.7, 6), c, 0, h * 0.35, 0, 1, 1, 1, 0, 0, 0, boost), paint(new THREE.ConeGeometry(r * 0.75, h * 0.3, 6), c, 0, h * 0.85, 0, 1, 1, 1, 0, 0, 0, boost)]);
  g.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, 0, rz)).setPosition(x, y, z)); g.computeVertexNormals(); return g; };
const rock = (c, r, x, y, z, sy = 0.7, seed = 1) => { const g = new THREE.IcosahedronGeometry(r, 1); const p = g.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const n = 1 + 0.22 * Math.sin(v.x * 9.1 / r * 0.3 + seed) * Math.cos(v.z * 7.3 / r * 0.3 + seed * 2) + 0.12 * Math.sin(v.y * 5 / r + seed * 3); p.setXYZ(i, v.x * n, v.y * n * sy, v.z * n); } g.computeVertexNormals(); return paint(g, c, x, y, z); };

// ---------- obstacles: [solid geometry, glowing geometry or null]. Origin at the front edge (x=0..w), centred on z ----------
function cactus(x, z, h, c, rib) {
  const r = h * 0.14 + 0.06, o = [CA(c, r, h - r * 2, x, h / 2, z)];
  for (let i = 0; i < 5; i++) { const a = i / 5 * 6.283; o.push(CA(rib, 0.035, h - r * 2.2, x + Math.cos(a) * r * 0.95, h / 2, z + Math.sin(a) * r * 0.95)); }
  const ar = r * 0.62, y1 = h * 0.45, y2 = h * 0.58, w = r + 0.3;
  o.push(CA(c, ar, 0.3, x, y1, z + w * 0.75, Math.PI / 2), CA(c, ar, h * 0.2, x, y1 + h * 0.13, z + w + 0.12), CA(c, ar, 0.3, x, y2, z - w * 0.75, Math.PI / 2), CA(c, ar, h * 0.16, x, y2 + h * 0.11, z - w - 0.12));
  o.push(S('#ff5c93', 0.17, x, h + 0.03, z, 1, 0.7, 1), S('#ffd23f', 0.08, x, h + 0.14, z));
  return o;
}
export function obstacleGeo(b, type) { detail(0.6); try { return obstacleGeo0(b, type); } finally { detail(1); } }
function obstacleGeo0(b, type) {
  const big = type === 1, rows = type === 2 ? [0.55, 2.0] : [big ? 0.7 : 0.5], solid = [], glow = [];
  rows.forEach((x, ri) => {
    const H = big ? 3.35 : ri ? 1.85 : 2.15;
    [-1.15, 0, 1.15].forEach((z, i) => {
      const h = H * (i === 1 ? 1 : 0.76 + 0.06 * ((ri + i) % 2));
      if (b.id === 'meadow' || b.id === 'canyon') solid.push(...cactus(x, z, h, b.id === 'meadow' ? '#2f9e4f' : '#4f9a57', b.id === 'meadow' ? '#79d67a' : '#93d08a'));
      else {
        const [c, c2, gl] = { crystal: ['#b04dff', '#ff7ae0', 1.15], snow: ['#8fd8ff', '#d8f6ff', 0.95], lava: ['#2b1a22', '#ff5a1f', 2.4] }[b.id];
        const main = b.id === 'lava' ? solid : glow;
        main.push(gem(c, 0.42 * (big ? 1.1 : 1), h, x, -0.05, z, 0, 0, b.id === 'lava' ? 1 : gl * 0.8), gem(c, 0.24, h * 0.62, x + 0.1, -0.05, z + 0.42, 0.3, 0, b.id === 'lava' ? 1 : gl * 0.65), gem(c, 0.22, h * 0.55, x - 0.1, -0.05, z - 0.4, -0.32, 0, b.id === 'lava' ? 1 : gl * 0.65));
        if (b.id === 'lava') { for (let k = 0; k < 4; k++) glow.push(TO(shade(c2, 0).multiplyScalar(gl), 0.37 * (big ? 1.1 : 1), 0.035, x, 0.3 + k * h * 0.17, z, Math.PI / 2 + 0.25 * (k % 2 ? 1 : -1), 0.2)); glow.push(gem(shade(c2, 0.2).multiplyScalar(2), 0.13, 0.45, x, h - 0.45, z)); }
      }
    });
    solid.push(rock(b.id === 'snow' ? '#eef6ff' : b.g3, 0.5, x, 0, -0.62, 0.45, 1 + ri), rock(b.id === 'snow' ? '#dbe9fa' : b.g3, 0.42, x + 0.1, 0, 0.6, 0.5, 4 + ri));
  });
  return [merge(solid.map(g => { if (!g.attributes.normal) g.computeVertexNormals(); return g; })), glow.length ? merge(glow) : null];
}
export function birdGeo(high) { detail(0.62); try { return birdGeo0(high); } finally { detail(1); } }
function birdGeo0(high) {
  const c = high ? '#ff3f55' : '#2f9bff', lt = shade(c, 0.6), dk = shade(c, -0.35);
  const body = merge([S(c, 0.62, 0, 0, 0, 1.45, 0.85, 0.95), S(lt, 0.48, -0.1, -0.12, 0, 1.4, 0.8, 0.9), S(c, 0.46, -0.95, 0.25, 0), CO('#ffb52e', 0.2, 0.65, -1.5, 0.2, 0, 0, 0, Math.PI / 2), CO(dk, 0.36, 0.9, 1.1, 0.05, 0, 0, 0, -Math.PI / 2 - 0.15),
    ...(high ? [CO(dk, 0.17, 0.7, -0.6, 0.72, 0, 0, 0, -0.9)] : [CO(dk, 0.12, 0.4, -0.9, 0.75, 0, 0, 0, -0.3)]),
    ...[-1, 1].flatMap(s => [S('#fff', 0.17, -1.12, 0.38, 0.27 * s), S('#111', 0.1, -1.22, 0.4, 0.33 * s), BX(dk, 0.36, 0.08, 0.1, -1.1, 0.58, 0.28 * s, 0.03, 0, 0, 0.35)])]);
  const wing = merge([S(c, 0.7, 0, 0, 0.8, 0.62, 0.13, 1.35), S(dk, 0.5, 0.18, -0.02, 1.35, 0.75, 0.12, 1.25), S(lt, 0.25, -0.15, 0.06, 0.75, 0.8, 0.2, 2)]);
  return { body, wing };
}
export function flagGeo(w) {
  const o = [], n = Math.round(w / 0.55), dx = w / n;
  for (const s of [-1, 1]) { o.push(CY('#f7f7ff', 0.16, 0.2, 7, 0, 3.5, s * (w / 2 + 0.3)), S('#ffc62e', 0.34, 0, 7.15, s * (w / 2 + 0.3))); }
  for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) o.push(BX((i + j) % 2 ? '#ffffff' : '#15151f', 0.16, 0.5, dx, 0, 6.5 - j * 0.5, -w / 2 + dx * (i + 0.5), 0.01));
  for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) o.push(BX((i + j) % 2 ? '#ffffff' : '#15151f', 0.5, 0.05, dx, j * 0.5 - 0.5, 0.05, -w / 2 + dx * (i + 0.5), 0.01));
  return merge(o);
}

// ---------- scenery ----------
function scenery(b) { detail(0.42); try { return scenery0(b); } finally { detail(1); } }
function scenery0(b) {
  const T = [];     // {solid, glow, n, near, far, s:[min,max], shadow}
  const add = (solid, glow, n, near, far, s, shadow = true) => T.push({ solid: solid && merge(solid), glow: glow && merge(glow), n, near, far, s, shadow });
  if (b.id === 'meadow') {
    const tree = (c1, c2) => [CY('#8a5a34', 0.28, 0.42, 2.4, 0, 1.2, 0), S(c1, 1.7, 0, 3.6, 0), S(c2, 1.25, 0.9, 3.0, 0.6), S(c1, 1.2, -0.9, 3.1, -0.5), S(c2, 1.05, 0.1, 4.75, 0.2)];
    add(tree('#3f9e3a', '#62c04b'), null, 16, 7, 42, [0.9, 1.7]); add(tree('#ff9ecb', '#ffc4e0'), null, 7, 7, 34, [0.8, 1.35]);
    add([rock('#b9c0c8', 0.8, 0, 0.2, 0)], null, 16, 3, 30, [0.4, 1.2]);
    add([0, 1, 2, 3, 4].map(i => CO(i % 2 ? '#7fd04a' : '#4fae37', 0.07, 0.6, Math.cos(i * 1.3) * 0.16, 0.26, Math.sin(i * 1.3) * 0.16, 0.25 * Math.sin(i * 1.3), 0, -0.25 * Math.cos(i * 1.3), 4)), null, 330, 0.3, 24, [0.7, 1.7], false);
    for (const c of ['#ff5d7a', '#ffd23f', '#ffffff']) add([CY('#4fae37', 0.03, 0.03, 0.55, 0, 0.27, 0, 0, 0, 0, 5), ...[0, 1, 2, 3, 4].map(i => S(c, 0.11, Math.cos(i * 1.257) * 0.13, 0.56, Math.sin(i * 1.257) * 0.13)), S('#ffb52e', 0.09, 0, 0.6, 0)], null, 34, 0.3, 14, [0.8, 1.5], false);
  } else if (b.id === 'canyon') {
    add([0, 1, 2, 3].map(i => rock(['#c25a30', '#e07b43', '#b34d2a', '#e88a4f'][i], 3.4 - i * 0.35, 0, 1.2 + i * 1.9, 0, 0.55, i * 2)), null, 9, 15, 48, [0.8, 1.9]);
    add(cactus(0, 0, 4.4, '#4f8a4e', '#86b878'), null, 12, 5, 30, [0.7, 1.2]);
    add([rock('#c9683a', 0.8, 0, 0.2, 0)], null, 34, 2, 34, [0.35, 1.5]);
    add([0, 1, 2, 3, 4, 5].map(i => CO(i % 2 ? '#d9b45a' : '#b98a3a', 0.06, 0.7, Math.cos(i) * 0.14, 0.28, Math.sin(i) * 0.14, 0.4 * Math.sin(i), 0, -0.4 * Math.cos(i), 4)), null, 130, 0.3, 24, [0.7, 1.7], false);
  } else if (b.id === 'crystal') {
    const cr = (c, k) => [gem(c, 0.75, 4.6, 0, -0.2, 0, 0, 0, k), gem(c, 0.5, 3, 0.7, -0.2, 0.3, 0.2, -0.4, k * 0.8), gem(c, 0.42, 2.5, -0.6, -0.2, -0.3, -0.25, 0.4, k * 0.8)];
    add(null, cr('#a64dff', 0.85), 13, 6, 36, [0.6, 1.8]); add(null, cr('#27d8e8', 0.8), 10, 5, 32, [0.4, 1.3]);
    const mush = (c) => [[CY('#f2e6ff', 0.2, 0.32, 1.8, 0, 0.9, 0), S(c, 1.1, 0, 1.75, 0, 1, 0.62, 1)], [S('#fff0b8', 0.17, 0.5, 2.25, 0.4), S('#fff0b8', 0.13, -0.5, 2.25, 0.35), S('#fff0b8', 0.15, 0.1, 2.38, -0.45), TO('#ff9ef0', 0.75, 0.07, 0, 1.52, 0, Math.PI / 2)]];
    add(...mush('#ff4fa8'), 14, 3, 26, [0.5, 1.6]); add(...mush('#5b6bff'), 10, 3, 26, [0.4, 1.1]);
    add([0, 1, 2, 3].map(i => CO('#8d6be8', 0.06, 0.65, Math.cos(i * 1.6) * 0.13, 0.28, Math.sin(i * 1.6) * 0.13, 0.3 * Math.sin(i * 1.6), 0, -0.3 * Math.cos(i * 1.6), 4)), null, 210, 0.3, 22, [0.7, 1.6], false);
  } else if (b.id === 'snow') {
    add([CY('#6b4632', 0.25, 0.34, 1.2, 0, 0.6, 0), ...[0, 1, 2].flatMap(i => [CO('#1f6e5c', 1.75 - i * 0.42, 1.9, 0, 1.75 + i * 1.15, 0), CO('#f6fbff', 1.35 - i * 0.36, 1.35, 0, 2.08 + i * 1.17, 0)])], null, 30, 6, 44, [0.8, 1.9]);
    add([rock('#eef5ff', 0.95, 0, 0.15, 0, 0.55)], null, 36, 1.5, 30, [0.4, 1.6]);
    add([S('#fff', 0.8, 0, 0.7, 0), S('#fff', 0.58, 0, 1.75, 0), S('#fff', 0.42, 0, 2.5, 0), CO('#ff8a2a', 0.09, 0.5, -0.55, 2.5, 0, 0, 0, Math.PI / 2), S('#111', 0.06, -0.36, 2.65, 0.15), S('#111', 0.06, -0.36, 2.65, -0.15), TO('#e23b4e', 0.36, 0.11, 0, 2.15, 0, Math.PI / 2), CY('#22242e', 0.32, 0.32, 0.5, 0, 3.05, 0), CY('#22242e', 0.52, 0.52, 0.07, 0, 2.82, 0)], null, 3, 4, 12, [0.9, 1.3]);
    add([CY('#4b3a34', 0.07, 0.09, 2.4, 0, 1.2, 0), BX('#4b3a34', 0.44, 0.08, 0.44, 0, 2.8, 0, 0.03)], [BX('#ffb44a', 0.32, 0.4, 0.32, 0, 2.55, 0, 0.05)], 9, 1.2, 1.9, [1, 1.1]);
    add(null, [gem('#7fd8ff', 0.4, 2.2, 0, -0.2, 0, 0, 0, 0.85), gem('#bdf0ff', 0.28, 1.4, 0.45, -0.2, 0.2, 0.2, -0.3, 0.8)], 10, 4, 24, [0.5, 1.4]);
  } else {
    add([rock('#2c1a22', 1.6, 0, 1.2, 0, 1.5), rock('#3a222a', 1.1, 1.1, 0.5, 0.6, 1.1, 4)], [TO(shade('#ff5a1f', 0).multiplyScalar(2.2), 1.2, 0.07, 0, 0.9, 0, Math.PI / 2 + 0.2), TO(shade('#ff7a1f', 0).multiplyScalar(2), 0.9, 0.05, 0.05, 2.1, 0, Math.PI / 2 - 0.25)], 16, 8, 42, [0.7, 2.1]);
    add([rock('#3a2229', 0.8, 0, 0.2, 0)], null, 44, 1.5, 32, [0.35, 1.5]);
    add([CY('#241419', 0.16, 0.36, 3, 0, 1.5, 0), CY('#241419', 0.07, 0.15, 1.6, 0.5, 2.7, 0, 0, 0, -0.8), CY('#241419', 0.06, 0.14, 1.5, -0.35, 3.1, 0.3, 0.6, 0, 0.6), CY('#241419', 0.05, 0.1, 1.1, 0.1, 3.5, -0.3, -0.6, 0, 0)], null, 13, 4, 28, [0.8, 1.5]);
    add(null, [CO(shade('#ff6a1f', 0).multiplyScalar(2.2), 0.13, 0.5, 0, 0.2, 0, 0, 0, 0, 5), CO(shade('#ffcf4a', 0).multiplyScalar(2), 0.07, 0.3, 0.05, 0.25, 0.1, 0, 0, 0, 5)], 26, 0.6, 18, [0.6, 1.6], false);
  }
  return T;
}

function pathTex(b) {
  const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'), r = rng(7), base = new THREE.Color(b.path);
  x.fillStyle = '#' + base.getHexString(); x.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 900; i++) { x.fillStyle = r() < 0.5 ? `rgba(0,0,0,${r() * 0.07})` : `rgba(255,255,255,${r() * 0.1})`; const s = 2 + r() * 9; x.beginPath(); x.ellipse(r() * 256, r() * 256, s, s * 0.6, r() * 3, 0, 7); x.fill(); }
  const N = 4, q = 256 / N;                      // worn paving stones
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const ox = (j % 2) * q / 2; x.fillStyle = `rgba(${r() < 0.5 ? '255,255,255' : '0,0,0'},${0.04 + r() * 0.1})`; for (const w of [0, -256]) { x.beginPath(); x.roundRect(i * q + ox + 4 + w, j * q + 4, q - 8, q - 8, 12); x.fill(); x.strokeStyle = 'rgba(0,0,0,.2)'; x.lineWidth = 3; x.stroke(); x.strokeStyle = 'rgba(255,255,255,.22)'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(i * q + ox + 14 + w, j * q + 6); x.lineTo(i * q + ox + q - 14 + w, j * q + 6); x.stroke(); } }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

export function buildGround(b, width, mats, density) {
  const root = new THREE.Group(), trash = [], hw = width / 2, r = rng(b.id.length * 97 + 5), P = Math.PI * 2 / L;
  const height = (x, z) => {
    const a = Math.abs(z) - hw - 0.3; if (a <= 0) return -0.03;
    const near = z > 0 ? 12 : 5;
    let h = smooth(near, near + 30, a) * (5 + 3.2 * Math.sin(P * 3 * x + z * 0.13) + 2.4 * Math.sin(P * 5 * x - z * 0.21));
    h += smooth(0, 3, a) * (0.22 * Math.sin(P * 14 * x + z * 1.1) + 0.16 * Math.sin(P * 23 * x - z * 0.7));
    if (b.liquid) { const c = 6.2 + 1.3 * Math.sin(P * 4 * x + (z > 0 ? 1 : 3)), dip = Math.max(0, 1 - Math.abs(a - c) / 3.1); h -= smooth(0, 1, dip) * 2.2; }
    return h;
  };
  const nx = 112, nz = 84, W = 128, geo = new THREE.PlaneGeometry(L, W, nx, nz); geo.rotateX(-Math.PI / 2);
  const p = geo.attributes.position, col = new Float32Array(p.count * 3), c1 = new THREE.Color(b.g1), c2 = new THREE.Color(b.g2), c3 = new THREE.Color(b.g3), c = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    let z = p.getZ(i); const u = z / (W / 2); z = Math.sign(u) * (W / 2) * Math.pow(Math.abs(u), 1.7); p.setZ(i, z);
    const x = p.getX(i), h = height(x, z); p.setY(i, h);
    const n = 0.5 + 0.5 * Math.sin(P * 9 * x + z * 0.6) * Math.cos(z * 0.9 - P * 6 * x);
    c.copy(c1).lerp(c2, n * 0.65 + smooth(3, 11, h) * 0.3).lerp(c3, smooth(0.2, -1.4, h) * 0.9 + (1 - n) * 0.18); col.set([c.r, c.g, c.b], i * 3);
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); geo.computeVertexNormals(); trash.push(geo);
  const tex = pathTex(b); tex.repeat.set(L / 5, width / 5); trash.push(tex);
  const pathMat = mats.make({ map: tex, bumpMap: tex, bumpScale: 1.2, roughness: b.id === 'snow' ? 0.45 : 0.85 }); trash.push(pathMat);
  const pathGeo = new THREE.PlaneGeometry(L, width, 70, 1); pathGeo.rotateX(-Math.PI / 2); trash.push(pathGeo);
  const items = scenery(b), stone = rock(b.edge, 0.34, 0, 0.05, 0, 0.75, 2); items.push({ solid: stone, edge: true, n: 150, s: [0.7, 1.25], shadow: true });
  const mtx = [], d = new THREE.Object3D(), tint = new THREE.Color();
  for (const it of items) {
    const n = it.edge ? it.n : Math.round(it.n * (it.n > 100 ? density : 1)), arr = [], cols = [];
    for (let i = 0; i < n; i++) {
      let x, z, y, tries = 0;
      if (it.edge) { x = (Math.floor(i / 2) + r() * 0.3) / (n / 2) * L - L / 2; z = (i % 2 ? 1 : -1) * (hw + 0.12 + r() * 0.12); y = 0; }
      else do { x = (r() - 0.5) * L; z = (r() < 0.52 ? -1 : 1) * (hw + it.near + Math.pow(r(), 1.5) * (it.far - it.near)); if (z > 0 && it.near >= 5) z += 5; y = height(x, z); } while (y < -0.45 && ++tries < 12);
      const s = it.s[0] + r() * (it.s[1] - it.s[0]); d.position.set(x, y - 0.05, z); d.rotation.set(0, it.solid && it.n === 3 ? (r() - 0.5) : r() * 6.28, 0); d.scale.set(s, s * (0.9 + r() * 0.25), s); d.updateMatrix(); arr.push(d.matrix.clone()); cols.push(tint.setHSL(0, 0, 0.84 + r() * 0.16).clone());
    }
    mtx.push({ it, arr, cols });
  }
  const chunks = [0, 1].map(() => {
    const g = new THREE.Group(), t = new THREE.Mesh(geo, mats.ground); t.receiveShadow = true; g.add(t);
    const pm = new THREE.Mesh(pathGeo, pathMat); pm.position.y = 0.005; pm.receiveShadow = true; g.add(pm);
    for (const { it, arr, cols } of mtx) for (const k of ['solid', 'glow']) if (it[k]) {
      const bins = {}; arr.forEach((a, i) => { const near = Math.abs(a.elements[14]) < 15 && it.shadow && k === 'solid', key = Math.min(3, Math.floor((a.elements[12] + L / 2) / (L / 4))) + (near ? 'n' : 'f'); (bins[key] = bins[key] || []).push(i); });
      for (const [key, ids] of Object.entries(bins)) {
        const m = new THREE.InstancedMesh(it[k], k === 'glow' ? mats.glow : mats.prop, ids.length); ids.forEach((i, j) => { m.setMatrixAt(j, arr[i]); if (k === 'solid') m.setColorAt(j, cols[i]); });
        m.castShadow = key[1] === 'n'; m.receiveShadow = k === 'solid'; m.computeBoundingSphere(); m.boundingSphere.radius += 13; g.add(m); trash.push(m);
      }
    }
    root.add(g); return g;
  });
  items.forEach(it => { it.solid && trash.push(it.solid); it.glow && trash.push(it.glow); });
  let liq = null;
  if (b.liquid) { const lg = new THREE.PlaneGeometry(L * 2, 90, 60, 30); lg.rotateX(-Math.PI / 2); liq = new THREE.Mesh(lg, mats.liquid); liq.position.y = -0.62; root.add(liq); trash.push(lg); }
  // far mountains (their own slow parallax)
  const far = new THREE.Group(), ml = [], q = rng(b.id.length * 31);
  for (let i = 0; i < 46; i++) {
    const a = i / 46 * 6.283 + q() * 0.1, R = 118 + q() * 26, h = 20 + q() * 26 + (Math.abs(Math.sin(a)) > 0.6 ? 8 : 0), rad = 13 + q() * 11, x = Math.cos(a) * R, z = Math.sin(a) * R, mc = new THREE.Color(b.mount[0]).lerp(new THREE.Color(b.fog[0]), 0.25 + q() * 0.3);
    ml.push(CO(mc, rad, h, x, h / 2 - 17, z, 0, q() * 6, 0, 7)); if (b.id !== 'canyon') ml.push(CO(new THREE.Color(b.mount[1]).lerp(new THREE.Color(b.fog[0]), 0.2), rad * 0.34, h * 0.34, x, h - 17 - h * 0.165, z, 0, q() * 6, 0, 7));
  }
  const mg = merge(ml); mg.deleteAttribute('normal'); mg.computeVertexNormals(); far.add(new THREE.Mesh(mg, mats.far)); trash.push(mg);
  const cl = []; for (let i = 0; i < 20; i++) { const a = q() * 6.283, R = 80 + q() * 55, y = 26 + q() * 26, x = Math.cos(a) * R, z = Math.sin(a) * R, s = 2.6 + q() * 3; for (let k = 0; k < 6; k++) cl.push(paint(new THREE.SphereGeometry(1, 10, 7), b.cloud, x + (k - 2.5) * s * 0.75 * -Math.sin(a), y + (k % 2) * s * 0.3, z + (k - 2.5) * s * 0.75 * Math.cos(a), s, s * 0.66, s)); }
  const cg = merge(cl), clouds = new THREE.Mesh(cg, mats.far); trash.push(cg); far.add(clouds); root.add(far);
  return { root, chunks, liq, far, clouds, dispose() { root.removeFromParent(); trash.forEach(o => o.dispose()); } };
}

export function makeSky() {
  const mat = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { top: { value: new THREE.Color() }, mid: { value: new THREE.Color() }, low: { value: new THREE.Color() }, sd: { value: new THREE.Vector3(0, 1, 0) }, sc: { value: new THREE.Color() }, stars: { value: 0 }, aur: { value: 0 }, t: { value: 0 } },
    vertexShader: 'varying vec3 v; void main(){ v=position; vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.); gl_Position=p.xyww; }',
    fragmentShader: `varying vec3 v; uniform vec3 top,mid,low,sd,sc; uniform float stars,aur,t;
      float h(vec3 p){ return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453); }
      void main(){ vec3 d=normalize(v); float y=d.y; vec3 c=mix(low,mid,smoothstep(-.04,.2,y)); c=mix(c,top,smoothstep(.12,.72,y));
        float s=max(dot(d,normalize(sd)),0.); c+=sc*(pow(s,6.)*.18+pow(s,60.)*.35); c=mix(c,sc*1.7,smoothstep(.9975,.9986,s));
        if(stars>0.){ vec3 q=floor(d*170.); float r=h(q); vec3 f=fract(d*170.)-.5; float tw=.6+.4*sin(t*2.+r*90.); c+=stars*step(.9955,r)*smoothstep(.4,.05,length(f))*tw*smoothstep(.02,.3,y)*1.5; }
        if(aur>0.){ float a=atan(d.z,d.x); float w=sin(a*5.+t*.25)*.5+sin(a*11.-t*.4)*.25; float b=smoothstep(0.,.05,y-.2-w*.07)*smoothstep(.55,.2,y-w*.07); float ray=.65+.35*sin(a*60.+sin(a*9.+t)*4.); c+=aur*b*ray*mix(vec3(.1,1.,.55),vec3(.55,.25,1.),smoothstep(.22,.5,y))*.55; }
        gl_FragColor=vec4(c,1.); #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`.replace('gl_FragColor=vec4(c,1.); #include', 'gl_FragColor=vec4(c,1.);\n#include') });
  const m = new THREE.Mesh(new THREE.SphereGeometry(200, 32, 20), mat); m.frustumCulled = false; m.renderOrder = -10; return m;
}
export function liquidMat(bend) {
  return new THREE.ShaderMaterial({ uniforms: { a: { value: new THREE.Color() }, b: { value: new THREE.Color() }, k: { value: 0 }, t: { value: 0 }, sx: { value: 0 }, fc: { value: new THREE.Color() }, fn: { value: 30 }, ff: { value: 120 } },
    vertexShader: `varying vec2 q; varying float dz; uniform float sx; void main(){ vec4 w=modelMatrix*vec4(position,1.); q=vec2(w.x+sx,w.z); vec4 m=viewMatrix*w; dz=-m.z; m.y-=${bend}*m.z*m.z; gl_Position=projectionMatrix*m; }`,
    fragmentShader: `varying vec2 q; varying float dz; uniform vec3 a,b,fc; uniform float k,t,fn,ff;
      float h(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
      void main(){ vec2 p=q*.42; float w=n(p+vec2(t*.25,t*.1)+n(p*1.7-t*.2)*1.6); float r=1.-abs(w*2.-1.); r=pow(r,6.); vec3 c=mix(a*(.55+.45*w),b,r); c*=1.+k*(.35+r); c=mix(c,fc,smoothstep(fn,ff,dz)); gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }` });
}
