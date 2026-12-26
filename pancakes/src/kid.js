// Lior, a cartoon kid with a full rig: knees, elbows, blinking eyes, a mouth that reacts, and a bouncing top-knot.
import * as THREE from 'three';
import { S, CY, CO, BX, CA, TO, shade, merge } from '../../3d/src/chars.js';
import { blobby, mv, C } from './veg.js';
import { FOOD } from './food.js';
const PI = Math.PI, ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
// to add another kid: one more line here (looks) - the rig is shared
export const HEROES = [{ id: 'lior', name: 'ליאור', rate: 1, dmg: 1, jump: 1.05, power: 1,
  skin: '#efb48c', hair: '#5a3824', hair2: '#8a5c3c', eye: '#4a2c1a', jacket: '#3f6ea8', jacket2: '#2c4f80', stitch: '#a9c6e6', shirt: '#2d3658', pants: '#c9ad8a', shoe: '#f6f4ec', knot: true }];

export class Hero {
  constructor(k, mats) {
    this.k = k; this.root = new THREE.Group(); this.inner = new THREE.Group(); this.root.add(this.inner); this.geos = []; this.t = 0; this.thr = 0; this.sq = 0; this.sv = 0; this.lean = 0; this.yaw = 0; this.kx = 0; this.kv = 0; this.blink = 2; this.mood = 0; this.root.scale.setScalar(0.88);
    const add = (l, p, m = mats.toy) => { const g = Array.isArray(l) ? merge(l) : l; this.geos.push(g); const q = new THREE.Mesh(g, m); q.castShadow = q.receiveShadow = true; p.add(q); return q; }, grp = (p, x, y, z) => { const g = new THREE.Group(); g.position.set(x, y, z); p.add(g); return g; };
    const sk = k.skin, J = C(k.jacket), J2 = C(k.jacket2), ST = C(k.stitch), SH = C(k.shirt), o = new THREE.Color();
    // --- torso: open denim jacket over a navy shirt ---
    this.body = grp(this.inner, 0, 1.22, 0);
    const edge = []; for (let i = 0; i < 26; i++) for (const s of [-1, 1]) { const y = -0.56 + i / 25 * 1.44, z = s * (0.115 + Math.max(0, y) * 0.34), x = Math.sqrt(Math.max(0, 1 - y * y - z * z)), q = (1 - Math.max(0, y - 0.55) * 0.35) * 1.005; edge.push(CA(k.stitch, 0.036, 0.05, x * q * 0.7, y * q * 0.82 + 0.72, z * q * 0.82)); }
    add([...edge, mv(blobby(0.7, 0.82, 0.82, (x, y) => 1 + 0.1 * (y < -0.55 ? 1 : 0) - Math.max(0, y - 0.55) * 0.35, (x, y, z) => {
      const open = 0.1 + Math.max(0, y) * 0.34, az = Math.abs(z); if (x > 0.3 && az < open) return SH;
      if (x > 0.3 && az < open + 0.05) return ST; if (y < -0.55) return Math.abs(y + 0.58) < 0.025 ? ST : J2;
      if (x < 0 && Math.abs(y - 0.42) < 0.022) return ST; if (x < 0 && y < 0.42 && Math.abs(az - 0.42) < 0.02) return ST;
      return o.copy(J).lerp(J2, 0.35 * (0.5 + 0.5 * Math.sin(x * 23 + z * 31) * Math.sin(y * 27))).lerp(ST, 0.08 + 0.1 * Math.max(0, y)); }, 130), 0, 0.72, 0),
      BX(k.jacket2, 0.1, 0.36, 0.34, 0.6, 0.92, 0.43, 0.05, 0, -0.55, 0.08), BX(k.jacket2, 0.1, 0.36, 0.34, 0.6, 0.92, -0.43, 0.05, 0, 0.55, 0.08), BX(k.stitch, 0.11, 0.05, 0.36, 0.605, 1.08, 0.43, 0.02, 0, -0.55, 0.08), BX(k.stitch, 0.11, 0.05, 0.36, 0.605, 1.08, -0.43, 0.02, 0, 0.55, 0.08),
      ...[1.12, 0.86, 0.6, 0.34].flatMap((y, i) => [S('#dfe5ee', 0.055, 0.67 - (i === 0 ? 0.08 : 0), y, 0.22 + (y - 0.3) * 0.2, 0.5)]),
      BX(k.jacket, 0.42, 0.12, 0.3, 0.3, 1.45, 0.34, 0.05, 0.5, -0.5, -0.35), BX(k.jacket, 0.42, 0.12, 0.3, 0.3, 1.45, -0.34, 0.05, -0.5, 0.5, -0.35), BX(k.jacket, 0.14, 0.24, 0.85, -0.36, 1.47, 0, 0.06, 0, 0, 0.35), TO(k.shirt, 0.3, 0.09, 0.03, 1.46, 0, PI / 2 - 0.15), CY(sk, 0.24, 0.27, 0.35, 0, 1.55, 0)], this.body);
    // --- a pancake-stack backpack ---
    this.pack = grp(this.body, -0.82, 0.62, 0); const pk = []; for (let i = 0; i < 4; i++) pk.push(mv(FOOD.pancake.geo(true).scale(0.92, 1, 0.92), 0, -0.3 + i * 0.22, 0)); pk.push(S('#a8500f', 0.4, 0, 0.52, 0, 1.05, 0.14, 1), S('#a8500f', 0.12, -0.42, 0.35, 0.16, 0.6, 1.9, 1), S('#a8500f', 0.1, -0.4, 0.4, -0.2, 0.6, 1.4, 1), BX('#ffe27a', 0.24, 0.13, 0.24, 0, 0.6, 0, 0.04, 0, 0.5)); add(pk, this.pack);
    add([-1, 1].flatMap(s => [CA('#e2574a', 0.055, 0.75, 0.2, 1.42, 0.42 * s, 0, 0, PI / 2 - 0.25), CA('#e2574a', 0.055, 0.62, 0.56, 1.02, 0.52 * s, 0, 0, 0.12)]), this.body);
    // --- head ---
    this.head = grp(this.body, 0.03, 2.38, 0); const HR = C(k.hair), H2 = C(k.hair2), SK = C(sk), RO = C('#f59a8a');
    const face = blobby(0.84, 0.84, 0.83, (x, y, z) => { const c = Math.exp(-((y + 0.32) ** 2 + (Math.abs(z) - 0.5) ** 2 + (x - 0.72) ** 2) * 7); return 1 + c * 0.075 - (y < -0.5 ? (-0.5 - y) * 0.16 : 0); }, (x, y, z) => o.copy(SK).lerp(RO, 0.55 * Math.exp(-((y + 0.27) ** 2 + (Math.abs(z) - 0.6) ** 2) * 22) * (x > 0 ? 1 : 0)), 48);
    const hairK = (x, y, z) => y - x * 0.72 + 0.27 - Math.abs(z) * 0.12 + 0.05 * Math.sin(z * 9 + 1);
    const hair = blobby(0.9, 0.93, 0.9, (x, y, z) => 0.7 + 0.32 * ss(-0.06, 0.08, hairK(x, y, z)) + 0.012 * Math.sin(Math.atan2(z, x - 0.25) * 26), (x, y, z) => o.copy(HR).lerp(H2, (0.5 + 0.5 * Math.sin(Math.atan2(z, x - 0.25) * 26)) * 0.6 * ss(-0.3, 0.8, y)), 96);
    add([face, hair, S(sk, 0.17, 0.02, -0.08, 0.86, 0.7, 1.1, 0.55), S(sk, 0.17, 0.02, -0.08, -0.86, 0.7, 1.1, 0.55), S(shade(sk, -0.12), 0.09, 0.05, -0.08, 0.92, 0.6, 1.1, 0.4), S(shade(sk, -0.12), 0.09, 0.05, -0.08, -0.92, 0.6, 1.1, 0.4), S(shade(sk, 0.08), 0.115, 0.87, -0.13, 0, 0.8, 0.85, 1.05),
      CA(k.hair, 0.045, 0.2, 0.3, 0.02, 0.8, 0.1, 0, 0.12), CA(k.hair, 0.045, 0.2, 0.3, 0.02, -0.8, -0.1, 0, 0.12)], this.head);
    this.eyes = [-1, 1].map(s => { const g = grp(this.head, 0.75, 0.08, 0.31 * s); g.rotation.y = -0.36 * s; add([S('#ffffff', 0.185, 0, 0, 0, 0.45, 1.1, 0.95), S(k.eye, 0.13, 0.055, 0, -0.02 * s, 0.35, 1.05, 1), S('#0f0a08', 0.075, 0.09, 0, -0.02 * s, 0.35, 1.05, 1), S('#ffffff', 0.042, 0.115, 0.06, 0.035, 0.4), S('#ffffff', 0.022, 0.115, -0.05, -0.05, 0.4)], g); return g; });
    this.lids = [-1, 1].map(s => { const g = grp(this.head, 0.79, 0.07, 0.31 * s); add([CA('#3a2418', 0.022, 0.2, 0, 0, 0, PI / 2)], g); g.visible = false; return g; });
    this.brows = [-1, 1].map(s => { const g = grp(this.head, 0.79, 0.35, 0.32 * s); add([CA(k.hair2, 0.026, 0.17, 0, 0, 0, PI / 2)], g); g.s = s; return g; });
    this.mouth = grp(this.head, 0.79, -0.37, 0); add([mv(blobby(0.085, 0.2, 0.29, (x, y) => y > 0.12 ? 0.12 / y : 1, () => C('#7a1f28'), 26), 0, 0.04, 0), S('#f2788a', 0.14, 0.04, -0.06, 0, 0.4, 0.55, 1.05), BX('#ffffff', 0.07, 0.07, 0.36, 0.05, 0.035, 0, 0.025)], this.mouth);
    this.smile = grp(this.head, 0.83, -0.33, 0); const sm = new THREE.TorusGeometry(0.17, 0.028, 8, 18, PI); add([mv(TOp(sm, '#8a3038'), 0, 0, 0)], this.smile);
    if (k.knot) { this.knot = grp(this.head, 0.12, 0.9, 0); add([TO('#e23b6a', 0.12, 0.05, 0, 0.03, 0, PI / 2), CO(k.hair, 0.17, 0.3, 0, -0.02, 0, PI, 0, 0), ...[0, 1, 2, 3, 4, 5].map(i => CA(i % 2 ? k.hair : k.hair2, 0.075, 0.2, Math.cos(i * 1.047) * 0.09, 0.2, Math.sin(i * 1.047) * 0.09, Math.sin(i * 1.047) * 0.55, 0, -Math.cos(i * 1.047) * 0.55)), S(k.hair, 0.13, 0, 0.18, 0)], this.knot); }
    // --- arms with elbows ---
    this.arms = [-1, 1].map(s => { const u = grp(this.body, 0, 1.28, 0.74 * s); add([S(k.jacket, 0.27, 0, 0, 0), CA(k.jacket, 0.21, 0.28, 0, -0.26, 0.05 * s)], u); const f = grp(u, 0, -0.52, 0.06 * s); add([CA(k.jacket, 0.19, 0.2, 0, -0.14, 0), CY(k.stitch, 0.235, 0.235, 0.17, 0, -0.33, 0), CY(k.jacket2, 0.225, 0.225, 0.19, 0, -0.33, 0), S(sk, 0.19, 0, -0.52, 0), CA(sk, 0.06, 0.1, 0.13, -0.48, -0.08 * s, 0, 0, 0.8), ...[-0.08, 0, 0.08].map(z => CA(sk, 0.055, 0.1, 0.05, -0.66, z, 0, 0, 0.25))], f); u.f = f; u.s = s; return u; });
    this.hand = grp(this.arms[1].f, 0.12, -0.72, 0); this.held = {}; for (const id in FOOD) { const m = add(FOOD[id].geo(false), this.hand); m.visible = false; m.scale.setScalar(0.85); this.held[id] = m; }
    // --- legs with knees ---
    this.legs = [-1, 1].map(s => { const u = grp(this.inner, 0, 1.2, 0.34 * s); add([CA(k.pants, 0.3, 0.24, 0, -0.2, 0), BX(shade(k.pants, -0.12), 0.34, 0.3, 0.1, 0, -0.3, 0.27 * s, 0.04)], u); const f = grp(u, 0, -0.52, 0); add([CA(k.pants, 0.26, 0.16, 0, -0.12, 0), TO(shade(k.pants, -0.12), 0.2, 0.07, 0, -0.33, 0, PI / 2), CY('#2d3658', 0.16, 0.16, 0.12, 0, -0.41, 0), S(k.shoe, 0.27, 0.08, -0.5, 0, 1.4, 0.72, 0.95), S('#ffffff', 0.2, 0.32, -0.54, 0, 1, 0.7, 1.05), BX('#dcd8c8', 0.86, 0.11, 0.5, 0.1, -0.64, 0, 0.05), ...[0, 1, 2].map(i => BX('#ffffff', 0.05, 0.04, 0.26, 0.14 + i * 0.09, -0.31 - i * 0.045, 0, 0.015, 0, 0, -0.5)), BX('#8fb0d9', 0.24, 0.07, 0.03, 0.02, -0.5, 0.255 * s, 0.01, 0, 0, 0.35)], f); u.f = f; u.s = s; return u; });
  }
  fire() { this.thr = 1; }
  bump(v) { this.sv += v; }
  face(m, t = 0.7) { this.mood = m; this.moodT = t; }
  update(dt, o) {     // {run, air, speed, steer, cheer, aimY, aim, food, eat}
    this.t += dt * (o.run ? 11 + (o.speed || 0) * 0.22 : 3); const t = this.t, k = 1 - Math.exp(-dt * 14), run = o.run && !o.air;
    this.sv += (-this.sq * 240 - this.sv * 14) * dt; this.sq = Math.max(-0.3, Math.min(0.3, this.sq + this.sv * dt)); this.thr = Math.max(0, this.thr - dt * 6.5); this.moodT = (this.moodT || 0) - dt; const mood = this.moodT > 0 ? this.mood : o.cheer ? 'yay' : o.aim ? 'brave' : 'happy';
    for (const l of this.legs) { const p = t + (l.s > 0 ? 0 : PI), s = Math.sin(p); l.rotation.z = o.air ? (l.s > 0 ? 1.0 : -0.5) : run ? s * 1.0 : o.cheer ? 0 : 0; l.f.rotation.z = o.air ? (l.s > 0 ? -1.3 : -0.9) : run ? -0.25 - Math.max(0, -Math.cos(p + 0.5)) * -0 - Math.max(0, Math.cos(p)) * 1.25 : 0; }
    const bob = o.cheer ? Math.abs(Math.sin(t * 2)) * 1.0 : run ? Math.abs(Math.sin(t + 0.4)) * 0.22 : Math.sin(t) * 0.02; this.inner.position.y = bob;
    this.lean += ((o.steer || 0) - this.lean) * k; this.inner.rotation.set(this.lean * 0.3, -this.lean * 0.3, run ? -0.13 : 0); this.yaw += ((o.aimY || 0) - this.yaw) * k;
    this.body.rotation.y = this.yaw * 0.5 + (run ? Math.sin(t) * 0.12 : 0) + (o.aim ? Math.sin(this.thr * PI) * 0.45 : 0); this.body.rotation.z = Math.sin(t * 2) * 0.02;
    this.head.rotation.set(-this.lean * 0.2 + (o.cheer ? Math.sin(t * 2.2) * 0.16 : 0), this.yaw * 0.4 - this.body.rotation.y * 0.6 + (o.eat ? 0 : run || o.cheer ? 0 : Math.sin(t * 0.3) * 0.25), Math.sin(t * 2 + 0.7) * (run ? 0.05 : 0.015) + (run ? 0.1 : 0));
    // arms: the right one throws, eats or cheers, the left one runs along
    const [L, R] = this.arms; L.rotation.set(-0.16, 0, o.cheer ? 2.7 + Math.sin(t * 5) * 0.3 : run ? -Math.sin(t + PI) * 0.9 : Math.sin(t) * 0.05); L.f.rotation.z = o.cheer ? 0.3 : run ? 1.25 : 0.25;
    const q = this.thr; let rz, fz; if (o.cheer) { rz = 2.8 + Math.sin(t * 5 + 1) * 0.3; fz = 0.2; } else if (o.eat) { rz = 1.0 + Math.sin(t * 2) * 0.06; fz = 1.9 + Math.sin(t * 2) * 0.12; } else if (o.aim || q > 0) { const s = q > 0 ? Math.sin((1 - q) * PI * 0.5) : 1; rz = 0.9 + s * 1.9; fz = q > 0 ? 0.1 + s * 1.1 : 1.2; } else { rz = run ? Math.sin(t + PI) * -0.9 * -1 : -0.05; fz = run ? 1.25 : 0.25; }
    R.rotation.z += (rz - R.rotation.z) * (q > 0 ? 0.8 : k); R.rotation.x = o.eat ? -0.25 : 0.2; R.rotation.y = o.eat ? 0.75 : 0; R.f.rotation.z += (fz - R.f.rotation.z) * (q > 0 ? 0.8 : k);
    for (const id in this.held) this.held[id].visible = id === o.food && q < 0.35; this.hand.rotation.z = o.eat ? -1.6 : -0.6;
    // face
    this.blink -= dt; if (this.blink < -0.12) this.blink = 1.6 + Math.random() * 3; const shut = this.blink < 0 || mood === 'ouch' || (mood === 'yay' && Math.sin(t) > 0.1); this.eyes.forEach(e => { e.visible = !shut; e.scale.set(1, mood === 'brave' ? 0.86 : 1, 1); }); this.lids.forEach((e, i) => { e.visible = shut; e.rotation.x = mood === 'yay' ? 0 : (i ? -0.25 : 0.25); });
    this.brows.forEach(b => { b.rotation.x += ((mood === 'brave' ? -0.4 : mood === 'ouch' ? 0.5 : 0.1) * b.s - b.rotation.x) * k; b.position.y = 0.35 + (mood === 'yay' ? 0.07 : mood === 'brave' ? -0.035 : 0); });
    const op = mood === 'yay' ? 1.35 + Math.sin(t * 6) * 0.2 : mood === 'ouch' ? 0.8 : mood === 'brave' ? 0.75 + q * 0.5 : o.eat ? 0.9 + 0.25 * Math.sin(t * 4) : 0.95; this.mouth.scale.set(1, op, mood === 'ouch' ? 0.65 : 1); this.smile.visible = false;
    if (this.knot) { this.kv += (-this.kx * 180 - this.kv * 7 + (run ? Math.cos(t * 2) * 60 : 0) - this.sv * 9) * dt; this.kx = Math.max(-0.7, Math.min(0.7, this.kx + this.kv * dt)); this.knot.rotation.set(-this.lean * 0.6, 0, this.kx + (run ? 0.25 : 0)); this.knot.scale.y = 1 + this.kx * 0.25; }
    this.pack.rotation.z = Math.sin(t * 2) * (run ? 0.07 : 0.01); this.inner.scale.set(1 - this.sq * 0.5, 1 + this.sq, 1 - this.sq * 0.5);
  }
  dispose() { this.geos.forEach(g => g.dispose()); this.root.removeFromParent(); }
}
function TOp(g, c) { const h = g.toNonIndexed(); h.deleteAttribute('uv'); const q = C(c), n = h.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set([q.r, q.g, q.b], i * 3); h.setAttribute('color', new THREE.BufferAttribute(a, 3)); h.rotateY(PI / 2); h.rotateX(PI); return h; }
