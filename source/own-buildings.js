/* Helpers shared by own-buildings, own-home, own-tools and own-transport (this file sorts first). */
const X5 = (() => {
  const n = v => +v.toFixed(3);
  const add = (name, keys, ...parts) => icon({ name, src: 'own', keys, parts: parts.flat(Infinity) });
  const at = (g, sharp, bold) => typeof g === 'function' ? g(sharp, bold) : g;
  const join = (...g) => (sharp, bold) => g.map(x => at(x, sharp, bold)).join('');
  /* Box and polygon: corners are round only in the rounded style. */
  const B = (x, y, X, Y, r = 2) => sharp => box(x, y, X, Y, sharp ? 0 : r);
  const Q = (pts, r = 1.5, closed = true) => sharp => P(pts, sharp ? 0 : r, closed);
  /* A closed body: stroke, soft duo fill, and in solid the outline grown by the stroke, with holes. */
  const shape = (g, holes = [], tone = 1) => [{ line: g, body: g, solid: join(g, ...holes), tone }, { solid: g, width: 1.5, tone }];
  /* Line styles only. */
  const draw = (line, tone = 2) => ({ line, tone });
  /* Solid only. */
  const fill = (solid, tone = 2) => ({ solid, tone });
  /* An open stroke; in solid it grows into a bar. */
  const S = (d, tone = 2, width = 2.75) => ({ line: d, solid: d, width, tone });
  /* A filled dot in every style; the second kind only in line styles (solid cuts a hole instead). */
  const dot = (x, y, r = 1, tone = 2) => ({ fill: C(x, y, r), tone });
  const pip = (x, y, r = 1, tone = 2) => ({ fill: C(x, y, r), tone, style: 'line' });
  return { n, add, at, join, B, Q, shape, draw, fill, S, dot, pip };
})();
