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
  /* Family tile of clion, intellij-idea, pycharm, webstorm: the tilted square behind shows only as four filled tips */
  const family = letters => {
    const K = [0, 1, 2, 3].map(i => { const a = (60 + i * 90) * Math.PI / 180; return [12 + 12.4 * Math.cos(a), 12 + 12.4 * Math.sin(a)]; });
    const tips = gap => (s, bold) => K.map((k, i) => {
      const ax = i % 2 ? 0 : 1, line = 12 + Math.sign(k[ax] - 12) * (7 + gap(bold));
      const cut = q => { const t = (k[ax] - line) / (k[ax] - q[ax]); return [n(k[0] + (q[0] - k[0]) * t), n(k[1] + (q[1] - k[1]) * t)]; };
      return P([cut(K[(i + 3) % 4]), [n(k[0]), n(k[1])], cut(K[(i + 1) % 4])], s ? 0 : .5);
    }).join('');
    const parts = badge(rect(5, 5, 19, 19, 2), letters).map(p => p.style === 'solid' && p.cuts ? { ...p, solid: rect(5.25, 5.25, 18.75, 18.75, 2) } : p);
    return [
      { style: 'line', tone: 3, move: 'back', fill: tips(b => b ? 2.25 : 1.75) },
      { style: 'solid', tone: 3, move: 'back', solid: tips(() => 1.25) },
      ...bolden(parts, 2, letters.map(d => s => form(d)(s)))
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

  /* aws */
  {
    const l = (pts, i, o = {}) => glyph(pts, { w: 1.75, move: 'l' + i, pivot: [[5, 9], [12.25, 9], [19, 9]][i], ...o });
    add('aws', 'The three letters hop in turn and the smile arrow grins wider', 'amazon, cloud, web services, hosting, server, infrastructure, smile', bolden(free([
      l([arc(5.25, 9.5, 2.1, 0, 360), [[7.35, 7], [7.35, 12]], [[3.25, 6.75], [5.75, 6.5], [7.35, 7.5]]], 0),
      l([[[9.5, 6.5], [10.9, 11.75], [12.25, 7.5], [13.6, 11.75], [15, 6.5]]], 1),
      l([[[21, 7], [18.25, 6.6], [17.25, 7.9], [18.25, 9.1], [20.25, 9.4], [21, 10.4], [19.9, 11.6], [17, 11.25]]], 2),
      glyph([cub([3, 15.5], [7.5, 20.25], [15, 20.25], [19.75, 16.75]), [[16.75, 15.75], [20.75, 15.75], [20.25, 19.5]]], { tone: 3, w: 1.75, move: 'grin', pivot: [3, 15.5] })
    ]), 1, [
      s => flat([[2, 4.5], [7.4, 4.5], [7.4, 12.8], [2, 12.8], [2, 7.9], [5.75, 7.9], [5.75, 6.15], [2, 6.15]])(s) + 'M3.65 9.55V11.15H5.75V9.55Z',
      flat([[8.2, 4.5], [9.9, 4.5], [10.65, 9.6], [11.35, 4.5], [13.05, 4.5], [13.75, 9.6], [14.5, 4.5], [16.2, 4.5], [14.8, 12.8], [13.1, 12.8], [12.2, 7.8], [11.3, 12.8], [9.6, 12.8]], .25),
      bS(17, 4.5, 22, 12.8)
    ]), { l0: hop(0), l1: hop(90), l2: hop(180), grin: rest([300, {}, 'io'], [440, { sx: .86, sy: .9 }, 'io'], [640, { sx: 1.07, sy: 1.14 }, 'io'], [800, {}]) });
  }

  /* azure-blob */
  {
    const o = poly([[3, 2], [16, 2], [21, 7], [21, 22], [3, 22]], 1.75);
    const one = (x, y, move) => glyph([[[x - 1.25, y - 1.25], [x, y - 2.25], [x, y + 2.25]]], { w: 1.75, move, pivot: [x, y] });
    const zero = (x, y, move) => {
      const out = s => box(x - 2.1, y - 2.6, x + 2.1, y + 2.6, s ? 0 : 1.75);
      const hole = s => P([[x - .6, y - 1.1], [x - .6, y + 1.1], [x + .6, y + 1.1], [x + .6, y - 1.1]], s ? 0 : .4);
      return { line: s => box(x - 1.6, y - 2.25, x + 1.6, y + 2.25, s ? 0 : 1.5), shape: s => out(s) + hole(s), move, pivot: [x, y] };
    };
    const flip = t => rest([t + 1, {}, 'io'], [t + 150, { sx: .15 }, 'io'], [t + 300, { sx: 1.15 }, 'io'], [t + 390, {}]);
    add('azure-blob', 'The four binary digits on the page flip over one by one', 'microsoft, azure, blob storage, binary, object storage, cloud, data, file',
      badge(o, [one(8.75, 8.25, 'd0'), zero(15.25, 8.25, 'd1'), zero(8.5, 16.5, 'd2'), one(15.75, 16.5, 'd3')]),
      { d0: flip(0), d1: flip(140), d2: flip(280), d3: flip(420) });
  }

  /* bash */
  {
    const o = poly([[12, 2], [21, 7], [21, 17], [12, 22], [3, 17], [3, 7]], 2);
    add('bash', 'The prompt is typed: a letter appears and the cursor steps along', 'shell, terminal, command line, console, unix, script, prompt, linux', [
      ...bolden(badge(o, [
        glyph([[[10.5, 8.5], [8, 8], [6.75, 9.5], [7.5, 11], [9.75, 12.25], [10.5, 14], [9, 15.5], [6.5, 15]], [[8.75, 6.25], [8.5, 17.25]]], { w: 1.5, move: 'd', pivot: [8.5, 12] }),
        glyph([[[12.75, 15.5], [15.75, 15.5]]], { w: 1.75, move: 'cur', pivot: [14, 15.5] })
      ]), 2, [
        s => bS(6, 7.6, 11.2, 16.4)(s) + bBox(7.8, 5.9, 9.4, 7.6)(s) + bBox(7.8, 16.4, 9.4, 18.1)(s),
        bBox(12.8, 14.75, 17, 16.4)
      ]),
      { extra: true, style: 'line', tone: 2, move: 'typed', pivot: [14, 13], fill: C(14, 14.5, 1.5) },
      { extra: true, style: 'solid', solidTone: 2, move: 'typed', pivot: [14, 13], solid: C(14, 14.5, .01) }
    ], {
      d: pop(0, 1.15, 320), cur: rest([300, {}, 'out'], [380, { x: 3 }], [700, { x: 3 }, 'io'], [820, {}]),
      typed: [[0, { o: 0 }], [360, { o: 0, s: .3 }, 'out'], [460, { o: 1, s: 1.15 }, 'io'], [540, { o: 1 }], [700, { o: 1 }, 'in'], [780, { o: 0, s: .3 }], [900, { o: 0 }]]
    });
  }

  /* bootstrap */
  {
    const o = (s, b) => s ? 'M5 3H19V9Q19.25 12 21.5 12Q19.25 12 19 15V21H5V15Q4.75 12 2.5 12Q4.75 12 5 9Z'
      : 'M7.5 3H16.5C18.25 3 19 4 19 6V9C19 11 20.25 12 21.75 12C20.25 12 19 13 19 15V18C19 20 18.25 21 16.5 21H7.5C5.75 21 5 20 5 18V15C5 13 3.75 12 2.25 12C3.75 12 5 11 5 9V6C5 4 5.75 3 7.5 3Z';
    add('bootstrap', 'The two braces squeeze the B and let go', 'css framework, responsive, frontend, braces, ui kit, web, grid, twitter',
      badge(o, [glyph([[[9.25, 7.25], [9.25, 16.75]], [[9.25, 7.25], [12.5, 7.25], [14, 8.25], [14, 10.5], [12.5, 11.75], [9.25, 11.75]], [[12.5, 11.75], [14.5, 12.75], [14.75, 14.75], [13, 16.75], [9.25, 16.75]]], { w: 1.75, move: 'b', pivot: [12, 12] })], { move: 'sq' }),
      { sq: rest([200, { sx: .84 }, 'io'], [280, { sx: .84 }, 'io'], [520, { sx: 1.02 }, 'io'], [680, {}]),
        b: rest([200, { sx: .85, sy: 1.08 }, 'io'], [280, { sx: .85, sy: 1.08 }, 'io'], [540, { sx: 1.05, sy: .96 }, 'io'], [720, {}]) });
  }

  /* bun */
  {
    const dough = s => 'M12 3.5C16 5.5 22 9 22 14.5C22 19.25 17.5 21 12 21S2 19.25 2 14.5C2 9 8 5.5 12 3.5Z';
    const mouth = 'M9.75 15.25H14.25C14.25 16.75 13.25 17.75 12 17.75S9.75 16.75 9.75 15.25Z';
    add('bun', 'The bun squashes, puffs its cheeks and blinks', 'javascript runtime, dumpling, bao, package manager, node, bundler, face, fast',
      badge(dough, [
        fl(C(7.75, 13.25, 1.4), { move: 'eye', pivot: [12, 13.25] }),
        fl(C(16.25, 13.25, 1.4), { move: 'eye', pivot: [12, 13.25] }),
        fl(mouth, { tone: 3, move: 'mouth', pivot: [12, 15.25] }),
        st([[12.25, 6.25], [13.5, 7.75], [13.25, 9.75]], { w: 1.6 })
      ], { move: 'puff', pivot: [12, 21] }),
      { puff: rest([160, { sx: 1.01, sy: .88 }, 'io'], [360, { sx: .96, sy: 1.07 }, 'io'], [520, { sx: 1.01, sy: .97 }, 'io'], [640, {}]),
        eye: rest([480, {}, 'io'], [560, { sy: .12 }, 'io'], [650, {}]), mouth: rest([140, { s: .7 }, 'io'], [380, { s: 1.35 }, 'io'], [600, {}]) });
  }

  /* c, c-plus-plus, c-sharp */
  {
    const cee = glyph([arc(8.75, 12, 3.4, 135, 405).reverse()], { w: 2, move: 'c', pivot: [8.75, 12] });
    const plus = (y, i) => glyph([[[14.6, y], [18.4, y]], [[16.5, y - 1.9], [16.5, y + 1.9]]], { w: 1.6, move: 'p' + i, pivot: [16.5, y] });
    const boldCee = s => 'M' + [...arc(8.4, 12, 3.9, 135, 405), ...arc(8.4, 12, 2.15, 405, 135)].map(p => p.join(' ')).join('L') + 'Z';
    const boldPlus = y => { const x = 15.7, a = 2.4, h = .8; return flat([[x - h, y - a], [x + h, y - a], [x + h, y - h], [x + a, y - h], [x + a, y + h], [x + h, y + h], [x + h, y + a], [x - h, y + a], [x - h, y + h], [x - a, y + h], [x - a, y - h], [x - h, y - h]], .3); };
    /* C: the same letter, bigger and centred, in two halves hinged at its back */
    const half = (a0, a1, move) => glyph([arc(12.5, 12, 4.75, a0, a1)], { w: 2.5, move, pivot: [7.75, 12] });
    const jaw = r => rest([220, { r }, 'io'], [400, { r }, 'in'], [520, { r: -r * .15 }, 'out'], [640, {}]);
    add('c', 'The C opens like a jaw inside the hexagon and closes', 'c language, programming language, compiler, systems, native, code, letter',
      badge(hexagon, [half(270, 405, 'up'), half(135, 270, 'down')]), { up: jaw(-10), down: jaw(10) });
    add('c-plus-plus', 'The two plus signs count in one after the other beside the C', 'cpp, programming language, compiler, native, systems, code, plus',
      bolden(badge(hexagon, [cee, plus(8.5, 0), plus(15.5, 1)]), 2, [boldCee, boldPlus(8.6), boldPlus(15.4)]),
      { c: pop(0, 1.1), p0: rest([150, {}, 'io'], [300, { s: 1.45, r: 90 }, 'io'], [420, { r: 90 }]), p1: rest([420, {}, 'io'], [570, { s: 1.45, r: 90 }, 'io'], [690, { r: 90 }]) });
    const bar = (pts, move) => glyph([pts], { w: 1.5, move, pivot: [16, 12] });
    add('c-sharp', 'The four strokes of the sharp are struck one after another', 'csharp, dotnet, programming language, microsoft, code, hash, sharp',
      bolden(badge(hexagon, [cee, bar([[14.75, 7.5], [14.25, 16.5]], 'v0'), bar([[18.25, 7.5], [17.75, 16.5]], 'v1'), bar([[12.75, 10.25], [19.5, 10.25]], 'h0'), bar([[12.75, 13.75], [19.5, 13.75]], 'h1')]), 2,
        [boldCee, flat([[13.6, 7], [15.1, 7], [14.6, 17], [13.1, 17]], .3), flat([[17.2, 7], [18.7, 7], [18.2, 17], [16.7, 17]], .3), bBox(12.2, 9.4, 19.4, 10.9), bBox(12.2, 13.1, 19.4, 14.6)]),
      { c: pop(700, 1.08, 200), v0: hop(0, -1.7, 300), v1: hop(130, -1.7, 300), h0: spring({ x: -1.4 }, { x: .5 }, 300, 300), h1: spring({ x: -1.4 }, { x: .5 }, 430, 300) });
  }

  /* clion */
  add('clion', 'The tilted plate behind springs out and closes in while CL types', 'jetbrains, ide, c, cpp, editor, developer, cmake',
    family([
      glyph([arc(9.4, 10.5, 2.4, 135, 405).reverse()], { w: 1.6, move: 'a', pivot: [9, 10.5] }),
      glyph([[[14, 8], [14, 13], [16.75, 13]]], { w: 1.6, move: 'b', pivot: [15.25, 13] }),
      glyph([[[7.75, 16.25], [11.5, 16.25]]], { w: 1.5, move: 'bar', pivot: [8, 16.25] })
    ]),
    { back: rest([200, { s: 1.02 }, 'io'], [300, { s: 1.02 }, 'in'], [460, { s: .97 }, 'io'], [580, {}]), a: pop(380), b: pop(520),
      bar: rest([640, {}, 'io'], [740, { x: 4.75 }], [800, { x: 4.75 }, 'io'], [880, {}]) });

  /* cloudinary */
  {
    const o = s => s ? 'M2 20.5V14L6 11Q6.5 3.5 12 3.5T18 11L22 14V20.5Z'
      : 'M6.5 20.5C3.75 20.5 2 18.5 2 16S4 11.25 6 11.25C6.25 7 9 3.5 12 3.5S17.75 7 18 11.25C20 11.25 22 13.5 22 16S20.25 20.5 17.5 20.5Z';
    const up = (x, y, move) => glyph([[[x - 1.4, y + 1.6], [x, y], [x + 1.4, y + 1.6]], [[x, y], [x, 17.75]]], { w: 1.4, move, pivot: [x, 17.75] });
    add('cloudinary', 'The three arrows rise into the cloud in turn', 'media, image hosting, video, cdn, upload, optimisation, cloud',
      badge(o, [up(7.25, 12.5, 'a'), up(12, 9, 'b'), up(16.75, 12.5, 'c')]),
      { a: hop(0, -2.2, 450), b: hop(160, -2.2, 450), c: hop(320, -2.2, 450) });
  }

  /* cpanel */
  add('cpanel', 'The c rolls up to the P and the P drops into place', 'hosting, control panel, server, web host, whm, linux, admin', free([
    glyph([arc(7.25, 13, 3.9, 135, 405)], { w: 2.25, move: 'c', pivot: [7.25, 13] }),
    glyph([[[15, 5.25], [12.25, 20]], [[15, 5.25], [18.5, 5.25], [20.75, 6.75], [21, 9.25], [19.75, 11.75], [17.25, 13], [13.6, 13]]], { w: 2.25, move: 'p', pivot: [15, 13] })
  ], .9), { c: rest([180, { x: -1.5, r: -60 }, 'io'], [460, { x: .8, r: 15 }, 'io'], [600, {}]),
    p: rest([360, {}, 'io'], [480, { y: -2 }, 'in'], [620, { y: 1 }, 'out'], [760, {}]) });

  /* css3 */
  add('css3', 'The 3 lifts off the shield and is stamped back onto it', 'stylesheet, web, style, frontend, html, shield, design',
    badge(poly([[3, 2], [21, 2], [19.25, 19], [12, 22], [4.75, 19]], 1.25), [
      glyph([[[8.75, 7.25], [10.5, 6.5], [13.5, 6.5], [15.25, 7.75], [15.25, 9.75], [13.25, 11.5], [10.75, 11.5]], [[13.25, 11.5], [15.5, 13], [15.5, 15.25], [13.25, 17], [10.75, 17], [8.75, 16]]], { w: 2, move: 'three', pivot: [12, 12] })
    ], { move: 'give', pivot: [12, 22] }),
    { three: rest([220, { s: 1.22, y: -.8 }, 'in'], [380, { s: .85 }, 'out'], [520, { s: 1.06 }, 'io'], [660, {}]),
      give: rest([370, {}, 'out'], [460, { sx: 1.04, sy: .94 }, 'io'], [720, {}]) });

  /* css, dotenv, dotnet: letters on a tile */
  const cee = (x, w, y, Y) => [[x + w, y + .8], [x + w * .6, y], [x + w * .25, y], [x, y + 1.5], [x, Y - 1.5], [x + w * .25, Y], [x + w * .6, Y], [x + w, Y - .8]];
  const ess = (x, w, y, Y) => { const m = (y + Y) / 2; return [[x + w, y + .7], [x + w * .65, y], [x + w * .25, y], [x, y + 1.2], [x, m - 1], [x + w * .25, m], [x + w * .75, m], [x + w, m + 1], [x + w, Y - 1.2], [x + w * .75, Y], [x + w * .35, Y], [x, Y - .7]]; };
  const letter = (lines, i, x, y) => glyph(lines, { w: 1.55, move: 'l' + i, pivot: [x, y] });
  add('css', 'The three letters hop up on the foot of the tile in turn', 'stylesheet, web, style, frontend, cascading, design, html',
    bolden(badge(rect(2, 2, 22, 22, 2.5), [cee, ess, ess].map((f, i) => letter([f(5 + i * 5.62, 2.75, 10.75, 18.25)], i, 6.4 + i * 5.62, 18))), 2,
      [bC(4, 9.5, 8.6, 18.7), bS(9.7, 9.5, 14.3, 18.7), bS(15.4, 9.5, 20, 18.7)]),
    { l0: hop(0, -3, 450), l1: hop(150, -3, 450), l2: hop(300, -3, 450) });

  const ee = (x, w, y, Y) => [[[x + w, y], [x, y], [x, Y], [x + w, Y]], [[x, (y + Y) / 2], [x + w * .85, (y + Y) / 2]]];
  const en = (x, w, y, Y) => [[[x, Y], [x, y]], [[x, y], [x + w, Y]], [[x + w, Y], [x + w, y]]];
  /* bold keeps the dot and gives the letters most of the tile */
  const word = (name, does, keys, frame, y, Y, list, dot, bold) => {
    const spot = C(4.9, Y - .2, 1.15);
    add(name, does, keys, bolden(badge(frame, [{ fill: spot, shape: spot, move: 'dot', pivot: [4.9, Y] },
      ...list.map(([make, x, wide], i) => letter(make(...wide, y, Y), i, x, Y))]), 2, [dot, ...bold]), {
      dot: rest([150, { y: -7 }, 'in'], [280, { sx: 1.35, sy: .7 }, 'out'], [400, {}]),
      l0: pop(330, 1.15), l1: pop(440, 1.15), l2: pop(550, 1.15)
    });
  };
  const vee = (x, w, y, Y) => [[[x, y], [x + w / 2, Y]], [[x + w / 2, Y], [x + w, y]]];
  const tee = (x, w, y, Y) => [[[x, y], [x + w, y]], [[x + w / 2, y], [x + w / 2, Y]]];
  word('dotenv', 'The dot drops onto the foot of the tile and ENV types after it', 'environment variables, config, secrets, settings, env file, node, keys',
    rect(2, 2, 22, 22, 2), 11, 18.25, [[ee, 8.6, [7.4, 2.4]], [en, 13.35, [11.9, 2.9]], [vee, 18.25, [16.75, 3]]],
    bBox(3.8, 17, 5.5, 18.7), [bE(6.3, 9.3, 9.8, 18.7), bN(10.6, 9.3, 15, 18.7), bV(15.6, 9.3, 20.4, 18.7)]);
  word('dotnet', 'The dot drops in and the three letters type after it', 'net, microsoft, csharp, framework, runtime, platform, clr',
    tile, 8.25, 15.75, [[en, 8.7, [7.4, 2.6]], [ee, 13.25, [12.1, 2.3]], [tee, 18.2, [16.4, 3.6]]],
    bBox(3.8, 14.8, 5.5, 16.5), [bN(6.3, 7.5, 10.7, 16.5), bE(11.5, 7.5, 14.8, 16.5), bT(15.6, 7.5, 20.4, 16.5)]);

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

  /* eslint */
  {
    const hex = (r, a0) => [0, 1, 2, 3, 4, 5].map(i => { const a = (a0 + i * 60) * Math.PI / 180; return [n(12 + r * Math.sin(a)), n(12 - r * Math.cos(a))]; });
    const out = poly(hex(10, 90), 1.5), hole = poly(hex(6.9, 90), 1), core = poly(hex(4.25, 0), .5);
    add('eslint', 'The outer hexagon turns a notch round the still inner one, like a nut', 'linter, lint, javascript, code quality, static analysis, hexagon, rules', [
      { move: 'nut', line: out, body: s => out(s) + core(s) },
      { tone: 2, style: 'line', line: core },
      { style: 'solid', move: 'nut', solid: s => out(s) + hole(s) },
      { style: 'solid', tone: 2, solid: core }
    ], { nut: [[0, {}, 'io'], [200, { r: -12 }, 'io'], [560, { r: 66 }, 'io'], [720, { r: 60 }], [899, { r: 60 }], [900, {}]] });
  }

  /* express */
  {
    const slash = (a, b, move) => glyph([[a, b]], { w: 1.75, move, pivot: [17.375, 12.25] });
    add('express', 'The two strokes of the x turn over in turn after the e', 'node, web framework, server, backend, api, javascript, middleware, routing', free([
      glyph([[[3, 12.25], [11.25, 12.25]], arc(7.1, 12.25, 4.15, -230, 90).reverse()], { w: 1.75, move: 'e', pivot: [7.1, 16.5] }),
      slash([14.5, 8.75], [20.25, 15.75], 'x0'), slash([20.25, 8.75], [14.5, 15.75], 'x1')
    ], .88), { e: hop(0), x0: rest([220, {}, 'io'], [480, { r: 190 }, 'io'], [560, { r: 180 }]), x1: rest([420, {}, 'io'], [700, { r: -190 }, 'io'], [780, { r: -180 }]) });
  }

  /* ffmpeg */
  {
    const pts = [[3.25, 3.5], [8, 3.5], [3.5, 8], [3.5, 14], [14, 3.5], [20.5, 3.5], [20.5, 10], [10, 20.5], [16, 20.5], [20.5, 16], [20.5, 20.75]];
    const len = pts.map((p, i) => i ? Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0), all = len.reduce((a, b) => a + b);
    let walked = 0;
    const path = pts.map((p, i) => { walked += len[i]; return [n(60 + 760 * walked / all), { x: n(p[0] - 3.25), y: n(p[1] - 3.5) }]; });
    add('ffmpeg', 'A scan runs along the zigzag from corner to corner', 'video, audio, converter, codec, encoder, transcode, media, streaming', [
      plate(rect(2, 2, 22, 22, 4)),
      { style: 'line', line: s => P(pts.slice(0, 6), s ? 0 : 1, false) },
      { style: 'line', tone: 2, line: s => P(pts.slice(5), s ? 0 : 1, false) },
      { style: 'solid', solid: tube(pts.slice(0, 6), 3) },
      { style: 'solid', tone: 2, solid: tube(pts.slice(5), 3) },
      { extra: true, tone: 2, move: 'scan', fill: C(3.25, 3.5, 2.4) }
    ], { scan: travel(900, ...path) });
  }

  /* firebase */
  {
    const out = s => s ? 'M12 3.25L19.5 11V14.5A7.5 7.5 0 0 1 4.5 14.5V10L8 5.5L9.75 10.5Z' : 'M12 2C15 6 19.5 9.5 19.5 14.5A7.5 7.5 0 0 1 4.5 14.5C4.5 11 6 8 8 6C8 8.5 8.75 10 10 10.75C10 7.5 10.5 5 12 2Z';
    const inner = s => s ? 'M12.5 10L16 15.5Q16 19.5 12 19.5T8 15.5Z' : 'M12.5 10C14 12.25 16 13.75 16 16C16 18 14.25 19.5 12 19.5S8 18 8 16C8 14 10.25 12 12.5 10Z';
    add('firebase', 'The front flame licks up before the back one follows', 'google, backend, flame, database, hosting, auth, baas, serverless',
      badge(out, [fl(inner, { move: 'front', pivot: [12, 19.5] })], { move: 'back', pivot: [12, 22] }),
      { front: rest([220, { sy: 1.28, sx: .9 }, 'io'], [400, { sy: .85, sx: 1.08 }, 'io'], [560, { sy: 1.1 }, 'io'], [700, {}]),
        back: rest([200, {}, 'io'], [380, { sx: .95 }, 'io'], [560, { sy: .96, sx: 1.03 }, 'io'], [720, {}]) });
  }

  /* firestore */
  {
    const band3 = y => poly([[3, y + 5.5], [12, y], [21, y + 5.5], [21, y + 9], [12, y + 3.5], [3, y + 9]], .6);
    /* bold closes the band up, so there a row is one stroke */
    const row = y => (s, b) => b ? P([[3, y + 7], [12, y + 1.75], [21, y + 7]], s ? 0 : .6, false) : band3(y)(s);
    const tail = poly([[12, 16.25], [16.5, 18.75], [12, 21.25], [7.5, 18.75]], .6);
    const press = (t, down = 1.1) => rest([t + 1, {}, 'io'], [t + 170, { y: -.5 }, 'io'], [t + 340, { y: down }, 'io'], [t + 480, {}]);
    const part = (d, tone, move, full = d) => ({ line: d, ...(tone > 1 ? {} : { body: full }), solid: full, tone, move });
    add('firestore', 'The two folded rows slide down and the last one tucks under', 'google, firebase, database, nosql, documents, collections, cloud, realtime', [
      part(row(2.25), 1, 'a', band3(2.25)), part(row(9.25), 2, 'b', band3(9.25)), part(tail, 3, 'c')
    ], { a: press(0), b: press(130), c: press(260, .2) });
  }

  /* git */
  add('git', 'The branch grows out from its node and springs back into place', 'version control, commit, branch, repository, merge, source code, vcs',
    badge(s => P([[12, 2], [22, 12], [12, 22], [2, 12]], s ? 1.5 : 2.5), [
      st([[10, 10.25], [10, 14.25]], { w: 1.6 }),
      fl(C(10, 8.25, 1.9), { move: 'n0', pivot: [10, 8.25] }),
      fl(C(10, 16.25, 1.9), { move: 'n1', pivot: [10, 16.25] }),
      { line: 'M11.5 9.5L13.75 11.75', shape: tube([[11.55, 9.8], [13.75, 12]], 1.5), move: 'br', pivot: [10, 8.25] },
      fl(C(15, 13.25, 1.9), { move: 'br', pivot: [10, 8.25] })
    ]),
    { n0: pop(0, 1.3), br: rest([180, { s: .7 }, 'io'], [460, { s: 1.22 }, 'io'], [620, { s: .95 }, 'io'], [740, {}]), n1: pop(560, 1.3) });

  /* github */
  {
    const head = (dx, dy) => s => `M4.5 ${3 + dy}C${6.5 + dx} ${3 + dy} 8 4.5 9 5.5C10 5.25 11 5 12 5S14 5.25 15 5.5C16 4.5 ${17.5 - dx} ${3 + dy} 19.5 ${3 + dy}C20.25 5 20.25 7 19.75 8.5C21 10 21.5 11 21.5 12.5C21.5 16.5 18.5 18 15.5 18.5V22H8.5V18.5C5.5 18 2.5 16.5 2.5 12.5C2.5 11 3 10 4.25 8.5C3.75 7 3.75 5 4.5 ${3 + dy}Z`;
    const tail = 'M8.5 19.5C5.75 20.5 5 18 3 17.25';
    const ears = rest([1, {}, 'io'], [130, { m: head(1, 1.8) }, 'io'], [260, { m: head(0, -.6) }, 'io'], [380, { m: head(.6, 1) }, 'io'], [500, { m: head(0, 0) }]);
    add('github', "The cat's tail flicks and its ears twitch", 'git, repository, octocat, code hosting, open source, version control, developer', [
      { move: 'ears', line: head(0, 0) }, { move: 'soft', style: 'line', body: head(0, 0) },
      { style: 'solid', move: 'ears', solid: head(0, 0) },
      { tone: 2, line: tail, solid: tail, width: 2.25, move: 'tail', pivot: [8.5, 19.5] }
    ], { ears, soft: ears, tail: rest([250, {}, 'io'], [420, { r: 28 }, 'io'], [580, { r: -14 }, 'io'], [720, { r: 16 }, 'io'], [840, {}]) });
  }

  /* google-cloud */
  {
    const a = 'M5.5 11C6 6.5 8.75 3.5 12 3.5C15.25 3.5 18 6.5 18.5 11', b = 'C20.75 11 21.75 13.25 21.75 15.75C21.75 18.5 20.25 20.5 17.5 20.5L12 20.5', c = 'L6.5 20.5C3.75 20.5 2.25 18.5 2.25 15.75C2.25 13.25 3.25 11 5.5 11';
    const i = [[9.25, 13], [14.75, 13], [12, 16.5]];
    const ia = 'C14.5 8.5 9.5 8.5 9.25 13', ib = 'C16.5 13 17 14.25 17 15C17 16 16 16.5 15 16.5L12 16.5', ic = 'L9 16.5C8 16.5 7 16 7 15C7 14 8 13 9.25 13';
    const A = a + 'L14.75 13' + ia + 'Z';
    const B = 'M18.5 11' + b + 'L12 16.5L15 16.5C16 16.5 17 16 17 15C17 14 16 13 14.75 13Z';
    const Cc = 'M12 20.5' + c + 'L9.25 13C8 13 7 14 7 15C7 16 8 16.5 9 16.5L12 16.5Z';
    const lift = (v, t) => rest([t + 1, {}, 'io'], [t + 170, v, 'io'], [t + 330, { x: -v.x * .25, y: -v.y * .25 }, 'io'], [t + 430, {}]);
    add('google-cloud', 'The three arcs of the cloud push out in turn and link up again', 'gcp, google, cloud platform, hosting, compute, infrastructure, server', [
      plate(a + b + c + 'ZM9.25 13C9.5 8.5 14.5 8.5 14.75 13C16 13 17 14 17 15C17 16 16 16.5 15 16.5H9C8 16.5 7 16 7 15C7 14 8 13 9.25 13Z'),
      { style: 'line', move: 'a', line: a },
      { style: 'line', tone: 2, move: 'b', line: 'M18.5 11' + b },
      { style: 'line', tone: 3, move: 'c', line: 'M12 20.5' + c },
      { style: 'line', line: 'M9.25 13C9.5 8.5 14.5 8.5 14.75 13C16 13 17 14 17 15C17 16 16 16.5 15 16.5H9C8 16.5 7 16 7 15C7 14 8 13 9.25 13Z' },
      { style: 'solid', move: 'a', solid: A },
      { style: 'solid', tone: 2, move: 'b', solid: B },
      { style: 'solid', tone: 3, move: 'c', solid: Cc }
    ], { a: lift({ x: 0, y: -1.5 }, 0), b: lift({ x: .2, y: 1 }, 190), c: lift({ x: -.2, y: 1 }, 380) });
  }

  /* happy-dom */
  {
    const hand = (x, y) => s => `M3 17.5C9 16.5 14 13.5 ${16.75 + x} ${6.5 + y}C${17.5 + x} ${4 + y} ${21.5 + x} ${3.5 + y} ${21.5 + x} ${6.5 + y}C${21.5 + x} ${8.25 + y} 20 10 18.75 11.5C21 13.25 22 14.75 22 16.5C22 19 20.25 20.5 18 20.5C15.5 20.5 14 18.5 12.5 16.5C9.5 18.75 6.5 20 3.75 20C2 20 1.75 18 3 17.5Z`;
    const crease = tube([[14.75, 14.5], [15.75, 16], [17.25, 17], [19, 17.25]], 1.5);
    const curl = rest([1, {}, 'io'], [260, { m: hand(-3.5, 1.25) }, 'io'], [360, { m: hand(-3.5, 1.25) }, 'io'], [580, { m: hand(.6, -.7) }, 'io'], [720, { m: hand(0, 0) }]);
    add('happy-dom', 'The thumb of the hand curls in and flicks back up', 'testing, dom, browser, simulation, vitest, jest, headless, javascript', [
      { move: 'line', line: hand(0, 0) }, { move: 'soft', style: 'line', body: hand(0, 0) },
      { style: 'solid', move: 'fill', solid: s => hand(0, 0)(s) + crease(s) },
      { style: 'line', tone: 2, line: 'M14.75 14.5Q16.25 17.25 19 17.25' },
      { style: 'solid', tone: 2, tones: ['duotone', 'tritone'], solid: crease }
    ], { line: curl, soft: curl, fill: curl.map(([t, v, e]) => [t, v.m ? { m: s => v.m(s) + crease(s) } : v, e]) });
  }

  /* hero-ui */
  add('hero-ui', 'The U rises like a cup and the I drops in beside it', 'react, component library, ui kit, nextui, tailwind, frontend, design system',
    badge(tile, [
      glyph([[[6, 7], ...arc(9.25, 13.5, 3.25, 270, 90), [12.5, 7]]], { w: 2, move: 'u', pivot: [9.25, 17] }),
      glyph([[[17, 7], [17, 17]]], { w: 2, move: 'i', pivot: [17, 17] })
    ]),
    { u: rest([200, { y: 1.5, sy: .85 }, 'io'], [400, { y: -2 }, 'io'], [560, { y: .5 }, 'io'], [680, {}]),
      i: rest([250, {}, 'io'], [450, { y: -2.5 }, 'in'], [610, { y: .6, sy: .9 }, 'out'], [760, {}]) });
}
