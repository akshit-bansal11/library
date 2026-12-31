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
    add('compass', 'The needle swings widely and settles back on its bearing', 'Lucide compass, redrawn', 'navigate, direction, north, explore, bearing, orientation, travel, heading', 1100, [
      { line: C(12, 12, 9.5), body: C(12, 12, 9.5), solid: C(12, 12, 10.25), cuts: [{ d: needle, move: 'n' }] },
      { tone: 2, style: 'line', move: 'n', line: needle },
      { tone: 2, style: 'line', move: 'n', fill: north },
      { tone: 3, tones: DUO, style: 'solid', move: 'n', solid: south }
    ], { n: [[0, {}, 'io'], [220, { r: 120 }, 'io'], [450, { r: -80 }, 'io'], [660, { r: 40 }, 'io'], [840, { r: -18 }, 'io'], [980, { r: 6 }, 'io'], [1100, {}]] });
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
    const toe = (x, y) => s => s ? `M${x} ${y + 9.5}V${y + 3}Q${x} ${y} ${x + 3} ${y}T${x + 6} ${y + 3}L${x + 4.75} ${y + 9.5}Z`
      : `M${x} ${y + 8.5}V${y + 3}C${x} ${y + 1.2} ${x + 1.3} ${y} ${x + 3} ${y}S${x + 6} ${y + 1.2} ${x + 6} ${y + 3}C${x + 6} ${y + 5} ${x + 4.75} ${y + 6.5} ${x + 4.75} ${y + 8.5}Q${x + 4.75} ${y + 9.5} ${x + 3.75} ${y + 9.5}H${x + 1}Q${x} ${y + 9.5} ${x} ${y + 8.5}Z`;
    const heel = (x, y) => s => s ? `M${x} ${y}h4.5v4h-4.5Z` : `M${x} ${y}h4.5v1.75a2.25 2.25 0 0 1 -4.5 0Z`;
    const toeR = s => s ? 'M20 14V7.5Q20 4.5 17 4.5T14 7.5L15.25 14Z'
      : 'M20 13V7.5C20 5.7 18.7 4.5 17 4.5S14 5.7 14 7.5C14 9.5 15.25 11 15.25 13Q15.25 14 16.25 14H19Q20 14 20 13Z';
    const foot = (m, t, h, tone, pivot) => ({ move: m, pivot, parts: [sh(t, { tone }), sh(h, { tone })] });
    const step = (t) => [[0, {}], [t, {}, 'out'], [t + 180, { y: -1, s: .84 }, 'in'], [t + 300, { y: .4, s: 1.03 }, 'out'], [t + 420, { s: .97 }, 'io'], [t + 500, {}], [1100, {}]];
    add('footprints', 'The left foot lifts and stamps, then the right one does the same', 'Lucide footprints, redrawn', 'steps, walk, track, trail, path, hike, visit, pedestrian', 1100, [
      foot('l', toe(4, 2.5), heel(4.25, 15.5), 1, [7, 12]),
      foot('r', toeR, heel(15.25, 17.5), 2, [17, 14])
    ], { l: step(0), r: step(450) });
  }
  {
    const top = 'M8.47 2.82A8 8 0 0 1 20 10C20 11.18 19.69 12.38 19.19 13.53';
    const low = 'M17.07 17.07C15.44 19.24 13.54 20.98 12.6 21.8Q12 22.3 11.4 21.8C9.54 20.19 4 14.99 4 10A8 8 0 0 1 5.43 5.43';
    const a = 'M7.14 3.64A8 8 0 0 1 20 10C20 11.7 19.4 13.3 18.36 14.86Z';
    const b = 'M4.31 7.81L14.19 17.69C13.4 19 13 20 12.6 21.8Q12 22.3 11.4 21.8C9.5 20.2 4 15 4 10Q4 8.9 4.31 7.81Z';
    /* the dot, sliced off where the slash clears it */
    const dot = 'M10.77 7.27A3 3 0 0 1 14.73 11.23Z';
    const part = m => [[0, {}], [330, {}, 'out'], [400, { x: m * .9, r: m * 3 }, 'io'], [560, { x: -m * .2 }, 'io'], [700, {}], [800, {}]];
    add('location-off', 'The slash draws back and strikes, knocking the two sides of the pin apart', 'Lucide map-pin-off, redrawn', 'gps off, no location, map, pin, disabled, hidden, place, tracking', 800, [
      { move: 'a', pivot: [12, 12], parts: [
        { line: top, body: a, solid: a, cuts: [{ d: dot }] },
        { tone: 2, style: 'line', fill: dot },
        { tone: 3, tones: DUO, style: 'solid', solid: dot }
      ] },
      { move: 'b', pivot: [12, 12], parts: [{ line: low, body: b, solid: b }] },
      ink(L([3, 3], [21, 21]), { move: 'cut', pivot: [3, 3] })
    ], { a: part(1), b: part(-1), cut: [[0, {}, 'io'], [220, { s: .35 }], [280, { s: .35 }, 'in'], [360, { s: 1.04 }, 'out'], [440, { s: .98 }, 'io'], [520, {}], [800, {}]] });
  }
  {
    /* l and r: how far each outer panel is folded in, 0 to 1 */
    const x = (a, b, k) => n(a + (b - a) * k);
    const map = (l, r) => s => P([[x(3, 7.5, l), x(6, 3.75, l)], [9, 3], [15, 6], [x(21, 16.5, r), x(3, 5.25, r)], [x(21, 16.5, r), x(18, 20.25, r)], [15, 21], [9, 18], [x(3, 7.5, l), x(21, 18.75, l)]], R(s, 1));
    const left = l => s => P([[x(3, 6.5, l), x(6, 4.25, l)], [8.25, 3.4], [8.25, 18.4], [x(3, 6.5, l), x(21, 19.25, l)]], R(s, .8));
    const right = r => s => P([[15.75, 5.6], [x(21, 17.5, r), x(3, 4.75, r)], [x(21, 17.5, r), x(18, 19.75, r)], [15.75, 20.6]], R(s, .8));
    const keys = (f) => [[0, {}, 'io'], [260, { m: f(1, 1) }], [360, { m: f(1, 1) }, 'io'], [560, { m: f(-.08, 1) }, 'io'], [660, { m: f(0, 1) }, 'io'], [860, { m: f(0, -.08) }, 'io'], [960, {}], [1000, {}]];
    add('map', 'The folded panels open out one by one and lie flat', 'Lucide map, redrawn', 'atlas, navigate, location, route, travel, directions, geography, plan', 1000, [
      { line: map(0, 0), body: map(0, 0), move: 'o' },
      { tone: 2, style: 'line', line: L([9, 3], [9, 18]) + L([15, 6], [15, 21]) },
      { solid: left(0), move: 'sl' },
      { tone: 2, solid: P_([[9.75, 3.4], [14.25, 5.6], [14.25, 20.6], [9.75, 18.4]], .8) },
      { solid: right(0), move: 'sr' }
    ], { o: keys(map), sl: keys(l => left(l)), sr: keys((l, r) => right(r)) });
  }
  {
    const pin = s => s ? 'M12 17.5Q6 12 6 8C6 4.7 8.7 2 12 2S18 4.7 18 8Q18 12 12 17.5Z'
      : 'M11.4 16.8C9.9 15.4 6 11.6 6 8C6 4.7 8.7 2 12 2S18 4.7 18 8C18 11.6 14.1 15.4 12.6 16.8Q12 17.3 11.4 16.8Z';
    const hole = inner(C(12, 8, 2.25), C(12, 8, 2));
    const sheet = P_([[5, 14], [19, 14], [21.75, 22], [2.25, 22]], 1);
    const ring = 'M7 19a5 1.75 0 1 0 10 0a5 1.75 0 1 0 -10 0Z';
    add('map-location', 'The pin lands on the map and a ring runs out across the sheet', 'Lucide map-pinned, redrawn', 'address, place, destination, pinned, venue, gps, directions, spot', 1000, [
      { line: O([[8, 14], [5, 14], [2.25, 22], [21.75, 22], [19, 14], [16, 14]], 1), body: sheet },
      { tone: 2, solid: P_([[5, 14], [7.25, 14], [12, 19.75], [16.75, 14], [19, 14], [21.75, 22], [2.25, 22]], .8) },
      { extra: true, tone: 2, move: 'ring', pivot: [12, 19], line: ring, solid: ring, width: 1.25 },
      { move: 'pin', pivot: [12, 17], parts: [sh(pin, { cuts: [hole.cut] }), ...hole.leaves] }
    ], {
      pin: [[0, {}, 'io'], [260, { y: -2.5, s: .85 }], [330, { y: -2.5, s: .85 }, 'in'], [470, { sx: 1.12, sy: .86 }, 'out'], [580, { sx: .98, sy: 1.01 }, 'io'], [720, {}], [1000, {}]],
      ring: hid(1000, [470, { o: 0, s: .3 }, 'out'], [520, { o: 1, s: .8 }, 'out'], [850, { o: 0, s: 1.7 }])
    });
  }
  {
    const road = 'M9 19H17.5a3.5 3.5 0 0 0 0-7H6.5a3.5 3.5 0 0 1 0-7H15';
    const hole = C(18, 5, 1.25);
    const way = [[6, 19], [9, 19], [17.5, 19], [20, 18], [21, 15.5], [20, 13], [17.5, 12], [6.5, 12], [4, 11], [3, 8.5], [4, 6], [6.5, 5], [15, 5], [18, 5]];
    let len = 0;
    const at = way.map((p, i) => len += i ? Math.hypot(p[0] - way[i - 1][0], p[1] - way[i - 1][1]) : 0);
    add('route', 'A dot sets off from the start, follows the winding road and reaches the end mark', 'Lucide route, redrawn', 'path, directions, journey, road, trip, navigate, waypoints, itinerary', 1400, [
      sh(C(6, 19, 3)),
      ink(road, {}, 2),
      { move: 'end', pivot: [18, 5], parts: [
        { line: C(18, 5, 3), body: C(18, 5, 3), solid: C(18, 5, 3.5), cuts: [{ d: hole }] },
        { tone: 3, tones: DUO, style: 'solid', solid: hole }
      ] },
      { extra: true, tone: 2, move: 'dot', pivot: [6, 19], fill: C(6, 19, 1.9) }
    ], {
      dot: [[0, { o: 0 }], [99, { o: 0, s: 0 }], ...way.map((p, i) => [Math.round(100 + 950 * at[i] / len), { x: n(p[0] - 6), y: p[1] - 19 }]), [1180, { x: 12, y: -14, s: 0 }], [1200, { x: 12, y: -14, o: 0 }], [1201, { o: 0 }], [1400, { o: 0 }]],
      end: [[0, {}], [1040, {}, 'out'], [1140, { s: .7 }, 'io'], [1260, { s: 1.05 }, 'io'], [1350, {}], [1400, {}]]
    });
  }

  /* ---- controls and status ---- */
  {
    const bar = (a, y, tone, m) => ({ tone, move: m, line: L([a, y], [24 - a, y]), solid: L([a, y], [24 - a, y]), width: 3 });
    const drop = (x, t, y) => [[0, { o: 0 }], [t, { o: 0 }], [t + 40, { o: 1 }, 'in'], [t + 380, { y, o: 1 }], [t + 460, { y, o: 0, s: .4 }], [1200, { o: 0 }]];
    const hit = (t) => [[0, {}], [t, {}, 'out'], [t + 70, { y: 1 }, 'io'], [t + 160, { y: -.4 }, 'io'], [t + 240, {}], [1200, {}]];
    const specks = [[5, 'a', 0, 2], [19, 'b', 60, 2], [8.5, 'c', 120, 8], [15.5, 'd', 180, 8], [12, 'e', 240, 18.5]];
    add('filter', 'Specks fall through the three lines, fewer getting past each one', 'Lucide list-filter, redrawn', 'sort, refine, narrow, sift, search, criteria, funnel, results', 1200, [
      { body: s => P([[5.5, 8], [18.5, 8], [17, 10.25], [7, 10.25]], R(s, .5)) },
      { body: s => P([[9, 13.75], [15, 13.75], [14, 16.25], [10, 16.25]], R(s, .5)) },
      bar(3, 6, 1, 'l1'), bar(7, 12, 2, 'l2'), bar(10, 18, 3, 'l3'),
      ...specks.map(([x, m]) => ({ extra: true, tone: 2, move: m, pivot: [x, 2.5], fill: C(x, 2.5, 1.2) }))
    ], {
      ...Object.fromEntries(specks.map(([x, m, t, y]) => [m, drop(x, t, y)])),
      l1: hit(230), l2: hit(440), l3: hit(600)
    });
  }
  {
    const line = y => L([3, y], [21, y]);
    const turn = (y, r) => [[0, {}, 'io'], [130, { y: -y * .15 }, 'io'], [380, { y: y * 1.05, r: r * 1.1 }, 'io'], [480, { y, r }], [700, { y, r }, 'io'], [930, { y: -y * .08, r: -r * .08 }, 'io'], [1000, {}]];
    add('menu', 'The outer lines cross into an X as the middle one hides, then all return', 'Lucide menu, redrawn', 'hamburger, navigation, drawer, sidebar, list, options, more, close', 1000, [
      { body: B(3, 8, 21, 16, 2) },
      { line: line(12), solid: line(12), width: 3, move: 'mid' },
      ink(line(5.5), { move: 'top', pivot: [12, 5.5] }, 3),
      ink(line(18.5), { move: 'bot', pivot: [12, 18.5] }, 3)
    ], {
      top: turn(6.5, 45), bot: turn(-6.5, -45),
      mid: [[0, {}], [130, {}, 'in'], [330, { sx: 0, o: 0 }], [750, { sx: 0, o: 0 }, 'out'], [920, { sx: 1.05 }], [1000, {}]]
    });
  }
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
    add('box', 'The lid flaps swing open and drop shut', 'Lucide box, redrawn', 'carton, cube, crate, storage, product, parcel, object, 3d', 1000, [
      { line: hex, body: hex },
      { tone: 2, style: 'line', line: L([3.5, 7.25], [12, 12], [20.5, 7.25]) + L([12, 12], [12, 21.5]) },
      ...[1, -1].map(k => ({ style: 'line', move: side(k), line: flap(k, 12, 12) })),
      ...[1, -1].map(k => ({ tone: 1, style: 'solid', move: 's' + side(k), solid: sflap(k, 7.75, 3, 12 - .75 * k, 10.7) })),
      { tone: 2, solid: face([[3.5, 8.6], [11.25, 12.9], [11.25, 21], [3.5, 16.75]]) },
      { tone: 3, solid: face([[20.5, 8.6], [12.75, 12.9], [12.75, 21], [20.5, 16.75]]) }
    ], { l: lid(open(1)), r: lid(open(-1)), sl: lid(sopen(1)), sr: lid(sopen(-1)) });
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
    add('boxes', 'The top box is set down onto the two below', 'own', 'stack, inventory, stock, warehouse, parcels, storage, pile, bulk', 900, [
      one('a', 2, 13.5, 10, 21.5, 1), one('b', 14, 13.5, 22, 21.5, 1), one('top', 7, 2.5, 17, 9.5, 2)
    ], {
      top: [[0, {}, 'io'], [260, { x: -3.5, r: -4 }, 'io'], [400, { x: 1, r: 3 }, 'in'], [540, { y: 1.6 }, 'out'], [620, { y: -.3, sx: 1.08, sy: .92 }, 'io'], [760, {}], [900, {}]],
      a: give(-.2), b: give(.2)
    });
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
    add('container', 'The end doors swing open on their hinges and shut', 'own', 'shipping, cargo, freight, logistics, port, export, docker, doors', 1000, [
      { extra: true, tone: 2, move: 'in', line: frame, solid: frame, width: 1.25 },
      hinge('l', 2.5, 11.5, 7.5), hinge('r', 12.5, 21.5, 16.5)
    ], { l: swing(12), r: swing(-12), in: hid(1000, [100, { o: 0 }], [180, { o: 1 }], [780, { o: 1 }], [860, { o: 0 }]) });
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
    add('package', 'The two flaps fold shut and the tape runs down the middle', 'own', 'parcel, shipment, delivery, order, carton, tape, unboxing, mail', 1200, [
      { line: front, body: front, solid: P_([[3, 8.5], [9.25, 8.5], [9.25, 14], [14.75, 14], [14.75, 8.5], [21, 8.5], [21, 21], [3, 21]], 1) },
      ...[1, -1].map(k => ({ tone: 1, style: 'line', move: k > 0 ? 'l' : 'r', line: shut(k), body: shut(k) })),
      ...[1, -1].map(k => ({ tone: 3, style: 'solid', move: k > 0 ? 'sl' : 'sr', solid: P_([[12 - 6 * k, 3], [12 - 2 * k, 3], [12 - 2 * k, 7], [12 - 8.5 * k, 7]], .6) })),
      { tone: 2, style: 'line', move: 'tape', pivot: [12, 3], line: tape },
      { tone: 2, solid: B(10.75, 3, 13.25, 12.5, .5), style: 'solid', move: 'tape', pivot: [12, 3] }
    ], {
      l: lid(open(1)), r: lid(open(-1)),
      sl: [[0, {}, 'io'], [260, { x: -2, y: -1, r: -35 }], [420, { x: -2, y: -1, r: -35 }, 'in'], [600, {}], [1200, {}]],
      sr: [[0, {}, 'io'], [260, { x: 2, y: -1, r: 35 }], [420, { x: 2, y: -1, r: 35 }, 'in'], [600, {}], [1200, {}]],
      tape: [[0, {}, 'in'], [150, { sy: 0, o: 0 }], [700, { sy: 0, o: 0 }], [720, { sy: .05 }, 'io'], [1000, { sy: 1.12 }, 'io'], [1100, {}], [1200, {}]]
    });
  }
  {
    const zig = [[6, 20.75], [8, 19.25], [10, 20.75], [12, 19.25], [14, 20.75], [16, 19.25], [18, 20.75]];
    const paper = O([[6, 3.5], ...zig, [18, 3.5]], .3);
    const rows = [8, 11.75, 15.5];
    const slot = y => B(8.75, y - .75, 15.25, y + .75, .75);
    add('receipt', 'The paper feeds out of the slot line by line', 'Lucide receipt, redrawn', 'bill, invoice, payment, purchase, proof, transaction, slip, expense', 1200, [
      ink(L([2.5, 3], [21.5, 3]), {}, 2.5),
      { move: 'feed', pivot: [12, 3.5], parts: [
        { line: paper, body: s => paper(s) + 'Z', solid: P_([[5.5, 5.25], [18.5, 5.25], [18.5, 21.25], [16, 19.5], [14, 21.25], [12, 19.5], [10, 21.25], [8, 19.5], [5.5, 21.25]], .3), cuts: rows.map(y => ({ d: slot(y) })) },
        ...rows.map(y => ({ tone: 2, style: 'line', line: L([9.5, y], [14.5, y]) })),
        ...rows.map(y => ({ tone: 3, tones: DUO, style: 'solid', solid: slot(y) }))
      ] }
    ], { feed: [[0, {}, 'io'], [200, { sy: .2 }], [300, { sy: .2 }, 'out'], [420, { sy: .47 }], [520, { sy: .47 }, 'out'], [640, { sy: .7 }], [740, { sy: .7 }, 'out'], [860, { sy: .87 }], [930, { sy: .87 }, 'out'], [1050, {}, 'io'], [1140, {}], [1200, {}]] });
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
    add('apple', 'The leaf flutters on its stem while the fruit hangs still', 'Lucide apple, redrawn', 'fruit, food, healthy, fresh, snack, orchard, nutrition, diet', 1000, [
      sh(fruit, { cuts: [{ d: cut }] }),
      { tone: 2, style: 'line', line: glint },
      { tone: 3, tones: DUO, style: 'solid', solid: cut },
      ink('M12 8.5Q12 7 12.25 6', {}, 1.75),
      { tone: 2, move: 'leaf', pivot: [12.25, 6], line: leaf, solid: leaf }
    ], { leaf: [[0, {}, 'io'], [140, { r: -16, sy: .75 }, 'io'], [280, { r: 20 }, 'io'], [400, { r: -12, sy: .65 }, 'io'], [520, { r: 16 }, 'io'], [640, { r: -8, sy: .85 }, 'io'], [760, { r: 7 }, 'io'], [880, { r: -3 }, 'io'], [1000, {}]] });
  }
  {
    const flame = (x, y) => `M8.5 14.5C10 14.5 11 13.4 11 12C11 10.6 10.5 10 10 9C8.9 6.9 9.8 5 ${x} ${y}C${n(12 + (x - 12) * .4 + .5)} ${n(y + 2.5)} 14 7.9 16 9.5C18 11.1 19 13 19 15C19 18.9 15.9 22 12 22S5 18.9 5 15C5 13.8 5.4 12.7 6 12C6 13.4 7 14.5 8.5 14.5Z`;
    const core = 'M12 13.75C13.5 15.25 14.75 16.25 14.75 17.75C14.75 19.25 13.5 20 12 20S9.25 19.25 9.25 17.75C9.25 16.25 10.5 15.25 12 13.75Z';
    add('flame', 'The inner flame licks up and the outer tip flickers', 'Lucide flame, redrawn', 'fire, hot, burn, heat, trending, popular, energy, streak', 1100, [
      { line: flame(12, 3), body: flame(12, 3), solid: flame(12, 3), move: 'tip', cuts: [{ d: core, move: 'core', pivot: [12, 20] }] },
      { tone: 2, style: 'line', move: 'core', pivot: [12, 20], line: core },
      { tone: 3, tones: DUO, style: 'solid', move: 'core', pivot: [12, 20], solid: core }
    ], {
      tip: [[0, {}, 'io'], [150, { m: flame(14, 3.25) }, 'io'], [300, { m: flame(10.75, 3) }, 'io'], [430, { m: flame(13.5, 3) }, 'io'], [580, { m: flame(10.5, 3.25) }, 'io'], [720, { m: flame(13.25, 3) }, 'io'], [880, { m: flame(11, 3.25) }, 'io'], [1100, {}]],
      core: [[0, {}, 'io'], [180, { sy: .75, sx: 1.1 }, 'io'], [420, { sy: 1.55, sx: .85, k: 8 }, 'io'], [580, { sy: 1.1, k: -8 }, 'io'], [750, { sy: 1.4, sx: .9, k: 5 }, 'io'], [950, { sy: .9 }, 'io'], [1100, {}]]
    });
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
    add('rabbit', 'The ears prick up one after the other and the nose twitches', 'Lucide rabbit, redrawn', 'bunny, hare, animal, pet, fast, speed, easter, wildlife', 1300, [
      { line: body, move: 'nose' },
      { body: fill, solid: fill, cuts: [{ d: eye }] },
      { tone: 2, style: 'line', line: (s, b) => (b ? '' : 'M13 16A3 3 0 0 1 15.24 21') + 'M7.6 12.5A3 3 0 1 0 6 16.8' },
      { tone: 2, style: 'line', fill: C(18, 12.5, 1) },
      { tone: 3, tones: DUO, style: 'solid', solid: eye },
      { tone: 2, solid: C(5, 14, 2.75) },
      { tone: 2, move: 'e1', pivot: [14.5, 9], line: ear, solid: ear + 'Z' },
      { tone: 2, move: 'e2', pivot: [18.4, 9], line: back, solid: back + 'Z' }
    ], { e1: prick(0), e2: prick(200), nose: twitch });
  }
  {
    const foot = d => `M2 21H${13 + d}C${n(17.4 + d)} 21 ${n(21 + d)} 17.4 ${n(21 + d)} 13V9a2 2 0 1 0 -4 0V13`;
    const shell = C(9, 13, 7.25);
    const whorl = 'M9 13a1.75 1.75 0 0 0 3.5 0a3.5 3.5 0 1 0 -7 0';
    const ring = 'M3.75 13A5.25 5.25 0 0 1 14.25 13A4 4 0 0 1 6.25 13A2.75 2.75 0 0 1 11.75 13H10.25A1.25 1.25 0 0 0 7.75 13A2.5 2.5 0 0 0 12.75 13A3.75 3.75 0 0 0 5.25 13Z';
        add('snail', 'The feelers stretch, the body reaches forward and the shell is drawn after it', 'Lucide snail, redrawn', 'slow, animal, shell, slug, garden, crawl, delay, mollusc', 1400, [
      { line: foot(-1.5), solid: foot(-1.5), width: 2.5, move: 'body' },
      { move: 'shell', pivot: [9, 13], parts: [
        { line: shell, body: shell, solid: shell, cuts: [{ d: ring }] },
        { tone: 2, style: 'line', line: whorl },
        { tone: 3, tones: DUO, style: 'solid', solid: ring }
      ] },
      { move: 'head', parts: [
        ink(L([16.25, 7.25], [15, 3.5]), { move: 'f1', pivot: [16.25, 7.25] }, 2),
        ink(L([18.75, 7.25], [19.25, 3.5]), { move: 'f2', pivot: [18.75, 7.25] }, 2)
      ] }
    ], {
      f1: [[0, {}, 'io'], [300, { r: -28 }, 'io'], [650, { r: 16 }, 'io'], [880, { r: -8 }, 'io'], [1100, { r: 24 }, 'io'], [1260, { r: -8 }, 'io'], [1400, {}]],
      f2: [[0, {}], [80, {}, 'io'], [380, { r: -28 }, 'io'], [720, { r: 0 }, 'io'], [950, { r: -12 }, 'io'], [1180, { r: 18 }, 'io'], [1320, { r: -5 }, 'io'], [1400, {}]],
      body: [[0, {}, 'io'], [180, { m: foot(-2) }, 'io'], [560, { m: foot(1.25) }], [900, { m: foot(1.25) }, 'io'], [1300, {}], [1400, {}]],
      head: [[0, {}, 'io'], [180, { x: -.5 }, 'io'], [560, { x: 2.75 }], [900, { x: 2.75 }, 'io'], [1300, {}], [1400, {}]],
      shell: [[0, {}], [300, {}, 'io'], [760, { x: 2.2, r: 40 }, 'out'], [960, { x: 2.2, r: 34 }, 'io'], [1350, {}], [1400, {}]]
    });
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
    add('turtle', 'The head and legs draw into the shell and come out again', 'Lucide turtle, redrawn', 'tortoise, slow, animal, reptile, shell, pet, hide, patient', 1100, [
      { move: 'sit', parts: [
        sh(dome, { cuts: [{ d: scute }] }),
        { tone: 2, style: 'line', line: (s, b) => b ? L([7.5, 10.5], [10.5, 10.5]) : scute },
        { tone: 3, tones: DUO, style: 'solid', solid: scute },
        { move: 'head', pivot: [15.5, 13], parts: [
          { tone: 2, line: (s, b) => b ? 'M0 0' : head, solid: head, cuts: [{ d: eye }] },
          { tone: 2, style: 'line', fill: (s, b) => b ? head : eye },
          { tone: 3, tones: DUO, style: 'solid', solid: eye }
        ] },
        { tone: 2, move: 'legs', pivot: [6, 14.5], line: limb(4.5), solid: sleg(4.5) },
        { tone: 2, move: 'legs2', pivot: [12.5, 14.5], line: limb(11), solid: sleg(11) },
        ink(L([2.75, 13.5], [2, 15.5]), {}, 2)
      ] }
    ], {
      head: hide({ sx: 0 }), legs: hide({ sy: 0 }), legs2: hide({ sy: 0 }),
      sit: [[0, {}], [220, {}, 'in'], [400, { y: 3.5 }, 'out'], [480, { y: 3 }, 'io'], [620, { y: 3 }, 'io'], [860, { y: -.6 }, 'io'], [980, {}], [1100, {}]]
    });
  }
}
