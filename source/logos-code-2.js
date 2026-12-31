/* Developer-tool logos, redrawn in this set's own geometry. Times are ms of each act. */
{
  const R = (s, r) => s ? 0 : r;
  const rect = (x, y, X, Y, r = 0) => s => box(x, y, X, Y, R(s, r));
  const poly = (pts, r = 0) => s => P(pts, R(s, r));
  const open = (pts, r = 0) => s => P(pts, R(s, r), false);
  const at = (g, s, b) => typeof g === 'function' ? g(s, b) : g;
  /* a polyline as one filled band w wide (mitred joins), for solid and cut-outs */
  const band = (pts, w) => s => {
    const h = w / 2;
    const nrm = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; };
    const side = k => pts.map((p, i) => {
      const u = i ? nrm(pts[i - 1], p) : nrm(p, pts[1]), v = i < pts.length - 1 ? nrm(p, pts[i + 1]) : u;
      const m = k * h / Math.max(1 + u[0] * v[0] + u[1] * v[1], .5);
      return [n(p[0] + (u[0] + v[0]) * m), n(p[1] + (u[1] + v[1]) * m)];
    });
    return P([...side(1), ...side(-1).reverse()], R(s, w / 3));
  };
  /* closed shape; only tone 1 carries the soft body, so tri has no double edge */
  const shape = (d, more = {}) => ({ line: d, ...(more.tone > 1 ? {} : { body: d }), solid: d, ...more });
  const plate = d => ({ style: 'line', body: d });
  const stroke = (d, more = {}) => ({ style: 'line', line: d, ...more });
  const filled = (d, more = {}) => ({ solid: d, style: 'solid', ...more });
  /* a letter or mark inside a container */
  const letter = (pts, more = {}, w = 2) => ({ line: open(pts, .75), shape: band(pts, w), ...more });
  const mark = (d, more = {}) => ({ line: d, shape: d, ...more });
  /* container with details: cut out of it in solid, filled again in the second tone in duo and tri */
  const badge = (o, list, more = {}) => [
    { style: 'line', line: o, body: o, ...more },
    { style: 'solid', solid: o, cuts: list.map(d => ({ d: d.shape, move: d.move, pivot: d.pivot })), ...more },
    ...list.map(d => ({ style: 'line', tone: d.tone || 2, move: d.move, pivot: d.pivot, ...(d.dot ? { fill: d.dot } : { line: d.line }) })),
    ...list.map(d => filled(d.shape, { tone: Math.max(2, d.tone || 2), tones: ['duotone', 'tritone'], move: d.move, pivot: d.pivot }))
  ];
  const add = (name, does, keys, parts, moves, act = 900) => icon({ name, does, src: 'own', keys, act, parts, moves });
  const still = (act = 900) => [act, {}];
  /* empty outside bold, also as a morph frame, so every frame has the same commands */
  const inBold = d => (s, bold) => bold ? d : '';
  const unbold = d => (s, bold) => bold ? '' : at(d, s, bold);
  /* a polygon with acute points: in sharp bold they are eased, or the mitre would spike off the grid */
  const tip = (pts, r = .5) => (s, bold) => P(pts, s ? (bold ? .6 : 0) : r);
  /* points along a chain of cubics [start, c1, c2, end, c1, c2, end, ...] */
  const curve = (p, steps = 8) => {
    const out = [p[0]];
    for (let i = 0; i + 3 < p.length; i += 3)
      for (let k = 1; k <= steps; k++) {
        const t = k / steps, u = 1 - t;
        out.push([0, 1].map(j => n(u * u * u * p[i][j] + 3 * u * u * t * p[i + 1][j] + 3 * u * t * t * p[i + 2][j] + t * t * t * p[i + 3][j])));
      }
    return out;
  };
  const rot = ([x, y], [cx, cy], a) => {
    const c = Math.cos(a * Math.PI / 180), d = Math.sin(a * Math.PI / 180);
    return [n(cx + (x - cx) * c - (y - cy) * d), n(cy + (x - cx) * d + (y - cy) * c)];
  };
  /* rest, to a, past it to b, settles; starts at t and takes len */
  const spr = (a, b, t = 0, len = 500, act = 900) => [[0, {}], ...(t ? [[t, {}, 'io']] : []), [t + len * .35, a, 'io'], [t + len * .7, b, 'io'], [t + len, {}], ...(t + len < act ? [still(act)] : [])];
  /* a morph through the listed paths, then back to the still one */
  const morph = (list, act = 900) => [[0, {}, 'io'], ...list.map(([t, m]) => [t, { m }, 'io']), [act - 80, {}], still(act)];

  {
    const five = [[16.2, 6.75], [7.8, 6.75], [8.2, 11.25], [15.6, 11.25], [15.15, 16], [12, 17], [8.8, 16], [8.65, 14]];
    const real = poly([[6.5, 5.7], [17.55, 5.7], [17.35, 7.85], [8.9, 7.85], [9.1, 10.1], [17.15, 10.1], [16.5, 16.9], [12, 18.15], [7.45, 16.9], [7.2, 13.45], [9.4, 13.45], [9.55, 15.2], [12, 15.85], [14.45, 15.2], [14.75, 12.35], [7.05, 12.35]], .25);
    add('html5', 'The 5 lifts off the shield and stamps back down onto it', 'web, markup, shield, frontend, hypertext, page, code, logo',
      badge(poly([[3.2, 2], [20.8, 2], [19.2, 19.8], [12, 21.8], [4.8, 19.8]], 1), [{ line: open(five, .4), shape: real, move: 'five', pivot: [12, 17] }]).map((p, i) => i < 2 ? { move: 'shield', parts: [p] } : p),
      { five: [[0, {}, 'io'], [260, { y: -1.25, s: 1.1 }, 'in'], [420, { y: .5, sy: .9, sx: 1.05 }, 'out'], [580, { y: -.4 }, 'io'], [720, {}], still()],
        shield: [[0, {}], [390, {}, 'out'], [470, { y: .25 }, 'io'], [640, {}], still()] });
  }

  {
    /* the colour splash behind the black square */
    const splash = tip([[4.9, 2], [11.45, 2.75], [13.35, 5.05], [15.7, 2.3], [22, 7.3], [21.65, 18.9], [13.95, 22], [9.8, 19.3], [3.6, 21.5], [5.2, 16.1], [2.25, 13.75], [3.95, 10.6], [2.15, 9.9]], .5);
    const gap = rect(5.35, 5.35, 18.65, 18.65, 1.25);
    const serif = [[7.45, 7.3], [9.75, 7.3], [9.75, 8.15], [9.1, 8.15], [9.1, 11.1], [9.75, 11.1], [9.75, 11.95], [7.45, 11.95], [7.45, 11.1], [8.1, 11.1], [8.1, 8.15], [7.45, 8.15]];
    const hook = 'M12.6 7.3H13.65V10.4C13.65 11.5 13 12.05 12 12.05C11.3 12.05 10.8 11.8 10.45 11.35L11.1 10.6C11.35 10.9 11.65 11.1 11.95 11.1C12.4 11.1 12.6 10.8 12.6 10.3Z';
    /* bold: square and letters as one path, so the letters can still be typed; dy of the I and J, dx of the bar */
    const block = P([[6.4, 6.4], [17.6, 6.4], [17.6, 17.6], [6.4, 17.6]], 1);
    const typed = (i = 0, x = 0, j = 0) => block +
      `M7.8 ${8 + i}H10.8V${9.1 + i}H9.9V${11.6 + i}H10.8V${12.7 + i}H7.8V${11.6 + i}H8.7V${9.1 + i}H7.8Z` +
      `M13.5 ${8 + j}H15V${11 + j}C15 ${12.1 + j} 14.2 ${12.8 + j} 13.1 ${12.8 + j}C12.4 ${12.8 + j} 11.8 ${12.5 + j} 11.5 ${12 + j}L12.4 ${11.1 + j}C12.6 ${11.4 + j} 12.8 ${11.5 + j} 13.1 ${11.5 + j}C13.4 ${11.5 + j} 13.5 ${11.3 + j} 13.5 ${10.9 + j}Z` +
      `M${7.8 + x} 14.6H${12.4 + x}V15.9H${7.8 + x}Z`;
    add('intellij-idea', 'The two letters are typed in turn as the cursor bar steps along under them', 'ide, jetbrains, java, editor, kotlin, development, code, logo', [
      { style: 'line', tone: 3, move: 'back', line: unbold(splash), body: unbold(splash) },
      { style: 'line', tone: 3, move: 'back', fill: (s, bold) => bold ? splash(s, bold) + gap(s, bold) : '' },
      { style: 'line', fill: inBold(typed()), move: 'ty' },
      { style: 'line', body: inBold(block) },
      { style: 'solid', tone: 3, move: 'back', solid: splash, cuts: [{ d: gap }] },
      ...badge(rect(6, 6, 18, 18, .75), [
        { line: (s, bold) => bold ? L([8.4, 8], [8.4, 11.4]) : L([7.9, 7.8], [9.4, 7.8]) + L([8.65, 7.8], [8.65, 11.5]) + L([7.9, 11.5], [9.4, 11.5]), shape: poly(serif, .15), move: 'i', pivot: [8.6, 11.9] },
        { line: 'M13.1 7.8V10.4C13.1 11.2 12.7 11.55 12 11.55C11.5 11.55 11.2 11.35 10.9 11', shape: hook, move: 'j', pivot: [13.1, 11.9] },
        { line: L([7.9, 16.25], [11.6, 16.25]), shape: rect(7.4, 15.85, 12.1, 16.65), move: 'bar' }
      ]).map(p => p.style === 'line' && p.line ? { ...p, line: unbold(p.line), body: p.body && unbold(p.body) } : p)
    ], {
      i: spr({ y: 1, sy: .75 }, { y: -.4 }, 40, 260),
      bar: [[0, {}, 'io'], [260, {}, 'io'], [380, { x: 4 }], [640, { x: 4 }, 'io'], [800, {}], still()],
      j: spr({ y: 1, sy: .75 }, { y: -.4 }, 380, 260),
      back: spr({ s: .97 }, { s: 1.01 }, 420, 420),
      ty: morph([[140, typed(.7)], [260, typed()], [380, typed(0, 3.5)], [520, typed(0, 3.5, .7)], [640, typed(0, 3.5)]].map(([t, d]) => [t, inBold(d)]))
    });
  }

  add('javascript', 'The J swings like a hook and the S springs up after it', 'js, language, script, web, ecmascript, programming, code, logo',
    badge(rect(2, 2, 22, 22, 1.5), [
      { line: 'M12 11.5V17.4C12 18.9 11.2 19.6 10.1 19.6C9.1 19.6 8.5 19.1 8.05 18.25', move: 'j', pivot: [12, 11.2],
        shape: 'M11.05 11.15H12.9V17.6C12.9 19.4 11.8 20.4 10.1 20.4C8.7 20.4 7.8 19.8 7.25 18.7L8.8 17.8C9.1 18.4 9.4 18.75 10.05 18.75C10.8 18.75 11.05 18.3 11.05 17.5Z' },
      { line: 'M19.15 13C18.7 12.2 18.1 11.9 17.25 11.9C16.1 11.9 15.35 12.55 15.35 13.55C15.35 14.6 16.1 15 17.4 15.6C18.9 16.25 19.55 16.8 19.55 17.8C19.55 19 18.6 19.6 17.3 19.6C16.15 19.6 15.25 19.05 14.7 18.1', tone: 3, move: 's', pivot: [17.2, 20],
        shape: 'M13.9 18.5L15.45 17.6C15.85 18.25 16.45 18.75 17.25 18.75C18 18.75 18.55 18.4 18.55 17.8C18.55 17.15 18 16.9 17.1 16.5C15.2 15.7 14.45 14.9 14.45 13.55C14.45 12.1 15.6 11.1 17.25 11.1C18.5 11.1 19.35 11.55 19.9 12.55L18.4 13.5C18.1 13 17.75 12.7 17.25 12.7C16.65 12.7 16.3 13 16.3 13.5C16.3 14.15 16.75 14.4 17.75 14.85C19.65 15.65 20.45 16.45 20.45 17.8C20.45 19.5 19.1 20.4 17.3 20.4C15.7 20.4 14.6 19.65 13.9 18.5Z' }
    ]),
    { j: [[0, {}, 'io'], [200, { r: 10 }, 'io'], [400, { r: -7 }, 'io'], [560, { r: 3 }, 'io'], [700, {}], still()],
      s: spr({ sy: .75, sx: 1.05 }, { sy: 1.08, y: -.4 }, 300, 500) });

  {
    /* the shoe and jester hat: every white line of the logo is a gap here */
    const hat = poly([[10.15, 2.9], [19.8, 2.9], [17.55, 9.6], [17.25, 9.65], [15, 5.1], [12.7, 9.65], [12.45, 9.6]], .5);
    const peak = poly([[13.5, 10.15], [15, 7.2], [16.5, 10.15], [15.9, 11.2], [14.2, 11.2]], .4);
    const shoe = 'M5.05 14.05L5.65 14.25C5.3 15.8 5.9 17 7.3 17.6C9 17 10.5 15.7 11.65 14.1C13.1 14.3 14.1 13.4 14.3 12.15H15.75C16.1 13.9 17.9 14.7 19.4 13.75C20.2 15.2 19.7 16.6 18.4 17.5C17 18.35 15.9 18 14.5 18.4C12 19.1 9.5 21.1 7 21.1C5 21.1 3.9 19.6 3.9 17.8C3.9 16.5 4.5 15 5.05 14.05Z';
    const piece = (d, move, tone = 1) => shape(d, { move, tone, line: unbold(d) });
    const bell = (x, move) => piece(C(x, 11.85, 1.45), move);
    add('jest', 'The bells on the jester cap swing in turn', 'testing, test runner, jester, unit tests, javascript, hat, bells, logo', [
      piece(hat, 'cap'), piece(peak, 'cap', 2), piece(shoe, 'shoe'),
      bell(5.9, 'a'), bell(12, 'b'), bell(18.05, 'c'),
      /* bold strokes would melt the rings into the shoe, so bold is filled */
      ...[[hat, 'cap', 1], [peak, 'cap', 2], [shoe, 'shoe', 1], ...[['a', 5.9], ['b', 12], ['c', 18.05]].map(([move, x]) => [C(x, 11.85, 1.45), move, 1])]
        .map(([d, move, tone]) => ({ style: 'line', tone, move, fill: (s, bold) => bold ? at(d, s, bold) : '' }))
    ], {
      cap: [[0, {}, 'io'], [200, { y: -.5 }, 'io'], [450, { y: .3 }, 'io'], [650, {}], still()],
      shoe: [[0, {}, 'io'], [300, {}, 'io'], [500, { y: .5 }, 'io'], [700, {}], still()],
      a: spr({ x: -1, y: 1 }, { x: .4 }, 0, 500), b: spr({ y: 1.2 }, { y: -.4 }, 130, 500), c: spr({ x: 1, y: 1 }, { x: -.4 }, 260, 500)
    });
  }

  {
    const moon = [
      ['M4.65 5.15C3.1 7.1 2 9 2 11.1C2 17 6.9 21.6 12.9 21.6C16.8 21.6 20 19.5 21.5 16.25C19.8 18.3 17.4 19.2 14.8 19.2C8.5 19.2 3.8 14.2 3.8 8.7C3.8 7.4 4.1 6.2 4.65 5.15Z', 1, 'a'],
      ['M9.8 3.3C8.5 4.8 7.8 6.2 7.8 7.9C7.8 11.9 11 15.4 15.6 15.4C18.9 15.4 21.1 13.8 22 11.25C20.8 12.8 19 13.7 17 13.7C12.6 13.7 9.05 10.2 9.05 6.2C9.05 5.1 9.35 4.1 9.8 3.3Z', 2, 'b'],
      ['M13.95 2.4C13.2 3.3 12.75 4.2 12.75 5.2C12.75 7.7 15 9.9 17.75 9.9C19.6 9.9 20.9 8.9 21.45 7.6C20.7 8.4 19.8 8.85 18.7 8.85C15.9 8.85 13.55 6.6 13.55 4.3C13.55 3.6 13.7 3 13.95 2.4Z', 3, 'c']
    ];
    const sweep = t => [[0, {}], ...(t ? [[t, {}, 'io']] : []), [t + 200, { r: 6 }, 'io'], [t + 420, { r: -2 }, 'io'], [t + 560, {}], ...(t + 560 < 900 ? [still()] : [])];
    add('jquery', 'The three waves sweep round one after another', 'javascript, library, dom, waves, swoosh, frontend, script, logo',
      [...moon.map(([d, tone, move]) => ({ line: unbold(d), body: d, solid: d, tone, move, pivot: [15, 9] })),
        ...[
          'M4.65 5.15C3.1 7.1 2 9 2 11.1C2 17 6.9 21.6 12.9 21.6C16.8 21.6 20 19.5 21.5 16.25C19.8 17.6 17.4 18.5 14.8 18.5C9 18.5 4.5 13.8 4.5 8.7C4.5 7.4 4.55 6.2 4.65 5.15Z',
          'M9.8 3.3C8.5 4.8 7.8 6.2 7.8 7.9C7.8 11.9 11 15.4 15.6 15.4C18.9 15.4 21.1 13.8 22 11.25C20.8 12.2 19 13 17 13C13 13 9.7 9.9 9.7 6.2C9.7 5.1 9.7 4.1 9.8 3.3Z',
          'M13.95 2.4C13.2 3.3 12.75 4.2 12.75 5.2C12.75 7.7 15 9.9 17.75 9.9C19.6 9.9 20.9 8.9 21.45 7.6C20.7 8 19.8 8.2 18.7 8.2C16.2 8.2 14.2 6.4 14.2 4.3C14.2 3.6 14.1 3 13.95 2.4Z'
        ].map((d, i) => ({ style: 'line', fill: (s, bold) => bold ? d : '', tone: moon[i][1], move: moon[i][2], pivot: [15, 9] }))],
      { a: sweep(0), b: sweep(140), c: sweep(280) });
  }

  {
    const hex = poly([[12, 2], [20.9, 7.2], [20.9, 16.8], [12, 22], [3.1, 16.8], [3.1, 7.2]], 1.5);
    /* the forked tree; w spreads its two branches */
    const tree = (w = 0, g = 0) => `M10.55 5.8H13.6C13.55 7.1 13.4 8.3 13.05 9.25C16.4 11.05 ${19 + w / 2} 13.8 ${20.6 + w * .3} ${16.9 - w * .3}L${18.2 + w} 18.2L${16.75 + w} 16.25L${14.9 + w} 19L${12.35 + w + g} 17.3L${14.6 + w / 2} 13.95L11.65 12L${9.65 - w / 2} 14.05L${11.8 - w - g} 17.3L${9.25 - w} 19L${7.45 - w} 16.35L${5.85 - w} 18.2L${3.4 - w * .3} ${16.9 - w * .3}C${5 - w / 2} 13.5 8 11.5 9.6 9.5C10.2 8.6 10.5 7.2 10.55 5.8Z`;
    /* the hexagon as one string, so the solid shape can morph with the tree */
    const whole = P([[12, 2], [20.9, 7.2], [20.9, 16.8], [12, 22], [3.1, 16.8], [3.1, 7.2]], 1.5);
    /* the same tree with the gap between its inner feet opened, for bold */
    const wide = w => tree(w, .45);
    const spread = f => morph([[220, f(.6)], [460, f(-.4)], [640, f(.2)]]);
    add('jsdom', 'The two branches of the tree spread apart and settle', 'testing, dom, node tree, headless browser, javascript, hexagon, simulation, logo', [
      { style: 'line', line: unbold(hex), body: hex },
      { style: 'line', tone: 2, line: unbold(tree()), move: 't' },
      { style: 'line', fill: inBold(whole + wide()), move: 'bh' },
      { style: 'line', tone: 2, tones: ['tritone'], fill: inBold(wide()), move: 'bt' },
      { style: 'solid', solid: whole + tree(), move: 'h' },
      { style: 'solid', tone: 2, tones: ['duotone', 'tritone'], solid: tree(), move: 't' }
    ], { t: spread(w => unbold(tree(w))), h: spread(w => whole + tree(w)), bt: spread(w => inBold(wide(w))), bh: spread(w => inBold(whole + wide(w))) });
  }

  {
    /* a ring made of two halves that lock into each other along two curves */
    const up = 'M12 2C13.24 1.84 18.59 3.33 18.59 10.64C18.59 15.41 14.59 18.01 12 16.9';
    const down = 'M12 22C10.98 21.86 7.67 21.15 7.62 13.5C7.59 8.34 9.31 6.27 11.97 7.18';
    const hole = 'M11.98 7.18C12.03 7.2 14.91 8.34 14.91 12.05C14.91 15.74 12 16.9 12 16.9C11.94 16.87 9.06 15.74 9.06 12.03C9.06 8.33 11.98 7.18 11.98 7.18Z';
    const A = 'M11.98 16.89C16.41 22.92 20.74 15.2 20.73 10.56C20.72 5.08 15.16 2.01 11.98 2.01C6.87 2.01 2 6.24 2 12.02C2 18.44 7.58 22 11.98 22C10.98 21.86 7.67 21.15 7.62 13.5C7.59 8.34 9.31 6.27 11.97 7.18C12.03 7.2 14.91 8.34 14.91 12.05C14.91 15.74 11.98 16.89 11.98 16.89Z';
    const B = 'M11.98 7.18C9.05 6.17 5.47 8.58 5.47 13.4C5.47 21.28 11.31 22 12.02 22C17.13 22 22 17.78 22 12C22 5.57 16.42 2.01 12.02 2.01C13.24 1.84 18.59 3.33 18.59 10.64C18.59 15.41 14.59 18.01 12 16.9C11.94 16.87 9.06 15.74 9.06 12.03C9.06 8.33 11.98 7.18 11.98 7.18Z';
    const ring = C(12, 12, 10);
    /* solid in one ink parts the two arms by a clear gap along each curve */
    const gapUp = 'M12 2C13.24 1.84 18.59 3.33 18.59 10.64C18.59 15.41 14.59 18.01 12 16.9L12 17.75C15.2 19.1 19.4 16 19.4 10.64C19.4 5.2 16.4 2.6 13.4 2.1Z';
    const gapDown = 'M12 22C10.98 21.86 7.67 21.15 7.62 13.5C7.59 8.34 9.31 6.27 11.97 7.18L11.97 6.35C8.6 5.4 6.8 8.4 6.82 13.5C6.87 18.8 8.6 21.3 10.6 21.9Z';
    add('json', 'The two curves of the twisted ring slide round and lock again', 'data, format, braces, serialization, javascript object, config, api, logo', [
      { style: 'line', line: ring + hole, body: ring + hole },
      { style: 'line', tone: 2, line: up, move: 'a' },
      { style: 'line', tone: 2, line: down, move: 'b' },
      { style: 'solid', tones: ['normal'], solid: ring + hole, cuts: [{ d: gapUp, move: 'a' }, { d: gapDown, move: 'b' }] },
      { style: 'solid', tones: ['duotone', 'tritone'], solid: A, move: 'a' },
      { style: 'solid', tone: 2, tones: ['duotone', 'tritone'], solid: B, move: 'b' }
    ], {
      a: spr({ r: 14 }, { r: -5 }, 0, 600),
      b: spr({ r: 14 }, { r: -5 }, 120, 600)
    });
  }

  {
    /* ten rays, each cut to a point towards the middle */
    const moves = {}, parts = [];
    for (let k = 0; k < 10; k++) {
      const ray = [[10.55, 2.25], [13.45, 2.25], [13.5, 7.1], [12, 9.1], [10.5, 7.1]].map(p => rot(p, [12, 12], k * 36));
      const d = poly(ray, .25), move = 'k' + k, tone = 1 + k % 3;
      const slim = poly([[11.2, 2.25], [12.8, 2.25], [12.8, 5.6], [12, 6.4], [11.2, 5.6]].map(p => rot(p, [12, 12], k * 36)), .25);
      parts.push({ style: 'line', tones: ['normal', 'duotone'], line: unbold(d), body: d, tone, move },
        { style: 'line', tones: ['tritone'], line: unbold(slim), tone, move },
        /* in duo every other ray is left soft in bold */
        { style: 'line', tones: k % 2 ? ['normal', 'tritone'] : undefined, tone, move, fill: (s, bold) => bold ? d(s, bold) : '' },
        filled(d, { tone, move }));
      const [x, y] = rot([0, -1], [0, 0], k * 36);
      moves[move] = spr({ x: n(-x * 1.2), y: n(-y * 1.2) }, { x: n(x * .15), y: n(y * .15) }, k * 55, 340);
    }
    add('jwt', 'The rays pump in and out in turn round the wheel', 'json web token, auth, token, security, login, spokes, wheel, logo', parts, moves);
  }

  add('kibo-ui', 'The two triangles climb toward the corner and knock the arrow', 'components, react, ui kit, shadcn, arrow, design system, blocks, logo', [
    shape(tip([[2, 12], [8.5, 12], [2, 18.5]], .6), { move: 'p' }),
    shape(tip([[12, 15.6], [12, 22], [5.6, 22]], .6), { move: 'q' }),
    shape(tip([[7, 2], [22, 2], [22, 17], [17, 22], [17, 7], [2, 7]], .6), { tone: 2, move: 'head' })
  ], {
    p: [[0, {}, 'io'], [240, { s: .9 }, 'in'], [420, { x: 1.5, y: -1.5 }, 'out'], [600, { s: .97 }, 'io'], [740, {}], still()],
    q: [[0, {}], [60, {}, 'io'], [300, { s: .9 }, 'in'], [480, { x: 1.5, y: -1.5 }, 'out'], [660, { s: .97 }, 'io'], [800, {}], still()],
    head: [[0, {}], [420, {}, 'out'], [520, { x: -.2, y: .2 }, 'io'], [720, {}], still()]
  });

  {
    /* the hummingbird; a turns the feathered wing about its shoulder */
    const bird = (a = 0) => {
      const W = (x, y) => rot([x, y], [11, 13], a).join(' ');
      return `M${W(3.9, 4.5)}C${W(7, 5.5)} ${W(10, 7.8)} 11.5 10.45C12 10.8 12.5 10.8 12.8 10.45C13.4 9 14.4 8.1 15.4 8.1C16.1 8.1 16.6 8.5 17 9L21.5 9.8Q22.2 9.95 21.5 10C19.8 9.9 18.4 9.9 16.9 10.1C16.6 10.9 15.9 11.8 15.3 12.5C14.9 13.8 14.8 15 14.4 15.5C13.5 16.6 11.5 17.2 10 17.6C8.6 18.1 7.2 18.9 6 19.65L6.35 18.9L5.55 19.05L6.1 18.45L5.25 18.5L5.8 17.9L5.1 17.45C6.5 17 7.9 16.6 8.9 16` +
        `Q${W(5.2, 17.6)} ${W(5.7, 15)}Q${W(2.4, 15.6)} ${W(5, 13.2)}Q${W(1.4, 12.8)} ${W(4.8, 11.1)}Q${W(1.3, 9.4)} ${W(4.9, 9)}Q${W(1.8, 6)} ${W(5.3, 6.9)}Q${W(3.4, 4.3)} ${W(3.9, 4.5)}Z`;
    };
    const eye = C(15.55, 9.35, .65);
    const beat = f => morph([[130, f(-14)], [260, f(4)], [390, f(-14)], [520, f(4)], [650, f(-10)]]);
    add('latex', 'The hummingbird beats its wing', 'typesetting, tex, document, paper, bird, science, writing, logo', [
      { move: 'bob', parts: [
        { style: 'line', line: bird(), body: bird(), move: 'wing' },
        filled(bird() + eye, { move: 'full' }),
        { style: 'line', fill: eye },
        filled(eye, { tone: 2, tones: ['duotone', 'tritone'] })
      ] }
    ], {
      wing: beat(a => bird(a)),
      full: beat(a => bird(a) + eye),
      bob: [[0, {}, 'io'], [130, { y: -.6 }, 'io'], [260, {}, 'io'], [390, { y: -.6 }, 'io'], [520, {}, 'io'], [650, { y: -.4 }, 'io'], [820, {}], still()]
    });
  }

  {
    const real = 'M5.75 16.4C6.3 14 9.6 8 11.6 6.85C12.4 6.9 13 7.3 13.35 7.6C12.6 9.5 11.9 12 11.65 14.1C13 11 15.2 8 16.4 6.85C17.2 6.9 17.9 7.3 18.2 7.6C17 9.6 16.4 13.5 16.55 17.1C16 17.1 15.3 16.9 14.95 16.5C14.9 14 15.5 10.5 16.1 8.4C14.3 9.6 12 14 11.7 17.15C11.1 17.15 10.4 16.9 10.1 16.55C10 14 10.7 10.8 11.2 8.5C9.5 9.8 7.2 14.5 6.85 17.15C6.3 17 5.75 16.8 5.75 16.4Z';
    add('magic-ui', 'The M leans like a brush stroke and springs upright', 'components, animation, react, ui kit, brush, landing page, disc, logo',
      badge(C(12, 12, 10), [{ line: 'M6.4 16.7C6.9 14 9.8 9 12.2 7.6C11.3 10.5 10.6 13.5 10.8 16.7M11.3 14.6C12.6 11.5 15 8.3 17.1 7.6C15.9 10.5 15.4 14 15.7 16.7', shape: real, move: 'm', pivot: [12, 17] }]),
      { m: [[0, {}, 'io'], [220, { k: -10, sy: .9 }, 'io'], [430, { k: 6, sy: 1.04 }, 'io'], [600, { k: -2 }, 'io'], [760, {}], still()] });
  }

  {
    const m = [[4.5, 8.55], [6.55, 8.55], [8.55, 11.05], [10.6, 8.55], [12.65, 8.55], [12.65, 15.45], [10.6, 15.45], [10.6, 11.5], [8.55, 14], [6.55, 11.5], [6.55, 15.45], [4.5, 15.45]];
    const arrow = [[16.15, 8.55], [18.15, 8.55], [18.15, 12.1], [20.2, 12.1], [17.15, 15.45], [14.1, 12.1], [16.15, 12.1]];
    add('markdown', 'The M is pressed like a key and the arrow drops beside it', 'markup, text, readme, document, writing, format, md, logo',
      badge(rect(2, 6, 22, 18, 1.25), [
        { line: open([[5.5, 15.4], [5.5, 9.2], [8.55, 12.6], [11.65, 9.2], [11.65, 15.4]], .25), shape: poly(m), move: 'm', pivot: [8.55, 15.45] },
        { line: s => L([17.15, 8.9], [17.15, 14.8]) + P([[14.95, 12.6], [17.15, 15], [19.35, 12.6]], R(s, .25), false), shape: poly(arrow, .15), move: 'drop' }
      ]),
      { m: spr({ y: .5, sy: .88 }, { y: -.3 }, 0, 380),
        drop: [[0, {}], [220, {}, 'io'], [430, { y: -1 }, 'in'], [560, { y: .9 }, 'out'], [680, { y: -.3 }, 'io'], [800, {}], still()] });
  }

  {
    const main = poly([[2, 3.35], [9.15, 7], [16.3, 3.35], [16.3, 13.45], [12.6, 15.6], [12.6, 16.25], [14.9, 17.4], [19.15, 14.95], [19.15, 11.1], [22, 9.9], [22, 16.65], [14.9, 20.65], [9.15, 17.4], [9.15, 14.15], [13.45, 11.7], [13.45, 8.25], [9.15, 10.25], [4.9, 8.15], [4.9, 14.6], [2, 13.1]], .4);
    const dot = poly([[19.25, 4.6], [22, 3.3], [22, 6.3], [19.25, 7.6]], .4);
    add('material-ui', 'The square dot hops up and drops back as the M ribbon presses down', 'mui, react, components, google design, ui kit, ribbon, frontend, logo', [
      shape(main, { move: 'a', line: unbold(main) }), shape(dot, { tone: 2, move: 'b', line: unbold(dot) }),
      { style: 'line', move: 'a', fill: (s, bold) => bold ? main(s, bold) : '' },
      { style: 'line', move: 'b', fill: (s, bold) => bold ? dot(s, bold) : '' }
    ], {
      a: spr({ y: .6 }, { y: -.3 }, 240, 500),
      b: spr({ y: -.6 }, { y: .5 }, 0, 560)
    });
  }

  {
    /* the two fins; ty is the height of the fin tips */
    const L0 = ty => `M12 10.45C10.5 6 6.8 ${ty - .3} 2 ${ty}C2 ${ty + 3.8} 3.5 10 6.4 12.5C8 13.6 8.8 15 8.8 17V20.25H12`;
    const R0 = ty => `M12 10.45C13.5 6 17.2 ${ty - .3} 22 ${ty}C22 ${ty + 3.8} 20.5 10 17.6 12.5C16 13.6 15.2 15 15.2 17V20.25H12`;
    const left = (ty = 3.75) => L0(ty), right = (ty = 3.75) => R0(ty);
    const full = (ty = 3.75) => `M12 10.45C13.5 6 17.2 ${ty - .3} 22 ${ty}C22 ${ty + 3.8} 20.5 10 17.6 12.5C16 13.6 15.2 15 15.2 17V20.25H8.8V17C8.8 15 8 13.6 6.4 12.5C3.5 10 2 ${ty + 3.8} 2 ${ty}C6.8 ${ty - .3} 10.5 6 12 10.45Z`;
    const flap = f => morph([[220, f(6.5)], [430, f(2.75)], [600, f(5)]]);
    add('mermaid', 'The two tail fins sweep down and up', 'diagrams, charts, flowchart, markdown, tail, documentation, graphs, logo', [
      plate(full()), 
      stroke(left(), { move: 'l' }), stroke(right(), { tone: 2, move: 'r' }),
      filled(full(), { tones: ['normal'], move: 'f' }),
      filled(left() + 'Z', { tones: ['duotone', 'tritone'], move: 'sl' }),
      filled(right() + 'Z', { tones: ['duotone', 'tritone'], tone: 2, move: 'sr' })
    ], { l: flap(left), r: flap(right), f: flap(full), sl: flap(t => left(t) + 'Z'), sr: flap(t => right(t) + 'Z') });
  }

  {
    const top = 'M9.4 4.25C10.8 2.8 12.5 2 14.2 2H20.9Q22 2 22 3.1V9.7C22 13 19.4 15.9 16.5 16.5C16.9 14.7 16.6 12.4 15.3 10.5C13.5 8 10.4 7.1 7.5 7.5C7.9 6.2 8.5 5.2 9.4 4.25Z';
    const side = 'M9.4 4.25C7.4 6.5 7 9.3 7.7 11.8C8.3 13.8 7.9 14.7 6.8 15.7L3.7 18.8Q3.4 19 3.2 18.7C2.4 17.4 2 16.1 2 14.7C2 12.6 2.8 10.9 4.2 9.45Z';
    const low = 'M19.8 14.6L14.5 19.9C13 21.3 11.3 22 9.4 22C7.9 22 6.5 21.6 5.3 20.8Q5 20.6 5.2 20.3L8.3 17.2C9.3 16.3 10.5 16 12.1 16.3C14.6 17 17.8 16.7 19.8 14.6Z';
    add('mintlify', 'The two lower leaves swing in from the stem and fold back', 'documentation, docs, leaf, api reference, developer, writing, knowledge base, logo', [
      shape(top), shape(side, { tone: 2, move: 'a', pivot: [9.4, 4.25] }), shape(low, { tone: 2, move: 'b', pivot: [19.8, 14.6] })
    ], {
      a: spr({ r: -6 }, { r: 1 }, 0, 700),
      b: spr({ r: 5 }, { r: -1 }, 80, 700)
    });
  }

  {
    const half = (k, tone, move) => {
      const X = v => n(12 + k * v);
      const side = `M12 2C${X(1.5)} 4.3 ${X(4.7)} 7 ${X(4.7)} 11.8C${X(4.7)} 15.4 ${X(2.8)} 18 ${X(.5)} 19.6`;
      return [
        stroke(side + 'L12 20', { tone, move, pivot: [12, 19.6] }),
        plate(side + 'Z'),
        filled(side + `L12 19.5L${X(.55)} 19L12 8.9Z`, { tone, move, pivot: [12, 19.6] })
      ];
    };
    add('mongodb', 'The leaf opens from its centre vein and closes', 'database, nosql, leaf, documents, data store, mongo, backend, logo', [
      ...half(-1, 1, 'l'), ...half(1, 2, 'r'),
      { style: 'line', line: L([12, 9.5], [12, 21.9]), tone: 2 },
      filled('M11.5 19.4H12.5L12.35 22H11.65Z', { tone: 2 })
    ], { l: spr({ x: -1.2, r: -8 }, { x: .2 }, 0, 700), r: spr({ x: 1.2, r: 8 }, { x: -.2 }, 0, 700) });
  }

  {
    /* three slanted bars, the outer two with a rounded corner, and the dot; a bold stroke fills them */
    const bars = [
      [tip([[5.6, 9.1, 1.5], [7.6, 8.5], [8.6, 8.5], [4.7, 15.45], [2.1, 15.45]], .4), 'a', 1],
      [tip([[11.2, 8.5], [13.4, 8.5], [9.5, 15.45], [7.3, 15.45]], .4), 'b', 2],
      [tip([[15.8, 8.5], [18.2, 8.5], [14.8, 14.6, 1.5], [12.9, 15.45], [11.9, 15.45]], .4), 'c', 1]
    ];
    const dot = C(20.3, 10.25, 1.6);
    const slide = t => spr({ x: -.4 }, { x: .4 }, t, 450);
    add('motion', 'The slanted bars dash forward one after another and the dot shoots ahead', 'animation, framer, react, bars, speed, transitions, library, logo', [
      ...bars.flatMap(([d, move, tone], i) => [shape(d, { tone, move, line: unbold(L([3.6 + i * 4.3, 15], [7.3 + i * 4.3, 8.9])) }), { style: 'line', tone, move, fill: (s, bold) => bold ? d(s, bold) : '' }]),
      { move: 'dot', line: dot, body: dot, solid: dot, tone: 2 },
      { style: 'line', tone: 2, move: 'dot', fill: (s, bold) => bold ? dot : '' }
    ], { a: slide(0), b: slide(80), c: slide(160), dot: spr({ x: -1 }, { x: .2 }, 250, 500) });
  }

  {
    /* one thin line, as in the logo; the tail swings about the stalk by a degrees */
    const dolphin = (a = 0) => {
      const T = (x, y) => rot([x, y], [16, 14.5], a).join(' ');
      return 'M10.9 17.9C9.4 16.6 8.2 15 7.55 13.3C7.1 14.2 7.4 16 6.3 16C5.4 15.8 5.2 14 5.2 12.7C5.2 11.4 5.7 10.4 5.75 9.8C5.5 9.2 4.9 8.7 4.55 7.6C4 5.6 2.5 4.2 2.45 3.4C2.45 2.8 2.8 2.6 3.2 2.65C4.3 2.7 5.2 3.4 5.9 3.95C7.8 3.9 9.3 4.7 10.8 5.9C12.6 7.4 13.5 9 14.2 10.6C14.9 12 15.5 13.5 16.2 14.55' +
        `C${T(17.2, 15)} ${T(18.6, 15.3)} ${T(20.7, 17.45)}C${T(19.8, 17.7)} ${T(18.6, 17.6)} ${T(17.65, 18.1)}C${T(18.7, 20.1)} ${T(19.9, 19.7)} ${T(21.4, 21.2)}`;
    };
    const eye = 'M6 5.6C6.7 5.5 7.1 6 7.05 6.5L6.8 6.85C6.6 6.3 6.4 6 6 5.6Z';
    const kick = f => morph([[240, f(5)], [460, f(-3)], [640, f(2)]]);
    add('mysql', 'The dolphin leaps and its tail fluke kicks', 'database, sql, dolphin, relational, data store, tables, backend, logo', [
      { move: 'leap', parts: [
        { style: 'line', body: dolphin().slice(0, dolphin().indexOf('C' + rot([17.2, 15], [16, 14.5], 0).join(' '))) + 'Z' },
        { style: 'line', line: dolphin(), move: 'tail' },
        { style: 'solid', solid: dolphin(), width: 2.1, move: 'tail' },
        { style: 'line', tone: 2, fill: eye },
        filled(eye, { tone: 2 })
      ] }
    ], {
      tail: kick(t => dolphin(t)),
      leap: [[0, {}, 'io'], [180, { y: .15 }, 'io'], [430, { y: -.4 }, 'io'], [660, { y: .2 }, 'io'], [800, {}], still()]
    });
  }

  {
    const stem = [[15.45, 8.5], [15.45, 15.6]];
    add('nextjs', 'The right stem of the N slides down to the diagonal and springs back', 'react, framework, vercel, frontend, server rendering, web app, disc, logo',
      badge(C(12, 12, 10), [
        { line: open([[8.7, 15.7], [8.7, 8.5], [9.3, 8.5], [18.1, 19.9]], .25), shape: poly([[8.05, 8], [9.75, 8], [18.6, 19.5], [17.55, 20.3], [9.35, 9.7], [9.35, 16], [8.05, 16]]) },
        { line: open(stem), shape: rect(14.8, 8, 16.1, 15.9), tone: 3, move: 'stem', pivot: [15.45, 8] }
      ]),
      { stem: [[0, {}, 'io'], [200, { y: -.8 }, 'in'], [400, { y: 1.5 }, 'out'], [560, { y: -.5 }, 'io'], [720, {}], still()] });
  }

  {
    const hex = poly([[12, 2], [20.75, 7], [20.75, 17], [12, 22], [3.25, 17], [3.25, 7]], 1);
    /* the two folds that cross the hexagon; t slides their ends along its edges */
    const mix = (a, b, t) => a.map((v, i) => n(v + (b[i] - v) * t));
    const f1 = (t = 0) => L(mix([12, 2], [3.25, 7], t), mix([3.25, 17], [12, 22], t * .5));
    const f2 = (t = 0) => L(mix([20.75, 7], [12, 2], t * .5), mix([12, 22], [20.75, 17], t));
    /* solid: the folds are gaps, and they slide too */
    const whole = P([[12, 2], [20.75, 7], [20.75, 17], [12, 22], [3.25, 17], [3.25, 7]], 1);
    const cut = (t = 0) => whole + band([mix([12.4, 2.25], [3.5, 7.4], t), mix([3.55, 17.2], [12, 21.8], t * .5)], .9)(true) +
      band([mix([20.5, 7.3], [12, 2.4], t * .5), mix([11.8, 21.7], [20.4, 17], t)], .9)(true);
    const slide = f => morph([[240, f(.3)], [520, f(-.0)], [660, f(.1)]]);
    add('nodejs', 'The two folds slide across the hexagon and back', 'javascript, runtime, server, backend, hexagon, node, js, logo', [
      { style: 'line', line: hex, body: hex },
      { style: 'line', tone: 2, line: f1(), move: 'a' },
      { style: 'line', tone: 2, line: f2(), move: 'b' },
      { style: 'solid', solid: cut(), move: 'c' },
      filled(poly([[11.9, 3], [19.5, 7.3], [12, 20.8], [4.5, 16.6]]), { tone: 2, tones: ['duotone', 'tritone'] })
    ], { a: slide(t => f1(t)), b: slide(t => f2(t)), c: slide(t => cut(t)) });
  }

  add('npm', 'The n hops out of the box and slots back in', 'package manager, node, registry, packages, javascript, box, install, logo', (() => {
    const tile = rect(2, 2, 22, 22, 1);
    const en = poly([[4.15, 4.15], [19.85, 4.15], [19.85, 19.85], [15.9, 19.85], [15.9, 8.1], [11.95, 8.1], [11.95, 19.85], [4.15, 19.85]], .25);
    return [...badge(tile, [{ line: unbold(en), shape: en, move: 'n', pivot: [12, 19.85] }]),
      { style: 'line', move: 'n', pivot: [12, 19.85], fill: (s, bold) => bold ? en(s, bold) : '' }];
  })(),
    { n: [[0, {}, 'io'], [150, { sy: .9 }, 'io'], [360, { y: -1, s: 1.04 }, 'in'], [540, { y: .3, sy: .95 }, 'out'], [670, { y: -.3 }, 'io'], [800, {}], still()] });

  {
    const foot = poly([[4, 10], [8, 10], [8, 18], [12, 18], [12, 22], [4, 22]], .25);
    add('passport-js', 'The four pieces of the P pull apart and join one after another', 'authentication, login, node, middleware, oauth, sign in, identity, logo', [
      shape(foot, { move: 's', pivot: [8, 17] }),
      shape('M4 10A8 8 0 0 1 12 2V6A4 4 0 0 0 8 10Z', { tone: 2, move: 'b', pivot: [6, 6] }),
      shape('M12 2A8 8 0 0 1 20 10H16A4 4 0 0 0 12 6Z', { move: 't', pivot: [16, 6] }),
      shape('M20 10A8 8 0 0 1 12 18V14A4 4 0 0 0 16 10Z', { tone: 2, move: 'r', pivot: [16, 14] })
    ], {
      s: spr({ s: .8 }, { s: 1.02 }, 0, 600),
      b: spr({ s: .8 }, { s: 1.02 }, 80, 600),
      t: spr({ s: .8 }, { s: 1.02 }, 160, 600),
      r: spr({ s: .8 }, { s: 1.02 }, 240, 600)
    });
  }

  {
    const moves = {}, cells = [[0, 2], [1, 2], [2, 2], [1, 1], [2, 1], [0, 0], [1, 0], [2, 0]];
    add('pnpm', 'The tiles slot in one after another from the bottom row', 'package manager, node, packages, tiles, blocks, install, monorepo, logo',
      /* the stroke adds to the tile, so bold draws a smaller path: the gaps stay clear in every weight */
      [...cells.map(([i, j], k) => {
        const x = 4.5 + i * 7.5, y = 4.5 + j * 7.5, move = 't' + k;
        const sq = h => rect(x - h, y - h, x + h, y + h, .75);
        const d = (s, bold) => sq(bold ? 1.75 : 2.25)(s);
        const low = j === 2 || (i === 1 && j === 1), t = k * 60;
        moves[move] = spr({ s: .4, y: -.8 }, { s: 1.1 }, t, 380);
        return { move, pivot: [x, y], parts: [
          { line: d, body: d, solid: sq(2.75), tone: low ? 2 : 1 },
          ...(low ? [{ style: 'line', tone: 2, fill: d }] : [])
        ] };
      })], moves);
  }

  {
    const tri = tip([[12, 2.6], [20.6, 16.1], [3.4, 16.1]], .25);
    const sq = rect(8.2, 8.2, 16.2, 16.1, .25);
    const inner = C(12.2, 12.15, 3.5), outer = C(12, 12, 9.75);
    /* bold: each part is a filled band, thinner than the bold stroke, so they stay apart */
    const heavy = (d, more) => ({ style: 'line', fill: (s, bold) => bold ? d : '', ...more });
    const outTri = [[12, 3.4], [19.2, 17.2], [4.8, 17.2]];
    const inTri = outTri.map(([x, y]) => [n(12 + (x - 12) * .74), n(12.84 + (y - 12.84) * .74)]);
    add('postcss', 'The triangle rocks and the square turns a quarter round the inner circle', 'css, styles, processor, plugins, shapes, build tool, frontend, logo', [
      { style: 'line', line: unbold(outer), body: outer },
      { style: 'line', tone: 2, line: unbold(tri), move: 'tri' },
      { style: 'line', tone: 3, line: unbold(sq), move: 'sq' },
      { style: 'line', tone: 2, line: unbold(inner) },
      heavy(C(12, 12, 10.9) + C(12, 12, 9.2)),
      heavy(P(outTri, .2) + P(inTri, .1), { tone: 2, move: 'tri' }),
      heavy(box(8, 7.9, 16, 15.9, .25) + box(9.15, 9.05, 14.85, 14.75), { tone: 3, move: 'sq' }),
      heavy(C(12, 11.9, 1.8), { tone: 2 }),
      { style: 'solid', solid: outer, width: 2 },
      { style: 'solid', solid: tri, width: 2, tone: 2, move: 'tri' },
      { style: 'solid', solid: sq, width: 2, tone: 3, move: 'sq' },
      { style: 'solid', solid: C(12, 12.15, 1.6), width: 2, tone: 2 }
    ], {
      tri: spr({ r: 9 }, { r: -5 }, 0, 700),
      sq: [[0, {}, 'io'], [700, { r: 90 }], [701, {}], still()]
    });
  }

  {
    /* a front view: two ears, the face with its two eye folds, two tusks and the trunk; x sways the end of the trunk */
    const ears = ['M9.9 3C8.8 2.6 7.6 2.3 6.3 2.3C3.6 2.3 2.4 4 2.4 6.8C2.4 9 4.5 16.4 6.2 16.4C7 16.4 8 15 9 13.7',
      'M14.15 2.4C15 2.1 15.8 2 16.6 2C19 2 21.5 4 21.5 5.4C21.5 8.5 20 11.5 18.45 14.05'];
    const face = 'M7.9 8C7.9 5 9.5 2.25 12.5 2.25C15.5 2.25 17.6 4.5 18.55 7.1' +
      'M7.9 8C8.5 7.5 9.4 7.15 10.2 7.15C11.3 7.15 11.7 8 11.7 10C11.7 11.5 10.8 12.7 10.65 14.1C9.2 14.1 7.8 13 7.8 11.4C7.8 10.8 8 10 7.9 8' +
      'M18.55 7.15C17 6.9 15.9 7.2 15.95 8.4C16 10 17 11.6 18 13.4L18.45 14.05M18.55 7.15C18.5 8.5 18.35 8.9 18.4 9.5C18.45 10.6 18.8 11.5 17.95 13.35';
    const tusks = 'M10.65 14.5C11.1 13.9 12 14.3 12 15.3C11.7 16 10.8 16.65 9.8 16.65C9 16.65 8.15 16.4 8.15 16.05C8.15 15.5 9.5 15.6 10 15.2L10.65 14.5' +
      'M18.45 14.05C18.8 14.5 19.5 14.45 20.1 14.4C21 14.2 21.65 14.3 21.65 14.5C21.65 14.7 20.5 15.7 19 15.8C18 15.9 17.5 15.7 17.5 15.5C17.6 14.6 18 14.3 18.45 14.05';
    const trunk = (x = 0) => `M12 15.3C12 17 ${12 + x / 2} 18.5 ${12.2 + x} 20C${12.5 + x} 21.3 ${13.2 + x} 22 ${14.2 + x} 22C${15.5 + x} 22 ${16.7 + x} 21.3 ${16.9 + x} 20C${17.1 + x / 2} 18.8 17.3 17 17.5 15.5`;
    const sil = (x = 0) => `M9.9 3C10.8 2.35 11.8 2.25 12.5 2.25C13 2.25 13.6 2.3 14.15 2.4C15 2.1 15.8 2 16.6 2C19 2 21.5 4 21.5 5.4C21.5 8.5 20 11.5 18.45 14.05C18.8 14.5 19.5 14.45 20.1 14.4C21 14.2 21.65 14.3 21.65 14.5C21.65 14.7 20.5 15.7 19 15.8L17.5 15.6C17.3 17 ${17.1 + x / 2} 18.8 ${16.9 + x} 20C${16.7 + x} 21.3 ${15.5 + x} 22 ${14.2 + x} 22C${13.2 + x} 22 ${12.5 + x} 21.3 ${12.2 + x} 20C${12 + x / 2} 18.5 12.3 16.5 11.8 15.6C11.3 16.3 10.6 16.65 9.8 16.65C9 16.65 8.15 16.4 8.15 16.05C8.15 15.5 9.5 15.6 10 15.2L10.65 14.5V14.1L9 13.7C8 15 7 16.4 6.2 16.4C4.5 16.4 2.4 9 2.4 6.8C2.4 4 3.6 2.3 6.3 2.3C7.6 2.3 8.8 2.6 9.9 3Z`;
    /* solid: the white lines of the logo are gaps */
    const gaps = [
      [[9.9, 3], [8.6, 4], [7.9, 5.8], [7.9, 8], [8, 10], [7.8, 10.6], [7.8, 11.4], [7.8, 13], [9.2, 14.1], [10.3, 14.1]],
      [[8.5, 7.7], [9, 7.35], [9.7, 7.15], [10.2, 7.15], [11.3, 7.15], [11.7, 8], [11.7, 10], [11.7, 11.5], [10.8, 12.7], [10.65, 13.6]],
      [[14.15, 2.7], [16.3, 3.4], [17.8, 5], [18.55, 7.1], [18.5, 8.5], [18.35, 8.9], [18.4, 9.5], [18.45, 10.6], [18.8, 11.5], [17.95, 13.35]],
      [[18, 7.1], [17, 7], [15.9, 7.3], [15.95, 8.4], [16, 10], [17, 11.6], [18.2, 13.8]]
    ];
    const slits = w => gaps.map(p => band(curve(p, 5), w)(true));
    const eyes = C(10.35, 8.15, .55) + C(17.2, 8, .55);
    const heavy = x => sil(x) + slits(1.15).join('') + C(10.35, 8.15, .75) + C(17.2, 8, .75);
    const sway = f => morph([[220, f(1)], [440, f(-.8)], [640, f(.4)]]);
    add('postgresql', 'The elephant swings its trunk from side to side', 'database, sql, postgres, elephant, relational, data store, backend, logo', [
      { style: 'line', body: sil(), line: unbold(ears[0] + ears[1] + face) },
      { style: 'line', line: unbold(tusks) },
      { style: 'line', line: unbold(trunk()), move: 'trunk' },
      { style: 'line', fill: inBold(heavy()), move: 'bsil' },
      { style: 'solid', solid: sil(), cuts: [...slits(.8), eyes].map(d => ({ d })), move: 'sil' },
      { style: 'line', fill: unbold(eyes) },
      filled(eyes, { tone: 2, tones: ['duotone', 'tritone'] })
    ], {
      trunk: sway(t => unbold(trunk(t))),
      sil: sway(t => sil(t) + slits(.8).join('') + eyes),
      bsil: sway(t => inBold(heavy(t)))
    });
  }

  {
    const body = 'M14.8 8.2C15.6 7.9 16.3 8.7 16 9.5C15.2 11.5 12.5 14 8.3 16.7L8.4 17.9L5.9 17.7L7.1 16.5L10.2 13.2L9.1 12.75L10.3 11.5L11.4 11.7C12.6 10.2 14 8.5 14.8 8.2Z';
    const head = C(16.75, 7.25, 1.9);
    /* the rocket a little smaller, about a point low and left, to clear the bold ring and its own head */
    const small = body.replace(/([0-9.]+) ([0-9.]+)/g, (m, x, y) => `${n(10.5 + (x - 10.5) * .88)} ${n(13.5 + (y - 13.5) * .88)}`);
    const wedge = 'M16.55 7.45L17.75 6.25Q18.5 7.25 17.75 8.6Z';
    const go = t => [[0, {}], ...(t ? [[t, {}, 'io']] : []), [t + 200, { x: -.5, y: .5 }, 'in'], [t + 380, { x: .7, y: -.7 }, 'out'], [t + 620, {}, 'io'], ...(t + 620 < 900 ? [still()] : [])];
    add('postman', 'The rocket sets off up the disc and comes back', 'api, testing, http, requests, rest client, rocket, developer, logo',
      [...badge(C(12, 12, 10), [
        { line: unbold(body), shape: body, move: 'nib' },
        { line: unbold(head + 'M17.9 6.1L16.6 7.35L17.9 8.6'), shape: head, tone: 3, move: 'head' }
      ]),
        { style: 'line', move: 'nib', fill: (s, bold) => bold ? small : '' },
        { style: 'line', tone: 3, move: 'head', fill: (s, bold) => bold ? C(16.6, 7.4, 1.7) : '' }],
      { nib: go(0), head: go(80) });
  }
}
