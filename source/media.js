/* Media, sound, light, time. */
{
  const DUO = ['duotone', 'tritone'];
  const R = (s, v) => s ? 0 : v;
  const tri = (a, b, c, r = 1.5) => s => P([a, b, c], R(s, r));
  const rect = (x, y, X, Y, r = 0) => s => box(x, y, X, Y, R(s, r));
  /* a thick segment as a fillable shape: round ends, or square-cut */
  const bar = (x1, y1, x2, y2, w) => s => {
    const len = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / len, uy = (y2 - y1) / len, h = w / 2, nx = -uy * h, ny = ux * h;
    const p = (x, y) => n(x) + ' ' + n(y);
    if (s) return `M${p(x1 + nx, y1 + ny)}L${p(x2 + nx, y2 + ny)}L${p(x2 - nx, y2 - ny)}L${p(x1 - nx, y1 - ny)}Z`;
    return `M${p(x1 + nx, y1 + ny)}L${p(x2 + nx, y2 + ny)}A${h} ${h} 0 0 0 ${p(x2 - nx, y2 - ny)}L${p(x1 - nx, y1 - ny)}A${h} ${h} 0 0 0 ${p(x1 + nx, y1 + ny)}Z`;
  };
  const drawIn = (a, b) => [[0, {}], [Math.min(30, a - 10), { o: 0 }], [a, { o: 0, d: 0 }], [a + 30, { o: 1, d: .12 }, 'out'], [b, {}], [500, {}]];
  const during = (a, b) => [[0, { o: 0 }], [a, { o: 0 }], [a + 2, {}], [b, {}], [b + 2, { o: 0 }], [500, { o: 0 }]];
  const away = (a, b) => [[0, {}], [a, {}], [a + 2, { o: 0 }], [b, { o: 0 }], [b + 2, {}], [500, {}]];
  /* a stroke that is the same in line styles and solid */
  const stroke = (d, more = {}) => ({ line: d, solid: d, width: 2.25, ...more });

  /* music */
  {
    const h1 = C(5, 18, 2.75), h2 = C(15, 16, 2.75);
    const stems = s => P([[7.75, 18], [7.75, 7], [17.75, 5], [17.75, 16]], 0, false);
    const beam = s => P([[6.75, 6], [18.75, 3.5], [18.75, 7.5], [6.75, 10]], R(s, .75));
    const plate = P([[7.75, 7], [17.75, 5], [17.75, 8], [7.75, 10]]);
    const small = 'M21.5 10V4.5L23 6';
    icon({
      name: 'music', does: 'The note dances and a small note rises', src: 'Lucide music, redrawn',
      keys: 'song, note, audio, melody, track, tune, playlist, player',
      parts: [
        { move: 'sway', parts: [
          { line: h1 + h2, body: h1 + h2, solid: h1 + h2 },
          { tone: 2, line: stems },
          { solidTone: 2, tones: DUO, body: plate, line: (s, b) => b ? '' : L([7.75, 10], [17.75, 8]) },
          { tone: 2, tones: DUO, style: 'line', fill: (s, b) => b ? plate : '' },
          { tone: 2, solid: beam },
          { tone: 2, solid: L([7.75, 9], [7.75, 18]) + L([17.75, 7], [17.75, 16]), width: 2 }
        ] },
        { extra: true, tone: 2, move: 'rise', line: small, solid: small, width: 1.75 },
        { extra: true, tone: 2, move: 'rise', fill: C(20.5, 10, 1.5) }
      ],
      moves: {
        sway: [[0, {}, 'io'], [110, { k: 10 }, 'io'], [250, { k: -10 }, 'io'], [380, { k: 5 }, 'io'], [500, {}]],
        rise: [[0, { o: 0 }], [80, { o: 0, y: 6, x: -1 }, 'out'], [150, { o: 1, y: 4, x: .25 }], [320, { o: 1, y: 0, x: -.75 }], [430, { o: 0, y: -2.5 }], [500, { o: 0 }]]
      }
    });
  }

  /* play */
  {
    const t = tri([6.5, 4], [20, 12], [6.5, 20], 2);
    const top = s => P([[6.5, 4, R(s, 2)], [20, 12, R(s, 2)], [6.5, 12, 0]], R(s, 2));
    const low = s => P([[6.5, 12, 0], [20, 12, R(s, 2)], [6.5, 20, R(s, 2)]], R(s, 2));
    icon({
      name: 'play', does: 'The triangle drives out to the right and a new one drives in from the left', src: 'Lucide play, redrawn',
      keys: 'start, run, resume, video, media, begin, watch, player',
      parts: [
        { move: 'drive', parts: [
          { line: t, body: t },
          { tone: 3, tones: ['tritone'], style: 'line', fill: low },
          { tones: ['normal'], solid: t },
          { tones: DUO, solid: top },
          { tone: 2, tones: DUO, solid: low }
        ] }
      ],
      moves: { drive: [[0, {}, 'in'], [180, { x: 19 }], [182, { x: 19, o: 0 }], [200, { x: -21, o: 0 }], [202, { x: -21 }, 'out'], [400, { x: 1.2 }, 'io'], [500, {}]] }
    });
  }

  /* pause */
  {
    const a = rect(5.5, 4, 10, 20, 1.5), b = rect(14, 4, 18.5, 20, 1.5);
    const h1 = s => P([[6, 4], [11.5, 7.44], [11.5, 16.56], [6, 20]], R(s, 1.25));
    const h2 = s => P([[11.5, 7.44], [18.8, 12], [11.5, 16.56]], R(s, 1.25));
    icon({
      name: 'pause', does: 'The play triangle splits into the two bars', src: 'Lucide pause',
      keys: 'hold, wait, break, media, video, suspend, freeze, player',
      parts: [
        { move: 'bars', parts: [
          { line: a, body: a, solid: a },
          { solidTone: 2, line: b, body: b, solid: b }
        ] },
        { extra: true, move: 'left', pivot: [8.75, 12], line: h1, solid: h1 },
        { extra: true, tone: 2, move: 'right', pivot: [15.2, 12], line: h2, solid: h2 }
      ],
      moves: {
        bars: [[0, {}], [20, { o: 0 }], [330, { o: 0 }], [390, {}], [500, {}]],
        left: [[0, { o: 0 }], [20, {}], [190, {}, 'io'], [340, { x: -1, sx: .82 }], [400, { x: -1, sx: .82, o: 0 }], [500, { o: 0 }]],
        right: [[0, { o: 0 }], [20, {}], [190, {}, 'io'], [340, { x: 1.05, sx: .62, sy: 1.7 }], [400, { x: 1.05, sx: .62, sy: 1.7, o: 0 }], [500, { o: 0 }]]
      }
    });
  }

  /* stop */
  {
    const sq = rect(4.5, 4.5, 19.5, 19.5, 3);
    const upper = s => s ? 'M4.5 4.5H19.5V19.5Z' : 'M5.25 5.25Q6 4.5 7.5 4.5H16.5Q19.5 4.5 19.5 7.5V16.5Q19.5 18 18.75 18.75Z';
    const lower = s => s ? 'M4.5 4.5L19.5 19.5H4.5Z' : 'M5.25 5.25L18.75 18.75Q18 19.5 16.5 19.5H7.5Q4.5 19.5 4.5 16.5V7.5Q4.5 6 5.25 5.25Z';
    const xs = [5.5, 9.75, 14.25, 18.5];
    const hs = [[.45, 1, .3, .75], [.9, .35, .8, .4], [.5, .7, 1, .9], [1, .5, .45, .6]];
    icon({
      name: 'stop', does: 'Sound bars fall flat and close into the square', src: 'Lucide square, redrawn',
      keys: 'halt, end, finish, media, recording, square, terminate, player',
      parts: [
        { move: 'box', pivot: [12, 19.5], parts: [
          { line: sq, body: sq },
          { tone: 3, tones: ['tritone'], style: 'line', fill: lower },
          { tones: ['normal'], solid: sq },
          { tones: DUO, solid: upper },
          { tone: 2, tones: DUO, solid: lower }
        ] },
        ...xs.map((x, i) => ({ extra: true, tone: i % 2 ? 2 : 1, move: 'b' + i, pivot: [12, 19.5], line: L([x, 19.5], [x, 5]), solid: L([x, 19.5], [x, 5]), width: 2.5 }))
      ],
      moves: {
        box: [[0, {}], [20, { o: 0 }], [290, { o: 0, sy: .12 }], [292, { sy: .12 }, 'out'], [430, { sy: 1.04 }, 'io'], [500, {}]],
        ...Object.fromEntries(hs.map((h, i) => ['b' + i, [[0, { o: 0 }], [22, { sy: h[0] }, 'io'], [90, { sy: h[1] }, 'io'], [160, { sy: h[2] }, 'io'], [220, { sy: h[3] }, 'in'], [300, { sy: .08 }], [330, { sy: .08, o: 0 }], [500, { o: 0 }]]]))
      }
    });
  }

  /* previous, next */
  for (const [name, dir, does, keys] of [
    ['previous', -1, 'The arrow jumps left to the bar', 'back, skip back, rewind, last track, media, previous track, start'],
    ['next', 1, 'The arrow jumps right to the bar', 'skip, forward, next track, media, advance, following, skip ahead']
  ]) {
    const X = x => 12 + dir * (x - 12);
    const t = tri([X(5), 4.5], [X(16), 12], [X(5), 19.5], 1.75);
    const end = L([X(19), 5], [X(19), 19]);
    icon({
      name, does, src: dir < 0 ? 'Lucide skip-back' : 'Lucide skip-forward', keys,
      parts: [
        { move: 'jump', line: t, body: t, solid: t },
        { tone: 2, move: 'hit', line: end, solid: end, width: 2.75 }
      ],
      moves: {
        jump: [[0, {}, 'in'], [110, { x: 3 * dir }], [180, { x: 4.5 * dir }, 'in'], [290, { x: 17 * dir }], [292, { x: 17 * dir, o: 0 }], [300, { x: -17 * dir, o: 0 }], [302, { x: -17 * dir }, 'out'], [440, { x: .6 * dir }, 'io'], [500, {}]],
        hit: [[0, {}], [110, {}, 'out'], [180, { x: 1.75 * dir }], [260, { x: 1.75 * dir }, 'io'], [350, { x: -.5 * dir }, 'io'], [430, {}], [500, {}]]
      }
    });
  }

  /* seek-back, seek-forward: an arrow ring with the double triangles inside */
  for (const [name, dir, does, keys] of [
    ['seek-back', -1, 'The ring turns back a step and the marks hop left', 'rewind, skip back, replay, ten seconds, scrub, media, jump back'],
    ['seek-forward', 1, 'The ring turns forward a step and the marks hop right', 'fast forward, skip ahead, ten seconds, scrub, media, jump ahead, advance']
  ]) {
    const X = x => 12 + dir * (x - 12), Y = x => 12 - dir * (x - 12);
    /* the ring starts at the top, under the base of the head, and stops short of it */
    const ring = `M12 4A8.5 8.5 0 1 ${dir < 0 ? 1 : 0} ${Y(4.64)} 8.25`;
    const head = s => P([[Y(7.5), 4], [12, 1.5], [12, 6.5]], R(s, .75));
    const m1 = tri([X(8.5), 10.25], [X(12), 12.75], [X(8.5), 15.25], .5), m2 = tri([X(12.5), 10.25], [X(16), 12.75], [X(12.5), 15.25], .5);
    icon({
      name, does, src: 'own', keys,
      parts: [
        { move: 'turn', pivot: [12, 12.5], parts: [
          { line: ring, body: C(12, 12.5, 8.5), solid: ring, width: 2.25 },
          { fill: head }
        ] },
        { tone: 2, move: 'h1', fill: m1 },
        { tone: 2, solidTone: 3, move: 'h2', fill: m2 }
      ],
      moves: {
        turn: [[0, {}, 'io'], [200, { r: 70 * dir }, 'io'], [300, { r: 70 * dir }, 'io'], [460, { r: -5 * dir }, 'io'], [500, {}]],
        h1: [[0, {}], [90, {}, 'out'], [150, { x: 1.25 * dir }, 'io'], [260, {}], [500, {}]],
        h2: [[0, {}], [150, {}, 'out'], [210, { x: 1.25 * dir }, 'io'], [320, {}], [500, {}]]
      }
    });
  }

  /* speaker family */
  const horn = s => P([[11.5, 4], [6.5, 8.5], [2.5, 8.5], [2.5, 15.5], [6.5, 15.5], [11.5, 20]], R(s, 1.25));
  const arc1 = 'M15 8.75A4.75 4.75 0 0 1 15 15.25', arc2 = 'M18 5.5A9.25 9.25 0 0 1 18 18.5';
  icon({
    name: 'volume-up', does: 'Sound arcs leave the speaker one after another', src: 'Lucide volume-2, redrawn',
    keys: 'louder, sound, speaker, audio, increase volume, loud, raise',
    parts: [
      { move: 'cone', pivot: [2.5, 12], line: horn, body: horn, solid: horn },
      { tone: 2, move: 'a1', ...stroke(arc1) },
      { tone: 2, solidTone: 3, move: 'a2', ...stroke(arc2) }
    ],
    moves: {
      cone: [[0, {}], [40, {}, 'out'], [100, { sx: 1.1 }, 'io'], [200, {}], [500, {}]],
      a1: [[0, {}], [40, { x: -3, o: 0 }], [90, { x: -3, o: 0 }, 'out'], [220, { x: .5 }, 'io'], [300, {}], [500, {}]],
      a2: [[0, {}], [40, { x: -4, o: 0 }], [210, { x: -4, o: 0 }, 'out'], [360, { x: .6 }, 'io'], [450, {}], [500, {}]]
    }
  });
  icon({
    name: 'volume-down', does: 'The outer sound shrinks back to one arc', src: 'Lucide volume-1, redrawn',
    keys: 'quieter, sound, speaker, audio, decrease volume, lower, soft',
    parts: [
      { line: horn, body: horn, solid: horn },
      { tone: 2, move: 'a1', ...stroke(arc1) },
      { extra: true, tone: 2, move: 'a2', ...stroke(arc2) }
    ],
    moves: {
      a1: [[0, {}], [220, {}, 'out'], [300, { x: -1.5 }, 'io'], [420, {}], [500, {}]],
      a2: [[0, { o: 0 }], [20, {}], [130, {}, 'in'], [300, { x: -5, sy: .45, o: 0 }], [500, { o: 0 }]]
    }
  });
  {
    const x1 = L([15.5, 9], [21.5, 15]), x2 = L([21.5, 9], [15.5, 15]);
    icon({
      name: 'volume-mute', does: 'The cross draws and the speaker goes still', src: 'Lucide volume-x',
      keys: 'mute, silent, no sound, speaker off, quiet, audio off, volume off',
      parts: [
        { line: horn, body: horn, solid: horn },
        { tone: 2, move: 's1', ...stroke(x1) },
        { tone: 2, move: 's2', ...stroke(x2) },
        { extra: true, tone: 3, move: 'last', ...stroke(arc1) }
      ],
      moves: {
        s1: drawIn(150, 290), s2: drawIn(270, 420),
        last: [[0, { o: 0 }], [20, {}], [70, {}, 'in'], [160, { x: -4, sy: .4, o: 0 }], [500, { o: 0 }]]
      }
    });
  }

  /* mic-off: in solid the capsule and stand are broken where the slash passes */
  {
    const cap = box(9, 2.5, 15, 14, 3), stand = 'M5.5 11a6.5 6.5 0 0 0 13 0';
    const slash = L([3.5, 3.5], [20.5, 20.5]);
    const topHalf = 'M9 5.75V5.5a3 3 0 0 1 6 0V11.75Z';
    const lowHalf = 'M9 9.25L13.25 13.5Q12.7 14 12 14a3 3 0 0 1-3-3Z';
    const legs = L([12, 17.5], [12, 20.75]) + L([8, 21], [16, 21]);
    icon({
      name: 'mic-off', does: 'The slash draws over the microphone', src: 'Lucide mic-off, redrawn',
      keys: 'mute, microphone off, silent, voice off, no audio, unmute, record',
      parts: [
        { line: cap, body: cap },
        { line: stand + legs },
        { solid: topHalf + lowHalf },
        { solid: 'M5.5 11a6.5 6.5 0 0 0 9.6 5.7M18.5 11a6.5 6.5 0 0 1-.4 2.3', width: 2.25 },
        { solid: legs, width: 2.25 },
        { extra: true, style: 'solid', move: 'whole', solid: cap },
        { extra: true, style: 'solid', move: 'whole', solid: stand, width: 2.25 },
        { tone: 2, move: 'slash', ...stroke(slash) }
      ],
      moves: { slash: drawIn(170, 390), whole: [[0, { o: 0 }], [20, {}], [240, {}], [330, { o: 0 }], [500, { o: 0 }]] }
    });
  }

  /* media-controls */
  {
    const pill = rect(1.75, 5.5, 22.25, 18.5, 6.5);
    const pv = tri([8, 9.25], [4.5, 12], [8, 14.75], .75), pl = tri([9.75, 8], [15.5, 12], [9.75, 16], 1), nx = tri([16, 9.25], [19.5, 12], [16, 14.75], .75);
    const keys3 = [['p1', pv, [6.5, 12], 2], ['p2', pl, [12, 12], 3], ['p3', nx, [17.5, 12], 2]];
    icon({
      name: 'media-controls', does: 'Previous, play and next are pressed in turn', src: 'own',
      keys: 'transport, player, playback, remote, music controls, play pause, buttons',
      parts: [
        { line: pill, body: pill, solid: pill, cuts: keys3.map(([m, d, p]) => ({ d, move: m, pivot: p })) },
        ...keys3.map(([m, d, p]) => ({ tone: 2, style: 'line', move: m, pivot: p, fill: d })),
        ...keys3.map(([m, d, p, t]) => ({ tone: t, style: 'solid', tones: DUO, move: m, pivot: p, solid: d }))
      ],
      moves: Object.fromEntries(keys3.map(([m], i) => [m, [[0, {}], [20 + i * 140, {}, 'out'], [80 + i * 140, { s: .45 }, 'io'], [170 + i * 140, {}], [500, {}]]]))
    });
  }

  /* hide-media */
  {
    const head = C(7, 17.5, 3), stem = s => P([[10, 17.5], [10, 6], [19, 4], [19, 11]], R(s, 1), false);
    const slash = L([3.5, 3.5], [20.5, 20.5]);
    icon({
      name: 'hide-media', does: 'The note fades behind a drawn slash', src: 'Lucide music, redrawn',
      keys: 'hide player, music off, no media, private, disable music, hidden, mute',
      parts: [
        { move: 'fade', parts: [
          { line: head, body: head, solid: head },
          { tone: 2, ...stroke(stem) }
        ] },
        { tone: 3, solidTone: 1, move: 'slash', ...stroke(slash) }
      ],
      moves: {
        slash: drawIn(150, 370),
        fade: [[0, {}], [20, {}], [150, {}, 'io'], [330, { o: .15 }], [420, { o: .15 }, 'io'], [500, {}]]
      }
    });
  }

  /* image */
  {
    const frame = rect(2.5, 4, 21.5, 20, 3), sun = C(8.5, 9, 2);
    const hill = s => P([[4.5, 17.5], [9.5, 12.5], [12, 15], [15.5, 11], [19.5, 17.5]], R(s, .75));
    const ridge = s => P([[5, 18], [9.5, 14], [12, 16], [16, 11.5], [21.5, 16.5]], R(s, 1.5), false);
    icon({
      name: 'image', does: 'The sun rises over the hills', src: 'Lucide image, redrawn',
      keys: 'picture, photo, gallery, wallpaper, artwork, thumbnail, landscape, media',
      parts: [
        { line: frame, body: frame, solid: frame, cuts: [{ d: sun, move: 'sun', pivot: [8.5, 9] }, { d: hill }] },
        { tone: 2, line: ridge },
        { tone: 3, move: 'sun', pivot: [8.5, 9], style: 'line', fill: sun },
        { tone: 2, tones: DUO, solid: hill },
        { tone: 3, tones: DUO, move: 'sun', pivot: [8.5, 9], solid: sun }
      ],
      moves: { sun: [[0, {}], [40, { o: 0 }], [80, { x: -1, y: 7, o: 0, s: .7 }], [120, { x: -1, y: 6, s: .7 }, 'out'], [360, { y: -.8, s: 1.15 }, 'io'], [460, {}], [500, {}]] }
    });
  }

  /* clock */
  {
    const face = C(12, 12, 9.25);
    const min = L([12, 12], [12, 6]), hr = L([12, 12], [16, 14.25]);
    icon({
      name: 'clock', does: 'The minute hand goes round once and the hour hand moves one step', src: 'Lucide clock, redrawn',
      keys: 'time, hour, watch, schedule, recent, history, timer, duration',
      parts: [
        { line: face, body: face, solid: face, cuts: [{ d: bar(12, 5.5, 12, 12, 2.25), move: 'min' }, { d: bar(14, 13.1, 16.5, 14.5, 2.25), move: 'hr' }] },
        { tone: 2, move: 'min', line: min },
        { tone: 2, move: 'hr', line: hr },
        { tone: 2, style: 'line', fill: (s, b) => s ? box(10.75, 10.75, 13.25, 13.25) : C(12, 12, b ? 1.5 : 1.25) },
        { tone: 2, tones: DUO, style: 'solid', move: 'min', solid: bar(12, 5.5, 12, 12, 2.25) },
        { tone: 3, tones: DUO, style: 'solid', move: 'hr', solid: bar(14, 13.1, 16.5, 14.5, 2.25) }
      ],
      moves: {
        min: [[0, {}, 'io'], [460, { r: 360 }], [498, { r: 360 }], [500, {}]],
        hr: [[0, {}, 'io'], [90, { r: -30 }], [280, { r: -30 }, 'out'], [360, { r: 5 }, 'io'], [440, {}], [500, {}]]
      }
    });
  }

  /* moon */
  {
    const moon = 'M19.5 14.5A8.5 8.5 0 0 1 9.5 4.5A8.5 8.5 0 1 0 19.5 14.5Z';
    icon({
      name: 'moon', does: 'The moon rises along an arc, then two stars come out', src: 'Lucide moon, redrawn',
      keys: 'night, dark mode, sleep, do not disturb, crescent, evening, lunar',
      parts: [
        { move: 'rise', line: moon, body: moon, solid: moon },
        { move: 'rise', solid: s => s ? '' : moon, width: .75 },
        { tone: 2, move: 's1', pivot: [15, 5.5], fill: C(15, 5.5, 1.5) },
        { tone: 2, solidTone: 3, move: 's2', pivot: [20, 9.75], fill: C(20, 9.75, 1.15) }
      ],
      moves: {
        rise: [[0, {}], [30, { o: 0 }], [60, { o: 0, x: -1.5, y: 1.5 }], [80, { x: -1.5, y: 1.25 }], [180, { x: -1.25, y: 0 }], [320, {}], [500, {}]],
        s1: [[0, {}], [30, { o: 0 }], [280, { o: 0, s: .6 }, 'out'], [350, { s: 1.2 }, 'io'], [420, {}], [500, {}]],
        s2: [[0, {}], [30, { o: 0 }], [350, { o: 0, s: .6 }, 'out'], [420, { s: 1.2 }, 'io'], [490, {}], [500, {}]]
      }
    });
  }

  /* sun */
  {
    const disc = C(12, 12, 4.5);
    const rays = Array.from({ length: 8 }, (_, i) => {
      const t = (i * 45 - 90) * Math.PI / 180, p = r => [n(Math.round((12 + r * Math.cos(t)) * 4) / 4), n(Math.round((12 + r * Math.sin(t)) * 4) / 4)];
      return s => L(p(s ? 7.25 : 7.75), p(s ? 10.75 : 10.25));
    });
    icon({
      name: 'sun', does: 'The rays grow out in turn', src: 'Lucide sun',
      keys: 'light, day, brightness, light mode, sunny, weather, daytime',
      parts: [
        { line: disc, body: disc, solid: disc },
        ...rays.map((d, i) => ({ tone: i % 2 ? 3 : 2, move: 'r' + i, ...stroke(d) }))
      ],
      moves: Object.fromEntries(rays.map((_, i) => ['r' + i, drawIn(50 + i * 42, 160 + i * 42)]))
    });
  }

  /* bulb */
  {
    const glass = s => s ? 'M12 4.5A5.75 5.75 0 0 0 8.5 14.75L9.5 16.5H14.5L15.5 14.75A5.75 5.75 0 0 0 12 4.5Z'
      : 'M12 4.5A5.75 5.75 0 0 0 8.5 14.75C9.2 15.3 9.5 15.8 9.5 16.5H14.5C14.5 15.8 14.8 15.3 15.5 14.75A5.75 5.75 0 0 0 12 4.5Z';
    const glint = 'M9.5 10.25A2.75 2.75 0 0 1 12 7.75';
    const rays = [s => s ? L([12, .5], [12, 3]) : L([12, 1.25], [12, 2.5]), L([4, 2.75], [5.75, 4.5]), L([20, 2.75], [18.25, 4.5]), L([1.5, 10.25], [3.75, 10.25]), L([22.5, 10.25], [20.25, 10.25])];
    icon({
      name: 'bulb', does: 'The light switches on and rays appear', src: 'Lucide lightbulb, redrawn',
      keys: 'light, idea, lamp, tip, hint, brightness, lights on, smart home',
      parts: [
        { line: glass, body: glass },
        { solid: glass, cuts: [{ d: 'M8.9 10.3A3.1 3.1 0 0 1 12 7.2V8.8A1.5 1.5 0 0 0 10.5 10.3Z', move: 'glow' }] },
        { tone: 2, style: 'line', move: 'glow', line: (s, b) => b ? '' : glint },
        { tone: 2, line: (s, b) => b ? L([9.5, 20.75], [14.5, 20.75]) : L([9.5, 19.25], [14.5, 19.25]) + L([10.5, 22.5], [13.5, 22.5]), solid: L([9.5, 19.25], [14.5, 19.25]) + L([10.5, 22.25], [13.5, 22.25]), width: 1.75 },
        { extra: true, tone: 3, move: 'flash', pivot: [12, 10], fill: C(12, 10.25, 4) },
        ...rays.map((d, i) => ({ tone: 2, solidTone: 3, move: i ? (i < 3 ? 'r1' : 'r2') : 'r0', ...stroke(d, { width: 1.75 }) }))
      ],
      moves: {
        glow: [[0, {}], [30, { o: 0 }], [150, { o: 0 }], [200, {}], [500, {}]],
        flash: [[0, { o: 0 }], [150, { o: 0, s: .6 }, 'out'], [220, { o: .6, s: 1 }], [300, { o: .6 }], [400, { o: 0 }], [500, { o: 0 }]],
        r0: drawIn(180, 300), r1: drawIn(240, 360), r2: drawIn(300, 430)
      }
    });
  }

  /* wind */
  {
    const g1 = 'M3 8.5H11.25A2.5 2.5 0 1 0 8.75 6';
    const g2 = 'M2 12.5H18.25A2.75 2.75 0 1 0 15.5 9.75';
    const g3 = 'M3 16.5H13.5A2.5 2.5 0 1 1 11 19';
    const go = a => [[0, {}, 'in'], [a, { x: 5, o: 0 }], [a + 10, { o: 0, d: 0 }], [a + 40, { d: .12 }, 'out'], [a + 230, {}], [500, {}]];
    const fade = a => [[0, {}], [10, { o: 0 }], [a + 230, { o: 0 }], [a + 290, {}], [500, {}]];
    icon({
      name: 'wind', does: 'Gusts draw through from left to right', src: 'Lucide wind, redrawn',
      keys: 'air, breeze, weather, fan, airflow, gust, blow, cooling',
      parts: [
        { move: 'c0', body: C(11.25, 6, 2.5) },
        { move: 'c1', body: C(18.25, 9.75, 2.75) },
        { move: 'c2', body: C(13.5, 19, 2.5) },
        { move: 'w1', ...stroke(g2) },
        { tone: 2, move: 'w0', ...stroke(g1) },
        { tone: 3, move: 'w2', ...stroke(g3) }
      ],
      moves: { w0: go(80), w1: go(130), w2: go(180), c0: fade(80), c1: fade(130), c2: fade(180) }
    });
  }

  /* vibrate */
  {
    const phone = rect(7.5, 3.5, 16.5, 20.5, 2.5), slot = rect(10, 5.5, 14, 7, .75);
    const near = [4, 20].map(x => (s, b) => L([b ? 3.75 + (x - 4) * 1.03125 : x, 8], [b ? 3.75 + (x - 4) * 1.03125 : x, 16])), far = [1.25, 22.75].map(x => (s, b) => b ? '' : L([x, 10], [x, 14]));
    const out = (a, x) => [[0, {}], [30, { o: 0 }], [a, { o: 0, x: -x }, 'out'], [a + 90, {}], [a + 160, { x: x * .7, o: 0 }], [a + 170, { o: 0, x: -x }, 'out'], [a + 250, {}], [500, {}]];
    icon({
      name: 'vibrate', does: 'The phone buzzes left and right and the side marks leave outward', src: 'Lucide vibrate, redrawn',
      keys: 'haptics, buzz, vibration, silent, phone, rumble, feedback, shake',
      parts: [
        { move: 'buzz', parts: [
          { line: phone, body: phone, solid: phone, cuts: [{ d: slot }] },
          { tone: 2, style: 'line', line: L([11, 17.5], [13, 17.5]) },
          { tone: 2, tones: DUO, style: 'solid', solid: slot }
        ] },
        { tone: 2, move: 'nl', ...stroke(near[0], { width: 2 }) }, { tone: 2, move: 'nr', ...stroke(near[1], { width: 2 }) },
        { tone: 3, move: 'fl', ...stroke(far[0], { width: 1.5 }) }, { tone: 3, move: 'fr', ...stroke(far[1], { width: 1.5 }) }
      ],
      moves: {
        buzz: [[0, {}], [40, { x: -1.3 }], [90, { x: 1.3 }], [140, { x: -1.3 }], [190, { x: 1.3 }], [240, { x: -1 }], [290, { x: 1 }], [340, { x: -.5 }], [390, {}], [500, {}]],
        nl: out(60, -1.5), nr: out(60, 1.5), fl: out(130, -.75), fr: out(130, .75)
      }
    });
  }

  /* volume-keys */
  {
    const phone = rect(3.5, 2.5, 16.5, 21.5, 3);
    const plus = s => P([[9, 6], [11, 6], [11, 7.5], [12.5, 7.5], [12.5, 9.5], [11, 9.5], [11, 11], [9, 11], [9, 9.5], [7.5, 9.5], [7.5, 7.5], [9, 7.5]], R(s, .5));
    const minus = rect(7.5, 14.5, 12.5, 16.5, .75);
    const tab = y => (s, b) => box(16.5, y, b ? 20.75 : 19.75, y + 4.5, R(s, 1));
    const P1 = [10, 8.5], P2 = [10, 15.5];
    icon({
      name: 'volume-keys', does: 'The upper key goes in and the plus reacts, then the lower key and the minus', src: 'own',
      keys: 'side buttons, hardware keys, volume rocker, phone buttons, sound, shortcut, clicker',
      parts: [
        { line: phone, body: phone, solid: phone, cuts: [{ d: plus, move: 'plus', pivot: P1 }, { d: minus, move: 'minus', pivot: P2 }] },
        { tone: 2, style: 'line', move: 'plus', pivot: P1, line: L([8, 8.5], [12, 8.5]) + L([10, 6.5], [10, 10.5]) },
        { tone: 2, style: 'line', move: 'minus', pivot: P2, line: L([8, 15.5], [12, 15.5]) },
        { tone: 3, tones: DUO, style: 'solid', move: 'plus', pivot: P1, solid: plus },
        { tone: 3, tones: DUO, style: 'solid', move: 'minus', pivot: P2, solid: minus },
        { tone: 2, move: 'up', pivot: [16.5, 7.25], fill: tab(5) },
        { tone: 2, solidTone: 3, move: 'down', pivot: [16.5, 14.75], fill: tab(12.5) }
      ],
      moves: {
        up: [[0, {}], [20, {}, 'out'], [90, { sx: .3 }], [180, { sx: .3 }, 'io'], [240, {}], [500, {}]],
        plus: [[0, {}], [70, {}, 'out'], [140, { s: 1.4 }, 'io'], [240, {}], [500, {}]],
        down: [[0, {}], [250, {}, 'out'], [320, { sx: .3 }], [400, { sx: .3 }, 'io'], [460, {}], [500, {}]],
        minus: [[0, {}], [300, {}, 'out'], [370, { s: 1.4 }, 'io'], [480, {}], [500, {}]]
      }
    });
  }

  /* gift */
  {
    const lid = rect(3, 8, 21, 12, 1.25);
    const base = s => P([[5, 12], [5, 20.5], [19, 20.5], [19, 12]], R(s, 2), false);
    const bowL = 'M12 8C6 8 6 3 8.5 3S12 6 12 8';
    const bowR = 'M12 8C18 8 18 3 15.5 3S12 6 12 8';
    icon({
      name: 'gift', does: 'The lid lifts, the ribbon opens and the lid closes', src: 'Lucide gift, redrawn',
      keys: 'present, whats new, reward, surprise, bonus, birthday, box, offer',
      parts: [
        { line: base, body: rect(5, 12, 19, 20.5, 2) },
        { tone: 2, line: L([12, 12], [12, 20.5]) },
        { solid: rect(4.5, 13.25, 19.5, 21.5, 1.75), cuts: [{ d: box(10.75, 13.25, 13.25, 21.5) }] },
        { tone: 2, tones: DUO, solid: box(10.75, 13.25, 13.25, 21.5) },
        { move: 'lid', parts: [
          { line: lid, body: lid, solid: rect(2.5, 7.75, 21.5, 12, 1.25), cuts: [{ d: box(10.75, 7.75, 13.25, 12) }] },
          { tone: 2, line: L([12, 8], [12, 12]) },
          { tone: 2, tones: DUO, solid: box(10.75, 7.75, 13.25, 12) },
          { tone: 2, move: 'bl', pivot: [12, 8], ...stroke(bowL, { width: 1.75 }) },
          { tone: 2, move: 'br', pivot: [12, 8], ...stroke(bowR, { width: 1.75 }) }
        ] }
      ],
      moves: {
        lid: [[0, {}, 'out'], [160, { y: -2 }], [320, { y: -2 }, 'in'], [400, { y: .5 }, 'io'], [480, {}], [500, {}]],
        bl: [[0, {}], [90, {}, 'out'], [200, { r: -28, s: 1.05 }], [280, { r: -28, s: 1.05 }, 'io'], [390, {}], [500, {}]],
        br: [[0, {}], [90, {}, 'out'], [200, { r: 28, s: 1.05 }], [280, { r: 28, s: 1.05 }, 'io'], [390, {}], [500, {}]]
      }
    });
  }

  /* globe: the meridian travels as a flip book, so the stroke never stretches */
  {
    const face = C(12, 12, 9.25);
    const oval = (rx, ry = 9.25) => `M12 ${n(12 - ry)}C${n(12 + rx * 1.33)} ${n(12 - ry)} ${n(12 + rx * 1.33)} ${n(12 + ry)} 12 ${n(12 + ry)}C${n(12 - rx * 1.33)} ${n(12 + ry)} ${n(12 - rx * 1.33)} ${n(12 - ry)} 12 ${n(12 - ry)}Z`;
    const band = rx => oval(rx + .85, 8.5) + oval(-Math.max(rx - .85, 0), 7);
    const eq = L([2.75, 12], [21.25, 12]);
    const cutEq = box(3, 11.25, 7.15, 12.75) + box(8.85, 11.25, 15.15, 12.75) + box(16.85, 11.25, 21, 12.75);
    const frames = [['g1', 2, 70, 130], ['g2', 0, 130, 190], ['g3', 7.5, 190, 260], ['g4', 6, 260, 340]];
    icon({
      name: 'globe', does: 'The meridians travel round as the globe turns', src: 'Lucide globe',
      keys: 'world, web, internet, language, region, network, earth, website',
      parts: [
        { line: face, body: face },
        { tone: 2, line: eq },
        { tone: 2, move: 'rest', line: oval(4) },
        ...frames.map(([m, rx]) => ({ extra: true, tone: 2, move: m, line: rx ? oval(rx) : L([12, 2.75], [12, 21.25]) })),
        { solid: face, cuts: [{ d: cutEq }, { d: band(4), move: 'rest' },
          ...frames.map(([m, rx]) => ({ extra: true, move: m, d: rx ? band(Math.min(rx, 6)) : box(11.15, 3.5, 12.85, 10.5) + box(11.15, 13.5, 12.85, 20.5) }))] },
        { tone: 2, tones: DUO, style: 'solid', move: 'rest', solid: band(4) },
        { tone: 3, tones: DUO, style: 'solid', solid: cutEq }
      ],
      moves: { rest: away(70, 340), ...Object.fromEntries(frames.map(([m, , a, b]) => [m, during(a, b)])) }
    });
  }

  /* calendar-check */
  {
    const body = rect(3, 4.5, 21, 21.5, 3), page = rect(3, 10, 21, 21.5, 2);
    const tick = L([8.25, 15.5], [11, 18.25], [16, 13.25]);
    const cutTick = s => P([[7.25, 15.5], [8.75, 14], [11, 16.25], [15.25, 12], [16.75, 13.5], [11, 19.25]], R(s, .5));
    const hooks = L([8, 2], [8, 6.5]) + L([16, 2], [16, 6.5]);
    icon({
      name: 'calendar-check', does: 'A page flips over, then the tick draws', src: 'Lucide calendar-check, redrawn',
      keys: 'date, schedule, event done, updated, booked, appointment, planned, attendance',
      parts: [
        { line: body, body },
        { line: L([3, 10], [21, 10]) },
        { solid: body, cuts: [{ d: box(3, 8.25, 21, 9.75) }, { d: cutTick, move: 'gone' }, { extra: true, d: box(5, 18.75, 19, 20.25), move: 'leaf' }] },
        { tone: 2, ...stroke(hooks, { width: 2 }) },
        { tone: 2, style: 'line', move: 'tick', line: tick },
        { tone: 2, style: 'solid', tones: DUO, move: 'gone', solid: cutTick },
        { extra: true, tone: 3, move: 'flip', pivot: [12, 10], line: page },
      ],
      moves: {
        flip: [[0, { o: 0 }], [30, {}], [80, {}, 'in'], [250, { sy: .04 }], [270, { sy: .04, o: 0 }], [500, { o: 0 }]],
        tick: drawIn(270, 430),
        leaf: [[0, { o: 0 }], [30, {}], [80, {}, 'in'], [250, { y: -8 }], [270, { y: -8, o: 0 }], [500, { o: 0 }]],
        gone: [[0, {}], [30, { o: 0 }], [270, { o: 0 }], [380, {}], [500, {}]]
      }
    });
  }

  /* presenter */
  {
    const front = rect(10, 3.5, 22, 20.5, 2.5), mid = L([6, 5], [6, 19]), far = L([2, 7], [2, 17]);
    icon({
      name: 'presenter', does: 'The front slide shrinks into the bar behind and a new slide comes in', src: 'Lucide gallery-horizontal-end',
      keys: 'slides, presentation, next slide, deck, slideshow, clicker, keynote, talk',
      parts: [
        { move: 'front', line: front, body: front, solid: front },
        { extra: true, move: 'old', pivot: [16, 12], line: front, solid: front },
        { tone: 2, move: 'mid', ...stroke(mid, { width: 2.25 }) },
        { tone: 3, move: 'far', ...stroke(far, { width: 2.25 }) }
      ],
      moves: {
        front: [[0, {}], [10, { x: 15, o: 0 }], [130, { x: 15, o: 0 }], [132, { x: 14 }, 'out'], [380, { x: -.8 }, 'io'], [460, {}], [500, {}]],
        old: [[0, { o: 0 }], [10, {}, 'io'], [290, { x: -10, sx: .12, sy: .82 }], [292, { x: -10, sx: .12, sy: .82, o: 0 }], [500, { o: 0 }]],
        mid: [[0, {}, 'io'], [290, { x: -4, sy: .714 }], [292, {}], [500, {}]],
        far: [[0, {}, 'in'], [200, { x: -4, o: 0 }], [290, { o: 0 }], [292, {}], [500, {}]]
      }
    });
  }

  /* macro */
  {
    const l1 = L([3, 5], [21, 5]), l2 = L([3, 12], [10.5, 12]), l3 = L([3, 19], [10.5, 19]);
    const play = tri([14, 11.5], [20, 15.5], [14, 19.5], 1);
    icon({
      name: 'macro', does: 'Three lines draw in turn, then the play mark slides in and fills', src: 'Lucide list-video',
      keys: 'script, automation, sequence, run list, shortcut, routine, commands, playlist',
      parts: [
        { body: rect(1.25, 2, 22.75, 22, 3.5) },
        { move: 'd1', ...stroke(l1),  },
        { move: 'd2', ...stroke(l2) },
        { move: 'd3', ...stroke(l3) },
        { tone: 2, move: 'go', ...stroke(play, { width: 1.5 }) },
        { tone: 2, move: 'full', fill: play }
      ],
      moves: {
        d1: drawIn(40, 140), d2: drawIn(110, 210), d3: drawIn(180, 280),
        go: [[0, {}], [20, { o: 0 }], [270, { o: 0, x: -11 }], [290, { x: -11 }, 'out'], [420, { x: .7 }, 'io'], [480, {}], [500, {}]],
        full: [[0, {}], [20, { o: 0 }], [410, { o: 0 }], [460, {}], [500, {}]]
      }
    });
  }

  /* rocket */
  {
    const hull = s => s ? 'M9 12Q12 4.5 22 2Q19.5 11.5 12 15Z' : 'M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2Z';
    const fin1 = s => s ? 'M8.5 12.5H3.5L6.5 7.5L12 7.5' : 'M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05';
    const fin2 = s => s ? 'M11.5 15.5V20.5L16.5 17.5V12' : 'M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5';
    const flame = s => s ? 'M4.5 16.5Q2.5 18.5 2 22Q5.5 21.5 7.5 19.5Q9 17.5 7.4 16.6Q6 15.75 4.5 16.5Z' : 'M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09Z';
    const win = C(15.75, 8.25, 1.75);
    icon({
      name: 'rocket', does: 'The rocket lifts off with a flame and comes back', src: 'Lucide rocket, redrawn',
      keys: 'launch, boost, startup, ship, deploy, speed, space, liftoff',
      parts: [
        { move: 'fly', parts: [
          { line: hull, body: hull, solid: hull, cuts: [{ d: win }] },
          { tone: 2, style: 'line', line: (s, b) => b ? '' : win },
          { tone: 2, tones: DUO, style: 'solid', solid: win },
          { tone: 2, line: (s, b) => b ? '' : fin1(s), solid: s => fin1(s) + 'Z' },
          { tone: 2, style: 'line', fill: (s, b) => b ? fin1(s) + 'Z' : '' },
          { tone: 2, line: (s, b) => b ? '' : fin2(s), solid: s => fin2(s) + 'Z' },
          { tone: 2, style: 'line', fill: (s, b) => b ? fin2(s) + 'Z' : '' },
          { solidTone: 3, move: 'fire', pivot: [7, 17], line: flame, body: flame, solid: flame }
        ] }
      ],
      moves: {
        fly: [[0, {}, 'io'], [90, { x: -.5, y: .5 }, 'in'], [250, { x: 21, y: -21 }], [252, { x: 21, y: -21, o: 0 }], [268, { x: -19, y: 19, o: 0 }], [270, { x: -19, y: 19 }, 'out'], [430, { x: .8, y: -.8 }, 'io'], [500, {}]],
        fire: [[0, {}], [90, { s: .5 }, 'out'], [150, { s: 1.1 }], [200, { s: 1.05 }], [250, { s: 1.2 }], [300, { s: 1.05 }], [370, { s: 1.15 }], [450, { s: .8 }], [500, {}]]
      }
    });
  }
}
