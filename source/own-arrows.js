/* Shared by own-arrows.js and own-turns.js. */
const ARROWKIT = (() => {
  /* Soft duo band behind straight strokes, one path per piece so that no winding cancels. */
  const halo = (lines, w = 4.4) => lines.map(p => [
    p.slice(1).map((b, i) => {
      const a = p[i], len = Math.hypot(b[0] - a[0], b[1] - a[1]);
      const x = (a[1] - b[1]) / len * w / 2, y = (b[0] - a[0]) / len * w / 2;
      return { body: `M${n(a[0] + x)} ${n(a[1] + y)}L${n(b[0] + x)} ${n(b[1] + y)}L${n(b[0] - x)} ${n(b[1] - y)}L${n(a[0] - x)} ${n(a[1] - y)}Z` };
    }),
    p.map(q => ({ body: sharp => sharp ? '' : C(q[0], q[1], w / 2) }))
  ]);
  /* An open stroke; in solid it grows into a bar. */
  const S = (lines, tone) => {
    const d = lines.map(l => L(...l)).join('');
    return { line: d, solid: d, width: 3.3, tone };
  };
  return { halo, S };
})();

/* Arrows and chevrons in eight directions. Each type is one set of points pointing right, turned round (12,12). */
{
  const DIRS = ['up', 'up-right', 'right', 'down-right', 'down', 'down-left', 'left', 'up-left'];
  /* Turns the strokes to a direction, then centres their bounding box on the grid. */
  const turn = (groups, angle) => {
    const a = angle * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
    const out = groups.map(g => g.map(line => line.map(([x, y]) => [x * c - y * s, x * s + y * c])));
    const pts = out.flat(2);
    const mid = [0, 1].map(i => (Math.min(...pts.map(p => p[i])) + Math.max(...pts.map(p => p[i]))) / 2);
    return out.map(g => g.map(line => line.map(p => p.map((v, i) => n(v - mid[i] + 12)))));
  };
  const { halo, S } = ARROWKIT;

  const chevron = (x, half = 7) => [[x - 7, -half], [x, 0], [x - 7, half]];
  const bar = x => [[x, -7], [x, 7]];
  const arrow = (from, tip) => ({ shaft: [[from, 0], [tip, 0]], head: [[tip - 5.5, -5.5], [tip, 0], [tip - 5.5, 5.5]] });

  /* Each type gives [soft strokes, strong strokes]; diagonals get a longer shaft from the corner room. */
  const TYPES = {
    chevron: () => [[chevron(3.5)], [chevron(3.5).slice(1)]],
    chevrons: () => [[chevron(-.5)], [chevron(7.5)]],
    chevronToLine: () => [[chevron(.75)], [bar(6.25)]],
    arrow: diagonal => {
      const h = diagonal ? 10.5 : 8.75, a = arrow(-h, h);
      return [[a.shaft], [a.head]];
    },
    arrowToLine: diagonal => {
      const a = arrow(diagonal ? -10.5 : -9, 4);
      return [[a.shaft], [a.head, bar(diagonal ? 9.25 : 8.75)]];
    },
    chevronFromLine: () => [[chevron(6.25)], [bar(-6.25)]],
    arrowFromLine: diagonal => {
      const a = arrow(-4, diagonal ? 10.5 : 9);
      return [[a.shaft], [a.head, bar(diagonal ? -9.25 : -8.75)]];
    }
  };

  const WORDS = {
    up: 'up, top, north', 'up-right': 'up right, top right, north east, diagonal',
    right: 'right, east, forward', 'down-right': 'down right, bottom right, south east, diagonal',
    down: 'down, bottom, south', 'down-left': 'down left, bottom left, south west, diagonal',
    left: 'left, west, back', 'up-left': 'up left, top left, north west, diagonal'
  };
  const EXTRA = {
    'chevron-up': 'fold, collapse', 'chevron-down': 'open, dropdown, expand',
    'chevron-left': 'previous', 'chevron-right': 'next',
    'chevrons-left': 'rewind, previous', 'chevrons-right': 'fast forward, next',
    'chevron-first': 'first, start, beginning', 'chevron-last': 'last, finish',
    'arrow-up': 'raise', 'arrow-down': 'lower, scroll', 'arrow-left': 'previous', 'arrow-right': 'next, continue',
    'arrow-right-to-line': 'tab'
  };

  for (const [type, nameOf, keys] of [
    ['chevron', d => `chevron-${d}`, 'chevron, angle, caret, navigation'],
    ['chevrons', d => `chevrons-${d}`, 'chevrons, double, caret, skip, more'],
    ['chevronToLine', d => d === 'left' ? 'chevron-first' : d === 'right' ? 'chevron-last' : `chevron-${d}-to-line`, 'chevron, line, end, skip, jump'],
    ['arrow', d => `arrow-${d}`, 'arrow, direction, pointer'],
    ['arrowToLine', d => `arrow-${d}-to-line`, 'arrow, line, stop, end, jump'],
    ['chevronFromLine', d => `chevron-${d}-from-line`, 'chevron, from line, leave, start, away'],
    ['arrowFromLine', d => `arrow-${d}-from-line`, 'arrow, from line, leave, start, away']
  ]) {
    DIRS.forEach((dir, i) => {
      const name = nameOf(dir), diagonal = i % 2 === 1;
      const [soft, strong] = turn(TYPES[type](diagonal), i * 45 - 90);
      icon({ name, src: 'own', keys: [keys, WORDS[dir], EXTRA[name]].filter(Boolean).join(', '),
        parts: [halo([...soft, ...strong]), S(soft, 1), S(strong, 2)].flat(Infinity) });
    });
  }
}
