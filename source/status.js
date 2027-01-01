/* Menu, status, files, controls. Times are ms of a 500 ms act. */
{
  /* Outline of a polyline made w wide, as points (mitred joins). */
  const thick = (pts, w) => {
    const h = w / 2, side = k => pts.map((p, i) => {
      const nrm = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l * k, (b[0] - a[0]) / l * k]; };
      const u = i ? nrm(pts[i - 1], p) : nrm(p, pts[1]), v = i < pts.length - 1 ? nrm(p, pts[i + 1]) : u;
      const m = h / (1 + u[0] * v[0] + u[1] * v[1]);
      return [n(p[0] + (u[0] + v[0]) * m), n(p[1] + (u[1] + v[1]) * m)];
    });
    return [...side(1), ...side(-1).reverse()];
  };
  const fat = (pts, w) => s => P(thick(pts, w), s ? 0 : w / 3);
  const poly = (pts, r = 1.5) => s => P(pts, s ? 0 : r);
  /* A bare stroke: line in thin/line/bold, a heavy stroke in solid, a soft backing in duo and tri. */
  const stroke = (pts, o = {}) => {
    const d = s => P(pts, s ? 0 : 1, false);
    return { line: d, solid: d, width: 4, ...o };
  };
  const plate = s => s ? box(2, 2, 22, 22) : C(12, 12, 10);
  const dot = (x, y, r) => s => s ? box(x - r, y - r, x + r, y + r) : C(x, y, r);
  const rest = [[0, {}], [500, {}]];
  /* actor hidden at both ends */
  const hid = (...keys) => [[0, { o: 0 }], ...keys, [500, { o: 0 }]];
  /* from state a to rest, between t and u */
  const come = (a, t, u, e = 'out') => [[0, a], [t, a, e], [u, {}], [500, {}]];
  /* leaves rest for state a and returns */
  const dip = (a, t, len = 180) => t ? [[0, {}], [t, {}, 'out'], [t + len / 2, a, 'io'], [t + len, {}], [500, {}]]
    : [[0, {}, 'out'], [len / 2, a, 'io'], [len, {}], [500, {}]];
  const draw = (t, u) => [[0, {}], [20, { o: 0 }], [t, { o: 0, d: 0 }], [t + 30, { d: .15 }, 'io'], [u, {}], [500, {}]];
  const add = (name, does, src, keys, parts, moves, act) => icon({ name, does, src, keys, parts, moves, ...(act && { act }) });

  {
    const a = [4.5, 12], b = [9.5, 17], c = [19.5, 7];
    const past = (p, h) => { const l = Math.hypot(b[0] - p[0], b[1] - p[1]); return [n(b[0] + (b[0] - p[0]) / l * h), n(b[1] + (b[1] - p[1]) / l * h)]; };
    const whole = q => s => P([a, b, q], s ? 0 : 1, false);
    const arm1 = h => (s, bold) => L(a, s ? past(a, h || (bold ? 1.25 : .75)) : b);
    const arm2 = h => q => (s, bold) => L(s ? past(q, h || (bold ? 1.25 : .75)) : b, q);
    const poses = [[0, c, 'io'], [230, [9.9, 16.6], 'io'], [290, [9.9, 16.6], 'out'], [470, [21, 5.5], 'io'], [600, [19.1, 7.4], 'io'], [700, c]];
    const morph = fn => poses.map(([t, q, e]) => [t, q === c ? {} : { m: fn(q) }, e]);
    
  }

  /* Chevrons bend: every leaf morphs from its own path through the same poses of the three points. */

  const dots = (x, y, r, sr, extra) => [
    { style: 'line', fill: (s, b) => dot(x, y, b ? r + .25 : r)(s), ...extra },
    { style: 'solid', fill: dot(x, y, sr), ...extra }
  ];

  add('plus', 'The plus turns a quarter turn about the centre with a small overshoot', 'own', 'add, new, create, insert, increase, more, cross', [
    { body: plate },
    { move: 'turn', parts: [
      stroke([[12, 4.5], [12, 19.5]]),
      stroke([[4.5, 12], [19.5, 12]], { tone: 2 })
    ] }
  ], { turn: [[0, {}, 'io'], [290, { r: 102 }, 'io'], [430, { r: 90 }], [498, { r: 90 }], [500, {}]] });

  {
    const can = poly([[6, 8.5], [18, 8.5], [17, 21.5], [7, 21.5]], 2);
    const slot = x => s => box(x - .9, 11.5, x + .9, 18.5, s ? 0 : .9);
    const lid = L([3.5, 8], [20.5, 8]), grip = s => P([[9, 8], [9, 5], [15, 5], [15, 8]], s ? 0 : 1.5, false);
    
  }

  {
    const tray = s => P([[3, 14], [3, 21.5], [21, 21.5], [21, 14], [17.5, 14], [17.5, 18], [6.5, 18], [6.5, 14]], s ? 0 : 1.25);
    const arrow = poly([[10, 2.5], [14, 2.5], [14, 8.5], [17.5, 8.5], [12, 15.5], [6.5, 8.5], [10, 8.5]], 1);
    
  }

  const sheet = poly([[5, 2.5], [14, 2.5], [19.5, 8], [19.5, 21.5], [5, 21.5]], 2);
  const flap = poly([[14, 2.5], [19.5, 8], [14, 8]], 1);
  const gap = 'M12.5 2.5H14V8H19.5V9.5H12.5Z';
  {
    const foldL = p => s => P([[14, 2.5], p, [19.5, 8]], s ? 0 : 1.5, false);
    const foldS = p => s => P([[14, 2.5], [19.5, 8], p], s ? 0 : 1);
    const fold = fn => [[0, {}, 'io'], [290, { m: fn([19.5, 2.5]) }], [400, { m: fn([19.5, 2.5]) }, 'io'], [680, {}], [700, {}]];
    
  }
  {
    const rows = [[11.5, 16], [14.75, 16], [18, 13]];
    const write = i => {
      const t = i * 220;
      return [...(t ? [[0, {}], [t, {}, 'in']] : [[0, {}, 'in']]), [t + 180, { sx: .04 }], [t + 220, { sx: .04 }, 'out'], [t + 440, { sx: 1.04 }, 'io'], [t + 520, {}], [1000, {}]];
    };
    
  }

  {
    const back = poly([[2.5, 4], [9, 4], [11.5, 7], [21.5, 7], [21.5, 20], [2.5, 20]], 1.75);
    const front = poly([[2.5, 11], [21.5, 11], [21.5, 20], [2.5, 20]], 1.75);
    const paper = s => P([[12.5, 7], [12.5, 2], [20, 2], [20, 7]], s ? 0 : 1, false) + L([14.5, 4.5], [18, 4.5]);
    const open = poly([[2.5, 20], [5.5, 12], [21.5, 12], [19.5, 20]], 1.25);
    
  }

  {
    const env = s => box(2, 7, 22, 21, s ? 0 : 2.5);
    const v = [[3, 8], [12, 14.5], [21, 8]];
    const flap = s => P(v, s ? 0 : 1.5, false);
    const pocket = s => P([[2, 7], [2, 21], [22, 21], [22, 7]], s ? 0 : 2.5, false) + P([[2, 7], [12, 14.5], [22, 7]], s ? 0 : 1.5, false);
    const letter = y => (s, b) => P([[7.5, y], [7.5, 5.25], [16.5, 5.25], [16.5, y]], s ? 0 : 1, false) + (b ? '' : L([10, 8], [14, 8]));
    
  }

  {
    const bubble = s => s ? 'M3 3.5H21V17H9L3 20.9Z' : 'M6 3.5H18Q21 3.5 21 6.5V14Q21 17 18 17H9L4.5 20.5Q3 21.5 3 19.75V6.5Q3 3.5 6 3.5Z';
    const rows = [[8.5, 17], [12, 13.5]];
    const bar = (y, X) => s => box(7, y - .9, X, y + .9, s ? 0 : .9);
    add('feedback', 'The bubble stays while each line shrinks to its left end and writes out again, one after another', 'own', 'comment, review, opinion, suggestion, speech bubble, reply, report', [
      { line: bubble, body: bubble, solid: bubble, cuts: rows.map(([y, X], i) => ({ d: bar(y, X), move: 'r' + i, pivot: [7, y] })) },
      ...rows.map(([y, X], i) => ({ tone: 2, style: 'line', move: 'r' + i, pivot: [7, y], line: L([7.5, y], [X - .5, y]) })),
      ...rows.map(([y, X], i) => ({ tone: 2, tones: ['duotone', 'tritone'], style: 'solid', move: 'r' + i, pivot: [7, y], solid: bar(y, X) }))
    ], {
      r0: [[0, {}, 'in'], [180, { sx: .04 }], [230, { sx: .04 }, 'out'], [450, { sx: 1.04 }, 'io'], [540, {}], [800, {}]],
      r1: [[0, {}], [220, {}, 'in'], [400, { sx: .04 }], [450, { sx: .04 }, 'out'], [670, { sx: 1.04 }, 'io'], [760, {}], [800, {}]]
    }, 800);
  }
  {
    const bowl = 'M12 3C17.5 3 21.5 6.75 21.5 11.5S17.5 20 12 20Q10 20 ';
    const round = s => bowl + (s ? '8 19L2.75 21L4.5 15.5' : '8.5 19.4L4.25 21.1Q2.25 21.9 2.9 20L4.5 16') + 'Q2.5 14 2.5 11.5C2.5 6.75 6.5 3 12 3Z';
    const xs = [7.5, 12, 16.5];
    
  }

  {
    const nodes = [[6, 12], [17.5, 5.5], [17.5, 18.5]];
    const links = L([8.5, 10.5], [15, 7]) + L([8.5, 13.5], [15, 17]);
    
  }

  {
    const drop = s => (s ? 'M12 18.5' : 'M11 17.6Q12 18.4 13 17.6Q19 12.25 19 8.75C19 5 16 2 12 2S5 5 5 8.75Q5 12.25 11 17.6Z')
      + (s ? 'Q5 12.5 5 8.75C5 5 8 2 12 2S19 5 19 8.75Q19 12.5 12 18.5Z' : '');
    const hole = C(12, 8.75, 2.5);
    const spot = 'M8 18.75Q5 19.25 5 20.5C5 22.5 19 22.5 19 20.5Q19 19.25 16 18.75';
    
  }

  {
    const tile = s => box(3, 6, 18, 21, s ? 0 : 4);
    add('notification', 'The badge squeezes in, pops up past its size and settles, one ring leaves it', 'own', 'badge, unread, alert, new, app icon, dot, updates, inbox', [
      { move: 'bump', parts: [
        { line: s => s ? 'M12 6H3V21H18V12' : 'M12 6H7Q3 6 3 10V17Q3 21 7 21H14Q18 21 18 17V12', body: tile, solid: s => s ? 'M3 6H11.5V12.5H18V21H3Z' : 'M3 10Q3 6 7 6H11.75A6 6 0 0 0 18 12.25V17Q18 21 14 21H7Q3 21 3 17Z' }
      ] },
      { solidTone: 2, move: 'badge', pivot: [17.5, 6.5], line: dot(17.5, 6.5, 3), solid: dot(17.5, 6.5, 4), body: dot(17.5, 6.5, 3) },
      { extra: true, style: 'line', tone: 2, move: 'ring', pivot: [17.5, 6.5], line: dot(17.5, 6.5, 3) },
      { extra: true, style: 'solid', tone: 2, move: 'ring', pivot: [17.5, 6.5], solid: dot(17.5, 6.5, 4), width: 1 }
    ], {
      badge: [[0, {}, 'io'], [160, { s: .55 }, 'io'], [340, { s: 1.24 }, 'io'], [480, { s: .94 }, 'io'], [600, {}], [700, {}]],
      bump: [[0, {}], [280, {}, 'out'], [360, { x: -.65, y: .65 }, 'io'], [520, {}], [700, {}]],
      ring: [[0, { o: 0 }], [290, { o: 0, s: .9 }, 'out'], [340, { o: 1, s: 1.02 }, 'out'], [620, { o: 0, s: 1.3 }], [700, { o: 0 }]]
    }, 700);
  }

  {
    const phone = s => box(4.5, 2, 19.5, 22, s ? 0 : 3);
    const banner = s => box(7.5, 7, 16.5, 12, s ? 0 : 1.5) + box(9.5, 8.75, 14.5, 10.25, s ? 0 : .75);
    add('phone-notification', 'The banner swipes up out of the screen while the next one slides down into its place', 'own', 'mobile, smartphone, push, alert, message, device, banner', [
      { line: phone, body: phone, solid: phone, cuts: [{ d: s => box(9.5, 18.25, 14.5, 19.75, s ? 0 : .75) }, { d: s => box(6.5, 5.5, 17.5, 13.5, s ? 0 : 2), move: 'card' }, { extra: true, d: s => box(6.5, 5.5, 17.5, 13.5, s ? 0 : 2), move: 'next' }] },
      { tone: 2, style: 'line', line: L([10, 18.5], [14, 18.5]) },
      { tone: 2, move: 'card', fill: banner },
      { extra: true, tone: 2, move: 'next', fill: banner }
    ], {
      card: [[0, {}, 'in'], [130, { y: -2.2 }, 'in'], [220, { y: -3, o: 0 }], [240, { o: 0 }], [698, { o: 0 }], [699, {}], [700, {}]],
      next: [[0, { o: 0 }], [160, { o: 0, y: -3 }, 'out'], [230, { o: 1, y: -2.2 }, 'io'], [460, { o: 1, y: .75 }, 'io'], [590, { o: 1 }], [698, { o: 1 }], [699, { o: 0 }], [700, { o: 0 }]]
    }, 700);
  }

  {
    const phone = s => box(2.5, 2.5, 13, 21.5, s ? 0 : 2.5);
    const home = s => box(5.75, 17.75, 9.75, 19.25, s ? 0 : .75);
    const near = 'M16.75 8.5Q19.25 12 16.75 15.5', far = 'M19.75 5.5Q24 12 19.75 18.5';
    const leave = (t, x) => [[0, {}], [t, {}, 'out'], [t + 130, { x, o: 0 }], [t + 131, { s: .75, o: 0 }, 'out'], [t + 300, {}], [900, {}]];
    const shake = [[0, {}, 'io'], ...[-4.5, 4.5, -4.5, 4.5, -3, 2].map((r, i) => [50 + i * 60, { r }, 'io']), [440, {}], [900, {}]];
    add('phone-ringing', 'The phone shakes in place and the sound arcs leave it one after the other', 'own', 'incoming notification, ringtone, phone sound, mobile alert, buzzing, smartphone, ring, call', [
      { move: 'shake', pivot: [7.75, 12], parts: [
        { line: phone, body: phone, solid: phone, cuts: [{ d: home }] },
        { tone: 2, style: 'line', line: L([6.5, 18.5], [9, 18.5]) },
        { tone: 3, tones: ['duotone', 'tritone'], solid: home }
      ] },
      { tone: 2, line: near, solid: near, width: 2.5, move: 'near', pivot: [13, 12] },
      { tone: 3, line: far, solid: far, width: 2.5, move: 'far', pivot: [13, 12] }
    ], { shake, near: leave(300, .6), far: leave(450, .3) }, 900);
  }

  {
    const ringed = (name, does, src, keys, face, marks, moves, act) => add(name, does, src, keys, [
      { line: face, body: face, style: 'line', move: 'ring' },
      { style: 'solid', move: 'ring', solid: face, width: 1.5 },
      { style: 'solid', move: 'face', solid: face, cuts: marks.map(m => ({ d: m.cut, move: m.move, pivot: m.pivot })) },
      ...marks.flatMap(m => [
        { tone: 2, style: 'line', move: m.move, pivot: m.pivot, line: m.line, fill: m.fill },
        { tone: 2, tones: ['duotone', 'tritone'], style: 'solid', move: m.move, pivot: m.pivot, solid: m.cut }
      ])
    ], moves, act);
    const bar = (y, Y) => s => box(10.75, y, 13.25, Y, s ? 0 : 1.25);

  }

  {
    /* sharp corners stop short, so their points stay inside */
    const tri = s => P(s ? [[12, 3.25], [21.25, 20.5], [2.75, 20.5]] : [[12, 2.5], [22.5, 20.5], [1.5, 20.5]], s ? 0 : 2.5);
    const bar = s => box(10.75, 8.5, 13.25, 14.5, s ? 0 : 1.25), pt = dot(12, 17.25, 1.35);
    
  }

  {
    const whole = s => s ? 'M12 2.5L20.5 5.5V12C20.5 17 16.5 20 12 21.5C7.5 20 3.5 17 3.5 12V5.5Z'
      : 'M11 2.85Q12 2.5 13 2.85L19.5 5.15Q20.5 5.5 20.5 6.5V12C20.5 16.6 17.3 19.4 13 21.15Q12 21.55 11 21.15C6.7 19.4 3.5 16.6 3.5 12V6.5Q3.5 5.5 4.5 5.15Z';
    const tick = [[8, 12], [11, 15], [16.25, 9.5]];
    
    const core = s => s ? 'M12 7L16.5 8.75V12Q16.5 15 12 17Q7.5 15 7.5 12V8.75Z'
      : 'M11.2 7.3Q12 7 12.8 7.3L15.7 8.45Q16.5 8.75 16.5 9.6V12Q16.5 14.6 13 16.5Q12 17.1 11 16.5Q7.5 14.6 7.5 12V9.6Q7.5 8.75 8.3 8.45Z';
    const band = 'M-1 14L9 0H13L3 14Z';
    
  }

  {
    const almond = s => s ? 'M2.1 12C5.4 7 8.7 5 12 5S18.6 7 21.9 12C18.6 17 15.3 19 12 19S5.4 17 2.1 12Z'
      : 'M2.4 11.2C5 7.2 8.3 5 12 5S19 7.2 21.6 11.2Q22.1 12 21.6 12.8C19 16.8 15.7 19 12 19S5 16.8 2.4 12.8Q1.9 12 2.4 11.2Z';
    const iris = C(12, 12, 4), pupil = C(12, 12, 2);
    const eye = (lid, look) => [
      { move: lid, parts: [
        { line: almond, body: almond, solid: almond, cuts: [{ d: iris, move: look }] },
        { tone: 2, style: 'line', move: look, line: C(12, 12, 3) },
        { tone: 2, style: 'solid', move: look, solid: pupil },
        { tone: 3, tones: ['duotone', 'tritone'], style: 'line', move: look, solid: C(12, 12, 1.5) }
      ] }
    ];
    
    const slash = L([4, 3], [20, 21]);
    /* two halves either side of the slash: a cut would spill outside the almond */
    const low = s => s ? 'M7 6.4C5.4 7.8 3.6 10 2.1 12C5.4 17 8.7 19 12 19Q14.8 19 17 17.6Z'
      : 'M7 6.4C5 7.8 3.6 9.3 2.4 11.2Q1.9 12 2.4 12.8C5 16.8 8.3 19 12 19Q14.8 19 17 17.6Z';
    const high = s => s ? 'M10.5 5.1Q11.2 5 12 5C15.3 5 18.6 7 21.9 12Q20.9 13.8 19.8 15.1Z'
      : 'M10.5 5.1Q11.2 5 12 5C15.7 5 19 7.2 21.6 11.2Q22.1 12 21.6 12.8Q20.9 14 19.8 15.1Z';
    const shut = 'M2.5 11Q12 19 21.5 11' + L([6, 14], [4.5, 16.5]) + L([12, 15], [12, 18]) + L([18, 14], [19.5, 16.5]);
    
  }
}
