/* Work, design and project logos, redrawn in this set's own geometry. Times are ms of a 500 ms act. */
{
  const R = (s, r) => s ? 0 : r;
  const rect = (x, y, X, Y, r = 0) => s => box(x, y, X, Y, R(s, r));
  const poly = (pts, r = 0) => s => P(pts, R(s, r));
  const open = (pts, r = 0) => s => P(pts, R(s, r), false);
  const pick = (round, sharp) => s => s ? sharp : round;
  /* closed shape: outline, filled in solid; only tone 1 carries the soft body, so tri has no double edge */
  const shape = (d, more = {}) => ({ line: d, ...(more.tone > 1 ? {} : { body: d }), solid: d, ...more });
  /* small closed shape: outlined in thin and line, filled in bold so that it does not melt */
  const chip = (d, more = {}) => {
    const g = (s, b) => typeof d === 'function' ? d(s, b) : d;
    return { line: (s, b) => b ? '' : g(s), fill: (s, b) => b ? g(s) : '', ...(more.tone > 1 ? {} : { body: d }), solid: d, ...more };
  };
  /* open stroke in every style; w is its solid width */
  const ink = (d, more = {}, w = 2.5) => ({ line: d, solid: d, width: w, ...more });
  const stroke = (d, more = {}) => ({ style: 'line', line: d, ...more });
  const plate = d => ({ style: 'line', body: d });
  const dip = (v, t = 0, len = 200) => [[0, {}], ...(t ? [[t, {}, 'out']] : []), [t + len / 2, v, 'io'], [t + len, {}], [500, {}]];
  const spring = (a, b, t = 0, len = 260) => [[0, {}], ...(t ? [[t, {}, 'io']] : []), [t + len * .35, a, 'io'], [t + len * .7, b, 'io'], [t + len, {}], [500, {}]];
  const travel = (...pts) => [[0, { o: 0 }], ...pts.map(([t, x, y]) => [t, { x, y }]), [500, { o: 0 }]];
  /* a polyline as a filled band w wide (mitred joins) */
  const band = (pts, w) => {
    const h = w / 2, side = k => pts.map((p, i) => {
      const nrm = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l * k, (b[0] - a[0]) / l * k]; };
      const u = i ? nrm(pts[i - 1], p) : nrm(p, pts[1]), v = i < pts.length - 1 ? nrm(p, pts[i + 1]) : u;
      const m = h / (1 + u[0] * v[0] + u[1] * v[1]);
      return [n(p[0] + (u[0] + v[0]) * m), n(p[1] + (u[1] + v[1]) * m)];
    });
    return s => P([...side(1), ...side(-1).reverse()], R(s, w / 3));
  };
  /* details cut out of a solid body; duo and tri fill the holes again in the second tone */
  const inlay = list => list.map(([d, move, pivot]) => ({ style: 'solid', tone: 2, tones: ['duotone', 'tritone'], move, pivot, solid: d }));
  const holes = list => list.map(([d, move, pivot]) => ({ d, move, pivot }));
  const ACT_MS = 900;
  const slow = moves => Object.fromEntries(Object.entries(moves).map(([k, v]) => [k, v.map(([t, ...rest]) => [Math.round(t * ACT_MS / 500), ...rest])]));
  const add = (name, does, keys, parts, moves) => icon({ name, does, src: 'own', keys, act: ACT_MS, parts, moves: slow(moves) });

  {
    const pts = [[15.5, 9], [13.75, 7.25], [11.25, 7.25], [9, 9], [8, 12], [8.25, 14.75], [9.75, 16.5], [12, 16.75], [14.25, 15.75], [16, 14]];
    const c = band(pts, 2.1);
    const run = travel(...pts.map(([x, y], i) => [40 + i * 40, n(x - pts[0][0]), n(y - pts[0][1])]));
    add('canva', 'A pen nib runs along the C as it is written', 'design, graphics, templates, letter c, poster, creative, editor, logo', [
      { line: C(12, 12, 9.5), body: C(12, 12, 9.5), solid: C(12, 12, 10.25), cuts: [{ d: c }, { extra: true, d: C(15.5, 9, 2), move: 'nib' }] },
      stroke(open(pts, 3), { tone: 2 }),
      ...inlay([[c]]),
      { extra: true, style: 'line', tone: 2, move: 'nib', fill: C(15.5, 9, 2) }
    ], { nib: run });
  }

  {
    const half = (side, y, s) => {
      const r = s ? .5 : 3.25, X = x => 12 + side * x;
      return s ? `M12 ${y}H${X(6.5)}V${y + 6.5}H12Z` : `M12 ${y}H${X(3.25)}a${r} ${r} 0 0 ${side > 0 ? 1 : 0} 0 6.5H12Z`;
    };
    const cell = (side, y) => s => {
      const a = side < 0 ? 5.25 : 12.75, b = a + 6, r = s ? .3 : 2.875, q = s ? .3 : .75;
      return P([[a, y, side < 0 ? r : q], [b, y, side > 0 ? r : q], [b, y + 5.75, side > 0 ? r : q], [a, y + 5.75, side < 0 ? r : q]], r);
    };
    const piece = (line, solid, tone, move, pivot) => [
      { line, ...(tone > 1 ? {} : { body: line }), tone, move, pivot },
      { style: 'solid', solid, tone, move, pivot }
    ];
    const moves = {};
    [-1, 1, -1, 1, -1].forEach((k, i) => { moves['p' + i] = spring({ x: k * 1.6 }, { x: -k * .4 }, i * 55, 220); });
    add('figma', 'The five pieces pop out and click back together one by one', 'design, prototype, interface, ui, collaboration, vector, mockup, logo', [
      ...piece(s => half(-1, 2.5, s), cell(-1, 2), 1, 'p0'),
      ...piece(s => half(1, 2.5, s), cell(1, 2), 2, 'p1'),
      ...piece(s => half(-1, 9, s), cell(-1, 9.25), 2, 'p2'),
      ...piece(C(15.25, 12.25, 3.25), C(15.25, 12.125, 3), 1, 'p3'),
      ...piece(s => s ? 'M12 15.5H5.5V22H12Z' : 'M12 15.5H8.75a3.25 3.25 0 1 0 3.25 3.25Z', s => s ? 'M11.25 16.5H5.25V22.5H11.25Z' : 'M11.25 16.5H8.25a3 3 0 1 0 3 3Z', 1, 'p4')
    ], moves);
  }

  {
    const top = poly([[6, 3.5], [18, 3.5], [18, 9.25], [12, 9.25]], .8), mid = poly([[6, 9.25], [12, 9.25], [18, 14.75], [6, 14.75]], .8);
    add('framer', 'The top and bottom flaps fold in and spring open', 'design, website builder, prototype, motion, no code, flaps, sites, logo', [
      { line: top, body: top, move: 'top', pivot: [12, 9.25] },
      { style: 'solid', move: 'top', pivot: [12, 9.25], solid: poly([[5.5, 2.5], [18.5, 2.5], [18.5, 8.5], [12, 8.5]], .6) },
      { line: mid, body: mid },
      { style: 'solid', tone: 2, solid: poly([[5.5, 9.75], [12.5, 9.75], [18.5, 15.25], [5.5, 15.25]], .6) },
      { line: poly([[6, 14.75], [12, 14.75], [12, 20]], .8), move: 'low', pivot: [12, 14.75] },
      { style: 'solid', move: 'low', pivot: [12, 14.75], solid: poly([[5.75, 16.5], [12.25, 16.5], [12.25, 22]], .6) }
    ], { top: spring({ sy: .45 }, { sy: 1.05 }, 0, 320), low: spring({ sy: .5 }, { sy: 1.05 }, 120, 320) });
  }

  {
    const frame = rect(2.5, 2.5, 21.5, 21.5, 4.5);
    const A = s => P([[5.25, 17.5], [8.25, 6.75], [10.75, 6.75], [13.75, 17.5], [11.6, 17.5], [11, 15.25], [8, 15.25], [7.4, 17.5]], R(s, .5)) + 'M8.6 13.25H10.4L9.5 9.75Z';
    const stem = rect(15.5, 11.25, 17.75, 17.5, .6), dot = C(16.625, 8, 1.35);
    add('illustrator', 'A pen point traces the A and the dot of the i drops into place', 'adobe, vector, design, drawing, artwork, letters ai, pen tool, logo', [
      { line: frame, body: frame, solid: frame, cuts: [{ d: A }, { d: stem }, { d: dot, move: 'drop' }, { extra: true, d: C(6.25, 17, 1.8), move: 'pen' }] },
      stroke(open([[6.25, 17], [9.5, 7.5], [12.75, 17]], 1), { tone: 2 }),
      stroke(L([7.5, 14], [11.5, 14]), { tone: 2 }),
      stroke(L([16.6, 11.75], [16.6, 17]), { tone: 2 }),
      { style: 'line', tone: 2, move: 'drop', fill: C(16.6, 8, 1.4) },
      ...inlay([[A], [stem], [dot, 'drop']]),
      { extra: true, style: 'line', tone: 2, move: 'pen', fill: C(6.25, 17, 1.8) }
    ], {
      pen: travel([30, 0, 0], [130, 3.25, -9.5], [230, 6.5, 0], [250, 6.5, 0]),
      drop: [[0, {}], [220, {}, 'out'], [300, { y: -3 }, 'in'], [370, { y: .9 }, 'out'], [420, { y: -.5 }, 'io'], [460, {}], [500, {}]]
    });
  }

  {
    const frame = rect(2, 2.5, 22, 21.5, 4.5);
    const bowl = 'M5 6.5H8.75a3.75 3.75 0 0 1 0 7.5H7.25V17.75H5ZM7.25 8.75V11.75H8.75a1.5 1.5 0 0 0 0-3Z';
    const es = band([[19, 11.6], [17.6, 10.9], [16, 11.3], [15.7, 12.7], [16.7, 13.8], [18.4, 14.5], [19, 15.8], [18.2, 17], [16.6, 17.2], [15.3, 16.5]], 1.7);
    add('photoshop', 'The P is stamped down and the s hops in after it', 'adobe, photo editing, image, retouch, design, letters ps, layers, logo', [
      { line: frame, body: frame, solid: frame, cuts: [{ d: bowl, move: 'p', pivot: [8, 12] }, { d: es, move: 's', pivot: [17, 17] }] },
      stroke(s => 'M6.25 17V7H8.5a3 3 0 0 1 0 6H6.25', { tone: 2, move: 'p', pivot: [8, 12] }),
      stroke('M18.5 11.75C17.5 10.5 15.25 10.75 15.25 12.5S18.5 14 18.5 15.75S16 17.75 14.75 16.5', { tone: 2, move: 's', pivot: [17, 17] }),
      ...inlay([[bowl, 'p', [8, 12]], [es, 's', [17, 17]]])
    ], {
      p: spring({ s: 1.18 }, { s: .9 }, 0, 260),
      s: [[0, {}], [180, {}, 'out'], [270, { y: -2.5, sy: 1.1 }, 'in'], [350, { sy: .75 }, 'out'], [420, { sy: 1.06 }, 'io'], [470, {}], [500, {}]]
    });
  }

  {
    /* the owner's signature: centre lines measured from LOGO.AkshitBansal.jpg, opened a little so that they stay apart */
    const legs = 'M16.2 13.7L4.3 14.25Q2.5 14.4 3.6 15.9L8.3 21.3Q9 22.2 9.15 21.1L11.3 1.9';
    const sweep = 'M6 11.5L4.8 11.1Q4 10.6 4.8 10Q6 9.3 8.2 8.5Q11.5 7 15.4 7Q20.8 7 20.8 10.7Q20.8 13 15.9 15.4L13.1 16.2';
    const low = 'M12.5 16.4H15.1Q17.6 16.4 17.2 18.5Q16.5 21 14.8 21.5';
    const stem = 'M13.2 12.6L11.95 20.6';
    const whole = 'M11.15 2L7.2 15.4', upper = 'M11.15 2L9.2 8.6';
    const left = (s, b) => b ? upper : whole;
    const top = [13.7, 9.8], extraDot = d => (s, b) => b ? '' : d;
    /* the pen goes up the left leg, down the right, back along the crossbar, round the bowls and down the i */
    const way = [[7.2, 15.4], [11.15, 2], [9.15, 21.1], [3.6, 15.4], [16.2, 13.7], [4.8, 10.6], [15.4, 7], [20.8, 10.7], [13.1, 16.2], [17.2, 18.5], [14.8, 21.5], [13.2, 12.6], [11.95, 20.6]];
    const pen = travel(...way.map(([x, y], i) => [20 + i * 28, n(x - 7.2), n(y - 15.4)]));
    add('ab11', 'A pen runs through the signature in writing order and the top dot hops and lands last', 'signature, monogram, akshit bansal, personal brand, initials, portfolio, mark, logo', [
      plate(C(15.5, 11, 3)),
      stroke(legs), stroke(left), stroke(stem),
      stroke(sweep, { tone: 2 }), stroke(low, { tone: 2 }),
      { style: 'line', tone: 2, move: 'dot', fill: (s, b) => C(...top, b ? 1 : .8) },
      { style: 'line', fill: extraDot(C(11.5, 22.4, .7)) },
      { style: 'line', fill: extraDot(C(6.7, 17, .7)) },
      ...[legs, upper, stem].map(d => ({ style: 'solid', solid: d, width: 2.7 })),
      ...[sweep, low].map(d => ({ style: 'solid', tone: 2, solid: d, width: 2.7 })),
      { style: 'solid', tone: 2, move: 'dot', solid: C(...top, 1.05) },
      { extra: true, style: 'line', tone: 2, move: 'pen', fill: C(7.2, 15.4, 1.5) },
      { extra: true, style: 'solid', move: 'pen', fill: C(7.2, 15.4, 1.9) }
    ], {
      pen,
      dot: [[0, {}], [360, {}, 'out'], [410, { y: -3 }, 'in'], [450, { y: .5 }, 'out'], [475, { y: -.3 }, 'io'], [500, {}]]
    });
  }

  {
    const trunk = poly([[9.25, 12], [14.75, 12], [14.75, 20.25], [12, 17.75], [9.25, 20.25]], .6);
    const crown = 'M12 2.5Q15.25 5.5 12 9Q8.75 5.5 12 2.5Z';
    const side = k => { const X = x => 12 + k * x; return `M${X(3)} 11.5Q${X(6)} 7.25 ${X(10)} 9.25Q${X(7.5)} 14 ${X(3)} 11.5Z`; };
    const low = k => { const X = x => 12 + k * x; return `M${X(5)} 15.5Q${X(9.25)} 14.25 ${X(9.75)} 18.5Q${X(5.5)} 20 ${X(5)} 15.5Z`; };
    const leaf = (d, move, pivot, tone = 1) => chip(d, { move, pivot, tone });
    const open_ = t => spring({ s: .55 }, { s: 1.12 }, t, 260);
    add('canopy', 'The leaves unfold in turn from the middle outward', 'leaves, tree, plant, nature, growth, project, green, logo', [
      shape(trunk),
      leaf(crown, 'c', [12, 9], 2),
      leaf(side(-1), 'm', [9, 11.5]), leaf(side(1), 'm', [15, 11.5]),
      leaf(low(-1), 'o', [7, 15.5], 2), leaf(low(1), 'o', [17, 15.5], 2)
    ], { c: open_(0), m: open_(100), o: open_(200) });
  }

  {
    /* four ticks and the arc round the corner of the dial, the needle between them */
    const at = (a, r) => [n(20.5 + r * Math.cos(a * Math.PI / 180)), n(20.5 + r * Math.sin(a * Math.PI / 180))];
    const tick = (a, move) => ({ ...ink(L(at(a, 11.5), at(a, 18)), { move, pivot: at(a, 11.5) }, 3) });
    const quarter = pick('M12.5 20.5A8 8 0 0 1 20.5 12.5V19.5Q20.5 20.5 19.5 20.5Z', 'M12.5 20.5A8 8 0 0 1 20.5 12.5V20.5Z');
    add('edgepad', 'The needle turns round the dial and each tick answers', 'edge dial, pointer, radial, gesture, shortcut, launcher, android, logo', [
      plate(quarter),
      stroke('M12.5 20.5A8 8 0 0 1 20.5 12.5', { tone: 2 }),
      { style: 'solid', tone: 2, solid: quarter },
      tick(180, 't0'), tick(202.5, 't1'), tick(247.5, 't2'), tick(270, 't3'),
      ink(L(at(225, 11.5), at(225, 19.5)), { tone: 2, move: 'needle', pivot: [20.5, 20.5] }, 3)
    ], {
      needle: [[0, {}, 'io'], [110, { r: -22.5 }], [170, { r: -22.5 }, 'io'], [300, { r: 25 }, 'io'], [330, { r: 22.5 }], [370, { r: 22.5 }, 'io'], [450, {}], [500, {}]],
      t0: dip({ sx: .6 }, 90, 120), t1: dip({ s: .55 }, 110, 140), t2: dip({ s: .55 }, 290, 140), t3: dip({ sy: .6 }, 330, 130)
    });
  }

  {
    const cross = 'M10.75 2.25H13.25V4.5H15.5V7H13.25V9.25H10.75V7H8.5V4.5H10.75Z';
    const cuffL = poly([[2, 10.5], [5, 9.5], [7.25, 17], [4.25, 18.25]], .6), cuffR = poly([[22, 10.5], [19, 9.5], [16.75, 17], [19.75, 18.25]], .6);
    const handL = 'M5.75 12H9.5L12 11L14 12.5L11 15.25Q9.75 16.25 9 15L8.75 14.5';
    const handR = 'M12 11H14.5L18.25 12';
    const under = 'M17.25 16.5L14.5 19.5Q13.5 20.75 12.25 19.75L7 16.5';
    const knuckle = 'M13 14.5L16 17.25';
    const fist = 'M6 11.25H9.5L12 10.25H14.75L18 11.25L16.5 17.25L13.75 20.5Q12.75 21.75 11 20.5L7.25 17.5Z';
    const gap = band([[9, 14.75], [10.25, 15], [14, 11.75]], 1.5);
    add('medishare', 'The two hands come apart, meet and shake under the cross', 'medicine, donation, health, handshake, charity, sharing, cross, logo', [
      chip(cross, { tone: 2, move: 'x', pivot: [12, 5.75] }),
      { move: 'l', parts: [chip(cuffL), stroke(handL, {}), stroke((s, b) => b ? '' : 'M7 16.5L11 19.25')] },
      { move: 'r', parts: [chip(cuffR), stroke(handR, { tone: 2 }), stroke('M17.25 16.5L14.5 19.5Q13 21 11 19.25', { tone: 2 }), stroke((s, b) => b ? '' : knuckle, { tone: 2 })] },
      plate(fist),
      { move: 'f', parts: [{ style: 'solid', solid: fist, cuts: [{ d: gap }] }, ...inlay([[gap]])] }
    ], {
      x: spring({ s: .75 }, { s: 1.07 }, 260, 200),
      l: [[0, {}, 'io'], [100, { x: -1.3 }, 'in'], [190, { x: .2 }, 'out'], [250, { y: -1.3 }, 'io'], [310, { y: .9 }, 'io'], [370, { y: -.6 }, 'io'], [430, {}], [500, {}]],
      r: [[0, {}, 'io'], [100, { x: 1.3 }, 'in'], [190, { x: -.2 }, 'out'], [250, { y: -1.3 }, 'io'], [310, { y: .9 }, 'io'], [370, { y: -.6 }, 'io'], [430, {}], [500, {}]],
      f: [[0, {}], [190, {}, 'out'], [250, { y: -1.3 }, 'io'], [310, { y: .9 }, 'io'], [370, { y: -.6 }, 'io'], [430, {}], [500, {}]]
    });
  }

  {
    const rune = L([7.5, 8], [16.5, 16], [12, 20], [12, 4], [16.5, 8], [7.5, 16]);
    const small = [[11, 2], [12.4, 2], [18.2, 7.4], [13.7, 12], [18.2, 16.6], [12.4, 22], [11, 22], [11, 14.7], [7.4, 18.2], [6, 16.8], [10.9, 12], [6, 7.2], [7.4, 5.8], [11, 9.3]];
    const k = ([x, y]) => [n(12 + (x - 12) * .8), n(12 + (y - 12) * .8)];
    const glyph = s => P(small.map(k), R(s, .3)) + [[[13, 9.8], [15.5, 7.35], [13, 4.9]], [[13, 19.1], [15.5, 16.65], [13, 14.2]]].map(t => P(t.map(k))).join('');
    const badge = rect(3.5, 1.5, 20.5, 22.5, 8);
    add('bluetooth', 'A signal dot pulses out of each side of the rune', 'wireless, pairing, connect, radio, device, headphones, signal, rune', [
      { line: rune },
      plate(C(12, 12, 8)),
      { style: 'solid', solid: badge, cuts: [{ d: glyph }, { extra: true, d: C(7, 12, 1.1), move: 'out_l', pivot: [7, 12] }, { extra: true, d: C(17, 12, 1.1), move: 'out_r', pivot: [17, 12] }] },
      ...inlay([[glyph]]),
      { extra: true, tone: 2, style: 'line', move: 'out_l', pivot: [7, 12], fill: C(7, 12, 1.5) },
      { extra: true, tone: 2, style: 'line', move: 'out_r', pivot: [17, 12], fill: C(17, 12, 1.5) }
    ], {
      ...Object.fromEntries([['out_l', -1], ['out_r', 1]].map(([m, k]) => [m, [[0, { o: 0 }], [1, { o: 0, s: .5 }], [60, { s: 1.3 }, 'io'], [130, { x: k, s: .8 }, 'io'], [200, { x: 1.8 * k, s: 1.3 }, 'io'], [240, { x: 2 * k, o: 0 }], [260, { o: 0, s: .5 }], [300, { s: 1.3 }, 'io'], [370, { x: k, s: .8 }, 'io'], [440, { x: 1.8 * k, s: 1.3 }, 'io'], [480, { x: 2 * k, o: 0 }], [499, { o: 0, s: .5 }], [500, { o: 0 }]]]))
    });
  }

  {
    const lid = rect(5, 9, 19, 11.5, 1);
    const cup = poly([[6.5, 11.5], [17.5, 11.5], [15.75, 22], [8.25, 22]], 1);
    const brew = poly([[7.75, 14.5], [16.25, 14.5], [15.75, 18.25], [8.25, 18.25]], .4);
    const wisp = x => `M${x} 5.25C${x - 1.5} 4.25 ${x + 1.5} 3.5 ${x} 2.5`;
    add('buy-me-a-coffee', 'The coffee fills the cup, the lid taps and the steam rises', 'coffee, donate, tip, support, creator, cup, drink, logo', [
      { move: 'lid', parts: [shape(lid)] },
      { line: cup, body: cup, solid: cup, cuts: [{ d: brew, move: 'fill', pivot: [12, 18.25] }] },
      { style: 'line', tone: 2, move: 'fill', pivot: [12, 18.25], fill: brew },
      ...inlay([[brew, 'fill', [12, 18.25]]]),
      ink(wisp(9.75), { tone: 2, move: 's1', pivot: [9.75, 5.25] }, 1.75),
      ink(wisp(14.25), { tone: 2, move: 's2', pivot: [14.25, 5.25] }, 1.75)
    ], {
      fill: [[0, {}, 'io'], [80, { sy: .15 }], [120, { sy: .15 }, 'io'], [300, { sy: 1.15 }, 'io'], [380, {}], [500, {}]],
      lid: [[0, {}], [290, {}, 'out'], [340, { y: -1.25 }, 'in'], [390, { y: .3 }, 'out'], [430, {}], [500, {}]],
      s1: [[0, {}, 'io'], [130, { y: -.75, sx: -1 }, 'io'], [260, { y: .4 }, 'io'], [380, { y: -.8, sx: -1 }, 'io'], [480, {}], [500, {}]],
      s2: [[0, {}], [60, {}, 'io'], [190, { y: -.75, sx: -1 }, 'io'], [320, { y: .4 }, 'io'], [420, { y: -.6 }, 'io'], [480, {}], [500, {}]]
    });
  }

  {
    const arms = [[[12, 8], [20.5, 8]], [[8.54, 14], [4.3, 6.6]], [[15.46, 14], [11.2, 21.4]]];
    const spin = (x, y, a) => { const c = Math.cos(a), q = Math.sin(a); return n(12 + (x - 12) * c - (y - 12) * q) + ' ' + n(12 + (x - 12) * q + (y - 12) * c); };
    const slits = [0, 1, 2].map(i => { const p = (x, y) => spin(x, y, i * Math.PI * 2 / 3); return `M${p(12, 6.5)}L${p(20.646, 6.5)}A10.25 10.25 0 0 1 ${p(21.437, 8)}L${p(15.775, 8)}A5.5 5.5 0 0 0 ${p(12, 6.5)}Z`; });
    const ring = C(12, 12, 5.5) + C(12, 12, 4);
    add('chrome', 'The three outer sectors turn a third round the still centre', 'google, browser, web, internet, surfing, chromium, wheel, logo', [
      plate(C(12, 12, 9.5)),
      stroke(C(12, 12, 9.5)),
      stroke(arms.map(a => L(...a)).join(''), { move: 'turn' }),
      stroke(C(12, 12, 4), { tone: 2 }),
      { style: 'solid', solid: C(12, 12, 10.25), cuts: [{ d: ring }, ...slits.map(d => ({ d, move: 'turn' }))] },
      { style: 'solid', tone: 2, tones: ['duotone', 'tritone'], solid: C(12, 12, 4) }
    ], { turn: [[0, {}, 'io'], [90, { r: -18 }, 'io'], [330, { r: 126 }, 'io'], [420, { r: 120 }], [421, {}], [500, {}]] });
  }

  {
    const far = 'M3.5 17.5C3 9.5 8 3.5 15 3.5Q19 3.5 21 5.5';
    const near = 'M7.5 20.5C6 13.5 10 8 15.75 8Q19 8 21 10';
    add('comet', 'The tail streaks sweep in behind the head, longest last', 'browser, perplexity, web, internet, meteor, space, tail, logo', [
      plate(C(15.25, 15.75, 5)),
      shape(C(15.25, 15.75, 3.25), { move: 'head', pivot: [15.25, 15.75] }),
      ink(near, { tone: 2, move: 'n', pivot: [15.25, 15.75] }),
      ink(far, { move: 'f', pivot: [15.25, 15.75] })
    ], {
      head: spring({ s: .75 }, { s: 1.15 }, 0, 220),
      n: spring({ r: -12 }, { r: 4 }, 70, 290),
      f: spring({ r: -14 }, { r: 4 }, 130, 340)
    });
  }

  {
    const dotc = C(4.75, 18.75, 2.75), mid = rect(9.25, 10, 14.25, 21.5, 2.25), tall = rect(16.5, 2.5, 21.5, 21.5, 2.25);
    add('google-analytics', 'The dot hops and the two bars rise in turn', 'analytics, statistics, traffic, chart, metrics, reports, website data, logo', [
      chip(dotc, { move: 'd' }),
      chip(mid, { tone: 2, move: 'm', pivot: [11.75, 21.5] }),
      chip(tall, { move: 't', pivot: [19, 21.5] })
    ], {
      d: [[0, {}, 'out'], [70, { y: -3 }, 'in'], [140, { y: .5 }, 'out'], [190, {}], [500, {}]],
      m: spring({ sy: .45 }, { sy: 1.1 }, 100, 240),
      t: spring({ sy: .4 }, { sy: 1.07 }, 200, 270)
    });
  }

  {
    const page = poly([[3, 3], [21, 3], [21, 15], [15, 21], [3, 21]], 2);
    const three = [[7.25, 8], [10.5, 8], [8.75, 10.5], [10.25, 11.25], [10.5, 13], [9, 14.25], [7.25, 13.75]];
    const c3 = band(three, 1.5), c1 = band([[13.25, 9.5], [15.25, 8], [15.25, 14.5]], 1.5);
    const fold = poly([[15, 15], [21, 15], [15, 21]], .6);
    add('google-calendar', 'The date flips over and the folded corner turns down', 'calendar, date, schedule, events, meetings, agenda, 31, logo', [
      { line: page, body: page, solid: poly([[2.5, 2.5], [21.5, 2.5], [21.5, 13.75], [13.75, 21.5], [2.5, 21.5]], 2), cuts: [{ d: c3, move: 'day', pivot: [11, 11] }, { d: c1, move: 'day', pivot: [11, 11] }] },
      stroke('M7.25 8H10.5L8.75 10.75C11.5 10.75 11.25 14.5 8.75 14.5Q7.75 14.5 7.25 14', { tone: 2, move: 'day', pivot: [11, 11] }),
      stroke(open([[13.25, 9.5], [15.25, 8], [15.25, 14.5]]), { tone: 2, move: 'day', pivot: [11, 11] }),
      chip(fold, { tone: 2, move: 'fold', pivot: [15, 15], solid: poly([[15.75, 15.75], [21.5, 15.75], [15.75, 21.5]], .5) }),
      ...inlay([[c3, 'day', [11, 11]], [c1, 'day', [11, 11]]])
    ], {
      day: [[0, {}, 'in'], [110, { sy: .1 }, 'out'], [210, { sy: 1.15 }, 'io'], [280, {}], [500, {}]],
      fold: spring({ s: .4 }, { s: 1.08 }, 200, 270)
    });
  }

  {
    const front = poly([[3.5, 7.5], [16, 7.5], [16, 16.5], [8, 16.5], [3.5, 19.75]], 1.5);
    const rear = [[8, 4.5], [8, 2.5], [21.5, 2.5], [21.5, 14], [19, 14]];
    const xs = [6, 9.25, 12.5];
    add('google-chat', 'The front bubble slides out and types its answer', 'chat, messages, conversation, bubbles, team, reply, workspace, logo', [
      { move: 'back', parts: [stroke(open(rear, 1.5), { tone: 2 }), { style: 'solid', tone: 2, solid: poly([[8, 2], [22, 2], [22, 14.5], [17.75, 14.5], [17.75, 5.75], [8, 5.75]], 1) }] },
      { move: 'front', parts: [
        { line: front, body: front, solid: front, cuts: xs.map((x, i) => ({ extra: true, d: C(x, 12.5, 1.1), move: 'd' + i, pivot: [x, 12.5] })) },
        ...xs.map((x, i) => ({ extra: true, style: 'line', tone: 2, move: 'd' + i, pivot: [x, 12.5], fill: C(x, 12.5, 1.2) }))
      ] }
    ], {
      front: [[0, {}, 'io'], [110, { x: -.6, y: .5 }, 'io'], [370, { x: -.6, y: .5 }, 'io'], [450, {}], [500, {}]],
      back: [[0, {}, 'io'], [110, { x: .7, y: -.4 }], [370, { x: .7, y: -.4 }, 'io'], [450, {}], [500, {}]],
      ...Object.fromEntries(xs.map((_, i) => ['d' + i, [[0, { o: 0 }], [110 + i * 50, { o: 0, s: .3 }, 'out'], [160 + i * 50, { s: 1.2 }, 'io'], [200 + i * 50, {}], [380, {}], [430, { o: 0, s: .3 }], [500, { o: 0 }]]]))
    });
  }

  {
    const body = poly([[8, 4.5], [15, 4.5], [15, 19.5], [2.5, 19.5], [2.5, 10]], 1.25);
    const fold = poly([[2.5, 10], [8, 4.5], [8, 10]], .5);
    const lens = poly([[15, 10], [21, 6], [21, 18], [15, 14]], 1);
    add('google-meet', 'The lens side swings open from the camera body', 'video call, meeting, camera, conference, webcam, hangouts, workspace, logo', [
      { line: body, body, solid: poly([[9.25, 4], [15, 4], [15, 20], [2, 20], [2, 11.25], [9.25, 11.25]], 1) },
      chip(fold, { tone: 2, move: 'fold', pivot: [8, 10], solid: poly([[2, 9.75], [7.75, 4], [7.75, 9.75]], .4) }),
      shape(lens, { tone: 2, move: 'lens', pivot: [15, 12], solid: poly([[16.5, 9.5], [21.5, 6], [21.5, 18], [16.5, 14.5]], .8) })
    ], {
      lens: [[0, {}, 'io'], [130, { sx: .55, sy: .85 }, 'io'], [170, { sx: .55, sy: .85 }, 'out'], [310, { sx: 1.07 }, 'io'], [400, {}], [500, {}]],
      fold: spring({ s: .55 }, { s: 1.12 }, 250, 220)
    });
  }

  {
    const page = poly([[3.5, 2], [15, 2], [20.5, 7.5], [20.5, 22], [3.5, 22]], 2);
    const flap = open([[14.5, 2.5], [14.5, 8], [20, 8]], .8);
    const table = rect(7.75, 11, 16.25, 18.5, .8);
    const cells = [[7.5, 10.75, 11.25, 14.25], [12.75, 10.75, 16.5, 14.25], [7.5, 15.75, 11.25, 19.25], [12.75, 15.75, 16.5, 19.25]];
    const at = [[7.5, 10.75], [16.5, 10.75], [7.5, 19.25], [16.5, 19.25]];
    const list = cells.map((c, i) => [rect(...c, .5), 'c' + i, at[i]]);
    const fit = (a, b) => [[0, {}, 'io'], [130, a, 'io'], [200, a, 'io'], [330, b, 'io'], [390, b, 'io'], [470, {}], [500, {}]];
    add('google-sheets', 'A column and then a row of the table are resized', 'spreadsheet, table, cells, data, rows, columns, workspace, logo', [
      { line: page, body: page, solid: page, cuts: [...holes(list), { d: poly([[14, 3.5], [19, 8.5], [14, 8.5]]) }] },
      stroke(flap),
      stroke((s, b) => b ? '' : table(s), { tone: 2 }),
      stroke((s, b) => b ? '' : L([12, 11], [12, 18.5]), { tone: 2, move: 'v' }),
      stroke((s, b) => b ? '' : L([7.75, 14.75], [16.25, 14.75]), { tone: 2, move: 'h' }),
      ...cells.map((c, i) => ({ style: 'line', tone: 2, move: 'c' + i, pivot: at[i], fill: (s, b) => b ? rect(...c, .5)(s) : '' })),
      ...inlay(list)
    ], {
      v: fit({ x: 1.6 }, {}), h: [[0, {}], [200, {}, 'io'], [330, { y: 1.4 }, 'io'], [390, { y: 1.4 }, 'io'], [470, {}], [500, {}]],
      c0: [[0, {}, 'io'], [130, { sx: 1.4 }], [200, { sx: 1.4 }, 'io'], [330, { sy: 1.4 }, 'io'], [390, { sy: 1.4 }, 'io'], [470, {}], [500, {}]],
      c1: [[0, {}, 'io'], [130, { sx: .6 }], [200, { sx: .6 }, 'io'], [330, { sy: 1.4 }, 'io'], [390, { sy: 1.4 }, 'io'], [470, {}], [500, {}]],
      c2: [[0, {}, 'io'], [130, { sx: 1.4 }], [200, { sx: 1.4 }, 'io'], [330, { sy: .6 }, 'io'], [390, { sy: .6 }, 'io'], [470, {}], [500, {}]],
      c3: [[0, {}, 'io'], [130, { sx: .6 }], [200, { sx: .6 }, 'io'], [330, { sy: .6 }, 'io'], [390, { sy: .6 }, 'io'], [470, {}], [500, {}]]
    });
  }

  {
    const page = poly([[3.5, 2], [15, 2], [20.5, 7.5], [20.5, 22], [3.5, 22]], 2);
    const flap = open([[14.5, 2.5], [14.5, 8], [20, 8]], .8);
    const frame = rect(7.5, 11.5, 16.5, 18.25, .8), hole = rect(7, 11, 17, 18.75, .8);
    const play = poly([[10.75, 13], [14, 14.9], [10.75, 16.8]], .4), at = [12, 14.9];
    add('google-slides', 'A play triangle lights up on the slide and goes out', 'presentation, slideshow, deck, pitch, talk, slide, workspace, logo', [
      { line: page, body: page, solid: page, cuts: [{ d: hole }, { d: poly([[14, 3.5], [19, 8.5], [14, 8.5]]) }] },
      stroke(flap),
      stroke(frame, { tone: 2 }),
      { style: 'solid', tone: 2, tones: ['duotone', 'tritone'], solid: hole, cuts: [{ extra: true, d: play, move: 'play', pivot: at }] },
      { extra: true, style: 'line', tone: 2, move: 'play', pivot: at, fill: play },
      { extra: true, style: 'solid', tones: ['normal'], move: 'play', pivot: at, fill: play }
    ], { play: [[0, { o: 0 }], [1, { o: 0, s: .4 }], [60, { o: 0, s: .4 }, 'out'], [170, { s: 1.2 }, 'io'], [230, { s: .95 }, 'io'], [280, {}], [400, {}, 'in'], [460, { o: 0, s: .4 }], [500, { o: 0 }]] });
  }

  {
    const ring = 'M18.4 5.6A9 9 0 1 0 21 12H12';
    const G = 'M19.07 4.93A10 10 0 1 0 22 12V10.25H12V13.75H17.74A6 6 0 1 1 16.24 7.76Z';
    const at = a => [n(12 + 8 * Math.cos(a * Math.PI / 180)), n(12 + 8 * Math.sin(a * Math.PI / 180))];
    const start = at(-45);
    const run = travel(...[-45, -90, -135, -180, -225, -270, -315, -360].map((a, i) => [30 + i * 35, n(at(a)[0] - start[0]), n(at(a)[1] - start[1])]));
    add('google', 'A search dot runs round the G and the bar slides in to meet it', 'search, letter g, engine, web, account, sign in, company, logo', [
      plate(C(12, 12, 9)),
      stroke('M18.4 5.6A9 9 0 1 0 21 12'),
      stroke(L([12, 12], [21, 12]), { tone: 2, move: 'bar', pivot: [21, 12] }),
      { style: 'solid', solid: 'M19.07 4.93A10 10 0 1 0 22 12V10.25H17.5A6 6 0 1 1 16.24 7.76Z', cuts: [{ extra: true, d: C(start[0], start[1], 1.5), move: 'run' }] },
      { style: 'solid', tone: 2, move: 'bar', pivot: [21, 12], solid: rect(12, 10.25, 22, 13.75, .5) },
      { extra: true, style: 'line', tone: 2, move: 'run', fill: C(start[0], start[1], 2) }
    ], {
      run,
      bar: [[0, {}], [230, {}, 'io'], [310, { sx: .5 }, 'io'], [390, { sx: 1.1 }, 'io'], [450, {}], [500, {}]]
    });
  }

  {
    const pin = 'M12 21.25C11 16.5 5.5 14 5.5 9.5a6.5 6.5 0 0 1 13 0C18.5 14 13 16.5 12 21.25Z';
    const solidPin = 'M12 22.5C10.75 17 4.5 14.5 4.5 9.5a7.5 7.5 0 0 1 15 0C19.5 14.5 13.25 17 12 22.5Z';
    const at = (a, r) => [n(12 + r * Math.cos(a * Math.PI / 180)), n(9.5 + r * Math.sin(a * Math.PI / 180))];
    const spokes = [225, 345, 105], eye = [12, 9.5];
    add('google-maps', 'The pin hops while its colour segments turn round the eye', 'maps, location, pin, navigation, directions, places, travel, logo', [
      { move: 'hop', pivot: [12, 21.25], parts: [
        { line: pin, body: pin, solid: solidPin, cuts: [{ d: C(12, 9.5, 2.75), move: 'eye', pivot: eye }, ...spokes.map(a => ({ d: band([at(a, 3.6), at(a, 5.9)], 1.5), move: 'band', pivot: eye }))] },
        stroke(spokes.map(a => L(at(a, 2.25), at(a, 6.25))).join(''), { tone: 2, move: 'band', pivot: eye }),
        stroke(C(12, 9.5, 2.25), { tone: 2, move: 'eye', pivot: eye }),
        ...inlay([[C(12, 9.5, 2.75), 'eye', eye]])
      ] }
    ], {
      hop: [[0, {}, 'io'], [70, { sy: .9 }, 'out'], [160, { y: -.75 }, 'in'], [250, { sy: .9 }, 'out'], [320, {}], [500, {}]],
      band: [[0, {}], [80, {}, 'io'], [330, { r: 128 }, 'io'], [400, { r: 120 }], [401, {}], [500, {}]],
      eye: dip({ sy: .15 }, 370, 120)
    });
  }

  {
    const frame = poly([[14.5, 2.75], [4, 7], [4, 17], [14.5, 21.25], [14.5, 18.25], [7.25, 17], [8.5, 15.5], [8.5, 8], [14.5, 6.5]], .7);
    const door = poly([[14.5, 2.75], [20, 4.5], [20, 19.5], [14.5, 21.25]], .7);
    add('microsoft-office', 'The folded door swings open and shut', 'office, productivity, documents, microsoft 365, suite, work, apps, logo', [
      shape(frame),
      shape(door, { tone: 2, move: 'door', pivot: [20, 12] })
    ], { door: [[0, {}, 'io'], [160, { sx: .65, k: -8 }, 'io'], [230, { sx: .65, k: -8 }, 'io'], [370, { sx: 1.1 }, 'io'], [440, {}], [500, {}]] });
  }

  {
    const front = poly([[8, 7.5], [21, 6.5], [21, 20.5], [8, 21.5]], 1.25);
    const shell = poly([[3, 3.5], [15.5, 2.5], [21, 6.5], [21, 20.5], [8, 21.5], [3, 16]], 1.25);
    const pts = [[11.75, 18.5], [11.75, 10.75], [17.25, 17.75], [17.25, 10.25]];
    const N = s => P([[10.5, 18.75], [10.5, 10.25], [13, 10], [16.25, 14.5], [16.25, 9.75], [18.5, 9.75], [18.5, 17.75], [16.25, 18], [12.75, 13.5], [12.75, 18.5]], R(s, .3));
    add('notion', 'A pen writes the N on the cover of the block', 'notes, docs, wiki, workspace, database, letter n, productivity, logo', [
      { line: shell, body: front },
      stroke((s, b) => open([[3.5, 4], [8, 7.5], [20.5, 6.75]], .8)(s, b) + L([8, 7.5], [8, 21])),
      stroke(open(pts, .6), { tone: 2 }),
      { style: 'solid', solid: poly([[7.75, 7.5], [21.5, 6.5], [21.5, 21], [7.75, 22]], 1), cuts: [{ d: N }, { extra: true, d: C(11.75, 18.5, 1.8), move: 'pen' }] },
      { style: 'solid', tone: 2, solid: poly([[2.5, 3], [15.75, 2], [20, 5], [7.5, 6], [6.25, 7], [6.25, 20], [2.5, 16]], .8) },
      ...inlay([[N]]),
      { extra: true, style: 'line', tone: 2, move: 'pen', fill: C(11.75, 18.5, 1.9) }
    ], { pen: travel([40, 0, 0], [160, 0, -7.75], [270, 5.5, -.75], [390, 5.5, -8.25], [420, 5.5, -8.25]) });
  }

  {
    const slab = poly([[3, 7.5], [21, 3], [21, 16.5], [3, 21]], 1);
    const strip = band([[6.5, 13.5], [17.5, 10.75]], 2.5);
    add('stripe', 'The bar is swiped along the slant like a card and comes back', 'payments, checkout, billing, card, money, transactions, slash, logo', [
      { line: slab, body: slab, solid: poly([[2.5, 7], [21.5, 2.25], [21.5, 17], [2.5, 21.75]], 1), cuts: [{ d: strip, move: 'swipe', pivot: [12, 12.125] }] },
      stroke(L([7.25, 13.3], [16.75, 10.95]), { tone: 2, move: 'swipe', pivot: [12, 12.125] }),
      ...inlay([[strip, 'swipe', [12, 12.125]]])
    ], { swipe: [[0, {}, 'io'], [110, { x: -2, y: .5 }], [150, { x: -2, y: .5 }, 'io'], [290, { x: 2.2, y: -.55 }, 'io'], [390, { x: -.4, y: .1 }, 'io'], [460, {}], [500, {}]] });
  }

  {
    const tray = open([[4.5, 14], [4.5, 21.5], [18.5, 21.5], [18.5, 14]], 1);
    const sheets = [[[8, 17.75], [15, 17.75]], [[8.25, 13], [15, 14.25]], [[10, 8.25], [15.75, 11.25]], [[14.25, 3.75], [18.75, 8.25]]];
    const drop = (i) => { const t = (i - 1) * 110; return [[0, {}], ...(t ? [[t, {}, 'out']] : []), [t + 100, { x: .6 * i / 3, y: -1.25 }, 'in'], [t + 180, { y: .6 }, 'out'], [t + 220, { y: -.3 }, 'io'], [t + 260, {}], [500, {}]]; };
    add('stack-overflow', 'The sheets drop onto the stack one by one', 'questions, answers, developers, programming help, community, stack, forum, logo', [
      { line: tray, body: rect(4.5, 14, 18.5, 21.5, 1), solid: poly([[3.25, 14], [5.75, 14], [5.75, 15.75], [17.25, 15.75], [17.25, 14], [19.75, 14], [19.75, 22.75], [3.25, 22.75]], .6) },
      ink(L(...sheets[0]), { tone: 2, move: 'bump' }, 2.25),
      ink(L(...sheets[1]), { tone: 2, move: 's1' }, 2.25),
      ink(L(...sheets[2]), { move: 's2' }, 2.25),
      ink(L(...sheets[3]), { tone: 2, move: 's3' }, 2.25)
    ], { s1: drop(1), s2: drop(2), s3: drop(3), bump: dip({ y: .6 }, 170, 100) });
  }

  {
    const H = poly([[2.5, 4], [5.25, 4], [5.25, 10.75], [8.25, 10.75], [8.25, 4], [11, 4], [11, 20], [8.25, 20], [8.25, 13.25], [5.25, 13.25], [5.25, 20], [2.5, 20]], .6);
    const block = rect(14.5, 4.5, 21, 19.5, .8);
    const h = { move: 'h', pivot: [6.75, 20] }, cur = { move: 'cur', pivot: [17.75, 19.5] };
    add('hacker-rank', 'The H is typed and the block cursor bounces after it', 'coding challenges, interview, programming, contest, letter h, cursor, practice, logo', [
      stroke(L([3.75, 4.5], [3.75, 19.5]) + L([9.75, 4.5], [9.75, 19.5]) + L([3.75, 12], [9.75, 12]), { tone: 2, ...h }),
      { style: 'solid', solid: H, ...h },
      { style: 'line', tones: ['normal'], line: block, fill: block, ...cur },
      { style: 'line', tones: ['duotone', 'tritone'], line: block, body: block, ...cur },
      { style: 'solid', tone: 2, solid: block, ...cur }
    ], {
      h: spring({ sy: .72 }, { sy: 1.08 }, 0, 230),
      cur: [[0, {}], [180, {}, 'io'], [240, { sy: .35 }, 'io'], [310, { sy: 1.1 }, 'io'], [360, {}, 'io'], [410, { sy: .6 }, 'io'], [470, {}], [500, {}]]
    });
  }

  {
    const bracket = 'M14 2.75L5.25 12Q3.5 14 5.25 16L8.5 19.5Q11.5 22.5 14.5 19.5L16.5 17.5';
    const arm = 'M9 8Q13.75 7.75 16.5 10.75';
    const dash = L([10.5, 14.75], [20.5, 14.75]);
    const k = ([x, y]) => [n(12 + (x - 12) * .85), n(12 + (y - 12) * .85)];
    const b = band([[14, 3], [5, 12.5], [5, 15.5], [9.5, 20], [12.5, 20], [16.5, 16.5]].map(k), 2);
    const a = band([[9.86, 8.8], [13.6, 8.7], [16.5, 11.1]].map(k), 2);
    const d = band([[11, 14.75], [20, 14.75]].map(k), 2);
    add('leetcode', 'The bracket bends and shoots the dash out of it', 'coding practice, interview, algorithms, programming, challenges, bracket, problems, logo', [
      ink(bracket, { style: 'line', move: 'bend', pivot: [4.5, 14] }),
      ink(arm, { style: 'line', move: 'bend', pivot: [4.5, 14] }),
      ink(dash, { style: 'line', tone: 2, move: 'dash' }),
      plate(C(11.5, 13, 7)),
      { style: 'solid', solid: rect(2, 2, 22, 22, 5), cuts: [{ d: b, move: 'bend', pivot: [6, 14] }, { d: a, move: 'bend', pivot: [6, 14] }, { d, move: 'dash' }] },
      ...inlay([[d, 'dash']])
    ], {
      bend: [[0, {}, 'io'], [130, { sx: .86, sy: 1.02 }], [180, { sx: .86, sy: 1.02 }, 'out'], [260, { sx: 1.06 }, 'io'], [350, {}], [500, {}]],
      dash: [[0, {}, 'io'], [150, { x: -3 }], [180, { x: -3 }, 'in'], [260, { x: 1.5 }, 'out'], [340, { x: -.6 }, 'io'], [420, {}], [500, {}]]
    });
  }

  {
    const body = 'M8.75 19C7.25 16.5 7 13.5 8.25 10.5V7C8.25 4.25 9.75 2.25 12 2.25S15.75 4.25 15.75 7v3.5C17 13.5 16.75 16.5 15.25 19';
    const full = 'M7.75 19.5C6 16.5 6 13.5 8 10V7C8 3.75 9.5 1.75 12 1.75S16 3.75 16 7v3C18 13.5 18 16.5 16.25 19.5Q15 21 12 21T7.75 19.5Z';
    const eyes = [C(10.4, 6.75, 1.05), C(13.6, 6.75, 1.05)];
    const beak = poly([[9.75, 9.75], [12, 8.75], [14.25, 9.75], [12, 11.75]], .4);
    const belly = 'M12 12.75c2 0 3.25 2 3.25 4.25S14 19.5 12 19.5s-3.25-.25-3.25-2.5S10 12.75 12 12.75Z';
    const foot = k => { const X = x => 12 + k * x; return poly([[X(8.5), 21.75], [X(6.5), 19], [X(3.5), 18.75], [X(1.25), 21.75]], .8); };
    add('linux', 'The penguin waddles: its flippers lift, its feet tap and its eyes blink', 'penguin, tux, operating system, open source, kernel, terminal, server, logo', [
      { line: body, body: body + 'Z', solid: full, cuts: [...eyes.map(d => ({ d, move: 'blink', pivot: [12, 6.75] })), { d: beak }, { d: belly }] },
      ink('M8.25 10.5Q5 13 4 17', { move: 'fl', pivot: [8.25, 10.5] }, 2.25),
      ink('M15.75 10.5Q19 13 20 17', { move: 'fr', pivot: [15.75, 10.5] }, 2.25),
      chip(foot(-1), { tone: 2, move: 'lf' }), chip(foot(1), { tone: 2, move: 'rf' }),
      ...eyes.map(d => ({ style: 'line', tone: 2, move: 'blink', pivot: [12, 6.75], fill: d })),
      { style: 'line', tone: 2, fill: beak },
      ...inlay([...eyes.map(d => [d, 'blink', [12, 6.75]]), [beak]])
    ], {
      fl: [[0, {}, 'io'], [80, { r: 20 }, 'io'], [160, {}, 'io'], [240, { r: 20 }, 'io'], [320, {}], [500, {}]],
      fr: [[0, {}, 'io'], [80, { r: -20 }, 'io'], [160, {}, 'io'], [240, { r: -20 }, 'io'], [320, {}], [500, {}]],
      lf: [[0, {}, 'io'], [80, { y: -1.5 }, 'io'], [160, {}], [500, {}]],
      rf: [[0, {}], [160, {}, 'io'], [240, { y: -1.5 }, 'io'], [320, {}], [500, {}]],
      blink: [[0, {}], [330, {}, 'io'], [370, { sy: .1 }, 'io'], [410, {}, 'io'], [440, { sy: .1 }, 'io'], [480, {}], [500, {}]]
    });
  }

  {
    const pane = (x, y) => (s, b) => { const w = b ? 7 : 7.75; return box(x ? 21 - w : 3, y ? 21 - w : 3, x ? 21 : 3 + w, y ? 21 : 3 + w, R(s, 1)); };
    const moves = {};
    [0, 1, 2, 3].forEach(i => { moves['p' + i] = spring({ s: .7 }, { s: 1.14 }, i * 80, 230); });
    add('windows', 'The four panes light up in turn round the window', 'microsoft, operating system, desktop, pc, panes, start menu, computer, logo',
      [[0, 0], [1, 0], [1, 1], [0, 1]].map(([x, y], i) => shape(pane(x, y), { tone: i % 2 + 1, move: 'p' + i, pivot: [x ? 17 : 7, y ? 17 : 7] })), moves);
  }

  {
    const ring = (r, more) => stroke(C(12, 12, r), more);
    const annulus = (a, b) => C(12, 12, a) + C(12, 12, b);
    add('zen-browser', 'A calm ripple leaves the centre through the rings', 'browser, web, internet, firefox fork, calm, rings, target, logo', [
      plate(C(12, 12, 9.75)),
      ring(9.75, { move: 'r2' }), ring(5.75, { tone: 2, move: 'r1' }),
      { style: 'line', move: 'r0', fill: C(12, 12, 2) },
      { style: 'solid', move: 'r2', solid: annulus(10.5, 8.25) },
      { style: 'solid', tone: 2, move: 'r1', solid: annulus(6.5, 4.5) },
      { style: 'solid', move: 'r0', solid: C(12, 12, 2.75) }
    ], { r0: spring({ s: .55 }, { s: 1.3 }, 0, 220), r1: spring({ s: .9 }, { s: 1.08 }, 100, 260), r2: spring({ s: .94 }, { s: 1.04 }, 210, 270) });
  }
}
