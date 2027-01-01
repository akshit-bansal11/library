/* Shared helpers of the x7b files. */
const X7B = (() => {
  const g = (d, s, b) => typeof d === 'function' ? d(s, b) : d;
  const join = (...d) => (s, b) => d.map(x => g(x, s, b)).join('');
  const pg = (pts, r = 1) => s => P(pts, s ? 0 : r);
  const bx = (x, y, X, Y, r = 1) => s => box(x, y, X, Y, s ? 0 : r);
  /* points on an ellipse, degrees, y down */
  const arc = (cx, cy, rx, ry, a, b, k = 24) => Array.from({ length: k + 1 }, (_, i) => {
    const t = (a + (b - a) * i / k) * Math.PI / 180;
    return [cx + rx * Math.cos(t), cy + ry * Math.sin(t)];
  });
  const bez = (p, q, r, t, k = 20) => Array.from({ length: k + 1 }, (_, i) => {
    const u = i / k, v = 1 - u;
    return [0, 1].map(j => v * v * v * p[j] + 3 * v * v * u * q[j] + 3 * v * u * u * r[j] + u * u * u * t[j]);
  });
  /* the closed outline of an open polyline of width w, for holes and thick bodies */
  const seg = (pts, w = .95) => {
    const norm = (a, b) => { const x = b[0] - a[0], y = b[1] - a[1], l = Math.hypot(x, y) || 1; return [-y / l, x / l]; };
    const side = k => pts.map((p, i) => {
      const a = norm(pts[Math.max(i - 1, 0)], pts[Math.max(i, 1)]);
      const b = norm(pts[Math.min(i, pts.length - 2)], pts[Math.min(i + 1, pts.length - 1)]);
      const m = w / 2 * k / Math.max(1 + a[0] * b[0] + a[1] * b[1], .5);
      return [n(p[0] + (a[0] + b[0]) * m), n(p[1] + (a[1] + b[1]) * m)];
    });
    return P([...side(1), ...side(-1).reverse()]);
  };
  /* details of a body: stroked in the line styles, a hole in solid, painted back in solid duo */
  const D = (line, hole) => ({ line, hole });
  const ln = (pts, w) => D(P(pts, 0, false), seg(pts, w));
  const dot = (x, y, r = 1) => ({ fill: C(x, y, r), hole: C(x, y, r) });
  const ring = (x, y, r) => D(C(x, y, r), C(x, y, r + .55) + C(x, y, r - .55));
  const win = d => D(d, d);
  const B = (d, ...det) => ({ parts: [
    { line: d, body: d, solid: d, cuts: det.map(c => ({ d: c.hole })) },
    ...det.flatMap(c => [
      { tone: 2, style: 'line', ...(c.fill ? { fill: c.fill } : { line: c.line }) },
      { tone: 3, tones: ['duotone'], style: 'solid', solid: c.hole }
    ])
  ] });
  /* a free stroke; w is its solid width */
  const S = (d, w = 2.5) => ({ tone: 2, line: d, solid: d, width: w });
  const SL = (...p) => S(P(p, 0, false));
  /* a free dot */
  const O = (x, y, r = 1) => ({ parts: [{ tone: 2, style: 'line', fill: C(x, y, r) }, { tone: 2, style: 'solid', solid: C(x, y, r) }] });
  const add = (name, keys, ...parts) => icon({ name, src: 'own', keys, parts });
  return { join, pg, bx, arc, bez, seg, D, ln, dot, ring, win, B, S, SL, O, add };
})();
