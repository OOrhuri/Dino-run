// Shared high-score table on a Firebase Realtime Database (plain REST). Off until scores-config.js has an address.
const DB = String(window.SCORES_DB || '').trim().replace(/\/+$/, ''), KEY = 'kart-player';
export const enabled = /^https:\/\/[\w.-]+$/.test(DB);
let me = {}; try { me = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
if (!/^[a-z0-9]{16}$/.test(me.id || '')) me.id = Array.from(crypto.getRandomValues(new Uint8Array(16)), b => (b % 36).toString(36)).join('');
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(me)); } catch (e) {} };
export const name = () => me.n || '', myId = () => me.id;
export function setName(v) { me.n = String(v).replace(/[\u0000-\u001f\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, '').trim().slice(0, 12); save(); }
export function played() { me.c = (me.c || 0) + 1; save(); }
// one row per device: nickname, hero, highest level, best score, number of games, time of last game
export async function send(hero, level, best) {
  me.l = Math.max(me.l || 1, level); me.s = Math.max(me.s || 0, best); save(); if (!enabled || !me.n) return false;
  try { const r = await fetch(`${DB}/kart/${me.id}.json`, { method: 'PUT', keepalive: true, body: JSON.stringify({ n: me.n, h: hero, l: me.l, s: me.s, c: me.c || 1, t: { '.sv': 'timestamp' } }) }); return r.ok; } catch (e) { return false; }
}
export async function top() {
  const r = await fetch(`${DB}/kart.json?orderBy=${encodeURIComponent('"s"')}&limitToLast=50`); if (!r.ok) throw new Error(r.status);
  return Object.entries(await r.json() || {}).map(([id, v]) => ({ id, ...v })).sort((a, b) => b.s - a.s);
}
