/* Clothes and accessories. `kit` holds the helpers that the people and sports files (own-*.js, later in file order) share. */
const kit = (() => {
  const n = v => +v.toFixed(3);
  const at = (g, s, b) => typeof g === 'function' ? g(s, b) : g;
  const join = (...g) => (s, b) => g.map(x => at(x, s, b)).join('');
  const add = (name, keys, ...parts) => icon({ name, src: 'own', keys, parts: parts.flat(Infinity).filter(Boolean) });
  const R = (x, y, X, Y, r = 2) => s => box(x, y, X, Y, s ? 0 : r);
  const Q = (pts, r = 1.5) => s => P(pts, s ? 0 : r);
  const D = (x, y, r) => (s, b) => C(x, y, b ? r + .25 : r);
  const E = (x, y, rx, ry) => `M${n(x - rx)} ${y}a${rx} ${ry} 0 1 0 ${n(2 * rx)} 0a${rx} ${ry} 0 1 0 ${n(-2 * rx)} 0Z`;
  /* Points along a quadratic curve, and along an arc (degrees, clockwise from 3 o'clock). */
  const qp = (a, c, b, k = 10) => Array.from({ length: k + 1 }, (_, i) => {
    const t = i / k, u = 1 - t;
    return [u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]];
  });
  const arc = (x, y, r, from, to, k = 14) => Array.from({ length: k + 1 }, (_, i) => {
    const a = (from + (to - from) * i / k) * Math.PI / 180;
    return [x + r * Math.cos(a), y + r * Math.sin(a)];
  });
  const path = pts => pts.map((p, i) => (i ? 'L' : 'M') + n(p[0]) + ' ' + n(p[1])).join('');
  /* The closed outline of a stroke of width w along the points: a bar that can be a hole or a solid piece. */
  const band = (pts, w) => s => {
    const h = w / 2;
    const unit = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
    const ds = pts.map((p, i) => unit(pts[Math.max(0, i - 1)], pts[Math.min(pts.length - 1, i + 1)]));
    const left = pts.map((p, i) => [p[0] + ds[i][1] * h, p[1] - ds[i][0] * h]);
    const right = pts.map((p, i) => [p[0] - ds[i][1] * h, p[1] + ds[i][0] * h]).reverse();
    const cap = (p, [ux, uy]) => {
      const a = [p[0] + uy * h, p[1] - ux * h], b = [p[0] - uy * h, p[1] + ux * h], k = s ? h / 2 : h * 1.333;
      return s ? `L${n(a[0] + ux * k)} ${n(a[1] + uy * k)}L${n(b[0] + ux * k)} ${n(b[1] + uy * k)}L${n(b[0])} ${n(b[1])}`
        : `C${n(a[0] + ux * k)} ${n(a[1] + uy * k)} ${n(b[0] + ux * k)} ${n(b[1] + uy * k)} ${n(b[0])} ${n(b[1])}`;
    };
    const last = pts.length - 1, [fx, fy] = ds[0];
    return path(left) + cap(pts[last], ds[last]) + path(right).replace('M', 'L') + cap(pts[0], [-fx, -fy]) + 'Z';
  };
  const shape = (line, solid = line, tone = 1) => ({ line, body: line, solid, tone });
  const strong = (line, solid = line) => shape(line, solid, 2);
  /* An open stroke; in solid it grows into a bar. */
  const S = (d, tone = 2, width = 3) => ({ line: d, solid: d, width, tone });
  const dot = (d, tone = 2) => ({ fill: d, tone });
  /* A body with marks on it. A mark is { line | fill: what line styles draw, hole: what is cut out of the solid body };
     in solid duo the holes are painted strong. */
  const marked = (line, solid, ...marks) => {
    const holes = join(...marks.map(m => m.hole));
    return [
      shape(line, join(solid, holes)),
      marks.map(m => m.line ? { line: m.line, tone: 2 } : m.fill ? { style: 'line', fill: m.fill, tone: 2 } : null),
      { style: 'solid', tone: 2, tones: ['duotone'], solid: holes }
    ];
  };
  /* A drawn stroke as a mark, and a dot as a mark. */
  const stroke = (pts, w = 1.7) => ({ line: path(pts), hole: band(pts, w) });
  const spot = (x, y, r = 1.25) => ({ fill: D(x, y, r), hole: C(x, y, r + .15) });
  const blob = (d, hole = d) => ({ fill: d, hole });
  return { n, at, join, add, R, Q, D, E, qp, arc, path, band, shape, strong, S, dot, marked, stroke, spot, blob };
})();
