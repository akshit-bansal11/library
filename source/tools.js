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
    const when = i => Math.round(60 + 300 * len[i] / len[len.length - 1]);
    const line = s => L(...round);
    const pieces = s => band(round, 2, s, 2);
    const screen = rect(2.5, 3.5, 21.5, 20.5, 3);
    const pen = s => P([[6, 15], [6.5, 12.75], [8.75, 10.5], [10.5, 12.25], [8.25, 14.5]], R(s, .4));
    const halo = s => P([[4.75, 16.25], [5.5, 12.25], [8.75, 9], [12, 12.25], [8.75, 15.5]], R(s, 1));
    const moves = {
      ink: draw(60, 360),
      pen: [[0, { o: 0 }], [40, { o: 0 }], ...round.map((p, i) => [when(i), { x: n(p[0] - 6), y: n(p[1] - 15) }]), [440, { x: 12.5, y: -8, o: 0 }], [500, { o: 0 }]]
    };
    for (let i = 0; i < 6; i++) moves['seg' + i] = [[0, {}], [20, { o: 0 }], [when(2 * i), { o: 0 }], [when(2 * i) + 40, {}], [500, {}]];
    icon({
      name: 'annotate', does: 'A pen writes the line on the screen, then lifts off', src: 'own',
      keys: 'draw, markup, note on screen, write, scribble, telestrator, mark, highlight',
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

  /* paperclip: slides onto the edge of a sheet and grips it */
  {
    const inner = 'M16 6L7.6 14.6A2 2 0 0 0 10.4 17.4L18.8 8.8';
    const outer = 'M18.8 8.8A4 4 0 1 0 13.2 3.2L4.8 11.8A6 6 0 1 0 13.3 20.2L21.6 11.7';
    const sheet = s => P([[4, 22], [4, 13], [20, 13], [20, 22]], R(s, 1.5), false);
    icon({
      name: 'paperclip', does: 'The clip slides onto a sheet of paper and grips it, then the sheet leaves', src: 'Lucide paperclip',
      keys: 'paperclip, attach, attachment, copy, paste, clipboard, clip, file',
      act: 1000,
      parts: [
        { move: 'clip', parts: [
          { tone: 1, body: outer, line: outer, solid: outer, width: 3.25 },
          { tone: 2, line: inner, solid: inner, width: 3 }
        ] },
        { extra: true, tone: 3, move: 'sheet', line: sheet, solid: sheet, width: 1.75 }
      ],
      moves: {
        clip: [[0, {}, 'io'], [200, { s: .75, y: -2.5 }, 'io'], [440, { s: .75, y: 1.5 }], [760, { s: .75, y: 1.5 }, 'io'], [960, {}], [1000, {}]],
        sheet: [[0, { o: 0 }], [80, { o: 0, y: 1 }, 'out'], [240, { o: 1 }], [640, { o: 1 }, 'in'], [780, { o: 0, y: 1 }], [1000, { o: 0 }]]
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
        write: [[0, {}, 'io'], [90, { y: .5 }, 'io'], [160, { x: 1, y: -.5 }, 'io'], [230, { x: 1.75, y: .5 }, 'io'], [320, { x: 3 }, 'io'], [460, {}], [500, {}]],
        mark: [[0, { o: 0 }], [40, { o: 0, d: 0 }], [70, { o: 0, d: 0 }], [100, { d: .1 }], [320, {}], [400, {}], [480, { o: 0 }], [500, { o: 0 }]]
      }
    });
  }

  {
    const barrel = poly([[8, 11], [15.5, 3.5], [20.5, 8.5], [13, 16]], 1.5);
    const tip = poly([[8, 11], [13, 16], [10.5, 17], [6, 17.5], [7, 13]], .5);
    const mark = L([4, 21], [11, 21]);
    icon({
      name: 'highlighter', does: 'The marker drags a wide band', src: 'Lucide highlighter, redrawn',
      keys: 'marker, highlight, emphasize, mark text, fluorescent, annotate text, stabilo pen, study',
      parts: [
        { move: 'drag', parts: [shape(barrel), ...fillAll(tip)] },
        /* line styles cannot set a stroke width, so the band is three strokes drawn together */
        ...[20.25, 21, 21.75].map(y => ({ tone: 2, style: 'line', move: 'band', line: L([4, y], [11, y]) })),
        ink(mark, { style: 'solid', move: 'band' }, 3)
      ],
      moves: {
        drag: [[0, {}, 'io'], [90, { x: -4 }], [370, { x: 2.5 }, 'io'], [470, {}], [500, {}]],
        band: [[0, {}], [40, { o: 0 }], [90, { o: 0, d: 0 }], [120, { d: .11 }], [370, {}], [500, {}]]
      }
    });
  }

  {
    const ends = [dot(5, 19, 2.5), dot(19, 5, 2.5)];
    const run = L([7, 17], [17, 7]);
    icon({
      name: 'line', does: 'The line draws from end to end', src: 'own',
      keys: 'straight line, segment, ruler, draw line, connector, shape, stroke, path',
      parts: [
        plate,
        { fill: ends[0], solid: ends[0] },
        { fill: ends[1], solid: ends[1], move: 'end', pivot: [19, 5] },
        ink(run, { move: 'run' })
      ],
      moves: { run: draw(50, 320), end: [[0, {}], [30, { o: 0 }], [310, { o: 0, s: .8 }, 'out'], [380, { s: 1.2 }, 'io'], [460, {}], [500, {}]] }
    });
  }

  {
    const head = s => P([[10, 5], [19, 5], [19, 14]], R(s, 2), false);
    const tri = poly([[8.5, 4], [20, 4], [20, 15.5]], 1.5);
    const shaft = L([5, 19], [19, 5]);
    icon({
      name: 'arrow', does: 'The shaft draws, the head arrives last', src: 'Lucide arrow-up-right',
      keys: 'pointer arrow, direction, up right, draw arrow, indicate, external, diagonal, shape',
      parts: [
        plate,
        ink(shaft, { tone: 1, move: 'shaft', style: 'line' }),
        ink(s => L([5, 19], s ? [14.25, 9.75] : [13.4, 10.6]), { tone: 1, move: 'shaft', style: 'solid' }),
        { move: 'head', parts: [
          { tone: 2, line: head },
          { tone: 2, solid: tri }
        ] }
      ],
      moves: { shaft: draw(40, 260), head: [[0, {}], [30, { o: 0 }], [250, { o: 0, x: -4, y: 4 }, 'out'], [340, { x: .8, y: -.8 }, 'io'], [430, {}], [500, {}]] }
    });
  }

  {
    const panel = rect(3, 5, 21, 19, 2.5);
    icon({
      name: 'rectangle', does: 'The outline is dragged out from one corner', src: 'Lucide rectangle-horizontal, redrawn',
      keys: 'shape, box, square, draw rectangle, frame, region, area, outline',
      parts: [
        { move: 'grow', pivot: [3, 5], parts: [shape(panel, { tone: 2, solidTone: 1, cuts: [{ d: dot(17.5, 15.5, 1.75) }] })] },
        { style: 'line', fill: dot(3.5, 5.5, 2) },
        { style: 'line', move: 'corner', fill: dot(20.5, 18.5, 2) },
        { tone: 2, style: 'solid', tones: ['duotone', 'tritone'], move: 'corner', solid: dot(17.5, 15.5, 1.75) }
      ],
      moves: {
        grow: [[0, {}], [30, { o: 0, sx: .4, sy: .4 }], [80, { sx: .4, sy: .4 }, 'io'], [330, { sx: 1.05, sy: 1.07 }, 'io'], [430, {}], [500, {}]],
        corner: [[0, {}], [30, { o: 0, x: -10.2, y: -7.8 }], [80, { x: -10.2, y: -7.8 }, 'io'], [330, { x: .9, y: 1 }, 'io'], [430, {}], [500, {}]]
      }
    });
  }

  {
    const oval = 'M12 5a9 7 0 0 1 0 14a9 7 0 0 1 0-14Z';
    const hs = [[3, 12], [21, 12]], inner = [[6.5, 12], [17.5, 12]];
    const at = a => n(12 + 13 * Math.sin(a * Math.PI / 180)) + ' ' + n(12 - 13 * Math.cos(a * Math.PI / 180));
    const wedges = Array.from({ length: 8 }, (_, i) => `M12 12L${at(i * 45 - 2)}A13 13 0 0 1 ${at(i * 45 + 47)}Z`);
    icon({
      name: 'ellipse', does: 'The outline draws round', src: 'own',
      keys: 'oval, circle, shape, round, draw ellipse, ring, outline, loop',
      parts: [
        { style: 'line', line: oval, body: oval, move: 'round' },
        /* solid is swept in clockwise: eight extra wedge holes go away one after another */
        { style: 'solid', solid: oval, cuts: [
          ...inner.map(([x, y], i) => ({ d: dot(x, y, 1.75), move: 'h' + i, pivot: [x, y] })),
          ...wedges.map((d, i) => ({ extra: true, d, move: 'w' + i }))
        ] },
        ...hs.map(([x, y], i) => ({ style: 'line', move: 'h' + i, pivot: [x, y], fill: dot(x, y, 2) })),
        ...inner.map(([x, y], i) => ({ tone: 2, style: 'solid', tones: ['duotone', 'tritone'], move: 'h' + i, pivot: [x, y], solid: dot(x, y, 1.75) }))
      ],
      moves: {
        round: [[0, {}], [20, { o: 0 }], [40, { o: 0, d: 0 }], [60, { o: 0, d: 0 }, 'io'], [100, { d: .06 }, 'io'], [390, {}], [500, {}]],
        h0: popAt(330), h1: popAt(210),
        ...Object.fromEntries(wedges.map((_, i) => ['w' + i, [[0, { o: 0 }], [30, {}], [60 + i * 40, {}], [95 + i * 40, { o: 0 }], [500, { o: 0 }]]]))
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
        rub: [[0, {}, 'io'], [70, { x: 1.75 }, 'io'], [150, { x: -1.5 }, 'io'], [230, { x: 1.75 }, 'io'], [310, { x: -1.5 }, 'io'], [420, {}], [500, {}]],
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
      name: 'laser', does: 'The beam shoots across, the dot lights and the splash flies off', src: 'own',
      keys: 'laser pointer, point, red dot, spotlight, presentation, beam, aim, show',
      parts: [
        { style: 'line', tones: ['duotone', 'tritone'], body: C(17, 12, 4), halo: true, move: 'dot', pivot: [17, 12] },
        ink(wall, { tone: 3 }, 2.5),
        ink(beam, { tone: 1, move: 'beam' }),
        { tone: 2, lit: true, move: 'dot', pivot: [17, 12], fill: head, solid: head },
        ...marks.map((m, i) => ink(L(...m), { move: 'm' + i }))
      ],
      moves: {
        beam: draw(40, 190),
        dot: [[0, {}], [20, { o: 0 }], [180, { o: 0 }, 'out'], [240, { s: 1.3 }, 'io'], [330, {}], [500, {}]],
        ...Object.fromEntries(marks.map(([a, b], i) => {
          const x = n(a[0] - b[0]), y = n(a[1] - b[1]);
          return ['m' + i, [[0, {}], [20, { o: 0 }], [220, { o: 0, x, y }, 'out'], [320, { x: n(-x * .25), y: n(-y * .25) }, 'io'], [420, {}], [500, {}]]];
        }))
      }
    });
  }

  {
    const body = poly([[2, 18.5], [10, 10.5], [13.5, 14], [5.5, 22]], 1.5);
    const button = dot(7.75, 16.25, 1.25);
    const beam = L([13.25, 10.75], [15.75, 8.25]);
    icon({
      name: 'laser-pen', does: 'A beam shoots from the pen and the dot lands', src: 'own',
      keys: 'laser pointer, pointer pen, presentation, beam, remote, red dot, stylus, present',
      parts: [
        { move: 'kick', parts: [
          shape(body, { cuts: [{ d: button }] }),
          { tone: 2, style: 'line', fill: button },
          { tone: 2, tones: ['duotone', 'tritone'], style: 'solid', solid: button }
        ] },
        ink(beam, { move: 'beam' }, 2.25),
        { tone: 2, move: 'land', pivot: [19, 5], fill: C(19, 5, 2.75), solid: C(19, 5, 3) }
      ],
      moves: {
        kick: [[0, {}], [60, {}, 'out'], [110, { x: -1, y: 1 }, 'io'], [220, {}], [500, {}]],
        beam: draw(90, 220),
        land: [[0, {}], [30, { o: 0 }], [220, { o: 0 }, 'out'], [290, { s: 1.3 }, 'io'], [400, {}], [500, {}]]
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
      name: 'sign', does: 'A signature writes itself above the line', src: 'own',
      keys: 'signature, autograph, sign document, contract, esign, handwriting, approve, agreement',
      parts: [
        plate,
        ink(base, { tone: 1 }),
        ink(name, { move: 'write' })
      ],
      moves: { write: [[0, {}], [20, { o: 0 }], [40, { o: 0, d: 0 }], [70, { d: .05 }, 'io'], [440, {}], [500, {}]] }
    });
  }

  {
    const run = 'M10 20H14.5A5.25 5.25 0 0 0 14.5 9.5H4.5';
    const tri = poly([[2.5, 9.5], [9.5, 3], [9.5, 16]], 1.5);
    icon({
      name: 'undo', does: 'The arrow draws back round to its head', src: 'Lucide undo-2, redrawn',
      keys: 'revert, back, reverse, rollback, previous step, cancel change, return, history',
      parts: [
        plate,
        ink(run, { tone: 1, move: 'run' }),
        { move: 'head', pivot: [6, 9.5], parts: [
          { tone: 2, style: 'line', line: s => P([[9, 4.5], [4, 9.5], [9, 14.5]], R(s, 1), false) },
          { tone: 2, style: 'solid', solid: tri }
        ] }
      ],
      moves: { run: draw(40, 320), head: [[0, {}], [30, { o: 0 }], [290, { o: 0, x: 3 }, 'out'], [390, { x: -.5 }, 'io'], [460, {}], [500, {}]] }
    });
  }

  {
    const spots = [[12, 6.75], [17, 17], [6.75, 17]];
    const tri = poly([[12, 2.5], [17, 10.5], [7, 10.5]], 1.2);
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
    icon({
      name: 'palette', does: 'Paint dots appear in turn', src: 'Lucide palette, redrawn',
      keys: 'colour, color, paint, theme, art, appearance, swatches, design',
      parts: [
        shape(board, { cuts: spots.map(([x, y], i) => ({ d: dot(x, y, 1.6), move: 'd' + i, pivot: [x, y] })) }),
        ...spots.map(([x, y], i) => ({ tone: 2, style: 'line', move: 'd' + i, pivot: [x, y], fill: dot(x, y, 1.4) })),
        ...spots.map(([x, y], i) => ({ tone: i === 1 ? 3 : 2, tones: ['duotone', 'tritone'], style: 'solid', move: 'd' + i, pivot: [x, y], solid: dot(x, y, 1.6) }))
      ],
      moves: { d0: popAt(80), d1: popAt(180), d2: popAt(280) }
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
    const t = poly([[2.5, 4], [15.5, 4], [15.5, 8.5], [11, 8.5], [11, 20], [7, 20], [7, 8.5], [2.5, 8.5]], .8);
    const caret = L([20, 4], [20, 20]);
    icon({
      name: 'text', does: 'The letter types in behind a cursor', src: 'Lucide type, redrawn',
      keys: 'type, font, letter, typography, text size, writing, input, t',
      parts: [
        shape(t, { move: 'letter' }),
        ink(caret, { move: 'caret' }, 2.25)
      ],
      moves: {
        letter: [[0, {}], [30, { o: 0 }], [190, { o: 0, s: .85 }, 'out'], [250, { s: 1.05 }, 'io'], [320, {}], [500, {}]],
        caret: [[0, {}, 'io'], [90, { x: -16 }], [170, { x: -16 }, 'out'], [240, {}], [300, {}], [301, { o: 0 }], [370, { o: 0 }], [371, {}], [500, {}]]
      }
    });
  }

  {
    const strokes = [L([4.5, 8.75], [21, 8.75]), L([3, 15.25], [19.5, 15.25]), L([10.5, 2.5], [7.5, 21.5]), L([16.5, 2.5], [13.5, 21.5])];
    const mid = s => P([[9.5, 8.75], [15.5, 8.75], [14.5, 15.25], [8.5, 15.25]]);
    icon({
      name: 'hash', does: 'The four strokes draw in turn', src: 'Lucide hash',
      keys: 'number, pound, hashtag, version, channel, tag, count, sharp sign',
      parts: [
        { tones: ['duotone', 'tritone'], body: mid, style: 'line' },
        { tone: 3, tones: ['duotone', 'tritone'], style: 'solid', solid: mid },
        ...strokes.map((d, i) => ink(d, { tone: i < 2 ? 1 : 2, move: 'h' + i }, 3.25))
      ],
      moves: { h0: draw(40, 150), h1: draw(110, 220), h2: draw(180, 320), h3: draw(250, 420) }
    });
  }

  {
    const label = poly([[3, 3], [12.5, 3], [21.5, 12], [12, 21.5], [3, 12.5]], 1.75);
    const price = [[10, 15], [11.25, 13.75], [12.5, 12.5], [13.75, 11.25], [15, 10]];
    const moves = {
      swing: [[0, {}, 'io'], [100, { r: 14 }, 'io'], [220, { r: -10 }, 'io'], [330, { r: 5 }, 'io'], [430, {}], [500, {}]],
      price: draw(160, 380)
    };
    for (let i = 0; i < 4; i++) moves['p' + i] = [[0, {}], [30, { o: 0 }], [180 + i * 55, { o: 0 }], [210 + i * 55, {}], [500, {}]];
    icon({
      name: 'tag', does: 'The tag swings from its hole and the price line writes itself', src: 'Lucide tag, redrawn',
      keys: 'label, price, sale, category, sticker, discount, badge, mark',
      parts: [
        { move: 'swing', pivot: [7.75, 7.75], parts: [
          shape(label, { cuts: [{ d: dot(7.75, 7.75, 1.75) }, ...[0, 1, 2, 3].map(i => ({ d: s => band(price, 2, s)[i], move: 'p' + i }))] }),
          { tone: 2, style: 'line', fill: dot(7.75, 7.75, 1.4) },
          ink(L(price[0], price[4]), { style: 'line', move: 'price' }),
          { tone: 2, tones: ['duotone', 'tritone'], style: 'solid', solid: s => band(price, 2, s).join('') + g(dot(7.75, 7.75, 1.75), s), move: 'price' }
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
      name: 'rows', does: 'Rows slide in under each other', src: 'Lucide rows-3, redrawn',
      keys: 'list, lines, stack, layout, table rows, horizontal, items, view',
      parts: [
        shape(bar(17.5), { move: 'r2' }),
        shape(bar(10), { move: 'r1', tone: 2 }),
        shape(bar(2.5), { move: 'r0' })
      ],
      moves: {
        r0: [[0, {}], [30, { o: 0, y: -2 }], [60, { o: 0, y: -2 }, 'out'], [170, {}], [500, {}]],
        r1: [[0, {}], [30, { o: 0, y: -7.5 }], [170, { o: 0, y: -7.5 }, 'out'], [200, { y: -5 }, 'out'], [300, {}], [500, {}]],
        r2: [[0, {}], [30, { o: 0, y: -7.5 }], [290, { o: 0, y: -7.5 }, 'out'], [320, { y: -5 }, 'out'], [430, {}], [500, {}]]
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
    const tiles = [[3, 3, 10, 13, -2, 0], [14, 3, 21, 8, 0, -2], [14, 12, 21, 21, 2, 0], [3, 17, 10, 21, 0, 2]];
    icon({
      name: 'dashboard', does: 'The panels slide into place', src: 'Lucide layout-dashboard, redrawn',
      keys: 'overview, panels, widgets, home screen, admin, overlays, summary, layout',
      parts: tiles.map(([x, y, X, Y], i) => shape(rect(x, y, X, Y, 1.75), { tone: i === 1 || i === 3 ? 2 : 1, move: 'p' + i })),
      moves: Object.fromEntries(tiles.map(([, , , , x, y], i) => ['p' + i,
        [[0, {}], [30, { o: 0, x, y }], [50 + i * 70, { o: 0, x, y }, 'out'], [120 + i * 70, { x: -x / 10, y: -y / 10 }, 'io'], [220 + i * 70, {}], [500, {}]]]))
    });
  }

  {
    const top = poly([[12, 2.5], [21.5, 7.5], [12, 12.5], [2.5, 7.5]], 1.5);
    const chev = y => s => s ? L([3, y], [12, y + 4.75], [21, y]) : P([[3, y], [12, y + 4.75], [21, y]], 1.5, false);
    icon({
      name: 'layers', does: 'The top sheet lifts and the others follow', src: 'Lucide layers',
      keys: 'stack, profiles, sheets, levels, arrange, overlap, depth, groups',
      parts: [
        shape(top, { move: 'a' }),
        ink(chev(12), { move: 'b' }),
        ink(chev(16.5), { tone: 3, move: 'c' })
      ],
      moves: { a: press(1, { y: -1.75 }), b: [[0, {}], [70, {}, 'out'], [170, { y: -1.5 }, 'io'], [320, {}], [500, {}]], c: [[0, {}], [140, {}, 'out'], [240, { y: -1.25 }, 'io'], [400, {}], [500, {}]] }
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
    const appear = [[0, {}], [20, { o: 0 }], [60, { o: 0 }, 'out'], [130, {}]];
    const part = k => [...appear, [300, {}, 'out'], [370, { x: k, y: -k }, 'io'], [460, {}], [500, {}]];
    const cutPart = k => [...appear.slice(0, 3), [130, { x: -k, y: k }], [220, { x: -k, y: k }, 'io'], [340, { x: k * .7, y: -k * .7 }, 'io'], [450, {}], [500, {}]];
    const g = .6;
    icon({
      name: 'corner-split', does: 'The corner zone appears, a line divides it and the halves part', src: 'own',
      keys: 'split corner, divide, separate, screen corner, edge zones, two actions, half, diagonal',
      parts: [
        { style: 'line', line: frame },
        { style: 'solid', tones: ['normal'], solid: frame, cuts: [{ d: a(g), move: 'sa' }, { d: b(g), move: 'sb' }] },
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
      moves: { la: part(.7), lb: part(-.7), sa: cutPart(g), sb: cutPart(-g), seam: draw(140, 280) }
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
      moves: { lift: [[0, {}, 'io'], [110, { x: 3, y: -3 }], [160, { x: 3, y: -3 }, 'io'], [310, { x: -1.5, y: 1.5 }, 'io'], [450, {}], [500, {}]] }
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
          [[0, {}, 'io'], [90, { x: -x, y: -y }, 'out'], [240, { x: x * .8, y: y * .8 }, 'io'], [420, {}], [500, {}]]]))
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
    const arrow = s => 'M13 3A8 8 0 0 1 21 11' + L([18.5, 8.5], [21, 11], [22.75, 8]);
    icon({
      name: 'rotate-screen', does: 'The phone turns flat and back', src: 'own',
      keys: 'orientation, auto rotate, landscape, portrait, turn phone, screen rotation, tilt, flip',
      parts: [
        { move: 'turn', pivot: [8, 14.75], parts: [
          shape(phone, { cuts: [{ d: speaker }] }),
          { tone: 2, style: 'line', fill: speaker },
          { tone: 2, tones: ['duotone', 'tritone'], style: 'solid', solid: speaker }
        ] },
        ink(arrow, { move: 'arc' }, 2.25)
      ],
      moves: {
        turn: [[0, {}, 'io'], [190, { r: 90 }], [300, { r: 90 }, 'io'], [470, {}], [500, {}]],
        arc: draw(40, 210)
      }
    });
  }

  {
    const body = box(6.5, 2.5, 17.5, 21.5, 5.5);
    const stem = [[12, 6.5], [12, 14]], tip = [[9.25, 11], [12, 14], [14.75, 11]];
    const mark = s => L(...stem) + L(...tip);
    const cut = s => g(s ? 'M11 6H13V10.9L14.25 9.6L15.7 11L12 15L8.3 11L9.75 9.6L11 10.9Z'
      : 'M11 7a1 1 0 0 1 2 0V10.9L14 9.8Q15.5 9.5 15.7 11L12.8 14.5Q12 15.2 11.2 14.5L8.3 11Q8.5 9.5 10 9.8L11 10.9Z', s);
    const page = L([1.5, 8], [3.5, 8]) + L([1.5, 12], [3.5, 12]) + L([1.5, 16], [3.5, 16]) + L([20.5, 8], [22.5, 8]) + L([20.5, 12], [22.5, 12]) + L([20.5, 16], [22.5, 16]);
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
      name: 'tap', does: 'The finger presses and one ring leaves', src: 'Lucide pointer, redrawn',
      keys: 'touch, press, finger, click, hold, gesture, hand, select',
      parts: [
        shape(hand, { move: 'push' }),
        ink(wave, { move: 'ring', pivot: [10, 6] }, 2)
      ],
      moves: {
        push: [[0, {}, 'io'], [90, { y: -1.5 }, 'in'], [180, { y: 1.5 }, 'io'], [330, {}], [500, {}]],
        ring: [[0, {}], [40, { o: 0, s: .5 }], [170, { o: 0, s: .5 }, 'out'], [260, {}], [330, { s: 1.35, o: 0 }], [370, { o: 0 }], [470, {}], [500, {}]]
      }
    });
  }

  {
    const cursor = poly([[9, 9], [21.5, 13.5], [16, 15.5], [14, 21.5]], 1);
    const ticks = L([9, 1.5], [9, 5.5]) + L([1.5, 9], [5.5, 9]) + L([3.5, 3.5], [6.25, 6.25]) + L([14.5, 3.5], [11.75, 6.25]) + L([3.5, 14.5], [6.25, 11.75]);
    icon({
      name: 'pointer', does: 'The pointer moves in and clicks', src: 'own',
      keys: 'cursor, click, mouse pointer, select, arrow cursor, gestures, point, interact',
      parts: [
        shape(cursor, { move: 'come', pivot: [9, 9] }),
        ink(ticks, { move: 'click', pivot: [9, 9] }, 2)
      ],
      moves: {
        come: [[0, {}], [20, { o: 0, x: 2, y: 2 }], [50, { x: 2, y: 2 }, 'out'], [220, {}, 'in'], [270, { s: .75 }, 'out'], [350, {}], [500, {}]],
        click: [[0, {}], [20, { o: 0, s: .4 }], [260, { o: 0, s: .4 }, 'out'], [340, { s: 1.04 }, 'io'], [430, {}], [500, {}]]
      }
    });
  }

  {
    const head = C(17.5, 6.5, 3.5);
    const seg = [L([3.5, 21], [3.75, 19]), 'M4.5 16Q5 14.25 6 13', 'M8.25 10.5Q10 8.75 12.25 8'];
    const at = (x, y) => ({ x: n(x - 17.5), y: n(y - 6.5) });
    const lay = t => [[0, {}], [20, { o: 0 }], [t, { o: 0 }], [t + 30, {}], [500, {}]];
    icon({
      name: 'laser-trail', does: 'The laser dot travels a curve and its trail fades behind it', src: 'own',
      keys: 'trail, laser pointer, path, motion, tail, comet, streak, trace',
      parts: [
        ...seg.map((d, i) => ink(d, { tone: i < 1 ? 3 : 2, move: 's' + i }, 2 + i * .5)),
        { style: 'line', tones: ['duotone', 'tritone'], move: 'run', halo: true, body: C(17.5, 6.5, 5) },
        { move: 'run', lit: true, fill: head, solid: head },
        { extra: true, tone: 2, move: 'wake', line: s => 'M3.5 21C3.5 12 9 7 17.5 6.5', solid: s => 'M3.5 21C3.5 12 9 7 17.5 6.5', width: 1.5 }
      ],
      moves: {
        run: [[0, {}], [20, { o: 0, ...at(3.5, 20) }], [50, at(3.5, 20)], [100, at(4.25, 15.5)], [160, at(6.5, 11.5)], [230, at(10.5, 8.5)], [320, {}], [500, {}]],
        s0: lay(110), s1: lay(170), s2: lay(250),
        wake: [[0, { o: 0 }], [30, { o: 0, d: 0 }], [50, { o: 0, d: 0 }], [80, { d: .1 }], [320, {}], [440, { o: 0 }], [500, { o: 0 }]]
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
