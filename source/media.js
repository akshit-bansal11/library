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
    const small = 'M20.5 10V5L22 6.5';
    
  }

  /* play: pressed like a real button */
  {
    const t = tri([6.5, 4], [20, 12], [6.5, 20], 2);
    const top = s => P([[6.5, 4, R(s, 2)], [20, 12, R(s, 2)], [6.5, 12, 0]], R(s, 2));
    const low = s => P([[6.5, 12, 0], [20, 12, R(s, 2)], [6.5, 20, R(s, 2)]], R(s, 2));
    
  }

  /* a shape at rest that becomes another, holds and comes back */
  const become = to => [[0, {}, 'io'], [380, { m: to }], [640, { m: to }, 'io'], [1020, {}], [1100, {}]];

  /* pause: each bar becomes its half of the play triangle */

  /* stop: the square becomes the play triangle */
  {
    const sq = rect(4.5, 4.5, 19.5, 19.5, 3);
    const upper = s => P([[4.5, 4.5], [19.5, 4.5], [19.5, 19.5]], R(s, 2.5));
    const lower = s => P([[4.5, 4.5], [19.5, 19.5], [4.5, 19.5]], R(s, 2.5));
    const whole = s => P([[6.5, 4], [20, 12], [20, 12.01], [6.5, 20]], R(s, 2));
    const top = s => P([[6.5, 4], [20, 12], [6.5, 12]], R(s, 1));
    const bottom = s => P([[6.5, 12], [20, 12], [6.5, 20]], R(s, 1));
    
  }

  /* previous, next */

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

  /* mic-off: in solid the capsule and stand are broken where the slash passes */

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

  /* image */
  {
    const frame = rect(2.5, 4, 21.5, 20, 3), sun = C(8.5, 9, 2);
    const hill = s => P([[4.5, 17.5], [9.5, 12.5], [12, 15], [15.5, 11], [19.5, 17.5]], R(s, .75));
    const ridge = s => P([[5, 18], [9.5, 14], [12, 16], [16, 11.5], [21.5, 16.5]], R(s, 1.5), false);
    
  }

  /* clock */
  {
    const face = C(12, 12, 9.25);
    const min = L([12, 12], [12, 6]), hr = L([12, 12], [16, 14.25]);
    
  }

  /* moon */

  /* sun */

  /* bulb */
  {
    const glass = s => s ? 'M12 4.5A5.75 5.75 0 0 0 8.5 14.75L9.5 16.5H14.5L15.5 14.75A5.75 5.75 0 0 0 12 4.5Z'
      : 'M12 4.5A5.75 5.75 0 0 0 8.5 14.75C9.2 15.3 9.5 15.8 9.5 16.5H14.5C14.5 15.8 14.8 15.3 15.5 14.75A5.75 5.75 0 0 0 12 4.5Z';
    const glint = 'M9.5 10.25A2.75 2.75 0 0 1 12 7.75';
    const rays = [s => s ? L([12, .5], [12, 3]) : L([12, 1.75], [12, 2.25]), L([4, 2.75], [5.75, 4.5]), L([20, 2.75], [18.25, 4.5]), L([2, 10.25], [3.75, 10.25]), L([22, 10.25], [20.25, 10.25])];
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
    
  }

  /* wind */

  /* vibrate */
  {
    const phone = rect(7.5, 3.5, 16.5, 20.5, 2.5), slot = rect(10, 5.5, 14, 7, .75);
    const near = [4, 20].map(x => (s, b) => L([b ? 3.75 + (x - 4) * 1.03125 : x, 8], [b ? 3.75 + (x - 4) * 1.03125 : x, 16])), far = [1.25, 22.75].map(x => (s, b) => b ? '' : L([x, 10], [x, 14]));
    const beat = (d, dir) => [[0, {}], [d, {}, 'out'], [d + 90, { x: dir, sy: 1.12 }, 'io'], [d + 200, {}], [d + 290, { x: dir * .75, sy: 1.08 }, 'io'], [d + 410, {}], [700, {}]];
    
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

  /* globe: the meridian travels as a flip book, so the stroke never stretches */

  /* calendar-check */
  {
    const body = rect(3, 4.5, 21, 21.5, 3), page = rect(3, 10, 21, 21.5, 2);
    const tick = L([8.25, 15.5], [11, 18.25], [16, 13.25]);
    const cutTick = s => P([[7.25, 15.5], [8.75, 14], [11, 16.25], [15.25, 12], [16.75, 13.5], [11, 19.25]], R(s, .5));
    const arm1 = s => P([[7.25, 15.5], [8.75, 14], [11, 16.25, 0], [11, 19.25, 0]], R(s, .5));
    const arm2 = s => P([[11, 16.25, 0], [15.25, 12], [16.75, 13.5], [11, 19.25, 0]], R(s, .5));
    const hooks = L([8, 2], [8, 6.5]) + L([16, 2], [16, 6.5]);
    
  }

  /* presenter */

  /* macro */

  /* rocket */
  {
    const hull = s => s ? 'M9 12Q12 4.5 21.5 2.5Q19.5 11.5 12 15Z' : 'M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2Z';
    const fin1 = s => s ? 'M8.5 12.5H3.5L6.5 7.5L12 7.5' : 'M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05';
    const fin2 = s => s ? 'M11.5 15.5V20.5L16.5 17.5V12' : 'M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5';
    const flame = s => s ? 'M4.5 16.5Q2.5 18.5 2 22Q5.5 21.5 7.5 19.5Q9 17.5 7.4 16.6Q6 15.75 4.5 16.5Z' : 'M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09Z';
    const win = C(15.75, 8.25, 1.75);
    
  }
}
