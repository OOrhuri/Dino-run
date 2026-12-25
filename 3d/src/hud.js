// ---- 3D version: the game draws through these. The 3D view reads the state by itself. ----
const g = { save() {}, restore() {}, beginPath() {}, arc() {}, clip() {}, globalAlpha: 1 };
const nop = () => {};
const rect = nop, circ = nop, charShape = nop, drawDino = nop, drawObstacle = nop, drawRing = nop, drawHearts = nop, drawFlag = nop, text = nop, htext = nop;
const drawWorld = moveBy => { if (window.GFX) GFX.moved(moveBy); };
const ord = n => String(n);
window.GAME = {
  get mode() { return mode; }, get state() { return state; }, get level() { return level; }, get y() { return dinoY; }, get vy() { return vy; }, get onGround() { return onGround; }, get ducking() { return ducking; },
  get obs() { return obs; }, get players() { return players; }, get d() { return d; }, get course() { return course; }, get now() { return now; }, get stunUntil() { return stunUntil; }, get invulnUntil() { return invulnUntil; },
  get speed() { return speed; }, get myId() { return myId; }, get selChar() { return selChar; }, get selColor() { return selColor; }, get lastResults() { return lastResults; }, standings: () => standings(),
};
const LEVEL_NAMES = ['האחו הירוק', 'קניון השקיעה', 'יער הקריסטלים', 'הלילה הקפוא', 'ארץ הלבה'];
const hudCache = {};
function put(id, html) { if (hudCache[id] !== html) { hudCache[id] = html; $(id).innerHTML = html; } }
const esc = s => String(s || '').replace(/[&<>"]/g, c => '&#' + c.charCodeAt(0) + ';');
function msg(kind, a, b, c) { put('msg', a ? `<div class="m ${kind}" key="${state}"><b>${a}</b>${b ? `<span>${b}</span>` : ''}${c ? `<i>${c}</i>` : ''}</div>` : ''); }
function hud() {
  document.body.dataset.s = state; document.body.dataset.m = mode;
  const name = LEVEL_NAMES[(level - 1) % 5], race = mode === 'race' && state !== 'IDLE', playing = ['PLAY', 'RRACE', 'RDONE'].includes(state);
  let top = '', bar = '';
  if (state === 'PLAY') {
    const goal = levelGoal(level);
    top = `<div class="pill">שלב ${level}</div><div class="pill hearts">${'❤️'.repeat(Math.max(0, lives))}</div><div class="pill">${cleared}/${goal}</div>`;
    bar = `<div class="fill" style="width:${Math.round(100 * Math.min(1, cleared / goal))}%"></div>`;
  } else if (state === 'RRACE' || state === 'RDONE') {
    const lp = livePlace(); top = `<div class="pill">שלב ${level}</div>` + (familyMode ? '<div class="pill">משחק משפחה</div>' : `<div class="pill place">מקום ${lp.place} <small>מתוך ${lp.of}</small></div>`);
    const L = course ? course.L : 1; bar = Object.values(players).filter(p => p.inRace).map(p => `<em class="${p.id === myId ? 'me' : ''}" style="left:${Math.round(100 * Math.min(1, (p.id === myId ? d : p.fin ? L : p.d || 0) / L))}%;background:${esc(p.color)}"></em>`).join('') + '<u>🏁</u>';
  }
  put('top', top); put('bar', bar); $('bar').className = playing ? 'on' : '';
  const goal = levelGoal(level), host = isHost;
  switch (state) {
    case 'IDLE': mode === 'menu' ? msg('title', THEME.title1 + ' <q>' + THEME.title2 + '</q>', '3D') : msg(''); break;
    case 'INTRO': msg('big', 'שלב ' + level, name, level === 4 ? 'זהירות, ציפורים!' : level === 5 ? 'ציפור גבוהה? להתכופף!' : `לעבור ${goal} מכשולים`); break;
    case 'CLEAR': msg('big gold', 'שלב הושלם!'); break;
    case 'OVER': msg('big red', 'נגמר המשחק', 'הגעת לשלב ' + level, 'קפיצה — לנסות שוב'); break;
    case 'WIN': msg('big gold', 'ניצחת!', 'סיימת את כל השלבים', 'קפיצה — לשחק שוב'); break;
    case 'RLOBBY': { const next = completed >= MAX_LEVEL ? 1 : completed + 1; msg('small', host ? (completed > 0 && completed < MAX_LEVEL ? `קפיצה — ממשיכים לשלב ${next}` : onlineCount() > 1 ? 'קפיצה — מתחילים!' : 'מחכים לשחקנים...') : phase === 'lobby' ? 'מחכים שהמארח יתחיל' : 'מצטרפים בשלב הבא...'); break; }
    case 'RCOUNT': msg('count', String(Math.max(1, 3 - Math.floor((now - stateTime) / 1000))), 'שלב ' + level + ' · ' + name); break;
    case 'RRACE': now < stunUntil ? msg('red hit', 'אאוץ׳!') : now - stateTime < 700 ? msg('count gold', 'קדימה!') : msg(''); break;
    case 'RDONE': msg('big gold', 'הגעת!', familyMode ? '' : 'מקום ' + livePlace().place, 'מחכים לכולם...'); break;
    case 'RRES': { const mine = lastResults && lastResults.rows.find(r => r.id === myId); if (lastResults && lastResults.family) { const a = mine && mine.award && awardById(mine.award); a ? msg('big gold', a.emoji + ' ' + a.name, 'כל אחד זכה במשהו!') : msg('small', 'הסיבוב הבא בדרך...'); } else msg('small', 'סוף שלב ' + level, '', 'השלב הבא מתחיל עוד רגע'); break; }
    case 'RFINAL': { const w = standings()[0]; familyMode ? msg('big gold', 'כולם ניצחו!', '', host ? 'קפיצה — משחק חדש' : '') : msg('big gold', '🏆 ' + esc(w ? w.name : ''), w ? w.pts + ' נקודות' : '', host ? 'קפיצה — משחק חדש' : ''); break; }
    case 'RRECONN': msg('small', 'מתחברים מחדש...', 'חדר ' + esc(code.toUpperCase()), 'הנקודות שלך נשמרות'); break;
    case 'RCLOSED': msg('big red', 'החדר נסגר', '', 'קפיצה — חזרה לתפריט'); break;
    default: msg('');
  }
  const quiet = race && !isHost && state !== 'RRECONN' && state !== 'RCLOSED' && performance.now() - lastHostMsg > 4000;
  put('warn', quiet ? 'המארח לא מגיב. המשחק צריך להישאר פתוח אצלו על המסך.' : '');
}
