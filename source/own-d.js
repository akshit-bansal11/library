/* Original general icons: controls, editing, files, layout, media, nature, shopping, status and time. */
{
  const add = (name, keys, ...parts) => icon({ name, src: 'own', keys, parts: parts.flat() });
  const r = (s, k) => s ? 0 : k;
  const rect = (x, y, X, Y, k = 0) => s => box(x, y, X, Y, r(s, k));
  const poly = (pts, k = 0) => s => P(pts, r(s, k));
  const join = (...g) => (s, b) => g.map(d => typeof d === 'function' ? d(s, b) : d).join('');
  /* outlined shape with its own solid */
  const shape = (line, solid, more = {}) => ({ line, body: line, solid, ...more });
  /* open stroke, a thick bar in solid */
  const st = (d, more = {}) => ({ line: d, solid: d, width: 3, ...more });
  /* full-strength fill of a knocked-out detail in solid duo */
  const duo = (solid, more = {}) => ({ solid, tone: 2, tones: ['duotone'], ...more });
  /* soft halo behind a straight stroke, so that duo differs */
  const halo = (x, y, X, Y, w = 4.6) => {
    const len = Math.hypot(X - x, Y - y), px = n((y - Y) / len * w / 2), py = n((X - x) / len * w / 2);
    return `M${n(x + px)} ${n(y + py)}L${n(X + px)} ${n(Y + py)}L${n(X - px)} ${n(Y - py)}L${n(x - px)} ${n(y - py)}Z`;
  };
  /* small dot: outlined in thin and line, filled in bold so that it does not melt */
  const dot = (x, y, k, more = {}) => [
    { line: (s, b) => b ? '' : C(x, y, k), fill: (s, b) => b ? C(x, y, k + 1) : '', body: C(x, y, more.tone === 2 ? k + 1.75 : k), ...more, style: 'line' },
    { solid: C(x, y, k + .75), ...more, style: 'solid' }
  ];
  const at = (a, k, x = 12, y = 12) => [n(x + k * Math.cos(a * Math.PI / 180)), n(y + k * Math.sin(a * Math.PI / 180))];

  /* controls */
  {
    const eye = (x, y) => shape(rect(x, y, x + 6.5, y + 6.5, 1.5), join(rect(x - .75, y - .75, x + 7.25, y + 7.25, 2), rect(x + 1.9, y + 1.9, x + 4.6, y + 4.6, .5)));
    const bit = (x, y, X, Y) => ({ fill: rect(x, y, X, Y, .5), solid: rect(x, y, X, Y, .5), tone: 2 });
    add('qr-code', 'qr, code, scan, barcode, link, square, camera',
      eye(3.25, 3.25), eye(14.25, 3.25), eye(3.25, 14.25),
      bit(13.25, 13.25, 16.75, 16.75), bit(17.75, 17.75, 21.25, 21.25), bit(18.75, 13.25, 21.25, 15.75), bit(13.25, 18.75, 15.75, 21.25));
  }
  {
    const gear = (R, k) => s => P([0, 60, 120, 180, 240, 300].flatMap(a => [at(a - 19, k), at(a - 12, R), at(a + 12, R), at(a + 19, k)]), r(s, .9));
    add('settings', 'settings, gear, cog, preferences, options, configure, system',
      shape(join(gear(9.75, 7.25), C(12, 12, 3)), join(gear(10.5, 8), C(12, 12, 3))),
      duo(C(12, 12, 1.75)));
  }
  {
    const row = (y, x) => [
      st(`M3 ${y}H${x - 2.25}M${x + 2.25} ${y}H21`, { width: 2.5, body: halo(3, y, 21, y, 3.8) }),
      shape(C(x, y, 2.25), C(x, y, 3), { tone: 2 })
    ];
    add('sliders', 'sliders, adjust, controls, levels, mixer, tune, settings',
      row(5.25, 15), row(12, 8), row(18.75, 13.5));
  }
  add('gauge', 'gauge, speed, meter, dial, performance, dashboard, needle',
    { line: 'M4 18.1A9.25 9.25 0 1 1 20 18.1', body: 'M4 18.1A9.25 9.25 0 1 1 20 18.1Z', solid: 'M4 18.1A9.25 9.25 0 1 1 20 18.1', width: 3 },
    st('M12 13.5L16.25 9.25', { tone: 2, width: 2.75 }),
    { fill: C(12, 13.5, 1.75), solid: C(12, 13.5, 2.5), tone: 2 });
  add('search', 'search, find, magnifier, lens, look, query, zoom',
    shape(C(10.25, 10.25, 7), C(10.25, 10.25, 8) + C(10.25, 10.25, 5.25)),
    st('M15.25 15.25L20.75 20.75', { width: 3.5, body: halo(15.25, 15.25, 20.75, 20.75) }),
    st('M7 10.25A3.25 3.25 0 0 1 10.25 7', { tone: 2, width: 2 }));
  add('filter', 'filter, funnel, sort, refine, narrow, sieve, results',
    shape(rect(3, 3.25, 21, 6.75, 1.5), rect(2.25, 2.5, 21.75, 7.5, 2), { tone: 2 }),
    shape(poly([[4.75, 9.5], [19.25, 9.5], [14, 15], [14, 19], [10, 21], [10, 15]], 1), poly([[3.25, 8.75], [20.75, 8.75], [15, 15], [15, 19.75], [9, 22.25], [9, 15]], 1)));
  add('menu', 'menu, hamburger, navigation, drawer, list, lines, open',
    st('M3.5 5.5H20.5', { tone: 2, body: halo(3.5, 5.5, 20.5, 5.5) }),
    st('M3.5 12H20.5', { body: halo(3.5, 12, 20.5, 12) }),
    st('M3.5 18.5H14.5', { body: halo(3.5, 18.5, 14.5, 18.5) }));
  add('more', 'more, dots, ellipsis, overflow, options, actions, menu',
    dot(4.75, 12, 1.75), dot(12, 12, 1.75, { tone: 2 }), dot(19.25, 12, 1.75));

  /* drawing and editing */
  add('eraser', 'eraser, rubber, erase, remove, delete, clear, drawing',
    shape(poly([[14, 3.5], [20.5, 10], [14.5, 16], [8, 9.5]], 1), poly([[14, 2.5], [21.5, 10], [15, 16.5], [7.5, 9]], 1)),
    shape(poly([[8, 9.5], [14.5, 16], [11, 19.5], [8, 19.5], [3, 14.5]], 1), poly([[7, 10], [14, 17], [11, 20.5], [7.5, 20.5], [2, 15]], 1), { tone: 2 }),
    st('M11 19.75H21', { width: 2.5 }));
  add('arrow', 'arrow, line, pointer, draw, connector, shape, direction',
    st('M7 17L19 5', { body: 'M12 5H19V12Z' }),
    st('M11.5 5H19V12.5', { body: 'M11.5 5H19V12.5Z' }),
    shape(C(5.25, 18.75, 2.25), C(5.25, 18.75, 3), { tone: 2 }));
  add('rectangle', 'rectangle, shape, draw, square, frame, box, handles',
    { line: s => s ? 'M7 6.5H19.5V15.25M17 17.5H4.5V8.75' : 'M7 6.5H17Q19.5 6.5 19.5 9V15.25M17 17.5H7Q4.5 17.5 4.5 15V8.75', body: rect(4.5, 6.5, 19.5, 17.5, 2.5) },
    { solid: poly([[8.25, 5], [21, 5], [21, 13.75], [15.75, 13.75], [15.75, 19], [3, 19], [3, 10.25], [8.25, 10.25]], .75) },
    shape(rect(2.25, 4.25, 6.75, 8.75, .75), rect(2, 4, 7, 9, .75), { tone: 2 }),
    shape(rect(17.25, 15.25, 21.75, 19.75, .75), rect(17, 15, 22, 20, .75), { tone: 2 }));
  add('undo', 'undo, back, revert, reverse, return, previous, step',
    st('M4 8.25H14.5A5.5 5.5 0 0 1 14.5 19.25H9', { body: 'M4 8.25H14.5A5.5 5.5 0 0 1 14.5 19.25H9Z' }),
    st('M7.5 4.75L4 8.25L7.5 11.75', { tone: 2 }));
  {
    const turn = (name, keys, fx) => {
      const X = x => fx ? n(24 - x) : x, f = fx ? 0 : 1;
      add(name, keys,
        st(`M${X(4.25)} 13A7.75 7.75 0 0 1 ${X(19.75)} 13`.replace('0 0 1', `0 0 ${f}`), { width: 2.75, body: `M${X(4.25)} 13A7.75 7.75 0 0 ${f} ${X(19.75)} 13Z` }),
        st(`M${X(17.25)} 10.5L${X(19.75)} 13L${X(22.25)} 10.5`, { width: 2.75 }),
        shape(poly([[12, 11.5], [16.5, 16], [12, 20.5], [7.5, 16]], 1), poly([[12, 10.5], [17.5, 16], [12, 21.5], [6.5, 16]], 1), { tone: 2 }));
    };
    turn('rotate-ccw', 'rotate, counterclockwise, turn, left, spin, angle, transform', true);
    turn('rotate-cw', 'rotate, clockwise, turn, right, spin, angle, transform', false);
  }
  {
    const flip = (name, keys, v) => {
      const pt = ([x, y]) => v ? [y, x] : [x, y];
      const tri = (pts, k) => poly(pts.map(pt), k);
      add(name, keys,
        shape(tri([[8.75, 5.5], [8.75, 18.5], [2.75, 18.5]], 1), tri([[9.5, 3.5], [9.5, 19.25], [2, 19.25]], 1), { tone: 2 }),
        shape(tri([[15.25, 5.5], [15.25, 18.5], [21.25, 18.5]], 1), tri([[14.5, 3.5], [14.5, 19.25], [22, 19.25]], 1)),
        st(v ? 'M3 12H6M10.5 12H13.5M18 12H21' : 'M12 3V6M12 10.5V13.5M12 18V21', { width: 2 }));
    };
    flip('flip-horizontal', 'flip, horizontal, mirror, reflect, axis, transform, sideways', false);
    flip('flip-vertical', 'flip, vertical, mirror, reflect, axis, transform, upside', true);
  }

  /* files */
  add('download', 'download, save, arrow, down, get, receive, import',
    st('M12 2.75V13.5', { body: halo(12, 2.75, 12, 13.5) }),
    st('M7 8.5L12 13.5L17 8.5', { body: 'M7 8.5H17L12 13.5Z' }),
    shape(rect(3.25, 17, 20.75, 21.25, 1.5), rect(2.5, 16.25, 21.5, 22, 2), { tone: 2 }));
  add('trash', 'trash, bin, delete, remove, rubbish, discard, waste',
    st('M3.75 6H20.25M9 6V3H15V6', { tone: 2, width: 2.5 }),
    shape(poly([[5.75, 9.5], [18.25, 9.5], [17, 21.25], [7, 21.25]], 2), join(poly([[4.75, 8.75], [19.25, 8.75], [17.75, 22], [6.25, 22]], 2), rect(10.75, 11.75, 13.25, 18.75, 1))),
    { line: 'M12 13V17.5' },
    duo(rect(10.75, 11.75, 13.25, 18.75, 1)));
  {
    const page = (k, x, y, X, Y) => poly([[x, y, k], [14.25, y, 0], [X, y + 5 + (X - 19.25), 0], [X, Y, k], [x, Y, k]], k);
    const note = join(C(9.75, 16.25, 2.25), poly([[12, 9.25], [16.25, 10.75], [16.25, 13.25], [13.75, 12.25], [13.75, 16.25], [12, 16.25]]));
    add('file-music', 'file, music, audio, song, sound, note, document',
      shape(page(3, 4.75, 2.75, 19.25, 21.25), join(page(3, 4, 2, 20, 22), note)),
      { line: join(C(9.75, 16.25, 2), s => 'M11.75 16.25V9.75L15.5 11.25'), tone: 2 },
      duo(note));
  }

  /* layout and windows */
  {
    const p = [5, 12, 19];
    add('apps', 'apps, launcher, dots, grid, menu, all, applications',
      p.flatMap((y, j) => p.map((x, i) => dot(x, y, 1.75, i === j ? { tone: 2 } : {}))).flat());
  }
  {
    const cell = (x, y, X, Y, more) => shape(rect(x, y, X, Y, 1.5), rect(x - .75, y - .75, X + .75, Y + .75, 2), more);
    add('grid', 'grid, tiles, squares, layout, gallery, view, four',
      cell(3.25, 3.25, 10.25, 10.25), cell(13.75, 3.25, 20.75, 10.25), cell(3.25, 13.75, 10.25, 20.75),
      cell(13.75, 13.75, 20.75, 20.75, { tone: 2 }));
    add('rows', 'rows, list, layout, horizontal, lines, view, stack',
      cell(3.25, 3.25, 20.75, 7.75), cell(3.25, 9.75, 20.75, 14.25, { tone: 2 }), cell(3.25, 16.25, 20.75, 20.75));
    add('columns', 'columns, layout, vertical, split, view, board, stack',
      cell(3.25, 3.25, 7.75, 20.75), cell(9.75, 3.25, 14.25, 20.75, { tone: 2 }), cell(16.25, 3.25, 20.75, 20.75));
  }
  add('table', 'table, spreadsheet, cells, data, header, columns, sheet',
    shape(rect(2.75, 4.75, 21.25, 19.25, 3), join(rect(2, 4, 22, 20, 3), rect(4.5, 11, 8.25, 17.5, .75), rect(10.75, 11, 19.5, 17.5, .75))),
    { line: 'M2.75 9.75H21.25M9.5 9.75V19.25', body: rect(2.75, 4.75, 21.25, 9.75, 1.5) },
    duo(rect(2, 4, 22, 9.75, 1.5)));

  /* media and sound */
  {
    const cradle = st('M5.5 11.25A6.5 6.5 0 0 0 18.5 11.25', { width: 2.5 });
    const foot = st('M12 17.75V21M8 21H16', { width: 2.5 });
    add('microphone', 'microphone, mic, record, voice, audio, speak, sound, podcast',
      shape(s => s ? 'M8.75 2.75H15.25V14.25H8.75Z' : 'M8.75 6A3.25 3.25 0 0 1 15.25 6V11A3.25 3.25 0 0 1 8.75 11Z',
        s => s ? 'M8 2H16V15H8Z' : 'M8 6A4 4 0 0 1 16 6V11A4 4 0 0 1 8 11Z', { tone: 2 }),
      cradle, foot);
    add('mic-off', 'microphone, mic, off, mute, silent, voice, disabled',
      { line: 'M8.9 5.1A3.25 3.25 0 0 1 15.25 6V10.5', body: 'M8.9 5.1A3.25 3.25 0 0 1 15.25 6V11Z', solid: 'M8.25 4.75A4 4 0 0 1 16 6V12Z' },
      { line: 'M8.75 10.25V11A3.25 3.25 0 0 0 13 14.1', body: 'M8.75 10.25V11A3.25 3.25 0 0 0 13 14.1Z', solid: 'M8 9.75L14 14.75A4 4 0 0 1 8 11Z' },
      st('M5.5 11.25A6.5 6.5 0 0 0 15.25 16.9M18.5 11.25A6.5 6.5 0 0 1 18 13.75', { width: 2.5 }), foot,
      st('M3.5 3.5L20.5 20.5', { tone: 2, width: 2.25 }));
  }
  {
    const text = [[6.25, 12, 12.5], [16, 12, 17.75], [6.25, 15.75, 8], [11.5, 15.75, 17.75]];
    const holes = text.map(([x, y, X]) => rect(x - .5, y - 1.1, X + .5, y + 1.1, 1));
    add('captions', 'captions, subtitles, closed, text, video, transcript, accessibility',
      shape(rect(2.75, 4.75, 21.25, 19.25, 3), join(rect(2, 4, 22, 20, 3), ...holes)),
      { line: text.map(([x, y, X]) => `M${x} ${y}H${X}`).join(''), tone: 2 },
      duo(join(...holes)));
  }
  add('fast-forward', 'fast, forward, skip, ahead, media, play, speed',
    shape(poly([[2.75, 5.75], [10.25, 12], [2.75, 18.25]], 1), poly([[2, 4.25], [11.5, 12], [2, 19.75]], 1)),
    shape(poly([[13.25, 5.75], [21, 12], [13.25, 18.25]], 1), poly([[12.5, 4.25], [22.25, 12], [12.5, 19.75]], 1), { tone: 2 }));

  /* nature */
  {
    const out = 'M12 3.5C13.25 7.25 19.25 9 19.25 14.5C19.25 18.5 16 21.5 12 21.5C8 21.5 4.75 18.5 4.75 14.5C4.75 11.75 6 9.75 7.75 8.5C7.75 10.5 8.75 11.75 10 12C9.25 8.25 10.25 5.5 12 3.5Z';
    const core = 'M12 12.75C13 14.25 14.75 15 14.75 16.5C14.75 18 13.5 19 12 19C10.5 19 9.25 18 9.25 16.5C9.25 15 11 14.25 12 12.75Z';
    add('flame', 'flame, fire, burn, hot, heat, trending, streak',
      shape(out, out + core), { line: core, tone: 2 }, duo(core));
  }
  {
    const body = 'M12 8C10 6.25 3.75 6.25 3.75 13C3.75 17.25 6.75 21.25 9.25 21.25C10.5 21.25 11 20.5 12 20.5C13 20.5 13.5 21.25 14.75 21.25C17.25 21.25 20.25 17.25 20.25 13C20.25 6.25 14 6.25 12 8Z';
    const leaf = 'M11.5 5.75C11 3.25 8.5 2 6.25 2.75C6.75 5 9 6.25 11.5 5.75Z';
    add('apple', 'apple, fruit, food, fresh, healthy, orchard, snack',
      shape(body, body), st('M12 8Q12 4.25 14.5 2.5', { width: 2.25 }), shape(leaf, leaf, { tone: 2 }));
  }
  {
    const coil = 'M13.25 11a1.25 1.25 0 0 1 2.5 0a2.75 2.75 0 0 1 -5.5 0';
    add('snail', 'snail, slow, shell, animal, speed, crawl, patient',
      { line: C(14.5, 11, 6.25), body: C(14.5, 11, 6.25), solid: C(14.5, 11, 7) + C(14.25, 11, 3.75) + C(14.25, 11, 1.5) },
      { line: coil, tone: 2 }, duo(C(14.25, 11, 3.75) + C(14.25, 11, 1.5)),
      st('M21.5 20.25H7Q4.5 20.25 4.5 17.75V10M4.5 10L2.75 6M4.5 10L7 6', { width: 2.5 }));
  }
  {
    const dome = 'M3.25 15.5C3.25 10 6.5 6 10.5 6C14.5 6 17.75 10 17.75 15.5Z';
    const plate = poly([[7, 15.5], [8.75, 10.5], [12.25, 10.5], [14, 15.5]]);
    const head = 'M17.75 11.5C18.25 9.5 19.25 8.75 20.5 8.75C21.75 8.75 22.25 9.75 22.25 11C22.25 12.75 20.75 13.5 19.75 15.5H17.75';
    add('turtle', 'turtle, tortoise, slow, shell, animal, reptile, steady',
      shape(dome, join(dome, plate)), { line: plate, tone: 2 }, duo(plate),
      shape(head, head + 'Z'),
      st('M6.5 15.5V19.25M15 15.5V19.25M3.5 15.5L2 17', { width: 2.75 }));
  }

  /* shopping and delivery */
  add('gift', 'gift, present, box, ribbon, bow, birthday, reward',
    { line: rect(4.25, 11, 19.75, 21.25, 1.5), body: rect(4.25, 11, 19.75, 21.25, 1.5), solid: join(rect(3.5, 12.25, 10.75, 22, 1), rect(13.25, 12.25, 20.5, 22, 1)) },
    { line: rect(3, 7, 21, 11, 1), body: rect(3, 7, 21, 11, 1), solid: join(rect(2.25, 6.5, 10.75, 11, 1), rect(13.25, 6.5, 21.75, 11, 1)) },
    { line: 'M12 7V21.25' }, duo(rect(10.75, 6.5, 13.25, 22)),
    st('M12 7C10.5 2.5 6.5 2.25 6.75 4.75C7 6.5 9.5 7 12 7C14.5 7 17 6.5 17.25 4.75C17.5 2.25 13.5 2.5 12 7', { tone: 2, width: 2 }));
  {
    const tape = poly([[9.5, 4.75], [14.5, 4.75], [14.5, 11.25], [12, 9.75], [9.5, 11.25]]);
    add('package', 'package, parcel, delivery, shipping, closed, order, mail',
      shape(rect(3.25, 4.75, 20.75, 20.25, 2), join(rect(2.5, 4, 21.5, 21, 2.5), tape, rect(5.5, 15.75, 11.5, 18, 1))),
      { line: tape, tone: 2 }, { line: 'M6.5 16.75H10.5' }, duo(tape));
  }
  {
    const parcel = (x, y, more) => [
      shape(rect(x, y, x + 8, y + 8, 1.5), join(rect(x - .6, y - .6, x + 8.6, y + 8.6, 2), rect(x + 2.9, y - .6, x + 5.1, y + 3.5)), more),
      { line: `M${x + 4} ${y}V${y + 3}`, tone: 2 }, duo(rect(x + 2.9, y - .6, x + 5.1, y + 3.5))
    ];
    add('boxes', 'boxes, parcels, packages, stock, inventory, warehouse, shipments',
      parcel(8, 2.75, { tone: 2 }), parcel(2.75, 13.25), parcel(13.25, 13.25));
  }
  {
    const side = (x, w) => rect(x, 9.5, x + w, 14.5, .6);
    add('container', 'container, cargo, shipping, freight, port, storage, logistics',
      shape(rect(2.5, 6, 21.5, 18, 1.5), join(rect(1.75, 5.25, 22.25, 18.75, 2), side(5.5, 2), side(11, 2), side(16.5, 2))),
      { line: 'M6.5 9.5V14.5M12 9.5V14.5M17.5 9.5V14.5', tone: 2 },
      duo(join(side(5.5, 2), side(11, 2), side(16.5, 2))));
  }
  add('box', 'box, open, carton, empty, cardboard, unpack, storage',
    shape(rect(5, 11, 19, 20.75, 1.5), rect(4.5, 12, 19.5, 21.5, 2)),
    shape(poly([[5, 11], [2.5, 5.5], [9.5, 5.5], [12, 11]], .75), poly([[4.5, 10.75], [1.75, 4.75], [9.75, 4.75], [12, 10.75]], .75), { tone: 2 }),
    shape(poly([[12, 11], [14.5, 5.5], [21.5, 5.5], [19, 11]], .75), poly([[12, 10.75], [14.25, 4.75], [22.25, 4.75], [19.5, 10.75]], .75), { tone: 2 }));

  /* status */
  add('check', 'check, tick, done, yes, confirm, success, correct',
    st('M9.25 17.5L20 6.75', { width: 3.25, body: halo(9.25, 17.5, 20, 6.75) }),
    st('M4 12.25L9.25 17.5', { tone: 2, width: 3.25, body: halo(4, 12.25, 9.25, 17.5) }));
  add('close', 'close, cross, cancel, dismiss, remove, exit, no',
    st('M7 7L17 17', { width: 3.25, body: halo(7, 7, 17, 17) }),
    st('M17 7L7 17', { tone: 2, width: 3.25, body: halo(17, 7, 7, 17) }));
  {
    const mark = join(C(12, 7.5, 1.6), poly([[9.75, 10.25], [13.25, 10.25], [13.25, 15.75], [14.5, 15.75], [14.5, 18], [9.5, 18], [9.5, 15.75], [10.75, 15.75], [10.75, 12.5], [9.75, 12.5]]));
    add('info', 'info, information, about, help, details, notice, circle',
      shape(C(12, 12, 9.25), join(C(12, 12, 10), mark)),
      { line: 'M10.5 11H12V16.75M10 16.75H14', tone: 2 }, { fill: C(12, 7.5, 1.35), tone: 2 }, duo(mark));
  }

  /* tools and objects */
  add('gem', 'gem, diamond, jewel, crystal, precious, premium, value',
    shape(poly([[7.25, 4], [16.75, 4], [20.5, 9], [3.5, 9]], .75), poly([[6.75, 3.25], [17.25, 3.25], [21.5, 9], [2.5, 9]], .75), { tone: 2 }),
    shape(poly([[3.5, 9], [20.5, 9], [12, 19.75]], .75), poly([[2.75, 10.5], [21.25, 10.5], [12, 21.25]], .75)),
    { line: 'M8.5 9L12 18L15.5 9' });

  /* weather and time */
  {
    const ray = i => { const [x, y] = at(i * 45, 7), [X, Y] = at(i * 45, i % 2 ? 8.75 : 10); return `M${x} ${y}L${X} ${Y}`; };
    add('sun', 'sun, light, day, bright, weather, sunny, theme',
      shape(C(12, 12, 4), C(12, 12, 4.75), { tone: 2 }),
      st([0, 1, 2, 3, 4, 5, 6, 7].map(ray).join(''), { width: 2.25, body: C(12, 12, 8) + C(12, 12, 6) }));
  }
  {
    const moon = 'M11 4.5A8 8 0 1 0 19.25 14.5A6.75 6.75 0 0 1 11 4.5Z';
    const star = poly([[17.5, 3.5], [18.75, 6], [21.25, 7], [18.75, 8.25], [17.5, 10.75], [16.25, 8.25], [13.75, 7], [16.25, 6]], .4);
    add('moon', 'moon, night, crescent, dark, sleep, theme, star',
      shape(moon, moon), { line: star, fill: star, solid: star, tone: 2 });
  }
  add('wind', 'wind, air, breeze, gust, weather, blow, windy',
    st('M3 10.25H13A3 3 0 1 0 10 7.25', { tone: 2, width: 3, body: C(13, 7.25, 3) }),
    st('M3 13.75H18A3 3 0 1 1 15 16.75', { width: 3, body: C(18, 16.75, 3) }),
    st('M3 17.5H9', { width: 3 }));
  {
    const hands = poly([[10.75, 6], [13.25, 6], [13.25, 11.25], [17, 13.25], [15.75, 15.5], [10.75, 12.75]], .5);
    add('clock', 'clock, time, hour, watch, schedule, minutes, dial',
      shape(C(12, 12, 9.25), join(C(12, 12, 10), hands)),
      { line: 'M12 6.75V12L16 14.25', tone: 2 }, duo(hands));
  }
  {
    const hand = poly([[10.75, 8.75], [13.25, 8.75], [13.25, 12.75], [15.75, 10.25], [17.25, 12], [12, 16.75], [10.75, 15.5]], .5);
    add('timer', 'timer, stopwatch, countdown, time, duration, speed, measure',
      shape(C(12, 13.75, 7.75), join(C(12, 13.75, 8.5), hand)),
      st('M9.5 2.5H14.5M12 2.5V5.75M18 7.75L19.75 6', { width: 2.25 }),
      { line: 'M12 9.5V13.75L15.25 11', tone: 2 }, duo(hand));
  }
  add('history', 'history, past, recent, back, time, log, restore',
    st('M6 6A8.5 8.5 0 1 1 3.5 12', { width: 2.75, body: C(12, 12, 8.5) }),
    st('M6 2.25V6H9.75', { width: 2.75 }),
    st('M12 7.5V12L15.25 14', { tone: 2, width: 2.5 }));
  {
    const tick = poly([[7.25, 15], [9, 13.25], [11, 15.25], [15, 11.25], [16.75, 13], [11, 18.75]], .4);
    const low = join(rect(2.5, 10.75, 21.5, 21.5, 2), tick);
    add('calendar-check', 'calendar, check, date, booked, confirmed, event, done',
      { line: rect(3.25, 5, 20.75, 20.75, 3), body: rect(3.25, 5, 20.75, 20.75, 3), solid: low },
      { line: 'M3.25 9.75H20.75', solid: rect(2.5, 4.25, 21.5, 9.25, 1.5), tone: 2 },
      st('M8 2.75V6.5M16 2.75V6.5', { width: 2.5 }),
      { line: 'M8.5 14.75L11 17.25L15.75 12.5', tone: 2 }, duo(tick));
  }
}
