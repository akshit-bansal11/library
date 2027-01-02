import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const siteDir = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(siteDir, '..');
const iconsDir = path.join(rootDir, 'icons');
const distDir = path.join(rootDir, 'dist');
const assetsDir = path.join(distDir, 'a');

const NAME = 'Library';
const markPath = path.join(siteDir, 'mark.svg');
const MARK = fs.existsSync(markPath) ? fs.readFileSync(markPath, 'utf8').trim() : '';

const SITE = (
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'https://library-alpha-beryl.vercel.app')
).replace(/\/+$/, '');

const FIRST_LOAD_GZIP_LIMIT = 130 * 1024;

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

function replaceIconPlaceholders(html) {
  return html.replace(/\{\{ICO:([a-z0-9-]+)\}\}/g, (_, name) =>
    toInlineSvg(readIconSvg(name, 'line-rounded-normal'), `${name}-line-rounded-normal.svg`),
  );
}

function extractInlineScript(html, fileLabel) {
  const matches = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
  if (matches.length !== 1) {
    throw new Error(`Expected exactly 1 inline <script> in ${fileLabel}, found ${matches.length}`);
  }
  return matches[0][1];
}

// 1. Validate icon folders & count TOTAL and LOGOS
const totalCount = fs.readdirSync(iconsDir, { withFileTypes: true }).filter(d => d.isDirectory()).length;
const totalFormatted = totalCount.toLocaleString('en-GB');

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
const logosFormatted = logoCount.toLocaleString('en-GB');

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

// 3. Build {{SYMBOLS}} (camera + arrow-down + every unique field icon)
const symbolNames = [...new Set(['camera', 'arrow-down', ...fieldIcons])];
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
      const isOddRow = r % 2 === 0;
      const classes = ['tile'];
      if (isOddRow) classes.push('odd-row');
      if (isCam) classes.push('cam');
      return `<div class="${classes.join(' ')}"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="#i-${escapeAttr(name)}"></use></svg></div>`;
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
    const cls = isHero ? 'plate is-hero' : 'plate';
    const svg = toInlineSvg(readIconSvg('camera', style), `camera-${style}.svg`);
    return `<div class="${cls}" data-r="${r}" data-c="${c}" data-stack="${stackIdx}" data-style="${style}">${svg}</div>`;
  }),
).join('');

// 6. Build {{TRY}}, {{LOGO_WALL}}, and styles.json data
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

const logoWallMarkup = LOGO_WALL_ICONS.map(name => {
  const inline = toInlineSvg(readIconSvg(name, 'line-rounded-normal'), `${name}-line-rounded-normal.svg`);
  return `<div class="logo-tile"><span class="try-ico">${inline}</span></div>`;
}).join('');

// 7. Recreate dist/ and dist/a/
fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(path.join(distDir, 'icons'), { recursive: true });
fs.mkdirSync(assetsDir, { recursive: true });

// 8. Build hashed assets under /a/
const refMap = new Map();
const fontsSrc = path.join(siteDir, 'fonts');
if (!fs.existsSync(fontsSrc)) {
  throw new Error('Missing site/fonts/ directory');
}
const fontBuffers = [];
for (const entry of fs.readdirSync(fontsSrc, { withFileTypes: true })) {
  if (!entry.isFile()) continue;
  const buf = fs.readFileSync(path.join(fontsSrc, entry.name));
  const hashedUrl = writeHashedAsset(entry.name, buf);
  refMap.set(`/fonts/${entry.name}`, hashedUrl);
  fontBuffers.push(buf);
}

const stylesJsonText = JSON.stringify(stylesData);
const stylesUrl = writeHashedAsset('styles.json', stylesJsonText);
refMap.set('/styles.json', stylesUrl);

let mainJs = fs.readFileSync(path.join(siteDir, 'main.js'), 'utf8');
mainJs = replaceOnce(mainJs, `'/styles.json'`, `'${stylesUrl}'`, `'/styles.json'`);
const mainJsBuf = Buffer.from(mainJs, 'utf8');
const mainUrl = writeHashedAsset('main.js', mainJsBuf);
refMap.set('/main.js', mainUrl);

let baseCss = fs.readFileSync(path.join(siteDir, 'base.css'), 'utf8');
for (const [oldRef, newRef] of refMap.entries()) {
  if (oldRef.startsWith('/fonts/')) {
    baseCss = baseCss.replaceAll(oldRef, newRef);
  }
}
const darkMatch = baseCss.match(/\/\*dark\*\/([\s\S]*?)\/\*end dark\*\//);
if (!darkMatch) {
  throw new Error('Missing /*dark*/.../*end dark*/ block in site/base.css');
}
const darkBlock = darkMatch[1].trim();
baseCss = `${baseCss}\n@media (prefers-color-scheme: dark){:root:not([data-theme=light]){${darkBlock}}}\n`;
const baseCssBuf = Buffer.from(baseCss, 'utf8');
const baseUrl = writeHashedAsset('base.css', baseCssBuf);
refMap.set('/base.css', baseUrl);

let landingCss = fs.readFileSync(path.join(siteDir, 'landing.css'), 'utf8');
for (const [oldRef, newRef] of refMap.entries()) {
  if (oldRef.startsWith('/fonts/')) {
    landingCss = landingCss.replaceAll(oldRef, newRef);
  }
}
const landingCssBuf = Buffer.from(landingCss, 'utf8');
const landingUrl = writeHashedAsset('landing.css', landingCssBuf);
refMap.set('/landing.css', landingUrl);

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

// 9. Render index.html
let html = fs.readFileSync(path.join(siteDir, 'index.html'), 'utf8');
html = replaceIconPlaceholders(html);
const replacements = {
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
};
for (const [token, value] of Object.entries(replacements)) {
  html = html.replaceAll(token, value);
}
html = applyAssetRefs(html);
if (html.includes('{{')) {
  const leftover = html.match(/\{\{[^}]*\}\}/)?.[0] || '{{';
  throw new Error(`Unreplaced placeholder remaining in dist/index.html: ${leftover}`);
}
const indexHtmlBuf = Buffer.from(html, 'utf8');
fs.writeFileSync(path.join(distDir, 'index.html'), indexHtmlBuf);

// 10. Render 404.html
let notFoundHtml = fs.readFileSync(path.join(siteDir, '404.html'), 'utf8');
notFoundHtml = replaceIconPlaceholders(notFoundHtml);
const notFoundReplacements = {
  '{{NAME}}': escapeAttr(NAME),
  '{{MARK}}': MARK,
  '{{SITE}}': SITE,
  '{{EXTRA_ICONS}}': extraIconsMarkup,
};
for (const [token, value] of Object.entries(notFoundReplacements)) {
  notFoundHtml = notFoundHtml.replaceAll(token, value);
}
notFoundHtml = applyAssetRefs(notFoundHtml);
if (notFoundHtml.includes('{{')) {
  const leftover = notFoundHtml.match(/\{\{[^}]*\}\}/)?.[0] || '{{';
  throw new Error(`Unreplaced placeholder remaining in dist/404.html: ${leftover}`);
}
fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf8');

// 11. Verify inline theme script CSP sha256 hash in vercel.json
const indexInlineScript = extractInlineScript(html, 'dist/index.html');
const notFoundInlineScript = extractInlineScript(notFoundHtml, 'dist/404.html');
if (indexInlineScript !== notFoundInlineScript) {
  throw new Error('Inline theme script differs between index.html and 404.html');
}
const themeScriptHash = crypto.createHash('sha256').update(indexInlineScript, 'utf8').digest('base64');
const expectedCspSource = `'sha256-${themeScriptHash}'`;
const vercelJsonText = fs.readFileSync(path.join(rootDir, 'vercel.json'), 'utf8');
if (!vercelJsonText.includes(expectedCspSource)) {
  throw new Error(`vercel.json is missing CSP hash for inline theme script. Add: ${expectedCspSource}`);
}

// 12. Build dist/icons/index.html with exact replacements
let galleryHtml = fs.readFileSync(path.join(iconsDir, 'index.html'), 'utf8');
galleryHtml = replaceOnce(
  galleryHtml,
  '<h1>Library</h1>',
  `<h1><a href="/" style="color:inherit;text-decoration:none">${escapeAttr(NAME)}</a></h1>`,
  '<h1>Library</h1>',
);
galleryHtml = replaceOnce(
  galleryHtml,
  '<title>Library</title>',
  `<title>Browse all icons | ${escapeAttr(NAME)}</title>\n<meta name="description" content="Browse and search ${totalFormatted} free SVG icons in 16 matching styles. Plain SVG, MIT licence.">\n<link rel="canonical" href="${SITE}/icons">\n<link rel="icon" type="image/svg+xml" href="/favicon.svg">${extraIconsMarkup}`,
  '<title>Library</title>',
);
fs.writeFileSync(path.join(distDir, 'icons', 'index.html'), galleryHtml, 'utf8');

// 13. Copy static files and write robots.txt, sitemap.xml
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

// 14. Enforce first-load gzip budget (HTML + CSS + JS + font)
const gzipBytes = buf => zlib.gzipSync(buf).length;
const htmlGz = gzipBytes(indexHtmlBuf);
const baseCssGz = gzipBytes(baseCssBuf);
const landingCssGz = gzipBytes(landingCssBuf);
const mainJsGz = gzipBytes(mainJsBuf);
const fontGz = fontBuffers.reduce((sum, buf) => sum + gzipBytes(buf), 0);
const totalGz = htmlGz + baseCssGz + landingCssGz + mainJsGz + fontGz;
const kb = bytes => `${(bytes / 1024).toFixed(1)} KB`;

console.log(
  `First load gzip: ${kb(totalGz)} (html ${kb(htmlGz)}, base.css ${kb(baseCssGz)}, landing.css ${kb(landingCssGz)}, main.js ${kb(mainJsGz)}, font ${kb(fontGz)})`,
);
if (totalGz > FIRST_LOAD_GZIP_LIMIT) {
  throw new Error(`First load gzip size ${kb(totalGz)} exceeds limit of ${kb(FIRST_LOAD_GZIP_LIMIT)}`);
}

console.log(`Built dist/ (${totalFormatted} icons, ${logosFormatted} logos, ${fieldIcons.length} field icons, ${TRY_ICONS.length} try icons, ${LOGO_WALL_ICONS.length} wall logos).`);
