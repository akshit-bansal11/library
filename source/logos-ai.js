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
  const ACT_MS = 900;
  const slow = moves => Object.fromEntries(Object.entries(moves).map(([k, v]) => [k, v.map(([t, ...rest]) => [Math.round(t * ACT_MS / 500), ...rest])]));
  const add = (name, does, keys, parts, moves) => icon({ name, does, src: 'own', keys, act: ACT_MS, parts, moves: slow(moves) });
  /* corners that keep a small radius when sharp, so a mitred tip does not leave the picture */
  const soft = (pts, r, sharp) => s => P(pts, s ? sharp : r);

  {
    const arm = k => open([[8.5, 14], [8.5, 6], [12, 3.25], [15.5, 6]].map(p => turn(p, k * 60)), 2.5);
    const flower = 'M' + polar(8.7, 0).join(' ') + [1, 2, 3, 4, 5, 6].map(k => 'A5 5 0 0 1 ' + polar(8.7, k * 60).join(' ')).join('') + 'Z';
    const hex = r => poly([0, 1, 2, 3, 4, 5].map(k => polar(r, k * 60)), .5);
    const list = [0, 1, 2, 3, 4, 5].map(k => [band([polar(4.75, k * 60), polar(8.25, k * 60 + 40)], 1.5), 'a' + k]);
    const moves = {};
    for (let k = 0; k < 6; k++) moves['a' + k] = dip({ s: .85, r: 8 }, k * 55, 180);
    add('chatgpt', 'The six loops of the knot tighten one after another round the centre', 'openai, ai, assistant, chat, gpt, knot, language model, logo', [
      plate(C(12, 12, 8)),
      ...[0, 1, 2, 3, 4, 5].map(k => stroke(arm(k), { tone: k % 2 + 1, move: 'a' + k })),
      { style: 'solid', solid: s => flower + hex(3.25)(s), cuts: holes(list) },
      ...inlay([[hex(2.25)]])
    ], moves);
  }

  {
    const ends = [[0, 9.25], [38, 8], [74, 9.25], [110, 8.25], [145, 9.25], [180, 8.5], [217, 9.25], [253, 8], [290, 9.25], [325, 8.25]];
    const moves = {};
    ends.forEach((_, i) => { moves['r' + i] = spring({ s: .6 }, { s: 1.04 }, i * 25); });
    add('claude', 'The rays shoot out from the centre one after another', 'anthropic, ai, assistant, chat, starburst, sunburst, language model, logo', [
      plate(C(12, 12, 7)),
      ...ends.flatMap(([a, r], i) => {
        const tone = i % 2 + 1, move = 'r' + i;
        const ray = [[11.5, 12], [10.6, 12 - r], [13.4, 12 - r], [12.5, 12]].map(p => turn(p, a));
        return [stroke(open([[12, 12], polar(r, a)]), { tone, move }), { style: 'solid', tone, move, solid: poly(ray, .7) }];
      })
    ], moves);
  }

  {
    const brain = 'M12 4.5C11 2.5 7.5 2.5 7 5C4.5 5 3 7 3.5 9.5C2 11 2 13.5 3.5 15C3 17.5 5 19.5 7.5 19.5C8 21.5 11 22 12 20C13 22 16 21.5 16.5 19.5C19 19.5 21 17.5 20.5 15C22 13.5 22 11 20.5 9.5C21 7 19.5 5 17 5C16.5 2.5 13 2.5 12 4.5Z';
    /* a trace 1.6 wide that ends at the edge of its round node */
    const left = poly([[11.3, 15.2], [7.2, 15.2], [7.2, 10.5], [8.8, 10.5], [8.8, 13.6], [11.3, 13.6]]);
    const right = poly([[12.7, 8.8], [16.8, 8.8], [16.8, 13.5], [15.2, 13.5], [15.2, 10.4], [12.7, 10.4]]);
    const n1 = dot(8, 8.75, 1.75), n2 = dot(16, 15.25, 1.75);
    const cut = [[left], [right], [n1, 'p1', [8, 8.75]], [n2, 'p2', [16, 15.25]]];
    add('claude-brain', 'Signals run along the folds from node to node', 'anthropic, ai, thinking, memory, neural, reasoning, mind, nodes', [
      shape(brain, { cuts: [...holes(cut), { extra: true, d: dot(8, 8.75, 1.25), move: 'sig' }, { extra: true, d: dot(16, 15.25, 1.25), move: 'sig2' }] }),
      stroke(open([[8, 10.5], [8, 14.5], [11, 14.5]], 1), { tone: 2 }),
      stroke(open([[16, 13.5], [16, 9.5], [13, 9.5]], 1), { tone: 2 }),
      { style: 'line', tone: 2, move: 'p1', pivot: [8, 8.75], fill: n1 },
      { style: 'line', tone: 2, move: 'p2', pivot: [16, 15.25], fill: n2 },
      { extra: true, style: 'line', tone: 2, move: 'sig', fill: dot(8, 8.75, 1.5) },
      { extra: true, style: 'line', tone: 2, move: 'sig2', fill: dot(16, 15.25, 1.5) },
      ...inlay(cut)
    ], {
      sig: travel([30, 0, 0], [110, 0, 5.75], [200, 3.5, 5.75], [220, 3.5, 5.75]),
      sig2: travel([250, 0, 0], [330, 0, -5.75], [420, -3.5, -5.75], [440, -3.5, -5.75]),
      p1: dip({ s: 1.35 }, 0, 120), p2: dip({ s: 1.35 }, 230, 120)
    });
  }

  {
    const a = s => soft([[2.5, 20], [7, 4], [10.5, 4], [15.5, 20], [12.25, 20], [11.25, 16.75], [6.5, 16.75], [5.75, 20]], 1.25, .6)(s) + 'M7.25 13.75L8.75 9L10.25 13.75Z';
    add('anthropic', 'The slanted stroke slides in beside the A and stops', 'ai, company, claude, letter, slash, research lab, brand, logo', [
      { style: 'line', body: poly([[3, 20], [8.75, 4.5], [14.5, 20]], 1) },
      stroke(s => P([[3, 20], [8.75, 4.5], [14.5, 20]], s ? .6 : 1.25, false) + L([5.75, 14.5], [11.75, 14.5])),
      { style: 'solid', solid: a },
      stroke(L([15.5, 4.5], [21, 20]), { tone: 2, move: 'in' }),
      { style: 'solid', tone: 2, move: 'in', solid: soft([[13.5, 4], [16.5, 4], [21.25, 20], [18.25, 20]], 1.25, .6) }
    ], { in: [[0, {}, 'io'], [170, { x: .7 }, 'io'], [330, { x: -.7 }, 'io'], [430, {}], [500, {}]] });
  }

  add('eleven-labs', 'The two bars rise and fall in turn like a voice level', 'elevenlabs, ai, voice, speech, audio, text to speech, bars, logo', [
    shape(rect(5.5, 3, 10, 21, 1), { move: 'a', pivot: [7.75, 12] }),
    shape(rect(14, 3, 18.5, 21, 1), { tone: 2, move: 'b', pivot: [16.25, 12] })
  ], {
    a: [[0, {}, 'io'], [90, { sy: .45 }, 'io'], [210, { sy: 1.05 }, 'io'], [320, { sy: .65 }, 'io'], [430, {}], [500, {}]],
    b: [[0, {}], [60, {}, 'io'], [160, { sy: .5 }, 'io'], [280, { sy: 1.05 }, 'io'], [380, { sy: .7 }, 'io'], [480, {}], [500, {}]]
  });

  add('firebase-studio', 'The upper flame half slides over the lower one and locks', 'google, ai, ide, flame, app builder, development, cloud editor, logo', [
    shape(s => P([[13, 2.5], [17.5, 6.5], [16, 10], [6.5, 13.75], [7, 9]], s ? .8 : 2), { tone: 2, move: 'top' }),
    shape(s => P([[17.5, 11.25], [17, 15.5], [11, 21.5], [6.5, 17.5], [8, 15]], s ? .8 : 2))
  ], { top: [[0, {}, 'io'], [130, { x: 2.5, y: -.5 }, 'in'], [300, { x: -.6, y: .9 }, 'out'], [400, {}], [500, {}]] });

  {
    const frame = rect(2.5, 2.5, 21.5, 21.5, 4);
    const cut = [
      poly([[5.5, 5.5], [7.25, 5.5], [7.25, 7.5], [9, 5.5], [11.25, 5.5], [8.75, 8.25], [11.25, 11], [9, 11], [7.25, 9], [7.25, 11], [5.5, 11]], .3),
      rect(14.5, 5.5, 16.5, 11, .5),
      poly([[5.5, 13], [7.5, 13], [7.5, 16.5], [11, 16.5], [11, 18.5], [5.5, 18.5]], .4),
      s => rect(12.75, 13, 18.75, 18.75, 2)(s) + poly([[14.75, 15], [14.75, 16.75], [16.75, 16.75], [16.75, 15]], .5)(s)
    ];
    const at = [[8.4, 8.25], [15.5, 8.25], [8.25, 15.75], [15.75, 15.75]];
    const list = cut.map((d, i) => [d, 'l' + i, at[i]]);
    const moves = {};
    for (let i = 0; i < 4; i++) moves['l' + i] = spring({ s: .75 }, { s: 1.18 }, i * 80);
    add('kilo-code', 'The four letters light up in reading order inside the frame', 'kilocode, ai, coding agent, editor extension, letters, developer, assistant, logo', [
      { line: frame, body: frame, solid: frame, cuts: holes(list) },
      stroke(s => L([5.75, 5.75], [5.75, 10.75]) + P([[10.75, 5.75], [7.5, 8.25], [10.75, 10.75]], s ? 1 : 1.75, false), { tone: 2, move: 'l0', pivot: [8.4, 8.25] }),
      stroke(L([15.5, 6], [15.5, 10.5]), { tone: 2, move: 'l1', pivot: [15.5, 8.25] }),
      stroke(open([[6, 13.5], [6, 18], [10.5, 18]], 1), { tone: 2, move: 'l2', pivot: [8.25, 15.75] }),
      stroke(rect(13.5, 13.5, 18, 18, 1.75), { tone: 2, move: 'l3', pivot: [15.75, 15.75] }),
      ...inlay(list)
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
    const palm = pick('M5 11V15.5a6.5 6.5 0 0 0 6.5 6.5h2.5a6.5 6.5 0 0 0 6.5-6.5V13.5', 'M5 11V16.5Q6 22 12.75 22T20.5 13.5');
    const fill = pick('M5 11L12.5 13H20.5V15.5a6.5 6.5 0 0 1-6.5 6.5h-2.5A6.5 6.5 0 0 1 5 15.5Z', 'M5 11L12.5 13H21.5Q21 22 12.75 22T5 16.5Z');
    const finger = (x, y, move) => ink(open([[x, y], [x, 13.5]]), { tone: 2, move, pivot: [x, 13.5] }, 3);
    add('manus', 'The fingers fold in one by one and open', 'ai, agent, hand, gesture, assistant, automation, fingers, logo', [
      { line: palm, body: fill, solid: fill },
      ink(dot(8.25, 8.25, 3.5)),
      finger(12.5, 3, 'f0'), finger(16.5, 4.5, 'f1'), finger(20.5, 8, 'f2')
    ], { f0: dip({ sy: .35 }, 0, 240), f1: dip({ sy: .35 }, 110, 240), f2: dip({ sy: .35 }, 220, 240) });
  }

  {
    const sail = pick('M7.5 2.5C13 4 15.75 7 15.5 11H5Q4 11 4.75 10.25Q9 7 7.5 2.5Z', 'M8 3L9.5 2.75C13.5 4.5 15.75 7 15.5 11H5.5L4.75 10Q8.75 7 8 3Z');
    const jib = soft([[17.5, 4.5], [21, 11], [18, 11]], 1.25, .8);
    const hull = pick('M3.5 14.5H20.5Q21.5 14.5 21 15.5Q19.75 17.5 17 17.5H7Q4.25 17.5 3 15.5Q2.5 14.5 3.5 14.5Z', 'M3 14.5H21V15.5L18.5 17.5H5.5L3 15.5Z');
    add('midjourney', 'The sails fill with wind and the wave runs under the hull', 'ai, image generation, art, sailboat, ship, boat, pictures, logo', [
      { move: 'rock', pivot: [12, 16], parts: [
        shape(sail, { move: 'main', pivot: [7.5, 11] }),
        shape(jib, { move: 'jib', pivot: [17.75, 11] }),
        shape(hull, { tone: 2 })
      ] },
      ...['M2.5 20.75q2.4-2 4.75 0', 'M7.25 20.75q2.35 2 4.75 0', 'M12 20.75q2.4-2 4.75 0', 'M16.75 20.75q2.35 2 4.75 0'].map((d, i) => ink(d, { tone: 2, move: 'w' + i }, 2))
    ], {
      rock: [[0, {}, 'io'], [110, { r: -5 }, 'io'], [250, { r: 4.5 }, 'io'], [370, { r: -2 }, 'io'], [450, {}], [500, {}]],
      main: [[0, {}, 'io'], [130, { sx: .9 }, 'out'], [280, { sx: 1.08 }, 'io'], [430, {}], [500, {}]],
      jib: [[0, {}], [60, {}, 'io'], [180, { sx: .85 }, 'out'], [320, { sx: 1.08 }, 'io'], [450, {}], [500, {}]],
      w0: dip({ y: -.8 }, 20, 200), w1: dip({ y: -.8 }, 100, 200), w2: dip({ y: -.8 }, 180, 200), w3: dip({ y: -.8 }, 260, 200)
    });
  }

  {
    const node = (x, y, move) => shape(dot(x, y, 2), { move, pivot: [x, y] });
    const links = [
      [L([6.75, 12], [9, 12]), 'a'],
      ['M13.25 12C16 12 14.5 6.5 17.25 6.5', 'b'],
      ['M13.25 12C16 12 14.5 17.5 17.25 17.5', 'b']
    ];
    add('n8n', 'A signal runs from the first node, splits and reaches the last two', 'automation, workflow, nodes, integration, pipeline, flow, low code, logo', [
      plate(rect(2, 3.5, 22, 20.5, 4)),
      ...links.map(([d]) => ink(d, { tone: 2 }, 1.75)),
      node(4.75, 12, 'n0'), node(11, 12, 'n1'), node(19.25, 6.5, 'n2'), node(19.25, 17.5, 'n3'),
      dotAt(6.5, 12, 's', 1.6), dotAt(13, 12, 'up', 1.6), dotAt(13, 12, 'down', 1.6)
    ], {
      s: travel([50, 0, 0], [140, 2.75, 0]),
      up: travel([200, 0, 0], [250, 1.8, -1], [300, 2.3, -4.3], [360, 4.5, -5.5]),
      down: travel([200, 0, 0], [250, 1.8, 1], [300, 2.3, 4.3], [360, 4.5, 5.5]),
      n0: dip({ s: 1.1 }, 0, 100), n1: dip({ s: 1.3 }, 150, 100), n2: dip({ s: 1.12 }, 340, 130), n3: dip({ s: 1.12 }, 340, 130)
    });
  }

  {
    const head = 'M5.5 21.5V17.5C4.25 15.5 4.25 13 6 11.5C7 9 9 8 12 8S17 9 18 11.5C19.75 13 19.75 15.5 18.5 17.5V21.5';
    const ear = x => pick(`M${x - 1.75} 9.5C${x - 2.25} 5.5 ${x - 1.5} 2 ${x} 2S${x + 2.25} 5.5 ${x + 1.75} 9.5Z`, `M${x - 1.75} 9.5V4.25L${x - .75} 2H${x + .75}L${x + 1.75} 4.25V9.5Z`);
    const eyes = [[dot(8.75, 13, 1.1), 'blink', [12, 13]], [dot(15.25, 13, 1.1), 'blink', [12, 13]]];
    const nose = 'M9 17a3 2.25 0 1 0 6 0a3 2.25 0 1 0-6 0Z';
    add('ollama', "The llama's ears twitch in turn and its eyes blink", 'llama, local models, ai, run models, animal, alpaca, offline, logo', [
      { line: head, body: head + 'Z', solid: head + 'Z' + nose, cuts: holes(eyes) },
      shape(ear(8.25), { tone: 2, move: 'l', pivot: [8.25, 9.5] }),
      shape(ear(15.75), { tone: 2, move: 'r', pivot: [15.75, 9.5] }),
      stroke(nose, { tone: 2 }),
      ...eyes.map(([d, move, pivot]) => ({ style: 'line', tone: 2, move, pivot, fill: d })),
      ...inlay(eyes)
    ], {
      l: [[0, {}, 'out'], [60, { r: -18 }, 'io'], [120, { r: 4 }, 'io'], [180, {}], [500, {}]],
      r: [[0, {}], [160, {}, 'out'], [220, { r: 18 }, 'io'], [280, { r: -4 }, 'io'], [340, {}], [500, {}]],
      blink: dip({ sy: .1 }, 340, 130)
    });
  }

  {
    const eyes = [[dot(9.75, 11.5, 1.1), 'eyes', [12, 11.5]], [dot(14.25, 11.5, 1.1), 'eyes', [12, 11.5]]];
    const claw = k => {
      const X = v => 12 + k * v;
      return pick(`M${X(6)} 11C${X(7.5)} 7.5 ${X(10.5)} 8.5 ${X(10)} 12L${X(8)} 11.75L${X(9.75)} 14C${X(8.5)} 15.5 ${X(6.75)} 14.5 ${X(6)} 13Z`,
        `M${X(6)} 11L${X(7.25)} 8.75H${X(8.5)}L${X(9.5)} 10.25L${X(8)} 12L${X(9.5)} 13.5L${X(8.5)} 15H${X(7.25)}L${X(6)} 13Z`);
    };
    add('openclaw', 'The two claws snap while the feelers sway', 'claw, lobster, crab, ai agent, assistant, pincers, open source, logo', [
      shape(C(12, 12.5, 6.25), { cuts: holes(eyes) }),
      shape(claw(-1), { tone: 2, move: 'cl', pivot: [6, 12] }),
      shape(claw(1), { tone: 2, move: 'cr', pivot: [18, 12] }),
      ink('M9.5 6.5Q8.5 2.5 5.5 3', { move: 'fl', pivot: [9.5, 6.5] }, 1.75),
      ink('M14.5 6.5Q15.5 2.5 18.5 3', { move: 'fr', pivot: [14.5, 6.5] }, 1.75),
      ink(s => L([9.75, 18.5], [9.75, 21.5]) + L([14.25, 18.5], [14.25, 21.5]), {}, 2),
      ...eyes.map(([d, move, pivot]) => ({ style: 'line', tone: 2, move, pivot, fill: d })),
      ...inlay(eyes)
    ], {
      cl: [[0, {}, 'out'], [90, { r: 15 }, 'in'], [150, { r: -14 }, 'out'], [260, { r: 15 }, 'in'], [320, { r: -14 }, 'io'], [430, {}], [500, {}]],
      cr: [[0, {}, 'out'], [90, { r: -15 }, 'in'], [150, { r: 14 }, 'out'], [260, { r: -15 }, 'in'], [320, { r: 14 }, 'io'], [430, {}], [500, {}]],
      fl: [[0, {}, 'io'], [130, { r: -14 }, 'io'], [300, { r: 10 }, 'io'], [450, {}], [500, {}]],
      fr: [[0, {}, 'io'], [130, { r: -10 }, 'io'], [300, { r: 14 }, 'io'], [450, {}], [500, {}]],
      eyes: dip({ sy: .2 }, 300, 130)
    });
  }

  {
    const outer = rect(4.5, 2.5, 19.5, 21.5, 2), cell = rect(9.75, 11.25, 14.25, 15.75, .5);
    add('opencode', 'The inner block fills from the bottom like a cursor cell', 'ai, coding agent, terminal, editor, developer, open source, cursor block, logo', [
      { line: outer, body: s => outer(s) + rect(8.5, 7, 15.5, 17, .75)(s), solid: s => outer(s) + rect(8.25, 6.5, 15.75, 17.25, .75)(s) },
      stroke(rect(8.5, 7, 15.5, 17, .75)),
      { style: 'line', tone: 2, move: 'fill', pivot: [12, 17], fill: rect(8.5, 11.5, 15.5, 17, .5) },
      { style: 'solid', tone: 2, move: 'fill', pivot: [12, 15.75], solid: cell }
    ], { fill: [[0, {}, 'io'], [140, { sy: .15 }, 'io'], [190, { sy: .15 }, 'io'], [370, { sy: 1.12 }, 'io'], [450, {}], [500, {}]] });
  }

  {
    const up = soft([[15.5, 2.75], [21.25, 6.5], [15.5, 10.25]], 1.5, .8), down = soft([[15.5, 13.75], [21.25, 17.5], [15.5, 21.25]], 1.5, .8);
    add('openrouter', 'A signal comes in on the single path and leaves by both arrows', 'ai, model routing, api gateway, split, fork, arrows, language models, logo', [
      plate(rect(2, 2, 22, 22, 5)),
      ink(L([2.5, 12], [7, 12]), {}, 3.5),
      ink('M7 12C11.5 12 10.5 6.5 15.5 6.5', {}, 3.5),
      ink('M7 12C11.5 12 10.5 17.5 15.5 17.5', {}, 3.5),
      shape(up, { tone: 2, move: 'h', pivot: [15.5, 6.5] }),
      shape(down, { tone: 2, move: 'h', pivot: [15.5, 17.5] }),
      dotAt(3, 12, 's', 2.4), dotAt(7, 12, 'up', 2.4), dotAt(7, 12, 'down', 2.4)
    ], {
      s: travel([40, 0, 0], [150, 4, 0]),
      up: travel([150, 0, 0], [210, 3.3, -1.3], [270, 5, -4.7], [330, 8.5, -5.5]),
      down: travel([150, 0, 0], [210, 3.3, 1.3], [270, 5, 4.7], [330, 8.5, 5.5]),
      h: spring({ s: .8 }, { s: 1.05 }, 320, 180)
    });
  }

  {
    /* three equal bent bands: a side of the middle triangle, a spoke out, two sides of the hexagon to where the next begins */
    const H = i => polar(9.75, i * 60), T = k => polar(4.25, k * 120 + 40);
    const arm = k => s => P([T(k + 1), T(k), H(2 * k), H(2 * k + 1), H(2 * k + 2)], s ? .6 : 1.25, false);
    const hex = poly([0, 1, 2, 3, 4, 5].map(H), 1.5);
    /* solid: the same figure cut out of a filled hexagon, each cut stopping short of the next one and of the rim */
    const toward = (a, b, f) => [n(a[0] + (b[0] - a[0]) * f), n(a[1] + (b[1] - a[1]) * f)];
    const slits = [0, 1, 2].map(k => [band([toward(T(k + 1), T(k), .24), T(k), toward(T(k), H(2 * k), .7)], 1.5), 'a' + k, H(2 * k)]);
    const moves = {};
    for (let k = 0; k < 3; k++) moves['a' + k] = [[0, {}], [1 + k * 60, {}, 'io'], [100 + k * 60, { r: 6 }, 'io'], [220 + k * 60, { r: -3 }, 'io'], [320 + k * 60, {}], [500, {}]];
    const middle = poly([0, 1, 2].map(T), .5);
    add('qwen', 'The three folded arms turn past each other and lock', 'alibaba, ai, language model, knot, hexagon, triskelion, open models, logo', [
      plate(poly([0, 1, 2, 3, 4, 5].map(i => polar(7.75, i * 60)), 1)),
      ...[0, 1, 2].map(k => stroke(arm(k), { tone: k === 2 ? 2 : 1, move: 'a' + k, pivot: H(2 * k) })),
      { style: 'solid', solid: hex, cuts: holes(slits) },
      ...inlay(slits.slice(2))
    ], moves);
  }

  {
    const solidR = s => (s ? 'M4.5 21V3H13.5a6 6 0 0 1 0 12H8.5V21Z' : 'M4.5 20V4Q4.5 3 5.5 3H13.5a6 6 0 0 1 0 12H8.5V20Q8.5 21 7.5 21H5.5Q4.5 21 4.5 20Z') + 'M8.5 6.75V11.25H13.25a2.25 2.25 0 0 0 0-4.5Z';
    add('recraft', 'The leg of the R swings out and the bowl closes over it', 'ai, image generation, design, vector art, letter r, graphics, illustration, logo', [
      plate('M8.5 5.5H13a3 3 0 0 1 0 6H8.5Z'),
      stroke(L([6.5, 21], [6.5, 3.5])),
      stroke(pick('M6.5 3.5H13a5 5 0 0 1 0 10H6.5', 'M6.5 3.5H13a5 5 0 0 1 0 10H6.5'), { tone: 2, move: 'bowl', pivot: [6.5, 8.5] }),
      stroke(L([11.5, 13.5], [18, 21]), { move: 'leg', pivot: [11.5, 13.5] }),
      { style: 'solid', move: 'bowl', pivot: [6.5, 8.5], solid: solidR },
      { style: 'solid', tone: 2, move: 'leg', pivot: [11.5, 15], solid: poly([[10.75, 16.25], [15.25, 16.25], [20, 21.5], [15.25, 21.5]], .75) }
    ], {
      leg: [[0, {}, 'io'], [130, { r: -30 }], [160, { r: -30 }, 'out'], [300, { r: 5 }, 'io'], [390, {}], [500, {}]],
      bowl: spring({ sx: .85 }, { sx: 1.08 }, 170, 300)
    });
  }

  {
    const block = (x, y, move, tone) => shape(rect(x, y, x + 8, y + 6, 1.5), { tone, move });
    const slide = t => spring({ x: -2 }, { x: .7 }, t, 270);
    add('replit', 'The three blocks slide in from the left, top, middle, bottom', 'ide, online editor, coding, cloud development, ai agent, blocks, programming, logo',
      [block(4.5, 3, 't', 1), block(12.5, 9, 'm', 2), block(4.5, 15, 'b', 1)], { t: slide(0), m: slide(110), b: slide(220) });
  }

  add('xai', 'The long stroke slashes down across the short one', 'grok, ai, company, letters, slash, elon musk, research lab, logo', [
    plate(rect(2, 2, 22, 22, 5)),
    stroke(L([4, 8.5], [13, 21]), { move: 'hit' }),
    stroke(L([20, 5.5], [20, 21])),
    stroke(L([17.5, 4.5], [5, 21]), { tone: 2, move: 'cut' }),
    { style: 'solid', move: 'hit', solid: s => poly([[2.5, 8.5], [6.75, 8.5], [10, 13], [7.75, 15.75]], .5)(s) + poly([[11.25, 16.5], [15, 21.5], [10.75, 21.5], [9.25, 19.25]], .5)(s) },
    { style: 'solid', solid: poly([[17.5, 9], [21.5, 5], [21.5, 21.5], [17.5, 21.5]], .75) },
    { style: 'solid', tone: 2, move: 'cut', solid: poly([[16.5, 4], [20.5, 4], [7.25, 21.5], [3.25, 21.5]], .75) }
  ], {
    cut: [[0, {}, 'io'], [150, { x: 1.4, y: -1.9 }, 'in'], [270, { x: -.6, y: .8 }, 'io'], [390, {}], [500, {}]],
    hit: [[0, {}], [200, {}, 'out'], [270, { x: -1, y: 1 }, 'io'], [340, { x: .4, y: -.4 }, 'io'], [420, {}], [500, {}]]
  });

  {
    const still = [[0, {}], [140, {}, 'out'], [240, { x: -1.2, y: -1.2 }, 'io'], [320, { x: -1.2, y: -1.2 }, 'io'], [430, {}], [500, {}]];
    add('grok', 'The slash cuts through the ring from below and the two halves part a little', 'xai, ai, chat, assistant, ring, slashed circle, chatbot, logo', [
      plate(C(12, 12, 6)),
      stroke('M6.5 16.3A7 7 0 0 1 16.3 6.5', { move: 'u' }),
      stroke('M17.5 7.7A7 7 0 0 1 7.7 17.5', { move: 'd' }),
      { style: 'solid', move: 'u', solid: 'M4.3 16.7A9 9 0 0 1 16.7 4.3Z' },
      { style: 'solid', move: 'd', solid: 'M19.7 7.3A9 9 0 0 1 7.3 19.7Z' },
      ink(L([3, 21], [21, 3]), { tone: 2, move: 'cut' }, 2)
    ], {
      cut: [[0, {}, 'io'], [100, { x: -.9, y: .9 }, 'in'], [220, { x: 1.2, y: -1.2 }, 'io'], [360, {}], [500, {}]],
      u: still,
      d: still.map(([t, v, e]) => [t, v.x ? { x: -v.x, y: -v.y } : v, e])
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
    const side = k => {
      const q = pts => pts.map(([x, y]) => [12 + k * x, y]);
      const page = pts => s => P(q(pts), s ? .8 : 1, false);
      const more = { move: k < 0 ? 'l' : 'r', pivot: [12, 12] };
      return [
        stroke(page([[0, 8.5], [6.5, 2.5], [6.5, 8.5]]), { ...more, tone: 2 }),
        stroke(page([[0, 8.5], [9.75, 8.5], [9.75, 16.5], [6.5, 16.5]]), more),
        stroke(page([[0, 8.5], [6.5, 14.5], [6.5, 21.5], [0, 15.5]]), more),
        { style: 'solid', tone: 2, ...more, solid: soft(q([[1.25, 7.25], [7.5, 1.75], [7.5, 7.25]]), .75, .6) },
        { style: 'solid', ...more, solid: poly(q([[1.5, 9], [10.25, 9], [10.25, 17], [7.5, 17], [7.5, 14]]), .5) },
        { style: 'solid', ...more, solid: soft(q([[1.25, 11.5], [5.75, 15.5], [5.75, 21], [1.25, 16.75]]), .75, .5) }
      ];
    };
    const flap = [[0, {}, 'in'], [90, { sx: .1 }], [150, { sx: .1 }, 'out'], [330, { sx: 1.02 }, 'io'], [420, {}], [500, {}]];
    add('perplexity', 'The page leaves of the mark open outward from the spine', 'ai, search, answer engine, research, book, pages, question, logo', [
      plate(poly([[12, 8.5], [18.5, 14.5], [18.5, 21.5], [12, 15.5], [5.5, 21.5], [5.5, 14.5]], 1)),
      ...side(-1), ...side(1),
      stroke(L([12, 2.5], [12, 21.5]), { tone: 2 }),
      { style: 'solid', tone: 2, tones: ['duotone', 'tritone'], solid: rect(11.35, 2.5, 12.65, 21.5, .5) },
      { style: 'solid', tones: ['normal'], solid: rect(11.35, 2.5, 12.65, 21.5, .5) }
    ], { l: flap, r: flap });
  }

  {
    const frame = rect(2.5, 2.5, 21.5, 21.5, 4.5);
    const star = (x, y, r) => {
      const k = r * .2;
      return `M${x} ${y - r}Q${x + k} ${y - k} ${x + r} ${y}Q${x + k} ${y + k} ${x} ${y + r}Q${x - k} ${y + k} ${x - r} ${y}Q${x - k} ${y - k} ${x} ${y - r}Z`;
    };
    const list = [[star(9.75, 10.25, 4.25), 's1', [9.75, 10.25]], [star(16.25, 8, 2.75), 's2', [16.25, 8]], [rect(6.5, 16.25, 17.5, 18.25, .75), 'bar', [6.5, 17.25]]];
    add('genspark', 'The stars twinkle in turn over the bar as it fills', 'ai, agent, search, sparkles, stars, assistant, workspace, logo', [
      { line: frame, body: frame, solid: frame, cuts: holes(list) },
      ...list.map(([d, move, pivot]) => ({ style: 'line', tone: 2, move, pivot, fill: d })),
      ...inlay(list)
    ], {
      s1: dip({ s: .35, r: 45 }, 20, 200), s2: dip({ s: .3, r: 45 }, 190, 200),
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
    const hex = s => P([[12, 2.25], [20.75, 7.25], [20.75, 16.75], [12, 21.75], [3.25, 16.75], [3.25, 7.25]], s ? .4 : 1.5);
    const arrow = soft([[5.5, 8.25], [18.75, 8.25], [12.5, 19], [12.25, 12.25]], 1, .4);
    add('cursor', 'The facet of the cube folds open to the pointer shape', 'ai, code editor, ide, cube, pointer, coding, developer, logo', [
      { line: hex, body: hex, solid: hex, cuts: holes([[arrow, 'fold', [12, 8.25]]]) },
      stroke(soft([[3.5, 7.25], [20.5, 7.25], [12, 21.25], [12, 12]], 2, .8), { tone: 2, move: 'fold', pivot: [12, 7] }),
      ...inlay([[arrow, 'fold', [12, 8.25]]])
    ], { fold: [[0, {}, 'in'], [120, { sy: .4 }, 'io'], [160, { sy: .4 }, 'io'], [340, { sy: 1.02 }, 'io'], [430, {}], [500, {}]] });
  }

  {
    const frame = rect(2, 2, 22, 22, 5);
    const bend = (x, y) => Array.from({ length: 9 }, (_, i) => {
      const t = (i * 22.5 - 135) * Math.PI / 180;
      return [n(x + 2.12 * Math.cos(t)), n(y + 2.12 * Math.sin(t))];
    });
    const list = [
      [band([[5.5, 11.5], ...bend(12, 8), [9, 14]], 1.7)],
      [band([...bend(15.75, 11.75), [13, 17.5], [14, 19]], 1.7)]
    ];
    add('model-context-protocol', 'The looped line threads itself from end to end', 'mcp, anthropic, ai tools, integration, connector, standard, context, logo', [
      plate(C(12, 12, 7)),
      stroke('M3 11.5L10.25 4.25a2.83 2.83 0 0 1 4 4L8.5 14', {}),
      stroke('M14.25 8.25a2.83 2.83 0 0 1 4 4L12 18.5Q11 19.5 12 20.5L13.25 21.75', { tone: 2 }),
      { style: 'solid', solid: frame, cuts: [...holes(list), { extra: true, d: C(5.5, 11.5, 1.6), move: 'run2' }] },
      ...inlay([list[1]]),
      { extra: true, tone: 2, style: 'line', move: 'run', fill: C(3, 11.5, 1.9) }
    ], {
      run: travel([30, 0, 0], [110, 7.25, -7.25], [150, 10, -7], [190, 11.25, -3.25], [230, 5.5, 2.5], [270, 11.25, -3.25], [310, 15, -1], [350, 15, 1.5], [400, 9, 7], [440, 8.5, 9], [470, 10, 10]),
      run2: travel([30, 0, 0], [110, 5, -5], [150, 7, -5.5], [190, 8.5, -3.5], [230, 3.5, 2.5], [270, 8.75, -1.25], [310, 11.75, -1.25], [350, 11.75, 1.75], [420, 7.5, 6], [460, 8.5, 7.5])
    });
  }
}
