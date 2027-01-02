/* Devices (phone-send, rotate-landscape, rotate-portrait) and Connection (23 connector faces & plugs). */
{
  const DUO = ['duotone', 'tritone'];
  const R = (s, r) => s ? 0 : r;
  const g = (d, s, b) => typeof d === 'function' ? d(s, b) : d;
  const J = (...a) => (s, b) => a.map(d => g(d, s, b)).join('');
  const rc = (x, y, X, Y, r = 1.5) => s => box(x, y, X, Y, R(s, r));
  const pl = (pts, r = 1, closed = true) => s => P(pts, R(s, r), closed);
  const op = (pts, r = 1) => s => P(pts, R(s, r), false);
  const dot = (x, y, r) => s => s ? box(n(x - r), n(y - r), n(x + r), n(y + r)) : C(x, y, r);
  /* Outline of a thick open polyline, closed polygon with no overlaps for evenodd cuts. */
  const fat = (pts, w = 1.6) => s => {
    const h = w / 2, side = k => pts.map((p, i) => {
      const u = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
      const a = i ? u(pts[i - 1], p) : u(p, pts[i + 1]), b = i < pts.length - 1 ? u(p, pts[i + 1]) : a;
      const na = [-a[1], a[0]], nb = [-b[1], b[0]], m = k * h / Math.max(1 + na[0] * nb[0] + na[1] * nb[1], .5);
      return [n(p[0] + (na[0] + nb[0]) * m), n(p[1] + (na[1] + nb[1]) * m)];
    });
    return P([...side(1), ...side(-1).reverse()], R(s, Math.min(h, .55)));
  };
  const shell = (d, cuts = [], o = {}) => ({ line: d, body: d, solid: d, cuts, ...o });
  const bar = (d, o = {}, w = 2.25) => ({ tone: 2, line: d, solid: d, width: w, ...o });
  /* Detail inside a body: stroke in line styles, cut in solid, strong fill in solid duo. */
  const ins = (line, cut, t = 2) => ({
    cut: { d: cut },
    leaves: [{ tone: 2, style: 'line', line }, { tone: t, tones: DUO, style: 'solid', solid: cut }]
  });
  /* Dot inside a body: filled dot in line styles, hole in solid, strong fill in solid duo. */
  const pin = (x, y, lr = .75, sr = .85) => ({
    cut: { d: dot(x, y, sr) },
    leaves: [
      { tone: 2, style: 'line', fill: (s, b) => dot(x, y, b ? lr + .08 : lr)(s) },
      { tone: 2, tones: DUO, style: 'solid', solid: dot(x, y, sr) }
    ]
  });
  const framed = (d, list, o = {}) => [shell(d, list.map(i => i.cut), o), ...list.flatMap(i => i.leaves)];
  const add = (name, keys, ...parts) => icon({ name, src: 'own', keys, parts: parts.flat(Infinity) });

  /* ===== Category: Devices ===== */

  /* phone-send: matches phone-receive exactly, arrow pointing up */
  {
    const body = rc(5, 2, 19, 22, 3);
    const acut = pl([[10.75, 14.5], [13.25, 14.5], [13.25, 10.25], [16, 10.25], [12, 5.25], [8, 10.25], [10.75, 10.25]], .5);
    const hcut = fat([[9.5, 18.5], [14.5, 18.5]], 1.75);
    add('phone-send', 'phone, send, upload, outgoing, export, share, transfer, smartphone, push',
      shell(body, [{ d: acut }, { d: hcut }]),
      { tone: 2, style: 'line', line: L([12, 13.75], [12, 6.25]) },
      { tone: 2, style: 'line', line: op([[8.75, 9.25], [12, 6], [15.25, 9.25]], .75) },
      { tone: 2, tones: DUO, style: 'solid', solid: acut },
      { tone: 3, style: 'line', line: L([10, 18.5], [14, 18.5]) },
      { tone: 3, tones: DUO, style: 'solid', solid: hcut });
  }

  /* rotate-landscape: wide flat phone main shape, curved arrow over its top-left corner */
  {
    const body = rc(3.5, 12.25, 21.5, 21.25, 2.5);
    const home = ins(L([18.75, 15.25], [18.75, 18.25]), fat([[18.75, 15], [18.75, 18.5]], 1.6));
    const arc = 'M12.25 3.25A7 7 0 0 0 5.25 8.25';
    const head = op([[3.5, 6.5], [5.25, 8.25], [7.5, 7]], .5);
    add('rotate-landscape', 'rotate, landscape, horizontal, orientation, screen, phone, turn, wide, auto-rotate',
      ...framed(body, [home]),
      bar(arc, { tone: 2 }, 2),
      bar(head, { tone: 2 }, 2));
  }

  /* rotate-portrait: tall upright phone main shape, curved arrow over its top-right corner */
  {
    const body = rc(2.75, 7, 12.25, 21.5, 2.5);
    const home = ins(L([6, 18.5], [9, 18.5]), fat([[5.75, 18.5], [9.25, 18.5]], 1.6));
    const arc = 'M20.75 10.25A7 7 0 0 0 14.5 3.5';
    const head = op([[16.5, 2.25], [14.5, 3.5], [16, 5.5]], .5);
    add('rotate-portrait', 'rotate, portrait, vertical, orientation, screen, phone, turn, upright, auto-rotate',
      ...framed(body, [home]),
      bar(arc, { tone: 2 }, 2),
      bar(head, { tone: 2 }, 2));
  }

  /* ===== Category: Connection ===== */

  /* usb-a: flat rectangle, tongue in the lower half, 4 contacts */
  {
    const outer = rc(2.5, 6.5, 21.5, 17.5, 1.5);
    const tongue = rc(5.25, 12.25, 18.75, 14.5, .5);
    const tongueLine = rc(4.75, 12.25, 19.25, 15, .5);
    const contacts = [6.75, 10.25, 13.75, 17.25];
    const cRect = (x, b) => b ? rc(x - .7, 9.15, x + .7, 10.5, .15) : rc(x - .7, 8.5, x + .7, 9.8, .15);
    add('usb-a', 'usb, usb-a, port, connector, plug, cable, socket, type-a, hardware',
      shell(outer, [{ d: tongueLine }, ...contacts.map(x => ({ d: rc(x - .75, 8.5, x + .75, 9.85, .2) }))]),
      { tone: 2, style: 'line', line: (s, b) => b ? '' : tongueLine(s), fill: (s, b) => b ? tongue(s) : '' },
      { tone: 2, tones: DUO, style: 'solid', solid: tongueLine },
      ...contacts.flatMap(x => [
        { tone: 2, style: 'line', fill: (s, b) => cRect(x, b)(s) },
        { tone: 2, tones: DUO, style: 'solid', solid: rc(x - .75, 8.5, x + .75, 9.85, .2) }
      ]));
  }

  /* usb-b: near square with two cut top corners, inner block and top contacts */
  {
    const outer = pl([[7.75, 3.25], [16.25, 3.25], [20.5, 7.5], [20.5, 20.5], [3.5, 20.5], [3.5, 7.5]], 1.5);
    const block = rc(8.5, 10.5, 15.5, 16, .75);
    const contacts = [9.5, 14.5];
    add('usb-b', 'usb, usb-b, printer, port, connector, plug, square, type-b, cable',
      shell(outer, [{ d: block }, ...contacts.map(x => ({ d: dot(x, 7.25, .85) }))]),
      { tone: 2, style: 'line', line: block },
      { tone: 2, tones: DUO, style: 'solid', solid: block },
      ...contacts.flatMap(x => [
        { tone: 2, style: 'line', fill: dot(x, 7.25, .7) },
        { tone: 2, tones: DUO, style: 'solid', solid: dot(x, 7.25, .85) }
      ]));
  }

  /* usb-c: long pill, inner pill bar */
  {
    const outer = rc(2.5, 8.25, 21.5, 15.75, 3.75);
    const blade = ins(L([6.75, 12], [17.25, 12]), rc(6, 11.15, 18, 12.85, .85));
    add('usb-c', 'usb, usb-c, type-c, thunderbolt, port, connector, charger, cable, plug',
      ...framed(outer, [blade]));
  }

  /* usb-mini: trapezoid with stepped sides */
  {
    const outer = pl([[3, 6.75], [21, 6.75], [21, 11.25], [18.5, 13.75], [18.5, 17.25], [5.5, 17.25], [5.5, 13.75], [3, 11.25]], 1);
    const blade = ins(L([7.25, 10.75], [16.75, 10.75]), rc(6.75, 9.9, 17.25, 11.6, .6));
    add('usb-mini', 'usb, mini-usb, usb-mini, port, connector, plug, camera, cable, legacy',
      ...framed(outer, [blade]));
  }

  /* usb-micro: flat trapezoid with two hooks below */
  {
    const outer = pl([[4, 8], [20, 8], [21.5, 11.75], [19, 16], [5, 16], [2.5, 11.75]], 1);
    const blade = ins(L([6.5, 11.75], [17.5, 11.75]), rc(6, 10.95, 18, 12.55, .6));
    const hooks = J(L([8.5, 16], [8.5, 18.25]), L([15.5, 16], [15.5, 18.25]));
    add('usb-micro', 'usb, micro-usb, usb-micro, port, connector, charger, cable, android, plug',
      ...framed(outer, [blade]),
      bar(hooks, { tone: 2 }, 2));
  }

  /* usb-symbol: classic USB trident (base circle, top arrow triangle, left square, right circle) */
  {
    const stem = L([12, 18.25], [12, 5.25]);
    const leftBranch = op([[12, 14.5], [6.5, 10.75], [6.5, 8.75]], 1);
    const rightBranch = op([[12, 12.5], [17.5, 9.25], [17.5, 7.75]], 1);
    const base = dot(12, 19.75, 2.25);
    const topTri = pl([[12, 2.25], [14.75, 6], [9.25, 6]], .4);
    const leftSq = rc(4.5, 5.5, 8.5, 9.5, .4);
    const rightCirc = dot(17.5, 6.25, 2);
    const backing = rc(2.5, 2, 21.5, 22, 4);
    add('usb-symbol', 'usb, symbol, trident, logo, connector, port, serial, plug, data',
      { body: backing, style: 'line' },
      bar(stem, { tone: 1 }, 2),
      bar(leftBranch, { tone: 1 }, 2),
      bar(rightBranch, { tone: 1 }, 2),
      { tone: 1, fill: base },
      { tone: 2, fill: topTri },
      { tone: 2, fill: leftSq },
      { tone: 2, fill: rightCirc });
  }

  /* hdmi-mini: wider, slimmer chamfered trapezoid (Type C) */
  {
    const outer = pl([[2.5, 8.75], [21.5, 8.75], [21.5, 12.75], [19.25, 15.25], [4.75, 15.25], [2.5, 12.75]], 1);
    const blade = ins(L([6.25, 12], [17.75, 12]), rc(5.75, 11.2, 18.25, 12.8, .55));
    add('hdmi-mini', 'hdmi, mini-hdmi, type-c, video, display, port, connector, camera, cable',
      ...framed(outer, [blade]));
  }

  /* hdmi-micro: compact stubby trapezoid (Type D) with taller ratio & steeper bevels */
  {
    const outer = pl([[4.5, 7.5], [19.5, 7.5], [19.5, 11.75], [16.75, 16.5], [7.25, 16.5], [4.5, 11.75]], 1);
    const blade = ins(L([8, 12], [16, 12]), rc(7.5, 11.15, 16.5, 12.85, .55));
    add('hdmi-micro', 'hdmi, micro-hdmi, type-d, video, display, port, connector, tablet, cable',
      ...framed(outer, [blade]));
  }

  /* displayport: rectangle with one bottom-right cut corner, inner blade */
  {
    const outer = pl([[3, 6.75], [21, 6.75], [21, 13.75], [17.25, 17.25], [3, 17.25]], 1.25);
    const blade = ins(L([6.5, 12], [16.75, 12]), rc(6, 11.1, 17.25, 12.9, .6));
    add('displayport', 'displayport, dp, video, monitor, display, port, connector, cable, gpu',
      ...framed(outer, [blade]));
  }

  /* displayport-mini: symmetrical steeply chamfered trapezoid */
  {
    const outer = pl([[4.25, 7], [19.75, 7], [19.75, 12], [16.25, 17], [7.75, 17], [4.25, 12]], 1.25);
    const blade = ins(L([8.25, 12], [15.75, 12]), rc(7.75, 11.15, 16.25, 12.85, .55));
    add('displayport-mini', 'displayport, mini-dp, thunderbolt, video, monitor, port, connector, cable, mac',
      ...framed(outer, [blade]));
  }

  /* vga: DE-15 trapezoid, 3 rows of dots: 4-3-4 */
  {
    const outer = pl([[2.5, 5.5], [21.5, 5.5], [19, 18.5], [5, 18.5]], 1.75);
    const pts = [
      [6.9, 8.75], [10.3, 8.75], [13.7, 8.75], [17.1, 8.75],
      [8.6, 12], [12, 12], [15.4, 12],
      [6.9, 15.25], [10.3, 15.25], [13.7, 15.25], [17.1, 15.25]
    ];
    add('vga', 'vga, de-15, analog, video, monitor, port, connector, cable, legacy',
      ...framed(outer, pts.map(([x, y]) => pin(x, y, .62, .78))));
  }

  /* dvi: wide rectangle with dot grid on left and flat blade on right */
  {
    const outer = rc(2.5, 5.5, 21.5, 18.5, 1.5);
    const dots = [];
    for (const y of [8.75, 12, 15.25]) for (const x of [5.5, 8.75, 12]) dots.push([x, y]);
    const blade = ins(L([15.25, 12], [19, 12]), rc(14.75, 11.1, 19.5, 12.9, .45));
    add('dvi', 'dvi, video, monitor, display, digital, port, connector, cable, gpu',
      ...framed(outer, [...dots.map(([x, y]) => pin(x, y, .62, .78)), blade]));
  }

  /* lightning-connector: upright side view — small rounded plug tip with contacts, collar, cable */
  {
    const tip = rc(8.25, 2.5, 15.75, 9.75, 1.75);
    const collar = rc(6.5, 9.75, 17.5, 17, 2);
    const cable = L([12, 17], [12, 21.5]);
    const cxs = [10.1, 13.9];
    const contacts = cxs.map(x => ({
      cut: { d: rc(x - .55, 4.4, x + .55, 7.85, .3) },
      leaves: [
        { tone: 2, style: 'line', fill: rc(x - .55, 4.5, x + .55, 7.75, .25) },
        { tone: 2, tones: DUO, style: 'solid', solid: rc(x - .55, 4.4, x + .55, 7.85, .3) }
      ]
    }));
    add('lightning-connector', 'lightning, apple, charger, cable, plug, connector, phone, usb, wire',
      ...framed(tip, contacts),
      shell(collar, [], { tone: 2, solidTone: 2 }),
      bar(cable, { tone: 1 }, 2.25));
  }

  /* magnetic-charger: flat pill with 5 contact dots */
  {
    const outer = rc(2.5, 8, 21.5, 16, 4);
    const xs = [5.6, 8.8, 12, 15.2, 18.4];
    add('magnetic-charger', 'magnetic, charger, magsafe, pogo, pins, connector, cable, dock, power',
      ...framed(outer, xs.map(x => pin(x, 12, .7, .88))));
  }

  /* audio-jack: upright side view of a 3.5 mm TRS plug with two rings */
  {
    const shaft = pl([[10.5, 2.75], [13.5, 2.75], [13.5, 11.25], [10.5, 11.25]], .75);
    const grip = rc(8, 11.25, 16, 17.5, 1.5);
    const cable = L([12, 17.5], [12, 21.5]);
    const boldTip = J(rc(10.1, 2, 13.9, 3.8, .75), rc(10.1, 5.1, 13.9, 6.8, .2), rc(10.1, 8.1, 13.9, 10.2, .15));
    add('audio-jack', 'audio, jack, headphone, aux, 3.5mm, trs, plug, sound, cable',
      { tone: 1, style: 'line', line: (s, b) => b ? '' : shaft(s), body: (s, b) => b ? '' : shaft(s), fill: (s, b) => b ? boldTip(s) : '' },
      { tone: 1, style: 'solid', solid: shaft, cuts: [{ d: rc(10.2, 4.9, 13.8, 6.1, .1) }, { d: rc(10.2, 7.9, 13.8, 9.1, .1) }] },
      { tone: 2, style: 'line', line: (s, b) => b ? '' : J(L([10.5, 5.5], [13.5, 5.5]), L([10.5, 8.5], [13.5, 8.5]))(s) },
      shell(grip, [], { tone: 2, solidTone: 2 }),
      bar(cable, { tone: 1 }, 2.25));
  }

  /* rca: front view — ring and thick center pin */
  {
    const outer = C(12, 12, 8.75);
    const innerHole = C(12, 12, 5.25);
    const center = dot(12, 12, 2.75);
    add('rca', 'rca, phono, av, audio, video, composite, port, connector, jack',
      { line: outer, body: outer, solid: J(outer, innerHole), tone: 1 },
      { tone: 2, style: 'line', fill: center },
      { tone: 2, style: 'solid', solid: center });
  }

  /* xlr: circle with top keying notch cut into the outline and 3 pins in a triangle */
  {
    const ring = 'M10.75 3.59L10.75 5.75L13.25 5.75L13.25 3.59A8.75 8.75 0 1 1 10.75 3.59Z';
    const pins = [[8.25, 11.5], [15.75, 11.5], [12, 16.5]];
    add('xlr', 'xlr, microphone, mic, balanced, audio, port, connector, pro, socket',
      shell(ring, pins.map(([x, y]) => ({ d: dot(x, y, 1.35) }))),
      ...pins.flatMap(([x, y]) => [
        { tone: 2, style: 'line', fill: dot(x, y, 1.15) },
        { tone: 2, tones: DUO, style: 'solid', solid: dot(x, y, 1.35) }
      ]));
  }

  /* midi-port: circle with bottom keying notch cut into the outline and 5 dots in an upper arc */
  {
    const ring = 'M13.4 20.637L13.4 18.25L10.6 18.25L10.6 20.637A8.75 8.75 0 1 1 13.4 20.637Z';
    const pins = [180, 135, 90, 45, 0].map(deg => {
      const a = deg * Math.PI / 180;
      return [n(12 - 5.25 * Math.cos(a)), n(12 - 5.25 * Math.sin(a))];
    });
    add('midi-port', 'midi, din-5, music, synth, keyboard, audio, port, connector, socket',
      shell(ring, pins.map(([x, y]) => ({ d: dot(x, y, 1.05) }))),
      ...pins.flatMap(([x, y]) => [
        { tone: 2, style: 'line', fill: dot(x, y, .85) },
        { tone: 2, tones: DUO, style: 'solid', solid: dot(x, y, 1.05) }
      ]));
  }

  /* optical-audio: TOSLINK house-shaped square with a round hole */
  {
    const house = pl([[7.5, 4.5], [16.5, 4.5], [20, 8], [20, 19.5], [4, 19.5], [4, 8]], 1.25);
    const hole = C(12, 12.75, 3.25);
    add('optical-audio', 'optical, toslink, spdif, digital, audio, fiber, port, connector, sound',
      shell(house, [{ d: hole }]),
      { tone: 2, style: 'line', line: hole },
      { tone: 2, tones: DUO, style: 'solid', solid: C(12, 12.75, 2.25) });
  }

  /* coaxial: hexagon nut, inner ring, center pin */
  {
    const hex = s => P(Array.from({ length: 6 }, (_, i) => {
      const a = (i * 60 - 90) * Math.PI / 180;
      return [n(12 + 9 * Math.cos(a)), n(12 + 9 * Math.sin(a))];
    }), R(s, 1));
    const inner = C(12, 12, 5.25);
    const center = dot(12, 12, 1.85);
    add('coaxial', 'coaxial, coax, f-connector, tv, antenna, cable, rf, port, nut',
      { line: hex, body: hex, solid: J(hex, inner), tone: 1 },
      { tone: 2, style: 'line', line: inner },
      { tone: 2, style: 'line', fill: dot(12, 12, 1.45) },
      { tone: 2, style: 'solid', solid: center });
  }

  /* barrel-jack: horizontal side view — cable on left, collar grip, slim barrel plug right */
  {
    const grip = rc(6.25, 7.25, 13.75, 16.75, 1.5);
    const barrel = pl([[13.75, 9.75], [20.5, 9.75], [20.5, 14.25], [13.75, 14.25]], .75);
    const cable = L([2.5, 12], [6.25, 12]);
    const boldBarrel = J(rc(14.8, 9.7, 16.5, 14.3, .15), rc(17.8, 9.7, 19.2, 14.3, .2), rc(20.5, 9.7, 22, 14.3, .75));
    add('barrel-jack', 'barrel, dc, power, adapter, charger, plug, jack, connector, cable',
      shell(grip, [], { tone: 1 }),
      { tone: 2, style: 'line', line: (s, b) => b ? '' : barrel(s), body: (s, b) => b ? '' : barrel(s), fill: (s, b) => b ? boldBarrel(s) : '' },
      { tone: 2, style: 'line', line: (s, b) => b ? '' : L([18.25, 9.75], [18.25, 14.25]) },
      { tone: 2, solidTone: 2, style: 'solid', solid: barrel, cuts: [{ d: rc(17.7, 9.5, 18.8, 14.5, .1) }] },
      bar(cable, { tone: 1 }, 2.25));
  }

  /* sata: wide housing with a long L-shaped slot */
  {
    const outer = rc(2.5, 7.25, 21.5, 16.75, 1.5);
    const lSlot = pl([[5.75, 10.5], [18.5, 10.5], [18.5, 14.25], [15.5, 14.25], [15.5, 12.6], [5.75, 12.6]], .45);
    const lLine = (s, b) => op([[6.5, 11], [17.3, 11], [17.3, !s && b ? 13 : 14]], .4)(s);
    add('sata', 'sata, storage, ssd, hdd, drive, data, port, connector, motherboard',
      shell(outer, [{ d: lSlot }]),
      { tone: 2, style: 'line', line: lLine },
      { tone: 2, tones: DUO, style: 'solid', solid: lSlot });
  }

  /* scart: wide body with slanted right/left end and two rows of filled bars */
  {
    const outer = pl([[2.5, 6.25], [19, 6.25], [21.5, 9.5], [21.5, 17.75], [4.5, 17.75], [2.5, 15]], 1.25);
    const bars = [];
    for (const x of [5.75, 8.75, 11.75, 14.75, 17.75]) {
      bars.push({
        cut: { d: rc(x - .55, 8.95, x + .55, 11.05, .25) },
        leaves: [
          { tone: 2, style: 'line', fill: rc(x - .5, 9, x + .5, 11, .2) },
          { tone: 2, tones: DUO, style: 'solid', solid: rc(x - .55, 8.95, x + .55, 11.05, .25) }
        ]
      });
      bars.push({
        cut: { d: rc(x - .55, 12.95, x + .55, 15.05, .25) },
        leaves: [
          { tone: 2, style: 'line', fill: rc(x - .5, 13, x + .5, 15, .2) },
          { tone: 2, tones: DUO, style: 'solid', solid: rc(x - .55, 12.95, x + .55, 15.05, .25) }
        ]
      });
    }
    add('scart', 'scart, euroconnector, av, video, audio, tv, port, connector, legacy',
      ...framed(outer, bars));
  }
}
