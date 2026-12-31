/* Media and weather/time batch. */
{
  const DUO = ['duotone', 'tritone'];
  const R = (s, v) => s ? 0 : v;
  const rect = (x, y, X, Y, r = 0) => s => box(x, y, X, Y, R(s, r));
  const poly = (pts, r = 0) => s => P(pts, R(s, r));
  const open = (pts, r = 0) => s => P(pts, R(s, r), false);
  /* a thick segment as a fillable shape, square-cut */
  const bar = (x1, y1, x2, y2, w) => {
    const len = Math.hypot(x2 - x1, y2 - y1), nx = -(y2 - y1) / len * w / 2, ny = (x2 - x1) / len * w / 2;
    return P([[n(x1 + nx), n(y1 + ny)], [n(x2 + nx), n(y2 + ny)], [n(x2 - nx), n(y2 - ny)], [n(x1 - nx), n(y1 - ny)]]);
  };
  const drawIn = (a, b) => [[0, {}], [Math.max(10, Math.min(30, a - 10)), { o: 0 }], [Math.max(a, 20), { o: 0, d: 0 }], [a + 30, { o: 1, d: .12 }, 'out'], [b, {}], [500, {}]];
  const during = (a, b) => [[0, { o: 0 }], [a, { o: 0 }], [a + 2, {}], [b, {}], [b + 2, { o: 0 }], [500, { o: 0 }]];
  const away = (a, b) => [[0, {}], [a, {}], [a + 2, { o: 0 }], [b, { o: 0 }], [b + 2, {}], [500, {}]];
  /* a stroke that is the same in line styles and solid */
  const stroke = (d, more = {}) => ({ line: d, solid: d, width: 2.25, ...more });
  const shape = (d, more = {}) => ({ line: d, body: d, solid: d, ...more });

  /* a convex polygon moved in by the stroke's inner half */
  const inset = (pts, r = 0) => (s, b) => {
    const d = b ? 1.25 : .75, area = pts.reduce((a, p, i) => { const q = pts[(i + 1) % pts.length]; return a + p[0] * q[1] - q[0] * p[1]; }, 0), side = area > 0 ? 1 : -1;
    const edges = pts.map((p, i) => { const q = pts[(i + 1) % pts.length], dx = q[0] - p[0], dy = q[1] - p[1], len = Math.hypot(dx, dy); return [p[0] - side * d * dy / len, p[1] + side * d * dx / len, dx, dy]; });
    return P(edges.map(([x, y, dx, dy], i) => { const [X, Y, u, v] = edges[(i + edges.length - 1) % edges.length], t = ((X - x) * v - (Y - y) * u) / (dx * v - dy * u); return [n(x + t * dx), n(y + t * dy)]; }), R(s, r));
  };
  const quad = (x, y, X, Y) => [[x, y], [X, y], [X, Y], [x, Y]];

  /* aperture */
  {
    const face = C(12, 12, 9.25), at = v => n(12 + (v - 12) * .925);
    const blades = [[14.31, 8, 20.05, 17.94], [9.69, 8, 21.17, 8], [7.38, 12, 13.12, 2.06], [9.69, 16, 3.95, 6.06], [14.31, 16, 2.83, 16], [16.62, 12, 10.88, 21.94]].map(b => b.map(at));
    const hex = poly(blades.map(b => [b[0], b[1]]), .75);
    const cut = ([x, y, X, Y]) => { const len = Math.hypot(X - x, Y - y), p = t => [x + (X - x) * t / len, y + (Y - y) * t / len]; return bar(...p(5.15), ...p(len - 1), 1.5); };
    icon({
      name: 'aperture', does: 'The blades turn inward until the opening is small, then open', src: 'Lucide aperture, redrawn',
      keys: 'camera, lens, photo, shutter, focus, exposure, iris, photography',
      parts: [
        { line: face, body: face, solid: face, cuts: [{ d: hex, move: 'hole' }, ...blades.map((b, i) => ({ d: cut(b), move: 'b', pivot: [b[2], b[3]] }))] },
        ...blades.map((b, i) => ({ tone: i % 2 ? 3 : 2, style: 'line', move: 'b', pivot: [b[2], b[3]], line: L([b[0], b[1]], [b[2], b[3]]) })),
        { tone: 2, tones: DUO, style: 'solid', move: 'hole', solid: hex }
      ],
      moves: {
        b: [[0, {}, 'io'], [200, { r: -15 }], [290, { r: -15 }, 'io'], [470, {}], [500, {}]],
        hole: [[0, {}, 'io'], [200, { s: .4, r: -30 }], [290, { s: .4, r: -30 }, 'io'], [470, {}], [500, {}]]
      }
    });
  }

  /* gallery */
  {
    const front = rect(6.5, 2.5, 21.5, 17.5, 2.5), back = open([[2.5, 6.5], [2.5, 21.5], [17.5, 21.5]], 2.5);
    const sun = C(11.25, 7, 1.75), ridge = open([[9.5, 16], [16, 10], [21.5, 14.5]], 1.5);
    const hill = poly([[9, 15.75], [16, 9.5], [21.5, 14], [21.5, 15.75]], .5);
    icon({
      name: 'gallery', does: 'The front picture slides off and tucks in behind the stack', src: 'Lucide images, redrawn',
      keys: 'photos, pictures, album, images, library, collection, media, stack',
      parts: [
        { tone: 3, ...stroke(back) },
        { move: 'front', pivot: [14, 10], parts: [
          { line: front, body: front, solid: front, cuts: [{ d: sun }, { d: hill }] },
          { tone: 2, style: 'line', line: ridge },
          { tone: 2, style: 'line', fill: sun },
          { tone: 2, tones: DUO, style: 'solid', solid: hill },
          { tone: 3, tones: DUO, style: 'solid', solid: sun }
        ] }
      ],
      moves: { front: [[0, {}, 'io'], [180, { x: -4, y: 4 }], [240, { x: -4, y: 4, o: 0 }], [242, { s: .6, o: 0 }, 'out'], [400, { s: 1.03 }, 'io'], [470, {}], [500, {}]] }
    });
  }

  /* image-play: the hills are periodic, so scrolling is a flip book */
  {
    const frame = rect(2.5, 3.5, 21.5, 20.5, 3), STEP = 9.5;
    const y = (x, o) => { const f = (((x + o) / STEP) % 1 + 1) % 1; return n(18 - 8 * (f < .5 ? f : 1 - f)); };
    const pts = o => {
      const xs = [2.5, 21.5];
      for (let k = 0; k < 8; k++) { const x = k * STEP / 2 - o; if (x > 2.6 && x < 21.4) xs.push(n(x)); }
      return xs.sort((a, b) => a - b).map(x => [x, y(x, o)]);
    };
    const band = o => P([...pts(o), ...pts(o).reverse().map(([x, v]) => [x, n(v + 1.75)])]);
    const mark = poly([[9.5, 6], [16, 9.25], [9.5, 12.5]], .75);
    const frames = [1, 2, 3, 4].map(k => ['f' + k, STEP * k / 5, 110 + (k - 1) * 45, 110 + k * 45]).concat([1, 2, 3].map(k => ['g' + k, STEP * k / 5, 290 + k * 45, 335 + k * 45]));
    icon({
      name: 'image-play', does: 'The play mark presses and the hills in the picture start to scroll', src: 'Lucide image-play, redrawn',
      keys: 'video, slideshow, live photo, animation, gif, media, preview, motion',
      parts: [
        { line: frame, body: frame },
        { solid: frame, cuts: [{ d: band(0), move: 'rest' }, { d: mark, move: 'press', pivot: [12, 9.25] }, ...frames.map(([m, o]) => ({ extra: true, move: m, d: band(o) }))] },
        { tone: 2, style: 'line', move: 'rest', line: L(...pts(0)) },
        ...frames.map(([m, o]) => ({ extra: true, tone: 2, style: 'line', move: m, line: L(...pts(o)) })),
        { tone: 2, tones: DUO, style: 'solid', move: 'rest', solid: band(0) },
        { tone: 3, move: 'press', pivot: [12, 9.25], style: 'line', fill: mark },
        { tone: 3, tones: DUO, move: 'press', pivot: [12, 9.25], style: 'solid', solid: mark }
      ],
      moves: {
        press: [[0, {}, 'in'], [60, { s: .7 }, 'out'], [120, { s: 1.12 }, 'io'], [180, {}], [500, {}]],
        rest: away(110, 470),
        ...Object.fromEntries(frames.map(([m, , a, b]) => [m, during(a, b)]))
      }
    });
  }

  /* video */
  {
    const body = rect(2.5, 5.5, 15.5, 18.5, 2.5), lens = poly([[15.5, 10], [20.5, 7], [20.5, 17], [15.5, 14]], 1);
    const lamp = C(7, 10, 1.75);
    icon({
      name: 'video', does: 'The lens cone pushes out of the body and the record light blinks', src: 'Lucide video, redrawn',
      keys: 'camera, film, movie, record, call, footage, clip, camcorder',
      parts: [
        { line: body, body, solid: body, cuts: [{ d: lamp, move: 'lamp', pivot: [7, 10] }] },
        { tone: 2, move: 'lens', pivot: [15.5, 12], line: lens, solid: lens, body: inset([[15.5, 10], [20.5, 7], [20.5, 17], [15.5, 14]]) },
        { tone: 3, style: 'line', move: 'lamp', pivot: [7, 10], fill: lamp },
        { tone: 3, tones: DUO, style: 'solid', move: 'lamp', pivot: [7, 10], solid: lamp }
      ],
      moves: {
        lens: [[0, {}, 'out'], [130, { sx: 1.25, sy: 1.1 }], [260, { sx: 1.25, sy: 1.1 }, 'io'], [400, { sx: .95 }, 'io'], [470, {}], [500, {}]],
        lamp: [[0, {}], [150, {}], [152, { o: 0 }], [220, { o: 0 }], [222, { s: 1.3 }], [290, {}], [292, { o: 0 }], [360, { o: 0 }], [362, { s: 1.3 }], [450, {}], [500, {}]]
      }
    });
  }

  /* film */
  {
    const face = rect(3, 3, 21, 21, 2.5), rows = [7.5, 12, 16.5];
    const hole = (x, y) => box(x, y - 1, x + 1.75, y + 1);
    const lanes = box(7, 4.5, 8.5, 19.5) + box(15.5, 4.5, 17, 19.5);
    const mid = box(8.5, 11.25, 15.5, 12.75), ticks = y => L([3, y], [7.5, y]) + L([16.5, y], [21, y]);
    icon({
      name: 'film', does: 'The sprocket holes run down both edges as the strip moves on one frame', src: 'Lucide film, redrawn',
      keys: 'movie, cinema, reel, footage, video, strip, frames, negative',
      parts: [
        { line: face, body: face },
        { tone: 2, line: L([7.5, 3], [7.5, 21]) + L([16.5, 3], [16.5, 21]) },
        { tone: 3, move: 'run', line: rows.filter(y => y !== 12).map(ticks).join('') + L([3, 12], [7.5, 12]) + L([16.5, 12], [21, 12]) },
        { extra: true, tone: 3, move: 'runx', line: ticks(3) },
        { move: 'frame', line: L([7.5, 12], [16.5, 12]) },
        { extra: true, move: 'framex', line: L([7.5, 3], [16.5, 3]) },
        { solid: face, cuts: [{ d: lanes }, { d: rows.map(y => hole(4, y) + hole(18.25, y)).join(''), move: 'run' }, { extra: true, move: 'runx', d: hole(4, 3) + hole(18.25, 3) },
          { d: mid, move: 'frame' }, { extra: true, move: 'framex', d: box(8.5, 2.25, 15.5, 3.75) }] },
        { tone: 2, tones: DUO, style: 'solid', solid: lanes },
        { tone: 3, tones: DUO, style: 'solid', move: 'run', solid: rows.map(y => hole(4, y) + hole(18.25, y)).join('') }
      ],
      moves: {
        run: [[0, {}], [220, { y: 4.5 }], [222, {}], [450, { y: 4.5 }], [452, {}], [500, {}]],
        frame: [[0, {}], [450, { y: 9 }], [452, {}], [500, {}]],
        runx: [[0, { o: 0 }], [10, {}], [220, { y: 4.5 }], [222, {}], [450, { y: 4.5 }], [452, { o: 0 }], [500, { o: 0 }]],
        framex: [[0, { o: 0 }], [2, {}], [450, { y: 9 }], [452, { o: 0 }], [500, { o: 0 }]]
      }
    });
  }

  /* clapperboard: the arm is drawn closed, then turned open about its hinge */
  {
    const a = -6 * Math.PI / 180, turn = ([x, y]) => [n(3 + (x - 3) * Math.cos(a) - (y - 11) * Math.sin(a)), n(11 + (x - 3) * Math.sin(a) + (y - 11) * Math.cos(a))];
    const body = rect(3, 11, 21, 21.5, 2.5), low = rect(3, 12.25, 21, 21.5, 2.5);
    const arm = poly([[3, 6.5], [21, 6.5], [21, 11], [3, 11]].map(turn), 1);
    const xs = [6, 12.5];
    const cut = x => P([[x, 6.5], [x + 2.5, 6.5], [x + 5, 11], [x + 2.5, 11]].map(turn));
    icon({
      name: 'clapperboard', does: 'The striped arm swings up and claps shut', src: 'Lucide clapperboard, redrawn',
      keys: 'movie, scene, take, film, action, cinema, director, slate',
      parts: [
        { line: body, body, solid: low },
        { move: 'arm', pivot: [3, 11], parts: [
          { line: arm, body: arm, solid: arm, cuts: xs.map(x => ({ d: cut(x) })) },
          { tone: 2, style: 'line', line: xs.map(x => L(turn([x + 1, 6.5]), turn([x + 3.5, 11]))).join('') },
          { tone: 2, tones: DUO, style: 'solid', solid: xs.map(cut).join('') }
        ] }
      ],
      moves: { arm: [[0, {}, 'out'], [170, { r: -8 }], [220, { r: -8 }, 'in'], [300, { r: 6 }, 'out'], [350, { r: 2 }, 'in'], [390, { r: 6 }], [430, { r: 6 }, 'io'], [500, {}]] }
    });
  }

  /* repeat */
  {
    const top = open([[3, 11], [3, 6], [20.5, 6]], 4), low = open([[21, 13], [21, 18], [3.5, 18]], 4);
    const h1 = open([[17, 2.5], [20.5, 6], [17, 9.5]]), h2 = open([[7, 14.5], [3.5, 18], [7, 21.5]]);
    const f1 = poly([[16.5, 2], [21.5, 6], [16.5, 10]], .75), f2 = poly([[7.5, 14], [2.5, 18], [7.5, 22]], .75);
    const slide = (from, x) => [[0, {}], [20, { o: 0 }], [from, { o: 0, x }], [from + 10, { x }], [from + 210, {}], [500, {}]];
    icon({
      name: 'repeat', does: 'The top arrow runs right, the lower one left, each handing the loop to the other', src: 'Lucide repeat, redrawn',
      keys: 'loop, again, replay, cycle, recurring, shuffle off, playback, continuous',
      parts: [
        { body: rect(4.25, 7.25, 19.75, 16.75, 2.75) },
        { move: 's1', ...stroke(top) },
        { move: 'h1', style: 'line', line: h1 },
        { move: 'h1', style: 'solid', solid: f1 },
        { tone: 2, move: 's2', ...stroke(low) },
        { tone: 2, move: 'h2', style: 'line', line: h2 },
        { tone: 2, move: 'h2', style: 'solid', solid: f2 }
      ],
      moves: { s1: drawIn(40, 250), h1: slide(40, -13), s2: drawIn(250, 460), h2: slide(250, 13) }
    });
  }

  /* record */
  {
    const face = C(12, 12, 9.25), dot = C(12, 12, 3.75);
    icon({
      name: 'record', does: 'The centre dot goes down like a pressed button and one ring leaves it', src: 'own',
      keys: 'rec, capture, start recording, video, audio, live, red dot, tape',
      parts: [
        { line: face, body: face, solid: face, cuts: [{ d: C(12, 12, 6) }] },
        { tone: 2, move: 'press', fill: dot },
        { extra: true, tone: 3, move: 'ring', line: dot, solid: dot, width: 1.5 }
      ],
      moves: {
        press: [[0, {}, 'in'], [110, { s: .65 }], [170, { s: .65 }, 'out'], [270, { s: 1.15 }, 'io'], [350, {}], [500, {}]],
        ring: [[0, { o: 0 }], [150, { o: 0 }], [170, {}, 'out'], [420, { s: 2.4, o: 0 }], [500, { o: 0 }]]
      }
    });
  }

  /* vinyl */
  {
    const c = [9.75, 13.25], disc = C(c[0], c[1], 7.75), label = C(c[0], c[1], 3);
    const marks = 'M5.25 13.25A4.5 4.5 0 0 1 9.75 8.75M14.25 13.25A4.5 4.5 0 0 1 9.75 17.75';
    const wedge = 'M4.5 13.25A5.25 5.25 0 0 1 9.75 8V9.5A3.75 3.75 0 0 0 6 13.25ZM15 13.25A5.25 5.25 0 0 1 9.75 18.5V17A3.75 3.75 0 0 0 13.5 13.25Z';
    const arm = open([[20.25, 4.5], [20.25, 11.5], [18.25, 15]], 1.5);
    icon({
      name: 'vinyl', does: 'The record turns under a still tone arm and its light marks go round', src: 'own',
      keys: 'record player, turntable, album, lp, music, disc, dj, analog',
      parts: [
        { line: disc, body: disc, solid: disc, cuts: [{ d: C(c[0], c[1], 2.75) }, { d: wedge, move: 'spin', pivot: c }] },
        { tone: 2, style: 'line', line: label },
        { tone: 2, fill: C(c[0], c[1], 1.25) },
        { tone: 3, style: 'line', move: 'spin', pivot: c, line: (s, b) => b ? '' : marks },
        { tone: 2, ...stroke(arm, { width: 2 }) },
        { tone: 2, fill: C(20.25, 4.5, 1.75) }
      ],
      moves: { spin: [[0, {}, 'io'], [470, { r: 360 }], [498, { r: 360 }], [500, {}]] }
    });
  }

  /* equalizer */
  {
    const bars = [[2.5, 10], [7.75, 3], [13, 13], [18.25, 7]];
    const beat = [[.4, 1.2, .6], [.8, .35, .9], [1.5, .5, 1.2], [.5, 1.1, .4]];
    icon({
      name: 'equalizer', does: 'Four bars rise and fall out of step, each from the floor', src: 'own',
      keys: 'audio levels, bars, music, sound, meter, mixer, frequency, playing',
      parts: bars.map(([x, y], i) => ({ tone: [1, 2, 3, 2][i], move: 'b' + i, pivot: [x + 1.625, 21], line: rect(x, y, x + 3.25, 21, 1.25), solid: rect(x, y, x + 3.25, 21, 1.25), body: inset(quad(x, y, x + 3.25, 21)) })),
      moves: Object.fromEntries(beat.map((h, i) => ['b' + i, [[0, {}, 'io'], [100 + i * 15, { sy: h[0] }, 'io'], [220 + i * 15, { sy: h[1] }, 'io'], [340 + i * 15, { sy: h[2] }, 'io'], [480, {}], [500, {}]]]))
    });
  }

  /* waveform */
  {
    const bars = [[3.5, 8.5, 15.5], [7.75, 5.5, 18.5], [12, 3, 21], [16.25, 7.5, 16.5], [20.5, 9.5, 14.5]];
    const env = poly([[3.5, 8.5], [12, 3], [16.25, 7.5], [20.5, 9.5], [20.5, 14.5], [16.25, 16.5], [12, 21], [3.5, 15.5]], 1.5);
    icon({
      name: 'waveform', does: 'The played part fills the bars from left to right', src: 'Lucide audio-lines, redrawn',
      keys: 'audio, sound, voice, playback, progress, recording, track, seek',
      parts: [
        { body: env },
        ...bars.map(([x, y, Y], i) => ({ tone: i < 3 ? 1 : 2, move: 'b' + i, line: L([x, y], [x, Y]), solid: rect(x - 1.5, y - .5, x + 1.5, Y + .5, 1.5) }))
      ],
      moves: Object.fromEntries(bars.map((_, i) => ['b' + i, [[0, {}], [20, { o: .2 }], [50 + i * 75, { o: .2 }, 'out'], [90 + i * 65, { sy: 1.08 }, 'io'], [140 + i * 65, {}], [500, {}]]]))
    });
  }

  /* sound-wave: the swell is a flip book */
  {
    const wave = h => s => {
      const up = i => n(12 - h[i] + (s ? 0 : 2)), dn = i => n(12 + h[i] - (s ? 0 : 2));
      const turn = (x, y, sweep) => `A2 2 0 0 ${sweep} ${x} ${y}`;
      return `M3 12V${up(0)}${turn(7, up(0), 1)}V${dn(1)}${turn(11, dn(1), 0)}V${up(2)}${turn(15, up(2), 1)}V${dn(3)}${turn(19, dn(3), 0)}V12`;
    };
    const rest = [5, 8, 8, 5], frames = rest.map((_, k) => ['f' + k, rest.map((v, i) => i === k ? Math.min(v + 2.5, 10) : Math.max(v - 1.5, 3)), 50 + k * 95, 145 + k * 95]);
    icon({
      name: 'sound-wave', does: 'A swell travels along the line from left to right', src: 'Lucide audio-waveform, redrawn',
      keys: 'audio, signal, frequency, voice, oscillation, pulse, noise, music',
      parts: [
        { body: wave(rest) },
        { move: 'rest', line: wave(rest), solid: wave(rest) },
        ...frames.map(([m, h]) => ({ extra: true, move: m, line: wave(h), solid: wave(h) })),
        { tone: 2, ...stroke(L([1.75, 12], [3, 12]) + L([19, 12], [22.25, 12])) }
      ],
      moves: { rest: away(50, 430), ...Object.fromEntries(frames.map(([m, , a, b]) => [m, during(a, b)])) }
    });
  }

  /* captions */
  {
    const face = rect(2.5, 4.5, 21.5, 19.5, 3);
    const words = [[6, 9, 11.5], [12.5, 18, 11.5], [6, 12.5, 15.5], [16, 18, 15.5]];
    const block = ([x, X, y]) => box(x, y - 1, X, y + 1);
    icon({
      name: 'captions', does: 'Words type in along the two caption lines', src: 'Lucide captions, redrawn',
      keys: 'subtitles, cc, transcript, closed captions, text, video, accessibility, dialogue',
      parts: [
        { line: face, body: face, solid: face, cuts: words.map((w, i) => ({ d: block(w), move: 'c' + i, pivot: [w[0], w[2]] })) },
        ...words.map(([x, X, y], i) => ({ tone: i % 2 ? 3 : 2, style: 'line', move: 'w' + i, line: L([x, y], [X, y]) })),
        ...words.map((w, i) => ({ tone: i % 2 ? 3 : 2, tones: DUO, style: 'solid', move: 'c' + i, pivot: [w[0], w[2]], solid: block(w) }))
      ],
      moves: Object.fromEntries(words.flatMap((_, i) => [
        ['w' + i, drawIn(50 + i * 95, 150 + i * 95)],
        ['c' + i, [[0, {}], [20, { o: 0 }], [50 + i * 95, { o: 0, sx: 0 }], [52 + i * 95, { sx: 0 }], [150 + i * 95, {}], [500, {}]]]
      ]))
    });
  }

  /* fast-forward, rewind */
  {
    const lp = [[2.5, 5.5], [10.5, 12], [2.5, 18.5]], left = poly(lp, 1.5), right = poly([[11.5, 5.5], [19.5, 12], [11.5, 18.5]], 1.5);
    icon({
      name: 'fast-forward', does: 'The rear triangle pushes the front one on and both snap back', src: 'Lucide fast-forward, redrawn',
      keys: 'speed up, skip ahead, forward, media, playback, scrub, advance, quick',
      parts: [
        { move: 'front', ...shape(right) },
        { tone: 2, move: 'rear', line: left, solid: left, body: inset(lp) }
      ],
      moves: {
        rear: [[0, {}, 'in'], [110, { x: 1 }], [260, { x: 2.5 }], [300, { x: 2.5 }, 'in'], [380, { x: -.8 }, 'io'], [450, {}], [500, {}]],
        front: [[0, {}], [110, {}, 'out'], [260, { x: 1.5 }], [300, { x: 1.5 }, 'in'], [380, { x: -.5 }, 'io'], [450, {}], [500, {}]]
      }
    });
    const rp = [[20.5, 5.5], [12.5, 12], [20.5, 18.5]], l = poly([[11.5, 5.5], [3.5, 12], [11.5, 18.5]], 1.5), r = poly(rp, 1.5);
    icon({
      name: 'rewind', does: 'The rear triangle pulls the front one back and both snap forward', src: 'own',
      keys: 'back, reverse, replay, media, playback, scrub, previous, wind back',
      parts: [
        { move: 'front', ...shape(l) },
        { tone: 2, move: 'rear', line: r, solid: r, body: inset(rp) }
      ],
      moves: {
        rear: [[0, {}, 'io'], [150, { x: 1.5 }, 'io'], [260, { x: 1.25 }], [320, { x: 1.25 }, 'in'], [400, { x: -1.5 }, 'io'], [470, {}], [500, {}]],
        front: [[0, {}], [130, {}, 'io'], [260, { x: 1.5 }], [320, { x: 1.5 }, 'in'], [400, { x: -1 }, 'io'], [470, {}], [500, {}]]
      }
    });
  }

  /* headphones-reel */
  {
    const c = [12, 14.5], reel = C(12, 14.5, 4), band = 'M4 15V11A8 8 0 0 1 20 11V15';
    const holes = [-90, 30, 150].map(d => C(n(12 + 2.1 * Math.cos(d * Math.PI / 180)), n(14.5 + 2.1 * Math.sin(d * Math.PI / 180)), .9)).join('');
    icon({
      name: 'headphones-reel', does: 'The film reel between the ear cups turns', src: 'own',
      keys: 'movie audio, soundtrack, film, cinema, listen, dubbing, media, commentary',
      parts: [
        { tone: 3, ...stroke(band) },
        shape(rect(2.5, 13, 6.5, 20.5, 1.75)),
        shape(rect(17.5, 13, 21.5, 20.5, 1.75)),
        { tone: 2, line: reel, body: (s, b) => C(12, 14.5, b ? 2.75 : 3.25), solid: reel, cuts: [{ d: holes, move: 'turn', pivot: c }] },
        { tone: 3, style: 'line', move: 'turn', pivot: c, fill: holes },
        { tone: 3, tones: DUO, style: 'solid', move: 'turn', pivot: c, solid: holes }
      ],
      moves: { turn: [[0, {}, 'io'], [460, { r: 360 }], [498, { r: 360 }], [500, {}]] }
    });
  }

  /* the one cloud; dy lifts it to make room below */
  const cloud = dy => s => {
    const y = v => n(v + dy);
    return (s ? `M2.5 ${y(19)}V${y(14.5)}A4.5 4.5 0 0 1 6.5 ${y(10)}` : `M7 ${y(19)}A4.5 4.5 0 0 1 6.5 ${y(10)}`) +
      `A6 6 0 0 1 18 ${y(11.5)}` + (s ? `A3.8 3.8 0 0 1 21.5 ${y(15.25)}V${y(19)}Z` : `A3.8 3.8 0 0 1 17.5 ${y(19)}Z`);
  };

  /* cloud-music */
  {
    const note = 'M11.25 13.1V8.5L16.25 9.75V11.75L13 10.95V15.25A2.25 2.25 0 1 1 11.25 13.1Z';
    const lines = C(10.5, 15, 1.75) + L([12.25, 15], [12.25, 9]) + L([12.25, 9], [15.75, 10.25]);
    icon({
      name: 'cloud-music', does: 'The note drops out of the cloud and climbs back in', src: 'own',
      keys: 'streaming, online music, song, upload, sync, audio, library, playlist',
      parts: [
        { line: cloud(0), body: cloud(0), solid: cloud(0), cuts: [{ d: note, move: 'drop' }] },
        { tone: 2, style: 'line', move: 'drop', line: lines },
        { tone: 2, tones: DUO, style: 'solid', move: 'drop', solid: note },
        { extra: true, tone: 2, tones: ['normal'], style: 'solid', move: 'out', solid: note }
      ],
      moves: {
        drop: [[0, {}, 'in'], [180, { y: 4.5 }], [260, { y: 4.5 }, 'io'], [420, { y: -1 }, 'io'], [480, {}], [500, {}]],
        out: [[0, { o: 0 }], [10, {}, 'in'], [180, { y: 4.5 }], [260, { y: 4.5 }, 'io'], [420, { y: -1, o: 0 }], [500, { o: 0 }]]
      }
    });
  }

  /* music-download */
  {
    const head = C(9.5, 15.5, 6.25), stem = open([[15.75, 15.5], [15.75, 3.5], [20.5, 6]], 1);
    const arrow = poly([[8.6, 12], [10.4, 12], [10.4, 15.25], [12.75, 15.25], [9.5, 19], [6.25, 15.25], [8.6, 15.25]], .4);
    const down = L([9.5, 12.5], [9.5, 18.25]) + L([7, 15.75], [9.5, 18.25], [12, 15.75]);
    icon({
      name: 'music-download', does: 'The arrow drops down through the round head of the note', src: 'own',
      keys: 'save song, offline, audio, get track, mp3, download, tune, media',
      parts: [
        { line: head, body: head, solid: head, cuts: [{ d: arrow, move: 'drop' }] },
        { tone: 3, ...stroke(stem) },
        { tone: 2, style: 'line', move: 'drop', line: down },
        { tone: 2, tones: DUO, style: 'solid', move: 'drop', solid: arrow }
      ],
      moves: { drop: [[0, {}, 'in'], [180, { y: 3, o: 0 }], [182, { y: -6, o: 0 }], [230, { y: -6, o: 0 }, 'out'], [400, { y: .7 }, 'io'], [470, {}], [500, {}]] }
    });
  }

  /* sunrise: the sun comes over the horizon as a flip book of circle segments */
  {
    const seg = (k, base) => { const dx = n(Math.sqrt(30.25 - k * k)), r = 5.5; return `M${n(12 - dx)} ${base}A${r} ${r} 0 0 1 ${n(12 + dx)} ${base}Z`; };
    const frames = [['f0', 4.5, 20, 90], ['f1', 3.25, 90, 160], ['f2', 1.75, 160, 230]];
    const rays = [L([12, 4.5], [12, 7.5]), L([4.5, 8.5], [6.25, 10.25]), L([19.5, 8.5], [17.75, 10.25])];
    icon({
      name: 'sunrise', does: 'The sun climbs over the horizon line and its rays open', src: 'own',
      keys: 'morning, dawn, sunset, daybreak, weather, good morning, horizon, day',
      parts: [
        { move: 'rest', body: seg(0, 18.5) },
        { move: 'rest', line: seg(0, 18.5), solid: seg(0, 16) },
        ...frames.map(([m, k]) => ({ extra: true, move: m, line: seg(k, 18.5), solid: seg(k, 16) })),
        { tone: 2, ...stroke(L([2, 18.5], [22, 18.5]), { width: 2 }) },
        { tone: 3, ...stroke(L([7, 22], [17, 22]), { width: 2 }) },
        ...rays.map((d, i) => ({ tone: i ? 3 : 2, move: 'r' + i, ...stroke(d, { width: 2 }) }))
      ],
      moves: {
        rest: away(10, 230),
        ...Object.fromEntries(frames.map(([m, , a, b]) => [m, during(a, b)])),
        r0: drawIn(250, 370), r1: drawIn(320, 440), r2: drawIn(330, 450)
      }
    });
  }

  /* cloud: each puff swells in turn, as a flip book */
  {
    const swell = k => s => {
      const big = (i, r, b) => k === i ? `${b} 0 1 1` : `${r} 0 0 1`;
      return (s ? 'M2.5 19V14.5' : 'M7 19') + `A${big(0, '4.5 4.5', '4.6 4.6')} 6.5 10A${big(1, '6 6', '5.82 5.82')} 18 11.5` +
        (s ? `A${big(2, '3.8 3.8', '3.77 3.77')} 21.5 15.25V19Z` : `A${big(2, '3.8 3.8', '3.77 3.77')} 17.5 19Z`);
    };
    const frames = [['g0', 0, 40, 180], ['g1', 1, 180, 320], ['g2', 2, 320, 450]];
    icon({
      name: 'cloud', does: 'The puffs of the cloud swell one after the other as it gathers', src: 'own',
      keys: 'weather, cloudy, overcast, sky, storage, online, sync, server',
      parts: [
        { body: cloud(0) },
        { move: 'rest', line: cloud(0), solid: cloud(0) },
        ...frames.map(([m, k]) => ({ extra: true, move: m, line: swell(k), solid: swell(k) }))
      ],
      moves: { rest: away(40, 450), ...Object.fromEntries(frames.map(([m, , a, b]) => [m, during(a, b)])) }
    });
  }

  /* rain */
  {
    const drop = (x, i) => L([x, 18.5], [x - 1, 21.5]);
    const fall = a => [[0, {}], [a + 1, {}, 'in'], [a + 110, { x: -.3, y: .75, o: 0 }], [a + 112, { x: .8, y: -2.5, o: 0 }, 'out'], [a + 220, {}], [500, {}]];
    icon({
      name: 'rain', does: 'Drops fall from the cloud in turn', src: 'own',
      keys: 'weather, rainy, shower, drizzle, wet, forecast, precipitation, umbrella',
      parts: [
        shape(cloud(-3)),
        ...[8.5, 12.75, 17].map((x, i) => ({ tone: i === 1 ? 3 : 2, move: 'd' + i, ...stroke(drop(x)) }))
      ],
      moves: { d0: fall(0), d1: fall(110), d2: fall(220) }
    });
  }

  /* snow */
  {
    const flake = (x, y) => s => s ? P([[x, y - 1.75], [x + 1.75, y], [x, y + 1.75], [x - 1.75, y]]) : C(x, y, 1.4);
    const drift = (a, w) => [[0, {}], [a + 1, {}, 'in'], [a + 90, { x: w, y: .75, o: 0 }], [a + 92, { x: -w, y: -3, o: 0 }], [a + 160, { x: w, y: -1.5 }, 'io'], [a + 230, { x: -w * .5, y: -.5 }, 'io'], [a + 280, {}], [500, {}]];
    icon({
      name: 'snow', does: 'Flakes drift down from side to side under the cloud', src: 'own',
      keys: 'weather, snowy, winter, cold, snowfall, flakes, freezing, forecast',
      parts: [
        shape(cloud(-3)),
        ...[[7.5, 18.75], [12, 20.25], [16.5, 18.75]].map(([x, y], i) => ({ tone: i === 1 ? 3 : 2, move: 'f' + i, fill: flake(x, y) }))
      ],
      moves: { f0: drift(0, 1.25), f1: drift(120, -1.25), f2: drift(60, 1) }
    });
  }

  /* storm */
  {
    const line = s => s ? 'M8 16H2.5V11.5A4.5 4.5 0 0 1 6.5 7A6 6 0 0 1 18 8.5A3.8 3.8 0 0 1 21.5 12.25V16H17' : 'M8 16H7A4.5 4.5 0 0 1 6.5 7A6 6 0 0 1 18 8.5A3.8 3.8 0 0 1 17.5 16H17';
    const notch = P([[11.5, 9.5], [15.5, 9.5], [15, 12.75], [17.75, 12.75], [15.25, 16], [7.5, 16]]);
    const bolt = poly([[12.5, 11], [8.5, 16.75], [11.5, 16.75], [10.5, 21], [15.75, 15], [12.75, 15], [14, 11]], .5);
    icon({
      name: 'storm', does: 'The bolt strikes down out of the cloud and flashes twice', src: 'own',
      keys: 'thunder, lightning, weather, thunderstorm, bolt, severe, forecast, power',
      parts: [
        { line, body: cloud(-3), solid: cloud(-3), cuts: [{ d: notch }] },
        { solidTone: 2, move: 'strike', ...shape(bolt) }
      ],
      moves: { strike: [[0, {}], [20, { o: 0 }], [60, { o: 0, y: -5, s: .7 }, 'in'], [150, { y: .5 }, 'out'], [190, {}], [230, {}], [232, { o: 0 }], [270, { o: 0 }], [272, { s: 1.15 }], [320, {}], [322, { o: 0 }], [360, { o: 0 }], [362, { s: 1.15 }], [440, {}], [500, {}]] }
    });
  }

  /* alarm */
  {
    const face = C(12, 13.5, 7.25), legs = L([7, 18.75], [5, 21.25]) + L([17, 18.75], [19, 21.25]);
    const bell = x => s => s ? `M${x(2.25)} 8.5L${x(2.25)} 3L${x(8.5)} 3Z` : `M${x(2.5)} 8A5.5 5.5 0 0 1 ${x(8)} 2.5Z`;
    const bl = bell(v => v), br = s => s ? 'M21.75 8.5L21.75 3L15.5 3Z' : 'M21.5 8A5.5 5.5 0 0 0 16 2.5Z';
    const hands = open([[12, 9.5], [12, 13.5], [15, 15.25]]);
    const cut = P([[11, 9], [13, 9], [13, 12.9], [15.9, 14.6], [14.9, 16.3], [11, 14.1]]);
    const jump = x => [[0, {}], [60, {}], [90, { x, sy: 1.6 }], [150, {}], [240, {}], [270, { x, sy: 1.6 }], [330, {}], [500, {}]];
    const ring = a => [[0, {}], [a, {}], [a + 30, { r: -12 }], [a + 60, { r: 10 }], [a + 90, { r: -5 }], [a + 120, {}], [500, {}]];
    icon({
      name: 'alarm', does: 'The hammer strikes the two bells in turn and the ring marks jump', src: 'own',
      keys: 'clock, wake up, reminder, alert, ring, morning, snooze, time',
      parts: [
        { line: face, body: face, solid: face, cuts: [{ d: cut }] },
        { tone: 2, style: 'line', line: hands },
        { tone: 2, tones: DUO, style: 'solid', solid: cut },
        { tone: 3, ...stroke(legs, { width: 2 }) },
        { solidTone: 2, move: 'lb', pivot: [6, 6], ...shape(bl) },
        { solidTone: 2, move: 'rb', pivot: [18, 6], ...shape(br) },
        { move: 'hammer', pivot: [12, 6], ...stroke(L([12, 6], [12, 3.5]), { width: 1.75 }) },
        { move: 'hammer', pivot: [12, 6], fill: C(12, 3.25, 1.25) },
        { tone: 3, move: 'ml', ...stroke(L([2.5, 12], [2.5, 15]), { width: 1.5 }) },
        { tone: 3, move: 'mr', ...stroke(L([21.5, 12], [21.5, 15]), { width: 1.5 }) }
      ],
      moves: {
        hammer: [[0, {}], [70, { r: -42 }], [160, { r: 20 }], [250, { r: 42 }], [340, { r: -42 }], [430, { r: 15 }], [470, {}], [500, {}]],
        lb: ring(70), rb: ring(250), ml: jump(-.75), mr: jump(.75)
      }
    });
  }

  /* timer */
  {
    const face = C(12, 14, 8), c = [12, 14];
    const hand = L([12, 14], [15, 11]);
    icon({
      name: 'timer', does: 'The top button is pressed and the hand sweeps once round the dial', src: 'Lucide timer, redrawn',
      keys: 'stopwatch, time, lap, race, speed, duration, chronometer, measure',
      parts: [
        { line: face, body: face, solid: face, cuts: [{ d: bar(12, 14, 15.5, 10.5, 2), move: 'sweep', pivot: c }] },
        { tone: 2, style: 'line', move: 'sweep', pivot: c, line: hand },
        { tone: 2, tones: DUO, style: 'solid', move: 'sweep', pivot: c, solid: bar(12, 14, 15.5, 10.5, 2) },
        { tone: 2, move: 'push', ...stroke(L([9.5, 2.5], [14.5, 2.5])) },
        { tone: 3, move: 'push', ...stroke(L([12, 2.5], [12, 5.5])) }
      ],
      moves: {
        push: [[0, {}, 'in'], [60, { y: 1.75 }], [110, { y: 1.75 }, 'out'], [170, {}], [500, {}]],
        sweep: [[0, {}], [90, {}, 'io'], [460, { r: 360 }], [498, { r: 360 }], [500, {}]]
      }
    });
  }

  /* countdown */
  {
    const ring = 'M12 2.75A9.25 9.25 0 1 1 11.99 2.75', disc = C(12, 12, 6.75);
    const lines = [
      open([[9.75, 8.5], [14.25, 8.5], [14.25, 15.5], [9.75, 15.5]], 1.5),
      open([[9.75, 8.5], [14.25, 8.5], [14.25, 12], [9.75, 12], [9.75, 15.5], [14.25, 15.5]], 1.25),
      s => L([10, 10], [12.25, 8.25], [12.25, 15.5]) + L([10, 15.5], [14.5, 15.5])
    ];
    const mid3 = L([10.75, 12], [14.25, 12]);
    const cuts = [
      [[9, 7.5], [15, 7.5], [15, 16.5], [9, 16.5], [9, 14.5], [13, 14.5], [13, 13], [10, 13], [10, 11], [13, 11], [13, 9.5], [9, 9.5]],
      [[9, 7.5], [15, 7.5], [15, 13], [11, 13], [11, 14.5], [15, 14.5], [15, 16.5], [9, 16.5], [9, 11], [13, 11], [13, 9.5], [9, 9.5]],
      [[9.5, 7.5], [13.25, 7.5], [13.25, 14.5], [15, 14.5], [15, 16.5], [9.5, 16.5], [9.5, 14.5], [11.25, 14.5], [11.25, 9.5], [9.5, 9.5]]
    ].map(p => poly(p, .5));
    const moves = ['three', 'two', 'one'];
    icon({
      name: 'countdown', does: 'The ring drains as the digit steps 3, 2, 1, then both reset', src: 'own',
      keys: 'timer, three two one, seconds, delay, self timer, launch, wait, clock',
      parts: [
        { body: (s, b) => C(12, 12, b ? 8 : 8.5) },
        { tone: 2, move: 'drain', ...stroke(ring, { width: 2 }) },
        { solid: disc, cuts: cuts.map((d, i) => ({ d, move: moves[i], extra: i > 0 })) },
        ...lines.map((d, i) => ({ extra: i > 0, tone: 3, style: 'line', move: moves[i], line: d })),
        { tone: 3, style: 'line', move: 'three', line: mid3 },
        { tone: 3, tones: DUO, style: 'solid', move: 'three', solid: cuts[0] }
      ],
      moves: {
        drain: [[0, {}], [420, { d: 0 }], [430, { d: 0 }, 'out'], [495, {}], [500, {}]],
        three: away(140, 420), two: during(140, 280), one: during(280, 420)
      }
    });
  }

  /* pendulum */
  {
    const bob = C(12, 18, 3.5), p = [12, 3];
    icon({
      name: 'pendulum', does: 'The weight swings left and right from its fixed pivot', src: 'own',
      keys: 'swing, clock, metronome, physics, gravity, time, rhythm, oscillate',
      parts: [
        { tone: 3, ...stroke(L([5, 3], [19, 3])) },
        { tone: 2, move: 'swing', pivot: p, ...stroke(L([12, 3], [12, 14.5]), { width: 2 }) },
        { move: 'swing', pivot: p, ...shape(bob) }
      ],
      moves: { swing: [[0, {}, 'out'], [70, { r: 22 }, 'io'], [200, { r: -22 }, 'io'], [320, { r: 18 }, 'io'], [420, { r: -8 }, 'io'], [500, {}]] }
    });
  }

  /* history */
  {
    const ring = 'M4.5 12A7.5 7.5 0 1 0 12 4.5A7.5 7.5 0 0 0 6.7 6.7';
    const head = open([[6.5, 3.75], [6.7, 6.7], [9.65, 6.5]], .75), disc = C(12, 12, 5);
    const min = L([12, 12], [12, 7.5]), hr = L([12, 12], [15, 13.6]);
    icon({
      name: 'history', does: 'The hands run backward while the arrow winds back round the dial', src: 'Lucide history, redrawn',
      keys: 'recent, past, log, undo, revisions, time, activity, restore',
      parts: [
        { body: C(12, 12, 7.5) },
        { move: 'wind', ...stroke(ring) },
        { move: 'wind', ...stroke(head) },
        { solid: disc, cuts: [{ d: bar(12, 12.75, 12, 7.5, 1.75), move: 'min' }, { d: bar(13.4, 12.75, 15, 13.6, 1.75), move: 'hr' }] },
        { tone: 2, style: 'line', move: 'min', line: min },
        { tone: 3, style: 'line', move: 'hr', line: hr },
        { tone: 2, tones: DUO, style: 'solid', move: 'min', solid: bar(12, 12.75, 12, 7.5, 1.75) },
        { tone: 3, tones: DUO, style: 'solid', move: 'hr', solid: bar(13.4, 12.75, 15, 13.6, 1.75) }
      ],
      moves: {
        wind: [[0, {}, 'io'], [440, { r: -360 }], [498, { r: -360 }], [500, {}]],
        min: [[0, {}, 'io'], [420, { r: -720 }], [498, { r: -720 }], [500, {}]],
        hr: [[0, {}, 'io'], [470, { r: -360 }], [498, { r: -360 }], [500, {}]]
      }
    });
  }

  /* calendar family: the body of calendar-check */
  const cal = rect(3, 4.5, 21, 21.5, 3), page = rect(3, 10, 21, 21.5, 2);
  const header = box(3, 8.25, 21, 9.75), hooks = L([8, 2], [8, 6.5]) + L([16, 2], [16, 6.5]);
  const top = [{ line: cal, body: cal }, { line: L([3, 10], [21, 10]) }];

  /* calendar */
  {
    const mark = rect(13, 14, 17, 18, 1);
    icon({
      name: 'calendar', does: 'The top page tears up and over, showing the next date', src: 'own',
      keys: 'date, day, schedule, month, event, planner, agenda, appointment',
      parts: [
        ...top,
        { solid: cal, cuts: [{ d: header }, { d: mark, move: 'next', pivot: [15, 16] }] },
        { tone: 2, ...stroke(hooks, { width: 2 }) },
        { tone: 2, style: 'line', move: 'next', pivot: [15, 16], line: mark, body: inset(quad(13, 14, 17, 18)) },
        { tone: 2, tones: DUO, style: 'solid', move: 'next', pivot: [15, 16], solid: mark },
        { extra: true, tone: 3, move: 'tear', pivot: [21, 10], line: s => page(s) + box(7, 14, 11, 18, R(s, 1)) }
      ],
      moves: {
        tear: [[0, { o: 0 }], [30, {}, 'in'], [150, { r: 14, y: -2 }, 'out'], [320, { r: 40, y: -10, x: -3, o: 0 }], [500, { o: 0 }]],
        next: [[0, {}], [30, { o: 0 }], [220, { o: 0, s: .4 }, 'out'], [360, { s: 1.25 }, 'io'], [440, {}], [500, {}]]
      }
    });
  }

  /* calendar-arrow-down */
  {
    const arrow = poly([[15.6, 12], [17.4, 12], [17.4, 15.75], [19.5, 15.75], [16.5, 19.75], [13.5, 15.75], [15.6, 15.75]], .4);
    const down = L([16.5, 12.5], [16.5, 19]) + L([14.25, 16.75], [16.5, 19], [18.75, 16.75]);
    const dots = [[7, 13.5], [11, 13.5], [7, 17.75]];
    const dot = ([x, y]) => s => s ? box(x - 1.25, y - 1.25, x + 1.25, y + 1.25) : C(x, y, 1.35);
    icon({
      name: 'calendar-arrow-down', does: 'The arrow runs down beside the page and the date marks light from first to last', src: 'Lucide calendar-arrow-down, redrawn',
      keys: 'sort by date, export event, download schedule, import, date order, agenda, newest, planner',
      parts: [
        ...top,
        { solid: cal, cuts: [{ d: header }, { d: arrow, move: 'run' }, ...dots.map((p, i) => ({ d: dot(p), move: 'm' + i, pivot: p }))] },
        { tone: 2, ...stroke(hooks, { width: 2 }) },
        { tone: 2, style: 'line', move: 'run', line: down },
        { tone: 2, tones: DUO, style: 'solid', move: 'run', solid: arrow },
        ...dots.map((p, i) => ({ tone: 3, style: 'line', move: 'm' + i, pivot: p, fill: dot(p) })),
        ...dots.map((p, i) => ({ tone: 3, tones: DUO, style: 'solid', move: 'm' + i, pivot: p, solid: dot(p) }))
      ],
      moves: {
        run: [[0, {}, 'in'], [150, { y: 2.5, o: 0 }], [152, { y: -7, o: 0 }], [190, { y: -6, o: 0 }, 'out'], [340, { y: .6 }, 'io'], [420, {}], [500, {}]],
        ...Object.fromEntries(dots.map((_, i) => ['m' + i, [[0, {}], [30, { o: 0 }], [140 + i * 90, { o: 0, s: .5 }, 'out'], [200 + i * 90, { s: 1.35 }, 'io'], [260 + i * 90, {}], [500, {}]]]))
      }
    });
  }
}
