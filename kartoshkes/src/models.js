// The potato heroes, their cannon, the vegetable army and the bosses. All generated, facing +X, feet at y=0.
import * as THREE from 'three';
import { S, CY, CO, BX, CA, TO, paint, shade, merge, detail } from '../../3d/src/chars.js';
const W = '#ffffff', K = '#15131a', PI = Math.PI;

// a lumpy organic ball; fn(x,y,z on unit sphere) -> radius factor, col(x,y,z) -> THREE.Color
export function blobby(rx, ry, rz, fn, col, seg = 40) {
  const g = new THREE.SphereGeometry(1, seg, Math.round(seg * 0.7)).toNonIndexed(), p = g.attributes.position, c = new Float32Array(p.count * 3), v = new THREE.Vector3();
  g.deleteAttribute('uv');
  const n = new Float32Array(p.count * 3), a = new THREE.Vector3(), b = new THREE.Vector3(), t = new THREE.Vector3(), q = new THREE.Vector3(), e = 0.02;
  const at = (u, o) => { u.normalize(); const k = fn(u.x, u.y, u.z); return o.set(u.x * k * rx, u.y * k * ry, u.z * k * rz); };
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i).normalize(); const cc = col(v.x, v.y, v.z); c.set([cc.r, cc.g, cc.b], i * 3);
    t.set(Math.abs(v.y) > 0.9 ? 1 : 0, Math.abs(v.y) > 0.9 ? 0 : 1, 0).cross(v).normalize(); q.copy(v).cross(t);
    const P = at(v.clone(), new THREE.Vector3()); at(v.clone().addScaledVector(t, e), a).sub(P); at(v.clone().addScaledVector(q, e), b).sub(P); a.cross(b).normalize(); if (a.dot(P) < 0) a.negate();
    n.set([a.x, a.y, a.z], i * 3); p.setXYZ(i, P.x, P.y, P.z);
  }
  g.setAttribute('normal', new THREE.BufferAttribute(n, 3)); g.setAttribute('color', new THREE.BufferAttribute(c, 3)); return g;
}
const C = c => new THREE.Color(c), mv = (g, x, y, z) => g.translate(x, y, z), wob = (x, y, z, s) => Math.sin(x * 3.1 + s) * Math.cos(z * 2.7 + s * 2) * 0.5 + Math.sin(y * 4.3 + s * 3 + x * 2) * 0.35;
export function potatoGeo(rx, ry, rz, skin = '#d6a05a', seed = 1, seg = 40) {
  const base = C(skin), dark = C(skin).multiplyScalar(0.52), light = C(skin).lerp(C('#ffe6b0'), 0.4), out = new THREE.Color(), dents = [];
  for (let i = 0; i < 11; i++) { const a = i * 2.4 + seed, y = -0.85 + 1.7 * ((i * 0.37 + seed * 0.13) % 1), r = Math.sqrt(1 - y * y); dents.push([Math.cos(a) * r, y, Math.sin(a) * r, 0.1 + 0.07 * ((i * 7) % 3) / 2]); }
  const dent = (x, y, z) => { let m = 0; for (const d of dents) { const q = Math.hypot(x - d[0], y - d[1], z - d[2]) / d[3]; if (q < 1) m = Math.max(m, 1 - q * q); } return m; };
  return blobby(rx, ry, rz, (x, y, z) => 1 + wob(x, y, z, seed) * 0.09 - dent(x, y, z) * 0.055, (x, y, z) => { const n = 0.5 + 0.5 * Math.sin(x * 9 + seed) * Math.sin(y * 11 + z * 7); return out.copy(base).lerp(light, n * 0.45).lerp(dark, dent(x, y, z) * 0.85); }, seg);
}
const eyePair = (x, y, z, r, iris = K, brow = null, tilt = 0.45) => [-1, 1].flatMap(s => [S(W, r, x, y, z * s, 0.6), S(iris, r * 0.55, x + r * 0.42, y - r * 0.05, z * s * 0.9, 0.5), S(W, r * 0.17, x + r * 0.68, y + r * 0.22, z * s * 0.82, 0.5), ...(brow ? [BX(brow, r * 0.4, r * 0.38, r * 2.1, x + r * 0.45, y + r * 0.95, z * s, 0.03, -s * tilt)] : [])]);
const grin = (x, y, w, h, teeth = 5) => [S('#4a0f18', 1, x, y, 0, 0.12, h, w), ...Array.from({ length: teeth }, (_, i) => { const z = (i - (teeth - 1) / 2) / teeth * 1.55; return CO('#fff8e2', w * 0.16, h * 0.75, x + 0.09, y + h * 0.55 * Math.sqrt(1 - z * z * 0.8), z * w, PI, 0, 0, 6); })];

// ---------- heroes ----------
export const HEROES = [
  { id: 'commando', name: 'קומנדו קארטו', perk: 'יורה הכי מהר', rate: 1.35, dmg: 1, jump: 1, power: 1 },
  { id: 'grandpa', name: 'סבא בֶּרל', perk: 'כל כדור חזק יותר', rate: 0.85, dmg: 1.8, jump: 1, power: 1 },
  { id: 'cute', name: 'פיצי', perk: 'קופץ גבוה ויש לו לב נוסף', rate: 1, dmg: 1, jump: 1.22, power: 1, hp: 1 },
  { id: 'chef', name: 'השף המשוגע', perk: 'השדרוגים מחזיקים כפול', rate: 1, dmg: 1.1, jump: 1, power: 2 },
];
function heroParts(id) {
  const o = { body: [], legs: { skin: '#c08a48', shoe: '#3a2a22' }, cannon: ['#5d6b3a', '#2d3324', '#ffb52e'], s: 1 };
  if (id === 'commando') {
    o.body = [mv(potatoGeo(0.98, 1.28, 0.95, '#cf9a55', 1), 0, 1.95, 0), ...eyePair(0.8, 2.25, 0.33, 0.24, '#2b4a1e', '#5b3a1a', 0.4), ...grin(0.95, 1.65, 0.34, 0.13, 4),
      TO('#d3202f', 0.79, 0.12, 0, 2.72, 0, PI / 2), BX('#d3202f', 0.16, 0.2, 0.2, -0.82, 2.72, 0, 0.05), BX('#d3202f', 0.95, 0.2, 0.05, -1.25, 2.6, 0.16, 0.02, 0, 0.25, 0.35), BX('#d3202f', 0.85, 0.2, 0.05, -1.2, 2.48, -0.14, 0.02, 0, -0.2, 0.6),
      BX('#22261c', 0.05, 0.08, 0.34, 0.9, 1.98, 0.42, 0.02, 0.3), BX('#22261c', 0.05, 0.08, 0.34, 0.9, 1.98, -0.42, 0.02, -0.3),
      ...Array.from({ length: 15 }, (_, i) => { const a = i / 15 * 6.283; return S('#e2b56a', 0.15, Math.cos(a) * 1.0, 1.75 + Math.sin(a + 0.4) * 0.62, Math.sin(a) * 1.0, 1, 1.35, 1); }), BX('#4a5630', 0.5, 0.85, 0.95, -0.98, 1.75, 0, 0.12), BX('#5f6d3d', 0.18, 0.4, 0.4, -1.27, 1.6, 0.24, 0.06), BX('#5f6d3d', 0.18, 0.4, 0.4, -1.27, 1.6, -0.24, 0.06)];
    o.legs = { skin: '#c08a48', shoe: '#2b2b22' };
  } else if (id === 'grandpa') {
    const g = '#e9e6df', f = '#6b4a34';
    o.body = [mv(potatoGeo(1.0, 1.22, 1.0, '#c4935c', 4), 0, 1.9, 0), ...eyePair(0.84, 2.2, 0.32, 0.2, '#41627c', g, 0.1), S('#cf8b5a', 0.24, 1.02, 1.95, 0), CA(g, 0.13, 0.4, 0.98, 1.72, 0.27, PI / 2 + 0.35), CA(g, 0.13, 0.4, 0.98, 1.72, -0.27, PI / 2 - 0.35), CO(g, 0.1, 0.3, 0.9, 1.78, 0.68, PI / 2 - 0.5), CO(g, 0.1, 0.3, 0.9, 1.78, -0.68, -PI / 2 + 0.5),
      CY(f, 0.86, 0.8, 0.5, -0.02, 2.93, 0, 0, 0, -0.05), S(f, 0.85, -0.02, 3.13, 0, 1, 0.42, 1), ...Array.from({ length: 13 }, (_, i) => { const a = i / 13 * 6.283; return S(i % 2 ? '#8a6246' : '#7a553b', 0.25, Math.cos(a) * 0.84, 2.78, Math.sin(a) * 0.84); }), CA(f, 0.2, 0.4, 0.05, 2.35, 0.92), CA(f, 0.2, 0.4, 0.05, 2.35, -0.92),
      mv(blobby(1.06, 0.72, 1.06, (x, y) => y > 0.35 ? 0.9 : 1, () => C('#31406b'), 30), 0, 1.25, 0), BX('#31406b', 0.13, 1.1, 0.2, -0.95, 2.05, 0.42, 0.05, 0.25), BX('#31406b', 0.13, 1.1, 0.2, -0.95, 2.05, -0.42, 0.05, -0.25), S('#ffc62e', 0.09, 0.99, 1.62, 0.4), S('#ffc62e', 0.09, 0.99, 1.62, -0.4), BX('#7a4b2a', 0.16, 0.42, 0.42, -1.05, 1.15, 0.3, 0.05)];
    o.legs = { skin: '#31406b', shoe: '#1f1a18' }; o.cannon = ['#9a6a35', '#5a3a1e', '#d9a441'];
  } else if (id === 'cute') {
    o.body = [mv(potatoGeo(0.95, 1.08, 0.98, '#e8b96c', 7), 0, 1.6, 0), ...eyePair(0.72, 1.85, 0.4, 0.42, '#3b2417'), S('#ff8f8f', 0.17, 0.78, 1.38, 0.62, 0.4), S('#ff8f8f', 0.17, 0.78, 1.38, -0.62, 0.4), S('#7a2430', 0.17, 0.94, 1.35, 0, 0.35, 0.75, 1),
      CY('#4f9a3a', 0.04, 0.06, 0.45, 0, 2.8, 0, 0, 0, 0.15), S('#6fc24a', 0.27, 0.16, 3.05, 0.2, 1, 0.3, 0.6, 0.4), S('#8bdc5c', 0.27, -0.16, 3.08, -0.16, 1, 0.3, 0.6, -0.4),
      BX('#3f8fe0', 0.52, 0.8, 0.85, -0.92, 1.5, 0, 0.2), BX('#ffd23f', 0.12, 0.34, 0.52, -1.2, 1.38, 0, 0.08), TO('#3f8fe0', 0.2, 0.05, -0.92, 1.98, 0)];
    o.legs = { skin: '#d09c50', shoe: '#e2413f' }; o.cannon = ['#ff6a3d', '#7a2f5c', '#ffe14d'];
  } else {
    const w = '#fbfbff';
    o.body = [mv(potatoGeo(0.95, 1.3, 0.93, '#d8a860', 10), 0, 1.95, 0), S(W, 0.32, 0.76, 2.3, 0.33, 0.6), S(K, 0.1, 0.98, 2.33, 0.3), S(W, 0.23, 0.82, 2.26, -0.32, 0.6), S(K, 0.13, 0.97, 2.24, -0.3), BX('#4a2f1c', 0.1, 0.09, 0.5, 0.92, 2.74, 0.34, 0.03, -0.5), BX('#4a2f1c', 0.1, 0.09, 0.42, 0.92, 2.5, -0.34, 0.03, -0.35), ...grin(0.95, 1.68, 0.42, 0.24, 6), CO('#2a1c14', 0.06, 0.6, 1.0, 1.97, 0.32, PI / 2 - 0.6), CO('#2a1c14', 0.06, 0.6, 1.0, 1.97, -0.32, -PI / 2 + 0.6),
      CY(w, 0.7, 0.66, 0.55, -0.04, 3.2, 0, 0, 0, -0.08), ...Array.from({ length: 7 }, (_, i) => S(w, 0.42, -0.08 + Math.cos(i * 0.9) * 0.5, 3.68, Math.sin(i * 0.9) * 0.5)), S(w, 0.55, -0.08, 3.85, 0),
      mv(blobby(1.03, 0.95, 1.0, (x) => x < -0.35 ? 0.85 : 1, () => C(w), 30), 0.03, 1.4, 0), TO('#e23b4e', 0.95, 0.09, 0, 1.5, 0, PI / 2), S('#e23b4e', 0.2, -1.0, 1.55, 0.22, 0.5, 0.8, 1.3), S('#e23b4e', 0.2, -1.0, 1.55, -0.22, 0.5, 0.8, 1.3), BX('#e23b4e', 0.07, 0.7, 0.16, -1.02, 1.1, 0.16, 0.03, 0.2), BX('#e23b4e', 0.07, 0.7, 0.16, -1.02, 1.1, -0.16, 0.03, -0.2), BX('#e23b4e', 0.07, 0.35, 0.5, 1.02, 1.2, 0, 0.03)];
    o.legs = { skin: '#c58f4b', shoe: '#e8e8ee' }; o.cannon = ['#c9d0da', '#6b7482', '#ff5a3d'];
  }
  return o;
}
function cannonGeo([a, b, c]) {     // muzzle at x=2.25
  return { barrel: merge([CY(a, 0.36, 0.44, 1.5, 0.85, 0, 0, 0, 0, -PI / 2, 24), CY(b, 0.47, 0.47, 0.22, 1.6, 0, 0, 0, 0, -PI / 2, 24), CY(c, 0.5, 0.42, 0.26, 2.05, 0, 0, 0, 0, PI / 2 * -1, 24), CY('#0b0a0c', 0.37, 0.37, 0.06, 2.19, 0, 0, 0, 0, -PI / 2, 24), TO(c, 0.42, 0.07, 0.35, 0, 0, 0, PI / 2), TO(c, 0.4, 0.06, 1.1, 0, 0, 0, PI / 2), S(b, 0.45, 0.1, 0, 0)]),
    mount: merge([BX(b, 0.8, 0.3, 0.4, 0.3, -0.45, 0, 0.08), BX(b, 0.2, 0.45, 0.2, 0.05, -0.75, 0, 0.06), BX(b, 0.18, 0.45, 0.18, 0.75, -0.7, 0, 0.06), CY(c, 0.52, 0.24, 0.5, 0.3, 0.68, 0, 0, 0, 0, 20), TO(c, 0.52, 0.06, 0.3, 0.93, 0, PI / 2), ...[[0, 0], [0.24, 0.1], [-0.2, 0.17], [0.02, -0.26], [-0.22, -0.1], [0.2, -0.15]].map(([x, z], i) => S(i % 2 ? '#e2b56a' : '#cf9a55', 0.2, 0.3 + x, 1.0 + (i === 0 ? 0.14 : 0), z, 1.2, 0.9, 1, 0, i)), CY('#ff4d3d', 0.07, 0.07, 0.4, -0.25, 0.42, 0.25, 0, 0, 0.4)]) };
}
export class Hero {
  constructor(id, mats) {
    const h = heroParts(id); this.id = id; this.root = new THREE.Group(); this.inner = new THREE.Group(); this.root.add(this.inner); this.geos = []; this.t = 0; this.rec = 0; this.sq = 0; this.sv = 0; this.lean = 0; this.pitch = 0; this.yaw = 0;
    const m = (g, p, mat = mats.toy) => { this.geos.push(g); const q = new THREE.Mesh(g, mat); q.castShadow = q.receiveShadow = true; p.add(q); return q; };
    this.body = new THREE.Group(); this.inner.add(this.body); m(merge(h.body), this.body);
    const leg = merge([CA(h.legs.skin, 0.2, 0.45, 0, -0.35, 0), S(h.legs.shoe, 0.3, 0.14, -0.78, 0, 1.35, 0.7, 1)]);
    this.legs = [-1, 1].map(s => { const g = new THREE.Group(); g.position.set(0, 0.95, 0.42 * s); m(leg, g); this.inner.add(g); g.s = s; return g; });
    this.gun = new THREE.Group(); this.gun.position.set(0.25, id === 'cute' ? 1.45 : 1.75, 1.18); this.inner.add(this.gun); const cg = cannonGeo(h.cannon); this.barrel = new THREE.Group(); this.gun.add(this.barrel); m(cg.barrel, this.barrel); m(cg.mount, this.gun);
    const sk = h.legs.skin, hand = shade('#d6a05a', 0.1); m(merge([CA(sk, 0.15, 0.55, -0.12, -0.55, -0.3, 0.9, 0, 0.3), S(hand, 0.23, 0.05, -0.85, 0)]), this.gun); 
    this.arm = new THREE.Group(); this.arm.position.set(0.5, 1.75, 0.2); m(merge([CA(sk, 0.15, 0.95, 0.42, -0.12, 0.45, 1.1, 0.4, 0), S(hand, 0.23, 0.7, -0.05, 0.95)]), this.arm); this.inner.add(this.arm);
    // the cannon arm when celebrating
  }
  fire() { this.rec = 1; }
  bump(v) { this.sv += v; }
  update(dt, o) {      // {run, air, speed, steer, cheer, aimY, aimP, hurt}
    this.t += dt * (o.run ? 11 + (o.speed || 0) * 0.25 : 3); const t = this.t, k = 1 - Math.exp(-dt * 14);
    this.sv += (-this.sq * 240 - this.sv * 14) * dt; this.sq = Math.max(-0.35, Math.min(0.35, this.sq + this.sv * dt)); this.rec *= Math.exp(-dt * 16);
    for (const l of this.legs) { const p = t + (l.s > 0 ? 0 : PI); l.rotation.z = o.air ? (l.s > 0 ? 0.7 : -0.9) : o.run ? Math.sin(p) * 1.05 : 0; l.position.y = 0.95 + (o.run && !o.air ? Math.max(0, Math.cos(p)) * 0.2 : 0); }
    const bob = o.cheer ? Math.abs(Math.sin(t * 2)) * 1.1 : o.run && !o.air ? Math.abs(Math.sin(t)) * 0.2 : Math.sin(t) * 0.04; this.inner.position.y = bob;
    this.lean += ((o.steer || 0) - this.lean) * k; this.inner.rotation.set(this.lean * 0.32, -this.lean * 0.22, o.run ? -0.1 : 0); this.body.rotation.x = o.run ? Math.sin(t) * 0.07 : 0; this.body.rotation.z = Math.sin(t * 2) * 0.025;
    this.yaw += ((o.aimY || 0) - this.yaw) * k; this.pitch += ((o.cheer ? 1.15 : o.aimP || 0) - this.pitch) * k; this.gun.rotation.set(0, this.yaw - this.inner.rotation.y, this.pitch + this.rec * 0.13); this.gun.position.x = 0.25 - this.rec * 0.4; this.barrel.scale.set(1 - this.rec * 0.16, 1 + this.rec * 0.16, 1 + this.rec * 0.16);
    this.arm.rotation.z = o.cheer ? 1.5 + Math.sin(t * 5) * 0.4 : 0; this.arm.rotation.y = this.yaw * 0.5;
    this.inner.scale.set(1 - this.sq * 0.5, 1 + this.sq, 1 - this.sq * 0.5);
  }
  dispose() { this.geos.forEach(g => g.dispose()); this.root.removeFromParent(); }
}

// ---------- the vegetable army ----------
const leafTop = (y, c = '#3f9a35', n = 5, r = 0.55) => Array.from({ length: n }, (_, i) => { const a = i / n * 6.283; return S(i % 2 ? c : shade(c, 0.2), r * 0.55, Math.cos(a) * r * 0.6, y, Math.sin(a) * r * 0.6, 1, 0.22, 0.5, 0, -a, 0); });
const V = {
  tomato: () => [mv(blobby(1.0, 0.86, 1.0, (x, y, z) => 1 + 0.05 * Math.cos(Math.atan2(z, x) * 6) * (1 - y * y) - (y > 0.8 ? (y - 0.8) * 0.7 : 0), (x, y) => C('#e5261c').lerp(C('#ff7a3d'), Math.max(0, y) * 0.35)), 0, 1.05, 0), ...leafTop(1.8), CY('#4c8a2e', 0.07, 0.09, 0.35, 0, 1.95, 0, 0, 0, 0.25), ...eyePair(0.82, 1.25, 0.36, 0.25, K, '#5a0c0c'), ...grin(0.95, 0.72, 0.4, 0.17)],
  onion: () => [mv(blobby(1.0, 1.0, 1.0, (x, y) => y > 0.55 ? 1 + (y - 0.55) * 1.0 : 1, (x, y, z) => C('#a44a86').lerp(C('#f0c9e6'), 0.5 + 0.5 * Math.sin(Math.atan2(z, x) * 13)).lerp(C('#d9a766'), y > 0.8 ? 0.8 : 0)), 0, 1.1, 0), ...[0, 1, 2].map(i => CO('#6bb04a', 0.08, 0.7, (i - 1) * 0.12, 2.65, (i % 2) * 0.1, 0, 0, (1 - i) * 0.3)), ...eyePair(0.82, 1.3, 0.36, 0.27, '#4a1750', '#5a1c4c'), ...grin(0.96, 0.78, 0.34, 0.14, 4), S('#8fe3ff', 0.1, 1.02, 1.0, 0.45, 0.6, 1.5, 1), S('#8fe3ff', 0.1, 1.02, 1.0, -0.45, 0.6, 1.5, 1)],
  carrot: () => [mv(blobby(0.62, 1.45, 0.62, (x, y) => 0.62 + y * 0.42 + 0.02 * Math.sin(y * 28), (x, y) => C('#ff7a14').lerp(C('#d95a08'), 0.5 + 0.5 * Math.sin(y * 26))), 0, 1.5, 0), ...[0, 1, 2, 3, 4].map(i => CO(i % 2 ? '#4fae37' : '#3a8f2c', 0.14, 1.1, Math.cos(i * 1.26) * 0.18, 3.2, Math.sin(i * 1.26) * 0.18, Math.sin(i * 1.26) * 0.45, 0, -Math.cos(i * 1.26) * 0.45)), ...eyePair(0.5, 2.1, 0.24, 0.2, K, '#8a3404'), ...grin(0.52, 1.6, 0.24, 0.13, 4)],
  eggplant: () => [mv(blobby(1.15, 1.6, 1.15, (x, y) => 1 - Math.max(0, y) * 0.32, () => C('#4b1c6e')), 0, 1.65, 0), ...leafTop(3.05, '#4d8a3a', 6, 0.95), CY('#4d8a3a', 0.12, 0.16, 0.6, 0, 3.35, 0, 0, 0, 0.3), ...eyePair(0.98, 2.0, 0.38, 0.28, '#a01020', '#220a36'), ...grin(1.12, 1.25, 0.5, 0.2, 6)],
  chili: () => [CA('#d9141a', 0.42, 0.9, 0, 1.2, 0), mv(blobby(0.42, 0.42, 0.42, () => 1, () => C('#d9141a'), 16), 0, 1.75, 0), CO('#d9141a', 0.4, 1.1, -0.2, 0.4, 0, 0, 0, PI - 0.35), CY('#4c8a2e', 0.44, 0.36, 0.28, 0, 2.15, 0), CY('#4c8a2e', 0.07, 0.09, 0.5, -0.08, 2.5, 0, 0, 0, 0.4), ...eyePair(0.34, 1.7, 0.2, 0.19, K, '#5a0808'), S('#3a0508', 0.17, 0.42, 1.2, 0, 0.5, 1, 1.1)],
  garlic: () => [mv(blobby(0.95, 0.9, 0.95, (x, y, z) => (y > 0.6 ? 1 + (y - 0.6) * 0.9 : 1) + 0.08 * Math.abs(Math.cos(Math.atan2(z, x) * 3.5)) * (1 - y * y), (x, y, z) => C('#fbf5ea').lerp(C('#c9a3c9'), 0.4 * Math.abs(Math.sin(Math.atan2(z, x) * 7)))), 0, 1.0, 0), CY('#e6dcc3', 0.12, 0.2, 0.5, 0, 2.05, 0), ...eyePair(0.85, 1.15, 0.32, 0.22, '#3a5a1c', '#8a6a8a'), ...grin(0.97, 0.7, 0.32, 0.13, 4)],
  clove: () => [mv(blobby(0.42, 0.62, 0.42, (x, y) => 1 - Math.max(0, y) * 0.35, () => C('#fbf5ea'), 18), 0, 0.62, 0), ...eyePair(0.34, 0.75, 0.16, 0.14, K, '#8a6a8a')],
  broccoli: () => [CY('#8cc463', 0.5, 0.62, 1.3, 0, 0.8, 0), ...[[0, 2.25, 0, 0.8], [0.45, 1.95, 0.5, 0.62], [0.45, 1.95, -0.5, 0.62], [-0.5, 1.95, 0.45, 0.62], [-0.5, 1.95, -0.45, 0.62], [0.1, 1.8, 0.85, 0.5], [0.1, 1.8, -0.85, 0.5]].map(([x, y, z, r], i) => mv(blobby(r, r * 0.9, r, (a, b, c) => 1 + 0.09 * Math.sin(a * 13 + i) * Math.sin(b * 13) * Math.sin(c * 13 + i), (a, b, c) => C('#2f7d2a').lerp(C('#6cc04a'), 0.5 + 0.5 * Math.sin(a * 13 + i) * Math.sin(c * 13 + i)), 22), x, y, z)), ...eyePair(0.55, 1.15, 0.26, 0.2, K, '#2f5a1c'), ...grin(0.62, 0.68, 0.26, 0.11, 4)],
  corn: () => [CA('#f7c52b', 0.55, 1.3, 0, 1.55, 0), ...Array.from({ length: 48 }, (_, i) => { const a = i * 2.399, y = 0.8 + i / 48 * 1.65; return S(i % 3 ? '#ffd84a' : '#f2b21c', 0.13, Math.cos(a) * 0.55, y, Math.sin(a) * 0.55); }), ...[-1, 1].map(s => S('#6fb243', 0.55, -0.05, 0.85, 0.5 * s, 0.9, 1.8, 0.25, 0.25 * s)), S('#5a9c35', 0.5, -0.5, 0.9, 0, 0.3, 1.8, 1), ...eyePair(0.6, 1.9, 0.26, 0.21, K, '#8a5a08'), S('#4a2008', 0.18, 0.68, 1.35, 0, 0.5, 1, 1)],
  pumpkin: () => [mv(blobby(1.25, 1.0, 1.25, (x, y, z) => 1 + 0.09 * Math.abs(Math.cos(Math.atan2(z, x) * 5)) * (1 - y * y) - (y > 0.8 ? (y - 0.8) * 0.8 : 0), (x, y, z) => C('#f27a12').lerp(C('#c4500a'), 0.7 * (1 - Math.abs(Math.cos(Math.atan2(z, x) * 5))))), 0, 1.15, 0), CY('#5c7a2c', 0.14, 0.22, 0.6, 0, 2.2, 0, 0, 0, 0.3), ...leafTop(2.05, '#4d8a3a', 4, 0.5), ...eyePair(1.1, 1.5, 0.42, 0.28, '#ffd23f', '#5a2404'), ...grin(1.24, 0.85, 0.62, 0.26, 7)],
};
const crown = (y, r) => [CY('#ffc62e', r, r * 0.9, 0.28, 0, y, 0, 0, 0, 0, 20), ...[0, 1, 2, 3, 4, 5].map(i => CO('#ffc62e', 0.14, 0.42, Math.cos(i * 1.047) * r * 0.88, y + 0.33, Math.sin(i * 1.047) * r * 0.88)), S('#ff2d55', 0.1, r, y, 0), S('#4de1ff', 0.1, r * 0.5, y, r * 0.85), S('#4de1ff', 0.1, r * 0.5, y, -r * 0.85)];
export const KINDS = Object.keys(V);
const cache = {};
export function vegGeo(kind, boss) { const k = kind + (boss ? 'B' : ''); if (!cache[k]) { detail(boss ? 1 : 0.7); try { const l = V[kind](); if (boss) l.push(...crown({ onion: 2.25, tomato: 2.05, pumpkin: 2.15, eggplant: 3.2 }[kind], 0.6)); cache[k] = merge(l); cache[k].rotateY(PI); } finally { detail(1); } } return cache[k]; }
let foot; export const footGeo = () => { if (!foot) { detail(0.6); foot = merge([CA('#3a2a22', 0.09, 0.3, 0, -0.15, 0), S('#2b2020', 0.2, -0.1, -0.36, 0, 1.4, 0.7, 1)]); detail(1); } return foot; };
// colours of splats and chunks, body radius, height
export const VEG = { tomato: ['#e5261c', 1.0, 2], onion: ['#d98ac0', 1.0, 2.3], carrot: ['#ff7a14', 0.65, 3], eggplant: ['#6b2f96', 1.2, 3.3], chili: ['#e0181c', 0.6, 2.4], garlic: ['#f4ead8', 0.95, 2], clove: ['#f4ead8', 0.45, 1.2], broccoli: ['#4fa03a', 1.05, 2.9], corn: ['#ffd84a', 0.7, 2.6], pumpkin: ['#f27a12', 1.3, 2.2] };
let bullet; export const bulletGeo = () => bullet || (bullet = potatoGeo(0.34, 0.25, 0.25, '#e2b56a', 3, 12));
export const megaGeo = () => potatoGeo(3.1, 3.1, 3.4, '#d9a65c', 5, 48);
// pick-ups
export const PICK = {
  chips: () => merge([BX('#e2262e', 0.7, 0.9, 1.1, 0, 0.5, 0, 0.08), S('#ffd23f', 0.25, 0.36, 0.5, 0, 0.2), ...Array.from({ length: 11 }, (_, i) => BX('#ffcf4a', 0.15, 0.95, 0.15, (i % 3 - 1) * 0.2, 1.2 + (i * 7 % 5) * 0.07, (i % 4 - 1.5) * 0.25, 0.02, (i % 3 - 1) * 0.14, 0, (i % 2 - 0.5) * 0.2))]),
  mash: () => merge([mv(blobby(0.85, 0.5, 0.85, (x, y) => y > 0 ? 0.92 : 1, () => C('#4d8fe0'), 24), 0, 0.5, 0), ...[[0, 0.85, 0, 0.55], [0.3, 0.75, 0.3, 0.38], [-0.3, 0.78, 0.2, 0.4], [0.1, 0.76, -0.38, 0.38], [0, 1.2, 0, 0.32]].map(([x, y, z, r]) => S('#ffe9a8', r, x, y, z)), BX('#ffd23f', 0.32, 0.16, 0.32, 0.05, 1.5, 0, 0.04, 0.1, 0.5, 0.15)]),
  latke: () => merge([mv(blobby(0.95, 0.95, 0.24, (x, y, z) => 1 + 0.07 * Math.sin(x * 17) * Math.cos(y * 15 + z * 9), (x, y, z) => C('#c47a22').lerp(C('#ffcf6a'), 0.5 + 0.5 * Math.sin(x * 19) * Math.sin(y * 17)), 30), 0, 1.0, 0), S('#ffffff', 0.32, 0, 1.05, 0.22, 1, 0.8, 0.5)]),
  heart: () => merge([S('#ff3355', 0.45, 0, 1.15, 0.32, 0.7), S('#ff3355', 0.45, 0, 1.15, -0.32, 0.7), CO('#ff3355', 0.72, 0.95, 0, 0.55, 0, PI)]),
};
