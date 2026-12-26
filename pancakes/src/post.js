// The film look: soft contact shadows, a gently blurred background, glow and colour grading.
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { N8AOPass } from 'n8ao';
const quad = 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }';
const DOF = { uniforms: { tDiffuse: { value: null }, tDepth: { value: null }, n: { value: 0.3 }, f: { value: 420 }, a: { value: 40 }, b: { value: 110 }, px: { value: new THREE.Vector2() }, amt: { value: 1 } }, vertexShader: quad, fragmentShader: `varying vec2 vUv; uniform sampler2D tDiffuse,tDepth; uniform float n,f,a,b,amt; uniform vec2 px;
  float dz(vec2 u){ float d=texture2D(tDepth,u).x; return n*f/(f-d*(f-n)); } float coc(vec2 u){ return smoothstep(a,b,dz(u)); }
  void main(){ float c=coc(vUv); vec3 s=texture2D(tDiffuse,vUv).rgb; if(c>.02){ float w=1.; float ph=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5)*6.283; for(int i=0;i<14;i++){ float r=sqrt((float(i)+.5)/14.)*c*amt, t=float(i)*2.39996+ph; vec2 u=vUv+vec2(cos(t),sin(t))*r*px; float k=coc(u); k=k>=c*.6?1.:k; vec3 q=min(texture2D(tDiffuse,u).rgb,vec3(3.)); s+=q*k; w+=k; } s/=w; } gl_FragColor=vec4(s,1.); }` };
const GRADE = { uniforms: { tDiffuse: { value: null }, t: { value: 0 }, asp: { value: 1 } }, vertexShader: quad, fragmentShader: `varying vec2 vUv; uniform sampler2D tDiffuse; uniform float t,asp;
  void main(){ vec3 c=texture2D(tDiffuse,vUv).rgb; float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,1.03); vec3 s=c*c*(3.-2.*c); c=mix(c,s,.26); c+=vec3(.012,.002,-.012)*smoothstep(.3,.9,l)+vec3(-.006,.0,.014)*smoothstep(.35,.0,l); vec2 v=(vUv-.5)*vec2(min(asp,1.25),1.); c*=1.-.3*smoothstep(.3,.85,length(v)); c+=(fract(sin(dot(gl_FragCoord.xy+t,vec2(12.99,78.23)))*43758.5)-.5)*.012; gl_FragColor=vec4(c,1.); }` };
export function makePost(renderer, scene, camera, q) {
  const comp = new EffectComposer(renderer, new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: q === 1 ? 2 : q === 2 ? 4 : 0 })); let ao = null, dof = null;
  if (q > 2) { ao = new N8AOPass(scene, camera, 4, 4); Object.assign(ao.configuration, { aoRadius: 1.5, distanceFalloff: 1, intensity: 2.6, halfRes: true, depthAwareUpsampling: true, gammaCorrection: false, transparencyAware: false }); ao.configuration.color.set('#2a1420'); ao.setQualityMode('Low'); ao.beautyRenderTarget.samples = 4; comp.addPass(ao); dof = new ShaderPass(DOF); dof.uniforms.tDepth.value = ao.beautyRenderTarget.depthTexture; comp.addPass(dof); } else comp.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.2, 0.7, 0.9); comp.addPass(bloom); comp.addPass(new OutputPass()); const grade = new ShaderPass(GRADE); comp.addPass(grade);
  return { comp, bloom, ao, dof, size(w, h, r) { comp.setPixelRatio(r); comp.setSize(w, h); bloom.setSize(w * r / 2, h * r / 2); grade.uniforms.asp.value = w / h; if (dof) { dof.uniforms.tDepth.value = ao.beautyRenderTarget.depthTexture; const s = 0.0125; dof.uniforms.px.value.set(s * h / w, s); } }, render(dt, t, near, far) { grade.uniforms.t.value = t % 10; if (dof) { dof.uniforms.a.value = near; dof.uniforms.b.value = far; } comp.render(dt); }, dispose() { comp.dispose(); if (ao) ao.dispose && ao.dispose(); } };
}
