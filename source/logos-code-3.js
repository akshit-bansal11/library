/* Code logos (third batch), redrawn in this set's own geometry. Times are ms of each act. Helpers follow logos-code-1.js. */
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

  const st = (pts, o = {}) => ({ line: P(pts, 0, false), shape: tube(pts, o.w || 2), ...o });
  const fl = (d, o = {}) => ({ fill: d, shape: d, ...o });

  /* Joined strokes. The still picture cuts with evenodd, where overlaps turn back to ink, so it takes the union of all strokes.
     A shape is a list of loops; `glyph` is strokes that move together. */
  const inside = (shape, [x, y]) => shape.reduce((odd, l) => l.reduce((o, a, i) => {
    const b = l[(i + 1) % l.length];
    return (a[1] > y) !== (b[1] > y) && x < a[0] + (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) ? !o : o;
  }, odd), false);
  const cross = (a, b, c, d) => {
    const rx = b[0] - a[0], ry = b[1] - a[1], sx = d[0] - c[0], sy = d[1] - c[1], q = rx * sy - ry * sx;
    if (Math.abs(q) < 1e-9) return null;
    const t = ((c[0] - a[0]) * sy - (c[1] - a[1]) * sx) / q, u = ((c[0] - a[0]) * ry - (c[1] - a[1]) * rx) / q;
    return t > 0 && t < 1 && u >= 0 && u <= 1 ? t : null;
  };
  const union = shapes => {
    const segs = [];
    shapes.forEach((shape, i) => shape.forEach(l => l.forEach((a, k) => {
      const b = l[(k + 1) % l.length], cuts = [0, 1];
      shapes.forEach((other, j) => j !== i && other.forEach(m => m.forEach((c, h) => {
        const t = cross(a, b, c, m[(h + 1) % m.length]);
        if (t !== null) cuts.push(t);
      })));
      cuts.sort((x, y) => x - y);
      const at = t => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
      cuts.slice(1).forEach((t, h) => {
        if (t - cuts[h] < 1e-7) return;
        const mid = at((t + cuts[h]) / 2);
        if (!shapes.some((other, j) => j !== i && inside(other, mid))) segs.push([at(cuts[h]), at(t)]);
      });
    })));
    const loops = [];
    while (segs.length) {
      const loop = segs.pop().slice();
      for (;;) {
        const end = loop[loop.length - 1];
        let best = Math.hypot(end[0] - loop[0][0], end[1] - loop[0][1]), at = -1, flip = 0;
        segs.forEach((g, i) => [0, 1].forEach(f => {
          const q = Math.hypot(end[0] - g[f][0], end[1] - g[f][1]);
          if (q < best) { best = q; at = i; flip = f; }
        }));
        if (at < 0) break;
        loop.push(segs.splice(at, 1)[0][1 - flip]);
      }
      if (loop.length > 2) loops.push(loop);
    }
    return loops.map(loop => {
      const mid = [(loop[0][0] + loop[1][0]) / 2, (loop[0][1] + loop[1][1]) / 2];
      const hole = loops.filter(other => other !== loop && inside([other], mid)).length % 2;
      const area = loop.reduce((sum, a, i) => { const b = loop[(i + 1) % loop.length]; return sum + a[0] * b[1] - b[0] * a[1]; }, 0);
      const turned = (area < 0) !== !!hole ? loop.slice().reverse() : loop;
      return 'M' + turned.map(q => n(q[0]) + ' ' + n(q[1])).join('L') + 'Z';
    }).join('');
  };
  /* the same band as `tube`, as points */
  const band = (pts, w, s) => {
    const h = w / 2;
    const nrm = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; };
    const side = k => pts.map((p, i) => {
      const u = i ? nrm(pts[i - 1], p) : nrm(p, pts[1]), v = i < pts.length - 1 ? nrm(p, pts[i + 1]) : u;
      const m = k * h / Math.max(1 + u[0] * v[0] + u[1] * v[1], .5);
      return [p[0] + (u[0] + v[0]) * m, p[1] + (u[1] + v[1]) * m];
    });
    const a = side(1), b = side(-1).reverse();
    const cap = (c, from) => {
      if (s) return [];
      const t = Math.atan2(from[1] - c[1], from[0] - c[0]);
      return [1, 2, 3, 4, 5, 6, 7].map(i => [c[0] + h * Math.cos(t - i * Math.PI / 8), c[1] + h * Math.sin(t - i * Math.PI / 8)]);
    };
    return [...a, ...cap(pts[pts.length - 1], a[a.length - 1]), ...b, ...cap(pts[0], b[b.length - 1])];
  };
  /* widths differ by a hair, so that no two edges lie on each other */
  let strokes = 0;
  const glyph = (lines, o = {}) => {
    const of = typeof lines === 'function' ? lines : () => lines, first = strokes;
    strokes += of(false).length;
    return { line: s => of(s).map(l => P(l, 0, false)).join(''), pg: s => of(s).map((l, i) => [band(l, (o.w || 2) + (first + i) % 11 * .004, s)]), ...o };
  };
  /* a path or a point scaled about the middle of the tile */
  const sp = (p, k) => [n(12 + (p[0] - 12) * k), n(12 + (p[1] - 12) * k)];
  const scale = (d, k) => k === 1 ? d : d.replace(/([MLCQAZaz])([^MLCQAZaz]*)/g, (_, c, rest) => {
    const v = (rest.match(/-?(\d*\.)?\d+/g) || []).map(Number), at = (x, i) => n(12 + (x - 12) * k);
    if (c === 'a') return c + v.map((x, i) => [2, 3, 4].includes(i % 7) ? x : n(x * k)).join(' ');
    if (c === 'A') return c + v.map((x, i) => [2, 3, 4].includes(i % 7) ? x : i % 7 < 2 ? n(x * k) : at(x)).join(' ');
    return c + v.map(at).join(' ');
  });
  const lineOf = d => ({ style: 'line', tone: d.tone || 2, move: d.move, pivot: d.pivot, ...(d.line !== undefined ? { line: d.line } : { fill: d.fill }) });
  const form = (d, k = 1) => d.pg ? s => union(d.pg(s).map(shape => shape.map(l => l.map(q => sp(q, k))))) : s => scale(at(d.shape, s), k);
  const pivotOf = (d, k) => sp(d.pivot || [12, 12], k);
  /* With glyphs the still picture cuts one union, and the animation swaps it for the strokes, each with its own move. */
  const cutsOf = (list, k = 1) => {
    if (!list.some(d => d.pg)) return list.map(d => ({ d: form(d, k), move: d.move || 'still', pivot: pivotOf(d, k) }));
    const all = s => union(list.flatMap(d => d.pg ? d.pg(s) : []).map(shape => shape.map(l => l.map(q => sp(q, k))))) +
      list.filter(d => !d.pg).map(d => form(d, k)(s)).join('');
    return [{ d: all, move: 'hide', pivot: [12, 12] },
      ...list.map(d => ({ d: form(d, k), move: (d.move || 'still') + '_x', pivot: pivotOf(d, k), extra: true }))];
  };
  const inlay = (d, k = 1) => ({ style: 'solid', tone: Math.max(2, d.tone || 2), tones: ['duotone', 'tritone'], move: d.move, pivot: pivotOf(d, k), solid: form(d, k) });
  /* a container with details: cut out of it in solid, filled again in the second tone in duo and tri */
  const badge = (o, list, more = {}) => [
    { style: 'line', line: o, body: o, ...more },
    { style: 'solid', solid: o, cuts: cutsOf(list), ...more },
    ...list.map(lineOf), ...list.map(d => inlay(d))
  ];
  /* `_x` is a move for a swapped-in cut: hidden at both ends */
  const add = (name, does, keys, parts, moves = {}, act = 900) => {
    const all = { still: [[0, {}], [act, {}]], ...moves };
    for (const [key, list] of Object.entries(all)) {
      const out = list.map(([t, v, e]) => [t, { ...v, o: 1 }, e]);
      const [first, last] = [list[0], list[list.length - 1]];
      out[0] = [0, { ...first[1], o: 0 }, first[2]];
      if (out[1][0] > 1) out.splice(1, 0, [1, { ...first[1], o: 1 }, first[2]]);
      out[out.length - 1] = [act, { ...last[1], o: 0 }];
      if (out[out.length - 2][0] < act - 1) out.splice(out.length - 1, 0, [act - 1, { ...last[1], o: 1 }]);
      all[key + '_x'] = out;
    }
    all.hide = [[0, {}], [1, { o: 0 }], [act - 1, { o: 0 }], [act, {}]];
    icon({ name, does, src: 'own', keys, act, parts, moves: all });
  };
  /* rest, pulls back to a, lands past it at b, settles; starts at t and takes len */
  const spring = (a, b, t = 0, len = 500, act = 900) => [[0, {}], ...(t ? [[t, {}, 'io']] : []), [t + len * .35, a, 'io'], [t + len * .7, b, 'io'], [t + len, {}], ...(t + len < act ? [[act, {}]] : [])];
  const travel = (act, ...pts) => [[0, { o: 0 }], ...pts.map(([t, v]) => [t, { o: 1, ...v }]), [act, { o: 0 }]];


  const pop = (t, s = 1.3, len = 300) => spring({ s: .8 }, { s }, t, len);
  const hop = (t, y = -1.5, len = 360) => spring({ y }, { y: .5 }, t, len);
  const rest = (...k) => [[0, {}], ...k, [900, {}]];

  /* closed shape: only tone 1 carries the soft body, so tri has no double edge */
  const shape = (d, more = {}) => ({ line: d, ...(more.tone > 1 ? {} : { body: d }), solid: d, ...more });
  const open = (d, more = {}, w = 2.25) => ({ line: d, solid: d, width: w, ...more });
  const dotX = (x, y, r, move) => ({ extra: true, tone: 2, move, fill: C(x, y, r) });
  const spark = (move, d) => ({ extra: true, tone: 2, move, line: d, solid: d, width: 1.75 });
  const flash = (a, b) => [[0, { o: 0 }], [a, { o: 0, s: .6 }, 'out'], [a + 80, { o: 1 }, 'io'], [b, { o: 1 }, 'in'], [b + 90, { o: 0 }], [900, { o: 0 }]];
  /* points drawn in about the middle, so that sharp miters stay on the tile */
  const fit = (pts, k) => pts.map(q => sp(q, k));
  /* keys for a leaf that changes shape and comes back */
  const morph = (f, ...steps) => [[0, {}, 'io'], ...steps.map(([t, k]) => [t, { m: f(k) }, 'io']), [760, {}], [900, {}]];
  /* one silhouette in every style; solid duo and tri tone its own two pieces apart */
  const split = (full, one, two, more = {}) => [
    { style: 'line', line: full, body: full, ...more },
    { style: 'solid', tones: ['normal'], solid: full, ...more },
    { style: 'solid', tones: ['duotone', 'tritone'], solid: one, ...more },
    { style: 'solid', tones: ['duotone', 'tritone'], tone: 2, solid: two, ...more }
  ];
  /* a letter or a thin stroke of a mark: a centre line, filled out in solid, its own weight as the soft body */
  const mark = (pts, w, more = {}, r = .6) => ({ line: s => P(pts, R(s, r), false), body: tube(pts, w + .75), solid: tube(pts, w), ...more });
  const fine = (pts, w, more, r) => {
    const m = mark(pts, w, more, r);
    return [{ ...m, style: 'line', line: (s, b) => b ? '' : m.line(s), solid: undefined },
      { style: 'line', tone: m.tone, move: m.move, pivot: m.pivot, fill: (s, b) => b ? tube(pts, w + .2)(s) : '' },
      { style: 'solid', tone: m.tone, move: m.move, pivot: m.pivot, solid: m.solid }];
  };
  /* a smooth curve through the points (Catmull-Rom) */
  const smooth = pts => pts.slice(1).reduce((d, c, i) => {
    const b = pts[i], a = pts[i - 1] || b, e = pts[i + 2] || c;
    return d + `C${n(b[0] + (c[0] - a[0]) / 6)} ${n(b[1] + (c[1] - a[1]) / 6)} ${n(c[0] - (e[0] - b[0]) / 6)} ${n(c[1] - (e[1] - b[1]) / 6)} ${c[0]} ${c[1]}`;
  }, `M${pts[0][0]} ${pts[0][1]}`);
  const sample = pts => pts.slice(1).flatMap((c, i) => {
    const b = pts[i], a = pts[i - 1] || b, e = pts[i + 2] || c;
    return cub(b, [b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6], [c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6], c, 6).slice(i ? 1 : 0);
  });

  add('powershell', 'The prompt jumps forward and the underscore types', 'shell, terminal, microsoft, command line, script, console, prompt, windows',
    badge(poly([[5, 4.5], [22, 4.5], [18.75, 19.5], [2, 19.5]], 1), [
      glyph([[[7.25, 8], [13, 12.25], [6.5, 16.5]]], { w: 2, move: 'go', pivot: [10, 12] }),
      glyph([[[11.75, 16.5], [15.75, 16.5]]], { w: 2, tone: 3, move: 'u', pivot: [11.75, 16.5] })
    ]),
    { go: rest([150, { x: -.75 }, 'io'], [300, { x: 2 }, 'io'], [460, { x: -.4 }, 'io'], [580, {}]),
      u: rest([200, {}, 'io'], [340, { sx: .15, x: 1.5 }, 'io'], [480, { sx: .15, x: 1.5 }], [560, { sx: .65, x: .6 }], [640, { sx: .65, x: .6 }], [720, { sx: 1.2 }, 'io'], [810, {}]) });

  {
    /* six of the eleven rows of the mark, each with its own breaks */
    const rows = [[[3, 13.75], [17, 21]], [[3, 8.25], [11.25, 14.25], [17.25, 21]], [[3, 6], [9.5, 12], [15, 21]], [[3, 5.5], [8.75, 17], [20.25, 21]], [[3, 6.75], [10, 11.5], [14.75, 21]], [[3, 7.25], [10.25, 14.75], [18, 21]]];
    const off = [1, -.9, 1, -1, .9, -1];
    add('prettier', 'Ragged lines snap into even rows from top to bottom', 'code formatter, formatting, lint, style, tidy, indentation, lines, editor',
      rows.flatMap((row, i) => row.flatMap(([a, b]) => fine([[a, 3 + i * 3.6], [b, 3 + i * 3.6]], 1.9, { tone: i % 3 + 1, move: 'r' + i }))),
      Object.fromEntries(off.map((x, i) => ['r' + i, rest([150, { x }, 'io'], [240 + i * 75, { x }, 'in'], [330 + i * 75, { x: -x * .2 }, 'io'], [410 + i * 75, {}])])));
  }

  {
    /* the JetBrains splash behind a square black tile, one outline for each product */
    const jet = (splash, letters) => {
      const tile = rect(5.5, 5.5, 18.5, 18.5), back = poly(fit(splash, .95), .5);
      /* bold strokes would close the letters, so bold fills the splash and the tile and cuts both free */
      const block = rect(5.75, 5.75, 18.25, 18.25), holes = cutsOf(letters)[0].d;
      const unbold = d => (s, b) => b ? '' : at(d, s, b);
      const inBold = d => (s, b) => b ? d(s) : '';
      return [
        { style: 'line', tone: 2, move: 'back', line: unbold(back), body: unbold(back) },
        { style: 'line', tone: 2, move: 'back', fill: inBold(s => back(s) + box(4.8, 4.8, 19.2, 19.2)) },
        { style: 'solid', tone: 3, move: 'back', solid: s => back(s) + box(4.75, 4.75, 19.25, 19.25) },
        { style: 'line', fill: inBold(s => block(s) + holes(s)) },
        ...badge(tile, letters).map(p => p.style !== 'line' ? p : { ...p, line: unbold(p.line), body: p.body && ((s, b) => b ? block(s) : tile(s)) })
      ];
    };
    const bar = glyph([[[7.75, 16.25], [11.5, 16.25]]], { w: 1.5, move: 'bar', pivot: [8, 16.25] });
    const typed = rest([520, {}, 'io'], [650, { x: 4.75 }], [730, { x: 4.75 }, 'io'], [860, {}]);

    const outer = [[7, 7.25], [10.25, 7.25], [11.25, 8.25], [11.25, 10.25], [10.25, 11.25], [8.75, 11.25], [8.75, 13.5], [7, 13.5]];
    const counter = [[8.75, 8.85], [8.75, 9.65], [9.6, 9.65], [9.6, 8.85]];
    const pe = { line: L([7.75, 13], [7.75, 8], [9.9, 8], [10.5, 8.6], [10.5, 9.9], [9.9, 10.5], [7.75, 10.5]), shape: s => P(outer, s ? 0 : .3) + P(counter, 0), move: 'a', pivot: [9, 10.5] };
    add('pycharm', 'The plate turns behind the tile while PC types', 'jetbrains, ide, python, editor, developer, django, code',
      jet([[10.5, 2], [14.25, 4.4], [17, 2], [19.25, 4.25], [22, 10], [20.5, 13.5], [22, 20], [16, 22], [10.25, 20.5], [8.75, 22], [2, 18], [3.25, 5]], [pe, glyph([arc(15, 10.4, 2.3, 135, 405).reverse()], { w: 1.7, move: 'b', pivot: [15, 10.4] }), bar]),
      { back: rest([220, { r: -6, s: .93 }, 'io'], [440, { r: 4 }, 'io'], [640, { r: -2 }, 'io'], [760, {}]), a: pop(150, 1.15), b: pop(330, 1.15), bar: typed });

    add('webstorm', 'The plate bursts out from behind the tile while WS types', 'jetbrains, ide, javascript, typescript, editor, developer, web',
      jet([[2, 4], [7, 2], [10.25, 4], [13, 2.5], [14, 2.75], [15, 2], [19.5, 2.5], [20.5, 4.75], [22, 9], [20, 11.25], [22, 15.25], [19.5, 18.75], [16.25, 19.5], [15.75, 22], [4.75, 20]], [
        glyph([[[7, 7.75], [8.1, 13], [9.25, 9.25], [10.4, 13], [11.5, 7.75]]], { w: 1.5, move: 'a', pivot: [9.25, 13] }),
        glyph([[[16.9, 8.5], [15.9, 7.9], [14.4, 7.9], [13.5, 9], [14.1, 10.2], [16.3, 10.9], [17, 12], [16, 13.1], [14.4, 13.1], [13.3, 12.5]]], { w: 1.6, move: 'b', pivot: [15.25, 13] }),
        bar
      ]),
      { back: rest([160, { s: .9 }, 'in'], [320, { s: 1.02, r: -4 }, 'out'], [460, { s: .93 }, 'io'], [580, { s: 1.02 }, 'io'], [700, {}]), a: pop(320, 1.12), b: pop(470, 1.12), bar: typed });
  }

  {
    const top = 'M12 2C7.25 2 7.5 4.5 7.5 4.5V6.5H12V7.25H5.25C2 7.25 2 12 2 12C2 17 5 16.75 5 16.75H6.25V14.5C6.25 14.5 6 11.25 9.5 11.25H14C14 11.25 16.5 11.25 16.5 9V4.5C16.5 4.5 16.75 2 12 2Z';
    const low = 'M12 22C16.75 22 16.5 19.5 16.5 19.5V17.5H12V16.75H18.75C22 16.75 22 12 22 12C22 7 19 7.25 19 7.25H17.75V9.5C17.75 9.5 18 12.75 14.5 12.75H10C10 12.75 7.5 12.75 7.5 15V19.5C7.5 19.5 7.25 22 12 22Z';
    const eye = (x, y, move, tone) => ({ fill: C(x, y, 1.1), tone, move, pivot: [x, y] });
    const half = (d, x, y, move, tone) => [
      { style: 'line', move, tone, line: d, ...(tone > 1 ? {} : { body: d }) },
      { style: 'solid', move, tone, solid: d, cuts: [{ d: C(x, y, 1.25) }] },
      { style: 'line', ...eye(x, y, move, tone) }
    ];
    add('python', 'The two snakes pull apart, slide round each other and link', 'programming language, snake, script, code, developer, data, py',
      [...half(top, 9.5, 4.5, 'a', 1), ...half(low, 14.5, 19.5, 'b', 2)],
      { a: rest([180, { x: .5, y: -.2 }, 'io'], [380, { x: 1.75, y: 1.25 }, 'io'], [580, { x: -.25, y: -.15 }, 'io'], [760, {}]),
        b: rest([180, { x: -.5, y: .2 }, 'io'], [380, { x: -1.75, y: -1.25 }, 'io'], [580, { x: .25, y: .15 }, 'io'], [760, {}]) });
  }

  {
    const half = 'M11.5 9.25V22A6.375 6.375 0 0 1 11.5 9.25Z';
    add('radix-ui', 'The dot rolls over to the square and the half disc fans open under them', 'components, primitives, react, ui kit, headless, design system, accessible', [
      shape(rect(5.25, 2, 11.25, 8.25), { move: 'sq', pivot: [8.25, 8.25] }),
      shape(C(16, 5.25, 3), { tone: 2, move: 'dot', pivot: [16, 5.25] }),
      shape(half, { tone: 3, move: 'fan', pivot: [11.5, 15.6] })
    ], {
      dot: rest([240, { x: -1 }, 'in'], [330, { x: -.6 }, 'io'], [520, { x: .5 }, 'io'], [660, {}]),
      sq: rest([240, {}, 'out'], [310, { sx: .82 }, 'io'], [440, { sx: 1.08 }, 'io'], [560, {}]),
      fan: rest([260, {}, 'io'], [430, { sx: .25 }, 'io'], [640, { sx: 1.2 }, 'io'], [780, {}])
    });
  }

  {
    const oval = (a, rx, ry) => {
      const t = a * Math.PI / 180, x = n(rx * Math.cos(t)), y = n(rx * Math.sin(t));
      return `M${n(12 - x)} ${n(12 - y)}A${rx} ${ry} ${a} 1 0 ${n(12 + x)} ${n(12 + y)}A${rx} ${ry} ${a} 1 0 ${n(12 - x)} ${n(12 - y)}Z`;
    };
    const turn = (t, r) => rest([t + 1, {}, 'io'], [t + 620, { r: r * 1.04 }, 'io'], [t + 720, { r }], [899, { r }]);
    add('react', 'The core pulses and the three rings turn past each other', 'javascript, library, frontend, ui, atom, components, orbit, jsx', [
      { style: 'line', body: C(12, 12, 4.5) },
      ...[0, 60, 120].flatMap((a, i) => {
        const d = oval(a, 10, 4.1), m = { tone: i + 1, move: 'o' + i };
        return [
          { style: 'line', line: (s, b) => b ? '' : d, ...m },
          { style: 'line', fill: (s, b) => b ? oval(a, 10.8, 4.9) + oval(a, 9.2, 3.3) : '', ...m },
          { style: 'solid', solid: d, width: 1.75, ...m }
        ];
      }),
      { style: 'line', fill: (s, b) => C(12, 12, b ? 1.75 : 2), move: 'core' },
      { style: 'solid', solid: C(12, 12, 2.5), move: 'core' }
    ], { o0: turn(0, 180), o1: turn(70, -180), o2: turn(140, 180),
      core: rest([160, { s: 1.45 }, 'io'], [320, { s: .8 }, 'io'], [480, { s: 1.3 }, 'io'], [660, {}]) });
  }

  {
    const at = [[4.4, 16.4], [8, 12.1], [19.6, 16.4]];
    const blob = 'M17.5 10C16 9.5 14.75 9.75 14.5 8C14.25 6 13 5.25 12 5.25C11 5.25 10.25 6.25 10.25 7.5C10.25 9 11.75 9.75 13.25 10C14.25 10.25 14.75 11 14.75 12C14.75 13 14.25 14 13 14.25C11 14.5 10 15 10 16.5C10 17.75 11 18.75 12 18.75C13.75 18.75 14.25 17.5 14.5 16C14.75 14.5 15.75 14.25 16.75 14C18.25 13.75 19 13 19 12C19 11 18.5 10.25 17.5 10Z';
    const dot = (i, tone) => [
      { ...shape(C(at[i][0], at[i][1], 2), { tone, move: 'd' + i, pivot: at[i] }), body: C(at[i][0], at[i][1], 2.6) },
      { style: 'line', tone, move: 'd' + i, pivot: at[i], fill: (s, b) => b ? C(at[i][0], at[i][1], 2.2) : '' }
    ];
    const go = i => [[at[1], [12, 7.5], [14.75, 12]][i][0] - at[0][0], [at[1], [12, 7.5], [14.75, 12]][i][1] - at[0][1]];
    const bump = t => rest([t + 1, {}, 'out'], [t + 90, { s: 1.1 }, 'io'], [t + 220, {}]);
    add('react-router', 'A signal hops from dot to dot and up the winding route', 'routing, navigation, react, links, path, pages, remix, url', [
      { ...shape(blob, { move: 'way', pivot: [14.5, 12] }), line: (s, b) => b ? '' : blob },
      { style: 'line', move: 'way', pivot: [14.5, 12], fill: (s, b) => b ? blob : '' },
      ...dot(0, 2), ...dot(1, 2), ...dot(2, 2),
      dotX(at[0][0], at[0][1], 2.25, 'sig')
    ], {
      d0: bump(0), d1: bump(180), way: rest([330, {}, 'io'], [480, { sx: 1.07, sy: 1.04 }, 'io'], [640, {}]), d2: bump(620),
      sig: [[0, { o: 0 }], [60, { o: 1 }, 'io'], ...[[0, 210], [1, 390], [2, 560]].map(([i, t]) => [t, { o: 1, x: go(i)[0], y: go(i)[1] }, 'io']), [700, { o: 0, x: at[2][0] - at[0][0], y: 0 }], [899, { o: 0, x: at[2][0] - at[0][0], y: 0 }], [900, { o: 0 }]]
    });
  }

  {
    /* the three loops of the mark, each a thin open curve that starts at its dot */
    const loops = [
      [[16, 15.5], [13.75, 18.75], [10.75, 20.25], [7.5, 20.75], [4.75, 19.75], [3.5, 17.25], [4, 14.5], [6.25, 12.5]],
      [[11, 10], [15.25, 10.25], [18.5, 12], [20.5, 14.25], [20.75, 16.75], [19.5, 19], [16.75, 20.25], [13.25, 19.5]],
      [[8.75, 16.5], [6.75, 13.5], [6.25, 10], [7, 6.5], [9.25, 4.25], [11.75, 3.5], [14.25, 4.5], [15.75, 6.5], [16.25, 9]]
    ];
    const dots = [[15.75, 14.75], [10.75, 10], [8.75, 16.75]];
    add('redux', 'The three loops swell in turn, each passing its dot on', 'state management, store, react, javascript, reducer, flux, loops, data', loops.flatMap((pts, i) => {
      const d = smooth(pts);
      return [
        { style: 'line', tone: i + 1, move: 'a' + i, line: d, body: tube(sample(pts), 3) },
        { style: 'solid', tone: i + 1, move: 'a' + i, solid: d, width: 2 },
        { fill: C(dots[i][0], dots[i][1], 1.75), solid: C(dots[i][0], dots[i][1], 2), tone: i + 1, move: 'd' + i, pivot: dots[i] }
      ];
    }), Object.fromEntries([0, 1, 2].flatMap(i => [
      ['a' + i, rest([i * 180 + 1, {}, 'io'], [i * 180 + 180, { s: 1.05 }, 'io'], [i * 180 + 380, {}])],
      ['d' + i, rest([i * 180 + 90, {}, 'out'], [i * 180 + 220, { s: 1.45 }, 'io'], [i * 180 + 380, {}])]
    ])));
  }

  {
    const slide = t => rest([t + 1, {}, 'io'], [t + 170, { x: -1 }, 'in'], [t + 330, { x: .8 }, 'io'], [t + 450, {}]);
    const R1 = 'M3.5 2H13C18 2 20.5 4.5 20.5 8.25C20.5 11 19 13 16.25 13.5C18.75 14 19.75 15.25 20 17.5V22H14.75V18.25C14.75 16.25 13.75 15.25 11.75 15.25H3.5V11.25H12C14 11.25 15 10.25 15 8.75C15 7.25 14 6.25 12 6.25H3.5Z';
    add('remix', 'The R slides in from the left and the lower bar drops into place', 'web framework, react, full stack, routing, javascript, letter r, ssr', [
      shape(R1, { move: 'a' }),
      shape('M3.5 18.75H9C10 18.75 10.25 19.5 10.25 20V22H3.5Z', { tone: 2, move: 'c' })
    ], { a: slide(0), c: rest([250, {}, 'io'], [450, { y: -1.75 }, 'in'], [580, { y: 0, x: .6 }, 'out'], [690, { x: -.3 }, 'io'], [780, {}]) });
  }

  {
    const top = k => `C14.75 2.75 ${n(13 - k)} ${n(4.25 - k)} 12.25 6.25C11.5 9.25 9.5 11 6.75 11`;
    const full = k => `M17 2.75${top(k)}C5.5 11 4.5 10.75 3.5 10.25V11H2V21H12V16C12 14.75 13.25 13.5 14.5 13.5H17C19.75 13.5 22 11.25 22 8.5V7.75C22 5 19.75 2.75 17 2.75Z`;
    const round = k => `M17 2.75${top(k)}L12 11V16C12 14.75 13.25 13.5 14.5 13.5H17C19.75 13.5 22 11.25 22 8.5V7.75C22 5 19.75 2.75 17 2.75Z`;
    const steps = [[240, .9], [420, -.6], [600, .35]];
    add('render', 'The round top swells up and settles back over the block', 'hosting, cloud, deploy, platform, server, web service, paas',
      split(full(0), box(2, 11, 12, 21), round(0)).map(p => ({ ...p, move: !p.tones || p.tones[0] === 'normal' ? 'fold' : p.tone ? 'bulb' : undefined })),
      { fold: morph(full, ...steps), bulb: morph(round, ...steps) });
  }

  {
    /* k presses the flat top and the notch down into the head */
    const arrow = pts => k => sharp => P(pts.map(([x, y, w = 0]) => [x, n(y + k * w)]), sharp ? 0 : .75);
    const full = arrow([[3.5, 2, 1], [20.5, 2, 1], [15.25, 8.5, .5], [16.25, 10], [21, 10], [12, 21.5], [3, 10], [7.75, 10], [8.75, 8.5, .5]]);
    const top = arrow([[3.5, 2, 1], [20.5, 2, 1], [15.25, 8.5, .5], [16.25, 10], [7.75, 10], [8.75, 8.5, .5]]);
    const head = poly([[3, 10], [21, 10], [12, 21.5]], .5);
    const steps = [[220, 2.5], [380, 2.5], [520, -.1], [660, .5]];
    add('rolldown', 'The top of the arrow presses into its head and springs back', 'bundler, rust, build tool, javascript, rollup, vite, arrows, compiler',
      split(full(0), top(0), head).map(p => ({ ...p, move: !p.tones || p.tones[0] === 'normal' ? 'a' : p.tone ? undefined : 'top' })),
      { a: morph(full, ...steps), top: morph(top, ...steps) });
  }

  {
    const slide = (t, k) => rest([t + 1, {}, 'io'], [t + 200, { x: -1.25 * k, y: 1.25 * k }, 'in'], [t + 360, { x: .75 * k, y: -.75 * k }, 'io'], [t + 480, {}]);
    add('shadcn-ui', 'The two slashes slide along their own line one after the other', 'components, ui kit, tailwind, react, design system, slashes, radix', [
      mark([[19.25, 3], [3, 19.25]], 2.25, { tone: 1, move: 'a' }),
      mark([[21, 12.5], [12.5, 21]], 2.25, { tone: 2, move: 'b' })
    ], { a: slide(0, 1), b: slide(220, -1) });
  }

  {
    add('supabase', 'The two halves of the bolt slide past each other and lock', 'database, backend, postgres, auth, storage, realtime, baas, sql', [
      shape('M13.5 21.5C13 22.25 12 21.75 12 21L11.75 9H20C21.5 9 22.25 10.75 21.25 11.75Z', { tone: 2, move: 'b' }),
      shape('M10.5 2.5C11 1.75 12 2.25 12 3L12.25 15H4C2.5 15 1.75 13.25 2.75 12.25Z', { move: 'a' })
    ], {
      a: rest([260, { y: 2.25 }, 'io'], [420, { y: 2.25 }, 'in'], [540, { y: -.6 }, 'out'], [660, { y: .25 }, 'io'], [760, {}]),
      b: rest([260, { y: -2.25 }, 'io'], [420, { y: -2.25 }, 'in'], [540, { y: .6 }, 'out'], [660, { y: -.25 }, 'io'], [760, {}])
    });
  }

  {
    /* the two waves of the mark, filled, so they stand as their outlines; bold fills them */
    const top = 'M12 5.25C9.25 5.25 7.5 6.75 6.75 9.75C7.75 8.25 9 7.75 10.5 8.25C12.5 8.75 13 12 17 12C19.75 12 21.5 10.5 21.75 7.5C21.25 9 20 9.5 18.5 9C16.5 8.5 16 5.25 12 5.25Z';
    const low = 'M7 12.5C4.25 12.5 2.5 14 2.25 17C2.75 15.5 4 15 5.5 15.5C7.5 16 8 19.25 12 19.25C14.75 19.25 16.5 17.75 17.25 14.75C16.25 16.25 15 16.75 13.5 16.25C11.5 15.75 11 12.5 7 12.5Z';
    const blow = (t, a, b) => rest([t + 1, {}, 'io'], [t + 180, { x: a, k: -3 }, 'io'], [t + 380, { x: b, k: 2, y: -.6 }, 'io'], [t + 540, { k: -1 }, 'io'], [t + 660, {}]);
    add('tailwindcss', 'The two waves blow one after the other', 'css framework, styling, utility classes, frontend, wind, design, waves',
      [[top, 1, 'a', [14.5, 9]], [low, 2, 'b', [9.5, 15.5]]].flatMap(([d, tone, move, pivot]) => [
        { style: 'line', tone, move, pivot, line: (s, b) => b ? '' : d, ...(tone > 1 ? {} : { body: (s, b) => b ? scale(d, 1.1) : d }) },
        { style: 'line', tone, move, pivot, fill: (s, b) => b ? scale(d, 1.04) : '' },
        { style: 'solid', tone, move, pivot, solid: d }
      ]), { a: blow(0, -.4, 0), b: blow(150, 0, .4) });
  }

  add('typescript', 'The bar of the T lands, the stem drops and the S springs up', 'ts, language, javascript, types, microsoft, programming, code',
    badge(rect(2, 2, 22, 22, 1.6), [
      glyph([[[5.75, 11.5], [12.25, 11.5]]], { w: 2, move: 't', pivot: [9, 11.5] }),
      glyph([[[9, 11.5], [9, 19.25]]], { w: 2, move: 'stem', pivot: [9, 11.5] }),
      glyph([[[18.75, 12], [17.5, 11.4], [15.75, 11.4], [14.5, 12.25], [14.5, 13.75], [15.5, 14.75], [17.75, 15.6], [19, 16.5], [19, 17.9], [17.75, 19], [15.75, 19], [14.25, 18.25]]], { w: 1.8, tone: 3, move: 's', pivot: [16.5, 19] })
    ]),
    { t: rest([150, { y: -3 }, 'in'], [300, { y: .5 }, 'out'], [410, { y: -.3 }, 'io'], [500, {}]),
      stem: rest([150, { sy: .3, y: -3 }, 'in'], [300, { sy: .3, y: .5 }, 'out'], [450, { sy: 1.1 }, 'io'], [560, {}]),
      s: rest([400, {}, 'io'], [520, { sy: .65, sx: 1.08 }, 'io'], [670, { sy: 1.1, y: -.5 }, 'io'], [800, {}]) });

  {
    const m = { move: 'up', pivot: [12, 20.5] };
    add('vercel', 'The triangle presses flat and rises from its base to the tip', 'hosting, deploy, cloud, frontend, platform, nextjs, triangle',
      split(poly([[12, 3.5], [21, 20], [3, 20]], .75), poly([[12, 3.5], [12, 20], [3, 20]], .5), poly([[12, 3.5], [21, 20], [12, 20]], .5), m),
      { up: rest([220, { sy: .3 }, 'io'], [320, { sy: .3 }, 'io'], [520, { sy: 1.02, sx: .9 }, 'io'], [660, { sy: .9, sx: 1 }, 'io'], [770, {}]) });
  }

  {
    /* the card with its arch, the blob under the arch and the disk stack, from the owner's file */
    const card = 'M17.63 2.11L17.53 2.12H14.62H8.91H6.11C5.82 2.12 5.46 2.11 5.11 2.11C4.75 2.12 4.4 2.13 4.12 2.18A2.47 2.47 0 0 0 2.82 2.84C2.21 3.42 2.01 4.13 2.01 4.95C2 5.94 2.01 6.93 2.01 7.93V13.77V16.48C2.01 17.59 1.88 18.69 2.74 19.56C3.36 20.19 3.94 20.35 4.8 20.36C7.34 20.4 9.92 20.3 12.46 20.37V18.06C12.46 17.72 12.45 17.16 12.47 16.85C11.64 16.87 10.81 16.88 9.98 16.86C8.08 16.81 5.6 16.72 5.02 14.46C4.56 12.69 5.12 10.76 5.97 9.19C7.43 6.49 10.51 4.55 13.5 6.26C15.44 7.38 16.6 9.3 17.19 11.43C18.29 11.41 19.16 11.44 20.24 11.66C20.27 10.12 20.24 8.49 20.25 6.94V5.43C20.25 5.17 20.25 4.9 20.23 4.64C20.21 4.31 20.16 3.99 20.04 3.69L19.87 3.36C19.68 3.05 19.43 2.79 19.14 2.58L18.97 2.47A2.66 2.66 0 0 0 17.63 2.11Z';
    const cardBold = 'M17.63 2.11L17.53 2.12H14.62H8.91H6.11C5.82 2.12 5.46 2.11 5.11 2.11C4.75 2.12 4.4 2.13 4.12 2.18A2.47 2.47 0 0 0 2.82 2.84C2.21 3.42 2.01 4.13 2.01 4.95C2 5.94 2.01 6.93 2.01 7.93V13.77V16.48C2.01 17.59 1.88 18.69 2.74 19.56C3.36 20.19 3.94 20.35 4.8 20.36C7.34 20.4 9.4 20.3 11.4 20.37V18.06C11.4 17.72 11.4 17.16 11.4 16.85C10.9 16.87 10.4 16.88 9.98 16.86C8.08 16.81 5.6 16.72 5.02 14.46C4.56 12.69 5.12 10.76 5.97 9.19C7.43 6.49 10.51 4.55 13.5 6.26C15.44 7.38 16.5 9 17 10.6C18.2 10.5 19.16 10.5 20.24 10.6C20.27 9.5 20.24 8.49 20.25 6.94V5.43C20.25 5.17 20.25 4.9 20.23 4.64C20.21 4.31 20.16 3.99 20.04 3.69L19.87 3.36C19.68 3.05 19.43 2.79 19.14 2.58L18.97 2.47A2.66 2.66 0 0 0 17.63 2.11Z';
    const blob = 'M11.25 6.44C11.15 6.44 11.06 6.44 10.97 6.45C7.76 6.67 5.52 10.58 5.7 13.56C5.73 14.18 5.93 14.84 6.42 15.25C7.47 16.14 9.82 16.04 11.15 16.04Q11.81 16.03 12.48 16.03V14.25C12.48 13.66 12.38 13.01 12.86 12.59C13.7 11.87 15.27 11.55 16.34 11.47C15.89 9.74 14.73 7.93 13.17 7.02C12.62 6.7 11.9 6.46 11.25 6.44Z';
    /* the line styles draw the blob smaller, so that it keeps clear of the arch */
    const small = 'M11.21 7.3C11.13 7.3 11.05 7.3 10.98 7.31C8.35 7.49 6.51 10.7 6.66 13.14C6.68 13.65 6.85 14.19 7.25 14.53C8.11 15.26 10.04 15.18 11.13 15.18Q11.67 15.17 12.22 15.17V13.71C12.22 13.22 12.14 12.69 12.53 12.35C13.22 11.76 14.5 11.49 15.38 11.43C15.01 10.01 14.06 8.53 12.78 7.78C12.33 7.52 11.74 7.32 11.21 7.3Z';
    /* bold fills it, smaller still, inside the wider arch stroke */
    const tiny = 'M11.16 8.26C11.1 8.26 11.04 8.26 10.99 8.27C9 8.4 7.61 10.83 7.72 12.68C7.74 13.06 7.87 13.47 8.17 13.73C8.82 14.28 10.28 14.22 11.1 14.22Q11.51 14.21 11.93 14.21V13.11C11.93 12.74 11.87 12.34 12.16 12.08C12.68 11.63 13.65 11.43 14.32 11.38C14.04 10.31 13.32 9.19 12.35 8.62C12.01 8.43 11.56 8.28 11.16 8.26Z';
    const can = 'M13.3 14.4C13.3 11.5 22 11.5 22 14.4V19.86C22 22.7 13.3 22.7 13.3 19.86Z';
    const rim = y => `M13.3 ${y}C13.3 ${y + 1.5} 22 ${y + 1.5} 22 ${y}`;
    const lid = 'M17.47 12.24C17.3 12.24 17.14 12.24 16.98 12.25C15.88 12.32 14.24 12.49 13.37 13.26C13.22 13.39 13.42 13.62 13.54 13.69C14.79 14.44 16.96 14.65 18.36 14.52C19.37 14.47 21.13 14.27 21.92 13.53A.22 .22 0 0 0 22 13.36C21.88 13.1 21.31 12.84 21.06 12.75C20 12.37 18.65 12.21 17.47 12.24Z';
    const band = 'M22 14.52C21.62 14.7 21.17 14.89 20.77 14.99C18.59 15.54 15.35 15.59 13.3 14.53V16.16C13.3 16.4 13.24 17.16 13.43 17.3C14.47 18.09 16.07 18.2 17.34 18.25C18.62 18.28 20.9 18.13 21.88 17.3L21.98 17.12L22.01 16.23Z';
    const base = 'M22 18.23C21.01 18.72 20.05 18.93 18.95 19.02C17.33 19.15 15.65 19.11 14.1 18.58C13.89 18.51 13.51 18.36 13.32 18.24C13.28 18.46 13.27 20.75 13.36 20.87C13.73 21.39 15.13 21.67 15.76 21.77C17.27 22.02 20.52 21.98 21.79 21.02L21.88 20.95C22.07 20.72 22.01 20.17 22.01 19.86Z';
    add('vercel-blob', 'The blob squeezes and drops a piece into the small disk stack', 'vercel, object storage, files, upload, cloud storage, bucket, data', [
      { style: 'line', line: (s, b) => b ? cardBold : card, body: card },
      { style: 'solid', solid: card },
      { style: 'line', move: 'blob', pivot: [11, 11.2], line: (s, b) => b ? '' : small, fill: (s, b) => b ? tiny : '', body: small },
      { style: 'solid', move: 'blob', pivot: [11, 11.2], solid: blob },
      { style: 'line', tone: 2, move: 'can', pivot: [17.6, 21.9], line: (s, b) => b ? '' : can + rim(14) + rim(17.6), fill: (s, b) => b ? lid + band + base : '' },
      { style: 'solid', tone: 2, move: 'can', pivot: [17.6, 21.9], solid: lid + band + base },
      dotX(9, 11, 1.75, 'drop')
    ], {
      blob: rest([160, { sx: .9, sy: 1.06 }, 'io'], [300, { sx: 1.05, sy: .94 }, 'io'], [450, { sx: .97, sy: 1.02 }, 'io'], [580, {}]),
      drop: [[0, { o: 0 }], [200, { o: 0 }, 'out'], [260, { o: 1, x: 3, y: -1 }, 'io'], [420, { o: 1, x: 8.5, y: -2 }, 'in'], [580, { o: 1, x: 8.6, y: 2, s: .8 }], [620, { o: 0, x: 8.6, y: 2, s: .3 }], [900, { o: 0 }]],
      can: rest([560, {}, 'out'], [640, { sx: 1.02, sy: .88 }, 'io'], [760, { sx: .98, sy: 1.02 }, 'io'], [850, {}])
    });
  }

  {
    const bolt = [[6.5, 2.5], [19.25, 2.5], [15.75, 7.5], [16.75, 9], [22, 9], [12, 20.75], [12, 15.75], [5.75, 15.75], [9.75, 10], [9, 9], [2, 9]];
    add('vite', 'The bolt strikes down and its lower tip flashes', 'build tool, dev server, bundler, frontend, fast, javascript, lightning', [
      ...split(poly(fit(bolt, .87), .75), poly(fit([[6.5, 2.5], [19.25, 2.5], [15.75, 7.5], [16.75, 9], [22, 9], [19, 12.25], [8.25, 12.25], [9.75, 10], [9, 9], [2, 9]], .87), .5),
        poly(fit([[19, 12.25], [12, 20.75], [12, 15.75], [5.75, 15.75], [8.25, 12.25]], .87), .5), { move: 'zap', pivot: [12, 2.5] }),
      spark('l', L([8, 20.5], [4.5, 21.75]) + L([6.5, 18], [3, 18])),
      spark('r', L([16, 20.5], [19.5, 21.75]) + L([17.5, 18], [21, 18]))
    ], {
      zap: rest([200, { sy: .7 }, 'in'], [330, { sy: 1.03 }, 'out'], [450, { sy: .95 }, 'io'], [560, {}]),
      l: flash(300, 560), r: flash(300, 560)
    });
  }

  const tick = s => P(fit([[2, 7], [8.75, 11.75], [14, 2.5], [22, 2.5], [11, 21.5], [2, 15]], .93), s ? 0 : .75);
  const tm = { move: 'tick', pivot: [11.5, 20.5] };
  add('vitest', 'The tick strikes down and flashes back up like a bolt', 'testing, test runner, vite, unit tests, check, javascript, pass, lightning', [
    { style: 'line', line: tick, body: tick, ...tm },
    { style: 'solid', tones: ['normal'], solid: tick, ...tm },
    { style: 'solid', tones: ['duotone', 'tritone'], solid: poly(fit([[2, 7], [8.75, 11.75], [11, 21.5], [2, 15]], .93), .5), ...tm },
    { style: 'solid', tones: ['duotone', 'tritone'], tone: 2, solid: poly(fit([[8.75, 11.75], [14, 2.5], [22, 2.5], [11, 21.5]], .93), .5), ...tm },
    spark('l', L([6.5, 20], [3, 21.25]) + L([5.5, 18], [2.5, 18])),
    spark('r', L([16.5, 20], [20, 21.25]) + L([17.5, 16.5], [20.75, 16]))
  ], {
    tick: rest([200, { sy: .7, sx: 1 }, 'in'], [330, { sy: 1.03, sx: .94 }, 'out'], [460, { sy: .92 }, 'io'], [580, {}]),
    l: flash(300, 580), r: flash(300, 580)
  });

  {
    const code = (x, tip, s) => P([[16.5, 2], [22, 4.5], [22, 19.5], [16.5, 22], [7.5 + x, 13.75], [4 + x, 16.5], [2.75 + x, 15], [5.25 + x, 12], [2.75 + x, 9], [4 + x, 7.5], [7.5 + x, 10.25], [16.5, 2]].slice(0, 11), s ? 0 : .75) +
      P([[16.5, n(7.75 + (tip - 11) * .7)], [tip, 12], [16.5, n(16.25 - (tip - 11) * .7)]], s ? 0 : .5);
    const d = (x, tip) => s => code(x, tip, s);
    const ribbon = x => s => P([[16.5, 2], [16.5, 7.75], [11, 12], [16.5, 16.25], [16.5, 22], [7.5 + x, 13.75], [4 + x, 16.5], [2.75 + x, 15], [5.25 + x, 12], [2.75 + x, 9], [4 + x, 7.5], [7.5 + x, 10.25]], s ? 0 : .5);
    const panel = poly([[16.5, 2], [22, 4.5], [22, 19.5], [16.5, 22]], .5);
    const fold = [[0, {}, 'io'], [200, { m: d(3, 11) }, 'io'], [380, { m: d(0, 11) }, 'io'], [480, { m: d(0, 11) }, 'io'], [640, { m: d(0, 15.75) }, 'io'], [820, {}], [900, {}]];
    add('vs-code', 'The ribbon folds in from the left and the side panel shuts', 'visual studio code, editor, ide, microsoft, developer, code, text editor', [
      { style: 'line', line: d(0, 11), body: d(0, 11), move: 'fold' },
      { style: 'solid', tones: ['normal'], solid: d(0, 11), move: 'fold' },
      { style: 'solid', tones: ['duotone', 'tritone'], solid: ribbon(0), move: 'side' },
      { style: 'solid', tones: ['duotone', 'tritone'], tone: 2, solid: panel }
    ], { fold, side: [[0, {}, 'io'], [200, { m: ribbon(3) }, 'io'], [380, { m: ribbon(0) }, 'io'], [480, { m: ribbon(0) }, 'io'], [640, {}], [900, {}]] });
  }

  {
    const ring = [[15.25, 7.75], [12.75, 6.25], [9.5, 5.75], [5.75, 7], [3.25, 9.5], [2.5, 12.25], [3.75, 15.25], [6.5, 17.25], [10, 18.25], [13.25, 17.75], [16, 16.25]];
    const curve = sample(ring);
    const letter = (pts, tone, move) => fine(pts, 1, { tone, move, pivot: [pts[0][0], 15.5] }, .5);
    add('webgl', 'The ring swings round the letters and the letters hop', 'graphics, 3d, rendering, gpu, canvas, browser, shader, opengl', [
      { style: 'line', tone: 2, move: 'orbit', pivot: [10, 12], line: smooth(ring), body: tube(curve, 3) },
      { style: 'solid', tone: 2, move: 'orbit', pivot: [10, 12], solid: tube(curve, 2.25) },
      ...letter([[4.5, 8.5], [5.5, 15.5], [6.25, 10.5], [7, 15.5], [8, 8.5]], 1, 'g'),
      ...letter([[9.75, 12.5], [11.75, 12.5], [11.75, 11.25], [11, 10.5], [10.5, 10.5], [9.75, 11.25], [9.75, 14.5], [10.6, 15.5], [11.75, 15.25]], 1, 'g'),
      ...letter([[13.5, 8.5], [13.5, 15.5], [14.5, 15.5], [15, 14.75], [15, 11.75], [14.5, 11], [13.5, 11.25]], 1, 'g'),
      ...letter([[19, 9.5], [18.25, 8.5], [17.5, 8.5], [16.75, 9.75], [16.75, 14.25], [17.5, 15.5], [18.25, 15.5], [19, 14.5], [19, 12.25], [18, 12.25]], 3, 'l'),
      ...letter([[20.75, 8.5], [20.75, 15.5], [22, 15.5]], 3, 'l')
    ], {
      orbit: rest([200, { r: -30 }, 'io'], [480, { r: 22 }, 'io'], [650, { r: -6 }, 'io'], [760, {}]),
      g: hop(380, -1.25), l: hop(520, -1.25)
    });
  }

  {
    const d = [[13.5, 6.25], [12.4, 15.25]], bowl = [[12.75, 10.25], [11.5, 9.25], [10.25, 10], [9.75, 12], [9.75, 14], [10.75, 15.25], [12.4, 14]];
    add('yt-dlp', 'The prompt jumps, the letters hop and the l drops like a download', 'youtube, downloader, video, command line, terminal, media, prompt, cli', [
      ...fine([[2.25, 9], [5, 11.5], [2.25, 14]], 1.6, { tone: 2, move: 'go', pivot: [3.5, 11.5] }, 0),
      ...fine([[5, 17], [8.25, 17]], 1.6, { tone: 2, move: 'go', pivot: [3.5, 11.5] }),
      ...fine(d, 1.6, { tone: 1, move: 'd', pivot: [11, 15.25] }, .6),
      ...fine(bowl, 1.6, { tone: 1, move: 'd', pivot: [11, 15.25] }, .6),
      ...fine([[14.5, 6.25], [16, 6.25], [14.75, 15.25], [16.25, 15.25]], 1.6, { tone: 3, move: 'l', pivot: [15, 15.25] }, .6),
      ...fine([[19, 9.25], [17.75, 18]], 1.6, { tone: 1, move: 'p', pivot: [19, 12] }, .6),
      ...fine([[18.75, 10.75], [20.25, 9.25], [21.75, 10], [21.75, 12.5], [20.75, 14.75], [19.25, 15.25], [18.25, 14]], 1.6, { tone: 1, move: 'p', pivot: [19, 12] }, .6)
    ], { go: rest([120, { x: -.5 }, 'io'], [240, { x: 1 }, 'io'], [360, {}]), d: hop(180, -2), p: hop(330, -2),
      l: rest([400, {}, 'io'], [540, { y: -2.5 }, 'in'], [660, { y: 1.5 }, 'out'], [770, { y: -.6 }, 'io'], [860, {}]) });
  }
}
