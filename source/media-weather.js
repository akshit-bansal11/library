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

  /* moves are written over 0 to 500 ms and stretched to the icon's own length */
  const ACTS = {
    aperture: 800, gallery: 800, 'image-play': 900, video: 800, film: 800, clapperboard: 700, repeat: 800, record: 700, vinyl: 1100, equalizer: 900,
    waveform: 800, 'sound-wave': 900, captions: 900, 'fast-forward': 700, rewind: 700, 'headphones-reel': 1100, 'cloud-music': 900, 'music-download': 700,
    sunrise: 1100, cloud: 1100, rain: 900, snow: 1400, storm: 800, alarm: 1000, timer: 1000, countdown: 1400, pendulum: 1300, history: 1000, calendar: 900, 'calendar-arrow-down': 900
  };
  const add = def => {
    const act = ACTS[def.name], moves = Object.fromEntries(Object.entries(def.moves).map(([m, keys]) => [m, keys.map(([t, ...rest]) => [Math.round(t * act / 500), ...rest])]));
    icon({ ...def, act, moves });
  };
  /* a press like a button's, then a shove of x, starting at `at` */
  const shove = (at, x) => [[0, {}, 'io'], [70, { s: .86 }, 'io'], [130, {}], [at, {}, 'io'], [at + 110, { x }, 'io'], [at + 200, { x: -x * .2 }, 'io'], [at + 270, {}], [500, {}]];

  /* aperture */
  {
    const face = C(12, 12, 9.25), at = v => n(12 + (v - 12) * .925);
    const blades = [[14.31, 8, 20.05, 17.94], [9.69, 8, 21.17, 8], [7.38, 12, 13.12, 2.06], [9.69, 16, 3.95, 6.06], [14.31, 16, 2.83, 16], [16.62, 12, 10.88, 21.94]].map(b => b.map(at));
    const hex = poly(blades.map(b => [b[0], b[1]]), .75);
    const cut = ([x, y, X, Y]) => { const len = Math.hypot(X - x, Y - y), p = t => [x + (X - x) * t / len, y + (Y - y) * t / len]; return bar(...p(5.15), ...p(len - 1), 1.5); };
    add({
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
    add({
      name: 'gallery', does: 'The front picture slides back onto the stack and springs out again', src: 'Lucide images, redrawn',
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
      moves: { front: [[0, {}, 'io'], [60, { x: .5, y: -.5 }, 'io'], [220, { x: -4, y: 4 }], [290, { x: -4, y: 4 }, 'io'], [420, { x: .5, y: -.5 }, 'io'], [480, {}], [500, {}]] }
    });
  }

  /* image-play: the hills are a wave sampled at fixed points, so the line morphs as it scrolls; cuts cannot morph, so solid steps */
  {
    const frame = rect(2.5, 3.5, 21.5, 20.5, 3), STEP = 1.1875;
    const pts = k => Array.from({ length: 17 }, (_, i) => { const f = ((i + k) % 8) / 8; return [n(2.5 + i * STEP), n(18 - 8 * (f < .5 ? f : 1 - f))]; });
    const band = k => P([...pts(k), ...pts(k).reverse().map(([x, v]) => [x, n(v + 1.75)])]);
    const line = k => L(...pts(k));
    const mark = poly([[9.5, 6], [16, 9.25], [9.5, 12.5]], .75);
    const at = k => 60 + k * 52, ks = [1, 2, 3, 4, 5, 6, 7];
    add({
      name: 'image-play', does: 'The play mark presses and the hills in the picture start to scroll', src: 'Lucide image-play, redrawn',
      keys: 'video, slideshow, live photo, animation, gif, media, preview, motion',
      parts: [
        { line: frame, body: frame },
        { solid: frame, cuts: [{ d: band(0), move: 'rest' }, { d: mark, move: 'press', pivot: [12, 9.25] }, ...ks.map(k => ({ extra: true, move: 'f' + k, d: band(k) }))] },
        { tone: 2, style: 'line', move: 'scroll', line: line(0) },
        { tone: 2, tones: DUO, style: 'solid', move: 'rest', solid: band(0) },
        { tone: 3, move: 'press', pivot: [12, 9.25], style: 'line', fill: mark },
        { tone: 3, tones: DUO, move: 'press', pivot: [12, 9.25], style: 'solid', solid: mark }
      ],
      moves: {
        press: [[0, {}, 'io'], [60, { s: .72 }, 'io'], [140, { s: 1.14 }, 'io'], [200, {}], [500, {}]],
        scroll: [[0, {}], [at(0), { m: line(0) }], ...ks.map(k => [at(k), { m: line(k) }]), [at(8), { m: line(0) }], [500, {}]],
        rest: away(at(1), at(8)),
        ...Object.fromEntries(ks.map(k => ['f' + k, during(at(k), at(k + 1))]))
      }
    });
  }

  /* video */
  {
    const body = rect(2.5, 5.5, 15.5, 18.5, 2.5), lens = poly([[15.5, 10], [20.5, 7], [20.5, 17], [15.5, 14]], 1);
    const lamp = C(7, 10, 1.75);
    add({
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
    add({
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
        run: [[0, {}, 'in'], [220, { y: 4.5 }], [222, {}, 'out'], [450, { y: 4.5 }], [452, {}], [500, {}]],
        frame: [[0, {}, 'io'], [450, { y: 9 }], [452, {}], [500, {}]],
        runx: [[0, { o: 0 }], [10, {}, 'in'], [220, { y: 4.5 }], [222, {}, 'out'], [450, { y: 4.5 }], [452, { o: 0 }], [500, { o: 0 }]],
        framex: [[0, { o: 0 }], [2, {}, 'io'], [450, { y: 9 }], [452, { o: 0 }], [500, { o: 0 }]]
      }
    });
  }

  /* clapperboard: the arm is drawn closed, then turned open about its hinge */
  {
    const a = -6 * Math.PI / 180, turn = ([x, y]) => [n(3.5 + (x - 3.5) * Math.cos(a) - (y - 11) * Math.sin(a)), n(11 + (x - 3.5) * Math.sin(a) + (y - 11) * Math.cos(a))];
    const body = rect(3.5, 11, 20.5, 21.5, 2.5), low = rect(3.5, 12.25, 20.5, 21.5, 2.5);
    const arm = poly([[3.5, 6.5], [20.5, 6.5], [20.5, 11], [3.5, 11]].map(turn), 1);
    const xs = [6, 12.5];
    const cut = x => P([[x, 6.5], [x + 2.5, 6.5], [x + 5, 11], [x + 2.5, 11]].map(turn));
    add({
      name: 'clapperboard', does: 'The striped arm swings up and claps shut', src: 'Lucide clapperboard, redrawn',
      keys: 'movie, scene, take, film, action, cinema, director, slate',
      parts: [
        { line: body, body, solid: low },
        { move: 'arm', pivot: [3.5, 11], parts: [
          { line: arm, body: arm, solid: arm, cuts: xs.map(x => ({ d: cut(x) })) },
          { tone: 2, style: 'line', line: xs.map(x => L(turn([x + 1, 6.5]), turn([x + 3.5, 11]))).join('') },
          { tone: 2, tones: DUO, style: 'solid', solid: xs.map(cut).join('') }
        ] }
      ],
      moves: { arm: [[0, {}, 'out'], [170, { r: -6 }], [220, { r: -6 }, 'in'], [300, { r: 6 }, 'out'], [350, { r: 2 }, 'in'], [390, { r: 6 }], [430, { r: 6 }, 'io'], [500, {}]] }
    });
  }

  /* repeat */
  {
    const top = open([[3.5, 11], [3.5, 6], [19.5, 6]], 4), low = open([[20.5, 13], [20.5, 18], [4.5, 18]], 4);
    const h1 = open([[16, 2.5], [19.5, 6], [16, 9.5]]), h2 = open([[8, 14.5], [4.5, 18], [8, 21.5]]);
    const f1 = poly([[15.5, 2], [20.5, 6], [15.5, 10]], .75), f2 = poly([[8.5, 14], [3.5, 18], [8.5, 22]], .75);
    const push = (a, x) => [[0, {}], [a, {}, 'io'], [a + 60, { x: -x * .6 }, 'io'], [a + 170, { x }, 'io'], [a + 240, { x: -x * .25 }, 'io'], [a + 300, {}], [500, {}]];
    add({
      name: 'repeat', does: 'The top arrow pushes right, then the lower one pushes left, passing the loop on', src: 'Lucide repeat, redrawn',
      keys: 'loop, again, replay, cycle, recurring, shuffle off, playback, continuous',
      parts: [
        { body: rect(4.75, 7.25, 19.25, 16.75, 2.75) },
        { move: 'top', parts: [
          stroke(top),
          { style: 'line', line: h1 },
          { style: 'solid', solid: f1 }
        ] },
        { move: 'low', parts: [
          { tone: 2, ...stroke(low) },
          { tone: 2, style: 'line', line: h2 },
          { tone: 2, style: 'solid', solid: f2 }
        ] }
      ],
      moves: { top: push(0, 1.25), low: push(190, -1.25) }
    });
  }

  /* record */
  {
    const face = C(12, 12, 9.25), dot = C(12, 12, 3.75);
    add({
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
    const c = [9.75, 13.25], disc = C(c[0], c[1], 7.75);
    const at = (r, deg) => [n(c[0] + r * Math.cos(deg * Math.PI / 180)), n(c[1] + r * Math.sin(deg * Math.PI / 180))].join(' ');
    const spans = [[190, 250], [10, 70]];
    const grooves = spans.map(([a, b]) => `M${at(5, a)}A5 5 0 0 1 ${at(5, b)}`).join('');
    const wedge = spans.map(([a, b]) => `M${at(5.5, a)}A5.5 5.5 0 0 1 ${at(5.5, b)}L${at(4.25, b)}A4.25 4.25 0 0 0 ${at(4.25, a)}Z`).join('');
    const arm = open([[20.25, 4.5], [20.25, 11.5], [18.25, 15]], 1.5);
    add({
      name: 'vinyl', does: 'The record turns under a still tone arm and its light marks go round', src: 'own',
      keys: 'record player, turntable, album, lp, music, disc, dj, analog',
      parts: [
        { line: disc, body: disc, solid: disc, cuts: [{ d: C(c[0], c[1], 2.75) }, { d: wedge, move: 'spin', pivot: c }] },
        { tone: 2, style: 'line', line: (s, b) => C(c[0], c[1], b ? 2 : 2.5) },
        { tone: 2, fill: (s, b) => b ? '' : C(c[0], c[1], 1.25) },
        { tone: 3, style: 'line', move: 'spin', pivot: c, line: (s, b) => b ? '' : grooves },
        { tone: 3, style: 'line', move: 'spin', pivot: c, fill: (s, b) => b ? wedge : '' },
        { tone: 2, ...stroke(arm, { width: 2 }) },
        { tone: 2, fill: C(20.25, 4.5, 1.75) }
      ],
      moves: { spin: [[0, {}, 'io'], [470, { r: 360 }], [498, { r: 360 }], [500, {}]] }
    });
  }

  /* equalizer: bold draws each bar as one thick stroke, so the gaps stay open */
  {
    const bars = [[2.5, 10], [7.75, 3], [13, 13], [18.25, 7]];
    const beat = [[.4, 1.2, .6], [.8, .35, .9], [1.5, .5, 1.2], [.5, 1.1, .4]];
    add({
      name: 'equalizer', does: 'Four bars rise and fall out of step, each from the floor', src: 'own',
      keys: 'audio levels, bars, music, sound, meter, mixer, frequency, playing',
      parts: bars.map(([x, y], i) => ({
        tone: [1, 2, 3, 2][i], move: 'b' + i, pivot: [x + 1.625, 21],
        line: (s, b) => b ? L([x + 1.625, y + 1], [x + 1.625, 20]) : box(x, y, x + 3.25, 21, R(s, 1.25)),
        body: (s, b) => b ? box(x - .25, y, x + 3.5, 21, R(s, 1.25)) : inset(quad(x, y, x + 3.25, 21))(s, b),
        solid: rect(x - .25, y, x + 3.5, 21, .75)
      })),
      moves: Object.fromEntries(beat.map((h, i) => ['b' + i, [[0, {}, 'io'], [100 + i * 15, { sy: h[0] }, 'io'], [220 + i * 15, { sy: h[1] }, 'io'], [340 + i * 15, { sy: h[2] }, 'io'], [480, {}], [500, {}]]]))
    });
  }

  /* waveform */
  {
    const bars = [[3.5, 8.5, 15.5], [7.75, 5.5, 18.5], [12, 3, 21], [16.25, 7.5, 16.5], [20.5, 9.5, 14.5]];
    const env = poly([[3.5, 8.5], [12, 3], [16.25, 7.5], [20.5, 9.5], [20.5, 14.5], [16.25, 16.5], [12, 21], [3.5, 15.5]], 1.5);
    add({
      name: 'waveform', does: 'A pulse runs through the bars from left to right as the sound plays', src: 'Lucide audio-lines, redrawn',
      keys: 'audio, sound, voice, playback, progress, recording, track, seek',
      parts: [
        { body: env },
        ...bars.map(([x, y, Y], i) => ({ tone: i < 3 ? 1 : 2, move: 'b' + i, line: L([x, y], [x, Y]), solid: rect(x - 1.5, y - .5, x + 1.5, Y + .5, 1.5) }))
      ],
      moves: Object.fromEntries([1.45, 1.25, 1.08, 1.35, 1.55].map((h, i) => ['b' + i, [[0, {}], [i * 60 + 1, {}, 'io'], [i * 60 + 90, { sy: h }, 'io'], [i * 60 + 180, { sy: .75 }, 'io'], [i * 60 + 250, {}], [500, {}]]]))
    });
  }

  /* sound-wave: the wave morphs as a bump of loudness passes along it */
  {
    const rest = [5, 8, 8, 5];
    const wave = h => s => {
      const up = i => n(14 - h[i]), dn = i => n(10 + h[i]);
      const turn = (x, y, sweep) => `A2 2 0 0 ${sweep} ${x} ${y}`;
      return `M3 12V${up(0)}${turn(7, up(0), 1)}V${dn(1)}${turn(11, dn(1), 0)}V${up(2)}${turn(15, up(2), 1)}V${dn(3)}${turn(19, dn(3), 0)}V12`;
    };
    const swell = c => wave(rest.map((v, i) => { const near = Math.max(0, 1 - Math.abs(i - c) / 1.5); return n(Math.min(Math.max(v - 1.5 + near * 4.5, 3), 10)); }));
    const travel = [[0, {}, 'io'], ...[-.5, .25, 1, 1.75, 2.5, 3.5].map((c, i) => [70 + i * 65, { m: swell(c) }]), [460, { m: wave(rest) }], [500, {}]];
    add({
      name: 'sound-wave', does: 'A swell travels along the line from left to right', src: 'Lucide audio-waveform, redrawn',
      keys: 'audio, signal, frequency, voice, oscillation, pulse, noise, music',
      parts: [
        { body: wave(rest) },
        { move: 'w', line: wave(rest), solid: wave(rest) },
        { tone: 2, ...stroke(L([1.75, 12], [3, 12]) + L([19, 12], [22.25, 12])) }
      ],
      moves: { w: travel }
    });
  }

  /* captions */
  {
    const face = rect(2.5, 4.5, 21.5, 19.5, 3);
    const words = [[6, 9, 11.5], [12.5, 18, 11.5], [6, 12.5, 15.5], [16, 18, 15.5]];
    const block = ([x, X, y]) => box(x, y - 1, X, y + 1);
    add({
      name: 'captions', does: 'Each word pops up in turn as it is spoken', src: 'Lucide captions, redrawn',
      keys: 'subtitles, cc, transcript, closed captions, text, video, accessibility, dialogue',
      parts: [
        { line: face, body: face, solid: face, cuts: words.map((w, i) => ({ d: block(w), move: 'c' + i, pivot: [w[0], w[2]] })) },
        ...words.map(([x, X, y], i) => ({ tone: i % 2 ? 3 : 2, style: 'line', move: 'w' + i, line: L([x, y], [X, y]) })),
        ...words.map((w, i) => ({ tone: i % 2 ? 3 : 2, tones: DUO, style: 'solid', move: 'c' + i, pivot: [w[0], w[2]], solid: block(w) }))
      ],
      moves: Object.fromEntries(words.flatMap((_, i) => {
        const hop = [[0, {}], [i * 90 + 1, {}, 'io'], [i * 90 + 90, { y: -1.5 }, 'io'], [i * 90 + 160, { y: .4 }, 'io'], [i * 90 + 210, {}], [500, {}]];
        return [['w' + i, hop], ['c' + i, hop]];
      }))
    });
  }

  /* fast-forward, rewind */
  {
    const lp = [[2.5, 5.5], [10.5, 12], [2.5, 18.5]], left = poly(lp, 1.5), right = poly([[11.5, 5.5], [19.5, 12], [11.5, 18.5]], 1.5);
    add({
      name: 'fast-forward', does: 'Both are pressed like a button, then the rear triangle shoves the front one forward', src: 'Lucide fast-forward, redrawn',
      keys: 'speed up, skip ahead, forward, media, playback, scrub, advance, quick',
      parts: [
        { move: 'front', pivot: [14.2, 12], ...shape(right) },
        { tone: 2, move: 'rear', pivot: [5.2, 12], line: left, solid: left, body: inset(lp) }
      ],
      moves: { rear: shove(150, 2.25), front: shove(210, 1.75) }
    });
    const rp = [[20.5, 5.5], [12.5, 12], [20.5, 18.5]], l = poly([[11.5, 5.5], [3.5, 12], [11.5, 18.5]], 1.5), r = poly(rp, 1.5);
    add({
      name: 'rewind', does: 'Both are pressed like a button, then the rear triangle shoves the front one back', src: 'own',
      keys: 'back, reverse, replay, media, playback, scrub, previous, wind back',
      parts: [
        { move: 'front', pivot: [8.8, 12], ...shape(l) },
        { tone: 2, move: 'rear', pivot: [17.8, 12], line: r, solid: r, body: inset(rp) }
      ],
      moves: { rear: shove(150, -2), front: shove(210, -1) }
    });
  }

  /* headphones-reel: a hub and four holes; bold is a filled reel, so the holes stay open */
  {
    const c = [12, 14.5], band = 'M4 15V11A8 8 0 0 1 20 11V15';
    const holes = (r, at, hub) => C(12, 14.5, hub) + [45, 135, 225, 315].map(d => C(n(12 + at * Math.cos(d * Math.PI / 180)), n(14.5 + at * Math.sin(d * Math.PI / 180)), r)).join('');
    const big = holes(.85, 2.55, .75);
    add({
      name: 'headphones-reel', does: 'The film reel between the ear cups turns', src: 'own',
      keys: 'movie audio, soundtrack, film, cinema, listen, dubbing, media, commentary',
      parts: [
        { tone: 3, ...stroke(band) },
        shape(rect(2, 13, 6, 20.5, 1.75)),
        shape(rect(18, 13, 22, 20.5, 1.75)),
        { tone: 2, line: (s, b) => b ? '' : C(12, 14.5, 4.5), body: (s, b) => b ? '' : C(12, 14.5, 3.75), solid: C(12, 14.5, 4.5), cuts: [{ d: big, move: 'turn', pivot: c }] },
        { tone: 2, style: 'line', move: 'turn', pivot: c, fill: (s, b) => b ? C(12, 14.5, 4) + holes(.75, 2.3, .7) : big }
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

  /* cloud-music: the note stays cut out of the cloud and dances inside it */
  {
    const note = 'M11.25 13.1V8.5L16.25 9.75V11.75L13 10.95V15.25A2.25 2.25 0 1 1 11.25 13.1Z';
    const lines = C(10.5, 15, 1.75) + L([12.25, 15], [12.25, 9]) + L([12.25, 9], [15.75, 10.25]);
    const body = { solid: cloud(0), cuts: [{ d: note, move: 'bob', pivot: [12, 13] }] };
    add({
      name: 'cloud-music', does: 'The note sways and bobs inside the cloud, and the cloud gives a little', src: 'own',
      keys: 'streaming, online music, song, upload, sync, audio, library, playlist',
      parts: [
        { move: 'give', pivot: [12, 19], parts: [
          { style: 'line', line: cloud(0), body: cloud(0) },
          { tones: ['normal', 'duotone'], style: 'solid', ...body },
          { tone: 2, tones: ['tritone'], style: 'solid', ...body }
        ] },
        { tone: 2, style: 'line', move: 'bob', pivot: [12, 13], line: lines }
      ],
      moves: {
        bob: [[0, {}, 'io'], [90, { r: -9, y: -1 }, 'io'], [200, { r: 8, y: .5 }, 'io'], [310, { r: -5, y: -.6 }, 'io'], [420, { r: 2 }, 'io'], [480, {}], [500, {}]],
        give: [[0, {}], [40, {}, 'io'], [130, { sx: .98, sy: 1.02 }, 'io'], [240, { sx: 1.015, sy: .97 }, 'io'], [350, { sx: .995, sy: 1.01 }, 'io'], [440, {}], [500, {}]]
      }
    });
  }

  /* music-download */
  {
    const head = C(9.5, 15.5, 6.25), stem = open([[15.75, 15.5], [15.75, 3.5], [20.5, 6]], 1);
    const arrow = poly([[8.6, 12], [10.4, 12], [10.4, 15.25], [12.75, 15.25], [9.5, 19], [6.25, 15.25], [8.6, 15.25]], .4);
    const down = L([9.5, 12.5], [9.5, 18.25]) + L([7, 15.75], [9.5, 18.25], [12, 15.75]);
    add({
      name: 'music-download', does: 'The arrow dips down inside the note head and bounces back', src: 'own',
      keys: 'save song, offline, audio, get track, mp3, download, tune, media',
      parts: [
        { line: head, body: head, solid: head, cuts: [{ d: arrow, move: 'drop' }] },
        { tone: 3, ...stroke(stem) },
        { tone: 2, style: 'line', move: 'drop', line: down },
        { tone: 2, tones: DUO, style: 'solid', move: 'drop', solid: arrow }
      ],
      moves: { drop: [[0, {}, 'io'], [90, { y: -1.75 }, 'io'], [230, { y: 2.25 }, 'io'], [330, { y: -.6 }, 'io'], [420, {}], [500, {}]] }
    });
  }

  /* sunrise: the sun sinks behind the horizon, climbs back and pushes its rays out */
  {
    const seg = (k, base) => { const dx = n(Math.sqrt(30.25 - k * k)); return `M${n(12 - dx)} ${base}A5.5 5.5 0 0 1 ${n(12 + dx)} ${base}Z`; };
    const rays = [L([12, 4.5], [12, 7.5]), L([4.5, 8.5], [6.25, 10.25]), L([19.5, 8.5], [17.75, 10.25])];
    const climb = base => [[0, {}, 'io'], [130, { m: seg(4.6, base) }], [180, { m: seg(4.6, base) }, 'io'], [260, { m: seg(2.5, base) }, 'io'], [350, { m: seg(0, base) }], [500, {}]];
    const open1 = a => [[0, {}, 'io'], [120, { s: .7, y: 2 }], [a, { s: .7, y: 2 }, 'io'], [a + 80, { s: 1.1 }, 'io'], [a + 140, {}], [500, {}]];
    add({
      name: 'sunrise', does: 'The sun climbs over the horizon line and its rays open', src: 'own',
      keys: 'morning, dawn, sunset, daybreak, weather, good morning, horizon, day',
      parts: [
        { move: 'line', body: seg(0, 18.5) },
        { style: 'line', move: 'line', line: seg(0, 18.5) },
        { style: 'solid', move: 'solid', solid: seg(0, 16) },
        { tone: 2, ...stroke(L([2, 18.5], [22, 18.5]), { width: 2 }) },
        { tone: 3, ...stroke(L([7, 22], [17, 22]), { width: 2 }) },
        ...rays.map((d, i) => ({ tone: i ? 3 : 2, move: 'r' + i, pivot: [12, 16], ...stroke(d, { width: 2 }) }))
      ],
      moves: { line: climb(18.5), solid: climb(16), r0: open1(260), r1: open1(300), r2: open1(300) }
    });
  }

  /* cloud: the same outline in curves, so each puff can swell by itself */
  {
    /* two curves along the arc from a to b that stands s off its chord */
    const puff = (a, b, s) => {
      const hx = (b[0] - a[0]) / 2, hy = (b[1] - a[1]) / 2, c = Math.hypot(hx, hy), nx = hy / c, ny = -hx / c, r = (c * c + s * s) / (2 * s);
      const ox = a[0] + hx + nx * (s - r), oy = a[1] + hy + ny * (s - r), from = Math.atan2(a[1] - oy, a[0] - ox);
      const half = ((Math.atan2(b[1] - oy, b[0] - ox) - from + 4 * Math.PI) % (2 * Math.PI)) / 2, k = 4 / 3 * Math.tan(half / 4) * r;
      return [0, 1].map(i => {
        const p = from + i * half, q = p + half;
        return 'C' + [ox + r * Math.cos(p) - k * Math.sin(p), oy + r * Math.sin(p) + k * Math.cos(p), ox + r * Math.cos(q) + k * Math.sin(q), oy + r * Math.sin(q) - k * Math.cos(q), ox + r * Math.cos(q), oy + r * Math.sin(q)].map(n).join(' ');
      }).join('');
    };
    const shine = 'M8 11.75A4.75 4.75 0 0 1 12 8.25V9.75A3.25 3.25 0 0 0 9.4 12.25Z';
    const puffs = (grow, hole) => s => {
      const rests = s ? [1.15, 4.46, 1.18] : [4.5, 4.46, 3.21];
      const [a, b, c] = rests.map((v, i) => v + (grow[i] || 0));
      return (s ? 'M2.5 19L2.5 14.5' : 'M7 19') + puff(s ? [2.5, 14.5] : [7, 19], [6.5, 10], a) + puff([6.5, 10], [18, 11.5], b) +
        puff([18, 11.5], s ? [21.5, 15.25] : [17.5, 19], c) + (s ? 'L21.5 19Z' : 'Z') + (hole ? shine : '');
    };
    const swell = hole => [[0, {}, 'io'], [110, { m: puffs([.3], hole) }, 'io'], [230, { m: puffs([0, 1.2], hole) }, 'io'], [350, { m: puffs([0, 0, .6], hole) }, 'io'], [460, { m: puffs([], hole) }], [500, {}]];
    add({
      name: 'cloud', does: 'The puffs of the cloud swell one after the other as it gathers', src: 'own',
      keys: 'weather, cloudy, overcast, sky, storage, online, sync, server',
      parts: [
        { move: 'line', body: puffs([]) },
        { style: 'line', move: 'line', line: puffs([]) },
        { tone: 2, style: 'line', line: 'M9 11.75A3.5 3.5 0 0 1 12 9.25' },
        { style: 'solid', move: 'solid', solid: puffs([], true) },
        { tone: 2, tones: DUO, style: 'solid', solid: shine }
      ],
      moves: { line: swell(false), solid: swell(true) }
    });
  }

  /* rain */
  {
    const drop = (x, i) => L([x, 18.5], [x - 1, 21.5]);
    const fall = a => [[0, {}], [a + 1, {}, 'in'], [a + 110, { x: -.3, y: .75, o: 0 }], [a + 112, { x: .8, y: -2.5, o: 0 }, 'out'], [a + 220, {}], [500, {}]];
    add({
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
    add({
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
    const line = (s, b) => s ? `M${b ? 6.5 : 8} 16H2.5V11.5A4.5 4.5 0 0 1 6.5 7A6 6 0 0 1 18 8.5A3.8 3.8 0 0 1 21.5 12.25V16H${b ? 18.5 : 17}` : `M${b ? 7 : 8} 16H7A4.5 4.5 0 0 1 6.5 7A6 6 0 0 1 18 8.5A3.8 3.8 0 0 1 17.5 16${b ? '' : 'H17'}`;
    const small = poly([[13, 11.5], [9.75, 16.75], [12, 16.75], [11, 21.25], [15, 15.25], [12.75, 15.25], [14, 11.5]], .4);
    const notch = P([[11.5, 9.5], [15.5, 9.5], [15, 12.75], [17.75, 12.75], [15.25, 16], [7.5, 16]]);
    const bolt = poly([[12.5, 11], [8.5, 16.75], [11.5, 16.75], [10.5, 21], [15.75, 15], [12.75, 15], [14, 11]], .5);
    add({
      name: 'storm', does: 'The bolt strikes down out of the cloud and flashes twice', src: 'own',
      keys: 'thunder, lightning, weather, thunderstorm, bolt, severe, forecast, power',
      parts: [
        { line, body: cloud(-3), solid: cloud(-3), cuts: [{ d: notch }] },
        { solidTone: 2, move: 'strike', line: (s, b) => b ? '' : bolt(s), body: (s, b) => b ? '' : bolt(s), solid: bolt },
        { style: 'line', move: 'strike', fill: (s, b) => b ? small(s) : '' }
      ],
      moves: { strike: [[0, {}, 'io'], [130, { y: -3, s: .8 }, 'in'], [200, { y: .25, s: 1.05 }, 'out'], [250, {}], [280, { o: .15 }], [310, { s: 1.05 }], [350, {}], [380, { o: .15 }], [410, { s: 1.05 }], [470, {}], [500, {}]] }
    });
  }

  /* alarm */
  {
    const face = C(12, 13.5, 7.25), legs = L([7, 18.75], [5, 21.25]) + L([17, 18.75], [19, 21.25]);
        const bl = 'M3 8A3.54 3.54 0 0 1 8 3Z', br = 'M21 8A3.54 3.54 0 0 0 16 3Z';
    const hands = open([[12, 9.5], [12, 13.5], [15, 15.25]]);
    const cut = P([[11, 9], [13, 9], [13, 12.9], [15.9, 14.6], [14.9, 16.3], [11, 14.1]]);
    const jump = x => [[0, {}], [60, {}], [90, { x, sy: 1.6 }], [150, {}], [240, {}], [270, { x, sy: 1.6 }], [330, {}], [500, {}]];
    const ring = a => [[0, {}], [a, {}], [a + 30, { r: -12 }], [a + 60, { r: 10 }], [a + 90, { r: -5 }], [a + 120, {}], [500, {}]];
    add({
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
    add({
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
    add({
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
    add({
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
    const hands = L([12, 7.5], [12, 12], [15, 13.6]);
    const cut = poly([[11.1, 7.25], [12.9, 7.25], [12.9, 11.5], [15.6, 12.95], [14.75, 14.5], [11.1, 12.55]], .4);
    add({
      name: 'history', does: 'The hands run backward while the arrow winds back round the dial', src: 'Lucide history, redrawn',
      keys: 'recent, past, log, undo, revisions, time, activity, restore',
      parts: [
        { body: C(12, 12, 7.5) },
        { move: 'wind', ...stroke(ring) },
        { move: 'wind', ...stroke(head) },
        { solid: disc, cuts: [{ d: cut, move: 'min' }] },
        { tone: 2, style: 'line', move: 'min', line: hands },
        { tone: 2, tones: DUO, style: 'solid', move: 'min', solid: cut }
      ],
      moves: {
        wind: [[0, {}, 'io'], [440, { r: -360 }], [498, { r: -360 }], [500, {}]],
        min: [[0, {}, 'io'], [470, { r: -360 }], [498, { r: -360 }], [500, {}]]
      }
    });
  }

  /* calendar family: the body of calendar-check */
  const cal = rect(3, 4.5, 21, 21.5, 3), page = rect(3, 10, 21, 21.5, 2);
  const header = box(3, 8.25, 21, 9.75), hooks = L([8, 2], [8, 6.5]) + L([16, 2], [16, 6.5]);
  const top = [{ line: cal, body: cal }, { line: L([3, 10], [21, 10]) }];

  /* calendar: the top page lifts from the bottom and turns over; the next one, with its date, is already under it */
  {
    const mark = rect(13, 14, 17, 18, 1);
    add({
      name: 'calendar', does: 'The top page tears up and over, showing the next date', src: 'own',
      keys: 'date, day, schedule, month, event, planner, agenda, appointment',
      parts: [
        ...top,
        { solid: cal, cuts: [{ d: header }, { d: mark }, { extra: true, d: box(4.5, 19.75, 19.5, 21.25), move: 'edge' }, { extra: true, d: mark, move: 'over', pivot: [12, 10] }] },
        { tone: 2, ...stroke(hooks, { width: 2 }) },
        { tone: 2, style: 'line', line: mark, body: inset(quad(13, 14, 17, 18)) },
        { tone: 2, tones: DUO, style: 'solid', solid: mark },
        { extra: true, tone: 3, style: 'line', move: 'page', pivot: [12, 10], line: s => page(s) + mark(s) },
        { extra: true, tone: 3, style: 'solid', move: 'over', pivot: [12, 10], solid: rect(3, 11.5, 21, 21.5, 2), cuts: [{ d: mark(false) }] }
      ],
      moves: {
        page: [[0, { o: 0 }], [2, {}], [40, {}, 'io'], [200, { sy: 0 }, 'io'], [320, { sy: -.7 }], [380, { sy: -.7 }, 'io'], [470, { sy: 0 }], [472, { sy: 0, o: 0 }], [500, { o: 0 }]],
        over: [[0, { o: 0 }], [198, { o: 0, sy: 0 }], [200, { sy: 0 }, 'io'], [320, { sy: -.7 }], [380, { sy: -.7 }, 'io'], [470, { sy: 0 }], [472, { sy: 0, o: 0 }], [500, { o: 0 }]],
        edge: [[0, { o: 0 }], [2, {}], [40, {}, 'io'], [200, { y: -10.25 }], [202, { y: -10.25, o: 0 }], [500, { o: 0 }]]
      }
    });
  }

  /* calendar-arrow-down */
  {
    const arrow = poly([[14.9, 12.5], [16.6, 12.5], [16.6, 15.5], [18.25, 15.5], [15.75, 18.75], [13.25, 15.5], [14.9, 15.5]], .4);
    const down = L([15.75, 13], [15.75, 17.75]) + L([14, 16], [15.75, 17.75], [17.5, 16]);
    const dots = [[7, 13.5], [11, 13.5], [7, 17.75]];
    const dot = ([x, y]) => s => s ? box(x - 1.25, y - 1.25, x + 1.25, y + 1.25) : C(x, y, 1.35);
    add({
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
        run: [[0, {}, 'io'], [90, { y: -.9 }, 'io'], [220, { y: .7 }, 'io'], [320, { y: -.3 }, 'io'], [400, {}], [500, {}]],
        ...Object.fromEntries(dots.map((_, i) => ['m' + i, [[0, {}], [100 + i * 90, {}, 'io'], [170 + i * 90, { s: 1.45 }, 'io'], [250 + i * 90, { s: .9 }, 'io'], [300 + i * 90, {}], [500, {}]]]))
      }
    });
  }
}
