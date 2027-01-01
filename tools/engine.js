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

const ICONS = [];
/* Temporary: a redrawn icon (src 'own') takes the place of the old drawing with the same name. */
const icon = def => {
  const i = ICONS.findIndex(x => x.name === def.name);
  if (i < 0) ICONS.push(def); else if (def.src === 'own') ICONS[i] = def;
};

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
