const root = document.documentElement;
const head = document.getElementById('site-head');
const scene = document.getElementById('scene');
const field = document.getElementById('field');
const deck = document.getElementById('deck');
const plates = [...deck.querySelectorAll('.plate')].map(el => ({
  el,
  r: Number(el.dataset.r),
  c: Number(el.dataset.c),
  stack: Number(el.dataset.stack),
}));

const caps = [
  { el: document.getElementById('cap-1'), inStart: -1, inEnd: -1, outStart: 0.1, outEnd: 0.14 },
  { el: document.getElementById('cap-2'), inStart: 0.22, inEnd: 0.26, outStart: 0.42, outEnd: 0.46 },
  { el: document.getElementById('cap-3'), inStart: 0.62, inEnd: 0.66, outStart: 0.76, outEnd: 0.8 },
  { el: document.getElementById('cap-4'), inStart: 0.92, inEnd: 0.96, outStart: 2, outEnd: 2 },
];

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const darkScheme = matchMedia('(prefers-color-scheme: dark)');

function clamp(min, value, max) {
  return Math.max(min, Math.min(max, value));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function smoothstep(t) {
  const x = clamp(0, t, 1);
  return x * x * (3 - 2 * x);
}

/* Header scroll background */
function syncHeader() {
  head.classList.toggle('is-scrolled', window.scrollY >= 8);
}

/* 3D scroll scene state (zero layout reads inside rAF) */
let isLive = false;
let sceneTop = 0;
let sceneScroll = 1;
let stageW = 1280;
let stageH = 720;
let targetP = 0;
let currentP = 0;
let rafId = 0;
let lastTime = 0;
let sceneInView = true;

function canRunLive() {
  return !reducedMotion.matches && window.innerHeight >= 480;
}

function getKeys(w, h) {
  const narrow = w < 820;
  const k = narrow ? clamp(0.5, w / 820, 1) : 1;
  const gridPitch = 124;
  const gridFit = narrow ? Math.min(k, (w - 32) / (3 * gridPitch + 104)) : 1;

  const keys = narrow
    ? [
        {
          p: 0,
          field: { rx: 58, rz: -32, x: 0, y: 0.26 * h, z: 0, s: k, o: 1 },
          deck: { rx: 58, rz: -32, x: 0, y: 0.26 * h, z: 0, s: k, o: 1 },
          spread: 0,
          grid: 0,
        },
        {
          p: 0.24,
          field: { rx: 72, rz: -32, x: 0, y: 0.22 * h, z: -420 * k, s: k, o: 0.28 },
          deck: { rx: 58, rz: -38, x: 0, y: 0.22 * h, z: 0, s: 1.5 * k, o: 1 },
          spread: 1,
          grid: 0,
        },
        {
          p: 0.44,
          field: { rx: 72, rz: -32, x: 0, y: 0.22 * h, z: -420 * k, s: k, o: 0.18 },
          deck: { rx: 58, rz: -24, x: 0, y: 0.22 * h, z: 0, s: 1.5 * k, o: 1 },
          spread: 1,
          grid: 0,
        },
        {
          p: 0.66,
          field: { rx: 72, rz: -32, x: 0, y: 0.2 * h, z: -420 * k, s: k, o: 0 },
          deck: { rx: 0, rz: 0, x: 0, y: 0.2 * h, z: 0, s: gridFit, o: 1 },
          spread: 0,
          grid: 1,
        },
        {
          p: 0.78,
          field: { rx: 72, rz: -32, x: 0, y: 0.2 * h, z: -420 * k, s: k, o: 0 },
          deck: { rx: 0, rz: 0, x: 0, y: 0.2 * h, z: 0, s: gridFit, o: 1 },
          spread: 0,
          grid: 1,
        },
        {
          p: 1,
          field: { rx: 0, rz: 0, x: 0, y: 0, z: -160 * k, s: k, o: 1 },
          deck: { rx: 0, rz: 0, x: 0, y: 0, z: -160 * k, s: k, o: 1 },
          spread: 0,
          grid: 0,
        },
      ]
    : [
        {
          p: 0,
          field: { rx: 58, rz: -32, x: 0.16 * w, y: 0.16 * h, z: 0, s: 1, o: 1 },
          deck: { rx: 58, rz: -32, x: 0.16 * w, y: 0.16 * h, z: 0, s: 1, o: 1 },
          spread: 0,
          grid: 0,
        },
        {
          p: 0.24,
          field: { rx: 72, rz: -32, x: 0.16 * w, y: 0.42 * h, z: -420, s: 1, o: 0.28 },
          deck: { rx: 58, rz: -38, x: 0.18 * w, y: 0.1 * h, z: 0, s: 1.5, o: 1 },
          spread: 1,
          grid: 0,
        },
        {
          p: 0.44,
          field: { rx: 72, rz: -32, x: 0.16 * w, y: 0.42 * h, z: -420, s: 1, o: 0.18 },
          deck: { rx: 58, rz: -24, x: 0.18 * w, y: 0.1 * h, z: 0, s: 1.5, o: 1 },
          spread: 1,
          grid: 0,
        },
        {
          p: 0.66,
          field: { rx: 72, rz: -32, x: 0.16 * w, y: 0.42 * h, z: -420, s: 1, o: 0 },
          deck: { rx: 0, rz: 0, x: 0.18 * w, y: 0, z: 0, s: 1, o: 1 },
          spread: 0,
          grid: 1,
        },
        {
          p: 0.78,
          field: { rx: 72, rz: -32, x: 0.16 * w, y: 0.42 * h, z: -420, s: 1, o: 0 },
          deck: { rx: 0, rz: 0, x: 0.18 * w, y: 0, z: 0, s: 1, o: 1 },
          spread: 0,
          grid: 1,
        },
        {
          p: 1,
          field: { rx: 0, rz: 0, x: 0, y: 0, z: -160, s: 1, o: 1 },
          deck: { rx: 0, rz: 0, x: 0, y: 0, z: -160, s: 1, o: 1 },
          spread: 0,
          grid: 0,
        },
      ];

  return { keys, spreadStep: 24, gridPitch };
}

let sceneModel = getKeys(stageW, stageH);

function samplePose(a, b, t) {
  return {
    rx: lerp(a.rx, b.rx, t),
    rz: lerp(a.rz, b.rz, t),
    x: lerp(a.x, b.x, t),
    y: lerp(a.y, b.y, t),
    z: lerp(a.z, b.z, t),
    s: lerp(a.s, b.s, t),
    o: lerp(a.o, b.o, t),
  };
}

function writePose(el, pose) {
  el.style.transform = `translate3d(${pose.x.toFixed(2)}px, ${pose.y.toFixed(2)}px, ${pose.z.toFixed(2)}px) rotateX(${pose.rx.toFixed(2)}deg) rotateZ(${pose.rz.toFixed(2)}deg) scale(${pose.s.toFixed(4)})`;
  el.style.opacity = pose.o.toFixed(3);
}

function applyProgress(p) {
  const { keys, spreadStep, gridPitch } = sceneModel;
  let k0 = keys[0];
  let k1 = keys[keys.length - 1];

  for (let i = 0; i < keys.length - 1; i++) {
    if (p >= keys[i].p && p <= keys[i + 1].p) {
      k0 = keys[i];
      k1 = keys[i + 1];
      break;
    }
  }

  const span = k1.p - k0.p;
  const t = span > 0 ? smoothstep((p - k0.p) / span) : 1;

  writePose(field, samplePose(k0.field, k1.field, t));
  writePose(deck, samplePose(k0.deck, k1.deck, t));

  const spread = lerp(k0.spread, k1.spread, t);
  const gridMix = lerp(k0.grid, k1.grid, t);

  for (const plate of plates) {
    const stackZ = lerp(plate.stack * 0.2, (plate.stack - 7.5) * spreadStep, spread);
    const gx = (plate.c - 1.5) * gridPitch;
    const gy = (plate.r - 1.5) * gridPitch;
    const px = gx * gridMix;
    const py = gy * gridMix;
    const pz = lerp(stackZ, 0, gridMix);
    plate.el.style.transform = `translate3d(${px.toFixed(2)}px, ${py.toFixed(2)}px, ${pz.toFixed(2)}px)`;
    plate.el.style.zIndex = String(plate.stack);
  }

  for (const cap of caps) {
    let opacity = 1;
    let y = 0;

    if (p < cap.inStart) {
      opacity = 0;
      y = 12;
    } else if (cap.inEnd > cap.inStart && p < cap.inEnd) {
      const f = (p - cap.inStart) / (cap.inEnd - cap.inStart);
      opacity = f;
      y = (1 - f) * 12;
    } else if (p > cap.outEnd) {
      opacity = 0;
      y = -12;
    } else if (cap.outEnd > cap.outStart && p > cap.outStart) {
      const f = (p - cap.outStart) / (cap.outEnd - cap.outStart);
      opacity = 1 - f;
      y = -f * 12;
    }

    const visible = opacity > 0.001;
    cap.el.style.opacity = opacity.toFixed(3);
    cap.el.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`;
    cap.el.style.visibility = visible ? 'visible' : 'hidden';
    cap.el.style.pointerEvents = visible ? 'auto' : 'none';
  }
}

function clearInlineSceneStyles() {
  field.style.transform = '';
  field.style.opacity = '';
  deck.style.transform = '';
  deck.style.opacity = '';
  for (const plate of plates) {
    plate.el.style.transform = '';
    plate.el.style.zIndex = '';
  }
  for (const cap of caps) {
    cap.el.style.opacity = '';
    cap.el.style.transform = '';
    cap.el.style.visibility = '';
    cap.el.style.pointerEvents = '';
  }
}

function measureScene() {
  stageW = window.innerWidth;
  stageH = window.innerHeight;
  const rect = scene.getBoundingClientRect();
  sceneTop = rect.top + window.scrollY;
  sceneScroll = Math.max(1, scene.offsetHeight - stageH);
  sceneModel = getKeys(stageW, stageH);
  targetP = clamp(0, (window.scrollY - sceneTop) / sceneScroll, 1);
}

function tick(now) {
  const dt = lastTime ? Math.min(now - lastTime, 64) : 16.667;
  lastTime = now;
  const factor = 1 - Math.pow(1 - 0.14, dt / 16.667);
  currentP += (targetP - currentP) * factor;

  if (Math.abs(targetP - currentP) < 0.0004) {
    currentP = targetP;
    applyProgress(currentP);
    rafId = 0;
    lastTime = 0;
    return;
  }

  applyProgress(currentP);
  rafId = requestAnimationFrame(tick);
}

function requestTick() {
  if (!isLive || rafId) return;
  lastTime = 0;
  rafId = requestAnimationFrame(tick);
}

function syncMode(snap = false) {
  const nextLive = canRunLive();
  if (nextLive !== isLive) {
    isLive = nextLive;
    root.classList.toggle('live', isLive);
    if (!isLive) {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      scene.classList.remove('in-view');
      clearInlineSceneStyles();
      return;
    }
  }
  if (!isLive) return;

  measureScene();
  scene.classList.toggle('in-view', sceneInView);
  if (snap) {
    currentP = targetP;
    applyProgress(currentP);
  } else {
    requestTick();
  }
}

if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    entries => {
      sceneInView = entries.some(entry => entry.isIntersecting);
      if (isLive) {
        scene.classList.toggle('in-view', sceneInView);
      }
    },
    { threshold: 0 },
  );
  io.observe(scene);
}

window.addEventListener(
  'scroll',
  () => {
    syncHeader();
    if (!isLive) return;
    targetP = clamp(0, (window.scrollY - sceneTop) / sceneScroll, 1);
    requestTick();
  },
  { passive: true },
);

window.addEventListener('resize', () => {
  syncMode(false);
  syncTabOverflow();
});

reducedMotion.addEventListener('change', () => syncMode(true));

syncHeader();
syncMode(true);

/* =========================
   ASSET TABS (#assets)
   ========================= */

const tablistWrap = document.querySelector('.tablist-wrap');
const tablist = document.querySelector('.tablist');
const tabs = [...tablist.querySelectorAll('[role="tab"]')];
const tabIds = tabs.map(t => t.dataset.tab);
const panels = new Map(tabIds.map(id => [id, document.getElementById(`panel-${id}`)]));

function syncTabOverflow() {
  if (!tablist || !tablistWrap) return;
  tablistWrap.classList.toggle('has-overflow', tablist.scrollWidth > tablist.clientWidth + 2);
}

function selectTab(id, { focus = false, updateHash = false } = {}) {
  if (!panels.has(id)) return;
  for (const tab of tabs) {
    const active = tab.dataset.tab === id;
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
    panels.get(tab.dataset.tab).hidden = !active;
    if (active && focus) {
      tab.focus();
      tab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
  }
  if (updateHash) {
    history.replaceState(null, '', `#${id}`);
  }
}

for (const tab of tabs) {
  tab.addEventListener('click', () => {
    selectTab(tab.dataset.tab, { updateHash: true });
  });

  tab.addEventListener('keydown', e => {
    const idx = tabs.indexOf(tab);
    let next = -1;
    if (e.key === 'ArrowRight') next = (idx + 1) % tabs.length;
    else if (e.key === 'ArrowLeft') next = (idx - 1 + tabs.length) % tabs.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = tabs.length - 1;
    if (next === -1) return;
    e.preventDefault();
    selectTab(tabs[next].dataset.tab, { focus: true, updateHash: true });
  });
}

function syncTabFromHash() {
  const hash = location.hash.slice(1);
  if (panels.has(hash)) {
    selectTab(hash, { updateHash: false });
  }
}

window.addEventListener('hashchange', syncTabFromHash);
syncTabFromHash();
syncTabOverflow();

/* =========================
   TRY 24 ICONS
   ========================= */

const tryControls = document.getElementById('try-controls');
const tryGrid = document.getElementById('try-grid');
const tryError = document.getElementById('try-error');
const tryLive = document.getElementById('try-live');
const tryTiles = [...tryGrid.querySelectorAll('.try-tile')];

const styleState = { weight: 'line', corners: 'rounded', tone: 'normal' };
let stylesCache = null;
let stylesPromise = null;
const tileTimers = new WeakMap();

function getStyleKey() {
  return `${styleState.weight}-${styleState.corners}-${styleState.tone}`;
}

function showTryMessage(text, includeGalleryLink = false) {
  tryError.textContent = '';
  tryError.append(text);
  if (includeGalleryLink) {
    tryError.append(' ');
    const link = document.createElement('a');
    link.href = '/icons';
    link.textContent = 'Open the gallery';
    tryError.append(link, '.');
  }
  tryError.hidden = false;
  tryLive.textContent = includeGalleryLink ? `${text} Open the gallery.` : text;
}

function hideTryMessage() {
  tryError.hidden = true;
  tryError.textContent = '';
}

function toInlineDisplaySvg(svgText) {
  return svgText
    .replace(/\s+xmlns="[^"]*"/g, '')
    .replace(/\s+width="[^"]*"/g, '')
    .replace(/\s+height="[^"]*"/g, '')
    .replace('<svg', '<svg aria-hidden="true" focusable="false"');
}

function restoreRadios() {
  for (const [name, value] of Object.entries(styleState)) {
    const input = tryControls.querySelector(`input[name="${name}"][value="${value}"]`);
    if (input) input.checked = true;
  }
}

async function ensureStyles() {
  if (stylesCache) return stylesCache;
  if (!stylesPromise) {
    stylesPromise = fetch('/styles.json', { cache: 'default' })
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then(data => {
        stylesCache = data;
        return data;
      })
      .catch(err => {
        stylesPromise = null;
        throw err;
      });
  }
  return stylesPromise;
}

function renderTryIcons(styleKey) {
  for (const tile of tryTiles) {
    const name = tile.dataset.icon;
    const raw = stylesCache?.[name]?.[styleKey];
    if (!raw) continue;
    const holder = tile.querySelector('.try-ico');
    holder.innerHTML = toInlineDisplaySvg(raw);
  }
}

tryControls.addEventListener('change', async e => {
  const input = e.target;
  if (!(input instanceof HTMLInputElement) || input.type !== 'radio') return;
  const prev = { ...styleState };
  const next = { ...styleState, [input.name]: input.value };
  const nextKey = `${next.weight}-${next.corners}-${next.tone}`;

  try {
    await ensureStyles();
    hideTryMessage();
    styleState.weight = next.weight;
    styleState.corners = next.corners;
    styleState.tone = next.tone;
    renderTryIcons(nextKey);
  } catch {
    styleState.weight = prev.weight;
    styleState.corners = prev.corners;
    styleState.tone = prev.tone;
    restoreRadios();
    showTryMessage('Could not load the styles. Check your connection and try again.');
  }
});

function getRawSvgForTile(tile) {
  const name = tile.dataset.icon;
  const key = getStyleKey();
  if (stylesCache?.[name]?.[key]) {
    return stylesCache[name][key];
  }
  const svg = tile.querySelector('svg');
  if (!svg) return '';
  const clone = svg.cloneNode(true);
  clone.removeAttribute('aria-hidden');
  clone.removeAttribute('focusable');
  clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  clone.setAttribute('width', '24');
  clone.setAttribute('height', '24');
  return clone.outerHTML;
}

tryGrid.addEventListener('click', async e => {
  const tile = e.target.closest('.try-tile');
  if (!tile) return;
  const name = tile.dataset.icon;
  const svgText = getRawSvgForTile(tile);
  if (!svgText) return;

  try {
    if (!navigator.clipboard || !navigator.clipboard.writeText) {
      throw new Error('Clipboard unavailable');
    }
    await navigator.clipboard.writeText(svgText);
    hideTryMessage();
    const prevTimer = tileTimers.get(tile);
    if (prevTimer) clearTimeout(prevTimer);
    tile.classList.add('is-copied');
    tryLive.textContent = `Copied ${name.replaceAll('-', ' ')} SVG.`;
    const timer = setTimeout(() => {
      tile.classList.remove('is-copied');
      tileTimers.delete(tile);
    }, 1600);
    tileTimers.set(tile, timer);
  } catch {
    showTryMessage('Your browser blocked copying. Open the gallery to copy by hand.', true);
  }
});

/* =========================
   COPY, PASTE, COLOUR (#use)
   ========================= */

const saveDemo = document.getElementById('save-demo');
const swatches = document.getElementById('swatches');
const codeColor = document.getElementById('code-color');

let selectedDemoColor = 'ink';

function syncDemoColor() {
  if (selectedDemoColor === 'ink') {
    saveDemo.style.color = '';
    codeColor.textContent = darkScheme.matches ? '#ECEEEA' : '#1C1D20';
  } else {
    saveDemo.style.color = selectedDemoColor;
    codeColor.textContent = selectedDemoColor;
  }
}

swatches.addEventListener('change', e => {
  const input = e.target;
  if (!(input instanceof HTMLInputElement)) return;
  selectedDemoColor = input.value;
  syncDemoColor();
});

darkScheme.addEventListener('change', syncDemoColor);
syncDemoColor();
