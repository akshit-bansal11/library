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
  /* rest, to a, past it to b, settles; starts at t and takes len */
  const spr = (a, b, t = 0, len = 500, act = 900) => [[0, {}], ...(t ? [[t, {}, 'io']] : []), [t + len * .35, a, 'io'], [t + len * .7, b, 'io'], [t + len, {}], ...(t + len < act ? [still(act)] : [])];
  /* a morph through the listed paths, then back to the still one */
  const morph = (list, act = 900) => [[0, {}, 'io'], ...list.map(([t, m]) => [t, { m }, 'io']), [act - 80, {}], still(act)];

  {
    const five = [[15.75, 7.25], [8.75, 7.25], [8.75, 11.5], [15.25, 11.5], [14.75, 16], [12, 17], [9.25, 16]];
    add('html5', 'The 5 lifts off the shield and stamps back down onto it', 'web, markup, shield, frontend, hypertext, page, code, logo',
      badge(poly([[3.5, 2.5], [20.5, 2.5], [19, 18.75], [12, 21], [5, 18.75]], 1), [letter(five, { move: 'five', pivot: [12, 17] })]).map((p, i) => i < 2 ? { move: 'shield', parts: [p] } : p),
      { five: [[0, {}, 'io'], [260, { y: -1.25, s: 1.12 }, 'in'], [420, { y: .5, sy: .88, sx: 1.06 }, 'out'], [580, { y: -.4 }, 'io'], [720, {}], still()],
        shield: [[0, {}], [390, {}, 'out'], [470, { y: .5 }, 'io'], [640, {}], still()] });
  }

  {
    /* corners of the tilted square behind; only the tips past the front tile are drawn, filled, with clear space */
    const K = [0, 1, 2, 3].map(i => { const a = (60 + i * 90) * Math.PI / 180; return [12 + 12.4 * Math.cos(a), 12 + 12.4 * Math.sin(a)]; });
    const tips = gap => (s, bold) => K.map((k, i) => {
      const ax = i % 2 ? 0 : 1, line = 12 + (i === 0 || i === 3 ? 1 : -1) * (7 + gap(bold));
      const cut = q => { const t = (k[ax] - line) / (k[ax] - q[ax]); return [n(k[0] + (q[0] - k[0]) * t), n(k[1] + (q[1] - k[1]) * t)]; };
      return P([cut(K[(i + 3) % 4]), [n(k[0]), n(k[1])], cut(K[(i + 1) % 4])], s ? 0 : .5);
    }).join('');
    const wedges = tips(bold => bold ? 2.25 : 1.75);
    const serif = [[7, 7.25], [10.75, 7.25], [10.75, 8.75], [9.65, 8.75], [9.65, 12.25], [10.75, 12.25], [10.75, 13.75], [7, 13.75], [7, 12.25], [8.1, 12.25], [8.1, 8.75], [7, 8.75]];
    const parts = badge(rect(5, 5, 19, 19, 2), [
      { line: L([7.75, 8], [10, 8]) + L([8.875, 8], [8.875, 13]) + L([7.75, 13], [10, 13]), shape: poly(serif, .2), move: 'i', pivot: [8.875, 13] },
      letter([[13.75, 8], [16, 8], [16, 11.75], [14.75, 13], [13.5, 13]], { move: 'j', pivot: [15, 13] }, 1.6),
      letter([[7.75, 16.25], [11, 16.25]], { move: 'bar' }, 1.5)
    ]).map(p => p.style === 'solid' && p.cuts ? { ...p, solid: rect(5.25, 5.25, 18.75, 18.75, 2) } : p);
    add('intellij-idea', 'The two letters are typed in turn as the cursor bar steps along under them', 'ide, jetbrains, java, editor, kotlin, development, code, logo', [
      { style: 'line', tone: 3, move: 'back', fill: wedges },
      { style: 'solid', tone: 3, move: 'back', solid: tips(() => 1.25) },
      ...parts
    ], {
      i: spr({ y: 1, sy: .75 }, { y: -.4 }, 40, 260),
      bar: [[0, {}, 'io'], [260, {}, 'io'], [380, { x: 5 }], [640, { x: 5 }, 'io'], [800, {}], still()],
      j: spr({ y: 1, sy: .75 }, { y: -.4 }, 380, 260),
      back: spr({ s: .96 }, { s: 1.01 }, 420, 420)
    });
  }

  add('javascript', 'The J swings like a hook and the S springs up after it', 'js, language, script, web, ecmascript, programming, code, logo',
    badge(rect(2, 2, 22, 22, 5.5), [
      letter([[9.75, 10], [9.75, 16.5], [8.25, 18], [7, 18], [5.75, 16.75]], { move: 'j', pivot: [9.75, 10] }),
      letter([[18.25, 10], [13.75, 10], [13.75, 14], [18.25, 14], [18.25, 18], [13.75, 18]], { tone: 3, move: 's', pivot: [16, 19] })
    ]),
    { j: [[0, {}, 'io'], [200, { r: 13 }, 'io'], [400, { r: -9 }, 'io'], [560, { r: 3 }, 'io'], [700, {}], still()],
      s: spr({ sy: .7, sx: 1.08 }, { sy: 1.1, y: -.6 }, 300, 500) });

  {
    /* a floppy three-horned hat: a, b, c move the left, middle and right tips */
    const cap = (a = 0, b = 0, c = 0) => `M6.75 17C7 14 6 11.5 ${4 + a} 11.5C${5 + a} 7.5 9 8 10.5 11.5C10.5 9 ${11 + b} 6.5 ${12 + b} 5C${13 + b} 6.5 13.5 9 13.5 11.5C15 8 ${19 + c} 7.5 ${20 + c} 11.5C18 11.5 17 14 17.25 17Z`;
    const bell = (x, y, move) => ({ tone: 2, move, fill: C(x, y, 1.75) });
    add('jest', 'The bells on the jester cap swing in turn', 'testing, test runner, jester, unit tests, javascript, hat, bells, logo', [
      { line: cap(), body: cap(), solid: cap(), move: 'cap' },
      { line: L([6.25, 20.5], [17.75, 20.5]), solid: rect(5.5, 18.75, 18.5, 21.75, .75), tone: 2 },
      bell(3.75, 12.5, 'a'), bell(12, 3.75, 'b'), bell(20.25, 12.5, 'c')
    ], {
      cap: morph([[150, cap(1.5, 0, 0)], [300, cap(-.75, -1.75, 0)], [450, cap(0, 1.75, -1.5)], [600, cap(0, -.75, .75)], [710, cap(0, 0, -.5)]]),
      a: [[0, {}, 'io'], [150, { x: 1.5 }, 'io'], [300, { x: -.75 }, 'io'], [450, {}, 'io'], [600, {}, 'io'], [710, {}, 'io'], [820, {}], still()],
      b: [[0, {}, 'io'], [150, {}, 'io'], [300, { x: -1.75 }, 'io'], [450, { x: 1.75 }, 'io'], [600, { x: -.75 }, 'io'], [710, {}, 'io'], [820, {}], still()],
      c: [[0, {}, 'io'], [150, {}, 'io'], [300, {}, 'io'], [450, { x: -1.5 }, 'io'], [600, { x: .75 }, 'io'], [710, { x: -.5 }, 'io'], [820, {}], still()]
    });
  }

  {
    const wave = (line, solid, tone, move) => [stroke(line, { tone, move, pivot: [15, 9] }), filled(solid, { tone, move, pivot: [15, 9] })];
    const sweep = t => [[0, {}], ...(t ? [[t, {}, 'io']] : []), [t + 200, { r: 12 }, 'io'], [t + 420, { r: -3 }, 'io'], [t + 560, {}], ...(t + 560 < 900 ? [still()] : [])];
    add('jquery', 'The three waves sweep round one after another', 'javascript, library, dom, waves, swoosh, frontend, script, logo', [
      plate('M3.5 7C2 13.5 6 20.5 13 20.5C16.5 20.5 19.5 19 21 16.5L17.75 10.5C15 10.5 12.75 7.5 13.25 3.5C8 5 3.5 7 3.5 7Z'),
      ...wave('M3.5 7C2 13.5 6 20.5 13 20.5C16.5 20.5 19.5 19 21 16.5', 'M3.25 6.25C1 13 5.5 22 13 22C17 22 20 20 22 16C19 18 16.5 18.25 14 17.75C8 16.5 4.25 12 3.25 6.25Z', 1, 'a'),
      ...wave('M8 5C7 10.5 10.5 15.5 15.5 15.5C17.75 15.5 19.5 14.75 21 13', 'M8 4C5.75 10 9 17 15.5 17C18.25 17 20.5 15.5 22 12.5C20 13.75 18 14 16 13.75C11.5 13 8.75 9 8 4Z', 2, 'b'),
      ...wave('M13.25 3.5C12.75 7.5 15 10.5 17.75 10.5C19 10.5 20 10 21 9.25', 'M13.5 2.25C11.5 6.5 13.75 12 17.75 12C19.5 12 21 11 22 8.75C20.75 9.25 19.5 9.5 18.25 9.25C15.5 8.5 14 6 13.5 2.25Z', 3, 'c')
    ], { a: sweep(0), b: sweep(140), c: sweep(280) });
  }

  {
    const hex = poly([[12, 2.25], [20.5, 7.1], [20.5, 16.9], [12, 21.75], [3.5, 16.9], [3.5, 7.1]], 1.5);
    const link = x => letter([[12 + x * .9, 9.3], [12 + x * 3.2, 14]], { move: 'link', pivot: [12, 7.5] }, 1.5);
    const node = (x, y, r, move) => mark(C(x, y, r), { dot: C(x, y, r), move, pivot: [x, y] });
    const parts = badge(hex, [link(-1), link(1), node(12, 7.5, 1.9, 'root'), node(7.75, 16, 1.75, 'l'), node(16.25, 16, 1.75, 'r')]);
    const grow = (x, y) => [[0, {}, 'io'], [200, { x, y }, 'io'], [520, { x: -x * .15, y: -y * .15 }, 'io'], [700, {}], still()];
    add('jsdom', 'The branches grow out from the root to the two child nodes', 'testing, dom, node tree, headless browser, javascript, hexagon, simulation, logo', parts, {
      root: spr({ s: 1.3 }, { s: .9 }, 0, 400),
      link: [[0, {}, 'io'], [200, { s: .72 }, 'io'], [520, { s: 1.07 }, 'io'], [700, {}], still()],
      l: grow(1.2, -2.4), r: grow(-1.2, -2.4)
    });
  }

  {
    const a = 'M10.25 2.75C5.75 3.5 2.5 7.25 2.5 12C2.5 17 5.5 20.25 9.25 21.25L10.25 19.75C8.25 17.75 7.25 16 7.5 13C7.75 10 8.75 8.25 10.25 7.5Z';
    const b = 'M13.75 21.25C18.25 20.5 21.5 16.75 21.5 12C21.5 7 18.5 3.75 14.75 2.75L13.75 4.25C15.75 6.25 16.75 8 16.5 11C16.25 14 15.25 15.75 13.75 16.5Z';
    add('json', 'The two halves of the ring chase each other round and lock again', 'data, format, braces, serialization, javascript object, config, api, logo', [
      shape(a, { move: 'a' }), shape(b, { tone: 2, move: 'b' })
    ], {
      a: [[0, {}, 'io'], [760, { r: 360 }], [761, {}], still()],
      b: [[0, {}], [35, {}, 'io'], [795, { r: 360 }], [796, {}], still()]
    });
  }

  {
    const dir = k => [Math.sin(k * Math.PI / 4), -Math.cos(k * Math.PI / 4)];
    const pt = (k, r) => dir(k).map(v => n(12 + v * r));
    const moves = {};
    const parts = [plate(C(12, 12, 8))];
    for (let k = 0; k < 8; k++) {
      const ray = [pt(k, 5.25), pt(k, 9.25)], move = 'k' + k, tone = 1 + k % 3;
      parts.push(stroke(open(ray), { tone, move }), filled(band([pt(k, 4.75), pt(k, 10)], 2.75), { tone, move }));
      const [x, y] = dir(k), t = k * 75;
      moves[move] = spr({ x: n(-x * 1.5), y: n(-y * 1.5) }, { x: n(x * .6), y: n(y * .6) }, t, 320);
    }
    add('jwt', 'The spokes pump in and out in turn round the wheel', 'json web token, auth, token, security, login, spokes, wheel, logo', parts, moves);
  }

  add('kibo-ui', 'The lower slab climbs toward the corner and knocks the arrow head', 'components, react, ui kit, shadcn, arrow, design system, blocks, logo', [
    shape(poly([[3, 16.5], [9, 10.5], [13.5, 15], [7.5, 21]], 1), { move: 'slab' }),
    shape(poly([[6.5, 3], [21, 3], [21, 17.5], [16.5, 13], [16.5, 7.5], [11, 7.5]], .75), { tone: 2, move: 'head' })
  ], {
    slab: [[0, {}, 'io'], [240, { x: -.5, y: .5 }, 'in'], [420, { x: 2, y: -2 }, 'out'], [600, { x: -.3, y: .3 }, 'io'], [740, {}], still()],
    head: [[0, {}], [400, {}, 'out'], [500, { x: .7, y: -.7 }, 'io'], [720, {}], still()]
  });

  {
    const up = 'M11.5 13C9 8.5 6.5 5.5 4.75 3.75L3.5 4.75C3.5 9 5 12.5 8 15.25';
    const down = 'M11.5 13C8 11 5.5 11 3.25 12L3 13.5C4 15.5 5.5 16.25 8 15.25';
    const bird = 'M15.5 9.5C13 9.5 10.5 12 8 15.25L3.25 19.75L4.5 21L9.5 19.5C14.5 19.5 18.5 16.5 18.5 12.25C18.5 10.5 17 9.5 15.5 9.5Z';
    const eye = C(15.5, 12.5, 1);
    add('latex', 'The hummingbird beats its wing', 'typesetting, tex, document, paper, bird, science, writing, logo', [
      { move: 'bob', parts: [
        { line: bird, body: bird, solid: bird, cuts: [{ d: eye }] },
        { style: 'line', tone: 2, fill: eye },
        filled(eye, { tone: 2, tones: ['duotone', 'tritone'] }),
        stroke(up, { tone: 2, move: 'wing' }),
        filled(up + 'L11.5 13Z', { tone: 2, move: 'wingf' }),
        { line: L([18.25, 11.25], [21.75, 10]), solid: L([18, 11.25], [22, 10]), width: 1.75, tone: 2 }
      ] }
    ], {
      wing: morph([[130, down], [260, up], [390, down], [520, up], [650, down]]),
      wingf: morph([[130, down + 'L11.5 13Z'], [260, up + 'L11.5 13Z'], [390, down + 'L11.5 13Z'], [520, up + 'L11.5 13Z'], [650, down + 'L11.5 13Z']]),
      bob: [[0, {}, 'io'], [130, { y: -1 }, 'io'], [260, {}, 'io'], [390, { y: -1 }, 'io'], [520, {}, 'io'], [650, { y: -.7 }, 'io'], [820, {}], still()]
    });
  }

  add('magic-ui', 'The M leans like a brush stroke and springs upright', 'components, animation, react, ui kit, brush, landing page, disc, logo',
    badge(C(12, 12, 10), [letter([[7, 15.5], [9.5, 8.5], [11.75, 13.5], [15, 8.5], [15.5, 14], [17, 15.25]], { move: 'm', pivot: [12, 15.5] }, 1.9)]),
    { m: [[0, {}, 'io'], [220, { k: -15, sy: .85 }, 'io'], [430, { k: 9, sy: 1.08 }, 'io'], [600, { k: -3 }, 'io'], [760, {}], still()] });

  {
    const arrow = poly([[15.75, 8.25], [18, 8.25], [18, 11.75], [20, 11.75], [16.9, 15.75], [13.75, 11.75], [15.75, 11.75]], .25);
    add('markdown', 'The M is pressed like a key and the arrow drops beside it', 'markup, text, readme, document, writing, format, md, logo',
      badge(rect(2, 4.5, 22, 19.5, 2.5), [
        letter([[5.5, 15.75], [5.5, 8.75], [8.25, 11.75], [11, 8.75], [11, 15.75]], { move: 'm', pivot: [8.25, 15.75] }),
        { line: s => L([16.9, 8.5], [16.9, 14.75]) + P([[14.75, 12.5], [16.9, 15], [19, 12.5]], R(s, .5), false), shape: arrow, move: 'drop' }
      ]),
      { m: spr({ y: .8, sy: .85 }, { y: -.4 }, 0, 380),
        drop: [[0, {}], [220, {}, 'io'], [430, { y: -1.75 }, 'in'], [560, { y: 1.25 }, 'out'], [680, { y: -.4 }, 'io'], [800, {}], still()] });
  }

  {
    const a = [[3, 14.25], [3, 6], [9.75, 10], [16.5, 6], [16.5, 14], [9.75, 18]], b = [[21, 10.75], [21, 15.75], [15.5, 19.25]];
    add('material-ui', 'The folded ribbons slide apart and click back together, left then right', 'mui, react, components, google design, ui kit, ribbon, frontend, logo', [
      { move: 'a', parts: [plate(poly(a, 1)), stroke(open(a, .75)), filled(band(a, 3))] },
      { move: 'b', parts: [stroke(open(b, .75), { tone: 2 }), filled(band(b, 3), { tone: 2 })] }
    ], {
      a: spr({ x: -1, y: -1 }, { x: .8 }, 0, 560),
      b: spr({ x: .8, y: 1.25 }, { x: -.7 }, 180, 560)
    });
  }

  {
    /* the two fins; ty is the height of the fin tips */
    const left = (ty = 4) => `M12 9.5C11 6.5 8 ${ty - .5} 2.5 ${ty}C2.5 ${ty + 5} 5.5 11.5 8 13C9.5 14 9.5 16 9.5 20.75H12`;
    const right = (ty = 4) => `M12 9.5C13 6.5 16 ${ty - .5} 21.5 ${ty}C21.5 ${ty + 5} 18.5 11.5 16 13C14.5 14 14.5 16 14.5 20.75H12`;
    const full = (ty = 4) => `M12 9.5C13 6.5 16 ${ty - .5} 21.5 ${ty}C21.5 ${ty + 5} 18.5 11.5 16 13C14.5 14 14.5 16 14.5 20.75H9.5C9.5 16 9.5 14 8 13C5.5 11.5 2.5 ${ty + 5} 2.5 ${ty}C8 ${ty - .5} 11 6.5 12 9.5Z`;
    const flap = f => morph([[220, f(7.5)], [430, f(2.75)], [600, f(5.75)]]);
    add('mermaid', 'The two tail fins sweep down and up', 'diagrams, charts, flowchart, markdown, tail, documentation, graphs, logo', [
      plate(full()), 
      stroke(left(), { move: 'l' }), stroke(right(), { tone: 2, move: 'r' }),
      filled(full(), { tones: ['normal'], move: 'f' }),
      filled(left() + 'Z', { tones: ['duotone', 'tritone'], move: 'sl' }),
      filled(right() + 'Z', { tones: ['duotone', 'tritone'], tone: 2, move: 'sr' })
    ], { l: flap(left), r: flap(right), f: flap(full), sl: flap(t => left(t) + 'Z'), sr: flap(t => right(t) + 'Z') });
  }

  {
    const a = 'M6 18.5C2 13.5 3 4.5 13 3.5C13.5 8 10.5 14.5 6 18.5Z', b = 'M6 18.5C10 11.5 14.5 10 21 10C20.5 18.5 12.5 22.5 6 18.5Z';
    add('mintlify', 'The two leaves fold shut and unfold from the stem corner', 'documentation, docs, leaf, api reference, developer, writing, knowledge base, logo', [
      shape(a, { tone: 2, move: 'a', pivot: [6, 18.5] }), shape(b, { move: 'b', pivot: [6, 18.5] })
    ], {
      a: spr({ r: 14 }, { r: -4 }, 0, 700),
      b: spr({ r: -9 }, { r: 4 }, 80, 700)
    });
  }

  {
    const half = (k, tone, move) => {
      const X = v => 12 + k * v;
      return [
        stroke(`M12 2.5C${X(1)} 5 ${X(6)} 7.5 ${X(6)} 12.5C${X(6)} 16 ${X(3.5)} 18.5 12 19.25`, { tone, move, pivot: [12, 19.25] }),
        plate(`M12 2.5C${X(1)} 5 ${X(6)} 7.5 ${X(6)} 12.5C${X(6)} 16 ${X(3.5)} 18.5 12 19.25Z`),
        filled(`M${X(.75)} 3.5C${X(2.25)} 6 ${X(6)} 8 ${X(6)} 12.5C${X(6)} 16 ${X(3.75)} 18.5 ${X(.75)} 19.25Z`, { tone, move, pivot: [12, 19.25] })
      ];
    };
    add('mongodb', 'The leaf opens from its centre vein and closes', 'database, nosql, leaf, documents, data store, mongo, backend, logo', [
      ...half(-1, 1, 'l'), ...half(1, 2, 'r'),
      { line: L([12, 8.5], [12, 21.75]), solid: L([12, 18], [12, 22]), width: 1.5, tone: 2 }
    ], { l: spr({ x: -1.5, r: -9 }, { x: .2 }, 0, 700), r: spr({ x: 1.5, r: 9 }, { x: -.2 }, 0, 700) });
  }

  {
    const slide = (a, b, t, len) => spr({ x: a }, { x: b }, t, len);
    const bar = (x, tone, move) => [stroke(L([x, 17], [x + 4.75, 7]), { tone, move }), filled(band([[x - .25, 17.5], [x + 5, 6.5]], 3.25), { tone, move })];
    add('motion', 'The slanted bars dash forward and the dot shoots ahead', 'animation, framer, react, bars, speed, transitions, library, logo', [
      plate(poly([[3.5, 17], [8.25, 7], [15.75, 7], [11, 17]], 1)),
      ...bar(3.5, 1, 'a'), ...bar(10.5, 2, 'b'),
      { tone: 3, move: 'dot', fill: C(19.75, 8.75, 1.9) }
    ], { a: slide(-1, 1.5, 0, 500), b: slide(-1, 1.5, 100, 500), dot: slide(-1.25, 1.6, 220, 560) });
  }

  {
    /* a side view, leaping to the upper left; the tail (from the stalk on) swings about [17.5, 12] by a degrees */
    const dolphin = (a = 0) => {
      const c = Math.cos(a * Math.PI / 180), d = Math.sin(a * Math.PI / 180);
      const T = (x, y) => `${n(17.5 + (x - 17.5) * c - (y - 12) * d)} ${n(12 + (x - 17.5) * d + (y - 12) * c)}`;
      return 'M2.75 8.25L5.25 6.75C6.5 4.5 9.5 3.25 12.75 4.25C14.25 3 16 2.5 17.75 2.75L18.75 3.5C17.25 4.25 16.75 5.25 17 6.75' +
        `C19.25 9 20 12 ${T(19, 15.5)}C${T(19.75, 16)} ${T(20.5, 15.75)} ${T(21, 14.75)}L${T(21.5, 15.5)}C${T(21.75, 17.5)} ${T(20.25, 19)} ${T(18.25, 18.5)}` +
        `C${T(18, 20.25)} ${T(16.5, 21.5)} ${T(14.5, 21.25)}L${T(14.25, 20.25)}C${T(15.5, 19.75)} ${T(16.5, 18.75)} ${T(16.75, 17)}` +
        'C17 14.25 16 12.5 14.25 11.5C13 10.75 12 10.5 11 10.75C11 12.75 9.75 14.75 7.5 15.5L6.75 14.5C7.75 13 8 11.5 7.5 10.25C6.5 10 5.75 9.5 5.25 9L2.75 9.5Z';
    };
    const eye = C(8.5, 7, 1.1);
    const kick = f => morph([[240, f(18)], [460, f(-8)], [640, f(9)]]);
    add('mysql', 'The dolphin leaps as its body bends and its tail fluke kicks', 'database, sql, dolphin, relational, data store, tables, backend, logo', [
      { move: 'leap', parts: [
        { style: 'line', line: dolphin(), body: dolphin(), move: 'tail' },
        filled(dolphin() + eye, { move: 'fill' }),
        { style: 'line', tone: 2, fill: eye },
        filled(eye, { tone: 2, tones: ['duotone', 'tritone'] })
      ] }
    ], {
      tail: kick(t => dolphin(t)),
      fill: kick(t => dolphin(t) + eye),
      leap: [[0, {}, 'io'], [180, { y: .4, r: 2 }, 'io'], [430, { y: -.4, r: -2 }, 'io'], [660, { y: .2, r: 1 }, 'io'], [800, {}], still()]
    });
  }

  {
    const stem = [[15.5, 8], [15.5, 13]];
    add('nextjs', 'The right stem of the N slides down to the diagonal and springs back', 'react, framework, vercel, frontend, server rendering, web app, disc, logo',
      badge(C(12, 12, 10), [
        letter([[8.5, 16.25], [8.5, 8.25], [16.5, 18.5]]),
        letter(stem, { tone: 3, move: 'stem', pivot: [15.5, 8] })
      ]),
      { stem: [[0, {}, 'io'], [200, { y: -.8 }, 'in'], [400, { y: 2 }, 'out'], [560, { y: -.6 }, 'io'], [720, {}], still()] });
  }

  add('nodejs', 'The two letters drop into the hexagon one after the other', 'javascript, runtime, server, backend, hexagon, node, js, logo',
    badge(poly([[12, 2], [20.75, 7], [20.75, 17], [12, 22], [3.25, 17], [3.25, 7]], 1.5), [
      letter([[9.5, 8.5], [9.5, 14.25], [8.25, 15.5], [7, 14.75]], { move: 'j', pivot: [9, 15.5] }, 1.75),
      letter([[17, 8.5], [13.5, 8.5], [13.5, 12], [17, 12], [17, 15.5], [13.5, 15.5]], { tone: 3, move: 's', pivot: [15.25, 15.5] }, 1.75)
    ]),
    { j: spr({ y: -1.75 }, { y: .7, sy: .9 }, 0, 500), s: spr({ y: -1.75 }, { y: .7, sy: .9 }, 260, 500) });

  add('npm', 'The n hops out of the box and slots back in', 'package manager, node, registry, packages, javascript, box, install, logo',
    badge(rect(2, 2, 22, 22, 5.5), [
      mark(poly([[6, 6.5], [18, 6.5], [18, 17.5], [15, 17.5], [15, 10], [12, 10], [12, 17.5], [6, 17.5]], .5), { move: 'n', pivot: [12, 17.5] })
    ]),
    { n: [[0, {}, 'io'], [150, { sy: .85 }, 'io'], [360, { y: -1.75, s: 1.08 }, 'in'], [540, { y: .9, sy: .9 }, 'out'], [670, { y: -.4 }, 'io'], [800, {}], still()] });

  {
    const eyeless = (move, pts) => shape(poly(pts, .75), { move, pivot: [12, 11] });
    const bowl = 'M3.25 11A8.75 8.75 0 0 1 9.5 2.6V8.55A3.5 3.5 0 0 0 8.5 11Z';
    const side = 'M13 2.3A8.75 8.75 0 0 1 13 19.7V14.35A3.5 3.5 0 0 0 13 7.65Z';
    add('passport-js', 'The three pieces of the P swing apart and join', 'authentication, login, node, middleware, oauth, sign in, identity, logo', [
      eyeless('s', [[3.25, 14.5], [8.5, 14.5], [8.5, 20], [3.25, 20]]),
      shape(bowl, { tone: 2, move: 'b', pivot: [8, 8] }),
      shape(side, { move: 'r', pivot: [12, 11] })
    ], {
      s: spr({ y: .7, r: -6 }, { y: -.6 }, 0, 600),
      b: spr({ x: -1, r: -7 }, { x: .4, y: .3 }, 110, 600),
      r: spr({ x: 1, r: 8 }, { x: -.5 }, 220, 600)
    });
  }

  {
    const moves = {}, cells = [[0, 2], [1, 2], [2, 2], [1, 1], [2, 1], [0, 0], [1, 0], [2, 0]];
    add('pnpm', 'The tiles slot in one after another from the bottom row', 'package manager, node, packages, tiles, blocks, install, monorepo, logo',
      /* the stroke adds to the tile, so bold draws a smaller path: the gaps stay clear in every weight */
      [plate(rect(2, 2, 22, 22, 2)), ...cells.map(([i, j], k) => {
        const x = 4.5 + i * 7.5, y = 4.5 + j * 7.5, move = 't' + k;
        const sq = h => rect(x - h, y - h, x + h, y + h, .75);
        const d = (s, bold) => sq(bold ? 1.75 : 2.25)(s);
        const low = j === 2 || (i === 1 && j === 1), t = k * 60;
        moves[move] = spr({ s: .4, y: -.8 }, { s: 1.1 }, t, 380);
        return { move, pivot: [x, y], parts: [
          { line: d, solid: sq(2.75), tone: low ? 2 : 1 },
          ...(low ? [{ style: 'line', tone: 2, fill: d }] : [])
        ] };
      })], moves);
  }

  {
    const tri = poly([[12, 3.1], [19.71, 16.45], [4.29, 16.45]], .5);
    /* the cut: an outer triangle and an inner one wound the other way */
    const slot = s => poly([[12, 3.5], [19.36, 16.25], [4.64, 16.25]], .25)(s) + poly([[12, 6.75], [7.45, 14.62], [16.55, 14.62]], .25)(s);
    const sq = (s, bold) => bold ? box(10.75, 10.75, 13.25, 13.25, R(s, .5)) : box(10, 10, 14, 14, R(s, .5));
    const core = rect(10.25, 10.25, 13.75, 13.75, .25);
    add('postcss', 'The triangle and the square turn inside the circle one after the other', 'css, styles, processor, plugins, shapes, build tool, frontend, logo', [
      { style: 'line', line: C(12, 12, 9.75), body: C(12, 12, 9.75) },
      stroke(tri, { tone: 2, move: 'tri' }),
      stroke(sq, { tone: 3, move: 'sq' }),
      { style: 'solid', solid: C(12, 12, 10.25), cuts: [{ d: slot, move: 'tri' }, { d: core, move: 'sq' }] },
      filled(slot, { tone: 2, tones: ['duotone', 'tritone'], move: 'tri' }),
      filled(core, { tone: 3, tones: ['duotone', 'tritone'], move: 'sq' })
    ], {
      tri: [[0, {}, 'io'], [600, { r: 120 }], [601, {}], still()],
      sq: [[0, {}], [250, {}, 'io'], [820, { r: -90 }], [821, {}], still()]
    });
  }

  {
    const head = (trunk = 'L18 18C18 19.25 19.25 19.75 20.75 18.75L21.75 19.75C20.25 22 14.5 23 14 18.5') =>
      `M9.5 4.5C12 2.5 17 2.5 19 4.5C21.5 7 21.5 11.5 18.25 14.5${trunk}L13.75 14.5C11.75 14 10.5 12.5 10.5 10.5C10.25 8 9.5 6 9.5 4.5Z`;
    const curl = 'L18 17C18 18.25 19.25 18 20.25 15.75L21.75 16.25C21.75 20.5 15.5 22.75 14 18.5';
    const ear = 'M9.5 4.5C6 2.5 2.5 4.5 2.5 9C2.5 13.5 4.5 17 7.5 17C9.5 17 10.5 15.5 10.5 13.5V10.5C10.25 8 9.5 6 9.5 4.5Z';
    const eye = C(15, 9, 1.2);
    const curls = f => morph([[300, f(curl)], [500, f(curl)]]);
    add('postgresql', 'The elephant curls its trunk up and flaps its ear', 'database, sql, postgres, elephant, relational, data store, backend, logo', [
      shape(ear, { tone: 2, move: 'ear', pivot: [10.5, 10] }),
      { style: 'line', line: head(), body: head(), move: 'trunk' },
      filled(head() + eye, { move: 'fill' }),
      { style: 'line', tone: 2, fill: eye },
      filled(eye, { tone: 2, tones: ['duotone', 'tritone'] })
    ], {
      trunk: curls(t => head(t)),
      fill: curls(t => head(t) + eye),
      ear: [[0, {}, 'io'], [180, { sx: .72 }, 'io'], [340, { sx: 1.08 }, 'io'], [500, { sx: .78 }, 'io'], [660, { sx: 1.03 }, 'io'], [800, {}], still()]
    });
  }

  {
    const nib = poly([[12.5, 9], [15, 11.5], [10.25, 16.25], [6, 18], [7.75, 13.75]], .75);
    const go = t => [[0, {}], ...(t ? [[t, {}, 'io']] : []), [t + 200, { x: -.6, y: .6 }, 'in'], [t + 380, { x: 1, y: -1 }, 'out'], [t + 620, {}, 'io'], ...(t + 620 < 900 ? [still()] : [])];
    add('postman', 'The rocket pen sets off up the disc and comes back', 'api, testing, http, requests, rest client, rocket, developer, logo',
      badge(C(12, 12, 10), [
        mark(nib, { move: 'nib' }),
        mark(C(16.25, 7.75, 2), { dot: C(16.25, 7.75, 2), tone: 3, move: 'head' })
      ]),
      { nib: go(0), head: go(80) });
  }
}
