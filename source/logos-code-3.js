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
  /* soft backing of the line styles in duo and tri */
  const plate = d => ({ style: 'line', body: d });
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


  /* Family tile of clion, intellij-idea, pycharm, webstorm: a tilted square behind, a rounded square in front (5..19),
     two letters on the row y 8..13 (x 7.5..10.5 and 13.75..16.75) and a short bar at y 16.25. */
  const family = (letters, more) => {
    const corner = [0, 1, 2, 3].map(i => { const a = (60 + i * 90) * Math.PI / 180; return [12 + 11.3 * Math.cos(a), 12 + 11.3 * Math.sin(a)]; });
    const ring = corner.flatMap((a, i) => { const b = corner[(i + 1) % 4]; return Array.from({ length: 80 }, (_, j) => [n(a[0] + (b[0] - a[0]) * j / 80), n(a[1] + (b[1] - a[1]) * j / 80)]); });
    const tips = m => {
      const out = p => Math.abs(p[0] - 12) > m || Math.abs(p[1] - 12) > m;
      const from = ring.findIndex(p => !out(p)), loop = [...ring.slice(from), ...ring.slice(0, from)], runs = [];
      let run = [];
      for (const p of [...loop, loop[0]]) if (out(p)) run.push(p); else { if (run.length > 1) runs.push(run.filter((q, k) => k % 8 === 0 || k === run.length - 1 || corner.some(c => Math.hypot(q[0] - c[0], q[1] - c[1]) < .08))); run = []; }
      return runs;
    };
    const front = rect(5, 5, 19, 19, 2.5);
    return [
      { style: 'line', tone: 3, move: 'back', line: tips(7).map(r => P(r, 0, false)).join('') },
      { style: 'solid', tone: 3, move: 'back', solid: tips(8.25).map(r => P(r, 0)).join('') },
      ...badge(front, letters, more)
    ];
  };
  const hexagon = poly([[12, 2], [21, 7], [21, 17], [12, 22], [3, 17], [3, 7]], 1.5);
  const tile = rect(2, 2, 22, 22, 5.5);
  /* marks that stand free in the line styles; solid is the tile with them cut out */
  const free = (list, k = .86) => [
    plate(rect(2, 2, 22, 22, 6)), ...list.map(lineOf),
    { style: 'solid', solid: tile, cuts: cutsOf(list, k) },
    ...list.map(d => inlay(d, k))
  ];
  const pop = (t, s = 1.3, len = 300) => spring({ s: .8 }, { s }, t, len);
  const hop = (t, y = -1.5, len = 360) => spring({ y }, { y: .5 }, t, len);
  const rest = (...k) => [[0, {}], ...k, [900, {}]];

  /* closed shape: only tone 1 carries the soft body, so tri has no double edge */
  const shape = (d, more = {}) => ({ line: d, ...(more.tone > 1 ? {} : { body: d }), solid: d, ...more });
  const open = (d, more = {}, w = 2.25) => ({ line: d, solid: d, width: w, ...more });
  const dotX = (x, y, r, move) => ({ extra: true, tone: 2, move, fill: C(x, y, r) });
  const spark = (move, d) => ({ extra: true, tone: 2, move, line: d, solid: d, width: 1.75 });
  const flash = (a, b) => [[0, { o: 0 }], [a, { o: 0, s: .6 }, 'out'], [a + 80, { o: 1 }, 'io'], [b, { o: 1 }, 'in'], [b + 90, { o: 0 }], [900, { o: 0 }]];

  add('powershell', 'The prompt jumps forward and the underscore types', 'shell, terminal, microsoft, command line, script, console, prompt, windows',
    badge(poly([[6, 4], [21, 4], [17, 20], [3, 20]], 2), [
      glyph([[[8.25, 8], [12.25, 12], [7.25, 16]]], { w: 2.25, move: 'go', pivot: [10, 12] }),
      glyph([[[12.5, 16], [16, 16]]], { w: 2, tone: 3, move: 'u', pivot: [12.5, 16] })
    ]),
    { go: rest([150, { x: -1.25 }, 'io'], [300, { x: 2.25 }, 'io'], [460, { x: -.4 }, 'io'], [580, {}]),
      u: rest([200, {}, 'io'], [340, { sx: .15, x: 1.5 }, 'io'], [480, { sx: .15, x: 1.5 }], [560, { sx: .65, x: .6 }], [640, { sx: .65, x: .6 }], [720, { sx: 1.2 }, 'io'], [810, {}]) });

  {
    const rows = [[[3, 10], [13.5, 21]], [[3, 17]], [[7, 12], [15.5, 21]], [[7, 19]], [[3, 13]]];
    const off = [1, 4.5, -4, -5, 7];
    add('prettier', 'Ragged lines snap into even rows from top to bottom', 'code formatter, formatting, lint, style, tidy, indentation, lines, editor',
      free(rows.flatMap((row, i) => row.map(([a, b]) => glyph([[[a, 3.5 + i * 4.25], [b, 3.5 + i * 4.25]]], { w: 2.25, tone: i % 3 + 1, move: 'r' + i }))), .84),
      Object.fromEntries(off.map((x, i) => ['r' + i, rest([150, { x }, 'io'], [260 + i * 90, { x }, 'in'], [350 + i * 90, { x: -x * .12 }, 'io'], [430 + i * 90, {}])])));
  }

  {
    /* the tilted square behind, as in intellij-idea: only the tips past the front tile, filled, with clear space */
    const K = [0, 1, 2, 3].map(i => { const a = (60 + i * 90) * Math.PI / 180; return [12 + 12.4 * Math.cos(a), 12 + 12.4 * Math.sin(a)]; });
    const tips = gap => (s, bold) => K.map((k, i) => {
      const ax = i % 2 ? 0 : 1, line = 12 + (i < 2 ? 1 : -1) * (7 + gap(bold));
      const cut = q => { const t = (k[ax] - line) / (k[ax] - q[ax]); return [n(k[0] + (q[0] - k[0]) * t), n(k[1] + (q[1] - k[1]) * t)]; };
      return P([cut(K[(i + 3) % 4]), [n(k[0]), n(k[1])], cut(K[(i + 1) % 4])], s ? 0 : .5);
    }).join('');
    const jet = letters => {
      const parts = badge(rect(5, 5, 19, 19, 2), letters).map(p => p.style === 'solid' && p.cuts ? { ...p, solid: rect(5.25, 5.25, 18.75, 18.75, 2) } : p);
      /* bold strokes would close the letters, so bold fills their narrower solid shape */
      const bold = parts.filter(p => p.style === 'line' && !p.body).map((p, i) => {
        const d = letters[i], shape = form(d);
        return [{ ...p, line: (s, b) => b ? '' : at(d.line, s, b) }, { style: 'line', tone: p.tone, move: p.move, pivot: p.pivot, fill: (s, b) => b ? shape(s) : '' }];
      });
      let k = 0;
      return [
        { style: 'line', tone: 3, move: 'back', fill: tips(b => b ? 2.25 : 1.75) },
        { style: 'solid', tone: 3, move: 'back', solid: tips(() => 1.25) },
        ...parts.flatMap(p => p.style === 'line' && !p.body ? bold[k++] : [p])
      ];
    };
    const bar = glyph([[[7.75, 16.25], [11.5, 16.25]]], { w: 1.5, move: 'bar', pivot: [8, 16.25] });
    const typed = rest([520, {}, 'io'], [650, { x: 4.75 }], [730, { x: 4.75 }, 'io'], [860, {}]);

    const outer = [[7, 7.25], [10.25, 7.25], [11.25, 8.25], [11.25, 10.25], [10.25, 11.25], [8.75, 11.25], [8.75, 13.5], [7, 13.5]];
    const counter = [[8.75, 8.85], [8.75, 9.65], [9.6, 9.65], [9.6, 8.85]];
    const pe = { line: L([7.75, 13], [7.75, 8], [9.9, 8], [10.5, 8.6], [10.5, 9.9], [9.9, 10.5], [7.75, 10.5]), shape: s => P(outer, s ? 0 : .3) + P(counter, 0), move: 'a', pivot: [9, 10.5] };
    add('pycharm', 'The plate turns behind the tile while PC types', 'jetbrains, ide, python, editor, developer, django, code',
      jet([pe, glyph([arc(15.25, 10.4, 2.4, 135, 405).reverse()], { w: 1.7, move: 'b', pivot: [15.25, 10.4] }), bar]),
      { back: rest([220, { r: -6, s: .93 }, 'io'], [440, { r: 4 }, 'io'], [640, { r: -2 }, 'io'], [760, {}]), a: pop(150, 1.15), b: pop(330, 1.15), bar: typed });

    add('webstorm', 'The plate bursts out from behind the tile while WS types', 'jetbrains, ide, javascript, typescript, editor, developer, web',
      jet([
        glyph([[[7, 7.75], [8.1, 13], [9.25, 9.25], [10.4, 13], [11.5, 7.75]]], { w: 1.5, move: 'a', pivot: [9.25, 13] }),
        glyph([[[16.9, 8.5], [15.9, 7.9], [14.4, 7.9], [13.5, 9], [14.1, 10.2], [16.3, 10.9], [17, 12], [16, 13.1], [14.4, 13.1], [13.3, 12.5]]], { w: 1.6, move: 'b', pivot: [15.25, 13] }),
        bar
      ]),
      { back: rest([160, { s: .9 }, 'in'], [320, { s: 1.02, r: -4 }, 'out'], [460, { s: .93 }, 'io'], [580, { s: 1.02 }, 'io'], [700, {}]), a: pop(320, 1.12), b: pop(470, 1.12), bar: typed });
  }

  {
    const top = poly([[6, 2], [14, 2], [14, 10], [6, 10], [6, 16], [2, 16], [2, 6], [6, 6]], 2.5);
    const low = poly([[18, 22], [10, 22], [10, 14], [18, 14], [18, 8], [22, 8], [22, 18], [18, 18]], 2.5);
    const eye = (x, y, move, tone) => ({ fill: C(x, y, 1.1), tone, move, pivot: [x, y] });
    const half = (d, x, y, move, tone) => [
      { style: 'line', move, tone, line: d, ...(tone > 1 ? {} : { body: d }) },
      { style: 'solid', move, tone, solid: d, cuts: [{ d: C(x, y, 1.25) }] },
      { style: 'line', ...eye(x, y, move, tone) }
    ];
    add('python', 'The two snakes pull apart, slide round each other and link', 'programming language, snake, script, code, developer, data, py',
      [...half(top, 9, 5, 'a', 1), ...half(low, 15, 19, 'b', 2)],
      { a: rest([180, { x: .5, y: -.2 }, 'io'], [380, { x: 1.75, y: 1.25 }, 'io'], [580, { x: -.25, y: -.15 }, 'io'], [760, {}]),
        b: rest([180, { x: -.5, y: .2 }, 'io'], [380, { x: -1.75, y: -1.25 }, 'io'], [580, { x: .25, y: .15 }, 'io'], [760, {}]) });
  }

  {
    const half = 'M10 11V22A5.5 5.5 0 0 1 10 11Z';
    add('radix-ui', 'The dot rolls over to the square and the half disc fans open under them', 'components, primitives, react, ui kit, headless, design system, accessible', [
      shape(rect(4.5, 2, 10, 7.5, .75), { move: 'sq', pivot: [7.25, 7.5] }),
      shape(C(17, 5.25, 3), { tone: 2, move: 'dot', pivot: [17, 5.25] }),
      shape(half, { tone: 3, move: 'fan', pivot: [10, 16.5] })
    ], {
      dot: rest([240, { x: -3.5 }, 'in'], [330, { x: -2.25, y: -.4 }, 'io'], [520, { x: .9 }, 'io'], [660, {}]),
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
    const at = [[3.75, 17.5], [10.75, 17.5], [15.25, 6.5], [20, 17.5]];
    const dot = (i, tone) => ({ fill: C(at[i][0], at[i][1], 2.25), solid: C(at[i][0], at[i][1], 2.5), tone, move: 'd' + i, pivot: at[i] });
    const go = i => [at[i][0] - at[0][0], at[i][1] - at[0][1]];
    const bump = t => rest([t + 1, {}, 'out'], [t + 90, { s: 1.4 }, 'io'], [t + 220, {}]);
    add('react-router', 'A signal hops from dot to dot along the route', 'routing, navigation, react, links, path, pages, remix, url', [
      { style: 'line', body: P([at[1], at[2], at[3]], 0) },
      open(L(at[1], at[2]) + L(at[2], at[3]), { tone: 3 }, 2),
      dot(0, 2), dot(1, 1), dot(2, 1), dot(3, 1),
      dotX(at[0][0], at[0][1], 2.75, 'sig')
    ], {
      d0: bump(0), d1: bump(180), d2: bump(400), d3: bump(620),
      sig: [[0, { o: 0 }], [60, { o: 1 }, 'io'], ...[[1, 210], [2, 430], [3, 650]].map(([i, t]) => [t, { o: 1, x: go(i)[0], y: go(i)[1] }, 'io']), [760, { o: 0, x: go(3)[0], y: go(3)[1] }], [899, { o: 0, x: go(3)[0], y: go(3)[1] }], [900, { o: 0 }]]
    });
  }

  {
    const turn = (p, a) => {
      const t = a * Math.PI / 180, c = Math.cos(t), s = Math.sin(t);
      return [n(12 + (p[0] - 12) * c - (p[1] - 12.75) * s), n(12.75 + (p[0] - 12) * s + (p[1] - 12.75) * c)];
    };
    /* the arc: centre 4 above the common centre, from -45 to 150 degrees clockwise from the top */
    const on = a => [n(12 + 6.25 * Math.sin(a * Math.PI / 180)), n(8.75 - 6.25 * Math.cos(a * Math.PI / 180))];
    const parts = [], moves = {};
    [0, 1, 2].forEach(i => {
      const from = turn(on(-45), i * 120), to = turn(on(150), i * 120), next = turn(on(-45), (i + 1) * 120);
      const way = [...[-6, 33, 72, 111, 150].map(a => turn(on(a), i * 120)), next];
      parts.push(open(`M${from}A6.25 6.25 0 1 1 ${to}`, { tone: i + 1, move: 'a' + i }, 2.25));
      parts.push({ fill: C(from[0], from[1], 2), solid: C(from[0], from[1], 2.4), move: 'd' + i, pivot: from });
      moves['d' + i] = [[0, {}, 'in'], ...way.map((q, k) => [90 + k * 100, { x: n(q[0] - from[0]), y: n(q[1] - from[1]) }]),
        [899, { x: n(next[0] - from[0]), y: n(next[1] - from[1]) }], [900, {}]];
      moves['a' + i] = rest([i * 150 + 1, {}, 'io'], [i * 150 + 160, { s: 1.07 }, 'io'], [i * 150 + 340, {}]);
    });
    add('redux', 'The three loops swell in turn, each passing its dot on', 'state management, store, react, javascript, reducer, flux, loops, data', [
      { style: 'line', body: C(12, 12.75, 4.5) }, ...parts
    ], moves);
  }

  {
    const slide = t => rest([t + 1, {}, 'io'], [t + 170, { x: -1.75 }, 'in'], [t + 330, { x: 1 }, 'io'], [t + 450, {}]);
    add('remix', 'The strokes of the R slide in from the left and the foot drops', 'web framework, react, full stack, routing, javascript, letter r, ssr', free([
      glyph([[[4.5, 4.25], ...arc(14.25, 8.125, 3.875, 0, 180)]], { w: 3, tone: 1, move: 'a' }),
      glyph([[[4.5, 12], ...arc(14.25, 16, 4, 0, 90, 8), [18.25, 19.75]]], { w: 3, tone: 2, move: 'b' }),
      glyph([[[4.5, 19.75], [10.75, 19.75]]], { w: 3, tone: 3, move: 'c' })
    ], .84), { a: slide(0), b: slide(110), c: rest([250, {}, 'io'], [450, { y: -3.5 }, 'in'], [580, { y: .7 }, 'out'], [690, { y: -.5 }, 'io'], [780, {}]) });
  }

  {
    const round = 'M8.5 11V9.5C8.5 5.75 11.5 3 15.25 3S21.5 5.75 21.5 9.25S18.75 15.5 15 15.5H13.5V11Z';
    add('render', 'The round corner rolls up and lands back beside the block', 'hosting, cloud, deploy, platform, server, web service, paas', [
      shape(round, { move: 'roll', pivot: [15, 10] }),
      shape(rect(3, 13.5, 11, 21.5, .75), { tone: 2, move: 'block', pivot: [7, 21.5] })
    ], {
      roll: rest([250, { y: -.6, x: -.75, r: -28 }, 'io'], [480, { y: .75, r: 8 }, 'io'], [620, { r: -3 }, 'io'], [720, {}]),
      block: rest([420, {}, 'out'], [520, { sx: 1.1, sy: .86 }, 'io'], [680, { sx: .97, sy: 1.04 }, 'io'], [780, {}])
    });
  }

  add('rolldown', 'The top chevron rolls down onto the lower one', 'bundler, rust, build tool, javascript, rollup, vite, arrows, compiler', [
    shape(poly([[3.5, 3], [12, 6], [20.5, 3], [12, 12.5]], 1), { move: 'a', pivot: [12, 12.5] }),
    shape(poly([[3.5, 12], [12, 15], [20.5, 12], [12, 21.5]], 1), { tone: 2, move: 'b', pivot: [12, 21.5] })
  ], {
    a: rest([180, { y: -1 }, 'in'], [360, { y: 2.5, sy: .8 }, 'out'], [520, { y: -.75, sy: 1.05 }, 'io'], [660, {}]),
    b: rest([340, {}, 'out'], [430, { y: .4, sy: .82 }, 'io'], [580, { y: -.3, sy: 1.05 }, 'io'], [700, {}])
  });

  {
    const slide = (t, k) => rest([t + 1, {}, 'io'], [t + 200, { x: -2 * k, y: 2 * k }, 'in'], [t + 360, { x: 1.25 * k, y: -1.25 * k }, 'io'], [t + 480, {}]);
    add('shadcn-ui', 'The two slashes slide along their own line one after the other', 'components, ui kit, tailwind, react, design system, slashes, radix', free([
      glyph([[[18.5, 4], [4, 18.5]]], { w: 2.5, tone: 1, move: 'a' }),
      glyph([[[19.75, 12.5], [12.5, 19.75]]], { w: 2.5, tone: 2, move: 'b' })
    ], .84), { a: slide(0, 1), b: slide(220, -1) });
  }

  {
    const half = pts => s => P(pts, s ? .8 : 1.5);
    add('supabase', 'The two halves of the bolt slide past each other and lock', 'database, backend, postgres, auth, storage, realtime, baas, sql', [
      shape(half([[12, 2.5], [12, 15], [2.75, 15]]), { move: 'a' }),
      shape(half([[12, 9], [21.25, 9], [12, 21.5]]), { tone: 2, move: 'b' })
    ], {
      a: rest([260, { y: 2.25 }, 'io'], [420, { y: 2.25 }, 'in'], [540, { y: -.6 }, 'out'], [660, { y: .25 }, 'io'], [760, {}]),
      b: rest([260, { y: -2.25 }, 'io'], [420, { y: -2.25 }, 'in'], [540, { y: .6 }, 'out'], [660, { y: -.25 }, 'io'], [760, {}])
    });
  }

  {
    /* the tailwind wave, from the 24 grid of its mark into two offset rows */
    const wave = (dx, dy) => {
      const p = (x, y) => n(2 + dx + x * .833) + ' ' + n(4 + dy + (y - 4.8) * 1.15);
      const c = (...v) => 'C' + [p(v[0], v[1]), p(v[2], v[3]), p(v[4], v[5])].join(' ');
      return 'M' + p(12, 4.8) + c(8.8, 4.8, 6.8, 6.4, 6, 9.6) + c(7.2, 8, 8.6, 7.4, 10.2, 7.8) + c(11.1, 8, 11.8, 8.7, 12.5, 9.4) + c(13.7, 10.6, 15, 12, 18, 12) +
        c(21.2, 12, 23.2, 10.4, 24, 7.2) + c(22.8, 8.8, 21.4, 9.4, 19.8, 9) + c(18.9, 8.8, 18.2, 8.1, 17.5, 7.4) + c(16.3, 6.2, 15, 4.8, 12, 4.8) + 'Z';
    };
    const mid = (dx, dy) => `M${7.75 + dx} ${8.75 + dy}C${8.5 + dx} ${6.5 + dy} ${10 + dx} ${5.75 + dy} ${12 + dx} ${5.75 + dy}C${15 + dx} ${5.75 + dy} ${15.25 + dx} ${10.25 + dy} ${18 + dx} ${10.25 + dy}C${19.5 + dx} ${10.25 + dy} ${20.75 + dx} ${9.75 + dy} ${21.5 + dx} ${8.5 + dy}`;
    const blow = (t, a, b) => rest([t + 1, {}, 'io'], [t + 180, { x: a, k: -8 }, 'io'], [t + 380, { x: b, k: 7, y: -.6 }, 'io'], [t + 540, { x: -.4, k: -3 }, 'io'], [t + 660, {}]);
    add('tailwindcss', 'The two waves blow one after the other', 'css framework, styling, utility classes, frontend, wind, design, waves',
      [[0, 0, 1, 'a'], [-5, 8.5, 2, 'b']].flatMap(([dx, dy, tone, move]) => [
        { style: 'line', tone, move, pivot: [14 + dx, 8 + dy], line: mid(dx, dy), ...(tone > 1 ? {} : { body: wave(dx, dy) }) },
        { style: 'solid', tone, move, pivot: [14 + dx, 8 + dy], solid: wave(dx, dy) }
      ]), { a: blow(0, -1.75, .4), b: blow(150, -.6, 1.75) });
  }

  add('typescript', 'The bar of the T lands, the stem drops and the S springs up', 'ts, language, javascript, types, microsoft, programming, code',
    badge(rect(2, 2, 22, 22, 5.5), [
      glyph([[[5.5, 10], [11.75, 10]]], { w: 2, move: 't', pivot: [8.6, 10] }),
      glyph([[[8.6, 10], [8.6, 18]]], { w: 2, move: 'stem', pivot: [8.6, 10] }),
      glyph([[[18.25, 10], [13.75, 10], [13.75, 14], [18.25, 14], [18.25, 18], [13.75, 18]]], { w: 2, tone: 3, move: 's', pivot: [16, 19] })
    ]),
    { t: rest([150, { y: -4 }, 'in'], [300, { y: .75 }, 'out'], [410, { y: -.3 }, 'io'], [500, {}]),
      stem: rest([150, { sy: .3, y: -4 }, 'in'], [300, { sy: .3, y: .75 }, 'out'], [450, { sy: 1.15 }, 'io'], [560, {}]),
      s: rest([400, {}, 'io'], [520, { sy: .65, sx: 1.08 }, 'io'], [670, { sy: 1.15, y: -.75 }, 'io'], [800, {}]) });

  {
    const full = poly([[12, 3.75], [20.75, 20], [3.25, 20]], 1.25);
    const lt = poly([[12, 3.75], [12, 20], [3.25, 20]], .5), rt = poly([[12, 3.75], [20.75, 20], [12, 20]], .5);
    const m = { move: 'up', pivot: [12, 20] };
    add('vercel', 'The triangle presses flat and rises from its base to the tip', 'hosting, deploy, cloud, frontend, platform, nextjs, triangle', [
      { style: 'line', body: full, line: full, ...m },
      { style: 'solid', tones: ['normal'], solid: full, ...m },
      { style: 'solid', tones: ['duotone', 'tritone'], solid: lt, ...m },
      { style: 'solid', tones: ['duotone', 'tritone'], tone: 2, solid: rt, ...m }
    ], { up: rest([220, { sy: .3 }, 'io'], [320, { sy: .3 }, 'io'], [520, { sy: 1.02, sx: .9 }, 'io'], [660, { sy: .9, sx: 1 }, 'io'], [770, {}]) });
  }

  {
    const blob = 'M9 2.5C13 2 18 3.5 18 6.75S13 8.5 11 10.5S10.5 16 6.75 16S2 13 2.5 9S5.5 3 9 2.5Z';
    const can = 'M13 13.75C13 12 21.5 12 21.5 13.75V20C21.5 22 13 22 13 20Z';
    const rim = y => `M13 ${y}C13 ${y + 1.75} 21.5 ${y + 1.75} 21.5 ${y}`;
    const cut = y => ({ d: tube(cub([14.25, y + .5], [15.5, y + 1.4], [19, y + 1.4], [20.25, y + .5]), 1.4) });
    add('vercel-blob', 'The blob drops a piece into the small disk stack', 'vercel, object storage, files, upload, cloud storage, bucket, data', [
      shape(blob, { move: 'blob', pivot: [8, 8] }),
      { style: 'line', tone: 2, move: 'can', pivot: [17.25, 21.5], line: can + rim(13.75) + rim(17) },
      { style: 'solid', tone: 2, move: 'can', pivot: [17.25, 21.5], solid: can, cuts: [cut(13.75), cut(17.25)] },
      dotX(9, 9, 2, 'drop')
    ], {
      blob: rest([160, { sx: .9, sy: 1.08 }, 'io'], [300, { sx: 1.08, sy: .93 }, 'io'], [450, { sx: .97, sy: 1.02 }, 'io'], [580, {}]),
      drop: [[0, { o: 0 }], [200, { o: 0 }, 'out'], [260, { o: 1, x: 3, y: -1 }, 'io'], [420, { o: 1, x: 8.5, y: -.5 }, 'in'], [580, { o: 1, x: 8.5, y: 5, s: .8 }], [620, { o: 0, x: 8.5, y: 5, s: .3 }], [900, { o: 0 }]],
      can: rest([560, {}, 'out'], [640, { sx: 1.07, sy: .86 }, 'io'], [760, { sx: .97, sy: 1.04 }, 'io'], [850, {}])
    });
  }

  add('vite', 'The bolt strikes down and its lower tip flashes', 'build tool, dev server, bundler, frontend, fast, javascript, lightning', [
    ...[{ style: 'line', line: poly([[3, 3.25], [21, 3.25], [12, 20.5]], 2), body: poly([[3, 3.25], [21, 3.25], [12, 20.5]], 2) }],
    { style: 'solid', solid: poly([[3, 3.25], [21, 3.25], [12, 20.5]], 2), cuts: [{ d: poly([[10.5, 5.5], [15.25, 5.5], [13.5, 9.25], [16, 9.25], [10.75, 16.5], [11.5, 11.75], [8.75, 11.75]], .4), move: 'zap', pivot: [12, 5.5] }] },
    ...[{ style: 'line', tone: 2 }, { style: 'solid', tone: 2, tones: ['duotone', 'tritone'] }].map(o => ({
      ...o, fill: poly([[10.5, 5.75], [15.25, 5.75], [13.5, 9.25], [16, 9.25], [10.75, 16.5], [11.5, 11.75], [8.75, 11.75]], .4), move: 'zap', pivot: [12, 5.5] })),
    spark('l', L([8, 20.5], [4.5, 21.75]) + L([6.5, 17], [3, 17])),
    spark('r', L([16, 20.5], [19.5, 21.75]) + L([17.5, 17], [21, 17]))
  ], {
    zap: rest([200, { sy: .5, y: -.25 }, 'in'], [330, { sy: 1.18 }, 'out'], [450, { sy: .94 }, 'io'], [560, {}]),
    l: flash(300, 560), r: flash(300, 560)
  });

  const tick = s => P([[3.25, 9.5], [8.25, 9.5], [11.25, 14.25], [15.75, 3.5], [21, 3.5], [13, 20.5], [9.75, 20.5]], s ? .5 : 1.25);
  const tm = { move: 'tick', pivot: [11.5, 20.5] };
  add('vitest', 'The tick strikes down and flashes back up like a bolt', 'testing, test runner, vite, unit tests, check, javascript, pass, lightning', [
    { style: 'line', line: tick, body: tick, ...tm },
    { style: 'solid', tones: ['normal'], solid: tick, ...tm },
    { style: 'solid', tones: ['duotone', 'tritone'], solid: poly([[3.25, 9.5], [8.25, 9.5], [11.25, 14.25], [11.75, 20.5], [9.75, 20.5]], .5), ...tm },
    { style: 'solid', tones: ['duotone', 'tritone'], tone: 2, solid: poly([[11.25, 14.25], [15.75, 3.5], [21, 3.5], [13, 20.5], [11.75, 20.5]], .5), ...tm },
    spark('l', L([6.5, 20], [3, 21.25]) + L([5.5, 16.5], [2.5, 16])),
    spark('r', L([16.5, 20], [20, 21.25]) + L([17.5, 16.5], [20.75, 16]))
  ], {
    tick: rest([200, { sy: .7, sx: 1.04 }, 'in'], [330, { sy: 1.03, sx: .94 }, 'out'], [460, { sy: .92 }, 'io'], [580, {}]),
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
    const orbit = (t, tone) => glyph([t], { w: 1.75, tone, move: 'orbit' });
    const top = cub([2.75, 9], [4.5, 4.5], [8.5, 3.25], [12.5, 3.25]).concat(cub([12.5, 3.25], [16.5, 3.25], [20, 4.75], [21.25, 8]).slice(1));
    add('webgl', 'The orbit turns round the letters', 'graphics, 3d, rendering, gpu, canvas, browser, shader, opengl', free([
      glyph([[[10.5, 9.25], [9.25, 8.25], [7.25, 8.25], [5.75, 9.75], [5.75, 14.25], [7.25, 15.75], [9.5, 15.75], [11, 14.5], [11, 12.25], [9, 12.25]]], { w: 1.9, tone: 1, move: 'g', pivot: [8.5, 12] }),
      glyph([[[14.5, 8.25], [14.5, 15.75], [18.25, 15.75]]], { w: 1.9, tone: 1, move: 'l', pivot: [16, 15.75] }),
      orbit(top, 2), orbit(top.map(([x, y]) => [n(24 - x), n(24 - y)]), 3)
    ], .88), { orbit: rest([60, {}, 'io'], [700, { r: 188 }, 'io'], [820, { r: 180 }], [899, { r: 180 }]),
      g: pop(360, 1.12), l: pop(480, 1.12) });
  }

  add('yt-dlp', 'The prompt jumps, the letters hop and the l drops like a download', 'youtube, downloader, video, command line, terminal, media, prompt, cli', free([
    glyph([[[3.75, 3.5], [5.5, 5.25], [3.75, 7]]], { w: 1.8, tone: 2, move: 'go', pivot: [4.5, 5.25] }),
    glyph([arc(5.25, 15.75, 2.75, 112, 428), [[8, 8.5], [8, 18.5]]], { w: 1.9, tone: 1, move: 'd', pivot: [6, 18.5] }),
    glyph([[[12, 6.75], [12, 18.5]]], { w: 1.9, tone: 3, move: 'l', pivot: [12, 18.5] }),
    glyph([arc(18.75, 15.75, 2.75, 292, 608), [[16, 13], [16, 21.5]]], { w: 1.9, tone: 1, move: 'p', pivot: [18, 15.75] })
  ], .92), { go: rest([120, { x: -1 }, 'io'], [240, { x: 1.75 }, 'io'], [360, {}]), d: hop(180, -2), p: hop(330, -2),
    l: rest([400, {}, 'io'], [540, { y: -2.5 }, 'in'], [660, { y: 2.5 }, 'out'], [770, { y: -.6 }, 'io'], [860, {}]) });
}
