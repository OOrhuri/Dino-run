// The 3D view. It only READS the game (window.GAME) and draws it; rules, physics and networking live in the page.
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { Avatar, BX, S, merge, paint } from './chars.js';
import { BIOMES, L, obstacleGeo, birdGeo, flagGeo, buildGround, makeSky, liquidMat } from './world.js';

const G = window.GAME, PX = 0.1, BEND = 0.0011, HIT_X = 19;      // 10 game pixels = 1 unit; HIT_X = middle of the character
const canvas = document.getElementById('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.info.autoReset = true;
const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(50, 1, 0.3, 420);
scene.fog = new THREE.Fog('#fff', 30, 100);

// ---------- materials: every one bends the world away at the horizon ----------
const rim = { value: new THREE.Color('#fff') };
function patch(m, extra) {
  m.onBeforeCompile = s => {
    s.vertexShader = s.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>
      mvPosition.y -= ${BEND.toFixed(5)} * mvPosition.z * mvPosition.z; gl_Position = projectionMatrix * mvPosition;`);
    if (extra === 'rim') { s.uniforms.rim = rim; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 rim;').replace('#include <opaque_fragment>', 'outgoingLight += rim * pow(1. - saturate(dot(normalize(vViewPosition), normal)), 3.) * .55;\n#include <opaque_fragment>'); }
    if (extra === 'glow') s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += vColor.rgb * .5;');
  };
  m.customProgramCacheKey = () => 'bend' + (extra || ''); return m;
}
const std = o => new THREE.MeshStandardMaterial(o);
const mats = {
  toy: patch(std({ vertexColors: true, roughness: 0.42 }), 'rim'),
  prop: patch(std({ vertexColors: true, roughness: 0.78 })),
  glow: patch(std({ vertexColors: true, roughness: 0.18, metalness: 0.05, flatShading: false }), 'glow'),
  ground: patch(std({ vertexColors: true, roughness: 0.95 })),
  far: new THREE.MeshLambertMaterial({ vertexColors: true, fog: false }),
  liquid: liquidMat(BEND.toFixed(5)),
  make: o => patch(std(o)),
};
const sky = makeSky(); scene.add(sky);
const sun = new THREE.DirectionalLight('#fff', 3); sun.castShadow = true; sun.shadow.mapSize.set(1536, 1536); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.05;
Object.assign(sun.shadow.camera, { left: -15, right: 24, top: 18, bottom: -18, near: 1, far: 90 }); scene.add(sun, sun.target);
const hemi = new THREE.HemisphereLight('#fff', '#888', 1); scene.add(hemi);
const pmrem = new THREE.PMREMGenerator(renderer), skyScene = new THREE.Scene(); let envRT = null;

// ---------- particles ----------
class Pool {
  constructor(n, add) {
    this.n = n; this.i = 0; this.p = new Float32Array(n * 3); this.c = new Float32Array(n * 4); this.s = new Float32Array(n); this.v = new Float32Array(n * 3); this.life = new Float32Array(n); this.max = new Float32Array(n).fill(1); this.g = new Float32Array(n); this.sz = new Float32Array(n); this.al = new Float32Array(n);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(this.p, 3)); g.setAttribute('col', new THREE.BufferAttribute(this.c, 4)); g.setAttribute('size', new THREE.BufferAttribute(this.s, 1));
    this.mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending, uniforms: { h: { value: 800 } },
      vertexShader: `attribute vec4 col; attribute float size; varying vec4 vc; uniform float h; void main(){ vc=col; vec4 m=modelViewMatrix*vec4(position,1.); m.y-=${BEND.toFixed(5)}*m.z*m.z; gl_PointSize=min(size*h/max(.1,-m.z),h*.035); gl_Position=projectionMatrix*m; }`,
      fragmentShader: `varying vec4 vc; void main(){ float r=length(gl_PointCoord-.5); float a=smoothstep(.5,${add ? '0.' : '.3'},r); if(a*vc.a<.01) discard; gl_FragColor=vec4(vc.rgb,a*vc.a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` });
    this.o = new THREE.Points(g, this.mat); this.o.frustumCulled = false; this.o.renderOrder = 5; scene.add(this.o);
  }
  add(x, y, z, vx, vy, vz, col, size, life, grav = 0, alpha = 1) {
    const i = this.i; this.i = (i + 1) % this.n; this.p.set([x, y, z], i * 3); this.v.set([vx, vy, vz], i * 3); this.c.set([col.r, col.g, col.b, 0], i * 4); this.sz[i] = size; this.life[i] = this.max[i] = life; this.g[i] = grav; this.al[i] = alpha;
  }
  update(dt, move) {
    for (let i = 0; i < this.n; i++) {
      if (this.life[i] <= 0) { this.s[i] = 0; continue; }
      this.life[i] -= dt; const k = Math.max(0, this.life[i] / this.max[i]), j = i * 3;
      this.v[j + 1] -= this.g[i] * dt; this.p[j] += this.v[j] * dt - move; this.p[j + 1] += this.v[j + 1] * dt; this.p[j + 2] += this.v[j + 2] * dt;
      if (this.g[i] > 0 && this.p[j + 1] < 0.05) { this.p[j + 1] = 0.05; this.v[j + 1] *= -0.3; this.v[j] *= 0.6; this.v[j + 2] *= 0.6; }
      this.c[i * 4 + 3] = this.al[i] * Math.min(1, k * 3, (1 - k) * 12 + 0.2); this.s[i] = this.sz[i] * (0.5 + 0.5 * k);
    }
    for (const a of ['position', 'col', 'size']) this.o.geometry.attributes[a].needsUpdate = true;
  }
}
const soft = new Pool(420, false), hot = new Pool(420, true);
const R = (a, b) => a + (b - a) * Math.random(), CC = {}, cc = c => CC[c] || (CC[c] = new THREE.Color(c)), hotc = (c, k) => CC[c + k] || (CC[c + k] = new THREE.Color(c).multiplyScalar(k));
const dust = (x, z, n, pow) => { const c = cc(biome.path); for (let i = 0; i < n; i++) { const a = R(0, 6.28); soft.add(x + R(-0.4, 0.4), 0.15, z + R(-0.4, 0.4), Math.cos(a) * pow, R(0.3, 1.4), Math.sin(a) * pow, c, R(0.4, 0.95), R(0.35, 0.7), 0, 0.5); } };
const sparks = (x, y, z, n) => { for (let i = 0; i < n; i++) hot.add(x, y, z, R(-6, 6), R(1, 9), R(-6, 6), hotc(['#ffd23f', '#ff7a2a', '#ffffff'][i % 3], 2), R(0.2, 0.5), R(0.4, 0.9), 16); };
const CONF = ['#ff4d6d', '#ffd23f', '#4de1ff', '#7dff9b', '#b07cff', '#ff9f1c'];
const confetti = n => { for (let i = 0; i < n; i++) soft.add(R(-3, 5), R(5, 9), R(-5, 5), R(-1, 1), R(-1, 3), R(-1, 1), cc(CONF[i % 6]), R(0.22, 0.4), R(2, 3.6), 3.4); };

// ---------- world state ----------
let biome = BIOMES[0], land = null, landKey = '', obGeo = [], flag = null, dist = 0, birds = [0, 1].map(h => birdGeo(!!h));
const obPool = [], obRoot = new THREE.Group(); scene.add(obRoot);
const wide = () => G.mode === 'race';
let density = 1;
function setBiome(i, w) {
  const key = i + ':' + w + ':' + density; if (key === landKey) return; landKey = key; if (biome !== BIOMES[i]) { soft.life.fill(0); hot.life.fill(0); } biome = BIOMES[i]; const b = biome;
  if (land) land.dispose(); land = buildGround(b, w, mats, density); scene.add(land.root);
  obGeo.forEach(p => p.forEach(g => g && g.dispose())); obGeo = [0, 1, 2].map(t => obstacleGeo(b, t)); obPool.forEach(o => { o.type = -1; });
  if (flag) { flag.geometry.dispose(); flag.removeFromParent(); } flag = new THREE.Mesh(flagGeo(w), mats.toy); flag.castShadow = true; flag.frustumCulled = false; scene.add(flag);
  const u = sky.material.uniforms; u.top.value.set(b.top); u.mid.value.set(b.mid); u.low.value.set(b.low); u.sd.value.set(...b.sun).normalize(); u.sc.value.set(b.sunCol); u.stars.value = b.stars || 0; u.aur.value = b.aurora || 0;
  sun.color.set(b.sunCol); sun.intensity = b.sunI; hemi.color.set(b.hemi[0]); hemi.groundColor.set(b.hemi[1]); hemi.intensity = b.hemi[2]; rim.value.set(b.rim);
  scene.fog.color.set(b.fog[0]); scene.fog.near = b.fog[1]; scene.fog.far = b.fog[2] - 14; scene.environmentIntensity = b.env;
  if (b.liquid) { const q = mats.liquid.uniforms; q.a.value.set(b.liquid[0]); q.b.value.set(b.liquid[1]); q.k.value = b.liquid[2]; q.fc.value.set(b.fog[0]); q.fn.value = scene.fog.near; q.ff.value = scene.fog.far; }
  if (bloom) bloom.strength = b.bloom;
  skyScene.add(sky); if (envRT) envRT.dispose(); envRT = pmrem.fromScene(skyScene, 0.03); scene.environment = envRT.texture; scene.add(sky);
}
function placeObstacle(i, type, x, z) {
  let o = obPool[i];
  if (!o) { o = obPool[i] = { g: new THREE.Group(), type: -1 }; obRoot.add(o.g); }
  if (o.type !== type) {
    o.g.clear(); o.type = type; o.wings = null;
    const add = (geo, m, p = o.g) => { const q = new THREE.Mesh(geo, m); q.castShadow = true; q.receiveShadow = true; p.add(q); return q; };
    if (type < 3) { add(obGeo[type][0], mats.toy); if (obGeo[type][1]) add(obGeo[type][1], mats.glow); }
    else { const b = birds[type - 3]; o.wings = []; for (const dz of [-1.7, 0, 1.7]) { const f = new THREE.Group(); f.position.set(1.1 + Math.abs(dz) * 0.3, 0, dz); f.scale.setScalar(0.82); add(b.body, mats.toy, f); for (const s of [-1, 1]) { const w = add(b.wing, mats.toy, f); w.scale.z = s; w.position.y = 0.15; o.wings.push([w, s, dz]); } o.g.add(f); } }
  }
  const t = performance.now() * 0.001; o.g.visible = true; o.g.position.set(x, type === 3 ? 1.2 : type === 4 ? 3.1 : 0, z);
  if (o.wings) for (const [w, s, dz] of o.wings) w.rotation.x = -Math.sin(t * 13 + dz) * 0.75 * s;
}

// ---------- characters ----------
const av = new Map(), tags = new Map();
const blob = new THREE.InstancedMesh(new THREE.CircleGeometry(1, 20).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#000', transparent: true, opacity: 0.28, depthWrite: false }), 9); blob.frustumCulled = false; scene.add(blob);
function avatar(id, kind, color) { let a = av.get(id); if (a && a.key === kind + color) return a; if (a) { a.dispose(); if (id === 'me') confetti(14); } a = new Avatar(kind, color, mats); av.set(id, a); scene.add(a.root); return a; }
function tag(id, name, color) {
  let t = tags.get(id); if (t && t.k === name + color) return t; if (t) { t.material.map.dispose(); t.material.dispose(); t.removeFromParent(); }
  const c = document.createElement('canvas'); c.width = 256; c.height = 64; const x = c.getContext('2d'); x.font = '800 34px system-ui, sans-serif'; const w = Math.min(240, x.measureText(name).width + 40);
  x.fillStyle = 'rgba(10,12,28,.72)'; x.beginPath(); x.roundRect(128 - w / 2, 6, w, 52, 26); x.fill(); x.strokeStyle = color; x.lineWidth = 4; x.stroke(); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(name, 128, 34, 210);
  const m = new THREE.CanvasTexture(c); m.colorSpace = THREE.SRGBColorSpace; t = new THREE.Sprite(new THREE.SpriteMaterial({ map: m, depthTest: false, transparent: true, fog: false, toneMapped: false })); t.scale.set(3.2, 0.8, 1); t.renderOrder = 9; t.k = name + color; tags.set(id, t); scene.add(t); return t;
}
const podium = [0, 1, 2].map(i => { const h = [1.9, 1.3, 0.8][i], g = merge([BX(['#ffc62e', '#cfd6e4', '#d58a4a'][i], 2.7, h, 2.5, 0, h / 2, 0, 0.16), BX('#ffffff', 2.8, 0.16, 2.6, 0, h, 0, 0.07)]), m = new THREE.Mesh(g, mats.toy); m.castShadow = m.receiveShadow = true; m.visible = false; m.h = h + 0.08; scene.add(m); return m; });

const mark = new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.6, 4).rotateX(Math.PI), new THREE.MeshBasicMaterial({ color: '#ffd83d', fog: false })); mark.visible = false; scene.add(mark);

// ---------- quality ----------
let composer = null, bloom = null, Q = 2, W = 1, H = 1;
const DPR = [1, 1.35, 2];
function setQuality(q) {
  Q = q; density = q ? 1 : 0.45; renderer.shadowMap.enabled = q > 0; sun.castShadow = q > 0; if (composer) { composer.dispose(); composer = bloom = null; }
  if (q > 0) { const rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: q > 1 ? 4 : 2 }); composer = new EffectComposer(renderer, rt); composer.addPass(new RenderPass(scene, camera)); bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), biome.bloom, 0.6, 0.86); composer.addPass(bloom); composer.addPass(new OutputPass()); }
  Object.values(mats).forEach(m => { if (m.isMaterial) m.needsUpdate = true; }); resize();
}
function resize() {
  W = innerWidth; H = innerHeight; const r = Math.min(devicePixelRatio || 1, DPR[Q]); renderer.setPixelRatio(r); renderer.setSize(W, H, false); if (composer) { composer.setPixelRatio(r); composer.setSize(W, H); bloom.setSize(W * r / 2, H * r / 2); }
  soft.mat.uniforms.h.value = hot.mat.uniforms.h.value = H * r / (2 * Math.tan(camera.fov * Math.PI / 360)); snap = true;
}
addEventListener('resize', resize);

// ---------- camera ----------
let snap = true, shake = 0, kick = 0, cover = 0, view = '', lastT = 0;
const pos = new THREE.Vector3(), look = new THREE.Vector3(), tp = new THREE.Vector3(), tl = new THREE.Vector3();
function aim(v, dt, t, y, sp, n) {
  const port = W / H < 0.9, k = Math.max(0, 0.62 - W / H) * 3;
  if (v === 'run') { if (port) { tp.set(-12.2 - k * 2 - (G.mode === 'race' ? 1.4 : 0), 6 + y * 0.42, 4.7); tl.set(5, 1.9 + y * 0.45, -0.9); } else { tp.set(-6.4, 4.6 + y * 0.32, 10.6); tl.set(5.2, 2.1 + y * 0.32, -0.6); } }
  else if (v === 'hero') { const a = Math.sin(t * 0.25) * 0.35 + 0.55; const r = port ? 12 : 11.5; tp.set(Math.cos(a) * r, 3.1, Math.sin(a) * r); tl.set(0, 1.8, 0); }
  else { const cols = Math.min(n, port ? 3 : 8), r = Math.max(11.5, (cols * 1.2 + 0.9) / (0.384 * Math.min(1.1, W / H))) * (port ? 1.12 : 1), a = Math.sin(t * 0.3) * 0.13; tp.set(Math.cos(a) * r, 2.6 + r * 0.17, Math.sin(a) * r); tl.set(-1, port ? 4.7 : 3.4, 0); }
  if (v !== view) { if ((v === 'run') !== (view === 'run') && view) snap = v !== 'run'; view = v; }
  const f = snap ? 1 : 1 - Math.exp(-dt * (v === 'run' ? 5 : 3)); pos.lerp(tp, f); look.lerp(tl, f); snap = false;
  shake = Math.max(0, shake - dt * 2.4); const s = shake * shake * 0.6; camera.position.set(pos.x + R(-s, s), Math.max(1.2, pos.y + R(-s, s)), pos.z + R(-s, s)); camera.lookAt(look);
  kick += ((v === 'run' ? sp * 1.1 : 0) - kick) * (1 - Math.exp(-dt * 3)); const fov = (v === 'run' ? (port ? 56 : 46) : 42) + kick; if (Math.abs(camera.fov - fov) > 0.02) camera.fov = fov;
  const p = document.getElementById('ui'), r = p && p.offsetHeight ? p.offsetHeight / H : 0; cover += ((v === 'run' ? Math.min(r, 0.2) : Math.min(r, 0.66)) - cover) * (snap ? 1 : 1 - Math.exp(-dt * 6));
  camera.aspect = W / H; camera.setViewOffset(W, H, 0, H * cover * 0.5, W, H);
}

// ---------- events coming from the game (the same moments that play a sound) ----------
let hitFlash = 0;
function event(n) {
  const a = av.get('me'), y = (165 - G.y) * PX;
  if (n === 'jump') { a && a.bump(5); dust(0, 0, 9, 1.8); } else if (n === 'land') { a && a.bump(-5.5); dust(0, 0, 16, 3); shake = Math.max(shake, 0.18); }
  else if (n === 'hit') { shake = 1; hitFlash = 1; sparks(0.8, y + 1.3, 0, 46); a && a.bump(-7); }
  else if (n === 'pass') { for (let i = 0; i < 7; i++) hot.add(-1.6, R(0.5, 2.6), R(-1.4, 1.4), R(-1, 1), R(1, 3), R(-1, 1), hotc('#ffe27a', 1.4), 0.3, 0.6, 0); }
  else if (['finish', 'clear', 'win', 'prize'].includes(n)) confetti(n === 'win' ? 200 : 120);
}
// remember where things were before each 28 ms step, so motion is smooth on any screen
let py = 165, pdist = 0, pd = 0;
function pre() { py = G.y; pdist = dist; pd = G.d; for (const o of G.obs) o.px = o.x; for (const p of Object.values(G.players)) p.pd = p.sd === undefined ? p.d : p.sd; }
function post() { for (const p of Object.values(G.players)) { const t = p.fin && G.course ? G.course.L : p.d || 0; if (p.sd === undefined || Math.abs(t - p.sd) > 260 || !p.inRace) p.sd = t; else p.sd += (t - p.sd) * 0.3; p.sy = p.sy === undefined ? p.y || 165 : p.sy + ((p.y || 165) - p.sy) * 0.55; } }
function moved(px) { dist += px; }
const LANES = [-2.1, 2.1, -4.1, -5.8, 3.4, -3.1, -5];

let slow = 0, frames = 0, cool = 0;
function render(alpha, tms) {
  const real = Math.min(0.25, Math.max(0.001, (tms - lastT) / 1000 || 0.016)), dt = Math.min(0.05, real); lastT = tms; const t = tms / 1000;
  const race = G.mode === 'race' && G.state !== 'IDLE', st = G.state; setBiome((G.level - 1) % 5, wide() ? 13 : 5.6);
  const D = (pdist + (dist - pdist) * alpha) * PX, mv = Math.max(0, D - (render.D === undefined ? D : render.D)); render.D = D; const speed = mv / dt / 3.57;
  const y = (165 - (py + (G.y - py) * alpha)) * PX, dd = pd + (G.d - pd) * alpha;
  const show = race && ['RRES', 'RFINAL'].includes(st), lobby = race && st === 'RLOBBY', run = ['INTRO', 'PLAY', 'CLEAR', 'OVER', 'WIN', 'RCOUNT', 'RRACE', 'RDONE', 'RRECONN'].includes(st);
  const v = run ? 'run' : show || lobby ? 'group' : 'hero', back = v === 'run' ? 26 : 112;
  // ground chunks leapfrog
  const m = ((D % L) + L) % L; let x0 = -m + L / 2 - back; while (x0 - L / 2 > -back) x0 -= L; x0 = -m; while (x0 - L / 2 > -back) x0 -= L; while (x0 + L / 2 <= -back) x0 += L;
  land.chunks[0].position.x = x0; land.chunks[1].position.x = x0 + L; land.far.rotation.y = D * 0.0004; land.clouds.rotation.y = t * 0.004;
  mats.liquid.uniforms.t.value = t; mats.liquid.uniforms.sx.value = D; sky.material.uniforms.t.value = t;
  // obstacles
  let n = 0; const zs = wide() ? [-3.9, 0, 3.9] : [0], live = ['PLAY', 'RRACE', 'RDONE', 'RCOUNT', 'OVER', 'CLEAR'].includes(st);
  if (live) for (const o of G.obs) { const gx = race ? 40 + o.p - dd : o.px === undefined ? o.x : o.px + (o.x - o.px) * alpha, x = (gx - 40 - HIT_X) * PX; if (x < -14 || x > 100) continue; for (const z of zs) placeObstacle(n++, o.type, x, z); }
  for (let i = n; i < obPool.length; i++) obPool[i].g.visible = false;
  flag.visible = race && !!G.course && ['RCOUNT', 'RRACE', 'RDONE'].includes(st); if (flag.visible) { flag.position.x = (G.course.L - dd) * PX + 1.6; flag.visible = flag.position.x < 105; }
  // characters
  const seen = new Set(), sh = []; podium.forEach(p => { p.visible = false; });
  const put = (id, kind, col, x, yy, z, o, name) => { const a = avatar(id, kind, col); seen.add(id); a.root.visible = o.vis !== false; a.root.position.set(x, yy, z); a.update(dt, o); if (name) { const q = tag(id, name, col); q.visible = true; q.position.set(x, yy + 4.7 - a.duck * 1.4, z); } if (o.vis !== false) sh.push([x, z, Math.max(0.35, 1.25 - yy * 0.14)]); return a; };
  const list = Object.values(G.players).filter(p => p.online !== false), cx = v === 'group';
  if (cx) {
    let order = list; const port = W / H < 0.9, per = port ? 3 : 8;
    if (show && G.lastResults && !G.lastResults.family) { const rk = st === 'RFINAL' ? G.standings().map(p => p.id) : G.lastResults.rows.filter(r => r.place > 0).sort((a, b) => a.place - b.place).map(r => r.id); order = rk.map(i => G.players[i]).filter(Boolean).slice(0, 3); }
    if (show && G.lastResults && !G.lastResults.family) order.forEach((p, i) => { const z = [0, 2.75, -2.75][i], q = podium[i]; q.visible = true; q.position.set(0, 0, z); put(p.id === G.myId ? 'me' : p.id, p.char, p.color, 0, q.h, z, { cheer: i === 0 || p.id === G.myId }, st === 'RFINAL' && i === 0 ? '' : p.name); });
    else order.forEach((p, i) => put(p.id === G.myId ? 'me' : p.id, p.char, p.color, -Math.floor(i / per) * 3.4, Math.floor(i / per) * 1.1, (i % per - (Math.min(per, order.length - i + i % per) - 1) / 2) * 2.4, { cheer: show }, order.length > 3 && port ? '' : p.name));
  } else {
    const stun = race && G.now < G.stunUntil, running = ['PLAY', 'WIN'].includes(st) || (race && st === 'RRACE' && !stun) || (G.mode === 'menu' || (G.mode === 'race' && st === 'IDLE'));
    put('me', G.selChar, race && G.players[G.myId] ? G.players[G.myId].color : G.selColor, 0, y, 0, { run: running, speed: G.speed, air: !G.onGround, vy: -G.vy, duck: G.ducking || st === 'OVER', cheer: ['CLEAR', 'RDONE'].includes(st), stun, vis: !(G.now < G.invulnUntil && !stun && Math.floor(G.now / 90) % 2 && ['PLAY', 'RRACE'].includes(st)) });
    if (stun) for (let i = 0; i < 3; i++) hot.add(0.3 + Math.cos(t * 7 + i * 2.1) * 1.1, 4.1, Math.sin(t * 7 + i * 2.1) * 1.1, 0, 0, 0, hotc('#ffd23f', 1.2), 0.42, 0.12);
    if (running && G.onGround && Math.random() < dt * 16) dust(-0.8, 0, 1, 0.7);
    if (race && st !== 'RRECONN') { let i = 0; for (const p of Object.values(G.players)) { if (p.id === G.myId) continue; const z = LANES[i++ % 7]; if (!p.inRace) continue; const px = ((p.pd === undefined ? p.sd || 0 : p.pd + (p.sd - p.pd) * alpha) - dd) * PX; if (px < (z > 1 ? -5.5 : -16) || px > 60) continue; const yy = Math.max(0, (165 - (p.sy || 165)) * PX); put(p.id, p.char, p.color, px, yy, z, { run: st !== 'RCOUNT' && !p.fin, speed: G.speed, air: yy > 0.15, duck: p.duck, cheer: p.fin }, p.name); } }
  }
  for (const [id, a] of av) if (!seen.has(id)) { if (id !== 'me' && !G.players[id]) { a.dispose(); av.delete(id); } else a.root.visible = false; }
  for (const [id, q] of tags) if (!seen.has(id) || (id === 'me' && !cx)) q.visible = false;
  const M = new THREE.Matrix4(); blob.count = Math.min(9, sh.length); sh.slice(0, 9).forEach(([x, z, r], i) => blob.setMatrixAt(i, M.makeScale(r, 1, r * 0.9).setPosition(x, 0.03, z))); blob.instanceMatrix.needsUpdate = true; blob.material.opacity = Q ? 0.16 : 0.32;
  mark.visible = race && ['RCOUNT', 'RRACE'].includes(st) && list.length > 1; if (mark.visible) { mark.position.set(0.2, y + 4.9 + Math.sin(t * 6) * 0.14 - (G.ducking ? 1.4 : 0), 0); mark.rotation.y = t * 2; }
  // air
  if (Math.random() < dt * (Q ? 42 : 16)) { const x = R(-8, 34), z = R(-13, 9); switch (biome.amb) { case 'petal': soft.add(x, R(3, 8), z, -1, -0.6, R(-0.5, 0.5), cc(Math.random() < 0.5 ? '#ffc4e0' : '#ffffff'), 0.16, 5); break; case 'dust': soft.add(x, R(0.2, 4), z, -2, 0.1, 0, cc('#ffd9a8'), 0.13, 4, 0, 0.6); break; case 'firefly': hot.add(x, R(0.5, 6), z, R(-0.5, 0.5), R(-0.2, 0.5), R(-0.5, 0.5), hotc(Math.random() < 0.5 ? '#7dffef' : '#ff9ef0', 1.6), 0.22, 4); break; case 'snow': for (let i = 0; i < 3; i++) soft.add(R(-8, 34), R(6, 12), R(-13, 9), -1.2, -2.2, R(-0.4, 0.4), cc('#ffffff'), R(0.1, 0.2), 5); break; default: for (let i = 0; i < 2; i++) hot.add(R(-8, 34), 0, R(-13, 9), R(-0.6, 0.6), R(1, 3), R(-0.6, 0.6), hotc('#ff7a2a', 2.2), R(0.12, 0.24), 3.4); } }
  soft.update(dt, mv); hot.update(dt, mv);
  aim(v, dt, t, y, Math.min(9, speed), cx ? Math.max(show ? 3 : 1, sh.length) : 1); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  sky.position.copy(camera.position); land.far.position.set(camera.position.x, 0, camera.position.z);
  sun.target.position.set(v === 'run' ? 5 : 0, 0, 0); sun.position.set(...biome.sun).normalize().multiplyScalar(40).add(sun.target.position); if (sun.position.y < 18) sun.position.y = 18;
  hitFlash = Math.max(0, hitFlash - dt * 2.6); const hf = document.getElementById('flash'); if (hf) hf.style.opacity = hitFlash * 0.55;
  if (composer) composer.render(dt); else renderer.render(scene, camera);
  // drop quality by itself on slower phones
  if (!render.lock && document.hasFocus()) { frames++; if (frames > 50) { slow = slow * 0.97 + (real > 0.027 ? 1 : 0) * 0.03; if (slow > 0.6 && Q > 0 && t > cool) { cool = t + 4; slow = 0; frames = 0; setQuality(Q - 1); } } }
}
canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); setTimeout(() => location.reload(), 600); });
setQuality(/[?&]q=([012])/.test(location.search) ? +RegExp.$1 : 2);
window.GFX = { render, pre, post, moved, event, setQuality, lock: v => { render.lock = v; }, get q() { return Q; }, info: () => { renderer.info.autoReset = false; renderer.info.reset(); render(0, lastT + 16); renderer.info.autoReset = true; return { calls: renderer.info.render.calls, tris: renderer.info.render.triangles, geos: renderer.info.memory.geometries, tex: renderer.info.memory.textures, progs: renderer.info.programs.length }; } };
