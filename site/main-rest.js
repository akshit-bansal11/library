/* =========================
   ASSET TABS (#assets)
   ========================= */

const tablistWrap = document.querySelector('.tablist-wrap');
const tablist = document.querySelector('.tablist');
const tabs = tablist ? [...tablist.querySelectorAll('[role="tab"]')] : [];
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
  if (id === 'icons') syncSegThumbs(true);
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
  if (!panels.size) return;
  const hash = location.hash.slice(1);
  if (panels.has(hash)) {
    selectTab(hash, { updateHash: false });
  }
}

if (tabs.length) {
  window.addEventListener('hashchange', syncTabFromHash);
  syncTabFromHash();
  syncTabOverflow();
}

/* =========================
   SEGMENTED PILL THUMB
   ========================= */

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
    if (!label) continue;
    const width = label.offsetWidth;
    if (width <= 0) continue;
    const left = label.offsetLeft;
    if (snap) thumb.style.transition = 'none';
    thumb.style.width = `${width}px`;
    thumb.style.transform = `translate3d(${left}px, 0, 0)`;
    if (snap) {
      thumb.getBoundingClientRect();
      thumb.style.transition = '';
    }
  }
}

if (segGroups.length) {
  syncSegThumbs(true);
  document.fonts?.ready?.then(() => syncSegThumbs(true));
}

/* =========================
   TRY 24 ICONS
   ========================= */

const STYLES_URL = '/styles.json';
const assetsSection = document.getElementById('assets');
const tryControls = document.getElementById('try-controls');
const tryGrid = document.getElementById('try-grid');
const tryError = document.getElementById('try-error');
const tryLive = document.getElementById('try-live');

if (tryControls && tryGrid && tryError && tryLive) {
  const tryTiles = [...tryGrid.querySelectorAll('.try-tile')];
  const styleState = { weight: 'line', corners: 'rounded', tone: 'normal' };
  let stylesCache = null;
  let stylesPromise = null;
  let dimTimer = 0;
  const tileTimers = new WeakMap();

  function getStyleKey() {
    return `${styleState.weight}-${styleState.corners}-${styleState.tone}`;
  }

  function showTryMessage(text, includeIconsLink = false) {
    tryError.textContent = '';
    tryError.append(text);
    if (includeIconsLink) {
      tryError.append(' ');
      const link = document.createElement('a');
      link.href = '/icons';
      link.textContent = 'Open the icons page';
      tryError.append(link, '.');
    }
    tryError.hidden = false;
    tryLive.textContent = includeIconsLink ? `${text} Open the icons page.` : text;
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
    syncSegThumbs(false);
  }

  function setGridLoading(loading) {
    if (loading) {
      tryGrid.setAttribute('aria-busy', 'true');
      if (!dimTimer) {
        dimTimer = window.setTimeout(() => {
          dimTimer = 0;
          tryGrid.classList.add('is-loading');
        }, 150);
      }
    } else {
      if (dimTimer) {
        clearTimeout(dimTimer);
        dimTimer = 0;
      }
      tryGrid.removeAttribute('aria-busy');
      tryGrid.classList.remove('is-loading');
    }
  }

  function fetchStylesOnce() {
    return fetch(STYLES_URL, { cache: 'default' }).then(res => {
      if (!res.ok) {
        const err = new Error(`HTTP ${res.status}`);
        err.status = res.status;
        throw err;
      }
      return res.json();
    });
  }

  function ensureStyles() {
    if (stylesCache) return Promise.resolve(stylesCache);
    if (!stylesPromise) {
      setGridLoading(true);
      stylesPromise = fetchStylesOnce()
        .catch(() => new Promise((resolve, reject) => {
          window.setTimeout(() => {
            fetchStylesOnce().then(resolve, reject);
          }, 600);
        }))
        .then(data => {
          stylesCache = data;
          setGridLoading(false);
          return data;
        })
        .catch(err => {
          stylesPromise = null;
          setGridLoading(false);
          throw err;
        });
    }
    return stylesPromise;
  }

  let stylesPreloadStarted = false;
  function startStylesPreload() {
    if (stylesPreloadStarted || stylesCache) return;
    stylesPreloadStarted = true;
    ensureStyles().catch(() => {
      // Errors are surfaced when the user switches a style control.
    });
  }

  if (assetsSection && 'IntersectionObserver' in window) {
    const stylesObserver = new IntersectionObserver(
      entries => {
        if (entries.some(entry => entry.isIntersecting)) {
          stylesObserver.disconnect();
          startStylesPreload();
        }
      },
      { rootMargin: '800px' },
    );
    stylesObserver.observe(assetsSection);
  }

  tryControls.addEventListener('pointerover', startStylesPreload, { once: true });
  tryControls.addEventListener('focus', startStylesPreload, { capture: true, once: true });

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
    syncSegThumbs(false);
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
    } catch (err) {
      styleState.weight = prev.weight;
      styleState.corners = prev.corners;
      styleState.tone = prev.tone;
      restoreRadios();
      const status = err && err.status ? `HTTP ${err.status}` : 'network error';
      showTryMessage(`Could not load the styles (${status}). Check your connection and try again.`);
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
      showTryMessage('Your browser blocked copying. Open the icons page to copy by hand.', true);
    }
  });
}

/* =========================
   COPY, PASTE, COLOUR (#use)
   ========================= */

const saveDemo = document.getElementById('save-demo');
const swatches = document.getElementById('swatches');
const codeColor = document.getElementById('code-color');

const DEMO_COLOR_TOKENS = {
  ink: '--ink',
  red: '--demo-red',
  green: '--demo-green',
  blue: '--demo-blue',
};

let selectedDemoColor = 'ink';

function syncDemoColor() {
  if (!saveDemo || !codeColor) return;
  const token = DEMO_COLOR_TOKENS[selectedDemoColor] || '--ink';
  const computed = getComputedStyle(root).getPropertyValue(token).trim();
  saveDemo.style.color = selectedDemoColor === 'ink' ? '' : `var(${token})`;
  codeColor.textContent = computed || (selectedDemoColor === 'ink' ? '#1C1D20' : token);
}

if (swatches) {
  swatches.addEventListener('change', e => {
    const input = e.target;
    if (!(input instanceof HTMLInputElement)) return;
    selectedDemoColor = input.value;
    syncDemoColor();
  });
}

syncDemoColor();
