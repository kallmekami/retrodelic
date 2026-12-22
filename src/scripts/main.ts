type SkillGroup = { cmd: string; out: string[] };
type PageName = 'home' | 'about' | 'skills' | 'work' | 'contact' | 'edu';

declare global {
  interface Window {
    skillData?: SkillGroup[];
  }
}

const skillData: SkillGroup[] = window.skillData ?? [];

/* ---------- audio ---------- */
let audioCtx: AudioContext | null = null;
function getAudio(): AudioContext {
  if (!audioCtx) {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') void audioCtx.resume();
  return audioCtx;
}
function beep(freq = 440, dur = 0.06, vol = 0.06, type: OscillatorType = 'square') {
  try {
    const ctx = getAudio();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.connect(g);
    g.connect(ctx.destination);
    o.type = type;
    o.frequency.value = freq;
    g.gain.setValueAtTime(vol, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
    o.start(ctx.currentTime);
    o.stop(ctx.currentTime + dur);
  } catch {
    /* ignore */
  }
}
function sClick() { beep(520, 0.05, 0.06, 'square'); }
function sNav() { beep(660, 0.04, 0.05, 'square'); setTimeout(() => beep(880, 0.04, 0.04, 'square'), 60); }
function sBack() { beep(440, 0.04, 0.05, 'square'); setTimeout(() => beep(330, 0.05, 0.04, 'square'), 60); }
function sEnter() { [220, 330, 440, 660, 880].forEach((f, i) => setTimeout(() => beep(f, 0.08, 0.06, 'square'), i * 70)); }
function sKonami() { [523, 659, 784, 1047, 1319].forEach((f, i) => setTimeout(() => beep(f, 0.12, 0.08, 'square'), i * 90)); }

/* ---------- loader ---------- */
const loader = document.getElementById('loader') as HTMLElement | null;
const loaderFill = document.getElementById('loader-fill') as HTMLElement | null;
const loaderPct = document.getElementById('loader-pct') as HTMLElement | null;
const loaderText = document.getElementById('loader-text') as HTMLElement | null;
const loaderLabels = ['LOADING', 'BOOTING', 'READING DISK', 'SYNCING', 'DECRYPTING'];

function showLoader(done: () => void) {
  if (!loader || !loaderFill || !loaderPct || !loaderText) { done(); return; }
  loaderText.textContent = loaderLabels[Math.floor(Math.random() * loaderLabels.length)];
  loaderFill.style.width = '0%';
  loaderPct.textContent = '0%';
  loader.classList.add('show');

  let pct = 0;
  const steps = [8, 14, 10, 18, 12, 16, 10, 12];
  let i = 0;
  const tick = () => {
    pct = i < steps.length ? Math.min(100, pct + steps[i++]) : 100;
    loaderFill.style.width = pct + '%';
    loaderPct.textContent = pct + '%';
    beep(220 + pct * 3, 0.02, 0.025, 'square');
    if (pct < 100) {
      setTimeout(tick, 35 + Math.random() * 35);
    } else {
      setTimeout(() => { loader.classList.remove('show'); done(); }, 120);
    }
  };
  setTimeout(tick, 40);
}

/* ---------- navigation ---------- */
const landing = document.getElementById('landing') as HTMLElement | null;
const home = document.getElementById('home') as HTMLElement | null;
const pages = Array.from(document.querySelectorAll<HTMLElement>('.page'));
const content = document.getElementById('awge-content') as HTMLElement | null;

function hideAll() {
  if (landing) landing.style.display = 'none';
  if (home) home.style.display = 'none';
  pages.forEach((p) => p.classList.remove('active'));
}

function showPage(name: PageName) {
  const goingHome = name === 'home';
  if (goingHome) sBack(); else sNav();

  showLoader(() => {
    hideAll();
    if (goingHome) {
      if (home) home.style.display = 'block';
    } else {
      const page = document.getElementById(`page-${name}`);
      if (page) page.classList.add('active');
      if (name === 'skills') runTerminal();
    }
    if (content) content.scrollTop = 0;
  });
}

/* ---------- landing enter ---------- */
let entered = false;
function enterSite() {
  if (entered) return;
  entered = true;
  sEnter();
  showLoader(() => {
    hideAll();
    if (home) home.style.display = 'block';
    if (content) content.scrollTop = 0;
  });
}

const enterBtn = document.getElementById('enter-btn');
if (enterBtn) enterBtn.addEventListener('click', enterSite);
if (landing) {
  landing.addEventListener('click', (e) => {
    // allow clicking anywhere on landing to enter (but don't double-trigger button)
    if ((e.target as HTMLElement).closest('#enter-btn')) return;
    enterSite();
  });
}

/* ---------- wire nav buttons ---------- */
document.querySelectorAll<HTMLElement>('[data-page]').forEach((el) => {
  el.addEventListener('click', (e) => {
    const page = el.dataset.page as PageName | undefined;
    if (!page) return;
    // allow normal link behavior for anchors without data-page navigation intent? anchors have href.
    if (el.tagName === 'A' && !el.dataset.page) return;
    e.preventDefault();
    sClick();
    // small delay so click sound is distinct from nav sound
    setTimeout(() => showPage(page), 0);
  });
  // keyboard support for the brand
  el.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const page = el.dataset.page as PageName | undefined;
      if (!page) return;
      e.preventDefault();
      showPage(page);
    }
  });
});

/* ---------- terminal typing ---------- */
let termRunId = 0;
function runTerminal() {
  const out = document.getElementById('term-output');
  if (!out) return;
  const runId = ++termRunId;
  out.innerHTML = '';
  let delay = 0;

  const addLine = (html: string, cls = '') => {
    const div = document.createElement('div');
    div.className = `tline ${cls}`.trim();
    div.innerHTML = html;
    out.appendChild(div);
    return div;
  };

  skillData.forEach((group) => {
    const cmdLine = addLine(`<span class="p">kamiops@devbox:~$ </span><span class="cmd"></span>`);
    const cmdSpan = cmdLine.querySelector('.cmd') as HTMLElement | null;
    const text = group.cmd;
    const start = delay;
    if (cmdSpan) {
      text.split('').forEach((ch, i) => {
        setTimeout(() => {
          if (runId !== termRunId) return;
          cmdSpan.textContent += ch;
          if (i % 2 === 0) beep(320 + Math.random() * 120, 0.015, 0.02, 'square');
        }, start + i * 28);
      });
    }
    delay = start + text.length * 28 + 120;

    group.out.forEach((line, j) => {
      setTimeout(() => {
        if (runId !== termRunId) return;
        addLine(`<span class="out">  ${escapeHtml(line)}</span>`);
        beep(180 + j * 20, 0.02, 0.02, 'sine');
        if (content) content.scrollTop = content.scrollHeight;
      }, delay + j * 55);
    });
    delay += group.out.length * 55 + 180;

    setTimeout(() => {
      if (runId !== termRunId) return;
      addLine('&nbsp;');
    }, delay - 100);
  });

  setTimeout(() => {
    if (runId !== termRunId) return;
    addLine(`<span class="p">kamiops@devbox:~$ </span><span class="cursor"></span>`);
  }, delay + 80);
}

function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/* ---------- konami ---------- */
const konami = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
let kIdx = 0;
document.addEventListener('keydown', (e) => {
  const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
  const expected = konami[kIdx];
  if (key === expected) {
    kIdx++;
    if (kIdx === konami.length) {
      kIdx = 0;
      sKonami();
      document.body.classList.toggle('konami');
      flashKonami();
    }
  } else {
    kIdx = key === konami[0] ? 1 : 0;
  }
});

function flashKonami() {
  const el = document.createElement('div');
  el.style.cssText = 'position:fixed;inset:0;z-index:2000;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.85);color:#7dff7a;font-family:"Press Start 2P",monospace;font-size:clamp(14px,3vw,28px);text-align:center;line-height:2;padding:20px;';
  el.innerHTML = 'KONAMI CODE<br><span style="color:#f2e85c">ACCESS GRANTED</span><br><span style="font-size:.6em;color:#aaa">SYSADMIN MODE</span>';
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 1600);
}

export {};
