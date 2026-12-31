/* AI logos, redrawn in this set's own geometry. Times are ms of a 500 ms act. */
{
  const R = (s, r) => s ? 0 : r;
  const rect = (x, y, X, Y, r = 0) => s => box(x, y, X, Y, R(s, r));
  const poly = (pts, r = 0) => s => P(pts, R(s, r));
  const open = (pts, r = 0) => s => P(pts, R(s, r), false);
  const dot = (x, y, r) => C(x, y, r);
  const pick = (round, sharp) => s => s ? sharp : round;
  /* closed shape: outline, filled in solid; only tone 1 carries the soft body, so tri has no double edge */
  const shape = (d, more = {}) => ({ line: d, ...(more.tone > 1 ? {} : { body: d }), solid: d, ...more });
  /* open stroke in every style; w is its solid width */
  const ink = (d, more = {}, w = 2.5) => ({ line: d, solid: d, width: w, ...more });
  const stroke = (d, more = {}) => ({ style: 'line', line: d, ...more });
  /* soft backing of the line styles in duo and tri */
  const plate = d => ({ style: 'line', body: d });
  const dip = (v, t = 0, len = 200) => [[0, {}], ...(t ? [[t, {}, 'out']] : []), [t + len / 2, v, 'io'], [t + len, {}], [500, {}]];
  /* rest, pulls back to a, lands past it at b, settles; t is the start */
  const spring = (a, b, t = 0, len = 260) => [[0, {}], ...(t ? [[t, {}, 'io']] : []), [t + len * .35, a, 'io'], [t + len * .7, b, 'io'], [t + len, {}], [500, {}]];
  /* a signal: hidden in the still picture, runs through [ms, x, y] */
  const dotAt = (x, y, move, r = 1.9) => ({ extra: true, tone: 2, move, fill: C(x, y, r) });
  const travel = (...pts) => [[0, { o: 0 }], ...pts.map(([t, x, y]) => [t, { x, y }]), [500, { o: 0 }]];
  const turn = ([x, y], a) => {
    const t = a * Math.PI / 180, c = Math.cos(t), s = Math.sin(t);
    return [n(12 + (x - 12) * c - (y - 12) * s), n(12 + (x - 12) * s + (y - 12) * c)];
  };
  const polar = (r, a) => turn([12, 12 - r], a);
  /* a polyline as a filled band w wide (mitred joins), for cut-outs */
  const band = (pts, w) => {
    const h = w / 2, side = k => pts.map((p, i) => {
      const nrm = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l * k, (b[0] - a[0]) / l * k]; };
      const u = i ? nrm(pts[i - 1], p) : nrm(p, pts[1]), v = i < pts.length - 1 ? nrm(p, pts[i + 1]) : u;
      const m = h / (1 + u[0] * v[0] + u[1] * v[1]);
      return [n(p[0] + (u[0] + v[0]) * m), n(p[1] + (u[1] + v[1]) * m)];
    });
    return s => P([...side(1), ...side(-1).reverse()], R(s, w / 3));
  };
  /* details cut out of a solid body; duo and tri fill the holes again in the second tone */
  const inlay = list => list.map(([d, move, pivot]) => ({ style: 'solid', tone: 2, tones: ['duotone', 'tritone'], move, pivot, solid: d }));
  const holes = list => list.map(([d, move, pivot]) => ({ d, move, pivot }));
  /* one outline drawn as two halves of two tones, with no seam in normal */
  const halves = (left, right, full, move, pivot) => [
    stroke(left, { move, pivot }),
    stroke(right, { tone: 2, move, pivot }),
    { style: 'solid', tones: ['normal'], move, pivot, solid: full },
    { style: 'solid', tones: ['duotone', 'tritone'], move, pivot, solid: s => left(s) + 'Z' },
    { style: 'solid', tones: ['duotone', 'tritone'], tone: 2, move, pivot, solid: s => right(s) + 'Z' }
  ];
  /* maps a point of an original logo's grid to this one: (x0, y0) lands on the middle, k is the scale. f.d does the same to every "x y" pair of a path */
  const fit = (x0, y0, k) => {
    const f = ([x, y]) => [n(12 + (x - x0) * k), n(12 + (y - y0) * k)];
    f.d = s => s.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, x, y) => f([+x, +y]).join(' '));
    return f;
  };
  /* Bold fills the mark itself where a 2.5 outline would close its gaps: nb keeps an outline out of bold, ob puts a shape only into bold. */
  const val = (g, s, b) => typeof g === 'function' ? g(s, b) : g;
  const nb = g => (s, b) => b ? '' : val(g, s, b);
  const ob = g => (s, b) => b ? val(g, s, b) : '';
  const FULL = ['normal', 'tritone'];
  /* the points of an M, L, C, A (circular, short way) path, one list per subpath */
  const sample = d => {
    const out = [];
    let at;
    for (const [, c, args] of d.matchAll(/([MLCA])([^MLCAZ]*)/g)) {
      const a = args.trim().split(/[ ,]+/).map(Number), to = a.slice(-2), line = out[out.length - 1];
      if (c === 'M') out.push([to]);
      else if (c === 'L') line.push(to);
      else if (c === 'C') for (let i = 1; i <= 10; i++) {
        const t = i / 10, u = 1 - t;
        line.push([0, 1].map(k => n(u * u * u * at[k] + 3 * u * u * t * a[k] + 3 * u * t * t * a[2 + k] + t * t * t * a[4 + k])));
      } else {
        const dx = to[0] - at[0], dy = to[1] - at[1], len = Math.hypot(dx, dy), R = Math.max(a[0], len / 2);
        const h = Math.sqrt(Math.max(0, R * R - len * len / 4)) * (a[4] ? 1 : -1);
        const cx = (at[0] + to[0]) / 2 - dy / len * h, cy = (at[1] + to[1]) / 2 + dx / len * h;
        const from = Math.atan2(at[1] - cy, at[0] - cx);
        let turnBy = Math.atan2(to[1] - cy, to[0] - cx) - from;
        if (a[4] && turnBy < 0) turnBy += 2 * Math.PI;
        if (!a[4] && turnBy > 0) turnBy -= 2 * Math.PI;
        for (let i = 1; i <= 12; i++) line.push([n(cx + R * Math.cos(from + turnBy * i / 12)), n(cy + R * Math.sin(from + turnBy * i / 12))]);
      }
      at = to;
    }
    return out;
  };
  /* a drawn line as filled bands w wide, for bold only */
  const thick = (d, w, more = {}) => sample(d).map(pts => ({ style: 'line', ...more, fill: ob(band(pts, w)(true)) }));
  const ACT_MS = 900;
  const slow = moves => Object.fromEntries(Object.entries(moves).map(([k, v]) => [k, v.map(([t, ...rest]) => [Math.round(t * ACT_MS / 500), ...rest])]));
  const add = (name, does, keys, parts, moves) => icon({ name, does, src: 'own', keys, act: ACT_MS, parts, moves: slow(moves) });
  /* corners that keep a small radius when sharp, so a mitred tip does not leave the picture */
  const soft = (pts, r, sharp) => s => P(pts, s ? sharp : r);

  {
    /* the knot of the owner's file: six strokes for the line styles, its own outline and seven openings for solid */
    const arm = k => `M${turn([10.25, 20.3], k * 60).join(' ')}A4.4 4.4 0 0 0 ${turn([17.45, 17.3], k * 60).join(' ')}L${turn([17.45, 12.34], k * 60).join(' ')}L${turn([11.99, 9.21], k * 60).join(' ')}`;
    const outer = 'M20.57 10.19A4.98 4.98 0 0 0 20.14 6.09C19.05 4.19 16.85 3.22 14.71 3.68A4.98 4.98 0 0 0 10.95 2C8.76 2 6.82 3.41 6.15 5.49A4.98 4.98 0 0 0 2.81 7.91C1.71 9.8 1.96 12.19 3.43 13.81A4.98 4.98 0 0 0 3.86 17.91C4.95 19.81 7.15 20.78 9.29 20.32A4.98 4.98 0 0 0 13.05 22C15.24 22.01 17.18 20.59 17.86 18.51A4.98 4.98 0 0 0 21.19 16.09C22.29 14.2 22.04 11.81 20.57 10.19Z';
    const open = [
      'M13.05 20.69A3.74 3.74 0 0 1 10.65 19.82L10.77 19.76L14.75 17.46A.65 .65 0 0 0 15.08 16.89V11.28L16.76 12.25L16.79 12.3V16.94C16.79 19.01 15.12 20.69 13.05 20.69Z',
      'M5 17.25A3.73 3.73 0 0 1 4.55 14.74L4.67 14.81L8.65 17.11C8.85 17.23 9.1 17.23 9.3 17.11L14.17 14.3V16.25L14.14 16.3L10.12 18.62C8.32 19.66 6.03 19.04 5 17.25Z',
      'M3.95 8.56C4.39 7.8 5.08 7.22 5.9 6.92V11.65C5.9 11.89 6.02 12.11 6.22 12.22L11.09 15.03L9.4 16H9.35L5.32 13.68C3.53 12.64 2.92 10.35 3.95 8.56Z',
      'M17.78 11.78L12.91 8.97L14.6 8H14.65L18.68 10.32C20.47 11.35 21.09 13.65 20.05 15.44A3.75 3.75 0 0 1 18.1 17.08V12.34C18.1 12.11 17.98 11.89 17.78 11.78Z',
      'M19.45 9.26L19.33 9.19L15.35 6.89A.65 .65 0 0 0 14.7 6.89L9.84 9.69V7.75L9.86 7.7L13.88 5.38C15.68 4.34 17.97 4.96 19 6.75A3.75 3.75 0 0 1 19.45 9.26Z',
      'M8.92 12.72L7.24 11.75L7.2 11.7V7.05C7.21 4.98 8.88 3.31 10.95 3.31C11.83 3.31 12.68 3.62 13.35 4.18L13.23 4.24L9.25 6.54A.65 .65 0 0 0 8.92 7.11Z'
    ];
    const hex = 'M9.83 10.75L12 9.5L14.17 10.75V13.25L12 14.5L9.83 13.25Z';
    /* a path of absolute commands moved by (x, y); copies moved apart and laid together draw it heavier */
    const shift = (d, x, y) => d.replace(/([MLHVCA])([^MLHVCAZ]*)/g, (_, c, rest) => c + rest.match(/-?(\d*\.)?\d+/g).map(Number).map((v, i) =>
      c === 'H' ? n(v + x) : c === 'V' ? n(v + y) : c !== 'A' ? n(v + (i % 2 ? y : x)) : i % 7 < 5 ? v : n(v + (i % 7 === 6 ? y : x))).join(' '));
    /* bold is the drawing of solid, heavier by three copies moved apart; a stroke would close the loops */
    const knot = outer + hex + open.join('');
    const bold = [[.35, 0], [-.18, .3], [-.18, -.3]].map(([x, y]) => ({ style: 'line', move: 'a0', fill: (s, b) => b ? shift(knot, x, y) : '' }));
    const moves = {};
    for (let k = 0; k < 6; k++) moves['a' + k] = dip({ s: .92, r: 6 }, k * 55, 180);
    add('chatgpt', 'The six loops of the knot tighten one after another round the centre', 'openai, ai, assistant, chat, gpt, knot, language model, logo', [
      plate(outer),
      ...[0, 1, 2, 3, 4, 5].map(k => ({ style: 'line', tone: k % 2 + 1, move: 'a' + k, line: (s, b) => b ? '' : arm(k) })),
      ...bold,
      { style: 'line', tone: 2, tones: ['duotone', 'tritone'], fill: (s, b) => b ? hex : '' },
      { style: 'solid', solid: outer + hex, cuts: holes(open.map((d, k) => [d, 'a' + k])) },
      ...inlay([[hex]])
    ], moves);
  }

  {
    const f = fit(595, 605, 20 / 1194);
    const C0 = [595, 615];
    /* each ray: its tip, then its corners as in the original, from valley to valley */
    const rays = [
      [[20, 578], [[457, 650], [283, 644], [55, 634], [5, 605], [3, 576], [27, 559], [250, 575], [470, 592]]],
      [[135, 250], [[475, 584], [346, 496], [117, 339], [91, 266], [124, 230], [178, 235], [320, 345], [462, 450]]],
      [[330, 45], [[468, 441], [320, 182], [280, 100], [275, 64], [312, 13], [382, 13], [434, 101], [561, 363], [601, 461]]],
      [[700, 60], [[608, 455], [638, 130], [660, 48], [698, 24], [750, 72], [706, 330], [687, 427]]],
      [[985, 175], [[698, 427], [877, 207], [946, 140], [998, 140], [1035, 196], [1018, 255], [860, 462], [820, 530]]],
      [[1160, 515], [[824, 536], [1143, 475], [1185, 495], [1189, 514], [1172, 554], [960, 601], [788, 642]]],
      [[1165, 730], [[900, 655], [1130, 667], [1193, 724], [1189, 748], [1128, 779], [857, 715], [782, 699]]],
      [[1045, 995], [[837, 757], [1061, 963], [1067, 991], [1051, 1014], [1034, 1012], [787, 812]]],
      [[895, 1085], [[780, 820], [920, 1027], [925, 1081], [886, 1109], [853, 1103], [658, 802]]],
      [[575, 1170], [[650, 806], [617, 1167], [565, 1200], [535, 1177], [520, 1139], [592, 766]]],
      [[295, 1080], [[585, 767], [320, 1103], [264, 1093], [268, 1060], [523, 732]]],
      [[145, 915], [[520, 724], [205, 929], [149, 936], [124, 914], [127, 876], [468, 668]]]
    ];
    /* a ray widened about its own axis, by less towards the centre so that it stays tapered */
    const widen = (pts, tip, k) => {
      const ax = tip[0] - C0[0], ay = tip[1] - C0[1], len = Math.hypot(ax, ay), ux = ax / len, uy = ay / len;
      return pts.map(([x, y]) => {
        const along = (x - C0[0]) * ux + (y - C0[1]) * uy, across = (y - C0[1]) * ux - (x - C0[0]) * uy;
        const wide = across * (1 + (k - 1) * Math.min(1, Math.max(0, along) / len));
        return [C0[0] + along * ux - wide * uy, C0[1] + along * uy + wide * ux];
      });
    };
    const hub = dot(...f(C0), 2.2);
    const moves = {};
    rays.forEach((_, i) => { moves['r' + i] = spring({ s: .6 }, { s: 1.02 }, i * 20); });
    add('claude', 'The rays shoot out from the centre one after another', 'anthropic, ai, assistant, chat, starburst, sunburst, language model, logo', [
      { style: 'line', fill: ob(hub) },
      { style: 'solid', solid: hub },
      ...rays.flatMap(([tip, pts], i) => {
        const tone = i % 2 + 1, move = 'r' + i, c = f(C0), t = f(tip);
        /* the drawn line runs down the middle of the ray, so its edges stay within half a unit of the original's */
        const ray = open([c, t]);
        const shaped = k => poly([C0, ...widen(pts, tip, k)].map(p => f(p)), .25);
        return [
          { style: 'line', tone, move, body: shaped(1), line: nb(ray) },
          { style: 'line', tone, move, tones: tone === 2 ? FULL : undefined, fill: ob(shaped(1.4)) },
          { style: 'solid', tone, move, solid: shaped(1.2) }
        ];
      })
    ], moves);
  }

  {
    const f = fit(787, 782, 19 / 1257);
    const rim = [[603, 175], [790, 270], [1010, 190], [1185, 340], [1310, 480], [1335, 730], [1395, 950], [1280, 1190], [1080, 1370], [785, 1300], [530, 1385], [330, 1200], [180, 950], [230, 700], [225, 480], [420, 300]].map(p => f(p));
    const brain = rim.map((p, i) => {
      const q = rim[(i + 1) % rim.length], r = n(Math.hypot(q[0] - p[0], q[1] - p[1]) * .7);
      return (i ? '' : `M${p[0]} ${p[1]}`) + `A${r} ${r} 0 0 1 ${q[0]} ${q[1]}`;
    }).join('') + 'Z';
    const nodes = [[423, 569], [554, 814], [333, 998], [957, 448], [1164, 570], [1219, 938], [990, 1184]].map(p => f(p));
    const traces = [
      [[785, 450], [660, 450], [560, 569], [423, 569]],
      [[554, 814], [554, 960], [660, 1050], [785, 1050]],
      [[333, 998], [440, 1150], [580, 1150]],
      [[957, 448], [957, 600], [860, 670], [785, 670]],
      [[1164, 570], [1070, 570], [970, 750]],
      [[1219, 938], [1100, 850], [785, 850]],
      [[990, 1184], [990, 1060], [890, 1000], [785, 1000]]
    ].map(t => t.map(p => f(p)));
    const split = [f([785, 270]), f([785, 1300])];
    const cut = [
      [band(split, .8)],
      ...traces.map(t => [band(t, .8)]),
      ...nodes.map((p, i) => [dot(p[0], p[1], 1), 'p' + (i % 2 + 1), p])
    ];
    const moves = {
      sig: travel([30, 0, 0], [130, 1.9, 0], [230, 3.2, 1.8], [240, 3.2, 1.8]),
      sig2: travel([250, 0, 0], [340, -1.5, 0], [430, -2.9, 2.9], [440, -2.9, 2.9]),
      p1: dip({ s: 1.3 }, 0, 120), p2: dip({ s: 1.3 }, 230, 120)
    };
    add('claude-brain', 'Signals run along the folds from node to node', 'anthropic, ai, thinking, memory, neural, reasoning, mind, nodes', [
      shape(brain, { cuts: holes(cut).map(c => c.d === cut[8][0] || c.d === cut[11][0] ? c : { d: c.d }) }),
      stroke(open(split)),
      ...traces.map(t => stroke(open(t, .5), { tone: 2 })),
      ...nodes.map((p, i) => ({ style: 'line', tone: 2, move: 'p' + (i % 2 + 1), pivot: p, fill: dot(p[0], p[1], 1.05) })),
      { extra: true, style: 'line', tone: 2, move: 'sig', fill: dot(nodes[0][0], nodes[0][1], 1.3) },
      { extra: true, style: 'line', tone: 2, move: 'sig2', fill: dot(nodes[3][0] + 2.9, nodes[3][1] + 1, 1.3) },
      ...inlay(cut.slice(1).map(([d, move, pivot], i) => i === 7 || i === 10 ? [d, move, pivot] : [d]))
    ], moves);
  }

  {
    const f = fit(12, 11.76, 18.7 / 24);
    const a = poly([[6.57, 3.52], [10.33, 3.52], [16.9, 20], [13.23, 20], [11.89, 16.54], [5.01, 16.54], [3.67, 20], [0, 20]].map(p => f(p)), .25);
    const eye = poly([[10.7, 13.47], [8.45, 7.68], [6.2, 13.47]].map(p => f(p)), .2);
    const sl = poly([[13.82, 3.52], [17.42, 3.52], [24, 20], [20.4, 20]].map(p => f(p)), .25);
    const full = s => a(s) + eye(s);
    add('anthropic', 'The slanted stroke slides in beside the A and stops', 'ai, company, claude, letter, slash, research lab, brand, logo', [
      { line: (s, b) => b ? '' : full(s), fill: (s, b) => b ? full(s) : '', body: full, style: 'line' },
      { solid: full, style: 'solid' },
      { line: (s, b) => b ? '' : sl(s), fill: (s, b) => b ? sl(s) : '', body: sl, style: 'line', tone: 2, move: 'in' },
      { solid: sl, style: 'solid', tone: 2, move: 'in' }
    ], { in: [[0, {}, 'io'], [170, { x: .2 }, 'io'], [330, { x: -.8 }, 'io'], [430, {}], [500, {}]] });
  }

  add('eleven-labs', 'The two bars rise and fall in turn like a voice level', 'elevenlabs, ai, voice, speech, audio, text to speech, bars, logo', [
    shape(rect(5.85, 2, 9.95, 22, .5), { move: 'a', pivot: [7.9, 12] }),
    shape(rect(14.05, 2, 18.15, 22, .5), { tone: 2, move: 'b', pivot: [16.1, 12] })
  ], {
    a: [[0, {}, 'io'], [90, { sy: .45 }, 'io'], [210, { sy: 1 }, 'io'], [320, { sy: .65 }, 'io'], [430, {}], [500, {}]],
    b: [[0, {}], [60, {}, 'io'], [160, { sy: .5 }, 'io'], [280, { sy: 1 }, 'io'], [380, { sy: .7 }, 'io'], [480, {}], [500, {}]]
  });

  {
    const f = fit(21.75, 32.5, 19.4 / 65);
    const top = poly([[27.5, 1], [31, 7.5], [32, 16.4], [28, 22.5], [24.4, 26.5], [19.9, 29.5], [14.7, 34], [13.7, 40], [14, 42.3], [8, 40], [4, 34], [2.4, 28], [4, 22], [7, 17.4], [12, 12.5], [20.3, 6.1]].map(p => f(p)), 1.6);
    const bottom = poly([[33, 24.6], [40.3, 28], [43.3, 33.6], [43.4, 36.3], [42, 41.4], [36.5, 48], [26.2, 56.6], [19.3, 63.6], [14.5, 57], [13.5, 54.8], [14.4, 46.6], [17.6, 42.2], [26, 36], [34.2, 28.4]].map(p => f(p)), 1.6);
    const mid = poly([[4.4, 32.8], [21.7, 26], [31.4, 24.3], [39.6, 28.9], [18.1, 41.7], [12.7, 42.7]].map(p => f(p)), .5);
    add('firebase-studio', 'The upper flame half slides over the lower one and locks', 'google, ai, ide, flame, app builder, development, cloud editor, logo', [
      shape(bottom),
      shape(top, { tone: 2, move: 'top' }),
      { style: 'line', line: mid, move: 'mid' },
      { style: 'solid', tones: ['duotone', 'tritone'], tone: 3, move: 'mid', solid: mid }
    ], {
      top: [[0, {}, 'io'], [130, { x: 1.5, y: -.2 }, 'in'], [300, { x: -.4, y: .5 }, 'out'], [400, {}], [500, {}]],
      mid: [[0, {}], [200, {}, 'out'], [300, { x: .6, y: -.4 }, 'io'], [420, {}], [500, {}]]
    });
  }

  {
    const f = fit(16, 16, 20 / 32);
    const q = pts => poly(pts.map(p => f(p)), 0);
    const letters = [
      [q([[9, 12], [12, 12], [12, 15], [15, 15], [15, 12], [12, 9], [9, 9], [9, 6], [6, 6], [6, 15], [9, 15]]), 'l0', f([10.5, 10.5])],
      [q([[26, 12], [23, 12], [23, 9], [20, 6], [17, 6], [17, 9], [20, 9], [20, 12], [17, 12], [17, 15], [26, 15]]), 'l1', f([21.5, 10.5])],
      [q([[15, 26], [15, 23], [9, 23], [9, 17], [6, 17], [6, 23.2], [8.8, 26]]), 'l2', f([10.5, 21.5])],
      [s => q([[23, 26], [23, 24], [26, 24], [26, 19], [24, 17], [20, 17], [20, 19], [17, 19], [17, 24], [19, 26]])(s) + q([[20, 20], [23, 20], [23, 23], [20, 23]])(s), 'l3', f([21.5, 21.5])]
    ];
    const bits = [[q([[12, 6], [15, 6], [15, 9], [12, 9]]), 'l0', f([10.5, 10.5])], [q([[12, 17], [15, 17], [15, 20], [12, 20]]), 'l2', f([10.5, 21.5])]];
    const outer = q([[0, 0], [32, 0], [32, 32], [0, 32]]), inner = q([[3, 3], [29, 3], [29, 29], [3, 29]]), mid = q([[1.5, 1.5], [30.5, 1.5], [30.5, 30.5], [1.5, 30.5]]);
    const all = [...letters, ...bits];
    const moves = {};
    for (let i = 0; i < 4; i++) moves['l' + i] = spring({ s: .7 }, { s: 1.1 }, i * 80);
    add('kilo-code', 'The four letters light up in reading order inside the frame', 'kilocode, ai, coding agent, editor extension, letters, developer, assistant, logo', [
      { style: 'line', body: outer, line: mid },
      { style: 'solid', solid: s => outer(s) + inner(s) },
      ...all.map(([d, move, pivot]) => ({ tone: 2, style: 'line', move, pivot, fill: d })),
      ...all.map(([d, move, pivot]) => ({ tone: 2, style: 'solid', move, pivot, solid: d }))
    ], moves);
  }

  {
    const left = pick('M3.5 20V8.5a5.25 5.25 0 0 1 10.5 0V9.5', 'M3.5 21V8.5a5.25 5.25 0 0 1 10.5 0V9.5');
    const right = pick('M14 9.5h1.75a5.75 5.75 0 0 1 0 11.5H4.5Q3.5 21 3.5 20', 'M14 9.5h1.75a5.75 5.75 0 0 1 5.75 5.75V21H3.5');
    const lobeL = pick('M3.5 20V8.5a5.25 5.25 0 0 1 10.5 0V21H4.5Q3.5 21 3.5 20Z', 'M3.5 21V8.5a5.25 5.25 0 0 1 10.5 0V21Z');
    const lobeR = pick('M14 9.5h1.75a5.75 5.75 0 0 1 0 11.5H14Z', 'M14 9.5h1.75a5.75 5.75 0 0 1 5.75 5.75V21H14Z');
    const beatL = { move: 'a', pivot: [8.75, 21] }, beatR = { move: 'b', pivot: [14, 21] };
    add('lovable', 'The two lobes swell one after the other like a heartbeat', 'ai, app builder, heart, vibe coding, web apps, love, generator, logo', [
      plate('M5.5 8.5a3.25 3.25 0 0 1 6.5 0v3h3.75a3.75 3.75 0 0 1 0 7.5H5.5Z'),
      stroke(left, beatL), stroke(right, { tone: 2, ...beatR }),
      { style: 'solid', ...beatL, solid: lobeL },
      { style: 'solid', tone: 2, ...beatR, solid: lobeR }
    ], { a: dip({ sy: 1.04, sx: 1.04 }, 40, 180), b: dip({ sy: 1.06, sx: 1.02 }, 230, 180) });
  }

  {
    const f = fit(29.2, 29.7, 20 / 54.7);
    const hand = poly([[44, 57], [50, 36], [48, 33.3], [46, 35], [44, 34], [42.6, 28.4], [41.2, 26], [42, 21], [39, 15.4], [35.6, 14.9], [31, 16.9], [27.9, 21], [21, 18], [15, 17], [8.5, 20.7], [9, 27], [13.6, 30.2], [16.2, 31.1], [15.2, 33.4], [15.2, 36.4], [16.6, 39.2], [17, 43], [20, 46], [28, 48.8], [36.7, 51], [39, 57]].map(p => f(p)), 1.4);
    const eye = poly([[29, 39], [31.5, 37.7], [31.4, 35.4], [28.5, 31.5], [23.5, 30.7], [20.4, 32.3], [19.3, 35.5], [21.4, 37], [21, 40.7], [24, 43], [32, 45.6], [35.3, 46.4], [40.6, 46.3], [44.6, 38.8], [40, 36.6], [39.9, 34.7], [38.3, 29.7], [37, 24], [37.8, 21], [37, 19.2], [33.4, 20.5], [29.4, 26.4], [25.4, 24.5], [19.8, 22], [12.4, 22.6], [19.1, 27.6], [23, 26.5], [30.3, 27.6], [35.5, 34.4], [35.7, 38.3], [34.3, 41.7], [28.6, 43.2], [24.9, 39.3], [28.2, 38.6]].map(p => f(p)), 1.2);
    const full = s => hand(s) + eye(s);
    const finger = (a, b, move) => ink(open([f(a), f(b)]), { tone: 2, move, pivot: f(b) }, 1.9);
    add('manus', 'The fingers fold in one by one and open', 'ai, agent, hand, gesture, assistant, automation, fingers, logo', [
      { style: 'line', fill: ob(full) },
      { style: 'line', body: hand, line: nb(f.d('M16 31C8 28 8 19 16 19C21 19 25 22 28 23.5C31 18 35 16 37.5 18C40 20 39 23 38.5 27C38 32 42 33 42 37C45 39 47 36 49 35C49 44 46 52 43 55') + f.d('M16 31C13 40 19 45 28 47C34 48.5 38 50 39 53') + f.d('M19 28.5C25 25 38 29 38 38C38 46 26 45 25 40C24 37 28 36 31 38')) },
      { style: 'solid', solid: full },
      finger([11.5, 10], [15.8, 13], 'f0'), finger([21.9, 4.7], [22.9, 9.9], 'f1'), finger([32, 5.8], [30.2, 10.7], 'f2')
    ], { f0: dip({ sy: .35, sx: .35 }, 0, 240), f1: dip({ sy: .35 }, 110, 240), f2: dip({ sy: .35, sx: .5 }, 220, 240) });
  }

  {
    const f = fit(349, 291.5, 18.4 / 698);
    const d = str => f.d(str);
    const big = pick(d('M102.7 9C231 64 408 217 440 421C292 361 179 393 100.3 441.6C220 289 166 116 102.7 9Z'), d('M102.7 9C231 64 408 217 440 421C292 361 179 393 100.3 441.6C220 289 166 116 102.7 9Z'));
    const jib = d('M289.4 80C390 111 530 259 578 418C552 408 532 397.5 495.4 407C460 277 396 154 289.4 80Z');
    const hull = d('M77.4 531.7L54.5 488L644.5 450C598 492 538.5 526 478 554');
    const waves = [
      'M9 573.5C29 573.5 59 531.5 94 525.5C114 525.5 129 567.5 179 573.5',
      'M179 573.5C214 573.5 229 531.5 264 531.5C299 531.5 314 573.5 349 573.5',
      'M349 573.5C384 573.5 399 531.5 434 531.5C469 531.5 484 573.5 519 573.5',
      'M519 573.5C554 573.5 569 531.5 604 531.5C639 531.5 654 573.5 689 573.5'
    ];
    add('midjourney', 'The sails fill with wind and the wave runs under the hull', 'ai, image generation, art, sailboat, ship, boat, pictures, logo', [
      { move: 'rock', pivot: f([349, 500]), parts: [
        { style: 'line', line: nb(big), body: big, move: 'main', pivot: f([270, 420]) },
        { style: 'line', fill: ob(big), move: 'main', pivot: f([270, 420]) },
        { solid: big, style: 'solid', move: 'main', pivot: f([270, 420]) },
        { style: 'line', line: nb(jib), body: jib, move: 'jib', pivot: f([500, 405]) },
        { style: 'line', fill: ob(jib), tones: FULL, move: 'jib', pivot: f([500, 405]) },
        { solid: jib, style: 'solid', move: 'jib', pivot: f([500, 405]) },
        { line: nb(hull), body: hull + 'Z', tone: 2, style: 'line' },
        ...thick(d('M77.4 515L54.5 471L644.5 433C598 475 538.5 509 478 537'), 1.3, { tone: 2 }),
        { solid: hull, width: 1.6, tone: 2, style: 'solid' }
      ] },
      ...waves.flatMap((w, i) => [
        { style: 'line', line: nb(d(w)), tone: 2, move: 'w' + i },
        { style: 'solid', solid: d(w), width: 1.6, tone: 2, move: 'w' + i },
        ...thick(d(w.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, x, y) => `${x} ${+y + 22}`)), 1.5, { tone: 2, move: 'w' + i })
      ])
    ], {
      rock: [[0, {}, 'io'], [110, { r: -3 }, 'io'], [250, { r: 3 }, 'io'], [370, { r: -1.5 }, 'io'], [450, {}], [500, {}]],
      main: [[0, {}, 'io'], [130, { sx: .9 }, 'out'], [280, { sx: 1.05 }, 'io'], [430, {}], [500, {}]],
      jib: [[0, {}], [60, {}, 'io'], [180, { sx: .85 }, 'out'], [320, { sx: 1.05 }, 'io'], [450, {}], [500, {}]],
      w0: dip({ y: -.5 }, 20, 200), w1: dip({ y: -.5 }, 100, 200), w2: dip({ y: -.5 }, 180, 200), w3: dip({ y: -.5 }, 260, 200)
    });
  }

  {
    const f = fit(114, 60, 20 / 228);
    const nodes = [[24, 60], [84, 60], [204, 24], [180, 96]].map(p => f(p));
    const R = 1.58, r = 1.05;
    const links = [
      [f.d('M36 60L72 60'), 'a'],
      [f.d('M96 60L117 60C135 60 126 24 153 24L192 24'), 'b'],
      [f.d('M117 60C135 60 126 96 153 96L168 96'), 'b']
    ];
    /* bold and solid: heavier rings, spread a little so that the links between them still show */
    const wide = [4.4, 10.3, 19.5, 17.6];
    const node = ([x, y], i) => {
      const at = { move: 'n' + i, pivot: [x, y] }, X = wide[i];
      return [
        { style: 'line', body: dot(x, y, R), line: nb(dot(x, y, R)), ...at },
        { style: 'line', fill: ob(dot(X, y, 2.3) + dot(X, y, .85)), ...at },
        { style: 'solid', solid: dot(X, y, 2.5) + dot(X, y, .55), ...at }
      ];
    };
    const run = (from, ...pts) => travel(...pts.map(([t, X, Y]) => { const p = f([X, Y]), o = f(from); return [t, n(p[0] - o[0]), n(p[1] - o[1])]; }));
    const dots = (from, move) => ({ extra: true, tone: 2, move, fill: dot(...f(from), 1.4) });
    add('n8n', 'A signal runs from the first node, splits and reaches the last two', 'automation, workflow, nodes, integration, pipeline, flow, low code, logo', [
      ...links.map(([d]) => ({ style: 'line', line: nb(d), tone: 2 })),
      /* bold and solid links stop short of the holes, or their width would fill them */
      ...['M6.6 12L8 12', 'M12.5 12C14 12 13.2 8.85 15.4 8.85L17.2 8.85', 'M12.5 12C14 12 13.2 15.15 15.3 15.15'].flatMap(d => [
        { style: 'line', line: ob(d), tone: 2 },
        { style: 'solid', solid: d, width: 2, tone: 2 }
      ]),
      ...nodes.flatMap(node),
      dots([36, 60], 's'), dots([117, 60], 'up'), dots([117, 60], 'down')
    ], {
      s: run([36, 60], [50, 36, 60], [140, 72, 60]),
      up: run([117, 60], [200, 117, 60], [260, 133, 42], [310, 153, 24], [360, 192, 24]),
      down: run([117, 60], [200, 117, 60], [260, 133, 78], [310, 153, 96], [360, 168, 96]),
      n0: dip({ s: 1.1 }, 0, 100), n1: dip({ s: 1.25 }, 150, 100), n2: dip({ s: 1.12 }, 340, 130), n3: dip({ s: 1.12 }, 340, 130)
    });
  }

  {
    const f = fit(323, 427, 20 / 854);
    const d = str => f.d(str);
    const earL = 'M100 240C92 180 92 115 108 75C120 38 135 25 150 25C175 25 205 90 210 215';
    const earR = 'M546 240C554 180 554 115 538 75C526 38 511 25 496 25C471 25 441 90 436 215';
    const sideL = 'M45 840C35 800 45 750 68 712C74 695 70 680 52 660C25 610 25 525 62 472C28 440 20 400 30 360C40 300 62 265 100 240';
    const sideR = 'M601 840C611 800 601 750 578 712C572 695 576 680 594 660C621 610 621 525 584 472C618 440 626 400 616 360C606 300 584 265 546 240';
    const brow = 'M210 215C245 160 285 133 323 133C361 133 401 160 436 215';
    const base = 'M100 240C130 215 170 208 210 215M436 215C476 208 516 215 546 240';
    const sil = 'M45 840C35 800 45 750 68 712C74 695 70 680 52 660C25 610 25 525 62 472C28 440 20 400 30 360C40 300 62 265 100 240C92 180 92 115 108 75C120 38 135 25 150 25C175 25 205 90 210 215C245 160 285 133 323 133C361 133 401 160 436 215C441 90 471 25 496 25C511 25 526 38 538 75C554 115 554 180 546 240C584 265 606 300 616 360C626 400 618 440 584 472C621 525 621 610 594 660C576 680 572 695 578 712C601 750 611 800 601 840Z';
    const muzzle = d('M323 375C390 375 440 415 440 461C440 515 395 547 323 547C251 547 206 515 206 461C206 415 256 375 323 375Z');
    const eyes = [f([158, 395]), f([488, 395])];
    const nose = d('M300 440C310 432 318 440 323 444C328 440 336 432 346 440C358 452 342 460 335 468L335 488M335 468M300 440C288 452 304 460 311 468L311 488');
    add('ollama', "The llama's ears twitch in turn and its eyes blink", 'llama, local models, ai, run models, animal, alpaca, offline, logo', [
      { style: 'line', body: d(sil) },
      { style: 'line', line: nb(d(sideL) + d(sideR) + d(brow) + d(base)) },
      { style: 'solid', solid: d(sideL) + d(sideR) + d(brow) + d(base), width: 1.5 },
      ...thick(d(sideL) + d(sideR) + d(brow) + d(base), 1.7),
      ...[[earL, 'l', f([155, 225])], [earR, 'r', f([491, 225])]].flatMap(([ear, move, pivot]) => [
        { style: 'line', line: nb(d(ear)), tone: 2, move, pivot },
        { style: 'solid', solid: d(ear), width: 1.5, tone: 2, move, pivot },
        ...thick(d(ear), 1.6, { tone: 2, move, pivot })
      ]),
      { style: 'line', line: nb(muzzle), tone: 2 },
      { style: 'solid', solid: muzzle, width: 1.5, tone: 2 },
      ...thick(muzzle, 1.2, { tone: 2 }),
      { fill: nb(nose), tone: 2 },
      { style: 'line', fill: ob(dot(12, f([0, 462])[1], .65)), tone: 2 },
      ...eyes.map(([x, y]) => ({ tone: 2, move: 'blink', pivot: [12, y], fill: dot(x, y, .85) }))
    ], {
      l: [[0, {}, 'out'], [60, { r: -14 }, 'io'], [120, { r: 4 }, 'io'], [180, {}], [500, {}]],
      r: [[0, {}], [160, {}, 'out'], [220, { r: 14 }, 'io'], [280, { r: -4 }, 'io'], [340, {}], [500, {}]],
      blink: dip({ sy: .1 }, 340, 130)
    });
  }

  {
    const f = fit(60, 57.5, 20 / 116);
    const body = f.d('M60 10C30 10 15 35 15 55C15 75 30 95 45 100L45 110L55 110L55 100C55 100 60 102 65 100L65 110L75 110L75 100C90 95 105 75 105 55C105 35 90 10 60 10Z');
    const clawL = f.d('M20 45C5 40 0 50 5 60C10 70 20 65 25 55C28 48 25 45 20 45Z');
    const clawR = f.d('M100 45C115 40 120 50 115 60C110 70 100 65 95 55C92 48 95 45 100 45Z');
    const eyes = [f([45, 35]), f([75, 35])];
    const cut = eyes.map(([x, y]) => [dot(x, y, 1.1), 'eyes', [12, y]]);
    add('openclaw', 'The two claws snap while the feelers sway', 'claw, lobster, crab, ai agent, assistant, pincers, open source, logo', [
      shape(body, { cuts: holes(cut) }),
      shape(clawL, { tone: 2, move: 'cl', pivot: f([23, 52]) }),
      shape(clawR, { tone: 2, move: 'cr', pivot: f([97, 52]) }),
      ink(f.d('M45 15Q35 5 30 8'), { move: 'fl', pivot: f([45, 15]) }, 1.2),
      ink(f.d('M75 15Q85 5 90 8'), { move: 'fr', pivot: f([75, 15]) }, 1.2),
      ...eyes.map(([x, y]) => ({ style: 'line', tone: 2, move: 'eyes', pivot: [12, y], fill: dot(x, y, 1.1) })),
      ...inlay(cut)
    ], {
      cl: [[0, {}, 'out'], [90, { r: 10 }, 'in'], [150, { r: -10 }, 'out'], [260, { r: 10 }, 'in'], [320, { r: -10 }, 'io'], [430, {}], [500, {}]],
      cr: [[0, {}, 'out'], [90, { r: -10 }, 'in'], [150, { r: 10 }, 'out'], [260, { r: -10 }, 'in'], [320, { r: 10 }, 'io'], [430, {}], [500, {}]],
      fl: [[0, {}, 'io'], [130, { r: -14 }, 'io'], [300, { r: 10 }, 'io'], [450, {}], [500, {}]],
      fr: [[0, {}, 'io'], [130, { r: -10 }, 'io'], [300, { r: 14 }, 'io'], [450, {}], [500, {}]],
      eyes: dip({ sy: .2 }, 300, 130)
    });
  }

  {
    const outer = rect(4, 2, 20, 22, .4), hole = rect(8, 6, 16, 18, .3);
    const frame = s => outer(s) + hole(s);
    add('opencode', 'The inner block fills from the bottom like a cursor cell', 'ai, coding agent, terminal, editor, developer, open source, cursor block, logo', [
      { line: frame, body: frame, solid: frame },
      { style: 'line', tone: 2, move: 'fill', pivot: [12, 18], fill: rect(8, 10, 16, 18, .3) },
      { style: 'solid', tones: ['normal'], move: 'fill', pivot: [12, 17.2], solid: rect(8.8, 10, 15.2, 17.2, .3) },
      { style: 'solid', tones: ['duotone', 'tritone'], tone: 2, move: 'fill', pivot: [12, 18], solid: rect(8, 10, 16, 18, .3) }
    ], { fill: [[0, {}, 'io'], [140, { sy: .15 }, 'io'], [190, { sy: .15 }, 'io'], [370, { sy: 1.1 }, 'io'], [450, {}], [500, {}]] });
  }

  {
    const f = fit(256, 249, 18.2 / 511);
    const up = f.d('M0 205C15 205 55 198 85 180C120 158 140 135 190 108C255 72 310 76 357 76L357 33L511 121L357 210L357 166C320 166 280 166 240 190C215 205 200 218 175 249C200 280 215 293 240 308C280 332 320 332 357 332L357 288L508 376L357 465L357 422C310 422 255 426 190 390C140 363 120 340 85 318C55 300 15 294 0 294Z');
    const tipU = f.d('M357 33L511 121L357 210Z'), tipD = f.d('M357 288L508 376L357 465Z');
    const trunk = f.d('M0 205C15 205 55 198 85 180C120 158 140 135 190 108C255 72 310 76 357 76L357 166C320 166 280 166 240 190C215 205 200 218 175 249C200 280 215 293 240 308C280 332 320 332 357 332L357 422C310 422 255 426 190 390C140 363 120 340 85 318C55 300 15 294 0 294Z');
    const dots = (X, Y, move) => ({ extra: true, tone: 2, move, fill: dot(...f([X, Y]), 1.6) });
    const run = (from, ...pts) => travel(...pts.map(([t, X, Y]) => { const p = f([X, Y]), o = f(from); return [t, n(p[0] - o[0]), n(p[1] - o[1])]; }));
    add('openrouter', 'A signal comes in on the single path and leaves by both arrows', 'ai, model routing, api gateway, split, fork, arrows, language models, logo', [
      { style: 'line', body: up, line: up },
      { style: 'solid', solid: trunk },
      shape(tipU, { style: 'solid', tone: 2, move: 'h', pivot: f([357, 121]) }),
      shape(tipD, { style: 'solid', tone: 2, move: 'h', pivot: f([357, 376]) }),
      dots(20, 249, 's'), dots(175, 249, 'up'), dots(175, 249, 'down')
    ], {
      s: run([20, 249], [40, 20, 249], [150, 175, 249]),
      up: run([175, 249], [150, 175, 249], [210, 220, 165], [270, 300, 121], [330, 430, 121]),
      down: run([175, 249], [150, 175, 249], [210, 220, 333], [270, 300, 377], [330, 430, 377]),
      h: spring({ s: .8 }, { s: 1.02 }, 320, 180)
    });
  }

  {
    const f = fit(12, 12, 19 / 22);
    const q = pts => poly(pts.map(p => f(p)), .35);
    const outer = q([[11.7, 1], [12.6, 1.34], [13.9, 3.5], [19.5, 3.5], [21.4, 6.6], [20.25, 9.5], [22.9, 14.4], [21.3, 17.6], [18.5, 17.85], [15.7, 22.65], [15, 23], [11.6, 22.9], [10.1, 20.36], [4.2, 20.3], [2.55, 17.3], [3.78, 14.75], [1.2, 10], [1.2, 9], [2.8, 6.3], [5.85, 6.2], [8.7, 1.25], [9.3, 1]]);
    const hole = q([[9.2, 1.75], [6.2, 6.87], [3.25, 6.87], [9.02, 17.1], [6.15, 17.18], [4.7, 19.7], [10.55, 19.75], [12.05, 22.25], [17.95, 12.1], [19.5, 14.68], [22.3, 14.65], [19.43, 9.48], [20.83, 6.9], [9.18, 6.85], [10.6, 4.23]]);
    const tri = q([[15.47, 9.77], [12, 15.88], [8.5, 9.8]]);
    const full = s => outer(s) + hole(s) + tri(s);
    add('qwen', 'The three folded arms turn past each other and lock', 'alibaba, ai, language model, knot, hexagon, triskelion, open models, logo', [
      { line: (s, b) => b ? '' : outer(s) + hole(s), fill: (s, b) => b ? outer(s) + hole(s) : '', body: full, style: 'line' },
      { solid: s => outer(s) + hole(s), style: 'solid' },
      { style: 'line', tone: 2, move: 'a', line: tri, pivot: [12, 11.1] },
      { style: 'solid', tone: 2, move: 'a', pivot: [12, 11.1], solid: tri }
    ], { a: [[0, {}], [20, {}, 'io'], [180, { r: 130 }, 'io'], [320, { r: 120 }], [321, {}], [500, {}]] });
  }

  {
    const f = fit(220, 226, 19 / 452);
    const head = 'M191 0C114 8 119 177 125 227L64 227C44 302 20 377 0 451L184 451L184 321';
    const bowl = 'L232 326L231 320C374 290 418 114 292 32C260 12 220 -1 191 0Z';
    const outline = f.d(head + 'C198 357 236 413 254 451L440 451L370 326L232 326L231 320C374 290 418 114 292 32C260 12 220 -1 191 0Z');
    const lens = f.d('M181 30C228 34 228 257 188 296C140 295 140 34 181 30Z');
    const stem = f.d(head + bowl), leg = f.d('M184 321C198 357 236 413 254 451L440 451L370 326L232 326Z');
    const squeeze = { move: 'lens', pivot: f([184, 163]) }, swing = { move: 'leg', pivot: f([232, 326]) };
    add('recraft', 'The leg of the R swings out while the slot in the bowl narrows', 'ai, image generation, design, vector art, letter r, graphics, illustration, logo', [
      { style: 'line', body: outline + lens, line: outline },
      { style: 'line', line: lens, tone: 2, ...squeeze },
      { style: 'solid', solid: stem + lens },
      { style: 'solid', solid: leg, tone: 2, ...swing }
    ], {
      lens: [[0, {}, 'io'], [150, { sx: .4 }, 'io'], [310, { sx: 1.1 }, 'io'], [420, {}], [500, {}]],
      leg: [[0, {}, 'io'], [160, { r: -20 }, 'out'], [300, { r: 0 }, 'io'], [420, {}], [500, {}]]
    });
  }

  {
    const tl = s => s ? 'M3.67 2H12V8.67H3.67Z' : 'M3.67 3.25Q3.67 2 4.92 2H10.75Q12 2 12 3.25V8.67H4.92Q3.67 8.67 3.67 7.42Z';
    const mid = s => s ? 'M12 8.67H20.33V15.33H12Z' : 'M12 8.67H19.08Q20.33 8.67 20.33 9.92V14.08Q20.33 15.33 19.08 15.33H12Z';
    const bl = s => s ? 'M3.67 15.33H12V22H3.67Z' : 'M3.67 16.58Q3.67 15.33 4.92 15.33H12V20.75Q12 22 10.75 22H4.92Q3.67 22 3.67 20.75Z';
    const slide = t => spring({ x: -1.6 }, { x: .5 }, t, 270);
    add('replit', 'The three blocks slide in from the left, top, middle, bottom', 'ide, online editor, coding, cloud development, ai agent, blocks, programming, logo',
      [shape(tl, { move: 't' }), shape(mid, { tone: 2, move: 'm' }), shape(bl, { move: 'b' })], { t: slide(0), m: slide(110), b: slide(220) });
  }

  {
    const f = fit(421, 297.5, 17.4 / 481);
    const q = pts => poly(pts.map(p => f(p)), .25);
    /* bold is each stroke a little wider than the original */
    const bar = (pts, more, tones) => {
      const mid = pts.reduce((sum, p) => sum + p[0], 0) / pts.length;
      const line = q(pts), fat = q(pts.map(([x, y]) => [mid + (x - mid) * 1.12, y]));
      return [
        { style: 'line', line: nb(line), body: line, ...more },
        { style: 'line', fill: ob(fat), tones, ...more },
        { style: 'solid', solid: line, ...more }
      ];
    };
    add('xai', 'The long stroke slashes down across the short one', 'grok, ai, company, letters, slash, elon musk, research lab, logo', [
      ...bar([[202, 538], [303.5, 538], [354, 466], [303, 393]], { move: 'hit' }),
      ...bar([[557, 212], [565, 538], [632, 538], [640, 93]], {}),
      ...bar([[640, 57], [539, 57], [379, 285], [430, 357]], { tone: 2, move: 'cut' }, FULL),
      ...bar([[202, 212], [430, 538], [532, 538], [303, 212]], { move: 'hit' })
    ], {
      cut: [[0, {}, 'io'], [150, { x: .6, y: -.2 }, 'in'], [270, { x: -.6, y: .8 }, 'io'], [390, {}], [500, {}]],
      hit: [[0, {}], [200, {}, 'out'], [270, { x: -.2, y: -.5 }, 'io'], [340, { x: .2, y: .1 }, 'io'], [420, {}], [500, {}]]
    });
  }

  {
    const f = fit(512, 512, 20 / 1024);
    const low = f.d('M395 634L736 381C753 369 776 374 784 393C826 494 808 616 724 700C641 784 525 802 419 760L304 814C469 928 671 900 797 773C897 673 928 536 899 413C857 231 909 159 1024 0L883 142L395 634Z');
    const high = f.d('M325 695C206 581 227 404 328 302C403 226 527 195 634 241L749 187C729 172 702 156 671 144C533 87 368 115 255 228C147 337 113 504 172 647C215 753 144 829 72 905C46 932 21 959 0 987Z');
    add('grok', 'The slash cuts through the ring from below and the two halves part a little', 'xai, ai, chat, assistant, ring, slashed circle, chatbot, logo', [
      /* the soft part is the disc the ring encloses: a body under the bold ring alone would not show */
      { style: 'line', body: C(12, 12, 6.5) },
      shape(high, { move: 'u' }),
      shape(low, { tone: 2, move: 'd' })
    ], {
      u: [[0, {}, 'io'], [130, { x: .5, y: -.5 }, 'in'], [250, { x: -.2, y: .2 }, 'io'], [360, {}], [500, {}]],
      d: [[0, {}, 'io'], [130, { x: -.5, y: .5 }, 'in'], [250, { x: .2, y: -.2 }, 'io'], [360, {}], [500, {}]]
    });
  }

  {
    const tips = 'M11.6 2.9Q12 1.9 12.4 2.9Q13.75 10.25 21.1 11.6Q22.1 12 21.1 12.4Q13.75 13.75 12.4 21.1Q12 22.1 11.6 21.1Q10.25 13.75 2.9 12.4Q1.9 12 2.9 11.6Q10.25 10.25 11.6 2.9Z';
    const full = pick(tips, 'M12 2Q13.25 10.75 22 12Q13.25 13.25 12 22Q10.75 13.25 2 12Q10.75 10.75 12 2Z');
    const lr = pick('M12 2.4Q11.7 2.4 11.6 2.9Q10.25 10.25 2.9 11.6Q1.9 12 2.9 12.4Q10.25 13.75 11.6 21.1Q11.7 21.6 12 21.6', 'M12 2Q10.75 10.75 2 12Q10.75 13.25 12 22');
    const rr = pick('M12 2.4Q12.3 2.4 12.4 2.9Q13.75 10.25 21.1 11.6Q22.1 12 21.1 12.4Q13.75 13.75 12.4 21.1Q12.3 21.6 12 21.6', 'M12 2Q13.25 10.75 22 12Q13.25 13.25 12 22');
    add('gemini', 'The four points pinch in and open like a star twinkling', 'google, ai, assistant, star, sparkle, chat, language model, logo', [
      plate('M12 6.5Q13.5 10.5 17.5 12Q13.5 13.5 12 17.5Q10.5 13.5 6.5 12Q10.5 10.5 12 6.5Z'),
      ...halves(lr, rr, full, 'tw', [12, 12])
    ], { tw: [[0, {}, 'io'], [110, { sx: .5 }, 'io'], [220, { sy: .55 }, 'io'], [340, { sx: .8, sy: .8 }, 'out'], [430, {}], [500, {}]] });
  }

  {
    const f = fit(15.05, 20, 18.4 / 39);
    const side = k => {
      const q = pts => pts.map(([x, y]) => f([15.05 + k * (15.05 - x), y]));
      const more = { move: k > 0 ? 'r' : 'l', pivot: [12, 12] };
      const roof = open(q([[4.78, 12.57], [4.78, 2.58], [15.05, 12.57]]));
      const wing = open(q([[4.78, 27.39], [.5, 27.39], [.5, 12.57], [15.05, 12.57]]));
      const page = poly(q([[15.05, 12.57], [4.78, 23], [4.78, 37.41], [15.05, 27.07]]));
      const part = (g, extra) => [
        { style: 'line', line: nb(g), ...extra },
        { style: 'solid', solid: g, width: 1.9, ...extra },
        ...thick(val(g, false), 1.7, extra)
      ];
      return [...part(roof, { ...more, tone: 2 }), ...part(wing, more), { style: 'line', body: page, ...more }, ...part(page, more)];
    };
    const flap = [[0, {}, 'in'], [90, { sx: .55 }], [150, { sx: .55 }, 'out'], [330, { sx: 1.02 }, 'io'], [420, {}], [500, {}]];
    add('perplexity', 'The page leaves of the mark open outward from the spine', 'ai, search, answer engine, research, book, pages, question, logo', [
      ...side(-1), ...side(1),
      { style: 'line', line: nb(L(f([15.05, .5]), f([15.05, 39.5]))), tone: 2 },
      { style: 'solid', solid: L(f([15.05, .5]), f([15.05, 39.5])), width: 1.9, tone: 2 },
      ...thick(L(f([15.05, .5]), f([15.05, 39.5])), 1.7, { tone: 2 })
    ], { l: flap, r: flap });
  }

  {
    const frame = rect(2, 2, 22, 22, 3.8);
    const star = (x, y, r) => {
      const k = r * .16;
      return `M${x} ${n(y - r)}Q${n(x + k)} ${n(y - k)} ${n(x + r)} ${y}Q${n(x + k)} ${n(y + k)} ${x} ${n(y + r)}Q${n(x - k)} ${n(y + k)} ${n(x - r)} ${y}Q${n(x - k)} ${n(y - k)} ${x} ${n(y - r)}Z`;
    };
    const list = [[star(9.25, 10.4, 4.75), 's1', [9.25, 10.4]], [star(15.85, 7.55, 3), 's2', [15.85, 7.55]], [star(15.85, 14.1, 2), 's3', [15.85, 14.1]], [rect(4.75, 17.3, 19.3, 19.4, .5), 'bar', [12, 18.35]]];
    add('genspark', 'The stars twinkle in turn over the bar as it fills', 'ai, agent, search, sparkles, stars, assistant, workspace, logo', [
      { line: frame, body: frame, solid: frame, cuts: holes(list).map(c => c.move === 's3' ? { d: c.d } : c) },
      ...list.map(([d, move, pivot]) => ({ style: 'line', tone: 2, move: move === 's3' ? undefined : move, pivot, fill: d })),
      ...inlay(list.map(([d, move, pivot]) => [d, move === 's3' ? undefined : move, pivot]))
    ], {
      s1: dip({ s: .35, r: 45 }, 20, 200), s2: dip({ s: .3, r: 45 }, 150, 200),
      bar: [[0, {}], [90, { sx: .35 }, 'io'], [140, { sx: .35 }, 'io'], [420, {}], [500, {}]]
    });
  }

  {
    const l = pick('M12 3C7.5 3 6 19.5 2.5 20.5Q5 22.5 7.5 18.5Q9.5 14 12 14', 'M12 3C7.5 3 6 18.5 2.5 19.5V21.5H6.5Q9 14 12 14');
    const r = pick('M12 3C16.5 3 18 19.5 21.5 20.5Q19 22.5 16.5 18.5Q14.5 14 12 14', 'M12 3C16.5 3 18 18.5 21.5 19.5V21.5H17.5Q15 14 12 14');
    const full = pick('M12 3C16.5 3 18 19.5 21.5 20.5Q19 22.5 16.5 18.5Q14.5 14 12 14Q9.5 14 7.5 18.5Q5 22.5 2.5 20.5C6 19.5 7.5 3 12 3Z',
      'M12 3C16.5 3 18 18.5 21.5 19.5V21.5H17.5Q15 14 12 14Q9 14 6.5 21.5H2.5V19.5C6 18.5 7.5 3 12 3Z');
    add('antigravity', 'The arch springs up from its two feet and settles', 'google, ai, ide, coding agent, arch, editor, development, logo', [
      plate('M12 6C9.5 7 8.5 12 7.5 15Q9.5 12 12 12T16.5 15C15.5 12 14.5 7 12 6Z'),
      ...halves(l, r, full, 'up', [12, 21])
    ], { up: [[0, {}, 'io'], [110, { sy: .65, sx: 1.04 }, 'out'], [230, { sy: 1.04, sx: .96 }, 'io'], [330, { sy: .93 }, 'io'], [420, {}], [500, {}]] });
  }

  {
    const f = fit(233.4, 266, 20 / 532);
    const hex = poly([[233.4, 0], [466.7, 134], [466.7, 398], [233.4, 532], [0, 398], [0, 134]].map(p => f(p)), .6);
    const arrow = poly([[26, 141], [444, 141], [450, 152], [238, 508], [233, 505], [233, 261], [25, 146]].map(p => f(p)), .3);
    const cut = [[arrow, 'fold', f([233, 141])]];
    add('cursor', 'The facet of the cube folds open to the pointer shape', 'ai, code editor, ide, cube, pointer, coding, developer, logo', [
      { line: hex, body: hex, solid: hex, cuts: holes(cut) },
      { style: 'line', tone: 2, move: 'fold', pivot: f([233, 141]), line: arrow },
      ...inlay(cut)
    ], { fold: [[0, {}, 'in'], [120, { sy: .4 }, 'io'], [160, { sy: .4 }, 'io'], [340, { sy: 1.02 }, 'io'], [430, {}], [500, {}]] });
  }

  {
    const f = fit(92, 94, .121);
    const d = str => f.d(str);
    /* the mark's three strokes; arcs have radius 24 of 180 */
    const R = n(24 * .127), r = n(8 * .127);
    const at = (x, y) => f([x, y]).join(' ');
    const one = `M${at(18, 84.85)}L${at(85.9, 16.97)}A${R} ${R} 0 0 1 ${at(119.85, 16.97)}A${R} ${R} 0 0 1 ${at(119.85, 50.9)}L${at(68.6, 102.18)}`;
    const two = `M${at(102.85, 33.94)}L${at(52.65, 84.15)}A${R} ${R} 0 0 0 ${at(52.65, 118.09)}A${R} ${R} 0 0 0 ${at(86.6, 118.09)}L${at(136.8, 67.9)}`;
    const three = `M${at(119.85, 50.9)}A${R} ${R} 0 0 1 ${at(153.8, 50.9)}L${at(154.15, 51.25)}A${R} ${R} 0 0 1 ${at(154.15, 85.19)}L${at(92.7, 146.6)}A${r} ${r} 0 0 0 ${at(92.7, 157.9)}L${at(105.3, 170.5)}`;
    const run = (from, ...pts) => travel(...pts.map(([t, X, Y]) => { const p = f([X, Y]), o = f(from); return [t, n(p[0] - o[0]), n(p[1] - o[1])]; }));
    add('model-context-protocol', 'The looped line threads itself from end to end', 'mcp, anthropic, ai tools, integration, connector, standard, context, logo', [
      ...[[one, 1], [two, 1], [three, 2]].flatMap(([line, tone]) => [
        { style: 'line', line: nb(line), body: line === one ? line : undefined, tone },
        { style: 'solid', solid: line, width: 2, tone },
        ...thick(line, 1.7, { tone })
      ]),
      { extra: true, tone: 2, move: 'run', fill: dot(...f([18, 85]), 1.7) }
    ], {
      run: run([18, 85], [30, 18, 85], [110, 86, 17], [150, 120, 17], [190, 120, 51], [250, 154, 51], [300, 154, 85], [360, 93, 147], [420, 93, 158], [460, 105, 170])
    });
  }
}
