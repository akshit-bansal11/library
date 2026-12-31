/* Files: pages, folders, boxes, saving. Times are ms of a 500 ms act. */
{
  const R = (s, r) => s ? 0 : r;
  const g = (v, s, b) => typeof v === 'function' ? v(s, b) : v;
  const join = (...f) => (s, b) => f.map(v => g(v, s, b)).join('');
  const poly = (pts, r = 1) => s => P(pts, R(s, r));
  const open = (pts, r = 1) => s => P(pts, R(s, r), false);
  const rect = (x, y, X, Y, r = .6) => s => box(x, y, X, Y, R(s, r));
  /* outline of a polyline made w wide (mitred joins), for cut-outs */
  const fat = (pts, w = 1.7) => s => {
    const h = w / 2, side = k => pts.map((p, i) => {
      const nrm = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l * k, (b[0] - a[0]) / l * k]; };
      const u = i ? nrm(pts[i - 1], p) : nrm(p, pts[1]), v = i < pts.length - 1 ? nrm(p, pts[i + 1]) : u;
      const m = h / (1 + u[0] * v[0] + u[1] * v[1]);
      return [n(p[0] + (u[0] + v[0]) * m), n(p[1] + (u[1] + v[1]) * m)];
    });
    return P([...side(1), ...side(-1).reverse()], R(s, w / 3));
  };
  /* an open stroke in every style; w is its solid width */
  const ink = (d, more = {}, w = 2.5) => ({ tone: 2, line: d, solid: d, width: w, ...more });
  /* actor hidden at both ends */
  const hid = (...keys) => [[0, { o: 0 }], ...keys, [500, { o: 0 }]];

  /* The page of file and docs. A detail: line (stroke), mass (filled in the line styles), hole (cut out of solid), move, pivot. */
  const sheet = poly([[5, 2.5], [14, 2.5], [19.5, 8], [19.5, 21.5], [5, 21.5]], 2);
  const flap = poly([[14, 2.5], [19.5, 8], [14, 8]], 1);
  const gap = 'M12.5 2.5H14V8H19.5V9.5H12.5Z';
  const page = (details, extra = [], cuts = [], fold = undefined) => [
    { line: sheet, body: sheet, solid: sheet, cuts: [{ d: gap }, ...details.filter(d => d.hole).map(d => ({ d: d.hole, move: d.move, pivot: d.pivot })), ...cuts] },
    { tone: 2, move: fold, pivot: [14, 8], line: open([[14, 2.5], [14, 8], [19.5, 8]], 1.5), solid: flap },
    ...details.flatMap(({ line, mass, hole, move, pivot }) => [
      ...(line ? [{ tone: 2, style: 'line', move, pivot, line }] : []),
      ...(mass ? [{ tone: 2, style: 'line', move, pivot, fill: mass }] : []),
      ...(hole ? [{ tone: 3, tones: ['duotone', 'tritone'], style: 'solid', move, pivot, solid: hole }] : [])
    ]),
    ...extra
  ];
  /* moves are written on a 500 ms beat and stretched to the act; two or more steps get the longer one */
  const LONG = ['archive', 'clipboard', 'file-archive', 'file-sketch', 'file-edit', 'file-pen', 'file-click', 'file-type', 'file-spreadsheet', 'file-audio', 'scroll-text', 'document-preview', 'folder-open', 'trash-full', 'save', 'cloud-plus'];
  const add = (name, does, src, keys, parts, moves) => {
    const act = LONG.includes(name) ? 1000 : 750;
    icon({ name, does, src, keys, parts, act, moves: Object.fromEntries(Object.entries(moves).map(([m, k]) => [m, k.map(([t, v, e]) => [Math.round(t * act / 500), v, e])])) });
  };

  {
    const front = poly([[4, 6.5], [11.5, 6.5], [16, 11], [16, 21.5], [4, 21.5]], 1.75);
    const fl = poly([[11.5, 6.5], [16, 11], [11.5, 11]], .75);
    const back = open([[8, 6.5], [8, 2.5], [15.5, 2.5], [20, 7], [20, 17.5], [16, 17.5]], 1.75);
    const band = poly([[8, 2.5], [15.5, 2.5], [20, 7], [20, 17.5], [17.5, 17.5], [17.5, 10.25], [12.25, 5], [8, 5]], .75);
    add('files', 'The two sheets slide apart, back up and front down, then close', 'Lucide files, redrawn', 'documents, pages, copies, multiple, attachments, batch, stack, papers', [
      { move: 'back', parts: [
        { solidTone: 2, line: back, solid: band, body: poly([[8, 2.5], [15.5, 2.5], [20, 7], [20, 17.5], [8, 17.5]], 1.75) },
        /* the hidden part of the back sheet, seen while the two are apart */
        { extra: true, move: 'edge', line: L([12.5, 17.5], [16, 17.5]) },
        { extra: true, solidTone: 2, move: 'edge', solid: poly([[13.25, 6.25], [17.5, 10.25], [17.5, 17.5], [13.25, 17.5]], .5) }
      ] },
      { move: 'front', parts: [
        { line: front, body: front, solid: front, cuts: [{ d: 'M10 6.5H11.5V11H16V12.5H10Z' }] },
        { tone: 3, line: open([[11.5, 6.5], [11.5, 11], [16, 11]], 1), solid: fl }
      ] }
    ], { back: [[0, {}, 'io'], [170, { x: 2, y: -.5 }], [290, { x: 2, y: -.5 }, 'io'], [410, { x: -.5, y: .25 }, 'io'], [500, {}]],
         front: [[0, {}, 'io'], [170, { x: -2, y: .5 }], [290, { x: -2, y: .5 }, 'io'], [410, { x: .5, y: -.25 }, 'io'], [500, {}]],
         edge: hid([50, { o: 0 }], [130, { o: 1 }], [310, { o: 1 }], [380, { o: 0 }]) });
  }

  {
    const pts = [[8.25, 15], [11, 17.75], [16, 12.25]];
    add('keep-pages', 'The tick draws itself on the page and the corner gives a small nod', 'Lucide file-check, redrawn', 'keep pages, choose pages, selected, extract, approved, document, pdf, checked',
      page([
        { line: open(pts), move: 'tick' },
        { hole: fat(pts, 2), move: 'grow', pivot: [8.25, 15] }
      ], [], [], 'corner'),
      { tick: [[0, {}, 'io'], [100, { d: 0 }], [140, { d: 0 }, 'io'], [360, {}], [500, {}]],
        grow: [[0, {}, 'io'], [100, { s: 0 }], [140, { s: 0 }, 'out'], [360, { s: 1.08 }, 'io'], [420, {}], [500, {}]],
        corner: [[0, {}], [330, {}, 'io'], [390, { s: .8 }, 'io'], [450, { s: 1.06 }, 'io'], [490, {}], [500, {}]] });
  }

  add('file-down', 'The arrow drops down the page and lands on its foot', 'Lucide file-down, redrawn', 'download, export, receive, get, save, document, arrow, incoming',
    page([
      { line: join(L([12.25, 10.5], [12.25, 16]), open([[9.25, 13], [12.25, 16], [15.25, 13]])), hole: poly([[11.25, 10], [13.25, 10], [13.25, 13], [15.75, 13], [12.25, 16.75], [8.75, 13], [11.25, 13]], .5), move: 'arrow' },
      { line: L([9, 19], [15.5, 19]), hole: rect(9, 18.2, 15.5, 19.8, .8), move: 'foot' }
    ]),
    { arrow: [[0, {}, 'io'], [130, { y: -3 }, 'in'], [280, { y: 1.5 }, 'out'], [350, { y: -.9 }, 'io'], [430, { y: .3 }, 'io'], [500, {}]],
      foot: [[0, {}], [270, {}, 'out'], [320, { y: .9, sx: 1.2 }, 'io'], [400, { y: -.3, sx: .95 }, 'io'], [470, {}], [500, {}]] });

  add('file-image', 'A small hill grows on the page and the sun comes up behind it', 'Lucide file-image, redrawn', 'picture, photo, png, jpg, graphic, artwork, media, landscape',
    page([
      { mass: C(9.25, 11.5, 1.6), hole: C(9.25, 11.5, 1.6), move: 'sun' },
      { line: poly([[8, 18.5], [11.5, 14.5], [13.5, 16.5], [14.5, 15.5], [16.5, 18.5]], .6), hole: poly([[7, 19.5], [11.5, 13.75], [13.5, 16.25], [14.75, 14.75], [17.75, 19.5]], .6), move: 'hill', pivot: [12.25, 19.5] }
    ]),
    { hill: [[0, {}, 'io'], [130, { sy: .4 }], [190, { sy: .4 }, 'out'], [300, { sy: 1.2 }, 'io'], [390, { sy: .94 }, 'io'], [460, {}], [500, {}]],
      sun: [[0, {}, 'io'], [150, { x: 2, y: 5.5, s: .6 }], [230, { x: 2, y: 5.5, s: .6 }, 'out'], [390, { y: -1 }, 'io'], [500, {}]] });

  add('file-video', 'The play mark on the page presses in and springs out', 'Lucide file-video, redrawn', 'movie, film, clip, mp4, media, footage, recording, play',
    page([
      { line: poly([[10, 11.5], [15.5, 15], [10, 18.5]]), mass: poly([[10, 11.5], [15.5, 15], [10, 18.5]]), hole: poly([[9.25, 10.5], [16.5, 15], [9.25, 19.5]]), move: 'play', pivot: [12, 15] }
    ]),
    { play: [[0, {}, 'io'], [130, { s: .55 }], [190, { s: .55 }, 'out'], [300, { s: 1.3 }, 'io'], [380, { s: .9 }, 'io'], [450, {}], [500, {}]] });

  {
    const bars = [[8.5, 13, 16.5], [12.25, 10.5, 19.5], [16, 13.5, 16]];
    const beat = a => [[0, {}, 'io'], [110, { sy: a[0] }, 'io'], [230, { sy: a[1] }, 'io'], [350, { sy: a[2] }, 'io'], [460, {}], [500, {}]];
    add('file-audio', 'Sound bars on the page rise and fall', 'Lucide file-audio, redrawn', 'sound, mp3, wav, voice, recording, media, waveform, track',
      page(bars.map(([x, y, Y], i) => ({ line: L([x, y], [x, Y]), hole: rect(x - .9, y - .5, x + .9, Y + .5, .9), move: 'b' + i, pivot: [x, 15] }))),
      { b0: beat([1.8, .5, 1.4]), b1: beat([.4, 1.1, .55]), b2: beat([1.5, 2, .5]) });
  }

  {
    const l = [[10, 11.5], [7.75, 14.75], [10, 18]], r = [[14.5, 11.5], [16.75, 14.75], [14.5, 18]];
    const part = k => [[0, {}, 'io'], [110, { x: k }, 'in'], [210, { x: -1.5 * k }, 'out'], [260, { x: -1.5 * k }, 'io'], [330, { x: .5 * k }], [350, {}], [390, { x: -.4 * k }], [440, {}], [500, {}]];
    add('file-code', 'The two brackets on the page part and close, like typed code', 'Lucide file-code, redrawn', 'source, programming, script, html, developer, json, markup, config',
      page([
        { line: open(l), hole: fat(l), move: 'l' },
        { line: open(r), hole: fat(r), move: 'r' }
      ]),
      { l: part(-1), r: part(1) });
  }

  {
    const teeth = [5, 7.5, 10, 12.5].map((y, i) => {
      const x = i % 2 ? 9.25 : 7.5;
      return { line: L([x + .25, y], [x + 1.5, y]), hole: rect(x, y - .8, x + 1.75, y + .8, .5), move: 't' + i };
    });
    const tab = rect(7.75, 15, 10.75, 19, 1.25);
    add('file-archive', 'The zip pulls up the page, opening the teeth, then runs down and closes them', 'Lucide file-archive, redrawn', 'zip, compressed, tar, rar, package, bundle, zipper, backup',
      page([...teeth, { line: tab, hole: tab, move: 'pull' }]).map(p => /^t[1-3]$/.test(p.move) ? { move: 'h' + p.move[1], parts: [p] } : p),
      { ...Object.fromEntries(teeth.map((_, i) => ['t' + i, [[0, {}], [40 + (3 - i) * 40, {}, 'out'], [100 + (3 - i) * 40, { x: i % 2 ? .75 : -.75 }], [260 + i * 40, { x: i % 2 ? .75 : -.75 }, 'io'], [330 + i * 40, {}], [500, {}]]])),
        ...Object.fromEntries([[1, 150, 350], [2, 100, 360], [3, 50, 390]].map(([i, a, b]) => ['h' + i, [[0, {}], [a - 20, {}], [a, { o: 0 }], [b, { o: 0 }], [b + 20, {}], [500, {}]]])),
        pull: [[0, {}, 'io'], [220, { y: -8.5 }], [260, { y: -8.5 }, 'io'], [430, { y: 1.2 }, 'io'], [500, {}]] });
  }

  add('file-type', 'The letter T is struck onto the page like a typewriter key, bar first, then stem', 'Lucide file-type, redrawn', 'font, text, typography, letter, format, ttf, typeface, writing',
    page([
      { line: L([9, 11.5], [15.5, 11.5]), hole: rect(8.5, 10.6, 16, 12.4, .4), move: 'bar', pivot: [8.75, 11.5] },
      { line: L([12.25, 11.5], [12.25, 18.5]), hole: rect(11.35, 12.4, 13.15, 19, .4), move: 'stem', pivot: [12.25, 12] }
    ]),
    { bar: [[0, {}, 'io'], [100, { y: -2.5 }, 'in'], [180, { y: .8, sx: 1.12 }, 'out'], [260, {}], [500, {}]],
      stem: [[0, {}, 'io'], [170, { y: -1.5, sy: .6 }, 'in'], [300, { sy: 1.12 }, 'io'], [390, { sy: .96 }, 'io'], [460, {}], [500, {}]] });

  {
    const cells = [11, 14.75, 18.5].flatMap(y => [9.5, 14.75].map(x => [x, y]));
    add('file-spreadsheet', 'The cells pop one after another, row by row', 'Lucide file-spreadsheet, redrawn', 'sheet, excel, table, csv, data, numbers, rows, columns',
      page(cells.map(([x, y], i) => {
        const cell = rect(x - 1.75, y - 1, x + 1.75, y + 1, .5);
        return { mass: cell, hole: cell, move: 'c' + i, pivot: [x, y] };
      })),
      Object.fromEntries(cells.map((_, i) => ['c' + i, [[0, {}], [i * 50 + 1, {}, 'io'], [i * 50 + 70, { s: .45 }, 'out'], [i * 50 + 140, { s: 1.3 }, 'io'], [i * 50 + 220, {}], [500, {}]]])));
  }

  {
    const pen = poly([[9, 16.75], [9.75, 13.75], [14.25, 9.25], [16.75, 11.75], [12.25, 16.25]], .6);
    add('file-pen', 'The pen dips to the line, writes it longer and lifts off', 'Lucide file-pen, redrawn', 'write, sign, author, draft, compose, document, note, fill in',
      page([
        { line: L([8.5, 19], [16, 19]), hole: rect(8.5, 18.2, 16, 19.9, .8), move: 'ink', pivot: [8.5, 19] },
        { line: pen, hole: pen, move: 'pen' }
      ]),
      { pen: [[0, {}, 'io'], [90, { x: -2.25, y: 1.75 }], [150, { x: -1.5, y: 1 }, 'io'], [210, { x: -1, y: 1.75 }, 'io'], [270, { x: -.5, y: 1 }, 'io'], [330, { y: 1.75 }, 'out'], [400, { x: -.75, y: -1.5 }, 'io'], [470, {}], [500, {}]],
        ink: [[0, {}], [90, {}, 'io'], [330, { sx: 1.15 }, 'io'], [450, {}], [500, {}]] });
  }

  {
    const pencil = poly([[13.25, 18.5], [13.75, 16.5], [15.75, 14.25], [17, 15.5], [15.25, 18]], .5);
    const rows = [[10.25, 16], [17.75, 11]];
    add('file-edit', 'The pencil runs along the short line and writes it again', 'own', 'revise, modify, change, rewrite, document, pencil, update, amend',
      page(
        [...rows.map(([y, X], i) => ({ line: L([8.5, y], [X - .25, y]), hole: rect(8, y - .8, X, y + .8, .8), move: i ? 'last' : undefined, pivot: [8, y] })), { line: pencil, hole: pencil, move: 'rub' }]),
      { rub: [[0, {}, 'io'], [90, { x: -4.5, y: -2 }, 'io'], [160, { x: -3, y: -2.25 }, 'io'], [220, { x: -4, y: -2 }, 'io'], [340, { x: -1.75, y: -2 }, 'io'], [450, { x: .25, y: .15 }, 'io'], [500, {}]],
        last: [[0, {}], [80, {}, 'io'], [200, { sx: .4 }, 'io'], [350, { sx: 1.2 }, 'io'], [440, {}], [500, {}]] });
  }

  {
    const arrow = s => P(s ? [[10.75, 12.5], [14.25, 14], [12.75, 14.6], [12.25, 16]] : [[10, 12], [15, 14], [12.75, 14.9], [11.9, 17]], s ? 0 : .5);
    add('file-click', 'The pointer moves onto the page and clicks, and the page corner answers', 'own', 'open, select, choose, pointer, cursor, document, launch, press',
      page(
        [{ line: arrow, mass: arrow, hole: arrow, move: 'ptr', pivot: [10, 12] }],
        [{ extra: true, tone: 2, move: 'ray', line: L([7.75, 12], [8.5, 12]) + L([10, 9.75], [10, 10.25]) + L([8.25, 10.25], [8.75, 10.75]) }],
        [], 'corner'),
      { ptr: [[0, {}, 'io'], [100, { x: 1.5, y: 1.25 }, 'io'], [250, {}, 'in'], [290, { s: .75 }, 'out'], [360, {}], [500, {}]],
        ray: hid([270, { o: 0 }], [290, { o: 1 }], [380, { o: 1 }], [430, { o: 0 }]),
        corner: [[0, {}], [290, {}, 'out'], [360, { s: 1.06 }, 'io'], [420, { s: .9 }, 'io'], [470, {}], [500, {}]] });
  }

  {
    const pencil = poly([[14.25, 18.25], [14.25, 16.5], [15.25, 14], [16.5, 14.5], [15.75, 17.25]], .4);
    const trunk = [[9, 13], [10.5, 13], [10.5, 16], [11.75, 18], [10.5, 18.75], [9.75, 17.4], [9, 18.75], [7.75, 18], [9, 16]];
    const arm = (x, X) => rect(x, 13.9, X, 15.4, .4);
    add('file-sketch', 'The pencil makes short strokes beside the figure while its arm waves once', 'own', 'drawing, doodle, design, illustration, draft, figure, artwork, rough',
      page(
        [
          { line: C(9.75, 11, 1.1), hole: C(9.75, 11, 1.6) },
          { line: L([9.75, 13], [9.75, 16]) + L([8.75, 18], [9.75, 16], [10.75, 18]), hole: poly(trunk, .3) },
          { line: L([8.5, 14.65], [11, 14.65]), hole: join(arm(7.75, 9), arm(10.5, 11.75)), move: 'arm', pivot: [9.75, 14.65] },
          { line: pencil, hole: pencil, move: 'pen' }
        ]),
      { arm: [[0, {}], [90, {}, 'io'], [180, { r: -32 }, 'io'], [280, { r: 24 }, 'io'], [370, { r: -14 }, 'io'], [440, {}], [500, {}]],
        pen: [[0, {}, 'io'], [70, { x: -.5, y: -1.5 }, 'io'], [140, { y: .25 }, 'io'], [210, { x: -.5, y: -1.5 }, 'io'], [280, { y: .25 }, 'io'], [350, { x: -.5, y: -1.5 }, 'io'], [430, { y: .25 }, 'io'], [500, {}]] });
  }

  {
    const back = open([[2.5, 20], [2.5, 4], [9, 4], [11.5, 7], [19, 7], [19, 11]], 1.75);
    const front = poly([[2.5, 20], [5.75, 11], [21, 11], [18, 20]], 1.25);
    const paper = join(open([[7, 14.5], [7, 10.4], [16.5, 10.4], [16.5, 14.5]]), L([9.75, 12.75], [13.75, 12.75]));
    add('folder-open', 'The front flap swings wider, a sheet rises from inside and sinks back', 'Lucide folder-open, redrawn', 'directory, browse, expanded, project, contents, view files, unfolded, group', [
      { line: back, body: poly([[2.5, 4], [9, 4], [11.5, 7], [19, 7], [19, 20], [2.5, 20]], 1.75), style: 'line' },
      { style: 'solid', solid: poly([[2.5, 4], [9, 4], [11.5, 7], [19, 7], [19, 9.5], [5, 9.5], [2.5, 16]], .75) },
      { extra: true, tone: 3, move: 'paper', pivot: [12, 14.5], line: paper, solid: paper, width: 1.75 },
      { solidTone: 2, move: 'front', pivot: [12, 20], line: front, body: front, solid: front }
    ], { front: [[0, {}, 'io'], [130, { sy: .6 }], [370, { sy: .6 }, 'io'], [450, { sy: 1.06 }, 'io'], [500, {}]],
         paper: hid([120, { o: 0, sy: 0 }], [130, { sy: .1 }, 'out'], [230, { sy: 1.05 }, 'io'], [270, {}], [320, {}, 'in'], [370, { sy: 0 }], [380, { o: 0, sy: 0 }]) });
  }

  {
    const lid = rect(2.5, 3.5, 21.5, 8.5, 1.25);
    const bin = poly([[4, 9.5], [20, 9.5], [20, 21], [4, 21]], 1.75);
    const handle = rect(9.5, 12.25, 14.5, 14, .85);
    add('archive', 'The lid lifts, a sheet drops into the box and the lid closes', 'Lucide archive, redrawn', 'store, box, storage, keep, shelve, backup, old, file away', [
      { line: open([[4, 8.5], [4, 20.5], [20, 20.5], [20, 8.5]], 2), body: bin, solid: bin, cuts: [{ d: handle }] },
      { tone: 2, style: 'line', line: L([10, 13], [14, 13]) },
      { tone: 3, tones: ['duotone', 'tritone'], style: 'solid', solid: handle },
      { solidTone: 2, move: 'lid', line: lid, body: lid, solid: lid },
      { extra: true, tone: 3, move: 'drop', fill: rect(8, 4, 16, 8, .5) }
    ], { lid: [[0, {}, 'out'], [100, { y: -1.2 }], [330, { y: -1.2 }, 'in'], [400, {}, 'out'], [440, { y: -.5 }, 'io'], [500, {}]],
         drop: hid([90, { o: 0, y: -2 }], [130, { y: -1.5 }, 'in'], [310, { y: 11, sx: .8 }], [340, { o: 0, y: 12 }]) });
  }

  {
    const board = open([[8.5, 4.5], [5, 4.5], [5, 21.5], [19, 21.5], [19, 4.5], [15.5, 4.5]], 2);
    const solid = poly([[4.5, 4], [7.5, 4, .75], [7.5, 8, .75], [16.5, 8, .75], [16.5, 4, .75], [19.5, 4], [19.5, 22], [4.5, 22]], 2);
    const clip = rect(8.5, 2.5, 15.5, 6.5, 1.25);
    const leaf = rect(8, 10, 16, 18, .75);
    add('clipboard', 'The clip opens, a page slides up under it and the clip bites shut', 'Lucide clipboard, redrawn', 'paste, board, notes, checklist, copy buffer, form, report, tasks', [
      { line: board, body: rect(5, 4.5, 19, 21.5, 2), solid, cuts: [{ extra: true, d: leaf, move: 'leaf' }] },
      { extra: true, tone: 3, style: 'line', move: 'leaf', line: leaf },
      { solidTone: 2, move: 'clip', pivot: [8.5, 2.5], line: clip, body: clip, solid: clip }
    ], { clip: [[0, {}, 'out'], [90, { r: 9 }], [300, { r: 9 }, 'in'], [350, { y: .8 }, 'io'], [430, {}], [500, {}]],
         leaf: hid([80, { o: 0, y: 3 }], [110, { y: 3 }, 'out'], [300, { y: -2 }], [350, { y: -3, sy: .8 }], [390, { o: 0, y: -3, sy: .8 }]) });
  }

  {
    const front = rect(8, 8, 21.5, 21.5, 2.5);
    const back = open([[4.5, 15.5], [2.5, 15.5], [2.5, 2.5], [15.5, 2.5], [15.5, 4.5]], 2);
    add('copy', 'A second sheet slides out from behind the first and settles beside it', 'Lucide copy, redrawn', 'duplicate, clone, replicate, clipboard, two sheets, paste, mirror, again', [
      { solidTone: 2, line: back, body: rect(2.5, 2.5, 15.5, 15.5, 2), solid: poly([[2.5, 2.5], [15.5, 2.5], [15.5, 6], [6, 6], [6, 15.5], [2.5, 15.5]], .75) },
      { move: 'out', line: front, body: front, solid: front }
    ], { out: [[0, {}, 'io'], [130, { x: -5.5, y: -5.5 }], [210, { x: -5.5, y: -5.5 }, 'out'], [390, { x: .25, y: .25 }, 'io'], [460, {}], [500, {}]] });
  }

  {
    const paper = poly([[3, 3], [21, 3], [21, 15], [15, 21], [3, 21]], 2);
    const corner = poly([[15, 15], [21, 15], [15, 21]], .75);
    add('sticky-note', 'The folded corner peels back and presses flat again', 'Lucide sticky-note, redrawn', 'memo, reminder, post it, jot, annotation, pad, comment, label', [
      { line: paper, body: paper, solid: poly([[3, 3], [21, 3], [21, 13.5, .75], [13.5, 13.5, 1], [13.5, 21, .75], [3, 21]], 2) },
      { tone: 2, move: 'peel', pivot: [18, 18], line: open([[21, 15], [15, 15], [15, 21]], 1.25), solid: corner },
      { tone: 3, tones: ['duotone', 'tritone'], style: 'line', move: 'peel', pivot: [18, 18], solid: corner }
    ], { peel: [[0, {}, 'io'], [200, { s: 1.25 }], [270, { s: 1.25 }, 'in'], [360, { s: .8 }, 'out'], [430, { s: 1.08 }, 'io'], [480, {}], [500, {}]] });
  }

  {
    const top = box(3.5, 2.5, 20.5, 6, 1.75), roll = box(3.5, 18, 20.5, 21.5, 1.75);
    const paper = rect(6, 7.5, 18, 16.5, .5);
    const rows = [[9.8, 15.5], [13.6, 13.5]];
    add('scroll-text', 'The paper rolls up with its lines and unrolls again', 'Lucide scroll-text, redrawn', 'script, log, terms, licence, history, manuscript, long text, parchment', [
      { move: 'sheet', pivot: [12, 6], line: L([6, 6], [6, 18]) + L([18, 6], [18, 18]), body: rect(6, 6, 18, 18, 0), solid: paper,
        cuts: rows.map(([y, X]) => ({ d: rect(8.5, y - .8, X, y + .8, .8) })) },
      ...rows.map(([y, X], i) => ({ tone: 2, style: 'line', move: 'sheet', pivot: [12, 6], line: L([9, y], [X - .5, y]) })),
      ...rows.map(([y, X], i) => ({ tone: 3, tones: ['duotone', 'tritone'], style: 'solid', move: 'sheet', pivot: [12, 6], solid: rect(8.5, y - .8, X, y + .8, .8) })),
      { solidTone: 2, line: top, body: top, solid: top },
      { solidTone: 2, move: 'roll', line: roll, body: roll, solid: roll }
    ], { sheet: [[0, {}, 'io'], [150, { sy: .05 }], [190, { sy: .05 }, 'io'], [390, { sy: 1.05 }, 'io'], [470, {}], [500, {}]],
         roll: [[0, {}, 'io'], [150, { y: -11.5 }], [190, { y: -11.5 }, 'io'], [390, { y: .5 }, 'io'], [470, {}], [500, {}]] });
  }

  {
    const leaf = poly([[7, 5.5], [13.5, 5.5], [17, 9], [17, 18.5], [7, 18.5]], 1.25);
    const rows = [[11.5, 14.75], [15, 14.75]];
    add('document-preview', 'The page lifts out of its frame to show its lines, then slides back', 'own', 'peek, look, quick view, reader, inspect, thumbnail, file, glance', [
      ...[[[2.5, 7], [2.5, 2.5], [7, 2.5]], [[17, 2.5], [21.5, 2.5], [21.5, 7]], [[21.5, 17], [21.5, 21.5], [17, 21.5]], [[7, 21.5], [2.5, 21.5], [2.5, 17]]]
        .map(pts => ink(open(pts, 1.5), { tone: 2 }, 2)),
      { move: 'lift', parts: [
        { line: leaf, body: leaf, solid: leaf, cuts: rows.map(([y, X], i) => ({ d: rect(9, y - .8, X, y + .8, .8), move: 'r' + i, pivot: [9, y] })) },
        ...rows.map(([y, X], i) => ({ tone: 2, style: 'line', move: 'r' + i, pivot: [9, y], line: L([9.75, y], [X - .5, y]) })),
        ...rows.map(([y, X], i) => ({ tone: 3, tones: ['duotone', 'tritone'], style: 'solid', move: 'r' + i, pivot: [9, y], solid: rect(9, y - .8, X, y + .8, .8) }))
      ] }
    ], { lift: [[0, {}, 'out'], [140, { y: -1, s: 1.2 }], [380, { y: -1, s: 1.2 }, 'io'], [480, {}], [500, {}]],
         r0: [[0, {}], [80, {}, 'io'], [160, { sx: .4 }, 'io'], [260, { sx: 1.1 }, 'io'], [330, {}], [500, {}]],
         r1: [[0, {}], [150, {}, 'io'], [230, { sx: .4 }, 'io'], [330, { sx: 1.1 }, 'io'], [400, {}], [500, {}]] });
  }

  {
    const tail = poly([[6, 3], [18, 3], [18, 21], [12, 16.5], [6, 21]], 1.5);
    const stitch = rect(9, 6.7, 15, 8.4, .8);
    add('bookmark', 'The ribbon drops down the page and fills from the top', 'Lucide bookmark, redrawn', 'save for later, favourite, marker, reading list, pin, keep, ribbon, remember', [
      { move: 'drop', pivot: [12, 3], parts: [
        { line: tail, body: tail, solid: tail, cuts: [{ d: stitch }] },
        { tone: 2, style: 'line', line: L([9.5, 7.5], [14.5, 7.5]) },
        { tone: 3, tones: ['duotone', 'tritone'], style: 'solid', solid: stitch }
      ] },
      { extra: true, tone: 2, style: 'line', move: 'fill', pivot: [12, 3], fill: tail }
    ], { drop: [[0, {}, 'io'], [130, { sy: .4 }, 'in'], [270, { sy: 1 }, 'io'], [350, { sy: .9 }, 'io'], [430, {}], [500, {}]],
         fill: hid([200, { o: 0, sy: 0 }], [201, { sy: 0 }, 'io'], [340, {}], [380, {}, 'io'], [480, { sy: 0 }], [481, { o: 0, sy: 0 }]) });
  }

  {
    const tray = poly([[3, 14], [3, 21.5], [21, 21.5], [21, 14], [17.5, 14], [17.5, 18], [6.5, 18], [6.5, 14]], 1.25);
    const arrow = poly([[10, 15], [10, 9.5], [6.5, 9.5], [12, 2.5], [17.5, 9.5], [14, 9.5], [14, 15]], 1);
    add('upload', 'The arrow rises out of the tray and the tray springs back', 'own', 'send, export, publish, share, submit, attach, arrow up, outbox', [
      { move: 'tray', line: open([[4, 15], [4, 20.5], [20, 20.5], [20, 15]], 2.5), body: poly([[4, 15], [20, 15], [20, 20.5], [4, 20.5]], 2.5), solid: tray },
      { tone: 2, move: 'arrow', parts: [
        { tone: 2, style: 'line', line: join(L([12, 15], [12, 3]), open([[7, 8], [12, 3], [17, 8]])) },
        { tone: 2, style: 'solid', solid: arrow }
      ] }
    ], { arrow: [[0, {}, 'io'], [110, { y: 2 }, 'in'], [240, { y: -1.25 }, 'io'], [340, { y: .8 }, 'io'], [430, { y: -.3 }, 'io'], [500, {}]],
         tray: [[0, {}, 'io'], [110, { y: 1.5 }, 'out'], [200, { y: -1 }, 'io'], [290, { y: .5 }, 'io'], [380, {}], [500, {}]] });
  }

  {
    const can = poly([[5.5, 13.5], [18.5, 13.5], [17.25, 21.5], [6.75, 21.5]], 2);
    const slot = x => rect(x - .9, 15.25, x + .9, 19.75, .9);
    const grip = [[9.5, 5.3], [9.5, 2.75], [14, 2.5], [14, 5]];
    const paper = poly([[7.5, 12], [8, 9.25], [10.5, 8], [13.5, 8.75], [14.5, 11], [12.5, 12.25]], .5);
    add('trash-full', 'The lid presses down, the paper gives under it and pushes the lid back up', 'own', 'bin full, garbage, waste, rubbish, deleted items, recycle, clear out, overflow', [
      { line: open([[5, 13.5], [6.5, 21], [17.5, 21], [19, 13.5]], 2), body: can, solid: can, cuts: [{ d: slot(10) }, { d: slot(14) }] },
      { tone: 2, style: 'line', line: L([10, 16], [10, 18.5]) + L([14, 16], [14, 18.5]) },
      { tone: 3, tones: ['duotone', 'tritone'], style: 'solid', solid: join(slot(10), slot(14)) },
      { solidTone: 3, move: 'give', pivot: [11, 12.5], line: paper, body: paper, solid: paper },
      { move: 'lid', parts: [
        { tone: 2, style: 'line', line: L([3.5, 5.75], [20.5, 4.5]) + L(...grip) },
        { tone: 2, style: 'solid', solid: fat([[3.5, 5.75], [20.5, 4.5]], 2) },
        { tone: 2, style: 'solid', solid: open(grip), width: 1.75 }
      ] }
    ], { lid: [[0, {}, 'io'], [90, { y: -.25 }, 'in'], [200, { y: 3.25 }, 'io'], [260, { y: 3.25 }, 'out'], [360, { y: -.5 }, 'io'], [430, { y: .3 }, 'io'], [500, {}]],
         give: [[0, {}], [110, {}, 'io'], [200, { sy: .55, sx: 1.12 }, 'io'], [260, { sy: .55, sx: 1.12 }, 'out'], [360, { sy: 1.12, sx: .95 }, 'io'], [440, {}], [500, {}]] });
  }

  {
    const frame = rect(3, 3, 21, 21, 4);
    const tray = [[6.5, 13.75], [8.75, 13.75], [10, 16.25], [14, 16.25], [15.25, 13.75], [17.5, 13.75]];
    const arrow = poly([[11, 6], [13, 6], [13, 9], [15.5, 9], [12, 13], [8.5, 9], [11, 9]], .5);
    add('save', 'The arrow drops into the tray inside the box and the tray dips', 'own', 'store, keep, download, disk, commit, confirm changes, inbox, write', [
      { line: frame, body: frame, solid: frame, cuts: [{ d: arrow, move: 'arrow' }, { d: fat(tray), move: 'tray' }] },
      { tone: 2, style: 'line', move: 'arrow', line: join(L([12, 6.5], [12, 12.5]), open([[9.25, 9.75], [12, 12.5], [14.75, 9.75]])) },
      { tone: 2, style: 'line', move: 'tray', line: open(tray) },
      { tone: 3, tones: ['duotone', 'tritone'], style: 'solid', move: 'arrow', solid: arrow },
      { tone: 3, tones: ['duotone', 'tritone'], style: 'solid', move: 'tray', solid: fat(tray) }
    ], { arrow: [[0, {}, 'io'], [130, { y: -2.5 }, 'in'], [270, { y: 2 }, 'io'], [350, { y: -.6 }, 'io'], [450, {}], [500, {}]],
         tray: [[0, {}], [240, {}, 'out'], [310, { y: 1.5 }, 'io'], [400, { y: -.4 }, 'io'], [470, {}], [500, {}]] });
  }

  {
    /* two curves along the arc from a to b that stands s off its chord */
    const puff = (a, b, s) => {
      const hx = (b[0] - a[0]) / 2, hy = (b[1] - a[1]) / 2, c = Math.hypot(hx, hy), nx = hy / c, ny = -hx / c, r = (c * c + s * s) / (2 * s);
      const ox = a[0] + hx + nx * (s - r), oy = a[1] + hy + ny * (s - r), from = Math.atan2(a[1] - oy, a[0] - ox);
      const half = ((Math.atan2(b[1] - oy, b[0] - ox) - from + 4 * Math.PI) % (2 * Math.PI)) / 2, k = 4 / 3 * Math.tan(half / 4) * r;
      return [0, 1].map(i => {
        const p = from + i * half, q = p + half;
        return 'C' + [ox + r * Math.cos(p) - k * Math.sin(p), oy + r * Math.sin(p) + k * Math.cos(p), ox + r * Math.cos(q) + k * Math.sin(q), oy + r * Math.sin(q) - k * Math.cos(q), ox + r * Math.cos(q), oy + r * Math.sin(q)].map(n).join(' ');
      }).join('');
    };
    /* sharp has the flat base and square corners of `cloud` */
    const cloud = s => s ? 'M2.5 19L2.5 14.5' + puff([2.5, 14.5], [6.5, 10], 1.15) + puff([6.5, 10], [18, 11.5], 4.46) + puff([18, 11.5], [21.5, 15.25], 1.18) + 'L21.5 19Z'
      : 'M7 20H17A5 5 0 0 0 17.75 10.1A6 6 0 0 0 6.3 10.3A4.9 4.9 0 0 0 7 20Z';
    const plus = poly([[11.1, 11], [12.9, 11], [12.9, 13.1], [15, 13.1], [15, 14.9], [12.9, 14.9], [12.9, 17], [11.1, 17], [11.1, 14.9], [9, 14.9], [9, 13.1], [11.1, 13.1]], .4);
    add('cloud-plus', 'The plus rises inside the cloud, turns a quarter and lands as the cloud swells', 'own', 'upload, add online, new backup, sync, remote storage, create, server, save online', [
      { move: 'puff', pivot: [12, 20], line: cloud, body: cloud, solid: cloud, cuts: [{ d: plus, move: 'plus', pivot: [12, 14] }] },
      { tone: 2, style: 'line', move: 'plus', pivot: [12, 14], line: L([12, 11], [12, 17]) + L([9, 14], [15, 14]) },
      { tone: 3, tones: ['duotone', 'tritone'], style: 'solid', move: 'plus', pivot: [12, 14], solid: plus }
    ], { puff: [[0, {}], [80, {}, 'io'], [230, { sx: 1.04, sy: 1.06 }, 'io'], [420, {}], [500, {}]],
         /* a quarter turn of an even plus looks like rest, so it is reset in the last millisecond */
         plus: [[0, {}, 'io'], [200, { y: -1.5, r: 45 }, 'io'], [340, { y: .5, r: 98 }, 'io'], [430, { r: 90 }], [499, { r: 90 }], [500, {}]] });
  }

  {
    const head = C(10.6, 17.5, 2);
    const stem = poly([[11, 10.25], [16, 11.5], [15.5, 13.25], [12.75, 12.6], [12.75, 15.5], [11, 15.5]], .5);
    add('file-music', 'The note on the page bounces on its stem as a beat plays', 'Lucide file-music, redrawn', 'song, track, audio, score, mp3, playlist, melody, sheet music',
      page(
        [
          { mass: head, hole: head, move: 'note', pivot: [10.6, 19.5] },
          { line: open([[11.85, 17.5], [11.85, 11], [15.5, 12]], .75), hole: stem, move: 'note', pivot: [10.6, 19.5] }
        ],
        [{ extra: true, tone: 2, move: 'beat', line: L([14.5, 15.5], [16.5, 15]) + L([14.5, 18], [16.5, 18.5]) }]),
      { note: [[0, {}, 'out'], [50, { sy: .8, sx: 1.1 }, 'out'], [130, { y: -2, r: 8 }, 'in'], [210, { sy: .85, sx: 1.08 }, 'out'], [300, { y: -1.5, r: -6 }, 'in'], [390, { sy: .9 }, 'io'], [460, {}], [500, {}]],
        beat: hid([200, { o: 0 }], [215, { o: 1 }], [280, { o: 0 }], [385, { o: 0 }], [400, { o: 1 }], [465, { o: 0 }]) });
  }
}
