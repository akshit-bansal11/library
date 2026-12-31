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
    add('tv', 'The picture shrinks to a bright line, goes dark and opens again', 'Lucide tv, redrawn', 'television, screen, show, channel, broadcast, watch, set', [
      shape(rc(2, 7, 22, 22, 2.5), { cuts: [{ d: full, move: 'cut', pivot: [12, 14.5] }] }),
      ink(ln([7, 2.5], [12, 7], [17, 2.5])),
      { tone: 3, style: 'line', move: 'pic', line: full },
      { tone: 2, tones: DUO, move: 'cut', pivot: [12, 14.5], solid: full }
    ], {
      pic: [[0, {}, inn], [220, { m: flat }, io], [380, { m: spot }], [520, { m: spot }, out], [660, { m: flat }, out], [900, {}], [1000, {}]],
      cut: [[0, {}, inn], [220, { sy: .08 }, io], [380, { sx: 0, sy: .08 }], [520, { sx: 0, sy: .08 }, out], [660, { sy: .08 }, out], [860, { sy: 1.05 }, io], [960, {}], [1000, {}]]
    }, 1000);
  }
  {
    const body = 'M7.25 4H16.75Q18 4 18.6 5.1L22 12V18Q22 20 20 20H4Q2 20 2 18V12L5.4 5.1Q6 4 7.25 4Z';
    const sharp = 'M6 4H18L22 12V20H2V12Z';
    const b = s => s ? sharp : body;
    const split = hbar(3.5, 20.5, 12);
    const leds = [6.5, 10.5].map((x, i) => ({ cut: { d: dot(x, 16, 1.25), move: 'l' + i, pivot: [x, 16] }, leaves: [{ tone: 2 + i, style: 'line', move: 'l' + i, pivot: [x, 16], fill: dot(x, 16, 1.15) }, { tone: 2 + i, tones: DUO, move: 'l' + i, pivot: [x, 16], solid: dot(x, 16, 1.25) }] }));
    const blink = d => [[0, {}], [60 + d, {}, out], [120 + d, { s: .2 }, out], [200 + d, { s: 1.4 }], [280 + d, { s: .2 }, out], [360 + d, { s: 1.4 }, io], [440 + d, {}], [900, {}]];
    add('hard-drive', 'The two drive lights blink in turn as data is written', 'Lucide hard-drive, redrawn', 'disk, storage, drive, hdd, data, save, volume, backup',
      framed(b, [split, ...leds]), { l0: blink(0), l1: blink(260) }, 900);
  }
  add('power-off', 'The slash strikes down through the ring and the stem drops out of its gap, then slots back', 'Lucide power-off, redrawn', 'off, shutdown, disabled, unplugged, standby, switch off, no power', [
    { body: C(12, 13, 8) },
    ink('M18.36 6.64A9 9 0 0 1 20.77 15', { tone: 1 }), ink('M6.16 6.16A9 9 0 1 0 18.84 18.84', { tone: 1 }),
    ink(L([12, 2.5], [12, 7]), { move: 'stem' }),
    ink(L([3, 3], [21, 21]), { tone: 3, move: 'slash' })
  ], {
    slash: [[0, {}, io], [220, { x: -1, y: -1 }, inn], [360, { x: 1.2, y: 1.2 }, io], [500, {}], [1000, {}]],
    stem: [[0, {}], [330, {}, inn], [520, { y: 7 }, out], [620, { y: 6 }, io], [880, { y: -.8 }, io], [1000, {}]]
  }, 1000);

  /* ---- signal: three bars; an unlit bar is a short stub ---- */
  /* keys give sy, a height factor; the bar morphs to that height so its stroke keeps its width */
  const signal = (name, does, lit, keys3, keys) => {
    const moves = {};
    const parts = [3, 10, 17].flatMap((x, i) => {
      const on = i < lit, top = on ? [15, 9, 3][i] : 18.5, r = on ? 1.25 : .75;
      const d = rc(x, top, x + 4, 21, r);
      const h = k => 21 - (21 - top) * k;
      const to = shape => keys3['b' + i].map(([t, v, e]) => [t, 'sy' in v ? { m: shape(h(v.sy)) } : {}, e]);
      moves['b' + i] = to(y => rc(x, y, x + 4, 21, r));
      if (on) moves['i' + i] = to(y => rc(x + 1.25, y + 1.25, x + 2.75, 19.75, 0));
      return [{ line: d, solid: d, tone: on ? i + 1 : 3, solidTone: on ? (lit === 1 ? 2 : i + 1) : (lit === 1 ? 1 : 3), move: 'b' + i },
        ...(on ? [{ body: rc(x + 1.25, top + 1.25, x + 2.75, 19.75, 0), move: 'i' + i }] : [])];
    });
    add(name, does, 'Lucide ' + name + ', redrawn', keys, parts, moves, 1000);
  };
  const still = [[0, {}], [1000, {}]];
  const rise = d => [[0, {}, io], [160, { sy: .25 }], [200 + d, { sy: .25 }, out], [430 + d, { sy: 1.05 }, io], [560 + d, {}], [1000, {}]];
  signal('signal-low', 'The single bar sinks and struggles back up', 1, {
    b0: [[0, {}, io], [220, { sy: .3 }, out], [400, { sy: .75 }, io], [500, { sy: .5 }, out], [680, { sy: .9 }, io], [760, { sy: .75 }, out], [900, { sy: 1.05 }, io], [1000, {}]], b1: still, b2: still
  }, 'weak, reception, network, cellular, bars, poor, one bar, coverage');
  signal('signal-medium', 'Two bars rise in turn, then a third tries and falls back', 2, {
    b0: rise(0), b1: rise(150),
    b2: [[0, {}], [520, {}, out], [700, { sy: 3.2 }, inn], [850, { sy: .6 }, out], [940, { sy: 1.2 }, io], [1000, {}]]
  }, 'fair, reception, network, cellular, bars, two bars, coverage, moderate');
  signal('signal-high', 'The bars rise in turn from the shortest to the tallest', 3, {
    b0: rise(0), b1: rise(150), b2: rise(300)
  }, 'strong, reception, network, cellular, full bars, coverage, excellent');

  /* ---- connection ---- */
  {
    const pair = (a, b, m, t) => [a, b].map(d => ink(d, { tone: t, move: m, pivot: [12, 9] }));
    const wave = d => [[0, {}], [d, {}, out], [d + 150, { s: .7 }, out], [d + 400, { s: 1.06 }, io], [d + 550, {}], [1000, {}]];
    add('broadcast', 'Waves leave the mast on both sides, the inner pair first', 'own', 'radio, antenna, transmit, live, signal, station, stream, on air', [
      shape(pl([[12, 10], [16, 21.5], [8, 21.5]], 1)),
      ...blk(dot(12, 9, 2), { tone: 1 }),
      ...pair('M8.5 12.5A5 5 0 0 1 8.5 5.5', 'M15.5 5.5A5 5 0 0 1 15.5 12.5', 'w0', 2),
      ...pair('M5.3 15.6A9.4 9.4 0 0 1 5.3 2.4', 'M18.7 2.4A9.4 9.4 0 0 1 18.7 15.6', 'w1', 3)
    ], { w0: wave(0), w1: wave(220) }, 1000);
  }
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
  {
    const node = (x, y, m, t) => shape(rc(x, y, x + 6, y + 6, 1.25), { tone: 1, solidTone: t, move: m, pivot: [x + 3, y + 3] });
    const pop = d => [[0, {}], [d, {}, out], [d + 130, { s: 1.03 }, io], [d + 260, { s: .94 }, io], [d + 340, {}], [1100, {}]];
    const run = x => hid(1100, [200, { o: 0 }], [201, { o: 1 }, io], [420, { y: 4 }, io], [600, { x, y: 4 }, io], [760, { x, y: 8 }], [761, { o: 0, x, y: 8 }]);
    add('network', 'A signal leaves the top box, runs down the lines and lights the two boxes below', 'Lucide network, redrawn', 'nodes, topology, lan, hierarchy, connections, servers, tree', [
      node(9, 2, 'top', 1), node(2, 16, 'low', 2), node(16, 16, 'low2', 3),
      ink(ln([5, 16], [5, 12], [19, 12], [19, 16]), {}, 2), ink(L([12, 8], [12, 12]), {}, 2),
      { extra: true, tone: 2, move: 's0', fill: C(12, 8, 1.6) }, { extra: true, tone: 2, move: 's1', fill: C(12, 8, 1.6) }
    ], { top: pop(40), low: pop(740), low2: pop(740), s0: run(-7), s1: run(7) }, 1100);
  }

  /* ---- drawing and editing ---- */
  {
    const handle = 'M9.5 11.5L17 4Q18.6 2.5 20.2 4Q21.6 5.6 20.2 7.2L12.7 14.7Z';
    const tuft = 'M7 14.5C5.2 14.5 4 16 4 17.5C4 19 2 19.5 2.5 20C3.5 21 5 21.5 6.5 21.5C8.6 21.5 10.2 19.8 10.2 17.6C10.2 15.8 8.8 14.5 7 14.5Z';
    const bent = 'M7 14.5C5.2 14.5 3.6 15.6 3 17C2.4 18.3 .8 17.8 1.2 18.8C2.2 20.4 3.8 21.2 5.5 21.3C8 21.5 10.2 19.8 10.2 17.6C10.2 15.8 8.8 14.5 7 14.5Z';
    add('brush', 'The bristles bend along a stroke and leave a band of paint', 'Lucide brush, redrawn', 'paintbrush, paint, draw, art, color, stroke, decorate', [
      { move: 'sweep', parts: [shape(handle), shape(tuft, { tone: 2, solidTone: 2, body: undefined, move: 'bend' }), { tones: DUO, style: 'line', tone: 3, fill: dot(7, 18, 1.5) }] },
      { extra: true, tone: 3, move: 'paint', pivot: [3, 21.5], line: L([3, 21.5], [15, 21.5]), solid: L([3, 21.5], [15, 21.5]), width: 3 }
    ], {
      sweep: [[0, {}, io], [220, { s: .75, x: -1.5, y: -1.5 }, io], [700, { s: .75, x: 2.5, y: -1.5 }, io], [1000, {}]],
      bend: [[0, {}], [200, {}, out], [360, { m: bent }], [660, { m: bent }, io], [860, {}], [1000, {}]],
      paint: hid(1000, [219, { o: 0, sx: 0 }], [220, { sx: 0 }, io], [700, {}], [820, {}], [960, { o: 0 }])
    }, 1000);
  }
  {
    const vane = 'M6 19Q5 19 5 18V11.5Q5 10.8 5.6 10L11.8 3.8Q14.5 1.5 18 3Q21.5 5.5 20.3 9.5Q20 10.8 19 11.8L13 18Q12.2 19 11 19Z';
    const sharp = 'M5 19V10.5L11.8 3.8H18.5L20.3 9.5L12.5 19Z';
    const barb = (i, a, b) => ({ cut: { d: P([[a[0], a[1] - .75], [b[0], b[1] - .75], [b[0], b[1] + .75], [a[0], a[1] + .75]], 0), move: 'f' + i, pivot: a },
      leaves: [{ tone: 3, move: 'f' + i, pivot: a, line: L(a, b) }] });
    const barbs = [barb(0, [14, 7.5], [18, 7.5]), barb(1, [11, 11], [16.5, 11]), barb(2, [10, 15], [15, 15])];
    const ruffle = i => [[0, {}], [i * 130, {}, out], [i * 130 + 170, { r: -32 }, io], [i * 130 + 360, { r: 14 }, io], [i * 130 + 520, {}], [900, {}]];
    add('feather', 'The barbs ruffle open from the tip down and smooth flat', 'Lucide feather, redrawn', 'quill, plume, light, write, bird, soft, lightweight', [
      shape(s => s ? sharp : vane, { cuts: barbs.map(b => b.cut) }), ...barbs.flatMap(b => b.leaves),
      ink(L([2.5, 21.5], [6, 18]))
    ], { f0: ruffle(0), f1: ruffle(1), f2: ruffle(2) }, 900);
  }
  {
    const arc = 'M4.5 12A7.5 7.5 0 1 0 6.7 6.7', head = pl([[3.5, 3.25], [3.25, 10.25], [10.25, 10]], .75);
    add('rotate-ccw', 'The ring unwinds anticlockwise behind its arrowhead and winds up again', 'Lucide rotate-ccw, redrawn', 'undo, counterclockwise, turn left, reset, revert, anticlockwise, restore', [
      { move: 'spin', parts: [{ line: arc, solid: arc, width: 3.5, body: C(12, 12, 6.25) }, { tone: 2, fill: head }] }
    ], { spin: [[0, {}, io], [180, { r: 40, s: .82 }, io], [760, { r: -372, s: .82 }, io], [899, { r: -360 }], [900, {}]] }, 900);
  }
  const flip = (name, does, keys, turn, pivot, a, b, dash) => add(name, does, 'Lucide ' + name + '-2, redrawn', keys, [
    shape(a, { move: 'fold', pivot }), { line: b, solid: b, width: 1.5, tone: 3, solidTone: 2 },
    ...dash.map(d => ink(d, { tone: 2 }, 1.75))
  ], { fold: [[0, {}, io], [360, turn(-1), io], [560, turn(-1), io], [920, turn(1.08), io], [1000, {}]] }, 1000);
  flip('flip-horizontal', 'The left half folds over the centre line onto the right half and back', 'mirror, reflect, invert, horizontal, symmetry, swap sides, transform',
    v => ({ sx: v }), [12, 12], pl([[3, 6], [9, 12], [3, 18]]), pl([[21, 6], [15, 12], [21, 18]]), [3, 9, 15, 21].map(y => L([12, y - 1], [12, y + 1])));
  flip('flip-vertical', 'The top half folds down over the centre line onto the lower half and back', 'mirror, reflect, invert, vertical, symmetry, upside down, transform',
    v => ({ sy: v }), [12, 12], pl([[6, 3], [18, 3], [12, 9]]), pl([[6, 21], [18, 21], [12, 15]]), [3, 9, 15, 21].map(x => L([x - 1, 12], [x + 1, 12])));
  add('crop', 'The two crop corners slide inward and the cut-off edges fall away', 'Lucide crop, redrawn', 'trim, cut, frame, reframe, photo edit, clip, aspect', [
    { body: rc(7.5, 7.5, 16.5, 16.5, 0) },
    ink(ln([6, 2.5], [6, 18], [21.5, 18]), { tone: 1, move: 'a' }),
    ink(ln([2.5, 6], [18, 6], [18, 21.5]), { move: 'b' }),
    ...[[6, 2.5, 6, 4, 'u'], [2.5, 6, 4, 6, 'l'], [18, 20, 18, 21, 'd'], [20, 18, 21.5, 18, 'r']].map(([a, b, c, d, m]) => ({ extra: true, tone: 3, move: m, line: L([a, b], [c, d]), solid: L([a, b], [c, d]), width: 2.5 }))
  ], {
    a: go(1000, { m: ln([8.5, 2.5], [8.5, 15.5], [21.5, 15.5]) }, { m: ln([8.5, 2.5], [8.5, 15.5], [21.5, 15.5]) }, .35, .7),
    b: go(1000, { m: ln([2.5, 8.5], [15.5, 8.5], [15.5, 21.5]) }, { m: ln([2.5, 8.5], [15.5, 8.5], [15.5, 21.5]) }, .35, .7),
    ...Object.fromEntries([['u', 0, -1], ['l', -1, 0], ['d', 0, 1], ['r', 1, 0]].map(([m, x, y]) => [m,
      hid(1000, [340, { o: 0 }], [350, { o: 1 }, inn], [700, { o: 0, x: x * .5, y: y * .5 + .3 }])]))
  }, 1000);
  {
    const a = rc(2.5, 2.5, 10.5, 10.5, 1.5), b = rc(13.5, 13.5, 21.5, 21.5, 1.5);
    const one = pl([[5.5, 5.5], [14.5, 5.5], [14.5, 9.5], [18.5, 9.5], [18.5, 18.5], [9.5, 18.5], [9.5, 14.5], [5.5, 14.5]], 1.5);
    const slide = v => [[0, {}, io], [360, { x: v, y: v }], [800, { x: v, y: v }, io], [1060, {}], [1100, {}]];
    const gone = [[0, {}], [379, {}], [380, { o: 0 }], [759, { o: 0 }], [760, {}], [1100, {}]];
    add('combine', 'Two squares slide over each other and join into one shape', 'own', 'merge, union, join, unite, boolean, group, shapes', [
      { move: 'a', parts: [{ move: 'gone', parts: [shape(a)] }] },
      { move: 'b', parts: [{ move: 'gone', parts: [shape(b, { tone: 2 , body: rc(14.75, 14.75, 20.25, 20.25, .5), solidTone: 2 })] }] },
      ink(L([15, 4], [20, 4], [20, 9]), { tone: 3, style: 'line' }, 2), ink(L([4, 15], [4, 20], [9, 20]), { tone: 3, style: 'line' }, 2),
      { extra: true, move: 'one', pivot: [12, 12], line: one, solid: one }
    ], {
      a: slide(3), b: slide(-3), gone,
      one: hid(1100, [379, { o: 0 }], [380, { o: 1 }, out], [500, { s: 1.12 }, io], [620, {}], [759, {}], [760, { o: 0 }])
    }, 1100);
  }
  {
    const small = rc(3, 9, 15, 21, 2), big = rc(3, 5, 19, 21, 2);
    add('resize', 'The corner handle is dragged outward and the inner frame stretches after it', 'Lucide scaling, redrawn', 'scale, enlarge, stretch, size, transform, drag handle, dimensions', [
      shape(small, { move: 'frame' }),
      ink(ln([15.5, 3], [21, 3], [21, 8.5]), { tone: 3 }),
      ...blk(dot(15, 9, 2.5), { move: 'handle' })
    ], {
      handle: [[0, {}, io], [120, { x: -1, y: 1 }, io], [460, { x: 4.6, y: -4.6 }, io], [600, { x: 4, y: -4 }], [800, { x: 4, y: -4 }, io], [1040, {}], [1100, {}]],
      frame: [[0, {}, io], [180, {}, io], [540, { m: big }], [840, { m: big }, io], [1080, {}], [1100, {}]]
    }, 1100);
  }
  {
    const barrel = pl([[3, 17], [4, 13.5], [14.5, 3], [19, 7.5], [8.5, 18]], 1.2);
    add('pen-line', 'The pen runs along the baseline and the line grows behind its tip', 'Lucide pen-line, redrawn', 'write, edit, signature, compose, underline, draft, rename', [
      { move: 'pen', pivot: [3, 18], parts: [shape(barrel, { cuts: [{ d: pl([[12, 7.2], [13.2, 6], [16, 8.8], [14.8, 10]], 0) }] }), ink(L([12.5, 5], [17, 9.5]), { style: 'line' }, 2)] },
      ink(L([12, 21], [21.5, 21])),
      { extra: true, tone: 2, move: 'trail', pivot: [3, 21], line: L([3, 21], [12, 21]), solid: L([3, 21], [12, 21]), width: 2.5 }
    ], {
      pen: [[0, {}, io], [200, { y: 3, s: .65 }, io], [700, { x: 8, y: 3, s: .65 }, io], [1000, {}]],
      trail: hid(1000, [199, { o: 0, sx: 0 }], [200, { sx: 0 }, io], [700, {}], [820, {}], [950, { o: 0 }])
    }, 1000);
  }
  {
    const pencil = pl([[3, 3], [7.5, 3.5], [18, 14], [19, 19], [14, 18], [3.5, 7.5]], 1.5);
    const star = pl([[18, 2], [19.3, 5.7], [22, 7], [19.3, 8.3], [18, 12], [16.7, 8.3], [14, 7], [16.7, 5.7]], .4);
    const m = L([13, 21.5], [20.5, 21.5]);
    add('pencil-sparkle', 'The pencil makes a short stroke and a sparkle opens at its end', 'own', 'magic pencil, ai writing, enhance, generate, rewrite, smart edit, draw', [
      { move: 'write', pivot: [19, 19], parts: [shape(pencil, { cuts: [{ d: pl([[13.3, 15.4], [15.4, 13.3], [16.4, 14.3], [14.3, 16.4]], 0) }] }), ink(L([13.5, 17], [17, 13.5]), { style: 'line' }, 2)] },
      { tone: 2, line: star, solid: star, move: 'star', pivot: [18, 7] },
      { extra: true, tone: 3, move: 'mark', pivot: [13, 21.5], line: m, solid: m, width: 2 }
    ], {
      write: [[0, {}, io], [180, { x: -6, y: 2, s: .7 }, io], [500, { x: 1.5, y: 2, s: .7 }, io], [700, {}], [1100, {}]],
      mark: hid(1100, [179, { o: 0, sx: 0 }], [180, { sx: 0 }, io], [500, {}], [760, {}], [900, { o: 0 }]),
      star: [[0, {}, io], [200, { s: .35, r: -45 }], [500, { s: .35, r: -45 }, out], [760, { s: 1.03, r: 180 }], [761, { s: 1.03 }, io], [960, {}], [1100, {}]]
    }, 1100);
  }
  {
    const board = 'M14 3H5Q2.5 3 2.5 5.5V18.5Q2.5 21 5 21H19Q21.5 21 21.5 18.5V10';
    const sh = 'M14 3H2.5V21H21.5V10';
    const sq = 'M6 15C7.5 10 10 10 10 13C10 16 12.5 16 14.5 12';
    const nib = pl([[14.5, 9.5], [15, 7], [19.5, 2.5], [21.5, 4.5], [17, 9]], .5);
    add('whiteboard', 'The pen writes the squiggle across the board and comes to rest in its corner', 'own', 'board, sketch, brainstorm, teaching, draw, collaborate, meeting, canvas', [
      { line: s => s ? sh : board, body: s => box(4, 4.5, 13, 19.5, R(s, 1.5)), solid: s => s ? sh : board, width: 2.75 },
      ink(sq, { tone: 2 }, 2),
      { move: 'pen', parts: blk(nib, { tone: 3, solidTone: 2 }) }
    ], {
      pen: [[0, {}, io], [260, { x: -8.5, y: 5.5 }, io], [400, { x: -6.5, y: 1.5 }, io], [520, { x: -4.5, y: 3.5 }, io], [660, { x: -2.5, y: 5 }, io], [800, { x: 0, y: 2.5 }, io], [1060, { y: -.6 }, io], [1100, {}]]
    }, 1100);
  }

  /* ---- layout and windows ---- */
  {
    const pane = rc(5, 5, 10.5, 19, .75), div = vbar(12, 4.5, 19.5, { move: 'div' });
    const w = { move: 'pane', pivot: [5, 12] };
    add('columns', 'The divider slides left and right and the two columns change width', 'Lucide columns-2, redrawn', 'split view, two panes, layout, side by side, sidebar, divide', [
      ...framed(rc(3, 3, 21, 21, 2.5), [div, { cut: { d: pane, ...w }, leaves: [{ tone: 3, tones: DUO, solid: pane, ...w }, { tone: 3, tones: DUO, style: 'line', fill: rc(5, 5, 10, 19, .5), ...w }] }])
    ], {
      div: [[0, {}, io], [300, { x: -4 }, io], [700, { x: 4 }, io], [1000, {}]],
      pane: [[0, {}, io], [300, { sx: .27 }, io], [700, { sx: 1.7 }, io], [1000, {}]]
    }, 1000);
  }
  add('table', 'The header row drops down and the rows below spread and settle', 'Lucide table, redrawn', 'spreadsheet, rows, data, cells, grid, records, sheet',
    framed(rc(3, 3, 21, 21, 2.5), [hbar(4.5, 19.5, 9, { move: 'head' }), hbar(4.5, 10.75, 15, { move: 'row' }, 3), hbar(13.25, 19.5, 15, { move: 'row' }, 3), vbar(12, 10.25, 19.5, { move: 'col', pivot: [12, 19.5] }, 3)]),
    { head: [[0, {}, io], [180, { y: -2 }, inn], [360, { y: 2.2 }, io], [520, { y: -.6 }, io], [700, {}], [900, {}]],
      row: [[0, {}], [300, {}, out], [480, { y: 2 }, io], [660, { y: -.6 }, io], [820, {}], [900, {}]],
      col: [[0, {}], [300, {}, out], [480, { sy: .75 }, io], [660, { sy: 1.05 }, io], [820, {}], [900, {}]] }, 900);
  {
    const btn = (x, i) => { const m = { move: 'd' + i, pivot: [x, 6.75] };
      return { cut: { d: dot(x, 6.75, 1), ...m }, leaves: [{ tone: 2, style: 'line', fill: dot(x, 6.75, 1), ...m }, { tone: 2, tones: DUO, solid: dot(x, 6.75, 1), ...m }] }; };
    const press = d => [[0, {}], [d, {}, io], [d + 100, { s: .25 }, out], [d + 230, { s: 1.3 }, io], [d + 320, {}], [1100, {}]];
    const load = d => [[0, {}], [380, {}, io], [500 + d, { sx: .15 }, out], [800 + d, { sx: 1.08 }, io], [920 + d, {}], [1100, {}]];
    add('app-window', 'The title bar buttons press one by one and the page below loads in', 'Lucide app-window, redrawn', 'application, browser, program, desktop, window, web page, software',
      framed(rc(2, 3.5, 22, 20.5, 2.5), [btn(5.75, 0), btn(9.25, 1), btn(12.75, 2), hbar(3.5, 20.5, 10, {}, 2),
        hbar(5.5, 18.5, 13.75, { move: 'p0', pivot: [5.5, 13.75] }, 3), hbar(5.5, 14, 17, { move: 'p1', pivot: [5.5, 17] }, 3)]),
      { d0: press(0), d1: press(110), d2: press(220), p0: load(0), p1: load(160) }, 1100);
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
    const label = rc(5.5, 6.25, 12.5, 9.75, 1);
    const ch = x => ({ extra: true, tone: 3, move: 't' + x, fill: rc(x, 13, x + 2, 15, .5) });
    const typed = d => hid(1100, [d, { o: 0 }], [d + 1, { o: 1 }], [960, {}], [1040, { o: 0 }]);
    add('float-label', 'The label climbs to the top of the field as a cursor types below it', 'own', 'text field, input, form, floating label, placeholder, type', [
      { line: field, solid: field, width: 2.25, body: rc(4, 11, 20, 18.5, 1) },
      { move: 'label', parts: blk(label) },
      ink(L([6, 12], [6, 16]), { move: 'cur', tone: 1 }, 2),
      ch(6), ch(9), ch(12)
    ], {
      label: [[0, {}, io], [200, { y: 7.75 }], [360, { y: 7.75 }, io], [620, { y: -1 }, io], [760, {}], [1100, {}]],
      cur: [[0, {}, io], [200, { x: 0 }], [640, {}], [641, { x: 3 }], [740, { x: 3 }], [741, { x: 6 }], [840, { x: 6 }], [841, { x: 9 }], [980, { x: 9 }, io], [1100, {}]],
      t6: typed(640), t9: typed(740), t12: typed(840)
    }, 1100);
  }
  {
    const main = rc(6.5, 4, 17.5, 16, 2), lft = rc(2.5, 6, 3, 14, .25), rgt = rc(21, 6, 21.5, 14, .25);
    const slab = (d, move, more = {}) => ({ line: d, solid: d, width: 1.5, move, ...more });
    const end = m => [[0, {}, io], [600, { m }], [999, { m }], [1000, {}]];
    add('carousel', 'The slides move on one place and the dot below follows', 'own', 'slider, slideshow, gallery, swipe, slides, banner, next slide', [
      slab(main, 'main'), { body: main, move: 'main' },
      slab(rgt, 'next', { tone: 2 }), { move: 'old', parts: [slab(lft, undefined, { tone: 3 })] },
      { extra: true, move: 'new', line: rgt, solid: rgt, width: 1.5, tone: 3 },
      ...blk(rc(6.75, 18.75, 10.75, 21.25, 1.25), { move: 'on', tone: 1 }),
      ...blk(dot(14, 20, 1.25), { move: 'off', tone: 3 }), ...blk(dot(17.75, 20, 1.25), { tone: 3 })
    ], {
      main: end(lft), next: end(main),
      old: [[0, {}, out], [300, { o: 0 }], [999, { o: 0 }], [1000, {}]],
      new: hid(1000, [300, { o: 0, x: 1 }, out], [600, {}], [999, {}]),
      on: [[0, {}, io], [600, { x: 5.75 }], [999, { x: 5.75 }], [1000, {}]],
      off: [[0, {}, io], [600, { x: -5.25 }], [999, { x: -5.25 }], [1000, {}]]
    }, 1000);
  }
  {
    const tiles = [[3, 3], [14, 3], [3, 14], [14, 14]];
    add('grid-list', 'The tiles stretch into rows and fold back into tiles', 'own', 'view toggle, layout switch, grid view, list view, tiles, rows, display',
      tiles.map(([x, y], i) => shape(rc(x, y, x + 7, y + 7, 1.25), { move: 't' + i, tone: 1, solidTone: [1, 2, 2, 1][i] })),
      Object.fromEntries(tiles.map((t, i) => { const row = rc(3, 2.5 + i * 5.25, 21, 5.75 + i * 5.25, 1.25);
        return ['t' + i, [[0, {}, io], [360, { m: row }], [640, { m: row }, io], [1000, {}], [1100, {}]]]; })), 1100);
  }
  {
    const main = rc(3, 7, 21, 17, 2), top = rc(3.5, 2.5, 20.5, 3, .25), bot = rc(3.5, 21, 20.5, 21.5, .25);
    const slab = (d, more) => ({ line: d, solid: d, width: 1.5, ...more });
    const end = m => [[0, {}, io], [600, { m }], [899, { m }], [900, {}]];
    add('gallery-vertical', 'The middle slide scrolls up and the next one takes its place', 'Lucide gallery-vertical, redrawn', 'slides, stack, carousel, vertical scroll, photos, feed', [
      slab(main, { move: 'main' }), { body: main, move: 'main' }, slab(bot, { tone: 2, move: 'next' }),
      { move: 'old', parts: [slab(top, { tone: 3 })] }, { extra: true, ...slab(bot, { tone: 3, move: 'new' }) }
    ], {
      main: end(top), next: end(main),
      old: [[0, {}, out], [300, { o: 0, y: -1 }], [899, { o: 0 }], [900, {}]],
      new: hid(900, [300, { o: 0, y: 1 }, out], [600, {}], [899, {}])
    }, 900);
  }
  {
    const tall = rc(6, 2.5, 18, 21.5, 2.5), wide = rc(2.5, 8, 21.5, 20, 2.5), high = rc(6.5, 2, 17.5, 21.5, 2.5);
    add('rectangle-vertical', 'A wide frame narrows and rises into an upright one', 'Lucide rectangle-vertical, redrawn', 'portrait, shape, frame, orientation, upright, box, aspect', [
      shape(tall, { move: 'f', cuts: [{ d: dot(12, 17.5, 1.5), move: 'still' }] }), { tone: 2, style: 'line', fill: dot(12, 17.5, 1.25) }, { tone: 2, tones: DUO, solid: dot(12, 17.5, 1.5) }
    ], { f: [[0, {}, io], [300, { m: wide }], [440, { m: wide }, io], [720, { m: high }, io], [900, {}]], still: [[0, {}], [900, {}]] }, 900);
  }
  {
    const tri = (pts, more) => [{ style: 'line', line: ln(pts[0], pts[1], pts[2]), tone: 2, ...more }, { style: 'solid', solid: pl(pts, .75), tone: 2, ...more }];
    add('separator-vertical', 'The divider is dragged left, then right, and the side arrows press outward', 'Lucide separator-vertical, redrawn', 'splitter, resize, divider, drag, panes, adjust width', [
      { body: rc(9, 4, 15, 20, 2) },
      ink(L([12, 3], [12, 21]), { tone: 1, move: 'div' }),
      ...tri([[7, 8], [3, 12], [7, 16]], { move: 'l' }), ...tri([[17, 8], [21, 12], [17, 16]], { move: 'r' })
    ], {
      div: [[0, {}, io], [280, { x: -3 }, io], [700, { x: 3 }, io], [1000, {}]],
      l: [[0, {}, io], [300, { x: -.8 }, io], [500, {}], [1000, {}]],
      r: [[0, {}], [420, {}, io], [720, { x: .8 }, io], [940, {}], [1000, {}]]
    }, 1000);
  }

  /* corner marks: [end, vertex, end] and the outward direction */
  const Q = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
  const marks = (vx, len, move) => Q.map(([x, y], i) => ink(ln([12 + x * vx, 12 + y * (vx + len)], [12 + x * vx, 12 + y * vx], [12 + x * (vx + len), 12 + y * vx]), { tone: 2, move: move + i }));
  const each = (move, keys) => Object.fromEntries(Q.map(([x, y], i) => [move + i, keys.map(([t, v, e]) => [t, v ? { x: x * v, y: y * v } : {}, e])]));
  add('maximize', 'The small window inside grows until it fills the corner marks', 'Lucide maximize, redrawn', 'full screen, enlarge, window, zoom, expand view, fit', [
    ...marks(9.5, -5, 'c'), shape(rc(8, 8, 16, 16, 1.5), { tone: 1, move: 'win' })
  ], {
    win: [[0, {}, io], [140, { m: rc(9, 9, 15, 15, 1.5) }, io], [460, { m: rc(4.5, 4.5, 19.5, 19.5, 2) }, io], [580, { m: rc(5.5, 5.5, 18.5, 18.5, 2) }], [700, { m: rc(5.5, 5.5, 18.5, 18.5, 2) }, io], [900, {}]],
    ...each('c', [[0, 0, io], [360, 0, out], [480, .4, io], [640, 0], [900, 0]])
  }, 900);
  add('minimize', 'The four corner marks fold inward and press the window down to small', 'Lucide minimize, redrawn', 'exit full screen, reduce, window, shrink view, restore down, smaller', [
    ...marks(6, 3.5, 'c'), shape(rc(10, 10, 14, 14, .75), { tone: 1, move: 'win' })
  ], {
    win: [[0, {}, io], [240, { m: rc(8.25, 8.25, 15.75, 15.75, 1.5) }, inn], [500, { m: rc(10.75, 10.75, 13.25, 13.25, .75) }, io], [700, {}], [900, {}]],
    ...each('c', [[0, 0, io], [240, .5, inn], [500, -1.25, io], [700, 0], [900, 0]])
  }, 900);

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
    const shoot = d => [[0, 0, io], [200 + d, -3.5, out], [460 + d, 1, io], [600 + d, 0], [1000, 0]];
    add('expand', 'Arrows shoot from the centre to the corners, one diagonal after the other', 'Lucide expand, redrawn', 'full screen, enlarge, spread, grow, zoom out, four arrows', [
      { body: rc(8, 8, 16, 16, 1.5) },
      ...Q.map(([x, y], i) => arrow([12 + x * 3, 12 + y * 3], [12 + x * 9, 12 + y * 9], 'a' + i))
    ], Object.fromEntries(Q.map((q, i) => ['a' + i, diag(shoot(i % 2 ? 250 : 0), q)])), 1000);
  }
  {
    add('shrink', 'Arrows drive in from the corners and squeeze a dot at the centre', 'Lucide shrink, redrawn', 'compress, reduce, exit full screen, squeeze, zoom in, four arrows', [
      { body: C(12, 12, 4) },
      ...Q.map(([x, y], i) => arrow([12 + x * 9, 12 + y * 9], [12 + x * 3.5, 12 + y * 3.5], 'a' + i)),
      ...blk(dot(12, 12, 1.5), { move: 'dot', tone: 3 })
    ], {
      ...Object.fromEntries(Q.map((q, i) => ['a' + i, diag([[0, 0, io], [260, .5, inn], [500, -1.2, io], [700, 0], [900, 0]], q)])),
      dot: [[0, {}, io], [260, { s: 1.5 }, inn], [500, { s: .5 }, out], [700, { s: 1.25 }, io], [900, {}]]
    }, 900);
  }
  {
    const pane = rc(5, 5, 10.5, 10.5, .75), m = { move: 'pane', pivot: [5, 5] };
    add('grid-2x2', 'The cross lines slide apart and back, so the four panes trade size', 'Lucide grid-2x2, redrawn', 'four panes, window, quadrants, layout, tiles, split view', framed(rc(3, 3, 21, 21, 2.5), [
      vbar(12, 4.5, 19.5, { move: 'v' }), hbar(4.5, 10.75, 12, { move: 'h' }), hbar(13.25, 19.5, 12, { move: 'h' }),
      { cut: { d: pane, ...m }, leaves: [{ tone: 3, tones: DUO, solid: pane, ...m }, { tone: 3, tones: DUO, style: 'line', fill: rc(5, 5, 10, 10, .5), ...m }] }
    ]), {
      v: [[0, {}, io], [300, { x: 3.5 }, io], [700, { x: -3.5 }, io], [1000, {}]],
      h: [[0, {}, io], [300, { y: 3.5 }, io], [700, { y: -3.5 }, io], [1000, {}]],
      pane: [[0, {}, io], [300, { s: 1.6 }, io], [700, { s: .36 }, io], [1000, {}]]
    }, 1000);
  }
  add('collapse', 'Two arrows drive toward each other along the diagonal and stop short of touching', 'Lucide minimize-2, redrawn', 'reduce, fold, close up, shrink, two arrows, diagonal, exit full screen', [
    { body: C(12, 12, 8) },
    arrow([20.5, 3.5], [13.5, 10.5], 'a'), arrow([3.5, 20.5], [10.5, 13.5], 'b')
  ], {
    a: diag([[0, 0, io], [260, -1, inn], [480, 1.1, out], [580, .6, io], [800, 0], [900, 0]], [-1, 1]),
    b: diag([[0, 0, io], [260, -1, inn], [480, 1.1, out], [580, .6, io], [800, 0], [900, 0]], [1, -1])
  }, 900);
}
