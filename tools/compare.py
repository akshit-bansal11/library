"""Compare our brand icons with the originals on https://svgl.app/library/. Runs in GitHub Actions. Needs Chrome.

Usage: python tools/compare.py name ...|all               sheets and scores for the names with an S: source, after build.py
       python tools/compare.py --originals <list file>    the originals as pictures and as numbers in our 24 grid
A line of the list file is name|category|svg url|title|site. Output goes to review/. The originals are never committed.
"""
import base64
import concurrent.futures
import html
import json
import pathlib
import re
import secrets
import sys
import tempfile
import time
import urllib.request

from build import ICONS, ROOT, read, run_chrome

REVIEW = ROOT / "review"
LIBRARY = "https://svgl.app/library/"
STYLES = ["line-rounded-normal", "thin-rounded-normal", "bold-rounded-normal", "solid-rounded-normal",
          "line-rounded-duo", "bold-rounded-duo", "solid-rounded-duo", "line-sharp-normal", "solid-sharp-normal"]
NAME = re.compile(r"[a-z0-9-]+")  # a name becomes part of a file path
FILE = re.compile(r"[\w.-]+\.svg", re.ASCII)
OFF = "--host-resolver-rules=MAP * ~NOTFOUND"  # the pages below never need the network
GROUND = "#a8a8a8"  # white and black marks both show on it


def csp(nonce=None):
    """Nothing loads but inline styles and data: pictures; a script runs only with this run's nonce."""
    script = f" script-src 'nonce-{nonce}';" if nonce else ""
    return ('<meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src \'none\';'
            f"{script} style-src 'unsafe-inline'; img-src data:\">")


# Each original is parsed into a frame whose sandbox runs no script; only this script, outside it, reads the frame.
GEOMETRY = r"""
const XLINK = 'http://www.w3.org/1999/xlink', SVGNS = 'http://www.w3.org/2000/svg';
const ELEMENTS = new Set('svg g defs symbol use path rect circle ellipse line polyline polygon linearGradient radialGradient stop clipPath mask title style'.split(' '));
const ATTRIBUTES = new Set(('id class style d points x y x1 y1 x2 y2 cx cy r rx ry fx fy fr width height viewBox preserveAspectRatio transform ' +
  'gradientTransform gradientUnits spreadMethod offset stop-color stop-opacity fill fill-opacity fill-rule stroke stroke-width stroke-opacity ' +
  'stroke-linecap stroke-linejoin stroke-miterlimit stroke-dasharray stroke-dashoffset opacity color display visibility clip-path clip-rule ' +
  'clipPathUnits mask mask-type maskUnits maskContentUnits vector-effect').split(' '));
const href = e => e.getAttribute('href') || e.getAttributeNS(XLINK, 'href') || '';
const num = v => parseFloat(v) || 0;

/* Path data -> [[command, x, y, ...]] with only absolute M L C Q Z. */
function segments(d) {
  const out = [];
  let i = 0, cmd = '', x = 0, y = 0, sx = 0, sy = 0, cx = 0, cy = 0, last = '';
  const skip = () => { while (/[\s,]/.test(d[i] || '')) i++; };
  const read = () => { skip(); const m = /^[-+]?(\d+\.?\d*|\.\d+)([eE][-+]?\d+)?/.exec(d.slice(i, i + 40)); if (!m) throw 0; i += m[0].length; return +m[0]; };
  const flag = () => { skip(); const c = d[i++]; if (c !== '0' && c !== '1') throw 0; return +c; };
  try {
    for (;;) {
      skip();
      if (i >= d.length) break;
      if (/[a-z]/i.test(d[i])) cmd = d[i++]; else if (!cmd || /z/i.test(cmd)) break;
      const c = cmd.toUpperCase(), rel = cmd !== c, X = () => read() + (rel ? x : 0), Y = () => read() + (rel ? y : 0);
      if (c === 'Z') { out.push(['Z']); x = sx; y = sy; }
      else if (c === 'M') { x = sx = X(); y = sy = Y(); out.push(['M', x, y]); cmd = rel ? 'l' : 'L'; }
      else if (c === 'L' || c === 'H' || c === 'V') { const nx = c === 'V' ? x : X(), ny = c === 'H' ? y : Y(); x = nx; y = ny; out.push(['L', x, y]); }
      else if (c === 'C' || c === 'S') {
        const a = c === 'C' ? [X(), Y()] : last === 'C' ? [2 * x - cx, 2 * y - cy] : [x, y], b = [X(), Y()], e = [X(), Y()];
        out.push(['C', ...a, ...b, ...e]); [cx, cy] = b; [x, y] = e;
      } else if (c === 'Q' || c === 'T') {
        const a = c === 'Q' ? [X(), Y()] : last === 'Q' ? [2 * x - cx, 2 * y - cy] : [x, y], e = [X(), Y()];
        out.push(['Q', ...a, ...e]); [cx, cy] = a; [x, y] = e;
      } else if (c === 'A') {
        const rx = read(), ry = read(), turn = read(), large = flag(), sweep = flag(), ex = X(), ey = Y();
        out.push(...arc(x, y, Math.abs(rx), Math.abs(ry), turn * Math.PI / 180, large, sweep, ex, ey)); x = ex; y = ey;
      } else break;
      last = 'CS'.includes(c) ? 'C' : 'QT'.includes(c) ? 'Q' : '';
    }
  } catch (e) { if (e !== 0) throw e; }
  return out;
}
/* One arc as cubics (SVG 1.1 F.6.5). */
function arc(x1, y1, rx, ry, phi, large, sweep, x2, y2) {
  if (x1 === x2 && y1 === y2) return [];
  if (!rx || !ry) return [['L', x2, y2]];
  const cos = Math.cos(phi), sin = Math.sin(phi);
  const px = cos * (x1 - x2) / 2 + sin * (y1 - y2) / 2, py = -sin * (x1 - x2) / 2 + cos * (y1 - y2) / 2;
  const grow = Math.sqrt(Math.max(1, px * px / (rx * rx) + py * py / (ry * ry)));
  rx *= grow; ry *= grow;
  const den = rx * rx * py * py + ry * ry * px * px;
  const f = (large === sweep ? -1 : 1) * Math.sqrt(Math.max(0, (rx * rx * ry * ry - den) / den));
  const qx = f * rx * py / ry, qy = -f * ry * px / rx;
  const cx = cos * qx - sin * qy + (x1 + x2) / 2, cy = sin * qx + cos * qy + (y1 + y2) / 2;
  const start = Math.atan2((py - qy) / ry, (px - qx) / rx);
  let sweepBy = Math.atan2((-py - qy) / ry, (-px - qx) / rx) - start;
  if (!sweep && sweepBy > 0) sweepBy -= 2 * Math.PI;
  if (sweep && sweepBy < 0) sweepBy += 2 * Math.PI;
  const parts = Math.ceil(Math.abs(sweepBy) / (Math.PI / 2) - 1e-9) || 1, step = sweepBy / parts, k = 4 / 3 * Math.tan(step / 4);
  const at = (u, v) => [cx + rx * u * cos - ry * v * sin, cy + rx * u * sin + ry * v * cos];
  return Array.from({ length: parts }, (_, n) => {
    const a = start + n * step, b = a + step;
    return ['C', ...at(Math.cos(a) - k * Math.sin(a), Math.sin(a) + k * Math.cos(a)),
      ...at(Math.cos(b) + k * Math.sin(b), Math.sin(b) - k * Math.cos(b)), ...at(Math.cos(b), Math.sin(b))];
  });
}
/* A basic shape as path data, from its resolved lengths. */
function shapeData(e) {
  const v = n => e[n].baseVal.value;
  if (e.localName === 'path') return e.getAttribute('d') || '';
  if (e.localName === 'line') return `M${v('x1')} ${v('y1')}L${v('x2')} ${v('y2')}`;
  if (e.localName === 'circle' || e.localName === 'ellipse') {
    const x = v('cx'), y = v('cy'), rx = e.localName === 'circle' ? v('r') : v('rx'), ry = e.localName === 'circle' ? rx : v('ry');
    return rx && ry ? `M${x - rx} ${y}A${rx} ${ry} 0 1 0 ${x + rx} ${y}A${rx} ${ry} 0 1 0 ${x - rx} ${y}Z` : '';
  }
  if (e.localName === 'rect') {
    const x = v('x'), y = v('y'), w = v('width'), h = v('height');
    if (!w || !h) return '';
    let rx = e.hasAttribute('rx') ? v('rx') : null, ry = e.hasAttribute('ry') ? v('ry') : null;
    rx = Math.min(w / 2, rx ?? ry ?? 0); ry = Math.min(h / 2, ry ?? rx);
    if (!rx || !ry) return `M${x} ${y}H${x + w}V${y + h}H${x}Z`;
    const a = `A${rx} ${ry} 0 0 1`;
    return `M${x + rx} ${y}H${x + w - rx}${a} ${x + w} ${y + ry}V${y + h - ry}${a} ${x + w - rx} ${y + h}H${x + rx}${a} ${x} ${y + h - ry}V${y + ry}${a} ${x + rx} ${y}Z`;
  }
  const p = (e.getAttribute('points') || '').match(/[-+]?(\d+\.?\d*|\.\d+)([eE][-+]?\d+)?/g) || [];
  return p.length < 4 ? '' : 'M' + p.slice(0, p.length - p.length % 2).join(' ') + (e.localName === 'polygon' ? 'Z' : '');
}
/* Every segment sampled, one point list per subpath: for the box and the area. */
function samples(segs) {
  const loops = [];
  let cur = [], start = [0, 0], at = [0, 0];
  for (const [c, ...p] of segs) {
    if (c === 'Z') { at = start; continue; }
    const pts = [at];
    for (let i = 0; i < p.length; i += 2) pts.push([p[i], p[i + 1]]);
    at = pts[pts.length - 1];
    if (c === 'M') { start = at; cur = [at]; loops.push(cur); continue; }
    for (let s = 1; s <= 16; s++) {
      let q = pts;
      while (q.length > 1) q = q.slice(1).map((b, i) => [q[i][0] + (b[0] - q[i][0]) * s / 16, q[i][1] + (b[1] - q[i][1]) * s / 16]);
      cur.push(q[0]);
    }
  }
  return loops;
}
const area = loop => Math.abs(loop.reduce((s, p, i) => { const q = loop[(i + 1) % loop.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
const hex = c => { const m = c.match(/^rgba?\(([^)]*)\)$/); if (!m) return c; const v = m[1].split(',').map(Number);
  return '#' + v.slice(0, 3).map(n => n.toString(16).padStart(2, '0')).join('') + (v.length > 3 && v[3] < 1 ? ` alpha ${v[3]}` : ''); };

function measure(source) {
  const parsed = new DOMParser().parseFromString(source, 'image/svg+xml');
  if (parsed.querySelector('parsererror') || parsed.documentElement.localName !== 'svg') throw new Error('not parseable SVG');
  /* Only what is listed here reaches the frame. */
  const dropped = new Set();
  for (const e of [...parsed.querySelectorAll('*')]) {
    const ours = e.namespaceURI === SVGNS;
    if (ours && (e.localName === 'a' || e.localName === 'switch')) { e.replaceWith(...e.childNodes); continue; }
    if (!ours || !ELEMENTS.has(e.localName)) {
      if (ours && (e.localName === 'text' || e.localName === 'image')) dropped.add(`has <${e.localName}>: not in the shapes below, look at the picture`);
      e.remove(); continue;
    }
    for (const a of [...e.attributes]) {
      if (a.name === 'xmlns' || a.prefix === 'xmlns') continue;
      if (a.localName === 'href' ? !a.value.startsWith('#') : !ATTRIBUTES.has(a.name)) e.removeAttributeNode(a);
    }
  }
  const frame = document.createElement('iframe');
  frame.setAttribute('sandbox', 'allow-same-origin');  // set before it is in the page, and without allow-scripts
  frame.width = frame.height = 1000;
  document.body.appendChild(frame);
  const doc = frame.contentDocument, win = frame.contentWindow;
  const root = doc.body.appendChild(doc.importNode(parsed.documentElement, true));
  const given = (root.getAttribute('viewBox') || '').split(/[\s,]+/).filter(Boolean).map(Number);
  const view = given.length === 4 ? given : [0, 0, num(root.getAttribute('width')) || 300, num(root.getAttribute('height')) || 150];
  root.setAttribute('viewBox', view.join(' '));
  root.setAttribute('width', view[2]); root.setAttribute('height', view[3]);
  /* <use> becomes a real copy, so its shapes can be measured. */
  for (let n = 0, use; n < 2000 && (use = root.querySelector('use')); n++) {
    const target = root.querySelector('#' + CSS.escape(href(use).slice(1) || '-'));
    const g = doc.createElementNS(root.namespaceURI, 'g');
    for (const a of use.attributes) if (!['href', 'x', 'y', 'width', 'height', 'transform'].includes(a.localName)) g.setAttribute(a.name, a.value);
    g.setAttribute('transform', `${use.getAttribute('transform') || ''} translate(${num(use.getAttribute('x'))} ${num(use.getAttribute('y'))})`);
    if (target && !target.contains(use)) {
      if (target.localName === 'symbol') {
        const inner = g.appendChild(doc.createElementNS(root.namespaceURI, 'svg'));
        for (const a of ['viewBox', 'preserveAspectRatio']) if (target.hasAttribute(a)) inner.setAttribute(a, target.getAttribute(a));
        for (const a of ['width', 'height']) inner.setAttribute(a, use.getAttribute(a) || target.getAttribute(a) || view[a === 'width' ? 2 : 3]);
        for (const c of target.children) inner.appendChild(c.cloneNode(true));
      } else g.appendChild(target.cloneNode(true)).removeAttribute('id');
    }
    use.replaceWith(g);
  }
  const back = root.getScreenCTM().inverse(), shapes = [];
  const paint = value => {
    const ref = value.match(/^url\("?#([^")]+)"?\)/);
    if (!ref) return hex(value);
    let g = root.querySelector('#' + CSS.escape(ref[1]));
    for (let n = 0; g && !g.querySelector('stop') && n < 5; n++) g = root.querySelector('#' + CSS.escape(href(g).slice(1) || '-'));
    const stops = g ? [...g.querySelectorAll('stop')].map(s => hex(win.getComputedStyle(s).stopColor)) : [];
    return stops.length ? `gradient(${stops.join(' ')})` : 'pattern';
  };
  for (const e of root.querySelectorAll('path,rect,circle,ellipse,line,polyline,polygon')) {
    if (e.closest('defs,clipPath,mask,pattern,symbol,marker')) continue;
    const style = win.getComputedStyle(e);
    let opacity = 1, clip = false;
    for (let a = e; a && a !== doc.body; a = a.parentElement) {
      const s = win.getComputedStyle(a);
      if (s.display === 'none') opacity = 0;
      opacity *= +s.opacity;
      if (s.clipPath !== 'none' || s.mask && s.mask !== 'none' && !s.mask.startsWith('none')) clip = true;
    }
    const fill = style.fill === 'none' || !+style.fillOpacity || e.localName === 'line' ? 'none' : paint(style.fill);
    const stroke = style.stroke === 'none' || !+style.strokeOpacity || !num(style.strokeWidth) ? 'none' : paint(style.stroke);
    if (!opacity || style.visibility !== 'visible' || fill === 'none' && stroke === 'none') continue;
    const m = back.multiply(e.getScreenCTM());
    const segs = segments(shapeData(e)).map(([c, ...p]) => {
      const out = [c];
      for (let i = 0; i < p.length; i += 2) out.push(m.a * p[i] + m.c * p[i + 1] + m.e, m.b * p[i] + m.d * p[i + 1] + m.f);
      return out;
    });
    const loops = samples(segs), pts = loops.flat();
    if (pts.length < 2) continue;
    const width = stroke === 'none' ? 0 : num(style.strokeWidth) * Math.sqrt(Math.abs(m.a * m.d - m.b * m.c));
    const box = [Infinity, Infinity, -Infinity, -Infinity];
    for (const [x, y] of pts) { box[0] = Math.min(box[0], x - width / 2); box[1] = Math.min(box[1], y - width / 2); box[2] = Math.max(box[2], x + width / 2); box[3] = Math.max(box[3], y + width / 2); }
    shapes.push({ kind: e.localName, fill, stroke, width, box, segs, area: Math.max(0, ...loops.map(area)), evenodd: style.fillRule === 'evenodd', opacity, clip });
  }
  frame.remove();
  if (!shapes.length) throw new Error('no visible shape');
  const ink = [0, 1].map(i => Math.min(...shapes.map(s => s.box[i]))).concat([2, 3].map(i => Math.max(...shapes.map(s => s.box[i]))));
  const w = ink[2] - ink[0], h = ink[3] - ink[1], k = 20 / Math.max(w, h);
  const f = v => +v.toFixed(2), X = x => f(2 + (20 - w * k) / 2 + (x - ink[0]) * k), Y = y => f(2 + (20 - h * k) / 2 + (y - ink[1]) * k);
  const lines = [`viewBox ${view.join(' ')}`, `grid: 1 viewBox unit = ${+k.toFixed(4)}; visible ink ${f(w * k)} x ${f(h * k)}, centred on 12,12`, ...dropped];
  shapes.forEach((s, n) => {
    const b = s.box, tile = n === 0 && shapes.length > 1 && s.fill !== 'none' && (b[2] - b[0]) >= .95 * w && (b[3] - b[1]) >= .95 * h && s.area >= .7 * w * h;
    lines.push('', `shape ${n + 1} ${s.kind}${tile ? ' FULL BACKGROUND TILE' : ''}`,
      `  fill ${s.fill}${s.evenodd ? ' evenodd' : ''} | stroke ${s.stroke}${s.width ? ' width ' + f(s.width * k) : ''}${s.opacity < 1 ? ' | opacity ' + f(s.opacity) : ''}${s.clip ? ' | clipped or masked' : ''}`,
      `  box ${X(b[0])} ${Y(b[1])} ${X(b[2])} ${Y(b[3])}`,
      '  d ' + s.segs.map(([c, ...p]) => c + p.map((v, i) => i % 2 ? Y(v) : X(v)).join(' ')).join(''));
  });
  return lines.join('\n') + '\n';
}
const text = b64 => new TextDecoder().decode(Uint8Array.from(atob(b64), c => c.charCodeAt(0)));
const result = DATA.map(b64 => { try { return [measure(text(b64)), '']; } catch (e) { return ['', String(e.message || e)]; } });
"""

# IoU of the filled outer silhouettes: each picture's ink is fitted into the same box, then its holes are filled.
SCORE = r"""
const SIZE = 192, BIG = 512;
const load = src => new Promise((done, fail) => { const i = new Image(); i.onload = () => done(i); i.onerror = () => fail(new Error('no picture')); i.src = src; });
const canvas = n => Object.assign(document.createElement('canvas'), { width: n, height: n }).getContext('2d', { willReadFrequently: true });
async function silhouette(src) {
  const img = await load(src), ratio = img.naturalWidth / img.naturalHeight || 1;
  const a = canvas(BIG);
  a.drawImage(img, 0, 0, ratio > 1 ? BIG : BIG * ratio, ratio > 1 ? BIG / ratio : BIG);
  const px = a.getImageData(0, 0, BIG, BIG).data;
  let x0 = BIG, y0 = BIG, x1 = -1, y1 = -1;
  for (let y = 0; y < BIG; y++) for (let x = 0; x < BIG; x++) if (px[(y * BIG + x) * 4 + 3] > 32) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
  if (x1 < 0) throw new Error('empty picture');
  const w = x1 - x0 + 1, h = y1 - y0 + 1, k = (SIZE - 2) / Math.max(w, h), b = canvas(SIZE);
  b.drawImage(a.canvas, x0, y0, w, h, (SIZE - w * k) / 2, (SIZE - h * k) / 2, w * k, h * k);
  const ink = b.getImageData(0, 0, SIZE, SIZE).data, out = new Uint8Array(SIZE * SIZE), stack = [0];
  while (stack.length) {  // flood the outside from a corner; the 1 px margin joins all of the border
    const p = stack.pop();
    if (out[p] || ink[p * 4 + 3] > 96) continue;
    out[p] = 1;
    const x = p % SIZE;
    if (x) stack.push(p - 1);
    if (x < SIZE - 1) stack.push(p + 1);
    if (p >= SIZE) stack.push(p - SIZE);
    if (p < SIZE * (SIZE - 1)) stack.push(p + SIZE);
  }
  return out.map(v => 1 - v);
}
Promise.all(DATA.map(async ([theirs, ours]) => {
  try {
    const [a, b] = await Promise.all([silhouette(theirs), silhouette(ours)]);
    let both = 0, any = 0;
    for (let i = 0; i < a.length; i++) { both += a[i] & b[i]; any += a[i] | b[i]; }
    return [Math.round(100 * both / any), ''];
  } catch (e) { return [null, String(e.message || e)]; }
})).then(emit);
"""


def uri(data):
    return "data:image/svg+xml;base64," + base64.b64encode(data).decode()


def fetch(file):
    """The bytes of one original, or None after three tries."""
    for attempt in range(3):
        try:
            request = urllib.request.Request(LIBRARY + file, headers={"User-Agent": "library-compare"})
            with urllib.request.urlopen(request, timeout=30) as response:
                assert response.geturl().startswith(LIBRARY), f"redirected to {response.geturl()}"
                data = response.read(5_000_001)
            assert len(data) <= 5_000_000 and b"<svg" in data, "not an SVG under 5 MB"
            if not re.search(rb"<svg[^>]*\sxmlns\s*=", data):
                data = data.replace(b"<svg", b'<svg xmlns="http://www.w3.org/2000/svg"', 1)  # an <img> needs it
            return data
        except Exception as error:  # any failure is reported by name, not raised
            print(f"fetch {file} try {attempt + 1}: {error}", flush=True)
            time.sleep(2)
    return None


def fetch_all(wanted):
    """{name: bytes or None} for {name: file}, at most 6 at once."""
    with concurrent.futures.ThreadPoolExecutor(6) as pool:
        return dict(zip(wanted, pool.map(fetch, wanted.values())))


def open_page(text, *flags):
    """Chrome with its own sandbox on: these pages hold downloaded files."""
    with tempfile.TemporaryDirectory() as tmp:
        page = pathlib.Path(tmp) / "page.html"
        page.write_text(text, encoding="utf-8")
        return run_chrome(page.as_uri(), OFF, *flags, sandbox=True)


def ask(data, script):
    """Runs one of the scripts above over DATA and returns what it emitted."""
    emit = ("const emit = r => { const s = document.createElement('script'); s.type = 'application/json'; s.id = 'out';"
            " s.textContent = JSON.stringify(r).replace(/</g, '\\\\u003c'); document.body.append(s); };\n")
    if "const result =" in script:
        script += "emit(result);"
    nonce = secrets.token_urlsafe(16)
    text = f"<!doctype html>{csp(nonce)}<body><script nonce=\"{nonce}\">const DATA = {json.dumps(data)};\n{emit}{script}</script>"
    found = re.search(r'<script type="application/json" id="out">(.*?)</script>', open_page(text, "--dump-dom", "--virtual-time-budget=120000"), re.S)
    if not found:
        raise SystemExit("the measuring page gave no result")
    result = json.loads(found[1])
    assert len(result) == len(data), "the measuring page gave a wrong number of results"
    return result  # in the order of data: names are never taken from the page


def sheet(body, width, height, out):
    style = (f"<style>body{{margin:0;background:{GROUND};font:13px sans-serif;color:#000}}"
             "div{display:grid;text-align:center;align-items:center;justify-items:center}"
             "img{object-fit:contain}</style>")
    open_page(f"<!doctype html>{csp()}{style}<body>{body}", f"--screenshot={out}", f"--window-size={width},{height + 200}",
              "--force-device-scale-factor=1", "--hide-scrollbars", "--virtual-time-budget=20000")
    if not out.is_file():
        raise SystemExit(f"no screenshot: {out.name}")


def img(data, size):
    return f'<img width="{size}" height="{size}" src="{uri(data)}">' if data else "<b>none</b>"


def originals(list_file):
    wanted, failed = {}, []
    for line in read(pathlib.Path(list_file)).splitlines():
        if "|" not in line or line.startswith("#"):
            continue
        name, url = line.split("|")[0].strip(), line.split("|")[2].strip()
        if not NAME.fullmatch(name):
            failed.append(f"refused name {name!r}")
        elif url.startswith(LIBRARY) and FILE.fullmatch(url[len(LIBRARY):]):
            wanted[name] = url[len(LIBRARY):]
        else:
            failed.append(f"{name}: refused url {url!r}")
    got = fetch_all(wanted)
    failed += [f"{name}: not fetched ({wanted[name]})" for name, data in got.items() if not data]
    (REVIEW / "geometry").mkdir(parents=True, exist_ok=True)
    names = list(got)
    for n in range(0, len(names), 20):
        part, number = names[n:n + 20], n // 20 + 1
        cells = "".join(f'<div style="height:190px;align-content:center;gap:6px">{img(got[x], 150)}<span>{html.escape(x)}</span></div>' for x in part)
        sheet(f'<div style="grid-template-columns:repeat(5,200px)">{cells}</div>', 1000, 760, REVIEW / f"originals-{number:02}.png")
        able = [x for x in part if got[x]]
        for name, (geometry, error) in zip(able, ask([base64.b64encode(got[x]).decode() for x in able], GEOMETRY)):
            if error:
                failed.append(f"{name}: geometry: {error}")
            else:
                (REVIEW / "geometry" / f"{name}.txt").write_text(geometry, encoding="utf-8")
        print(f"sheet {number}: {len(part)} logos", flush=True)
    (REVIEW / "failed.txt").write_text("".join(f + "\n" for f in failed), encoding="utf-8")
    for line in failed:
        print("FAILED " + line)
    done = len(list((REVIEW / "geometry").glob("*.txt")))
    print(f"originals: {len(wanted)} listed, {len(got) - list(got.values()).count(None)} fetched, {done} geometry files, {len(failed)} failures")
    if not done:
        raise SystemExit(1)


def sources():
    """{name: svgl file} for every row of icon-list.txt with an S: source."""
    found = {}
    for line in read(ROOT / "icon-list.txt").splitlines():
        if "|" in line and not line.startswith("#"):
            row = [part.strip() for part in line.split("|")]
            assert NAME.fullmatch(row[0]), f"bad icon name: {row[0]!r}"
            for source in row[2].split():
                if source.startswith("S:") and source.endswith(".svg"):  # S:screenshot-... is another kind
                    assert FILE.fullmatch(source[2:]), f"bad source: {row[0]} {source}"
                    found[row[0]] = source[2:]
    return found


def compare(names):
    listed = sources()
    wanted = {name: file for name, file in listed.items() if names == ["all"] or name in names}
    if not wanted:
        return print("no icon with an S: source")
    got = fetch_all(wanted)
    ours = {name: {s: (ICONS / name / f"{name}-{s}.svg") for s in STYLES} for name in wanted}
    ours = {name: {s: p.read_bytes() if p.is_file() else None for s, p in files.items()} for name, files in ours.items()}
    able = [n for n in wanted if got[n] and ours[n][STYLES[0]]]
    scores = {}
    for n in range(0, len(able), 20):
        part = able[n:n + 20]
        for name, (score, error) in zip(part, ask([[uri(got[x]), uri(ours[x][STYLES[0]])] for x in part], SCORE)):
            scores[name] = score
            if error:
                print(f"FAILED {name}: {error}")
    REVIEW.mkdir(exist_ok=True)
    order = list(wanted)
    head = "".join(f"<span>{h}</span>" for h in ["", "original", *STYLES])
    for n in range(0, len(order), 10):
        part = order[n:n + 10]
        rows = "".join(
            f"<span><b>{x}</b><br>{scores.get(x) if scores.get(x) is not None else 'no score'}</span>{img(got[x], 110)}"
            + "".join(img(ours[x][s], 110) for s in STYLES) for x in part)
        body = f'<div style="grid-template-columns:170px repeat(10,130px);grid-auto-rows:124px;font-size:11px">{head}{rows}</div>'
        sheet(body, 1470, 124 * (len(part) + 1), REVIEW / f"compare-{n // 10 + 1:02}.png")
    for name in sorted(order, key=lambda x: -1 if scores.get(x) is None else scores[x]):
        print(f"{name} {scores.get(name) if scores.get(name) is not None else 'no score'}")


def main(args):
    if args[:1] == ["--originals"]:
        return originals(args[1])
    compare(args)


if __name__ == "__main__":
    main(sys.argv[1:])
