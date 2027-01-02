const DATA_BASE = '/icons/d/DATA_HASH';

const WEIGHTS = [['thin', 'Thin'], ['line', 'Line'], ['bold', 'Bold'], ['solid', 'Solid']];
const COMBOS = [['rounded', 'normal'], ['rounded', 'duo'], ['sharp', 'normal'], ['sharp', 'duo']];
const STYLES = WEIGHTS.flatMap(([w]) => COMBOS.map(([c, t]) => `${w}-${c}-${t}`));
const DEFAULT_STYLE = 'line-rounded-normal';
const MAX_CONCURRENT = 4;
const MAX_FILLED_SECTIONS = 12;
const ACCENT_TOKEN = /#ab12cd/gi;

const root = document.documentElement;
const head = document.getElementById('site-head');
const themeBtn = document.getElementById('theme-toggle');
const darkScheme = matchMedia('(prefers-color-scheme: dark)');
const isDesktop = matchMedia('(min-width: 1180px)');
const isTabletOrUp = matchMedia('(min-width: 820px)');
const isWideGrid = matchMedia('(min-width: 1440px)');

const $ = id => document.getElementById(id);
const qInput = $('q');
const panelMain = $('panel-main');
const sideCats = $('side-cats');
const catPills = $('cat-pills');
const gallery = $('gallery');
const tableWrap = $('table-wrap');
const tableBody = $('table-body');
const emptyEl = $('empty');
const emptyMsg = $('empty-msg');
const emptySuggest = $('empty-suggest');
const emptyClear = $('empty-clear');
const emptyShowAll = $('empty-show-all');
const emptyOtherTab = $('empty-other-tab');
const dataError = $('data-error');
const dataRetry = $('data-retry');
const liveEl = $('live');
const detail = $('detail');
const dName = $('d-name');
const dCat = $('d-cat');
const dBrand = $('d-brand');
const dBrandNote = $('d-brand-note');
const dClose = $('d-close');
const dPreview = $('d-preview');
const dStyles = $('d-styles');
const dColor = $('d-color');
const dMainColor = $('d-main-color');
const dAccentCustom = $('d-accent-custom');
const dAccentColor = $('d-accent-color');
const dSize = $('d-size');
const dRefused = $('d-refused');
const dRefusedArea = dRefused.querySelector('textarea');
const dKeys = $('d-keys');
const dCopy = $('d-copy');
const dLink = $('d-link');
const dLive = $('d-live');

/* Theme & header */
const isDarkActive = () => root.dataset.theme === 'dark' || (root.dataset.theme !== 'light' && darkScheme.matches);
const syncThemeBtn = () => themeBtn && themeBtn.setAttribute('aria-pressed', String(isDarkActive()));
if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    const next = isDarkActive() ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch {}
    syncThemeBtn();
  });
}
darkScheme.addEventListener('change', syncThemeBtn);
syncThemeBtn();

const syncHeader = () => head && head.classList.toggle('is-scrolled', window.scrollY >= 8);
window.addEventListener('scroll', syncHeader, { passive: true });
syncHeader();

/* Segmented pill thumb */
const segGroups = [...document.querySelectorAll('.seg .opts')].map(opts => {
  const thumb = opts.querySelector('.seg-thumb');
  if (!thumb) return null;
  opts.classList.add('has-thumb');
  return { opts, thumb };
}).filter(Boolean);

function syncSegThumbs(snap = false) {
  for (const { opts, thumb } of segGroups) {
    const checked = opts.querySelector('input:checked');
    const label = checked ? checked.closest('label') : null;
    if (!label || !label.offsetWidth) continue;
    if (snap) thumb.style.transition = 'none';
    thumb.style.width = `${label.offsetWidth}px`;
    thumb.style.transform = `translate3d(${label.offsetLeft}px, 0, 0)`;
    if (snap) { thumb.getBoundingClientRect(); thumb.style.transition = ''; }
  }
}

/* Helpers */
let picSeq = 0;
const uniqueMasks = svg => svg.replace(/(id="|url\(#)([^")]+)/g, (_, p, id) => `${p}${id}.${++picSeq}`);
const slugify = cat => cat.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const tabOfKind = kind => (kind === 'general' ? 'icons' : 'brands');
const styleKey = () => `${S.weight}-${S.corners}-${S.tone}`;
const styleIdx = () => STYLES.indexOf(styleKey());
const clampSize = v => Math.min(512, Math.max(8, Number.parseInt(v, 10) || 24));
const accentVal = () => (S.accent === 'custom' ? dAccentColor.value : S.accent) || '';
const mainVal = () => (S.color === 'custom' ? dMainColor.value : '');
const wordsOf = slug => slug.replaceAll('-', ' ');

function formatSvg(raw, size, mainColor, accentColor) {
  let out = raw
    .replace(/\swidth="[^"]*"/, ` width="${size}"`)
    .replace(/\sheight="[^"]*"/, ` height="${size}"`);
  if (mainColor) out = out.replaceAll('currentColor', mainColor);
  if (accentColor) out = out.replace(ACCENT_TOKEN, accentColor);
  return out;
}

function lev(a, b) {
  if (a === b) return 0;
  const la = a.length, lb = b.length;
  if (!la) return lb;
  if (!lb) return la;
  let prev = Array.from({ length: lb + 1 }, (_, i) => i);
  const curr = new Array(lb + 1);
  for (let i = 1; i <= la; i++) {
    curr[0] = i;
    const ca = a.charCodeAt(i - 1);
    for (let j = 1; j <= lb; j++) {
      const cost = ca === b.charCodeAt(j - 1) ? 0 : 1;
      curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
    }
    for (let j = 0; j <= lb; j++) prev[j] = curr[j];
  }
  return prev[lb];
}

/* State */
const S = {
  tab: 'icons',
  view: 'grid',
  filter: 'all',
  q: '',
  weight: 'line',
  corners: 'rounded',
  tone: 'normal',
  color: 'auto',
  accent: '',
  icon: null,
};

let cats = []; // [{ name, slug, kind, tab, items: [{ name, keys, hay, cat, kind, tab }] }]
let byName = new Map();
let indexLoaded = false;
let indexPromise = null;
const catStyleCache = new Map();
const oneCache = new Map();
const oneInflight = new Map();

/* URL state */
function applyUrlParams() {
  const p = new URLSearchParams(location.search);
  const tab = p.get('tab');
  if (tab === 'brands' || tab === 'icons') S.tab = tab;
  if (p.get('view') === 'table' && isTabletOrUp.matches) S.view = 'table';
  const q = p.get('q');
  if (q) { qInput.value = q; S.q = q.trim().toLowerCase(); }
  const st = p.get('style');
  if (st && STYLES.includes(st)) {
    const [w, c, t] = st.split('-');
    S.weight = w; S.corners = c; S.tone = t;
  }
  const ic = p.get('icon');
  if (ic) S.icon = ic;
}

function syncUrl() {
  const p = new URLSearchParams();
  if (S.tab !== 'icons') p.set('tab', S.tab);
  if (S.q) p.set('q', qInput.value.trim());
  if (S.icon) p.set('icon', S.icon);
  const st = styleKey();
  if (st !== DEFAULT_STYLE) p.set('style', st);
  if (S.view !== 'grid') p.set('view', S.view);
  const qs = p.toString();
  history.replaceState(null, '', qs ? `${location.pathname}?${qs}` : location.pathname);
}

function syncRadios() {
  for (const [name, val] of [['weight', S.weight], ['corners', S.corners], ['tone', S.tone], ['view', S.view]]) {
    const el = document.querySelector(`input[name="${name}"][value="${val}"]`);
    if (el) el.checked = true;
  }
  syncSegThumbs(true);
}

/* Pre-rendered first section bootstrap */
const preSec = gallery.querySelector('.cat-sec');
if (preSec) {
  preSec.dataset.filled = '1';
  preSec.dataset.filledStyle = DEFAULT_STYLE;
}

/* Concurrency-4 loader queue (nearest to viewport centre first) */
let styleEpoch = 0;
let activeLoads = 0;
const loadQueue = [];
const activeControllers = new Map();
const nearSet = new Set();

function distToViewport(el) {
  const r = el.getBoundingClientRect();
  const mid = (r.top + r.bottom) * 0.5;
  return Math.abs(mid - window.innerHeight * 0.5);
}

function cancelStyleLoads() {
  styleEpoch++;
  loadQueue.length = 0;
  for (const ctrl of activeControllers.values()) ctrl.abort();
  activeControllers.clear();
  activeLoads = 0;
}

function enqueueSection(sec) {
  const slug = sec.dataset.slug;
  if (!slug) return;
  const st = styleKey();
  if (sec.dataset.filledStyle === st) return;
  if (loadQueue.some(j => j.sec === sec && j.style === st)) return;
  if (activeControllers.has(sec)) return;
  loadQueue.push({ sec, slug, style: st, epoch: styleEpoch });
  pumpQueue();
}

function pumpQueue() {
  while (activeLoads < MAX_CONCURRENT && loadQueue.length) {
    loadQueue.sort((a, b) => distToViewport(a.sec) - distToViewport(b.sec));
    const job = loadQueue.shift();
    if (job.epoch !== styleEpoch || !job.sec.isConnected) continue;
    runSectionLoad(job);
  }
}

function setSectionError(sec, show) {
  let err = sec.querySelector('.sec-error');
  if (!show) { if (err) err.remove(); return; }
  if (err) return;
  err = document.createElement('div');
  err.className = 'sec-error';
  const msg = document.createElement('span');
  msg.textContent = 'Could not load.';
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'btn';
  btn.textContent = 'Try again';
  btn.addEventListener('click', () => {
    setSectionError(sec, false);
    delete sec.dataset.filledStyle;
    enqueueSection(sec);
  });
  err.append(msg, btn);
  sec.insertBefore(err, sec.querySelector('.icon-grid'));
}

function applySvgsToSection(sec, svgs, st) {
  const grid = sec.querySelector('.icon-grid');
  if (!grid) return;
  const tiles = grid.children;
  for (let i = 0; i < tiles.length; i++) {
    const t = tiles[i];
    const idx = Number(t.dataset.ci);
    const svg = svgs[idx];
    const art = t.querySelector('.ic-art');
    if (art && svg) art.innerHTML = uniqueMasks(svg);
  }
  sec.dataset.filledStyle = st;
  sec.dataset.filled = '1';
  setSectionError(sec, false);
  trimFarSections();
}

function runSectionLoad(job) {
  const { sec, slug, style, epoch } = job;
  const key = `${style}/${slug}`;
  if (catStyleCache.has(key)) {
    applySvgsToSection(sec, catStyleCache.get(key), style);
    return;
  }
  const ctrl = new AbortController();
  activeControllers.set(sec, ctrl);
  activeLoads++;
  fetch(`${DATA_BASE}/${style}/${slug}.json`, { signal: ctrl.signal, credentials: 'same-origin' })
    .then(res => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    })
    .then(svgs => {
      catStyleCache.set(key, svgs);
      if (epoch === styleEpoch && sec.isConnected && sec.dataset.built === '1') {
        applySvgsToSection(sec, svgs, style);
      }
    })
    .catch(err => {
      if (err && err.name === 'AbortError') return;
      if (epoch === styleEpoch && sec.isConnected) setSectionError(sec, true);
    })
    .finally(() => {
      activeControllers.delete(sec);
      activeLoads--;
      pumpQueue();
    });
}

function trimFarSections() {
  const filled = [...gallery.querySelectorAll('.cat-sec[data-filled="1"]')];
  if (filled.length <= MAX_FILLED_SECTIONS) return;
  const candidates = filled
    .filter(s => !nearSet.has(s) && !s.contains(document.activeElement))
    .sort((a, b) => distToViewport(b) - distToViewport(a));
  let excess = filled.length - MAX_FILLED_SECTIONS;
  for (const sec of candidates) {
    if (excess <= 0) break;
    emptySection(sec);
    excess--;
  }
}

/* Reserved height & section DOM */
function gridMetrics() {
  const width = gallery.clientWidth || 720;
  const minTile = isWideGrid.matches ? 128 : 104;
  const tileH = isWideGrid.matches ? 116 : 100;
  const gap = 8;
  const cols = Math.max(1, Math.floor((width + gap) / (minTile + gap)));
  return { cols, tileH, gap };
}

function reserveSectionHeight(sec, count) {
  const { cols, tileH, gap } = gridMetrics();
  const rows = Math.ceil(count / cols);
  const h = 36 + rows * tileH + Math.max(0, rows - 1) * gap + 32;
  sec.style.minHeight = `${h}px`;
  sec.style.containIntrinsicSize = `auto ${h}px`;
}

function buildSectionTiles(sec) {
  if (sec.dataset.built === '1') return;
  const grid = sec.querySelector('.icon-grid');
  if (!grid) return;
  const items = sec._items || [];
  const frag = document.createDocumentFragment();
  for (const entry of items) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'icon-tile';
    btn.dataset.name = entry.item.name;
    btn.dataset.ci = String(entry.ci);
    btn.tabIndex = -1;
    btn.setAttribute('aria-pressed', String(entry.item.name === S.icon));
    btn.setAttribute('aria-label', entry.item.kind === 'brand' ? `${entry.item.name}, brand` : entry.item.name);
    const art = document.createElement('span');
    art.className = 'ic-art';
    art.setAttribute('aria-hidden', 'true');
    const nm = document.createElement('span');
    nm.className = 'ic-name';
    nm.title = entry.item.name;
    nm.textContent = entry.item.name;
    btn.append(art, nm);
    frag.append(btn);
  }
  grid.textContent = '';
  grid.append(frag);
  sec.dataset.built = '1';
}

function emptySection(sec) {
  if (sec.contains(document.activeElement)) return;
  const grid = sec.querySelector('.icon-grid');
  if (grid) grid.textContent = '';
  delete sec.dataset.built;
  delete sec.dataset.filled;
  delete sec.dataset.filledStyle;
  setSectionError(sec, false);
}

const secObserver = new IntersectionObserver(entries => {
  for (const e of entries) {
    const sec = e.target;
    if (e.isIntersecting) {
      nearSet.add(sec);
      buildSectionTiles(sec);
      enqueueSection(sec);
    } else {
      nearSet.delete(sec);
    }
  }
}, { rootMargin: '800px 0px' });

/* Categories nav & pill strip */
function visibleCats() {
  return cats.filter(c => c.tab === S.tab);
}

function countMatchesInCat(cat) {
  if (!S.q) return cat.items.length;
  let n = 0;
  for (const it of cat.items) if (it.hay.includes(S.q)) n++;
  return n;
}

function renderCatNavs() {
  const inTab = visibleCats();
  let tabTotal = 0;
  let otherTotal = 0;
  const counts = new Map();
  for (const c of cats) {
    const n = countMatchesInCat(c);
    counts.set(c.slug, n);
    if (c.tab === S.tab) tabTotal += n;
    else otherTotal += n;
  }

  $('count-icons').textContent = String(S.tab === 'icons' ? tabTotal : otherTotal);
  $('count-brands').textContent = String(S.tab === 'brands' ? tabTotal : otherTotal);

  for (const t of document.querySelectorAll('[role="tab"]')) {
    const on = t.dataset.tab === S.tab;
    t.setAttribute('aria-selected', String(on));
    t.tabIndex = on ? 0 : -1;
    if (on) panelMain.setAttribute('aria-labelledby', t.id);
  }

  const sideFrag = document.createDocumentFragment();
  const pillFrag = document.createDocumentFragment();
  const addItem = (filterKey, label, count) => {
    const sb = document.createElement('button');
    sb.type = 'button';
    sb.className = count ? 'cat-btn' : 'cat-btn is-empty';
    sb.dataset.filter = filterKey;
    sb.setAttribute('aria-pressed', String(S.filter === filterKey));
    const sn = document.createElement('span');
    sn.className = 'cat-name';
    sn.textContent = label;
    const sc = document.createElement('span');
    sc.className = 'cat-count';
    sc.textContent = String(count);
    sb.append(sn, sc);
    sideFrag.append(sb);

    const pb = document.createElement('button');
    pb.type = 'button';
    pb.className = 'cat-pill';
    pb.dataset.filter = filterKey;
    pb.setAttribute('aria-pressed', String(S.filter === filterKey));
    const pn = document.createElement('span');
    pn.textContent = label;
    const pc = document.createElement('span');
    pc.className = 'cat-count';
    pc.textContent = String(count);
    pb.append(pn, pc);
    pillFrag.append(pb);
  };

  addItem('all', 'All', tabTotal);
  for (const c of inTab) addItem(c.slug, c.name, counts.get(c.slug) || 0);
  sideCats.textContent = '';
  sideCats.append(sideFrag);
  catPills.textContent = '';
  catPills.append(pillFrag);

  return { tabTotal, otherTotal };
}

/* Gallery rendering */
function getMatchingByCat() {
  const out = [];
  for (const c of visibleCats()) {
    if (S.filter !== 'all' && c.slug !== S.filter) continue;
    const items = [];
    for (let i = 0; i < c.items.length; i++) {
      const it = c.items[i];
      if (!S.q || it.hay.includes(S.q)) items.push({ item: it, ci: i });
    }
    if (items.length) out.push({ cat: c, items });
  }
  return out;
}

function roveFirst() {
  for (const t of gallery.querySelectorAll('.icon-tile[tabindex="0"]')) t.tabIndex = -1;
  const target = (S.icon && gallery.querySelector(`.icon-tile[data-name="${CSS.escape(S.icon)}"]`))
    || gallery.querySelector('.icon-tile');
  if (target) target.tabIndex = 0;
}

function renderGallery(matched) {
  secObserver.disconnect();
  nearSet.clear();
  cancelStyleLoads();

  const existing = gallery.querySelector('.cat-sec');
  const canKeepPre = existing
    && existing.dataset.filled === '1'
    && existing.dataset.filledStyle === styleKey()
    && !S.q
    && S.tab === 'icons'
    && S.filter === 'all'
    && matched.length > 0
    && existing.dataset.slug === matched[0].cat.slug;

  const frag = document.createDocumentFragment();
  let keptEl = null;

  matched.forEach(({ cat, items }, idx) => {
    if (idx === 0 && canKeepPre) {
      existing._items = items;
      existing.dataset.built = '1';
      reserveSectionHeight(existing, items.length);
      keptEl = existing;
      return;
    }
    const sec = document.createElement('section');
    sec.className = 'cat-sec';
    sec.dataset.slug = cat.slug;
    sec.dataset.cat = cat.name;
    sec._items = items;
    const headEl = document.createElement('div');
    headEl.className = 'cat-head';
    const h2 = document.createElement('h2');
    h2.textContent = cat.name;
    const cnt = document.createElement('span');
    cnt.textContent = String(items.length);
    headEl.append(h2, cnt);
    const grid = document.createElement('div');
    grid.className = 'icon-grid';
    sec.append(headEl, grid);
    reserveSectionHeight(sec, items.length);
    frag.append(sec);
  });

  if (keptEl) {
    while (keptEl.nextSibling) keptEl.nextSibling.remove();
    gallery.append(frag);
  } else {
    gallery.textContent = '';
    gallery.append(frag);
  }

  for (const sec of gallery.querySelectorAll('.cat-sec')) {
    secObserver.observe(sec);
  }
  roveFirst();
}

/* Table view (virtual rows filled only near window) */
let tableColsBuilt = false;
const rowInflight = new Map();
let activeRowLoads = 0;
const rowQueue = [];

function buildTableHead() {
  if (tableColsBuilt) return;
  tableColsBuilt = true;
  const cols = $('table-cols');
  const colFrag = document.createDocumentFragment();
  const cName = document.createElement('col');
  cName.className = 't-name';
  colFrag.append(cName);
  for (let i = 0; i < STYLES.length; i++) {
    const col = document.createElement('col');
    col.className = 't-cell';
    colFrag.append(col);
  }
  cols.append(colFrag);

  const thead = $('table-head');
  const r1 = document.createElement('tr');
  const thName = document.createElement('th');
  thName.className = 't-sticky-name';
  thName.rowSpan = 3;
  thName.scope = 'col';
  thName.textContent = 'Icon';
  r1.append(thName);
  for (const [, label] of WEIGHTS) {
    const th = document.createElement('th');
    th.colSpan = 4;
    th.scope = 'colgroup';
    th.textContent = label;
    r1.append(th);
  }
  const r2 = document.createElement('tr');
  const r3 = document.createElement('tr');
  for (let w = 0; w < 4; w++) {
    for (const co of ['Rounded', 'Sharp']) {
      const th = document.createElement('th');
      th.colSpan = 2;
      th.scope = 'colgroup';
      th.textContent = co;
      r2.append(th);
    }
    for (const t of ['Normal', 'Duo', 'Normal', 'Duo']) {
      const th = document.createElement('th');
      th.scope = 'col';
      th.textContent = t;
      r3.append(th);
    }
  }
  thead.append(r1, r2, r3);
}

function fetchOneIcon(name) {
  if (oneCache.has(name)) return Promise.resolve(oneCache.get(name));
  if (oneInflight.has(name)) return oneInflight.get(name);
  const p = fetch(`${DATA_BASE}/one/${name}.json`, { credentials: 'same-origin' })
    .then(res => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    })
    .then(data => {
      oneCache.set(name, data);
      return data;
    })
    .finally(() => oneInflight.delete(name));
  oneInflight.set(name, p);
  return p;
}

function blankTableRow(tr) {
  const name = tr.dataset.name;
  tr.textContent = '';
  const th = document.createElement('th');
  th.scope = 'row';
  th.textContent = name;
  const td = document.createElement('td');
  td.colSpan = STYLES.length;
  tr.append(th, td);
  delete tr.dataset.filled;
}

function fillTableRow(tr, data) {
  const name = tr.dataset.name;
  const frag = document.createDocumentFragment();
  const th = document.createElement('th');
  th.scope = 'row';
  th.textContent = name;
  frag.append(th);
  const list = accentVal() ? data.accent : data.plain;
  const acc = accentVal();
  const main = mainVal();
  for (let i = 0; i < STYLES.length; i++) {
    const td = document.createElement('td');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.dataset.si = String(i);
    btn.setAttribute('aria-label', `${name}, ${wordsOf(STYLES[i])}`);
    btn.title = wordsOf(STYLES[i]);
    btn.setAttribute('aria-expanded', String(S.icon === name && styleIdx() === i && detail.open));
    btn.innerHTML = uniqueMasks(formatSvg(list[i], 24, main, acc));
    td.append(btn);
    frag.append(td);
  }
  tr.textContent = '';
  tr.append(frag);
  tr.dataset.filled = '1';
}

function pumpRowQueue() {
  while (activeRowLoads < MAX_CONCURRENT && rowQueue.length) {
    const tr = rowQueue.shift();
    if (!tr.isConnected || tr.dataset.filled === '1' || rowInflight.has(tr)) continue;
    const name = tr.dataset.name;
    rowInflight.set(tr, true);
    activeRowLoads++;
    fetchOneIcon(name)
      .then(data => { if (tr.isConnected) fillTableRow(tr, data); })
      .catch(() => {})
      .finally(() => {
        rowInflight.delete(tr);
        activeRowLoads--;
        pumpRowQueue();
      });
  }
}

const rowObserver = new IntersectionObserver(entries => {
  for (const e of entries) {
    const tr = e.target;
    if (e.isIntersecting) {
      if (tr.dataset.filled === '1') continue;
      if (oneCache.has(tr.dataset.name)) fillTableRow(tr, oneCache.get(tr.dataset.name));
      else if (!rowQueue.includes(tr)) { rowQueue.push(tr); pumpRowQueue(); }
    } else if (tr.dataset.filled === '1' && !tr.contains(document.activeElement)) {
      blankTableRow(tr);
    }
  }
}, { root: tableWrap, rootMargin: '400px 0px' });

function renderTable(matched) {
  buildTableHead();
  rowObserver.disconnect();
  rowQueue.length = 0;
  const frag = document.createDocumentFragment();
  for (const { cat, items } of matched) {
    const catTr = document.createElement('tr');
    catTr.className = 't-cat';
    const th = document.createElement('th');
    th.colSpan = STYLES.length + 1;
    th.scope = 'colgroup';
    const sp = document.createElement('span');
    sp.textContent = cat.name;
    th.append(sp);
    catTr.append(th);
    frag.append(catTr);
    for (const { item } of items) {
      const tr = document.createElement('tr');
      tr.className = 't-row';
      tr.dataset.name = item.name;
      blankTableRow(tr);
      frag.append(tr);
    }
  }
  tableBody.textContent = '';
  tableBody.append(frag);
  for (const tr of tableBody.querySelectorAll('tr.t-row')) rowObserver.observe(tr);
}

/* Suggestions via edit distance */
function suggestClosest(query) {
  const pool = cats.filter(c => c.tab === S.tab).flatMap(c => c.items);
  const scored = [];
  for (const it of pool) {
    if (Math.abs(it.name.length - query.length) > 5) continue;
    scored.push([lev(query, it.name), it.name]);
  }
  scored.sort((a, b) => a[0] - b[0] || a[1].localeCompare(b[1]));
  return scored.slice(0, 3).map(x => x[1]);
}

function renderEmpty(tabTotal, otherTotal) {
  const rawQ = qInput.value.trim();
  emptySuggest.textContent = '';
  emptySuggest.hidden = true;
  emptyShowAll.hidden = true;
  emptyOtherTab.hidden = true;

  const elsewhere = S.filter !== 'all' && tabTotal > 0;
  if (elsewhere) {
    const activeCat = cats.find(c => c.slug === S.filter);
    emptyMsg.textContent = `No match in ${activeCat ? activeCat.name : S.filter}. ${tabTotal} in all ${S.tab}.`;
    emptyShowAll.textContent = `Show all ${tabTotal}`;
    emptyShowAll.hidden = false;
  } else {
    emptyMsg.textContent = `No icon matches “${rawQ}”.`;
    const suggestions = suggestClosest(S.q);
    if (suggestions.length) {
      for (const name of suggestions) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'btn';
        b.textContent = name;
        b.addEventListener('click', () => { qInput.value = name; S.q = name; render(); });
        emptySuggest.append(b);
      }
      emptySuggest.hidden = false;
    }
  }

  if (otherTotal > 0) {
    const other = S.tab === 'icons' ? 'Brands' : 'Icons';
    emptyOtherTab.textContent = `${other} has ${otherTotal} hit${otherTotal === 1 ? '' : 's'}`;
    emptyOtherTab.hidden = false;
  }
}

/* Main render */
function render() {
  if (!indexLoaded) return;
  if (!isTabletOrUp.matches && S.view === 'table') S.view = 'grid';
  const isTable = S.view === 'table';
  panelMain.classList.toggle('is-table', isTable);

  const { tabTotal, otherTotal } = renderCatNavs();
  const matched = getMatchingByCat();
  let shown = 0;
  for (const m of matched) shown += m.items.length;

  gallery.hidden = isTable || !shown;
  tableWrap.hidden = !isTable || !shown;
  emptyEl.hidden = shown > 0;

  if (!shown) {
    renderEmpty(tabTotal, otherTotal);
  } else if (isTable) {
    renderTable(matched);
  } else {
    renderGallery(matched);
  }

  if (S.q) {
    liveEl.textContent = shown ? `${shown} matching ${S.tab}` : 'No icon matches';
  }
  syncUrl();
}

/* Detail card / drawer / sheet */
let detailOpener = null;

function detailMode() {
  if (!isTabletOrUp.matches) return 'sheet';
  if (!isDesktop.matches || S.view === 'table') return 'drawer';
  return 'inline';
}

function renderDetail(data) {
  const item = byName.get(S.icon);
  if (!item) return;
  dName.textContent = item.name;
  dCat.textContent = item.cat;
  const brand = item.kind === 'brand';
  dBrand.hidden = !brand;
  dBrandNote.hidden = !brand;
  dKeys.textContent = item.keys ? `Search words: ${item.keys}` : '';
  dRefused.hidden = true;

  const si = styleIdx();
  const main = mainVal();
  const acc = accentVal();

  if (!data) {
    const tileSvg = gallery.querySelector(`.icon-tile[data-name="${CSS.escape(item.name)}"] .ic-art svg`);
    dPreview.innerHTML = tileSvg ? uniqueMasks(tileSvg.outerHTML) : '';
    dStyles.textContent = '';
    return;
  }

  const list = acc ? data.accent : data.plain;
  dPreview.innerHTML = uniqueMasks(formatSvg(list[si], 160, main, acc));

  const held = dStyles.contains(document.activeElement) ? document.activeElement.dataset.si : null;
  const frag = document.createDocumentFragment();
  const spacer = document.createElement('span');
  frag.append(spacer);
  for (const h of ['Rounded', 'Sharp']) {
    const s = document.createElement('span');
    s.className = 'd-style-col';
    s.textContent = h;
    frag.append(s);
  }
  const spacer2 = document.createElement('span');
  frag.append(spacer2);
  for (const sub of ['Norm', 'Duo', 'Norm', 'Duo']) {
    const s = document.createElement('span');
    s.className = 'd-style-sub';
    s.textContent = sub;
    frag.append(s);
  }

  WEIGHTS.forEach(([, label], r) => {
    const rl = document.createElement('span');
    rl.className = 'd-style-label';
    rl.textContent = label;
    frag.append(rl);
    for (let c = 0; c < 4; c++) {
      const idx = r * 4 + c;
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'd-style-btn';
      b.dataset.si = String(idx);
      b.setAttribute('aria-pressed', String(idx === si));
      b.setAttribute('aria-label', wordsOf(STYLES[idx]));
      b.title = wordsOf(STYLES[idx]);
      b.innerHTML = uniqueMasks(formatSvg(list[idx], 24, main, acc));
      frag.append(b);
    }
  });
  dStyles.textContent = '';
  dStyles.append(frag);
  if (held !== null) {
    const keep = dStyles.querySelector(`[data-si="${held}"]`);
    if (keep) keep.focus();
  }
}

function selectIcon(name, openNow = true, opener = null) {
  if (!byName.has(name)) return;
  S.icon = name;
  for (const t of gallery.querySelectorAll('.icon-tile[aria-pressed="true"]')) {
    t.setAttribute('aria-pressed', 'false');
  }
  const tile = gallery.querySelector(`.icon-tile[data-name="${CSS.escape(name)}"]`);
  if (tile) tile.setAttribute('aria-pressed', 'true');

  renderDetail(oneCache.get(name) || null);
  if (!oneCache.has(name)) {
    fetchOneIcon(name)
      .then(data => { if (S.icon === name) renderDetail(data); })
      .catch(() => {});
  }
  if (openNow) openDetail(opener || tile);
  syncUrl();
}

function openDetail(from) {
  const mode = detailMode();
  const wasOpen = detail.open;
  if (wasOpen && !detail.classList.contains(`is-${mode}`)) closeDetail(false);
  detailOpener = from || detailOpener;
  detail.className = `detail is-${mode}`;
  dClose.hidden = mode === 'inline';
  if (mode === 'inline') {
    if (!detail.open) detail.setAttribute('open', '');
  } else if (!detail.open) {
    detail.showModal();
  }
  if (mode !== 'inline') dCopy.focus({ preventScroll: true });
}

function closeDetail(restoreFocus = true) {
  if (!detail.open) return;
  const from = detailOpener;
  const isInline = detail.classList.contains('is-inline');
  if (isInline) detail.removeAttribute('open');
  else detail.close();
  detailOpener = null;
  if (restoreFocus && !isInline && from && from.isConnected) from.focus({ preventScroll: true });
}

function syncDetailLayout() {
  const mode = detailMode();
  if (mode === 'inline') {
    if (!S.icon && indexLoaded) {
      const first = visibleCats()[0]?.items[0]?.name;
      if (first) { selectIcon(first, true, null); return; }
    }
    if (S.icon) openDetail(null);
  } else if (detail.open && detail.classList.contains('is-inline')) {
    closeDetail(false);
  }
}

/* Clipboard */
async function writeClipboard(text, btn, doneLabel) {
  let ok = false;
  try {
    if (!navigator.clipboard || !navigator.clipboard.writeText) throw new Error('no clipboard');
    await navigator.clipboard.writeText(text);
    ok = true;
  } catch {
    ok = false;
  }
  dRefused.hidden = ok;
  if (!ok) {
    dRefusedArea.value = text;
    dRefusedArea.focus();
    dRefusedArea.select();
    dLive.textContent = 'The browser refused the clipboard.';
    return;
  }
  dLive.textContent = `${doneLabel} ${S.icon || ''}`.trim();
  const prev = btn.dataset.label || btn.textContent;
  btn.dataset.label = prev;
  btn.textContent = 'Copied';
  clearTimeout(btn._timer);
  btn._timer = setTimeout(() => { btn.textContent = prev; }, 1600);
}

dCopy.addEventListener('click', async () => {
  if (!S.icon) return;
  const data = await fetchOneIcon(S.icon).catch(() => null);
  if (!data) return;
  const si = styleIdx();
  const acc = accentVal();
  const raw = acc ? data.accent[si] : data.plain[si];
  const text = formatSvg(raw, clampSize(dSize.value), mainVal(), acc);
  writeClipboard(text, dCopy, 'Copied SVG for');
});

dLink.addEventListener('click', () => {
  if (!S.icon) return;
  syncUrl();
  writeClipboard(location.href, dLink, 'Copied link for');
});

/* Events */
dClose.addEventListener('click', () => closeDetail(true));
detail.addEventListener('cancel', e => { e.preventDefault(); closeDetail(true); });
detail.addEventListener('click', e => {
  if (e.target === detail && !detail.classList.contains('is-inline')) closeDetail(true);
});

dStyles.addEventListener('click', e => {
  const b = e.target.closest('.d-style-btn');
  if (!b) return;
  const [w, c, t] = STYLES[Number(b.dataset.si)].split('-');
  S.weight = w; S.corners = c; S.tone = t;
  syncRadios();
  if (S.icon && oneCache.has(S.icon)) renderDetail(oneCache.get(S.icon));
  reloadGalleryStyle();
  syncUrl();
});

function reloadGalleryStyle() {
  cancelStyleLoads();
  for (const sec of gallery.querySelectorAll('.cat-sec')) {
    delete sec.dataset.filledStyle;
    if (nearSet.has(sec)) enqueueSection(sec);
  }
}

function repaintVisibleTableRows() {
  if (S.view !== 'table') return;
  for (const tr of tableBody.querySelectorAll('tr.t-row[data-filled="1"]')) {
    if (oneCache.has(tr.dataset.name)) fillTableRow(tr, oneCache.get(tr.dataset.name));
  }
}

document.addEventListener('change', e => {
  const el = e.target;
  if (!(el instanceof HTMLInputElement)) return;
  if (el.name === 'weight' || el.name === 'corners' || el.name === 'tone') {
    S[el.name] = el.value;
    syncSegThumbs(false);
    reloadGalleryStyle();
    if (S.icon && oneCache.has(S.icon)) renderDetail(oneCache.get(S.icon));
    syncUrl();
  } else if (el.name === 'view') {
    S.view = el.value;
    syncSegThumbs(false);
    closeDetail(false);
    render();
    syncDetailLayout();
  } else if (el.name === 'accent') {
    S.accent = el.value;
    if (S.icon && oneCache.has(S.icon)) renderDetail(oneCache.get(S.icon));
    repaintVisibleTableRows();
  }
});

dColor.addEventListener('change', () => {
  S.color = dColor.value;
  dMainColor.hidden = S.color !== 'custom';
  if (S.icon && oneCache.has(S.icon)) renderDetail(oneCache.get(S.icon));
  repaintVisibleTableRows();
});
dMainColor.addEventListener('input', () => {
  if (S.icon && oneCache.has(S.icon)) renderDetail(oneCache.get(S.icon));
  repaintVisibleTableRows();
});
dAccentColor.addEventListener('input', () => {
  dAccentCustom.checked = true;
  S.accent = 'custom';
  if (S.icon && oneCache.has(S.icon)) renderDetail(oneCache.get(S.icon));
  repaintVisibleTableRows();
});

function setTab(tab) {
  if (tab === S.tab) return;
  S.tab = tab;
  S.filter = 'all';
  const cur = S.icon && byName.get(S.icon);
  if (cur && cur.tab !== tab) S.icon = null;
  if (!isDesktop.matches || S.view === 'table') closeDetail(false);
  render();
  syncDetailLayout();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

for (const t of document.querySelectorAll('[role="tab"]')) {
  t.addEventListener('click', () => setTab(t.dataset.tab));
  t.addEventListener('keydown', e => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
    e.preventDefault();
    const next = e.key === 'Home' ? 'icons' : e.key === 'End' ? 'brands' : (S.tab === 'icons' ? 'brands' : 'icons');
    setTab(next);
    $(`tab-${next}`).focus();
  });
}

function handleCatClick(e) {
  const b = e.target.closest('[data-filter]');
  if (!b) return;
  S.filter = b.dataset.filter;
  render();
  window.scrollTo({ top: 0, behavior: 'instant' });
}
sideCats.addEventListener('click', handleCatClick);
catPills.addEventListener('click', handleCatClick);

let searchTimer = 0;
qInput.addEventListener('input', () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => { S.q = qInput.value.trim().toLowerCase(); render(); }, 60);
});
emptyClear.addEventListener('click', () => { qInput.value = ''; S.q = ''; render(); qInput.focus(); });
emptyShowAll.addEventListener('click', () => { S.filter = 'all'; render(); qInput.focus(); });
emptyOtherTab.addEventListener('click', () => setTab(S.tab === 'icons' ? 'brands' : 'icons'));

gallery.addEventListener('click', e => {
  const t = e.target.closest('.icon-tile');
  if (!t) return;
  roveTile(t);
  selectIcon(t.dataset.name, true, t);
});

function roveTile(tile) {
  for (const t of gallery.querySelectorAll('.icon-tile[tabindex="0"]')) t.tabIndex = -1;
  tile.tabIndex = 0;
}

gallery.addEventListener('keydown', e => {
  const tile = e.target.closest('.icon-tile');
  if (!tile) return;
  if (e.key === 'Enter') { e.preventDefault(); selectIcon(tile.dataset.name, true, tile); return; }
  if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(e.key)) return;
  e.preventDefault();
  const list = [...gallery.querySelectorAll('.icon-tile')];
  const grid = tile.parentElement;
  const mine = [...grid.children];
  const k = mine.indexOf(tile);
  const cols = getComputedStyle(grid).gridTemplateColumns.split(' ').length;
  const col = k % cols;
  const grids = [...gallery.querySelectorAll('.icon-grid')];
  const g = grids.indexOf(grid);
  let to = null;
  if (e.key === 'ArrowLeft') to = list[list.indexOf(tile) - 1];
  else if (e.key === 'ArrowRight') to = list[list.indexOf(tile) + 1];
  else if (e.key === 'Home') to = list[0];
  else if (e.key === 'End') to = list[list.length - 1];
  else if (e.key === 'ArrowDown') {
    const next = grids[g + 1]?.children;
    to = mine[k + cols] || (k - col + cols < mine.length ? mine[mine.length - 1] : next?.[Math.min(col, next.length - 1)]);
  } else if (e.key === 'ArrowUp') {
    const prev = grids[g - 1]?.children;
    to = mine[k - cols] || prev?.[Math.min(prev.length - 1 - (prev.length - 1) % cols + col, prev.length - 1)];
  }
  if (to) { roveTile(to); to.focus(); }
});

tableBody.addEventListener('click', e => {
  const b = e.target.closest('td button');
  if (!b) return;
  const [w, c, t] = STYLES[Number(b.dataset.si)].split('-');
  S.weight = w; S.corners = c; S.tone = t;
  syncRadios();
  selectIcon(b.closest('tr').dataset.name, true, b);
});

document.addEventListener('keydown', e => {
  if (e.key === '/' && !e.target.closest('input,select,textarea') && !detail.matches(':modal')) {
    e.preventDefault();
    qInput.focus();
  } else if (e.key === 'Escape' && e.target === qInput && qInput.value) {
    e.preventDefault();
    qInput.value = '';
    S.q = '';
    render();
  }
});

let resizeTimer = 0;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    syncSegThumbs(true);
    for (const sec of gallery.querySelectorAll('.cat-sec')) {
      if (sec._items) reserveSectionHeight(sec, sec._items.length);
    }
    syncDetailLayout();
  }, 120);
});
isDesktop.addEventListener('change', syncDetailLayout);
isTabletOrUp.addEventListener('change', () => { if (!isTabletOrUp.matches && S.view === 'table') { S.view = 'grid'; syncRadios(); render(); } syncDetailLayout(); });

/* Bootstrap index.json */
function loadIndex() {
  if (indexPromise) return indexPromise;
  dataError.hidden = true;
  indexPromise = fetch(`${DATA_BASE}/index.json`, { mode: 'cors', credentials: 'same-origin' })
    .then(res => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    })
    .then(raw => {
      cats = raw.map(([name, kind, items]) => {
        const slug = slugify(name);
        const tab = tabOfKind(kind);
        const entries = items.map(([nm, keys]) => {
          const item = { name: nm, keys, hay: `${nm} ${keys}`.toLowerCase(), cat: name, kind, tab };
          byName.set(nm, item);
          return item;
        });
        return { name, slug, kind, tab, items: entries };
      });
      indexLoaded = true;
      if (S.icon && byName.has(S.icon)) S.tab = byName.get(S.icon).tab;
      else if (S.icon) S.icon = null;
      syncRadios();
      render();
      if (S.icon) {
        const info = byName.get(S.icon);
        const sec = info && gallery.querySelector(`.cat-sec[data-slug="${CSS.escape(slugify(info.cat))}"]`);
        if (sec) buildSectionTiles(sec);
        const target = gallery.querySelector(`.icon-tile[data-name="${CSS.escape(S.icon)}"]`);
        selectIcon(S.icon, true, target || null);
        if (target) target.scrollIntoView({ block: 'center' });
        else if (sec) sec.scrollIntoView({ block: 'start' });
      } else {
        syncDetailLayout();
      }
    })
    .catch(() => {
      indexPromise = null;
      dataError.hidden = false;
    });
  return indexPromise;
}

dataRetry.addEventListener('click', loadIndex);

applyUrlParams();
syncRadios();
document.fonts?.ready?.then(() => syncSegThumbs(true));
loadIndex();
