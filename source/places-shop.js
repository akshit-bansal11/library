/* Places, shopping, status, controls and nature. Times are ms of each icon's act. */
{
  const R = (s, r) => s ? 0 : r;
  const DUO = ['duotone', 'tritone'];
  const P_ = (pts, r = 1.5) => s => P(pts, R(s, r));
  const O = (pts, r = 1) => s => P(pts, R(s, r), false);
  const B = (x, y, X, Y, r = 1) => s => box(x, y, X, Y, R(s, r));
  /* an outline with its soft backing */
  const sh = (d, o = {}) => ({ line: d, body: d, solid: d, ...o });
  /* a stroke in every style; w is its solid width */
  const ink = (d, o = {}, w = 2.5) => ({ tone: 2, line: d, solid: d, width: w, ...o });
  /* a detail inside a filled shape: stroked in the line styles, cut out of solid, painted back in duo and tri */
  const inner = (hole, line, o = {}) => ({
    cut: { d: hole, ...o },
    leaves: [{ tone: 2, style: 'line', line, ...o }, { tone: 3, tones: DUO, style: 'solid', solid: hole, ...o }]
  });
  const hid = (act, ...keys) => [[0, { o: 0 }], ...keys, [act, { o: 0 }]];
  const add = (name, does, src, keys, act, parts, moves) => icon({ name, does, src, keys, act, parts, moves });

  /* ---- places ---- */
  {
    const needle = P_([[16.5, 7.5], [13.75, 13.75], [7.5, 16.5], [10.25, 10.25]], .8);
    const north = P_([[16.5, 7.5], [13.75, 13.75], [10.25, 10.25]], .5);
    const south = P_([[13.75, 13.75], [7.5, 16.5], [10.25, 10.25]], .5);
    
  }
  {
    const leaf = x => s => P([[5, 2.5], [x, x > 15 ? 2.75 : 5.5], [x, x > 15 ? 21.25 : 18.5], [5, 21.5]], R(s, 1));
    const swing = [[0, {}, 'io'], [300, { m: leaf(18) }], [450, { m: leaf(18) }, 'io'], [720, { m: leaf(11) }, 'io'], [850, {}], [900, {}]];
    const knob = L([10.5, 11], [10.5, 13]);
    add('door-open', 'The door swings to nearly shut and opens again', 'own', 'exit, entrance, leave, enter, room, doorway, access, open', 900, [
      ink(O([[5, 21.5], [5, 2.5], [19, 2.5], [19, 21.5]], 1.5), {}, 2),
      ink(L([2, 21.5], [5, 21.5]) + L([19, 21.5], [22, 21.5]), {}, 2),
      { line: leaf(13), body: leaf(13), solid: leaf(13), move: 'door', cuts: [{ d: box(9.5, 10.5, 11.5, 13.5, 1), move: 'knob' }] },
      { tone: 2, style: 'line', move: 'knob', line: knob },
      { tone: 3, tones: DUO, style: 'solid', move: 'knob', solid: box(9.5, 10.5, 11.5, 13.5, 1) }
    ], { door: swing, knob: [[0, {}, 'io'], [300, { x: 4.5 }], [450, { x: 4.5 }, 'io'], [720, { x: -1.5 }, 'io'], [850, {}], [900, {}]] });
  }
  
  {
    const top = 'M8.47 2.82A8 8 0 0 1 20 10C20 11.18 19.69 12.38 19.19 13.53';
    const low = 'M17.07 17.07C15.44 19.24 13.54 20.98 12.6 21.8Q12 22.3 11.4 21.8C9.54 20.19 4 14.99 4 10A8 8 0 0 1 5.43 5.43';
    const a = 'M7.14 3.64A8 8 0 0 1 20 10C20 11.7 19.4 13.3 18.36 14.86Z';
    const b = 'M4.31 7.81L14.19 17.69C13.4 19 13 20 12.6 21.8Q12 22.3 11.4 21.8C9.5 20.2 4 15 4 10Q4 8.9 4.31 7.81Z';
    /* the dot, sliced off where the slash clears it */
    const dot = 'M10.77 7.27A3 3 0 0 1 14.73 11.23Z';
    const part = m => [[0, {}], [330, {}, 'out'], [400, { x: m * .9, r: m * 3 }, 'io'], [560, { x: -m * .2 }, 'io'], [700, {}], [800, {}]];
    
  }
  {
    /* l and r: how far each outer panel is folded in, 0 to 1 */
    const x = (a, b, k) => n(a + (b - a) * k);
    const map = (l, r) => s => P([[x(3, 7.5, l), x(6, 3.75, l)], [9, 3], [15, 6], [x(21, 16.5, r), x(3, 5.25, r)], [x(21, 16.5, r), x(18, 20.25, r)], [15, 21], [9, 18], [x(3, 7.5, l), x(21, 18.75, l)]], R(s, 1));
    const left = l => s => P([[x(3, 6.5, l), x(6, 4.25, l)], [8.25, 3.4], [8.25, 18.4], [x(3, 6.5, l), x(21, 19.25, l)]], R(s, .8));
    const right = r => s => P([[15.75, 5.6], [x(21, 17.5, r), x(3, 4.75, r)], [x(21, 17.5, r), x(18, 19.75, r)], [15.75, 20.6]], R(s, .8));
    const keys = (f) => [[0, {}, 'io'], [260, { m: f(1, 1) }], [360, { m: f(1, 1) }, 'io'], [560, { m: f(-.08, 1) }, 'io'], [660, { m: f(0, 1) }, 'io'], [860, { m: f(0, -.08) }, 'io'], [960, {}], [1000, {}]];
    
  }

  /* ---- controls and status ---- */

  {
    const marks = [[5.5, 12], [7.4, 7.4], [12, 5.5], [16.6, 7.4], [18.5, 12]];
    const needle = P_([[7.25, 16.75], [10.6, 10.6], [13.4, 13.4]], .6);
    const trip = B(10, 16.75, 14, 18.75, .75);
    add('speedometer', 'The needle sweeps up the marks to the top and falls back', 'own', 'speed, velocity, car, drive, performance, fast, odometer, mph', 1100, [
      { line: C(12, 12, 10), body: C(12, 12, 10), solid: C(12, 12, 10.5), cuts: [...marks.map(([x, y]) => ({ d: C(x, y, 1.1) })), { d: needle, move: 'n', pivot: [12, 12] }, { d: trip }] },
      ...marks.map(([x, y]) => ({ tone: 2, style: 'line', fill: C(x, y, .85) })),
      ...marks.map(([x, y]) => ({ tone: 2, tones: DUO, style: 'solid', solid: C(x, y, 1.1) })),
      { tone: 2, style: 'line', move: 'n', line: L([12, 12], [8.5, 15.5]) },
      { tone: 2, style: 'line', fill: C(12, 12, 1.5) },
      { tone: 3, tones: DUO, style: 'solid', move: 'n', solid: needle },
      { tone: 2, style: 'line', line: L([10.5, 17.5], [13.5, 17.5]) },
      { tone: 3, tones: DUO, style: 'solid', solid: trip }
    ], { n: [[0, {}, 'out'], [120, { r: -10 }, 'io'], [520, { r: 145 }, 'io'], [620, { r: 132 }, 'io'], [700, { r: 137 }], [760, { r: 135 }, 'in'], [980, { r: -6 }, 'io'], [1100, {}]] });
  }
  {
    const dots = [0, 45, 90, 135, 180, 225, 270].map(a => [n(12 + 9.25 * Math.cos(a * Math.PI / 180)), n(12 + 9.25 * Math.sin(a * Math.PI / 180))]);
    const spark = 'M18.25 1.5Q19 5 22.5 5.75Q19 6.5 18.25 10Q17.5 6.5 14 5.75Q17.5 5 18.25 1.5Z';
    const tick = P_([[7, 12.3], [8.5, 10.8], [10.75, 13], [15, 8.75], [16.5, 10.25], [10.75, 16]], .4);
    const line = O([[8, 12.25], [10.75, 15], [15.5, 9.75]], .75);
    add('check-sparkle', 'The dotted ring turns, the tick punches and the sparkle opens on top', 'own', 'verified, success, done, approved, complete, magic, passed, confirm', 1200, [
      { body: C(12, 12, 6) },
      { move: 'ring', parts: dots.map(([x, y]) => ({ tone: 2, fill: C(x, y, 1.05) })) },
      { style: 'solid', solid: C(12, 12, 6.25), cuts: [{ d: tick, move: 'tick' }] },
      { tone: 2, style: 'line', move: 'tick', line },
      { tone: 3, tones: DUO, style: 'solid', move: 'tick', solid: tick },
      { tone: 2, move: 'spark', pivot: [18.25, 5.75], fill: spark }
    ], {
      ring: [[0, {}, 'io'], [800, { r: 366 }, 'io'], [900, { r: 360 }], [1198, { r: 360 }], [1200, {}]],
      tick: [[0, {}, 'io'], [200, { s: .6 }], [500, { s: .6 }, 'out'], [640, { s: 1.25 }, 'io'], [760, { s: .95 }, 'io'], [860, {}], [1200, {}]],
      spark: [[0, {}], [640, {}, 'io'], [860, { r: 55, s: 1.18 }, 'io'], [1030, { r: 90, s: .95 }, 'io'], [1130, { r: 90 }], [1198, { r: 90 }], [1200, {}]]
    });
  }
  {
    const oct = P_([[8, 2.5], [16, 2.5], [21.5, 8], [21.5, 16], [16, 21.5], [8, 21.5], [2.5, 16], [2.5, 8]], 1.5);
    const one = P_([[7.5, 9.1], [9.1, 7.5], [16.5, 14.9], [14.9, 16.5]], .5);
    const two = s => P([[14.9, 7.5], [16.5, 9.1], [13.6, 12], [12, 10.4]], R(s, .3)) + P([[10.4, 12], [12, 13.6], [9.1, 16.5], [7.5, 14.9]], R(s, .3));
    const strike = t => [[0, {}], [t, {}, 'out'], [t + 180, { s: 1.45, r: -12 }, 'in'], [t + 290, { s: .72 }, 'out'], [t + 390, { s: 1.1 }, 'io'], [t + 470, {}], [1100, {}]];
    add('error', 'The cross strikes into the stop sign, one stroke after the other', 'own', 'failed, failure, wrong, stop, invalid, denied, problem, critical', 1100, [
      { move: 'shake', parts: [
        { line: oct, body: oct, solid: oct, cuts: [{ d: one, move: 'a' }, { d: two, move: 'b' }] },
        { tone: 2, style: 'line', move: 'a', line: L([8.5, 8.5], [15.5, 15.5]) },
        { tone: 2, style: 'line', move: 'b', line: L([15.5, 8.5], [8.5, 15.5]) },
        { tone: 3, tones: DUO, style: 'solid', move: 'a', solid: one },
        { tone: 3, tones: DUO, style: 'solid', move: 'b', solid: two }
      ] }
    ], {
      a: strike(0), b: strike(350),
      shake: [[0, {}], [290, {}, 'out'], [330, { x: -.8 }, 'io'], [380, { x: .5 }, 'io'], [440, {}], [640, {}, 'out'], [680, { x: .8 }, 'io'], [740, { x: -.6 }, 'io'], [800, { x: .3 }, 'io'], [860, {}], [1100, {}]]
    });
  }
  {
    /* k squeezes the two lobes in */
    const heart = k => {
      const x = v => n(12 + (v - 12) * (1 - k)), y = v => n(v + k * 6);
      return `M12 20.5C${x(6)} 16.5 ${x(2.5)} 13 ${x(2.5)} 8.75C${x(2.5)} 5.75 ${x(4.75)} ${y(3.5)} ${x(7.5)} ${y(3.5)}C${x(9.5)} ${y(3.5)} ${x(11.25)} 4.75 12 ${y(6.25)}C${x(12.75)} 4.75 ${x(14.5)} ${y(3.5)} ${x(16.5)} ${y(3.5)}C${x(19.25)} ${y(3.5)} ${x(21.5)} 5.75 ${x(21.5)} 8.75C${x(21.5)} 13 ${x(18)} 16.5 12 20.5Z`;
    };
    const glint = 'M5.75 9.75C5.75 8 7 6.5 8.75 6.5';
    const cut = 'M5.25 10C5.25 7.5 6.75 6 9.25 6a.75 .75 0 0 1 0 1.5C7.75 7.5 6.75 8.5 6.75 10a.75 .75 0 0 1 -1.5 0Z';
    const beat = [[0, {}, 'out'], [130, { m: heart(.2) }, 'io'], [280, { m: heart(-.07) }, 'io'], [380, {}], [440, {}, 'out'], [550, { m: heart(.11) }, 'io'], [700, { m: heart(-.035) }, 'io'], [800, {}], [900, {}]];
    add('heart', 'Two beats squeeze the lobes in, the second softer', 'own', 'love, like, favourite, health, pulse, wishlist, care, romance', 900, [
      { line: heart(0), body: heart(0), solid: heart(0), move: 'beat', cuts: [{ d: cut, move: 'glint' }] },
      { tone: 2, style: 'line', move: 'glint', line: glint },
      { tone: 3, tones: DUO, style: 'solid', move: 'glint', solid: cut }
    ], { beat, glint: [[0, {}, 'out'], [130, { x: 1.4, y: 1 }, 'io'], [280, { x: -.4 }, 'io'], [380, {}], [440, {}, 'out'], [550, { x: .8, y: .5 }, 'io'], [700, { x: -.2 }, 'io'], [800, {}], [900, {}]] });
  }
  {
    const whole = s => s ? 'M12 2.5L20.5 5.5V12C20.5 17 16.5 20 12 21.5C7.5 20 3.5 17 3.5 12V5.5Z'
      : 'M11 2.85Q12 2.5 13 2.85L19.5 5.15Q20.5 5.5 20.5 6.5V12C20.5 16.6 17.3 19.4 13 21.15Q12 21.55 11 21.15C6.7 19.4 3.5 16.6 3.5 12V6.5Q3.5 5.5 4.5 5.15Z';
    /* clockwise from the top right: piece, the lit patch inside it, its centre, the way it pops */
    const q = [
      ['M12.75 2.75L20.5 5.5V10.25H12.75Z', 'M13.75 5L18.5 6.75V9.25H13.75Z', [16, 7], [1, -1]],
      ['M12.75 11.75H20.5C20.3 16.4 17 19.5 12.75 21.25Z', 'M13.75 12.75H18.5C18 15.5 16.3 17.5 13.75 18.75Z', [16, 15], [1, 1]],
      ['M11.25 11.75H3.5C3.7 16.4 7 19.5 11.25 21.25Z', 'M10.25 12.75H5.5C6 15.5 7.7 17.5 10.25 18.75Z', [8, 15], [-1, 1]],
      ['M11.25 2.75L3.5 5.5V10.25H11.25Z', 'M10.25 5L5.5 6.75V9.25H10.25Z', [8, 7], [-1, -1]]
    ];
    const t = i => 60 + i * 220;
    add('shield-quartered', 'The four quarters of the shield light up in turn, clockwise', 'own', 'protection, security, defence, guard, crest, safety, emblem, badge', 1200, [
      { style: 'line', line: whole, body: whole },
      { tone: 2, style: 'line', line: L([12, 2.75], [12, 21.25]) + L([3.5, 11], [20.5, 11]) },
      ...q.map(([piece, , c, [dx, dy]], i) => ({ tone: i % 2 ? 1 : 2, style: 'solid', move: 'p' + i, pivot: c, solid: piece })),
      ...q.map(([, patch, c], i) => ({ extra: true, tone: 2, style: 'line', move: 'f' + i, pivot: c, fill: patch }))
    ], {
      ...Object.fromEntries(q.map(([, , , [dx, dy]], i) => ['p' + i, [[0, {}], [t(i), {}, 'out'], [t(i) + 130, { x: dx * 1.1, y: dy * 1.1, s: 1.08 }, 'io'], [t(i) + 300, {}], [1200, {}]]])),
      ...Object.fromEntries(q.map((k, i) => ['f' + i, hid(1200, [t(i), { o: 0, s: .2 }, 'out'], [t(i) + 130, { o: 1, s: 1.1 }, 'io'], [t(i) + 220, { o: 1 }], [1020, { o: 1 }, 'in'], [1150, { o: 0, s: .5 }])]))
    });
  }

  /* ---- shopping ---- */
  {
    const hex = P_([[12, 2.5], [20.5, 7.25], [20.5, 16.75], [12, 21.5], [3.5, 16.75], [3.5, 7.25]], 1);
    const face = pts => P_(pts, .6);
    /* one lid flap; the free corner swings from the middle of the top to (x, y) */
    const flap = (k, x, y) => s => P([[12 - 8.5 * k, 7.25], [12, 2.5], [x, y]], 1.2);
    const sflap = (k, a, b, x, y) => s => P([[12 - a * k, 6.9], [12 - .75 * k, b], [x, y]], R(s, .5));
    const lid = f => [[0, {}, 'io'], [300, { m: f(1) }, 'out'], [380, { m: f(.85) }, 'io'], [460, { m: f(1) }], [540, { m: f(1) }, 'in'], [740, {}, 'out'], [820, { m: f(.12) }, 'in'], [900, {}], [1000, {}]];
    const side = k => k > 0 ? 'l' : 'r';
    const open = k => t => flap(k, t === 1 ? (k > 0 ? 3 : 21) : n(12 - k * (9 * t)), t === 1 ? 2.75 : n(12 - 9.25 * t));
    const sopen = k => t => sflap(k, 7.75, 3, n(12 - k * (.75 + 8 * t)), n(10.7 - 9.2 * t));
    
  }
  {
    const one = (m, x, y, X, Y, tone) => {
      const c = (x + X) / 2, tape = B(c - .9, y + 1.25, c + .9, y + 4.25, .5);
      return { move: m, pivot: [c, Y], parts: [
        { tone, line: B(x, y, X, Y, 1.5), body: B(x, y, X, Y, 1.5), solid: B(x - .25, y, X + .25, Y, 1.5), cuts: [{ d: tape }] },
        { tone: tone === 2 ? 1 : 2, style: 'line', line: L([c, y], [c, y + 2.75]) },
        { tone: 3, tones: DUO, style: 'solid', solid: tape }
      ] };
    };
    const give = x => [[0, {}], [200, {}, 'io'], [300, { x: -x * .3 }], [520, { x: -x * .3 }, 'in'], [620, { x, sy: .9 }, 'out'], [740, { sy: 1.04 }, 'io'], [850, {}], [900, {}]];
    
  }
  {
    const card = B(2.5, 11, 14.5, 20.5, 2);
    const chip = inner(B(5, 13.5, 8.5, 16.5, .75), B(5.5, 14, 8, 16, .5));
    const waves = ['M15 6.5A3.5 3.5 0 0 1 18.5 10', 'M15 3A7 7 0 0 1 22 10'];
    const pulse = t => [[0, {}], [t, {}, 'out'], [t + 120, { s: .7 }, 'io'], [t + 260, { s: 1.03 }, 'io'], [t + 340, {}], [1100, {}]];
    add('card-tap', 'The card moves up to the reader and the waves answer', 'own', 'contactless, payment, nfc, pay, tap to pay, transit, wireless, credit card', 1100, [
      { move: 'card', pivot: [8.5, 16], parts: [sh(card, { cuts: [chip.cut] }), ...chip.leaves] },
      ...waves.map((d, i) => ink(d, { move: 'w' + i, pivot: [15, 10] }, 2.5))
    ], {
      card: [[0, {}, 'io'], [180, { x: -.5, y: 1 }, 'io'], [420, { x: 1, y: -3.5, r: -6 }, 'io'], [480, { x: 1, y: -3, r: -6 }], [650, { x: 1, y: -3, r: -6 }, 'io'], [920, { x: -.3, y: .4 }, 'io'], [1020, {}], [1100, {}]],
      w0: pulse(440), w1: pulse(560)
    });
  }
  {
    const basket = s => P([[5.25, 7], [21, 7], [18.5, 15.5], [7.5, 15.5]], 1);
    const slot = x => B(x, 9, x + 1.5, 13.5, .75);
    const item = B(10.75, 2, 15.25, 6, 1);
    const roll = [[0, {}], [450, {}, 'io'], [560, { y: .9 }, 'io'], [640, {}, 'io'], [830, { x: .5 }, 'io'], [1000, {}], [1100, {}]];
    const wheel = x => ({ move: 'roll', parts: [
      { line: C(x, 20, 1.5), solid: C(x, 20, 2.1) },
      { extra: true, tone: 2, move: x < 12 ? 'w0' : 'w1', pivot: [x, 20], fill: C(x, 18.5, .9) }
    ] });
    const turn = [[0, {}], [640, {}, 'io'], [1000, { r: 360 }], [1100, { r: 360 }]];
    add('cart', 'An item drops into the basket and the wheels roll a little', 'own', 'shopping, basket, trolley, buy, checkout, store, add to cart, order', 1100, [
      { move: 'roll', parts: [
        { line: basket, body: basket, solid: basket, cuts: [{ d: slot(10.25) }, { d: slot(14.75) }] },
        { tone: 3, tones: DUO, style: 'solid', solid: s => slot(10.25)(s) + slot(14.75)(s) },
        ink(O([[2, 3], [4.5, 3], [7.5, 15.5]], 1), {}, 2),
        { extra: true, tone: 2, move: 'item', pivot: [13, 4], line: item, solid: item }
      ] },
      wheel(9), wheel(17.5)
    ], {
      item: hid(1100, [30, { o: 0 }], [120, { o: 1 }, 'in'], [450, { y: 6.5, r: 12 }], [540, { o: 0, y: 7.5, s: .6 }]),
      roll, w0: turn, w1: turn
    });
  }
  {
    const hinge = (m, x, X, rod) => {
      const d = B(x, 4, X, 20, .8), c = B(rod - .75, 7, rod + .75, 17, .75);
      return { move: m, pivot: [m === 'l' ? x : X, 12], parts: [
        sh(d, { solid: B(x, 4, X, 20, 1.2), cuts: [{ d: c }] }),
        { tone: 2, style: 'line', line: L([rod, 7.5], [rod, 16.5]) },
        { tone: 3, tones: DUO, style: 'solid', solid: c }
      ] };
    };
    const swing = k => [[0, {}, 'io'], [100, { sx: 1 }, 'io'], [420, { sx: .35, k }, 'out'], [500, { sx: .42, k: k * .9 }, 'io'], [620, { sx: .42, k: k * .9 }, 'in'], [850, {}, 'out'], [920, { sx: .93, k: k * .08 }, 'in'], [1000, {}]];
    const frame = B(2.5, 4, 21.5, 20, 1);
    
  }
  {
    /* the bottom edge at y 17 has a round arch over each wheel; bold needs a wider one */
    const arch = b => { const R = b ? 5 : 4.75, dx = Math.sqrt(R * R - 2.25); return { R, dx: n(dx), at: n(18.5 - Math.sqrt(R * R - 12.25)) }; };
    const cargo = (s, b) => { const { R, dx } = arch(b); return (s ? 'M2 3H13.5V17' : 'M2 4Q2 3 3 3H12.5Q13.5 3 13.5 4V17') + `H${n(7 + dx)}A${R} ${R} 0 0 0 ${n(7 - dx)} 17` + (s ? 'H2Z' : 'Q2 17 2 16.5Z'); };
    const cab = (s, b) => { const { R, dx, at } = arch(b); return (s ? 'M13.5 7H18L22 11.5V17' : 'M13.5 7H17.5Q18 7 18.4 7.45L21.6 11.05Q22 11.5 22 12V17') + `H${n(17 + dx)}A${R} ${R} 0 0 0 13.5 ${at}`; };
    const solidCargo = s => (s ? 'M2 2.5H13V17.25' : 'M2 3.5Q2 2.5 3 2.5H12Q13 2.5 13 3.5V17.25') + 'H11.32A4.5 4.5 0 0 0 2.68 17.25H2Z';
    const solidCab = s => (s ? 'M14.75 6.5H18.5L22.5 11V17.25' : 'M14.75 6.5H18Q18.5 6.5 18.9 6.95L22.1 10.55Q22.5 11 22.5 11.5V17.25') + 'H21.32A4.5 4.5 0 0 0 14.75 14.6Z';
    const slot = x => B(x - 1, 17.9, x + 1, 19.1, .5);
    const turn = [[0, {}, 'io'], [1100, { r: 1080 }], [1200, { r: 1080 }]];
    /* bold is a filled tyre with its hub cut out, so it never closes into a blob */
    const wheel = (x, m) => ({ parts: [
      { line: (s, b) => b ? 'M0 0' : C(x, 18.5, 2), solid: C(x, 18.5, 2.75), cuts: [{ d: slot(x), move: m, pivot: [x, 18.5] }] },
      { style: 'line', move: m, pivot: [x, 18.5], fill: (s, b) => b ? C(x, 18.5, 2.25) + slot(x)(s) : 'M0 0' },
      { tone: 2, style: 'line', move: m, pivot: [x, 18.5], line: (s, b) => b ? 'M0 0' : L([x - .6, 18.5], [x + .6, 18.5]) }
    ] });
    const mark = i => [[0, { o: 0, x: 0 }], [i * 130, { o: 0 }], [i * 130 + 60, { o: 1 }], [i * 130 + 520, { x: -13, o: 1 }], [i * 130 + 580, { x: -14, o: 0 }], [1200, { o: 0 }]];
    add('delivery', 'The wheels turn and the road marks run past under the truck', 'own', 'truck, shipping, courier, transport, van, freight, dispatch, shipment', 1200, [
      { move: 'bob', parts: [
        { line: cargo, body: cargo, solid: solidCargo },
        { tone: 2, line: cab, body: (s, b) => cab(s, b) + 'Z', solid: solidCab }
      ] },
      wheel(7, 'w0'), wheel(17, 'w1'),
      ...[0, 1, 2, 3, 4].map(i => ({ extra: true, tone: 2, move: 'm' + i, fill: B(18, 21.75, 21, 22.75, .5) }))
    ], {
      w0: turn, w1: turn,
      bob: [[0, {}, 'io'], [200, { y: -.6 }, 'io'], [400, {}, 'io'], [600, { y: -.6 }, 'io'], [800, {}, 'io'], [1000, { y: -.5 }, 'io'], [1200, {}]],
      ...Object.fromEntries([0, 1, 2, 3, 4].map(i => ['m' + i, mark(i)]))
    });
  }
  {
    const dot = (x, y, m) => ({ move: m, pivot: [x, y], parts: [
      { line: C(x, y, 2.75), body: C(x, y, 2.75), solid: C(x, y, 3.5), cuts: [{ d: C(x, y, 1.1) }] },
      { tone: 3, tones: DUO, style: 'solid', solid: C(x, y, 1.1) }
    ] });
    const way = d => [[0, {}, 'io'], [150, { x: -d * .8, y: -d * .8, s: .9 }, 'io'], [480, { x: d * 7.5, y: d * 2.5 }, 'io'], [780, { x: d * 10.6, y: d * 10.6, s: 1.1 }, 'io'], [880, { x: d * 9.8, y: d * 9.8 }, 'io'], [960, { x: d * 10, y: d * 10 }], [998, { x: d * 10, y: d * 10 }], [1000, {}]];
    add('discount', 'The two dots of the percent sign roll along the slash and trade places', 'own', 'percent, sale, offer, coupon, deal, promotion, price, saving', 1000, [
      ink(L([19.5, 4.5], [4.5, 19.5]), {}, 2.5),
      dot(6.75, 6.75, 'a'), dot(17.25, 17.25, 'b')
    ], { a: way(1), b: way(-1) });
  }
  {
    const shape = (x, y, X, Y) => P_([[x + 2.25, y], [X - 2.25, y], [X, Y], [x, Y]], 1);
    const bar = (m, x, y, tone) => {
      const X = x + 8.25, Y = y + 7.5, slot = B(x + 2.75, y + 3, x + 5.75, y + 4.75, .8);
      return { move: m, pivot: [x + 4.25, Y], parts: [
        { tone, line: shape(x, y, X, Y), body: shape(x, y, X, Y), solid: shape(x - .5, y - .75, X + .5, Y + .75), cuts: [{ d: slot }] },
        { tone: 3, tones: DUO, style: 'solid', solid: slot }
      ] };
    };
    const give = [[0, {}], [500, {}, 'out'], [580, { sy: .9 }, 'io'], [700, { sy: 1.03 }, 'io'], [780, {}], [1200, {}]];
    const star = 'M19 2.5Q19.5 6 22.5 6.5Q19.5 7 19 10.5Q18.5 7 15.5 6.5Q18.5 6 19 2.5Z';
    add('gold-bars', 'The top bar is set on the two below and a glint opens over it', 'own', 'bullion, ingots, treasure, wealth, reserve, investment, money, finance', 1200, [
      bar('a', 2.25, 13.5, 1), bar('b', 13.5, 13.5, 1), bar('top', 7.75, 3, 2),
      { extra: true, tone: 2, move: 'glint', pivot: [19, 6.5], fill: star }
    ], {
      top: [[0, {}, 'io'], [250, { x: -3, y: .25, r: -5 }, 'io'], [360, { y: .25 }, 'in'], [500, { y: 1.5 }, 'out'], [600, { y: -.4 }, 'io'], [720, {}], [1200, {}]],
      a: give, b: give,
      glint: hid(1200, [620, { o: 0, s: 0 }, 'out'], [800, { o: 1, s: 1.05, r: 45 }, 'io'], [940, { o: 1, r: 90 }, 'in'], [1120, { o: 0, s: 0, r: 135 }])
    });
  }
  {
    const front = B(3, 8, 21, 21, 1.5);
    const flap = k => (x, y, X, Y) => s => P([[12 - 6 * k, 3], [x, y], [X, Y], [12 - 9 * k, 8]], 1);
    const shut = k => flap(k)(12 - 2 * k, 3, 12 - 2 * k, 8);
    const open = k => t => flap(k)(n(12 - k * (2 + 7.5 * t)), n(3 - .25 * t), n(12 - k * (2 + 8 * t)), n(8 - 2.5 * t));
    const lid = f => [[0, {}, 'io'], [260, { m: f(1) }], [420, { m: f(1) }, 'in'], [600, {}, 'out'], [680, { m: f(.12) }, 'in'], [760, {}], [1200, {}]];
    const tape = P_([[10, 3], [10, 13.5], [14, 13.5], [14, 3]], 1);
    
  }
  {
    const zig = [[6, 20.75], [8, 19.25], [10, 20.75], [12, 19.25], [14, 20.75], [16, 19.25], [18, 20.75]];
    const paper = O([[6, 3.5], ...zig, [18, 3.5]], .3);
    const rows = [8, 11.75, 15.5];
    const slot = y => B(8.75, y - .75, 15.25, y + .75, .75);
    
  }
  {
    const bag = P_([[5, 8], [19, 8], [20.5, 21.5], [3.5, 21.5]], 1.5);
    const handle = (a, y) => `M${a} 11V${y}C${a} ${y - 2} ${n(a + (12 - a) * .45)} ${y - 3.5} 12 ${y - 3.5}S${24 - a} ${y - 2} ${24 - a} ${y}V11`;
    const top = (a, y) => `M${a} 8V${y}C${a} ${y - 2} ${n(a + (12 - a) * .45)} ${y - 3.5} 12 ${y - 3.5}S${24 - a} ${y - 2} ${24 - a} ${y}V8`;
    const fold = f => [[0, {}], [500, {}, 'out'], [620, { m: f(8.5, 5.5) }, 'io'], [760, { m: f(8.5, 7) }, 'io'], [880, {}], [1100, {}]];
    const item = B(9.75, 2, 14.25, 6, 1);
    add('shopping-bag', 'An item drops in, the bag gives at the bottom and the handle stretches', 'own', 'purchase, buy, shop, store, retail, checkout, order, merchandise', 1100, [
      { move: 'bulge', pivot: [12, 21.5], parts: [
        sh(bag),
        { tone: 2, style: 'line', move: 'h', line: handle(8.5, 6.5) },
        { tone: 2, style: 'solid', move: 'sh', solid: top(8.5, 6.5), width: 2.25 }
      ] },
      { extra: true, tone: 2, move: 'item', pivot: [12, 3], line: item, solid: item }
    ], {
      h: fold(handle), sh: fold(top),
      item: hid(1100, [150, { o: 0 }], [200, { o: 1 }, 'in'], [480, { y: 6, r: 15 }], [560, { o: 0, y: 8, s: .6 }]),
      bulge: [[0, {}], [500, {}, 'out'], [620, { sx: 1.08, sy: .91 }, 'io'], [720, { sx: .97, sy: 1.03 }, 'io'], [840, {}], [1100, {}]]
    });
  }

  /* ---- nature ---- */
  {
    const fruit = 'M12 20.75C13.5 20.75 14.75 22 16 22C19 22 22 15 22 11.75A4.9 4.9 0 0 0 17 7C14.8 7 13 8.5 12 9C11 8.5 9.2 7 7 7A4.9 4.9 0 0 0 2 11.75C2 15 5 22 8 22C9.25 22 10.5 20.75 12 20.75Z';
    const glint = 'M5.25 12.5C5.25 11.25 6.25 10.25 7.5 10.25';
    const cut = 'M4.75 12.75C4.75 11 6 9.75 7.75 9.75a.75 .75 0 0 1 0 1.5C6.9 11.25 6.25 11.9 6.25 12.75a.75 .75 0 0 1 -1.5 0Z';
    const leaf = 'M12.25 6C12.25 3.75 14 2.25 17.25 2.25C17.25 4.75 15.25 6 12.25 6Z';
    
  }
  {
    const flame = (x, y) => `M8.5 14.5C10 14.5 11 13.4 11 12C11 10.6 10.5 10 10 9C8.9 6.9 9.8 5 ${x} ${y}C${n(12 + (x - 12) * .4 + .5)} ${n(y + 2.5)} 14 7.9 16 9.5C18 11.1 19 13 19 15C19 18.9 15.9 22 12 22S5 18.9 5 15C5 13.8 5.4 12.7 6 12C6 13.4 7 14.5 8.5 14.5Z`;
    const core = 'M12 13.75C13.5 15.25 14.75 16.25 14.75 17.75C14.75 19.25 13.5 20 12 20S9.25 19.25 9.25 17.75C9.25 16.25 10.5 15.25 12 13.75Z';
    
  }
  {
    const head = (x, y) => `M16 19A3 3 0 0 1 19 16H20A2 2 0 0 0 22 14L${x} ${y}C21.5 9.75 19 7.75 15.75 8L13 10A7 7 0 0 0 6 17A4 4 0 0 0 10 21H18`;
    const body = head(22, 13);
    const fill = 'M16 19A3 3 0 0 1 19 16H20A2 2 0 0 0 22 14V13C22 9.75 19 7.75 15.75 8L13 10A7 7 0 0 0 6 17A4 4 0 0 0 10 21H16Z';
    const ear = 'M13 10L9.6 6.4A2 2 0 0 1 12.4 3.6L15.9 8';
    const back = 'M16.5 8V4a1.9 1.9 0 0 1 3.8 0V9';
    const eye = C(18, 12.5, 1.1);
    const prick = t => [[0, {}], [t, {}, 'io'], [t + 220, { r: -38 }], [t + 320, { r: -38 }, 'out'], [t + 450, { r: 14 }, 'io'], [t + 560, { r: -5 }, 'io'], [t + 640, {}], [1300, {}]];
    const twitch = [[0, {}], [880, {}, 'io'], [950, { m: head(23, 11.9) }, 'io'], [1020, {}, 'io'], [1100, { m: head(23, 11.9) }, 'io'], [1180, {}], [1300, {}]];
    
  }
  {
    const foot = d => `M2 21H${13 + d}C${n(17.4 + d)} 21 ${n(21 + d)} 17.4 ${n(21 + d)} 13V9a2 2 0 1 0 -4 0V13`;
    const shell = C(9, 13, 7.25);
    const whorl = 'M9 13a1.75 1.75 0 0 0 3.5 0a3.5 3.5 0 1 0 -7 0';
    const ring = 'M3.75 13A5.25 5.25 0 0 1 14.25 13A4 4 0 0 1 6.25 13A2.75 2.75 0 0 1 11.75 13H10.25A1.25 1.25 0 0 0 7.75 13A2.5 2.5 0 0 0 12.75 13A3.75 3.75 0 0 0 5.25 13Z';
        
  }
  {
    const dome = 'M2.5 14.5C2.5 9 5.5 5.5 9 5.5S15.5 9 15.5 14.5Z';
    const head = 'M15.25 12.5C18 12.5 16.75 8 19.5 8C21 8 22 9.25 22 10.75S21 13.5 19.75 13.5C18.75 13.5 18.5 14.5 15.25 14.5Z';
    const eye = C(19.5, 10.5, .9);
    const leg = x => `M${x} 14.5V17.5a1.5 1.5 0 0 0 3 0V14.5Z`;
    const sleg = x => `M${x} 16H${x + 3}V18a1.5 1.5 0 0 1 -3 0Z`;
    /* bold: each leg is one thick stroke */
    const limb = x => (s, b) => b ? L([x + 1.5, 15], [x + 1.5, 18.25]) : leg(x);
    const scute = 'M7 9.25H11L12.5 12H5.5Z';
    const hide = a => [[0, {}, 'io'], [320, a], [620, a, 'out'], [860, { sx: 1.02, sy: 1.02 }, 'io'], [960, {}], [1100, {}]];
    
  }
}
