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

  const shaftSolid = (a, b, o) => ({ style: 'solid', solid: L(a, b), width: 2.5, ...o });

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

  {
    const trunk = L([6, 3], [6, 15]), limb = s => s ? 'M18 9C18 14 14 18 9 18' : 'M18 9A9 9 0 0 1 9 18';
    const node = (x, y, o) => [
      { style: 'line', line: dot(x, y, 3), body: dot(x, y, o && o.tone ? 1.75 : 3), ...o },
      { style: 'solid', solid: dot(x, y, 3.75), ...o }
    ];
    
  }

  {
    const shell = box(7, 9, 17, 21.5, 5);
    const skull = 'M8.5 7.5A3.5 3.5 0 0 1 15.5 7.5Z';
    const legs = [[[7, 12], [3, 9.5]], [[7, 15], [2.5, 15]], [[7, 18], [3, 21]]];
    const step = k => moves([60, { r: 18 * k }, 'io'], [140, { r: -18 * k }, 'io'], [220, { r: 18 * k }, 'io'], [300, { r: -18 * k }, 'io'], [380, { r: 12 * k }, 'io'], [450, {}]);
    const twitch = k => moves([150, {}], [190, { r: 22 * k }], [230, { r: -8 * k }], [270, { r: 16 * k }], [330, {}]);
    
  }

  {
    const star = poly([[17, 4], [18.25, 6.25], [20.5, 7.5], [18.25, 8.75], [17, 11], [15.75, 8.75], [13.5, 7.5], [15.75, 6.25]], .5);
    add('text-sparkle', 'The sparkle turns a quarter and swells, and the letter A hops after it', 'own',
      'ai text, screenshot letter, generate writing, rewrite, magic text, smart font, ocr', [
        plate,
        ink(path([[3, 20.5], [9, 6], [11.5, 12]]), { tone: 2, move: 'hop' }),
        ink(L([5.2, 15], [11, 15]), { tone: 2, width: 2, move: 'hop' }),
        { move: 'star', pivot: [17, 7.5], line: star, body: star, solid: star }
      ], { star: moves([50, { s: .75 }, 'out'], [170, { r: 45, s: 1.06 }, 'io'], [290, { r: 90 }], [498, { r: 90 }]),
           hop: moves([190, {}, 'out'], [260, { y: -1.5 }, 'in'], [330, { y: .6 }, 'out'], [400, { y: -.3 }, 'io'], [460, {}]) });
  }

  /* ---------- shapes and counting ---------- */

  {
    const ring = 'M12 3a9 9 0 1 1 0 18a9 9 0 1 1 0-18Z';
    
  }

  {
    const core = (r, o) => ({ style: 'line', line: dot(12, 12, r), fill: dot(12, 12, r), move: 'drop', pivot: [12, 12 + r], ...o });
    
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
    
  }

  {
    /* one closed outline; dy is how far the top face has sunk */
    const hex = dy => poly([[12, 2.5 + dy], [20.5, 7 + dy], [20.5, 17], [12, 21.25], [3.5, 17], [3.5, 7 + dy]], 1.25);
    const rim = dy => path([[3.5, 7 + dy], [12, 11.5 + dy], [20.5, 7 + dy]], 1);
    const post = dy => L([12, 11.5 + dy], [12, 21.25]);
    const top = dy => poly([[12, 2 + dy], [21, 6.75 + dy], [12, 11.25 + dy], [3, 6.75 + dy]], .75);
    const side = k => dy => poly([[12 - 8.5 * k, Math.min(8.5 + dy, 17.39)], [12 - .75 * k, Math.min(12.6 + dy, 21.24)], [12 - .75 * k, 21.25], [12 - 8.5 * k, 17.4]], .75);
    const sink = g => moves([20, {}, 'io'], [120, { m: g(9) }], [190, { m: g(9) }, 'io'], [370, { m: g(-.4) }, 'io'], [440, {}]);
    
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
