// Everything is synthesized except the shout. To use your own shout: put my-shout.mp3 next to index.html.
let ac = null, master, music, muted = false, shoutBuf = {}, own = null, timer = 0, next = 0, step = 0, hot = 0;
try { muted = localStorage.getItem('kart-mute') === '1'; } catch (e) {}
export const isMuted = () => muted;
export function setMuted(v) { muted = v; if (master) master.gain.value = v ? 0 : 0.9; try { localStorage.setItem('kart-mute', v ? '1' : '0'); } catch (e) {} }
export function unlock() {
  try {
    if (!ac) {
      ac = new (window.AudioContext || window.webkitAudioContext)(); master = ac.createGain(); master.gain.value = muted ? 0 : 0.9; const c = ac.createDynamicsCompressor(); master.connect(c); c.connect(ac.destination); music = ac.createGain(); music.gain.value = 0.32; music.connect(master);
      const load = async u => { const r = await fetch(u); if (!r.ok) throw 0; return ac.decodeAudioData(await r.arrayBuffer()); };
      load('my-shout.mp3').then(b => { own = b; }).catch(() => {}); for (const h of ['commando', 'grandpa', 'cute', 'chef']) load('shout-' + h + '.mp3').then(b => { shoutBuf[h] = b; }).catch(() => {});
    }
    if (ac.state === 'suspended' && !document.hidden) ac.resume();
  } catch (e) {}
}
export function sleep(v) { if (ac) v ? ac.suspend() : ac.resume(); }
function tone(f, d, { t = 'square', v = 0.15, to = 0, at = 0, out = master, a = 0.004 } = {}) { if (!ac) return; const t0 = Math.max(ac.currentTime, at || ac.currentTime), o = ac.createOscillator(), g = ac.createGain(); o.type = t; o.frequency.setValueAtTime(f, t0); if (to) o.frequency.exponentialRampToValueAtTime(to, t0 + d); g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(v, t0 + a); g.gain.exponentialRampToValueAtTime(0.0001, t0 + d); o.connect(g); g.connect(out); o.start(t0); o.stop(t0 + d + 0.03); }
let nb = null; function noise(d, { v = 0.2, f = 900, q = 0.8, to = 0, at = 0, out = master, type = 'lowpass' } = {}) { if (!ac) return; if (!nb) { nb = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const c = nb.getChannelData(0); for (let i = 0; i < c.length; i++) c[i] = Math.random() * 2 - 1; } const t0 = Math.max(ac.currentTime, at || 0), s = ac.createBufferSource(), g = ac.createGain(), b = ac.createBiquadFilter(); s.buffer = nb; b.type = type; b.Q.value = q; b.frequency.setValueAtTime(f, t0); if (to) b.frequency.exponentialRampToValueAtTime(to, t0 + d); g.gain.setValueAtTime(v, t0); g.gain.exponentialRampToValueAtTime(0.0001, t0 + d); s.connect(b); b.connect(g); g.connect(out); s.start(t0, Math.random() * 0.5, d + 0.05); }
const last = {};
export function sfx(n) {
  if (!ac || muted) return; const now = ac.currentTime; if (now - (last[n] || -1) < 0.045) return; last[n] = now; const r = 0.92 + Math.random() * 0.16;
  switch (n) {
    case 'shot': tone(210 * r, 0.1, { t: 'triangle', v: 0.3, to: 70 }); noise(0.06, { v: 0.14, f: 1800 }); break;
    case 'hit': noise(0.07, { v: 0.16, f: 700 }); break;
    case 'splat': noise(0.2, { v: 0.38, f: 1500 * r, to: 180, q: 3 }); tone(150 * r, 0.14, { t: 'sine', v: 0.25, to: 55 }); break;
    case 'jump': tone(260, 0.2, { t: 'triangle', v: 0.2, to: 620 }); break;
    case 'land': noise(0.1, { v: 0.2, f: 320 }); break;
    case 'hurt': tone(240, 0.3, { t: 'sawtooth', v: 0.2, to: 80 }); noise(0.25, { v: 0.35, f: 700 }); break;
    case 'pick': [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.13, { t: 'triangle', v: 0.16, at: now + i * 0.06 })); break;
    case 'warn': [0, 0.16, 0.32].forEach(d => tone(196, 0.13, { t: 'sawtooth', v: 0.13, at: now + d })); break;
    case 'enemy': tone(420 * r, 0.14, { t: 'square', v: 0.06, to: 190 }); break;
    case 'mega': tone(55, 1.3, { t: 'sawtooth', v: 0.3, to: 130 }); noise(1.4, { v: 0.5, f: 180, to: 700 }); break;
    case 'boss': tone(70, 0.9, { t: 'sawtooth', v: 0.28, to: 42 }); tone(74, 0.9, { t: 'square', v: 0.14, to: 40 }); noise(0.8, { v: 0.25, f: 400 }); break;
    case 'boom': noise(1.0, { v: 0.6, f: 1200, to: 60 }); tone(100, 0.8, { t: 'sine', v: 0.45, to: 28 }); break;
    case 'click': tone(880, 0.05, { t: 'sine', v: 0.1 }); break;
    case 'over': [330, 311, 294, 220].forEach((f, i) => tone(f, 0.28, { t: 'sawtooth', v: 0.12, at: now + i * 0.22 })); break;
  }
}
export function shout(hero) {
  if (!ac) return; const t = ac.currentTime, b = own || shoutBuf[hero]; music.gain.setTargetAtTime(0.07, t, 0.05); music.gain.setTargetAtTime(0.32, t + 1.9, 0.4);
  if (b) { const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = b; g.gain.value = 1.35; s.connect(g); g.connect(master); s.start(); }
  else if (!muted && window.speechSynthesis) { const v = speechSynthesis.getVoices(), he = v.find(x => /^(he|iw)/i.test(x.lang)), ru = v.find(x => /^ru/i.test(x.lang)), u = new SpeechSynthesisUtterance(he ? 'קַרְטוֹשְׁקֶעס!' : ru ? 'картошкес!' : 'Kartoshkes!'); if (he || ru) u.voice = he || ru; u.pitch = { cute: 1.8, grandpa: 0.5 }[hero] || 0.9; u.rate = 0.85; speechSynthesis.speak(u); }
  [392, 523, 659, 784, 1047].forEach((f, i) => tone(f, 0.3, { t: 'triangle', v: 0.1, at: t + 0.75 + i * 0.07 }));
}
// an original oom-pah tune in the "freygish" scale, faster when a boss is on
const M = [62, 0, 63, 66, 67, 0, 66, 63, 62, 0, 66, 69, 70, 69, 67, 66, 67, 0, 70, 74, 72, 70, 69, 67, 66, 69, 67, 63, 62, 0, 62, 0, 74, 0, 74, 72, 70, 0, 72, 70, 69, 67, 69, 70, 69, 0, 66, 0, 67, 67, 69, 70, 69, 67, 66, 63, 66, 63, 60, 63, 62, 0, 50, 0];
const B = [38, 38, 43, 38, 43, 43, 36, 38], F = m => 440 * 2 ** ((m - 69) / 12);
export function setMusic(h) { hot = h; }
setInterval(() => {
  if (!ac || ac.state !== 'running' || !hot) { next = 0; return; } const now = ac.currentTime; if (next < now) next = now + 0.05; const d = hot > 1 ? 0.125 : 0.158;
  while (next < now + 0.35) {
    const i = step % 64, b = B[Math.floor(i / 8)] + (hot > 1 ? 0 : 0), m = M[i]; if (m) { tone(F(m + 12), d * 1.5, { t: 'sawtooth', v: 0.09, at: next, out: music, a: 0.015 }); tone(F(m), d * 1.2, { t: 'square', v: 0.07, at: next, out: music }); }
    if (i % 4 === 0) { tone(F(i % 8 ? b - 5 : b), d * 2.2, { t: 'triangle', v: 0.5, at: next, out: music }); noise(0.05, { v: 0.35, f: 160, at: next, out: music }); }
    if (i % 4 === 2) { for (const k of [24, 28, 31]) tone(F(b + k), d * 0.8, { t: 'square', v: 0.035, at: next, out: music }); noise(0.07, { v: 0.18, f: 3500, type: 'highpass', at: next, out: music }); }
    if (hot > 1 && i % 2) noise(0.03, { v: 0.09, f: 6000, type: 'highpass', at: next, out: music }); next += d; step++;
  }
}, 100);
