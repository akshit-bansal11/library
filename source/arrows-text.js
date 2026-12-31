/* Arrows, text and code, shapes and counting. Times are ms of a 500 ms act. */
{
  const R = (s, r) => s ? 0 : r;
  const poly = (pts, r = 1.5) => s => P(pts, R(s, r));
  /* open polyline */
  const path = (pts, r = 1) => s => P(pts, R(s, r), false);
  /* A bare stroke: line in thin/line/bold, a heavy stroke in solid. */
  const stroke = (d, o = {}) => ({ line: d, solid: d, width: 4, ...o });
  const run = (pts, o) => stroke(path(pts), o);
  /* a filled arrowhead in solid, an open one in the line styles */
  const head = (pts, o = {}) => [
    { style: 'line', line: path(pts, 1.5), ...o },
    { style: 'solid', solid: poly(pts, 1), ...o }
  ];
  const plate = { body: s => s ? box(2, 2, 22, 22) : C(12, 12, 10) };
  const dot = (x, y, r) => C(x, y, r);
  /* polygon shrunk toward its centre: a soft body that stays inside a tri outline */
  const inset = (pts, k) => { const c = [0, 1].map(i => pts.reduce((a, p) => a + p[i], 0) / pts.length); return pts.map(p => p.map((v, i) => n(c[i] + (v - c[i]) * k))); };
  const flip = pts => pts.map(([x, y]) => [24 - x, y]);
  const hid = (...keys) => [[0, { o: 0 }], ...keys, [500, { o: 0 }]];
  const moves = (...keys) => [[0, {}], ...keys, [500, {}]];
  /* gone, then draws itself from a to b */
  const draw = (a, b) => moves([20, { o: 0 }], [a, { o: 0, d: 0 }], [a + 30, { d: .15 }, 'io'], [b, {}]);
  /* moves are written on a 500 ms scale and stretched to the icon's act */
  const SLOW = ['circle', 'infinity', 'iteration-cw', 'iteration-ccw'];
  const add = (name, does, src, keys, parts, m) => {
    const act = SLOW.includes(name) ? 1100 : 800;
    icon({ name, does, src, keys, act, parts,
      moves: Object.fromEntries(Object.entries(m).map(([k, frames]) => [k, frames.map(([t, ...rest]) => [Math.round(t * act / 500), ...rest])])) });
  };

  /* ---------- arrows ---------- */

  add('chevron-first', 'The chevron runs back and the end bar gives as it is hit', 'Lucide chevron-first, redrawn',
    'first page, start, beginning, rewind, previous, pagination, skip back, caret', [
      plate,
      run([[18, 5], [11, 12], [18, 19]], { move: 'go' }),
      run([[6, 5], [6, 19]], { tone: 2, move: 'bar' })
    ], { go: moves([90, { x: 3 }, 'in'], [210, { x: -2.5 }, 'out'], [380, { x: .6 }, 'io'], [450, {}]),
         bar: moves([209, {}, 'out'], [250, { x: -2 }, 'io'], [330, { x: .8 }, 'io'], [410, {}]) });

  const shaftSolid = (a, b, o) => ({ style: 'solid', solid: L(a, b), width: 2.5, ...o });
  add('arrow-right', 'The head steps to the right and the shaft draws its tail up after it', 'Lucide arrow-right, redrawn',
    'next, forward, direction, east, pointer, continue, go, onward', [
      plate,
      { style: 'line', move: 'shaft', pivot: [4, 12], line: L([4, 12], [19, 12]) },
      shaftSolid([4, 12], [13.5, 12], { move: 'shaft', pivot: [4, 12] }),
      ...head([[12, 5], [19, 12], [12, 19]], { tone: 2, move: 'head' })
    ], { head: moves([20, {}, 'out'], [150, { x: 2.5 }], [300, { x: 2.5 }, 'io'], [420, { x: -.5 }, 'io'], [480, {}]),
         shaft: moves([20, {}, 'out'], [150, { sx: 1.16 }, 'io'], [300, { x: 2.5 }, 'io'], [440, {}]) });

  add('arrow-down', 'The head drops first and the shaft pours down after it', 'Lucide arrow-down, redrawn',
    'direction, south, downward, scroll down, lower, descend, pointer, below', [
      plate,
      { style: 'line', move: 'shaft', pivot: [12, 4], line: L([12, 4], [12, 19]) },
      shaftSolid([12, 4], [12, 13.5], { move: 'shaft', pivot: [12, 4] }),
      ...head([[5, 12], [12, 19], [19, 12]], { tone: 2, move: 'head' })
    ], { head: moves([20, {}, 'in'], [130, { y: 2.5 }], [340, { y: 2.5 }, 'io'], [430, { y: -.5 }, 'io'], [490, {}]),
         shaft: moves([120, {}, 'in'], [270, { sy: 1.167 }], [340, { sy: 1.167 }, 'io'], [460, {}]) });

  add('arrow-right-to-line', 'The arrow runs up to the end line and the line quivers from the stop', 'Lucide arrow-right-to-line, redrawn',
    'tab, move to end, last, dock right, skip forward, snap, push right, limit', [
      plate,
      { move: 'go', parts: [
        { style: 'line', line: L([3, 12], [15, 12]) },
        shaftSolid([3, 12], [10, 12]),
        ...head([[9, 6], [15, 12], [9, 18]], { tone: 2 })
      ] },
      run([[20, 5], [20, 19]], { tone: 2, move: 'bar' })
    ], { go: moves([110, { x: -1 }, 'in'], [220, { x: 2 }, 'out'], [330, { x: -.4 }, 'io'], [420, {}]),
         bar: moves([219, {}, 'out'], [250, { x: 1.5 }, 'io'], [295, { x: -1.2 }, 'io'], [340, { x: .8 }, 'io'], [385, { x: -.4 }, 'io'], [430, {}]) });

  add('sort', 'One arrow runs up while the other runs down, then they trade places', 'Lucide arrow-down-up, redrawn',
    'order, reorder, up down, ascending, descending, arrange, swap, rank', [
      plate,
      { move: 'left', parts: [
        { style: 'line', line: L([7, 4], [7, 20]) },
        shaftSolid([7, 4], [7, 16]),
        ...head([[3, 16], [7, 20], [11, 16]])
      ] },
      { move: 'right', parts: [
        { tone: 2, style: 'line', line: L([17, 20], [17, 4]) },
        shaftSolid([17, 20], [17, 8], { tone: 2 }),
        ...head([[13, 8], [17, 4], [21, 8]], { tone: 2 })
      ] }
    ], { left: moves([80, { y: 1.5 }, 'io'], [160, {}, 'io'], [260, { x: 10 }], [340, { x: 10 }, 'io'], [460, {}]),
         right: moves([80, { y: -1.5 }, 'io'], [160, {}, 'io'], [260, { x: -10 }], [340, { x: -10 }, 'io'], [460, {}]) });

  for (const [name, does, k, keys] of [
    ['iteration-cw', 'A dot runs clockwise round the loop and drives the arrowhead home', 1, 'loop, repeat, cycle, again, redo, iterate, sprint, clockwise'],
    ['iteration-ccw', 'A dot runs anticlockwise round the loop and drives the arrowhead home', -1, 'loop, repeat, cycle, again, undo, iterate, sprint, anticlockwise']
  ]) {
    const X = x => 12 - 12 * k + k * x, m = pts => pts.map(([x, y]) => [X(x), y]);
    const arc = s => `M${X(4.5)} 10.5A7.5 7.5 0 1 ${k > 0 ? 1 : 0} 12 18H${X(4.5)}`;
    add(name, does, `Lucide ${name}, redrawn`, keys, [
      plate,
      { style: 'line', line: arc },
      { style: 'solid', solid: arc.slice(0, arc.lastIndexOf('H')) + `H${X(9)}`, width: 3.5 },
      { style: 'line', tone: 2, move: 'head', line: path(m([[8, 14.5], [4.5, 18], [8, 21.5]]), 1.5) },
      { style: 'solid', tone: 2, move: 'head', solid: poly(m([[9.5, 13], [3, 18], [9.5, 23]]), 1) },
      { extra: true, tone: 2, move: 'bead', pivot: [12, 10.5], fill: C(X(4.5), 10.5, 2) }
    ], { bead: hid([30, { o: 1 }, 'io'], [260, { r: 270 * k }, 'in'], [340, { r: 270 * k, x: -7.5 * k }], [350, { o: 0, r: 270 * k, x: -7.5 * k }]),
         head: moves([330, {}, 'out'], [380, { x: -1.75 * k }, 'io'], [460, {}]) });
  }

  for (const [name, does, mirror, keys] of [
    ['chevrons-right', 'The rear chevron catches up with the front one and falls back', false, 'fast forward, next, double arrow, skip, expand, last, more, caret'],
    ['chevrons-left', 'The rear chevron catches up with the front one, leftward, and falls back', true, 'rewind, previous, double arrow, back, collapse, first, less, caret']
  ]) {
    const m = pts => mirror ? flip(pts) : pts, k = mirror ? -1 : 1;
    add(name, does, 'own', keys, [
      plate,
      run(m([[4, 5], [11, 12], [4, 19]]), { tone: 2, move: 'rear' }),
      run(m([[12, 5], [19, 12], [12, 19]]), { move: 'front' })
    ], { rear: moves([40, {}, 'in'], [220, { x: 6 * k }, 'out'], [270, { x: 5.5 * k }, 'io'], [450, {}]),
         front: moves([200, {}, 'out'], [260, { x: 1.5 * k }, 'io'], [380, {}]) });
  }

  /* ---------- text and code ---------- */

  /* letters: thinner solid strokes so the counters stay open */
  const ink = (d, o = {}) => stroke(d, { width: 2.75, ...o });
  const bigA = (x, o) => [
    ink(path([[x - 4.5, 18], [x, 6], [x + 4.5, 18]]), o),
    ink(L([x - 2.9, 14], [x + 2.9, 14]), { ...o, width: 2 })
  ];

  add('case-sensitive', 'The small a grows to a capital and shrinks back beside the big A', 'Lucide case-sensitive, redrawn',
    'match case, letter case, find, search option, capital, lowercase, typography', [
      plate,
      ...bigA(7),
      { tone: 2, move: 'small', pivot: [17.5, 18], parts: [
        ink(C(17.5, 14.5, 3.5), { tone: 2 }),
        ink(L([21, 11], [21, 18]), { tone: 2 })
      ] },
      ...bigA(17.5, { extra: true, tone: 2, move: 'cap', pivot: [17.5, 18] })
    ], { small: moves([120, { sy: 1.5 }], [121, { o: 0, sy: 1.5 }], [380, { o: 0, sy: 1.5 }], [381, { sy: 1.5 }, 'out'], [470, {}]),
         cap: hid([120, { o: 0, sy: .65 }], [121, { sy: .65 }, 'out'], [200, { sy: 1.06 }, 'io'], [250, {}], [300, {}, 'in'], [380, { sy: .65 }], [381, { o: 0 }]) });

  {
    const B = [
      'M14 6H17.25C20.75 6 20.75 12 17.25 12C21.75 12 21.75 18 17.25 18H14Z',
      L([14, 12], [17.25, 12])
    ];
    const strike = t => moves([t || 1, {}, 'out'], [t + 110, { y: -2.5, r: -16 }, 'in'], [t + 180, { y: .75, sy: .88 }, 'out'], [t + 240, { sy: 1.04 }, 'io'], [t + 280, {}]);
    add('case-upper', 'The two capitals are struck onto the line one after the other, like typebars', 'Lucide case-upper, redrawn',
      'uppercase, capitals, caps lock, all caps, letter case, typography, transform text', [
        plate,
        { move: 'a', pivot: [7, 18], parts: bigA(7) },
        { move: 'b', pivot: [17, 18], parts: B.map(d => ink(d, { tone: 2, width: 2.25 })) }
      ], { a: strike(0), b: strike(200) });
  }

  {
    const tall = (t, v) => moves([t || 1, {}, 'out'], [t + 110, { sy: v }, 'in'], [t + 220, { sy: .9 }, 'io'], [t + 280, {}]);
    add('case-lower', 'Each letter drops from capital height to lower case, one after the other', 'Lucide case-lower, redrawn',
      'lowercase, small letters, letter case, typography, transform text, minuscule, ab', [
        plate,
        { move: 'a', pivot: [7, 18], parts: [ink(C(7, 14.5, 3.5)), ink(L([10.5, 11], [10.5, 18]))] },
        { move: 'b', pivot: [17.5, 18], parts: [ink(C(17.5, 14.5, 3.5), { tone: 2 }), ink(L([14, 6], [14, 18]), { tone: 2 })] }
      ], { a: tall(0, 1.55), b: tall(200, 1.3) });
  }

  add('align-left', 'The ragged lines slide in until they all touch the left edge', 'Lucide align-left, redrawn',
    'text alignment, flush left, justify, paragraph, format, editor, ragged right', [
      plate,
      ...[[6, 19], [12, 13], [18, 16]].map(([y, X], i) => run([[3, y], [X, y]], { tone: i + 1, width: 3, move: 'l' + i }))
    ], { l0: moves([110, { x: 2 }, 'io'], [300, { x: -.4 }, 'io'], [380, {}]), l1: moves([110, { x: 7 }], [170, { x: 7 }, 'io'], [390, {}]), l2: moves([110, { x: 5 }], [250, { x: 5 }, 'io'], [470, {}]) });

  add('indent', 'The arrow pushes the text lines one step to the right', 'Lucide indent-increase, redrawn',
    'increase indent, tab, nest, paragraph, format, shift right, editor, margin', [
      plate,
      ...[6, 12, 18].map(y => run([[11, y], [19, y]], { width: 3, move: 'text' })),
      run([[3, 8], [7, 12], [3, 16]], { tone: 2, width: 3, move: 'push' })
    ], { push: moves([100, { x: -.5 }, 'in'], [230, { x: 4 }], [320, { x: 4 }, 'io'], [450, {}]),
         text: moves([160, {}, 'out'], [240, { x: 2 }], [330, { x: 2 }, 'io'], [460, {}]) });

  {
    const one = path([[3.5, 5.25], [5.5, 4], [5.5, 10]], .5);
    const two = s => 'M3.5 15.25C4.5 13.5 7.25 14 7.25 15.75C7.25 17 5.5 18 ' + (s ? '4 19.25V20' : '3.5 20') + 'H7.5';
    const count = t => moves([t, {}, 'out'], [t + 70, { y: -1 }, 'in'], [t + 140, { y: .5 }, 'io'], [t + 200, {}]);
    const answer = t => moves([t, {}, 'io'], [t + 90, { sx: .55 }, 'out'], [t + 180, { sx: 1.05 }, 'io'], [t + 230, {}]);
    add('list-ordered', 'The numbers tick down the list and each line answers its number', 'Lucide list-ordered, redrawn',
      'numbered list, steps, sequence, ranking, ol, editor, format, order', [
        plate,
        ink(one, { tone: 2, width: 2.25, move: 'n1' }),
        ink(two, { tone: 2, width: 2.25, move: 'n2' }),
        run([[11.5, 7], [20.5, 7]], { width: 3, move: 'l1', pivot: [11.5, 7] }),
        run([[11.5, 17], [20.5, 17]], { width: 3, move: 'l2', pivot: [11.5, 17] })
      ], { n1: count(20), l1: answer(90), n2: count(200), l2: answer(260) });
  }

  {
    const fold = (v, back, t) => moves([150, v, 'io'], [t, v, 'in'], [t + 120, back, 'io'], [t + 180, {}]);
    add('list-tree', 'The child lines fold up under the parent and drop back down their branches', 'Lucide list-tree, redrawn',
      'tree view, hierarchy, outline, nested, folder structure, subitems, parent child', [
        plate,
        run([[8, 5], [21, 5]], { width: 3 }),
        run([[4, 4], [4, 12], [8, 12]], { tone: 2, width: 2.5, move: 'b1', pivot: [4, 4] }),
        run([[4, 12], [4, 19], [8, 19]], { tone: 2, width: 2.5, move: 'b2', pivot: [4, 4] }),
        run([[12.5, 12], [21, 12]], { tone: 3, width: 3, move: 'c1', pivot: [12.5, 12] }),
        run([[12.5, 19], [21, 19]], { tone: 3, width: 3, move: 'c2', pivot: [12.5, 19] })
      ], { b1: fold({ sy: .55 }, { sy: 1.08 }, 210), c1: fold({ y: -3.6 }, { y: .6 }, 210),
         b2: fold({ sy: .55 }, { sy: 1.05 }, 280), c2: fold({ y: -6.75 }, { y: .75 }, 280) });
  }

  add('sort-az', 'A and Z change places while the arrow runs down beside them', 'Lucide arrow-down-a-z, redrawn',
    'alphabetical, order by name, ascending, arrange, letters, a to z, ranking', [
      plate,
      { style: 'line', move: 'shaft', pivot: [7, 4], line: L([7, 4], [7, 20]) },
      shaftSolid([7, 4], [7, 16], { move: 'shaft', pivot: [7, 4] }),
      ...head([[3, 16], [7, 20], [11, 16]], { move: 'arrow' }),
      { move: 'a', parts: [
        ink(path([[14.5, 10.5], [17.5, 3.5], [20.5, 10.5]]), { tone: 2, width: 2.25 }),
        ink(L([15.6, 8], [19.4, 8]), { tone: 2, width: 1.5 })
      ] },
      ink(path([[15, 13.5], [20, 13.5], [15, 20.5], [20, 20.5]], .5), { tone: 3, width: 2.25, move: 'z' })
    ], { arrow: moves([60, {}, 'io'], [240, { y: 1.5 }], [300, { y: 1.5 }, 'io'], [400, { y: -.4 }, 'io'], [460, {}]),
         shaft: moves([60, {}, 'io'], [240, { sy: 1.094 }], [300, { sy: 1.094 }, 'io'], [400, { sy: .975 }, 'io'], [460, {}]),
         a: moves([60, {}, 'io'], [150, { x: 1, y: 5 }, 'io'], [240, { y: 10 }], [300, { y: 10 }, 'io'], [380, { x: 1, y: 5 }, 'io'], [460, {}]),
         z: moves([60, {}, 'io'], [150, { x: -3, y: -5 }, 'io'], [240, { y: -10 }], [300, { y: -10 }, 'io'], [380, { x: -3, y: -5 }, 'io'], [460, {}]) });

  {
    /* each half turns about its own end, so only the middle point travels */
    const parts = [];
    for (const [k, tone] of [[1, 1], [-1, 2]]) {
      const X = x => 12 - k * (12 - x);
      const half = (y, d) => s => `M${X(9)} ${y}` + (s
        ? `H${X(6)}V${y + 6 * d}L${X(3)} 12`
        : `Q${X(6)} ${y} ${X(6)} ${y + 3 * d}V${y + 6 * d}Q${X(6)} 12 ${X(3)} 12`);
      parts.push(
        stroke(half(3.5, 1), { tone, width: 3, move: k > 0 ? 'p' : 'q', pivot: [X(9), 3.5] }),
        stroke(half(20.5, -1), { tone, width: 3, move: k > 0 ? 'q' : 'p', pivot: [X(9), 20.5] }));
    }
    const pinch = k => moves([140, { r: -13 * k }, 'io'], [230, { r: -13 * k }, 'out'], [320, { r: 5 * k }, 'io'], [400, { r: -2 * k }, 'io'], [460, {}]);
    add('braces', 'The middle points of the two braces pinch inward together and spring out', 'Lucide braces, redrawn',
      'curly brackets, code, json, object, programming, syntax, developer', [plate, ...parts], { p: pinch(1), q: pinch(-1) });
  }

  {
    const side = [[8.5, 3.5], [4, 3.5], [4, 20.5], [8.5, 20.5]];
    const apart = x => moves([120, { x }, 'io'], [360, { x }, 'io'], [460, {}]);
    add('brackets', 'The brackets slide apart, a cursor blinks between them and they close', 'Lucide brackets, redrawn',
      'square brackets, code, array, list, programming, syntax, developer', [
        plate,
        stroke(path(side, 2), { width: 3, move: 'l' }),
        stroke(path(flip(side), 2), { tone: 2, width: 3, move: 'r' }),
        { extra: true, tone: 2, move: 'cursor', line: L([12, 8], [12, 16]), solid: L([12, 8], [12, 16]), width: 2.5 }
      ], { l: apart(-1.5), r: apart(1.5),
           cursor: hid([110, { o: 0 }], [111, { o: 1 }], [190, { o: 1 }], [191, { o: 0 }], [260, { o: 0 }], [261, { o: 1 }], [350, { o: 1 }], [351, { o: 0 }]) });
  }

  {
    /* cells: top left x 7.5 y 6.5, and so on; 0 and 1 swap on a diagonal */
    const zero = (x, y) => [box(x - 2.5, y - 3.5, x + 2.5, y + 3.5, 2.5)];
    const one = (x, y) => [path([[x - 2, y - 2], [x, y - 3.5], [x, y + 3.5]], .5), L([x - 2.25, y + 3.5], [x + 2.25, y + 3.5])];
    const cells = [[7.5, 6.5, 0], [16.5, 6.5, 1], [7.5, 17.5, 1], [16.5, 17.5, 0]];
    const parts = [plate], m = {};
    cells.forEach(([x, y, v], i) => {
      const t = i * 90, tone = v ? 2 : 1;
      for (const [move, digit, extra] of [['was' + i, v, false], ['now' + i, 1 - v, true]]) {
        for (const d of (digit ? one : zero)(x, y)) parts.push(stroke(d, { tone, width: 2.25, move, pivot: [x, y], extra }));
      }
      m['was' + i] = moves([t + 1, {}, 'in'], [t + 55, { sx: 0 }], [t + 56, { o: 0, sx: 0 }], [t + 165, { o: 0, sx: 0 }], [t + 166, { sx: 0 }, 'out'], [t + 220, {}]);
      m['now' + i] = hid([t + 55, { o: 0, sx: 0 }], [t + 56, { sx: 0 }, 'out'], [t + 110, {}, 'in'], [t + 165, { sx: 0 }], [t + 166, { o: 0, sx: 0 }]);
    });
    add('binary', 'The digits flip between 0 and 1 one at a time', 'Lucide binary, redrawn',
      'bits, code, zeros and ones, data, machine, digital, computer', parts, m);
  }

  {
    const trunk = L([6, 3], [6, 15]), limb = s => s ? 'M18 9C18 14 14 18 9 18' : 'M18 9A9 9 0 0 1 9 18';
    const node = (x, y, o) => [
      { style: 'line', line: dot(x, y, 3), body: dot(x, y, o && o.tone ? 1.75 : 3), ...o },
      { style: 'solid', solid: dot(x, y, 3.75), ...o }
    ];
    add('git-branch', 'A commit dot leaves the trunk, travels up the branch line and docks at its end', 'Lucide git-branch, redrawn',
      'version control, fork, commit, repository, merge, source code, developer', [
        stroke(trunk, { width: 2.5 }),
        stroke(limb, { tone: 2, width: 2.5 }),
        ...node(6, 18),
        ...node(18, 6, { tone: 2, move: 'end', pivot: [18, 6] }),
        { extra: true, tone: 2, move: 'commit', fill: dot(6, 18, 2.25) }
      ], { commit: hid([30, { o: 1 }, 'in'], [90, { x: 3 }], [150, { x: 7.5, y: -1.2 }], [200, { x: 10.8, y: -4.5 }], [250, { x: 12, y: -9 }, 'out'], [320, { x: 12, y: -12 }], [330, { o: 0, x: 12, y: -12 }]),
           end: moves([310, {}, 'out'], [360, { s: 1.3 }, 'io'], [460, {}]) });
  }

  {
    const shell = box(7, 9, 17, 21.5, 5);
    const skull = 'M8.5 7.5A3.5 3.5 0 0 1 15.5 7.5Z';
    const legs = [[[7, 12], [3, 9.5]], [[7, 15], [2.5, 15]], [[7, 18], [3, 21]]];
    const step = k => moves([60, { r: 18 * k }, 'io'], [140, { r: -18 * k }, 'io'], [220, { r: 18 * k }, 'io'], [300, { r: -18 * k }, 'io'], [380, { r: 12 * k }, 'io'], [450, {}]);
    const twitch = k => moves([150, {}], [190, { r: 22 * k }], [230, { r: -8 * k }], [270, { r: 16 * k }], [330, {}]);
    add('bug', 'The legs scuttle in pairs and the feelers twitch while the shell stays put', 'Lucide bug, redrawn',
      'insect, debug, error, defect, issue, problem, beetle, testing', [
        { line: shell, body: shell, solid: shell, cuts: [{ d: s => box(11.25, 12, 12.75, 21.5, R(s, .75)) }] },
        { line: skull, body: skull, solid: skull },
        { tone: 2, style: 'line', line: L([12, 13], [12, 21.5]) },
        ...legs.flatMap((pts, i) => [[pts, 'l'], [flip(pts), 'r']].map(([p, side]) =>
          ink(L(...p), { tone: 2, width: 2.25, move: (i + (side === 'r')) % 2 ? 'b' : 'a', pivot: p[0] }))),
        ink(L([10, 5.5], [8, 3.5]), { tone: 3, width: 1.75, move: 'fl', pivot: [10, 5.5] }),
        ink(L([14, 5.5], [16, 3.5]), { tone: 3, width: 1.75, move: 'fr', pivot: [14, 5.5] })
      ], { a: step(1), b: step(-1), fl: twitch(-1), fr: twitch(1) });
  }

  {
    const star = poly([[17, 4], [18.25, 6.25], [20.5, 7.5], [18.25, 8.75], [17, 11], [15.75, 8.75], [13.5, 7.5], [15.75, 6.25]], .5);
    add('text-sparkle', 'The sparkle turns a quarter and swells, and the letter A hops after it', 'own',
      'ai text, screenshot letter, generate writing, rewrite, magic text, smart font, ocr', [
        plate,
        ink(path([[3, 20.5], [9, 5], [11.5, 11]]), { tone: 2, move: 'hop' }),
        ink(L([5.2, 15], [11, 15]), { tone: 2, width: 2, move: 'hop' }),
        { move: 'star', pivot: [17, 7.5], line: star, body: star, solid: star }
      ], { star: moves([50, { s: .85 }, 'out'], [170, { r: 45, s: 1.18 }, 'io'], [290, { r: 90 }], [498, { r: 90 }]),
           hop: moves([190, {}, 'out'], [260, { y: -2 }, 'in'], [330, { y: .6 }, 'out'], [400, { y: -.3 }, 'io'], [460, {}]) });
  }

  /* ---------- shapes and counting ---------- */

  {
    const ring = 'M12 3a9 9 0 1 1 0 18a9 9 0 1 1 0-18Z';
    add('circle', 'A compass arm swings once round the centre, tracing over the circle', 'Lucide circle, redrawn',
      'shape, round, ring, outline, loop, geometry, record, o', [
        { style: 'line', tones: ['normal', 'duotone'], move: 'ring', line: ring },
        { style: 'line', tones: ['tritone'], move: 'ring', line: 'M3 12a9 9 0 0 1 18 0' },
        { style: 'line', tones: ['tritone'], tone: 2, move: 'ring', line: 'M21 12a9 9 0 0 1-18 0' },
        { style: 'line', move: 'ring', body: C(12, 12, 7.75) },
        { style: 'solid', tones: ['normal', 'duotone'], move: 'fill', solid: C(12, 12, 10), cuts: [{ extra: true, d: 'M11.25 3h1.5v9h-1.5Z', move: 'arm' }] },
        { style: 'solid', tones: ['duotone'], tone: 2, move: 'ring', solid: ring, width: 2 },
        { style: 'solid', tones: ['tritone'], move: 'fill', solid: C(12, 12, 6.5), cuts: [{ extra: true, d: 'M11.25 3h1.5v9h-1.5Z', move: 'arm' }] },
        { style: 'solid', tones: ['tritone'], tone: 3, move: 'ring', solid: ring, width: 2 },
        { extra: true, tone: 2, style: 'line', move: 'arm', line: L([12, 12], [12, 3]) },
        { extra: true, tone: 2, move: 'point', fill: C(12, 3, 2) },
        { extra: true, tone: 2, move: 'pin', fill: C(12, 12, 1.75) }
      ], { ring: moves([330, {}, 'out'], [400, { s: 1.04 }, 'io'], [470, {}]),
           fill: moves([330, {}, 'out'], [400, { s: 1.04 }, 'io'], [470, {}]),
           arm: hid([40, { o: 1 }, 'io'], [400, { o: 1, r: 360 }], [460, { o: 0, r: 360 }]),
           point: hid([40, { o: 1 }, 'io'], [400, { o: 1, r: 360 }], [460, { o: 0, r: 360 }]),
           pin: hid([40, { o: 1 }], [400, { o: 1 }], [460, { o: 0 }]) });
  }

  {
    const core = (r, o) => ({ style: 'line', line: dot(12, 12, r), fill: dot(12, 12, r), move: 'drop', pivot: [12, 12 + r], ...o });
    add('dot', 'The dot hops up, falls, lands flat and rounds up again', 'Lucide dot, redrawn',
      'point, bullet, period, full stop, marker, status, small circle', [
        plate,
        core(3, { tones: ['normal', 'duotone'] }),
        core(3, { tones: ['tritone'], tone: 2 }),
        { style: 'solid', tones: ['normal'], move: 'drop', pivot: [12, 16.5], solid: dot(12, 12, 4.5) },
        { style: 'solid', tones: ['duotone'], solid: dot(12, 12, 9) },
        { style: 'solid', tones: ['tritone'], tone: 3, solid: dot(12, 12, 9) },
        { style: 'solid', tones: ['duotone', 'tritone'], tone: 2, move: 'drop', pivot: [12, 16.5], solid: dot(12, 12, 4.5) }
      ], { drop: moves([50, { sx: 1.2, sy: .8 }, 'out'], [160, { y: -4, sx: .85, sy: 1.15 }, 'in'], [260, { y: .75, sx: 1.45, sy: .5 }, 'out'], [340, { y: -1.25, sx: .9, sy: 1.1 }, 'io'], [410, { sx: 1.1, sy: .9 }, 'io'], [480, {}]) });
  }

  add('equal', 'The two bars slide opposite ways along themselves and lock back level', 'Lucide equal, redrawn',
    'same, identical, balance, result, math, comparison, is, sum', [
      plate,
      run([[5, 9], [19, 9]], { move: 'top' }),
      run([[5, 15], [19, 15]], { tone: 2, move: 'low' })
    ], { top: moves([30, {}, 'io'], [180, { x: 2 }], [230, { x: 2 }, 'in'], [360, { x: -.5 }, 'out'], [430, {}]),
         low: moves([30, {}, 'io'], [180, { x: -2 }], [230, { x: -2 }, 'in'], [360, { x: .5 }, 'out'], [430, {}]) });

  {
    /* a pencil point beside the stroke, coming down it */
    const nib = (x, move) => ({ extra: true, tone: 2, move, fill: s => P([[x + 2.25, 4], [x + 3, 1.5], [x + 5, 3.5]], R(s, .4)) });
    const write = t => hid([t, { o: 0 }], [t + 30, { o: 1 }, 'io'], [t + 190, { o: 1, y: 15.5 }], [t + 220, { o: 0, y: 15.5 }]);
    const press = t => moves([t + 40, {}, 'io'], [t + 120, { sy: .9 }, 'out'], [t + 180, { sy: 1.03 }, 'io'], [t + 240, {}]);
    const bar = (x, o) => run([[x, 4], [x, 20]], { pivot: [x, 20], ...o });
    add('tally-1', 'A pencil comes down the stroke and the stroke gives as it passes', 'Lucide tally-1, redrawn',
      'count one, mark, score, line, vertical bar, pipe, first', [
        plate,
        { tones: ['normal', 'duotone'], ...bar(12, { move: 'give' }) },
        { tones: ['tritone'], ...bar(12, { move: 'give', tone: 2 }) },
        nib(12, 'pen')
      ], { give: press(100), pen: write(100) });
    add('tally-2', 'A pencil comes down the first stroke and then the second, and each gives as it passes', 'Lucide tally-2, redrawn',
      'count two, marks, score, pause, double bar, second', [
        plate,
        bar(9, { move: 'give1' }),
        bar(15, { move: 'give2', tone: 2 }),
        nib(9, 'pen1'), nib(15, 'pen2')
      ], { give1: press(20), pen1: write(20), give2: press(250), pen2: write(250) });
  }

  {
    /* the outline stays; the foot of the middle edge runs along the base. Points never quite meet, so rounding holds. */
    const foot = dx => [12 + dx, n(21.5 - Math.abs(dx) * 5.5 / 9.5)];
    const near = ([x, y]) => [x + .01, y];
    const mid = dx => L([12, 3.25], foot(dx));
    const leftBody = dx => () => P([[12, 3.25], [2.5, 16], dx > 0 ? [12, 21.5] : foot(dx), near(foot(dx))], 0);
    const rightBody = dx => () => P([[12, 3.25], foot(dx), dx < 0 ? [12, 21.5] : near(foot(dx)), [21.5, 16]], 0);
    const leftFace = dx => s => { const [x, y] = foot(dx); return P([[11.25, 3], [2, 16], dx > 0 ? [11.25, 21.5] : [x - .75, y], [x - .74, y]], R(s, .75)); };
    const rightFace = dx => s => { const [x, y] = foot(dx); return P([[12.75, 3], [x + .75, y], dx < 0 ? [12.75, 21.5] : [x + .76, y], [22, 16]], R(s, .75)); };
    const outline = poly([[12, 3.25], [21.5, 16], [12, 21.5], [2.5, 16]], 1.25);
    const turn = g => moves([20, {}, 'io'], [160, { m: g(-6) }, 'io'], [340, { m: g(6) }, 'io'], [450, {}]);
    add('pyramid', 'The middle edge turns from one side to the other and both faces change width with it', 'Lucide pyramid, redrawn',
      'triangle, solid shape, 3d, egypt, hierarchy, levels, geometry', [
        { style: 'line', move: 'lb', body: leftBody(0) },
        { style: 'line', move: 'rb', body: rightBody(0) },
        { style: 'line', line: outline },
        { style: 'line', tone: 2, move: 'mid', line: mid(0) },
        { style: 'solid', move: 'ls', solid: leftFace(0) },
        { style: 'solid', tone: 2, move: 'rs', solid: rightFace(0) }
      ], { lb: turn(leftBody), rb: turn(rightBody), mid: turn(mid), ls: turn(leftFace), rs: turn(rightFace) });
  }

  {
    /* one closed outline; dy is how far the top face has sunk */
    const hex = dy => poly([[12, 2.5 + dy], [20.5, 7 + dy], [20.5, 17], [12, 21.25], [3.5, 17], [3.5, 7 + dy]], 1.25);
    const rim = dy => path([[3.5, 7 + dy], [12, 11.5 + dy], [20.5, 7 + dy]], 1);
    const post = dy => L([12, 11.5 + dy], [12, 21.25]);
    const top = dy => poly([[12, 2 + dy], [21, 6.75 + dy], [12, 11.25 + dy], [3, 6.75 + dy]], .75);
    const side = k => dy => poly([[12 - 8.5 * k, Math.min(8.5 + dy, 17.39)], [12 - .75 * k, Math.min(12.6 + dy, 21.24)], [12 - .75 * k, 21.25], [12 - 8.5 * k, 17.4]], .75);
    const sink = g => moves([20, {}, 'io'], [120, { m: g(9) }], [190, { m: g(9) }, 'io'], [370, { m: g(-.4) }, 'io'], [440, {}]);
    add('cuboid', 'The top face lifts and the sides grow up under it', 'Lucide cuboid, redrawn',
      'box, block, 3d, cube, volume, solid shape, brick, geometry', [
        { style: 'line', move: 'hex', line: hex(0), body: hex(0) },
        { style: 'line', tone: 2, move: 'rim', line: rim(0) },
        { style: 'line', tone: 3, move: 'post', line: post(0) },
        { style: 'solid', move: 'top', solid: top(0) },
        { style: 'solid', tone: 2, move: 'left', solid: side(1)(0) },
        { style: 'solid', tone: 3, move: 'right', solid: side(-1)(0) }
      ], { hex: sink(hex), rim: sink(rim), post: sink(post), top: sink(top), left: sink(side(1)), right: sink(side(-1)) });
  }

  {
    const lobe = k => {
      const X = x => 12 + k * x;
      return `M12 12C${X(2.3)} 9 ${X(3.3)} 7.75 ${X(5.25)} 7.75A4.25 4.25 0 0 ${k > 0 ? 1 : 0} ${X(5.25)} 16.25C${X(3.3)} 16.25 ${X(2.3)} 15 12 12`;
    };
    /* the bead's way, as offsets from the crossing */
    const way = [[2.6, -3], [5.25, -4.25], [8.25, -3], [9.5, 0], [8.25, 3], [5.25, 4.25], [2.6, 3], [0, 0]];
    const lap = [...way, ...way.map(([x, y]) => [-x, y])];
    add('infinity', 'A bead runs once round the whole figure of eight', 'own',
      'unlimited, endless, forever, loop, eternity, lemniscate, no limit, math', [
        plate,
        stroke(lobe(1), { width: 3 }),
        stroke(lobe(-1), { tone: 2, width: 3 }),
        { extra: true, tone: 2, move: 'bead', fill: C(12, 12, 1.5) }
      ], { bead: hid([30, { o: 1 }], ...lap.map(([x, y], i) => [30 + (i + 1) * 27, { x, y }]), [480, { o: 0 }]) });
  }
}
