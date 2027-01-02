import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const siteDir = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(siteDir, '..');
const iconsDir = path.join(rootDir, 'icons');
const distDir = path.join(rootDir, 'dist');
const assetsDir = path.join(distDir, 'a');

const NAME = 'Copypasta';
const markPath = path.join(siteDir, 'mark.svg');
const MARK = fs.existsSync(markPath) ? fs.readFileSync(markPath, 'utf8').trim() : '';

const SITE = (
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'https://library-alpha-beryl.vercel.app')
).replace(/\/+$/, '');

const FIRST_LOAD_GZIP_LIMIT = 130 * 1024;
const ICONS_GZIP_LIMIT = 180 * 1024;

const WEIGHTS = ['thin', 'line', 'bold', 'solid'];
const COMBOS = [
  ['rounded', 'normal'],
  ['rounded', 'duo'],
  ['sharp', 'normal'],
  ['sharp', 'duo'],
];
const STYLES = WEIGHTS.flatMap(w => COMBOS.map(([c, t]) => `${w}-${c}-${t}`));
const DEFAULT_STYLE = 'line-rounded-normal';
const DEFAULT_STYLE_IDX = STYLES.indexOf(DEFAULT_STYLE);

const FIELD_RAW = [
  'bicycle', 'heart', 'cloud', 'rocket', 'leaf', 'mail', 'guitar', 'moon', 'key', 'house',
  'planet', 'cake', 'compass', 'umbrella', 'cat', 'music', 'lock', 'sailboat', 'flower', 'bell',
  'book', 'ghost', 'pizza', 'sun', 'anchor', 'robot', 'globe', 'trophy', 'mushroom', 'pencil',
  'headphones', 'star', 'tent', 'fish', 'puzzle', 'crown', 'map', 'telescope', 'apple', 'tree',
  'watermelon', 'scissors', 'satellite', 'owl', 'dice', 'battery', 'mountain', 'wallet', 'train', 'palette',
  'fox', 'ufo', 'lemon', 'shield', 'laptop', 'cactus', 'gift', 'brain', 'penguin', 'flag?',
  'bed', 'magnet', 'hammer', 'wine-glass', 'saturn', 'bird', 'strawberry', 'atom-science', 'chess-knight', 'donut',
  'plane', 'sofa', 'tea-cup', 'eye', 'bug', 'piggy-bank', 'ruler', 'basketball', 'dna', 'phone',
  'volleyball', 'backpack', 'microscope', 'cherry', 'clock',
];

// Library pieces (site/pieces.svg). Floors from top to bottom: pages, sections, controls, basics.
const PIECE_BY_STYLE = {
  'line-rounded-normal': ['page', 'Landing page'],
  'line-rounded-duo': ['hero', 'Hero'],
  'line-sharp-normal': ['pricing', 'Pricing'],
  'line-sharp-duo': ['footer', 'Footer'],
  'thin-rounded-normal': ['card', 'Card'],
  'thin-rounded-duo': ['nav', 'Nav bar'],
  'thin-sharp-normal': ['tabs', 'Tabs'],
  'thin-sharp-duo': ['form', 'Form'],
  'bold-rounded-normal': ['button', 'Button'],
  'bold-rounded-duo': ['toggle', 'Toggle'],
  'bold-sharp-normal': ['loader', 'Loader'],
  'bold-sharp-duo': ['number', 'Number'],
  'solid-rounded-normal': ['icon', 'Icon'],
  'solid-rounded-duo': ['type', 'Type'],
  'solid-sharp-normal': ['colour', 'Colour'],
  'solid-sharp-duo': ['background', 'Background'],
};
const PIECE_NAMES = Object.values(PIECE_BY_STYLE).map(([id]) => id);

const TRY_ICONS = [
  'camera', 'heart', 'bell', 'house', 'search', 'mail',
  'calendar', 'lock', 'star', 'cloud', 'rocket', 'music',
  'map', 'gift', 'sun', 'moon', 'folder', 'code',
  'wallet', 'phone', 'globe', 'trophy', 'leaf', 'book',
];

const LOGO_WALL_ICONS = [
  'claude', 'chatgpt', 'gemini', 'cursor', 'github', 'figma',
  'notion', 'slack', 'discord', 'spotify', 'youtube', 'instagram',
  'whatsapp', 'google', 'apple', 'microsoft', 'netflix', 'stripe',
  'vercel', 'react', 'docker', 'python', 'android', 'linux',
];

function escapeAttr(str) {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function humanName(name) {
  return name.replaceAll('-', ' ');
}

function hash8(content) {
  return crypto.createHash('sha256').update(content).digest('hex').slice(0, 8);
}

function kindOfCategory(category) {
  if (category.endsWith(' logos')) return 'brand';
  return 'general';
}

function slugifyCategory(category) {
  return category.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

function writeHashedAsset(fileName, content) {
  const ext = path.extname(fileName);
  const base = path.basename(fileName, ext);
  const hashedName = `${base}.${hash8(content)}${ext}`;
  fs.writeFileSync(path.join(assetsDir, hashedName), content);
  return `/a/${hashedName}`;
}

function readIconSvg(name, style) {
  const filePath = path.join(iconsDir, name, `${name}-${style}.svg`);
  if (!fs.existsSync(filePath)) {
    throw new Error(`Missing icon file: ${path.relative(rootDir, filePath)}`);
  }
  return fs.readFileSync(filePath, 'utf8').trim();
}

function parseSvg(svgText, label) {
  const match = svgText.match(/^<svg\b([^>]*)>([\s\S]*?)<\/svg>$/);
  if (!match) {
    throw new Error(`Unexpected SVG format for ${label}`);
  }
  return { openAttrs: match[1], inner: match[2].trim() };
}

function extractAttr(attrs, attrName) {
  const re = new RegExp(`\\b${attrName}\\s*=\\s*"([^"]*)"`);
  const match = attrs.match(re);
  return match ? `${attrName}="${match[1]}"` : null;
}

function toSymbol(name, svgText) {
  const { openAttrs, inner } = parseSvg(svgText, `${name}-${DEFAULT_STYLE}.svg`);
  const kept = [
    extractAttr(openAttrs, 'fill'),
    extractAttr(openAttrs, 'stroke'),
    extractAttr(openAttrs, 'stroke-width'),
    extractAttr(openAttrs, 'stroke-linecap'),
    extractAttr(openAttrs, 'stroke-linejoin'),
  ].filter(Boolean);
  const gOpen = kept.length ? `<g ${kept.join(' ')}>` : '<g>';
  return `<symbol id="i-${escapeAttr(name)}" viewBox="0 0 24 24">${gOpen}${inner}</g></symbol>`;
}

function toInlineSvg(svgText, label) {
  const { openAttrs, inner } = parseSvg(svgText, label);
  const cleaned = openAttrs
    .replace(/\s+xmlns="[^"]*"/g, '')
    .replace(/\s+width="[^"]*"/g, '')
    .replace(/\s+height="[^"]*"/g, '')
    .trim();
  const extra = cleaned ? ` ${cleaned}` : '';
  return `<svg${extra} aria-hidden="true" focusable="false">${inner}</svg>`;
}

function toCompactSvg(svgText, label) {
  const { openAttrs, inner } = parseSvg(svgText, label);
  const cleaned = openAttrs
    .replace(/\s+xmlns="[^"]*"/g, '')
    .replace(/\s+width="[^"]*"/g, '')
    .replace(/\s+height="[^"]*"/g, '')
    .trim();
  return `<svg${cleaned ? ` ${cleaned}` : ''}>${inner}</svg>`;
}

function uniquifyMasks(svgText, seq) {
  return svgText.replace(/(id="|url\(#)([^")]+)/g, (_, prefix, id) => `${prefix}${id}.${++seq.n}`);
}

function replaceOnce(source, target, replacement, label) {
  const parts = source.split(target);
  if (parts.length !== 2) {
    throw new Error(`Expected "${label}" to appear exactly once, found ${parts.length - 1}`);
  }
  return parts[0] + replacement + parts[1];
}

function replaceIconPlaceholders(html) {
  return html.replace(/\{\{ICO:([a-z0-9-]+)\}\}/g, (_, name) =>
    toInlineSvg(readIconSvg(name, DEFAULT_STYLE), `${name}-${DEFAULT_STYLE}.svg`),
  );
}

function extractInlineScript(html, fileLabel) {
  const matches = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
  if (matches.length !== 1) {
    throw new Error(`Expected exactly 1 inline <script> in ${fileLabel}, found ${matches.length}`);
  }
  return matches[0][1];
}

function loadVmCatalog() {
  const galleryRaw = fs.readFileSync(path.join(iconsDir, 'index.html'), 'utf8');
  const scriptMatches = [...galleryRaw.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)];
  if (scriptMatches.length < 2) {
    throw new Error(`Expected at least 2 <script> tags in icons/index.html, found ${scriptMatches.length}`);
  }
  const secondScript = scriptMatches[1][1];
  const cutMatch = secondScript.match(/^const \$ = id =>/m);
  if (!cutMatch) {
    throw new Error('Could not find "const $ = id =>" marker in icons/index.html');
  }
  const vmCode =
    `${secondScript.slice(0, cutMatch.index)}\n` +
    `;({ ICONS: typeof ICONS !== 'undefined' ? ICONS : [], VARIANTS: typeof VARIANTS !== 'undefined' ? VARIANTS : [], svg: typeof svg !== 'undefined' ? svg : null });`;
  const exported = vm.runInNewContext(vmCode, {}, { filename: 'icons/index.html#vm' });
  const vmIcons = new Map();
  for (const ic of exported.ICONS) {
    vmIcons.set(ic.name, ic);
  }
  const variantByStyle = new Map();
  for (const v of exported.VARIANTS) {
    const toneShort = v[2] === 'duotone' ? 'duo' : v[2];
    variantByStyle.set(`${v[0][0]}-${v[1]}-${toneShort}`, v);
  }
  return { vmIcons, variantByStyle, svgFn: exported.svg };
}

function applyFontRefs(source, refMap) {
  let out = source;
  for (const [oldRef, newRef] of refMap.entries()) {
    if (oldRef.startsWith('/fonts/')) {
      out = out.replaceAll(oldRef, newRef);
    }
  }
  return out;
}

// 1. Read icon-list.txt and build ordered categories for existing folders
const iconDirs = new Set(
  fs.readdirSync(iconsDir, { withFileTypes: true }).filter(d => d.isDirectory()).map(d => d.name),
);

const { vmIcons, variantByStyle, svgFn } = loadVmCatalog();

/** Categories that stay in the repository but are not shown on the website. */
const HIDDEN_CATEGORIES = new Set(['My project logos']);
const iconListText = fs.readFileSync(path.join(rootDir, 'icon-list.txt'), 'utf8');
const seenIcons = new Set();
const categoryMap = new Map();
const usedSlugs = new Set();
let logoCount = 0;

for (const rawLine of iconListText.split(/\r?\n/)) {
  const line = rawLine.trim();
  if (!line || line.startsWith('#')) continue;
  const [rawName = '', rawCat = ''] = line.split('|');
  const name = rawName.trim();
  const cat = rawCat.trim();
  if (!name || !cat || HIDDEN_CATEGORIES.has(cat)) continue;
  if (kindOfCategory(cat) === 'brand') logoCount++;
  if (!iconDirs.has(name) || seenIcons.has(name)) continue;
  seenIcons.add(name);

  if (!categoryMap.has(cat)) {
    const slug = slugifyCategory(cat);
    if (usedSlugs.has(slug)) {
      throw new Error(`Duplicate category slug "${slug}" for "${cat}"`);
    }
    usedSlugs.add(slug);
    categoryMap.set(cat, { name: cat, slug, kind: kindOfCategory(cat), items: [] });
  }
  const vmIc = vmIcons.get(name);
  const keys = vmIc && typeof vmIc.keys === 'string' ? vmIc.keys : name.replaceAll('-', ' ');
  categoryMap.get(cat).items.push({ name, keys, kind: kindOfCategory(cat) });
}

const totalCount = seenIcons.size;
const totalFormatted = totalCount.toLocaleString('en-GB');
const categories = [...categoryMap.values()];
const generalCount = categories
  .filter(c => c.kind === 'general')
  .reduce((sum, c) => sum + c.items.length, 0);
const brandsTabCount = categories
  .filter(c => c.kind !== 'general')
  .reduce((sum, c) => sum + c.items.length, 0);
const logosFormatted = logoCount.toLocaleString('en-GB');
const firstGeneralCat = categories.find(c => c.kind === 'general');
if (!firstGeneralCat) {
  throw new Error('No general icon category found in icon-list.txt');
}

// 2. Resolve FIELD icons (skip optional names with ? whose folder is missing)
const fieldIcons = [];
for (const raw of FIELD_RAW) {
  const optional = raw.endsWith('?');
  const name = optional ? raw.slice(0, -1) : raw;
  const dir = path.join(iconsDir, name);
  if (optional && !fs.existsSync(dir)) continue;
  if (!fs.existsSync(dir)) throw new Error(`Missing icon folder: icons/${name}`);
  fieldIcons.push(name);
}

// 3. Build {{SYMBOLS}} (arrow-down + every unique field icon, then the library pieces)
const piecesInner = parseSvg(fs.readFileSync(path.join(siteDir, 'pieces.svg'), 'utf8').trim(), 'site/pieces.svg').inner;
for (const name of PIECE_NAMES) {
  if (!piecesInner.includes(`<symbol id="pc-${name}"`)) {
    throw new Error(`site/pieces.svg has no <symbol id="pc-${name}"`);
  }
}
const symbolNames = [...new Set(['arrow-down', ...fieldIcons])];
const symbolsMarkup = `<svg class="sr-defs" aria-hidden="true" focusable="false">${symbolNames
  .map(name => toSymbol(name, readIconSvg(name, DEFAULT_STYLE)))
  .join('')}${piecesInner}</svg>`;

// 4. Build {{FIELD}} (18 x 12 grid, landing page piece at column 10 row 7, no adjacent duplicates)
const COLS = 18;
const ROWS = 12;
const CAM_R = 6;
const CAM_C = 9;
const grid = Array.from({ length: ROWS }, () => Array(COLS).fill(null));
grid[CAM_R][CAM_C] = 'pc:page';

const NEIGHBOURS = [
  [-1, 0], [1, 0], [0, -1], [0, 1],
  [-1, -1], [-1, 1], [1, -1], [1, 1],
];
const holdsNeighbour = (r, c, value) => NEIGHBOURS.some(([dr, dc]) => {
  const nr = r + dr;
  const nc = c + dc;
  return nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS && grid[nr][nc] === value;
});

const PIECE_CANDIDATES = PIECE_NAMES.filter(name => name !== 'page');
let pieceCursor = 0;

const n = fieldIcons.length;
let cursor = 0;
let cycle = 0;
for (let r = 0; r < ROWS; r++) {
  for (let c = 0; c < COLS; c++) {
    if (grid[r][c] !== null) continue;
    if ((r * 2 + c) % 3 === 0) {
      let piece = null;
      for (let attempt = 0; attempt < PIECE_CANDIDATES.length; attempt++) {
        const idx = (pieceCursor + attempt) % PIECE_CANDIDATES.length;
        if (!holdsNeighbour(r, c, `pc:${PIECE_CANDIDATES[idx]}`)) {
          piece = PIECE_CANDIDATES[idx];
          pieceCursor = (idx + 1) % PIECE_CANDIDATES.length;
          break;
        }
      }
      if (!piece) {
        throw new Error(`Could not place a piece at row ${r + 1}, col ${c + 1}`);
      }
      grid[r][c] = `pc:${piece}`;
      continue;
    }
    let chosen = null;
    for (let attempt = 0; attempt < n; attempt++) {
      const idx = (cursor + cycle * 13 + attempt) % n;
      const candidate = fieldIcons[idx];
      const collides = holdsNeighbour(r, c, candidate);
      if (!collides) {
        chosen = candidate;
        cursor += attempt + 1;
        while (cursor >= n) {
          cursor -= n;
          cycle++;
        }
        break;
      }
    }
    if (!chosen) {
      throw new Error(`Could not place a non-adjacent icon at row ${r + 1}, col ${c + 1}`);
    }
    grid[r][c] = chosen;
  }
}

const fieldMarkup = grid
  .flatMap((row, r) =>
    row.map((name, c) => {
      const classes = ['tile'];
      if (r % 2 === 0) classes.push('odd-row');
      if (r === CAM_R && c === CAM_C) classes.push('cam');
      const piece = name.startsWith('pc:') ? name.slice(3) : null;
      if (piece) classes.push('piece');
      const box = piece ? '0 0 48 48' : '0 0 24 24';
      const ref = piece ? `pc-${piece}` : `i-${name}`;
      return `<div class="${classes.join(' ')}"><svg viewBox="${box}" aria-hidden="true" focusable="false"><use href="#${escapeAttr(ref)}"></use></svg></div>`;
    }),
  )
  .join('');

// 5. Build {{PLATES}} (16 library pieces in row x col order; the landing page on top)
const nonHeroStack = [];
let slot = 14;
for (let r = 0; r < WEIGHTS.length; r++) {
  for (let c = 0; c < COMBOS.length; c++) {
    const style = `${WEIGHTS[r]}-${COMBOS[c][0]}-${COMBOS[c][1]}`;
    nonHeroStack.push(style === DEFAULT_STYLE ? 15 : slot--);
  }
}

const platesMarkup = WEIGHTS.flatMap((w, r) =>
  COMBOS.map(([co, t], c) => {
    const i = r * COMBOS.length + c;
    const style = `${w}-${co}-${t}`;
    const cls = style === DEFAULT_STYLE ? 'plate is-hero' : 'plate';
    const [id, label] = PIECE_BY_STYLE[style];
    return `<div class="${cls}" data-r="${r}" data-c="${c}" data-stack="${nonHeroStack[i]}" data-style="${style}"><svg viewBox="0 0 48 48" aria-hidden="true" focusable="false"><use href="#pc-${id}"></use></svg><span class="plate-name">${label}</span></div>`;
  }),
).join('');

// 6. Build {{TRY}}, {{LOGO_WALL}}, and styles.json data
const stylesData = {};
const tryMarkup = TRY_ICONS.map(name => {
  stylesData[name] = {};
  for (const style of STYLES) {
    stylesData[name][style] = readIconSvg(name, style);
  }
  const inline = toInlineSvg(stylesData[name][DEFAULT_STYLE], `${name}-${DEFAULT_STYLE}.svg`);
  const label = humanName(name);
  return `<button type="button" class="try-tile" data-icon="${escapeAttr(name)}" aria-label="Copy ${escapeAttr(label)} SVG"><span class="try-ico">${inline}</span><span class="try-name">${escapeAttr(label)}</span><span class="try-fb" aria-hidden="true">Copied</span></button>`;
}).join('');

const logoWallMarkup = LOGO_WALL_ICONS.map(name => {
  const inline = toInlineSvg(readIconSvg(name, DEFAULT_STYLE), `${name}-${DEFAULT_STYLE}.svg`);
  return `<div class="logo-tile"><span class="try-ico">${inline}</span></div>`;
}).join('');

// 7. Recreate dist/ directories
fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(path.join(distDir, 'icons', 'd'), { recursive: true });
fs.mkdirSync(assetsDir, { recursive: true });

// 8. Build /icons/d/<hash>/ data in one streaming pass
const dataRoot = path.join(distDir, 'icons', 'd');
const stagingDir = path.join(dataRoot, '_staging');
fs.mkdirSync(stagingDir, { recursive: true });
const dataHasher = crypto.createHash('sha256');

function writeDataFile(relPath, content) {
  const buf = Buffer.from(content, 'utf8');
  dataHasher.update(relPath);
  dataHasher.update('\0');
  dataHasher.update(buf);
  dataHasher.update('\0');
  const fullPath = path.join(stagingDir, relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, buf);
  return buf;
}

const indexData = categories.map(cat => [
  cat.name,
  cat.kind,
  cat.items.map(it => [it.name, it.keys]),
]);
const indexJsonBuf = writeDataFile('index.json', JSON.stringify(indexData));

const firstCatPlainSvgs = [];
for (const cat of categories) {
  const styleBuckets = STYLES.map(() => []);
  for (const item of cat.items) {
    const plain = STYLES.map(s => readIconSvg(item.name, s));
    const vmIc = vmIcons.get(item.name);
    const accent = STYLES.map((s, sIdx) => {
      const vt = variantByStyle.get(s);
      if (!vmIc || !vt || !svgFn) return plain[sIdx];
      return svgFn(vmIc, ...vt, 24, { main: null, accent: '#ab12cd' });
    });
    writeDataFile(`one/${item.name}.json`, JSON.stringify({ plain, accent }));
    for (let sIdx = 0; sIdx < STYLES.length; sIdx++) {
      styleBuckets[sIdx].push(toCompactSvg(plain[sIdx], `${item.name}-${STYLES[sIdx]}.svg`));
    }
    if (cat === firstGeneralCat) {
      firstCatPlainSvgs.push(plain[DEFAULT_STYLE_IDX]);
    }
  }
  for (let sIdx = 0; sIdx < STYLES.length; sIdx++) {
    writeDataFile(`${STYLES[sIdx]}/${cat.slug}.json`, JSON.stringify(styleBuckets[sIdx]));
  }
}

const dataHash = dataHasher.digest('hex').slice(0, 8);
fs.renameSync(stagingDir, path.join(dataRoot, dataHash));
const dataBaseUrl = `/icons/d/${dataHash}`;

// 9. Build hashed assets under /a/
const refMap = new Map();
const fontsSrc = path.join(siteDir, 'fonts');
if (!fs.existsSync(fontsSrc)) {
  throw new Error('Missing site/fonts/ directory');
}
const fontBuffers = [];
for (const entry of fs.readdirSync(fontsSrc, { withFileTypes: true })) {
  if (!entry.isFile()) continue;
  const buf = fs.readFileSync(path.join(fontsSrc, entry.name));
  refMap.set(`/fonts/${entry.name}`, writeHashedAsset(entry.name, buf));
  fontBuffers.push(buf);
}

const stylesUrl = writeHashedAsset('styles.json', JSON.stringify(stylesData));
refMap.set('/styles.json', stylesUrl);

const themeJs = fs.readFileSync(path.join(siteDir, 'theme.js'), 'utf8') + '\n';
let mainJs =
  themeJs +
  fs.readFileSync(path.join(siteDir, 'main.js'), 'utf8') +
  '\n' +
  fs.readFileSync(path.join(siteDir, 'main-rest.js'), 'utf8');
mainJs = replaceOnce(mainJs, `'/styles.json'`, `'${stylesUrl}'`, `'/styles.json'`);
const mainJsBuf = Buffer.from(mainJs, 'utf8');
refMap.set('/main.js', writeHashedAsset('main.js', mainJsBuf));

let iconsJs = themeJs + fs.readFileSync(path.join(siteDir, 'icons', 'icons.js'), 'utf8');
iconsJs = replaceOnce(iconsJs, `'/icons/d/DATA_HASH'`, `'${dataBaseUrl}'`, `'/icons/d/DATA_HASH'`);
const iconsJsBuf = Buffer.from(iconsJs, 'utf8');
refMap.set('/icons.js', writeHashedAsset('icons.js', iconsJsBuf));

let baseCss = applyFontRefs(fs.readFileSync(path.join(siteDir, 'base.css'), 'utf8'), refMap);
const darkMatch = baseCss.match(/\/\*dark\*\/([\s\S]*?)\/\*end dark\*\//);
if (!darkMatch) {
  throw new Error('Missing /*dark*/.../*end dark*/ block in site/base.css');
}
baseCss = `${baseCss}\n@media (prefers-color-scheme: dark){:root:not([data-theme=light]){${darkMatch[1].trim()}}}\n`;
const baseCssBuf = Buffer.from(baseCss, 'utf8');
refMap.set('/base.css', writeHashedAsset('base.css', baseCssBuf));

const landingCss = applyFontRefs(
  fs.readFileSync(path.join(siteDir, 'landing.css'), 'utf8') +
    '\n' +
    fs.readFileSync(path.join(siteDir, 'landing-rest.css'), 'utf8'),
  refMap,
);
const landingCssBuf = Buffer.from(landingCss, 'utf8');
refMap.set('/landing.css', writeHashedAsset('landing.css', landingCssBuf));

const iconsCss = applyFontRefs(fs.readFileSync(path.join(siteDir, 'icons', 'icons.css'), 'utf8'), refMap);
const iconsCssBuf = Buffer.from(iconsCss, 'utf8');
refMap.set('/icons.css', writeHashedAsset('icons.css', iconsCssBuf));

// Optional favicon-48.png and apple-touch-icon.png
const extraIconLines = [];
const favicon48Src = path.join(siteDir, 'favicon-48.png');
if (fs.existsSync(favicon48Src)) {
  fs.copyFileSync(favicon48Src, path.join(distDir, 'favicon-48.png'));
  extraIconLines.push('<link rel="icon" type="image/png" sizes="48x48" href="/favicon-48.png">');
}
const appleIconSrc = path.join(siteDir, 'apple-touch-icon.png');
if (fs.existsSync(appleIconSrc)) {
  fs.copyFileSync(appleIconSrc, path.join(distDir, 'apple-touch-icon.png'));
  extraIconLines.push('<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">');
}
const extraIconsMarkup = extraIconLines.length ? `\n${extraIconLines.join('\n')}` : '';

function applyAssetRefs(source) {
  let out = source;
  for (const [oldRef, newRef] of refMap.entries()) {
    out = out.replaceAll(oldRef, newRef);
  }
  return out;
}

// 10. Render dist/index.html
let html = replaceIconPlaceholders(fs.readFileSync(path.join(siteDir, 'index.html'), 'utf8'));
for (const [token, value] of Object.entries({
  '{{NAME}}': escapeAttr(NAME),
  '{{MARK}}': MARK,
  '{{TOTAL}}': totalFormatted,
  '{{LOGOS}}': logosFormatted,
  '{{SYMBOLS}}': symbolsMarkup,
  '{{FIELD}}': fieldMarkup,
  '{{PLATES}}': platesMarkup,
  '{{TRY}}': tryMarkup,
  '{{LOGO_WALL}}': logoWallMarkup,
  '{{SITE}}': SITE,
  '{{EXTRA_ICONS}}': extraIconsMarkup,
})) {
  html = html.replaceAll(token, value);
}
html = applyAssetRefs(html);
if (html.includes('{{')) {
  throw new Error(`Unreplaced placeholder remaining in dist/index.html: ${html.match(/\{\{[^}]*\}\}/)?.[0] || '{{'}`);
}
const indexHtmlBuf = Buffer.from(html, 'utf8');
fs.writeFileSync(path.join(distDir, 'index.html'), indexHtmlBuf);

// 11. Render dist/404.html
let notFoundHtml = replaceIconPlaceholders(fs.readFileSync(path.join(siteDir, '404.html'), 'utf8'));
for (const [token, value] of Object.entries({
  '{{NAME}}': escapeAttr(NAME),
  '{{MARK}}': MARK,
  '{{SITE}}': SITE,
  '{{EXTRA_ICONS}}': extraIconsMarkup,
})) {
  notFoundHtml = notFoundHtml.replaceAll(token, value);
}
notFoundHtml = applyAssetRefs(notFoundHtml);
if (notFoundHtml.includes('{{')) {
  throw new Error(`Unreplaced placeholder remaining in dist/404.html: ${notFoundHtml.match(/\{\{[^}]*\}\}/)?.[0] || '{{'}`);
}
fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf8');

// 12. Render dist/icons/index.html
const catListMarkup =
  `<button type="button" class="cat-btn" data-filter="all" aria-pressed="true"><span class="cat-name">All</span><span class="cat-count">${generalCount}</span></button>` +
  categories
    .map(cat => {
      const hiddenAttr = cat.kind === 'general' ? '' : ' hidden';
      return `<button type="button" class="cat-btn" data-filter="${escapeAttr(cat.slug)}" aria-pressed="false"${hiddenAttr}><span class="cat-name">${escapeAttr(cat.name)}</span><span class="cat-count">${cat.items.length}</span></button>`;
    })
    .join('');

const catPillsMarkup =
  `<button type="button" class="cat-pill" data-filter="all" aria-pressed="true"><span>All</span><span class="cat-count">${generalCount}</span></button>` +
  categories
    .map(cat => {
      const hiddenAttr = cat.kind === 'general' ? '' : ' hidden';
      return `<button type="button" class="cat-pill" data-filter="${escapeAttr(cat.slug)}" aria-pressed="false"${hiddenAttr}><span>${escapeAttr(cat.name)}</span><span class="cat-count">${cat.items.length}</span></button>`;
    })
    .join('');

const maskSeq = { n: 0 };
const firstTiles = firstGeneralCat.items
  .map((item, ci) => {
    const svgHtml = uniquifyMasks(toCompactSvg(firstCatPlainSvgs[ci], `${item.name}-${DEFAULT_STYLE}.svg`), maskSeq);
    const label = item.kind === 'brand' ? `${item.name}, brand` : item.name;
    return `<button type="button" class="icon-tile" data-name="${escapeAttr(item.name)}" data-ci="${ci}" tabindex="${ci === 0 ? '0' : '-1'}" aria-pressed="false" aria-label="${escapeAttr(label)}"><span class="ic-art" aria-hidden="true">${svgHtml}</span><span class="ic-name" title="${escapeAttr(item.name)}">${escapeAttr(item.name)}</span></button>`;
  })
  .join('');

const firstCatSectionMarkup =
  `<section class="cat-sec" data-slug="${escapeAttr(firstGeneralCat.slug)}" data-cat="${escapeAttr(firstGeneralCat.name)}" data-filled="1" data-filled-style="${DEFAULT_STYLE}">` +
  `<div class="cat-head"><h2>${escapeAttr(firstGeneralCat.name)}</h2><span>${firstGeneralCat.items.length}</span></div>` +
  `<div class="icon-grid">${firstTiles}</div></section>`;

let iconsHtml = replaceIconPlaceholders(fs.readFileSync(path.join(siteDir, 'icons', 'index.html'), 'utf8'));
for (const [token, value] of Object.entries({
  '{{NAME}}': escapeAttr(NAME),
  '{{MARK}}': MARK,
  '{{TOTAL}}': totalFormatted,
  '{{ICONS_COUNT}}': String(generalCount),
  '{{BRANDS_COUNT}}': String(brandsTabCount),
  '{{CAT_LIST}}': catListMarkup,
  '{{CAT_PILLS}}': catPillsMarkup,
  '{{FIRST_CAT_SECTION}}': firstCatSectionMarkup,
  '{{INDEX_PRELOAD}}': `<link rel="preload" href="${dataBaseUrl}/index.json" as="fetch" crossorigin>`,
  '{{SITE}}': SITE,
  '{{EXTRA_ICONS}}': extraIconsMarkup,
})) {
  iconsHtml = iconsHtml.replaceAll(token, value);
}
iconsHtml = applyAssetRefs(iconsHtml);
if (iconsHtml.includes('{{')) {
  throw new Error(`Unreplaced placeholder remaining in dist/icons/index.html: ${iconsHtml.match(/\{\{[^}]*\}\}/)?.[0] || '{{'}`);
}
if (/\sstyle="/i.test(iconsHtml)) {
  throw new Error('dist/icons/index.html must not contain inline style attributes');
}
const iconsHtmlBuf = Buffer.from(iconsHtml, 'utf8');
fs.writeFileSync(path.join(distDir, 'icons', 'index.html'), iconsHtmlBuf);

// 13. Verify inline theme script CSP sha256 hash in vercel.json across all pages
const indexInlineScript = extractInlineScript(html, 'dist/index.html');
const notFoundInlineScript = extractInlineScript(notFoundHtml, 'dist/404.html');
const iconsInlineScript = extractInlineScript(iconsHtml, 'dist/icons/index.html');
if (indexInlineScript !== notFoundInlineScript || indexInlineScript !== iconsInlineScript) {
  throw new Error('Inline theme script differs between index.html, 404.html and icons/index.html');
}
const themeScriptHash = crypto.createHash('sha256').update(indexInlineScript, 'utf8').digest('base64');
const expectedCspSource = `'sha256-${themeScriptHash}'`;
const vercelJsonText = fs.readFileSync(path.join(rootDir, 'vercel.json'), 'utf8');
if (!vercelJsonText.includes(expectedCspSource)) {
  throw new Error(`vercel.json is missing CSP hash for inline theme script. Add: ${expectedCspSource}`);
}

// 14. Copy static files and write robots.txt, sitemap.xml
fs.copyFileSync(path.join(siteDir, 'favicon.svg'), path.join(distDir, 'favicon.svg'));
const ogSrc = path.join(siteDir, 'og.png');
if (fs.existsSync(ogSrc)) {
  fs.copyFileSync(ogSrc, path.join(distDir, 'og.png'));
}

fs.writeFileSync(
  path.join(distDir, 'robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`,
  'utf8',
);

fs.writeFileSync(
  path.join(distDir, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${SITE}/</loc></url>\n  <url><loc>${SITE}/icons</loc></url>\n</urlset>\n`,
  'utf8',
);

// 15. Enforce first-load gzip budgets
const gzipBytes = buf => zlib.gzipSync(buf).length;
const kb = bytes => `${(bytes / 1024).toFixed(1)} KB`;

const htmlGz = gzipBytes(indexHtmlBuf);
const baseCssGz = gzipBytes(baseCssBuf);
const landingCssGz = gzipBytes(landingCssBuf);
const mainJsGz = gzipBytes(mainJsBuf);
const fontGz = fontBuffers.reduce((sum, buf) => sum + gzipBytes(buf), 0);
const totalGz = htmlGz + baseCssGz + landingCssGz + mainJsGz + fontGz;

console.log(
  `First load gzip (/): ${kb(totalGz)} (html ${kb(htmlGz)}, base.css ${kb(baseCssGz)}, landing.css ${kb(landingCssGz)}, main.js ${kb(mainJsGz)}, font ${kb(fontGz)})`,
);
if (totalGz > FIRST_LOAD_GZIP_LIMIT) {
  throw new Error(`First load gzip size (/) ${kb(totalGz)} exceeds limit of ${kb(FIRST_LOAD_GZIP_LIMIT)}`);
}

const iconsHtmlGz = gzipBytes(iconsHtmlBuf);
const iconsCssGz = gzipBytes(iconsCssBuf);
const iconsJsGz = gzipBytes(iconsJsBuf);
const indexJsonGz = gzipBytes(indexJsonBuf);
const iconsTotalGz = iconsHtmlGz + baseCssGz + iconsCssGz + iconsJsGz + fontGz + indexJsonGz;

console.log(
  `First load gzip (/icons): ${kb(iconsTotalGz)} (html ${kb(iconsHtmlGz)}, base.css ${kb(baseCssGz)}, icons.css ${kb(iconsCssGz)}, icons.js ${kb(iconsJsGz)}, font ${kb(fontGz)}, index.json ${kb(indexJsonGz)})`,
);
if (iconsTotalGz > ICONS_GZIP_LIMIT) {
  throw new Error(`First load gzip size (/icons) ${kb(iconsTotalGz)} exceeds limit of ${kb(ICONS_GZIP_LIMIT)}`);
}

console.log(`Built dist/ (${totalFormatted} icons, ${logosFormatted} logos, ${categories.length} categories, data hash ${dataHash}).`);
