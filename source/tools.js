/* Group C: editing, tools, layout. */
{
  const R = (s, r) => s ? 0 : r;
  const rect = (x, y, X, Y, r) => s => box(x, y, X, Y, R(s, r));
  const poly = (pts, r) => s => P(pts, R(s, r));
  const dot = (x, y, r) => s => s ? box(x - r, y - r, x + r, y + r) : C(x, y, r);
  const g = (v, s) => typeof v === 'function' ? v(s) : v;
  /* a closed shape: outlined with a duo body in the line styles, filled in solid */
  const shape = (d, more = {}) => ({ line: d, body: d, solid: d, ...more });
  /* an open stroke in every style; w is its solid width */
  const ink = (d, more = {}, w = 2.5) => ({ tone: 2, line: d, solid: d, width: w, ...more });
  const blob = (d, more = {}) => ({ tone: 2, fill: d, style: 'line', ...more });
  const plate = { style: 'line', tones: ['duotone', 'tritone'], body: s => box(2, 2, 22, 22, s ? 0 : 5) };
  const fillAll = (d, more = {}) => [blob(d, more), { tone: 2, style: 'solid', solid: d, ...more }];
  /* rest until a, hidden-then-drawn from a to b */
  const draw = (a, b) => [[0, {}], [20, { o: 0 }], [a, { o: 0, d: 0 }], [a + 30, { d: .08 }], [b, {}], [500, {}]];
  /* gone early, pops back at t */
  const popAt = t => [[0, {}], [30, { o: 0, s: .4 }], [t, { o: 0, s: .4 }, 'out'], [t + 60, { s: 1.25 }, 'io'], [t + 130, {}], [500, {}]];
  const press = (t, v) => [[0, {}], [t || 1, {}, 'out'], [t + 70, v, 'io'], [t + 160, {}], [500, {}]];
  const go = v => [[0, {}, 'io'], [200, v, 'io'], [280, v, 'io'], [450, {}], [500, {}]];
  /* a polyline as a filled band, one closed piece per segment, so a solid cut can be written piece by piece */
  /* step = how many segments go in one piece; fewer pieces, fewer seams in a mask */
  const band = (pts, w, sharp, step = 1) => {
    const h = w / 2, last = pts.length - 1;
    const at = (i, k) => {
      const a = pts[Math.max(i - 1, 0)], b = pts[Math.min(i + 1, last)];
      const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy);
      return n(pts[i][0] - k * dy / l * h) + ' ' + n(pts[i][1] + k * dx / l * h);
    };
    return Array.from({ length: Math.ceil(last / step) }, (_, c) => {
      const from = c * step, to = Math.min(from + step, last);
      const ids = Array.from({ length: to - from + 1 }, (_, j) => from + j);
      return 'M' + ids.map(i => at(i, 1)).join('L') +
        (to === last && !sharp ? `A${h} ${h} 0 0 0 ${at(to, -1)}` : `L${at(to, -1)}`) +
        ids.slice(0, -1).reverse().map(i => 'L' + at(i, -1)).join('') +
        (!from && !sharp ? `A${h} ${h} 0 0 0 ${at(from, 1)}` : '') + 'Z';
    });
  };
  const bands = (pts, w) => s => band(pts, w, s).join('');

  /* annotate */
  {
    const cubic = (p, steps) => Array.from({ length: steps }, (_, i) => {
      const t = (i + 1) / steps, u = 1 - t;
      return [0, 1].map(k => n(u * u * u * p[0][k] + 3 * u * u * t * p[1][k] + 3 * u * t * t * p[2][k] + t * t * t * p[3][k]));
    });
    const round = [[6, 15], ...cubic([[6, 15], [8, 8], [11, 8], [11, 12]], 6), ...cubic([[11, 12], [11, 16], [14, 15.5], [18, 9]], 6)];
    const len = [0];
    round.slice(1).forEach((p, i) => len.push(len[i] + Math.hypot(p[0] - round[i][0], p[1] - round[i][1])));
    const when = i => Math.round(340 + 410 * len[i] / len[len.length - 1]);
    const outAt = i => Math.round(50 + 230 * len[2 * i + 1] / len[len.length - 1]);
    const line = s => L(...round);
    const pieces = s => band(round, 2, s, 2);
    const screen = rect(2.5, 3.5, 21.5, 20.5, 3);
    const pen = s => P([[6, 15], [6.5, 12.75], [8.75, 10.5], [10.5, 12.25], [8.25, 14.5]], R(s, .4));
    const halo = s => P([[4.75, 16.25], [5.5, 12.25], [8.75, 9], [12, 12.25], [8.75, 15.5]], R(s, 1));
    const moves = {
      ink: [[0, {}, 'in'], [275, { d: 1.92 }], [295, { d: 2.04, o: 0 }], [335, { o: 0, d: 0 }], [360, { d: .06 }], [750, {}], [900, {}]],
      pen: [[0, { o: 0 }], [290, { o: 0 }], [291, { x: .5, y: -1.5, o: 0 }, 'out'], ...round.map((p, i) => [when(i), { x: n(p[0] - 6), y: n(p[1] - 15) }, i === round.length - 1 ? 'out' : 'linear']), [830, { x: 12.5, y: -7.5, o: 0 }], [840, { o: 0 }], [900, { o: 0 }]]
    };
    for (let i = 0; i < 6; i++) moves['seg' + i] = [[0, {}], [outAt(i) - 18, {}, 'in'], [outAt(i) + 18, { o: 0 }], [when(2 * i), { o: 0 }, 'out'], [when(2 * i) + 40, {}], [900, {}]];
    icon({
      name: 'annotate', does: 'The line runs out ahead, then the pen writes a new one across the screen and lifts off', src: 'own',
      keys: 'draw, markup, note on screen, write, scribble, telestrator, mark, highlight',
      act: 900,
      parts: [
        { line: screen, body: screen, solid: screen, cuts: Array.from({ length: 6 }, (_, i) => ({ d: s => pieces(s)[i], move: 'seg' + i })).concat({ extra: true, d: halo, move: 'pen' }) },
        { tone: 2, style: 'line', move: 'ink', line },
        /* duo show the ink colour inside the cut */
        { tone: 2, tones: ['duotone', 'tritone'], style: 'solid', move: 'ink', solid: line, width: 2.4 },
        { extra: true, tone: 2, solidTone: 2, move: 'pen', fill: pen, solid: pen }
      ],
      moves
    });
  }

  /* paperclip: a sheet rises into it from below and the clip grips it */
  {
    const inner = 'M16 6L7.6 14.6A2 2 0 0 0 10.4 17.4L18.8 8.8';
    /* the inner loop further down its length, and a little back up for the spring */
    const open = 'M16 6L6.8 15.4A2 2 0 0 0 9.6 18.2L18.8 8.8', over = 'M16 6L7.9 14.3A2 2 0 0 0 10.7 17.1L18.8 8.8';
    const outer = 'M18.8 8.8A3.9 3.9 0 1 0 13.2 3.2L4.8 11.8A5.9 5.9 0 1 0 13.3 20.2L21.6 11.7';
    icon({
      name: 'paperclip', does: 'The inner loop slides down to open the clip and springs closed', src: 'Lucide paperclip',
      keys: 'paperclip, attach, attachment, copy, paste, clipboard, clip, file',
      act: 800,
      parts: [
        { tone: 1, body: outer, line: outer, solid: outer, width: 3.25 },
        { tone: 2, line: inner, solid: inner, width: 3, move: 'open' }
      ],
      moves: {
        open: [[0, {}], [80, {}, 'io'], [330, { m: open }, 'io'], [460, { m: open }, 'in'], [580, { m: over }, 'out'], [700, {}], [800, {}]]
      }
    });
  }

  {
    const body = poly([[3, 21], [4.5, 15.5], [13.5, 6.5], [15.5, 4.5], [19.5, 8.5], [17.5, 10.5], [8.5, 19.5]], 1.2);
    const ring = [[12.25, 7.75], [16.25, 11.75]];
    const slit = 'M11.5 8.5L13 7L17 11L15.5 12.5Z';
    const mark = L([4, 22], [11, 22]);
    icon({
      name: 'pen', does: 'The pen writes a short line', src: 'Lucide pen, redrawn',
      keys: 'write, edit, pencil, draw, compose, ink, modify, rename',
      parts: [
        { move: 'write', parts: [
          shape(body, { cuts: [{ d: slit }] }),
          ink(L(...ring), { style: 'line' }),
          { tone: 2, tones: ['duotone', 'tritone'], style: 'solid', solid: slit }
        ] },
        ink(mark, { extra: true, move: 'mark' }, 2)
      ],
      moves: {
        write: [[0, {}, 'io'], [90, { y: .5 }, 'io'], [160, { x: .8, y: -.5 }, 'io'], [230, { x: 1.4, y: .5 }, 'io'], [320, { x: 2.1 }, 'io'], [460, {}], [500, {}]],
        mark: [[0, { o: 0 }], [40, { o: 0, d: 0 }], [70, { o: 0, d: 0 }], [100, { d: .1 }], [320, {}], [400, {}], [480, { o: 0 }], [500, { o: 0 }]]
      }
    });
  }

  {
    const barrel = poly([[8, 11], [15.5, 3.5], [20.5, 8.5], [13, 16]], 1.5);
    const tip = poly([[8, 11], [13, 16], [10.5, 17], [6, 17.5], [7, 13]], .5);
    const mark = L([4, 21], [11, 21]);
    icon({
      name: 'highlighter', does: 'The marker goes over the line once and it thickens behind the tip', src: 'Lucide highlighter, redrawn',
      keys: 'marker, highlight, emphasize, mark text, fluorescent, annotate text, stabilo pen, study',
      parts: [
        { move: 'drag', parts: [shape(barrel), ...fillAll(tip)] },
        /* line styles cannot set a stroke width, so the band is three strokes drawn together */
        ...[20.25, 21, 21.75].map(y => ({ tone: 2, style: 'line', line: L([4, y], [11, y]) })),
        ink(mark, { style: 'solid' }, 3),
        ink(L([4, 19.75], [11, 19.75]), { extra: true, move: 'wet' }, 1.5)
      ],
      moves: {
        drag: [[0, {}, 'io'], [90, { x: -4, y: 2.25 }, 'io'], [370, { x: .75, y: 2.25 }, 'io'], [470, {}], [500, {}]],
        wet: [[0, { o: 0 }], [60, { o: 0, d: 0 }], [90, { d: 0 }, 'io'], [370, {}], [430, {}, 'io'], [490, { o: 0, y: 1.25 }], [500, { o: 0 }]]
      }
    });
  }

  {
    const ends = [dot(5, 19, 2.5), dot(19, 5, 2.5)];
    const run = L([7, 17], [17, 7]);
    const seg = (cx, cy) => {
      const dx = cx - 5, dy = cy - 19, l = Math.hypot(dx, dy), k = Math.SQRT2 * 2 / l;
      return L([n(5 + dx * k), n(19 + dy * k)], [n(cx - dx * k), n(cy - dy * k)]);
    };
    icon({
      name: 'line', does: 'The end handle is dragged round and out, the line follows, and it comes back', src: 'own',
      keys: 'straight line, segment, ruler, draw line, connector, shape, stroke, path',
      act: 750,
      parts: [
        plate,
        { fill: ends[0], solid: ends[0] },
        { fill: ends[1], solid: ends[1], move: 'end', pivot: [19, 5] },
        ink(run, { move: 'run' })
      ],
      moves: {
        end: [[0, {}, 'io'], [180, { x: 1.75, y: 1.5 }, 'io'], [380, { x: 1.5, y: 4.5 }, 'io'], [450, { x: 1.5, y: 4.5 }, 'io'], [660, { x: -.3, y: -.3 }, 'io'], [750, {}]],
        run: [[0, {}], [25, {}, 'io'], [205, { m: seg(20.75, 6.5) }, 'io'], [405, { m: seg(20.5, 9.5) }, 'io'], [475, { m: seg(20.5, 9.5) }, 'io'], [685, { m: seg(18.7, 4.7) }, 'io'], [750, {}]]
      }
    });
  }

  {
    const head = s => P([[10, 5], [19, 5], [19, 14]], R(s, 2), false);
    const tri = poly([[8.5, 4], [20, 4], [20, 15.5]], 1.5);
    const shaft = L([5, 19], [19, 5]);
    const tipS = (x, y, tx, ty) => s => L([x, y], s ? [14.25 + tx, 9.75 + ty] : [13.4 + tx, 10.6 + ty]);
    icon({
      name: 'arrow', does: 'The head pulls in along the shaft, shoots out past its place and settles as the tail follows', src: 'Lucide arrow-up-right',
      keys: 'pointer arrow, direction, up right, draw arrow, indicate, external, diagonal, shape',
      act: 750,
      parts: [
        plate,
        ink(shaft, { tone: 1, move: 'shaftL', style: 'line' }),
        ink(s => L([5, 19], s ? [14.25, 9.75] : [13.4, 10.6]), { tone: 1, move: 'shaftS', style: 'solid' }),
        { move: 'head', parts: [
          { tone: 2, line: head },
          { tone: 2, solid: tri }
        ] }
      ],
      moves: {
        head: [[0, {}, 'io'], [210, { x: -4, y: 4 }, 'in'], [380, { x: 1.5, y: -1.5 }, 'io'], [460, { x: .8, y: -.8 }, 'io'], [570, { x: -.4, y: .4 }, 'io'], [710, {}], [750, {}]],
        shaftL: [[0, {}, 'io'], [210, { m: L([5, 19], [15, 9]) }, 'in'], [380, { m: L([6.5, 17.5], [20.5, 3.5]) }, 'io'], [460, { m: L([7.5, 16.5], [19.8, 4.2]) }, 'io'], [570, { m: L([4.7, 19.3], [18.6, 5.4]) }, 'io'], [710, {}], [750, {}]],
        shaftS: [[0, {}, 'io'], [210, { m: tipS(5, 19, -4, 4) }, 'in'], [380, { m: tipS(6.5, 17.5, 1.5, -1.5) }, 'io'], [460, { m: tipS(7.5, 16.5, .8, -.8) }, 'io'], [570, { m: tipS(4.7, 19.3, -.4, .4) }, 'io'], [710, {}], [750, {}]]
      }
    });
  }

  {
    const panel = rect(3, 5, 21, 19, 2.5);
    icon({
      name: 'rectangle', does: 'The corner handle is dragged in and out again and the box follows it', src: 'Lucide rectangle-horizontal, redrawn',
      keys: 'shape, box, square, draw rectangle, frame, region, area, outline',
      act: 800,
      parts: [
        shape(panel, { tone: 2, solidTone: 1, move: 'box', cuts: [{ d: dot(17.5, 15.5, 1.75), move: 'solidDot' }] }),
        { style: 'line', fill: dot(3.5, 5.5, 2) },
        { style: 'line', move: 'corner', fill: dot(20.5, 18.5, 2) },
        { tone: 2, style: 'solid', tones: ['duotone', 'tritone'], move: 'solidDot', solid: dot(17.5, 15.5, 1.75) }
      ],
      moves: {
        corner: [[0, {}, 'io'], [260, { x: -9, y: -7 }, 'io'], [350, { x: -9, y: -7 }, 'io'], [620, { x: .75, y: .75 }, 'io'], [760, {}], [800, {}]],
        box: [[0, {}], [25, {}, 'io'], [290, { m: rect(3, 5, 12, 12, 2.5) }, 'io'], [375, { m: rect(3, 5, 12, 12, 2.5) }, 'io'], [650, { m: rect(3, 5, 21.75, 19.75, 2.5) }, 'io'], [800, {}]],
        solidDot: [[0, {}], [25, {}, 'io'], [290, { x: -9, y: -7 }, 'io'], [375, { x: -9, y: -7 }, 'io'], [650, { x: .75, y: .75 }, 'io'], [800, {}]]
      }
    });
  }

  {
    const oval = 'M12 5a9 7 0 0 1 0 14a9 7 0 0 1 0-14Z';
    const ovalRx = (rx, ry = 7) => `M12 ${n(12 - ry)}a${rx} ${ry} 0 0 1 0 ${n(2 * ry)}a${rx} ${ry} 0 0 1 0 ${n(-2 * ry)}Z`;
    const hs = [[3, 12], [21, 12]], inner = [[6.5, 12], [17.5, 12]];
    icon({
      name: 'ellipse', does: 'The side handles are pushed in and pulled out, and the ellipse narrows and widens with them', src: 'own',
      keys: 'oval, circle, shape, round, draw ellipse, ring, outline, loop',
      act: 800,
      parts: [
        { style: 'line', line: oval, body: oval, move: 'round' },
        { style: 'solid', solid: oval, move: 'round', cuts: inner.map(([x, y], i) => ({ d: dot(x, y, 1.75), move: 'h' + i, pivot: [x, y] })) },
        ...hs.map(([x, y], i) => ({ style: 'line', move: 'h' + i, pivot: [x, y], fill: dot(x, y, 2) })),
        ...inner.map(([x, y], i) => ({ tone: 2, style: 'solid', tones: ['duotone', 'tritone'], move: 'h' + i, pivot: [x, y], solid: dot(x, y, 1.75) }))
      ],
      moves: {
        h0: [[0, {}, 'io'], [250, { x: 3.25 }, 'io'], [340, { x: 3.25 }, 'io'], [590, { x: -.4 }, 'io'], [740, {}], [800, {}]],
        h1: [[0, {}, 'io'], [250, { x: -3.25 }, 'io'], [340, { x: -3.25 }, 'io'], [590, { x: .4 }, 'io'], [740, {}], [800, {}]],
        round: [[0, {}], [25, {}, 'io'], [275, { m: ovalRx(5.75, 7.25) }, 'io'], [365, { m: ovalRx(5.75, 7.25) }, 'io'], [620, { m: ovalRx(9.4, 6.85) }, 'io'], [800, {}]]
      }
    });
  }

  {
    const body = poly([[2.5, 14.5], [13, 4], [20.5, 11.5], [12, 20], [8, 20]], 1.75);
    const seam = [[7.25, 9.75], [14.75, 17.25]];
    const floor = L([12, 21.25], [22, 21.25]);
    const slit = 'M6.5 10.5L8 9L15.5 16.5L14 18Z';
    icon({
      name: 'eraser', does: 'The eraser rubs left and right and the line under it goes', src: 'Lucide eraser, redrawn',
      keys: 'rubber, erase, delete, remove, clear, wipe, clean, undo drawing',
      parts: [
        { move: 'rub', parts: [
          shape(body, { cuts: [{ d: slit }] }),
          ink(L(...seam), { style: 'line' }),
          { tone: 3, tones: ['duotone', 'tritone'], body: poly([[2.5, 14.5], [7.25, 9.75], [14.75, 17.25], [12, 20], [8, 20]], 1), style: 'line' },
          { tone: 2, tones: ['duotone', 'tritone'], style: 'solid', solid: slit }
        ] },
        ink(floor, { move: 'gone' }, 2)
      ],
      moves: {
        rub: [[0, {}, 'io'], [70, { x: 1.1 }, 'io'], [150, { x: -.25 }, 'io'], [230, { x: 1.1 }, 'io'], [310, { x: -.25 }, 'io'], [420, {}], [500, {}]],
        gone: [[0, {}], [70, {}, 'io'], [300, { d: .02 }], [320, { o: 0, d: 0 }], [370, { o: 0, d: 0 }], [400, { d: .1 }, 'out'], [490, {}], [500, {}]]
      }
    });
  }

  {
    const beam = L([2, 12], [14, 12]);
    const wall = L([21, 5], [21, 19]);
    const head = C(17, 12, 2.75);
    /* splash marks, thrown back off the surface: [inner end, outer end] */
    const marks = [[[15.5, 7.5], [13, 4.5]], [[15.5, 16.5], [13, 19.5]]];
    icon({
      name: 'laser', does: 'The beam fires in pulses and the dot and splash marks flare at each hit', src: 'own',
      keys: 'laser pointer, point, red dot, spotlight, presentation, beam, aim, show',
      act: 900,
      parts: [
        { style: 'line', tones: ['duotone', 'tritone'], body: C(17, 12, 4), halo: true, move: 'dot', pivot: [17, 12] },
        ink(wall, { tone: 3 }, 2.5),
        ink(beam, { tone: 1, move: 'beam' }),
        { tone: 2, lit: true, move: 'dot', pivot: [17, 12], fill: head, solid: head },
        ...marks.map((m, i) => ink(L(...m), { move: 'm' + i }))
      ],
      moves: {
        beam: [[0, {}, 'in'], [165, { d: 1.92 }], [185, { d: 2.04, o: 0 }], [235, { d: 0, o: 0 }], [260, { d: .1 }], [390, { d: 1 }], [500, { d: 1.92 }], [520, { d: 2.04, o: 0 }], [570, { d: 0, o: 0 }], [595, { d: .1 }, 'out'], [820, {}], [900, {}]],
        dot: [[0, {}], [120, {}, 'out'], [190, { s: 1.32 }, 'io'], [290, {}], [370, {}, 'out'], [440, { s: 1.35 }, 'io'], [560, {}], [760, {}, 'out'], [820, { s: 1.2 }, 'io'], [900, {}]],
        ...Object.fromEntries(marks.map(([, ], i) => {
          const s = i ? 1 : -1;
          return ['m' + i, [[0, {}], [120, {}, 'out'], [190, { x: -1.25, y: 1.5 * s }, 'io'], [300, {}], [370, {}, 'out'], [440, { x: -1.5, y: 1.8 * s }, 'io'], [570, {}], [760, {}, 'out'], [820, { x: -.75, y: .9 * s }, 'io'], [900, {}]]];
        }))
      }
    });
  }

  {
    const body = poly([[2.35, 18.15], [10.35, 10.15], [13.85, 13.65], [5.85, 21.65]], 1.5);
    const button = dot(8.1, 15.9, 1.25);
    const beam = L([13.6, 10.4], [16, 8]);
    const bt = { move: 'btn', pivot: [8.1, 15.9] };
    icon({
      name: 'laser-pen', does: 'The button is pressed, the beam fires, and the dot flares', src: 'own',
      keys: 'laser pointer, pointer pen, presentation, beam, remote, red dot, stylus, present',
      act: 750,
      parts: [
        { move: 'kick', parts: [
          shape(body, { cuts: [{ d: button, ...bt }] }),
          { tone: 2, style: 'line', fill: button, ...bt },
          { tone: 2, tones: ['duotone', 'tritone'], style: 'solid', solid: button, ...bt }
        ] },
        ink(beam, { move: 'beam' }, 2.25),
        { tone: 2, move: 'land', pivot: [19, 5], fill: C(19, 5, 2.75), solid: C(19, 5, 3) }
      ],
      moves: {
        btn: [[0, {}, 'out'], [100, { s: .4 }, 'io'], [210, { s: 1.15 }, 'io'], [300, {}], [750, {}]],
        kick: [[0, {}], [140, {}, 'out'], [200, { x: -.05, y: .05 }, 'io'], [340, {}], [750, {}]],
        beam: [[0, {}], [140, {}, 'in'], [265, { d: 1.92 }], [280, { d: 2.04, o: 0 }], [320, { o: 0, d: 0 }], [345, { d: .08 }, 'out'], [510, {}], [750, {}]],
        land: [[0, {}], [250, {}, 'out'], [320, { s: 1.15 }, 'io'], [420, {}], [470, {}, 'out'], [550, { s: 1.35 }, 'io'], [670, { s: .94 }, 'io'], [750, {}]]
      }
    });
  }

  {
    const ring = s => Array.from({ length: 8 }, (_, i) => {
      const p = a => { const t = (i * 45 + a) * Math.PI / 180; return n(12 + 9.5 * Math.cos(t)) + ' ' + n(12 + 9.5 * Math.sin(t)); };
      return s ? `M${p(-11)}L${p(11)}` : `M${p(-9)}A9.5 9.5 0 0 1 ${p(9)}`;
    }).join('');
    icon({
      name: 'laser-size', does: 'The dot grows from small to large', src: 'own',
      keys: 'dot size, pointer size, resize, thickness, radius, brush size, bigger, laser',
      parts: [
        ink(ring, { tone: 1 }, 2),
        { style: 'line', tones: ['duotone', 'tritone'], body: C(12, 12, 9.5) },
        { move: 'grow', tone: 2, fill: C(12, 12, 4), solid: C(12, 12, 5) }
      ],
      moves: { grow: [[0, {}, 'io'], [110, { s: .3 }, 'io'], [160, { s: .3 }, 'io'], [340, { s: 1.5 }, 'io'], [450, { s: .95 }, 'io'], [500, {}]] }
    });
  }

  {
    const name = 'M3.5 15C6 14 7 4 9.5 4C11.5 4 9 14.5 11.5 14.5C13 14.5 13.5 9.5 15 9.5C16.5 9.5 15.5 13.5 17 13.5C18.5 13.5 19.5 12 20.5 11';
    const base = L([3, 20], [21, 20]);
    icon({
      name: 'sign', does: 'The old signature runs out ahead and a new one writes itself above the line', src: 'own',
      keys: 'signature, autograph, sign document, contract, esign, handwriting, approve, agreement',
      act: 850,
      parts: [
        plate,
        ink(base, { tone: 1 }),
        ink(name, { move: 'write' })
      ],
      moves: { write: [[0, {}, 'in'], [310, { d: 1.92 }], [335, { d: 2.04, o: 0 }], [380, { o: 0, d: 0 }], [410, { d: .06 }, 'io'], [800, {}], [850, {}]] }
    });
  }

  {
    const run = 'M10 20H14.5A5.25 5.25 0 0 0 14.5 9.5H4.5';
    const tri = poly([[2.5, 9.5], [9.5, 3], [9.5, 16]], 1.5);
    icon({
      name: 'undo', does: 'The head pulls left and the tail unwinds round the bend, then springs back', src: 'Lucide undo-2, redrawn',
      keys: 'revert, back, reverse, rollback, previous step, cancel change, return, history',
      act: 850,
      parts: [
        plate,
        ink(run, { tone: 1, move: 'run' }),
        { move: 'head', pivot: [6, 9.5], parts: [
          { tone: 2, style: 'line', line: s => P([[9, 4.5], [4, 9.5], [9, 14.5]], R(s, 1), false) },
          { tone: 2, style: 'solid', solid: tri }
        ] }
      ],
      moves: {
        head: [[0, {}, 'io'], [200, { x: -1.5 }, 'io'], [440, { x: -1.5 }, 'io'], [700, { x: .6 }, 'io'], [850, {}]],
        run: [[0, {}, 'io'], [90, { x: -.5 }, 'io'], [220, { x: -1.3, d: 1.28 }, 'io'], [450, { x: -1.3, d: 1.66 }, 'io'], [700, { x: .5, d: 1 }, 'io'], [850, {}]]
      }
    });
  }

  {
    /* a little inside the real centres, so a visiting shape stays off the edge */
    const spots = [[12, 6.75], [16, 17], [7.75, 17]];
    const tri = s => P([[12, s ? 3 : 2.5], [17, 10.5], [7, 10.5]], R(s, 1.2));
    const squ = rect(3, 13.5, 10, 20.5, 1.5);
    const circle = s => C(17.25, 17, 3.75);
    /* each shape visits the other two places and comes home */
    const turn = i => {
      const to = k => ({ x: n(spots[(i + k) % 3][0] - spots[i][0]), y: n(spots[(i + k) % 3][1] - spots[i][1]) });
      return [[0, {}, 'io'], [150, to(1), 'io'], [300, to(2), 'io'], [450, {}], [500, {}]];
    };
    icon({
      name: 'shapes', does: 'Circle, square and triangle change places', src: 'Lucide shapes, redrawn',
      keys: 'geometry, figures, objects, triangle, square, circle, elements, stickers',
      parts: [
        shape(tri, { tone: 2, move: 's0' }),
        shape(circle, { move: 's1' }),
        shape(squ, { tone: 3, move: 's2' })
      ],
      moves: { s0: turn(0), s1: turn(1), s2: turn(2) }
    });
  }

  {
    const board = 'M12 3A9 9 0 1 0 12 21C14 21 14.5 19.5 13.5 18.5C12.5 17 13.5 15.5 15.5 15.5H18C20 15.5 21 14 21 12C21 7 17 3 12 3Z';
    const spots = [[7.5, 12.5], [9.5, 8], [15, 8]];
    const dab = t => [[0, {}], [t, {}, 'out'], [t + 80, { s: .45 }, 'io'], [t + 190, { s: 1.26 }, 'io'], [t + 290, {}], [750, {}]];
    icon({
      name: 'palette', does: 'The paint dots are dabbed in turn, pressing in and springing up', src: 'Lucide palette, redrawn',
      keys: 'colour, color, paint, theme, art, appearance, swatches, design',
      act: 750,
      parts: [
        shape(board, { cuts: spots.map(([x, y], i) => ({ d: dot(x, y, 1.6), move: 'd' + i, pivot: [x, y] })) }),
        ...spots.map(([x, y], i) => ({ tone: 2, style: 'line', move: 'd' + i, pivot: [x, y], fill: dot(x, y, 1.4) })),
        ...spots.map(([x, y], i) => ({ tone: i === 1 ? 3 : 2, tones: ['duotone', 'tritone'], style: 'solid', move: 'd' + i, pivot: [x, y], solid: dot(x, y, 1.6) }))
      ],
      moves: { d0: dab(40), d1: dab(210), d2: dab(380) }
    });
  }

  /* greyscale: three steps, empty, hatched and filled */
  {
    const square = rect(3, 3, 21, 21, 3);
    const full = s => s ? box(15, 3, 21, 21) : 'M15 3H18Q21 3 21 6V18Q21 21 18 21H15Z';
    const hatch = (s, bold) => bold ? L([9, 10.5], [13, 6.5]) + L([9, 17.5], [13, 13.5])
      : L([9, 9.75], [13, 5.75]) + L([9, 14.25], [13, 10.25]) + L([9, 18.75], [13, 14.75]);
    const slits = s => [4.75, 8.875, 13].map(y => P([[10, y + 4], [14, y], [14, y + 2.25], [10, y + 6.25]])).join('');
    const hole = s => P([[4.75, 4.75], [9, 4.75, 0], [9, 19.25, 0], [4.75, 19.25]], s ? 0 : 1.5);
    const mid = s => box(8.75, 4.75, 15.25, 19.25);
    const end = s => P([[15, 4.75, 0], [19.25, 4.75], [19.25, 19.25], [15, 19.25, 0]], s ? 0 : 1.5);
    const DUO = ['duotone', 'tritone'];
    icon({
      name: 'greyscale', does: 'The colour drains step by step from left to right, then the steps come back', src: 'own',
      keys: 'grayscale, black and white, desaturate, remove colour, monochrome, shades, gradient steps, filter',
      act: 1200,
      parts: [
        shape(square, { cuts: [{ d: hole }, { d: slits }, { extra: true, d: mid, move: 'wipeMid', pivot: [9, 12] }, { extra: true, d: end, move: 'wipeEnd', pivot: [15, 12] }] }),
        { tone: 3, style: 'line', move: 'mid', pivot: [15, 12], line: hatch },
        { tone: 3, tones: DUO, style: 'solid', move: 'mid', pivot: [15, 12], solid: slits },
        { tone: 2, style: 'line', move: 'end', pivot: [21, 12], fill: full },
        { tone: 2, tones: DUO, style: 'solid', move: 'end', pivot: [21, 12], solid: full }
      ],
      moves: {
        mid: [[0, {}], [80, {}, 'io'], [320, { sx: 0, o: 0 }], [760, { sx: 0, o: 0 }, 'io'], [960, {}], [1200, {}]],
        end: [[0, {}], [340, {}, 'io'], [580, { sx: 0, o: 0 }], [920, { sx: 0, o: 0 }, 'io'], [1140, {}], [1200, {}]],
        wipeMid: [[0, { o: 0 }], [79, { o: 0 }], [80, { sx: 0 }, 'io'], [320, {}], [760, {}, 'io'], [960, { sx: 0 }], [961, { o: 0 }], [1200, { o: 0 }]],
        wipeEnd: [[0, { o: 0 }], [339, { o: 0 }], [340, { sx: 0 }, 'io'], [580, {}], [920, {}, 'io'], [1140, { sx: 0 }], [1141, { o: 0 }], [1200, { o: 0 }]]
      }
    });
  }

  {
    const drop = s => s ? 'M12 2.5C8 8 5.5 11 5.5 14.5A6.5 6.5 0 0 0 18.5 14.5C18.5 11 16 8 12 2.5Z'
      : 'M11 4.25Q12 3 13 4.25C16.25 8.25 18.5 11.25 18.5 14.5A6.5 6.5 0 0 1 5.5 14.5C5.5 11.25 7.75 8.25 11 4.25Z';
    const half = x => s => x > 0 ? 'M12 6.5C14.5 9.75 16.25 12 16.25 14.5A4.25 4.25 0 0 1 12 18.75Z'
      : 'M12 6.5C9.5 9.75 7.75 12 7.75 14.5A4.25 4.25 0 0 0 12 18.75Z';
    icon({
      name: 'opacity', does: 'The drop empties and fills back to half', src: 'Lucide droplet, redrawn',
      keys: 'transparency, alpha, drop, fade, see through, blend, liquid, density',
      parts: [
        shape(drop, { cuts: [{ d: half(-1), move: 'clear', pivot: [12, 18.75] }] }),
        { tone: 2, style: 'line', move: 'fill', pivot: [12, 18.75], fill: half(1) },
        { tone: 2, tones: ['duotone', 'tritone'], style: 'solid', move: 'clear', pivot: [12, 18.75], solid: half(-1) }
      ],
      moves: {
        fill: [[0, {}, 'io'], [130, { sy: .02 }], [170, { sy: .02 }, 'io'], [370, { sy: 1.1 }, 'io'], [450, {}], [500, {}]],
        clear: [[0, {}, 'io'], [130, { sy: .02 }], [170, { sy: .02 }, 'io'], [370, { sy: 1.1 }, 'io'], [450, {}], [500, {}]]
      }
    });
  }

  {
    const big = [[2, 3.5], [12, 3.5], [12, 8], [10, 8], [10, 6.5], [8.5, 6.5], [8.5, 18], [9.5, 18], [9.5, 20.5], [4.5, 20.5], [4.5, 18], [5.5, 18], [5.5, 6.5], [4, 6.5], [4, 8], [2, 8]];
    const small = [[14.5, 11], [22, 11], [22, 14], [19.5, 14], [19.5, 18], [20.5, 18], [20.5, 20.5], [16, 20.5], [16, 18], [17, 18], [17, 14], [14.5, 14]];
    /* tri: the foot is its own piece, square where it meets the stem */
    const upper = [[14.5, 11], [22, 11], [22, 14], [19.5, 14], [19.5, 18, 0], [17, 18, 0], [17, 14], [14.5, 14]];
    const base = [[16, 18, 0], [20.5, 18, 0], [20.5, 20.5], [16, 20.5]];
    const large = s => P([[2.5, 7], [2.5, 4.5], [11.5, 4.5], [11.5, 7]], R(s, 1), false) + L([7, 4.5], [7, 19.5]) + L([4.75, 19.5], [9.25, 19.5]);
    const bar = (s, bold) => bold ? L([15, 12], [21.5, 12]) : P([[15, 13.75], [15, 12], [21.5, 12], [21.5, 13.75]], R(s, .75), false);
    const foot = L([16.75, 19.5], [19.75, 19.5]);
    const little = (s, bold) => bar(s, bold) + L([18.25, 12], [18.25, 19.5]) + foot;
    /* tri: the stem ends where the foot begins */
    const standing = (s, bold) => bar(s, bold) + L([18.25, 12], [18.25, 19.5 - (bold ? 1.25 : .6) * (s ? 1 : 2)]);
    /* duo: the small T as one soft shape, as wide as its stroke; one winding, so no seams */
    const soft = (s, bold) => {
      const h = bold ? 1.25 : .65;
      const piece = (x, y, X, Y) => box(x, y, X, Y, R(s, h));
      return piece(15 - h, 12 - h, 21.5 + h, 12 + h) +
        (bold ? '' : piece(15 - h, 12 - h, 15 + h, 13.75 + (s ? 0 : h)) + piece(21.5 - h, 12 - h, 21.5 + h, 13.75 + (s ? 0 : h))) +
        piece(18.25 - h, 12 - h, 18.25 + h, 19.5) + (s ? box(16.75, 19.5 - h, 19.75, 19.5 + h) : piece(16.75 - h, 19.5 - h, 19.75 + h, 19.5 + h));
    };
    const one = { move: 'big', pivot: [7, 19.5] }, two = { move: 'small', pivot: [19.5, 19.5] };
    icon({
      name: 'text-size', does: 'The small T grows while the large one shrinks a little, then both go back', src: 'Lucide type, redrawn',
      keys: 'font size, type size, bigger text, smaller text, typography, scale, zoom text, macro',
      act: 900,
      parts: [
        { tone: 1, style: 'line', line: large, ...one },
        { tones: ['normal'], style: 'line', line: little, ...two },
        { tones: ['duotone'], style: 'line', body: soft, ...two },
        { tones: ['tritone'], style: 'line', tone: 2, line: standing, ...two },
        { tones: ['tritone'], style: 'line', tone: 3, line: foot, ...two },
        { tones: ['normal', 'duotone'], style: 'solid', tone: 2, solid: poly(big, .6), ...one },
        { tones: ['tritone'], style: 'solid', tone: 1, solid: poly(big, .6), ...one },
        { tones: ['normal', 'duotone'], style: 'solid', tone: 1, solid: poly(small, .5), ...two },
        { tones: ['tritone'], style: 'solid', tone: 2, solid: poly(upper, .5), ...two },
        { tones: ['tritone'], style: 'solid', tone: 3, solid: poly(base, .5), ...two }
      ],
      moves: {
        big: [[0, {}, 'io'], [300, { s: .8 }], [500, { s: .8 }, 'io'], [760, { s: 1.03 }, 'io'], [850, {}], [900, {}]],
        small: [[0, {}, 'io'], [300, { s: 1.18 }], [500, { s: 1.18 }, 'io'], [760, { s: .95 }, 'io'], [850, {}], [900, {}]]
      }
    });
  }

  {
    const t = poly([[2.5, 4], [15.5, 4], [15.5, 8.5], [11, 8.5], [11, 20], [7, 20], [7, 8.5], [2.5, 8.5]], .8);
    const wipeT = cx => {
      const x1 = Math.max(2.58, cx), x2 = Math.max(2.56, Math.min(11, cx - .02)), x3 = Math.max(2.54, Math.min(7, cx - .04));
      return poly([[2.5, 4], [x1, 4], [x1, 8.5], [x2, 8.5], [x2, 20], [x3, 20], [x3, 8.5], [2.5, 8.5]], .8);
    };
    const caret = L([20, 4], [20, 20]);
    icon({
      name: 'text', does: 'The caret steps back over the letter to wipe it, then types it in again', src: 'Lucide type, redrawn',
      keys: 'type, font, letter, typography, text size, writing, input, t',
      act: 900,
      parts: [
        shape(t, { move: 'letter' }),
        ink(caret, { move: 'caret' }, 2.25)
      ],
      moves: {
        letter: [[0, {}], [70, {}, 'io'], [150, { m: wipeT(11) }, 'io'], [230, { m: wipeT(7) }, 'io'], [305, { m: wipeT(2.6) }], [325, { m: wipeT(2.6), o: 0 }], [380, { m: wipeT(2.6), o: 0 }], [400, { m: wipeT(3.5) }, 'io'], [470, { m: wipeT(7) }, 'io'], [560, { m: wipeT(11) }, 'io'], [650, {}], [900, {}]],
        caret: [[0, {}, 'io'], [70, { x: -4.5 }, 'io'], [150, { x: -9 }, 'io'], [230, { x: -13 }, 'io'], [320, { x: -17.5 }], [380, { x: -17.5 }, 'io'], [470, { x: -13 }, 'io'], [560, { x: -9 }, 'io'], [650, { x: -4.5 }, 'io'], [740, { x: .5 }, 'io'], [810, {}], [900, {}]]
      }
    });
  }

  {
    const strokes = [L([4.5, 8.75], [21, 8.75]), L([3, 15.25], [19.5, 15.25]), L([10.5, 2.5], [7.5, 21.5]), L([16.5, 2.5], [13.5, 21.5])];
    const mid = s => P([[9.5, 8.75], [15.5, 8.75], [14.5, 15.25], [8.5, 15.25]]);
    icon({
      name: 'hash', does: 'The two pairs of bars slide opposite ways along themselves and lock back', src: 'Lucide hash',
      keys: 'number, pound, hashtag, version, channel, tag, count, sharp sign',
      act: 800,
      parts: [
        { tones: ['duotone', 'tritone'], body: mid, style: 'line' },
        { tone: 3, tones: ['duotone', 'tritone'], style: 'solid', solid: mid },
        ...strokes.map((d, i) => ink(d, { tone: i < 2 ? 1 : 2, move: 'h' + i }, 3.25))
      ],
      moves: {
        h0: [[0, {}, 'io'], [240, { x: -1.6 }, 'io'], [400, { x: -1.6 }, 'io'], [630, { x: .4 }, 'io'], [740, {}], [800, {}]],
        h1: [[0, {}, 'io'], [240, { x: 1.6 }, 'io'], [400, { x: 1.6 }, 'io'], [630, { x: -.4 }, 'io'], [740, {}], [800, {}]],
        h2: [[0, {}], [120, {}, 'io'], [350, { x: .11, y: -.7 }, 'io'], [460, { x: .11, y: -.7 }, 'io'], [690, { x: -.05, y: .3 }, 'io'], [790, {}], [800, {}]],
        h3: [[0, {}], [120, {}, 'io'], [350, { x: -.11, y: .7 }, 'io'], [460, { x: -.11, y: .7 }, 'io'], [690, { x: .05, y: -.3 }, 'io'], [790, {}], [800, {}]]
      }
    });
  }

  {
    const label = poly([[3, 3], [12.5, 3], [21.5, 12], [12, 21.5], [3, 12.5]], 1.75);
    const price = [[10, 15], [11.25, 13.75], [12.5, 12.5], [13.75, 11.25], [15, 10]];
    const moves = {
      swing: [[0, {}, 'io'], [100, { r: 9, y: -.35 }, 'io'], [220, { r: -8, x: -.3 }, 'io'], [330, { r: 4, y: -.15 }, 'io'], [430, {}], [500, {}]]
    };
    icon({
      name: 'tag', does: 'The tag swings from its hole and settles', src: 'Lucide tag, redrawn',
      keys: 'label, price, sale, category, sticker, discount, badge, mark',
      parts: [
        { move: 'swing', pivot: [7.75, 7.75], parts: [
          shape(label, { cuts: [{ d: dot(7.75, 7.75, 1.75) }, ...[0, 1, 2, 3].map(i => ({ d: s => band(price, 2, s)[i] }))] }),
          { tone: 2, style: 'line', fill: dot(7.75, 7.75, 1.4) },
          ink(L(price[0], price[4]), { style: 'line' }),
          { tone: 2, tones: ['duotone', 'tritone'], style: 'solid', solid: s => band(price, 2, s).join('') + g(dot(7.75, 7.75, 1.75), s) }
        ] }
      ],
      moves
    });
  }

  {
    const tile = rect(3, 11, 13, 21, 2.5);
    const shaft = L([14.5, 9.5], [20.5, 3.5]), head = L([15.5, 3.5], [20.5, 3.5], [20.5, 8.5]);
    icon({
      name: 'icon-size', does: 'The small tile grows into the large one', src: 'own',
      keys: 'resize, scale, bigger, enlarge, zoom, dimensions, expand, size',
      parts: [
        shape(tile, { move: 'grow', pivot: [3, 21] }),
        { move: 'away', parts: [ink(shaft + head, {}, 2.5)] }
      ],
      moves: {
        grow: [[0, {}, 'io'], [200, { s: 1.8 }, 'io'], [300, { s: 1.8 }, 'io'], [460, {}], [500, {}]],
        away: [[0, {}, 'out'], [100, { o: 0, x: 2, y: -2 }], [370, { o: 0, x: 2, y: -2 }, 'out'], [460, {}], [500, {}]]
      }
    });
  }

  {
    const cells = [0, 1, 2].flatMap(j => [0, 1, 2].map(i => [i, j]));
    const sq = (i, j) => rect(2.5 + i * 6.75, 2.5 + j * 6.75, 8 + i * 6.75, 8 + j * 6.75, 1.5);
    const frame = rect(3, 3, 21, 21, 3);
    const moves = {};
    for (let d = 0; d < 5; d++) {
      const t = 40 + d * 75;
      moves['lit' + d] = [[0, { o: 0 }], [t, { o: 0 }], [t + 40, {}], [t + 90, {}], [t + 150, { o: 0 }], [500, { o: 0 }]];
      moves['pop' + d] = press(t, { s: .55 });
    }
    icon({
      name: 'grid', does: 'Tiles light up one after another', src: 'Lucide grid-3x3, redrawn',
      keys: 'table, cells, layout, matrix, tiles, columns, gallery, mosaic',
      parts: [
        { line: frame, body: frame, style: 'line' },
        ink(s => L([9, 3], [9, 21]) + L([15, 3], [15, 21]) + L([3, 9], [21, 9]) + L([3, 15], [21, 15]), { style: 'line' }),
        ...cells.map(([i, j]) => ({ style: 'solid', tone: (i + j) % 2 ? 2 : 1, solidTone: (i + j) % 2 ? 2 : 1, move: 'pop' + (i + j), pivot: [n(5.25 + i * 6.75), n(5.25 + j * 6.75)], solid: sq(i, j) })),
        ...cells.map(([i, j]) => ({ extra: true, style: 'line', tone: 2, move: 'lit' + (i + j), fill: rect(3 + i * 6, 3 + j * 6, 9 + i * 6, 9 + j * 6, 1) }))
      ],
      moves
    });
  }

  {
    const bar = y => rect(3, y, 21, y + 4, 1.5);
    icon({
      name: 'rows', does: 'The top row slides down as the middle one slides up, and they change back', src: 'Lucide rows-3, redrawn',
      keys: 'list, lines, stack, layout, table rows, horizontal, items, view',
      act: 800,
      parts: [
        shape(bar(17.5)),
        shape(bar(10), { move: 'r1', pivot: [12, 12], tone: 2 }),
        shape(bar(2.5), { move: 'r0', pivot: [12, 4.5] })
      ],
      moves: {
        r0: [[0, {}, 'io'], [90, { x: .9, y: 1.5, s: 1.03 }, 'io'], [270, { x: .4, y: 7.5, s: 1.02 }, 'io'], [340, { y: 7.5 }, 'io'], [460, { y: 7.5 }, 'io'], [560, { x: .9, y: 5.5, s: 1.03 }, 'io'], [720, { y: -.4 }, 'io'], [800, {}]],
        r1: [[0, {}, 'io'], [90, { x: -.7, y: -1.5, s: .97 }, 'io'], [270, { x: -.3, y: -7.5, s: .98 }, 'io'], [340, { y: -7.5 }, 'io'], [460, { y: -7.5 }, 'io'], [560, { x: -.7, y: -5.5, s: .97 }, 'io'], [720, { y: .4 }, 'io'], [800, {}]]
      }
    });
  }

  {
    const at = [[3, 3], [14, 3], [14, 14], [3, 14]];
    icon({
      name: 'apps', does: 'The four tiles press in turn', src: 'Lucide layout-grid',
      keys: 'applications, launcher, menu, tiles, controls, categories, all apps, widgets',
      parts: at.map(([x, y], i) => shape(rect(x, y, x + 7, y + 7, 2), { tone: i === 2 ? 2 : 1, move: 't' + i, pivot: [x + 3.5, y + 3.5] })),
      moves: Object.fromEntries(at.map((_, i) => ['t' + i, press(20 + i * 100, { s: .55 })]))
    });
  }

  {
    const tiles = [[3, 3, 10, 13], [14, 3, 21, 8], [14, 12, 21, 21], [3, 17, 10, 21]];
    const panel = (x, y, X, Y) => rect(x, y, X, Y, 1.75);
    icon({
      name: 'dashboard', does: 'The panels trade height as the dividers slide opposite ways and back', src: 'Lucide layout-dashboard, redrawn',
      keys: 'overview, panels, widgets, home screen, admin, overlays, summary, layout',
      act: 850,
      parts: tiles.map(([x, y, X, Y], i) => shape(panel(x, y, X, Y), { tone: i === 1 || i === 3 ? 2 : 1, move: 'p' + i })),
      moves: {
        p0: [[0, {}, 'io'], [280, { m: panel(3, 3, 10, 7.6) }, 'io'], [340, { m: panel(3, 3, 10, 8) }, 'io'], [450, { m: panel(3, 3, 10, 8) }, 'io'], [730, { m: panel(3, 3, 10, 13.4) }, 'io'], [830, {}], [850, {}]],
        p3: [[0, {}, 'io'], [280, { m: panel(3, 11.6, 10, 21) }, 'io'], [340, { m: panel(3, 12, 10, 21) }, 'io'], [450, { m: panel(3, 12, 10, 21) }, 'io'], [730, { m: panel(3, 17.4, 10, 21) }, 'io'], [830, {}], [850, {}]],
        p1: [[0, {}], [30, {}, 'io'], [310, { m: panel(14, 3, 21, 13.4) }, 'io'], [370, { m: panel(14, 3, 21, 13) }, 'io'], [480, { m: panel(14, 3, 21, 13) }, 'io'], [750, { m: panel(14, 3, 21, 7.7) }, 'io'], [850, {}]],
        p2: [[0, {}], [30, {}, 'io'], [310, { m: panel(14, 17.4, 21, 21) }, 'io'], [370, { m: panel(14, 17, 21, 21) }, 'io'], [480, { m: panel(14, 17, 21, 21) }, 'io'], [750, { m: panel(14, 11.7, 21, 21) }, 'io'], [850, {}]]
      }
    });
  }

  {
    const top = s => P([[12, 2.5], [s ? 20.75 : 21.5, 7.5], [12, 12.5], [s ? 3.25 : 2.5, 7.5]], R(s, 1.5));
    const chev = y => s => s ? L([3, y], [12, y + 4.75], [21, y]) : P([[3, y], [12, y + 4.75], [21, y]], 1.5, false);
    icon({
      name: 'layers', does: 'The top sheet lifts and the others follow', src: 'Lucide layers',
      keys: 'stack, profiles, sheets, levels, arrange, overlap, depth, groups',
      parts: [
        shape(top, { move: 'a' }),
        ink(chev(12), { move: 'b' }),
        ink(chev(16.5), { tone: 3, move: 'c' })
      ],
      moves: { a: press(1, { y: -.55 }), b: [[0, {}], [70, {}, 'out'], [170, { y: -1.5 }, 'io'], [320, {}], [500, {}]], c: [[0, {}], [140, {}, 'out'], [240, { y: -1.25 }, 'io'], [400, {}], [500, {}]] }
    });
  }

  {
    const mid = rect(8, 8, 16, 16, 2);
    const q = [[[3, 8.5], [3, 3], [8.5, 3], 1, 1], [[15.5, 3], [21, 3], [21, 8.5], -1, 1], [[21, 15.5], [21, 21], [15.5, 21], -1, -1], [[8.5, 21], [3, 21], [3, 15.5], 1, -1]];
    icon({
      name: 'corners', does: 'Four corners close in, then open', src: 'Lucide scan, redrawn',
      keys: 'scan, focus, frame, crop, fullscreen, viewfinder, rounded corners, bounds',
      parts: [
        shape(mid, { tone: 2 }),
        ...q.map(([a, b, c], i) => ink(s => P([a, b, c], R(s, 2.5), false), { tone: 1, move: 'c' + i }))
      ],
      moves: Object.fromEntries(q.map(([, , , x, y], i) => ['c' + i,
        [[0, {}, 'io'], [150, { x: x * 3, y: y * 3 }, 'io'], [240, { x: x * 3, y: y * 3 }, 'io'], [370, { x: -x * .8, y: -y * .8 }, 'io'], [470, {}], [500, {}]]]))
    });
  }

  {
    const frame = rect(2.5, 2.5, 21.5, 21.5, 3);
    /* the two halves of a quarter circle of radius 12 at (5.75, 5.75); g pulls them off the diagonal */
    const a = g => `M${5.75 + g} ${5.75 - g}H${17.75 + g}A12 12 0 0 1 ${n(14.24 + g)} ${n(14.24 - g)}Z`;
    const b = g => `M${5.75 - g} ${5.75 + g}L${n(14.24 - g)} ${n(14.24 + g)}A12 12 0 0 1 ${5.75 - g} ${17.75 + g}Z`;
    const seam = L([5.75, 5.75], [14.24, 14.24]);
    const edgeA = (s, b) => `M${s ? (b ? 4.5 : 5) : 5.75} 5.75H17.75A12 12 0 0 1 14.24 14.24`;
    const edgeB = 'M5.75 5.75V17.75A12 12 0 0 0 14.24 14.24';
    const g = .6;
    icon({
      name: 'corner-split', does: 'The two halves of the corner slide apart along the cut and close', src: 'own',
      keys: 'split corner, divide, separate, screen corner, edge zones, two actions, half, diagonal',
      act: 700,
      parts: [
        { style: 'line', line: frame },
        { style: 'solid', tones: ['normal'], solid: frame, cuts: [{ d: a(g), move: 'la' }, { d: b(g), move: 'lb' }] },
        /* duo: a ring for the frame, and two halves that touch, one full and one soft */
        { style: 'solid', tones: ['duotone', 'tritone'], solid: rect(3.25, 3.25, 20.75, 20.75, 2.5), width: 1.75 },
        { style: 'line', move: 'la', line: edgeA, body: a(0) },
        { style: 'line', move: 'lb', line: edgeB, body: b(0) },
        { style: 'line', tones: ['duotone', 'tritone'], move: 'lb', body: b(0) },
        { style: 'line', tones: ['duotone', 'tritone'], move: 'lb', body: b(0) },
        ink(seam, { style: 'line', move: 'seam' }),
        { style: 'solid', tones: ['duotone', 'tritone'], tone: 2, move: 'la', solid: a(0) },
        { style: 'solid', tones: ['duotone'], tone: 1, move: 'lb', solid: b(0) },
        { style: 'solid', tones: ['tritone'], tone: 3, move: 'lb', solid: b(0) },
      ],
      moves: {
        la: [[0, {}, 'io'], [260, { x: 1.25, y: 1.25 }, 'io'], [350, { x: 1.25, y: 1.25 }, 'io'], [600, { x: -.15, y: -.15 }, 'io'], [700, {}]],
        lb: [[0, {}, 'io'], [260, { x: -1.25, y: -1.25 }, 'io'], [350, { x: -1.25, y: -1.25 }, 'io'], [600, { x: .15, y: .15 }, 'io'], [700, {}]],
        seam: [[0, {}, 'io'], [260, { m: L([4.5, 4.5], [15.49, 15.49]) }, 'io'], [350, { m: L([4.5, 4.5], [15.49, 15.49]) }, 'io'], [600, { m: L([5.9, 5.9], [14.09, 14.09]) }, 'io'], [700, {}]]
      }
    });
  }

  {
    const panel = rect(2.5, 9, 15, 21.5, 2.5);
    const shadow = s => P([[9, 6], [9, 2.5], [21.5, 2.5], [21.5, 15], [18, 15]], R(s, 2), false);
    const knob = dot(8.75, 15.25, 2.5);
    icon({
      name: 'floating', does: 'The panel lifts off and its shadow stays', src: 'own',
      keys: 'float, overlay, popup, picture in picture, detach, window, elevate, dials',
      parts: [
        { tones: ['duotone', 'tritone'], style: 'line', body: rect(9, 2.5, 21.5, 15, 2) },
        ink(shadow, { tone: 3 }, 2.5),
        { move: 'lift', parts: [
          shape(panel, { cuts: [{ d: knob }] }),
          { tone: 2, style: 'line', fill: knob },
          { tone: 2, tones: ['duotone', 'tritone'], style: 'solid', solid: knob }
        ] }
      ],
      moves: { lift: [[0, {}, 'io'], [110, { x: 3, y: -3 }], [160, { x: 3, y: -3 }, 'io'], [310, { x: -.6, y: .6 }, 'io'], [450, {}], [500, {}]] }
    });
  }

  {
    const mid = dot(12, 12, 2.25);
    /* bold outlines of a full-size head clot, so bold draws a smaller one */
    const small = h => { const c = [0, 1].map(k => (h[0][k] + h[1][k] + h[2][k]) / 3); return h.map(p => [0, 1].map(k => n(c[k] + (p[k] - c[k]) * .9))); };
    const heads = [
      [0, -1, [[9, 6], [12, 2.5], [15, 6]]], [0, 1, [[9, 18], [12, 21.5], [15, 18]]],
      [-1, 0, [[6, 9], [2.5, 12], [6, 15]]], [1, 0, [[18, 9], [21.5, 12], [18, 15]]]
    ];
    icon({
      name: 'move', does: 'Four arrows push outward', src: 'Lucide move, redrawn',
      keys: 'drag, reposition, arrange, layout, position, pan, arrows, relocate',
      parts: [
        /* bold heads cover their own soft bodies: a disc behind the dot keeps duo apart from normal */
        { move: 'mid', fill: mid, solid: mid, body: (s, b) => dot(12, 12, b ? 4 : 2.25)(s) },
        ...heads.map(([, , h], i) => ({ tone: 2, style: 'solid', move: 'a' + i, solid: poly(h, .8) })),
        ...heads.map(([, , h], i) => ({ lit: true, style: 'line', move: 'a' + i, line: (s, b) => P(b ? small(h) : h, R(s, b ? 0 : .8)), body: P(h) }))
      ],
      moves: {
        mid: press(1, { s: .6 }),
        ...Object.fromEntries(heads.map(([x, y], i) => ['a' + i,
          [[0, {}, 'io'], [90, { x: -x * 1.4, y: -y * 1.4 }, 'out'], [240, { x: x * .2, y: y * .2 }, 'io'], [420, {}], [500, {}]]]))
      }
    });
  }

  {
    const u = s => s ? 'M4 9H9V14A3 3 0 0 0 15 14V9H20V14A8 7.5 0 0 1 4 14Z'
      : 'M4 10Q4 9 5 9H8Q9 9 9 10V14A3 3 0 0 0 15 14V10Q15 9 16 9H19Q20 9 20 10V14A8 7.5 0 0 1 4 14Z';
    const gap = s => L([4, 12.5], [9, 12.5]) + L([15, 12.5], [20, 12.5]);
    const poles = s => 'M4 11.75H9V13.25H4ZM15 11.75H20V13.25H15Z';
    const piece = rect(4, 2, 20, 5, 1.5);
    icon({
      name: 'magnet', does: 'A small piece snaps to the poles', src: 'Lucide magnet, redrawn',
      keys: 'snap, attract, magnetic, align, stick, pull, round numbers, horseshoe',
      parts: [
        shape(u, { cuts: [{ d: poles }] }),
        ink(gap, { style: 'line' }),
        { tone: 2, tones: ['duotone', 'tritone'], style: 'solid', solid: poles },
        { tone: 2, fill: piece, solid: piece, move: 'snap' },
        { style: 'line', tones: ['duotone', 'tritone'], body: u }
      ],
      moves: { snap: [[0, {}, 'io'], [90, { y: -1 }, 'in'], [190, { y: 4 }, 'out'], [235, { y: 3 }, 'io'], [280, { y: 4 }], [350, { y: 4 }, 'io'], [470, {}], [500, {}]] }
    });
  }

  {
    const disc = C(12, 12, 9.5);
    const half = k => s => s ? `M12 5.5a6.5 6.5 0 0 ${k > 0 ? 1 : 0} 0 13Z`
      : `M12 6.5Q12 5.5 ${12 + k} 5.6A6.5 6.5 0 0 ${k > 0 ? 1 : 0} ${12 + k} 18.4Q12 18.5 12 17.5Z`;
    const sweep = [[0, {}, 'io'], [200, { sx: -1 }], [290, { sx: -1 }, 'io'], [470, {}], [500, {}]];
    icon({
      name: 'theme', does: 'The dark half sweeps across to the other side', src: 'own',
      keys: 'appearance, contrast, dark mode, light mode, night, skin, colour scheme, style',
      parts: [
        shape(disc, { cuts: [{ d: half(-1), move: 'sweep' }] }),
        { tone: 2, style: 'line', move: 'sweep', fill: half(1) },
        { tone: 2, tones: ['duotone', 'tritone'], style: 'solid', move: 'sweep', solid: half(-1) }
      ],
      moves: { sweep }
    });
  }

  {
    const phone = rect(3.5, 8, 12.5, 21.5, 2.25);
    const speaker = rect(6.5, 10, 9.5, 11.5, .75);
    const arrow = s => 'M13 3A8 8 0 0 1 21 11' + L([18.5, 8.5], [21, 11], [22, 9.25]);
    icon({
      name: 'rotate-screen', does: 'The arrow sweeps as the phone turns flat and back', src: 'own',
      keys: 'orientation, auto rotate, landscape, portrait, turn phone, screen rotation, tilt, flip',
      act: 750,
      parts: [
        { move: 'turn', pivot: [8, 14.75], parts: [
          shape(phone, { cuts: [{ d: speaker }] }),
          { tone: 2, style: 'line', fill: speaker },
          { tone: 2, tones: ['duotone', 'tritone'], style: 'solid', solid: speaker }
        ] },
        ink(arrow, { move: 'arc', pivot: [13, 11] }, 2.25)
      ],
      moves: {
        turn: [[0, {}, 'io'], [150, { x: 3.5, y: -1.5, r: 45 }, 'io'], [300, { x: 3.5, y: -1.5, r: 94 }, 'io'], [360, { x: 3.5, y: -1.5, r: 90 }, 'io'], [460, { x: 3.5, y: -1.5, r: 90 }, 'io'], [610, { x: 3.5, y: -1.5, r: 45 }, 'io'], [730, { r: -3 }, 'io'], [750, {}]],
        arc: [[0, {}, 'out'], [140, { x: -.5, r: 12, s: .93 }, 'io'], [320, { x: -.6, r: 22, s: .91 }, 'io'], [460, { x: -.6, r: 22, s: .91 }, 'io'], [690, { x: -.4, r: 8, s: .95 }, 'io'], [750, {}]]
      }
    });
  }

  {
    const body = box(6.5, 2.5, 17.5, 21.5, 5.5);
    const stem = [[12, 6.5], [12, 14]], tip = [[9.25, 11], [12, 14], [14.75, 11]];
    const mark = s => L(...stem) + L(...tip);
    const cut = s => g(s ? 'M11 6H13V10.9L14.25 9.6L15.7 11L12 15L8.3 11L9.75 9.6L11 10.9Z'
      : 'M11 7a1 1 0 0 1 2 0V10.9L14 9.8Q15.5 9.5 15.7 11L12.8 14.5Q12 15.2 11.2 14.5L8.3 11Q8.5 9.5 10 9.8L11 10.9Z', s);
    const page = L([2, 8], [3.75, 8]) + L([2, 12], [3.75, 12]) + L([2, 16], [3.75, 16]) + L([20.25, 8], [22, 8]) + L([20.25, 12], [22, 12]) + L([20.25, 16], [22, 16]);
    icon({
      name: 'scroll', does: 'The wheel mark moves and the page slides', src: 'own',
      keys: 'scrolling, mouse wheel, swipe, down, natural scroll, page, navigate, touch',
      parts: [
        shape(body, { cuts: [{ d: cut, move: 'wheel' }] }),
        ink(mark, { style: 'line', move: 'wheel' }),
        { tone: 2, tones: ['duotone', 'tritone'], style: 'solid', move: 'wheel', solid: cut },
        ink(page, { extra: true, move: 'page' }, 1.75)
      ],
      moves: {
        wheel: [[0, {}, 'io'], [170, { y: 4 }], [200, { o: 0, y: 4 }], [230, { o: 0, y: -2 }, 'out'], [280, { y: -1 }, 'out'], [420, {}], [500, {}]],
        page: [[0, { o: 0 }], [30, { o: 0, y: 3 }], [60, { o: 1, y: 2 }, 'io'], [340, { y: -3 }], [430, { o: 0, y: -4 }], [500, { o: 0 }]]
      }
    });
  }

  {
    const hand = s => s ? 'M8 13V6A2 2 0 0 1 12 6V11C16 11.5 19 12 19 15C19 19 17 21.5 13.5 21.5C11 21.5 9.5 20.5 8 18.5L4.5 14L8 13Z'
      : 'M8 13V6A2 2 0 0 1 12 6V11C16 11.5 19 12 19 15C19 19 17 21.5 13.5 21.5C11 21.5 9.5 20.5 8 18.5L5 14.75C4 13 6 11.25 8 13Z';
    const wave = 'M4.25 9A6.5 6.5 0 0 1 5.5 2.5M14.5 2.5A6.5 6.5 0 0 1 15.75 9';
    icon({
      name: 'tap', does: 'The finger comes down, presses, and two rings leave the tip', src: 'Lucide pointer, redrawn',
      keys: 'touch, press, finger, click, hold, gesture, hand, select',
      act: 750,
      parts: [
        shape(hand, { move: 'push', pivot: [12, 21.5] }),
        ink(wave, { move: 'ring1', pivot: [10, 6] }, 2),
        ink(wave, { extra: true, move: 'ring2', pivot: [10, 6] }, 2)
      ],
      moves: {
        push: [[0, {}, 'io'], [120, { y: -1.5, r: -4 }, 'in'], [220, { y: .65, sy: .95 }, 'out'], [310, { y: .65, sy: .95 }, 'io'], [450, { y: -.3 }, 'io'], [580, {}], [750, {}]],
        ring1: [[0, {}, 'io'], [130, { s: .55, o: .3 }, 'in'], [220, { s: .55, o: .3 }, 'out'], [420, { s: 1.16, o: 1 }, 'io'], [680, {}], [750, {}]],
        ring2: [[0, { o: 0 }], [300, { o: 0 }], [301, { o: 0, s: .45 }, 'out'], [360, { o: 1, s: .65 }, 'out'], [620, { o: 0, s: 1.2 }], [630, { o: 0 }], [750, { o: 0 }]]
      }
    });
  }

  /* gesture: a looping stroke; the fingertip samples the same three curves */
  {
    const seg = [[[3.5, 19], [2.75, 11.5], [8, 4.75], [12.25, 7]], [[12.25, 7], [16.5, 9.25], [15, 17.25], [10.25, 16.25]], [[10.25, 16.25], [5.5, 15], [10, 9], [20.25, 9]]];
    const stroke = 'M3.5 19' + seg.map(([, a, b, c]) => 'C' + [a, b, c].map(p => p.join(' ')).join(' ')).join('');
    const loop = 'M10.25 16.25C6.75 15.4 8.5 11.5 13.8 9.9C15.25 13 13.75 17 10.25 16.25Z';
    const head = [[17, 5.5], [20.5, 9], [17, 12.5]];
    const at = (p, t) => [0, 1].map(k => { const u = 1 - t; return u * u * u * p[0][k] + 3 * u * u * t * p[1][k] + 3 * u * t * t * p[2][k] + t * t * t * p[3][k]; });
    const path = seg.flatMap(p => [.25, .5, .75, 1].map(t => at(p, t)));
    const run = path.map(([x, y], i) => [150 + (i + 1) * 40, { x: n(x - 3.5), y: n(y - 19) }]);
    const tip = (s, bold) => C(3.5, 19, bold ? 2.4 : 2);
    /* the same stroke, cut where its last curve reaches x */
    const upTo = x => {
      const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
      const cut = t => {
        const [p0, p1, p2, p3] = seg[2], a = mix(p0, p1, t), b = mix(p1, p2, t), c = mix(p2, p3, t), d = mix(a, b, t), e = mix(b, c, t);
        return [a, d, mix(d, e, t)].map(p => p.map(n));
      };
      let lo = 0, hi = 1;
      for (let i = 0; i < 30; i++) { const t = (lo + hi) / 2; if (cut(t)[2][0] < x) lo = t; else hi = t; }
      const part = cut(lo);
      return { d: stroke.slice(0, stroke.lastIndexOf('C')) + 'C' + part.map(p => p.join(' ')).join(' '), end: part[2] };
    };
    const short = (s, bold) => upTo(s ? (bold ? 18.7 : 19.5) : (bold ? 17.25 : 18.8)).d;
    const stem = upTo(14.75), [sx, sy] = stem.end;
    const bridge = `M${sx} ${n(sy - 1.25)}L16.25 7.9V10.4L${sx} ${n(sy + 1.25)}Z`;
    icon({
      name: 'gesture', does: 'A fingertip runs along the loop to the arrowhead, which nudges forward', src: 'own',
      keys: 'swipe, finger, touch, stroke, draw, motion, trackpad gesture, multi-touch',
      act: 1000,
      parts: [
        { tone: 1, tones: ['normal', 'duotone'], style: 'line', line: stroke, body: loop },
        { tone: 1, tones: ['tritone'], style: 'line', line: short, body: loop },
        { tone: 1, tones: ['normal', 'duotone'], style: 'solid', solid: upTo(18).d, width: 2.5 },
        { tone: 1, tones: ['tritone'], style: 'solid', solid: stem.d, width: 2.5 },
        { tone: 1, tones: ['tritone'], style: 'solid', solid: bridge },
        { move: 'nudge', parts: [
          { tone: 2, style: 'line', line: s => P(head, R(s, 1), false) },
          { tone: 2, style: 'solid', solid: s => P([[16.25, 4.5], [21.75, 9], [16.25, 13.5]], R(s, .75)) }
        ] },
        { extra: true, tone: 1, solidTone: 2, move: 'finger', fill: tip, solid: tip }
      ],
      moves: {
        finger: [[0, { o: 0 }], [60, { o: 0, s: 1.1 }, 'out'], [150, {}], ...run, [720, { x: 16.75, y: -10 }, 'out'], [820, { x: 16.75, y: -10, o: 0 }], [830, { o: 0 }], [1000, { o: 0 }]],
        nudge: [[0, {}], [590, {}, 'out'], [700, { x: 1 }, 'io'], [800, { x: -.3 }, 'io'], [900, {}], [1000, {}]]
      }
    });
  }

  {
    /* sharp is drawn a little shorter, so its two acute tips stay inside */
    const cursor = s => P(s ? [[9, 9], [19.8, 13], [15.25, 15], [13, 19.8]] : [[9, 9], [21.5, 13.5], [16, 15.5], [14, 21.5]], R(s, 1));
    const ticks = L([9, 2.25], [9, 5.5]) + L([2.25, 9], [5.5, 9]) + L([4, 4], [6.25, 6.25]) + L([14, 4], [11.75, 6.25]) + L([4, 14], [6.25, 11.75]);
    icon({
      name: 'pointer', does: 'The arrow dips towards its tip and the click marks flash outward and settle', src: 'own',
      keys: 'cursor, click, mouse pointer, select, arrow cursor, gestures, point, interact',
      act: 750,
      parts: [
        shape(cursor, { move: 'dip' }),
        ink(ticks, { move: 'click', pivot: [9, 9] }, 2)
      ],
      moves: {
        dip: [[0, {}, 'in'], [130, { x: -1.25, y: -1.25 }, 'out'], [300, { x: .2, y: .2 }, 'io'], [420, {}], [750, {}]],
        click: [[0, {}], [130, {}, 'io'], [200, { s: .65 }, 'out'], [360, { s: 1.04 }, 'io'], [480, {}], [750, {}]]
      }
    });
  }

  {
    const head = C(17.5, 6.5, 3.5);
    const seg = [L([3.5, 21], [3.75, 19]), 'M4.5 16Q5 14.25 6 13', 'M8.25 10.5Q10 8.75 12.25 8'];
    const at = (x, y) => ({ x: n(x - 17.5), y: n(y - 6.5) });
    icon({
      name: 'laser-trail', does: 'The dot runs back along the curve and forward again with its trail stretching behind it', src: 'own',
      keys: 'trail, laser pointer, path, motion, tail, comet, streak, trace',
      act: 800,
      parts: [
        ...seg.map((d, i) => ink(d, { tone: i < 1 ? 3 : 2, move: 's' + i }, 2 + i * .5)),
        { style: 'line', tones: ['duotone', 'tritone'], move: 'run', halo: true, body: C(17.5, 6.5, 5) },
        { move: 'run', lit: true, fill: head, solid: head },
        { extra: true, tone: 2, move: 'wake', line: s => 'M3.5 21C3.5 12 9 7 17.5 6.5', solid: s => 'M3.5 21C3.5 12 9 7 17.5 6.5', width: 1.5 }
      ],
      moves: {
        run: [[0, {}, 'io'], [100, at(11.75, 7.75), 'io'], [200, at(7.3, 10.55), 'io'], [300, at(4.1, 18), 'io'], [370, at(4.1, 18), 'io'], [460, at(7.3, 10.55), 'io'], [550, at(11.75, 7.75), 'io'], [660, { x: .6, y: -.2 }, 'io'], [780, {}], [800, {}]],
        s2: [[0, {}], [70, {}, 'in'], [130, { o: 0 }], [560, { o: 0 }, 'out'], [650, {}], [800, {}]],
        s1: [[0, {}], [150, {}, 'in'], [210, { o: 0 }], [480, { o: 0 }, 'out'], [570, {}], [800, {}]],
        s0: [[0, {}], [220, {}, 'in'], [280, { o: 0 }], [400, { o: 0 }, 'out'], [490, {}], [800, {}]],
        wake: [[0, { o: 0 }], [330, { o: 0, d: .15 }], [360, { o: 1, d: .22 }, 'io'], [640, { o: 1, d: 1 }], [750, { o: 0, d: 1 }], [800, { o: 0 }]]
      }
    });
  }

  /* scissors: Lucide's two blades, each a handle ring and one straight edge through the rivet at 12,12 */
  {
    const ring = y => C(6, y, 3); /* handles stay round in sharp, as the lens and the shackle do */
    const shank = y => L([8.12, y], [12, 12]);
    const upper = shank(8.12) + L([14.8, 14.8], [20, 20]);
    const lower = L([20, 4], [8.12, 15.88]);
    /* solid: each blade is a wedge from the rivet to its point */
    const wedge = m => s => P([[10.6, m(13.4)], [13.4, m(10.6)], [20.75, m(20.75)]], s ? 0 : .8);
    const dashes = L([14.5, 12], [15.75, 12]) + L([17.75, 12], [19, 12]) + L([21, 12], [22.25, 12]);
    /* shut, the blades draw in a little so that handles and points stay inside the picture */
    const snip = k => [[0, {}, 'io'], [130, { r: 10 * k, s: .95 }, 'in'], [210, { r: -25 * k, s: .85 }], [280, { r: -25 * k, s: .85 }, 'io'], [360, { r: 8 * k, s: .96 }, 'io'], [480, {}], [500, {}]];
    const up = { move: 'upper', pivot: [12, 12] }, down = { move: 'lower', pivot: [12, 12] };
    icon({
      name: 'scissors', does: 'The blades open and snip shut along a dotted line', src: 'Lucide scissors, redrawn',
      keys: 'cut, snip, trim, clip, crop, shears, divide, coupon',
      parts: [
        { ...up, style: 'line', body: ring(6), line: ring(6) + upper },
        /* the lower ring stays full strength: a soft outline on its own soft body reads as two rings */
        { ...down, style: 'line', body: ring(18), line: ring(18) },
        { ...down, tone: 2, style: 'line', line: lower },
        { ...up, style: 'solid', solid: ring(6) + shank(8.12), width: 3 },
        { ...up, style: 'solid', solid: wedge(y => y) },
        { ...down, tone: 2, style: 'solid', solid: ring(18) + shank(15.88), width: 3 },
        { ...down, tone: 2, style: 'solid', solid: wedge(y => n(24 - y)) },
        { extra: true, tone: 3, move: 'dashes', line: dashes, solid: dashes, width: 1.75 }
      ],
      moves: {
        upper: snip(1), lower: snip(-1),
        dashes: [[0, { o: 0 }], [60, { o: 1 }], [360, { o: 1 }], [440, { o: 0 }], [500, { o: 0 }]]
      }
    });
  }
}
