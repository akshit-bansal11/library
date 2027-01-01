/* Layout, windows, connection and drawing icons. Format: ../README.md. */
{
  const DUO = ['duotone', 'tritone'];
  const R = (s, r) => s ? 0 : r;
  const rc = (x, y, X, Y, r = 2) => s => box(x, y, X, Y, R(s, r));
  const pl = (pts, r = 1, closed = true) => s => P(pts, R(s, r), closed);
  const ln = (...pts) => s => P(pts, R(s, 1), false);
  const dot = (x, y, r) => s => s ? box(x - r, y - r, x + r, y + r) : C(x, y, r);
  const g = (v, s) => typeof v === 'function' ? v(s) : v;
  const both = (...d) => s => d.map(v => g(v, s)).join('');
  /* closed shape: outline and duo body in line styles, filled in solid */
  const shape = (d, more = {}) => ({ line: d, body: d, solid: d, ...more });
  /* open stroke in every style; w is its solid width */
  const ink = (d, more = {}, w = 2.5) => ({ tone: 2, line: d, solid: d, width: w, ...more });
  /* filled block in every style */
  const blk = (d, more = {}) => [{ tone: 2, style: 'line', fill: d, ...more }, { tone: 2, style: 'solid', solid: d, ...more }];
  /* a detail inside a solid shape: a stroke or fill in line styles, a cut in solid, refilled in duo and tri */
  const ins = (line, cut, o = {}, t = 2) => ({
    cut: { d: cut, ...o },
    leaves: [{ tone: t, line, ...o }, { tone: t, tones: DUO, solid: cut, ...o }]
  });
  const framed = (d, list, o = {}) => [shape(d, { cuts: list.map(i => i.cut), ...o }), ...list.flatMap(i => i.leaves)];
  const hbar = (x, X, y, o = {}, t = 2) => ins(L([x, y], [X, y]), rc(x, y - .75, X, y + .75, .75), o, t);
  const vbar = (x, y, Y, o = {}, t = 2) => ins(L([x, y], [x, Y]), rc(x - .75, y, x + .75, Y, .75), o, t);

  const io = 'io', out = 'out', inn = 'in';
  /* rest -> a (at t1) -> overshoot b -> rest */
  const go = (act, a, b, t1 = .4, t2 = .75) => [[0, {}, io], [Math.round(act * t1), a, io], [Math.round(act * t2), b, io], [act, {}]];
  /* shown only in motion */
  const hid = (act, ...keys) => [[0, { o: 0 }], ...keys, [act, { o: 0 }]];
  const add = (name, does, src, keys, parts, moves, act = 800) => icon({ name, does, src, keys, parts, moves, act });

  /* ---- devices ---- */
  {
    const full = rc(5.25, 10.25, 18.75, 18.75, 1), flat = rc(5.25, 14.25, 18.75, 14.75, .25), spot = rc(11.5, 14.25, 12.5, 14.75, .25);
    
  }
  {
    const body = 'M7.25 4H16.75Q18 4 18.6 5.1L22 12V18Q22 20 20 20H4Q2 20 2 18V12L5.4 5.1Q6 4 7.25 4Z';
    const sharp = 'M6 4H18L22 12V20H2V12Z';
    const b = s => s ? sharp : body;
    const split = hbar(3.5, 20.5, 12);
    const leds = [6.5, 10.5].map((x, i) => ({ cut: { d: dot(x, 16, 1.25), move: 'l' + i, pivot: [x, 16] }, leaves: [{ tone: 2 + i, style: 'line', move: 'l' + i, pivot: [x, 16], fill: dot(x, 16, 1.15) }, { tone: 2 + i, tones: DUO, move: 'l' + i, pivot: [x, 16], solid: dot(x, 16, 1.25) }] }));
    const blink = d => [[0, {}], [60 + d, {}, out], [120 + d, { s: .2 }, out], [200 + d, { s: 1.4 }], [280 + d, { s: .2 }, out], [360 + d, { s: 1.4 }, io], [440 + d, {}], [900, {}]];
    
  }

  /* ---- signal: three bars; an unlit bar is a short stub ---- */
  /* keys give sy, a height factor; the bar morphs to that height so its stroke keeps its width */
  
  const still = [[0, {}], [1000, {}]];
  const rise = d => [[0, {}, io], [160, { sy: .25 }], [200 + d, { sy: .25 }, out], [430 + d, { sy: 1.05 }, io], [560 + d, {}], [1000, {}]];

  /* ---- connection ---- */
  
  {
    const wedge = 'M12 12L12 2.5A9.5 9.5 0 0 1 18.7 5.3Z';
    add('radar', 'The sweep turns once round the dish and a blip lights as it passes', 'own', 'scan, sweep, sonar, detect, search, tracking, air traffic, locate', [
      shape(C(12, 12, 9.5), { cuts: [{ d: wedge, move: 'sweep' }, { d: dot(7.5, 15, 1.5), move: 'blip', pivot: [7.5, 15] }] }),
      { tone: 2, tones: DUO, move: 'sweep', solid: wedge },
      { tone: 2, style: 'line', move: 'sweep', line: L([12, 12], [18.7, 5.3]) },
      { tone: 3, tones: DUO, style: 'line', move: 'sweep', fill: wedge },
      { tone: 2, style: 'line', move: 'blip', pivot: [7.5, 15], fill: dot(7.5, 15, 1.5) },
      { tone: 2, tones: DUO, move: 'blip', pivot: [7.5, 15], solid: dot(7.5, 15, 1.5) }
    ], {
      sweep: [[0, {}, io], [999, { r: 360 }], [1100, { r: 360 }]],
      blip: [[0, {}], [580, {}, out], [700, { s: 1.8 }, io], [880, { s: .85 }, io], [1000, {}], [1100, {}]]
    }, 1100);
  }

  /* ---- drawing and editing ---- */
  {
    const handle = 'M9.5 11.5L17 4Q18.6 2.5 20.2 4Q21.6 5.6 20.2 7.2L12.7 14.7Z';
    const tuft = 'M7 14.5C5.2 14.5 4 16 4 17.5C4 19 2 19.5 2.5 20C3.5 21 5 21.5 6.5 21.5C8.6 21.5 10.2 19.8 10.2 17.6C10.2 15.8 8.8 14.5 7 14.5Z';
    const bent = 'M7 14.5C5.2 14.5 3.6 15.6 3 17C2.6 18.3 1.6 17.8 2 18.8C2.8 20.4 3.8 21.2 5.5 21.3C8 21.5 10.2 19.8 10.2 17.6C10.2 15.8 8.8 14.5 7 14.5Z';
    /* the paths are written large and drawn at .8 so the sweep fits without shrinking */
    const sm = d => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, x, y) => n(x * .8 + 1.4) + ' ' + n(y * .8 + .8));
    
  }
  {
    /* a quill: two slits in the vane's edge, a rib that runs on as the shaft; the bent pose has the same commands */
    const vane = 'M20.5 3C12.5 3 7 7 6 13L8.8 13.6L5.8 15.4L5.5 17.5L8 18.5C10.5 18.3 12.5 17.5 14 16.5L12.5 14L17 13.8C19.3 11.5 20.8 8 20.5 3Z';
    const bent = 'M20.3 5.5C13.5 3.5 7 7 6 13L8.8 13.6L5.8 15.4L5.5 17.5L8 18.5C10.5 18.3 12.5 17.5 14 16.5L12.5 14L17 13.8C19.3 12 20.8 9.5 20.3 5.5Z';
    const rib = 'M3 21Q9 11.5 18 6', ribBent = 'M3 21Q9 11.5 18.5 7.5';
    const slot = 'M7.6 15.6Q11 9.8 17.2 6L17.8 7Q12 10.8 9 16.5Z';
    const mark = L([3, 22], [9, 22]);
    const flex = (a, b) => [[0, {}], [160, {}, io], [360, { m: a }, io], [520, {}, io], [660, { m: a }, io], [820, { m: b }, io], [960, {}], [1100, {}]];
    const back = 'M20.3 2.3C12 3 7 7 6 13L8.8 13.6L5.8 15.4L5.5 17.5L8 18.5C10.5 18.3 12.5 17.5 14 16.5L12.5 14L17 13.8C19.1 11.2 20.4 7.5 20.3 2.3Z';
    
  }

  {
    const barrel = pl([[3, 20], [3.8, 17.2], [12.2, 8.8], [15.8, 12.4], [7.4, 20.8]], 1.2);
    const line = L([3, 22], [22, 22]);
    
  }
  {
    const pencil = pl([[3, 7], [7.2, 7.4], [15.2, 15.4], [16, 20], [11.4, 19.2], [3.4, 11.2]], 1.5);
    const star = pl([[17.5, 3], [18.6, 5.9], [21.5, 7], [18.6, 8.1], [17.5, 11], [16.4, 8.1], [13.5, 7], [16.4, 5.9]], .4);
    const m = L([14.8, 22], [19.6, 22]);
    add('pencil-sparkle', 'The pencil makes a short stroke and a sparkle opens at its end', 'own', 'magic pencil, ai writing, enhance, generate, rewrite, smart edit, draw', [
      { move: 'write', parts: [shape(pencil, { cuts: [{ d: pl([[10.6, 15.2], [12.4, 13.4], [13.4, 14.4], [11.6, 16.2]], 0) }] }), ink(L([10.8, 17], [14, 13.8]), { style: 'line' }, 2)] },
      { tone: 2, fill: star, move: 'star', pivot: [17.5, 7] },
      { extra: true, tone: 3, move: 'mark', pivot: [14.8, 22], line: m, solid: m, width: 2 }
    ], {
      write: [[0, {}, io], [180, { x: -1.2, y: 1 }, io], [500, { x: 3.6, y: .5 }, io], [700, {}], [1100, {}]],
      mark: hid(1100, [179, { o: 0, sx: 0 }], [180, { sx: 0 }, io], [500, {}], [760, {}], [900, { o: 0 }]),
      star: [[0, {}, io], [200, { s: .35, r: -45 }], [500, { s: .35, r: -45 }, out], [760, { s: 1.08, r: 180 }], [761, { s: 1.08 }, io], [960, {}], [1100, {}]]
    }, 1100);
  }
  {
    const board = 'M14 3H5Q2.5 3 2.5 5.5V18.5Q2.5 21 5 21H19Q21.5 21 21.5 18.5V10';
    const sh = 'M14 3H2.5V21H21.5V10';
    const sq = 'M6 15C7.5 10 10 10 10 13C10 16 12.5 16 14.5 12';
    const full = pl([[2.5, 3], [13, 3], [13, 11], [21.5, 11], [21.5, 21], [2.5, 21]], 2);
    const pts = [[6, 15], [7, 12.4], [8.6, 11.2], [9.9, 12.2], [10.2, 14.4], [11.3, 15.4], [12.8, 14.6], [14.4, 12.6]];
    const side = k => pts.map((p, i) => {
      const a = pts[Math.max(i - 1, 0)], b = pts[Math.min(i + 1, pts.length - 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]);
      return [n(p[0] - k * (b[1] - a[1]) / l), n(p[1] + k * (b[0] - a[0]) / l)];
    });
    const groove = pl([...side(.9), ...side(-.9).reverse()], .5);
    const nib = pl([[14.5, 9.5], [15, 7], [19.5, 2.5], [21.5, 4.5], [17, 9]], .5);
    const halo = pl([[13, 11], [13.5, 6], [19.5, .5], [23.5, 4.5], [18, 10.5]], 1);
    add('whiteboard', 'The pen writes the squiggle across the board and comes to rest in its corner', 'own', 'board, sketch, brainstorm, teaching, draw, collaborate, meeting, canvas', [
      { style: 'line', line: s => s ? sh : board, body: s => box(4, 4.5, 13, 19.5, R(s, 1.5)) },
      { style: 'solid', solid: full, cuts: [{ d: groove }, { extra: true, d: halo, move: 'halo' }] },
      { tone: 2, style: 'line', line: sq },
      { tone: 2, style: 'solid', tones: DUO, solid: groove },
      { move: 'pen', parts: blk(nib, { tone: 3, solidTone: 2 }) }
    ], {
      ...Object.fromEntries([ ['halo', [[1, {}, io]]]].map(([m, mid]) => [m, [[0, m === 'halo' ? { o: 0 } : {}, io], ...mid, [260, { x: -8.5, y: 5.5 }, io], [400, { x: -6.5, y: 1.5 }, io], [520, { x: -4.5, y: 3.5 }, io], [660, { x: -2.5, y: 5 }, io], [800, { x: 0, y: 2.5 }, io], [1060, { y: -.6 }, io], ...(m === 'halo' ? [[1099, {}], [1100, { o: 0 }]] : [[1100, {}]])]]))
    }, 1100);
  }

  /* ---- layout and windows ---- */
  {
    const pane = rc(5, 5, 10.5, 19, .75), div = vbar(12, 4.5, 19.5, { move: 'div' });
    const w = { move: 'pane', pivot: [5, 12] };
    
  }
  
  {
    const btn = (x, i) => { const m = { move: 'd' + i, pivot: [x, 6.75] };
      return { cut: { d: dot(x, 6.75, 1), ...m }, leaves: [{ tone: 2, style: 'line', fill: dot(x, 6.75, 1), ...m }, { tone: 2, tones: DUO, solid: dot(x, 6.75, 1), ...m }] }; };
    const press = d => [[0, {}], [d, {}, io], [d + 100, { s: .25 }, out], [d + 230, { s: 1.3 }, io], [d + 320, {}], [1100, {}]];
    const load = d => [[0, {}], [380, {}, io], [500 + d, { sx: .15 }, out], [800 + d, { sx: 1.08 }, io], [920 + d, {}], [1100, {}]];
    
  }
  {
    const m = { move: 'next' };
    const line = s => L([7.5, 14.75], [16, 14.75]) + P([[13, 11.75], [16, 14.75], [13, 17.75]], R(s, 1), false);
    const cut = pl([[7, 13.75], [13.6, 13.75], [12.3, 12.45], [13.7, 11.05], [17.4, 14.75], [13.7, 18.45], [12.3, 17.05], [13.6, 15.75], [7, 15.75]], .4);
    const bar = rc(4, 4.75, 20, 7, .75);
    add('app-switch', 'The arrow slides out to the right and comes in again from the left while the title bar blinks', 'own', 'switch app, next app, automatic profile, per app, window, foreground, change program, follow', [
      shape(rc(2, 3, 22, 21, 2.5), { body: s => s ? 'M2 3H22V8.5H2Z' : 'M4.5 3H19.5Q22 3 22 5.5V8.5H2V5.5Q2 3 4.5 3Z', cuts: [{ d: rc(2, 7.75, 22, 9.25, 0) }, { d: cut, ...m }, { d: bar, extra: true, move: 'blink' }] }),
      { tone: 1, style: 'line', line: L([2, 8.5], [22, 8.5]) },
      { tone: 2, style: 'line', line, ...m }, { tone: 2, tones: DUO, solid: cut, ...m },
      { extra: true, tone: 2, style: 'line', move: 'blink', fill: bar }
    ], {
      next: [[0, {}, io], [120, { x: -1 }, inn], [300, { x: 4, o: 0 }], [320, { x: -4, o: 0 }, out], [560, { x: .6 }, io], [700, {}], [900, {}]],
      blink: [[0, { o: 0 }], [290, { o: 0 }], [330, { o: 1 }], [420, { o: 1 }], [460, { o: 0 }], [530, { o: 0 }], [570, { o: 1 }], [660, { o: 1 }], [720, { o: 0 }], [900, { o: 0 }]]
    }, 900);
  }
  {
    const dlg = rc(6, 7, 18, 17, 1.5), m = { move: 'dlg', pivot: [12, 12] };
    add('modal', 'A dialog opens over the page while the page dims behind it', 'own', 'dialog, popup, overlay, lightbox, alert window, prompt', [
      { line: rc(2.5, 2.5, 21.5, 21.5, 3), solid: rc(2.5, 2.5, 21.5, 21.5, 3), width: 1.75, tone: 3, solidTone: 1 },
      { extra: true, tone: 3, move: 'dim', fill: rc(2.5, 2.5, 21.5, 21.5, 3) },
      { ...m, parts: [shape(dlg, { solidTone: 2, cuts: [{ d: rc(8.5, 9.75, 15.5, 11.25, .5) }, { d: rc(12, 13.25, 15.5, 14.75, .5) }] }),
        { style: 'line', tone: 2, line: L([9, 10.5], [15, 10.5]) }, { style: 'line', tone: 2, line: L([12.5, 14], [15, 14]) }] }
    ], {
      dlg: [[0, {}, inn], [180, { s: .5, y: 2 }], [320, { s: .5, y: 2 }, out], [600, { s: 1.12 }, io], [760, {}], [900, {}]],
      dim: hid(900, [180, { o: 0 }], [500, { o: .3 }], [700, { o: .3 }])
    }, 900);
  }
  {
    const field = ln([14, 8], [19.5, 8], [21.5, 8], [21.5, 20], [2.5, 20], [2.5, 8], [4, 8]);
    const full = pl([[2.5, 8], [4, 8], [4, 11], [14, 11], [14, 8], [21.5, 8], [21.5, 20], [2.5, 20]], 1.25);
    const label = rc(5.5, 6.25, 12.5, 9.75, 1), caret = rc(5.25, 12.5, 6.75, 16.5, .5);
    const at = x => rc(x, 13, x + 2, 15, .5);
    const typed = d => hid(1100, [d, { o: 0 }], [d + 1, { o: 1 }], [960, {}], [1040, { o: 0 }]);
    add('float-label', 'The label climbs to the top of the field as a cursor types below it', 'own', 'text field, input, form, floating label, placeholder, type', [
      { style: 'line', line: field, body: rc(4, 11, 20, 18.5, 1) },
      { style: 'solid', solid: full, cuts: [{ d: rc(4.25, 4, 13.75, 11, 1), extra: true, move: 'halo' }, { d: caret, move: 'cur' }, ...[9, 12, 15].map(x => ({ d: at(x), extra: true, move: 't' + x }))] },
      { move: 'label', parts: blk(label) },
      { tone: 1, style: 'line', move: 'cur', line: L([6, 13], [6, 16]) },
      { tone: 2, style: 'solid', tones: DUO, move: 'cur', solid: caret },
      ...[9, 12, 15].map(x => ({ extra: true, tone: 3, style: 'line', move: 't' + x, fill: at(x) }))
    ], {
      ...Object.fromEntries([['label', [[0, {}, io]]], ['halo', [[0, { o: 0 }], [1, {}, io]]]].map(([m, start]) => [m, [...start, [200, { y: 7.75 }], [360, { y: 7.75 }, io], [620, { y: -1 }, io], [760, {}], ...(m === 'halo' ? [[1099, {}], [1100, { o: 0 }]] : [[1100, {}]])]])),
      cur: [[0, {}, io], [200, { x: 0 }], [640, {}], [641, { x: 3 }], [740, { x: 3 }], [741, { x: 6 }], [840, { x: 6 }], [841, { x: 9 }], [980, { x: 9 }, io], [1100, {}]],
      t9: typed(640), t12: typed(740), t15: typed(840)
    }, 1100);
  }
  {
    const main = rc(6.5, 4, 17.5, 16, 2), lft = rc(2.5, 6, 3, 14, .25), rgt = rc(21, 6, 21.5, 14, .25);
    const mainS = rc(5.75, 3.25, 18.25, 16.75, 2.5), lftS = rc(1.75, 5.25, 3.75, 14.75, .75), rgtS = rc(20.25, 5.25, 22.25, 14.75, .75);
    const slab = (d, ds, move, more = {}) => [{ style: 'line', line: d, move, ...more }, { style: 'solid', solid: ds, move: move && move + 'S', ...more }];
    const end = m => [[0, {}, io], [600, { m }], [999, { m }], [1000, {}]];
    add('carousel', 'The slides move on one place and the dot below follows', 'own', 'slider, slideshow, gallery, swipe, slides, banner, next slide', [
      ...slab(main, mainS, 'main'), { body: main, move: 'main' },
      ...slab(rgt, rgtS, 'next', { tone: 2 }), { move: 'old', parts: slab(lft, lftS, undefined, { tone: 3 }) },
      ...slab(rgt, rgtS, undefined, { tone: 3 }).map(l => ({ extra: true, ...l, move: 'new' })),
      ...blk(rc(6.75, 18.75, 10.75, 21.25, 1.25), { move: 'on', tone: 1 }),
      ...blk(dot(14, 20, 1.25), { move: 'off', tone: 3 }), ...blk(dot(17.75, 20, 1.25), { tone: 3 })
    ], {
      main: end(lft), mainS: end(lftS), next: end(main), nextS: end(mainS),
      old: [[0, {}, out], [300, { o: 0 }], [999, { o: 0 }], [1000, {}]],
      new: hid(1000, [300, { o: 0, x: 1 }, out], [600, {}], [999, {}]),
      on: [[0, {}, io], [600, { x: 5.75 }], [999, { x: 5.75 }], [1000, {}]],
      off: [[0, {}, io], [600, { x: -5.25 }], [999, { x: -5.25 }], [1000, {}]]
    }, 1000);
  }
  {
    const main = rc(3, 7, 21, 17, 2), top = rc(3.5, 2.5, 20.5, 3, .25), bot = rc(3.5, 21, 20.5, 21.5, .25);
    const mainS = rc(2.25, 6.25, 21.75, 17.75, 2.5), topS = rc(2.75, 1.75, 21.25, 3.75, .75), botS = rc(2.75, 20.25, 21.25, 22.25, .75);
    const slab = (d, ds, move, more = {}) => [{ style: 'line', line: d, move, ...more }, { style: 'solid', solid: ds, move: move && move + 'S', ...more }];
    const end = m => [[0, {}, io], [600, { m }], [899, { m }], [900, {}]];
    
  }
  {
    const tiles = [[3, 3], [14, 3], [3, 14], [14, 14]];
    add('grid-list', 'The tiles stretch into rows and fold back into tiles', 'own', 'view toggle, layout switch, grid view, list view, tiles, rows, display',
      tiles.map(([x, y], i) => shape(rc(x, y, x + 7, y + 7, 1.25), { move: 't' + i, tone: 1, solidTone: [1, 2, 2, 1][i] })),
      Object.fromEntries(tiles.map((t, i) => { const row = rc(3, 2.5 + i * 5.25, 21, 5.75 + i * 5.25, 1.25);
        return ['t' + i, [[0, {}, io], [360, { m: row }], [640, { m: row }, io], [1000, {}], [1100, {}]]]; })), 1100);
  }
  {
    const tall = rc(6, 2.5, 18, 21.5, 2.5), wide = rc(2.5, 8, 21.5, 20, 2.5), high = rc(6.5, 2, 17.5, 21.5, 2.5);
    
  }
  {
    const tri = (pts, more) => [{ style: 'line', line: ln(pts[0], pts[1], pts[2]), tone: 2, ...more }, { style: 'solid', solid: pl(pts, .75), tone: 2, ...more }];
    
  }

  /* corner marks: [end, vertex, end] and the outward direction */
  const Q = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
  const marks = (vx, len, move) => Q.map(([x, y], i) => ink(ln([12 + x * vx, 12 + y * (vx + len)], [12 + x * vx, 12 + y * vx], [12 + x * (vx + len), 12 + y * vx]), { tone: 2, move: move + i }));
  const each = (move, keys) => Object.fromEntries(Q.map(([x, y], i) => [move + i, keys.map(([t, v, e]) => [t, v ? { x: x * v, y: y * v } : {}, e])]));

  /* full screen: four bare corner marks, drawn for the top left one and mirrored; `deep` is the move toward the centre */
  {
    const corner = ([qx, qy], out_, i) => {
      const p = ([x, y]) => [12 - qx * (x - 12), 12 - qy * (y - 12)];
      const xy = q => p(q).join(' ');
      const m = { move: 'c' + i, pivot: p(out_ ? [3.5, 3.5] : [8.75, 8.75]) };
      const line = s => P((out_ ? [[3.5, 9], [3.5, 3.5], [9, 3.5]] : [[3.5, 8.75], [8.75, 8.75], [8.75, 3.5]]).map(p), R(s, 1.5), false);
      const solid = s => P((out_ ? [[2.25, 2.25], [9.5, 2.25], [9.5, 5.25], [5.25, 5.25], [5.25, 9.5], [2.25, 9.5]]
        : [[10.25, 2.25], [10.25, 10.25], [2.25, 10.25], [2.25, 7.25], [7.25, 7.25], [7.25, 2.25]]).map(p), R(s, .75));
      /* duo, line styles: a soft mark is the stroke's own outline as a fill (`dir` runs along the arms) */
      const v = out_ ? 3.5 : 8.75, dir = out_ ? 1 : -1, len = out_ ? 5.5 : 5.25, sweep = qx * qy > 0 ? 1 : 0;
      const at = (a, b) => xy([v + dir * a, v + dir * b]);
      const soft = (s, bold) => {
        const h = bold ? 1.25 : .65;
        return s ? `M${at(-h, len)}L${at(-h, -h)}L${at(len, -h)}L${at(len, h)}L${at(h, h)}L${at(h, len)}Z`
          : `M${at(-h, len)}L${at(-h, 1.5)}Q${at(-h, -h)} ${at(1.5, -h)}L${at(len, -h)}A${h} ${h} 0 0 ${sweep} ${at(len, h)}` +
            `L${at(1.5, h)}Q${at(h, h)} ${at(h, 1.5)}L${at(h, len)}A${h} ${h} 0 0 ${sweep} ${at(-h, len)}Z`;
      };
      /* top left and bottom right are the strong pair; tri steps them, top left first */
      const strong = i % 2 === 0, step = [1, 3, 2, 3][i];
      return [
        { tones: ['normal'], style: 'line', line, ...m },
        { tones: ['duotone'], style: 'line', ...(strong ? { line } : { body: soft }), ...m },
        { tones: ['tritone'], style: 'line', tone: step, line, ...m },
        { tones: ['normal'], style: 'solid', tone: 2, solid, ...m },
        { tones: ['duotone'], style: 'solid', tone: strong ? 2 : 1, solid, ...m },
        { tones: ['tritone'], style: 'solid', tone: step, solid, ...m }
      ];
    };
    const moves = keys => Object.fromEntries(Q.map(([x, y], i) => ['c' + i, keys.map(([t, v, s, e]) => [t, v ? { x: -x * v, y: -y * v, ...(s ? { s } : {}) } : {}, e])]));

  }
  /* arrows along the diagonals: tail, tip, and the two arms of the head */
  const arrow = (tail, tip, move) => {
    const [x, y] = tip, u = Math.sign(x - tail[0]), v = Math.sign(y - tail[1]), a = [x - u * 5, y], b = [x, y - v * 5];
    return { move, parts: [
      ink(L(tail, [x - u * 1.5, y - v * 1.5]), { tone: 1 }),
      { tone: 2, style: 'line', line: ln(a, tip, b) },
      { tone: 2, style: 'solid', solid: pl([a, tip, b], .75) }
    ] };
  };
  const diag = (keys, s) => keys.map(([t, v, e]) => [t, v ? { x: s[0] * v, y: s[1] * v } : {}, e]);

  {
    const pane = rc(5, 5, 10.5, 10.5, .75), m = { move: 'pane', pivot: [5, 5] };
    
  }
  
  {
    /* upright arrows: the top one as drawn, the bottom one mirrored */
    const press = (m, move) => ({ move, parts: [
      ink(L([12, m(2)], [12, m(6.5)])),
      { tone: 2, style: 'line', line: ln([8, m(3.25)], [12, m(6.75)], [16, m(3.25)]) },
      { tone: 2, style: 'solid', solid: pl([[8, m(3.5)], [16, m(3.5)], [12, m(7.5)]], .75) }
    ] });
    add('compress', 'The two arrows press in, the block gets thinner under them, then springs back', 'own', 'reduce size, minify, make smaller, squeeze, compact, optimise, shrink file, zip', [
      shape(rc(3, 10, 21, 14, 1.5), { tone: 1, move: 'block' }),
      press(y => y, 'top'), press(y => 24 - y, 'bottom')
    ], {
      block: [[0, {}, io], [300, { m: rc(2.5, 11.25, 21.5, 12.75, .75) }], [500, { m: rc(2.5, 11.25, 21.5, 12.75, .75) }, io], [680, { m: rc(3.25, 9.5, 20.75, 14.5, 1.75) }, io], [800, {}], [900, {}]],
      top: [[0, {}, io], [300, { y: 1.25 }], [500, { y: 1.25 }, io], [680, { y: -.2 }, io], [800, {}], [900, {}]],
      bottom: [[0, {}, io], [300, { y: -1.25 }], [500, { y: -1.25 }, io], [680, { y: .2 }, io], [800, {}], [900, {}]]
    }, 900);
  }
}
