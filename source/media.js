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

  /* play: pressed like a real button */
  {
    const t = tri([6.5, 4], [20, 12], [6.5, 20], 2);
    const top = s => P([[6.5, 4, R(s, 2)], [20, 12, R(s, 2)], [6.5, 12, 0]], R(s, 2));
    const low = s => P([[6.5, 12, 0], [20, 12, R(s, 2)], [6.5, 20, R(s, 2)]], R(s, 2));
    icon({
      name: 'play', does: 'The triangle is pressed in and springs back like a play button', src: 'Lucide play, redrawn',
      keys: 'start, run, resume, video, media, begin, watch, player',
      act: 600,
      parts: [
        { move: 'press', pivot: [11, 12], parts: [
          { line: t, body: t },
          { tone: 3, tones: ['tritone'], style: 'line', fill: low },
          { tones: ['normal'], solid: t },
          { tones: DUO, solid: top },
          { tone: 2, tones: DUO, solid: low }
        ] }
      ],
      moves: { press: [[0, {}, 'io'], [180, { s: .82 }, 'io'], [390, { s: 1.08 }, 'io'], [600, {}]] }
    });
  }

  /* a shape at rest that becomes another, holds and comes back */
  const become = to => [[0, {}, 'io'], [380, { m: to }], [640, { m: to }, 'io'], [1020, {}], [1100, {}]];

  /* pause: each bar becomes its half of the play triangle */
  {
    const a = rect(5.5, 4, 10, 20, 1.5), b = rect(14, 4, 18.5, 20, 1.5);
    const h1 = s => P([[6, 4], [11.5, 7.44], [11.5, 16.56], [6, 20]], R(s, 1.25));
    /* the point is written twice so that both shapes have four corners */
    const h2 = s => P([[11.5, 7.44], [18.8, 12], [18.8, 12.01], [11.5, 16.56]], R(s, 1.25));
    icon({
      name: 'pause', does: 'The bars turn into the play triangle and back', src: 'Lucide pause',
      keys: 'hold, wait, break, media, video, suspend, freeze, player',
      act: 1100,
      parts: [
        { move: 'left', line: a, body: a, solid: a },
        { solidTone: 2, move: 'right', line: b, body: b, solid: b }
      ],
      moves: { left: become(h1), right: become(h2) }
    });
  }

  /* stop: the square becomes the play triangle */
  {
    const sq = rect(4.5, 4.5, 19.5, 19.5, 3);
    const upper = s => P([[4.5, 4.5], [19.5, 4.5], [19.5, 19.5]], R(s, 2.5));
    const lower = s => P([[4.5, 4.5], [19.5, 19.5], [4.5, 19.5]], R(s, 2.5));
    const whole = s => P([[6.5, 4], [20, 12], [20, 12.01], [6.5, 20]], R(s, 2));
    const top = s => P([[6.5, 4], [20, 12], [6.5, 12]], R(s, 1));
    const bottom = s => P([[6.5, 12], [20, 12], [6.5, 20]], R(s, 1));
    icon({
      name: 'stop', does: 'The square turns into the play triangle and back', src: 'Lucide square, redrawn',
      keys: 'halt, end, finish, media, recording, square, terminate, player',
      act: 1100,
      parts: [
        { move: 'whole', line: sq, body: sq },
        { tone: 3, tones: ['tritone'], style: 'line', move: 'bottom', fill: lower },
        { tones: ['normal'], move: 'whole', solid: sq },
        { tones: DUO, move: 'top', solid: upper },
        { tone: 2, tones: DUO, move: 'bottom', solid: lower }
      ],
      moves: { whole: become(whole), top: become(top), bottom: become(bottom) }
    });
  }

  /* previous, next */
  for (const [name, dir, does, keys] of [
    ['previous', -1, 'The triangle pushes left against the bar, which gives and springs back', 'back, skip back, rewind, last track, media, previous track, start'],
    ['next', 1, 'The triangle pushes right against the bar, which gives and springs back', 'skip, forward, next track, media, advance, following, skip ahead']
  ]) {
    const X = x => 12 + dir * (x - 12);
    const t = tri([X(5), 4.5], [X(16), 12], [X(5), 19.5], 1.75);
    const end = L([X(19), 5], [X(19), 19]);
    icon({
      name, does, src: dir < 0 ? 'Lucide skip-back' : 'Lucide skip-forward', keys,
      act: 700,
      parts: [
        { move: 'push', line: t, body: t, solid: t },
        { tone: 2, move: 'bar', line: end, solid: end, width: 2.75 }
      ],
      moves: {
        push: [[0, {}, 'io'], [180, { x: 2.2 * dir }, 'io'], [280, { x: 2.5 * dir }, 'io'], [440, { x: -.7 * dir }, 'io'], [570, { x: .2 * dir }, 'io'], [700, {}]],
        bar: [[0, {}], [90, {}, 'out'], [280, { x: 2.3 * dir }, 'io'], [440, { x: -.6 * dir }, 'io'], [570, { x: .15 * dir }, 'io'], [700, {}]]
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
      name: 'volume-mute', does: 'The cross folds away, a sound arc leaves, then the cross snaps back', src: 'Lucide volume-x',
      keys: 'mute, silent, no sound, speaker off, quiet, audio off, volume off',
      act: 800,
      parts: [
        { move: 'cone', pivot: [2.5, 12], line: horn, body: horn, solid: horn },
        { tone: 2, move: 's1', pivot: [18.5, 12], ...stroke(x1) },
        { tone: 2, move: 's2', pivot: [18.5, 12], ...stroke(x2) },
        { extra: true, tone: 3, move: 'last', pivot: [12, 12], ...stroke(arc1) }
      ],
      moves: {
        cone: [[0, {}], [220, {}, 'out'], [300, { sx: 1.07 }, 'io'], [430, {}], [800, {}]],
        s1: [[0, {}, 'io'], [170, { r: 45, s: .45 }, 'in'], [220, { r: 45, s: .05, o: 0 }], [450, { r: 45, s: .05, o: 0 }, 'out'], [500, { r: 30, s: .65 }, 'out'], [620, { r: -4, s: 1.04 }, 'io'], [740, {}], [800, {}]],
        s2: [[0, {}, 'io'], [170, { r: -45, s: .45 }, 'in'], [220, { r: -45, s: .05, o: 0 }], [450, { r: -45, s: .05, o: 0 }, 'out'], [500, { r: -30, s: .65 }, 'out'], [620, { r: 4, s: 1.04 }, 'io'], [740, {}], [800, {}]],
        last: [[0, { o: 0 }], [200, { o: 0, x: -2.5, s: .7 }, 'out'], [260, { o: 1, x: -.5, s: .9 }, 'io'], [410, { o: 1, x: 2.5, s: 1.05 }, 'in'], [490, { o: 0, x: 3.8, s: 1.1 }], [510, { o: 0 }], [800, { o: 0 }]]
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
    const waves = 'M4.25 7.5Q2.5 11 4.25 14.5M19.75 7.5Q21.5 11 19.75 14.5';
    icon({
      name: 'mic-off', does: 'The slash pulls back, the microphone picks up sound, then the slash strikes again', src: 'Lucide mic-off, redrawn',
      keys: 'mute, microphone off, silent, voice off, no audio, unmute, record',
      act: 900,
      parts: [
        { move: 'mic', pivot: [12, 11], parts: [
          { line: cap, body: cap },
          { line: stand + legs },
          { solid: topHalf + lowHalf },
          { solid: 'M5.5 11a6.5 6.5 0 0 0 9.6 5.7M18.5 11a6.5 6.5 0 0 1-.4 2.3', width: 2.25 },
          { solid: legs, width: 2.25 },
          { extra: true, style: 'solid', move: 'whole', solid: cap },
          { extra: true, style: 'solid', move: 'whole', solid: stand, width: 2.25 }
        ] },
        { extra: true, tone: 2, move: 'waves', pivot: [12, 11], ...stroke(waves, { width: 1.75 }) },
        { tone: 2, move: 'slash', pivot: [3.5, 3.5], ...stroke(slash) }
      ],
      moves: {
        slash: [[0, {}, 'in'], [180, { d: .05 }], [200, { d: 0, o: 0 }], [520, { d: 0, o: 0 }, 'out'], [550, { d: .15, o: 1 }, 'out'], [720, { d: 1, s: 1.07 }, 'io'], [850, {}], [900, {}]],
        whole: [[0, { o: 0 }], [110, { o: 0 }], [160, { o: 1 }], [590, { o: 1 }], [650, { o: 0 }], [900, { o: 0 }]],
        mic: [[0, {}], [210, {}, 'io'], [290, { s: 1.045 }, 'io'], [370, { s: .98 }, 'io'], [450, { s: 1.04 }, 'io'], [530, {}], [900, {}]],
        waves: [[0, { o: 0 }], [210, { o: 0, sx: .88 }], [260, { o: 1, sx: 1.06 }, 'io'], [340, { o: .45, sx: .95 }, 'io'], [430, { o: 1, sx: 1.08 }, 'io'], [510, { o: 0, sx: 1.1 }], [530, { o: 0 }], [900, { o: 0 }]]
      }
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
    const wave = 'M20.5 6.5Q22 9 20.5 11.5';
    icon({
      name: 'hide-media', does: 'The slash pulls back, the note dances, then the slash strikes again', src: 'Lucide music, redrawn',
      keys: 'hide player, music off, no media, private, disable music, hidden, mute',
      act: 900,
      parts: [
        { move: 'note', pivot: [12, 13], parts: [
          { line: head, body: head, solid: head },
          { tone: 2, ...stroke(stem) }
        ] },
        { extra: true, tone: 2, move: 'wave', pivot: [20, 9], ...stroke(wave, { width: 1.75 }) },
        { tone: 3, solidTone: 1, move: 'slash', pivot: [3.5, 3.5], ...stroke(slash) }
      ],
      moves: {
        slash: [[0, {}, 'in'], [180, { d: .05 }], [200, { d: 0, o: 0 }], [520, { d: 0, o: 0 }, 'out'], [550, { d: .15, o: 1 }, 'out'], [720, { d: 1, s: 1.07 }, 'io'], [850, {}], [900, {}]],
        note: [[0, {}], [190, {}, 'io'], [280, { k: 6, y: -.5 }, 'io'], [380, { k: -6, y: .1 }, 'io'], [470, { k: 3, y: -.25 }, 'io'], [540, {}], [900, {}]],
        wave: [[0, { o: 0 }], [210, { o: 0, x: -.6 }], [260, { o: 1, x: .2 }, 'io'], [360, { o: .5, x: -.1 }, 'io'], [450, { o: 1, x: .3 }, 'io'], [520, { o: 0, x: .4 }], [540, { o: 0 }], [900, { o: 0 }]]
      }
    });
  }

  /* image */
  {
    const frame = rect(2.5, 4, 21.5, 20, 3), sun = C(8.5, 9, 2);
    const hill = s => P([[4.5, 17.5], [9.5, 12.5], [12, 15], [15.5, 11], [19.5, 17.5]], R(s, .75));
    const ridge = s => P([[5, 18], [9.5, 14], [12, 16], [16, 11.5], [21.5, 16.5]], R(s, 1.5), false);
    icon({
      name: 'image', does: 'The sun sinks behind the hills and rises again', src: 'Lucide image, redrawn',
      keys: 'picture, photo, gallery, wallpaper, artwork, thumbnail, landscape, media',
      act: 800,
      parts: [
        { line: frame, body: frame, solid: frame, cuts: [{ d: sun, move: 'sun', pivot: [8.5, 9] }, { d: hill }] },
        { tone: 2, line: ridge },
        { tone: 3, move: 'sun', pivot: [8.5, 9], style: 'line', fill: sun },
        { tone: 2, tones: DUO, solid: hill },
        { tone: 3, tones: DUO, move: 'sun', pivot: [8.5, 9], solid: sun }
      ],
      moves: { sun: [[0, {}, 'io'], [170, { y: 3.5, s: .95 }, 'in'], [260, { y: 6, s: .85, o: 0 }], [380, { y: 6, s: .85, o: 0 }, 'out'], [480, { y: 3.5, s: .95 }, 'io'], [680, { y: -.7, s: 1.08 }, 'io'], [800, {}]] }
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
      name: 'moon', does: 'The moon rocks like a cradle and the two stars twinkle in turn', src: 'Lucide moon, redrawn',
      keys: 'night, dark mode, sleep, do not disturb, crescent, evening, lunar',
      act: 800,
      parts: [
        { move: 'rock', pivot: [11.5, 13], parts: [
          { line: moon, body: moon, solid: moon },
          { solid: s => s ? '' : moon, width: .75 }
        ] },
        { tone: 2, move: 's1', pivot: [15, 5.5], fill: C(15, 5.5, 1.5) },
        { tone: 2, solidTone: 3, move: 's2', pivot: [20, 9.75], fill: C(20, 9.75, 1.15) }
      ],
      moves: {
        rock: [[0, {}, 'io'], [180, { r: -12 }, 'io'], [400, { r: 10 }, 'io'], [600, { r: -5 }, 'io'], [740, { r: 2 }, 'io'], [800, {}]],
        s1: [[0, {}], [120, {}, 'io'], [220, { s: .45, o: .35 }, 'out'], [330, { s: 1.35 }, 'io'], [450, {}], [800, {}]],
        s2: [[0, {}], [280, {}, 'io'], [380, { s: .45, o: .35 }, 'out'], [490, { s: 1.35 }, 'io'], [620, {}], [800, {}]]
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
    const breath = i => {
      const t = (i * 45 - 90) * Math.PI / 180, cx = Math.cos(t), sy = Math.sin(t);
      return [
        [0, {}, 'out'],
        [120, { x: n(-.35 * cx), y: n(-.35 * sy) }, 'io'],
        [260, { x: n(.55 * cx), y: n(.55 * sy) }, 'io'],
        [480, { x: n(-1.6 * cx), y: n(-1.6 * sy) }, 'io'],
        [698, {}],
        [700, {}]
      ];
    };
    icon({
      name: 'sun', does: 'The ring of rays turns one step while the rays breathe out and in', src: 'Lucide sun',
      keys: 'light, day, brightness, light mode, sunny, weather, daytime',
      act: 700,
      parts: [
        { line: disc, body: disc, solid: disc },
        { move: 'turn', pivot: [12, 12], parts: rays.map((d, i) => ({ tone: i % 2 ? 3 : 2, move: 'b' + i, ...stroke(d) })) }
      ],
      moves: {
        turn: [[0, {}, 'out'], [120, { r: 18 }, 'io'], [260, { r: 24 }, 'io'], [480, { r: 49 }, 'io'], [698, { r: 45 }], [700, {}]],
        ...Object.fromEntries(rays.map((_, i) => ['b' + i, breath(i)]))
      }
    });
  }

  /* bulb */
  {
    const glass = s => s ? 'M12 4.5A5.75 5.75 0 0 0 8.5 14.75L9.5 16.5H14.5L15.5 14.75A5.75 5.75 0 0 0 12 4.5Z'
      : 'M12 4.5A5.75 5.75 0 0 0 8.5 14.75C9.2 15.3 9.5 15.8 9.5 16.5H14.5C14.5 15.8 14.8 15.3 15.5 14.75A5.75 5.75 0 0 0 12 4.5Z';
    const glint = 'M9.5 10.25A2.75 2.75 0 0 1 12 7.75';
    const rays = [s => s ? L([12, .5], [12, 3]) : L([12, 1.25], [12, 2.5]), L([4, 2.75], [5.75, 4.5]), L([20, 2.75], [18.25, 4.5]), L([1.5, 10.25], [3.75, 10.25]), L([22.5, 10.25], [20.25, 10.25])];
    const ray = (ix, iy, over) => [
      [0, {}, 'out'],
      [160, { x: ix * 2, y: iy * 2, d: 2.05 }],
      [180, { x: ix * 2, y: iy * 2, d: 2.05, o: 0 }],
      [520, { x: ix * 2, y: iy * 2, d: 2.05, o: 0 }, 'out'],
      [545, { x: ix * 1.7, y: iy * 1.7, d: 1.85, o: 1 }, 'out'],
      [730, over ? { x: ix * -.35, y: iy * -.35 } : { x: ix * .75, y: iy * .75, d: 1.05 }, 'io'],
      [835, over ? {} : { x: ix * .65, y: iy * .65, d: 1.05 }, 'io'],
      [900, {}]
    ];
    icon({
      name: 'bulb', does: 'The light goes off, flickers, and comes back on as the rays push out', src: 'Lucide lightbulb, redrawn',
      keys: 'light, idea, lamp, tip, hint, brightness, lights on, smart home',
      act: 900,
      parts: [
        { line: glass, body: glass },
        { solid: glass, cuts: [{ d: 'M8.9 10.3A3.1 3.1 0 0 1 12 7.2V8.8A1.5 1.5 0 0 0 10.5 10.3Z', move: 'glow' }] },
        { tone: 2, style: 'line', move: 'glow', line: (s, b) => b ? '' : glint },
        { tone: 2, line: (s, b) => b ? L([9.5, 20.75], [14.5, 20.75]) : L([9.5, 19.25], [14.5, 19.25]) + L([10.5, 22.5], [13.5, 22.5]), solid: L([9.5, 19.25], [14.5, 19.25]) + L([10.5, 22.25], [13.5, 22.25]), width: 1.75 },
        { extra: true, tone: 3, move: 'flash', pivot: [12, 10], fill: C(12, 10.25, 4) },
        ...rays.map((d, i) => ({ tone: 2, solidTone: 3, move: 'r' + i, ...stroke(d, { width: 1.75 }) }))
      ],
      moves: {
        glow: [[0, {}], [160, { o: 0 }], [220, { o: 0 }], [260, { o: .5 }], [310, { o: .05 }], [370, { o: .85 }], [430, { o: .05 }], [500, { o: .05 }, 'out'], [570, {}], [900, {}]],
        flash: [[0, { o: 0 }], [220, { o: 0, s: .75 }], [260, { o: .35, s: .85 }], [310, { o: .05, s: .75 }], [370, { o: .5, s: .95 }], [430, { o: .05, s: .75 }], [500, { o: 0, s: .75 }, 'out'], [570, { o: .7, s: 1.08 }], [700, { o: .4 }], [830, { o: 0 }], [900, { o: 0 }]],
        r0: ray(0, 1, false), r1: ray(1, 1, true), r2: ray(-1, 1, true), r3: ray(1, 0, false), r4: ray(-1, 0, false)
      }
    });
  }

  /* wind */
  {
    const g1 = 'M3 8.5H11.25A2.5 2.5 0 1 0 8.75 6';
    const g2 = 'M2 12.5H18.25A2.75 2.75 0 1 0 15.5 9.75';
    const g3 = 'M3 16.5H13.5A2.5 2.5 0 1 1 11 19';
    const run = a => (a ? [[0, {}], [a, {}, 'in']] : [[0, {}, 'in']]).concat([[a + 180, { d: 1.97 }], [a + 195, { d: 2.05, o: 0 }], [a + 225, { d: 0, o: 0 }], [a + 255, { d: .12, o: 1 }, 'out'], [a + 490, {}], [850, {}]]);
    const curl = a => [[0, {}], [a + 120, {}], [a + 200, { o: 0 }], [a + 410, { o: 0 }], [a + 490, {}], [850, {}]];
    icon({
      name: 'wind', does: 'Each gust runs out at its curl and the next follows in, one line after another', src: 'Lucide wind, redrawn',
      keys: 'air, breeze, weather, fan, airflow, gust, blow, cooling',
      act: 850,
      parts: [
        { move: 'c0', body: C(11.25, 6, 2.5) },
        { move: 'c1', body: C(18.25, 9.75, 2.75) },
        { move: 'c2', body: C(13.5, 19, 2.5) },
        { move: 'w1', ...stroke(g2) },
        { tone: 2, move: 'w0', ...stroke(g1) },
        { tone: 3, move: 'w2', ...stroke(g3) }
      ],
      moves: { w0: run(0), w1: run(130), w2: run(260), c0: curl(0), c1: curl(130), c2: curl(260) }
    });
  }

  /* vibrate */
  {
    const phone = rect(7.5, 3.5, 16.5, 20.5, 2.5), slot = rect(10, 5.5, 14, 7, .75);
    const near = [4, 20].map(x => (s, b) => L([b ? 3.75 + (x - 4) * 1.03125 : x, 8], [b ? 3.75 + (x - 4) * 1.03125 : x, 16])), far = [1.25, 22.75].map(x => (s, b) => b ? '' : L([x, 10], [x, 14]));
    const beat = (d, dir) => [[0, {}], [d, {}, 'out'], [d + 90, { x: dir, sy: 1.12 }, 'io'], [d + 200, {}], [d + 290, { x: dir * .75, sy: 1.08 }, 'io'], [d + 410, {}], [700, {}]];
    icon({
      name: 'vibrate', does: 'The phone buzzes and the side marks beat outward', src: 'Lucide vibrate, redrawn',
      keys: 'haptics, buzz, vibration, silent, phone, rumble, feedback, shake',
      act: 700,
      parts: [
        { move: 'buzz', parts: [
          { line: phone, body: phone, solid: phone, cuts: [{ d: slot }] },
          { tone: 2, style: 'line', line: L([11, 17.5], [13, 17.5]) },
          { tone: 2, tones: DUO, style: 'solid', solid: slot }
        ] },
        { tone: 2, move: 'nl', pivot: [4, 12], ...stroke(near[0], { width: 2 }) }, { tone: 2, move: 'nr', pivot: [20, 12], ...stroke(near[1], { width: 2 }) },
        { tone: 3, move: 'fl', pivot: [1.25, 12], ...stroke(far[0], { width: 1.5 }) }, { tone: 3, move: 'fr', pivot: [22.75, 12], ...stroke(far[1], { width: 1.5 }) }
      ],
      moves: {
        buzz: [[0, {}, 'io'], [55, { x: -1.1 }, 'io'], [120, { x: 1.1 }, 'io'], [185, { x: -1.1 }, 'io'], [250, { x: 1.1 }, 'io'], [320, { x: -.85 }, 'io'], [390, { x: .85 }, 'io'], [465, { x: -.45 }, 'io'], [540, { x: .25 }, 'io'], [630, {}], [700, {}]],
        nl: beat(40, -1.25), nr: beat(40, 1.25), fl: beat(110, -.7), fr: beat(110, .7)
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
    const arm1 = s => P([[7.25, 15.5], [8.75, 14], [11, 16.25, 0], [11, 19.25, 0]], R(s, .5));
    const arm2 = s => P([[11, 16.25, 0], [15.25, 12], [16.75, 13.5], [11, 19.25, 0]], R(s, .5));
    const hooks = L([8, 2], [8, 6.5]) + L([16, 2], [16, 6.5]);
    icon({
      name: 'calendar-check', does: 'The page with its tick turns up and over, then the new page\'s tick strikes', src: 'Lucide calendar-check, redrawn',
      keys: 'date, schedule, event done, updated, booked, appointment, planned, attendance',
      act: 950,
      parts: [
        { line: body, body },
        { line: L([3, 10], [21, 10]) },
        { solid: body, cuts: [
          { d: box(3, 8.25, 21, 9.75) },
          { d: cutTick, move: 'gone', pivot: [12, 10] },
          { extra: true, d: box(5, 18.75, 19, 20.25), move: 'leaf' },
          { extra: true, d: rect(4.25, 10, 19.75, 20.5, 1.5), move: 'flipOver', pivot: [12, 10] },
          { extra: true, d: arm1, move: 'st1', pivot: [8, 14.75] },
          { extra: true, d: arm2, move: 'st2', pivot: [11, 17.75] }
        ] },
        { tone: 2, ...stroke(hooks, { width: 2 }) },
        { tone: 2, style: 'line', move: 'tick', pivot: [12, 10], line: tick },
        { tone: 2, style: 'solid', tones: DUO, move: 'gone', pivot: [12, 10], solid: cutTick },
        { extra: true, tone: 2, style: 'solid', tones: DUO, move: 'st1', pivot: [8, 14.75], solid: arm1 },
        { extra: true, tone: 2, style: 'solid', tones: DUO, move: 'st2', pivot: [11, 17.75], solid: arm2 },
        { extra: true, tone: 3, style: 'line', move: 'flipLine', pivot: [12, 10], line: page },
        { extra: true, tone: 3, solidTone: 1, style: 'solid', move: 'flipOver', pivot: [12, 10], solid: page, width: 1.75 },
        { extra: true, tone: 2, style: 'solid', move: 'flipOver', pivot: [12, 10], solid: cutTick }
      ],
      moves: {
        flipLine: [[0, { o: 0 }], [30, { o: 1 }], [80, {}, 'in'], [220, { sy: .02 }], [360, { sy: -.65 }], [430, { sy: -.65, o: 0 }], [450, { o: 0 }], [950, { o: 0 }]],
        flipOver: [[0, { o: 0 }], [215, { o: 0, sy: .02 }], [220, { o: 1, sy: .02 }, 'out'], [360, { o: 1, sy: -.65 }], [430, { o: 0, sy: -.65 }], [450, { o: 0 }], [950, { o: 0 }]],
        tick: [[0, {}, 'in'], [220, { sy: .02 }], [360, { sy: -.65 }], [430, { sy: -.65, o: 0 }], [460, { o: 0, d: 0 }], [510, { o: 1, d: .12 }, 'out'], [720, { s: 1.07 }, 'io'], [860, {}], [950, {}]],
        leaf: [[0, { o: 0 }], [20, { o: 1 }], [220, { y: -9.5 }], [240, { y: -9.5, o: 0 }], [260, { o: 0 }], [950, { o: 0 }]],
        gone: [[0, {}, 'in'], [220, { sy: .02 }], [240, { sy: .02, o: 0 }], [780, { o: 0 }], [782, {}], [950, {}]],
        st1: [[0, { o: 0 }], [460, { o: 0, s: .1 }], [485, { o: 1, s: .25 }, 'out'], [585, { o: 1 }], [780, { o: 1 }], [782, { o: 0 }], [950, { o: 0 }]],
        st2: [[0, { o: 0 }], [565, { o: 0, s: .1 }], [585, { o: 1, s: .25 }, 'out'], [710, { o: 1, s: 1.08 }, 'io'], [780, { o: 1 }], [782, { o: 0 }], [950, { o: 0 }]]
      }
    });
  }

  /* presenter */
  {
    const front = rect(10, 3.5, 22, 20.5, 2.5), mid = L([6, 5], [6, 19]), far = L([2, 7], [2, 17]);
    icon({
      name: 'presenter', does: 'The front slide moves left behind the bars as the next one comes forward', src: 'Lucide gallery-horizontal-end',
      keys: 'slides, presentation, next slide, deck, slideshow, clicker, keynote, talk',
      act: 850,
      parts: [
        { move: 'front', pivot: [16, 12], line: front, body: front, solid: front },
        { extra: true, move: 'next', pivot: [16, 12], line: front, solid: front },
        { tone: 2, move: 'mid', pivot: [6, 12], ...stroke(mid, { width: 2.25 }) },
        { tone: 3, move: 'far', pivot: [2, 12], ...stroke(far, { width: 2.25 }) }
      ],
      moves: {
        front: [[0, {}, 'io'], [340, { x: -11.5, sx: .15, sy: .58 }, 'in'], [390, { x: -11.5, sx: .15, sy: .58, o: 0 }], [630, { o: 0 }], [665, {}], [850, {}]],
        next: [[0, { o: 0 }], [190, { o: 0, x: -9, sx: .16, sy: .82 }], [230, { x: -9, sx: .16, sy: .82 }, 'out'], [560, { x: -.2, sx: .97, sy: 1.03 }, 'io'], [665, {}], [690, { o: 0 }], [850, { o: 0 }]],
        mid: [[0, {}], [200, {}, 'io'], [460, { x: 2.2, sy: 1.08 }, 'io'], [740, {}], [850, {}]],
        far: [[0, {}], [220, {}, 'io'], [480, { x: 2.2, sy: 1.15 }, 'io'], [760, {}], [850, {}]]
      }
    });
  }

  /* macro */
  {
    const l1 = L([3, 5], [21, 5]), l2 = L([3, 12], [10.5, 12]), l3 = L([3, 19], [10.5, 19]);
    const play = tri([14, 11.5], [20, 15.5], [14, 19.5], 1);
    icon({
      name: 'macro', does: 'The three lines press in turn like steps being played, then the play mark is pressed', src: 'Lucide list-video',
      keys: 'script, automation, sequence, run list, shortcut, routine, commands, playlist',
      act: 850,
      parts: [
        { body: rect(1.25, 2, 22.75, 22, 3.5) },
        { move: 'd1', pivot: [12, 5], ...stroke(l1) },
        { move: 'd2', pivot: [6.75, 12], ...stroke(l2) },
        { move: 'd3', pivot: [6.75, 19], ...stroke(l3) },
        { move: 'play', pivot: [16.5, 15.5], parts: [
          { tone: 2, ...stroke(play, { width: 1.5 }) },
          { tone: 2, fill: play }
        ] }
      ],
      moves: {
        d1: [[0, {}, 'out'], [90, { y: 1, sx: .92 }, 'io'], [210, { y: -.25, sx: 1.03 }, 'io'], [300, {}], [850, {}]],
        d2: [[0, {}], [140, {}, 'out'], [230, { y: 1, sx: .9 }, 'io'], [350, { y: -.25, sx: 1.03 }, 'io'], [440, {}], [850, {}]],
        d3: [[0, {}], [280, {}, 'out'], [370, { y: 1, sx: .9 }, 'io'], [490, { y: -.25, sx: 1.03 }, 'io'], [580, {}], [850, {}]],
        play: [[0, {}], [450, {}, 'io'], [570, { s: .78 }, 'io'], [720, { s: 1.08 }, 'io'], [830, {}], [850, {}]]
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
