/* Company logos for media, social and games, redrawn in this set's own geometry. Times are ms of each act. */
{
  const R = (s, r) => s ? 0 : r;
  const rect = (x, y, X, Y, r = 0) => s => box(x, y, X, Y, R(s, r));
  const poly = (pts, r = 0) => s => P(pts, R(s, r));
  const at = (g, s, b) => typeof g === 'function' ? g(s, b) : g;
  /* sampled curves, so that one point list gives both the stroke and its cut-out band */
  const cub = (a, b, c, d, k = 12) => Array.from({ length: k + 1 }, (_, i) => {
    const t = i / k, u = 1 - t;
    return [0, 1].map(j => n(u * u * u * a[j] + 3 * u * u * t * b[j] + 3 * u * t * t * c[j] + t * t * t * d[j]));
  });
  const arc = (x, y, r, a0, a1, k = 24) => Array.from({ length: k + 1 }, (_, i) => {
    const t = (a0 + (a1 - a0) * i / k) * Math.PI / 180;
    return [n(x + r * Math.sin(t)), n(y - r * Math.cos(t))];
  });
  /* a polyline as one closed band w wide, ends round or square */
  const tube = (pts, w, flat0, flat1) => s => {
    const h = w / 2;
    const nrm = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; };
    const side = k => pts.map((p, i) => {
      const u = i ? nrm(pts[i - 1], p) : nrm(p, pts[1]), v = i < pts.length - 1 ? nrm(p, pts[i + 1]) : u;
      const m = k * h / Math.max(1 + u[0] * v[0] + u[1] * v[1], .5);
      return [n(p[0] + (u[0] + v[0]) * m), n(p[1] + (u[1] + v[1]) * m)];
    });
    const a = side(1), b = side(-1).reverse();
    const cap = (q, flat) => s || flat ? 'L' + q.join(' ') : `A${h} ${h} 0 0 0 ${q.join(' ')}`;
    return 'M' + a.map(p => p.join(' ')).join('L') + cap(b[0], flat1) + 'L' + b.slice(1).map(p => p.join(' ')).join('L') + cap(a[0], flat0) + 'Z';
  };
  const ring = (x, y, r, i) => C(x, y, r) + `M${n(x - i)} ${y}a${i} ${i} 0 1 1 ${n(2 * i)} 0a${i} ${i} 0 1 1 ${n(-2 * i)} 0Z`;

  /* a detail: how the line styles draw it and the shape it is in solid */
  /* Cut-outs may not overlap (the still picture cuts with evenodd), so a stroke stops at the edge of those in `not`: [[points, width], ...] */
  const gap = (p, q) => Math.min(...q.slice(1).map((b, i) => {
    const a = q[i], dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy || 1)));
    return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy);
  }));
  const pieces = (pts, w, not) => {
    if (!not) return [tube(pts, w)];
    const dense = pts.slice(1).flatMap((b, i) => {
      const a = pts[i], k = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / .1));
      return Array.from({ length: k }, (_, j) => [n(a[0] + (b[0] - a[0]) * j / k), n(a[1] + (b[1] - a[1]) * j / k)]);
    }).concat([pts[pts.length - 1]]);
    const keep = dense.map(p => not.every(([q, ow]) => gap(p, q) >= ow / 2 + .2));
    const out = [];
    for (let i = 0; i < dense.length; i++) {
      if (!keep[i]) continue;
      let j = i; while (keep[j + 1]) j++;
      /* thin the samples, keeping both ends */
      const run = dense.slice(i, j + 1).filter((_, k, l) => k % 4 === 0 || k === l.length - 1);
      if (run.length > 1) out.push(tube(run, w, i > 0, j < dense.length - 1));
      i = j;
    }
    return out;
  };
  const st = (pts, o = {}) => {
    const list = pieces(o.cut || pts, o.w || 2.25, o.not);
    return { line: P(pts, 0, false), shape: s => list.map(f => f(s)).join(''), ...o };
  };
  const fl = (d, o = {}) => ({ fill: d, shape: d, ...o });
  const lineOf = d => ({ style: 'line', tone: d.tone || 2, move: d.move, pivot: d.pivot, ...(d.line !== undefined ? { line: d.line } : { fill: d.fill }) });
  const cutOf = d => ({ d: d.shape, move: d.move || 'still', pivot: d.pivot || [12, 12] });
  const inlay = d => ({ style: 'solid', tone: Math.max(2, d.tone || 2), tones: ['duotone', 'tritone'], move: d.move, pivot: d.pivot, solid: d.shape });
  /* soft backing of the line styles in duo and tri */
  const plate = d => ({ style: 'line', body: d });
  /* a container with details: cut out of it in solid, filled again in the second tone in duo and tri */
  const badge = (o, list, more = {}) => [
    { style: 'line', line: o, body: o, ...more },
    { style: 'solid', solid: o, cuts: list.map(cutOf), ...more },
    ...list.map(lineOf), ...list.map(inlay)
  ];
  /* letters and marks that stand free in the line styles; solid is a tile with them cut out */
  const tiled = list => [
    plate(rect(2, 2, 22, 22, 6)),
    ...list.map(lineOf),
    { style: 'solid', solid: rect(1, 1, 23, 23, 5.5), cuts: list.map(cutOf) },
    ...list.map(inlay)
  ];
  const add = (name, does, keys, parts, moves = {}, act = 900) =>
    icon({ name, does, src: 'own', keys, act, parts, moves: { still: [[0, {}], [act, {}]], ...moves } });
  /* rest, pulls back to a, lands past it at b, settles; starts at t and takes len */
  const spring = (a, b, t = 0, len = 500, act = 900) => [[0, {}], ...(t ? [[t, {}, 'io']] : []), [t + len * .35, a, 'io'], [t + len * .7, b, 'io'], [t + len, {}], ...(t + len < act ? [[act, {}]] : [])];
  const travel = (act, ...pts) => [[0, { o: 0 }], ...pts.map(([t, v]) => [t, { o: 1, ...v }]), [act, { o: 0 }]];

  {
    const mark = poly([[10, 8], [15.5, 11], [10, 14]], .75);
    add('youtube', 'The play mark is pressed and a progress line runs under it', 'video, stream, watch, channel, google, creator, social, logo', [
      ...badge(rect(2, 4, 22, 18, 4.5), [fl(mark, { move: 'press', pivot: [12, 11] })]),
      { extra: true, tone: 2, move: 'run', pivot: [3, 21.5], line: 'M3 21.5H21' }
    ], {
      press: spring({ s: .65 }, { s: 1.2 }, 0, 450, 1100),
      run: [[0, { o: 0 }], [1, { o: 0, sx: .02 }], [300, { o: 0, sx: .02 }], [320, { o: 1, sx: .02 }, 'io'], [900, { o: 1 }], [1080, { o: 0 }], [1100, { o: 0 }]]
    }, 1100);
  }

  {
    const track = st(arc(12, 12, 6, 70, 380), { w: 1.75, move: 'round', pivot: [12, 12] });
    add('youtube-music', 'The inner ring runs round the play mark like a track', 'music, song, streaming, audio, playlist, google, player, logo', [
      ...badge(C(12, 12, 10), [track, fl(poly([[10.5, 9.25], [15, 12], [10.5, 14.75]], .5), { tone: 3, move: 'beat', pivot: [12, 12] })])
    ], { round: [[0, {}, 'io'], [900, { r: 360 }]], beat: spring({ s: .8 }, { s: 1.15 }, 100, 500) });
  }

  {
    const waves = [[[6.25, 8.75], [9.5, 6.75], [14.5, 7], [18, 9]], [[7, 12.75], [9.5, 11.25], [14, 11.5], [16.75, 13.25]], [[7.75, 16.5], [9.75, 15.5], [13, 15.75], [15.25, 17]]];
    add('spotify', 'The three waves sound one after another, longest first', 'music, streaming, audio, artist, song, playlist, sound, logo',
      badge(C(12, 12, 10), waves.map((w, i) => st(cub(...w), { w: 2, tone: i === 1 ? 3 : 2, move: 'w' + i, pivot: [12, 17] }))),
      Object.fromEntries([0, 1, 2].map(i => ['w' + i, spring({ y: -1.4, sx: 1.12 }, { y: .4, sx: .95 }, i * 170, 450, 900)])));
  }

  add('apple-music', 'The two heads of the note knock on the beat', 'music, apple, song, streaming, audio, note, itunes, logo',
    badge(rect(2, 2, 22, 22, 5.5), [
      st([[10.75, 16], [10.75, 8], [17, 6.5], [17, 14.5]], { w: 2, not: [[[[9.25, 16], [9.25, 16]], 4.2], [[[15.5, 14.5], [15.5, 14.5]], 4.2]] }),
      fl(C(9.25, 16, 2.25), { move: 'a', pivot: [9.25, 16] }),
      fl(C(15.5, 14.5, 2.25), { move: 'b', pivot: [15.5, 14.5] })
    ]),
    { a: [[0, {}, 'io'], [130, { s: 1.45 }, 'io'], [260, {}], [450, {}, 'io'], [580, { s: 1.45 }, 'io'], [710, {}], [900, {}]],
      b: [[0, {}], [220, {}, 'io'], [350, { s: 1.45 }, 'io'], [480, {}], [670, {}, 'io'], [780, { s: 1.45 }, 'io'], [900, {}]] });

  {
    const apple = x => `M${x} 5.75C${x + 1.25} 4.75 ${x + 3} 4.75 ${x + 3.75} 6C${x + 2.25} 7 ${x + 2.25} 9 ${x + 4} 9.75C${x + 3.25} 11.5 ${x + 2} 12.25 ${x + 1.25} 11.75Q${x} 11.25 ${x - 1.25} 11.75C${x - 2.5} 12.25 ${x - 4} 10 ${x - 4} 8C${x - 4} 5.5 ${x - 1.75} 4.5 ${x} 5.75Z`;
    const leaf = x => `M${x} 4.25C${x} 2.75 ${x + 1} 1.75 ${x + 2.25} 1.75C${x + 2.25} 3.25 ${x + 1.25} 4.25 ${x} 4.25Z`;
    const stem = [[8.5, 14], [8.5, 19.5], [9, 20.75], [10.5, 21]];
    const tv = [
      st(stem, { w: 2, move: 't', pivot: [9, 21] }),
      st([[6.25, 15.75], [11.25, 15.75]], { w: 2, not: [[stem, 2]], move: 't', pivot: [9, 21] }),
      st([[13.75, 15], [16.5, 20], [19.25, 15]], { w: 2, tone: 3, move: 'v', pivot: [16.5, 20] })
    ];
    const fruit = x => [fl(apple(x), { tone: 1, move: 'fruit', pivot: [x, 12] }), fl(leaf(x), { move: 'leaf', pivot: [x, 4] })];
    const moves = {
      leaf: [[0, {}, 'out'], [220, { y: -1.25, x: 1.5, r: 35 }, 'in'], [400, { y: .75 }, 'out'], [520, {}], [900, {}]],
      fruit: [[0, {}], [380, {}, 'out'], [460, { sx: 1.1, sy: .88 }, 'io'], [580, {}], [900, {}]],
      t: spring({ y: -2, sy: 1.1 }, { y: .5 }, 420, 320), v: spring({ y: -2, sy: 1.1 }, { y: .5 }, 540, 320)
    };
    add('apple-tv', 'The leaf lands on the fruit and the letters t and v hop in turn', 'apple, television, streaming, video, shows, movies, watch, logo',
      tiled([...fruit(12), ...tv]), moves);
    add('apple-tv-plus', 'The plus spins open beside the apple above the tv letters', 'apple, television, streaming, subscription, shows, movies, premium, logo',
      tiled([...fruit(7), ...tv,
        st([[14, 7], [21, 7]], { w: 2.25, not: [[[[17.5, 3.5], [17.5, 10.5]], 2.25]], tone: 2, move: 'plus', pivot: [17.5, 7] }),
        st([[17.5, 3.5], [17.5, 10.5]], { w: 2.25, tone: 2, move: 'plus', pivot: [17.5, 7] })]),
      { ...moves, plus: [[0, {}, 'io'], [200, { s: .35, r: -45 }, 'io'], [520, { s: 1.12, r: 100 }, 'io'], [720, { r: 90 }], [721, {}], [900, {}]] });
  }

  {
    const moon = 'M15.61 2.67A10 10 0 1 0 21.33 8.39A7.5 7.5 0 1 1 15.61 2.67Z';
    const eye = C(14.75, 9.25, 3.25);
    add('crunchyroll', 'The crescent rolls round the eye and the eye looks aside', 'anime, streaming, video, manga, shows, japan, watch, logo', [
      { line: moon, body: moon, solid: moon, move: 'roll', pivot: [12, 12] },
      { tone: 2, fill: eye, style: 'line', move: 'look', pivot: [14.75, 9.25] },
      { tone: 2, solid: eye, style: 'solid', move: 'look', pivot: [14.75, 9.25] }
    ], {
      roll: [[0, {}, 'io'], [350, { r: -55 }, 'io'], [700, { r: 14 }, 'io'], [900, {}]],
      look: [[0, {}, 'io'], [250, { x: -2.25, y: 1.25 }], [500, { x: -2.25, y: 1.25 }, 'io'], [760, { x: .5, y: -.4 }, 'io'], [900, {}]]
    });
  }

  {
    const anvil = poly([[3, 10], [7.5, 10], [7.5, 9], [22, 9], [22, 12.5], [17.5, 14], [16, 16], [18.5, 21], [6.5, 21], [9, 16], [7, 13], [3, 11]], .75);
    const head = rect(10, 4, 13.5, 7.75, .75);
    const hammer = { extra: true, move: 'strike', pivot: [20, 6] };
    add('curse-forge', 'A hammer strikes the anvil and sparks fly', 'mods, modding, minecraft, addons, games, anvil, forge, logo', [
      { line: anvil, body: anvil, solid: anvil, cuts: [{ d: rect(9.5, 17.5, 15.5, 19.25), move: 'ring', pivot: [12, 21] }], move: 'ring', pivot: [12, 21] },
      { style: 'solid', tones: ['duotone', 'tritone'], tone: 2, solid: rect(9.5, 17.5, 15.5, 19.25), move: 'ring', pivot: [12, 21] },
      { ...hammer, fill: head },
      { ...hammer, tone: 2, line: 'M13.5 5.9H20' },
      { extra: true, tone: 2, move: 'left', line: 'M8 7L5 5M7.5 8H4' },
      { extra: true, tone: 2, move: 'right', line: 'M15.5 7L18 4.5M16.5 8H20' }
    ], {
      strike: [[0, { o: 0 }], [80, { o: 1, r: 15 }, 'in'], [230, { o: 1 }, 'out'], [360, { o: 1, r: 14 }, 'in'], [500, { o: 1 }, 'out'], [700, { o: 1, r: 13 }], [900, { o: 0 }]],
      ring: [[0, {}], [230, {}, 'out'], [280, { sy: .9 }, 'io'], [370, {}], [500, {}, 'out'], [550, { sy: .9 }, 'io'], [640, {}], [900, {}]],
      left: [[0, { o: 0 }], [500, { o: 0 }], [520, { o: 1, x: 1, y: .5 }, 'out'], [700, { o: 1, x: -1.5, y: -1.5 }], [780, { o: 0, x: -2, y: -1 }], [900, { o: 0 }]],
      right: [[0, { o: 0 }], [500, { o: 0 }], [520, { o: 1, x: -1, y: .5 }, 'out'], [700, { o: 1, x: 1.5, y: -1.5 }], [780, { o: 0, x: 2, y: -1 }], [900, { o: 0 }]]
    });
  }

  {
    const face = (dy, dx) => () => `M8.5 4.5C6.75 4.75 5.25 5.25 4.5 6C2.75 9.25 1.75 13 2 ${17 + dy}C${3.5 - dx} ${18.5 + dy} ${5.25 - dx} ${19.5 + dy} ${7.5 - dx} ${20 + dy}L9 17.5C11 18 13 18 15 17.5L${16.5 + dx} ${20 + dy}C${18.75 + dx} ${19.5 + dy} ${20.5 + dx} ${18.5 + dy} 22 ${17 + dy}C22.25 13 21.25 9.25 19.5 6C18.75 5.25 17.25 4.75 15.5 4.5L14.75 6C13 5.75 11 5.75 9.25 6Z`;
    const rest = face(0, 0);
    add('discord', 'The controller face blinks and its lower edges flick like ears', 'chat, community, gaming, voice, server, messaging, clyde, logo',
      badge(rest, [8.75, 15.25].map(x => fl(C(x, 12.25, 1.9), { move: 'blink', pivot: [x, 12.25] })), { move: 'flick' }),
      {
        blink: [[0, {}], [80, {}, 'in'], [150, { sy: .12 }, 'out'], [240, {}], [330, {}, 'in'], [400, { sy: .12 }, 'out'], [490, {}], [900, {}]],
        flick: [[0, {}], [400, {}, 'io'], [520, { m: face(2, 1) }, 'io'], [620, { m: face(-1, -.5) }, 'io'], [720, { m: face(1.25, .5) }, 'io'], [860, {}], [900, {}]]
      });
  }

  {
    const bow = y => `M2.5 9Q12 ${y} 21.5 9.5`;
    const d = 'M4.5 11H7.5C13.25 11 13.25 20.5 7.5 20.5H4.5Z';
    add('disney-plus', 'The arc shoots over the D and lands on the plus', 'disney, streaming, movies, shows, marvel, pixar, family, logo', [
      plate(rect(2, 2, 22, 22, 6)),
      { line: bow(-1), solid: bow(-1), width: 2.25, move: 'bend' },
      { line: d, body: d },
      { style: 'solid', solid: d + 'M6.75 13.5V18H7.5C10 18 10 13.5 7.5 13.5Z' },
      { tone: 2, line: 'M15.75 16H21.25M18.5 13.25V18.75', solid: 'M15.75 16H21.25M18.5 13.25V18.75', width: 2.5, move: 'plus', pivot: [18.5, 16] },
      { extra: true, tone: 2, move: 'shoot', fill: C(2.5, 9, 1.75) }
    ], {
      shoot: [[0, { o: 0 }], [40, { o: 1 }, 'in'], [160, { o: 1, x: 4.75, y: -3.3 }], [280, { o: 1, x: 9.5, y: -4.4 }], [400, { o: 1, x: 14.25, y: -3 }, 'in'], [520, { o: 1, x: 17, y: 4 }], [580, { o: 0, x: 16, y: 7 }], [900, { o: 0 }]],
      bend: [[0, {}], [300, {}, 'io'], [430, { m: bow(3) }, 'io'], [580, { m: bow(-2.5) }, 'io'], [720, {}], [900, {}]],
      plus: [[0, {}], [500, {}, 'out'], [620, { s: 1.2, r: 90 }, 'io'], [780, { s: .9, r: 90 }, 'io'], [860, { r: 90 }], [861, {}], [900, {}]]
    });
  }

  {
    const stem = [[13.25, 22], [13.25, 10], ...cub([13.25, 10], [13.25, 8], [14.25, 7], [16.25, 7], 8).slice(1)];
    add('facebook', 'The f rises from the foot of the disc and its bar stretches across', 'meta, social, network, friends, page, share, follow, logo',
      badge(C(12, 12, 10), [
        st(stem, { w: 2.5, shape: tube([[13.25, 21.6], ...stem.slice(1)], 2.5, true), move: 'rise', pivot: [13.25, 22] }),
        st([[9.5, 13.25], [16.5, 13.25]], { w: 2.5, not: [[stem, 2.5]], move: 'bar', pivot: [13.25, 13.25] })
      ]),
      { rise: [[0, {}, 'io'], [260, { sy: .5 }, 'io'], [560, { sy: 1.1 }, 'io'], [760, {}], [900, {}]],
        bar: [[0, {}, 'io'], [260, { y: 4.5, sx: .5 }, 'io'], [560, { y: -1.4, sx: .6 }, 'io'], [760, { sx: 1.3 }, 'io'], [900, {}]] });
  }

  add('instagram', 'The lens focuses and the flash dot lights', 'photo, camera, social, reels, stories, meta, picture, logo',
    badge(rect(2, 2, 22, 22, 6), [
      { line: C(12, 12, 4), shape: ring(12, 12, 5, 3), move: 'focus', pivot: [12, 12] },
      fl(C(17.25, 6.75, 1.4), { tone: 3, move: 'flash', pivot: [17.25, 6.75] })
    ]),
    { focus: [[0, {}, 'io'], [220, { s: .6 }, 'io'], [440, { s: 1.25 }, 'io'], [600, { s: .92 }, 'io'], [720, {}], [900, {}]],
      flash: [[0, {}], [620, {}, 'out'], [720, { s: 2 }, 'io'], [900, {}]] });

  add('linkedin', 'The dot drops onto the i and the n arches over from it', 'jobs, career, professional, network, social, resume, work, logo',
    badge(rect(2, 2, 22, 22, 4), [
      st([[7.25, 10.75], [7.25, 17.5]], { w: 2.5, move: 'land', pivot: [7.25, 17.5] }),
      fl(C(7.25, 7, 1.6), { tone: 3, move: 'drop', pivot: [7.25, 7] }),
      st([[11.75, 10.75], [11.75, 17.5]], { w: 2.5, move: 'arch', pivot: [11.75, 17.5] }),
      st([[11.75, 13.75], ...cub([11.75, 13.75], [11.75, 9.75], [17, 9.75], [17, 14], 10).slice(1), [17, 17.5]], { w: 2.5, not: [[[[11.75, 10.75], [11.75, 17.5]], 2.5]], move: 'arch', pivot: [11.75, 17.5] })
    ]),
    { drop: [[0, {}, 'out'], [200, { y: -2.75 }, 'in'], [380, { y: .6 }, 'out'], [500, {}], [900, {}]],
      land: [[0, {}], [360, {}, 'out'], [420, { sy: .8 }, 'io'], [540, {}], [900, {}]],
      arch: [[0, {}], [380, {}, 'io'], [500, { sy: .7 }, 'io'], [660, { sy: 1.15 }, 'io'], [820, {}], [900, {}]] });

  {
    /* a, b: the tops of the two posts */
    const parts = (a, b) => {
      const m = (a + 21) / 2;
      return [poly([[6, a], [7, a], [10, m], [10, 21], [6, 21]]), poly([[14, b], [18, b], [18, 21], [17, 21], [14, m]]), poly([[6, a], [10, a], [18, 21], [14, 21]])];
    };
    const rest = parts(3, 3), one = parts(11, 3), two = parts(3, 11);
    const fold = i => [[0, {}, 'io'], [280, { m: one[i] }, 'io'], [520, {}, 'io'], [800, { m: two[i] }, 'io'], [1040, {}], [1100, {}]];
    add('netflix', 'The ribbon folds down the first post and then down the second', 'streaming, movies, series, shows, video, watch, binge, logo', [
      plate(rect(2, 2, 22, 22, 6)),
      ...rest.map((d, i) => ({ line: d, solid: d, tone: i === 2 ? 2 : 1, move: 'f' + i }))
    ], { f0: fold(0), f1: fold(1), f2: fold(2) }, 1100);
  }

  {
    const up = t => spring({ y: -.9, sy: 1.03 }, { y: .4, sy: .94 }, t, 400, 1000);
    const hs = [[4, 3], [4, 10.5]], u2 = [[14, 15.75], ...cub([14, 18.5], [14, 22.25], [20, 22.25], [20, 18.5], 12), [20, 15.75]];
    add('hulu', 'The four letters rise in turn like levels', 'streaming, television, shows, movies, video, watch, series, logo',
      tiled([
        st(hs, { w: 2, tone: 1, move: 'h', pivot: [7, 10.5] }),
        st([...cub([4, 8], [4, 4.75], [10, 4.75], [10, 8], 12), [10, 10.5]], { w: 2, not: [[hs, 2]], tone: 1, move: 'h', pivot: [7, 10.5] }),
        st([[14, 5.25], ...cub([14, 8], [14, 11.25], [20, 11.25], [20, 8], 12), [20, 5.25]], { w: 2, move: 'u', pivot: [17, 10.5] }),
        st([[7, 13.25], [7, 21.25]], { w: 2, tone: 3, move: 'l', pivot: [7, 21.25] }),
        st(u2, { w: 2, tone: 1, move: 'u2', pivot: [17, 21.25] })
      ]), { h: up(0), u: up(180), l: up(360), u2: up(540) }, 1000);
  }

  {
    const swing = r => [[0, {}], [420, {}, 'io'], [860, { r }], [861, {}], [1000, {}]];
    const m1 = [[4, 11], ...cub([4, 6.75], [4, 2.75], [12, 2.75], [12, 6.75], 12), [12, 11]];
    const as = [[11.4, 14.5], [11.4, 21]], x1 = [[14.75, 14.5], [20.75, 21]];
    add('hbo-max', 'The m and a hop, then the strokes of the x swing across each other', 'max, streaming, movies, shows, series, warner, video, logo',
      tiled([
        st(m1, { w: 2, tone: 1, move: 'm', pivot: [12, 11] }),
        st([[12, 6.75], ...cub([12, 6.75], [12, 2.75], [20, 2.75], [20, 6.75], 12).slice(1), [20, 11]], { w: 2, not: [[m1, 2]], tone: 1, move: 'm', pivot: [12, 11] }),
        st(arc(6.75, 17.75, 3, 90, 450), { w: 1.8, not: [[as, 1.8]], tone: 3, move: 'a', pivot: [7.25, 21] }),
        st(as, { w: 1.8, tone: 3, move: 'a', pivot: [7.25, 21] }),
        st(x1, { w: 2.25, move: 'x1', pivot: [17.75, 17.75] }),
        st([[20.75, 14.5], [14.75, 21]], { w: 2.25, not: [[x1, 2.25]], move: 'x2', pivot: [17.75, 17.75] })
      ]), { m: spring({ y: -1, sy: 1.03 }, { y: .4 }, 0, 360, 1000), a: spring({ y: -1.75 }, { y: .4 }, 200, 360, 1000), x1: swing(180), x2: swing(-180) }, 1000);
  }

  {
    const g = (x, t, i) => {
      const stem = [[x + 4, 9], [x + 4, 16], ...cub([x + 4, 16], [x + 4, 19], [x + 1.5, 19], [x + .25, 17.75], 10).slice(1)];
      return [
        st(stem, { w: 1.9, tone: t, move: 'k' + i, pivot: [x + 2, 11] }),
        st([[x + 4, 9.5], ...cub([x + 4, 9.5], [x + 2.75, 7.25], [x, 7.5], [x, 11], 8).slice(1), ...cub([x, 11], [x, 14.5], [x + 2.75, 14.75], [x + 4, 12.5], 8).slice(1)], { w: 1.9, not: [[stem, 1.9]], tone: t, move: 'k' + i, pivot: [x + 2, 11] })
      ];
    };
    const oval = (rx, ry, turn) => `M${n(12 - rx)} 11a${rx} ${ry} 0 1 ${turn} ${n(2 * rx)} 0a${rx} ${ry} 0 1 ${turn} ${n(-2 * rx)} 0Z`;
    const o = { line: oval(2, 3.25, 0), shape: oval(2.95, 4.2, 0) + oval(1.05, 2.3, 1), tone: 2, move: 'k1', pivot: [12, 11] };
    const click = t => [[0, {}], [t + 1, {}, 'out'], [t + 180, { y: -3, s: 1.05 }, 'in'], [t + 320, { y: .9 }, 'out'], [t + 430, {}], [1000, {}]];
    add('gog', 'The three letters lift and click back in one after another', 'games, store, galaxy, pc, gaming, library, drm, logo',
      tiled([...g(2.5, 1, 0), o, ...g(17.5, 3, 2)]), { k0: click(0), k1: click(220), k2: click(440) }, 1000);
  }

  {
    const s = [...cub([6.25, 9.5], [5, 8], [2.25, 8.5], [2.25, 10.75], 8), ...cub([2.25, 10.75], [2.25, 13], [6.5, 11.75], [6.5, 14], 8).slice(1), ...cub([6.5, 14], [6.5, 16.25], [3.25, 16.25], [2, 14.75], 8).slice(1)];
    const lit = t => spring({ s: 1.1, y: -.75 }, { s: .96 }, t, 360, 1000);
    const kv = [[10, 5], [10, 16]], y1 = [[17, 9], [19.25, 15.5]];
    add('sky', 'A light sweeps through the three letters, each swelling as it passes', 'television, broadcast, sport, news, broadband, satellite, streaming, logo', [
      ...tiled([
        st(s.map(([x, y]) => [n(x + .25), y]), { w: 2, tone: 1, move: 's', pivot: [4.5, 12] }),
        st(kv, { w: 2, move: 'k', pivot: [11.75, 12] }),
        st([[14, 9], [10, 12.5], [14, 16]], { w: 2, not: [[kv, 2]], move: 'k', pivot: [11.75, 12] }),
        st(y1, { shape: 'M16 9H18.1L19.5 13.25L20.6 9H22.5L19.25 20.25H17.25L18.4 16.25Z', tone: 3, move: 'y', pivot: [19.25, 12] }),
        st([[21.5, 9], [19.25, 15.5], [17.75, 19.75]], { shape: '', tone: 3, move: 'y', pivot: [19.25, 12] })
      ]),
      { extra: true, tone: 2, move: 'glint', fill: 'M2.5 2.5L3.25 4.25L5 5L3.25 5.75L2.5 7.5L1.75 5.75L1 5L1.75 4.25Z' }
    ], { s: lit(60), k: lit(300), y: lit(540), glint: travel(1000, [60, {}], [500, { x: 10, y: -1 }], [860, { x: 18, s: 1.1 }]) }, 1000);
  }

  {
    const smile = cub([3, 15.75], [7.5, 20.5], [14.5, 21], [20, 17], 16);
    add('prime-video', 'The smile arrow reaches under the play mark', 'amazon, prime, streaming, movies, shows, video, watch, logo',
      tiled([
        fl(poly([[9, 3.5], [16.5, 8], [9, 12.5]], 1), { tone: 1, move: 'go', pivot: [12, 8] }),
        st(smile, { cut: smile.filter(q => q[0] <= 17.6), move: 'grin', pivot: [3, 15.75] }),
        st([[16.5, 16], [21, 15.75], [20.5, 20.25]], { shape: poly([[21.75, 15.25], [20.25, 20.25], [16.25, 15.5]], .5), move: 'grin', pivot: [3, 15.75] })
      ]),
      { grin: [[0, {}, 'io'], [280, { sx: .62, sy: .9 }, 'io'], [600, { sx: 1.02, sy: 1.02 }, 'io'], [820, {}], [900, {}]],
        go: [[0, {}], [260, {}, 'io'], [420, { x: -1.5 }, 'io'], [640, { x: 2 }, 'io'], [860, {}], [900, {}]] });
  }

  {
    const peak = poly([[3.5, 21], [11.5, 8], [15, 13.25], [16.5, 11.25], [20.5, 21]], .75);
    const stars = [-74, -37, 0, 37, 74].map(a => arc(12, 13, 9.5, a, a, 1)[0]);
    const moves = {};
    stars.forEach((_, i) => { moves['s' + i] = [[0, {}], [i * 110 + 1, {}, 'out'], [i * 110 + 170, { s: 1.4, r: 72 }, 'io'], [i * 110 + 360, { r: 72 }], [i * 110 + 361, {}], [900, {}]]; });
    const star = ([x, y]) => poly([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(k => arc(x, y, k % 2 ? .8 : 1.6, k * 36, k * 36, 1)[0]), .25);
    add('paramount', 'The stars flare one after another round the arc over the peak', 'movies, studio, mountain, streaming, film, cinema, pictures, logo', [
      { line: peak, body: peak, solid: peak },
      ...stars.map((c, i) => ({ fill: star(c), tone: i % 2 ? 3 : 2, move: 's' + i, pivot: c }))
    ], moves);
  }

  {
    const p = 'M5 21V3.5H9C16.5 3.5 16.5 13.5 9 13.5H5';
    const moves = {};
    [0, 1, 2, 3].forEach(i => { moves['d' + i] = spring({ x: 1.5, s: 1.2 }, { x: -.5 }, i * 130, 420, 900); });
    add('peacock', 'The feather dots pop out down the side of the P', 'streaming, nbc, television, shows, movies, sport, video, logo', [
      plate(rect(2, 2, 22, 22, 6)),
      { line: p },
      { style: 'solid', solid: 'M3.5 2.5H9.5C18.5 2.5 18.5 15 9.5 15H7.5V21.5H3.5ZM7.5 6.5V11H9.5C12.5 11 12.5 6.5 9.5 6.5Z' },
      ...[0, 1, 2, 3].map(i => ({ fill: C(19.5, 4.5 + i * 5, 1.6), tone: i % 2 ? 3 : 2, move: 'd' + i, pivot: [19.5, 4.5 + i * 5] }))
    ], moves);
  }

  {
    const small = d => d.replace(/([\d.]+) ([\d.]+)/g, (_, x, y) => n(12 + (x - 12) * .9) + ' ' + n(12 + (y - 12) * .9));
    const bird = y => () => small(`M21.75 5.5L19.5 7C18.5 5.5 17.25 4.5 15.5 4.5C13 4.5 11 7 11.75 9.75C8.25 ${9.5 + (y - 5.5) * .4} 5 ${8 + (y - 5.5) * .8} 3 ${y}C1.75 ${9 + (y - 5.5) * .6} 3 14.5 7 16.5C5.5 17.75 4 18.5 2.25 18.25L2.25 19.25C4.25 20.25 6.5 20.75 9 20.5C16 20 20.5 14.5 20 8.75L21.75 6.75Z`);
    const wing = w => st(cub([7, 13], [8.5, 15], [11.5, 15.25], [13.5, 13.5], 10), { w: 2, ...w });
    add('twitter', 'The bird beats its wing', 'tweet, social, bird, post, microblog, x, follow, logo',
      badge(bird(5.5), [wing({ move: 'beat', pivot: [13.5, 13.5] })], { move: 'flap' }),
      { flap: [[0, {}, 'io'], [190, { m: bird(13) }, 'io'], [360, { m: bird(2.5) }, 'io'], [550, { m: bird(12) }, 'io'], [720, { m: bird(3.5) }, 'io'], [900, {}]],
        beat: [[0, {}, 'io'], [190, { r: 22 }, 'io'], [360, { r: -12 }, 'io'], [550, { r: 18 }, 'io'], [720, { r: -8 }, 'io'], [900, {}]] });
  }

  {
    const shield = poly([[3.5, 2], [20.5, 2], [20.5, 18], [12, 22], [3.5, 18]], 1.5);
    const spine = [[8.75, 6], [8.75, 15.5]];
    const bar = (y, i) => st([[8.75, y], [i === 1 ? 14.25 : 15.5, y]], { w: 2, not: [[spine, 2]], move: 'b' + i, pivot: [8.75, y] });
    const stack = t => [[0, {}], [t + 1, {}, 'io'], [t + 150, { sx: .15, y: -1 }, 'io'], [t + 340, { sx: 1.2 }, 'io'], [t + 470, {}], [900, {}]];
    add('epic-games', 'The strokes of the E stack up on the shield', 'games, store, launcher, unreal, fortnite, pc, gaming, logo',
      badge(shield, [st(spine, { w: 2, tone: 3 }), bar(15.5, 0), bar(10.75, 1), bar(6, 2)]),
      { b0: stack(0), b1: stack(180), b2: stack(360) });
  }

  {
    const l = [[7.75, 7], [12, 13]], r = [[16.25, 7], [12, 13]];
    add('hacker-news', 'The arms of the Y open wide and snap back as the Y hops', 'ycombinator, news, tech, startup, forum, developer, links, logo',
      badge(rect(2, 2, 22, 22, 2.5), [
        st(l, { w: 2.25, move: 'left', pivot: [12, 13] }),
        st(r, { w: 2.25, not: [[l, 2.25]], move: 'right', pivot: [12, 13] }),
        st([[12, 13], [12, 17.5]], { w: 2.25, not: [[l, 2.25], [r, 2.25]], tone: 3, move: 'stem', pivot: [12, 17.5] })
      ]),
    { left: [[0, {}, 'io'], [230, { r: -32, y: 1.25 }, 'io'], [450, { r: 14, y: -1.5 }, 'io'], [640, { y: .4 }, 'io'], [800, {}], [900, {}]],
      right: [[0, {}, 'io'], [230, { r: 32, y: 1.25 }, 'io'], [450, { r: -14, y: -1.5 }, 'io'], [640, { y: .4 }, 'io'], [800, {}], [900, {}]],
      stem: [[0, {}, 'io'], [230, { sy: .72 }, 'io'], [450, { sy: 1.33, y: 0 }, 'io'], [640, { sy: .92 }, 'io'], [800, {}], [900, {}]] });
  }

  {
    const badgeBox = rect(1.75, 1.75, 22.25, 22.25, 7);
    const rim = (s, b) => b ? '' : box(6, 6, 18, 18, R(s, 4));
    const p = [[10, 16], [10, 8.75], [12, 8.75], ...cub([12, 8.75], [15.5, 8.75], [15.5, 13], [12, 13], 10).slice(1), [10, 13]];
    const bowl = pieces(p.slice(1), 2, [[p.slice(0, 2), 2]]);
    const letter = s => tube(p.slice(0, 2), 2)(s) + bowl.map(f => f(s)).join('');
    add('peerlist', 'The inner rim pulses out to the badge and the P pops in answer', 'developer, profile, portfolio, network, jobs, community, launch, logo', [
      { style: 'line', line: badgeBox, body: badgeBox },
      { style: 'line', tone: 3, line: rim, move: 'rim' },
      { style: 'line', tone: 2, line: P(p, 0, false), move: 'pop', pivot: [12, 12] },
      { style: 'solid', solid: badgeBox, cuts: [{ d: ring(12, 12, 8.25, 6.75), move: 'rim', pivot: [12, 12] }, { d: letter, move: 'pop', pivot: [12, 12] }] },
      { style: 'solid', tones: ['duotone', 'tritone'], tone: 3, solid: ring(12, 12, 8.25, 6.75), move: 'rim' },
      { style: 'solid', tones: ['duotone', 'tritone'], tone: 2, solid: letter, move: 'pop', pivot: [12, 12] }
    ], {
      rim: [[0, {}, 'io'], [260, { s: 1.22 }, 'io'], [480, { s: .9 }, 'io'], [660, {}], [900, {}]],
      pop: [[0, {}], [200, {}, 'io'], [340, { s: .7 }, 'io'], [540, { s: 1.25 }, 'io'], [760, {}], [900, {}]]
    });
  }

  {
    const cup = [[8, 8], ...cub([8, 15.5], [8, 23], [20, 23], [20, 15.5], 16), [20, 8]];
    const spark = (x, y, i) => ({ fill: C(x, y, 1.4), tone: i === 1 ? 3 : 2, move: 'j' + i, pivot: [x, y] });
    const jump = (dx, dy, t) => [[0, {}], [200 + t, {}, 'out'], [420 + t, { x: dx, y: dy, s: 1.3 }, 'in'], [640 + t, { y: .5 }, 'out'], [740 + t, {}], [900, {}]];
    add('uneed', 'The u dips like a cup and springs back, tossing the sparks off its rim', 'launch, products, directory, tools, startup, makers, discover, logo', [
      plate(rect(2, 2, 22, 22, 6)),
      { line: P(cup, 0, false), solid: P(cup, 0, false), width: 3.5, move: 'dip', pivot: [14, 21] },
      spark(3.5, 9, 0), spark(4.5, 4, 1), spark(9.5, 3, 2)
    ], {
      dip: [[0, {}, 'io'], [200, { sy: .75, sx: 1.1 }, 'io'], [400, { sy: 1.1, sx: .95 }, 'io'], [580, { sy: .96 }, 'io'], [720, {}], [900, {}]],
      j0: jump(-.75, 2, 0), j1: jump(-1, -.9, 50), j2: jump(1.75, -.4, 100)
    });
  }

  {
    const head = 'M3.5 15C3.5 11.25 7.25 8.25 12 8.25S20.5 11.25 20.5 15S16.75 21.5 12 21.5S3.5 18.75 3.5 15Z';
    const earL = 'M5.25 11.25C2.75 9 .75 13.25 3.75 15.5', earR = 'M18.75 11.25C21.25 9 23.25 13.25 20.25 15.5';
    const stalk = [[12, 8.25], [13.25, 3.5], [17, 4.25]];
    const face = [
      ...[8.75, 15.25].map(x => fl(C(x, 13.75, 1.75), { move: 'blink', pivot: [x, 13.75] })),
      st(cub([9, 17.75], [10.5, 19], [13.5, 19], [15, 17.75], 8), { w: 1.5, tone: 3 })
    ];
    add('reddit', 'The antenna wags, the eyes blink and the ears perk up', 'social, forum, community, snoo, alien, posts, subreddit, logo', [
      { style: 'line', line: earL, body: earL + 'Z', move: 'earL', pivot: [5, 13.5] },
      { style: 'line', line: earR, body: earR + 'Z', move: 'earR', pivot: [19, 13.5] },
      { style: 'solid', solid: earL + 'Z', move: 'earL', pivot: [5, 13.5] },
      { style: 'solid', solid: earR + 'Z', move: 'earR', pivot: [19, 13.5] },
      ...badge(head, face),
      { move: 'wag', pivot: [12, 8.25], parts: [
        { line: P(stalk, 0, false), solid: P(stalk, 0, false), width: 1.75 },
        { fill: C(18, 4.5, 1.9), tone: 2 }
      ] }
    ], {
      wag: [[0, {}, 'io'], [170, { r: -12 }, 'io'], [340, { r: 14 }, 'io'], [500, { r: -10 }, 'io'], [660, { r: 6 }, 'io'], [820, {}], [900, {}]],
      blink: [[0, {}], [300, {}, 'in'], [380, { sy: .12 }, 'out'], [470, {}], [900, {}]],
      earL: spring({ r: 30, s: 1.1 }, { r: -10 }, 380, 460), earR: spring({ r: -30, s: 1.1 }, { r: 10 }, 380, 460)
    });
  }

  {
    const p = st([[9.5, 19], [9.5, 3], ...cub([9.5, 3], [15.5, 4.5], [18.25, 6], [18.25, 9.5], 10).slice(1), ...cub([18.25, 9.5], [18.25, 13], [14, 12.5], [14, 10], 8).slice(1), [14, 8]], { w: 2.25, tone: 1, move: 'stand', pivot: [9.5, 19] });
    const sl = st([[7, 15], [3.5, 16.75], ...cub([3.5, 16.75], [1.25, 18], [4, 20], [8, 20], 8).slice(1)], { w: 2, move: 'sl', pivot: [9.5, 17.5] });
    const sr = st([[13.5, 16], [17.5, 14.5], ...cub([17.5, 14.5], [23, 14], [23, 17], [19.5, 18], 10).slice(1), [13.5, 20.25]], { w: 2, move: 'sr', pivot: [12, 17.5] });
    add('playstation', 'The P stands up and the S lies down under it', 'sony, console, games, gaming, ps5, controller, play, logo',
      tiled([p, sl, sr]), {
        stand: [[0, {}, 'io'], [250, { r: -28, sy: .8 }, 'io'], [520, { r: 8, sy: 1.04 }, 'io'], [700, { r: -3 }, 'io'], [820, {}], [900, {}]],
        sl: [[0, {}, 'io'], [250, { sx: .5, y: -2 }, 'io'], [560, { sx: 1.02, y: .5 }, 'io'], [760, {}], [900, {}]],
        sr: [[0, {}, 'io'], [300, { sx: .5, y: -2 }, 'io'], [620, { sx: 1.01, y: .5 }, 'io'], [820, {}], [900, {}]]
      });
  }

  {
    const big = [15, 9], swing = { move: 'crank', pivot: big };
    add('steam', 'The crank arm swings the wheel and pushes the rod', 'games, store, valve, pc, gaming, library, engine, logo',
      badge(C(12, 12, 10), [
        { line: C(15, 9, 3), shape: ring(15, 9, 4, 2.25) },
        { line: C(8.5, 15, 2.25), shape: ring(8.5, 15, 3.1, 1.5), tone: 3, ...swing },
        st([[2.75, 12.6], [8.5, 15], [12.75, 11]], { shape: s => tube([[3.4, 12.85], [5.3, 13.65]], 1.8, false, true)(s) + tube([[11, 12.65], [12, 11.7]], 1.8, true, true)(s), tone: 3, ...swing })
      ]),
      { crank: [[0, {}, 'io'], [240, { r: -16 }, 'io'], [430, { r: 8 }, 'io'], [620, { r: -12 }, 'io'], [760, { r: 4 }, 'io'], [900, {}]] });
  }

  {
    const a = cub([4.75, 19], [6.5, 12], [13, 5.5], [18.75, 4.75], 16), b = cub([19.25, 19], [17.5, 12], [11, 5.5], [5.25, 4.75], 16);
    const inside = ([x, y]) => Math.hypot(x - 12, y - 12) <= 8.6;
    add('xbox', 'The two curved strokes sweep in and cross on the ball', 'microsoft, console, games, gaming, controller, gamepass, sphere, logo',
      badge(C(12, 12, 10), [st(a, { w: 2.25, cut: a.filter(inside), move: 'a', pivot: [12, 12] }), st(b, { w: 2.25, cut: b.filter(inside), not: [[a, 3.4]], tone: 3, move: 'b', pivot: [12, 12] })]),
      { a: [[0, {}, 'io'], [300, { r: -48 }, 'io'], [620, { r: 12 }, 'io'], [800, {}], [900, {}]],
        b: [[0, {}, 'io'], [300, { r: 48 }, 'io'], [620, { r: -12 }, 'io'], [800, {}], [900, {}]] });
  }
}
