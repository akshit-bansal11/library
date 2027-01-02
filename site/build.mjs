import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const siteDir = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(siteDir, '..');
const iconsDir = path.join(rootDir, 'icons');
const distDir = path.join(rootDir, 'dist');

const SITE = (process.env.SITE_URL || 'https://library-ab11.vercel.app').replace(/\/+$/, '');

const WEIGHTS = ['thin', 'line', 'bold', 'solid'];
const COMBOS = [
  ['rounded', 'normal'],
  ['rounded', 'duo'],
  ['sharp', 'normal'],
  ['sharp', 'duo'],
];
const STYLES = WEIGHTS.flatMap(w => COMBOS.map(([c, t]) => `${w}-${c}-${t}`));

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

const TRY_ICONS = [
  'camera', 'heart', 'bell', 'house', 'search', 'mail',
  'calendar', 'lock', 'star', 'cloud', 'rocket', 'music',
  'map', 'gift', 'sun', 'moon', 'folder', 'code',
  'wallet', 'phone', 'globe', 'trophy', 'leaf', 'book',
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
  const { openAttrs, inner } = parseSvg(svgText, `${name}-line-rounded-normal.svg`);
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

function replaceOnce(source, target, replacement, label) {
  const parts = source.split(target);
  if (parts.length !== 2) {
    throw new Error(`Expected "${label}" to appear exactly once, found ${parts.length - 1}`);
  }
  return parts[0] + replacement + parts[1];
}

// 1. Validate icon folders & count TOTAL and LOGOS
const totalCount = fs.readdirSync(iconsDir, { withFileTypes: true }).filter(d => d.isDirectory()).length;
const totalFormatted = totalCount.toLocaleString('en-US');

const iconListText = fs.readFileSync(path.join(rootDir, 'icon-list.txt'), 'utf8');
let logoCount = 0;
for (const rawLine of iconListText.split(/\r?\n/)) {
  const line = rawLine.trim();
  if (!line || line.startsWith('#')) continue;
  const [, category = ''] = line.split('|');
  const cat = category.trim();
  if (cat.endsWith(' logos') && cat !== 'My project logos') {
    logoCount++;
  }
}
const logosFormatted = logoCount.toLocaleString('en-US');

// 2. Resolve FIELD icons (skip optional names with ? whose folder is missing)
const fieldIcons = [];
for (const raw of FIELD_RAW) {
  const optional = raw.endsWith('?');
  const name = optional ? raw.slice(0, -1) : raw;
  const dir = path.join(iconsDir, name);
  if (optional && !fs.existsSync(dir)) {
    continue;
  }
  if (!fs.existsSync(dir)) {
    throw new Error(`Missing icon folder: icons/${name}`);
  }
  fieldIcons.push(name);
}

// 3. Build {{SYMBOLS}} (camera + every unique field icon)
const symbolNames = [...new Set(['camera', ...fieldIcons])];
const symbolsMarkup = `<svg class="sr-defs" aria-hidden="true" focusable="false">${symbolNames
  .map(name => toSymbol(name, readIconSvg(name, 'line-rounded-normal')))
  .join('')}</svg>`;

// 4. Build {{FIELD}} (18 x 12 grid, camera at column 10 row 7, no adjacent duplicates)
const COLS = 18;
const ROWS = 12;
const CAM_R = 6; // 0-indexed row 7
const CAM_C = 9; // 0-indexed column 10
const grid = Array.from({ length: ROWS }, () => Array(COLS).fill(null));
grid[CAM_R][CAM_C] = 'camera';

const NEIGHBOURS = [
  [-1, 0], [1, 0], [0, -1], [0, 1],
  [-1, -1], [-1, 1], [1, -1], [1, 1],
];

const n = fieldIcons.length;
let cursor = 0;
let cycle = 0;

for (let r = 0; r < ROWS; r++) {
  for (let c = 0; c < COLS; c++) {
    if (grid[r][c] !== null) continue;
    let chosen = null;
    for (let attempt = 0; attempt < n; attempt++) {
      const idx = (cursor + cycle * 13 + attempt) % n;
      const candidate = fieldIcons[idx];
      const collides = NEIGHBOURS.some(([dr, dc]) => {
        const nr = r + dr;
        const nc = c + dc;
        return nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS && grid[nr][nc] === candidate;
      });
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
      const isCam = r === CAM_R && c === CAM_C;
      const cls = isCam ? 'tile cam' : 'tile';
      return `<div class="${cls}"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="#i-${escapeAttr(name)}"></use></svg></div>`;
    }),
  )
  .join('');

// 5. Build {{PLATES}} (16 camera styles in row x col order; line-rounded-normal on top)
const nonHeroStack = [];
let slot = 14;
for (let r = 0; r < WEIGHTS.length; r++) {
  for (let c = 0; c < COMBOS.length; c++) {
    const style = `${WEIGHTS[r]}-${COMBOS[c][0]}-${COMBOS[c][1]}`;
    if (style === 'line-rounded-normal') {
      nonHeroStack.push(15);
    } else {
      nonHeroStack.push(slot--);
    }
  }
}

const platesMarkup = WEIGHTS.flatMap((w, r) =>
  COMBOS.map(([co, t], c) => {
    const i = r * COMBOS.length + c;
    const style = `${w}-${co}-${t}`;
    const stackIdx = nonHeroStack[i];
    const isHero = style === 'line-rounded-normal';
    const isBase = stackIdx === 0;
    const cls = ['plate', isHero ? 'is-hero' : '', isBase ? 'is-base' : ''].filter(Boolean).join(' ');
    const svg = toInlineSvg(readIconSvg('camera', style), `camera-${style}.svg`);
    return `<div class="${cls}" data-r="${r}" data-c="${c}" data-stack="${stackIdx}" data-style="${style}">${svg}</div>`;
  }),
).join('');

// 6. Build {{TRY}} and dist/styles.json
const stylesData = {};
const tryMarkup = TRY_ICONS.map(name => {
  stylesData[name] = {};
  for (const style of STYLES) {
    stylesData[name][style] = readIconSvg(name, style);
  }
  const inline = toInlineSvg(stylesData[name]['line-rounded-normal'], `${name}-line-rounded-normal.svg`);
  const label = humanName(name);
  return `<button type="button" class="try-tile" data-icon="${escapeAttr(name)}" aria-label="Copy ${escapeAttr(label)} SVG"><span class="try-ico">${inline}</span><span class="try-name">${escapeAttr(label)}</span><span class="try-fb" aria-hidden="true">Copied</span></button>`;
}).join('');

// 7. Recreate dist/
fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(path.join(distDir, 'icons'), { recursive: true });

// 8. Render index.html
let html = fs.readFileSync(path.join(siteDir, 'index.html'), 'utf8');
const replacements = {
  '{{TOTAL}}': totalFormatted,
  '{{LOGOS}}': logosFormatted,
  '{{SYMBOLS}}': symbolsMarkup,
  '{{FIELD}}': fieldMarkup,
  '{{PLATES}}': platesMarkup,
  '{{TRY}}': tryMarkup,
  '{{SITE}}': SITE,
};
for (const [token, value] of Object.entries(replacements)) {
  html = html.replaceAll(token, value);
}
if (html.includes('{{')) {
  const leftover = html.match(/\{\{[^}]*\}\}/)?.[0] || '{{';
  throw new Error(`Unreplaced placeholder remaining in dist/index.html: ${leftover}`);
}
fs.writeFileSync(path.join(distDir, 'index.html'), html, 'utf8');

// 9. Build dist/icons/index.html with exact replacements
let galleryHtml = fs.readFileSync(path.join(iconsDir, 'index.html'), 'utf8');
galleryHtml = replaceOnce(
  galleryHtml,
  '<h1>Library</h1>',
  '<h1><a href="/" style="color:inherit;text-decoration:none">Library</a></h1>',
  '<h1>Library</h1>',
);
galleryHtml = replaceOnce(
  galleryHtml,
  '<title>Library</title>',
  `<title>Browse all icons | Library</title>\n<meta name="description" content="Browse and search ${totalFormatted} free SVG icons in 16 matching styles. Plain SVG, MIT licence.">\n<link rel="canonical" href="${SITE}/icons">\n<link rel="icon" type="image/svg+xml" href="/favicon.svg">`,
  '<title>Library</title>',
);
fs.writeFileSync(path.join(distDir, 'icons', 'index.html'), galleryHtml, 'utf8');

// 10. Copy static files and write styles.json, robots.txt, sitemap.xml
for (const file of ['style.css', 'main.js', 'favicon.svg', '404.html']) {
  fs.copyFileSync(path.join(siteDir, file), path.join(distDir, file));
}

const fontsSrc = path.join(siteDir, 'fonts');
if (!fs.existsSync(fontsSrc)) {
  throw new Error('Missing site/fonts/ directory');
}
fs.cpSync(fontsSrc, path.join(distDir, 'fonts'), { recursive: true });

const ogSrc = path.join(siteDir, 'og.png');
if (fs.existsSync(ogSrc)) {
  fs.copyFileSync(ogSrc, path.join(distDir, 'og.png'));
}

fs.writeFileSync(path.join(distDir, 'styles.json'), JSON.stringify(stylesData), 'utf8');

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

console.log(`Built dist/ (${totalFormatted} icons, ${logosFormatted} logos, ${fieldIcons.length} field icons, ${TRY_ICONS.length} try icons).`);
