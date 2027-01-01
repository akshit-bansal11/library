/* Devices and system, plus the control icons of section D. Format: ../README.md. */
{
  const DUO = ['duotone', 'tritone'];
  const rc = (x, y, X, Y, r = 2) => s => box(x, y, X, Y, s ? 0 : r);
  const pl = (pts, r = 1, closed = false) => s => P(pts, s ? 0 : r, closed);
  const dot = (x, y, r) => s => s ? box(x - r, y - r, x + r, y + r) : C(x, y, r);
  /* Outline of a thick open polyline: one polygon, so it can be a cut without evenodd overlaps. */
  const S = (pts, w) => s => {
    const h = w / 2, side = k => pts.map((p, i) => {
      const u = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
      const a = i ? u(pts[i - 1], p) : u(p, pts[i + 1]), b = i < pts.length - 1 ? u(p, pts[i + 1]) : a;
      const na = [-a[1], a[0]], nb = [-b[1], b[0]], m = k * h / (1 + na[0] * nb[0] + na[1] * nb[1]);
      return [p[0] + (na[0] + nb[0]) * m, p[1] + (na[1] + nb[1]) * m];
    });
    return P([...side(1), ...side(-1).reverse()], s ? 0 : Math.min(h, .6));
  };
  /* A body: outline in line styles, silhouette in solid. */
  const shell = (d, cuts = [], o = {}) => ({ line: d, body: d, solid: d, cuts, ...o });
  /* A free stroke (not inside a body): the same path in line and solid. */
  const bar = (d, o = {}, w = 2.5) => ({ tone: 2, line: d, solid: d, width: w, ...o });
  /* A detail inside a body: a stroke in line styles, a cut in solid, refilled in duo. */
  const ins = (line, cut, o = {}, t = 2) => ({
    cut: { d: cut, ...o },
    leaves: [{ tone: 2, line, ...o }, { tone: t, tones: DUO, solid: cut, ...o }]
  });
  const framed = (d, list, o = {}) => [shell(d, list.map(i => i.cut), o), ...list.flatMap(i => i.leaves)];
  const hid = { o: 0 };
  /* Hidden, shown from a to b, hidden. */
  const flash = (a, b, from = {}, to = {}) => [[0, hid], [a, { o: 0, ...from }, 'out'], [a + 40, { o: 1 }], [b - 50, { o: 1 }], [b, { o: 0, ...to }], [500, hid]];
  const pulse = (t, state) => [[0, {}], [t, {}, 'out'], [t + 70, state, 'io'], [t + 170, {}], [500, {}]];
  const extra = (move, d, o = {}, w = 1.75) => ({ extra: true, tone: 2, solidTone: 1, move, line: d, solid: d, width: w, ...o });

  /* A. Devices and system */
  {
    const scr = rc(4, 4.5, 20, 16, 2);
    
  }
  {
    const body = rc(6, 2, 18, 22, 3);
    const slot = ins(L([10.5, 5], [13.5, 5]), S([[10, 5], [14, 5]], 1.5));
    const home = ins(L([10.5, 18.75], [13.5, 18.75]), S([[10, 18.75], [14, 18.75]], 1.5));
    const rows = ['c0', 'c1', 'c2'];
    const all = framed(body, [slot, home]);
    all[0].cuts.push(...rows.map(move => ({ extra: true, d: S([[9, 15.25], [15, 15.25]], 1.75), move })));
    
  }
  
  {
    const scr = rc(2, 3, 22, 17, 2.5);
    const sheen = s => S([[6, 13.5], [11, 6.5]], 2.25)(s) + S([[10, 13.5], [13, 9.3]], 1)(s);
    const stem = s => P([[11, 17, 0], [13, 17, 0], [13, 21], [11, 21]], s ? 0 : .75);
    icon({
      name: 'monitor-plain', does: 'The screen lights and a sheen runs across it, then it rests', src: 'own',
      keys: 'screen, display, second screen, computer, external display, blank screen, desktop, monitor',
      act: 900,
      parts: [
        shell(scr, [{ extra: true, d: sheen, move: 'sheen' }]),
        { tone: 2, style: 'line', line: L([12, 17], [12, 20.5]) }, { tone: 2, style: 'solid', solid: stem },
        bar(L([7.5, 21], [16.5, 21])),
        { extra: true, style: 'line', move: 'light', fill: rc(4.75, 5.75, 19.25, 14.25, 1) },
        { extra: true, tone: 2, style: 'line', move: 'sheen', line: L([6, 13.5], [11, 6.5]) + L([10, 13.5], [13, 9.3]) }
      ],
      moves: {
        sheen: [[0, hid], [60, { o: 0, x: -1.5 }], [140, { o: 1 }, 'io'], [560, { o: 1, x: 6 }], [640, { o: 0, x: 6.5 }], [900, hid]],
        light: [[0, hid], [200, hid, 'out'], [420, { o: .22 }], [640, { o: .22 }, 'io'], [860, hid], [900, hid]]
      }
    });
  }
  {
    const front = rc(8.5, 9.5, 22, 19.5, 2);
    const back = pl([[5.5, 14.5], [2, 14.5], [2, 4.5], [16, 4.5], [16, 7]], 2);
    icon({
      name: 'displays', does: 'The front screen slides out of the back one, then fills', src: 'own',
      keys: 'screens, monitors, multiple, second screen, extend, dual, mirror, desktop',
      parts: [
        { line: back, solid: pl([[2, 4], [17, 4], [17, 8], [7, 8], [7, 15], [2, 15]], 1.5, true) },
        { tone: 2, move: 'front', parts: [
          shell(front, [{ extra: true, d: rc(10.5, 11.5, 20, 17.5, .5), move: 'fill', pivot: [15.25, 19.5] }], { tone: 2 }),
          { extra: true, style: 'line', move: 'fill', pivot: [15.25, 19.5], fill: rc(10.5, 11.5, 20, 17.5, .5) }
        ] }
      ],
      moves: {
        front: [[0, {}, 'in'], [90, { x: -6.5, y: -5 }, 'out'], [300, {}], [500, {}]],
        fill: [[0, hid], [260, { o: 0, sy: 0 }], [270, { o: 1, sy: 0 }, 'out'], [400, { o: 1 }], [450, { o: 1 }], [500, hid]]
      }
    });
  }
  {
    const head = C(12, 10, 8);
    const lens = ins(C(12, 10, 3), C(12, 10, 3.25), { move: 'lens' });
    const led = ins(dot(16, 6, .5), dot(16, 6, 1.1), { move: 'led' }, 3);
    led.leaves[0] = { tone: 2, move: 'led', fill: dot(16, 6, 1), style: 'line' };
    
  }
  
  {
    const body = s => s ? 'M5.5 6.5Q12 -1.5 18.5 6.5V17.5Q12 25.5 5.5 17.5Z' : box(5.5, 2.5, 18.5, 21.5, 6.5);
    const split = ins(L([5.5, 11], [18.5, 11]), S([[5.5, 11], [18.5, 11]], 1.25));
    const wheel = ins(L([12, 5.5], [12, 8]), S([[12, 5], [12, 8.5]], 2), { move: 'wheel' }, 3);
    const btn = s => s ? 'M7 4H10V9.5H7Z' : 'M10.25 4.25V9.5H7.25V8.5Q7.25 5.5 10.25 4.25Z';
    
  }
  {
    const tw = ins(dot(10.5, 6.5, .5), dot(10.5, 6.5, 1.25));
    tw.leaves[0] = { tone: 2, style: 'line', fill: dot(10.5, 6.5, 1.1) };
    const cone = ins(C(10.5, 14.5, 3.25), C(10.5, 14.5, 3.75), { move: 'cone', pivot: [10.5, 14.5] });
    
  }
  {
    const tw = ins(dot(9, 6.5, .5), dot(9, 6.5, 1.25));
    tw.leaves[0] = { tone: 2, style: 'line', fill: dot(9, 6.5, 1.1) };
    const cone = ins(C(9, 14.5, 3.25), C(9, 14.5, 3.75), { move: 'cone', pivot: [9, 14.5] });
    
  }
  {
    const led = ins(C(16.5, 14, 1.25), C(16.5, 14, 1.75), { move: 'led', pivot: [16.5, 14] }, 3);
    const slot = ins(L([6.5, 14], [10.5, 14]), S([[6, 14], [11, 14]], 1.75));
    icon({
      name: 'device', does: 'The status light turns on', src: 'own',
      keys: 'gadget, hardware, accessory, peripheral, unit, hub, receiver, other',
      parts: [
        ...framed(rc(3, 9, 21, 19, 3), [led, slot]),
        bar(L([7, 9], [7, 3.5]), { tone: 1 }, 2),
        extra('rays', L([16.5, 6.5], [16.5, 4]) + L([19.5, 7], [21, 5]) + L([13.5, 7], [12, 5]))
      ],
      moves: {
        led: [[0, {}], [60, hid], [180, hid], [181, { s: .4 }, 'out'], [260, { s: 1.4 }, 'io'], [380, {}], [500, {}]],
        rays: flash(190, 460, { y: 1.5 })
      }
    });
  }
  {
    const shape = rc(2, 6.5, 19, 17.5, 2.5);
    const nub = bar(L([22, 10], [22, 14]), { tone: 1 });
    const cells = [6, 10.5, 15].map((x, i) => ins(L([x, 10], [x, 14]), rc(x - 1.25, 9.5, x + 1.25, 14.5, .5), i === 2 ? { move: 'last' } : i === 1 ? { move: 'mid' } : {}));
    
    const bolt = s => P([[12.75, 7.5], [6.5, 12.75], [10, 12.75], [8.25, 16.5], [14.5, 11.25], [11, 11.25]], s ? 0 : .5);
    
  }
  
  {
    const holes = [ins(dot(10.25, 5.5, .25), rc(9.25, 4.5, 11.25, 6.5, .25)), ins(dot(13.75, 5.5, .25), rc(12.75, 4.5, 14.75, 6.5, .25))];
    holes.forEach((h, i) => h.leaves[0] = { tone: 2, style: 'line', fill: rc(9.5 + i * 3.5, 4.75, 11 + i * 3.5, 6.25, 0) });
    const grip = pl([[6, 9], [18, 9], [18, 15], [15, 18], [9, 18], [6, 15]], 1.5, true);
    icon({
      name: 'usb', does: 'The plug pushes in', src: 'own',
      keys: 'cable, connector, plug, wired, flash drive, port, stick, connection',
      parts: [
        { move: 'push', parts: [
          ...framed(rc(8, 2.5, 16, 9, .75), holes),
          { solidTone: 2, line: grip, body: grip, solid: grip },
          bar(L([12, 18.5], [12, 21]), { tone: 1 })
        ] },
        extra('click', L([5, 5], [2.5, 3.5]) + L([19, 5], [21.5, 3.5]))
      ],
      moves: { push: [[0, {}, 'out'], [120, { y: 1.25 }, 'in'], [230, { y: -.75 }], [340, { y: -.75 }, 'io'], [460, {}], [500, {}]], click: flash(230, 420) }
    });
  }
  {
    const pg = s => s ? 'M10 7.5V16.5H8.5a4.5 4.5 0 0 1 0-9Z' : 'M8.5 7.5H8.75Q10 7.5 10 8.75V15.25Q10 16.5 8.75 16.5H8.5a4.5 4.5 0 0 1 0-9Z';
    const so = s => s ? 'M15 7.5V16.5H16a4.5 4.5 0 0 0 0-9Z' : 'M16.5 7.5H16.25Q15 7.5 15 8.75V15.25Q15 16.5 16.25 16.5H16.5a4.5 4.5 0 0 0 0-9Z';
    icon({
      name: 'plug', does: 'The plug meets the socket with a small spark', src: 'own',
      keys: 'connect, socket, outlet, power, plugin, electric, cord, integration',
      parts: [
        { move: 'in', parts: [shell(pg), bar(L([2.25, 12], [4, 12]), { tone: 1 }, 2), bar(L([10.5, 10], [12.5, 10]), {}, 1.5), bar(L([10.5, 14], [12.5, 14]), {}, 1.5)] },
        { tone: 2, parts: [shell(so, [], { tone: 2 })] },
        bar(L([20.5, 12], [22.25, 12]), { tone: 1 }, 2),
        extra('spark', L([13, 6], [11.5, 3.5]) + L([14.5, 5], [15.5, 2.5]) + L([13, 18], [11.5, 20.5]) + L([14.5, 19], [15.5, 21.5]))
      ],
      moves: { in: [[0, {}, 'out'], [80, { x: -.4 }, 'in'], [200, { x: 2.5 }], [340, { x: 2.5 }, 'io'], [460, {}], [500, {}]], spark: flash(195, 370) }
    });
  }

  {
    const ring = C(12, 12, 9.5);
    const dots = [7.25, 12, 16.75].map((x, i) => {
      const m = { move: 'd' + i, pivot: [x, 12] }, cut = dot(x, 12, 1.6);
      return { cut: { d: cut, ...m }, leaves: [{ tone: 2, style: 'line', fill: (s, b) => dot(x, 12, b ? 1.6 : 1.35)(s), ...m }, { tone: 2, tones: DUO, solid: cut, ...m }] };
    });
    const seek = t => [[0, {}, 'io'], [100, { o: .2 }], [t, { o: .2 }, 'out'], [t + 90, { s: 1.45 }, 'io'], [t + 220, {}], [900, {}]];
    icon({
      name: 'device-other', does: 'The three dots light up one after another, as if searching', src: 'own',
      keys: 'other device, unknown device, gadget, accessory, peripheral, connected, searching, misc',
      act: 900,
      parts: framed(ring, dots),
      moves: { d0: seek(200), d1: seek(380), d2: seek(560) }
    });
  }

  /* the same commands as the open ring, its gap almost shut */
  const shut = 'M13 4.31A8.5 8.5 0 1 1 11 4.31';
  
  {
    const ring = 'M17.48 6.52A7.75 7.75 0 1 1 5.29 8.13';
    /* rotate-cw's head, turned to the ring's end */
    const head = pl([[1.75, 6.25], [7.45, 4.5], [8.75, 10.33]], .75, true);
    icon({
      name: 'restart', does: 'The stem is pressed in, the arrow ring runs round once and the stem comes back up', src: 'own',
      keys: 'reboot, restart computer, power cycle, start again, relaunch, shutdown, system, reset',
      act: 900,
      parts: [
        { body: C(12, 12, 7.75) },
        { move: 'spin', parts: [bar(ring, { tone: 1 }), { tone: 1, fill: head }] },
        bar(L([12, 3], [12, 11.5]), { move: 'stem' })
      ],
      moves: {
        stem: [[0, {}, 'io'], [160, { y: 3 }], [620, { y: 3 }, 'io'], [780, { y: -.6 }, 'io'], [860, {}], [900, {}]],
        spin: [[0, {}], [140, {}, 'io'], [400, { r: 180, s: .9 }, 'io'], [660, { r: 360 }], [900, { r: 360 }]]
      }
    });
  }
  {
    const line = ins(L([3, 14.5], [21, 14.5]), S([[3, 14.5], [21, 14.5]], 1.25));
    const mid = ins(L([12, 15], [12, 20]), rc(11.375, 15.125, 12.625, 20, 0));
    icon({
      name: 'trackpad', does: 'A finger glides across, then clicks the lower edge', src: 'own',
      keys: 'touchpad, touch, gesture, pointer, laptop, swipe, click, cursor',
      parts: [
        shell(rc(2.5, 4, 21.5, 20, 2.5), [line.cut, mid.cut, { d: C(12, 9.25, 1.75), move: 'still' }, { extra: true, d: C(7, 9.25, 2), move: 'finger' }]),
        ...line.leaves, ...mid.leaves,
        { extra: true, tone: 2, style: 'line', move: 'finger', fill: C(7, 9.25, 2) },
        { extra: true, tone: 2, style: 'solid', tones: DUO, move: 'finger', fill: C(7, 9.25, 2) },
        { tone: 2, style: 'line', move: 'still', fill: C(12, 9.25, 1.5) }, { tone: 2, tones: DUO, move: 'still', solid: C(12, 9.25, 1.75) },
        extra('tap', C(7, 17.25, 2.5), {}, 1.25)
      ],
      moves: {
        still: [[0, {}], [30, hid], [450, hid], [500, {}]],
        finger: [[0, hid], [30, { o: 1 }, 'io'], [200, { o: 1, x: 10 }, 'io'], [300, { o: 1, y: 8 }, 'in'], [340, { o: 1, y: 8, s: .65 }, 'out'], [400, { o: 1, y: 8 }], [450, { o: 0, y: 8 }], [500, hid]],
        tap: [[0, hid], [330, { o: 0, s: .5 }], [340, { o: 1, s: .7 }, 'out'], [450, { o: 0, s: 1.3 }], [500, hid]]
      }
    });
  }
  {
    const wheel = ins(L([12, 12.5], [12, 15]), S([[12, 12], [12, 15.5]], 2));
    const w1 = 'M7 7.25Q12 3.75 17 7.25', w2 = 'M4.5 4.5Q12 -.5 19.5 4.5';
    icon({
      name: 'air-mouse', does: 'The hand-held mouse tilts while its waves pulse outward one after the other', src: 'own',
      keys: 'remote, gyroscope, motion, wireless, pointer, presenter, tilt, controller',
      parts: [
        { move: 'tilt', pivot: [12, 19], parts: framed(s => s ? 'M7.5 12.5Q12 5.5 16.5 12.5V18.5Q12 25.5 7.5 18.5Z' : box(7.5, 9, 16.5, 22, 4.5), [wheel]) },
        bar(w1, { move: 'w1', pivot: [12, 5.5] }, 2), bar(w2, { move: 'w2', pivot: [12, 2] }, 2)
      ],
      moves: {
        tilt: [[0, {}, 'io'], [120, { r: -14 }, 'io'], [280, { r: 14 }, 'io'], [400, { r: -4 }, 'io'], [480, {}], [500, {}]],
        w1: [[0, {}], [30, {}, 'out'], [110, { y: -.8, s: 1.15 }, 'io'], [200, {}], [240, {}, 'out'], [320, { y: -.8, s: 1.15 }, 'io'], [410, {}], [500, {}]],
        w2: [[0, {}], [110, {}, 'out'], [190, { s: 1.14 }, 'io'], [280, {}], [320, {}, 'out'], [400, { s: 1.14 }, 'io'], [490, {}], [500, {}]]
      }
    });
  }
  {
    const f = [[11.75, 6], [10, 6.25], [9.25, 7.5], [9.25, 15]];
    const fbar = [[7, 10], [11.5, 10]];
    const nn = [[13.5, 15], [13.5, 10], [15.5, 9.5], [17, 10.5], [17, 15]];
    const fcut = s => s ? 'M8.25 7L10 5H12V7H10.25V9H12V11H10.25V15H8.25V11H7V9H8.25Z'
      : 'M8.25 8Q8.25 5 12 5V7Q10.25 7 10.25 8.5V9H11Q12 9 12 10T11 11H10.25V14Q10.25 15 9.25 15T8.25 14V11H8Q7 11 7 10T8 9H8.25Z';
    const ncut = s => s ? 'M12.5 9H18V15H16V11H14.5V15H12.5Z' : 'M12.5 10Q12.5 9 13.5 9H15.5Q18 9 18 11.5V14Q18 15 17 15T16 14V11.75Q16 11 15.25 11T14.5 11.75V14Q14.5 15 13.5 15T12.5 14Z';
    const key = rc(3, 2.5, 21, 18.5, 3.5);
    icon({
      name: 'fn-key', does: 'The key goes down and up, letters with it', src: 'own',
      keys: 'function, keyboard, keycap, modifier, shortcut, hotkey, button, press',
      parts: [
        { move: 'press', parts: [
          shell(key, [{ d: fcut }, { d: ncut }]),
          { tone: 2, line: pl(f) }, { tone: 2, line: L(...fbar) }, { tone: 2, line: pl(nn, 1) },
          { tone: 2, tones: DUO, solid: fcut }, { tone: 2, tones: DUO, solid: ncut }
        ] },
        bar(L([5, 21.5], [19, 21.5]), { tone: 1 })
      ],
      moves: { press: [[0, {}, 'in'], [150, { y: 2 }], [250, { y: 2 }, 'out'], [340, { y: -.75 }, 'io'], [440, {}], [500, {}]] }
    });
  }
  {
    const corners = [['a', [[2.5, 7.5], [2.5, 2.5], [7.5, 2.5]], 1, 1], ['b', [[16.5, 2.5], [21.5, 2.5], [21.5, 7.5]], -1, 1],
      ['c', [[21.5, 16.5], [21.5, 21.5], [16.5, 21.5]], -1, -1], ['d', [[7.5, 21.5], [2.5, 21.5], [2.5, 16.5]], 1, -1]];
    const finders = [[6.5, 6.5], [13.5, 6.5], [6.5, 13.5]];
    
  }
  {
    const lap = rc(2, 4.5, 11.5, 14, 1.5), ph = rc(15.75, 8, 22.25, 20.5, 1.75);
    const shaft = L([4, 9.25], [9, 9.25]), head = pl([[7, 7.25], [9, 9.25], [7, 11.25]], .5);
    const acut = s => s ? 'M3.5 8.5H6.5V6.5L10 9.25L6.5 12V10H3.5Z' : 'M4 8.5H6.5V7Q6.75 6.5 7.5 7L9.75 8.75Q10.25 9.25 9.75 9.75L7.5 11.5Q6.75 12 6.5 11.5V10H4Q3.25 10 3.25 9.25T4 8.5Z';
    const tile = rc(17.5, 12.5, 20.5, 15.5, .5);
    const go = { move: 'go', pivot: [6.5, 9.25] };
    icon({
      name: 'device-screen-share', does: 'The arrow travels from the laptop into the phone', src: 'own',
      keys: 'screen share, cast, mirror, send to phone, stream, transfer, project, sync',
      parts: [
        shell(lap, [{ d: acut, ...go }]),
        { tone: 2, line: shaft, ...go }, { tone: 2, line: head, ...go }, { tone: 2, tones: DUO, solid: acut, ...go },
        bar(L([1.75, 17.5], [11.5, 17.5]), { tone: 1 }, 2),
        { tone: 2, parts: [shell(ph, [{ d: tile, move: 'land', pivot: [19, 14] }, { extra: true, d: acut, move: 'into', pivot: go.pivot }], { tone: 2 })] },
        { tone: 2, style: 'line', move: 'land', pivot: [19, 14], fill: tile },
        { tone: 1, tones: DUO, style: 'solid', move: 'land', pivot: [19, 14], solid: tile },
        { extra: true, tone: 2, style: 'solid', move: 'mid', fill: s => s ? 'M12 13.25H15V11.25L18.5 14L15 16.75V14.75H12Z' : 'M12 13.25H15V11.5L18.5 14L15 16.5V14.75H12Z' }
      ],
      moves: {
        go: [[0, {}], [60, {}, 'io'], [330, { x: 12.25, y: 4.75, s: .7 }], [370, { o: 0, x: 12.25, y: 4.75, s: .7 }], [371, hid], [470, {}], [500, {}]],
        into: [[0, hid], [60, { o: 1 }, 'io'], [330, { o: 1, x: 12.25, y: 4.75, s: .7 }], [370, { o: 0, x: 12.25, y: 4.75, s: .7 }], [500, hid]],
        mid: [[0, hid], [175, hid], [195, { o: 1, x: -.75, y: -.5 }], [215, { o: 1, x: .25 }], [235, { o: 0, x: .75, y: .25 }], [500, hid]],
        land: [[0, {}], [40, hid], [340, hid], [341, { s: 1.6 }, 'out'], [430, {}], [500, {}]]
      }
    });
  }

  {
    const body = rc(5, 2, 19, 22, 3);
    const acut = pl([[10.75, 5.75], [13.25, 5.75], [13.25, 10], [16, 10], [12, 15], [8, 10], [10.75, 10]], .5, true);
    const hcut = S([[9.5, 18.5], [14.5, 18.5]], 1.75);
    const drop = { move: 'drop' }, give = { move: 'give', pivot: [12, 18.5] };
    icon({
      name: 'phone-receive', does: 'The arrow drops into the phone and the home bar gives under it', src: 'own',
      keys: 'save to phone, send to phone, receive, incoming, transfer, import, smartphone, download',
      act: 800,
      parts: [
        shell(body, [{ d: acut, ...drop }, { d: hcut, ...give }]),
        { tone: 2, line: L([12, 6.5], [12, 14]), ...drop }, { tone: 2, line: pl([[8.75, 11], [12, 14.25], [15.25, 11]], .75), ...drop },
        { tone: 2, tones: DUO, solid: acut, ...drop },
        { tone: 3, line: L([10, 18.5], [14, 18.5]), ...give }, { tone: 3, tones: DUO, solid: hcut, ...give }
      ],
      moves: {
        drop: [[0, {}, 'in'], [140, { y: 2.5, o: 0 }], [141, { y: -1.5, o: 0 }, 'out'], [260, { y: -1.5 }, 'in'], [400, { y: 1.25 }, 'io'], [520, { y: -.4 }, 'io'], [620, {}], [800, {}]],
        give: [[0, {}], [370, {}, 'out'], [440, { y: 1, sx: .8 }, 'io'], [560, { y: -.3, sx: 1.1 }, 'io'], [660, {}], [800, {}]]
      }
    });
  }
  /* D. Controls */

  {
    const dome = s => s ? 'M2 19.5V15.5C2 9.5 6.5 5 12 5S22 9.5 22 15.5V19.5Z' : 'M2 15.5C2 9.5 6.5 5 12 5S22 9.5 22 15.5V17.5Q22 19.5 20 19.5H4Q2 19.5 2 17.5Z';
    const hand = [[12, 15.5], [16.5, 10]];
    const needle = ins(L(...hand), S(hand, 2.25), { move: 'needle', pivot: [12, 15.5] });
    const hub = ins(dot(12, 15.5, .5), dot(12, 15.5, 1.75), {}, 2);
    hub.leaves[0] = { tone: 2, style: 'line', fill: dot(12, 15.5, 1.5) };
    hub.cut = { d: () => '' };
    hub.leaves[1] = { tone: 2, tones: DUO, solid: () => '' };
    
  }
  {
    const tick = [[12, 13.5], [12, 9]];
    const mark = ins(L([12, 7], [12, 11]), S([[12, 7.5], [12, 11.5]], 2.25), {});
    const marks = [[4.5, 20.5], [2.25, 13], [4.5, 5.5], [12, 2.5], [19.5, 5.5], [21.75, 13], [19.5, 20.5]];
    icon({
      name: 'dial', does: 'The knob turns a quarter and the level ticks follow', src: 'own',
      keys: 'knob, rotary, volume, adjust, tune, control, potentiometer, jog',
      parts: [
        { move: 'turn', pivot: [12, 13], parts: [shell(C(12, 13, 6.5), [mark.cut]), ...mark.leaves] },
        ...marks.map((p, i) => ({ tone: 2, move: 't' + i, fill: dot(p[0], p[1], 1.1) }))
      ],
      moves: {
        turn: [[0, {}, 'io'], [130, { r: -90 }], [170, { r: -90 }, 'io'], [380, { r: 14 }, 'io'], [470, {}], [500, {}]],
        ...Object.fromEntries(marks.map((p, i) => ['t' + i, [[0, {}], [60, { o: .15 }], [140 + i * 40, { o: .15 }], [170 + i * 40, {}], [500, {}]]]))
      }
    });
  }
  icon({
    name: 'direction', does: 'The up arrow stretches and returns, then the right one', src: 'own',
    keys: 'axis, orientation, up, right, arrows, horizontal, vertical, heading',
    act: 900,
    parts: [
      { body: 'M5 6L18 19H5Z' }, bar(pl([[5, 19], [5, 3.5]]), { tone: 1, move: 'v', pivot: [5, 19] }),
      bar(pl([[1.75, 7], [5, 3.5], [8.25, 7]]), { tone: 1, move: 'vh' }),
      bar(pl([[5, 19], [20.5, 19]]), { move: 'h', pivot: [5, 19] }),
      bar(pl([[17, 15.75], [20.5, 19], [17, 22.25]]), { move: 'hh' }),
      { tone: 2, fill: dot(5, 19, 2) }
    ],
    moves: {
      v: [[0, {}, 'io'], [85, { sy: .897 }, 'io'], [190, { sy: 1.068 }, 'io'], [250, { sy: 1.068 }, 'io'], [355, { sy: .968 }, 'io'], [440, {}], [900, {}]],
      vh: [[0, {}, 'io'], [85, { y: 1.6 }, 'io'], [190, { y: -1.05 }, 'io'], [250, { y: -1.05 }, 'io'], [355, { y: .5 }, 'io'], [440, {}], [900, {}]],
      h: [[0, {}], [440, {}, 'io'], [525, { sx: .897 }, 'io'], [630, { sx: 1.068 }, 'io'], [690, { sx: 1.068 }, 'io'], [795, { sx: .968 }, 'io'], [880, {}], [900, {}]],
      hh: [[0, {}], [440, {}, 'io'], [525, { x: -1.6 }, 'io'], [630, { x: 1.05 }, 'io'], [690, { x: 1.05 }, 'io'], [795, { x: -.5 }, 'io'], [880, {}], [900, {}]]
    }
  });
  
  {
    const at = [[6, 6], [18, 6], [6, 18], [18, 18]];
    icon({
      name: 'each-dial', does: 'The dials turn one after another', src: 'own',
      keys: 'multiple knobs, separate, per dial, individual, rotary, mixer, controls, four',
      parts: at.map(([x, y], i) => {
        const t = i === 3 ? 2 : 1, o = { move: 'd' + i, pivot: [x, y] };
        const cut = S([[x + 2, y - 2], [x, y]], 1.75), d = C(x, y, 4.25);
        return { tone: t, parts: [
          { solidTone: t, line: d, body: d, solid: d, cuts: [{ d: cut, ...o }] },
          { tone: t, line: (s, b) => L([x + (b ? 1 : 1.75), y - (b ? 1 : 1.75)], [x, y]), ...o },
          { tone: t === 2 ? 1 : 2, tones: DUO, solid: cut, ...o }] };
      }),
      moves: Object.fromEntries(at.map((p, i) => ['d' + i, [[0, {}], [i * 80, {}, 'io'], [i * 80 + 200, { r: 359.9 }], [i * 80 + 201, {}], [500, {}]]]))
    });
  }
  {
    const win = s => s ? 'M2 3H21V12H12V18H2Z' : 'M4.5 3H18.5Q21 3 21 5.5V11Q19.5 10.5 18 10.5A7.5 7.5 0 0 0 10.5 18H4.5Q2 18 2 15.5V5.5Q2 3 4.5 3Z';
    const open = pl([[11, 18], [2, 18], [2, 3], [21, 3], [21, 11]], 2.5);
    const l1 = S([[5.5, 7.5], [15, 7.5]], 1.75), l2 = S([[5.5, 12], [9.5, 12]], 1.75);
    const person = s => (s ? box(16.25, 14, 18.75, 16.5) : C(17.5, 15.25, 1.4)) + (s ? 'M14.5 20.5V17.75H20.5V20.5Z' : 'M14.5 20.5Q14.5 17.5 17.5 17.5T20.5 20.5Z');
    icon({
      name: 'auto-profile', does: 'The front window changes and the profile mark follows', src: 'own',
      keys: 'automatic, app switch, window, context, preset, per app, follow, user',
      parts: [
        { line: open, body: win, solid: win, cuts: [{ d: l1, move: 'page' }, { d: l2, move: 'page' }] },
        { tone: 2, move: 'page', line: L([6, 7.5], [14.5, 7.5]) }, { tone: 2, move: 'page', line: L([6, 12], [9, 12]) },
        { tones: DUO, tone: 2, move: 'page', solid: l1 }, { tones: DUO, tone: 2, move: 'page', solid: l2 },
        { tone: 2, move: 'mark', pivot: [17.5, 17.5], parts: [
          { line: C(17.5, 17.5, 4.75), body: C(17.5, 17.5, 4.75), style: 'line' },
          { tone: 2, style: 'line', fill: person },
          { tone: 2, solid: C(17.5, 17.5, 5.25), cuts: [{ d: person }] },
          { tone: 1, tones: DUO, solid: person }
        ] }
      ],
      moves: {
        page: [[0, {}, 'in'], [110, { x: -4, o: 0 }], [130, { x: 4, o: 0 }, 'out'], [260, {}], [500, {}]],
        mark: [[0, {}], [220, {}, 'in'], [300, { sx: .05 }, 'out'], [390, { sy: .9 }, 'io'], [460, {}], [500, {}]]
      }
    });
  }
  {
    const body = rc(13, 12.5, 22, 21.5, 2), ph = rc(2, 2.5, 9, 18.5, 2);
    const key = rc(16.5, 15, 18.5, 19, .75);
    const sh = 'M14.75 12.5V10a2.75 2.75 0 0 1 5.5 0v2.5';
    icon({
      name: 'auto-lock', does: 'The phone moves away and the lock shuts', src: 'own',
      keys: 'proximity, away, secure, walk away, automatic lock, privacy, phone, security',
      parts: [
        { tone: 2, move: 'away', pivot: [5.5, 10.5], parts: [shell(ph, [{ d: S([[4.25, 15.5], [6.75, 15.5]], 1.5) }], { tone: 2 }),
          { tone: 2, line: L([4.5, 15.5], [6.5, 15.5]) }, { tone: 1, tones: DUO, solid: S([[4.25, 15.5], [6.75, 15.5]], 1.5) }] },
        bar(sh, { tone: 1, move: 'shut', pivot: [20.25, 12.5] }, 2),
        { move: 'jolt', parts: [shell(body, [{ d: key }]), { tone: 2, line: L([17.5, 15.5], [17.5, 18.5]) }, { tone: 3, tones: DUO, solid: key }] }
      ],
      moves: {
        away: [[0, {}], [40, {}, 'io'], [220, { x: -1, s: .75, o: .25 }], [380, { x: -1, s: .75, o: .25 }, 'io'], [490, {}], [500, {}]],
        shut: [[0, {}, 'out'], [90, { y: -2.5, r: 20 }], [210, { y: -2.5, r: 20 }, 'in'], [290, { y: .5 }, 'io'], [370, {}], [500, {}]],
        jolt: [[0, {}], [280, {}, 'out'], [320, { y: .5 }, 'io'], [410, {}], [500, {}]]
      }
    });
  }
  {
    const open = pl([[4.5, 18.5], [4.5, 4], [20, 4], [20, 7.25]], 1.5);
    const face = pl([[4.5, 4], [20, 4], [20, 8.5], [11.5, 8.5], [11.5, 18.5], [4.5, 18.5]], 1, true);
    const full = pl([[4, 3.5], [20.5, 3.5], [20.5, 8.75], [13, 8.75], [13, 16.25], [4, 16.25]], 1.25, true);
    const key = S([[18, 17.25], [18, 19.5]], 1.75);
    const sh = 'M15.75 15V13.25a2.25 2.25 0 0 1 4.5 0V15';
    icon({
      name: 'laptop-lock', does: 'The shackle snaps shut, and the laptop screen dims and comes back', src: 'own',
      keys: 'lock computer, lock pc, laptop, secure, screen lock, privacy, auto lock, padlock',
      act: 900,
      parts: [
        { move: 'dim', line: open, body: face, solid: full },
        bar(L([2, 18.5], [10.5, 18.5]), { tone: 1 }),
        bar(sh, { move: 'snap' }, 2.25),
        { move: 'jolt', parts: [
          shell(rc(14, 15, 22, 21.5, 1.5), [{ d: key }], { tone: 2 }),
          { tone: 2, line: (s, b) => b ? (s ? '' : L([18, 18], [18, 18.5])) : L([18, 17.5], [18, 19]) },
          { tone: 2, style: 'line', fill: (s, b) => s && b ? box(17.25, 16.5, 18.75, 20) : '' },
          { tone: 1, tones: ['duotone'], solid: key }, { tone: 3, tones: ['tritone'], solid: key }
        ] }
      ],
      moves: {
        snap: [[0, {}, 'out'], [130, { y: -1.25 }], [260, { y: -1.25 }, 'in'], [320, { y: .25 }, 'io'], [400, {}], [900, {}]],
        jolt: [[0, {}], [310, {}, 'out'], [360, { y: .5 }, 'io'], [440, {}], [900, {}]],
        dim: [[0, {}], [340, {}, 'io'], [480, { o: .25 }], [640, { o: .25 }, 'io'], [820, {}], [900, {}]]
      }
    });
  }
  {
    const tile = (x, y) => rc(x, y, x + 7.5, y + 7.5, 2);
    const plus = L([17.75, 14.25], [17.75, 21.25]) + L([14.25, 17.75], [21.25, 17.75]);
    
  }
  
}
