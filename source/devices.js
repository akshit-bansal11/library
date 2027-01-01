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
    icon({
      name: 'laptop', does: 'The lid opens from the base and the screen lights', src: 'Lucide laptop, redrawn',
      keys: 'computer, notebook, pc, macbook, portable, device, desktop, work',
      parts: [
        { move: 'lid', pivot: [12, 17.5], parts: [shell(scr, [{ d: S([[7, 11], [10.5, 7.5]], 1.5) }])
          , { tone: 2, style: 'line', line: L([7.5, 10.5], [10, 8]) }, { tone: 2, tones: DUO, solid: S([[7, 11], [10.5, 7.5]], 1.5) }] },
        bar(L([2, 19.5], [22, 19.5]), { tone: 1 }),
        extra('glow', L([13.5, 13], [17, 9.5]))
      ],
      moves: { lid: [[0, {}, 'in'], [90, { sy: .08 }], [130, { sy: .08 }, 'out'], [330, {}], [500, {}]], glow: flash(300, 490, { x: -3, y: 3 }) }
    });
  }
  {
    const body = rc(6, 2, 18, 22, 3);
    const slot = ins(L([10.5, 5], [13.5, 5]), S([[10, 5], [14, 5]], 1.5));
    const home = ins(L([10.5, 18.75], [13.5, 18.75]), S([[10, 18.75], [14, 18.75]], 1.5));
    const rows = ['c0', 'c1', 'c2'];
    const all = framed(body, [slot, home]);
    all[0].cuts.push(...rows.map(move => ({ extra: true, d: S([[9, 15.25], [15, 15.25]], 1.75), move })));
    icon({
      name: 'phone', does: 'Lines of content scroll up the screen', src: 'Lucide smartphone, redrawn',
      keys: 'smartphone, mobile, cell, android, iphone, handset, device, screen',
      parts: [...all, ...rows.map(m => extra(m, L([9.5, 15.25], [14.5, 15.25]), { style: 'line' }))],
      moves: Object.fromEntries(rows.map((m, i) => { const t = 20 + i * 90; return [m,
        [[0, hid], [t, { o: 0 }], [t + 40, { o: 1, y: -1.25 }], [t + 240, { o: 1, y: -7 }], [t + 280, { o: 0, y: -8 }], [500, hid]]]; }))
    });
  }
  {
    const pts = [[5.5, 10], [8.5, 10], [10.5, 6.5], [13.5, 13.5], [15.5, 10], [18.5, 10]];
    const wave = ins(pl(pts, 0), S(pts, 1.6), { move: 'wave' });
    wave.cut = { d: wave.cut.d, move: 'fade' };
    wave.leaves[1].move = 'fade';
    const len = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
    const total = len.reduce((a, b) => a + b);
    let run = 0;
    const tip = pts.map((p, i) => {
      if (i) run += len[i - 1];
      return [Math.round(180 + 260 * run / total), { o: 1, x: p[0] - 5.5, y: p[1] - 10 }];
    });
    icon({
      name: 'monitor', does: 'The old pulse runs out and a new one draws', src: 'Lucide monitor, redrawn',
      keys: 'screen, system, display, computer, performance, pulse, activity, status',
      parts: [
        ...framed(rc(2, 3, 22, 17, 2.5), [wave]),
        bar(L([12, 17.5], [12, 20.5]), { tone: 1 }, 2), bar(L([7.5, 21], [16.5, 21]), { tone: 1 }),
        { extra: true, tone: 2, move: 'tip', fill: C(5.5, 10, 1.25) }
      ],
      moves: {
        wave: [[0, {}, 'in'], [130, { d: 0 }], [150, { d: 0, o: 0 }], [180, { d: 0 }], ...tip.slice(1).map(([t, v]) => [t, { d: (v.x === 13 ? 1 : (t - 180) / 260) }]), [500, {}]],
        fade: [[0, {}], [110, {}], [150, hid], [180, hid], [240, {}], [500, {}]],
        tip: [[0, hid], [179, hid], ...tip, [470, { o: 0, x: 13 }], [500, hid]]
      }
    });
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
    icon({
      name: 'webcam', does: 'The lens looks left, then right, and the light blinks', src: 'Lucide webcam, redrawn',
      keys: 'camera, video call, conference, meeting, stream, lens, facecam, zoom',
      parts: [
        ...framed(head, [lens, led]),
        bar(L([12, 18.5], [12, 21]), { tone: 1 }, 2), bar(L([7, 21.5], [17, 21.5]), { tone: 1 })
      ],
      moves: {
        lens: [[0, {}, 'io'], [110, { x: -2.25 }, 'io'], [200, { x: -2.25 }, 'io'], [310, { x: 2.25 }, 'io'], [380, { x: 2.25 }, 'io'], [460, {}], [500, {}]],
        led: [[0, {}], [330, {}], [350, hid], [400, hid], [420, {}], [500, {}]]
      }
    });
  }
  {
    const cup = (x, X) => rc(x, 13, X, 21, 2);
    const band = 'M4 15V12a8 8 0 0 1 16 0v3';
    icon({
      name: 'headphones', does: 'The two cups press in as if put on', src: 'Lucide headphones, redrawn',
      keys: 'headset, earphones, audio, listen, music, sound, cans, earbuds',
      parts: [
        { line: band, solid: band, width: 2.25 },
        { tone: 2, move: 'l', parts: [shell(cup(3, 8.5), [], { tone: 2 })] },
        { tone: 2, move: 'r', parts: [shell(cup(15.5, 21), [], { tone: 2 })] }
      ],
      moves: {
        l: [[0, {}, 'out'], [130, { x: -1.1 }, 'in'], [260, { x: 1.5 }, 'io'], [370, { x: -.4 }, 'io'], [460, {}], [500, {}]],
        r: [[0, {}, 'out'], [130, { x: 1.1 }, 'in'], [260, { x: -1.5 }, 'io'], [370, { x: .4 }, 'io'], [460, {}], [500, {}]]
      }
    });
  }
  {
    const body = s => s ? 'M5.5 6.5Q12 -1.5 18.5 6.5V17.5Q12 25.5 5.5 17.5Z' : box(5.5, 2.5, 18.5, 21.5, 6.5);
    const split = ins(L([5.5, 11], [18.5, 11]), S([[5.5, 11], [18.5, 11]], 1.25));
    const wheel = ins(L([12, 5.5], [12, 8]), S([[12, 5], [12, 8.5]], 2), { move: 'wheel' }, 3);
    const btn = s => s ? 'M7 4H10V9.5H7Z' : 'M10.25 4.25V9.5H7.25V8.5Q7.25 5.5 10.25 4.25Z';
    icon({
      name: 'mouse', does: 'The left button clicks and the wheel rolls one notch', src: 'Lucide mouse, redrawn',
      keys: 'pointer, click, scroll, wheel, peripheral, button, computer, cursor',
      parts: [
        ...framed(body, [split, wheel]), { style: 'line', line: L([12, 2.5], [12, 4.5]) },
        { extra: true, tone: 2, style: 'line', move: 'click', fill: btn },
        { extra: true, tone: 3, style: 'solid', move: 'click', fill: btn, solidTone: 2 },
        extra('mark', L([3.25, 4.75], [2.25, 3.75]) + L([3, 8], [2, 8]))
      ],
      moves: {
        click: [[0, hid], [50, { o: 1 }], [180, { o: 1 }], [230, hid], [500, hid]],
        mark: flash(40, 230),
        wheel: [[0, {}], [240, {}, 'io'], [340, { y: 2 }], [380, { y: 2, o: 0 }], [381, { y: -1.5, o: 0 }, 'out'], [460, {}], [500, {}]]
      }
    });
  }
  {
    const tw = ins(dot(10.5, 6.5, .5), dot(10.5, 6.5, 1.25));
    tw.leaves[0] = { tone: 2, style: 'line', fill: dot(10.5, 6.5, 1.1) };
    const cone = ins(C(10.5, 14.5, 3.25), C(10.5, 14.5, 3.75), { move: 'cone', pivot: [10.5, 14.5] });
    icon({
      name: 'speaker', does: 'The cone pushes out and a sound arc leaves', src: 'Lucide speaker, redrawn',
      keys: 'loudspeaker, audio, sound, output, music, volume, bluetooth speaker, stereo',
      parts: [
        ...framed(rc(4, 2.5, 17, 21.5, 2.5), [tw, cone]),
        extra('arc', 'M19 10.5Q21.5 14.5 19 18.5')
      ],
      moves: {
        cone: [[0, {}, 'in'], [90, { s: .7 }, 'out'], [170, { s: 1.3 }, 'io'], [290, { s: .95 }, 'io'], [370, {}], [500, {}]],
        arc: [[0, hid], [120, { o: 0, x: -1.5 }, 'out'], [180, { o: 1 }], [320, { o: 1, x: .75 }], [430, { o: 0, x: 1.25 }], [500, hid]]
      }
    });
  }
  {
    const tw = ins(dot(9, 6.5, .5), dot(9, 6.5, 1.25));
    tw.leaves[0] = { tone: 2, style: 'line', fill: dot(9, 6.5, 1.1) };
    const cone = ins(C(9, 14.5, 3.25), C(9, 14.5, 3.75), { move: 'cone', pivot: [9, 14.5] });
    icon({
      name: 'mono', does: 'The cone pushes once and the single bar beside it grows and settles', src: 'Lucide speaker, redrawn',
      keys: 'one channel, monaural, single speaker, sound, audio, downmix, output, not stereo',
      parts: [
        ...framed(rc(2.5, 2.5, 15.5, 21.5, 2.5), [tw, cone]),
        bar(L([20.25, 11], [20.25, 18]), { move: 'mark', pivot: [20.25, 14.5] })
      ],
      moves: {
        cone: [[0, {}, 'in'], [90, { s: .7 }, 'out'], [170, { s: 1.3 }, 'io'], [290, { s: .95 }, 'io'], [370, {}], [500, {}]],
        mark: [[0, {}], [120, {}, 'out'], [220, { sy: 1.6 }, 'io'], [330, { sy: .8 }, 'io'], [420, {}], [500, {}]]
      }
    });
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
    icon({
      name: 'battery', does: 'The charge drains one step and comes back', src: 'Lucide battery, redrawn',
      keys: 'power, charge, energy, level, remaining, cell, accumulator, percentage',
      parts: [...framed(shape, cells), nub],
      moves: {
        last: [[0, {}], [60, {}, 'io'], [130, hid], [320, hid, 'out'], [380, {}], [500, {}]],
        mid: [[0, {}], [170, {}], [200, { o: .25 }], [230, {}], [250, { o: .25 }], [290, {}], [500, {}]]
      }
    });
    const bolt = s => P([[12.75, 7.5], [6.5, 12.75], [10, 12.75], [8.25, 16.5], [14.5, 11.25], [11, 11.25]], s ? 0 : .5);
    icon({
      name: 'battery-charging', does: 'The charge fills up behind the bolt', src: 'Lucide battery-charging, redrawn',
      keys: 'charging, power, charger, plugged in, energy, electricity, recharge, level',
      parts: [
        { line: shape, body: shape },
        { style: 'solid', solid: shape, cuts: [{ d: rc(4, 8.5, 17, 15.5, 1) }] },
        { extra: true, style: 'line', move: 'fill', pivot: [4, 12], fill: rc(4, 8.5, 17, 15.5, 1) },
        { extra: true, tone: 2, style: 'solid', move: 'fill', pivot: [4, 12], fill: rc(4, 8.5, 17, 15.5, 1) },
        { tone: 2, fill: bolt }, nub
      ],
      moves: { fill: [[0, hid], [30, { o: .35, sx: 0 }, 'io'], [340, { o: .35 }], [420, { o: .35 }], [500, hid]] }
    });
  }
  {
    const pts = s => s ? [[13, 4.5], [6, 13.5], [11, 13.5], [11, 19.5], [18, 10.5], [13, 10.5]]
      : [[13, 2.5], [4.5, 13.5], [11.5, 13.5], [11, 21.5], [19.5, 10.5], [12.5, 10.5]];
    const poly = (ids, closed) => s => P(ids.map(i => pts(s)[i]), s ? 0 : .75, closed);
    const full = poly([0, 1, 2, 3, 4, 5], true);
    /* the left stroke turns both tips a little way, so sharp keeps its points */
    const lf = s => {
      const p = pts(s), part = (a, b) => [a[0] + (b[0] - a[0]) * .15, a[1] + (b[1] - a[1]) * .15];
      return P([part(p[0], p[5]), p[0], p[1], p[2], p[3], part(p[3], p[4])], s ? 0 : .75, false);
    }, rt = poly([0, 5, 4, 3], false);
    const spark = dx => [[0, hid], [190, { o: 0, x: -dx, y: -.5 }, 'out'], [240, { o: 1 }, 'out'], [330, { o: 1, x: dx * 1.1, y: .45 }, 'io'], [460, { o: 0, x: dx * 1.75, y: .75 }], [900, hid]];
    icon({
      name: 'bolt', does: 'The bolt jabs down, sparks leave its tip, and it flickers twice', src: 'Lucide zap, redrawn',
      keys: 'lightning, flash, power, electricity, fast, energy, zap, thunder',
      act: 900,
      parts: [
        { move: 'jab', pivot: [12, 12], parts: [
          { tones: ['normal'], line: full },
          { tones: DUO, line: lf, body: full },
          { tone: 2, tones: DUO, line: rt },
          { tones: ['normal'], solid: full },
          { tones: DUO, solid: poly([0, 1, 2, 3], true) },
          { tone: 2, tones: DUO, solid: poly([0, 5, 4, 3], true) }
        ] },
        extra('sL', L([9.5, 20.5], [7.5, 21.5]) + L([9, 18], [7, 17])),
        extra('sR', L([12.5, 20.5], [14.5, 21.5]) + L([13, 18], [15, 17]))
      ],
      moves: {
        jab: [[0, {}, 'io'], [110, { x: .4, y: -.6, s: .9 }, 'in'], [220, { x: -.4, y: .7, s: .91 }, 'out'], [350, { x: .1, y: .05, s: .96 }, 'io'], [430, {}, 'io'], [500, { o: .2 }, 'io'], [570, {}], [630, {}, 'io'], [715, { o: .2 }, 'io'], [790, {}], [900, {}]],
        sL: spark(-1), sR: spark(1)
      }
    });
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
    const body = s => s ? 'M6 7.75H18V16H6Z' : 'M6 7.75H18V11.5A4.5 4.5 0 0 1 13.5 16H10.5A4.5 4.5 0 0 1 6 11.5Z';
    const prong = x => s => P([[x - 1.25, 2.25], [x + 1.25, 2.25], [x + 1.25, 7.75, 0], [x - 1.25, 7.75, 0]], s ? 0 : 1.25);
    const cord = s => P([[10.75, 16, 0], [13.25, 16, 0], [13.25, 22], [10.75, 22]], s ? 0 : 1.25);
    icon({
      name: 'plug-upright', does: 'The prongs push up into the socket and a small pulse runs down the cable', src: 'Lucide plug, redrawn',
      keys: 'plug, connect, integration, driver, add-on, power cord, extension, app link',
      act: 800,
      parts: [
        { move: 'push', parts: [
          shell(body),
          ...[9, 15].map(x => ({ tone: 2, line: L([x, 3], [x, 7.75]), solid: prong(x) }))
        ] },
        { tone: 3, move: 'cord', pivot: [12, 21.5], line: L([12, 16], [12, 21.5]), solid: cord },
        { extra: true, tone: 2, move: 'pulse', fill: dot(12, 17.25, 1.9) }
      ],
      moves: {
        push: [[0, {}, 'io'], [140, { y: .75 }, 'in'], [260, { y: -1 }], [430, { y: -1 }, 'io'], [560, {}], [800, {}]],
        cord: [[0, {}, 'io'], [140, { sy: .864 }, 'in'], [260, { sy: 1.182 }], [430, { sy: 1.182 }, 'io'], [560, {}], [800, {}]],
        pulse: [[0, hid], [300, { o: 0, y: .5 }], [340, { o: 1, y: .8 }], [560, { o: 1, y: 3.25 }], [630, { o: 0, y: 3.25 }], [800, hid]]
      }
    });
  }
  {
    const a = 'M10 13.5A4.5 4.5 0 0 0 16.8 14L19.8 11A4.5 4.5 0 0 0 13.4 4.6L11.7 6.3', b = 'M14 10.5A4.5 4.5 0 0 0 7.2 10L4.2 13A4.5 4.5 0 0 0 10.6 19.4L12.3 17.7';
    icon({
      name: 'link', does: 'The two links slide together and lock', src: 'Lucide link, redrawn',
      keys: 'chain, url, hyperlink, connect, attach, pair, address, joined',
      parts: [
        bar(a, { tone: 1, move: 'a', body: a }), bar(b, { tone: 1, solidTone: 2, move: 'b', body: b }),
        extra('lock', L([6, 6], [4, 4]) + L([18, 18], [20, 20]))
      ],
      moves: {
        a: [[0, {}, 'out'], [120, { x: .7, y: -.7 }, 'in'], [260, { x: -.6, y: .6 }, 'io'], [360, {}], [500, {}]],
        b: [[0, {}, 'out'], [120, { x: -.7, y: .7 }, 'in'], [260, { x: .6, y: -.6 }, 'io'], [360, {}], [500, {}]],
        lock: flash(250, 450)
      }
    });
    const u = 'M18 12.5L19.8 10.7A4.5 4.5 0 0 0 13.4 4.3L11.6 6', v = 'M6 11.5L4.2 13.3A4.5 4.5 0 0 0 10.6 19.7L12.4 18';
    const fly = (k, d) => [[0, {}, 'in'], [180, { [k]: 3.5 * d, s: .35, o: 0 }], [450, { [k]: 3.5 * d, s: .35, o: 0 }, 'out'], [520, { [k]: 1.4 * d, s: .9, o: 1 }, 'io'], [670, { [k]: -.25 * d, s: .8, o: 1 }, 'io'], [840, {}], [900, {}]];
    icon({
      name: 'unlink', does: 'The two halves pull apart from joined and the break marks fly off', src: 'Lucide unlink, redrawn',
      keys: 'disconnect, broken link, unpair, detach, remove link, break, separate, unchain',
      act: 900,
      parts: [
        bar(u, { tone: 1, move: 'a', halo: true, lit: true, body: 'M19.4 13.9L21.2 12.1A6.5 6.5 0 0 0 12 2.9L10.2 4.6L13 7.4L14.8 5.7A2.5 2.5 0 0 1 18.4 9.3L16.6 11.1Z' }),
        bar(v, { tone: 1, solidTone: 2, move: 'b', halo: true, body: 'M4.6 10.1L2.8 11.9A6.5 6.5 0 0 0 12 21.1L13.8 19.4L11 16.6L9.2 18.3A2.5 2.5 0 0 1 5.6 14.7L7.4 12.9Z' }),
        bar(L([8, 2], [8, 5]), { move: 'b0', pivot: [8, 2] }, 2), bar(L([2, 8], [5, 8]), { move: 'b1', pivot: [2, 8] }, 2),
        bar(L([16, 19], [16, 22]), { move: 'b2', pivot: [16, 22] }, 2), bar(L([19, 16], [22, 16]), { move: 'b3', pivot: [22, 16] }, 2)
      ],
      moves: {
        a: [[0, {}, 'io'], [220, { x: -2.4, y: 2.4 }, 'io'], [320, { x: -2.4, y: 2.4 }, 'io'], [620, { x: .75, y: -.75 }, 'io'], [830, {}], [900, {}]],
        b: [[0, {}, 'io'], [220, { x: 2.4, y: -2.4 }, 'io'], [320, { x: 2.4, y: -2.4 }, 'io'], [620, { x: -.75, y: .75 }, 'io'], [830, {}], [900, {}]],
        b0: fly('y', 1), b1: fly('x', 1), b2: fly('y', -1), b3: fly('x', -1)
      }
    });
  }
  {
    const arc = (d, t, move) => ({ tone: t, move, line: d, solid: d, width: 2.75 });
    icon({
      name: 'wifi', does: 'The dot lights, then the arcs light outward', src: 'Lucide wifi, redrawn',
      keys: 'wireless, network, internet, signal, connection, hotspot, online, router',
      parts: [
        { body: 'M2 8.5Q12 -.5 22 8.5L12 19Z' }, { move: 'd', pivot: [12, 19], fill: dot(12, 19, 1.6) },
        arc('M8.5 15.5Q12 12.5 15.5 15.5', 1, 'a1'), arc('M5 12Q12 5.5 19 12', 2, 'a2'), arc('M2 8.5Q12 -.5 22 8.5', 1, 'a3')
      ],
      moves: Object.fromEntries(['d', 'a1', 'a2', 'a3'].map((m, i) => [m,
        [[0, {}], [40, { o: .15 }], [70 + i * 90, { o: .15 }, 'out'], [130 + i * 90, {}], [500, {}]]]))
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
  {
    const core = ins(rc(9.5, 9.5, 14.5, 14.5, 1), rc(9, 9, 15, 15, 1), { move: 'core' });
    const pins = [[9, 2, 9, 5], [15, 2, 15, 5], [9, 19, 9, 22], [15, 19, 15, 22], [2, 9, 5, 9], [2, 15, 5, 15], [19, 9, 22, 9], [19, 15, 22, 15]];
    const sig = [['n', 9, 2, 0, 3.5], ['e', 22, 9, -3.5, 0], ['s', 15, 22, 0, -3.5], ['w', 2, 15, 3.5, 0]];
    icon({
      name: 'cpu', does: 'Signals run in along the pins and the core lights', src: 'Lucide cpu, redrawn',
      keys: 'processor, chip, performance, hardware, stats, core, computing, microchip',
      parts: [
        ...framed(rc(5, 5, 19, 19, 2.5), [core]),
        ...pins.map(([a, b, c, d]) => bar(L([a, b], [c, d]), { tone: 1 }, 2)),
        ...sig.map(([m, x, y]) => ({ extra: true, tone: 2, move: m, fill: C(x, y, 1.4) }))
      ],
      moves: {
        core: [[0, {}], [50, { o: .15 }], [220, { o: .15 }], [240, {}], [270, { o: .15 }], [320, {}], [500, {}]],
        ...Object.fromEntries(sig.map(([m, , , x, y], i) => [m, [[0, hid], [20 + i * 25, { o: 1 }, 'in'], [190 + i * 25, { o: 1, x, y }], [220 + i * 25, { o: 0, x, y }], [500, hid]]]))
      }
    });
  }
  {
    const prompt = ins(pl([[6, 8], [10, 12], [6, 16]], .75), S([[6, 8], [10, 12], [6, 16]], 2));
    const cur = ins(L([12.5, 16], [18, 16]), S([[12, 16], [18.5, 16]], 2), { move: 'type', pivot: [12, 16] });
    icon({
      name: 'terminal', does: 'The prompt stays, the line types again, and the cursor blinks twice', src: 'Lucide terminal, redrawn',
      keys: 'console, shell, command line, cli, bash, prompt, ssh, powershell',
      act: 1000,
      parts: framed(rc(2, 3.5, 22, 20.5, 2.5), [prompt, cur]),
      moves: {
        type: [[0, {}, 'io'], [140, { sx: .22 }], [200, { sx: .22 }, 'out'], [250, { sx: .48 }], [290, { sx: .48 }, 'out'], [340, { sx: .76 }], [380, { sx: .76 }, 'out'], [430, {}], [480, {}, 'io'], [525, hid], [605, hid, 'io'], [650, {}], [725, {}, 'io'], [770, hid], [850, hid, 'io'], [900, {}], [1000, {}]]
      }
    });
  }
  icon({
    name: 'code', does: 'The brackets push apart and close while the slash leans and comes back', src: 'Lucide code-xml, redrawn',
    keys: 'programming, developer, html, source, script, brackets, development, markup',
    act: 800,
    parts: [
      bar(pl([[7.5, 7], [2.75, 12], [7.5, 17]]), { tone: 1, move: 'l', body: 'M7.5 7L2.75 12L7.5 17Z' }),
      bar(pl([[16.5, 7], [21.25, 12], [16.5, 17]]), { tone: 1, move: 'r', body: 'M16.5 7L21.25 12L16.5 17Z' }),
      bar(L([14, 4.5], [10, 19.5]), { move: 'sl' })
    ],
    moves: {
      l: [[0, {}, 'io'], [180, { x: -.4 }, 'io'], [250, { x: -.4 }, 'io'], [470, { x: 1.75 }, 'io'], [640, { x: -.25 }, 'io'], [800, {}]],
      r: [[0, {}, 'io'], [180, { x: .4 }, 'io'], [250, { x: .4 }, 'io'], [470, { x: -1.75 }, 'io'], [640, { x: .25 }, 'io'], [800, {}]],
      sl: [[0, {}, 'io'], [200, { r: 14 }, 'io'], [270, { r: 14 }, 'io'], [490, { r: -14 }, 'io'], [660, { r: 3 }, 'io'], [800, {}]]
    }
  });
  {
    const lt = [[8.25, 8.75], [5.5, 12], [8.25, 15.25]], gt = lt.map(([x, y]) => [24 - x, y]);
    const slash = [[13, 8], [11, 16]];
    const mark = (pts, move, t) => ins(s => P(pts, s ? 0 : .75, false), S(pts, 2), { move }, t);
    const l = mark(lt, 'l'), r = mark(gt, 'r'), sl = mark(slash, 'sl', 3);
    icon({
      name: 'code-window', does: 'The brackets push apart and close while the slash leans', src: 'Lucide code, redrawn',
      keys: 'developer, developer tools, programming, source code, html, brackets, advanced, devtools',
      act: 800,
      parts: framed(rc(2, 3.5, 22, 20.5, 3), [l, r, sl]),
      moves: {
        l: [[0, {}, 'io'], [220, { x: -.8 }, 'io'], [450, { x: .75 }, 'io'], [620, { x: -.2 }, 'io'], [760, {}], [800, {}]],
        r: [[0, {}, 'io'], [220, { x: .8 }, 'io'], [450, { x: -.75 }, 'io'], [620, { x: .2 }, 'io'], [760, {}], [800, {}]],
        sl: [[0, {}, 'io'], [220, { r: 14 }, 'io'], [450, { r: -14 }, 'io'], [620, { r: 3 }, 'io'], [760, {}], [800, {}]]
      }
    });
  }
  /* the same commands as the open ring, its gap almost shut */
  const shut = 'M13 4.31A8.5 8.5 0 1 1 11 4.31';
  icon({
    name: 'power', does: 'The stem is pressed into the ring, the ring closes round it, then both spring back', src: 'Lucide power',
    keys: 'on, off, shutdown, switch, standby, turn off, restart, energy',
    act: 800,
    parts: [
      { body: C(12, 12.75, 8.5) }, bar('M17.75 6.5A8.5 8.5 0 1 1 6.25 6.5', { tone: 1, move: 'ring' }),
      bar(L([12, 2.5], [12, 12]), { move: 'stem' })
    ],
    moves: {
      ring: [[0, {}, 'io'], [260, { m: shut }], [430, { m: shut }, 'io'], [640, {}], [800, {}]],
      stem: [[0, {}, 'io'], [240, { y: 3.5 }], [430, { y: 3.5 }, 'io'], [620, { y: -.6 }, 'io'], [760, {}], [800, {}]]
    }
  });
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
    icon({
      name: 'qr-code', does: 'A scan line sweeps the code and the corners close in', src: 'Lucide scan-qr-code, redrawn',
      keys: 'scan, barcode, scanner, pairing, camera, quick response, connect, matrix',
      parts: [
        ...corners.map(([m, p]) => bar(pl(p, 2), { tone: 1, move: m })),
        { style: 'line', line: () => '', body: rc(5.5, 5.5, 18.5, 18.5, 1) },
        ...finders.map(([x, y]) => ({ tone: 2, fill: rc(x, y, x + 4, y + 4, .75) })),
        { tone: 3, solidTone: 3, fill: s => box(13.5, 13.5, 15.5, 15.5, s ? 0 : .5) + box(15.5, 15.5, 17.5, 17.5, s ? 0 : .5) },
        extra('scan', L([4.5, 12], [19.5, 12]), {}, 1.5)
      ],
      moves: {
        scan: [[0, hid], [30, { o: 1, y: -7.5 }, 'io'], [250, { o: 1, y: 7.5 }], [290, { o: 0, y: 7.5 }], [500, hid]],
        ...Object.fromEntries(corners.map(([m, , x, y]) => [m, [[0, {}], [260, {}, 'out'], [340, { x: 1.75 * x, y: 1.75 * y }, 'io'], [470, {}], [500, {}]]]))
      }
    });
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
    const pan = (x, move) => {
      /* sharp: a short lip, so the rim corners are square and their tips stay inside */
      const bowl = s => s ? `M${x - 3.5} 13.5H${x + 3.5}V14.25L${x} 18L${x - 3.5} 14.25Z` : `M${x - 3.75} 13.5H${x + 3.75}a3.75 3.75 0 0 1-7.5 0Z`;
      return { move, parts: [bar(L([x, 7], [x, 13.5]), {}, 1.5), { solidTone: 2, line: bowl, body: bowl, solid: bowl }] };
    };
    icon({
      name: 'scale', does: 'The pans tip one way, then the other, and balance', src: 'Lucide scale, redrawn',
      keys: 'balance, weigh, justice, compare, law, sensitivity, ratio, measure',
      parts: [
        bar(L([12, 3], [12, 20]), { tone: 1 }, 2), bar(L([7, 21], [17, 21]), { tone: 1 }),
        bar(L([5.5, 7], [18.5, 7]), { tone: 1, lit: true, move: 'beam', pivot: [12, 7] }, 2),
        pan(5.5, 'l'), pan(18.5, 'r')
      ],
      moves: {
        beam: [[0, {}, 'io'], [130, { r: -16 }, 'io'], [300, { r: 16 }, 'io'], [420, { r: -4 }, 'io'], [500, {}]],
        l: [[0, {}, 'io'], [130, { y: 1.8, x: .25 }, 'io'], [300, { y: -1.8, x: .25 }, 'io'], [420, { y: .45 }, 'io'], [500, {}]],
        r: [[0, {}, 'io'], [130, { y: -1.8, x: -.25 }, 'io'], [300, { y: 1.8, x: -.25 }, 'io'], [420, { y: -.45 }, 'io'], [500, {}]]
      }
    });
  }
  {
    const rail = y => bar(L([2.5, y], [21.5, y]), { tone: 1 }, 2);
    const knob = (x, y, move) => ({ tone: 2, move, fill: dot(x, y, 3) });
    icon({
      name: 'sliders', does: 'The knobs slide to new places and back', src: 'Lucide sliders-horizontal, redrawn',
      keys: 'adjust, settings, filters, controls, tune, equalizer, preferences, options',
      parts: [{ body: box(2, 4, 22, 11, 3.5) }, { body: box(2, 13, 22, 20, 3.5) }, rail(7.5), rail(16.5), knob(15, 7.5, 'a'), knob(9, 16.5, 'b')],
      moves: {
        a: [[0, {}, 'io'], [160, { x: -8 }], [300, { x: -8 }, 'io'], [450, {}], [500, {}]],
        b: [[0, {}], [50, {}, 'io'], [210, { x: 8 }], [330, { x: 8 }, 'io'], [480, {}], [500, {}]]
      }
    });
  }
  {
    const dome = s => s ? 'M2 19.5V15.5C2 9.5 6.5 5 12 5S22 9.5 22 15.5V19.5Z' : 'M2 15.5C2 9.5 6.5 5 12 5S22 9.5 22 15.5V17.5Q22 19.5 20 19.5H4Q2 19.5 2 17.5Z';
    const hand = [[12, 15.5], [16.5, 10]];
    const needle = ins(L(...hand), S(hand, 2.25), { move: 'needle', pivot: [12, 15.5] });
    const hub = ins(dot(12, 15.5, .5), dot(12, 15.5, 1.75), {}, 2);
    hub.leaves[0] = { tone: 2, style: 'line', fill: dot(12, 15.5, 1.5) };
    hub.cut = { d: () => '' };
    hub.leaves[1] = { tone: 2, tones: DUO, solid: () => '' };
    icon({
      name: 'gauge', does: 'The needle swings up and settles', src: 'Lucide gauge, redrawn',
      keys: 'speed, meter, dashboard, speedometer, performance, level, feel, measure',
      parts: [...framed(dome, [needle]), hub.leaves[0]],
      moves: { needle: [[0, {}, 'io'], [110, { r: -105 }, 'out'], [270, { r: 24 }, 'io'], [360, { r: -10 }, 'io'], [440, { r: 3 }, 'io'], [500, {}]] }
    });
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
  icon({
    name: 'swap', does: 'The two arrows slide past each other the way they point and spring back', src: 'Lucide arrow-right-left, redrawn',
    keys: 'exchange, switch, reverse, transfer, invert, trade, flip, two way',
    act: 750,
    parts: [
      { move: 'r', parts: [bar(L([3, 7.5], [20, 7.5]), { tone: 1 }), bar(pl([[15.5, 3], [20, 7.5], [15.5, 12]]), { tone: 1, lit: true, body: 'M15.5 3L20 7.5L15.5 12Z' })] },
      { move: 'l', parts: [bar(L([21, 16.5], [4, 16.5])), bar(pl([[8.5, 12], [4, 16.5], [8.5, 21]]), { tone: 1, solidTone: 2, lit: true, body: 'M8.5 12L4 16.5L8.5 21Z' })] }
    ],
    moves: {
      r: [[0, {}, 'io'], [230, { x: 1.65 }, 'io'], [320, { x: 1.65 }, 'io'], [520, { x: -.65 }, 'io'], [660, { x: .18 }, 'io'], [750, {}]],
      l: [[0, {}], [30, {}, 'io'], [260, { x: -1.65 }, 'io'], [350, { x: -1.65 }, 'io'], [550, { x: .65 }, 'io'], [680, { x: -.18 }, 'io'], [750, {}]]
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
    icon({
      name: 'add-app', does: 'A new tile arrives in the empty place', src: 'Lucide grid-2x2-plus, redrawn',
      keys: 'new app, install, shortcut, tile, grid, launcher, plus, widget',
      parts: [
        shell(tile(2.5, 2.5)), shell(tile(14, 2.5)), shell(tile(2.5, 14)),
        bar(plus, { move: 'plus', pivot: [17.75, 17.75] }),
        { extra: true, tone: 2, solidTone: 1, move: 'new', pivot: [17.75, 17.75], fill: tile(14, 14) }
      ],
      moves: {
        plus: [[0, {}], [70, { o: 0, s: .3 }], [400, { o: 0, s: .3 }, 'out'], [470, {}], [500, {}]],
        new: [[0, hid], [60, { o: 0, x: 2.5, y: 2.5 }, 'out'], [220, { o: 1, x: -.5, y: -.5 }, 'io'], [280, { o: 1 }], [370, { o: 1 }, 'in'], [440, { o: 0, s: .5 }], [500, hid]]
      }
    });
  }
  {
    const main = s => s ? 'M10.5 4.75V13.5H19.25A8.75 8.75 0 1 1 10.5 4.75Z' : 'M10.5 5.75Q10.5 4.75 9.5 4.8A8.75 8.75 0 1 0 19.25 14.5Q19.25 13.5 18.25 13.5H11.5Q10.5 13.5 10.5 12.5Z';
    const slice = s => s ? 'M13.5 2.5A8 8 0 0 1 21.5 10.5H13.5Z' : 'M13.5 3.5Q13.5 2.5 14.5 2.5A8 8 0 0 1 21.5 9.5Q21.5 10.5 20.5 10.5H14.5Q13.5 10.5 13.5 9.5Z';
    icon({
      name: 'usage', does: 'The slice slides out, swells a little and slides home', src: 'Lucide chart-pie, redrawn',
      keys: 'pie chart, statistics, quota, consumption, analytics, limit, share, report',
      act: 800,
      parts: [
        { line: main, body: main },
        { solid: main },
        { tone: 2, move: 'slice', pivot: [20, 4], parts: [shell(slice, [], { tone: 2 })] }
      ],
      moves: {
        slice: [[0, {}, 'out'], [180, { x: .55, y: -.55 }, 'io'], [350, { x: .3, y: -.3, s: 1.1 }, 'io'], [480, { x: .45, y: -.45 }, 'io'], [650, { x: -.18, y: .18, s: .98 }, 'io'], [770, {}], [800, {}]]
      }
    });
  }
}
