// Fabrics, skin, hair, sponge cake and glossy syrup, all computed in the shader (no image files).
import * as THREE from 'three';
export const BEND = '.0008', rim = { value: new THREE.Color() };
const NOISE = `
float h31(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
float vn(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z); }
float fade(float c){ return 1.-smoothstep(.6,2.2,fwidth(c)); }`;
// each kind: b = height (bump), c = changes colour "col", r = roughness, e = added light
const KIND = {
  skin: { b: 'h=vn(p*30.)*.0014;', e: 'float nv=saturate(dot(normal,normalize(vViewPosition))); outgoingLight+=diffuseColor.rgb*vec3(.55,.16,.09)*pow(1.-nv,2.2)*.42;' },
  denim: { b: 'float a=atan(p.z,p.x)*.62, t=(p.y*1.1+a+p.x*.3)*118.; h=sin(t)*.0042*fade(t)+vn(p*9.)*.012;', c: 'float a=atan(p.z,p.x)*.62, t=(p.y*1.1+a+p.x*.3)*118.; float th=.5+.5*sin(t); col*=mix(1.,.8+.4*th,fade(t)); col=mix(col,col*1.45+.03,.42*smoothstep(.42,.85,vn(p*vec3(5.,7.,5.))));' },
  knit: { b: 'float t=atan(p.z,p.x)*46., u=p.y*95.; h=(sin(t+sin(u)*.9)*.5+.5)*.0045*fade(t)*fade(u)+vn(p*8.)*.012;', c: 'col*=.92+.16*vn(p*11.);' },
  gi: { b: 'float a=atan(p.z,p.x)*24., u=p.y*50.; h=(sin(a+u)*sin(a-u))*.0065*fade(a)*fade(u)+vn(p*7.)*.014;', c: 'float a=atan(p.z,p.x)*24., u=p.y*50.; col*=1.+.16*sin(a+u)*sin(a-u)*fade(a)*fade(u); col*=.9+.2*vn(p*6.);' },
  coat: { b: 'h=vn(p*vec3(9.,22.,9.))*.022+vn(p*26.)*.006;', c: 'vec3 q=p*vec3(4.6,5.2,4.6); q+=.35*vec3(vn(q*1.7),vn(q*1.9+7.),vn(q*1.5+3.)); vec3 i=floor(q); float m=9.; for(int x=-1;x<=1;x++) for(int y=-1;y<=1;y++) for(int z=-1;z<=1;z++){ vec3 g=i+vec3(x,y,z); vec3 o=g+.5+.55*(vec3(h31(g),h31(g+5.),h31(g+9.))-.5); m=min(m,length(q-o)); } float ring=smoothstep(.12,.18,m)*(1.-smoothstep(.34,.41,m)); col=mix(col,col*vec3(.56,.47,.45),ring*.85); col=mix(col,col*vec3(.8,.72,.7),(1.-smoothstep(.1,.18,m))*.7);' },
  hair: { b: 'h=vn(p*vec3(42.,12.,42.))*.003;', e: 'float nv=saturate(dot(normal,normalize(vViewPosition))); outgoingLight+=diffuseColor.rgb*pow(1.-nv,3.)*.7;' },
  glit: { b: 'h=0.;', c: '', e: 'vec3 gc=floor(p*70.); float gk=h31(gc), tw=pow(saturate(sin(gk*40.+dot(normalize(vViewPosition),vec3(9.,13.,7.))*3.)),12.); outgoingLight+=vec3(1.,.85,.95)*step(.7,gk)*tw*.9*fade(p.x*40.);' },
  food: { b: 'float n=vn(p*13.)*.6+vn(p*34.)*.4; h=-smoothstep(.52,.75,n)*.016*(1.-gl);', c: 'float n=vn(p*13.)*.6+vn(p*34.)*.4; col=mix(col,col*vec3(.78,.66,.5),smoothstep(.5,.8,n)*.65*(1.-gl)); col*=.94+.14*vn(p*4.);', g: 1 },
  veg: { b: 'h=vn(p*7.)*.02+vn(p*30.)*.004;', c: 'col*=.88+.24*vn(p*5.); col=mix(col,col*1.35+.02,smoothstep(.72,.8,vn(p*24.))*.35);' },
  prop: { b: 'h=(vn(p*6.)*.03+vn(p*22.)*.01)*(1.-gl);', c: 'col*=.86+.26*vn(p*3.1)*(1.-gl*.7)+.05*vn(p*17.);', g: 1 },
  tulle: { b: 'h=0.;', c: 'float a=atan(p.z,p.x)*130., u=p.y*150.; col*=1.+.12*sin(a)*sin(u)*fade(a)*fade(u);', e: 'vec3 gc=floor(p*26.); float gk=h31(gc); vec3 gf=fract(p*26.)-.5; outgoingLight+=vec3(1.)*step(.9,gk)*smoothstep(.3,.05,length(gf))*(.25+.9*pow(saturate(sin(gk*90.+dot(normalize(vViewPosition),vec3(9.,13.,7.))*2.)),6.));' },
  candy: { b: 'h=(vn(p*5.)*.02+vn(p*19.)*.005)*(1.-gl);', c: 'col*=.88+.22*vn(p*2.7)+.05*vn(p*21.);', g: 1 },
  plain: {},
};
export function patch(m, kind = 'plain', o = {}) {
  const K = KIND[kind] || {};
  m.onBeforeCompile = s => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vR;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvR = position;').replace('#include <project_vertex>', `#include <project_vertex>\nmvPosition.y -= ${BEND} * mvPosition.z * mvPosition.z; gl_Position = projectionMatrix * mvPosition;`);
    s.uniforms.rim = rim; let f = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vR; uniform vec3 rim;${NOISE}
      float gloss(vec3 c){ float d=min(min(distance(c,vec3(.392,.080,.0048)),distance(c,vec3(.102,.025,.007))),min(distance(c,vec3(.76,.03,.065)),distance(c,vec3(.76,.0144,.042)))); return 1.-smoothstep(.05,.13,d); }`);
    const G = K.g && m.vertexColors ? 'float gl=gloss(vColor.rgb);' : 'float gl=0.;';
    if (K.c) f = f.replace('#include <color_fragment>', `#include <color_fragment>\n{ vec3 p=vR, col=diffuseColor.rgb; ${G} ${K.c} diffuseColor.rgb=max(col,0.); }`);
    if (K.g) f = f.replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>\n{ ${G} roughnessFactor=mix(roughnessFactor,.12,gl); }`);
    if (K.b) f = f.replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\n{ vec3 p=vR; float h=0.; ${G} ${K.b} vec3 sx=dFdx(-vViewPosition), sy=dFdy(-vViewPosition), r1=cross(sy,normal), r2=cross(normal,sx); float dt=dot(sx,r1); vec3 gr=sign(dt)*(dFdx(h)*r1+dFdy(h)*r2); vec3 nn=abs(dt)*normal-gr*${(o.bump || 1).toFixed(2)}; if(dot(nn,nn)>1e-12) normal=normalize(nn); }`);
    if (o.glow) f = f.replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += vColor.rgb * 1.5;');
    f = f.replace('#include <opaque_fragment>', `{ vec3 p=vR; ${K.e || ''} } ${o.rim ? `outgoingLight += rim * pow(1. - saturate(dot(normalize(vViewPosition), normal)), 3.5) * ${o.rim.toFixed(2)};` : ''}\n#include <opaque_fragment>`);
    s.fragmentShader = f;
  };
  m.customProgramCacheKey = () => 'pro:' + kind + JSON.stringify(o); return m;
}
const std = o => new THREE.MeshStandardMaterial({ vertexColors: true, ...o }), phy = o => new THREE.MeshPhysicalMaterial({ vertexColors: true, ...o });
// ---- the road: big soft patches + fine grain, real normal map, puddles with a mirror image of the world ----
export const mirror = { tex: { value: null }, on: { value: 0 }, res: { value: new THREE.Vector2(1, 1) }, t: { value: 0 } };
export function roadMat({ map, normalMap, dry = 0.85, puddle, amount = 0.5, L, depth = 1 }) {
  const m = new THREE.MeshStandardMaterial({ map, normalMap, roughness: 1, normalScale: new THREE.Vector2(depth, depth) }), pc = new THREE.Color(puddle[0]);
  m.onBeforeCompile = s => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vR;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvR = position;').replace('#include <project_vertex>', `#include <project_vertex>\nmvPosition.y -= ${BEND} * mvPosition.z * mvPosition.z; gl_Position = projectionMatrix * mvPosition;`);
    Object.assign(s.uniforms, { tRef: mirror.tex, refOn: mirror.on, res: mirror.res, tm: mirror.t, pc: { value: pc } }); const R = (L / 6.28318).toFixed(3);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vR; uniform sampler2D tRef; uniform float refOn,tm; uniform vec2 res; uniform vec3 pc;${NOISE}\nfloat pud, wet; vec3 rq;`)
      .replace('#include <map_fragment>', `#include <map_fragment>
        { float a=vR.x/${R}; rq=vec3(cos(a)*${R},sin(a)*${R},vR.z); float big=vn(rq*.13)*.6+vn(rq*.37+9.)*.4, fine=vn(rq*7.)*.5+vn(rq*23.)*.5; float n=vn(rq*.21+31.)*.66+vn(rq*.8+5.)*.26+vn(rq*2.6)*.08; pud=smoothstep(${(1 - amount * 0.62).toFixed(3)},${(1.035 - amount * 0.62).toFixed(3)},n+.0); wet=smoothstep(${(0.9 - amount * 0.62).toFixed(3)},${(1.0 - amount * 0.62).toFixed(3)},n);
        diffuseColor.rgb*=.74+.42*big; diffuseColor.rgb*=.9+.2*mix(.5,fine,fade(rq.z*23.)); diffuseColor.rgb*=1.-.38*wet; diffuseColor.rgb=mix(diffuseColor.rgb,pc,pud*${puddle[1].toFixed(2)}); }`)
      .replace('#include <roughnessmap_fragment>', `float roughnessFactor=mix(${dry.toFixed(2)}+.12*(vn(rq*3.)-.5),.2,wet); roughnessFactor=mix(roughnessFactor,.07,pud);`)
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n{ vec3 gn=normalize(vNormal); vec2 rp=vec2(vn(rq*2.+tm*.6),vn(rq*2.+17.-tm*.5))-.5; normal=normalize(mix(normal,gn+vec3(rp.x,0.,rp.y)*.035,pud)); }')
      .replace('#include <opaque_fragment>', `if(refOn>.5){ vec2 uv=gl_FragCoord.xy/res; vec3 gn=normalize(vNormal); uv+=(normal.xy-gn.xy)*mix(.05,.35,pud); float lod=roughnessFactor*7.5; vec3 rf=min(textureLod(tRef,uv,lod).rgb,vec3(1.25)); float nv=saturate(dot(normalize(vViewPosition),normal)); float F=.045+.955*pow(1.-nv,5.); float k=(1.-smoothstep(.12,.75,roughnessFactor))*clamp(F*2.6,0.,.92); outgoingLight=mix(outgoingLight,rf,k); }\n#include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'road' + dry + puddle + amount + depth; return m;
}
// turns a drawn height picture into a real normal map
export function normalTex(src, k) {
  const n = src.width, d = src.getContext('2d').getImageData(0, 0, n, n).data, h = new Float32Array(n * n), c = document.createElement('canvas'); c.width = c.height = n; const x = c.getContext('2d'), o = x.createImageData(n, n);
  for (let i = 0; i < n * n; i++) h[i] = (d[i * 4] * 0.4 + d[i * 4 + 1] * 0.4 + d[i * 4 + 2] * 0.2) / 255; const H = (i, j) => h[(i + n) % n + ((j + n) % n) * n];
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { let gx = 0, gy = 0; for (const s of [1, 2, 3]) { gx += (H(i - s, j) - H(i + s, j)) / s; gy += (H(i, j - s) - H(i, j + s)) / s; } gx *= k; gy *= -k; const l = Math.hypot(gx, gy, 1), q = (i + j * n) * 4; o.data[q] = (gx / l * 0.5 + 0.5) * 255; o.data[q + 1] = (gy / l * 0.5 + 0.5) * 255; o.data[q + 2] = (1 / l * 0.5 + 0.5) * 255; o.data[q + 3] = 255; }
  x.putImageData(o, 0, 0); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t;
}
export function makeMats() {
  return {
    toy: patch(std({ roughness: 0.42 }), 'plain', { rim: 0.22 }), prop: patch(std({ roughness: 0.7 }), 'prop'), candy: patch(phy({ roughness: 0.42, clearcoat: 0.9, clearcoatRoughness: 0.08 }), 'candy', { rim: 0.1 }), glow: patch(std({ roughness: 0.2 }), 'plain', { glow: true }), flash: patch(std({ emissive: '#ffffff', emissiveIntensity: 0.9 })),
    food: patch(std({ roughness: 0.66 }), 'food', { rim: 0.12 }), veg: patch(phy({ roughness: 0.42, clearcoat: 0.85, clearcoatRoughness: 0.14 }), 'veg', { rim: 0.2 }),
    skin: patch(std({ roughness: 0.56 }), 'skin', { rim: 0.12 }), denim: patch(std({ roughness: 0.86 }), 'denim', { rim: 0.1 }), knit: patch(std({ roughness: 0.92 }), 'knit', { rim: 0.12 }), gi: patch(std({ roughness: 0.84 }), 'gi', { rim: 0.14 }), coat: patch(phy({ roughness: 0.46, sheen: 0.4, sheenRoughness: 0.4, sheenColor: new THREE.Color('#fff0e6') }), 'coat', { rim: 0.16 }),
    hair: patch(std({ roughness: 0.4 }), 'hair', { rim: 0.22 }), shoe: patch(std({ roughness: 0.5 }), 'skin', { rim: 0.1 }), metal: patch(std({ roughness: 0.28, metalness: 0.95 })), glit: patch(std({ roughness: 0.32, metalness: 0.15 }), 'glit', { rim: 0.2 }), tulle: patch(std({ roughness: 0.75, side: THREE.DoubleSide }), 'tulle', { rim: 0.25 }), eye: patch(std({ roughness: 0.06, envMapIntensity: 1.6 })),
    far: (() => { const m = new THREE.MeshLambertMaterial({ vertexColors: true, fog: false }); m.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb *= .5;').replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += vColor.rgb * .5;'); }; m.customProgramCacheKey = () => 'far'; return m; })(),
    make: o => patch(new THREE.MeshStandardMaterial(o)),
  };
}
