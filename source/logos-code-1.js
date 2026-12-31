/* Code logos, redrawn in this set's own geometry. Times are ms of each act. Helpers follow logos-media.js. */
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
    /* strokes that run on from one another are one line, so their corner is a true join */
    const joined = ls => ls.reduce((all, l) => { const t = all[all.length - 1]; if (t && String(t[t.length - 1]) === String(l[0])) t.push(...l.slice(1)); else all.push([...l]); return all; }, []);
    return { line: (s, b) => joined(of(s, b)).map(l => P(l, 0, false)).join(''), pg: s => of(s).map((l, i) => [band(l, (o.w || 2) + (first + i) % 11 * .004, s)]), ...o };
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


  /* Bold strokes would close small letters, so bold fills a narrower shape of its own in their place.
     `from` is the index of the first letter's line leaf in `parts`; a missing shape keeps the stroke. */
  const bolden = (parts, from, shapes) => parts.flatMap((p, i) => {
    const shape = shapes[i - from];
    if (!shape) return [p];
    const key = p.line !== undefined ? 'line' : 'fill';
    return [{ ...p, [key]: (s, b) => b ? '' : at(p[key], s, b) },
      { style: 'line', tone: p.tone, move: p.move, pivot: p.pivot, fill: (s, b) => b ? shape(s) : '' }];
  });
  const hexagon = poly([[12, 2], [21, 7], [21, 17], [12, 22], [3, 17], [3, 7]], 1.5);
  const tile = rect(2, 2, 22, 22, 5.5);
  const pop = (t, s = 1.3, len = 300) => spring({ s: .8 }, { s }, t, len);
  const hop = (t, y = -1.5, len = 360) => spring({ y }, { y: .5 }, t, len);
  const rest = (...k) => [[0, {}], ...k, [900, {}]];

  /* bold letters as filled shapes, t thick, with flat ends and no mitres */
  const flat = (pts, r = .5) => s => P(pts, s ? 0 : r);
  const T = 1.65;
  const bC = (x, y, X, Y) => flat([[X, y], [x, y], [x, Y], [X, Y], [X, Y - T], [x + T, Y - T], [x + T, y + T], [X, y + T]]);
  const bE = (x, y, X, Y) => { const m = (y + Y) / 2, h = T / 2; return flat([[x, y], [X, y], [X, y + T], [x + T, y + T], [x + T, m - h], [X - .3, m - h], [X - .3, m + h], [x + T, m + h], [x + T, Y - T], [X, Y - T], [X, Y], [x, Y]], .35); };
  const bN = (x, y, X, Y) => flat([[x, y], [x + T, y], [X - T, Y - 3.4], [X - T, y], [X, y], [X, Y], [X - T, Y], [x + T, y + 3.4], [x + T, Y], [x, Y]], .25);
  const bS = (x, y, X, Y) => { const m = (y + Y) / 2, h = T / 2; return flat([[X, y], [x, y], [x, m + h], [X - T, m + h], [X - T, Y - T], [x, Y - T], [x, Y], [X, Y], [X, m - h], [x + T, m - h], [x + T, y + T], [X, y + T]]); };
  const bT = (x, y, X, Y) => { const c = (x + X) / 2, h = T / 2; return flat([[x, y], [X, y], [X, y + T], [c + h, y + T], [c + h, Y], [c - h, Y], [c - h, y + T], [x, y + T]], .35); };
  const bV = (x, y, X, Y) => { const c = (x + X) / 2; return flat([[x, y], [x + 1.8, y], [c, Y - 3.2], [X - 1.8, y], [X, y], [c + 1, Y], [c - 1, Y]], .25); };
  const bBox = (x, y, X, Y) => flat([[x, y], [X, y], [X, Y], [x, Y]], .4);

  /* a filled shape of the original: its outline in line and thin, filled in bold and solid, itself the soft part */
  const F = (d, o = {}) => [
    { ...o, line: (s, b) => b ? '' : at(d, s, b), body: d, solid: d },
    { ...o, style: 'line', fill: (s, b) => b ? at(d, s, b) : '' }
  ];
  /* a stroke of the original */
  const S = (d, w, o = {}) => ({ ...o, line: d, solid: d, width: w });

  /* aws */
  {
    const a = [arc(4.9, 10.6, 1.8, 0, 360), [[6.7, 8.5], [6.7, 12.4]], [[3.1, 7], [4.8, 6.3], [6.2, 6.8], [6.7, 8.5]]];
    /* the points of the w are cut off, so that sharp corners throw no spikes */
    const chamfer = (l, k) => l.flatMap((p, i) => !i || i === l.length - 1 ? [p] : [l[i - 1], l[i + 1]].map(q => { const t = k / Math.hypot(q[0] - p[0], q[1] - p[1]); return [n(p[0] + (q[0] - p[0]) * t), n(p[1] + (q[1] - p[1]) * t)]; }));
    const w = [chamfer([[9.1, 6.4], [10.6, 12.2], [12.3, 6.6], [14, 12.2], [15.5, 6.4]], .55)];
    const s = [[[21.2, 7], [19.6, 6.4], [18, 6.9], [17.9, 8.4], [19.3, 9.2], [20.9, 9.9], [21.2, 11.1], [20, 12.2], [18.6, 12.3], [17.3, 11.5]]];
    const heavy = [
      [arc(4.5, 10.6, 1.8, 0, 180, 12), arc(4.5, 10.6, 1.8, 180, 360, 12), [[2.7, 7], [4.4, 6.3], [5.8, 6.8], [6.3, 8.5], [6.3, 12.4]]],
      [[[9.4, 6.4], [10.8, 12], [12.3, 6.8], [13.8, 12], [15.2, 6.4]]],
      [s[0].map(([x, y]) => [n(18 + (x - 17.3) * .92), y])]
    ];
    const letter = (lines, i, x) => {
      const d = lines.map(l => P(l, 0, false)).join(''), at = { move: 'l' + i, pivot: [x, 9.5] };
      /* one band per segment: a band folding over itself would leave specks. Flat ends reach past a joint to close it. */
      const fat = q => union(heavy[i].flatMap(l => l.length > 9 ? [l] : l.slice(1).map((b, k) => {
        const a = l[k], e = q ? .45 / Math.hypot(b[0] - a[0], b[1] - a[1]) : 0;
        const past = (u, v, on) => on ? [u[0] + (u[0] - v[0]) * e, u[1] + (u[1] - v[1]) * e] : u;
        return [past(a, b, k > 0), past(b, a, k < l.length - 2)];
      })).map((l, j) => [band(l, 1.9 + j * .004, q)]));
      return [
        { ...at, style: 'line', line: (q, b) => b ? '' : d },
        { ...at, style: 'line', fill: (q, b) => b ? fat(q) : '' },
        { ...at, style: 'solid', solid: d, width: 1.7 }
      ];
    };
    const smile = P(cub([2.6, 14.6], [7, 18.6], [13.5, 18.8], [18.6, 16.2]), 0, false);
    const head = q => P([[18.4, 14.6], [21.3, 14.5], [20.6, 17.6]], R(q, .8), false);
    add('aws', 'The three letters hop in turn and the smile arrow grins wider', 'amazon, cloud, web services, hosting, server, infrastructure, smile', [
      { style: 'line', move: 'l0', pivot: [4.9, 9.5], body: C(4.9, 10.6, 1.8) },
      ...letter(a, 0, 4.9), ...letter(w, 1, 12.3), ...letter(s, 2, 19.3),
      S(smile, 1.8, { tone: 2, move: 'grin', pivot: [12, 16] }),
      S(head, 1.8, { tone: 2, move: 'grin', pivot: [12, 16] }),
      { style: 'line', move: 'grin', pivot: [12, 16], body: 'M18.4 14.6L21.3 14.5L20.6 17.6Z' }
    ], { l0: hop(0), l1: hop(90), l2: hop(180), grin: rest([300, {}, 'io'], [440, { sx: .9, sy: .9 }, 'io'], [640, { sx: 1.03, sy: 1.12 }, 'io'], [800, {}]) });
  }

  /* azure-blob */
  {
    const page = poly([[3.3, 2], [17.1, 2, .2], [20.7, 6, .2], [20.7, 22], [3.3, 22]], 1.5);
    const one = (x, y, move) => S(P([[x - 1.4, y - 1.3], [x + .3, y - 2.5], [x + .3, y + 2.5]], 0, false), 1.7, { tone: 2, move, pivot: [x, y] });
    const zero = (x, y, move) => S(s => box(x - 1.5, y - 2.5, x + 1.5, y + 2.5, s ? 0 : 1.5), 1.7, { tone: 2, move, pivot: [x, y] });
    const flip = t => rest([t + 1, {}, 'io'], [t + 150, { sx: .15 }, 'io'], [t + 300, { sx: 1.15 }, 'io'], [t + 390, {}]);
    const thin = (part, fat) => [
      { ...part, style: 'line', line: (s, b) => b ? '' : at(part.line, s, b) },
      { style: 'line', tone: part.tone, move: part.move, pivot: part.pivot, fill: (s, b) => b ? fat(s) : '' },
      { ...part, style: 'solid' }
    ];
    const fatOne = (x, y) => s => union([[band([[x - 1.4, y - 1.3], [x + .3, y - 2.5]], 1.7, s)], [band([[x + .3, y - 2.5], [x + .3, y + 2.5]], 1.704, s)]]);
    const fatZero = (x, y) => s => box(x - 2.35, y - 3.35, x + 2.35, y + 3.35, s ? 0 : 2) + box(x - .65, y - 1.65, x + .65, y + 1.65, s ? 0 : .6);
    add('azure-blob', 'The four binary digits on the page flip over one by one', 'microsoft, azure, blob storage, binary, object storage, cloud, data, file', [
      { ...S(page, 2), body: page },
      ...thin(S('M16.6 2.5V6.6H20.4', 1.4), poly([[17.1, 2], [20.7, 6], [20.7, 6.8], [17.1, 6.8]], .3)),
      ...thin(one(8.8, 8.3, 'd0'), fatOne(8.3, 8.3)), ...thin(zero(14.6, 8.3, 'd1'), fatZero(13.8, 8.3)),
      ...thin(zero(8.8, 16.4, 'd2'), fatZero(8.6, 16.4)), ...thin(one(14.6, 16.4, 'd3'), fatOne(14.6, 16.4))
    ], { d0: flip(0), d1: flip(140), d2: flip(280), d3: flip(420) });
  }

  /* bash: the cube, its right face filled, the prompt on that face */
  {
    const hex = poly([[12, 2], [20.8, 7.3], [20.8, 16.7], [12, 22], [3.2, 16.7], [3.2, 7.3]], 1.5);
    const face = poly([[12.2, 12.4], [20.8, 7.3], [20.8, 16.7], [12, 22], [12, 12.8]], .8);
    const dollar = glyph([[[17.3, 13.3], [15.6, 12.9], [14.2, 14.1], [14.6, 15.5], [16.6, 16.1], [17.1, 17.4], [15.8, 18.8], [13.9, 19]], [[16.2, 11.6], [14.8, 20]]], { w: 1.1, move: 'd', pivot: [15.7, 15.8] });
    const cur = glyph([[[17.9, 17.1], [19.3, 16.3]]], { w: 1.2, move: 'cur', pivot: [18.6, 16.7] });
    /* line, thin and bold: the dollar cut out of the filled face, set higher than in solid; the cursor is a part of the same path, so it steps by morphing */
    const big = [[[17.5, 12.4], [15.9, 12], [14.6, 13.1], [14.9, 14.5], [16.8, 15.1], [17.3, 16.3], [16.1, 17.5], [14.3, 17.7]], [[16.5, 10.3], [15.2, 19.4]]];
    const money = q => union(big.map((l, i) => [band(l, 1.15 + i * .004, q)]));
    const step = dx => q => union([[band([[18.4 + dx, 15.7], [19.1 + dx, 15.3]], 1.1, q)]]);
    const filled = dx => q => face(q) + money(q) + step(dx)(q);
    add('bash', 'The prompt is typed: a letter appears and the cursor steps along', 'shell, terminal, command line, console, unix, script, prompt, linux', [
      { line: hex, solid: hex, width: 1.3 },
      { style: 'line', body: face },
      { style: 'line', tone: 2, tones: ['normal', 'tritone'], move: 'bcur', fill: filled(0) },
      { style: 'line', tones: ['duotone'], move: 'd', pivot: [15.7, 15], fill: money },
      { style: 'line', tones: ['duotone'], move: 'cur', fill: step(0) },
      { style: 'solid', tone: 2, solid: face, cuts: cutsOf([dollar, cur]) },
    ], { d: pop(0, 1.15, 320), cur: rest([300, {}, 'out'], [380, { x: .8 }], [700, { x: .8 }, 'io'], [820, {}]),
      bcur: rest([300, {}, 'out'], [380, { m: filled(.4) }], [700, { m: filled(.4) }, 'io'], [820, { m: filled(0) }]) });
  }

  /* bootstrap */
  {
    const o = s => s ? 'M4.2 4H19.8V6.1C19.7 8.5 20.2 11.2 22 11.5V12.5C20.2 12.8 19.7 15.5 19.8 17.9V20H4.2V17.9C4.3 15.5 3.8 12.8 2 12.5V11.5C3.8 11.2 4.3 8.5 4.2 6.1Z'
      : 'M6.2 4H17.8C19 4 19.9 5 19.8 6.1C19.7 8.5 20.2 11.2 22 11.5V12.5C20.2 12.8 19.7 15.5 19.8 17.9C19.9 19 19 20 17.8 20H6.2C5 20 4.1 19 4.2 17.9C4.3 15.5 3.8 12.8 2 12.5V11.5C3.8 11.2 4.3 8.5 4.2 6.1C4.1 5 5 4 6.2 4Z';
    add('bootstrap', 'The two braces squeeze the B and let go', 'css framework, responsive, frontend, braces, ui kit, web, grid, twitter',
      badge(o, [glyph([[[9.9, 8], [9.9, 16]], [[9.9, 8], [13, 8], [14.3, 9], [14.3, 10.8], [13, 11.8], [9.9, 11.8]], [[13, 11.8], [14.8, 12.8], [14.9, 14.8], [13.3, 16], [9.9, 16]]], { w: 1.7, move: 'b', pivot: [12, 12] })], { move: 'sq' }),
      { sq: rest([200, { sx: .84 }, 'io'], [280, { sx: .84 }, 'io'], [520, { sx: 1.02 }, 'io'], [680, {}]),
        b: rest([200, { sx: .85, sy: 1.08 }, 'io'], [280, { sx: .85, sy: 1.08 }, 'io'], [540, { sx: 1.05, sy: .96 }, 'io'], [720, {}]) });
  }

  /* bun */
  {
    const dough = 'M12 2.8C13.5 2.8 15 3.8 17.5 5.2C20.3 6.9 22 9.5 22 12.4C22 17.4 17.5 21.2 12 21.2S2 17.4 2 12.4C2 9.5 3.7 6.9 6.5 5.2C9 3.8 10.5 2.8 12 2.8Z';
    const mouth = 'M10 14.6H14C14.6 14.6 14.3 15.6 13.8 16.2Q13 17.1 12 17.1T10.2 16.2C9.7 15.6 9.4 14.6 10 14.6Z';
    const fold = (d, pts) => ({ line: d, shape: tube(pts, 1.1), tone: 3 });
    add('bun', 'The bun squashes, puffs its cheeks and blinks', 'javascript runtime, dumpling, bao, package manager, node, bundler, face, fast',
      badge(dough, [
        fl(C(8.4, 11.8, 1.45), { move: 'eye', pivot: [12, 11.8] }),
        fl(C(15.6, 11.8, 1.45), { move: 'eye', pivot: [12, 11.8] }),
        fl(mouth, { tone: 3, move: 'mouth', pivot: [12, 14.6] }),
        fold('M11.1 4.8Q11.2 6.6 9.6 7.9', [[11.1, 4.8], [10.7, 6.6], [9.6, 7.9]]),
        fold('M13 4.7Q14 6.4 13 8.2', [[13, 4.7], [13.5, 6.4], [13, 8.2]]),
        fold('M14.8 4.9Q16.2 6 16 7.8', [[14.8, 4.9], [15.8, 6.2], [16, 7.8]])
      ], { move: 'puff', pivot: [12, 21] }),
      { puff: rest([160, { sx: 1.01, sy: .88 }, 'io'], [360, { sx: .96, sy: 1.05 }, 'io'], [520, { sx: 1.01, sy: .97 }, 'io'], [640, {}]),
        eye: rest([480, {}, 'io'], [560, { sy: .12 }, 'io'], [650, {}]), mouth: rest([140, { s: .7 }, 'io'], [380, { s: 1.3 }, 'io'], [600, {}]) });
  }

  /* c, c-plus-plus, c-sharp */
  {
    /* the C as its real outline: a thick open ring, its mouth `a` degrees to each side */
    const cee = (x, ro, ri, a = 30) => {
      const at = (r, up) => `${n(x + r * Math.cos(a * Math.PI / 180))} ${n(12 - up * r * Math.sin(a * Math.PI / 180))}`;
      return `M${at(ro, -1)}A${ro} ${ro} 0 1 1 ${at(ro, 1)}L${at(ri, 1)}A${ri} ${ri} 0 1 0 ${at(ri, -1)}Z`;
    };
    const jaw = f => rest([1, {}, 'io'], [220, { m: f(46) }, 'io'], [400, { m: f(46) }, 'in'], [520, { m: f(24) }, 'out'], [640, { m: f(30) }]);
    const c = a => cee(12, 5.9, 2.9, a);
    const thin = a => (s, b) => b ? '' : c(a), fat = a => (s, b) => b ? c(a) : '', cut = a => s => hexagon(s) + c(a);
    add('c', 'The C opens like a jaw inside the hexagon and closes', 'c language, programming language, compiler, systems, native, code, letter', [
      { style: 'line', line: hexagon, body: hexagon },
      { style: 'line', tone: 2, move: 'l', line: thin(30) },
      { style: 'line', tone: 2, move: 'f', fill: fat(30) },
      { style: 'solid', move: 'h', solid: cut(30) },
      { style: 'solid', tone: 2, tones: ['duotone', 'tritone'], move: 's', solid: c(30) }
    ], { l: jaw(thin), f: jaw(fat), h: jaw(cut), s: jaw(a => c(a)) });

    const ring = (x, ro, ri) => ({ line: cee(x, ro, ri), shape: () => cee(x, ro, ri), move: 'c', pivot: [x, 12] });
    const boldRing = (x, ro, ri) => () => cee(x, ro, ri);
    const stroke = (x, r) => { const k = r * Math.SQRT1_2; return `M${n(x + k)} ${n(12 + k)}A${r} ${r} 0 1 1 ${n(x + k)} ${n(12 - k)}`; };
    /* puts another line, about its own pivot, in place of the one at parts[i] */
    const relined = (parts, list) => parts.map((p, i) => list[i] ? { ...p, pivot: [list[i][1], 12], line: (s, b) => b ? '' : at(list[i][0], s, b) } : p);
    const cross = x => s => { const h = arm(s, 1.1); return `M${n(x - h)} 12H${n(x + h)}M${x} ${n(12 - h)}V${n(12 + h)}`; };
    const arm = (s, a) => s ? 1.6 : a;
    const plus = (x, i) => glyph(s => { const h = arm(s, 1.15); return [[[x - h, 12], [x + h, 12]], [[x, 12 - h], [x, 12 + h]]]; }, { w: 1.2, move: 'p' + i, pivot: [x, 12] });
    const boldPlus = x => { const a = 1.55, h = .65, y = 12; return flat([[x - h, y - a], [x + h, y - a], [x + h, y - h], [x + a, y - h], [x + a, y + h], [x + h, y + h], [x + h, y + a], [x - h, y + a], [x - h, y + h], [x - a, y + h], [x - a, y - h], [x - h, y - h]], .2); };
    add('c-plus-plus', 'The two plus signs count in one after the other beside the C', 'cpp, programming language, compiler, native, systems, code, plus',
      relined(bolden(badge(hexagon, [ring(8.9, 4.7, 2.3), plus(14.3, 0), plus(18.3, 1)]), 2, [boldRing(9, 4.9, 2.2), boldPlus(14.5), boldPlus(18.3)]),
        { 2: [stroke(8.2, 3.2), 8.2], 4: [cross(13.6), 13.6], 6: [cross(18.1), 18.1] }),
      { c: pop(0, 1.05), p0: rest([150, {}, 'io'], [300, { s: 1.35, r: 90 }, 'io'], [420, { r: 90 }]), p1: rest([420, {}, 'io'], [570, { s: 1.35, r: 90 }, 'io'], [690, { r: 90 }]) });
    const bar = (pts, move) => glyph([pts], { w: 1.2, move, pivot: [17, 12] });
    add('c-sharp', 'The four strokes of the sharp are struck one after another', 'csharp, dotnet, programming language, microsoft, code, hash, sharp',
      relined(bolden(badge(hexagon, [ring(9.8, 5.3, 2.5), bar([[16.3, 9], [15.7, 15]], 'v0'), bar([[18.9, 9], [18.3, 15]], 'v1'), bar([[14.6, 10.8], [20, 10.8]], 'h0'), bar([[14.4, 13.2], [19.8, 13.2]], 'h1')]), 2,
        [boldRing(9.8, 5.5, 2.4), flat([[15.6, 8.8], [17, 8.8], [16.4, 15.2], [15, 15.2]], .2), flat([[18.4, 8.8], [19.8, 8.8], [19.2, 15.2], [17.8, 15.2]], .2), bBox(14.4, 10, 20.2, 11.5), bBox(14.2, 12.6, 20, 14.1)]),
        { 2: [stroke(8.6, 3.7), 8.6] }),
      { c: pop(700, 1.05, 200), v0: hop(0, -1.3, 300), v1: hop(130, -1.3, 300), h0: spring({ x: -1 }, { x: .3 }, 300, 300), h1: spring({ x: -1 }, { x: .3 }, 430, 300) });
  }

  /* clion: the dark square with CL, the jagged splash behind it */
  {
    const splash = poly([[9.6, 2], [14.2, 4.5], [19, 2.8], [21.6, 8], [19.25, 12], [19.25, 13.6], [22, 14.9], [18.8, 22], [13.9, 20.9], [11, 19.1], [8.5, 21.4], [2, 16.7], [3.8, 5.7]], .5);
    const ring = s => splash(s) + rect(5, 5, 19, 18.75, 1)(s);
    const tile = rect(6, 6, 18, 17.75, .75);
    const list = [
      glyph([arc(9.9, 10.1, 1.9, 135, 405).reverse()], { w: 1.4, move: 'a', pivot: [9.9, 10] }),
      glyph([[[13.5, 8], [13.5, 12], [16, 12]]], { w: 1.4, move: 'b', pivot: [14.75, 12] }),
      glyph([[[8.5, 15.4], [11.5, 15.4]]], { w: 1.4, move: 'bar', pivot: [8.5, 15.4] })
    ];
    const bold = [
      () => 'M' + [...arc(10.2, 10.1, 2.8, 135, 405), ...arc(10.2, 10.1, 1.3, 405, 135)].map(p => p.join(' ')).join('L') + 'Z',
      flat([[12.8, 7.6], [14.4, 7.6], [14.4, 11.2], [16.2, 11.2], [16.2, 12.8], [12.8, 12.8]], .3),
      bBox(8, 14.6, 11.8, 16.2)
    ];
    add('clion', 'The splash behind springs out and closes in while CL types', 'jetbrains, ide, c, cpp, editor, developer, cmake', [
      { style: 'line', tone: 3, move: 'back', line: (s, b) => b ? '' : splash(s), body: splash },
      { style: 'line', tone: 3, move: 'back', fill: (s, b) => b ? ring(s) : '' },
      { style: 'line', line: (s, b) => b ? '' : tile(s) },
      { style: 'solid', tone: 3, move: 'back', solid: ring },
      { style: 'solid', solid: tile, cuts: cutsOf(list) },
      ...bolden(list.map(lineOf), 0, bold)
    ], { back: rest([200, { s: 1.02 }, 'io'], [300, { s: 1.02 }, 'in'], [460, { s: .98 }, 'io'], [580, {}]), a: pop(380, 1.15), b: pop(520, 1.15),
      bar: rest([640, {}, 'io'], [740, { x: 4 }], [800, { x: 4 }, 'io'], [880, {}]) });
  }

  /* cloudinary: the open cloud line and three arrows, each lower than the one before */
  {
    const cloud = 'M5 17.8C3.5 17.1 2.6 15.6 2.6 13.9C2.6 11.6 4.3 9.9 6.5 9.7C7.4 7.2 9.5 5.8 12 5.8C15.1 5.8 17.6 7.9 18 10.8C20 10.9 21.4 12.4 21.4 14.3C21.4 15.8 20.5 17.1 19 17.7';
    const arrow = (x, y) => poly([[x, y], [x + 1.75, y + 2], [x + .65, y + 2], [x + .65, 18.6], [x - .65, 18.6], [x - .65, y + 2], [x - 1.75, y + 2]], .3);
    const arrows = [[7.6, 11, 'a'], [12, 12.2, 'b'], [16.4, 13.4, 'c']].map(([x, y, m]) => ({ tone: 2, move: m, pivot: [x, 18], fill: arrow(x, y) }));
    add('cloudinary', 'The three arrows rise into the cloud in turn', 'media, image hosting, video, cdn, upload, optimisation, cloud',
      [{ ...S(cloud, 1.6), body: cloud + 'Z' }, ...arrows],
      { a: hop(0, -1.6, 450), b: hop(160, -1.8, 450), c: hop(320, -2, 450) });
  }

  /* cpanel: the two thick letters, no tile */
  {
    const c = s => s ? 'M7 8.6H10.6L10 11.9H7.1C5.9 11.9 5.1 13 5.1 13.9C5.1 14.7 5.8 15.4 7 15.4H8.7L7.8 18.7H6.9C4.2 18.7 2 16.5 2 13.65C2 10.8 4.2 8.6 7 8.6Z'
      : 'M7 8.6H9.9Q10.7 8.6 10.5 9.4L10.1 10.8Q9.8 11.9 8.7 11.9H7.1C5.9 11.9 5.1 13 5.1 13.9C5.1 14.7 5.8 15.4 7 15.4H7.9Q8.7 15.4 8.5 16.2L8 18Q7.8 18.7 7 18.7H6.9C4.2 18.7 2 16.5 2 13.65C2 10.8 4.2 8.6 7 8.6Z';
    const p = s => s ? 'M9.2 18.7L12.8 5.3H17.1C19.9 5.3 22 7.6 22 10.3C22 13.1 19.8 15.4 17.1 15.4H14.1L15 12.1H17C18 12.1 18.7 11.3 18.7 10.3C18.7 9.4 18 8.6 17 8.6H15.3L12.6 18.7Z'
      : 'M9.2 18.7L12.5 6.3Q12.8 5.3 13.8 5.3H17.1C19.9 5.3 22 7.6 22 10.3C22 13.1 19.8 15.4 17.1 15.4H14.1L14.7 13.2Q15 12.1 16 12.1H17C18 12.1 18.7 11.3 18.7 10.3C18.7 9.4 18 8.6 17 8.6H15.3L12.9 17.7Q12.6 18.7 11.6 18.7Z';
    add('cpanel', 'The c rolls up to the P and the P drops into place', 'hosting, control panel, server, web host, whm, linux, admin', [
      ...F(c, { move: 'c', pivot: [6.3, 13.6] }), ...F(p, { tone: 2, move: 'p', pivot: [15, 13] })
    ], { c: rest([180, { x: -.6, r: -22 }, 'io'], [460, { x: .2, r: 10 }, 'io'], [600, {}]),
      p: rest([360, {}, 'io'], [480, { y: -2 }, 'in'], [620, { y: 1 }, 'out'], [760, {}]) });
  }

  /* css3 */
  {
    const three = glyph([[[7, 6.8], [16.3, 6.8], [15.45, 15.9], [12, 17], [8.45, 15.9], [8.3, 14.2]], [[8, 11.2], [15.9, 11.2]]], { w: 1.8, move: 'three', pivot: [12, 12] });
    add('css3', 'The 3 lifts off the shield and is stamped back onto it', 'stylesheet, web, style, frontend, html, shield, design', [
      ...bolden(badge(poly([[3.2, 2], [20.8, 2], [19.2, 20], [12, 22], [4.8, 20]], 1), [three], { move: 'give', pivot: [12, 22] }), 2, [s => P([[6.2, 5.6], [17.6, 5.6], [16.5, 16.7], [12, 18.2], [7.4, 16.8], [7.2, 13.8], [9.4, 13.8], [9.55, 15.2], [12, 16], [14.4, 15.2], [14.65, 12.4], [7.1, 12.4], [6.9, 10.1], [14.85, 10.1], [15.05, 7.9], [6.4, 7.9]], s ? 0 : .3)])
    ], { three: rest([220, { s: 1.12, y: -.8 }, 'in'], [380, { s: .85 }, 'out'], [520, { s: 1.05 }, 'io'], [660, {}]),
      give: rest([370, {}, 'out'], [460, { sx: 1.03, sy: .95 }, 'io'], [720, {}]) });
  }

  /* css, dotenv, dotnet: letters low on a tile */
  const cee = (x, w, y, Y) => [[x + w, y + .8], [x + w * .6, y], [x + w * .25, y], [x, y + 1.5], [x, Y - 1.5], [x + w * .25, Y], [x + w * .6, Y], [x + w, Y - .8]];
  const ess = (x, w, y, Y) => { const m = (y + Y) / 2; return [[x + w, y + .7], [x + w * .65, y], [x + w * .25, y], [x, y + 1.2], [x, m - 1], [x + w * .25, m], [x + w * .75, m], [x + w, m + 1], [x + w, Y - 1.2], [x + w * .75, Y], [x + w * .35, Y], [x, Y - .7]]; };
  const letter = (lines, i, x, y) => glyph(lines, { w: 1.45, move: 'l' + i, pivot: [x, y] });
  add('css', 'The three letters hop up on the foot of the tile in turn', 'stylesheet, web, style, frontend, cascading, design, html',
    bolden(badge(poly([[2, 2, .01], [22, 2], [22, 22], [2, 22]], 3.2), [[cee, 7.8, 2.75], [ess, 12.6, 2.55], [ess, 17.1, 2.55]].map(([f, x, w], i) => letter([f(x, w, 13.65, 19.65)], i, x + w / 2, 19.9))), 2,
      [bC(7.05, 12.9, 11.25, 20.4), bS(11.85, 12.9, 15.9, 20.4), bS(16.4, 12.9, 20.4, 20.4)]),
    { l0: hop(0, -3, 450), l1: hop(150, -3, 450), l2: hop(300, -3, 450) });

  const ee = (x, w, y, Y) => [[[x + w, y], [x, y], [x, Y], [x + w, Y]], [[x, (y + Y) / 2], [x + w * .85, (y + Y) / 2]]];
  const en = (x, w, y, Y) => [[[x, y], [x + w, Y]], [[x, Y], [x, y]], [[x + w, Y], [x + w, y]]];
  /* bold letters are filled and a little taller */
  const word = (name, does, keys, y, Y, list, dot, bold) => {
    const spot = C(dot, Y - .2, 1);
    add(name, does, keys, bolden(badge(rect(2, 2, 22, 22, 1), [{ fill: spot, shape: spot, move: 'dot', pivot: [dot, Y] },
      ...list.map(([make, x, wide], i) => letter(make(x, wide, y, Y), i, x + wide / 2, Y))]), 2, [() => C(4.9, Y + .2, 1.1), ...bold]), {
      dot: rest([150, { y: -7 }, 'in'], [280, { sx: 1.35, sy: .7 }, 'out'], [400, {}]),
      l0: pop(330, 1.12), l1: pop(440, 1.12), l2: pop(550, 1.12)
    });
  };
  const vee = (x, w, y, Y) => [[[x, y], [x + w / 2, Y]], [[x + w / 2, Y], [x + w, y]]];
  const tee = (x, w, y, Y) => [[[x, y], [x + w, y]], [[x + w / 2, y], [x + w / 2, Y]]];
  const T2 = 1.45;
  const sN = (x, y, X, Y) => flat([[x, y], [x + T2, y], [X - T2, Y - 2.6], [X - T2, y], [X, y], [X, Y], [X - T2, Y], [x + T2, y + 2.6], [x + T2, Y], [x, Y]], .2);
  const sV = (x, y, X, Y) => { const c = (x + X) / 2; return flat([[x, y], [x + 1.6, y], [c, Y - 2.4], [X - 1.6, y], [X, y], [c + .9, Y], [c - .9, Y]], .2); };
  word('dotenv', 'The dot drops onto the foot of the tile and ENV types after it', 'environment variables, config, secrets, settings, env file, node, keys',
    14, 19, [[ee, 8, 2.6], [en, 12.4, 2.8], [vee, 16.6, 3.4]], 5.2,
    [bE(6.6, 12, 10.2, 19.8), sN(11, 12, 15.2, 19.8), sV(15.7, 12, 20.4, 19.8)]);
  word('dotnet', 'The dot drops in and the three letters type after it', 'net, microsoft, csharp, framework, runtime, platform, clr',
    9.5, 15, [[en, 7.7, 2.9], [ee, 12.7, 2.2], [tee, 16.2, 3.4]], 5,
    [sN(6.6, 8, 11, 16.2), bE(11.8, 8, 15, 16.2), bT(15.7, 8, 20.4, 16.2)]);

  /* database */
  {
    const ell = (y, ry) => `M4 ${y}a8 ${ry} 0 1 0 16 0a8 ${ry} 0 1 0 -16 0Z`;
    const arcDown = y => `M4 ${y}C4 ${y + 3.67} 20 ${y + 3.67} 20 ${y}`;
    const sides = y => `M4 ${y}L4 19M20 ${y}L20 19`;
    const slice = (a, b) => `M4 ${a}C4 ${a + 3.67} 20 ${a + 3.67} 20 ${a}L20 ${b}C20 ${b + 3.67} 4 ${b + 3.67} 4 ${b}Z`;
    const press = (v, t) => rest([t + 1, {}, 'io'], [t + 180, v, 'io'], [t + 340, { y: -v.y * .2 }, 'io'], [t + 460, {}]);
    add('database', 'The three disks press down one after another and spring back', 'sql, storage, data, server, records, table, cylinder, query', [
      plate(`M4 5.5C4 1.5 20 1.5 20 5.5V19C20 23 4 23 4 19Z`),
      { style: 'line', tone: 1, move: 't', line: ell(5, 2.75) },
      { style: 'line', move: 'sides', line: sides(5) },
      { style: 'line', tone: 2, move: 'm', line: arcDown(12) },
      { style: 'line', move: 'b', line: arcDown(19) },
      { style: 'solid', move: 't', solid: ell(5, 2.75) },
      { style: 'solid', tone: 2, move: 'm', solid: slice(6.6, 11.25) },
      { style: 'solid', tone: 3, move: 'b', solid: slice(13, 18) }
    ], {
      t: press({ y: 2 }, 0), m: press({ y: 1.1 }, 130), b: press({ y: .3 }, 260),
      sides: rest([1, {}, 'io'], [180, { m: sides(7) }, 'io'], [340, { m: sides(4.3) }, 'io'], [460, { m: sides(5) }])
    });
  }

  /* eslint: a flat-topped hexagon ring round a small pointed hexagon */
  {
    const hex = (r, a0) => [0, 1, 2, 3, 4, 5].map(i => { const a = (a0 + i * 60) * Math.PI / 180; return [n(12 + r * Math.sin(a)), n(12 - r * Math.cos(a))]; });
    const out = poly(hex(10, 90), 1.2), hole = poly(hex(6.85, 0), .5), core = poly(hex(4.4, 0), .5);
    const ring = s => out(s) + hole(s);
    add('eslint', 'The outer hexagon turns a notch round the still inner one, like a nut', 'linter, lint, javascript, code quality, static analysis, hexagon, rules', [
      { style: 'line', move: 'nut', line: (s, b) => b ? '' : ring(s), body: ring },
      { style: 'line', move: 'nut', fill: (s, b) => b ? ring(s) : '' },
      { tone: 2, style: 'line', line: core },
      { style: 'solid', move: 'nut', solid: ring },
      { style: 'solid', tone: 2, solid: core }
    ], { nut: [[0, {}, 'io'], [200, { r: -12 }, 'io'], [560, { r: 66 }, 'io'], [720, { r: 60 }], [899, { r: 60 }], [900, {}]] });
  }

  /* express: the thin e and x, no tile */
  {
    const e = 'M2.6 11.3H11.2C11.2 8.8 9.4 7.2 7 7.2C4.3 7.2 2.6 9.3 2.6 12C2.6 14.8 4.4 16.8 7 16.8C8.9 16.8 10.4 15.8 11 14.2';
    const slash = (a, b, move) => S(P([a, b], 0, false), 1.5, { tone: 2, move, pivot: [17.5, 12.1] });
    add('express', 'The two strokes of the x turn over in turn after the e', 'node, web framework, server, backend, api, javascript, middleware, routing', [
      S(e, 1.5, { move: 'e', pivot: [7, 16.5] }),
      { style: 'line', move: 'e', pivot: [7, 16.5], body: 'M2.6 11.3H11.2C11.2 8.8 9.4 7.2 7 7.2C4.3 7.2 2.6 9.3 2.6 11.3Z' },
      slash([13.8, 7.5], [21.2, 16.7], 'x0'), slash([21.2, 7.5], [13.8, 16.7], 'x1')
    ], { e: hop(0), x0: rest([220, {}, 'io'], [300, { s: .7 }, 'io'], [420, { r: 185, s: .7 }, 'io'], [520, { r: 180 }], [899, { r: 180 }]), x1: rest([420, {}, 'io'], [500, { s: .7 }, 'io'], [620, { r: -185, s: .7 }, 'io'], [720, { r: -180 }], [899, { r: -180 }]) });
  }

  /* ffmpeg: the zigzag band, outlined; two tones split across the top bar */
  {
    const g = ([x, y]) => [n(2 + (x - 6) * .5556), n(2 + (y - 6) * .5556)];
    const A = [[33.5, 11], [29.6, 11], [10.3, 30.3], [6, 30.3], [6, 16.4], [11.4, 11], [6, 11], [6, 6], [19.8, 6], [19.8, 9.7], [11, 18.5], [11, 22.4], [27.4, 6], [33.5, 6]].map(g);
    const B = [[33.5, 6], [42, 6], [42, 9.5], [14.5, 37], [18.4, 37], [38.4, 17], [42, 17], [42, 31.5], [36.5, 37], [42, 37], [42, 42], [28.4, 42], [28.4, 38.1], [37, 29.5], [37, 25.6], [20.6, 42], [6, 42], [6, 38.5], [33.5, 11]].map(g);
    /* bold duo leaves the second half to its soft body */
    const half = (mid, pts, tone) => {
      const open = P(mid, 1, false);
      return [
        { style: 'line', tone, line: (s, b) => b && tone > 1 ? '' : open, body: poly(pts, .7) },
        { style: 'line', tone, tones: ['normal', 'tritone'], line: (s, b) => b && tone > 1 ? open : '' },
        { style: 'solid', tone, solid: poly(pts, .7) }
      ];
    };
    const pts = [[3.4, 3.4], [8.4, 3.4], [3.4, 8.4], [3.4, 14.5], [14.5, 3.4], [20.6, 3.4], [3.4, 20.6], [9.5, 20.6], [20.6, 9.5], [20.6, 15.5], [15.6, 20.6], [20.6, 20.6]];
    const len = pts.map((p, i) => i ? Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0), all = len.reduce((a, b) => a + b);
    let walked = 0;
    const path = pts.map((p, i) => { walked += len[i]; return [n(60 + 760 * walked / all), { x: n(p[0] - 3.4), y: n(p[1] - 3.4) }]; });
    add('ffmpeg', 'A scan runs along the zigzag from corner to corner', 'video, audio, converter, codec, encoder, transcode, media, streaming', [
      ...half(pts.slice(0, 6), A, 1), ...half(pts.slice(5), B, 2),
      { extra: true, tone: 2, move: 'scan', fill: C(3.4, 3.4, 2.2) }
    ], { scan: travel(900, ...path) });
  }

  /* firebase: the flame with its left lobe, and the leaf inside */
  {
    const out = s => s ? 'M12.4 3L8.9 6.7L8.2 10.1L5.05 10.1C4.4 11.2 4 12.5 4 13.9C4 18 7.6 22 12 22C16.4 22 20 18.6 20 14.3C20 12.4 19.2 10.9 18.2 9.6Z'
      : 'M12.4 2C10.8 3.3 9.6 4.8 8.9 6.7C8.5 7.8 8.2 8.9 8.2 10.1C7.2 9.9 6 9.9 5.05 10.1C4.4 11.2 4 12.5 4 13.9C4 18 7.6 22 12 22C16.4 22 20 18.6 20 14.3C20 12.4 19.2 10.9 18.2 9.6C16.3 7.1 14.4 4.6 12.4 2Z';
    const leaf = 'M8.2 10.1C11.2 10.9 13.1 13.4 12.95 16.2C12.9 17.4 12.5 18.4 11.8 19.3C9.3 17 8 13.8 8.2 10.1Z';
    add('firebase', 'The front flame licks up before the back one follows', 'google, backend, flame, database, hosting, auth, baas, serverless',
      badge(out, [fl(leaf, { move: 'front', pivot: [11.8, 19.3] })], { move: 'back', pivot: [12, 22] }),
      { front: rest([220, { sy: 1.25, sx: .9 }, 'io'], [400, { sy: .85, sx: 1.08 }, 'io'], [560, { sy: 1.1 }, 'io'], [700, {}]),
        back: rest([200, {}, 'io'], [380, { sx: .95 }, 'io'], [560, { sy: .96, sx: 1.03 }, 'io'], [720, {}]) });
  }

  /* firestore: two chevron rows and the half tail under the right side */
  {
    const row = y => poly([[3, y + 4], [12, y], [21, y + 4], [21, y + 8], [12, y + 4], [3, y + 8]], .4);
    const tail = poly([[12, 18], [15.4, 16.6], [19.7, 18.4], [12, 21.4]], .4);
    const press = (t, down = 1.1) => rest([t + 1, {}, 'io'], [t + 170, { y: -.2 }, 'io'], [t + 340, { y: down }, 'io'], [t + 480, {}]);
    const fat = y => poly([[3, y + 4], [12, y], [21, y + 4], [21, y + 8.8], [12, y + 4.8], [3, y + 8.8]], .4);
    /* bold duo leaves the tail to its soft body */
    const part = (d, heavy, tone, move, tones) => [
      { style: 'line', line: (s, b) => b ? '' : d(s), body: d, tone, move },
      { style: 'line', tones, fill: (s, b) => b ? heavy(s) : '', tone, move },
      { style: 'solid', solid: d, tone, move }
    ];
    add('firestore', 'The two folded rows slide down and the last one tucks under', 'google, firebase, database, nosql, documents, collections, cloud, realtime', [
      ...part(row(2.3), fat(2.3), 1, 'a'), ...part(row(9.3), fat(9.3), 2, 'b'), ...part(tail, tail, 3, 'c', ['normal', 'tritone'])
    ], { a: press(0), b: press(130), c: press(260, 0) });
  }

  /* git */
  {
    /* every part is a glyph, so that where they overlap the cut stays one hole */
    const node = (x, y, move, pivot = [x, y]) => ({ fill: C(x, y, 1.7), pg: () => [[arc(x, y, 1.7, 0, 360).slice(0, -1)]], move, pivot });
    const bar = (p, q, o = {}) => glyph([[p, q]], { w: 1.45, ...o });
    add('git', 'The branch grows out from its node and springs back into place', 'version control, commit, branch, repository, merge, source code, vcs',
      badge(s => P([[12, 2], [22, 12], [12, 22], [2, 12]], s ? .5 : 1.75), [
        bar([9.5, 5.6], [11.9, 8]), bar([12, 8], [12, 16.2]),
        node(12, 8.1, 'n0'), node(12, 16.3, 'n1'),
        bar([12.2, 8.3], [15.8, 12], { move: 'br', pivot: [12, 8.1] }), node(16, 12.2, 'br', [12, 8.1])
      ]),
      { n0: pop(0, 1.3), br: rest([180, { s: .7 }, 'io'], [460, { s: 1.15 }, 'io'], [620, { s: .95 }, 'io'], [740, {}]), n1: pop(560, 1.3) });
  }

  /* github: the round mark with the cat left open in it, tail and all */
  {
    const cat = (t, e) => `C9.4 21.65 9.5 21.3 9.5 21V19.2C7 19.7 6.4 18.3 6.2 17.9C5.9 17 5.4 16.6 ${n(5.1)} ${n(16.4 + t)}C4.6 ${n(16 + t)} 5 ${n(15.7 + t)} 5.4 ${n(15.8 + t)}C6.1 ${n(15.9 + t)} 6.5 16.5 6.8 17C7.5 18.4 8.9 18 9.6 17.7C9.7 17.1 9.9 16.7 10.2 16.4C8 16.15 5.6 15.3 5.6 11.5C5.6 10.4 6 9.5 6.7 8.8C6.6 8.5 6.2 7.5 ${n(6.8 + e)} ${n(6.1 + e)}C${n(6.8 + e)} ${n(6.1 + e)} 7.6 5.9 9.5 7.2C11.1 6.75 12.9 6.75 14.5 7.2C16.4 5.9 ${n(17.2 - e)} ${n(6.1 + e)} ${n(17.2 - e)} ${n(6.1 + e)}C17.8 7.5 17.4 8.5 17.3 8.8C18 9.5 18.4 10.4 18.4 11.5C18.4 15.3 16 16.15 13.8 16.4C14.2 16.75 14.5 17.35 14.5 18.3V21C14.5 21.3 14.6 21.65 15.2 21.5`;
    const mark = (t = 0, e = 0) => `M12 2C6.5 2 2 6.5 2 12C2 16.4 4.9 20.2 8.8 21.5${cat(t, e)}C19.1 20.2 22 16.4 22 12C22 6.5 17.5 2 12 2Z`;
    const hole = (t = 0, e = 0) => `M8.8 21.5${cat(t, e)}Z`;
    const steps = f => rest([1, {}, 'io'], [140, { m: f(0, 1.1) }, 'io'], [260, { m: f(0, 0) }, 'io'], [400, { m: f(-1.6, .8) }, 'io'], [540, { m: f(.8, 0) }, 'io'], [680, { m: f(-1, 0) }, 'io'], [820, { m: f(0, 0) }]);
    /* one stroke for the tail: outlined, its two edges run into a blob */
    const open = (t, e) => mark(t, e).replace(/V19\.2C.*?C9\.7 17\.1/, 'V17.7C9.7 17.1') + `M9.5 19.2C6.6 19.8 6.8 ${n(16.4 + t / 2)} 4.9 ${n(16 + t)}`;
    const thin = (t, e) => (s, b) => b ? '' : open(t, e), fat = (t, e) => (s, b) => b ? mark(t, e) : '';
    add('github', "The cat's tail flicks and its ears twitch", 'git, repository, octocat, code hosting, open source, version control, developer', [
      { style: 'line', move: 'thin', line: thin(0, 0) },
      { style: 'line', move: 'all', body: mark() },
      { style: 'line', move: 'fat', fill: fat(0, 0) },
      { style: 'line', move: 'hole', body: hole() },
      { style: 'solid', move: 'all', solid: mark() },
      { style: 'solid', tone: 2, tones: ['duotone', 'tritone'], move: 'hole', solid: hole() }
    ], { thin: steps(thin), fat: steps(fat), all: steps((t, e) => mark(t, e)), hole: steps((t, e) => hole(t, e)) });
  }

  /* google-cloud */
  {
    /* the four pieces of the owner's file: red arc, blue side, green and yellow foot */
    const top = 'M3.85 10L4.4 9.66C4.71 8.5 5.3 7.38 6.1 6.49C8.95 3.25 13.99 2.92 17.16 5.8';
    /* side and foot share the second tone and run past each other, so their join shows neither a dot nor a seam */
    const side = 'M16.7 5.45L17.16 5.8A7.83 7.83 0 0 1 19.52 9.61A5.65 5.65 0 0 1 22 14.33C21.98 17.45 19.43 19.94 16.31 19.91H11.4';
    const foot = 'M11.96 19.91H7.61C6.38 19.92 5.19 19.5 4.2 18.76A5.65 5.65 0 0 1 2 14.32C2 11.7 3.1 10.3 4.4 9.66';
    const rim = 'M3.85 10L4.4 9.66C4.71 8.5 5.3 7.38 6.1 6.49C8.95 3.25 13.99 2.92 17.16 5.8A7.83 7.83 0 0 1 19.52 9.61A5.65 5.65 0 0 1 22 14.33C21.98 17.45 19.43 19.94 16.31 19.91H7.61C6.38 19.92 5.19 19.5 4.2 18.76A5.65 5.65 0 0 1 2 14.32C2 11.7 3.1 10.3 4.4 9.66Z';
    /* h narrows the hole, which makes bold the ring of solid, a little heavier */
    const curve = h => `C10.31 ${n(7.03 + h)} 12.93 ${n(6.8 + h)} ${n(14.72 - h * .7)} ${n(8.24 + h * .7)}`;
    const right = h => `A4.34 4.34 0 0 1 ${n(16.31 - h)} 11.68V${n(12.12 + h)}C${n(17.51 - h / 2)} ${n(12.12 + h)} ${n(18.48 - h)} ${n(13.09 + h / 2)} ${n(18.48 - h)} 14.29C${n(18.48 - h)} ${n(15.49 - h / 2)} ${n(17.51 - h / 2)} ${n(16.44 - h)} 16.31 ${n(16.44 - h)}`;
    const lobe = 'C5.63 15.75 5.15 14.46 5.64 13.37C6.13 12.28 7.42 11.79 8.51 12.28A2.17 2.17 0 0 1 9.6 13.37L12.12 10.85';
    const inner = h => `M8.77 ${n(8.73 + h)}${curve(h)}${right(h)}H7.61A2.13 2.13 0 0 1 6.72 ${n(16.24 - h)}${lobe}A5.64 5.64 0 0 0 8.77 ${n(8.73 + h)}Z`;
    const A = h => `${top}L${n(14.72 - h * .7)} ${n(8.24 + h * .7)}C12.93 ${n(6.8 + h)} 10.31 ${n(7.03 + h)} 8.77 ${n(8.73 + h)}L8.5 9L5.02 9.57Z`;
    const B = h => `M19.52 9.61A7.83 7.83 0 0 0 17.16 5.8L${n(14.72 - h * .7)} ${n(8.24 + h * .7)}${right(h)}H11.96L11.53 16.9V19.51L11.96 19.91H16.31C19.43 19.94 21.98 17.45 22 14.33A5.65 5.65 0 0 0 19.52 9.61Z`;
    const Cc = h => `M7.61 19.91H11.96L11.53 19.51V16.9L11.96 ${n(16.44 - h)}H7.61A2.13 2.13 0 0 1 6.72 ${n(16.24 - h)}${lobe}A5.64 5.64 0 0 0 8.77 ${n(8.73 + h)}L8.5 9L5.02 9.57L4.4 9.66C3.1 10.3 2 11.7 2 14.32A5.65 5.65 0 0 0 4.2 18.76C5.19 19.5 6.38 19.92 7.61 19.91Z`;
    /* opaque patches over the joins of neighbours that share a tone, inside the ring: the foot and the upper left */
    const join = h => `M11.3 ${n(16.44 - h)}H12.1V19.91H11.3Z`;
    const corner = h => `M4.6 9.35L5.02 9.3L8.5 8.7L8.77 ${n(8.73 + h)}L8.5 9.25L5.02 9.85L4.45 9.9Z`;
    const lift = (v, t) => rest([t + 1, {}, 'io'], [t + 170, v, 'io'], [t + 330, { x: -v.x * .25, y: -v.y * .25 }, 'io'], [t + 430, {}]);
    const thin = g => (s, b) => b ? '' : g;
    const heavy = g => (s, b) => b ? g : '';
    add('google-cloud', 'The three arcs of the cloud push out in turn and link up again', 'gcp, google, cloud platform, hosting, compute, infrastructure, server', [
      { style: 'line', body: (s, b) => rim + inner(b ? .35 : 0) },
      { style: 'line', tone: 2, move: 'b', line: thin(side) },
      { style: 'line', tone: 2, move: 'c', line: thin(foot) },
      { style: 'line', move: 'a', line: thin(top) },
      { style: 'line', tone: 3, line: thin(inner(0)) },
      { style: 'line', move: 'a', fill: heavy(A(.35)) },
      { style: 'line', tone: 2, move: 'b', fill: heavy(B(.35)) },
      { style: 'line', tone: 3, move: 'c', fill: heavy(Cc(.35)) },
      /* slivers over the joins, so that sharp bold in one ink has no hairline */
      { style: 'line', tones: ['normal', 'duotone'], move: 'a', fill: heavy('M17.05 5.69L17.27 5.91L14.6 8.6L14.38 8.38Z') },
      { style: 'line', tones: ['normal', 'duotone'], move: 'b', fill: heavy(join(.35)) },
      { style: 'line', tones: ['normal', 'duotone'], move: 'a', fill: heavy(corner(.35)) },
      { style: 'solid', tones: ['normal'], move: 'a', solid: 'M17.05 5.69L17.27 5.91L14.82 8.34L14.6 8.12Z' },
      { style: 'solid', tones: ['normal', 'duotone'], tone: 2, move: 'b', solid: join(0) },
      { style: 'solid', tones: ['normal'], move: 'a', solid: corner(0) },
      { style: 'solid', move: 'a', solid: A(0) },
      { style: 'solid', tone: 2, move: 'b', solid: B(0) },
      { style: 'solid', tone: 3, move: 'c', solid: Cc(0) }
    ], { a: lift({ x: 0, y: -1.5 }, 0), b: lift({ x: .2, y: 1 }, 190), c: lift({ x: -.2, y: 1 }, 380) });
  }

  /* happy-dom */
  {
    /* x and y move the tip of the thumb, half as much next to it */
    const hand = (x, y) => s => {
      const p = (a, b, k = 1) => `${n(a + x * k)} ${n(b + y * k)}`;
      return `M${p(19.43, 5.65)}C${p(20.27, 5.59)} ${p(20.5, 6.12)} ${p(20.56, 6.83)}C${p(20.6, 7.3)} ${p(20.66, 7.29)} ${p(20.43, 7.74)}C${p(20.13, 8.3, .5)} ${p(19.81, 8.82, .25)} 19.47 9.36C19.73 9.66 20.2 10.1 20.5 10.39C21.36 11.23 21.64 12.18 21.75 13.32C21.99 15.89 19.81 17.56 17.37 17.09C16.57 16.93 15.99 16.75 15.35 16.2C14.88 15.79 14.45 15.31 13.97 14.91C13.67 15.15 13.15 15.43 12.81 15.63C11.05 16.65 9.35 17.22 7.39 17.69C6.3 17.89 3.38 18.39 2.5 17.84C2.27 17.69 2.1 17.47 2.04 17.2C1.98 16.9 2.02 16.59 2.2 16.33C2.31 16.17 2.47 16.03 2.67 15.96C3.08 15.83 4.06 15.83 4.53 15.79C5.13 15.74 5.72 15.66 6.3 15.55A17.3 17.3 0 0 0 16.97 8.74C17.33 8.25 17.6 7.8 ${p(17.95, 7.23, .25)}C${p(18.36, 6.49, .5)} ${p(18.51, 5.81)} ${p(19.43, 5.65)}Z`;
    };
    const pad = 'M17.88 10.33C18.34 10.75 19.47 11.7 19.73 12.2C20.65 13.95 19.06 15.91 17.1 15.31C16.92 15.24 16.63 15.11 16.48 14.98C15.93 14.51 15.31 13.94 14.8 13.42C15.95 12.56 16.97 11.43 17.88 10.33Z';
    /* a path of absolute commands moved by (x, y); copies moved apart and laid together draw it heavier */
    const shift = (d, x, y) => d.replace(/([MLHVCA])([^MLHVCAZ]*)/g, (_, c, rest) => c + rest.match(/-?(\d*\.)?\d+/g).map(Number).map((v, i) =>
      c === 'H' ? n(v + x) : c === 'V' ? n(v + y) : c !== 'A' ? n(v + (i % 2 ? y : x)) : i % 7 < 5 ? v : n(v + (i % 7 === 6 ? y : x))).join(' '));
    const keys = m => rest([1, {}, 'io'], [260, { m: m(-3.5, 1.25) }, 'io'], [360, { m: m(-3.5, 1.25) }, 'io'], [580, { m: m(.6, -.7) }, 'io'], [720, { m: m(0, 0) }]);
    const thin = (x, y) => (s, b) => b ? '' : hand(x, y)(s);
    /* bold is the solid hand, a little heavier: two copies of it moved apart */
    const heavy = k => (x, y) => (s, b) => b ? shift(hand(x, y)(s) + pad, k, k) : '';
    const curl = keys(thin);
    add('happy-dom', 'The thumb of the hand curls in and flicks back up', 'testing, dom, browser, simulation, vitest, jest, headless, javascript', [
      { move: 'line', line: thin(0, 0) }, { move: 'soft', style: 'line', body: hand(0, 0) },
      { style: 'line', move: 'up', fill: heavy(-.2)(0, 0) }, { style: 'line', move: 'down', fill: heavy(.2)(0, 0) },
      { style: 'solid', move: 'fill', solid: s => hand(0, 0)(s) + pad },
      { style: 'line', tone: 2, fill: (s, b) => b ? '' : pad },
      { style: 'line', tone: 2, tones: ['tritone'], fill: (s, b) => b ? pad : '' },
      { style: 'solid', tone: 2, tones: ['duotone', 'tritone'], solid: pad }
    ], { line: curl, soft: keys((x, y) => hand(x, y)), up: keys(heavy(-.2)), down: keys(heavy(.2)), fill: keys((x, y) => s => hand(x, y)(s) + pad) });
  }

  /* hero-ui */
  add('hero-ui', 'The U rises like a cup and the I drops in beside it', 'react, component library, ui kit, nextui, tailwind, frontend, design system',
    badge(tile, [
      glyph([[[8, 8], ...arc(10.5, 13.5, 2.5, 270, 90), [13, 8]]], { w: 1.4, move: 'u', pivot: [10.5, 16] }),
      glyph([[[16.2, 8], [16.2, 16]]], { w: 1.4, move: 'i', pivot: [16.2, 16] })
    ]),
    { u: rest([200, { y: 1.5, sy: .85 }, 'io'], [400, { y: -2 }, 'io'], [560, { y: .5 }, 'io'], [680, {}]),
      i: rest([250, {}, 'io'], [450, { y: -2.5 }, 'in'], [610, { y: .6, sy: .9 }, 'out'], [760, {}]) });
}
