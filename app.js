// ============================================================
// Web Audio API Synthesized Chimes
// ============================================================
let soundEnabled = true;
const AudioCtx = window.AudioContext || window.webkitAudioContext;
let audioCtx = null;

function playSound(type = 'tap') {
  if (!soundEnabled) return;
  try {
    if (!audioCtx) audioCtx = new AudioCtx();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    if (type === 'tap') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(340, now + 0.06);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
      osc.start(now); osc.stop(now + 0.08);
    } else if (type === 'pop') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(380, now);
      osc.frequency.exponentialRampToValueAtTime(760, now + 0.09);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      osc.start(now); osc.stop(now + 0.15);
    } else if (type === 'chime') {
      [523.25, 659.25, 783.99].forEach((f, i) => {
        const o = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(f, now + i * 0.045);
        g.gain.setValueAtTime(0.045, now + i * 0.045);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.45 + i * 0.05);
        o.connect(g); g.connect(audioCtx.destination);
        o.start(now + i * 0.045); o.stop(now + 0.55 + i * 0.05);
      });
    }
  } catch (e) {}
}

function toggleSound(e) {
  createRipple(e);
  soundEnabled = !soundEnabled;
  document.getElementById('sound-icon').classList.toggle('text-pink-300', soundEnabled);
  document.getElementById('sound-icon').classList.toggle('text-zinc-500', !soundEnabled);
  showToast(soundEnabled ? 'Sound chimes on' : 'Muted');
}

function createRipple(e) {
  if (!e || !e.currentTarget) return;
  const btn = e.currentTarget;
  const rect = btn.getBoundingClientRect();
  const ripple = document.createElement('span');
  const size = Math.max(rect.width, rect.height);
  ripple.style.width = ripple.style.height = size + 'px';
  ripple.style.left = ((e.clientX || rect.left + rect.width / 2) - rect.left - size / 2) + 'px';
  ripple.style.top = ((e.clientY || rect.top + rect.height / 2) - rect.top - size / 2) + 'px';
  ripple.className = 'ripple-el';
  btn.appendChild(ripple);
  setTimeout(() => ripple.remove(), 550);
}

function showToast(msg) {
  const t = document.getElementById('toast');
  document.getElementById('toast-text').textContent = msg;
  t.classList.remove('opacity-0', '-translate-y-2');
  setTimeout(() => t.classList.add('opacity-0', '-translate-y-2'), 1800);
}

// ============================================================
// App State & localStorage Persistence
// ============================================================
const defaultState = {
  leetcodeSolved: 12,
  water: 5,
  cycleDay: 14,
  heatmap: Array.from({ length: 48 }, () => Math.floor(Math.random() * 4)),
  uploadedVisionImg: '',
  visionBoard: [
    { id: 1, title: 'SWE Internship', goalTab: 'grind', goalLabel: 'Grind', img: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=700&q=80' },
    { id: 2, title: 'Stronger Body', goalTab: 'wellness', goalLabel: 'Wellness', img: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=700&q=80' },
    { id: 3, title: 'Kyoto Autumn', goalTab: 'joy', goalLabel: 'Joy', img: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=700&q=80' },
    { id: 4, title: 'Slow Mornings', goalTab: 'wellness', goalLabel: 'Wellness', img: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=700&q=80' }
  ],
  lists: {
    college: [
      { id: 1, text: 'Prep Sem 4 OOPs notes', done: true },
      { id: 2, text: 'Update college resume', done: false }
    ],
    leetcode: [
      { id: 3, text: 'LC 1283 Smallest Divisor', done: false },
      { id: 4, text: 'LC 1011 Ship Packages', done: false }
    ],
    projects: [
      { id: 5, text: 'Pick flagship AI-ML repo', done: false },
      { id: 6, text: 'Push initial commit', done: false }
    ],
    gym: [
      { id: 7, text: '4:00 PM strength session', done: false },
      { id: 8, text: '10k steps walk', done: true }
    ],
    selfcare: [
      { id: 9, text: 'Skincare & SPF', done: true },
      { id: 10, text: 'Sleep by 11:30 PM', done: false }
    ],
    cyclecare: [
      { id: 17, text: 'Warm water bag / heating pad', done: false },
      { id: 18, text: 'Chamomile or ginger tea', done: false },
      { id: 19, text: 'Magnesium-rich dinner / dark chocolate', done: false }
    ],
    travel: [
      { id: 11, text: 'Weekend Lonavala trek', done: false },
      { id: 12, text: 'Plan Goa 2027 trip', done: false }
    ],
    movies: [
      { id: 13, text: 'Past Lives', done: false, status: 'progress' },
      { id: 14, text: 'Dune: Part Two', done: true, status: 'done' }
    ],
    books: [
      { id: 15, text: 'Atomic Habits', done: false, status: 'progress' },
      { id: 16, text: 'The Alchemist', done: false, status: 'want' }
    ]
  }
};

const state = JSON.parse(localStorage.getItem('aura_state_v1') || 'null') || defaultState;

function persistState() {
  try {
    localStorage.setItem('aura_state_v1', JSON.stringify(state));
  } catch (e) {}
}

const statusBadge = {
  want: { text: 'Want', cls: 'bg-white/10 text-zinc-300' },
  progress: { text: 'Active', cls: 'bg-amber-400/25 text-amber-200' },
  done: { text: 'Done', cls: 'bg-emerald-400/25 text-emerald-200' }
};

// ============================================================
// Rendering & Actions
// ============================================================
function renderHeatmap() {
  const box = document.getElementById('lc-heatmap');
  if (!box) return;
  const colors = ['bg-white/5', 'bg-violet-500/35', 'bg-violet-400/65', 'bg-cyan-300'];
  box.innerHTML = state.heatmap.map(level => `<div class="h-2.5 rounded-[3px] ${colors[level] || colors[0]} transition-all"></div>`).join('');
}

async function syncLeetCode(e) {
  createRipple(e);
  const user = document.getElementById('lc-username').value.trim();
  if (!user) { showToast('Enter a username'); return; }
  const status = document.getElementById('lc-status');
  status.textContent = 'Syncing @' + user + '...';
  playSound('tap');
  try {
    const res = await fetch(`https://leetcode-stats-api.herokuapp.com/${encodeURIComponent(user)}`);
    const data = await res.json();
    if (data && typeof data.totalSolved === 'number') {
      state.leetcodeSolved = data.totalSolved;
      document.getElementById('mini-lc').textContent = state.leetcodeSolved;
      document.getElementById('grind-lc-count').textContent = state.leetcodeSolved;
      status.textContent = `Synced @${user} • ${data.easySolved}E / ${data.mediumSolved}M / ${data.hardSolved}H`;
      persistState();
      playSound('chime');
      showToast('LeetCode synced!');
    } else {
      throw new Error('Not found');
    }
  } catch (err) {
    status.textContent = `Demo heatmap active for @${user} (API blocked)`;
    state.heatmap = Array.from({ length: 48 }, () => Math.floor(Math.random() * 4));
    renderHeatmap();
    showToast('Preview mode active');
  }
}

function renderList(cat) {
  const container = document.getElementById('list-' + cat);
  if (!container) return;
  const isMedia = (cat === 'movies' || cat === 'books');
  container.innerHTML = state.lists[cat].map(item => {
    const st = item.status || (item.done ? 'done' : 'want');
    const badge = statusBadge[st];
    return `
      <div class="w-full flex items-center justify-between gap-2 p-3 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/5 transition">
        <button onclick="toggleItem('${cat}', ${item.id}, event)" class="tactile flex items-center gap-2.5 min-w-0 flex-1 text-left">
          <span class="w-4 h-4 rounded-full border flex items-center justify-center shrink-0 transition ${item.done ? 'bg-white border-white text-black' : 'border-white/35'}">
            ${item.done ? '<svg class="w-2.5 h-2.5" fill="none" stroke="currentColor" stroke-width="3" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>' : ''}
          </span>
          <span class="text-xs sm:text-sm truncate ${item.done ? 'line-through text-zinc-500' : 'text-zinc-100'}">${item.text}</span>
        </button>
        <div class="flex items-center gap-1 shrink-0">
          ${isMedia ? `<button onclick="cycleMediaStatus('${cat}', ${item.id}, event)" class="tactile text-[10px] font-mono px-2 py-0.5 rounded-full shrink-0 ${badge.cls}">${badge.text}</button>` : ''}
          <button onclick="deleteItem('${cat}', ${item.id}, event)" class="tactile w-6 h-6 rounded-full text-zinc-500 hover:text-rose-300 hover:bg-rose-500/15 flex items-center justify-center text-xs" title="Delete">✕</button>
        </div>
      </div>
    `;
  }).join('');
}

function deleteItem(cat, id, e) {
  if (e) { e.stopPropagation(); createRipple(e); }
  state.lists[cat] = state.lists[cat].filter(i => i.id !== id);
  playSound('tap');
  renderList(cat);
  updateMetrics();
  showToast('Removed');
}

function cycleMediaStatus(cat, id, e) {
  e.stopPropagation();
  createRipple(e);
  const item = state.lists[cat].find(i => i.id === id);
  if (!item) return;
  const order = ['want', 'progress', 'done'];
  const next = order[(order.indexOf(item.status || 'want') + 1) % 3];
  item.status = next;
  item.done = (next === 'done');
  playSound(item.done ? 'chime' : 'pop');
  renderList(cat);
  updateMetrics();
}

function renderOverviewTasks() {
  const box = document.getElementById('overview-tasks');
  const featured = ['college', 'leetcode', 'gym', 'selfcare'].flatMap(cat =>
    state.lists[cat].slice(0, 1).map(item => ({ ...item, cat }))
  );
  box.innerHTML = featured.map(item => `
    <button onclick="toggleItem('${item.cat}', ${item.id}, event)" class="tactile w-full flex items-center justify-between p-3.5 rounded-2xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/5 text-left">
      <div class="flex items-center gap-3 min-w-0">
        <span class="w-4 h-4 rounded-full border flex items-center justify-center shrink-0 transition ${item.done ? 'bg-gradient-to-tr from-pink-400 to-purple-400 border-transparent text-black' : 'border-white/35'}">
          ${item.done ? '<svg class="w-2.5 h-2.5" fill="none" stroke="currentColor" stroke-width="3" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>' : ''}
        </span>
        <span class="text-sm truncate ${item.done ? 'line-through text-zinc-500' : 'text-zinc-100'}">${item.text}</span>
      </div>
      <span class="text-[10px] font-mono uppercase tracking-wider text-zinc-500">${item.cat}</span>
    </button>
  `).join('');
}

function renderVisionBoard() {
  const grid = document.getElementById('vision-grid');
  if (!grid) return;
  const rotations = [-4, 3, -2.5, 4, -1.5, 2.5];
  const offsets = ['mt-0', 'sm:mt-10', 'sm:mt-3', 'sm:mt-14', 'sm:mt-6', 'sm:mt-1'];
  const pinColors = ['from-emerald-300 to-emerald-600', 'from-pink-300 to-rose-600', 'from-sky-300 to-indigo-600', 'from-amber-200 to-amber-600'];
  grid.innerHTML = state.visionBoard.map((v, idx) => {
    const rot = rotations[idx % rotations.length];
    const off = offsets[idx % offsets.length];
    const pin = pinColors[idx % pinColors.length];
    return `
      <div onclick="switchTab('${v.goalTab}', event)" style="transform: rotate(${rot}deg);" class="vision-card tactile relative w-full sm:w-64 ${off} bg-white/95 text-zinc-900 rounded-sm p-2.5 pb-4 shadow-[0_18px_45px_rgba(0,0,0,0.6)] group">
        <div class="vision-pin absolute -top-2.5 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-gradient-to-br ${pin} z-20 border border-white/40"></div>
        <button onclick="deleteVisionItem(${v.id}, event)" class="tactile absolute top-1.5 right-1.5 z-30 w-6 h-6 rounded-full bg-black/65 hover:bg-rose-500 text-white text-[11px] flex items-center justify-center opacity-0 group-hover:opacity-100 transition" title="Delete vision">✕</button>
        <div class="relative h-44 overflow-hidden bg-zinc-200">
          <img src="${v.img}" alt="${v.title}" onerror="this.src='https://placehold.co/600x400/18181b/a1a1aa?text=Vision'" class="w-full h-full object-cover" />
          <span class="absolute bottom-2 left-2 px-2 py-0.5 rounded-sm bg-black/75 backdrop-blur-sm text-[9px] font-mono uppercase tracking-wider text-white">
            → ${v.goalLabel}
          </span>
        </div>
        <div class="pt-3 px-1 flex items-center justify-between gap-2">
          <h3 class="font-serif italic text-xl text-zinc-900 truncate">${v.title}</h3>
          <span class="text-[9px] font-mono text-zinc-500 shrink-0">2027</span>
        </div>
      </div>
    `;
  }).join('');
}

function deleteVisionItem(id, e) {
  if (e) { e.stopPropagation(); createRipple(e); }
  state.visionBoard = state.visionBoard.filter(v => v.id !== id);
  playSound('tap');
  renderVisionBoard();
  updateMetrics();
  showToast('Vision photo removed');
}

function toggleItem(cat, id, e) {
  if (e) createRipple(e);
  const item = state.lists[cat]?.find(i => i.id === id);
  if (!item) return;
  item.done = !item.done;
  if (cat === 'movies' || cat === 'books') {
    item.status = item.done ? 'done' : 'want';
  }
  playSound(item.done ? 'chime' : 'tap');
  renderList(cat);
  updateMetrics();
}

function incrementLeetCode(e) {
  if (e) createRipple(e);
  state.leetcodeSolved++;
  const el = document.getElementById('grind-lc-count');
  if (el) el.textContent = state.leetcodeSolved;
  const mini = document.getElementById('mini-lc');
  if (mini) mini.textContent = state.leetcodeSolved;
  persistState();
  playSound('pop');
  showToast('+1 LeetCode solved!');
}

function addWater(delta, e) {
  if (e) createRipple(e);
  state.water = Math.max(0, Math.min(8, state.water + delta));
  updateWaterGlass();
  persistState();
  playSound(delta > 0 ? 'pop' : 'tap');
  showToast(`Hydration: ${state.water}/8 glasses`);
}

function updateWaterGlass() {
  const wc = document.getElementById('water-count');
  const mw = document.getElementById('mini-water');
  const grp = document.getElementById('water-level-group');
  if (wc) wc.textContent = state.water;
  if (mw) mw.textContent = state.water;
  if (grp) {
    const y = 88 - (state.water / 8) * 78;
    grp.style.transform = `translateY(${y}px)`;
  }
}

function changeCycleDay(delta, e) {
  if (e) createRipple(e);
  state.cycleDay = Math.max(1, Math.min(28, state.cycleDay + delta));
  const dayEl = document.getElementById('cycle-day');
  const bar = document.getElementById('cycle-bar');
  const note = document.getElementById('cycle-phase-note');
  if (dayEl) dayEl.textContent = state.cycleDay;
  if (bar) bar.style.width = `${Math.round((state.cycleDay / 28) * 100)}%`;
  if (note) {
    if (state.cycleDay <= 5) note.textContent = 'Menstrual phase • Prioritize warmth, rest & gentle walks.';
    else if (state.cycleDay <= 13) note.textContent = 'Follicular phase • Rising energy, great for new projects.';
    else if (state.cycleDay <= 16) note.textContent = 'Ovulatory phase • Great day for strength PRs & deep coding.';
    else note.textContent = 'Luteal phase • Slow down slightly & focus on steady habits.';
  }
  persistState();
  playSound('tap');
}

function pulseOrb(e) {
  createRipple(e);
  playSound('chime');
  showToast('Inhale slowly… you are right on track ✨');
}

function updateMetrics() {
  let total = 0, done = 0;
  Object.values(state.lists).forEach(arr => {
    total += arr.length;
    done += arr.filter(i => i.done).length;
  });
  const pct = total ? Math.round((done / total) * 100) : 0;
  const pctEl = document.getElementById('overall-pct');
  const dailyEl = document.getElementById('daily-count');
  const visEl = document.getElementById('mini-vision');
  const lcEl = document.getElementById('mini-lc');
  const grindLcEl = document.getElementById('grind-lc-count');
  if (pctEl) pctEl.textContent = `${pct}%`;
  if (dailyEl) dailyEl.textContent = `${done}/${total} done`;
  if (visEl) visEl.textContent = state.visionBoard.length;
  if (lcEl) lcEl.textContent = state.leetcodeSolved;
  if (grindLcEl) grindLcEl.textContent = state.leetcodeSolved;
  renderOverviewTasks();
  persistState();
}

// ============================================================
// Period / Cycle Details
// ============================================================
const cycleState = {
  lastStart: '2026-10-17',
  symptoms: [
    { label: 'PMS', active: true },
    { label: 'Mild Cramps', active: true },
    { label: 'Fatigue', active: false },
    { label: 'Bloating', active: false },
    { label: 'Mood Swings', active: false },
    { label: 'Headache', active: false },
    { label: 'Lower Back Ache', active: false }
  ],
  breathStep: 0
};

function renderSymptoms() {
  const box = document.getElementById('symptom-pills');
  if (!box) return;
  box.innerHTML = cycleState.symptoms.map((s, idx) => `
    <button onclick="toggleSymptom(${idx}, event)" class="tactile px-3 py-1.5 rounded-full text-xs font-medium border transition ${
      s.active
        ? 'bg-pink-400/30 border-pink-300/60 text-pink-100 shadow-[0_0_12px_rgba(244,114,182,0.3)]'
        : 'bg-white/[0.04] border-white/10 text-zinc-400 hover:text-zinc-200'
    }">${s.label}</button>
  `).join('');
}

function toggleSymptom(idx, e) {
  createRipple(e);
  cycleState.symptoms[idx].active = !cycleState.symptoms[idx].active;
  playSound('tap');
  renderSymptoms();
}

function updatePainLevel(val) {
  const v = Number(val);
  const desc = v === 0 ? 'None' : v <= 3 ? 'Mild' : v <= 6 ? 'Moderate' : 'Strong';
  document.getElementById('pain-label').textContent = `${v} / 10 (${desc})`;
}

function updateCycleStatus() {
  const today = new Date();
  const last = new Date(cycleState.lastStart);
  const diffDays = Math.max(1, Math.round((today - last) / (1000 * 60 * 60 * 24)));
  const overdue = Math.max(0, diffDays - 28);
  const totalEl = document.getElementById('cycle-total-days');
  const lateEl = document.getElementById('cycle-late-badge');
  const miniEl = document.getElementById('mini-cycle');
  if (totalEl) totalEl.textContent = diffDays;
  if (lateEl) lateEl.textContent = overdue > 0 ? `${overdue} days past expected` : `Day ${diffDays} of cycle`;
  if (miniEl) miniEl.textContent = overdue > 0 ? `Late ${overdue}d` : `Day ${diffDays}`;
}

function logPeriodStartedToday(e) {
  createRipple(e);
  cycleState.lastStart = new Date().toISOString().split('T')[0];
  updateCycleStatus();
  playSound('chime');
  showToast('Logged Day 1 — take it easy today');
}

function toggleBreathingGuide(e) {
  createRipple(e);
  playSound('chime');
  showToast('Follow the glowing orb: Inhale 4s • Exhale 4s');
}

setInterval(() => {
  const phaseEl = document.getElementById('breath-phase');
  const timerEl = document.getElementById('breath-timer');
  if (!phaseEl || !timerEl) return;
  cycleState.breathStep = (cycleState.breathStep + 1) % 2;
  if (cycleState.breathStep === 0) {
    phaseEl.textContent = 'Inhale';
    timerEl.textContent = '4s • SOFTEN';
  } else {
    phaseEl.textContent = 'Exhale';
    timerEl.textContent = '4s • RELEASE';
  }
}, 4000);

// ============================================================
// Navigation & Modals
// ============================================================
function switchTab(tab, e) {
  if (e) createRipple(e);
  playSound('tap');
  ['overview', 'grind', 'wellness', 'cycle', 'joy', 'vision'].forEach(t => {
    const el = document.getElementById('view-' + t);
    if (el) el.classList.toggle('hidden', t !== tab);
  });
  document.querySelectorAll('.nav-btn').forEach(btn => {
    const active = btn.dataset.tab === tab;
    btn.className = active
      ? 'nav-btn tactile px-3 sm:px-4 py-2.5 rounded-full text-xs font-medium transition-all bg-white text-black shadow-lg'
      : 'nav-btn tactile px-3 sm:px-4 py-2.5 rounded-full text-xs font-medium transition-all text-zinc-300 hover:text-white';
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleMediaStatusField() {
  const cat = document.getElementById('new-category').value;
  document.getElementById('new-status').classList.toggle('hidden', cat !== 'movies' && cat !== 'books');
}

function openAddModal(e, preselectCat) {
  createRipple(e);
  playSound('pop');
  if (preselectCat) {
    document.getElementById('new-category').value = preselectCat;
  }
  const m = document.getElementById('add-modal');
  m.classList.remove('hidden');
  m.classList.add('flex');
  toggleMediaStatusField();
  setTimeout(() => document.getElementById('new-title').focus(), 100);
}

function closeAddModal() {
  const m = document.getElementById('add-modal');
  m.classList.add('hidden');
  m.classList.remove('flex');
}

function saveNewGoal(e) {
  createRipple(e);
  const title = document.getElementById('new-title').value.trim();
  const cat = document.getElementById('new-category').value;
  const status = document.getElementById('new-status').value;
  if (!title) return;
  state.lists[cat].unshift({ id: Date.now(), text: title, done: status === 'done', status });
  document.getElementById('new-title').value = '';
  renderList(cat);
  updateMetrics();
  playSound('chime');
  closeAddModal();
  showToast('Added to ' + cat);
}

function openVisionModal(e) {
  createRipple(e);
  playSound('pop');
  const m = document.getElementById('vision-modal');
  m.classList.remove('hidden');
  m.classList.add('flex');
}

function closeVisionModal() {
  const m = document.getElementById('vision-modal');
  m.classList.add('hidden');
  m.classList.remove('flex');
}

function handleVisionFile(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    state.uploadedVisionImg = ev.target.result;
    const lbl = document.getElementById('vis-file-name');
    lbl.textContent = 'Ready: ' + file.name;
    lbl.classList.remove('hidden');
  };
  reader.readAsDataURL(file);
}

function saveVisionItem(e) {
  createRipple(e);
  const title = document.getElementById('vis-title').value.trim() || '2027 Dream';
  const [goalTab, goalLabel] = document.getElementById('vis-goal').value.split('|');
  const url = document.getElementById('vis-url').value.trim();
  const img = state.uploadedVisionImg || url || 'https://placehold.co/600x400/18181b/f472b6?text=' + encodeURIComponent(title);
  state.visionBoard.unshift({ id: Date.now(), title, goalTab, goalLabel, img });
  state.uploadedVisionImg = '';
  document.getElementById('vis-title').value = '';
  document.getElementById('vis-url').value = '';
  document.getElementById('vis-file-name').classList.add('hidden');
  renderVisionBoard();
  updateMetrics();
  playSound('chime');
  closeVisionModal();
  showToast('Pinned to 2027 Vision Board ✨');
}

// Boot
window.addEventListener('DOMContentLoaded', () => {
  Object.keys(state.lists).forEach(renderList);
  renderHeatmap();
  renderVisionBoard();
  renderSymptoms();
  updateCycleStatus();
  updateWaterGlass();
  updateMetrics();
});
