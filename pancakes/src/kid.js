// The three kids: skinned, sculpted bodies (made by bake.mjs), blinking eyes, a mouth that reacts, hair that swings.
import * as THREE from 'three';
import { S, CY, CO, BX, CA, TO, shade, merge } from '../../3d/src/chars.js';
import { blobby, mv, C } from './veg.js';
import { FOOD } from './food.js';
import { LOOKS } from './looks.mjs';
import bin from './heroes.bin';
export const HEROES = LOOKS; const PI = Math.PI, SH = 0.5, REST = 0.95;
// ---- unpack the baked meshes ----
const baked = {}; { const dv = new DataView(bin.buffer, bin.byteOffset), n = dv.getUint32(0, true), list = JSON.parse(new TextDecoder().decode(bin.subarray(4, 4 + n))), at = 4 + n, buf = bin.buffer.slice(bin.byteOffset + at, bin.byteOffset + bin.byteLength);
  baked.get = id => baked[id] || (baked[id] = list.filter(g => g.hero === id).map(g => { const q = new THREE.BufferGeometry(), v = g.nv * 3, p = Float32Array.from(new Int16Array(buf, g.p, v), x => x / 6000), c = Float32Array.from(new Uint8Array(buf, g.c, v), x => (x / 255) ** 2); q.setAttribute('position', new THREE.BufferAttribute(p, 3)); q.setAttribute('normal', new THREE.BufferAttribute(new Int8Array(buf, g.n, v), 3, true)); q.setAttribute('color', new THREE.BufferAttribute(c, 3)); q.setAttribute('skinIndex', new THREE.BufferAttribute(new Uint8Array(buf, g.j, g.nv * 4), 4)); q.setAttribute('skinWeight', new THREE.BufferAttribute(new Uint8Array(buf, g.w, g.nv * 4), 4, true)); q.setIndex(new THREE.BufferAttribute(new Uint16Array(buf, g.i, g.ni), 1)); return { ...g, geo: q }; })); }

export class Hero {
  constructor(k, mats) {
    this.k = k; this.root = new THREE.Group(); this.geos = []; this.t = 0; this.thr = 0; this.sq = 0; this.sv = 0; this.lean = 0; this.yaw = 0; this.kx = 0; this.kv = 0; this.blink = 2; this.mood = 0;
    const add = (l, p, m = mats.toy) => { const g = Array.isArray(l) ? merge(l) : l; this.geos.push(g); const q = new THREE.Mesh(g, m); q.castShadow = q.receiveShadow = true; p.add(q); return q; }, grp = (p, x, y, z, T = THREE.Group) => { const g = new T(); g.position.set(x, y, z); p.add(g); return g; }, bone = (p, x, y, z) => grp(p, x, y, z, THREE.Bone);
    const sk = k.skin, o = new THREE.Color();
    // --- skeleton ---
    this.inner = bone(this.root, 0, 0, 0); this.body = bone(this.inner, 0, 1.22, 0); this.head = bone(this.body, 0.03, 2.38, 0);
    this.arms = [-1, 1].map(s => { const u = bone(this.body, 0, 1.22, SH * s); u.f = bone(u, 0, -0.52, 0); u.s = s; u.rotation.x = -s * REST; return u; }); this.legs = [-1, 1].map(s => { const u = bone(this.inner, 0, 1.2, 0.29 * s); u.f = bone(u, 0, -0.52, 0); u.s = s; return u; });
    const [L, R] = this.arms, [l, r] = this.legs; this.root.updateMatrixWorld(true); this.skeleton = new THREE.Skeleton([this.inner, this.body, L, L.f, R, R.f, l, l.f, r, r.f, this.head]);
    if (k.knot) this.knot = grp(this.head, 0.12, 0.9, 0); if (k.curls) this.curls = grp(this.head, -0.3, 0.1, 0);
    for (const g of baked.get(k.id)) { if (g.set !== 'body') { const q = new THREE.Mesh(g.geo, mats[g.mat]); q.castShadow = q.receiveShadow = true; this[g.set].add(q); continue; } const q = new THREE.SkinnedMesh(g.geo, mats[g.mat]); q.castShadow = q.receiveShadow = true; q.frustumCulled = false; this.root.add(q); q.bind(this.skeleton, new THREE.Matrix4()); }
    if (this.knot) add([TO(k.tie, 0.125, 0.055, 0, 0.04, 0, PI / 2)], this.knot, mats.knit);
    // --- a pancake-stack backpack ---
    this.pack = grp(this.body, k.coat ? -1.1 : -0.96, 0.62, 0); const pk = []; for (let i = 0; i < 4; i++) pk.push(mv(FOOD.pancake.geo(true).scale(0.92, 1, 0.92), 0, -0.3 + i * 0.22, 0)); pk.push(S(k.syrup, 0.4, 0, 0.52, 0, 1.05, 0.14, 1), S(k.syrup, 0.12, -0.42, 0.35, 0.16, 0.6, 1.9, 1), S(k.syrup, 0.1, -0.4, 0.4, -0.2, 0.6, 1.4, 1), BX('#ffe27a', 0.24, 0.13, 0.24, 0, 0.6, 0, 0.04, 0, 0.5)); add(pk, this.pack, mats.food);
    if (k.gi) { this.belt = grp(this.body, 0.76, 0.2, 0); add([-1, 1].map(s => BX(k.belt, 0.05, 0.6, 0.13, 0.02, -0.29, 0.11 * s, 0.022, 0.26 * s)), this.belt, mats.gi); }
    if (k.skirt) { this.skirt = grp(this.inner, 0, 1.38, 0); const tier = (y, r, h, c) => { const g = new THREE.CylinderGeometry(r * 0.72, r, h, 72, 5, true).toNonIndexed(), p = g.attributes.position, n = p.count, a = new Float32Array(n * 3), q = C(c), w = C('#ffffff'); g.deleteAttribute('uv'); for (let i = 0; i < n; i++) { const x = p.getX(i), yy = p.getY(i), z = p.getZ(i), t = 0.5 - yy / h, an = Math.atan2(z, x), m = 1 + 0.07 * t * Math.sin(an * 13 + y * 9); p.setXYZ(i, x * m, yy + y + 0.03 * t * Math.sin(an * 13), z * m); o.copy(q).lerp(w, 0.12 * t + (Math.sin(an * 31 + yy * 40) * Math.sin(an * 17 - yy * 53) > 0.86 ? 0.6 : 0)); a.set([o.r, o.g, o.b], i * 3); } g.setAttribute('color', new THREE.BufferAttribute(a, 3)); g.computeVertexNormals(); return g; };
      add([tier(-0.08, 0.86, 0.34, k.skirt[2]), tier(-0.27, 0.99, 0.34, k.skirt[0]), tier(-0.46, 1.1, 0.36, k.skirt[1])], this.skirt, mats.tulle); }
    // --- face ---
    this.eyes = [-1, 1].map(s => { const g = grp(this.head, 0.75, 0.08, 0.31 * s); g.rotation.y = -0.36 * s; add([S('#ffffff', 0.185, 0, 0, 0, 0.45, 1.1, 0.95), S(k.eye, 0.13, 0.055, 0, -0.02 * s, 0.35, 1.05, 1), S('#0f0a08', 0.075, 0.09, 0, -0.02 * s, 0.35, 1.05, 1), S('#ffffff', 0.042, 0.115, 0.06, 0.035, 0.4), S('#ffffff', 0.022, 0.115, -0.05, -0.05, 0.4)], g, mats.eye); return g; });
    this.lids = [-1, 1].map(s => { const g = grp(this.head, 0.79, 0.07, 0.31 * s); add([CA('#3a2418', 0.022, 0.2, 0, 0, 0, PI / 2)], g); g.visible = false; return g; });
    this.brows = [-1, 1].map(s => { const g = grp(this.head, 0.79, 0.35, 0.32 * s); add([CA(k.hair2, 0.026, 0.17, 0, 0, 0, PI / 2)], g); g.s = s; return g; });
    this.mouth = grp(this.head, 0.79, -0.37, 0); add([mv(blobby(0.085, 0.2, 0.29, (x, y) => y > 0.12 ? 0.12 / y : 1, () => C('#7a1f28'), 26), 0, 0.04, 0), S('#f2788a', 0.14, 0.04, -0.06, 0, 0.4, 0.55, 1.05), BX('#ffffff', 0.07, 0.07, 0.36, 0.05, 0.035, 0, 0.025)], this.mouth);
    this.smile = grp(this.head, 0.83, -0.33, 0); const sm = new THREE.TorusGeometry(0.17, 0.028, 8, 18, PI); add([mv(TOp(sm, '#8a3038'), 0, 0, 0)], this.smile);
    this.hand = grp(this.arms[1].f, 0.13, -0.74, 0); this.held = {}; for (const id in FOOD) { const m = add(FOOD[id].geo(false), this.hand, mats.food); m.visible = false; m.scale.setScalar(0.85); this.held[id] = m; }
    this.root.scale.setScalar(k.tall || 0.88);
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
    const [L, R] = this.arms; L.rotation.set(0.4 * Math.cos(L.rotation.z), 0, o.cheer ? 2.7 + Math.sin(t * 5) * 0.3 : run ? -Math.sin(t + PI) * 0.9 : Math.sin(t) * 0.05); L.f.rotation.z = o.cheer ? 0.3 : run ? 1.25 : 0.25;
    const q = this.thr; let rz, fz; if (o.cheer) { rz = 2.8 + Math.sin(t * 5 + 1) * 0.3; fz = 0.2; } else if (o.eat) { rz = 1.0 + Math.sin(t * 2) * 0.06; fz = 1.9 + Math.sin(t * 2) * 0.12; } else if (o.aim || q > 0) { const s = q > 0 ? Math.sin((1 - q) * PI * 0.5) : 1; rz = 0.9 + s * 1.9; fz = q > 0 ? 0.1 + s * 1.1 : 1.2; } else { rz = run ? Math.sin(t + PI) * -0.9 * -1 : -0.05; fz = run ? 1.25 : 0.25; }
    R.rotation.z += (rz - R.rotation.z) * (q > 0 ? 0.8 : k); R.rotation.x = o.eat ? -0.45 : -0.4 * Math.cos(R.rotation.z); R.rotation.y = o.eat ? 0.75 : 0; R.f.rotation.z += (fz - R.f.rotation.z) * (q > 0 ? 0.8 : k);
    for (const id in this.held) this.held[id].visible = id === o.food && q < 0.35; this.hand.rotation.z = o.eat ? -1.6 : -0.6;
    // face
    this.blink -= dt; if (this.blink < -0.12) this.blink = 1.6 + Math.random() * 3; const shut = this.blink < 0 || mood === 'ouch' || (mood === 'yay' && Math.sin(t) > 0.1); this.eyes.forEach(e => { e.visible = !shut; e.scale.set(1, mood === 'brave' ? 0.86 : 1, 1); }); this.lids.forEach((e, i) => { e.visible = shut; e.rotation.x = mood === 'yay' ? 0 : (i ? -0.25 : 0.25); });
    this.brows.forEach(b => { b.rotation.x += ((mood === 'brave' ? -0.4 : mood === 'ouch' ? 0.5 : 0.1) * b.s - b.rotation.x) * k; b.position.y = 0.35 + (mood === 'yay' ? 0.07 : mood === 'brave' ? -0.035 : 0); });
    const op = mood === 'yay' ? 1.35 + Math.sin(t * 6) * 0.2 : mood === 'ouch' ? 0.8 : mood === 'brave' ? 0.75 + q * 0.5 : o.eat ? 0.9 + 0.25 * Math.sin(t * 4) : 0.95; this.mouth.scale.set(1, op, mood === 'ouch' ? 0.65 : 1); this.smile.visible = false;
    if (this.curls) { this.kv += (-this.kx * 120 - this.kv * 6 + (run ? Math.cos(t * 2) * 34 : 0) - this.sv * 7) * dt; this.kx = Math.max(-0.5, Math.min(0.5, this.kx + this.kv * dt)); this.curls.rotation.set(-this.lean * 0.35, 0, -(run ? 0.2 : 0) + this.kx * 0.5); }
    if (this.belt) this.belt.rotation.set(Math.sin(t) * 0.2 - this.lean * 0.3, 0, run ? 0.25 + Math.abs(Math.sin(t)) * 0.35 : 0.1 + Math.sin(t) * 0.04);
    if (this.skirt) { this.skirt.rotation.set(-this.lean * 0.2 + (run ? Math.sin(t) * 0.07 : 0), Math.sin(t) * 0.12, run ? 0.05 : 0); const f = 1 + (o.air ? 0.16 : 0) + Math.abs(this.sq) * 0.4; this.skirt.scale.set(f, 1 / f, f); }
    if (this.knot) { this.kv += (-this.kx * 180 - this.kv * 7 + (run ? Math.cos(t * 2) * 60 : 0) - this.sv * 9) * dt; this.kx = Math.max(-0.7, Math.min(0.7, this.kx + this.kv * dt)); this.knot.rotation.set(-this.lean * 0.6, 0, this.kx + (run ? 0.25 : 0)); this.knot.scale.y = 1 + this.kx * 0.25; }
    this.pack.rotation.z = Math.sin(t * 2) * (run ? 0.07 : 0.01); this.inner.scale.set(1 - this.sq * 0.5, 1 + this.sq, 1 - this.sq * 0.5);
  }
  dispose() { this.skeleton.dispose(); this.geos.forEach(g => g.dispose()); this.root.removeFromParent(); }
}
function TOp(g, c) { const h = g.toNonIndexed(); h.deleteAttribute('uv'); const q = C(c), n = h.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set([q.r, q.g, q.b], i * 3); h.setAttribute('color', new THREE.BufferAttribute(a, 3)); h.rotateY(PI / 2); h.rotateX(PI); return h; }
