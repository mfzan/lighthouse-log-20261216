// The Last Lighthouse Log — game logic.
// Keeper Maren logged the same coast twice a day for forty years. On the last
// page she wrote: "Everything changes. Find it all, and the light is yours."
import { SCENES, TOTAL_DIFFS } from './scenes.js';
import { sfx } from './audio.js';

const $ = (id) => document.getElementById(id);
const cvA = $('cvA'), cvB = $('cvB');
const gA = cvA.getContext('2d'), gB = cvB.getContext('2d');
const params = new URLSearchParams(location.search);

const MODES = {
  logbook: { lives: 3, hints: 3, seconds: 0, label: 'Logbook' },
  storm: { lives: 3, hints: 2, seconds: 150, label: 'Storm Watch' },
  zen: { lives: Infinity, hints: 9, seconds: 0, label: 'Zen' },
};

const state = {
  mode: 'logbook', scene: 0, found: new Set(), doneScenes: new Set(),
  score: 0, streak: 0, lives: 3, hints: 3, seconds: 0, elapsed: 0,
  hintId: null, hintUntil: 0, lens: false, mouse: null, ring: { x: 230, y: 230, side: 0 },
  marks: [], over: false, startedAt: performance.now(),
};

function scene() { return SCENES[state.scene]; }
function remaining() { return scene().diffs.filter((d) => !state.found.has(d.id)); }

function loadScene(i, keepScore = true) {
  state.scene = ((i % SCENES.length) + SCENES.length) % SCENES.length;
  state.found = new Set(); state.marks = []; state.hintId = null; state.over = false;
  const m = MODES[state.mode];
  state.lives = m.lives; state.hints = m.hints; state.seconds = m.seconds; state.elapsed = 0;
  if (!keepScore) { state.score = 0; state.streak = 0; state.doneScenes = new Set(); }
  state.startedAt = performance.now();
  $('sceneName').textContent = `Keeper’s Journal — ${scene().name}`;
  $('sceneIntro').textContent = scene().intro;
  $('timeA').textContent = scene().times[0];
  $('timeB').textContent = scene().times[1];
  renderClues(); renderTabs(); syncHud();
  msg(`${remaining().length} differences hide between the two logs.`);
}

function renderTabs() {
  const nav = $('sceneTabs'); nav.innerHTML = '';
  SCENES.forEach((s, i) => {
    const b = document.createElement('button');
    b.textContent = `${state.doneScenes.has(i) ? '✓ ' : ''}${s.name.split('·')[1].trim()}`;
    if (i === state.scene) b.className = 'on';
    if (state.doneScenes.has(i)) b.classList.add('done');
    b.onclick = () => { sfx.page(); loadScene(i); };
    nav.appendChild(b);
  });
}

function renderClues() {
  const ul = $('clues'); ul.innerHTML = '';
  for (const d of scene().diffs) {
    const li = document.createElement('li');
    if (state.found.has(d.id)) {
      li.className = 'found';
      li.innerHTML = `<b>✓ ${d.label}</b>${d.clue}`;
    } else {
      li.innerHTML = `<b>? not yet logged</b><span style="letter-spacing:2px">· · · · · · ·</span>`;
    }
    ul.appendChild(li);
  }
}

function syncHud() {
  $('remain').textContent = remaining().length;
  $('score').textContent = state.score;
  $('streak').textContent = state.streak;
  $('lives').textContent = state.lives === Infinity ? '∞' : state.lives;
  $('hints').textContent = state.hints;
  $('livesChip').style.display = state.mode === 'zen' ? 'none' : '';
}
function msg(t) { $('msg').textContent = t; }

function drawPanel(g, evening, t) {
  scene().paint(g, (id) => evening, t);
  // found markers: brass rings on both logs
  for (const d of scene().diffs) {
    if (!state.found.has(d.id)) continue;
    g.strokeStyle = '#ffd98a'; g.lineWidth = 4;
    g.beginPath(); g.arc(d.x, d.y, d.r * 0.72, 0, 7); g.stroke();
    g.strokeStyle = 'rgba(122,46,40,.9)'; g.lineWidth = 2;
    g.beginPath(); g.arc(d.x, d.y, d.r * 0.72 + 4, 0, 7); g.stroke();
    g.fillStyle = '#2e7d6b'; g.beginPath(); g.arc(d.x + d.r * 0.52, d.y - d.r * 0.52, 11, 0, 7); g.fill();
    g.strokeStyle = '#fff'; g.lineWidth = 2.6; g.lineCap = 'round';
    g.beginPath(); g.moveTo(d.x + d.r * 0.52 - 5, d.y - d.r * 0.52);
    g.lineTo(d.x + d.r * 0.52 - 1, d.y - d.r * 0.52 + 4);
    g.lineTo(d.x + d.r * 0.52 + 6, d.y - d.r * 0.52 - 4); g.stroke();
  }
  // hint pulse
  if (state.hintId && performance.now() < state.hintUntil) {
    const d = scene().diffs.find((x) => x.id === state.hintId);
    if (d) {
      const p = 0.6 + 0.4 * Math.sin(t * 7);
      g.strokeStyle = `rgba(255,217,138,${p})`; g.lineWidth = 4; g.setLineDash([9, 7]);
      g.beginPath(); g.arc(d.x, d.y, d.r + 12 + Math.sin(t * 7) * 5, 0, 7); g.stroke();
      g.setLineDash([]);
    }
  }
  // wrong-click ripples
  const now = performance.now();
  state.marks = state.marks.filter((m) => now - m.at < 650);
  for (const m of state.marks) {
    if (m.evening !== evening) continue;
    const f = (now - m.at) / 650;
    g.strokeStyle = `rgba(255,107,94,${1 - f})`; g.lineWidth = 3.5;
    g.beginPath(); g.arc(m.x, m.y, 8 + f * 26, 0, 7); g.stroke();
    g.beginPath();
    g.moveTo(m.x - 7, m.y - 7); g.lineTo(m.x + 7, m.y + 7);
    g.moveTo(m.x + 7, m.y - 7); g.lineTo(m.x - 7, m.y + 7); g.stroke();
  }
  // keyboard brass ring
  if ((state.ring.side === 1) === evening && state.ringActive) {
    g.strokeStyle = '#ffe9a8'; g.lineWidth = 3.5; g.setLineDash([7, 6]);
    g.beginPath(); g.arc(state.ring.x, state.ring.y, 30, 0, 7); g.stroke(); g.setLineDash([]);
    g.fillStyle = '#ffe9a8'; g.beginPath(); g.arc(state.ring.x, state.ring.y, 3.5, 0, 7); g.fill();
  }
  // magnifier lens: redraw the scene scaled into a brass-rimmed circle
  if (state.lens && state.mouse && state.mouse.evening === evening) {
    const { x, y } = state.mouse, R = 86, zoom = 2.1;
    g.save();
    g.beginPath(); g.arc(x, y, R, 0, 7); g.clip();
    g.translate(x, y); g.scale(zoom, zoom); g.translate(-x, -y);
    scene().paint(g, (id) => evening, t);
    g.restore();
    g.strokeStyle = '#b08d57'; g.lineWidth = 7;
    g.beginPath(); g.arc(x, y, R, 0, 7); g.stroke();
    g.strokeStyle = '#6d4c2f'; g.lineWidth = 9; g.lineCap = 'round';
    g.beginPath(); g.moveTo(x + R * 0.7, y + R * 0.7); g.lineTo(x + R * 0.7 + 34, y + R * 0.7 + 34); g.stroke();
  }
}

let lastSecond = -1;
function frame(now) {
  const t = now / 1000;
  drawPanel(gA, false, t);
  drawPanel(gB, true, t);
  if (!state.over) {
    state.elapsed = (now - state.startedAt) / 1000;
    const shown = state.mode === 'storm'
      ? Math.max(0, Math.ceil(state.seconds - state.elapsed))
      : Math.floor(state.elapsed);
    if (shown !== lastSecond) {
      lastSecond = shown;
      $('clock').textContent = `${Math.floor(shown / 60)}:${String(shown % 60).padStart(2, '0')}`;
      if (state.mode === 'storm' && shown <= 0) return gameOver(false, 'The storm took the light before the log was finished.');
      if (state.mode === 'storm' && shown === 30) { sfx.bell(); msg('⚠️ Thirty seconds — the squall is on the glass!'); }
    }
  }
  requestAnimationFrame(frame);
}

function guess(x, y, evening) {
  if (state.over) return;
  const hit = remaining().find((d) => Math.hypot(d.x - x, d.y - y) <= d.r);
  if (hit) {
    state.found.add(hit.id);
    state.streak += 1;
    const pts = 100 + (state.streak - 1) * 25 + (state.mode === 'storm' ? 50 : 0);
    state.score += pts;
    sfx.found(state.streak);
    if (state.hintId === hit.id) state.hintId = null;
    msg(`✓ ${hit.label} — logged! +${pts} pts · ${remaining().length} still hidden.`);
    renderClues(); syncHud();
    if (remaining().length === 0) sceneComplete();
  } else {
    state.streak = 0;
    state.marks.push({ x, y, evening, at: performance.now() });
    sfx.miss();
    if (state.mode !== 'zen') {
      state.lives -= 1;
      msg(state.lives > 0 ? `✗ Nothing changed there. ${state.lives} candle${state.lives === 1 ? '' : 's'} left.` : '✗ The last candle guttered out…');
      syncHud();
      if (state.lives <= 0) return gameOver(false, 'Three wrong marks and the candles died. Maren would relight them — try the scene again.');
    } else msg('✗ Nothing changed there. Breathe, look again.');
    syncHud();
  }
}

function sceneComplete() {
  state.over = true;
  state.doneScenes.add(state.scene);
  const timeBonus = state.mode === 'storm' ? Math.max(0, Math.ceil(state.seconds - state.elapsed)) * 5 : 0;
  state.score += 250 + timeBonus;
  sfx.win(); renderTabs(); syncHud();
  const all = state.doneScenes.size === SCENES.length;
  showOverlay(
    all ? '🏆 The light is yours!' : `📖 ${scene().name} — log complete!`,
    all
      ? `All ${TOTAL_DIFFS} clues across six scenes, found and written in. Keeper Maren's last page reads: “Everything changes. You noticed. That is the whole job.” Final score ${state.score}.`
      : `Every difference logged${timeBonus ? `, with ${timeBonus} pts of storm-time to spare` : ''}. Score ${state.score}. ${SCENES.length - state.doneScenes.size} scene${SCENES.length - state.doneScenes.size === 1 ? '' : 's'} still wait in the logbook.`,
    all ? 'Read the log again' : 'Next scene →',
    () => loadScene(all ? 0 : state.scene + 1, !all),
  );
}
function gameOver(won, text) {
  state.over = true; sfx.lose(); syncHud();
  showOverlay('🕯️ The log closes early', `${text} You found ${state.found.size} of ${scene().diffs.length} in ${scene().name}. Score ${state.score}.`,
    'Try this scene again', () => loadScene(state.scene));
}
function showOverlay(title, text, btn, fn) {
  $('ovTitle').textContent = title; $('ovText').textContent = text;
  const b = $('ovBtn'); b.textContent = btn;
  b.onclick = () => { $('overlay').classList.remove('show'); sfx.page(); fn(); };
  $('overlay').classList.add('show');
}

function useHint() {
  if (state.over || state.hints <= 0 || remaining().length === 0) {
    if (state.hints <= 0) msg('No hints left — trust the keeper’s eye.');
    return;
  }
  const d = remaining()[Math.floor(Math.random() * remaining().length)];
  state.hints -= 1; state.hintId = d.id; state.hintUntil = performance.now() + 2600;
  state.score = Math.max(0, state.score - 40);
  sfx.hint(); syncHud();
  msg(`💡 Maren’s pencil circles something… (−40 pts)`);
}

function bindPanel(cv, evening) {
  const pos = (e) => {
    const r = cv.getBoundingClientRect();
    return { x: (e.clientX - r.left) * 460 / r.width, y: (e.clientY - r.top) * 460 / r.height };
  };
  cv.addEventListener('click', (e) => { const p = pos(e); guess(p.x, p.y, evening); });
  cv.addEventListener('mousemove', (e) => { const p = pos(e); state.mouse = { ...p, evening }; });
  cv.addEventListener('mouseleave', () => { state.mouse = null; });
}
bindPanel(cvA, false); bindPanel(cvB, true);

document.querySelectorAll('[data-mode]').forEach((b) => {
  b.onclick = () => {
    document.querySelectorAll('[data-mode]').forEach((x) => x.classList.remove('on'));
    b.classList.add('on'); state.mode = b.dataset.mode; sfx.page();
    loadScene(state.scene, false);
    msg(state.mode === 'storm' ? '🌩️ Storm Watch: 2:30 on the clock, +50 per find.' : state.mode === 'zen' ? '🌊 Zen: no lives, no clock, nine hints.' : '📖 Logbook: three candles, three hints, all six scenes.');
  };
});
$('hintBtn').onclick = useHint;
$('lensBtn').onclick = () => { state.lens = !state.lens; $('lensBtn').classList.toggle('on', state.lens); };
$('soundBtn').onclick = () => { $('soundBtn').textContent = sfx.toggleMute() ? '🔇 Muted' : '🔊 Sound'; };
$('restartBtn').onclick = () => loadScene(state.scene);

addEventListener('keydown', (e) => {
  const step = e.shiftKey ? 34 : 14;
  if (e.key === 'm' || e.key === 'M') { state.lens = true; $('lensBtn').classList.add('on'); }
  if (e.key === 'h' || e.key === 'H') useHint();
  if (e.key.startsWith('Arrow')) {
    e.preventDefault(); state.ringActive = true;
    if (e.key === 'ArrowLeft') state.ring.x = Math.max(16, state.ring.x - step);
    if (e.key === 'ArrowRight') state.ring.x = Math.min(444, state.ring.x + step);
    if (e.key === 'ArrowUp') state.ring.y = Math.max(16, state.ring.y - step);
    if (e.key === 'ArrowDown') state.ring.y = Math.min(444, state.ring.y + step);
  }
  if (e.key === 'Tab') { e.preventDefault(); state.ringActive = true; state.ring.side = 1 - state.ring.side; }
  if (e.key === 'Enter' && state.ringActive) guess(state.ring.x, state.ring.y, state.ring.side === 1);
});
addEventListener('keyup', (e) => {
  if (e.key === 'm' || e.key === 'M') { state.lens = false; $('lensBtn').classList.remove('on'); }
});

// Screenshot / demo states (?shot=1..4): real gameplay, pre-found clues, so the
// dossier shows twin panels, brass markers, the counter and unfound clues.
function applyShot(n) {
  const presets = {
    1: { scene: 0, mode: 'logbook', found: 3, score: 375, streak: 3 },
    2: { scene: 1, mode: 'storm', found: 4, score: 720, streak: 4 },
    3: { scene: 3, mode: 'logbook', found: 3, score: 410, streak: 2 },
    4: { scene: 5, mode: 'storm', found: 5, score: 980, streak: 5 },
  };
  const p = presets[n] || presets[1];
  state.mode = p.mode;
  document.querySelectorAll('[data-mode]').forEach((x) => x.classList.toggle('on', x.dataset.mode === p.mode));
  loadScene(p.scene, false);
  scene().diffs.slice(0, p.found).forEach((d) => state.found.add(d.id));
  state.score = p.score; state.streak = p.streak;
  state.startedAt = performance.now() - 64000;
  renderClues(); syncHud();
  msg(`✓ ${scene().diffs[p.found - 1].label} — logged! ${remaining().length} still hidden.`);
}
if (params.has('shot')) applyShot(Number(params.get('shot')) || 1);
else loadScene(0, false);
requestAnimationFrame(frame);
window.__lighthouse = { state, guess, SCENES, remaining };
