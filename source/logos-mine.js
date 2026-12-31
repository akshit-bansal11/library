/* The owner's own project marks, redrawn from each project's logo file. Times are ms of a 900 ms act.
   Outlines and solids take separate geometry: outlines stand apart further, so that bold does not melt. */
{
  const ACT_MS = 900;
  const add = (name, does, keys, parts, moves) => icon({ name, does, src: 'own', keys, act: ACT_MS, parts, moves });
  /* closed shape with its own outline and solid; only tone 1 and 2 bodies are soft fills */
  const shape = (line, solid, more = {}) => [
    { line, body: line, ...more, style: 'line' },
    { solid, ...more, style: 'solid' }
  ];
  const g = (d, s, b) => typeof d === 'function' ? d(s, b) : d;
  /* small part: outlined in thin and line, filled in bold so that it does not melt */
  const chip = (line, solid, more = {}) => [
    { line: (s, b) => b ? '' : g(line, s, b), fill: (s, b) => b ? g(line, s, b) : '', body: line, ...more, style: 'line' },
    { solid, ...more, style: 'solid' }
  ];
  /* one move from rest, through [ms, state, ease] keys, back to rest */
  const seq = (...k) => [[0, {}], ...k, [ACT_MS, {}]];
  const pulse = (v, t, len) => seq(...(t ? [[t, {}, 'io']] : []), [t + len / 2, v, 'io'], [t + len, {}]);
  /* a circle drawn the other way round, so that it makes a hole under either fill rule */
  const hole = (x, y, r) => `M${n(x - r)} ${y}a${r} ${r} 0 1 1 ${n(2 * r)} 0a${r} ${r} 0 1 1 ${n(-2 * r)} 0Z`;

  { /* flick: a broken f, a crossbar through the break and a dot */
    const hook = (top, end) => s => s ? `M6.5 ${end}V${top}H15.2V${n(top + 4.1)}H10.6V${end}Z`
      : `M6.5 ${end}V${n(top + 5.5)}A5.5 5.5 0 0 1 12 ${top}H13.15A2.05 2.05 0 0 1 13.15 ${n(top + 4.1)}H12A1.4 1.4 0 0 0 10.6 ${n(top + 5.5)}V${end}Z`;
    const stem = (from, to) => s => s ? `M6.5 ${from}H10.6V${to}H6.5Z` : `M6.5 ${from}H10.6V${n(to - 2.05)}A2.05 2.05 0 0 1 6.5 ${n(to - 2.05)}Z`;
    const bar = (y, Y) => s => {
      const r = n((Y - y) / 2);
      return s ? `M2.45 ${y}H20.2V${Y}H2.45Z` : `M${n(2.45 + r)} ${y}H${n(20.2 - r)}A${r} ${r} 0 0 1 ${n(20.2 - r)} ${Y}H${n(2.45 + r)}A${r} ${r} 0 0 1 ${n(2.45 + r)} ${y}Z`;
    };
    add('flick', 'The crossbar flicks right and the dot hops up from the hit and lands', 'letter f, crossbar, dot, gesture, swipe, flick, project, logo', [
      ...shape((s, b) => hook(2.25, b ? 8 : 8.5)(s), hook(2, 8.6)),
      ...shape((s, b) => stem(b ? 16.75 : 16.25, 21.75)(s), stem(15.9, 22)),
      ...chip((s, b) => bar(b ? 10.75 : 10.5, b ? 13.75 : 14)(s), bar(10.15, 14.35), { tone: 2, move: 'bar' }),
      ...chip(C(19.5, 4.25, 2), C(19.5, 4.1, 2.1), { tone: 2, move: 'dot' })
    ], {
      bar: seq([130, { x: -1.2 }, 'in'], [230, { x: 1.5 }, 'out'], [360, { x: -.35 }, 'io'], [450, {}]),
      dot: seq([220, {}, 'out'], [360, { y: -1.5, x: .5 }, 'in'], [500, { sy: .7, y: .6 }, 'out'], [590, { y: -.6 }, 'io'], [680, {}])
    });
  }

  { /* whirl: eight equal ring segments round a centre disc; arcs in the line styles, sectors in solid */
    const at = (a, r) => `${n(12 + r * Math.cos(a * Math.PI / 180))} ${n(12 + r * Math.sin(a * Math.PI / 180))}`;
    const sector = (mid, half, s) => {
      const a = mid - half, b = mid + half, k = s ? 0 : 1;
      return s ? `M${at(a, 10.25)}A10.25 10.25 0 0 1 ${at(b, 10.25)}L${at(b, 7.25)}A7.25 7.25 0 0 0 ${at(a, 7.25)}Z`
        : `M${at(a, 9.5 * k)}Q${at(a, 10.25)} ${at(a + 4, 10.25)}A10.25 10.25 0 0 1 ${at(b - 4, 10.25)}Q${at(b, 10.25)} ${at(b, 9.5)}` +
          `L${at(b, 8)}Q${at(b, 7.25)} ${at(b - 5, 7.25)}A7.25 7.25 0 0 0 ${at(a + 5, 7.25)}Q${at(a, 7.25)} ${at(a, 8)}Z`;
    };
    const parts = [], moves = { hub: seq([520, {}, 'io'], [650, { s: .7 }, 'io'], [760, { s: 1.08 }, 'io'], [840, {}]) };
    [...Array(8)].forEach((_, i) => {
      const mid = 22.5 + i * 45, move = 'p' + i, t = i * 60;
      const arc = (s, b) => { const h = s ? 17 : b ? 11.5 : 14.5; return `M${at(mid - h, 8.75)}A8.75 8.75 0 0 1 ${at(mid + h, 8.75)}`; };
      const ring = s => sector(mid, 19, s), soft = s => sector(mid, 17, s);
      moves[move] = pulse({ x: n(.85 * Math.cos(mid * Math.PI / 180)), y: n(.85 * Math.sin(mid * Math.PI / 180)) }, t, 240);
      parts.push({ style: 'line', body: soft, move });
      for (const [tones, tone] of [[['normal', 'duotone'], 1], [['tritone'], i % 2 ? 3 : 1]]) {
        parts.push({ style: 'line', line: arc, tone, tones, move }, { style: 'solid', solid: ring, tone, tones, move });
      }
    });
    add('whirl', 'The eight segments push outward one after another round the ring, then the centre presses', 'radial menu, ring, wheel, segments, launcher, circle, project, logo', [
      ...parts, ...shape(C(12, 12, 4), C(12, 12, 4.5), { tone: 2, move: 'hub' })
    ], moves);
  }

  { /* salted: an isometric cube, three faces, a keyhole in the right one */
    const face = pts => s => P(pts, s ? 0 : .8);
    const keyhole = (x, y, k) => {
      const at = (a, b) => `${n(x + a * k)} ${n(y + b * k)}`;
      return `M${at(-.52, 1.19)}L${at(-1.04, 4.3)}L${at(1.04, 3.1)}L${at(.52, .59)}A${n(2.08 * k)} ${n(1.2 * k)} -60 1 0 ${at(-.52, 1.19)}Z`;
    };
    const key = { move: 'key', pivot: [16.3, 14.6] };
    /* the two sharp corners at the sides are eased, or their mitres would spike out of the cube */
    const cap = s => { const r = s ? .9 : .8, q = s ? .001 : .8; return P([[12, 2.75], [20.25, 7.25, r], [12, 11.75], [3.75, 7.25, r]], q); };
    const left = [[3.75, 7.25], [12, 11.75], [12, 21.15], [3.75, 16.65]], right = [[12, 11.75], [20.25, 7.25], [20.25, 16.65], [12, 21.15]];
    const sRight = face([[12.4, 12.23], [20.66, 7.46], [20.66, 17], [12.4, 21.77]]);
    add('salted', 'The keyhole turns a little like a lock, then the top face lifts and snaps shut', 'cube, keyhole, lock, box, isometric, security, project, logo', [
      { style: 'line', body: face(left) },
      { style: 'line', body: face(right) },
      { style: 'line', line: s => P([[3.75, 7.25], [3.75, 16.65], [12, 21.15], [20.25, 16.65], [20.25, 7.25]], s ? 0 : .8, false) },
      { style: 'line', line: L([12, 11.75], [12, 21.15]), tone: 3 },
      { style: 'line', line: cap, body: cap, tone: 2, move: 'top' },
      { style: 'line', fill: (s, b) => keyhole(16.2, b ? 13.4 : 13.6, b ? .8 : .9), ...key },
      { style: 'solid', solid: face([[12, 2], [20.26, 6.77], [12, 11.54], [3.74, 6.77]]), move: 'top' },
      { style: 'solid', tone: 3, solid: face([[3.34, 7.46], [11.6, 12.23], [11.6, 21.77], [3.34, 17]]) },
      { style: 'solid', tone: 2, solid: sRight, cuts: [{ d: keyhole(16.33, 14.2, 1), ...key }] }
    ], {
      key: seq([120, {}, 'io'], [260, { r: 35 }, 'io'], [340, { r: 35 }, 'io'], [460, {}]),
      top: seq([430, {}, 'out'], [600, { y: -.75 }, 'io'], [660, { y: -.75 }, 'in'], [720, { y: .35 }, 'out'], [800, {}])
    });
  }

  { /* lorestep: two stair pieces that interlock; a, b are the outer edges, p q and u v the steps */
    const steps = (a, b, p, q, u, v) => ({
      low: s => P([[a, a, s ? 0 : 2.6], [p, a], [p, q], [u, q], [u, v], [b, v], [b, b, s ? 0 : 2.6], [a, b, s ? 0 : 2.6]], s ? 0 : 1.1),
      high: s => P([[q, a], [b, a, s ? 0 : 2.6], [b, u], [v, u], [v, p], [q, p]], s ? 0 : 1.1)
    });
    const thin = steps(2.75, 21.25, 8, 10, 14, 16), bold = steps(2.75, 21.25, 7.5, 10.5, 13.5, 16.5), full = steps(2, 22, 7.83, 9.5, 14.5, 16.17);
    const out = k => (s, b) => (b ? bold : thin)[k](s);
    add('lorestep', 'The two stair pieces step apart and lock back together, one step after the other', 'stairs, steps, interlock, puzzle, story, lore, project, logo', [
      ...shape(out('low'), full.low, { move: 'low' }),
      ...shape(out('high'), full.high, { tone: 2, move: 'high' })
    ], {
      low: seq([160, { x: -.85 }, 'io'], [280, { x: -.85, y: .85 }, 'io'], [560, { x: -.85, y: .85 }, 'io'], [680, { x: -.85 }, 'io'], [800, {}]),
      high: seq([120, {}, 'io'], [240, { x: .85 }, 'io'], [360, { x: .85, y: -.85 }, 'io'], [480, { x: .85, y: -.85 }, 'io'], [600, { x: .85 }, 'io'], [720, {}])
    });
  }

  { /* inlay: two quarter circles and two discs, two by two */
    const near = (o, a) => s => { /* top left: right angle at (o, o + a) */
      const e = o + a;
      return s ? `M${o} ${o}A${a} ${a} 0 0 1 ${e} ${e}H${o}Z`
        : `M${o} ${o + 1}Q${o} ${o} ${o + 1} ${o}A${a} ${a} 0 0 1 ${e} ${e - 1}Q${e} ${e} ${e - 1} ${e}H${o + 1}Q${o} ${e} ${o} ${e - 1}Z`;
    };
    const far = (e, a) => s => { /* bottom right: right angle at (e, e) */
      const o = e - a;
      return s ? `M${o} ${e}A${a} ${a} 0 0 1 ${e} ${o}V${e}Z`
        : `M${o} ${e - 1}A${a} ${a} 0 0 1 ${e - 1} ${o}Q${e} ${o} ${e} ${o + 1}V${e - 1}Q${e} ${e} ${e - 1} ${e}H${o + 1}Q${o} ${e} ${o} ${e - 1}Z`;
    };
    const piece = (line, solid, tone, i, pivot) => shape(line, solid, { tone, move: 'p' + i, pivot });
    const disc = (x, y) => (s, b) => C(x, y, b ? 3.75 : 4);
    add('inlay', 'Each piece lifts out of its place and is pressed back in, in turn', 'quarter circles, discs, tiles, mosaic, pieces, layout, project, logo', [
      ...piece((s, b) => near(2.75, b ? 7 : 7.75)(s), near(2, 9.4), 1, 0, [6.7, 6.7]),
      ...piece(disc(17.25, 6.75), C(17.3, 6.7, 4.7), 2, 1, [17.3, 6.7]),
      ...piece((s, b) => far(21.25, b ? 7 : 7.75)(s), far(22, 9.4), 1, 2, [17.3, 17.3]),
      ...piece(disc(6.75, 17.25), C(6.7, 17.3, 4.7), 3, 3, [6.7, 17.3])
    ], Object.fromEntries([...Array(4)].map((_, i) => ['p' + i,
      seq(...(i ? [[i * 140, {}, 'out']] : []), [i * 140 + 150, { y: -.5, s: 1.08 }, 'in'], [i * 140 + 250, { s: .84 }, 'out'], [i * 140 + 360, {}])])));
  }

  { /* offkit: a switch with a filled knob on the left and a small ring on the right */
    const pill = (y, Y) => s => { const r = (Y - y) / 2; return s ? `M2 ${y}H22V${Y}H2Z` : `M${2 + r} ${y}H${22 - r}a${r} ${r} 0 0 1 0 ${2 * r}H${2 + r}a${r} ${r} 0 0 1 0 ${-2 * r}Z`; };
    const out = (s, b) => (b ? pill(6, 18) : pill(7, 17))(s);
    const ring = (r, q) => C(16.5, 12, r) + hole(16.5, 12, q);
    const knob = { move: 'knob', pivot: [7, 12] }, give = { move: 'give', pivot: [16.5, 12] };
    add('offkit', 'The knob slides across to the ring, which gives way, and slides back', 'switch, toggle, off, knob, control, settings, project, logo', [
      { style: 'line', line: out, body: out },
      { style: 'line', tone: 2, fill: (s, b) => C(7, 12, b ? 2.75 : 3), ...knob },
      { style: 'line', tone: 3, fill: (s, b) => b ? ring(2.4, 1) : s ? ring(2, .9) : ring(1.95, .95), ...give },
      { style: 'solid', solid: pill(6.25, 17.75), cuts: [{ d: C(7, 12, 3.25), ...knob }, { d: ring(2.25, .9), ...give }] },
      { style: 'solid', tone: 2, tones: ['duotone', 'tritone'], solid: C(7, 12, 3.25), ...knob }
    ], {
      knob: seq([80, {}, 'io'], [340, { x: 9.5 }, 'io'], [520, { x: 9.5 }, 'io'], [780, {}]),
      give: seq([170, {}, 'in'], [300, { s: .1, o: 0 }], [590, { s: .1, o: 0 }, 'out'], [720, { s: 1.2 }, 'io'], [820, {}])
    });
  }

  { /* tessera: nine tiles, the top right one in the accent */
    const grid = (at, w, r) => (x, y) => s => box(at[x], at[y], n(at[x] + w), n(at[y] + w), s ? 0 : r);
    const thin = grid([2.5, 9.5, 16.5], 5, 1.3), bold = grid([2.25, 10, 17.75], 4, 1.2), full = grid([2, 9.25, 16.5], 5.5, 1.4);
    const parts = [];
    for (let y = 0; y < 3; y++) for (let x = 0; x < 3; x++) {
      const step = x + y === 2 ? y : -1; /* place on the diagonal from the accent tile to the far corner */
      const more = { tone: x === 2 && !y ? 2 : 1, ...(step < 0 ? {} : { move: 't' + step, pivot: [n(5 + x * 7), n(5 + y * 7)] }) };
      parts.push(...shape((s, b) => (b ? bold : thin)(x, y)(s), full(x, y), more));
    }
    add('tessera', 'The accent tile presses down and the press travels along the diagonal to the far corner', 'tiles, grid, mosaic, nine squares, apps, launcher, project, logo', parts,
      Object.fromEntries([0, 1, 2].map(i => ['t' + i, pulse({ s: .55 }, i * 200, 320)])));
  }

  { /* kiteloom: a tall D sail on the right and a small round one low on the left */
    const big = (x, X, y, Y) => { /* straight edge x, outer edge X */
      const r = n((Y - y) / 2), c = n(X - r);
      return s => s ? `M${x} ${y}H${c}A${r} ${r} 0 0 1 ${c} ${Y}H${x}Z`
        : `M${n(x + .5)} ${y}H${c}A${r} ${r} 0 0 1 ${c} ${Y}H${n(x + .5)}Q${x} ${Y} ${x} ${n(Y - .5)}V${n(y + .5)}Q${x} ${y} ${n(x + .5)} ${y}Z`;
    };
    const small = (x, X, y, Y) => { /* outer edge x, straight edge X */
      const r = n((Y - y) / 2), c = n(x + r);
      return s => s ? `M${c} ${y}H${X}V${Y}H${c}A${r} ${r} 0 0 1 ${c} ${y}Z`
        : `M${c} ${y}H${n(X - .6)}Q${X} ${y} ${X} ${n(y + .6)}V${n(Y - .6)}Q${X} ${Y} ${n(X - .6)} ${Y}H${c}A${r} ${r} 0 0 1 ${c} ${y}Z`;
    };
    add('kiteloom', 'The large sail fills with wind from its straight edge, then the small one answers', 'sails, kite, wind, letter d, shapes, loom, project, logo', [
      ...shape((s, b) => big(b ? 12.5 : 11.75, 21.75, 2.25, 16.25)(s), big(11, 21.9, 2, 16.4), { move: 'big', pivot: [11.75, 9.25] }),
      ...shape((s, b) => small(2.25, b ? 9.25 : 9.5, 12, 21.75)(s), small(2.1, 10.1, 11.7, 22), { tone: 2, move: 'small', pivot: [9.75, 16.85] })
    ], {
      big: seq([150, { sx: .78 }, 'io'], [370, { sx: 1.05, sy: 1.01 }, 'io'], [480, { sx: .97 }, 'io'], [580, {}]),
      small: seq([330, {}, 'io'], [460, { sx: .78 }, 'io'], [630, { sx: 1.05 }, 'io'], [730, { sx: .97 }, 'io'], [820, {}])
    });
  }
}
