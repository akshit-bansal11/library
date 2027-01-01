/* Builder: icon data -> SVG string. Data format and rules: README.md. */
const n = v => +v.toFixed(3);
/* Path through points with corner radius r. A point may carry its own radius as a third value. */
function P(pts, r = 0, closed = true) {
  let d = '';
  pts.forEach((p, i) => {
    const end = !closed && (i === 0 || i === pts.length - 1);
    const k = r ? (p[2] ?? r) : 0;
    if (end || !k) { d += (i ? 'L' : 'M') + n(p[0]) + ' ' + n(p[1]); return; }
    const toward = q => {
      const dx = q[0] - p[0], dy = q[1] - p[1], len = Math.hypot(dx, dy), t = Math.min(k, len / 2) / len;
      return n(p[0] + dx * t) + ' ' + n(p[1] + dy * t);
    };
    d += (i ? 'L' : 'M') + toward(pts[(i - 1 + pts.length) % pts.length]) + 'Q' + p[0] + ' ' + p[1] + ' ' + toward(pts[(i + 1) % pts.length]);
  });
  return d + (closed ? 'Z' : '');
}
const C = (x, y, r) => `M${n(x - r)} ${y}a${r} ${r} 0 1 0 ${n(2 * r)} 0a${r} ${r} 0 1 0 ${n(-2 * r)} 0Z`;
const box = (x, y, X, Y, r = 0) => P([[x, y], [X, y], [X, Y], [x, Y]], r);
const L = (...p) => P(p, 0, false);

/* A bar w wide along a polyline, as a closed outline: a groove that can be cut out of a solid shape, or a line of its own width. */
function slot(pts, w = 1) {
  const h = w / 2, dir = i => { const [a, b] = [pts[i], pts[i + 1]], len = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / len, (b[1] - a[1]) / len]; };
  const side = s => pts.map((p, i) => {
    const a = dir(Math.max(i - 1, 0)), b = dir(Math.min(i, pts.length - 2));
    const k = s * h / Math.max(1 + a[0] * b[0] + a[1] * b[1], .5);
    const end = i === 0 ? -h : i === pts.length - 1 ? h : 0;
    return [p[0] - (a[1] + b[1]) * k + a[0] * end, p[1] + (a[0] + b[0]) * k + a[1] * end];
  });
  return P([...side(1), ...side(-1).reverse()]);
}
/* Points along a quadratic or cubic curve, for slot. */
const bend = (...c) => Array.from({ length: 11 }, (_, i) => {
  let p = c;
  while (p.length > 1) p = p.slice(1).map((q, j) => [p[j][0] + (q[0] - p[j][0]) * i / 10, p[j][1] + (q[1] - p[j][1]) * i / 10]);
  return p[0];
});
/* A filled body with inner lines: drawn in line styles, cut out in solid, strong again in solid duo. */
const carved = (shape, lines, more = {}) => [
  { line: shape, body: shape, solid: shape, cuts: lines.map(l => ({ d: slot(l, 1.1) })), ...more },
  ...lines.map(l => ({ line: P(l, 0, false), tone: 2 })),
  ...lines.map(l => ({ solid: slot(l, 1.1), style: 'solid', tone: 2, tones: ['duotone'] }))
];

const ICONS = [];
const icon = def => ICONS.push(def);

const WEIGHTS = [['thin', 'Thin', 1], ['line', 'Line', 1.5], ['bold', 'Bold', 2.5], ['solid', 'Solid', 0]];
const ORDER = [WEIGHTS[1], WEIGHTS[0], WEIGHTS[2], WEIGHTS[3]];
const CORNERS = ['rounded', 'sharp'];
const TONES = [['normal', 'Normal'], ['duotone', 'Duo']];
const VARIANTS = ORDER.flatMap(w => CORNERS.flatMap(c => TONES.map(t => [w, c, t[0]])));
/* Without an accent, duo softens the body behind the lines and tone 1 in solid. */
const SOFT = { line: .25, solid: .35 };

/* colours: null, or { main, accent } (each a colour or null). */
function svg(ic, weight, corner, tone, size = 24, colours = null) {
  const sharp = corner === 'sharp', solid = !weight[2], bold = weight[0] === 'bold';
  const geo = g => typeof g === 'function' ? g(sharp, bold) : g;
  const duo = tone === 'duotone', { main, accent } = colours || {};
  const ink = main || 'currentColor';
  /* In solid duo tone 1 is the soft part: an accent paints it at full strength. */
  const paint = t => accent && solid && duo && t === 1 ? accent : ink;
  const alpha = t => solid && duo && t === 1 && !accent ? SOFT.solid : 1;

  const layers = { fill: [], 1: [], 2: [], 3: [] };
  const walk = parts => {
    for (const p of parts) {
      if (p.parts) { walk(p.parts); continue; }
      if (p.extra || (p.tones && !p.tones.includes(tone)) || (p.style && p.style !== (solid ? 'solid' : 'line'))) continue;
      const t = (solid ? p.solidTone : null) ?? p.tone ?? 1;
      /* Line styles with an accent: a 'lit' part takes the accent, in place of a 'halo' body that would only ring it. */
      const colour = p.lit && !solid && duo && accent ? accent : paint(t);
      const filled = d => `<path d="${d}" fill="${colour}" fill-rule="evenodd"/>`;
      const stroked = (d, width) => `<path d="${d}" stroke="${colour}"${width ? ` stroke-width="${width}"` : ''}/>`;
      if (p.fill) layers[t].push(filled(geo(p.fill)));
      if (solid) {
        if (!p.solid) continue;
        let d = geo(p.solid);
        for (const c of p.cuts || []) if (!c.extra) d += geo(c.d);
        layers[t].push(p.width ? stroked(d, p.width) : filled(d));
      } else {
        if (p.body && duo && !(p.halo && accent)) layers.fill.push(`<path d="${geo(p.body)}" fill="${accent || ink}"/>`);
        if (p.line) layers[t].push(stroked(geo(p.line)));
      }
    }
  };
  walk(ic.parts);

  const layer = (items, opacity) => !items.length ? '' : opacity < 1 ? `<g opacity="${opacity}">${items.join('')}</g>` : items.join('');
  let body = solid ? '' : layer(layers.fill, accent ? 1 : SOFT.line);
  for (const t of solid ? [1, 2, 3] : [3, 2, 1]) body += layer(layers[t], alpha(t));
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none"` +
    (solid ? '' : ` stroke-width="${weight[2]}"`) +
    ` stroke-linecap="${sharp ? 'butt' : 'round'}" stroke-linejoin="${sharp ? 'miter' : 'round'}">${body}</svg>`;
}
