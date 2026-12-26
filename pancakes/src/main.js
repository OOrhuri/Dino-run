import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { makeSky } from '../../3d/src/world.js';
import { vegGeo, footGeo, VEG } from './veg.js';
import { Hero, HEROES } from './kid.js';
import { FOOD, PICK, toppingGeo, wrapGeo, wheelGeo, berryGeo } from './food.js';
import { WORLDS, buildWorld, L, HALF } from './worlds.js';
import * as A from './audio.js';

const $ = i => document.getElementById(i), R = (a, b) => a + (b - a) * Math.random(), clamp = (v, a, b) => Math.max(a, Math.min(b, v)), pick = a => a[Math.floor(Math.random() * a.length)];
const store = (k, v) => { try { if (v === undefined) return localStorage.getItem('pancake-' + k); localStorage.setItem('pancake-' + k, v); } catch (e) { return null; } };
// ================= rendering =================
const canvas = $('c'), renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(58, 1, 0.3, 420), BEND = '.0008'; scene.fog = new THREE.Fog('#fff', 30, 100);
const rim = { value: new THREE.Color() };
function patch(m, x) {
  m.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>\nmvPosition.y -= ${BEND} * mvPosition.z * mvPosition.z; gl_Position = projectionMatrix * mvPosition;`);
    if (x === 'rim') { s.uniforms.rim = rim; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 rim;').replace('#include <opaque_fragment>', 'outgoingLight += rim * pow(1. - saturate(dot(normalize(vViewPosition), normal)), 3.) * .26;\n#include <opaque_fragment>'); }
    if (x === 'glow') s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += vColor.rgb * .55;'); };
  m.customProgramCacheKey = () => 'k' + (x || ''); return m;
}
const std = o => new THREE.MeshStandardMaterial(o);
const mats = { toy: patch(std({ vertexColors: true, roughness: 0.4 }), 'rim'), prop: patch(std({ vertexColors: true, roughness: 0.6 })), glow: patch(std({ vertexColors: true, roughness: 0.2 }), 'glow'), flash: patch(std({ vertexColors: true, emissive: '#ffffff', emissiveIntensity: 0.9 })), far: (() => { const m = new THREE.MeshLambertMaterial({ vertexColors: true, fog: false }); m.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb *= .5;').replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += vColor.rgb * .5;'); }; m.customProgramCacheKey = () => 'far'; return m; })(), make: o => patch(std(o)) };
const sky = makeSky(); scene.add(sky); const sun = new THREE.DirectionalLight('#fff', 3); sun.shadow.mapSize.set(1536, 1536); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.05; Object.assign(sun.shadow.camera, { left: -26, right: 26, top: 22, bottom: -20, near: 1, far: 90 }); scene.add(sun, sun.target);
const hemi = new THREE.HemisphereLight(); scene.add(hemi); const pm = new THREE.PMREMGenerator(renderer), skyS = new THREE.Scene(); let env = null;
class Pool {
  constructor(n, add) { Object.assign(this, { n, i: 0, p: new Float32Array(n * 3), c: new Float32Array(n * 4), s: new Float32Array(n), v: new Float32Array(n * 3), l: new Float32Array(n), m: new Float32Array(n).fill(1), g: new Float32Array(n), z: new Float32Array(n), a: new Float32Array(n) }); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(this.p, 3)); g.setAttribute('col', new THREE.BufferAttribute(this.c, 4)); g.setAttribute('size', new THREE.BufferAttribute(this.s, 1));
    this.mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending, uniforms: { h: { value: 800 } }, vertexShader: `attribute vec4 col; attribute float size; varying vec4 vc; uniform float h; void main(){ vc=col; vec4 m=modelViewMatrix*vec4(position,1.); m.y-=${BEND}*m.z*m.z; gl_PointSize=min(size*h/max(.1,-m.z),h*.06); gl_Position=projectionMatrix*m; }`, fragmentShader: `varying vec4 vc; void main(){ float r=length(gl_PointCoord-.5); float a=smoothstep(.5,${add ? '0.' : '.25'},r)*vc.a; if(a<.01) discard; gl_FragColor=vec4(vc.rgb,a);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}` });
    this.o = new THREE.Points(g, this.mat); this.o.frustumCulled = false; this.o.renderOrder = 5; scene.add(this.o); }
  add(x, y, z, vx, vy, vz, c, size, life, g = 0, a = 1) { const i = this.i; this.i = (i + 1) % this.n; this.p.set([x, y, z], i * 3); this.v.set([vx, vy, vz], i * 3); this.c.set([c.r, c.g, c.b, 0], i * 4); this.z[i] = size; this.l[i] = this.m[i] = life; this.g[i] = g; this.a[i] = a; }
  update(dt, mv) { for (let i = 0; i < this.n; i++) { if (this.l[i] <= 0) { this.s[i] = 0; continue; } this.l[i] -= dt; const k = Math.max(0, this.l[i] / this.m[i]), j = i * 3; this.v[j + 1] -= this.g[i] * dt; this.p[j] += this.v[j] * dt - mv; this.p[j + 1] += this.v[j + 1] * dt; this.p[j + 2] += this.v[j + 2] * dt; this.c[i * 4 + 3] = this.a[i] * Math.min(1, k * 3); this.s[i] = this.z[i] * (0.5 + 0.5 * k); } for (const a of ['position', 'col', 'size']) this.o.geometry.attributes[a].needsUpdate = true; }
}
const soft = new Pool(360, false), hot = new Pool(360, true), CC = {}, cc = (c, k = 1) => CC[c + k] || (CC[c + k] = new THREE.Color(c).multiplyScalar(k));
// solid vegetable chunks and splats on the floor
const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), V3 = new THREE.Vector3(), V1 = new THREE.Vector3(1, 1, 1), HIDE = new THREE.Matrix4().makeScale(0, 0, 0);
const inst = (g, m, n, sh) => { const o = new THREE.InstancedMesh(g, m, n); o.frustumCulled = false; o.castShadow = sh; for (let i = 0; i < n; i++) { o.setMatrixAt(i, HIDE); o.setColorAt(i, cc('#ffffff')); } scene.add(o); return o; };
const plain = patch(std({ roughness: 0.35 }), 'rim2'), wet = patch(std({ roughness: 0.12, transparent: true, opacity: 0.9, polygonOffset: true, polygonOffsetFactor: -2 }));
const chunkM = inst(new THREE.IcosahedronGeometry(1, 1), plain, 150, true), chunks = Array.from({ length: 150 }, () => ({ l: 0 })); let ci = 0;
const splG = new THREE.CircleGeometry(1, 30); { const p = splG.attributes.position; for (let i = 1; i < p.count; i++) { const a = Math.atan2(p.getY(i), p.getX(i)), k = 0.72 + 0.28 * Math.sin(a * 5) * Math.cos(a * 3 + 1); p.setXY(i, Math.cos(a) * k, Math.sin(a) * k); } splG.rotateX(-Math.PI / 2); splG.computeVertexNormals(); }
const splM = inst(splG, wet, 60, false), spl = Array.from({ length: 60 }, () => ({ l: 0 })); let si = 0;
const FK = Object.keys(FOOD), bulM = {}, buls = []; for (const f of FK) bulM[f] = inst(FOOD[f].geo(false), mats.toy, 34, true); const berM = inst(berryGeo(), mats.toy, 40, true), berries = []; const topG = {}; for (const f of FK) topG[f] = toppingGeo(FOOD[f].top); const wrapG = wrapGeo(), iceG = new THREE.IcosahedronGeometry(1, 1), iceMat = patch(std({ color: '#bfeaff', transparent: true, opacity: 0.55, roughness: 0.08, flatShading: true })); const shotM = inst(new THREE.SphereGeometry(1, 14, 10), patch(std({ roughness: 0.3, emissive: '#ffffff', emissiveIntensity: 0.0 })), 60, true), shots = [];
const ringM = inst(new THREE.RingGeometry(0.72, 1, 30).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.75, depthWrite: false }), 14, false), teleM = inst(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#ff2a2a', transparent: true, opacity: 0.42, depthWrite: false }), 8, false);
const blob = inst(new THREE.CircleGeometry(1, 18).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#000', transparent: true, opacity: 0.2, depthWrite: false }), 40, false);
function burst(x, y, z, col, n, pw = 1) { for (let i = 0; i < n; i++) { const c = chunks[ci = (ci + 1) % 150]; Object.assign(c, { x, y, z, vx: R(-5, 9) * pw, vy: R(3, 12) * pw, vz: R(-8, 8) * pw, s: R(0.1, 0.3) * (0.7 + pw * 0.4), r: R(0, 6), l: R(0.8, 1.5) }); chunkM.setColorAt(ci, cc(col).clone().lerp(cc('#ffffff'), Math.random() * 0.25)); } chunkM.instanceColor.needsUpdate = true; for (let i = 0; i < n; i++) soft.add(x, y, z, R(-5, 6) * pw, R(0, 8) * pw, R(-6, 6) * pw, cc(col), R(0.2, 0.6), R(0.3, 0.7), 14, 0.9); }
function splat(x, z, col, s) { const o = spl[si = (si + 1) % 60]; Object.assign(o, { x, z, s, l: 9, g: 0, r: R(0, 6), y: 0.035 + (si % 20) * 0.002 }); splM.setColorAt(si, cc(col)); splM.instanceColor.needsUpdate = true; }

// ================= quality =================
let comp = null, bloom = null, Ql = 2, W = 1, H = 1, density = 1;
function setQuality(q) { Ql = q; density = q ? 1 : 0.4; renderer.shadowMap.enabled = sun.castShadow = q > 0; if (comp) comp.dispose(); comp = bloom = null; if (q) { comp = new EffectComposer(renderer, new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: q > 1 ? 4 : 2 })); comp.addPass(new RenderPass(scene, camera)); bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), world ? world.bloom : 0.2, 0.6, 0.88); comp.addPass(bloom); comp.addPass(new OutputPass()); } scene.traverse(o => { if (o.material) o.material.needsUpdate = true; }); resize(); }
function resize() { W = innerWidth; H = innerHeight; const r = Math.min(devicePixelRatio || 1, [1, 1.35, 2][Ql]); renderer.setPixelRatio(r); renderer.setSize(W, H, false); if (comp) { comp.setPixelRatio(r); comp.setSize(W, H); bloom.setSize(W * r / 2, H * r / 2); } soft.mat.uniforms.h.value = hot.mat.uniforms.h.value = H * r; } addEventListener('resize', resize);
let world = null, land = null, wi = -1;
function setWorld(i) {
  if (i === wi && land) return; wi = i; world = WORLDS[i]; const w = world; if (land) land.dispose(); land = buildWorld(w, mats, density); scene.add(land.root); clearObs(); soft.l.fill(0); hot.l.fill(0); spl.forEach(s => { s.l = 0; });
  const u = sky.material.uniforms; u.top.value.set(w.top); u.mid.value.set(w.mid); u.low.value.set(w.low); u.sd.value.set(...w.sun).normalize(); u.sc.value.set(w.sunCol); u.stars.value = w.stars || 0; sun.color.set(w.sunCol); sun.intensity = w.sunI; hemi.color.set(w.hemi[0]); hemi.groundColor.set(w.hemi[1]); hemi.intensity = w.hemi[2]; rim.value.set(w.rim); scene.fog.color.set(w.fog[0]); scene.fog.near = w.fog[1]; scene.fog.far = w.fog[2]; scene.environmentIntensity = w.env; if (bloom) bloom.strength = w.bloom;
  skyS.add(sky); if (env) env.dispose(); env = pm.fromScene(skyS, 0.03); scene.environment = env.texture; scene.add(sky);
}

// ================= game =================
const LEVELS = [ { w: 0, k: ['tomato', 'cucumber'] }, { w: 0, k: ['tomato', 'onion', 'cucumber', 'pea'], boss: 80 }, { w: 1, k: ['garlic', 'pea', 'carrot'] }, { w: 1, k: ['corn', 'carrot', 'cucumber', 'broccoli'], boss: 115 }, { w: 2, k: ['tomato', 'chili', 'corn', 'garlic'] }, { w: 2, k: ['chili', 'pea', 'onion', 'eggplant'], boss: 150 }, { w: 3, k: ['cucumber', 'eggplant', 'chili', 'carrot'] }, { w: 3, k: ['tomato', 'onion', 'carrot', 'corn', 'pea', 'broccoli', 'eggplant'], boss: 200 } ];
// hp, closing speed, points, stays back and shoots at this distance
const STAT = { tomato: [2, 19, 10], garlic: [3, 15, 15], clove: [1, 19, 5], onion: [4, 17, 20, 23], carrot: [2, 46, 20], corn: [4, 17, 25, 27], broccoli: [7, 14, 30], chili: [3, 18, 25, 25], eggplant: [12, 12, 50], cucumber: [3, 20, 15], pea: [3, 17, 22, 25] };
const G = { state: 'MENU', lv: 0, hero: 0, score: 0, hp: 5, max: 5, mega: 0, dist: 0, z: 0, tz: 0, y: 0, vy: 0, air: false, inv: 0, combo: 0, comboT: 0, best: 0, kills: 0, hits: 0, pow: { syrup: 0, choc: 0, cream: 0 }, t: 0, fireT: 0, spT: 0, obT: 0, boss: null, seen: 0, paused: false };
G.hero = clamp(+store('hero') || 0, 0, HEROES.length - 1); G.food = 'pancake'; G.easy = store('easy') === '1'; const EZ = () => G.easy ? 0.8 : 1; let open = clamp(+store('open') || 0, 0, 7), record = +store('best') || 0;
const enemies = [], obs = [], picks = [], tele = []; let hero = null, D = 0, mega = null, target = null, V = 14, clock = 0, stateT = 0, slowmo = 1;
const input = { fire: false, jump: false };
const setState = s => { G.state = s; stateT = 0; document.body.dataset.s = s; };
const killMesh = o => { o.g.removeFromParent(); }, clearObs = () => { obs.splice(0).forEach(killMesh); };
function clearAll() { enemies.splice(0).forEach(killMesh); clearObs(); picks.splice(0).forEach(killMesh); buls.length = shots.length = tele.length = berries.length = 0; if (mega) { mega.removeFromParent(); mega = null; } G.boss = null; }
function setHero(i) { G.hero = i; store('hero', i); if (hero) hero.dispose(); hero = new Hero(HEROES[i], mats); scene.add(hero.root); }
const mesh = (g, m) => { const q = new THREE.Mesh(g, m); q.castShadow = true; q.receiveShadow = true; return q; };

function spawn(kind, x = 78, z = R(-5, 5), o = {}) {
  if (enemies.length > 16 && !o.boss) return null; const s = STAT[kind] || [1, 10, 500], g = new THREE.Group(), b = mesh(vegGeo(kind, o.boss), mats.toy); g.add(b); const ft = kind === 'carrot' || o.boss === 'x' ? [] : [-1, 1].map(q => { const f = mesh(footGeo(), mats.toy); f.position.set(0, 0.48, q * VEG[kind][1] * 0.42); g.add(f); return f; });
  const e = { kind, g, b, ft, x, y: 0, z, vy: 0, vz: 0, hp: s[0] * (1 + G.lv * 0.04), sp: s[1], pts: s[2], stay: s[3], t: R(0, 6), age: 0, fl: 0, sq: 0, shot: R(0.8, 1.6), n: 0, r: VEG[kind][1], h: VEG[kind][2], sc: 1, frz: 0, wrp: 0, tops: 0, ...o }; if (o.boss) { e.sc = 2.7; e.r *= 2.5; e.h *= 2.7; } g.scale.setScalar(e.sc); scene.add(g); enemies.push(e); return e;
}
function wave() {
  const k = pick(LEVELS[G.lv].k), n = 1 + Math.floor(R(0, 1.6 + G.lv * 0.28)), z = R(-4, 4);
  if (k === 'carrot') { for (let i = 0; i < Math.min(3, n); i++) { const q = i ? clamp(R(-5.4, 5.4), -5.4, 5.4) : G.z; tele.push({ z: q, t: -i * 0.35 }); } A.sfx('warn'); }
  else if (k === 'tomato' || k === 'garlic' || k === 'cucumber') { const m = Math.min(5, n + 2); for (let i = 0; i < m; i++) spawn(k, 78 + Math.abs(i - (m - 1) / 2) * 3, clamp((i - (m - 1) / 2) * 2.4 + z * 0.3, -5.6, 5.6)); }
  else if (k === 'eggplant' || k === 'broccoli') { spawn(k, 78, z); if (n > 1) spawn(pick(['tomato', 'cucumber']), 83, -z); }
  else for (let i = 0; i < Math.min(3, n); i++) spawn(k, 78 + i * 4, clamp(z + (i - 1) * 3.4, -5.4, 5.4));
}
function addObs() { const tall = Math.random() < 0.45, T = land.obs[tall ? 'tall' : 'low'], z = tall ? R(-4.8, 4.8) : R(-2.4, 2.4), g = mesh(T.geo, mats.prop); scene.add(g); obs.push({ g, T, x: 92, z, tall }); if (!tall) for (let i = -2; i <= 2; i++) berries.push({ x: 92 + i * 1.7, z, y: 1 + (4 - i * i) * 0.75 }); else { const q = z > 0 ? z - 4 : z + 4; for (let i = -2; i <= 2; i++) berries.push({ x: 92 + i * 2, z: q, y: 1 }); } if (Math.random() < 0.3 && !tall) addPick(pick(['syrup', 'choc', 'cream']), 92, z, 3); }
const pickGeo = {}; function addPick(k, x, z, y = 0.4) { const g = new THREE.Group(); g.add(mesh(pickGeo[k] || (pickGeo[k] = PICK[k]()), mats.toy)); scene.add(g); picks.push({ k, g, x, z, y }); }

function hurt() {
  if (G.inv > 0 || G.state !== 'PLAY') return; if (G.pow.cream > 0) { G.pow.cream = Math.max(0, G.pow.cream - 3); G.inv = 0.5; A.sfx('hit'); shake = 0.4; burst(1, 1.5, G.z, '#ffffff', 14); return; }
  if (!G.easy) G.hp--; G.hits++; hero.face('ouch', 0.8); G.inv = 1.4; G.combo = 0; shake = 1; A.sfx('hurt'); hero.bump(-7); $('flash').animate([{ opacity: 0.7 }, { opacity: 0 }], 450); if (navigator.vibrate) navigator.vibrate(60);
  if (G.hp <= 0) { setState('OVER'); A.sfx('over'); A.setMusic(0); burst(0, 1.5, G.z, '#ffe9a8', 40, 1.2); splat(0.5, G.z, '#ffe9a8', 3); if (G.score > record) store('best', record = G.score); setTimeout(() => G.state === 'OVER' && card('over'), 900); }
}
function die(e, quiet) {
  const i = enemies.indexOf(e); if (i < 0) return; enemies.splice(i, 1); killMesh(e); const c = VEG[e.kind][0], big = e.boss ? 3 : 1; burst(e.x, e.y + e.h * 0.5, e.z, c, e.boss ? 90 : 14, e.boss ? 1.9 : 1); if (e.y < 2) splat(e.x, e.z, c, e.r * R(1.5, 2.2)); A.sfx(e.boss ? 'boom' : 'splat');
  if (e.x > 0 && e.x < 14 && !e.boss) blot(c); if (quiet) return; G.kills++; G.combo++; G.comboT = 2.6; G.score += Math.round(e.pts * (1 + Math.floor(G.combo / 5) * 0.5)); if (!mega) G.mega = Math.min(100, G.mega + 5); shake = Math.max(shake, e.boss ? 1.2 : 0.16); for (let i = 0; i < (e.boss ? 60 : 8); i++) soft.add(e.x, e.y + e.h * 0.6, e.z, R(-5, 5), R(4, 11), R(-6, 6), cc(pick(CANDY)), R(0.14, 0.26), R(0.6, 1.1), 18); if (G.combo % 10 === 0) { hero.face('yay', 0.9); toast(pick(['מתוק!', 'יאמי!', 'איזה יופי!', 'סופר ליאור!'])); }
  if (e.kind === 'garlic') for (const q of [-1, 0, 1]) { const k = spawn('clove', e.x + 1, clamp(e.z + q * 1.3, -5.6, 5.6)); if (k) k.vy = 8; } else if (!e.boss && Math.random() < 0.07) addPick(G.hp < G.max && Math.random() < 0.5 ? 'heart' : pick(['syrup', 'choc', 'cream']), e.x, e.z);
  if (e.boss) { G.boss = null; slowmo = 0.25; enemies.slice().forEach(q => die(q, true)); shots.length = 0; win(); }
}
const CANDY = ['#ff4d8a', '#4dc3ff', '#ffe14d', '#7dff9b', '#b98aff', '#ffffff'];
function smear(e, food) { if (e.tops >= (e.boss ? 14 : 4)) return; e.tops++; const m = new THREE.Mesh(topG[food], mats.toy), a = R(-1, 1), r0 = VEG[e.kind][1], h0 = VEG[e.kind][2]; m.position.set(-Math.cos(a) * r0 * 0.94, h0 * R(0.35, 0.8), Math.sin(a) * r0 * 0.94); m.rotation.y = a; m.scale.setScalar(R(0.7, 1.05) * Math.min(1, r0 + 0.1) * (e.boss ? 0.62 : 1)); e.b.add(m); }
function damage(e, n) { if (e.frz > 0 || e.wrp > 0) n *= 1.5; e.hp -= n; e.fl = 0.07; e.sq = 0.22; if (e.boss) { G.mega = Math.min(100, G.mega + (mega ? 0 : 0.35)); G.score += 2; } A.sfx('hit'); if (e.hp <= 0) die(e); }
function win() { if (G.state !== 'PLAY') return; setState('WIN'); A.setMusic(0); tele.length = 0; G.inv = 9; open = Math.max(open, Math.min(7, G.lv + 1)); store('open', open); G.score += 200 + G.hp * 50; if (G.score > record) store('best', record = G.score); }
function enemyShot(e, kind, sp, dz = 0, lob = 0) { if (shots.length > 55) return; const y = e.y + e.h * 0.55, dx = e.x, t = dx / sp, tz = G.z + dz; shots.push({ x: e.x - e.r, y, z: e.z, vx: -sp, vy: lob ? lob * t * 0.5 + (1.2 - y) / t : (1.3 - y) / t, vz: (tz - e.z) / t, g: lob, kind, s: { tear: 0.42, corn: 0.26, fire: 0.45, seed: 0.55 }[kind], l: 4 }); A.sfx('enemy'); e.sq = -0.2; }
const SC = { tear: '#58c8ff', corn: '#ffd23f', fire: '#ff6a1f', seed: '#8bdc4a' };

function fire() {
  const h = HEROES[G.hero], F = FOOD[G.food], fast = G.pow.syrup > 0, sx = 0.9, sy = G.y + 3.2, sz = G.z + 0.7; G.fireT = 1 / (F.rate * h.rate * (fast ? 1.6 : 1)); let dx = 1, dy = -0.03, dz = 0;
  if (target) { const t = Math.max(0.01, (target.x - sx) / F.speed), tx = target.x - (target.vx || 0) * t, ty = target.y + target.h * 0.5, l = Math.hypot(tx - sx, ty - sy, target.z - sz) || 1; dx = (tx - sx) / l; dy = (ty - sy) / l; dz = (target.z - sz) / l; }
  for (const a of fast ? [-0.08, 0.08] : [0]) if (buls.filter(b => b.f === G.food).length < 33) buls.push({ f: G.food, x: sx, y: sy, z: sz, vx: dx * F.speed, vy: dy * F.speed, vz: dz * F.speed + a * F.speed, l: F.back ? 2 : 1.3, age: 0, d: h.dmg * F.dmg * (fast ? 0.8 : 1), choc: G.pow.choc > 0, p: F.pierce || 1, hit: new Set(), r: R(0, 6) });
  hero.fire(); A.sfx('shot'); for (let i = 0; i < 2; i++) soft.add(sx, sy, sz, R(2, 6), R(0.5, 2), R(-1, 1), cc(F.top), R(0.15, 0.3), 0.35, 10);
}
function launchMega() { if (G.mega < 100 || G.state !== 'PLAY' || mega) return; G.mega = 0; mega = mesh(megaG || (megaG = wheelGeo()), mats.toy); mega.position.set(-14, 3, G.z * 0.5); scene.add(mega); A.sfx('mega'); toast('פנקייק ענק!'); hero.face('yay', 1.2); shake = 0.8; } let megaG = null;
function jump() { if (G.state === 'PLAY' && !G.air) { G.air = true; G.vy = 14.5 * Math.sqrt(HEROES[G.hero].jump * (HEROES[G.hero].jump > 1 ? 1.12 : 1)); hero.bump(5); A.sfx('jump'); } }

function start(lv) { clearAll(); G.lv = lv; const h = HEROES[G.hero]; setWorld(LEVELS[lv].w); G.max = 5; Object.assign(G, { hp: G.max, dist: 0, z: 0, tz: 0, y: 0, vy: 0, air: false, inv: 1.5, combo: 0, best: 0, kills: 0, hits: 0, spT: 1.2, obT: 4, len: 560 + lv * 45, bossIn: false, bossHp: 0, pow: { syrup: 0, choc: 0, cream: 0 } }); V = (14 + lv * 0.5) * EZ();  slowmo = 1; setState('INTRO'); card(''); toast(''); A.setMusic(1); snap = true; }

function step(dt) {
  const play = G.state === 'PLAY', h = HEROES[G.hero]; stateT += dt; clock += dt; const run = play || G.state === 'INTRO' || (G.state === 'MENU'), sc = run && G.state !== 'MENU' ? V : 0; D += sc * dt; const mv = sc * dt;
  if (G.state === 'INTRO' && stateT > 2.6) setState('PLAY');
  if (G.state === 'WIN') { slowmo = Math.min(1, slowmo + dt * 1.2); if (!G.shouted && stateT > 0.75) { G.shouted = true; A.shout(h.id); $('shout').className = 'on'; for (let i = 0; i < 160; i++) soft.add(R(-3, 3), R(5, 9), G.z + R(-5, 5), R(-2, 2), R(0, 5), R(-2, 2), cc(pick(['#ffd23f', '#ff4d6d', '#4de1ff', '#7dff9b', '#ffffff'])), R(0.16, 0.32), R(2, 3.4), 4); shake = 0.7; } if (G.shouted && stateT > 3.1 && !G.carded) { G.carded = true; $('shout').className = ''; card(G.lv === 7 ? 'end' : 'win'); } } else G.shouted = G.carded = false;
  // hero
  const pz = G.z; if (play) { const k = (keys.r ? 1 : 0) - (keys.l ? 1 : 0); G.tz = clamp(G.tz + k * 13 * dt, -5.6, 5.6); G.z += (G.tz - G.z) * (1 - Math.exp(-dt * 15)); }
  if (G.air) { G.vy -= 34 * dt; G.y += G.vy * dt; if (G.y <= 0) { G.y = 0; G.air = false; G.vy = 0; hero.bump(-5); A.sfx('land'); for (let i = 0; i < 10; i++) soft.add(0, 0.2, G.z, R(-3, 3), R(0.4, 1.6), R(-3, 3), cc(world.side), R(0.4, 0.8), 0.45, 0, 0.5); } }
  G.inv = Math.max(0, G.inv - dt); G.comboT -= dt; if (G.comboT < 0) G.combo = 0; G.best = Math.max(G.best, G.combo); for (const k in G.pow) G.pow[k] = Math.max(0, G.pow[k] - dt);
  // aiming: the enemy closest to where the cannon points
  target = null; let bs = 1e9; for (const e of enemies) { const dz = Math.abs(e.z - G.z); if (e.x < 2.5 || e.x > 58 || dz > 2.6 + e.x * 0.34) continue; const s = dz * 2 + e.x * 0.45 - (e.boss ? 0 : 3); if (s < bs) { bs = s; target = e; } }
  G.fireT -= dt; if (play && G.easy) { if (G.mega >= 100 && enemies.length) launchMega(); if (!G.air && obs.some(o => !o.tall && o.x > 0 && o.x < 3.6 && Math.abs(o.z - G.z) < o.T.w + 0.6)) jump(); }
  if (play && (input.fire || keys.f || (G.easy && target)) && G.fireT <= 0) fire();
  // director
  if (play) {
    G.dist += mv; G.spT -= dt; G.obT -= dt; const L0 = LEVELS[G.lv], end = G.dist > G.len;
    if (!end) { if (G.spT <= 0) { wave(); G.spT = (R(1.6, 2.7) - G.lv * 0.08) / (G.easy ? 0.7 : 1); } }
    else if (L0.boss && !G.bossIn) { if (enemies.length < 3) { G.bossIn = true; const b = spawn(world.boss, 80, 0, { boss: true, hp: L0.boss, sp: 22, pts: 500, stay: 24 }); G.boss = b; G.bossHp = L0.boss; toast(world.bossName + '!'); A.sfx('boss'); A.setMusic(2); shake = 0.8; } }
    else if (!L0.boss && !enemies.length && !tele.length) win();
    if (G.obT <= 0 && !end) { addObs(); G.obT = R(2.6, 4.6) - G.lv * 0.1; } if (G.boss && G.spT <= 0) { spawn(pick(['tomato', 'cucumber']), 70, R(-5, 5)); if (Math.random() < 0.3) addPick(G.hp < 3 ? 'heart' : pick(['syrup', 'choc', 'cream']), 70, R(-4, 4)); G.spT = R(2.2, 3.4); }
  }
  for (let i = tele.length; i--;) { const t = tele[i]; t.t += dt; if (t.t > 0.95) { spawn('carrot', 75, t.z); tele.splice(i, 1); } }
  // enemies
  for (const e of enemies.slice()) {
    e.t += dt * 9; e.age += dt; e.fl -= dt; e.sq *= Math.exp(-dt * 9); let vx = e.sp * EZ(); const freeze = G.state === 'OVER'; e.frz -= dt; e.wrp -= dt; const held = e.frz > 0 || e.wrp > 0; e.push = (e.push || 0) * Math.exp(-dt * 5); e.x += e.push * dt; if (held) e.t -= dt * 9; if (held && e.boss) e.shot += dt * 0.55;
    if (freeze) vx = 0; else if (held && !e.boss) vx = V * 0.8; else if (e.boss) { vx = e.x > e.stay ? e.sp : 0; e.x += Math.sin(e.age * 0.9) * dt * 2; e.z += (Math.sin(e.age * 0.75) * 3.6 - e.z) * dt * 1.6; if (e.x < 40) { e.shot -= dt; if (e.shot <= 0) { e.n++; const m = e.n % 4; if (m === 0) { for (let i = -2; i <= 2; i++) enemyShot(e, 'seed', 24, i * 2.6); e.shot = 1.7; } else if (m === 3) { e.vy = 15; e.shot = 1.9; e.slam = true; } else { enemyShot(e, { cabbage: 'seed', beet: 'fire', pumpkin: 'fire', broccoli: 'tear' }[e.kind], 27, 0, 16); e.shot = 0.55; } } } }
    else if (e.stay && e.x < e.stay && e.n < 3 + (G.lv > 4)) { vx = 0; e.z += Math.sin(e.age * 1.7 + e.t * 0.01) * dt * 2.6; e.shot -= dt; if (e.shot <= 0) { e.n++; if (e.kind === 'corn' || e.kind === 'pea') for (const q of [-1.4, 0, 1.4]) enemyShot(e, e.kind === 'pea' ? 'seed' : 'corn', 30, q); else enemyShot(e, e.kind === 'onion' ? 'tear' : 'fire', e.kind === 'onion' ? 21 : 32, 0, e.kind === 'onion' ? 20 : 0); e.shot = 1.3; } }
    else if (['tomato', 'clove', 'garlic', 'eggplant', 'cucumber'].includes(e.kind) && e.x < 45) e.z += clamp(G.z - e.z, -1, 1) * dt * (e.kind === 'clove' ? 3.4 : 1.7);
    e.vx = vx; e.x -= vx * dt; e.z = clamp(e.z, -5.8, 5.8); if (e.vy || e.y > 0) { e.vy -= 32 * dt; e.y += e.vy * dt; if (e.y <= 0) { e.y = 0; e.vy = 0; if (e.slam) { e.slam = false; shake = 0.7; A.sfx('boom'); shots.push({ wave: true, x: e.x - 2, y: 0.3, z: 0, vx: -20, vy: 0, vz: 0, g: 0, s: 1, l: 4 }); } } } else if (!e.boss && !freeze && ['tomato', 'garlic', 'broccoli', 'clove'].includes(e.kind) && e.x < 60 && Math.random() < dt * 1.1) e.vy = 9;
    if (e.x < -9) { enemies.splice(enemies.indexOf(e), 1); killMesh(e); continue; }
    if (play && !e.boss && e.x < 0.9 + e.r && e.x > -1.2 && Math.abs(e.z - G.z) < e.r + 0.75 && Math.abs(G.y - e.y) < e.h) { if (G.air && G.vy < 0 && G.y > e.y + e.h * 0.45) { die(e); G.vy = 12; hero.bump(5); G.score += 15; } else { hurt(); die(e, true); } }
  }
  // potatoes
  for (let i = buls.length; i--;) {
    const b = buls[i], F = FOOD[b.f]; b.l -= dt; b.age += dt; const x0 = b.x; if (F.back) { b.vx -= 72 * dt; if (b.vx < 0) { if (!b.ret) { b.ret = true; b.hit.clear(); } b.vz += clamp((G.z - b.z) * 9 - b.vz, -60, 60) * dt * 4; b.vy += ((G.y + 2 - b.y) * 6 - b.vy) * dt * 5; } }
    b.x += b.vx * dt; b.y += b.vy * dt; b.z += b.vz * dt; let dead = b.l <= 0 || b.y < 0 || (b.ret && b.x < 0.5);
    for (const e of enemies.slice()) if (!b.hit.has(e) && Math.max(b.x, x0) + 0.6 > e.x - e.r && Math.min(x0, b.x) < e.x + e.r && Math.abs(b.z - e.z) < e.r + 0.55 && b.y > e.y - 0.3 && b.y < e.y + e.h + 0.45) {
      b.hit.add(e); for (let j = 0; j < 5; j++) soft.add(b.x, b.y, b.z, R(-8, 1), R(0, 6), R(-5, 5), cc(b.choc ? '#6b3a1f' : F.top), R(0.18, 0.42), 0.4, 14); smear(e, b.choc ? 'waffle' : b.f);
      if (F.push && !e.boss) { e.push = F.push * 2.4; if (!e.y) e.vy = 6; } if (F.freeze) { for (const q of enemies) if (Math.hypot(q.x - b.x, q.z - b.z) < F.area) q.frz = F.freeze; splat(b.x, b.z, '#ffd3e6', 1.7); } if (F.wrap) e.wrp = F.wrap;
      if (b.choc) { splat(b.x, b.z, '#5a2c14', 1.9); for (const q of enemies.slice()) if (q !== e && Math.hypot(q.x - b.x, q.z - b.z) < 4) { smear(q, 'waffle'); damage(q, 1); } } damage(e, b.d); if (--b.p <= 0) { dead = true; break; }
    }
    if (dead) { if (!b.ret && b.y < 0.3) splat(b.x, b.z, F.top, 0.7); buls.splice(i, 1); }
  }
  for (let i = berries.length; i--;) { const b = berries[i]; b.x -= mv; if (play && Math.abs(b.x) < 1.2 && Math.abs(b.z - G.z) < 1.4 && Math.abs(b.y - G.y - 1.4) < 1.9) { G.score += 5; G.mega = Math.min(100, G.mega + (mega ? 0 : 1.5)); G.ber = (G.ber || 0) + 1; A.sfx('berry'); for (let j = 0; j < 6; j++) hot.add(b.x, b.y, b.z, R(-3, 3), R(0, 4), R(-3, 3), cc('#ff9ab0', 1.4), 0.25, 0.4, 8); b.x = -99; } if (b.x < -10) berries.splice(i, 1); }
  for (let i = shots.length; i--;) {
    const s = shots[i]; s.l -= dt; s.vy -= s.g * dt; s.x += s.vx * dt; s.y += s.vy * dt; s.z += s.vz * dt; let dead = s.l <= 0 || s.x < -8 || (!s.wave && s.y < 0.1); if (!s.wave && s.y < 0.1 && s.x > 0) splat(s.x, s.z, SC[s.kind], 0.9);
    if (!dead && play) { if (s.wave) { if (Math.abs(s.x) < 0.6 && G.y < 0.9) { hurt(); dead = true; } } else if (Math.abs(s.x) < 0.9 && Math.abs(s.z - G.z) < 0.95 + s.s * 0.5 && s.y > G.y && s.y < G.y + 3) { hurt(); burst(s.x, s.y, s.z, SC[s.kind], 5, 0.6); dead = true; } }
    if (dead) shots.splice(i, 1);
  }
  for (let i = obs.length; i--;) { const o = obs[i]; o.x -= mv; if (play && Math.abs(o.x) < o.T.d + 0.55 && Math.abs(o.z - G.z) < o.T.w + 0.55 && G.y < o.T.h - 0.2) hurt(); if (o.x < -14) { killMesh(o); obs.splice(i, 1); } else { o.g.position.set(o.x, 0, o.z); if (world.id === 'kitchen' && !o.tall) o.g.rotation.z = 0; } }
  for (let i = picks.length; i--;) { const p = picks[i]; p.x -= mv; p.g.position.set(p.x, p.y + 0.35 + Math.sin(clock * 4) * 0.2, p.z); p.g.rotation.y = clock * 2.4; p.g.scale.setScalar(1.15); if (play && Math.abs(p.x) < 1.6 && Math.abs(p.z - G.z) < 1.8 && Math.abs(p.y - G.y) < 2.8) { const T = 8 * h.power; if (p.k === 'heart') G.hp = Math.min(G.max, G.hp + 1); else G.pow[p.k] = p.k === 'cream' ? 9 * h.power : T; toast({ syrup: 'סירופ! זריקה מהירה', choc: 'שוקולד! פיצוץ מתוק', cream: 'מגן קצפת!', heart: 'עוד לב!' }[p.k]); A.sfx('pick'); p.x = -99; for (let j = 0; j < 18; j++) hot.add(0, 1.5 + G.y, G.z, R(-4, 4), R(0, 7), R(-4, 4), cc('#ffd23f', 1.6), 0.35, 0.6, 9); } if (p.x < -10) { killMesh(p); picks.splice(i, 1); } }
  if (mega) { mega.position.x += 42 * dt; mega.rotation.z -= 13 * dt; shake = Math.max(shake, 0.35); const x = mega.position.x, z = mega.position.z; soft.add(x - 2, 0.3, z + R(-2, 2), -4, R(1, 4), R(-2, 2), cc(world.side), 1.4, 0.7, 0, 0.6); for (const e of enemies.slice()) if (Math.abs(e.x - x) < 3.4 + e.r && Math.abs(e.z - z) < 5) { if (e.boss) { if (!mega.hit) { mega.hit = true; damage(e, 32); burst(e.x, 4, e.z, '#f4d08a', 40, 1.5); A.sfx('boom'); } } else die(e); } for (let i = shots.length; i--;) if (Math.abs(shots[i].x - x) < 4) shots.splice(i, 1); for (let i = obs.length; i--;) if (Math.abs(obs[i].x - x) < 3 && Math.abs(obs[i].z - z) < 5) { burst(obs[i].x, 1, obs[i].z, world.side, 12); killMesh(obs[i]); obs.splice(i, 1); } if (x > 95) { mega.removeFromParent(); mega = null; } }
  const eat = (G.state === 'MENU' && Math.sin(clock * 0.9) > -0.2) || (G.state === 'INTRO' && stateT < 1.5);
  hero.update(dt, { run: run && G.state !== 'MENU', air: G.air, speed: sc, steer: clamp((G.z - pz) / Math.max(dt, 0.001) / 12, -1, 1), cheer: G.state === 'WIN' && stateT > 0.6, eat, aim: play, food: G.state === 'WIN' ? '' : G.food, aimY: play && target ? -Math.atan2(target.z - G.z - 0.7, Math.max(3, target.x)) : 0 });
  if (run && sc && !G.air && Math.random() < dt * 14) soft.add(-0.7, 0.15, G.z + R(-0.4, 0.4), -2, R(0.4, 1), 0, cc(world.side), R(0.3, 0.6), 0.5, 0, 0.45);
  return mv;
}

// ================= drawing =================
let shake = 0, snap = true, lastT = 0, slow = 0, cool = 0, fr = 0; const cp = new THREE.Vector3(), cl = new THREE.Vector3(), tp = new THREE.Vector3(), tl = new THREE.Vector3(), shield = new THREE.Group(); scene.add(shield); const minis = [];
function draw(dt, mv, t) {
  const back = G.state === 'WIN' || G.state === 'MENU' || G.state === 'OVER' ? 105 : 26, m = ((D % L) + L) % L; let x0 = -m; while (x0 - L / 2 > -back) x0 -= L; while (x0 + L / 2 <= -back) x0 += L; land.chunks[0].position.x = x0; land.chunks[1].position.x = x0 + L;
  hero.root.position.set(0, G.y, G.z); hero.root.visible = G.state !== 'OVER' && !(G.inv > 0 && G.state === 'PLAY' && G.hits && Math.floor(t * 14) % 2);
  let bi = 0; const sh = (x, y, z, r) => { if (bi < 40) blob.setMatrixAt(bi++, M4.makeScale(r / (1 + y * 0.15), 1, r / (1 + y * 0.15)).setPosition(x, 0.05, z)); };
  if (hero.root.visible) sh(0, G.y, G.z, 1.3);
  for (const e of enemies) { const roll = e.kind === 'tomato' && !e.boss, j = Math.abs(Math.sin(e.t * 0.5)) * 0.22, q = e.sq; e.g.position.set(e.x, e.y + (e.kind === 'carrot' ? 1.2 : j * e.sc), e.z); if (e.kind === 'carrot') { e.g.rotation.set(0, 0, Math.PI / 2 - 0.05); e.b.rotation.y = e.t * 1.5; } else { e.g.rotation.x = Math.sin(e.t * 0.5) * 0.12; e.g.rotation.z = e.vx ? 0.12 : -0.05; } e.b.scale.set(1 + q * 0.6, 1 - q, 1 + q * 0.6); e.b.material = e.fl > 0 ? mats.flash : mats.toy; e.b.position.y = e.kind === 'carrot' ? -1.5 : 0.35; e.ft.forEach((f, i) => { f.rotation.z = Math.sin(e.t + i * Math.PI) * 0.8; }); sh(e.x, e.y, e.z, e.r * 1.1); if (e.kind === 'chili' || (e.boss && e.kind !== 'onion')) if (Math.random() < 0.3) hot.add(e.x, e.y + e.h, e.z, R(-1, 1), 4, R(-1, 1), cc('#ff7a2a', 2), 0.5, 0.4); if (e.kind === 'carrot') hot.add(e.x + 2, 1.2, e.z, 4, R(-1, 1), R(-1, 1), cc('#ffb03a', 2), 0.8, 0.25); }
  obs.forEach(o => sh(o.x, 0, o.z, o.tall ? 1.5 : 0.01)); picks.forEach(p => sh(p.x, p.y, p.z, 0.9)); for (let i = bi; i < 40; i++) blob.setMatrixAt(i, HIDE); blob.instanceMatrix.needsUpdate = true;
  for (const f of FK) { let n = 0; const M = bulM[f]; for (const b of buls) { if (b.f !== f || n >= 34) continue; b.r += dt * (f === 'waffle' ? 24 : 15); const s = (b.choc ? 1.5 : 1.25); M.setMatrixAt(n, M4.compose(V3.set(b.x, b.y, b.z), Q.setFromEuler(f === 'pancake' || f === 'waffle' ? E.set(0.25, b.r, 0.1) : f === 'crepe' ? E.set(b.r, 0, Math.atan2(b.vy, b.vx)) : E.set(b.r * 0.5, 0, -b.r)), V1.set(s, s, s))); M.setColorAt(n++, cc(b.choc ? '#8a5a40' : '#ffffff')); if (Math.random() < 0.5) soft.add(b.x, b.y, b.z, 0, -1, 0, cc(FOOD[f].top), 0.2, 0.3, 6, 0.8); } M.count = n; M.instanceMatrix.needsUpdate = M.instanceColor.needsUpdate = true; }
  berM.count = Math.min(40, berries.length); for (let i = 0; i < berM.count; i++) { const b = berries[i]; berM.setMatrixAt(i, M4.compose(V3.set(b.x, b.y + 0.12 * Math.sin(t * 5 + b.x), b.z), Q.setFromEuler(E.set(0, t * 3 + i, 0.2)), V1.set(1.15, 1.15, 1.15))); } berM.instanceMatrix.needsUpdate = true;
  for (const e of enemies) { const w = e.wrp > 0, f = e.frz > 0; if (w && !e.wm) { e.wm = mesh(wrapG, mats.toy); e.g.add(e.wm); } if (e.wm) { e.wm.visible = w; const q = VEG[e.kind][1] * 1.15; e.wm.scale.set(q, VEG[e.kind][2] * 0.42, q); } if (f && !e.im && !e.boss) { e.im = new THREE.Mesh(iceG, iceMat); e.g.add(e.im); } if (e.im) { e.im.visible = f; const q = VEG[e.kind][1] * 1.3; e.im.scale.set(q, VEG[e.kind][2] * 0.62, q); e.im.position.y = VEG[e.kind][2] * 0.5; } }
  let sn = 0, wn = 0; for (const s of shots) { if (s.wave) { for (let i = 0; i < 3; i++) hot.add(s.x, 0.4, R(-6, 6), 2, R(1, 4), 0, cc('#ff7a3a', 2), 0.9, 0.3); if (wn < 8) teleM.setMatrixAt(wn++, M4.makeScale(0.9, 1, HALF * 2).setPosition(s.x, 0.07, 0)); continue; } if (sn < 60) { shotM.setMatrixAt(sn, M4.makeScale(s.s * 1.25, s.s, s.s).setPosition(s.x, s.y, s.z)); shotM.setColorAt(sn++, cc(SC[s.kind], 1.5)); } hot.add(s.x, s.y, s.z, 3, 0, 0, cc(SC[s.kind], 1), s.s * 2, 0.16); } for (let i = sn; i < 60; i++) shotM.setMatrixAt(i, HIDE); shotM.instanceMatrix.needsUpdate = shotM.instanceColor.needsUpdate = true;
  for (const q of tele) if (q.t > 0 && wn < 8 && Math.floor(q.t * 9) % 2 === 0) teleM.setMatrixAt(wn++, M4.makeScale(75, 1, 1.3).setPosition(37, 0.07, q.z)); for (let i = wn; i < 8; i++) teleM.setMatrixAt(i, HIDE); teleM.instanceMatrix.needsUpdate = true;
  let rn = 0; if (target && G.state === 'PLAY') { ringM.setMatrixAt(rn, M4.makeScale(target.r * 1.5 + 0.2 * Math.sin(t * 9), 1, target.r * 1.5 + 0.2 * Math.sin(t * 9)).setPosition(target.x, 0.09, target.z)); ringM.setColorAt(rn++, cc('#ff2f4a', 1.2)); } for (const p of picks) if (rn < 14) { ringM.setMatrixAt(rn, M4.makeScale(1.3, 1, 1.3).setPosition(p.x, 0.08, p.z)); ringM.setColorAt(rn++, cc('#ffd23f', 1.3)); } for (let i = rn; i < 14; i++) ringM.setMatrixAt(i, HIDE); ringM.instanceMatrix.needsUpdate = ringM.instanceColor.needsUpdate = true;
  chunks.forEach((c, i) => { if (c.l <= 0) { chunkM.setMatrixAt(i, HIDE); return; } c.l -= dt; c.vy -= 30 * dt; c.x += c.vx * dt - mv; c.y += c.vy * dt; c.z += c.vz * dt; c.r += dt * 9; if (c.y < c.s * 0.5) { c.y = c.s * 0.5; c.vy *= -0.4; c.vx *= 0.7; c.vz *= 0.7; } const s = c.s * Math.min(1, c.l * 3); chunkM.setMatrixAt(i, M4.compose(V3.set(c.x, c.y, c.z), Q.setFromEuler(E.set(c.r, c.r * 0.6, 0)), V1.set(s * 1.3, s * 0.7, s))); }); chunkM.instanceMatrix.needsUpdate = true;
  spl.forEach((c, i) => { if (c.l <= 0 || c.x < -25) { c.l = 0; splM.setMatrixAt(i, HIDE); return; } c.l -= dt; c.x -= mv; c.g = Math.min(1, c.g + dt * 9); const s = c.s * c.g * Math.min(1, c.l); splM.setMatrixAt(i, M4.compose(V3.set(c.x, c.y, c.z), Q.setFromEuler(E.set(0, c.r, 0)), V1.set(s, 1, s))); }); splM.instanceMatrix.needsUpdate = true;
  // shield made of latkes, and the baby potatoes that join the party
  if (!shield.children.length) for (let i = 0; i < 4; i++) { const q = mesh(pickGeo.cream || (pickGeo.cream = PICK.cream()), mats.toy); shield.add(q); } shield.visible = G.pow.cream > 0 && G.state === 'PLAY'; shield.position.set(0, G.y + 0.6, G.z); shield.children.forEach((q, i) => { const a = t * 3.4 + i * 1.571; q.position.set(Math.cos(a) * 2.1, Math.sin(t * 4 + i) * 0.2, Math.sin(a) * 2.1); q.rotation.y = -a; q.scale.setScalar(0.72); });
  if (!minis.length) for (let i = 0; i < 9; i++) { const q = mesh(FOOD[FK[i % 5]].geo(false).scale(1.35, 1.35, 1.35), mats.toy); scene.add(q); minis.push(q); } minis.forEach((q, i) => { q.visible = G.state === 'WIN' && stateT > 0.75; const s = i % 2 ? 1 : -1, k = Math.floor(i / 2) + 1, jy = Math.abs(Math.sin(t * 6 + i * 1.3)); q.position.set(-1.2 + (i % 3) * 0.9, 0.5 + jy * 1.3, G.z + s * (1.2 + k * 0.95)); q.rotation.y = Math.sin(t * 5 + i); if (q.visible) q.scale.setScalar(clamp((stateT - 0.75) * 4 - i * 0.2, 0.001, 1)); });
  if (Math.random() < dt * (Ql ? 26 : 10)) { const x = R(-4, 40), z = R(-14, 14); ({ steam: () => soft.add(x, R(1, 5), z, -1, 1, 0, cc('#fff6e6'), R(0.08, 0.2), 4, 0, 0.6), leaf: () => soft.add(x, R(4, 9), z, -2, -1, R(-1, 1), cc(pick(['#ffd23f', '#8fce4a', '#ff9f6a'])), 0.18, 5), sprinkle: () => soft.add(x, R(5, 10), z, -1, -2, R(-0.5, 0.5), cc(pick(CANDY)), 0.17, 4.5), firefly: () => hot.add(x, R(0.5, 6), z, R(-1, 1), 0.3, R(-1, 1), cc('#ffd86a', 1.8), 0.24, 4), snow: () => soft.add(x, R(5, 11), z, -1, -1.8, 0, cc('#ffffff'), R(0.1, 0.2), 5) })[world.amb](); }
  soft.update(dt, mv); hot.update(dt, mv);
  // camera: over the right shoulder while running, face to face for the shout
  const port = W / H < 0.9, st = G.state, k = Math.max(0, 0.6 - W / H) * 4; let fov = port ? 60 : 50, cover = 0.13, rate = 0;
  if (st === 'INTRO' && stateT < 1.45) { const u = stateT / 1.45, a = -0.55 + u * 0.35; tp.set(Math.cos(a) * 9, 3 + u, Math.sin(a) * 9); tl.set(0, 2.3, 0); fov = 46; cover = 0; if (stateT < 0.1) snap = true; }
  else if (st === 'INTRO' && stateT < 2.25) { const u = (stateT - 1.45) / 0.8, e = u * u * (3 - 2 * u), a = -0.2 - e * (Math.PI - 0.35), r = 9 + e * 1.6; tp.set(Math.cos(a) * r, 4 + e * 2.9, Math.sin(a) * r * 0.55); tl.set(e ** 4 * 9, 2.3 - e ** 4, 0); rate = 14; }
  else if (st === 'WIN' || st === 'MENU') { const a = st === 'MENU' ? -0.5 + Math.sin(t * 0.3) * 0.3 : -0.25 + Math.sin(t * 0.8) * 0.2, r = st === 'MENU' ? (port ? 10.8 : 10) : (port ? 13.5 : 11); tp.set(Math.cos(a) * r, st === 'MENU' ? 3 : 2.4, G.z + Math.sin(a) * r); tl.set(0, st === 'MENU' && port ? 2.9 : 2.3, G.z); if (st === 'WIN' && stateT < 0.8) { const u = stateT / 0.8, e = u * u * (3 - 2 * u), q = -Math.PI + e * (Math.PI - 0.25), r2 = 10.4 + e * (r - 10.4); tp.set(Math.cos(q) * r2, 6.6 - e * 4.2, G.z * (1 - e * 0.5) + Math.sin(q) * r2 * (0.5 + 0.5 * e * e)); tl.set((1 - e) ** 4 * 9, 2.3, G.z); rate = 14; } fov = 44; cover = $('ui').offsetHeight / H * (port ? 1 : 0); if (st === 'WIN') cover = Math.min(cover, 0.5); }
  else { tp.set(-10.2 - k, 6.9 + G.y * 0.3, G.z * 0.88 + (port ? 1.75 : 2.6)); tl.set(15, 1.1 + G.y * 0.2, G.z * 0.62 + (port ? 0.7 : 1.3)); if (G.boss) { tp.x -= 1.5; tl.y += 1; } }
  const f = snap ? 1 : 1 - Math.exp(-dt * (rate ? rate : st === 'WIN' ? 4 : st === 'INTRO' ? 4.5 : 9)); snap = false; cp.lerp(tp, f); cl.lerp(tl, f); shake = Math.max(0, shake - dt * 2.6); const s = shake * shake * 0.4; camera.position.set(cp.x + R(-s, s), cp.y + R(-s, s), cp.z + R(-s, s)); camera.lookAt(cl); camera.fov += (fov - camera.fov) * f; draw.cv = (draw.cv || 0) + (cover - (draw.cv || 0)) * Math.min(1, f * 1.5); camera.aspect = W / H; camera.setViewOffset(W, H, 0, H * draw.cv * 0.5, W, H); camera.updateProjectionMatrix();
  sky.position.copy(camera.position); if (land.root.far) land.root.far.position.set(camera.position.x, 0, 0); sky.material.uniforms.t.value = t; if (land.root.liq) { land.root.liq.uniforms.t.value = t; land.root.liq.uniforms.sx.value = D; } sun.target.position.set(st === 'WIN' || st === 'MENU' ? 0 : 13, 0, 0); sun.position.set(...world.sun).normalize().multiplyScalar(42).add(sun.target.position); if (sun.position.y < 20) sun.position.y = 20;
  if (comp) comp.render(dt); else renderer.render(scene, camera);
}

// ================= HUD and menus =================
const hc = {}; const put = (i, h) => { if (hc[i] !== h) { hc[i] = h; $(i).innerHTML = h; } };
let toastT = 0; function toast(s) { hc.toast = null; put('toast', s ? `<b>${s}</b>` : ''); toastT = 1.5; }
function blot(c) { const b = document.createElement('i'); b.style.cssText = `background:${c};left:${R(0, 85)}%;top:${R(5, 65)}%;width:${R(30, 80)}px;height:${R(30, 80)}px;border-radius:${R(35, 65)}% ${R(35, 65)}% ${R(35, 65)}% ${R(35, 65)}%`; $('blots').append(b); setTimeout(() => b.remove(), 1500); if ($('blots').children.length > 7) $('blots').firstChild.remove(); }
function hud(dt) {
  const s = G.state, on = s === 'PLAY' || s === 'INTRO'; if (toastT > 0 && (toastT -= dt) <= 0) put('toast', '');
  if (on) {
    put('hearts', '🥞'.repeat(Math.max(0, G.hp)) + '<s>' + '🥞'.repeat(Math.max(0, G.max - G.hp)) + '</s>'); put('score', String(G.score)); put('combo', G.combo > 4 ? `×${1 + Math.floor(G.combo / 5) * 0.5} <small>רצף ${G.combo}</small>` : '');
    $('fill').style.width = (G.boss ? 100 * Math.max(0, G.boss.hp) / G.bossHp : Math.min(100, 100 * G.dist / G.len)) + '%'; $('bar').className = G.boss ? 'boss' : ''; put('barname', G.boss ? world.bossName : `שלב ${G.lv + 1}`); $('mega').style.setProperty('--p', G.mega + '%'); $('mega').classList.toggle('ready', G.mega >= 100);
    put('pows', ['syrup', 'choc', 'cream'].filter(k => G.pow[k] > 0).map(k => `<span>${{ syrup: '🍯 סירופ', choc: '🍫 שוקולד', cream: '🛡️ קצפת' }[k]} ${Math.ceil(G.pow[k])}</span>`).join(''));
  }
  document.querySelectorAll('#foods button').forEach(b => b.classList.toggle('sel', b.dataset.f === G.food));
  put('intro', s === 'INTRO' ? `<em>שלב ${G.lv + 1}</em><b>${world.name}</b>${LEVELS[G.lv].boss ? `<i>בסוף מחכה ${world.bossName}</i>` : ''}` : '');
}
function card(k) {
  const el = $('panel'); $('shout').className = ''; if (!k) { el.innerHTML = ''; return; } const H0 = HEROES[G.hero];
  if (k === 'menu') {
    el.innerHTML = `${HEROES.length > 1 ? `<div class="heroes">${HEROES.map((h, i) => `<button data-h="${i}" class="${i === G.hero ? 'sel' : ''}">${h.name}</button>`).join('')}</div>` : ''}<button class="go" data-go="${open}">${open ? `המשך משלב ${open + 1}` : 'יאללה, זורקים!'}</button><button class="alt" data-easy aria-pressed="${G.easy}">מצב קל לקטנים: ${G.easy ? 'פועל ✓' : 'כבוי'}</button>${open ? `<div class="lv">${LEVELS.map((l, i) => `<button data-go="${i}" ${i > open ? 'disabled' : ''} aria-label="שלב ${i + 1}">${i + 1}</button>`).join('')}</div>` : ''}<p class="how">${G.easy ? 'רק גוררים אצבע לצדדים. ליאור זורק וקופץ לבד, ואי אפשר להפסיד.' : 'גוררים אצבע לצדדים כדי לזוז, גם מעל כפתור הזריקה. מחליפים מתוק בשורה שלמטה.'}</p>${record ? `<p class="how">שיא: ${record}</p>` : ''}`;
  } else if (k === 'win' || k === 'end') { const st = G.hits === 0 ? 3 : G.hits < 3 ? 2 : 1; el.innerHTML = `<h2>${k === 'end' ? 'ליאור ניצח את כל הירקות!' : 'השלב הושלם'}</h2><div class="stars">${'⭐'.repeat(st)}</div><p class="sum">${G.kills} ירקות הומתקו · רצף ${G.best} · ${G.score} נקודות</p><button class="go" ${k === 'end' ? 'data-menu' : `data-go="${G.lv + 1}"`}>${k === 'end' ? 'לתפריט' : 'לשלב הבא'}</button><button class="alt" data-shout>עוד פעם פנקייקים!</button>`; }
  else el.innerHTML = `<h2>אוי, נגמרו הפנקייקים</h2><p class="sum">שלב ${G.lv + 1} · ${G.score} נקודות</p><button class="go" data-retry>לנסות שוב</button><button class="alt" data-menu>לתפריט</button>`;
}
function menu() { clearAll(); G.score = 0; setWorld(LEVELS[open].w); Object.assign(G, { z: 0, tz: 0, y: 0, air: false }); setState('MENU'); card('menu'); A.setMusic(1); snap = true; }
let base = 0;
$('panel').addEventListener('click', e => { const b = e.target.closest('button'); if (!b || b.disabled) return; A.unlock(); A.sfx('click'); const d = b.dataset; if (d.h !== undefined) { setHero(+d.h); hero.bump(6); card('menu'); for (let i = 0; i < 20; i++) soft.add(0, 2, 0, R(-4, 4), R(0, 6), R(-4, 4), cc('#ffe9a8'), 0.4, 0.6, 9); } else if (d.go !== undefined) { if (G.state === 'MENU') G.score = 0; base = G.score; start(+d.go); } else if ('retry' in d) { G.score = base; start(G.lv); } else if ('menu' in d) menu(); else if ('easy' in d) { G.easy = !G.easy; store('easy', G.easy ? '1' : '0'); card('menu'); } else if ('shout' in d) { A.shout(HEROES[G.hero].id); hero.bump(8); $('shout').className = 'on'; setTimeout(() => { $('shout').className = ''; }, 1500); } });
// ---- input: any finger that slides steers, wherever it started ----
const keys = {}, ptr = new Map(), fires = new Set();
const down = e => { if (e.target.closest('#panel,.top button')) return; A.unlock(); e.preventDefault(); const b = e.target.closest('[data-a],[data-f]'), a = b ? b.dataset.a || 'food' : ''; ptr.set(e.pointerId, e.clientX); try { e.target.releasePointerCapture(e.pointerId); } catch (_) {} if (a === 'fire' || (!a && e.pointerType === 'mouse')) { fires.add(e.pointerId); input.fire = true; } if (a === 'jump') jump(); if (a === 'mega') launchMega(); if (b && b.dataset.f) { G.food = b.dataset.f; A.sfx('click'); toast(FOOD[G.food].name + ': ' + FOOD[G.food].tip); toastT = 1.1; } if (b) b.classList.add('on'); };
const up = e => { ptr.delete(e.pointerId); fires.delete(e.pointerId); input.fire = fires.size > 0; if (!ptr.size) document.querySelectorAll('.on[data-a]').forEach(b => b.classList.remove('on')); };
addEventListener('pointerdown', down, { passive: false }); addEventListener('pointermove', e => { const x = ptr.get(e.pointerId); if (x === undefined) { return; } ptr.set(e.pointerId, e.clientX); if (G.state === 'PLAY') G.tz = clamp(G.tz + (e.clientX - x) * 13 / Math.min(W, 520), -5.6, 5.6); }); addEventListener('pointerup', up, true); addEventListener('pointercancel', up, true);
const KM = { ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r', KeyF: 'f', ControlLeft: 'f', Enter: 'f' }; addEventListener('keydown', e => { A.unlock(); if (KM[e.code]) keys[KM[e.code]] = true; if (e.repeat) return; if (['Space', 'ArrowUp', 'KeyW'].includes(e.code)) { e.preventDefault(); jump(); } if (e.code === 'KeyE') launchMega(); if (/^Digit[1-5]$/.test(e.code)) G.food = FK[e.code[5] - 1]; if (e.code === 'Escape' || e.code === 'KeyP') pause(!G.paused); }); addEventListener('keyup', e => { if (KM[e.code]) keys[KM[e.code]] = false; });
const release = () => { ptr.clear(); fires.clear(); input.fire = false; for (const k in keys) keys[k] = false; }; addEventListener('blur', release); document.addEventListener('contextmenu', e => e.preventDefault());
function pause(v) { if (v && !['PLAY', 'INTRO'].includes(G.state)) return; G.paused = v; document.body.classList.toggle('paused', v); A.sleep(v); release(); }
document.addEventListener('visibilitychange', () => { if (document.hidden) { pause(true); A.sleep(true); } else if (!G.paused) A.sleep(false); });
$('pause').onclick = () => pause(true); $('resume').onclick = () => { A.unlock(); pause(false); }; $('quit').onclick = () => { pause(false); menu(); }; const mu = () => { $('mute').textContent = A.isMuted() ? '🔇' : '🔊'; }; $('mute').onclick = () => { A.unlock(); A.setMuted(!A.isMuted()); mu(); }; mu();
let wl = null; const awake = async () => { try { if (navigator.wakeLock && !wl) { wl = await navigator.wakeLock.request('screen'); wl.addEventListener('release', () => { wl = null; }); } } catch (e) {} }; addEventListener('pointerup', awake);

function tick(real, t) { let mv = 0, dt = Math.min(0.1, real) * slowmo; if (G.paused) dt = 0; const n = Math.ceil(dt / 0.02); for (let i = 0; i < n; i++) mv += step(dt / n); hud(dt); return [dt, mv, t]; }
function loop(ms) { requestAnimationFrame(loop); if (window.PAUSE) return; const t = ms / 1000, real = clamp(t - lastT, 0.001, 0.25); lastT = t; if (G.paused) return; try { draw(...tick(real, t)); } catch (e) { console.error(e); } if (++fr > 60 && document.hasFocus()) { slow = slow * 0.97 + (real > 0.027 ? 0.03 : 0); if (slow > 0.6 && Ql > 0 && t > cool) { cool = t + 4; slow = 0; fr = 0; setQuality(Ql - 1); } } }
canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); setTimeout(() => location.reload(), 600); });
$('foods').innerHTML = FK.map(f => `<button data-f="${f}" aria-label="${FOOD[f].name}"><span>${FOOD[f].icon}</span>${FOOD[f].name}</button>`).join('');
const qq = /[?&]q=([012])/.exec(location.search); setHero(G.hero); menu(); setQuality(qq ? +qq[1] : 2);
window.KART = { berries, get buls() { return buls; }, G, input, enemies, obs, shots, picks, start, menu, jump, launchMega, setHero, spawn, addPick, setState, setQuality, card, sim: (n, dt = 0.02) => { for (let i = 0; i < n; i++) tick(dt, clock); }, draw: () => draw(...tick(0.02, clock)), get target() { return target; }, info: () => { renderer.info.autoReset = false; renderer.info.reset(); draw(...tick(0.02, clock)); renderer.info.autoReset = true; return [renderer.info.render.calls, renderer.info.render.triangles, renderer.info.memory.geometries]; } };
requestAnimationFrame(loop);
