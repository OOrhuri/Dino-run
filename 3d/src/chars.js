// All 18 characters, built from smooth primitives. Facing +X, feet at y=0, about 3.6 units tall.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const _c = new THREE.Color();
export const shade = (col, k) => { const c = new THREE.Color(col); return k >= 0 ? c.lerp(new THREE.Color('#fff'), k) : c.lerp(new THREE.Color('#000'), -k); };
export function paint(geo, col, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0, boost = 1) {
  let g = geo.index ? geo.toNonIndexed() : geo;
  g.deleteAttribute('uv');
  const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(sx, sy, sz));
  g.applyMatrix4(m);
  _c.set(col).multiplyScalar(boost);
  const n = g.attributes.position.count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { a[i * 3] = _c.r; a[i * 3 + 1] = _c.g; a[i * 3 + 2] = _c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(a, 3));
  return g;
}
// lower detail for scenery and obstacles, full detail for characters
let DT = 1; export const detail = v => { DT = v; }; const q = (n, m = 5) => Math.max(m, Math.round(n * DT));
// primitives: colour, size, position, scale, rotation
export const S = (c, r, x, y, z, sx, sy, sz, rx, ry, rz) => paint(new THREE.SphereGeometry(r, q(r > 0.5 ? 34 : r > 0.2 ? 16 : 10), q(r > 0.5 ? 24 : r > 0.2 ? 11 : 7, 4)), c, x, y, z, sx, sy, sz, rx, ry, rz);
export const CY = (c, r1, r2, h, x, y, z, rx, ry, rz, seg = 16) => paint(new THREE.CylinderGeometry(r1, r2, h, q(seg)), c, x, y, z, 1, 1, 1, rx, ry, rz);
export const CO = (c, r, h, x, y, z, rx, ry, rz, seg = 14) => paint(new THREE.ConeGeometry(r, h, seg < 8 ? seg : q(seg)), c, x, y, z, 1, 1, 1, rx, ry, rz);
export const CA = (c, r, h, x, y, z, rx, ry, rz) => paint(new THREE.CapsuleGeometry(r, h, q(4, 2), q(12)), c, x, y, z, 1, 1, 1, rx, ry, rz);
export const BX = (c, w, h, d, x, y, z, r = 0.12, rx, ry, rz) => paint(new RoundedBoxGeometry(w, h, d, DT < 0.6 ? 1 : 2, r), c, x, y, z, 1, 1, 1, rx, ry, rz);
export const TO = (c, r, t, x, y, z, rx, ry, rz) => paint(new THREE.TorusGeometry(r, t, q(8, 4), q(22, 10)), c, x, y, z, 1, 1, 1, rx, ry, rz);
export const merge = list => { const g = mergeGeometries(list); list.forEach(o => o.dispose()); return g; };

const W = '#ffffff', K = '#14141c';
// a pair of big glossy eyes looking forward
function eyes(x, y, z, r = 0.24, iris = K) {
  const o = [];
  for (const s of [-1, 1]) o.push(S(W, r, x, y, z * s, 0.7), S(iris, r * 0.62, x + r * 0.42, y, z * s * 0.94, 0.6), S(W, r * 0.2, x + r * 0.76, y + r * 0.28, z * s * 0.86, 0.6));
  return o;
}
const smile = (x, y, r = 0.22) => { const g = new THREE.TorusGeometry(r, 0.045, 8, 14, Math.PI); return paint(g, '#5b1f2a', x, y, 0, 1, 0.7, 1, Math.PI, Math.PI / 2, 0); };
const cheeks = (x, y, z, c = '#ff8fa3') => [S(c, 0.15, x, y, z, 0.35, 0.75, 1), S(c, 0.15, x, y, -z, 0.35, 0.75, 1)];
const biLegs = (c, foot, h = 0.95, z = 0.45, r = 0.24) => [-1, 1].map(s => ({ at: [0, h, z * s], ph: s > 0 ? 0 : Math.PI, g: [CA(c, r, h * 0.45, 0, -h * 0.4, 0), S(foot, r * 1.35, 0.14, -h + r * 0.75, 0, 1.35, 0.62, 1)] }));
const quadLegs = (c, foot, h = 1.15, z = 0.45, r = 0.2, xb = -0.95, xf = 0.75) => [[xb, -1, 0], [xb, 1, Math.PI], [xf, -1, Math.PI], [xf, 1, 0]].map(([x, s, ph]) =>
  ({ at: [x, h, z * s], ph, g: [CA(c, r, h * 0.55, 0, -h * 0.42, 0), S(foot, r * 1.2, 0.05, -h + r * 0.7, 0, 1.2, 0.7, 1)] }));
const arms = (c, hand, y = 1.95, z = 0.85, x = 0.15, r = 0.16) => [-1, 1].map(s => ({ at: [x, y, z * s], ph: s > 0 ? Math.PI : 0, g: [CA(c, r, 0.5, 0.05, -0.32, 0.06 * s, 0, 0, 0.15), S(hand, r * 1.25, 0.12, -0.68, 0.1 * s)] }));

const B = {
  dino(c) {
    const belly = shade(c, 0.6), dk = shade(c, -0.25), sp = '#ffb02e', o = {};
    o.body = [S(c, 0.95, -0.1, 1.55, 0, 1.05, 1.05, 0.88), S(belly, 0.8, 0.22, 1.45, 0, 0.92, 1.0, 0.78)];
    for (let i = 0; i < 4; i++) o.body.push(CO(sp, 0.2, 0.42, -0.62 - i * 0.12, 2.35 - i * 0.36, 0, 0, 0, 0.9 + i * 0.25, 4));
    o.head = { at: [0.3, 2.55, 0], g: [S(c, 0.68, 0.05, 0.3, 0, 1, 0.92, 0.95), S(c, 0.5, 0.58, 0.12, 0, 1.15, 0.78, 1), S(belly, 0.44, 0.62, -0.04, 0, 1.08, 0.6, 0.95),
      S(dk, 0.06, 1.1, 0.26, 0.16), S(dk, 0.06, 1.1, 0.26, -0.16), ...eyes(0.42, 0.52, 0.36, 0.25), ...cheeks(0.6, 0.12, 0.44),
      CO(sp, 0.18, 0.4, -0.3, 0.88, 0, 0, 0, 0.45, 4), CO(sp, 0.17, 0.36, -0.55, 0.55, 0, 0, 0, 0.95, 4)] };
    o.tail = { at: [-0.8, 1.35, 0], g: [CO(c, 0.55, 1.7, -0.7, 0.02, 0, 0, 0, Math.PI / 2 + 0.12), CO(sp, 0.14, 0.32, -0.45, 0.45, 0, 0, 0, 0.4, 4), CO(sp, 0.12, 0.28, -0.9, 0.32, 0, 0, 0, 0.4, 4)] };
    o.legs = biLegs(c, dk, 0.95, 0.48, 0.28); o.arms = arms(c, belly, 1.95, 0.7, 0.55, 0.13);
    return o;
  },
  robot(c) {
    const m = '#aeb8c6', dk = '#3b4252', o = {};
    o.body = [BX(c, 1.35, 1.35, 1.5, 0, 1.6, 0, 0.28), BX('#e8edf5', 0.2, 0.75, 0.95, 0.64, 1.6, 0, 0.09), CY(dk, 0.3, 0.3, 0.25, 0, 2.38, 0), CY(m, 0.18, 0.18, 1.75, 0, 1.95, 0, Math.PI / 2), BX(dk, 0.45, 0.9, 0.95, -0.75, 1.65, 0, 0.12)];
    o.head = { at: [0, 2.5, 0], g: [BX(c, 1.35, 1.0, 1.5, 0, 0.48, 0, 0.3), BX(K, 0.22, 0.6, 1.2, 0.62, 0.5, 0, 0.1), CY(m, 0.05, 0.05, 0.4, 0, 1.12, 0), CY(m, 0.2, 0.2, 1.75, 0, 0.5, 0, Math.PI / 2)],
      glow: [S('#59f3ff', 0.16, 0.73, 0.55, 0.3, 0.4, 1.2, 1), S('#59f3ff', 0.16, 0.73, 0.55, -0.3, 0.4, 1.2, 1), S('#ff4d6d', 0.15, 0, 1.36, 0)] };
    o.glow = [S('#7dff9b', 0.1, 0.76, 1.78, 0.22), S('#ffd23f', 0.1, 0.76, 1.78, -0.22), S('#4de1ff', 0.17, -1.0, 1.38, 0.24, 0.5), S('#4de1ff', 0.17, -1.0, 1.38, -0.24, 0.5)];
    o.legs = biLegs(m, dk, 0.95, 0.42, 0.2); o.arms = arms(m, c, 2.0, 0.98, 0, 0.16); return o;
  },
  penguin(c) {
    const or = '#ff9f1c', o = {};
    o.body = [S(c, 1.0, -0.05, 1.5, 0, 0.98, 1.3, 1), S('#fbfdff', 0.88, 0.2, 1.4, 0, 0.92, 1.22, 0.86)];
    o.head = { at: [0, 2.5, 0], g: [S(c, 0.8, 0, 0.35, 0), S('#fbfdff', 0.42, 0.44, 0.3, 0.28, 0.9, 1.1, 0.9), S('#fbfdff', 0.42, 0.44, 0.3, -0.28, 0.9, 1.1, 0.9), ...eyes(0.72, 0.42, 0.3, 0.19), CO(or, 0.2, 0.5, 0.98, 0.18, 0, 0, 0, -Math.PI / 2), ...cheeks(0.74, 0.1, 0.44),
      TO('#ff4d6d', 0.62, 0.17, 0, -0.28, 0, Math.PI / 2), BX('#ff4d6d', 0.16, 0.7, 0.3, 0.55, -0.65, 0.4, 0.07)] };
    o.legs = biLegs(or, or, 0.45, 0.42, 0.18); o.arms = [-1, 1].map(s => ({ at: [0, 2.05, 0.92 * s], ph: s > 0 ? Math.PI : 0, g: [S(c, 0.55, 0, -0.48, 0.1 * s, 0.6, 1.15, 0.26, 0.2 * s)] })); return o;
  },
  cat(c) {
    const lt = shade(c, 0.65), dk = shade(c, -0.3), pk = '#ff9db5', o = {};
    o.body = [S(c, 0.82, -0.2, 1.5, 0, 1.45, 0.92, 0.88), S(lt, 0.6, 0.55, 1.35, 0, 0.9, 0.95, 0.85), TO(dk, 0.7, 0.07, -0.3, 1.52, 0, 0, Math.PI / 2), TO(dk, 0.65, 0.07, -0.75, 1.5, 0, 0, Math.PI / 2)];
    o.head = { at: [0.85, 2.2, 0], g: [S(c, 0.78, 0, 0.3, 0, 0.92, 0.92, 1.08), S(lt, 0.36, 0.52, 0.08, 0, 0.9, 0.7, 1.15), S(pk, 0.1, 0.84, 0.2, 0, 1, 0.8, 1.2), ...eyes(0.55, 0.42, 0.34, 0.23, '#1c5a3a'),
      CO(c, 0.32, 0.62, -0.05, 1.05, 0.46, 0.25, 0, 0), CO(c, 0.32, 0.62, -0.05, 1.05, -0.46, -0.25, 0, 0), CO(pk, 0.19, 0.4, 0.09, 1.0, 0.46, 0.25, 0, 0), CO(pk, 0.19, 0.4, 0.09, 1.0, -0.46, -0.25, 0, 0),
      ...[-1, 1].flatMap(s => [0, 1].map(i => CY('#fff', 0.015, 0.015, 0.7, 0.62, 0.1 - i * 0.1, 0.62 * s, Math.PI / 2 + 0.15 * s * (i ? 1 : -1))))] };
    o.tail = { at: [-1.25, 1.75, 0], g: [CA(c, 0.15, 1.1, -0.22, 0.6, 0, 0, 0, 0.35), S(dk, 0.2, -0.46, 1.28, 0)] };
    o.legs = quadLegs(c, lt); return o;
  },
  frog(c) {
    const lt = shade(c, 0.65), o = {};
    o.body = [S(c, 1.05, -0.05, 1.4, 0, 1.05, 0.95, 1.05), S(lt, 0.88, 0.25, 1.22, 0, 0.98, 0.88, 0.96)];
    o.head = { at: [0.15, 2.0, 0], g: [S(c, 0.92, 0, 0.28, 0, 1, 0.72, 1.12), S(lt, 0.72, 0.28, 0.06, 0, 1, 0.55, 1.14), S(c, 0.38, 0.22, 0.9, 0.52), S(c, 0.38, 0.22, 0.9, -0.52), ...eyes(0.42, 0.95, 0.52, 0.29), smile(0.93, 0.3, 0.4), ...cheeks(0.82, 0.26, 0.62)] };
    o.legs = biLegs(c, shade(c, -0.15), 0.8, 0.68, 0.27); o.arms = arms(c, lt, 1.7, 1.0, 0.2, 0.14); return o;
  },
  princess(c) {
    const skin = '#ffd9b8', hair = '#ffcf4a', o = {}, lt = shade(c, 0.45);
    o.body = [paint(new THREE.CylinderGeometry(0.42, 1.15, 1.45, 24), c, 0, 1.12, 0), TO(lt, 1.12, 0.12, 0, 0.42, 0, Math.PI / 2), S(c, 0.5, 0, 1.92, 0, 0.9, 0.8, 1), TO(C_GOLD, 0.45, 0.06, 0, 1.75, 0, Math.PI / 2), S(lt, 0.26, 0, 2.05, 0.5), S(lt, 0.26, 0, 2.05, -0.5)];
    o.head = { at: [0, 2.3, 0], g: [S(skin, 0.64, 0.05, 0.4, 0), S(hair, 0.72, -0.14, 0.48, 0, 0.95, 1, 1.05), S(hair, 0.5, -0.45, -0.1, 0, 0.8, 1.5, 1.15), S(hair, 0.32, 0.4, 0.82, 0.2, 0.8, 0.5, 1.2), S(hair, 0.3, 0.38, 0.84, -0.22, 0.8, 0.5, 1),
      ...eyes(0.56, 0.42, 0.25, 0.19, '#2c55b8'), smile(0.66, 0.2, 0.13), ...cheeks(0.56, 0.24, 0.36), CY(C_GOLD, 0.38, 0.33, 0.2, -0.02, 1.14, 0, 0, 0, 0, 20),
      ...[0, 1, 2, 3, 4].map(i => CO(C_GOLD, 0.1, 0.3, -0.02 + 0.32 * Math.cos(i * 1.257), 1.34, 0.32 * Math.sin(i * 1.257))), S('#ff3b6b', 0.09, 0.36, 1.16, 0)] };
    o.legs = biLegs(skin, shade(c, -0.2), 0.55, 0.3, 0.15); o.arms = arms(skin, skin, 2.05, 0.6, 0.05, 0.11); return o;
  },
  unicorn(c) {
    const lt = shade(c, 0.72), o = {}, mane = ['#ff6bb5', '#ffb84d', '#6be0ff', '#a78bff'];
    o.body = [S(lt, 0.85, -0.2, 1.75, 0, 1.4, 0.92, 0.88), CA(lt, 0.42, 0.7, 0.75, 2.2, 0, 0, 0, -0.5)];
    o.head = { at: [0.95, 2.65, 0], g: [S(lt, 0.6, 0.1, 0.3, 0, 1, 0.95, 0.92), S(shade(c, 0.35), 0.38, 0.62, 0.1, 0, 1, 0.82, 0.92), ...eyes(0.42, 0.45, 0.32, 0.21, '#5a2a8a'), CO(lt, 0.15, 0.42, -0.1, 0.95, 0.3), CO(lt, 0.15, 0.42, -0.1, 0.95, -0.3),
      ...mane.map((m, i) => S(m, 0.3 - i * 0.02, -0.32 - i * 0.14, 0.75 - i * 0.42, 0, 0.9, 1.1, 0.75))], glow: [CO('#ffd76a', 0.13, 0.9, 0.38, 1.12, 0, 0, 0, -0.35)] };
    o.tail = { at: [-1.35, 1.95, 0], g: mane.map((m, i) => CA(m, 0.13, 0.8, -0.28 - i * 0.04, -0.35, (i - 1.5) * 0.13, 0, 0, -0.5)) };
    o.legs = quadLegs(lt, c, 1.25); return o;
  },
  ninja(c) {
    const skin = '#ffd9b8', red = '#ff3350', dk = shade(c, -0.35), o = {};
    o.body = [S(c, 0.82, 0, 1.55, 0, 0.95, 1.1, 1), TO(red, 0.76, 0.11, 0, 1.35, 0, Math.PI / 2), BX(red, 0.12, 0.45, 0.2, 0.75, 1.1, 0.15, 0.05), CY('#c9d3e0', 0.05, 0.05, 1.7, -0.85, 1.95, 0, 0.7), CY(dk, 0.08, 0.08, 0.55, -0.85, 2.75, 0.68, 0.7)];
    o.head = { at: [0, 2.35, 0], g: [S(c, 0.78, 0, 0.45, 0), S(skin, 0.62, 0.22, 0.5, 0, 0.98, 0.42, 1.08), ...eyes(0.7, 0.52, 0.27, 0.17), TO(red, 0.72, 0.09, 0, 0.8, 0, Math.PI / 2 + 0.05), BX(red, 0.85, 0.07, 0.17, -1.05, 0.78, 0.14, 0.03, 0, 0.25, 0.2), BX(red, 0.75, 0.07, 0.17, -1.0, 0.68, -0.12, 0.03, 0, -0.2, -0.05)] };
    o.legs = biLegs(c, dk, 0.95, 0.38, 0.22); o.arms = arms(c, skin, 2.0, 0.82, 0, 0.15); return o;
  },
  tabodi(c) {
    const lt = '#fff3cf', dk = shade(c, -0.35), o = {};
    o.body = [S(c, 1.2, 0, 1.75, 0, 0.95, 1.08, 0.98), S(lt, 0.92, 0.36, 1.5, 0, 0.88, 1, 0.9), ...[0.9, 1.6, 2.3].map(y => TO(dk, Math.sqrt(Math.max(0.1, 1.44 - ((y - 1.75) / 1.08) ** 2)) * 0.93, 0.09, -0.06, y, 0, Math.PI / 2))];
    o.head = { at: [0.1, 2.3, 0], g: [...eyes(0.82, 0.1, 0.38, 0.34), smile(1.06, -0.42, 0.24), BX(W, 0.1, 0.24, 0.22, 1.1, -0.52, 0, 0.04), CY(c, 0.05, 0.07, 0.6, -0.1, 0.95, 0.35, 0.3), CY(c, 0.05, 0.07, 0.6, -0.1, 0.95, -0.35, -0.3)],
      glow: [S('#ffd23f', 0.17, -0.1, 1.28, 0.45), S('#ffd23f', 0.17, -0.1, 1.28, -0.45)] };
    o.legs = biLegs(c, dk, 0.7, 0.5, 0.24); o.arms = arms(c, lt, 1.75, 1.12, 0.1, 0.14); return o;
  },
  redpanda(c) {
    const f = '#d0632a', cr = '#fff0d8', dk = '#3a221a', o = {};
    o.body = [S(f, 0.98, 0, 1.5, 0, 0.98, 1.12, 1), S(dk, 0.72, 0.34, 1.35, 0, 0.92, 1.05, 0.9), TO(c, 0.62, 0.2, 0.05, 2.25, 0, Math.PI / 2), BX(c, 0.2, 0.85, 0.34, 0.75, 1.8, 0.35, 0.08, 0.1, 0, 0.12)];
    o.head = { at: [0.05, 2.4, 0], g: [S(f, 0.82, 0, 0.42, 0, 0.95, 0.9, 1.1), S(cr, 0.36, 0.55, 0.22, 0, 1, 0.75, 1.1), S(K, 0.11, 0.9, 0.34, 0, 1, 0.8, 1.2), S(cr, 0.24, 0.52, 0.3, 0.52, 0.7, 1, 0.9), S(cr, 0.24, 0.52, 0.3, -0.52, 0.7, 1, 0.9), S(cr, 0.13, 0.62, 0.84, 0.3), S(cr, 0.13, 0.62, 0.84, -0.3), ...eyes(0.7, 0.52, 0.29, 0.17),
      S(f, 0.3, -0.05, 1.08, 0.6, 0.6), S(f, 0.3, -0.05, 1.08, -0.6, 0.6), S(cr, 0.19, 0.08, 1.08, 0.6, 0.6), S(cr, 0.19, 0.08, 1.08, -0.6, 0.6)] };
    o.tail = { at: [-0.85, 1.1, 0], g: [0, 1, 2, 3, 4].map(i => S(i % 2 ? cr : f, 0.36 - i * 0.02, -0.3 - i * 0.3, 0.12 + i * i * 0.06, 0)) };
    o.legs = biLegs(dk, dk, 0.8, 0.46, 0.27); o.arms = arms(dk, dk, 1.95, 0.9, 0.1, 0.19); return o;
  },
  polar(c) {
    const f = '#f4f8ff', sh = '#d9e5f2', o = {};
    o.body = [S(f, 1.12, 0, 1.55, 0, 0.98, 1.1, 1), S(sh, 0.82, 0.4, 1.4, 0, 0.88, 1, 0.9)];
    o.head = { at: [0.05, 2.5, 0], g: [S(f, 0.8, 0, 0.4, 0), S(f, 0.42, 0.62, 0.2, 0, 1, 0.75, 1), S(K, 0.14, 1.02, 0.32, 0, 0.8, 0.8, 1.3), S(f, 0.26, -0.05, 1.06, 0.52), S(f, 0.26, -0.05, 1.06, -0.52), S(sh, 0.15, 0.1, 1.06, 0.52), S(sh, 0.15, 0.1, 1.06, -0.52),
      BX(c, 0.16, 0.42, 0.58, 0.72, 0.6, 0.34, 0.07), BX(c, 0.16, 0.42, 0.58, 0.72, 0.6, -0.34, 0.07), BX(c, 0.1, 0.1, 0.3, 0.76, 0.66, 0, 0.04), BX('#10131c', 0.1, 0.28, 0.44, 0.79, 0.6, 0.34, 0.04), BX('#10131c', 0.1, 0.28, 0.44, 0.79, 0.6, -0.34, 0.04), BX(c, 0.8, 0.09, 0.07, 0.32, 0.66, 0.74, 0.03), BX(c, 0.8, 0.09, 0.07, 0.32, 0.66, -0.74, 0.03)] };
    o.legs = biLegs(f, sh, 0.75, 0.52, 0.32); o.arms = arms(f, sh, 2.0, 1.0, 0.05, 0.23); return o;
  },
  moose(c) {
    const an = '#e2b071', nose = shade(c, -0.55), o = {};
    o.body = [S(c, 0.88, -0.25, 1.75, 0, 1.4, 0.95, 0.9), S(c, 0.6, 0.65, 2.1, 0, 0.95, 1.15, 0.9)];
    o.head = { at: [0.95, 2.5, 0], g: [S(c, 0.58, 0, 0.32, 0), S(nose, 0.48, 0.58, 0.08, 0, 1.05, 0.8, 0.95), S(K, 0.07, 1.0, 0.24, 0.18), S(K, 0.07, 1.0, 0.24, -0.18), ...eyes(0.34, 0.52, 0.32, 0.2), ...[-1, 1].flatMap(s => [CA(an, 0.1, 0.5, -0.1, 0.98, 0.55 * s, 0.95 * s), S(an, 0.42, -0.1, 1.24, 1.0 * s, 0.25, 0.75, 1), CO(an, 0.1, 0.42, -0.1, 1.68, 0.8 * s), CO(an, 0.1, 0.42, -0.1, 1.62, 1.2 * s, 0.35 * s), S(c, 0.22, -0.15, 0.62, 0.62 * s, 0.5, 0.6, 1.2)])] };
    o.tail = { at: [-1.4, 1.95, 0], g: [S(shade(c, 0.5), 0.2, -0.1, 0, 0)] }; o.legs = quadLegs(c, nose, 1.2, 0.45, 0.2); return o;
  },
  owl(c) {
    const f = '#fff0cf', or = '#ff9f1c', o = {}, dk = shade(c, -0.25);
    o.body = [S(c, 1.05, 0, 1.6, 0, 0.95, 1.18, 1), S(f, 0.85, 0.3, 1.4, 0, 0.9, 1.05, 0.88), ...[0, 1, 2].map(i => S(dk, 0.1, 1.04 - i * 0.02, 1.5 - i * 0.28, (i % 2 ? 0.2 : -0.2), 0.4, 0.8, 1.2))];
    o.head = { at: [0, 2.45, 0], g: [S(c, 0.9, 0, 0.3, 0, 0.95, 0.85, 1.12), S(f, 0.44, 0.5, 0.34, 0.38, 0.7), S(f, 0.44, 0.5, 0.34, -0.38, 0.7), ...eyes(0.76, 0.36, 0.37, 0.3, '#5a3200'), CO(or, 0.15, 0.4, 0.95, 0.12, 0, 0, 0, -2.1), CO(c, 0.24, 0.65, 0, 1.05, 0.6, 0.45), CO(c, 0.24, 0.65, 0, 1.05, -0.6, -0.45)] };
    o.wings = [-1, 1].map(s => ({ at: [-0.05, 2.1, 0.92 * s], s, g: [S(dk, 0.62, -0.1, -0.5, 0.12 * s, 0.75, 1.2, 0.28)] }));
    o.legs = biLegs(or, or, 0.5, 0.4, 0.15); return o;
  },
  fox(c) {
    const w = '#fff8ee', dk = '#3a2430', o = {};
    o.body = [S(c, 0.78, -0.2, 1.55, 0, 1.45, 0.9, 0.86), S(w, 0.56, 0.62, 1.45, 0, 0.85, 1, 0.82)];
    o.head = { at: [0.85, 2.15, 0], g: [S(c, 0.7, 0, 0.32, 0, 0.95, 0.92, 1.1), CO(w, 0.36, 0.85, 0.72, 0.12, 0, 0, 0, -Math.PI / 2 - 0.1), S(K, 0.12, 1.14, 0.1, 0), S(w, 0.3, 0.3, 0.1, 0.45), S(w, 0.3, 0.3, 0.1, -0.45), ...eyes(0.5, 0.45, 0.32, 0.2), CO(c, 0.3, 0.78, -0.08, 1.1, 0.45, 0.22), CO(c, 0.3, 0.78, -0.08, 1.1, -0.45, -0.22), CO(dk, 0.17, 0.45, 0.06, 1.12, 0.45, 0.22), CO(dk, 0.17, 0.45, 0.06, 1.12, -0.45, -0.22)] };
    o.tail = { at: [-1.25, 1.6, 0], g: [S(c, 0.48, -0.6, 0.25, 0, 1.5, 0.95, 0.95, 0, 0, -0.35), S(w, 0.34, -1.2, 0.48, 0, 1.2, 0.95, 0.95, 0, 0, -0.35)] };
    o.legs = quadLegs(c, dk); return o;
  },
  bee(c) {
    const k = '#231c1c', o = {};
    o.body = [S(c, 0.95, -0.1, 1.75, 0, 1.25, 1, 1), TO(k, 0.88, 0.17, 0.12, 1.75, 0, 0, Math.PI / 2), TO(k, 0.8, 0.17, -0.58, 1.75, 0, 0, Math.PI / 2), CO(k, 0.2, 0.5, -1.4, 1.75, 0, 0, 0, Math.PI / 2)];
    o.head = { at: [0.85, 2.0, 0], g: [S(shade(c, 0.35), 0.72, 0.15, 0.1, 0), ...eyes(0.7, 0.24, 0.32, 0.25), smile(0.86, -0.1, 0.18), ...cheeks(0.74, -0.02, 0.45), CY(k, 0.035, 0.035, 0.6, 0.2, 0.95, 0.28, 0.35), CY(k, 0.035, 0.035, 0.6, 0.2, 0.95, -0.28, -0.35), S(k, 0.12, 0.2, 1.25, 0.39), S(k, 0.12, 0.2, 1.25, -0.39)] };
    o.wings = [-1, 1].map(s => ({ at: [-0.15, 2.55, 0.25 * s], s, fast: true, g: [S('#eafcff', 0.62, -0.1, 0.5, 0.35 * s, 0.75, 1.1, 0.12, 0.6 * s)] }));
    o.legs = biLegs(k, k, 0.75, 0.35, 0.12); return o;
  },
  octo(c) {
    const lt = shade(c, 0.5), o = {};
    o.body = [S(c, 1.08, 0, 2.2, 0, 0.98, 1.15, 1.02), S(lt, 0.14, -0.4, 3.1, 0.5), S(lt, 0.18, -0.15, 3.25, -0.4), S(lt, 0.11, -0.7, 2.9, -0.2)];
    o.head = { at: [0.1, 2.2, 0], g: [...eyes(0.82, 0.1, 0.4, 0.33), smile(1.0, -0.38, 0.22), ...cheeks(0.86, -0.3, 0.6)] };
    o.legs = [0, 1, 2, 3, 4, 5].map(i => { const a = i / 6 * Math.PI * 2 + 0.5; return { at: [Math.cos(a) * 0.62, 1.35, Math.sin(a) * 0.68], ph: i * 1.05, g: [CA(c, 0.23, 0.65, Math.cos(a) * 0.12, -0.5, Math.sin(a) * 0.12, Math.sin(a) * -0.2, 0, Math.cos(a) * 0.2), S(lt, 0.25, Math.cos(a) * 0.28, -1.08, Math.sin(a) * 0.28, 1.1, 0.8, 1.1)] }; }); return o;
  },
  yeti(c) {
    const f = '#f7fbff', fc = '#8fc4ec', o = {};
    o.body = [S(f, 1.15, 0, 1.75, 0, 0.92, 1.12, 1.05), BX(c, 0.5, 0.75, 1.1, 0.78, 1.55, 0, 0.2), ...[0, 1, 2, 3, 4, 5].map(i => CO(f, 0.26, 0.5, -0.1 + Math.cos(i) * 0.7, 0.72, Math.sin(i * 1.05) * 0.8, Math.PI))];
    o.head = { at: [0.1, 2.55, 0], g: [S(f, 0.82, 0, 0.35, 0, 0.95, 0.95, 1.05), S(fc, 0.56, 0.38, 0.28, 0, 0.8, 0.85, 1.05), ...eyes(0.76, 0.4, 0.26, 0.18), smile(0.84, 0.1, 0.18), CO('#c9b8ff', 0.15, 0.55, -0.05, 1.1, 0.5, 0.45), CO('#c9b8ff', 0.15, 0.55, -0.05, 1.1, -0.5, -0.45), CO(f, 0.18, 0.4, 0, 1.2, 0)] };
    o.legs = biLegs(f, fc, 0.8, 0.5, 0.33); o.arms = arms(f, fc, 2.15, 1.08, 0.05, 0.27); return o;
  },
  ladybug(c) {
    const k = '#1d1a22', o = {};
    o.body = [S(c, 1.08, -0.15, 1.55, 0, 1.12, 1.02, 1.08), S(k, 0.98, 0, 1.35, 0, 1.12, 0.95, 1), BX(k, 1.9, 0.08, 0.08, -0.2, 2.62, 0, 0.03), ...[[-0.6, 2.35, 0.45], [-0.6, 2.35, -0.45], [0.2, 2.45, 0.45], [0.2, 2.45, -0.45], [-0.95, 1.85, 0.65], [-0.95, 1.85, -0.65], [-0.25, 1.95, 1.0], [-0.25, 1.95, -1.0]].map(p => S(k, 0.21, ...p))];
    o.head = { at: [0.85, 2.0, 0], g: [S(k, 0.72, 0.1, 0.12, 0), ...eyes(0.64, 0.24, 0.33, 0.28), smile(0.8, -0.12, 0.2), ...cheeks(0.7, -0.05, 0.48), CY(k, 0.035, 0.035, 0.55, 0.15, 0.95, 0.25, 0.35), CY(k, 0.035, 0.035, 0.55, 0.15, 0.95, -0.25, -0.35), S(c, 0.13, 0.15, 1.22, 0.35), S(c, 0.13, 0.15, 1.22, -0.35)] };
    o.legs = quadLegs(k, k, 0.8, 0.62, 0.13, -0.7, 0.5); return o;
  },
};
const C_GOLD = '#ffc62e';
export const KINDS = Object.keys(B);

export class Avatar {
  constructor(kind, color, mats) {
    this.key = kind + color; this.kind = kind;
    this.root = new THREE.Group(); this.inner = new THREE.Group(); this.root.add(this.inner);
    this.geos = []; this.t = Math.random() * 5; this.duck = 0; this.sq = 0; this.sqv = 0; this.pop = 0.6; this.lean = 0;
    const d = (B[kind] || B.dino)(color);
    const mesh = (list, glow, parent) => { const g = merge(list); this.geos.push(g); const m = new THREE.Mesh(g, glow ? mats.glow : mats.toy); m.castShadow = !glow; m.receiveShadow = !glow; parent.add(m); };
    const part = p => { const g = new THREE.Group(); g.position.set(...p.at); mesh(p.g, false, g); if (p.glow) mesh(p.glow, true, g); this.inner.add(g); return Object.assign(g, { ph: p.ph || 0, s: p.s || 1, fast: p.fast, y0: p.at[1], x0: p.at[0] }); };
    mesh(d.body, false, this.inner); if (d.glow) mesh(d.glow, true, this.inner);
    this.head = part(d.head); this.legs = (d.legs || []).map(part); this.arms = (d.arms || []).map(part); this.wings = (d.wings || []).map(part); this.tail = d.tail ? part(d.tail) : null;
  }
  bump(v) { this.sqv += v; }
  // o: {run, air, duck, speed, vy, cheer, stun}
  update(dt, o) {
    const sp = o.run ? 9 + (o.speed || 3) * 1.5 : 0; this.t += dt * (o.run ? sp : 2.2);
    const t = this.t, k = 1 - Math.exp(-dt * 16);
    this.duck += ((o.duck ? 1 : 0) - this.duck) * k;
    this.sqv += (-this.sq * 260 - this.sqv * 15) * dt; this.sq += this.sqv * dt; this.sq = Math.max(-0.35, Math.min(0.35, this.sq));
    this.pop += (1 - this.pop) * (1 - Math.exp(-dt * 10));
    const run = o.run && !o.air ? 1 : 0, amp = run * 0.95;
    this.legs.forEach(l => { const s = Math.sin(t + l.ph); l.rotation.z = o.air ? (l.ph ? -0.9 : 0.55) : s * amp; l.position.y = l.y0 + (run ? Math.max(0, Math.cos(t + l.ph)) * 0.16 : 0); });
    this.arms.forEach(a => { a.rotation.z = o.cheer ? Math.PI - 0.5 + Math.sin(t * 5 + a.ph) * 0.3 : o.air ? 1.7 + Math.sin(this.t * 2) * 0.2 : run ? Math.sin(t + a.ph) * 1.0 + 0.35 : Math.sin(t + a.ph * 0.3) * 0.08; });
    this.wings.forEach(w => { const f = w.fast ? Math.sin(performance.now() * 0.06) * 0.6 : o.air || o.cheer ? Math.sin(performance.now() * 0.025) * 0.9 + 0.9 : Math.sin(t) * 0.12 + 0.12; w.rotation.x = -f * w.s; });
    if (this.tail) { this.tail.rotation.y = Math.sin(t * 0.7) * 0.3; this.tail.rotation.z = o.air ? 0.35 : Math.sin(t) * 0.1; }
    this.head.rotation.z = Math.sin(t * (run ? 2 : 1) + 0.6) * 0.06 + (o.air ? 0.12 : 0); this.head.rotation.x = o.cheer ? Math.sin(t * 2.4) * 0.14 : 0;
    this.head.position.y = this.head.y0 - this.duck * 0.35;
    const bob = run ? Math.abs(Math.sin(t)) * 0.2 : o.cheer ? Math.abs(Math.sin(t * 2.4)) * 0.8 : Math.sin(t) * 0.02;
    this.inner.position.y = bob * (1 - this.duck);
    const lean = o.air ? THREE.MathUtils.clamp(-(o.vy || 0) * 0.03, -0.3, 0.3) : run ? -0.1 : 0; this.lean += (lean - this.lean) * k;
    this.inner.rotation.z = this.lean; this.inner.rotation.x = o.stun ? Math.sin(performance.now() * 0.02) * 0.12 : 0;
    const sy = (1 + this.sq) * (1 - this.duck * 0.5) * this.pop, sx = (1 - this.sq * 0.5) * (1 + this.duck * 0.16) * this.pop; this.inner.scale.set(sx, sy, sx);
  }
  dispose() { this.geos.forEach(g => g.dispose()); this.root.removeFromParent(); }
}
