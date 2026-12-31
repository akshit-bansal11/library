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
  const ACT_MS = 900;
  const slow = moves => Object.fromEntries(Object.entries(moves).map(([k, v]) => [k, v.map(([t, ...rest]) => [Math.round(t * ACT_MS / 500), ...rest])]));
  const add = (name, does, keys, parts, moves) => icon({ name, does, src: 'own', keys, act: ACT_MS, parts, moves: slow(moves) });

  {
    /* the script C of the logo, filled in every weight: an outline of it would melt */
    const c = 'M16.3 14.05C15.85 14.05 15.9 14.6 15.1 15.5C14.25 16.5 13.2 17.2 12.05 17.2C10.1 17.2 8.85 15.45 8.85 13C8.85 8.8 11.2 6.4 13.25 6.4Q14.75 6.4 14.75 7.95C14.75 9.1 14.1 9.7 14.1 10.1Q14.1 10.4 14.45 10.4C15.35 10.4 16.4 9.4 16.4 7.9C16.4 6.5 15.15 5.5 13.1 5.5C9.75 5.5 6.75 8.6 6.75 12.95C6.75 16.3 8.65 18.5 11.6 18.5C14.75 18.5 16.55 15.4 16.55 14.4Q16.55 14.05 16.3 14.05Z';
    const way = [[14.3, 9.8], [15.5, 7.5], [13.3, 6], [9.8, 8], [7.9, 13], [9.5, 17], [12, 17.9], [14.8, 16.2], [16.2, 14.3]];
    const run = travel(...way.map(([x, y], i) => [40 + i * 42, n(x - way[0][0]), n(y - way[0][1])]));
    add('canva', 'A pen nib runs along the C as it is written', 'design, graphics, templates, letter c, poster, creative, editor, logo', [
      { line: C(12, 12, 9.75), body: C(12, 12, 9.75), solid: C(12, 12, 10), cuts: [{ d: c }, { extra: true, d: C(...way[0], 1.7), move: 'nib' }] },
      { style: 'line', tone: 2, fill: c },
      ...inlay([[c]]),
      { extra: true, style: 'line', tone: 2, move: 'nib', fill: C(...way[0], 1.7) }
    ], { nib: run });
  }

  {
    /* five pieces at the logo's 2:3 proportion; its curves stay curves when sharp */
    const half = y => `M12 ${y}H8.75a3.25 3.25 0 0 0 0 6.5H12Z`, halfR = y => `M12 ${y}H15.25a3.25 3.25 0 0 1 0 6.5H12Z`;
    const low = 'M12 15.5H8.75a3.25 3.25 0 1 0 3.25 3.25Z';
    const piece = (line, solid, tone, move) => [
      { line, ...(tone > 1 ? {} : { body: line }), tone, move },
      { style: 'solid', solid, tone, move }
    ];
    const moves = {};
    [-1, 1, -1, 1, -1].forEach((k, i) => { moves['p' + i] = spring({ x: k * 1.6 }, { x: -k * .4 }, i * 55, 220); });
    add('figma', 'The five pieces pop out and click back together one by one', 'design, prototype, interface, ui, collaboration, vector, mockup, logo', [
      ...piece(half(2.5), 'M11.6 2H8.65a3.35 3.35 0 0 0 0 6.7H11.6Z', 1, 'p0'),
      ...piece(halfR(2.5), 'M12.4 2H15.35a3.35 3.35 0 0 1 0 6.7H12.4Z', 2, 'p1'),
      ...piece(half(9), 'M11.6 9.2H8.65a3.1 3.1 0 0 0 0 6.2H11.6Z', 2, 'p2'),
      ...piece(C(15.25, 12.25, 3.25), C(15.35, 12.3, 3.15), 1, 'p3'),
      ...piece(low, 'M11.6 15.9H8.65a3.05 3.05 0 1 0 2.95 3.05Z', 1, 'p4')
    ], moves);
  }

  {
    const top = poly([[5.33, 2], [18.67, 2], [18.67, 8.67], [12, 8.67]], .5), mid = poly([[5.33, 8.67], [12, 8.67], [18.67, 15.33], [5.33, 15.33]], .5);
    const low = poly([[5.33, 15.33], [12, 15.33], [12, 21.6], [11.6, 21.6]], .5);
    add('framer', 'The top and bottom flaps fold in and spring open', 'design, website builder, prototype, motion, no code, flaps, sites, logo', [
      shape(top, { move: 'top', pivot: [12, 8.67] }),
      shape(mid, { tone: 2 }),
      shape(low, { move: 'low', pivot: [12, 15.33] })
    ], { top: spring({ sy: .45 }, { sy: 1.02 }, 0, 320), low: spring({ sy: .5 }, { sy: 1.02 }, 120, 320) });
  }

  {
    const frame = () => box(2, 2.25, 22, 21.75, 3.6);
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
    const frame = () => box(2, 2.25, 22, 21.75, 3.6);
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
    /* a pointed leaf between two tips, w its half width */
    const lens = (ax, ay, bx, by, w) => {
      const r = n((((bx - ax) ** 2 + (by - ay) ** 2) / 4 + w * w) / (2 * w));
      return `M${n(ax)} ${n(ay)}A${r} ${r} 0 0 1 ${n(bx)} ${n(by)}A${r} ${r} 0 0 1 ${n(ax)} ${n(ay)}Z`;
    };
    /* each part twice: duo and tri rank the greens differently */
    const toned = (tri, duo, mk) => [mk({ tones: ['normal', 'tritone'], tone: tri }), mk({ tones: ['duotone'], tone: duo })];
    /* line, bold and solid each take [ax, ay, bx, by, half width]: thin and line open the gaps, bold fills with gaps of about 1 */
    const leaf = (move, k, line, bold, solid, tri, duo) => {
      const at = a => k ? lens(k - a[0], a[1], k - a[2], a[3], a[4]) : lens(...a);
      const g = (s, b) => at(b ? bold : line);
      const x = a => k ? k - a : a;
      return {
        move, pivot: [x(solid[2]), solid[3]],
        parts: toned(tri, duo, tone => ({ line: (s, b) => b ? '' : g(s, b), fill: (s, b) => b ? g(s, b) : '', ...(duo === 1 ? { body: g } : {}), solid: at(solid), ...tone }))
      };
    };
    const flag = (x, y, X, Y, mid, notch) => poly([[x, y], [X, y], [X, Y], [mid, notch], [x, Y]]);
    /* a sharp miter runs far below its corner, so the sharp outline stops higher to end where the others do */
    const roundLine = flag(9.3, 11.75, 14.55, 19.3, 11.92, 16.95), sharpLine = flag(9.3, 11.75, 14.55, 18.2, 11.92, 15.8);
    /* bold is the banner with a banner-shaped opening, 1.5 thick */
    const opening = flag(10.45, 12.65, 13.4, 16.4, 11.92, 15.1);
    const trunk = (s, b) => b ? '' : (s ? sharpLine : roundLine)(s);
    const full = flag(8.93, 11.18, 14.91, 19.73, 11.92, 17.05);
    const upper = [[5.8, 6.3, 8.45, 9.9, 1.35], [5.55, 6.15, 8.2, 9.75, 1.45], [5.65, 6.15, 8.9, 10.55, 1.65]];
    const side = [[2.2, 11.8, 7.55, 12.6, 1.35], [2, 11.8, 7.6, 12.65, 1.6], [2, 11.8, 8.5, 12.75, 1.9]];
    const low = [[7.6, 14.9, 5.75, 17.55, 1.1], [7.55, 14.8, 5.5, 17.7, 1.15], [8.07, 14.35, 5.6, 17.68, 1.25]];
    const open_ = t => spring({ s: .55 }, { s: 1.1 }, t, 260);
    add('canopy', 'The leaves unfold in turn from the middle outward', 'leaves, tree, plant, nature, growth, project, green, logo', [
      ...toned(1, 2, tone => ({ line: trunk, fill: (s, b) => b ? full(s) + opening(s) : '', body: (s, b) => b ? full(s) : trunk(s, b), solid: full, ...tone })),
      leaf('c', 0, [11.92, 4.45, 11.92, 9.95, 1.6], [11.92, 4.3, 11.92, 9.9, 1.75], [11.92, 4.27, 11.92, 10.83, 1.89], 2, 2),
      leaf('u', 0, ...upper, 2, 2), leaf('u', 24.3, ...upper, 3, 1),
      leaf('m', 0, ...side, 2, 2), leaf('m', 24, ...side, 2, 2),
      leaf('o', 0, ...low, 3, 1), leaf('o', 23.75, ...low, 2, 2)
    ], { c: open_(0), u: open_(80), m: open_(160), o: open_(240) });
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
    const toned = (tri, duo, mk) => [mk({ tones: ['normal', 'tritone'], tone: tri }), mk({ tones: ['duotone'], tone: duo })];
    const cross = poly([[11.3, 4.05], [12.8, 4.05], [12.8, 6], [14.9, 6], [14.9, 7.5], [12.8, 7.5], [12.8, 9.45], [11.3, 9.45], [11.3, 7.5], [9.2, 7.5], [9.2, 6], [11.3, 6]], .15);
    const crossLine = 'M12.05 2.4V7.4M9.5 4.9H14.6';
    /* sleeves: k mirrors the left one; thin and line, bold, solid */
    const cuff = (pts, k) => poly(k ? pts.map(([x, y]) => [n(k - x), y]) : pts, .2);
    const cuffs = k => [
      cuff([[2.15, 8.65], [6, 9.9], [4.1, 16.6], [2.65, 16.2]], k),
      cuff([[2, 8.4], [6.55, 9.7], [4, 16.7], [2.5, 16.3]], k),
      cuff([[2, 8.35], [7.07, 9.8], [4.36, 16.93], [2.5, 16.4]], k)
    ];
    const sleeve = k => {
      const [line, bold, solid] = cuffs(k);
      return toned(1, 2, tone => ({ line: (s, b) => b ? '' : line(s), fill: (s, b) => b ? bold(s) : '', solid, ...tone }));
    };

    /* the yellow hand: wrist, the scallops round the other hand's fingertips, and its own fingers with their slots */
    const palm = 'M7.38 10.58H10.46L9.05 13.45Q8.95 13.85 9.4 14.1Q10.6 14.75 11.2 14L12.3 12.35Q12.5 12.12 12.85 12.15H13.3L17.6 16.05Q18.15 16.6 17.75 17.1Q17.3 17.55 16.8 17.15L14.45 14.95Q14.2 14.75 14.05 14.95Q13.9 15.15 14.1 15.35L16.4 17.4Q16.8 17.85 16.4 18.25Q16 18.6 15.5 18.3L12.75 15.85Q12.55 15.7 12.4 15.85Q12.3 16 12.45 16.15L14.8 18.35Q15.2 18.8 14.75 19.2Q14.3 19.5 13.85 19.15L12 17.25Q11.5 16.85 10.95 17.1C10.8 16.2 10 15.8 9.35 16.2C9.3 15.3 8.4 14.8 7.75 15.3C7.6 14.3 6.3 14 5.95 15L5.7 15.55L5.5 15.4ZM12.4 18.15L13.25 19.05Q13.55 19.5 13.2 19.8Q12.8 20.1 12.4 19.85L11.95 19.4Z';
    /* the same, its gaps opened to about 1 for bold */
    const palmBold = 'M7.65 10.7H9.9L8.85 12.9Q8.3 14.2 9.6 14.6Q10.9 15.1 11.6 14.1L12.55 12.75H13.05L17.35 16.6Q17.65 16.95 17.35 17.2Q17.1 17.35 16.8 17.1L14.3 14.75L13.6 15.45L16.1 17.75Q16.4 18.1 16.1 18.3Q15.85 18.45 15.55 18.2L12.6 15.55L11.95 16.25L14.5 18.7Q14.75 19.05 14.45 19.25Q14.2 19.4 13.9 19.1L12.1 17.2Q11.6 16.7 11 16.8C10.8 15.9 10.1 15.5 9.45 15.8C9.3 15 8.5 14.5 7.85 14.9C7.6 14 6.6 13.8 6.1 14.3Z';
    /* thin and line: one outline round both hands and the thumb line across it */
    const handLine = 'M8.5 10.9L10.6 10.6Q11.4 10 12.4 10.1L15.4 10.9L16.7 15.3Q17.2 17.3 15.8 17.9Q15 18.2 14.4 17.7L8.1 13.4Z';
    /* the other hand, over the top */
    const reach = 'M9.45 13.5L11 10.5Q11.45 9.85 12.3 9.85L16.4 10.72L18.28 15.5L17.9 15.76L13.55 11.85Q13.3 11.68 12.9 11.7H12.3Q12.05 11.75 11.9 12L10.9 13.55Q10.55 14.05 9.9 13.8Z';
    const reachBold = 'M9.55 13.05L11.05 10.45Q11.45 9.95 12.3 9.95L16.1 10.8L17.75 14.9L13.9 11.45Q13.5 11.15 12.9 11.2H12.2Q11.8 11.25 11.55 11.65L10.6 13.15Q10.15 13.55 9.55 13.05Z';
    const thumbLine = 'M12.2 10.15L11.1 11.9Q10.7 12.7 11.6 12.6L13 12.3L16.7 15.3';
    const hand = (tri, duo, line, bold, solid, soft) => toned(tri, duo, tone => ({
      line: (s, b) => b ? '' : line, fill: (s, b) => b ? bold : '', ...(soft ? { body: (s, b) => b ? solid : line } : {}), solid, ...tone
    }));

    /* a fingertip from (x, y) to (X, Y), r its half width */
    const pill = (x, y, X, Y, r) => {
      const l = Math.hypot(X - x, Y - y), u = (y - Y) / l * r, v = (X - x) / l * r;
      return `M${n(x + u)} ${n(y + v)}L${n(X + u)} ${n(Y + v)}A${r} ${r} 0 0 0 ${n(X - u)} ${n(Y - v)}L${n(x - u)} ${n(y - v)}A${r} ${r} 0 0 0 ${n(x + u)} ${n(y + v)}Z`;
    };
    const tip = (move, line, solid) => ({
      move,
      parts: toned(2, 2, tone => ({ line: (s, b) => b || !line ? '' : L(...line), fill: (s, b) => b ? pill(...solid, .46) : '', solid: pill(...solid, .6), ...tone }))
    });
    const tap = t => dip({ x: -.2, y: .5 }, t, 90);

    add('medishare', 'The sleeves draw back, then the hands shake under the cross and the fingers tap in turn', 'medicine, donation, health, handshake, charity, sharing, cross, logo', [
      { move: 'x', pivot: [12.05, 6.75], parts: toned(1, 2, tone => ({ line: (s, b) => b ? '' : crossLine, fill: (s, b) => b ? cross(s) : '', solid: cross, ...tone })) },
      { move: 'l', parts: sleeve(0) },
      { move: 'r', parts: sleeve(24) },
      { move: 'h', parts: [
        ...hand(2, 1, handLine, palmBold, palm, true),
        ...hand(2, 2, thumbLine, reachBold, reach),
        tip('f1', [[8.35, 16.3], [7.55, 18.4]], [6.8, 15.4, 6.3, 16.8]),
        tip('f2', [[10.65, 17.8], [9.85, 19.9]], [8.35, 16.2, 7.75, 17.8]),
        tip('f3', [[12.95, 19.2], [12.15, 21.3]], [9.95, 17.1, 9.3, 18.7]),
        tip('f4', null, [11.4, 18, 10.85, 19.3])
      ] }
    ], {
      x: spring({ s: .75 }, { s: 1.07 }, 250, 200),
      l: [[0, {}, 'io'], [100, { x: -.8 }, 'in'], [190, { x: .15 }, 'out'], [240, {}], [500, {}]],
      r: [[0, {}, 'io'], [100, { x: .8 }, 'in'], [190, { x: -.15 }, 'out'], [240, {}], [500, {}]],
      h: [[0, {}], [190, {}, 'out'], [240, { y: -.5 }, 'io'], [300, { y: .7 }, 'io'], [360, { y: -.4 }, 'io'], [420, {}], [500, {}]],
      f1: tap(300), f2: tap(330), f3: tap(360), f4: tap(390)
    });
  }

  {
    const rune = L([7.5, 8], [16.5, 16], [12, 20], [12, 4], [16.5, 8], [7.5, 16]);
    const small = [[11, 2], [12.4, 2], [18.2, 7.4], [13.7, 12], [18.2, 16.6], [12.4, 22], [11, 22], [11, 14.7], [7.4, 18.2], [6, 16.8], [10.9, 12], [6, 7.2], [7.4, 5.8], [11, 9.3]];
    const k = ([x, y]) => [n(12 + (x - 12) * .8), n(12 + (y - 12) * .8)];
    const glyph = s => P(small.map(k), R(s, .3)) + [[[13, 9.8], [15.5, 7.35], [13, 4.9]], [[13, 19.1], [15.5, 16.65], [13, 14.2]]].map(t => P(t.map(k))).join('');
    const badge = () => box(3.5, 1.5, 20.5, 22.5, 8);
    add('bluetooth', 'A signal dot pulses out of each side of the rune', 'wireless, pairing, connect, radio, device, headphones, signal, rune', [
      { line: rune },
      plate(badge),
      { style: 'solid', solid: badge, cuts: [{ d: glyph }, { extra: true, d: C(7, 12, 1.1), move: 'out_l', pivot: [7, 12] }, { extra: true, d: C(17, 12, 1.1), move: 'out_r', pivot: [17, 12] }] },
      ...inlay([[glyph]]),
      { extra: true, tone: 2, style: 'line', move: 'out_l', pivot: [7, 12], fill: C(7, 12, 1.5) },
      { extra: true, tone: 2, style: 'line', move: 'out_r', pivot: [17, 12], fill: C(17, 12, 1.5) }
    ], {
      ...Object.fromEntries([['out_l', -1], ['out_r', 1]].map(([m, k]) => [m, [[0, { o: 0 }], [1, { o: 0, s: .5 }], [60, { s: 1.3 }, 'io'], [130, { x: k, s: .8 }, 'io'], [200, { x: 1.8 * k, s: 1.3 }, 'io'], [240, { x: 2 * k, o: 0 }], [260, { o: 0, s: .5 }], [300, { s: 1.3 }, 'io'], [370, { x: k, s: .8 }, 'io'], [440, { x: 1.8 * k, s: 1.3 }, 'io'], [480, { x: 2 * k, o: 0 }], [499, { o: 0, s: .5 }], [500, { o: 0 }]]]))
    });
  }

  {
    const lid = 'M8 2.4C9.5 1.9 14 1.9 16 2.5Q16.9 2.8 17.1 4.1Q17.2 5.4 17.8 5.6Q18.6 5.9 18.75 7C19 7.8 19 8.6 18.1 9Q12 9.9 6.2 9.2C5.4 9 5.05 8.5 5.05 7.7Q5.2 5.9 6 5.5L7.2 4.4Q6.4 3.9 6.65 3.2Q7 2.6 8 2.4Z';
    const holes_ = 'M8.5 3.4Q12 2.9 15 3.4Q16 3.6 16.1 5.5Q12 6.1 8.1 5.7ZM6.6 6.6Q12 7.4 17.5 6.7Q18 7.9 17.2 8.1Q12 8.9 6.4 8.1Q6 7.4 6.6 6.6Z';
    const cup = 'M6.75 9.4Q12 10 17.35 9.4L16.3 19C16.1 21 15 21.9 13.5 21.95H10.3C8.8 21.8 7.8 21.2 7.7 19.7Z';
    const inside = 'M7.9 10.1Q12 10.6 16 10.1L15.1 19.8Q14.8 20.9 12.6 20.9H11Q8.9 20.9 8.7 18.9Z';
    const brew = 'M8.6 11.6C10 12.2 11.2 11.9 12.5 11.3S14.4 10.6 15.4 10.9L14.7 19.2Q14.5 20.3 13.4 20.4H10.6Q9.5 20.3 9.3 19.2Z';
    const at = [12, 20.4];
    add('buy-me-a-coffee', 'The coffee fills the cup and the lid lifts and taps back', 'coffee, donate, tip, support, creator, cup, drink, logo', [
      { move: 'lid', parts: [
        { line: lid, body: lid, solid: lid + holes_ },
        stroke((s, b) => b ? '' : 'M6 5.6Q12 6.3 17.8 5.6', { tone: 2 })
      ] },
      { line: cup, body: cup, solid: cup + inside },
      { line: (s, b) => b ? '' : brew, move: 'fill', tone: 2, pivot: at },
      { style: 'line', tone: 2, move: 'fill', pivot: at, fill: (s, b) => b ? brew : '' },
      { style: 'solid', tone: 2, move: 'fill', pivot: at, solid: brew }
    ], {
      fill: [[0, {}, 'io'], [90, { sy: .15 }], [130, { sy: .15 }, 'io'], [310, { sy: 1.04 }, 'io'], [390, {}], [500, {}]],
      lid: [[0, {}], [290, {}, 'out'], [340, { y: -.2 }, 'in'], [390, { y: .3 }, 'out'], [430, {}], [500, {}]]
    });
  }

  {
    const arms = [[[12, 7.25], [20.5, 7.25]], [[7.89, 14.375], [3.64, 7.01]], [[16.11, 14.375], [11.86, 21.74]]];
    const spin = (x, y, a) => { const c = Math.cos(a), q = Math.sin(a); return n(12 + (x - 12) * c - (y - 12) * q) + ' ' + n(12 + (x - 12) * q + (y - 12) * c); };
    const slits = [0, 1, 2].map(i => { const p = (x, y) => spin(x, y, i * Math.PI * 2 / 3); return `M${p(12, 7)}L${p(20.93, 7)}A10.25 10.25 0 0 1 ${p(21.54, 8.2)}L${p(16.3, 8.2)}A5 5 0 0 0 ${p(12, 7)}Z`; });
    const ring = C(12, 12, 5) + C(12, 12, 3.9);
    add('chrome', 'The three outer sectors turn a third round the still centre', 'google, browser, web, internet, surfing, chromium, wheel, logo', [
      plate(C(12, 12, 9.75)),
      stroke(C(12, 12, 9.75)),
      stroke(arms.map(a => L(...a)).join(''), { move: 'turn' }),
      stroke(C(12, 12, 4.5), { tone: 2 }),
      { style: 'solid', solid: C(12, 12, 10.25), cuts: [{ d: ring }, ...slits.map(d => ({ d, move: 'turn' }))] },
      { style: 'solid', tone: 2, tones: ['duotone', 'tritone'], solid: C(12, 12, 3.9) }
    ], { turn: [[0, {}, 'io'], [90, { r: -18 }, 'io'], [330, { r: 126 }, 'io'], [420, { r: 120 }], [421, {}], [500, {}]] });
  }

  {
    /* one stroke of three nested hooks; a and b are how far the inner and the middle hook have stretched */
    const swoosh = (a, b) => () => `M12.7 2C15.9 2 18.8 3.2 20.6 5.35Q21.8 6.8 21.2 7.6Q20.5 8.4 19.5 7.3C19 6.7 18.4 6.1 17.5 6.1C16 6.1 15 7.2 15 8.6C15 10.1 16 10.8 16.9 11.8Q17 12 16.8 12.2L15 ${n(14.1 + a)}Q14.8 ${n(14.3 + a)} 14.6 ${n(14.1 + a)}C13.2 12.6 12.3 11.2 12.3 9.4C12.3 7.2 14 5.5 16.1 5.5C17.4 5.5 18.2 5.9 19 6.6Q19.9 6.9 19.6 6C18.7 5.1 17.6 4.6 16.2 4.6C12.9 4.6 10.1 7.1 10.1 10.1C10.1 12.5 11.7 13.9 13.45 15.35Q13.6 15.5 13.4 15.7L11.3 ${n(17.9 + b)}Q11.1 ${n(18.1 + b)} 10.9 ${n(17.9 + b)}C9 16 7.8 14 7.8 11C7.8 6.9 11 3.9 14.8 3.9C16.9 3.9 18.6 4.6 19.7 5.6Q20.4 6 20.2 5.5C18.6 3.9 16.6 2.9 14.2 2.9C9.2 2.9 5.2 6.7 5.2 11.6C5.2 14.8 7 17.2 9.6 19.3Q9.75 19.45 9.6 19.65L7.4 21.9Q7.15 22.1 6.9 21.85C4.2 19.6 2.5 16.4 2.5 12.8C2.5 6.8 7 2 12.7 2Z`;
    const hook = a => () => `M17.5 6.1C16 6.1 15 7.2 15 8.6C15 10.1 16 10.8 16.9 11.8Q17 12 16.8 12.2L15 ${n(14.1 + a)}Q14.8 ${n(14.3 + a)} 14.6 ${n(14.1 + a)}C13.2 12.6 12.3 11.2 12.3 9.4C12.3 7.2 14 5.5 16.1 5.5Z`;
    const d = swoosh(0, 0), inked = (a, b) => () => swoosh(a, b)() + hook(a)(), two = ['duotone', 'tritone'];
    add('comet', 'The inner and middle hooks stretch in turn like a tail and spring back', 'browser, perplexity, web, internet, meteor, swoosh, tail, logo', [
      { style: 'line', body: d, move: 'tail' },
      stroke('M20.8 7C19.2 4.2 16.3 2.8 13 2.8C7.5 2.9 3.6 7.3 3.6 12.6C3.6 15.9 5 18.7 7.5 21', { move: 'f' }),
      stroke('M17.8 7.6C17 6.5 16 6 14.8 6C10.8 6.1 8.1 8.5 8.1 11.7C8.1 14.1 9.3 16 11.3 17.8', { move: 'n' }),
      stroke('M16.7 9.7C14.8 8.9 13 9.8 13.2 11.4Q13.4 12.5 14.9 13.5', { tone: 2, move: 'head' }),
      { style: 'solid', tones: ['normal'], solid: d, move: 'tail' },
      { style: 'solid', tones: two, solid: inked(0, 0), move: 'cut' },
      { style: 'solid', tones: two, tone: 2, solid: hook(0), move: 'hk' }
    ], {
      ...Object.fromEntries([['tail', swoosh], ['cut', inked], ['hk', hook]].map(([k, f]) => [k, [[0, {}, 'io'], [130, { m: f(1.6, 0) }, 'io'], [260, { m: f(-.5, 1.6) }, 'io'], [370, { m: f(0, -.5) }, 'io'], [460, { m: f(0, 0) }], [500, {}]]])),
      f: spring({ r: -3 }, { r: 1 }, 130, 340), n: spring({ r: -6 }, { r: 2 }, 70, 290), head: spring({ s: 1.12 }, { s: .95 }, 0, 260)
    });
  }

  {
    const dotc = C(5.45, 19.52, 2.47), mid = rect(9.55, 9.55, 14.49, 22, 2.47), tall = rect(16.08, 2, 21.03, 22, 2.47);
    /* the outlines sit half a stroke inside, so that their outer edge is the logo's and the gaps stay */
    const inset = (part, d) => ({ ...part, line: (s, b) => b ? '' : d(s) });
    add('google-analytics', 'The dot hops and the two bars rise in turn', 'analytics, statistics, traffic, chart, metrics, reports, website data, logo', [
      inset(chip(dotc, { move: 'd' }), () => C(5.45, 19.52, 1.72)),
      inset(chip(mid, { tone: 2, move: 'm', pivot: [12, 22] }), rect(10.3, 10.3, 13.74, 21.25, 1.72)),
      inset(chip(tall, { move: 't', pivot: [18.5, 22] }), rect(16.83, 2.75, 20.28, 21.25, 1.72))
    ], {
      d: [[0, {}, 'out'], [70, { y: -3 }, 'in'], [140, { y: .5 }, 'out'], [190, {}], [500, {}]],
      m: spring({ sy: .45 }, { sy: 1.08 }, 100, 240),
      t: spring({ sy: .4 }, { sy: 1.02 }, 200, 270)
    });
  }

  {
    const page = s => s ? 'M2 2H22V17.25L17.25 22H2Z' : 'M3.6 2H20.4Q22 2 22 3.6V17.25L17.25 22H3.6Q2 22 2 20.4V3.6Q2 2 3.6 2Z';
    const inner = (s, b) => (b ? rect(5.25, 5.25, 18.75, 18.75, .4) : rect(6.75, 6.75, 17.25, 17.25, .4))(s);
    const three = (s, b) => b ? 'M7.9 8H10.9L9.3 11.4C12 11.4 12 16 9.6 16Q8.5 16 7.9 15.2' : 'M8.9 9.25H11.3L9.8 11.4C12 11.4 12 14.75 10 14.75Q9.1 14.75 8.7 14.1';
    const one = (s, b) => open(b ? [[14.2, 9.8], [16.1, 8], [16.1, 16]] : [[13, 10.4], [14.75, 9.25], [14.75, 14.75]])(s, b);
    const frame = s => s ? 'M2 2H22V17.25H17.25V22H2Z' : 'M3.6 2H20.4Q22 2 22 3.6V17.25H17.25V22H3.6Q2 22 2 20.4V3.6Q2 2 3.6 2Z';
    const fold = (s, b) => poly(b ? [[17.9, 17.9], [21.8, 17.9], [17.9, 21.8]] : [[17.25, 17.25], [22, 17.25], [17.25, 22]], .5)(s);
    const at = { tone: 2, move: 'day', pivot: [12, 12] };
    add('google-calendar', 'The date flips over and the folded corner turns down', 'calendar, date, schedule, events, meetings, agenda, 31, logo', [
      { line: (s, b) => b ? '' : page(s), body: page, fill: (s, b) => b ? frame(s) + inner(s, b) : '', solid: s => frame(s) + inner(s) },
      stroke((s, b) => b ? '' : inner(s)),
      stroke(three, at), stroke(one, at),
      { style: 'solid', ...at, solid: three, width: 1.6 },
      { style: 'solid', ...at, solid: one, width: 1.6 },
      chip(fold, { tone: 2, move: 'fold', pivot: [17.25, 17.25], solid: poly([[17.9, 17.9], [21.6, 17.9], [17.9, 21.6]], .3) })
    ], {
      day: [[0, {}, 'in'], [110, { sy: .1 }, 'out'], [210, { sy: 1.15 }, 'io'], [280, {}], [500, {}]],
      fold: spring({ s: .4 }, { s: 1.05 }, 200, 270)
    });
  }

  {
    const back = rect(6.75, 2, 21.6, 14.3, 1.4);
    const front = poly([[2.4, 6.3], [17.2, 6.3], [17.2, 18.65], [6.75, 18.65], [3.3, 21.6], [2.4, 21.6]], 1.2);
    add('google-chat', 'The two bubbles part and meet again', 'chat, messages, conversation, bubbles, team, reply, workspace, logo', [
      { line: back, body: back, tone: 2, move: 'back' },
      { line: front, body: front, move: 'front' },
      { style: 'solid', tone: 2, move: 'back', solid: poly([[6.75, 2], [21.6, 2], [21.6, 14.3], [18, 14.3], [18, 5.5], [6.75, 5.5]], .8) },
      { style: 'solid', move: 'front', solid: poly([[2.4, 6.3], [5.9, 6.3], [5.9, 15.1], [17.2, 15.1], [17.2, 18.65], [6.75, 18.65], [3.3, 21.6], [2.4, 21.6]], .8) },
      { style: 'solid', tone: 3, solid: rect(6.7, 6.3, 17.2, 14.3, .6) }
    ], {
      front: [[0, {}, 'io'], [130, { x: -.4, y: .4 }, 'io'], [260, { x: .3, y: -.3 }, 'io'], [370, {}], [500, {}]],
      back: [[0, {}, 'io'], [130, { x: .3, y: -.15 }, 'io'], [260, { x: -.4, y: .4 }, 'io'], [370, {}], [500, {}]]
    });
  }

  {
    /* the body with its cut corner and the notched lens are one outline; the window is the hole in the middle */
    const cam = s => s ? 'M2 8.45L6.7 3.75H17.9V8.2L20.9 5.75L22 6.3V17.7L20.9 18.3L17.9 15.85V20.25H2Z'
      : 'M2 8.45L6.7 3.75H16.6Q17.9 3.75 17.9 5.1V8.2L20.9 5.75Q22 5.2 22 6.6V17.4Q22 18.8 20.9 18.3L17.9 15.85V18.9Q17.9 20.25 16.6 20.25H3.3Q2 20.25 2 18.9Z';
    const win = 'M6.7 8.45H13.3V15.55H6.7Z';
    const fold = poly([[2, 8.45], [6.7, 3.75], [6.7, 8.45]], .2);
    const lens = open([[17.9, 8.2], [13.3, 12], [17.9, 15.85]], .2);
    add('google-meet', 'The lens edge swings out from the window and the fold flaps', 'video call, meeting, camera, conference, webcam, hangouts, workspace, logo', [
      { line: cam, body: cam, solid: s => cam(s) + win, cuts: [{ d: band([[17.9, 8.2], [13.3, 12], [17.9, 15.85]], .7)(true), move: 'lens', pivot: [17.9, 12] }] },
      stroke(win),
      stroke(L([2, 8.45], [6.7, 8.45], [6.7, 3.75]), { tone: 2 }),
      stroke(lens, { tone: 2, move: 'lens', pivot: [17.9, 12] }),
      { style: 'solid', tone: 2, tones: ['duotone', 'tritone'], move: 'fold', pivot: [6.7, 8.45], solid: fold },
      { style: 'line', tone: 2, move: 'fold', pivot: [6.7, 8.45], fill: (s, b) => b ? fold(s) : '' }
    ], {
      lens: [[0, {}, 'io'], [130, { sx: .35 }, 'io'], [170, { sx: .35 }, 'out'], [310, { sx: 1.07 }, 'io'], [400, {}], [500, {}]],
      fold: spring({ s: .55 }, { s: 1.05 }, 250, 220)
    });
  }

  {
    const page = poly([[4.75, 2], [13.8, 2], [19.25, 7.45], [19.25, 22], [4.75, 22]], 1.5);
    const flap = open([[13.8, 2.3], [13.8, 7.45], [19, 7.45]], .8);
    const table = rect(7.75, 11, 16.25, 19.25, .3);
    const rows = [0, 1, 2], y = i => 11 + i * 2.75;
    const cells = i => [8.65, 12.45].map(x => box(x, n(y(i) + (i ? .35 : .9)), x + 2.9, n(y(i) + (i === 2 ? 1.85 : 2.4)))).join('');
    const at = i => ({ tone: 2, move: 'r' + i, pivot: [12, n(y(i) + 1.375)] });
    add('google-sheets', 'The three rows of the table squeeze in turn', 'spreadsheet, table, cells, data, rows, columns, workspace, logo', [
      { line: page, body: page, solid: s => page(s) + table(s) + 'M13.8 3.3L18 7.45H13.8Z' },
      stroke(flap),
      ...rows.map(i => stroke((s, b) => b ? '' : box(7.75, y(i), 16.25, y(i + 1)) + L([12, y(i)], [12, y(i + 1)]), at(i))),
      ...rows.map(i => ({ style: 'line', ...at(i), fill: (s, b) => b ? box(8, n(y(i) + .2), 11, y(i) + 2) + box(13, n(y(i) + .2), 16, y(i) + 2) : '' })),
      ...rows.map(i => ({ style: 'solid', ...at(i), solid: cells(i) }))
    ], Object.fromEntries(rows.map(i => ['r' + i, spring({ sx: .7 }, { sx: 1.08 }, i * 90, 240)])));
  }

  {
    const page = poly([[4.75, 2], [13.8, 2], [19.25, 7.45], [19.25, 22], [4.75, 22]], 1.5);
    const flap = open([[13.8, 2.3], [13.8, 7.45], [19, 7.45]], .8);
    const outer = rect(7.5, 10.75, 16.5, 18.75, .7), at = [12, 14.75];
    const slide = rect(9.75, 13.25, 14.25, 16.25);
    add('google-slides', 'The slide in the middle of the frame widens and springs back', 'presentation, slideshow, deck, pitch, talk, slide, workspace, logo', [
      { line: page, body: page, solid: s => page(s) + outer(s) + 'M13.8 3.3L18 7.45H13.8Z' },
      stroke(flap),
      stroke(outer, { tone: 2 }),
      stroke((s, b) => b ? '' : slide(s), { tone: 2, move: 'in', pivot: at }),
      { style: 'line', tone: 2, move: 'in', pivot: at, fill: (s, b) => b ? box(10.5, 13.75, 13.5, 15.75) : '' },
      { style: 'solid', tone: 2, move: 'in', pivot: at, solid: rect(9.3, 13.1, 14.7, 16.4) }
    ], { in: spring({ sx: 1.3, sy: .6 }, { sx: .9, sy: 1.1 }, 40, 300) });
  }

  {
    const G = 'M19.07 4.93A10 10 0 1 0 21.8 10.1H12V14H17.66A6 6 0 1 1 16.24 7.76Z';
    const blue = 'M12 10.1H21.8Q22 11 22 12C22 14.7 21 17.1 19.2 18.9L16.3 16.2Q17.3 15.2 17.66 14H12Z';
    const at = a => [n(12 + 8 * Math.cos(a * Math.PI / 180)), n(12 + 8 * Math.sin(a * Math.PI / 180))];
    const start = at(-45);
    const run = travel(...[-45, -90, -135, -180, -225, -270, -315, -360].map((a, i) => [30 + i * 55, n(at(a)[0] - start[0]), n(at(a)[1] - start[1])]));
    add('google', 'A search dot runs once round the inside of the G', 'search, letter g, engine, web, account, sign in, company, logo', [
      { style: 'line', line: G, body: G },
      { style: 'solid', tones: ['normal'], solid: G, cuts: [{ extra: true, d: C(...start, 1.4), move: 'run' }] },
      { style: 'solid', tones: ['duotone', 'tritone'], solid: G + blue, cuts: [{ extra: true, d: C(...start, 1.4), move: 'run' }] },
      { style: 'solid', tone: 2, tones: ['duotone', 'tritone'], solid: blue },
      { extra: true, style: 'line', tone: 2, move: 'run', fill: C(...start, 1.4) }
    ], { run });
  }

  {
    const pin = s => 'M12 2C15.9 2 19 5.1 19 9C19 13 16.3 14.9 13.9 18.5C12.7 20.4 12.8 22 12 22S11.3 20.4 10.1 18.6C7.7 15 5 13 5 9C5 5.1 8.1 2 12 2Z';
    const cutsAt = [[[6.65, 4.5], [10, 7.3]], [[14.1, 2.35], [5.75, 12.3]], [[18.25, 5.8], [9, 16.7]]];
    const eye = [12, 9];
    add('google-maps', 'The pin hops and its eye blinks', 'maps, location, pin, navigation, directions, places, travel, logo', [
      { move: 'hop', pivot: [12, 22], parts: [
        { line: pin, body: pin, solid: pin, cuts: [{ d: C(...eye, 2.7), move: 'eye', pivot: eye }, ...cutsAt.map(p => ({ d: band(p, .7)(true) }))] },
        ...cutsAt.slice(1).map(p => stroke(L(...p), { tone: 2 })),
        stroke(C(...eye, 2.6), { move: 'eye', pivot: eye }),
        ...inlay([[C(...eye, 2.7), 'eye', eye]])
      ] }
    ], {
      hop: [[0, {}, 'io'], [70, { sy: .9 }, 'out'], [160, { y: -.2 }, 'in'], [250, { sy: .9 }, 'out'], [320, {}], [500, {}]],
      eye: dip({ sy: .15 }, 330, 130)
    });
  }

  {
    const frame = 'M11.4 2.2Q12.2 1.85 13 2.1Q14.35 2.5 14.35 3.7V5.6L8.95 7.45Q7.9 7.8 7.9 8.9V15.35Q7.9 16.2 7.05 16.65L5.2 17.65Q3.8 18.1 3.8 16.75V7.5Q3.8 6.4 4.9 5.75Z';
    const door = 'M13 2.1L18.8 3.75Q20.2 4.2 20.2 5.65V18.4Q20.2 19.9 18.8 20.3L13 21.9Q14.35 21.4 14.35 20V4Q14.35 2.6 13 2.1Z';
    const foot = 'M7.8 17.75H14.35V20Q14.35 21.4 13 21.9Q12.2 22.1 11.4 21.7L7.3 19.5Q6.6 19 6.75 18.5Q7 17.75 7.8 17.75Z';
    add('microsoft-office', 'The folded door swings open and shut', 'office, productivity, documents, microsoft 365, suite, work, apps, logo', [
      shape(frame),
      shape(foot),
      shape(door, { tone: 2, move: 'door', pivot: [20.2, 12] })
    ], { door: [[0, {}, 'io'], [160, { sx: .65, k: -2 }, 'io'], [230, { sx: .65, k: -2 }, 'io'], [370, { sx: 1.1 }, 'io'], [440, {}], [500, {}]] });
  }

  {
    const shell = s => s ? 'M2.45 2.9L16.4 1.9L21.55 5.6V21.2L6.1 22.1L2.45 17.6Z'
      : 'M3.65 2.85L14.7 2.05Q16.2 1.95 17.25 2.65L20.8 5.15Q21.55 5.6 21.55 6.15V19.75Q21.55 21.1 20.15 21.2L7.35 21.95Q6.3 22 5.7 21.35L3.1 17.95Q2.45 17.2 2.45 16.35V4.2Q2.45 3 3.65 2.85Z';
    const face = poly([[6.4, 6.9], [20.2, 6.1], [20.2, 19.7], [6.4, 20.5]], .9);
    const N = 'M18.3 8.7Q18.4 9.35 17.95 9.45L17.35 9.55V18.05Q16.6 18.5 16 18.5Q15.35 18.5 14.8 17.7L11 11.75V17.5L12.15 17.8Q12.15 18.5 11.2 18.5L8.55 18.65Q8.45 18.2 8.8 18.05L9.5 17.85V10.2L8.55 10.1Q8.45 9.3 9.2 9.2L12.05 9.05L16 15.1V9.75L15 9.6Q14.95 8.9 15.6 8.85Z';
    const at = [13.5, 14];
    add('notion', 'The N lifts off the cover of the block and is stamped back', 'notes, docs, wiki, workspace, database, letter n, productivity, logo', [
      { line: shell, body: shell },
      stroke((s, b) => open([[3.3, 3.7], [6.4, 6.9], [20.9, 6]], .8)(s, b) + L([6.4, 6.9], [6.4, 21.3])),
      { style: 'line', tone: 2, move: 'n', pivot: at, fill: N },
      { style: 'solid', solid: s => shell(s) + face(s) + 'M4.4 4L15.2 3.15Q16.1 3.1 16.9 3.65L18.7 5L7.7 5.7Q6.6 5.9 5.8 5.5L4.3 4.3Z' },
      { style: 'solid', tone: 2, move: 'n', pivot: at, solid: N },
    ], { n: [[0, {}, 'out'], [150, { s: 1.14 }, 'io'], [230, { s: 1.14 }, 'in'], [300, { s: .92 }, 'out'], [380, { s: 1.04 }, 'io'], [440, {}], [500, {}]] });
  }

  {
    /* the slant alone; sx is how far the left and right ends have tipped */
    const slab = k => s => P([[3.3, 7 + k], [20.7, 3.3 - k], [20.7, 17 - k], [3.3, 20.7 + k]], R(s, .5));
    const left = k => s => P([[3.3, 7 + k], [12, 5.15], [12, 18.85], [3.3, 20.7 + k]], R(s, .5));
    const right = k => s => P([[12, 5.15], [20.7, 3.3 - k], [20.7, 17 - k], [12, 18.85]], R(s, .5));
    const d = slab(0);
    add('stripe', 'The slant tips the other way like a swiped card and springs back', 'payments, checkout, billing, card, money, transactions, slash, logo', [
      { style: 'line', line: d, body: d, move: 'tip' },
      { style: 'solid', tones: ['normal'], solid: d, move: 'tip' },
      { style: 'solid', tones: ['duotone', 'tritone'], solid: left(0), move: 'l' },
      { style: 'solid', tones: ['duotone', 'tritone'], tone: 2, solid: right(0), move: 'r' }
    ], Object.fromEntries([['tip', slab], ['l', left], ['r', right]].map(([name, f]) => [name, [[0, {}, 'io'], [140, { m: f(-1.3) }, 'io'], [280, { m: f(1) }, 'io'], [370, { m: f(-.4) }, 'io'], [450, { m: f(0) }], [500, {}]]])));
  }

  {
    const tray = open([[4.6, 15.5], [4.6, 20.9], [18.65, 20.9], [18.65, 15.5]], .6);
    /* [centre line, filled bar] from the bottom sheet up */
    const sheets = [
      [[[7.3, 17.4], [15.95, 17.4]], [[7.3, 16.6], [15.95, 16.6], [15.95, 18.2], [7.3, 18.2]]],
      [[[7.5, 13.55], [16.15, 15.35]], [[7.7, 12.65], [16.4, 14.45], [15.95, 16.05], [7.35, 14.25]]],
      [[[8.85, 9.4], [16.95, 13.2]], [[9.25, 8.6], [17.35, 12.4], [16.6, 14], [8.5, 10.2]]],
      [[[11.3, 5.55], [18.1, 11.3]], [[11.85, 4.85], [18.7, 10.6], [17.55, 11.95], [10.75, 6.2]]],
      [[[14.4, 2.55], [19.75, 9.75]], [[15.15, 2], [20.5, 9.2], [19, 10.3], [13.65, 3.1]]]
    ];
    const drop = i => { const t = (i - 1) * 80; return [[0, {}], ...(t ? [[t, {}, 'out']] : []), [t + 90, { x: .4 * i / 4, y: i < 4 ? -1.1 : -.2 }, 'in'], [t + 170, { y: .4 }, 'out'], [t + 210, {}], [500, {}]]; };
    add('stack-overflow', 'The sheets drop onto the stack one by one', 'questions, answers, developers, programming help, community, stack, forum, logo', [
      { line: tray, body: rect(4.6, 15.5, 18.65, 20.9, .6), solid: poly([[3.5, 15], [5.7, 15], [5.7, 19.85], [17.55, 19.85], [17.55, 15], [19.7, 15], [19.7, 22], [3.5, 22]], .3) },
      ...sheets.flatMap(([mid, bar], i) => {
        const at = { tone: i % 4 ? 2 : 1, move: 's' + i }, low = i ? mid : mid.map(([x, y]) => [x, y + .2]);
        return [
          { line: (s, b) => b ? '' : L(...mid), solid: poly(bar, .2), ...at },
          { style: 'line', ...at, fill: (s, b) => b ? band(low, 1.35)(s) : '' }
        ];
      })
    ], { s0: dip({ y: .5 }, 250, 110), s1: drop(1), s2: drop(2), s3: drop(3), s4: drop(4) });
  }

  {
    const H = poly([[2.25, 5.85], [5, 5.85], [5, 10.5], [8.25, 10.5], [8.25, 5.85], [11, 5.85], [11, 18.15], [8.25, 18.15], [8.25, 13.5], [5, 13.5], [5, 18.15], [2.25, 18.15]], .3);
    const block = rect(13.5, 6, 21.75, 18, .3);
    const h = { move: 'h', pivot: [6.6, 18.15] }, cur = { move: 'cur', pivot: [17.6, 18] };
    add('hacker-rank', 'The H is typed and the block cursor bounces after it', 'coding challenges, interview, programming, contest, letter h, cursor, practice, logo', [
      { line: H, body: H, solid: H, ...h },
      { line: block, body: block, solid: block, tone: 2, ...cur },
      { style: 'line', ...h, fill: (s, b) => b ? H(s) : '' },
    ], {
      h: spring({ sy: .72 }, { sy: 1.08 }, 0, 230),
      cur: [[0, {}], [180, {}, 'io'], [240, { sy: .35 }, 'io'], [310, { sy: 1.1 }, 'io'], [360, {}, 'io'], [410, { sy: .6 }, 'io'], [470, {}], [500, {}]]
    });
  }

  {
    const bracket = 'M13.25 3.2L5.6 11.4Q3.6 13.7 4.4 15Q4.8 15.6 5.8 16.6L9.6 20.1Q12.7 22.2 15.8 20L16.9 18.6';
    const arm = 'M9.3 8.7Q11.5 6.4 14 7.4L17 10';
    const dash = L([10.75, 13.9], [19.4, 13.9]);
    const at = { move: 'bend', pivot: [4.5, 14] };
    add('leetcode', 'The bracket bends and shoots the dash out of it', 'coding practice, interview, algorithms, programming, challenges, bracket, problems, logo', [
      ink(bracket, at, 2.4),
      ink(arm, at, 2.4),
      ink(dash, { tone: 2, move: 'dash', tones: ['normal', 'tritone'] }, 2.4),
      { style: 'line', tones: ['duotone'], move: 'dash', body: (s, b) => { const h = b ? 1.25 : 1.2; return box(9.55, 13.9 - h, 20.6, 13.9 + h, R(s, h)); } },
      { style: 'solid', tones: ['duotone'], tone: 2, move: 'dash', solid: dash, width: 2.4 }
    ], {
      bend: [[0, {}, 'io'], [130, { sx: .86, sy: 1.02 }], [180, { sx: .86, sy: 1.02 }, 'out'], [260, { sx: 1.04 }, 'io'], [350, {}], [500, {}]],
      dash: [[0, {}, 'io'], [150, { x: -3 }], [180, { x: -3 }, 'in'], [260, { x: 1.5 }, 'out'], [340, { x: -.6 }, 'io'], [420, {}], [500, {}]]
    });
  }

  {
    const body = 'M7 16C6.6 13.5 7.2 11.4 8.6 9.7C9.5 8.5 9.7 7.7 9.7 6.6C9.7 4.3 9.8 2 12.2 2C15 2 15.2 4.4 15.15 6.6C15.1 8.2 16 8.9 17 10.3C18.2 12.1 18.3 13.8 17.6 15.6C16 18 14.5 19.3 12 19.3S8.5 18 7 16Z';
    const belly = 'M10.4 9.9C10 11.4 8.9 12.8 9 14.6C9.2 17 10.4 18 12 18S15.3 17 15.4 14.5C15.4 12.6 14.2 11.4 13.9 9.9Q12 11 10.4 9.9Z';
    const lf = 'M4.4 17.4C4 16.2 5.4 16.2 6.2 15C7 13.9 8 14.2 8.6 15.4L10.3 18.6C11 20.2 9.8 21.8 8.2 21.3L4.8 20.2C3.6 19.6 4.7 18.6 4.4 17.4Z';
    const rf = 'M13.8 18.2C14 16 14.6 14.8 16 14.7C17.8 14.6 17.4 16.4 18.3 16.9C19.4 17.4 20.4 17.8 19.6 18.8L16 21.5C14.8 22.3 13.7 21.6 13.7 20.2Z';
    const eyes = [C(11.1, 5.3, .85), C(13.6, 5.3, .85)];
    const beak = poly([[10.2, 7.4], [12.2, 6.2], [14.5, 7.3], [12.3, 8.9]], .7);
    const lid = { move: 'blink', pivot: [12, 5.3] };
    add('linux', 'The penguin waddles: its feet tap in turn and its eyes blink', 'penguin, tux, operating system, open source, kernel, terminal, server, logo', [
      { line: (s, b) => b ? 'M8.6 9.9C7.5 11.3 7 12.8 7.6 14.6M17 10.3C17.9 11.6 18.1 13 17.8 14.7M10.3 19Q12 19.6 13.7 19.2' : 'M7.6 14.6C7 12.8 7.5 11.1 8.6 9.7C9.5 8.5 9.7 7.7 9.7 6.6C9.7 4.3 9.8 2 12.2 2C15 2 15.2 4.4 15.15 6.6C15.1 8.2 16 8.9 17 10.3C17.9 11.6 18.1 13 17.8 14.7M10.3 19Q12 19.6 13.7 19.2', body, solid: body, cuts: [...eyes.map(d => ({ d, ...lid })), { d: beak(false) }, { d: belly }] },
      stroke((s, b) => b ? '' : 'M10.4 9.9C10 11.4 9.3 12.4 9.1 13.9M13.9 9.9C14.2 11.4 15.3 12.5 15.4 14', { tone: 2 }),
      chip(lf, { tone: 2, move: 'lf' }), chip(rf, { tone: 2, move: 'rf' }),
      ...eyes.map(d => ({ style: 'line', tone: 2, ...lid, fill: (s, b) => b ? '' : d })),
      { style: 'line', tone: 2, fill: (s, b) => b ? '' : beak(s) },
      { style: 'line', fill: (s, b) => b ? 'M8.8 9.9C9 8.6 9 7.5 9 6C9 3 10.3 1.7 12.4 1.7C14.8 1.7 16 3.2 16 6C16 7.8 16.5 8.8 17.3 10.1Q12.4 11.9 8.8 9.9Z' + C(10.9, 5.1, 1.05) + C(13.9, 5.1, 1.05) + poly([[10, 7.7], [12.4, 6.3], [15, 7.7], [12.4, 9.5]], .5)(s) : '' },
      ...inlay([...eyes.map(d => [d, 'blink', [12, 5.3]]), [beak]])
    ], {
      lf: [[0, {}, 'io'], [80, { y: -1.5 }, 'io'], [160, {}, 'io'], [320, {}, 'io'], [400, { y: -1 }, 'io'], [470, {}], [500, {}]],
      rf: [[0, {}], [160, {}, 'io'], [240, { y: -1.5 }, 'io'], [320, {}], [500, {}]],
      blink: [[0, {}], [330, {}, 'io'], [370, { sy: .1 }, 'io'], [410, {}, 'io'], [440, { sy: .1 }, 'io'], [480, {}], [500, {}]]
    });
  }

  {
    /* the slanted panes; inner edges are kept apart so that the outlines do not touch */
    const panes = [
      [[2.2, 4.9], [9.8, 3.85], [9.8, 10.9], [2.2, 10.95]],
      [[12.2, 3.55], [21.75, 2.2], [21.75, 10.8], [12.2, 10.9]],
      [[12.2, 13.1], [21.6, 13.15], [21.6, 21.4], [12.2, 20.1]],
      [[2.2, 13.05], [9.8, 13.1], [9.8, 20.05], [2.2, 19]]
    ];
    const moves = {};
    [0, 1, 2, 3].forEach(i => { moves['p' + i] = spring({ s: .7 }, { s: 1.05 }, i * 80, 230); });
    add('windows', 'The four panes light up in turn round the window', 'microsoft, operating system, desktop, pc, panes, start menu, computer, logo',
      panes.flatMap((p, i) => {
        const at = { tone: i % 2 + 1, move: 'p' + i, pivot: [i === 1 || i === 2 ? 17 : 6, i > 1 ? 17 : 7] };
        const big = poly(p.map(([x, y], k) => [n(x + (k === 1 || k === 2 ? .3 : -.3)), n(y + (k > 1 ? .3 : -.3))]), .3);
        return [
          { line: (s, b) => b ? '' : poly(p, .3)(s), ...(i % 2 ? {} : { body: poly(p, .3) }), solid: poly(p, .3), ...at },
          { style: 'line', ...at, fill: (s, b) => b ? big(s) : '' }
        ];
      }), moves);
  }

  {
    const ring = (r, more) => stroke(C(12, 12, r), more);
    const annulus = (a, b) => C(12, 12, a) + C(12, 12, b);
    add('zen-browser', 'A calm ripple leaves the centre through the rings', 'browser, web, internet, firefox fork, calm, rings, target, logo', [
      plate(C(12, 12, 9.1)),
      ring(9.25, { move: 'r2' }), ring(6, { tone: 2, move: 'r1' }), ring(3.25, { move: 'r0' }),
      { style: 'solid', move: 'r2', solid: annulus(10, 8.2) },
      { style: 'solid', tone: 2, move: 'r1', solid: annulus(6.7, 5.35) },
      { style: 'solid', move: 'r0', solid: annulus(3.85, 2.6) }
    ], { r0: spring({ s: .7 }, { s: 1.2 }, 0, 220), r1: spring({ s: .9 }, { s: 1.08 }, 100, 260), r2: spring({ s: .94 }, { s: 1.04 }, 210, 270) });
  }
}
