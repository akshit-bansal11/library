/* Menu, status, files, controls. Times are ms of a 500 ms act. */
{
  /* Outline of a polyline made w wide, as points (mitred joins). */
  const thick = (pts, w) => {
    const h = w / 2, side = k => pts.map((p, i) => {
      const nrm = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l * k, (b[0] - a[0]) / l * k]; };
      const u = i ? nrm(pts[i - 1], p) : nrm(p, pts[1]), v = i < pts.length - 1 ? nrm(p, pts[i + 1]) : u;
      const m = h / (1 + u[0] * v[0] + u[1] * v[1]);
      return [n(p[0] + (u[0] + v[0]) * m), n(p[1] + (u[1] + v[1]) * m)];
    });
    return [...side(1), ...side(-1).reverse()];
  };
  const fat = (pts, w) => s => P(thick(pts, w), s ? 0 : w / 3);
  const poly = (pts, r = 1.5) => s => P(pts, s ? 0 : r);
  /* A bare stroke: line in thin/line/bold, a heavy stroke in solid, a soft backing in duo and tri. */
  const stroke = (pts, o = {}) => {
    const d = s => P(pts, s ? 0 : 1, false);
    return { line: d, solid: d, width: 4, ...o };
  };
  const plate = s => s ? box(2, 2, 22, 22) : C(12, 12, 10);
  const dot = (x, y, r) => s => s ? box(x - r, y - r, x + r, y + r) : C(x, y, r);
  const rest = [[0, {}], [500, {}]];
  /* actor hidden at both ends */
  const hid = (...keys) => [[0, { o: 0 }], ...keys, [500, { o: 0 }]];
  /* from state a to rest, between t and u */
  const come = (a, t, u, e = 'out') => [[0, a], [t, a, e], [u, {}], [500, {}]];
  /* leaves rest for state a and returns */
  const dip = (a, t, len = 180) => t ? [[0, {}], [t, {}, 'out'], [t + len / 2, a, 'io'], [t + len, {}], [500, {}]]
    : [[0, {}, 'out'], [len / 2, a, 'io'], [len, {}], [500, {}]];
  const draw = (t, u) => [[0, {}], [20, { o: 0 }], [t, { o: 0, d: 0 }], [t + 30, { d: .15 }, 'io'], [u, {}], [500, {}]];
  const add = (name, does, src, keys, parts, moves, act) => icon({ name, does, src, keys, parts, moves, ...(act && { act }) });

  {
    const a = [4.5, 12], b = [9.5, 17], c = [19.5, 7];
    const past = (p, h) => { const l = Math.hypot(b[0] - p[0], b[1] - p[1]); return [n(b[0] + (b[0] - p[0]) / l * h), n(b[1] + (b[1] - p[1]) / l * h)]; };
    const whole = q => s => P([a, b, q], s ? 0 : 1, false);
    const arm1 = h => (s, bold) => L(a, s ? past(a, h || (bold ? 1.25 : .75)) : b);
    const arm2 = h => q => (s, bold) => L(s ? past(q, h || (bold ? 1.25 : .75)) : b, q);
    const poses = [[0, c, 'io'], [230, [9.9, 16.6], 'io'], [290, [9.9, 16.6], 'out'], [470, [21, 5.5], 'io'], [600, [19.1, 7.4], 'io'], [700, c]];
    const morph = fn => poses.map(([t, q, e]) => [t, q === c ? {} : { m: fn(q) }, e]);
    add('check', 'The long arm pulls back into the corner, then shoots out past its end and settles', 'Lucide check', 'done, ok, tick, confirm, success, complete, yes, accept', [
      { body: plate },
      { style: 'line', tones: ['normal', 'duotone'], move: 'all', line: whole(c) },
      { style: 'solid', tones: ['normal'], move: 'all', solid: whole(c), width: 4 },
      { tone: 1, style: 'line', tones: ['tritone'], line: arm1(0), width: 4 },
      { tone: 2, style: 'line', tones: ['tritone'], move: 'lb', line: arm2(0)(c), width: 4 },
      { tone: 1, style: 'solid', tones: ['duotone', 'tritone'], solid: arm1(2), width: 4 },
      { tone: 2, style: 'solid', tones: ['duotone', 'tritone'], move: 'sb', solid: arm2(2)(c), width: 4 }
    ], { all: morph(whole), lb: morph(arm2(0)), sb: morph(arm2(2)) }, 700);
  }

  add('close', 'The two strokes fold onto one line about the centre and snap open into the cross', 'Lucide x', 'x, cancel, dismiss, remove, exit, quit, clear, delete', [
    { body: plate },
    stroke([[5.5, 5.5], [18.5, 18.5]], { move: 'a' }),
    stroke([[18.5, 5.5], [5.5, 18.5]], { tone: 2, move: 'b' })
  ], {
    a: [[0, {}, 'io'], [240, { r: -45 }, 'io'], [330, { r: -45 }, 'out'], [510, { r: 7 }, 'io'], [620, { r: -2 }, 'io'], [700, {}]],
    b: [[0, {}, 'io'], [240, { r: 45 }, 'io'], [330, { r: 45 }, 'out'], [510, { r: -7 }, 'io'], [620, { r: 2 }, 'io'], [700, {}]]
  }, 700);

  /* Chevrons bend: every leaf morphs from its own path through the same poses of the three points. */
  const bent = (name, does, keys, act, poses) => {
    const rest = poses[0][1];
    const whole = q => s => P(q, s ? 0 : 1, false);
    const arm = (first, h) => q => (s, bold) => {
      const [a, b, c] = q, end = first ? a : c, l = Math.hypot(b[0] - end[0], b[1] - end[1]), k = h || (bold ? 1.25 : .75);
      const tip = s ? [n(b[0] + (b[0] - end[0]) / l * k), n(b[1] + (b[1] - end[1]) / l * k)] : b;
      return L(...(first ? [end, tip] : [tip, end]));
    };
    const moves = {};
    /* one leaf: its path at rest, and a move that takes it through the poses */
    const leaf = (id, shape, key, more) => {
      moves[id] = poses.map(([t, q, e]) => [t, q === rest ? {} : { m: shape(q) }, e]);
      return { move: id, [key]: shape(rest), ...more };
    };
    icon({ name, does, src: 'Lucide ' + name, keys, act, moves, parts: [
      leaf('body', q => s => P(q, s ? 0 : 1.5), 'body', {}),
      leaf('line', whole, 'line', { style: 'line', tones: ['normal', 'duotone'] }),
      leaf('solid', whole, 'solid', { style: 'solid', tones: ['normal'], width: 4 }),
      leaf('la', arm(true, 0), 'line', { style: 'line', tones: ['tritone'] }),
      leaf('lc', arm(false, 0), 'line', { tone: 2, style: 'line', tones: ['tritone'] }),
      leaf('sa', arm(true, 2), 'solid', { style: 'solid', tones: ['duotone', 'tritone'], width: 4 }),
      leaf('sc', arm(false, 2), 'solid', { tone: 2, style: 'solid', tones: ['duotone', 'tritone'], width: 4 })
    ] });
  };
  for (const [name, x, keys] of [
    ['chevron-left', -1, 'back, previous, arrow left, return, collapse, less, caret'],
    ['chevron-right', 1, 'next, forward, arrow right, more, open, expand, caret']
  ]) {
    /* ends and tip, each moved along the way the chevron points */
    const pose = (ends, tip) => [[12 - 3 * x + ends * x, 5], [12 + 4 * x + tip * x, 12], [12 - 3 * x + ends * x, 19]];
    const rest = pose(0, 0);
    bent(name, `The tip leads ${x < 0 ? 'left' : 'right'} and the arms follow, twice`, keys, 800, [
      [0, rest, 'io'], [160, pose(0, 3), 'io'], [320, pose(3, 3), 'io'], [470, rest, 'io'], [580, pose(0, 1.5), 'io'], [690, pose(1.5, 1.5), 'io'], [800, rest]
    ]);
  }
  {
    const pose = (ends, tip) => [[5, ends], [12, tip], [19, ends]];
    const rest = pose(9, 16);
    bent('chevron-down', 'The arms fold flat, then bend down again and settle, like a menu opening', 'dropdown, expand, arrow down, show more, open, menu, caret', 700, [
      [0, rest, 'io'], [200, pose(12.5, 12.5), 'io'], [420, pose(8, 17), 'io'], [560, pose(9.4, 15.6), 'io'], [700, rest]
    ]);
  }

  const dots = (x, y, r, sr, extra) => [
    { style: 'line', fill: (s, b) => dot(x, y, b ? r + .25 : r)(s), ...extra },
    { style: 'solid', fill: dot(x, y, sr), ...extra }
  ];
  add('more', 'The dots dip one after another', 'Lucide ellipsis', 'menu, overflow, options, ellipsis, dots, actions, kebab, extra',
    [{ body: s => box(1.5, 7.5, 22.5, 16.5, s ? 0 : 4.5) }, ...[5, 12, 19].flatMap((x, i) => dots(x, 12, 2, 2.5, { tone: i + 1, move: 'd' + i }))],
    { d0: dip({ y: 4.5 }, 0, 220), d1: dip({ y: 4.5 }, 110, 220), d2: dip({ y: 4.5 }, 220, 220) });

  add('plus', 'The plus turns a quarter turn about the centre with a small overshoot', 'own', 'add, new, create, insert, increase, more, cross', [
    { body: plate },
    { move: 'turn', parts: [
      stroke([[12, 4.5], [12, 19.5]]),
      stroke([[4.5, 12], [19.5, 12]], { tone: 2 })
    ] }
  ], { turn: [[0, {}, 'io'], [290, { r: 102 }, 'io'], [430, { r: 90 }], [498, { r: 90 }], [500, {}]] });

  {
    const bar = (x, X) => [[x, 12], [X, 12]];
    const short = L(...bar(8.25, 15.75)), long = L(...bar(3.75, 20.25));
    add('minus', 'The bar shortens to half, stretches just past its length and settles', 'Lucide minus, redrawn', 'subtract, remove, less, decrease, collapse, zoom out, reduce', [
      { body: plate },
      stroke(bar(4.5, 19.5), { tones: ['normal', 'duotone'], move: 'bar' }),
      stroke(bar(4.5, 19.5), { tones: ['tritone'], tone: 2, move: 'bar' })
    ], { bar: [[0, {}, 'io'], [180, { m: short }, 'io'], [360, { m: long }, 'io'], [460, {}], [500, {}]] });
  }

  add('grip', 'The dots shift up and down as when dragged', 'Lucide grip-vertical, redrawn', 'drag, handle, reorder, move, sort, grab, rearrange',
    [{ body: s => box(5, 1.5, 19, 22.5, s ? 0 : 5) }, ...[9, 15].flatMap((x, i) => [5, 12, 19].flatMap(y => dots(x, y, 1.5, 2, { tone: i + 1, move: 'c' + i })))],
    { c0: [[0, {}, 'io'], [130, { y: -2.5 }, 'io'], [320, { y: 2.5 }, 'io'], [460, {}], [500, {}]],
      c1: [[0, {}, 'io'], [130, { y: 2.5 }, 'io'], [320, { y: -2.5 }, 'io'], [460, {}], [500, {}]] });

  {
    const arc = 'M19.5 12A7.5 7.5 0 1 1 17.3 6.7', head = poly([[20.5, 3.25], [20.75, 10.25], [13.75, 10]], .75);
    const inner = poly([[19.25, 4.75], [19.5, 10], [14.25, 10]], .75);
    add('refresh', 'The arrow goes round once', 'Lucide rotate-cw', 'reload, sync, update, retry, rotate, again, redo', [
      { move: 'spin', parts: [
        { line: arc, solid: arc, width: 3.5, body: C(12, 12, 7.5) },
        { tone: 2, fill: head, move: 'head' }
      ] }
    ], { spin: [[0, {}, 'io'], [498, { r: 360 }], [500, {}]],
      head: [[0, {}], [80, { m: inner }, 'io'], [420, { m: inner }, 'io'], [498, {}], [500, {}]] });
  }
  {
    /* point symmetric, so half a turn looks like rest; the heads draw in while they turn */
    const a = s => 'M4 11A8 8 0 0 1 18 7' + P([[18, 3], [18, 7], [14, 7]], s ? 0 : 1, false);
    const z = s => 'M20 13A8 8 0 0 1 6 17' + P([[6, 21], [6, 17], [10, 17]], s ? 0 : 1, false);
    const ta = s => 'M4 11A8 8 0 0 1 18 7' + P([[18, 4], [18, 7], [15, 7]], s ? 0 : 1, false);
    const tz = s => 'M20 13A8 8 0 0 1 6 17' + P([[6, 20], [6, 17], [9, 17]], s ? 0 : 1, false);
    const pull = m => [[0, {}], [80, { m }, 'io'], [340, { m }, 'io'], [420, {}], [500, {}]];
    add('reconnect', 'Both arrows chase each other half a turn', 'Lucide refresh-cw, redrawn', 'connect again, relink, sync, retry, restore, connection, pair', [
      { move: 'spin', parts: [a, z].map((d, i) => ({ line: d, solid: d, width: 3, move: 'h' + i })) },
      { tone: 2, line: dot(12, 12, 1.75), solid: dot(12, 12, 2.75), body: C(12, 12, 8) }
    ], { spin: [[0, {}, 'io'], [420, { r: 180 }], [498, { r: 180 }], [500, {}]], h0: pull(ta), h1: pull(tz) });
  }

  {
    const can = poly([[6, 8.5], [18, 8.5], [17, 21.5], [7, 21.5]], 2);
    const slot = x => s => box(x - .9, 11.5, x + .9, 18.5, s ? 0 : .9);
    const lid = L([3.5, 8], [20.5, 8]), grip = s => P([[9, 8], [9, 5], [15, 5], [15, 8]], s ? 0 : 1.5, false);
    add('trash', 'The lid opens, something drops in and the lid closes', 'Lucide trash-2, redrawn', 'delete, remove, bin, garbage, discard, erase, rubbish', [
      { line: s => P([[5.5, 8], [7, 21], [17, 21], [18.5, 8]], s ? 0 : 2, false), body: can, solid: can, cuts: [{ d: slot(10) }, { d: slot(14) }] },
      { tone: 2, style: 'line', line: L([10, 11.5], [10, 17.5]) + L([14, 11.5], [14, 17.5]) },
      { tone: 3, tones: ['duotone', 'tritone'], style: 'solid', solid: s => slot(10)(s) + slot(14)(s) },
      { move: 'lid', pivot: [4, 7.5], parts: [
        { tone: 2, line: lid + 'M9 8V5H15V8', solid: s => box(3, 6, 21, 8, s ? 0 : 1) },
        { tone: 2, style: 'solid', solid: grip, width: 2 }
      ] },
      { extra: true, tone: 2, move: 'item', fill: s => box(18.5, 5.5, 21.5, 8, s ? 0 : .8) }
    ], { lid: [[0, {}, 'out'], [110, { r: -18, y: .7 }], [330, { r: -18, y: .7 }, 'in'], [400, {}, 'out'], [440, { r: -5 }, 'io'], [500, {}]],
         item: hid([80, { o: 0, x: 1 }], [130, {}, 'in'], [200, { x: -4, y: 3 }], [300, { x: -6, y: 11 }], [330, { o: 0, x: -6, y: 11.5 }]) });
  }

  {
    const tray = s => P([[3, 14], [3, 21.5], [21, 21.5], [21, 14], [17.5, 14], [17.5, 18], [6.5, 18], [6.5, 14]], s ? 0 : 1.25);
    const arrow = poly([[10, 2.5], [14, 2.5], [14, 8.5], [17.5, 8.5], [12, 15.5], [6.5, 8.5], [10, 8.5]], 1);
    add('download', 'The arrow drops into the tray and the tray gives', 'Lucide download', 'save, import, get, install, fetch, offline, arrow down', [
      { move: 'tray', line: s => P([[4, 15], [4, 20.5], [20, 20.5], [20, 15]], s ? 0 : 2.5, false), body: poly([[4, 15], [20, 15], [20, 20.5], [4, 20.5]], 2.5), solid: tray },
      { tone: 2, move: 'arrow', parts: [
        { tone: 2, style: 'line', line: s => L([12, 3], [12, 15]) + P([[7, 10], [12, 15], [17, 10]], s ? 0 : 1, false) },
        { tone: 2, style: 'solid', solid: arrow }
      ] }
    ], { arrow: [[0, {}, 'in'], [150, { y: 5, o: 0 }], [160, { y: -5, o: 0 }, 'in'], [300, { y: 2 }, 'io'], [420, {}], [500, {}]],
         tray: [[0, {}], [280, {}, 'out'], [340, { y: 1.5 }, 'io'], [420, { y: -.4 }, 'io'], [500, {}]] });
  }

  const sheet = poly([[5, 2.5], [14, 2.5], [19.5, 8], [19.5, 21.5], [5, 21.5]], 2);
  const flap = poly([[14, 2.5], [19.5, 8], [14, 8]], 1);
  const gap = 'M12.5 2.5H14V8H19.5V9.5H12.5Z';
  {
    const foldL = p => s => P([[14, 2.5], p, [19.5, 8]], s ? 0 : 1.5, false);
    const foldS = p => s => P([[14, 2.5], [19.5, 8], p], s ? 0 : 1);
    const fold = fn => [[0, {}, 'io'], [290, { m: fn([19.5, 2.5]) }], [400, { m: fn([19.5, 2.5]) }, 'io'], [680, {}], [700, {}]];
    add('file', 'The corner peels open toward the top right and folds back, smoothly', 'Lucide file', 'document, page, paper, attachment, blank, sheet', [
      { line: sheet, body: sheet, solid: sheet, cuts: [{ d: gap, move: 'gap' }] },
      { tone: 2, style: 'line', move: 'foldL', line: foldL([14, 8]) },
      { tone: 2, style: 'solid', move: 'foldS', solid: foldS([14, 8]) },
      { tone: 3, tones: ['duotone', 'tritone'], style: 'line', solid: flap }
    ], {
      foldL: fold(foldL),
      foldS: fold(foldS),
      gap: [[0, {}], [90, {}, 'io'], [190, { o: 0 }], [510, { o: 0 }, 'io'], [610, {}], [700, {}]]
    }, 700);
  }
  {
    const rows = [[11.5, 16], [14.75, 16], [18, 13]];
    const write = i => {
      const t = i * 220;
      return [...(t ? [[0, {}], [t, {}, 'in']] : [[0, {}, 'in']]), [t + 180, { sx: .04 }], [t + 220, { sx: .04 }, 'out'], [t + 440, { sx: 1.04 }, 'io'], [t + 520, {}], [1000, {}]];
    };
    add('docs', 'The page stays while each line shrinks to its left end and writes out again, one after another', 'Lucide file-text, redrawn', 'documentation, document, text, notes, article, manual, readme, guide', [
      { line: sheet, body: sheet, solid: sheet, cuts: [{ d: gap }, ...rows.map(([y, X], i) => ({ d: s => box(8, y - .8, X, y + .8, s ? 0 : .8), move: 'r' + i, pivot: [8, y] }))] },
      { tone: 2, line: s => P([[14, 2.5], [14, 8], [19.5, 8]], s ? 0 : 1.5, false), solid: flap },
      ...rows.map(([y, X], i) => ({ tone: 2, style: 'line', move: 'r' + i, pivot: [8, y], line: L([8.5, y], [X - .5, y]) })),
      ...rows.map(([y, X], i) => ({ tone: 3, tones: ['duotone', 'tritone'], style: 'solid', move: 'r' + i, pivot: [8, y], solid: s => box(8, y - .8, X, y + .8, s ? 0 : .8) }))
    ], Object.fromEntries(rows.map((_, i) => ['r' + i, write(i)])), 1000);
  }

  {
    const back = poly([[2.5, 4], [9, 4], [11.5, 7], [21.5, 7], [21.5, 20], [2.5, 20]], 1.75);
    const front = poly([[2.5, 11], [21.5, 11], [21.5, 20], [2.5, 20]], 1.75);
    const paper = s => P([[12.5, 7], [12.5, 2], [20, 2], [20, 7]], s ? 0 : 1, false) + L([14.5, 4.5], [18, 4.5]);
    const open = poly([[2.5, 20], [5.5, 12], [21.5, 12], [19.5, 20]], 1.25);
    add('folder', 'The front opens forward and a sheet peeks out', 'Lucide folder, redrawn', 'directory, files, collection, project, open, archive, group', [
      { line: back, body: back, style: 'line' },
      { style: 'solid', solid: s => P([[2.5, 4], [9, 4], [11.5, 7], [21.5, 7], [21.5, 10], [2.5, 10]], s ? 0 : 1) },
      { extra: true, tone: 2, move: 'paper', pivot: [16, 7], line: paper, solid: paper, width: 1.75 },
      { style: 'line', move: 'shut', line: L([2.5, 11], [21.5, 11]), body: front },
      { tone: 2, style: 'solid', move: 'shut', solid: front },
      { extra: true, style: 'solid', move: 'front', pivot: [12, 20], solid: poly([[2.5, 9], [21.5, 9], [21.5, 11], [5.25, 11], [2.5, 17]], .5) },
      { extra: true, tone: 2, style: 'solid', move: 'front', pivot: [12, 20], solid: open },
      { extra: true, tone: 2, style: 'line', move: 'front', pivot: [12, 20], line: open }
    ], {
         shut: [[0, {}], [40, { o: 0 }], [430, { o: 0 }], [480, {}], [500, {}]],
         front: hid([30, { o: 0, sy: 1.15 }], [50, { o: 1, sy: 1.1 }, 'out'], [160, {}], [340, {}, 'io'], [440, { sy: 1.15 }], [470, { o: 0, sy: 1.15 }]),
         paper: hid([90, { o: 0, sy: 0 }], [100, { sy: .1 }, 'out'], [240, {}], [330, {}, 'in'], [420, { sy: 0 }], [430, { o: 0, sy: 0 }]) });
  }

  {
    const half = k => poly([[12 + .6 * k, 7], [12 + 3 * k, 4.5], [12 + 9.5 * k, 4], [12 + 9.5 * k, 18], [12 + 3 * k, 18.5], [12 + .6 * k, 20.5]], 2);
    const leaf = poly([[12, 7], [15, 4.5], [21.5, 4], [21.5, 18], [15, 18.5], [12, 20.5]], 2);
    add('book', 'A page turns', 'Lucide book-open', 'read, library, guide, manual, documentation, pages, study, learn', [
      { line: half(-1), body: half(-1), solid: half(-1) },
      { solidTone: 2, line: half(1), body: half(1), solid: half(1) },
      { extra: true, tone: 2, move: 'turn', pivot: [12, 12], line: leaf, fill: s => P([[12, 7], [15, 4.5], [20, 2], [20, 15], [15, 18], [12, 20.5]], s ? 0 : 2) }
    ], { turn: hid([40, { o: 1 }, 'in'], [230, { sx: .05 }, 'out'], [430, { sx: -1 }], [480, { o: 0, sx: -1 }]) });
  }

  {
    const env = s => box(2, 7, 22, 21, s ? 0 : 2.5);
    const v = [[3, 8], [12, 14.5], [21, 8]];
    const flap = s => P(v, s ? 0 : 1.5, false);
    const pocket = s => P([[2, 7], [2, 21], [22, 21], [22, 7]], s ? 0 : 2.5, false) + P([[2, 7], [12, 14.5], [22, 7]], s ? 0 : 1.5, false);
    const letter = y => (s, b) => P([[7.5, y], [7.5, 5.25], [16.5, 5.25], [16.5, y]], s ? 0 : 1, false) + (b ? '' : L([10, 8], [14, 8]));
    add('mail', 'The flap opens, the letter comes out and the flap closes', 'Lucide mail', 'email, envelope, message, inbox, letter, contact, send', [
      { line: env, body: env, style: 'line', move: 'top' },
      { style: 'solid', solid: env, cuts: [{ d: fat(v, 1.75) }] },
      { tone: 2, style: 'line', move: 'top', line: flap },
      { tone: 2, tones: ['duotone', 'tritone'], style: 'solid', solid: fat(v, 1.75) },
      { extra: true, style: 'line', move: 'open', line: pocket },
      { extra: true, tone: 2, style: 'line', move: 'lift', pivot: [12, 7], line: flap },
      /* solid: the flap folds away while the letter is out, so the letter has room */
      { extra: true, tone: 2, style: 'solid', move: 'fold', pivot: [12, 7], solid: flap, width: 1.75 },
      { extra: true, tone: 2, style: 'line', move: 'letter', pivot: [12, 11], line: letter(11) },
      { extra: true, tone: 2, style: 'solid', move: 'letter', pivot: [12, 7], solid: s => box(6, 1, 18, 5.5, s ? 0 : 1) + box(8.5, 2.75, 15.5, 3.75) }
    ], { top: [[0, {}], [159, {}], [160, { o: 0 }], [379, { o: 0 }], [380, {}], [500, {}]],
         open: hid([159, { o: 0 }], [160, { o: 1 }], [379, { o: 1 }], [380, { o: 0 }]),
         lift: hid([20, { o: 1 }, 'in'], [80, { sy: 0 }, 'out'], [160, { sy: -.6 }], [380, { sy: -.6 }, 'in'], [430, { sy: 0 }, 'out'], [485, {}]),
         fold: hid([20, { o: 1 }, 'in'], [80, { sy: 0 }, 'out'], [145, { sy: -.45 }], [170, { o: 0, sy: -.6 }], [365, { o: 0, sy: -.6 }], [385, { sy: -.45 }, 'in'], [430, { sy: 0 }, 'out'], [485, {}]),
         letter: hid([159, { o: 0, sy: .2 }], [170, { sy: .3 }, 'out'], [260, {}], [320, {}, 'in'], [375, { sy: .2 }], [380, { o: 0, sy: .2 }]) });
  }

  {
    const bubble = s => s ? 'M3 3.5H21V17H9L3 20.9Z' : 'M6 3.5H18Q21 3.5 21 6.5V14Q21 17 18 17H9L4.5 20.5Q3 21.5 3 19.75V6.5Q3 3.5 6 3.5Z';
    const rows = [[8.5, 17], [12, 13.5]];
    const bar = (y, X) => s => box(7, y - .9, X, y + .9, s ? 0 : .9);
    add('feedback', 'The bubble stays while each line shrinks to its left end and writes out again, one after another', 'own', 'comment, review, opinion, suggestion, speech bubble, reply, report', [
      { line: bubble, body: bubble, solid: bubble, cuts: rows.map(([y, X], i) => ({ d: bar(y, X), move: 'r' + i, pivot: [7, y] })) },
      ...rows.map(([y, X], i) => ({ tone: 2, style: 'line', move: 'r' + i, pivot: [7, y], line: L([7.5, y], [X - .5, y]) })),
      ...rows.map(([y, X], i) => ({ tone: 2, tones: ['duotone', 'tritone'], style: 'solid', move: 'r' + i, pivot: [7, y], solid: bar(y, X) }))
    ], {
      r0: [[0, {}, 'in'], [180, { sx: .04 }], [230, { sx: .04 }, 'out'], [450, { sx: 1.04 }, 'io'], [540, {}], [800, {}]],
      r1: [[0, {}], [220, {}, 'in'], [400, { sx: .04 }], [450, { sx: .04 }, 'out'], [670, { sx: 1.04 }, 'io'], [760, {}], [800, {}]]
    }, 800);
  }
  {
    const bowl = 'M12 3C17.5 3 21.5 6.75 21.5 11.5S17.5 20 12 20Q10 20 ';
    const round = s => bowl + (s ? '8 19L2.75 21L4.5 15.5' : '8.5 19.4L4.25 21.1Q2.25 21.9 2.9 20L4.5 16') + 'Q2.5 14 2.5 11.5C2.5 6.75 6.5 3 12 3Z';
    const xs = [7.5, 12, 16.5];
    add('message', 'Three dots type inside the bubble', 'Lucide message-circle, redrawn', 'chat, typing, conversation, text, sms, comment, talk, reply', [
      { line: round, body: round, solid: round, cuts: xs.map((x, i) => ({ d: dot(x, 11.5, 1.5), move: 'd' + i })) },
      ...xs.map((x, i) => ({ tone: 2, style: 'line', move: 'd' + i, fill: (s, b) => dot(x, 11.5, b ? 1.5 : 1.25)(s) })),
      ...xs.map((x, i) => ({ tone: [2, 2, 3][i], tones: ['duotone', 'tritone'], style: 'solid', move: 'd' + i, solid: dot(x, 11.5, 1.5) }))
    ], Object.fromEntries(xs.map((_, i) => ['d' + i, dip({ y: -3 }, i * 100, 200)])));
  }

  {
    const nodes = [[6, 12], [17.5, 5.5], [17.5, 18.5]];
    const links = L([8.5, 10.5], [15, 7]) + L([8.5, 13.5], [15, 17]);
    add('share', 'A signal travels from one dot to the other two', 'Lucide share-2, redrawn', 'send, network, social, distribute, link, forward, publish', [
      { tone: 2, style: 'line', line: links },
      { tone: 2, tones: ['normal', 'tritone'], style: 'solid', solid: links, width: 2 },
      { tone: 1, tones: ['duotone'], style: 'solid', solid: L([9.9, 9.8], [13.6, 7.7]) + L([9.9, 14.2], [13.6, 16.3]), width: 2 },
      ...nodes.map(([x, y], i) => ({ tone: 1, move: 'n' + i, pivot: [x, y], style: 'line', line: dot(x, y, 3), body: dot(x, y, 3) })),
      ...nodes.map(([x, y], i) => ({ tone: 1, tones: ['normal', 'tritone'], style: 'solid', move: 'n' + i, pivot: [x, y], solid: dot(x, y, 3.5) })),
      ...nodes.map(([x, y], i) => ({ tone: 2, tones: ['duotone'], style: 'solid', move: 'n' + i, pivot: [x, y], solid: dot(x, y, 3.5) })),
      ...[1, 2].map(i => ({ extra: true, tone: 2, move: 's' + i, fill: dot(6, 12, 2) }))
    ], { n0: dip({ s: .65 }, 0, 140), n1: dip({ s: 1.18 }, 300, 180), n2: dip({ s: 1.18 }, 300, 180),
         s1: hid([60, { o: 0 }], [80, { o: 1 }, 'io'], [320, { x: 11.5, y: -6.5 }], [340, { o: 0, x: 11.5, y: -6.5 }]),
         s2: hid([60, { o: 0 }], [80, { o: 1 }, 'io'], [320, { x: 11.5, y: 6.5 }], [340, { o: 0, x: 11.5, y: 6.5 }]) });
  }

  {
    const head = s => P([[8.5, 3], [15.5, 3], [15, 9.5], [18.5, 13.5], [5.5, 13.5], [9, 9.5]], s ? 0 : 1);
    const marks = L([8, 20.5], [4.5, 19]) + L([16, 20.5], [19.5, 19]);
    add('pin', 'The pin is pushed in', 'Lucide pin', 'keep, stick, attach, fasten, pinned, save, thumbtack, favourite', [
      { move: 'push', parts: [
        { line: head, body: head, solid: head, cuts: [{ d: s => box(10.5, 5, 11.75, 9, s ? 0 : .6) }] },
        { tone: 2, line: L([7.5, 3], [16.5, 3]), solid: s => box(6.5, 2, 17.5, 4.25, s ? 0 : 1) }
      ] },
      { tone: 2, move: 'needle', pivot: [12, 21.5], line: L([12, 13.5], [12, 21.5]), solid: L([12, 13.5], [12, 21.5]), width: 2.25 },
      { extra: true, tone: 2, move: 'hit', line: marks, solid: marks, width: 1.75 }
    ], { push: [[0, {}, 'out'], [130, { y: -1.25 }, 'in'], [230, { y: 5 }], [350, { y: 5 }, 'io'], [470, {}], [500, {}]],
         needle: [[0, {}, 'out'], [130, { sy: 1.1 }, 'in'], [230, { sy: .38 }], [350, { sy: .38 }, 'io'], [470, {}], [500, {}]],
         hit: hid([230, { o: 0, s: .7 }, 'out'], [260, { s: 1 }], [380, { s: 1.15 }], [430, { o: 0, s: 1.15 }]) });
  }

  {
    const drop = s => (s ? 'M12 18.5' : 'M11 17.6Q12 18.4 13 17.6Q19 12.25 19 8.75C19 5 16 2 12 2S5 5 5 8.75Q5 12.25 11 17.6Z')
      + (s ? 'Q5 12.5 5 8.75C5 5 8 2 12 2S19 5 19 8.75Q19 12.5 12 18.5Z' : '');
    const hole = C(12, 8.75, 2.5);
    const spot = 'M8 18.75Q5 19.25 5 20.5C5 22.5 19 22.5 19 20.5Q19 19.25 16 18.75';
    add('location', 'The pin hops up inside the picture, lands, and the ground ring widens once', 'Lucide map-pin, redrawn', 'map, address, place, gps, marker, where, position, navigate', [
      { tone: 2, move: 'spot', pivot: [12, 20.5], line: spot, solid: spot, width: 2 },
      { extra: true, tone: 2, move: 'ring', pivot: [12, 20.5], line: spot, solid: spot, width: 1.5 },
      { move: 'drop', pivot: [12, 18], parts: [
        { line: drop, body: drop, solid: drop, cuts: [{ d: hole }] },
        { tone: 2, style: 'line', line: hole },
        { tone: 3, tones: ['duotone', 'tritone'], style: 'solid', solid: hole }
      ] }
    ], {
      drop: [[0, {}, 'io'], [100, { sx: 1.08, sy: .86 }, 'out'], [260, { y: -2.4, s: .84 }, 'in'], [410, { sx: 1.1, sy: .85 }, 'io'], [540, { y: -.4, s: .98 }, 'io'], [660, {}], [700, {}]],
      spot: [[0, {}], [390, {}, 'out'], [460, { sx: 1.12, sy: .96 }, 'io'], [610, {}], [700, {}]],
      ring: [[0, { o: 0 }], [400, { o: 0, sx: .8, sy: .8 }, 'out'], [440, { o: 1, sx: .95, sy: .9 }, 'out'], [660, { o: 0, sx: 1.3, sy: 1.05, y: -.35 }], [700, { o: 0 }]]
    }, 700);
  }

  {
    const tile = s => box(3, 6, 18, 21, s ? 0 : 4);
    add('notification', 'The badge squeezes in, pops up past its size and settles, one ring leaves it', 'own', 'badge, unread, alert, new, app icon, dot, updates, inbox', [
      { move: 'bump', parts: [
        { line: s => s ? 'M12 6H3V21H18V12' : 'M12 6H7Q3 6 3 10V17Q3 21 7 21H14Q18 21 18 17V12', body: tile, solid: s => s ? 'M3 6H11.5V12.5H18V21H3Z' : 'M3 10Q3 6 7 6H11.75A6 6 0 0 0 18 12.25V17Q18 21 14 21H7Q3 21 3 17Z' }
      ] },
      { solidTone: 2, move: 'badge', pivot: [17.5, 6.5], line: dot(17.5, 6.5, 3), solid: dot(17.5, 6.5, 4), body: dot(17.5, 6.5, 3) },
      { extra: true, style: 'line', tone: 2, move: 'ring', pivot: [17.5, 6.5], line: dot(17.5, 6.5, 3) },
      { extra: true, style: 'solid', tone: 2, move: 'ring', pivot: [17.5, 6.5], solid: dot(17.5, 6.5, 4), width: 1 }
    ], {
      badge: [[0, {}, 'io'], [160, { s: .55 }, 'io'], [340, { s: 1.24 }, 'io'], [480, { s: .94 }, 'io'], [600, {}], [700, {}]],
      bump: [[0, {}], [280, {}, 'out'], [360, { x: -.65, y: .65 }, 'io'], [520, {}], [700, {}]],
      ring: [[0, { o: 0 }], [290, { o: 0, s: .9 }, 'out'], [340, { o: 1, s: 1.02 }, 'out'], [620, { o: 0, s: 1.3 }], [700, { o: 0 }]]
    }, 700);
  }

  {
    const phone = s => box(4.5, 2, 19.5, 22, s ? 0 : 3);
    const banner = s => box(7.5, 7, 16.5, 12, s ? 0 : 1.5) + box(9.5, 8.75, 14.5, 10.25, s ? 0 : .75);
    add('phone-notification', 'The banner swipes up out of the screen while the next one slides down into its place', 'own', 'mobile, smartphone, push, alert, message, device, banner', [
      { line: phone, body: phone, solid: phone, cuts: [{ d: s => box(9.5, 18.25, 14.5, 19.75, s ? 0 : .75) }, { d: s => box(6.5, 5.5, 17.5, 13.5, s ? 0 : 2), move: 'card' }, { extra: true, d: s => box(6.5, 5.5, 17.5, 13.5, s ? 0 : 2), move: 'next' }] },
      { tone: 2, style: 'line', line: L([10, 18.5], [14, 18.5]) },
      { tone: 2, move: 'card', fill: banner },
      { extra: true, tone: 2, move: 'next', fill: banner }
    ], {
      card: [[0, {}, 'in'], [130, { y: -2.2 }, 'in'], [220, { y: -3, o: 0 }], [240, { o: 0 }], [698, { o: 0 }], [699, {}], [700, {}]],
      next: [[0, { o: 0 }], [160, { o: 0, y: -3 }, 'out'], [230, { o: 1, y: -2.2 }, 'io'], [460, { o: 1, y: .75 }, 'io'], [590, { o: 1 }], [698, { o: 1 }], [699, { o: 0 }], [700, { o: 0 }]]
    }, 700);
  }

  {
    const phone = s => box(2.5, 2.5, 13, 21.5, s ? 0 : 2.5);
    const home = s => box(5.75, 17.75, 9.75, 19.25, s ? 0 : .75);
    const near = 'M16.75 8.5Q19.25 12 16.75 15.5', far = 'M19.75 5.5Q24 12 19.75 18.5';
    const leave = (t, x) => [[0, {}], [t, {}, 'out'], [t + 130, { x, o: 0 }], [t + 131, { s: .75, o: 0 }, 'out'], [t + 300, {}], [900, {}]];
    const shake = [[0, {}, 'io'], ...[-4.5, 4.5, -4.5, 4.5, -3, 2].map((r, i) => [50 + i * 60, { r }, 'io']), [440, {}], [900, {}]];
    add('phone-ringing', 'The phone shakes in place and the sound arcs leave it one after the other', 'own', 'incoming notification, ringtone, phone sound, mobile alert, buzzing, smartphone, ring, call', [
      { move: 'shake', pivot: [7.75, 12], parts: [
        { line: phone, body: phone, solid: phone, cuts: [{ d: home }] },
        { tone: 2, style: 'line', line: L([6.5, 18.5], [9, 18.5]) },
        { tone: 3, tones: ['duotone', 'tritone'], solid: home }
      ] },
      { tone: 2, line: near, solid: near, width: 2.5, move: 'near', pivot: [13, 12] },
      { tone: 3, line: far, solid: far, width: 2.5, move: 'far', pivot: [13, 12] }
    ], { shake, near: leave(300, .6), far: leave(450, .3) }, 900);
  }

  {
    const ringed = (name, does, src, keys, face, marks, moves, act) => add(name, does, src, keys, [
      { line: face, body: face, style: 'line', move: 'ring' },
      { style: 'solid', move: 'ring', solid: face, width: 1.5 },
      { style: 'solid', move: 'face', solid: face, cuts: marks.map(m => ({ d: m.cut, move: m.move, pivot: m.pivot })) },
      ...marks.flatMap(m => [
        { tone: 2, style: 'line', move: m.move, pivot: m.pivot, line: m.line, fill: m.fill },
        { tone: 2, tones: ['duotone', 'tritone'], style: 'solid', move: m.move, pivot: m.pivot, solid: m.cut }
      ])
    ], moves, act);
    const bar = (y, Y) => s => box(10.75, y, 13.25, Y, s ? 0 : 1.25);
    ringed('info', 'The dot hops up and lands on the stem, which dips under it', 'Lucide info', 'information, about, help, details, hint, notice, circle i',
      C(12, 12, 9.5),
      [{ cut: bar(10.5, 17.5), line: L([12, 11], [12, 17]), move: 'stem', pivot: [12, 17] },
       { cut: dot(12, 7.5, 1.4), fill: (s, b) => dot(12, 7.5, b ? 1.6 : 1.25)(s), move: 'dot' }],
      { ring: [[0, {}], [700, {}]], face: [[0, {}], [700, {}]],
        dot: [[0, {}, 'out'], [170, { y: -2.4 }, 'in'], [340, { y: 1.8 }, 'io'], [490, { y: -.5 }, 'io'], [640, {}], [700, {}]],
        stem: [[0, {}], [290, {}, 'out'], [380, { sy: .72, sx: 1.1 }, 'io'], [520, { sy: 1.05 }, 'io'], [650, {}], [700, {}]] }, 700);
    ringed('alert', 'The ring stays while the mark hops up, lands with a small squash, and its dot bounces once', 'Lucide circle-alert', 'exclamation, attention, important, error, issue, problem, caution',
      C(12, 12, 9.5),
      [{ cut: bar(6.5, 13.5), line: L([12, 7], [12, 13]), move: 'stem', pivot: [12, 13] },
       { cut: dot(12, 16.5, 1.4), fill: (s, b) => dot(12, 16.5, b ? 1.6 : 1.25)(s), move: 'dot', pivot: [12, 16.5] }],
      { ring: [[0, {}], [700, {}]], face: [[0, {}], [700, {}]],
        stem: [[0, {}, 'out'], [160, { y: -1.8 }, 'in'], [320, { sy: .76, sx: 1.12 }, 'io'], [460, { sy: 1.06 }, 'io'], [600, {}], [700, {}]],
        dot: [[0, {}], [30, {}, 'out'], [190, { y: -1.4 }, 'in'], [340, { y: .4, sy: .88 }, 'out'], [460, { y: -1.1 }, 'in'], [570, { y: .3, sy: .9 }, 'io'], [680, {}], [700, {}]] }, 700);
  }

  {
    /* sharp corners stop short, so their points stay inside */
    const tri = s => P(s ? [[12, 3.25], [21.25, 20.5], [2.75, 20.5]] : [[12, 2.5], [22.5, 20.5], [1.5, 20.5]], s ? 0 : 2.5);
    const bar = s => box(10.75, 8.5, 13.25, 14.5, s ? 0 : 1.25), pt = dot(12, 17.25, 1.35);
    add('warning', 'The triangle rocks once from one base corner to the other while the mark hops and lands', 'Lucide triangle-alert', 'caution, danger, hazard, attention, crash, error, exclamation, risk', [
      { move: 'rock', pivot: [12, 20.5], parts: [
        { style: 'line', line: tri, body: tri },
        { style: 'solid', solid: tri, width: 1.25 },
        { style: 'solid', solid: tri, cuts: [{ d: bar, move: 'mark', pivot: [12, 18] }, { d: pt, move: 'mark', pivot: [12, 18] }] },
        { tone: 2, move: 'mark', pivot: [12, 18], parts: [
          { tone: 2, style: 'line', line: L([12, 9], [12, 14]), fill: (s, b) => dot(12, 17.25, b ? 1.6 : 1.25)(s) },
          { tone: 2, tones: ['duotone', 'tritone'], style: 'solid', solid: s => bar(s) + pt(s) }
        ] }
      ] }
    ], {
      rock: [[0, {}, 'io'], [60, { s: .89, r: -2 }, 'io'], [230, { s: .89, y: -1.1, r: -7 }, 'io'], [460, { s: .89, y: -1.1, r: 7 }, 'io'], [640, { s: .89, r: -1.5 }, 'io'], [745, { s: .9 }, 'out'], [800, {}]],
      mark: [[0, {}], [120, {}, 'out'], [340, { y: -1.6 }, 'in'], [540, { y: .5, sy: .88, sx: 1.08 }, 'io'], [680, {}], [800, {}]]
    }, 800);
  }

  {
    const whole = s => s ? 'M12 2.5L20.5 5.5V12C20.5 17 16.5 20 12 21.5C7.5 20 3.5 17 3.5 12V5.5Z'
      : 'M11 2.85Q12 2.5 13 2.85L19.5 5.15Q20.5 5.5 20.5 6.5V12C20.5 16.6 17.3 19.4 13 21.15Q12 21.55 11 21.15C6.7 19.4 3.5 16.6 3.5 12V6.5Q3.5 5.5 4.5 5.15Z';
    const tick = [[8, 12], [11, 15], [16.25, 9.5]];
    add('shield-check', 'The shield stays while the tick pulls back and strikes again, and the shield gives a little', 'Lucide shield-check', 'verified, secure, protected, safe, antivirus, trusted, approved, privacy', [
      { move: 'shield', parts: [
        { style: 'line', line: whole, body: whole },
        { style: 'solid', solid: whole, cuts: [{ d: fat(tick, 2.5), move: 'tick', pivot: [8, 12] }] },
        { tone: 2, style: 'line', move: 'tick', pivot: [8, 12], line: s => P(tick, s ? 0 : 1, false) },
        { tone: 2, tones: ['duotone', 'tritone'], style: 'solid', move: 'tick', pivot: [8, 12], solid: fat(tick, 2.5) }
      ] }
    ], {
      tick: [[0, {}, 'io'], [180, { s: .28 }, 'in'], [360, { s: 1.18 }, 'io'], [520, { s: .96 }, 'io'], [640, {}], [700, {}]],
      shield: [[0, {}], [280, {}, 'out'], [390, { s: .94, y: .4 }, 'io'], [540, { s: 1.02 }, 'io'], [670, {}], [700, {}]]
    }, 700);
    const core = s => s ? 'M12 7L16.5 8.75V12Q16.5 15 12 17Q7.5 15 7.5 12V8.75Z'
      : 'M11.2 7.3Q12 7 12.8 7.3L15.7 8.45Q16.5 8.75 16.5 9.6V12Q16.5 14.6 13 16.5Q12 17.1 11 16.5Q7.5 14.6 7.5 12V9.6Q7.5 8.75 8.3 8.45Z';
    const band = 'M-1 14L9 0H13L3 14Z';
    add('shield', 'A band of light passes over the shield', 'Lucide shield, redrawn', 'security, protection, defence, guard, safety, firewall, privacy', [
      { line: whole, body: whole, solid: whole, cuts: [{ d: core }, { extra: true, d: 'M1 16L8 6H11.5L4.5 16Z', move: 'band' }] },
      { tone: 2, style: 'line', line: core },
      { tone: 2, tones: ['duotone', 'tritone'], style: 'solid', solid: core },
      { extra: true, tone: 2, style: 'line', move: 'gleam', line: L([5.5, 11.5], [11, 5]), width: 2 }
    ], { band: hid([40, { o: 1 }, 'io'], [420, { x: 18, y: 4 }], [450, { o: 0, x: 18, y: 4 }]),
         gleam: hid([60, { o: 0 }], [110, { o: 1, x: 1, y: .5 }, 'io'], [350, { x: 9, y: 8 }], [430, { o: 0, x: 9.5, y: 9 }]) });
  }

  {
    const almond = s => s ? 'M2.1 12C5.4 7 8.7 5 12 5S18.6 7 21.9 12C18.6 17 15.3 19 12 19S5.4 17 2.1 12Z'
      : 'M2.4 11.2C5 7.2 8.3 5 12 5S19 7.2 21.6 11.2Q22.1 12 21.6 12.8C19 16.8 15.7 19 12 19S5 16.8 2.4 12.8Q1.9 12 2.4 11.2Z';
    const iris = C(12, 12, 4), pupil = C(12, 12, 2);
    const eye = (lid, look) => [
      { move: lid, parts: [
        { line: almond, body: almond, solid: almond, cuts: [{ d: iris, move: look }] },
        { tone: 2, style: 'line', move: look, line: C(12, 12, 3) },
        { tone: 2, style: 'solid', move: look, solid: pupil },
        { tone: 3, tones: ['duotone', 'tritone'], style: 'line', move: look, solid: C(12, 12, 1.5) }
      ] }
    ];
    add('eye', 'The lid blinks and the pupil looks aside', 'Lucide eye, redrawn', 'view, show, visible, watch, preview, look, reveal, observe',
      eye('lid', 'look'),
      { lid: [[0, {}, 'in'], [80, { sy: .08 }, 'out'], [180, {}], [500, {}]],
        look: [[0, {}], [170, {}, 'io'], [250, { x: 3.5 }], [320, { x: 3.5 }, 'io'], [400, { x: -3 }, 'io'], [480, {}], [500, {}]] });
    const slash = L([4, 3], [20, 21]);
    /* two halves either side of the slash: a cut would spill outside the almond */
    const low = s => s ? 'M7 6.4C5.4 7.8 3.6 10 2.1 12C5.4 17 8.7 19 12 19Q14.8 19 17 17.6Z'
      : 'M7 6.4C5 7.8 3.6 9.3 2.4 11.2Q1.9 12 2.4 12.8C5 16.8 8.3 19 12 19Q14.8 19 17 17.6Z';
    const high = s => s ? 'M10.5 5.1Q11.2 5 12 5C15.3 5 18.6 7 21.9 12Q20.9 13.8 19.8 15.1Z'
      : 'M10.5 5.1Q11.2 5 12 5C15.7 5 19 7.2 21.6 11.2Q22.1 12 21.6 12.8Q20.9 14 19.8 15.1Z';
    const shut = 'M2.5 11Q12 19 21.5 11' + L([6, 14], [4.5, 16.5]) + L([12, 15], [12, 18]) + L([18, 14], [19.5, 16.5]);
    add('eye-off', 'The slash pulls back, the eye looks and blinks, and the slash strikes again', 'Lucide eye-off, redrawn', 'hide, hidden, invisible, private, conceal, password, blind, unseen', [
      { move: 'open', parts: [
        { line: almond, body: almond },
        { move: 'broken', parts: [
          { style: 'solid', solid: low, cuts: [{ d: 'M9.34 9A4 4 0 0 0 14.66 15Z' }] },
          { style: 'solid', solid: high }
        ] },
        { tone: 2, style: 'line', move: 'look', line: C(12, 12, 3) },
        { tone: 2, style: 'solid', move: 'broken', solid: 'M10.67 10.5A2 2 0 0 0 13.33 13.5Z' },
        { extra: true, style: 'solid', move: 'whole', solid: almond, cuts: [{ d: iris, move: 'look' }] },
        { move: 'look', parts: [
          { extra: true, tone: 2, style: 'solid', move: 'whole', solid: pupil }
        ] }
      ] },
      { extra: true, move: 'shut', line: shut, solid: shut, width: 2.25 },
      { tone: 2, move: 'slash', pivot: [4, 3], line: slash, solid: slash, width: 2.25 }
    ], {
      open: [[0, {}, 'io'], [55, { s: .93 }], [440, { s: .93 }, 'in'], [495, { s: .93, sy: .08 }], [500, { s: .93, sy: .08, o: 0 }], [540, { s: .93, sy: .08, o: 0 }], [545, { s: .93, sy: .08 }, 'out'], [600, { s: .93 }, 'io'], [835, { s: .93 }, 'io'], [900, {}]],
      broken: [[0, {}], [175, {}], [215, { o: 0 }], [600, { o: 0 }], [640, {}], [900, {}]],
      whole: [[0, { o: 0 }], [175, { o: 0 }], [215, { o: 1 }], [600, { o: 1 }], [640, { o: 0 }], [900, { o: 0 }]],
      look: [[0, {}], [200, {}, 'io'], [290, { x: 2.8 }], [330, { x: 2.8 }, 'io'], [420, { x: -2.4 }], [460, { x: -2.4 }, 'io'], [510, {}], [900, {}]],
      shut: [[0, { o: 0 }], [485, { o: 0, s: .93 }], [500, { o: 1, s: .93 }], [540, { o: 1, s: .93 }], [555, { o: 0, s: .93 }], [900, { o: 0 }]],
      slash: [[0, {}, 'in'], [200, { d: 0 }], [220, { d: 0, o: 0 }], [570, { d: 0, o: 0 }], [585, { d: 0, o: 1 }, 'out'], [750, { s: 1.05 }, 'io'], [860, {}], [900, {}]]
    }, 900);
  }
}
