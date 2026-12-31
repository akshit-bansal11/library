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
  const oval = (x, y, rx, ry) => Array.from({ length: 32 }, (_, i) => [x + rx * Math.cos(i * Math.PI / 16), y + ry * Math.sin(i * Math.PI / 16)]);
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
  /* helpers for marks: a silhouette is outlined in the line styles and filled in solid */
  const mark = (d, o = {}) => ({ line: d, body: d, solid: d, ...o });
  /* a part too narrow to stay open in bold: outlined, but filled in bold */
  const slim = (d, o = {}) => [{ line: (s, b) => b ? '' : d, body: d, solid: d, ...o }, { style: 'line', fill: (s, b) => b ? d : '', ...o }];
  /* a mark that is itself a stroke: the same centre line everywhere, at its real weight in solid */
  const pen = (d, width, o = {}) => ({ line: d, solid: d, width, ...o });

  /* bold strokes at their own weight: one filled band per segment, as two in one path would open a hole */
  const beads = (pts, w, o = {}) => pts.slice(1).map((p, i) => ({ style: 'line', fill: (s, b) => b ? (s && Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]) < .2 ? box(n(p[0] - w / 2), n(p[1] - w / 2), n(p[0] + w / 2), n(p[1] + w / 2)) : tube([pts[i], p], w, s && !i, s && i === pts.length - 2)(false)) : '', ...o }));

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

  {
    const mark = poly([[10, 8], [15.5, 11], [10, 14]], .75);
    add('youtube', 'The play mark is pressed and a progress line runs under it', 'video, stream, watch, channel, google, creator, social, logo', [
      ...badge(rect(2, 4, 22, 18, 4.5), [fl(mark, { move: 'press', pivot: [12, 11] })]),
      { extra: true, tone: 2, move: 'run', pivot: [3, 21.5], line: 'M3 21.5H21', solid: 'M3 21.5H21', width: 1.75 }
    ], {
      press: spring({ s: .65 }, { s: 1.2 }, 0, 450, 1100),
      run: [[0, { o: 0 }], [1, { o: 0, sx: .02 }], [300, { o: 0, sx: .02 }], [320, { o: 1, sx: .02 }, 'io'], [900, { o: 1 }], [1080, { o: 0 }], [1100, { o: 0 }]]
    }, 1100);
  }

  {
    add('youtube-music', 'The thin ring draws in and the play mark beats', 'music, song, streaming, audio, playlist, google, player, logo',
      badge(C(12, 12, 10), [
        { line: C(12, 12, 5.6), shape: ring(12, 12, 6.1, 5.1), move: 'ring', pivot: [12, 12] },
        fl(poly([[10.25, 9.25], [15.25, 12], [10.25, 14.75]], .3), { tone: 3, move: 'beat', pivot: [12, 12] })
      ]), { ring: spring({ s: .84 }, { s: 1.14 }, 0, 500), beat: spring({ s: .7 }, { s: 1.2 }, 200, 500) });
  }

  {
    const waves = [[[6.25, 8.75], [9.5, 6.75], [14.5, 7], [18, 9]], [[7, 12.75], [9.5, 11.25], [14, 11.5], [16.75, 13.25]], [[7.75, 16.5], [9.75, 15.5], [13, 15.75], [15.25, 17]]];
    add('spotify', 'The three waves sound one after another, longest first', 'music, streaming, audio, artist, song, playlist, sound, logo',
      badge(C(12, 12, 10), waves.map((w, i) => st(cub(...w), { w: 2, tone: i === 1 ? 3 : 2, move: 'w' + i, pivot: [12, 17] }))),
      Object.fromEntries([0, 1, 2].map(i => ['w' + i, spring({ y: -1.4, sx: 1.12 }, { y: .4, sx: .95 }, i * 170, 450, 900)])));
  }

  {
    const note = 'M9.1 7.6C9.1 6.9 9.5 6.5 10.2 6.35L15.6 5.25C16.2 5.15 16.6 5.5 16.6 6.2V15.3C16.6 16.6 15.6 17.3 14.3 17.6C12.8 17.9 11.8 17.2 11.7 16.1C11.6 15 12.5 14.2 13.9 13.9C14.6 13.75 14.7 13.5 14.7 12.9V9.1C14.7 8.75 14.55 8.6 14.2 8.7L11.4 9.25C11 9.35 10.9 9.5 10.9 9.9V16.8C10.9 18.1 9.9 18.8 8.6 19.05C7.1 19.35 6.1 18.65 6 17.6C5.9 16.5 6.8 15.7 8.2 15.4C9 15.2 9.1 15 9.1 14.4Z';
    const o = { move: 'knock', pivot: [11.3, 19] };
    add('apple-music', 'The beamed note rocks from foot to foot on the beat', 'music, apple, song, streaming, audio, note, itunes, logo', [
      ...badge(rect(2, 2, 22, 22, 5.5), [{ line: (s, b) => b ? '' : note, shape: note, ...o }]),
      { style: 'line', tone: 2, fill: (s, b) => b ? note : '', ...o }
    ], { knock: [[0, {}, 'io'], [180, { r: -8 }, 'io'], [380, { r: 8 }, 'io'], [560, { r: -5 }, 'io'], [720, {}], [900, {}]] });
  }

  {
    const body = 'M8.1 9.4C7.3 9.35 6.6 9.9 6.2 9.9C5.8 9.9 5.2 9.45 4.5 9.45C3.65 9.45 2.85 9.95 2.4 10.7C1.55 12.2 2.2 14.5 3.05 15.8C3.5 16.4 4 17.1 4.65 17.05C5.3 17.05 5.55 16.65 6.3 16.65C7.1 16.65 7.3 17.05 8 17.05C8.65 17 9.15 16.4 9.55 15.8C10.05 15.1 10.25 14.4 10.25 14.35C10.25 14.35 8.9 13.85 8.9 12.3C8.9 11 9.95 10.4 10 10.35C9.4 9.55 8.55 9.45 8.1 9.4Z';
    const leaf = 'M7.6 8.6C7.95 8.15 8.2 7.55 8.1 7C7.6 7 7 7.35 6.65 7.75C6.3 8.15 6.05 8.75 6.1 9.3C6.7 9.35 7.25 9 7.6 8.6Z';
    add('apple-tv', 'The leaf lifts off the apple and the letters t and v hop in turn', 'apple, television, streaming, video, shows, movies, watch, logo', [
      ...slim(body, { move: 'fruit', pivot: [6.25, 17] }),
      ...slim(leaf, { move: 'leaf', pivot: [7, 9] }),
      pen('M12.75 8.25V14.25C12.75 15.6 13.4 15.9 14.5 15.7M11.4 10.5H14.6', 1.3, { tone: 2, move: 't', pivot: [13, 16] }),
      pen('M16.1 10.4L18.95 16.5L21.8 10.4', 1.3, { tone: 3, move: 'v', pivot: [19, 16.5] })
    ], {
      leaf: [[0, {}, 'out'], [220, { y: -2, x: 1, r: 30 }, 'in'], [420, { y: .3 }, 'out'], [520, {}], [900, {}]],
      fruit: [[0, {}], [400, {}, 'out'], [480, { sx: 1.05, sy: .92 }, 'io'], [600, {}], [900, {}]],
      t: spring({ y: -2 }, { y: .4 }, 380, 340), v: spring({ y: -2 }, { y: .4 }, 540, 340)
    });
  }
  {
    const body = 'M10 8.6C8.9 8.5 8 9.2 7.5 9.2C7 9.2 6.2 8.6 5.3 8.6C4.2 8.6 3.1 9.3 2.6 10.3C1.4 12.35 2.3 15.35 3.45 16.95C4 17.8 4.65 18.65 5.55 18.65C6.45 18.65 6.7 18.1 7.7 18.1C8.7 18.1 9 18.65 9.9 18.6C10.8 18.6 11.4 17.8 11.95 17C12.35 16.4 12.65 15.8 12.85 15.1C11.8 14.65 11.1 13.55 11.1 12.4C11.1 11.35 11.65 10.4 12.5 9.9C11.95 9.1 11.05 8.6 10 8.6Z';
    const leaf = 'M9.35 7.55C9.85 6.95 10.1 6.2 10.05 5.4C9.3 5.45 8.55 5.85 8.05 6.4C7.55 6.95 7.3 7.7 7.35 8.45C8.1 8.5 8.85 8.1 9.35 7.55Z';
    const t = [[5.4, 11.4], [5.4, 14.7], [5.8, 15.3], [6.5, 15.3]], bar = [[4.4, 12.4], [6.6, 12.4]], v = [[7.7, 12.4], [9, 15.3], [10.3, 12.4]];
    const tv = w => s => [t, bar, v].map(q => tube(q, w)(s));
    /* the letters cross inside the t, where evenodd would open a hole, so the bar is cut in two */
    const cut = w => s => [tube(t, w), tube([[4.3, 12.4], [5.4 - w / 2, 12.4]], w), tube([[5.4 + w / 2, 12.4], [6.7, 12.4]], w), tube(v, w)].map(f => f(s)).join('');
    const holed = w => s => body + cut(w)(s);
    const fruit = { move: 'fruit', pivot: [7.5, 18.5] };
    const letters = 'M5.4 11.4V14.5Q5.4 15.4 6.6 15.3M4.4 12.4H6.6M7.7 12.4L9 15.3L10.3 12.4';
    add('apple-tv-plus', 'The plus beside the apple turns a quarter and lands', 'apple, television, streaming, subscription, shows, movies, premium, logo', [
      { style: 'line', line: (s, b) => b ? '' : body, body, ...fruit },
      { style: 'line', line: (s, b) => b ? '' : letters, tone: 2, width: 1.25, ...fruit },
      { style: 'line', fill: (s, b) => b ? holed(1.25)(s) : '', ...fruit },
      { style: 'solid', solid: holed(1.2), ...fruit },
      ...slim(leaf, { move: 'leaf', pivot: [8.5, 7.5] }),
      pen('M13.25 13.65H22M17.6 9.3V18', 1.7, { tone: 3, move: 'plus', pivot: [17.6, 13.65] })
    ], {
      plus: [[0, {}, 'io'], [420, { r: 100, s: .85 }, 'io'], [600, { r: 85 }, 'io'], [720, { r: 90 }], [721, {}], [900, {}]],
      leaf: [[0, {}, 'out'], [250, { y: -1.75, x: .75, r: 30 }, 'in'], [450, { y: .3 }, 'out'], [560, {}], [900, {}]],
      fruit: [[0, {}], [430, {}, 'out'], [520, { sx: 1.04, sy: .93 }, 'io'], [640, {}], [900, {}]]
    });
  }

  {
    /* inner edge as the owner's file has it; both tips meet in a point */
    const moon = 'M12.26 21.78L11.96 21.87C6.4 21.85 2 17.4 2 12C2 6.5 6.6 2 12.2 2.05C17.3 2.2 21.6 6 22 11C22.05 11.6 22 12.2 21.9 12.3C21.8 11.08 21.28 9.6 20.55 8.5C18.34 5.15 14.21 3.73 10.39 5C7.44 5.98 5.23 8.48 4.62 11.49C4.32 12.99 4.41 14.45 4.89 15.89C5.74 18.44 7.78 20.47 10.36 21.36C10.96 21.57 11.74 21.74 12.26 21.78Z';
    const disc = 'M13.15 20.65C9.95 20.4 7.3 18.05 6.75 14.9C6.65 14.35 6.6 13.3 6.7 12.75C7.2 9.65 9.6 7.3 12.75 6.85C13.4 6.75 14.5 6.8 15.1 6.9C15.65 7 16.25 7.2 16.7 7.4L17.05 7.55L16.7 7.75C15.5 8.3 14.75 9.65 14.9 10.9C15.1 12.2 15.95 13.2 17.25 13.55C17.7 13.7 18.4 13.7 18.85 13.55C19.45 13.4 19.9 13.1 20.35 12.7L20.65 12.45L20.7 12.9C20.8 13.45 20.75 14.55 20.65 15.1C20.25 16.8 19.35 18.25 17.95 19.3C16.65 20.3 14.95 20.8 13.15 20.65Z';
    add('crunchyroll', 'The crescent sweeps round and the disc rolls its bite after it', 'anime, streaming, video, manga, shows, japan, watch, logo', [
      /* in bold the crescent is filled and the disc drawn a little small, so the gap between them stays open */
      ...slim(moon, { move: 'roll', pivot: [12, 12] }),
      mark(disc, { line: (s, b) => b ? scale(disc, .9) : disc, tone: 2, move: 'look', pivot: [13.7, 13.75] })
    ], {
      roll: [[0, {}, 'io'], [350, { r: -55 }, 'io'], [700, { r: 14 }, 'io'], [900, {}]],
      look: [[0, {}, 'io'], [380, { r: -60 }, 'io'], [740, { r: 14 }, 'io'], [900, {}]]
    });
  }

  {
    const anvil = scale('M17.3 9.7C17.3 9.7 21.35 9.1 22 7.2L15.75 7.2L15.75 5.7L2 5.7L3.7 7.65L3.7 9.7C3.7 9.7 8 9.45 9.65 10.75C11.9 12.85 7.1 15.7 7.1 15.7L6.25 18.45C7.55 17.2 10 15.6 14.5 15.7C12.8 16.25 11.05 17.1 9.7 18.45L18.8 18.45L17.95 15.7C17.95 15.7 11.35 11.75 17.3 9.7Z', .93);
    const hammer = { extra: true, move: 'strike', pivot: [21, 4.4] };
    add('curse-forge', 'A hammer strikes the anvil and sparks fly', 'mods, modding, minecraft, addons, games, anvil, forge, logo', [
      ...slim(anvil, { move: 'ring', pivot: [12, 18.5] }).map(q => ({ ...q, style: 'line' })),
      /* the horned top and the foot below it, parted where the waist begins */
      { style: 'solid', solid: scale('M9.65 10.75C8 9.45 3.7 9.7 3.7 9.7L3.7 7.65L2 5.7L15.75 5.7L15.75 7.2L22 7.2C21.35 9.1 17.3 9.7 17.3 9.7C15.2 10.4 14.4 11.4 14.3 12.3L10.4 12.3C10.3 11.7 10.1 11.1 9.65 10.75Z', .93), move: 'ring', pivot: [12, 18.5] },
      { style: 'solid', tone: 2, solid: scale('M10.4 12.3L14.3 12.3C14.2 14.3 17.95 15.7 17.95 15.7L18.8 18.45L9.7 18.45C11.05 17.1 12.8 16.25 14.5 15.7C10 15.6 7.55 17.2 6.25 18.45L7.1 15.7C7.1 15.7 10.6 13.65 10.4 12.3Z', .93), move: 'ring', pivot: [12, 18.5] },
      { ...hammer, fill: box(9.5, 3.25, 12.75, 5.5, .5) },
      { ...hammer, tone: 2, line: 'M12.75 4.4H19.5', solid: 'M12.75 4.4H19.5', width: 1.75 },
      { extra: true, tone: 2, move: 'left', line: 'M7 4.25L4.5 3M5.5 13H3', solid: 'M7 4.25L4.5 3M5.5 13H3', width: 1.5 },
      { extra: true, tone: 2, move: 'right', line: 'M15 4L17.5 2.5M18.5 12H21', solid: 'M15 4L17.5 2.5M18.5 12H21', width: 1.5 }
    ], {
      strike: [[0, { o: 0 }], [80, { o: 1, r: 9 }, 'in'], [250, { o: 1 }, 'out'], [400, { o: 1, r: 8 }, 'in'], [540, { o: 1 }, 'out'], [720, { o: 1, r: 7 }], [900, { o: 0 }]],
      ring: [[0, {}], [250, {}, 'out'], [300, { sy: .9 }, 'io'], [390, {}], [540, {}, 'out'], [590, { sy: .9 }, 'io'], [680, {}], [900, {}]],
      left: [[0, { o: 0 }], [540, { o: 0 }], [560, { o: 1, x: .5 }, 'out'], [720, { o: 1, x: -.75, y: -.5 }], [800, { o: 0 }], [900, { o: 0 }]],
      right: [[0, { o: 0 }], [540, { o: 0 }], [560, { o: 1, x: -.5 }, 'out'], [720, { o: 1, x: .75, y: -.5 }], [800, { o: 0 }], [900, { o: 0 }]]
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
    const swoop = y => `M2.6 7.6C5.5 ${y} 9.5 7.5 12.3 9.5C14.3 11 15.1 12.4 14.7 13.8C14.1 15.8 11.5 16.7 8.8 16.4C6.3 16.1 4.5 14.9 4.6 13.6C4.7 12.7 6 12.3 7.6 12.25`;
    const plus = 'M16.4 12.45H21.6M19 9.85V15.05', wide = 'M17.2 12.45H21.6M19.4 10.25V14.65';
    const stem = 'M7.7 9.7V17.2M7.8 12.4C9.8 12.2 11.5 12.6 11.5 13.7Q11.5 14.2 11 14.3';
    const thin = d => (s, b) => b ? '' : d;
    const heavy = [
      cub([2.6, 7.6], [5.5, 6.4], [9.5, 7.5], [12.3, 9.5], 10), cub([12.3, 9.5], [14.3, 11], [15.1, 12.4], [14.7, 13.8], 6),
      cub([14.7, 13.8], [14.1, 15.8], [11.5, 16.7], [8.8, 16.4], 8), cub([8.8, 16.4], [6.3, 16.1], [4.5, 14.9], [4.6, 13.6], 8),
      cub([4.6, 13.6], [4.7, 12.7], [6, 12.3], [7.6, 12.25], 6)
    ].flatMap((q, i) => i ? q.slice(1) : q);
    const bowl = cub([7.8, 12.4], [9.8, 12.2], [11.5, 12.6], [11.5, 13.7], 8);
    const sway = { move: 'sway', pivot: [9, 13] };
    const bend = [[0, {}, 'io'], [200, { m: thin(swoop(9)) }, 'io'], [420, { m: thin(swoop(3.5)) }, 'io'], [620, { m: thin(swoop(7.5)) }, 'io'], [780, {}], [900, {}]];
    add('disney-plus', 'The arc swings over the script D and the plus turns', 'disney, streaming, movies, shows, marvel, pixar, family, logo', [
      { style: 'line', body: 'M7.7 12.4C9.8 12.2 11.5 12.6 11.5 13.7Q11.5 16 7.7 16.3Z' },
      { style: 'line', line: thin(swoop(6.4)), move: 'bend' },
      { style: 'line', line: thin(stem), tone: 3 },
      { style: 'line', line: thin(plus), tone: 2, move: 'plus', pivot: [19, 12.45] },
      { style: 'solid', solid: swoop(6.4), width: 2, move: 'swing' },
      { style: 'solid', solid: stem, width: 2, tone: 3 },
      { style: 'solid', solid: wide, width: 1.8, tone: 2, move: 'plus', pivot: [19.4, 12.45] },
      ...beads(heavy, 2.25, sway),
      ...beads([[7.7, 9.7], [7.7, 17.2]], 2.25, { tone: 3 }),
      ...beads(bowl, 2.25, { tone: 3 }),
      ...beads([[17.3, 12.45], [21.5, 12.45]], 2.1, { tone: 2, move: 'plus', pivot: [19.4, 12.45] }),
      ...beads([[19.4, 10.35], [19.4, 14.55]], 2.1, { tone: 2, move: 'plus', pivot: [19.4, 12.45] })
    ], {
      bend,
      swing: [[0, {}, 'io'], [200, { m: swoop(9) }, 'io'], [420, { m: swoop(3.5) }, 'io'], [620, { m: swoop(7.5) }, 'io'], [780, {}], [900, {}]],
      sway: [[0, {}, 'io'], [200, { r: 5 }, 'io'], [420, { r: -5 }, 'io'], [620, { r: 2 }, 'io'], [780, {}], [900, {}]],
      plus: [[0, {}], [380, {}, 'out'], [560, { s: 1.02, r: 90 }, 'io'], [760, { s: .9, r: 90 }, 'io'], [860, { r: 90 }], [861, {}], [900, {}]]
    });
  }

  {
    /* d drops the f inside the disc; the feet stay on the rim */
    const f = d => `M9.6 21.7A10 10 0 1 1 13.2 21.95V15.05H15.9L16.5 12H13.2V${n(10.9 + d)}C13.2 ${n(9.4 + d)} 13.9 ${n(8.7 + d)} 15.5 ${n(8.7 + d)}H16.6V${n(5.95 + d)}C16 ${n(5.8 + d)} 15.2 ${n(5.7 + d)} 14.5 ${n(5.7 + d)}C11.2 ${n(5.7 + d)} 9.6 ${n(7.6 + d)} 9.6 ${n(10.7 + d)}V12H7.5V15.05H9.6Z`;
    const inner = d => `M13.2 21.95V15.05H15.9L16.5 12H13.2V${n(10.9 + d)}C13.2 ${n(9.4 + d)} 13.9 ${n(8.7 + d)} 15.5 ${n(8.7 + d)}H16.6V${n(5.95 + d)}C16 ${n(5.8 + d)} 15.2 ${n(5.7 + d)} 14.5 ${n(5.7 + d)}C11.2 ${n(5.7 + d)} 9.6 ${n(7.6 + d)} 9.6 ${n(10.7 + d)}V12H7.5V15.05H9.6V21.7Z`;
    const rim = 'M9.6 21.7A10 10 0 1 1 13.2 21.95';
    const outline = d => (s, b) => b ? rim : f(d), solidF = d => (s, b) => b ? inner(d) : '';
    const dip = g => [[0, {}, 'io'], [280, { m: g(2.5) }, 'io'], [560, { m: g(-1.2) }, 'io'], [740, { m: g(.4) }, 'io'], [880, {}], [900, {}]];
    add('facebook', 'The head of the f dips into the disc and springs back up', 'meta, social, network, friends, page, share, follow, logo', [
      { style: 'line', body: f(0), move: 'whole' },
      { style: 'line', line: outline(0), move: 'rise' },
      { style: 'line', tone: 2, fill: solidF(0), move: 'drop' },
      { style: 'solid', solid: f(0), move: 'whole' },
      /* the white of the f, soft, in tri */
      { style: 'solid', tones: ['tritone'], tone: 3, solid: inner(0), move: 'fill' }
    ], { rise: dip(outline), drop: dip(solidF), whole: dip(f), fill: dip(inner) });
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
      glyph([[[7.25, 10.75], [7.25, 17.5]]], { w: 2.5, move: 'land', pivot: [7.25, 17.5] }),
      fl(C(7.25, 7, 1.6), { tone: 3, move: 'drop', pivot: [7.25, 7] }),
      glyph([[[11.75, 10.75], [11.75, 17.5]], [[11.75, 13.75], ...cub([11.75, 13.75], [11.75, 9.75], [17, 9.75], [17, 14], 10).slice(1), [17, 17.5]]], { w: 2.5, move: 'arch', pivot: [11.75, 17.5] })
    ]),
    { drop: [[0, {}, 'out'], [200, { y: -2.75 }, 'in'], [380, { y: .6 }, 'out'], [500, {}], [900, {}]],
      land: [[0, {}], [360, {}, 'out'], [420, { sy: .8 }, 'io'], [540, {}], [900, {}]],
      arch: [[0, {}], [380, {}, 'io'], [500, { sy: .7 }, 'io'], [660, { sy: 1.15 }, 'io'], [820, {}], [900, {}]] });

  {
    /* a, b: the tops of the two posts */
    const N = (a, b) => {
      const l = n(a + (21.65 - a) * 3.95 / 7), r = n(a + (22 - a) * 3.1 / 7.1);
      const posts = `M6.5 ${a}L10.45 ${l}V21.65L6.5 22ZM13.55 ${b}H17.55V22L13.55 ${r}Z`;
      return [`M6.5 ${a}H10.45L13.55 ${r}V${b}H17.55V22L13.5 21.65L10.45 ${l}V21.65L6.5 22Z`, `M6.5 ${a}L10.45 ${l}M13.55 ${r}L17.55 22`, `M6.5 ${a}H10.45L17.55 22L13.5 21.65Z`, posts];
    };
    const [out, edge, ribbon, posts] = N(2, 2);
    /* bold: the posts, cut back from the ribbon */
    const cut = (a, b) => {
      const l = n(a + (21.65 - a) * 3.95 / 7 + 2.4), r = n(a + (22 - a) * 3.1 / 7.1 - 2.4);
      return `M6.5 ${n(a + 2.4)}L10.45 ${l}V21.65L6.5 22ZM13.55 ${Math.min(b, r)}H17.55V19.6L13.55 ${r}Z`;
    };
    const lines = (a, b, i) => (s, bold) => bold ? '' : N(a, b)[i];
    const heavy = (a, b, d) => (s, bold) => bold ? d(a, b) : '';
    const band = (a, b) => N(a, b)[2], steps = g => [[0, {}, 'io'], [280, { m: g(8, 2) }, 'io'], [520, {}, 'io'], [800, { m: g(2, 8) }, 'io'], [1040, {}], [1100, {}]];
    const fold = i => [[0, {}, 'io'], [280, { m: N(8, 2)[i] }, 'io'], [520, {}, 'io'], [800, { m: N(2, 8)[i] }, 'io'], [1040, {}], [1100, {}]];
    add('netflix', 'The ribbon folds down the first post and then down the second', 'streaming, movies, series, shows, video, watch, binge, logo', [
      { style: 'line', body: out, move: 'shell' },
      { style: 'line', line: lines(2, 2, 0), move: 'all' },
      { style: 'line', line: lines(2, 2, 1), move: 'edge' },
      { style: 'line', fill: heavy(2, 2, cut), move: 'stubs' },
      { style: 'line', tone: 2, fill: heavy(2, 2, band), move: 'strip' },
      { style: 'solid', solid: posts, move: 'posts' },
      { style: 'solid', tone: 2, solid: ribbon, move: 'ribbon' }
    ], {
      shell: fold(0), all: steps((a, b) => lines(a, b, 0)), edge: steps((a, b) => lines(a, b, 1)), ribbon: fold(2), posts: fold(3),
      stubs: steps((a, b) => heavy(a, b, cut)), strip: steps((a, b) => heavy(a, b, band))
    }, 1100);
  }

  {
    const up = t => spring({ y: -2 }, { y: .4 }, t, 400, 1000);
    const u = x => `M${x} 10.8V13.2C${x} 14.2 ${n(x + .7)} 14.6 ${n(x + 1.6)} 14.6C${n(x + 2.7)} 14.6 ${n(x + 3.4)} 14.1 ${n(x + 3.4)} 13.2V10.8`;
    add('hulu', 'The four letters rise in turn like levels', 'streaming, television, shows, movies, video, watch, series, logo', [
      { style: 'line', body: u(8.75) + 'Z', move: 'u', pivot: [10, 15] },
      pen('M2.8 8.8V15.2M2.8 13C2.8 11.9 3.5 11.5 4.4 11.5C5.6 11.5 6.2 12.1 6.2 13.3V15.2', 1.6, { move: 'h', pivot: [4, 15] }),
      pen(u(8.75), 1.6, { tone: 2, move: 'u', pivot: [10, 15] }),
      pen('M15 8.8V15.2', 1.6, { tone: 3, move: 'l', pivot: [15, 15] }),
      pen(u(17.8), 1.6, { move: 'u2', pivot: [19, 15] })
    ], { h: up(0), u: up(180), l: up(360), u2: up(540) }, 1000);
  }

  {
    const swing = [[0, {}], [420, {}, 'io'], [640, { sx: -1, y: -.5 }, 'io'], [860, {}], [1000, {}]];
    const m = 'M2.8 15.1V11.4C2.8 9.2 6.1 9.2 6.1 11.4V15.1M6.1 11.4C6.1 9.2 9.4 9.2 9.4 11.4V15.1';
    const a = C(13, 12.3, 2.3) + 'M15.4 9.5V15.1';
    add('hbo-max', 'The m and a hop, then the strokes of the x swing across each other', 'max, streaming, movies, shows, series, warner, video, logo', [
      { style: 'line', body: C(13, 12.3, 2.3), move: 'a', pivot: [13, 15] },
      { line: (s, b) => b ? '' : m, solid: m, width: 1.6, move: 'm', pivot: [6, 15] },
      { line: (s, b) => b ? '' : a, solid: a, width: 1.6, tone: 3, move: 'a', pivot: [13, 15] },
      { line: (s, b) => b ? '' : 'M17.6 9.6L21.6 15', solid: 'M17.6 9.6L21.6 15', width: 1.6, tone: 2, move: 'x1', pivot: [19.6, 12.3] },
      { line: (s, b) => b ? '' : 'M21.6 9.6L17.6 15', solid: 'M21.6 9.6L17.6 15', width: 1.6, tone: 2, move: 'x2', pivot: [19.6, 12.3] },
      /* bold: the letters stand a little further apart */
      ...[2.6, 5.4].flatMap(x => beads([[x, 15.1], ...cub([x, 11.4], [x, 9.2], [x + 2.8, 9.2], [x + 2.8, 11.4], 8), [x + 2.8, 15.1]], 1.8, { move: 'm', pivot: [6, 15] })),
      ...beads(arc(12.6, 12.3, 2.2, 0, 360, 20), 1.8, { tone: 3, move: 'a', pivot: [13, 15] }),
      ...beads([[14.8, 9.6], [14.8, 15.1]], 1.8, { tone: 3, move: 'a', pivot: [13, 15] }),
      ...beads([[17.6, 9.6], [21.6, 15]], 1.8, { tone: 2, move: 'x1', pivot: [19.6, 12.3] }),
      ...beads([[21.6, 9.6], [17.6, 15]], 1.8, { tone: 2, move: 'x2', pivot: [19.6, 12.3] })
    ], { m: spring({ y: -1.75 }, { y: .4 }, 0, 360, 1000), a: spring({ y: -1.75 }, { y: .4 }, 200, 360, 1000), x1: swing, x2: swing }, 1000);
  }

  {
    const click = t => [[0, {}], [t + 1, {}, 'out'], [t + 180, { y: -1.25 }, 'in'], [t + 320, { y: .5 }, 'out'], [t + 430, {}], [1000, {}]];
    const frame = box(2.4, 3.8, 21.6, 20.2, .3);
    const g = x => `M${n(x + 3.6)} 6.1H${x}V9.6H${n(x + 3.6)}V6.1V11.9H${x}`;
    /* a straight stroke as a filled bar, square in sharp */
    const bar = ([x, y], [X, Y], w, o) => ({ style: 'line', fill: (s, b) => b ? box(n(Math.min(x, X) - w / 2), n(Math.min(y, Y) - w / 2), n(Math.max(x, X) + w / 2), n(Math.max(y, Y) + w / 2), s ? 0 : w / 2) : '', ...o });
    /* each letter: its path, and the same strokes as point lists for bold */
    const let_ = (d, tone, i) => {
      const lines = d.split('M').filter(Boolean).map(part => {
        let at = [0, 0];
        const pts = [...part.matchAll(/([HVL]?)\s*([\d.]+)(?: ([\d.]+))?/g)].map(([, c, a, b]) => at = c === 'H' ? [+a, at[1]] : c === 'V' ? [at[0], +a] : [+a, +b]);
        return part.endsWith('Z') ? [...pts, pts[0]] : pts;
      });
      const o = { tone, move: 'k' + i, pivot: [12, 12] };
      return [{ line: (s, b) => b ? '' : d, solid: d, width: 1.2, ...o }, ...lines.flatMap(q => q.slice(1).map((p, j) => bar(q[j], p, 1.4, o)))];
    };
    add('gog', 'The letters of gog and com lift and click back in turn', 'games, store, galaxy, pc, gaming, library, drm, logo', [
      { line: (s, b) => b ? '' : frame, body: frame, solid: frame, width: 1.2, tone: 2 },
      { style: 'line', tone: 2, fill: (s, b) => b ? box(1.55, 2.95, 22.45, 21.05, s ? 0 : 1) + box(2.85, 4.25, 21.15, 19.75) : '' },
      ...let_(g(4.3), 1, 0),
      ...let_('M10.2 6.1H13.8V9.6H10.2Z', 1, 1),
      ...let_(g(16.1), 1, 2),
      ...let_('M7.7 14.4H4.3V18.1H7.7', 3, 0),
      ...let_('M9.6 14.4H12.9V18.1H9.6Z', 3, 1),
      ...let_('M14.9 18.1V14.4H20V18.1M17.45 14.4V18.1', 3, 2)
    ], { k0: click(0), k1: click(220), k2: click(440) }, 1000);
  }

  {
    const s = 'M6.6 10C5.6 8.9 2.8 8.9 2.8 10.7C2.8 12.6 6.8 11.8 6.8 13.8C6.8 15.6 3.8 15.8 2.5 14.6';
    const lit = t => spring({ s: 1.08, y: -.75 }, { s: .96 }, t, 360, 1000);
    add('sky', 'A light sweeps through the three letters, each swelling as it passes', 'television, broadcast, sport, news, broadband, satellite, streaming, logo', [
      pen(s, 1.8, { move: 's', pivot: [4.5, 12] }),
      pen('M9.7 6V15M13.8 9.6L10 12.4L14 15.2', 1.8, { tone: 2, move: 'k', pivot: [11.75, 12] }),
      pen('M15.2 9.8L18 15.2M21.4 9.6L18.4 16.3Q17.4 18.4 15.4 17.6', 1.8, { tone: 3, move: 'y', pivot: [18, 12] }),
      { style: 'line', body: 'M10 12.4L14 9.6V15.2Z', move: 'k', pivot: [11.75, 12] },
      { extra: true, tone: 2, move: 'glint', fill: 'M2.5 3.5L3.25 5.25L5 6L3.25 6.75L2.5 8.5L1.75 6.75L1 6L1.75 5.25Z' }
    ], { s: lit(60), k: lit(300), y: lit(540), glint: travel(1000, [60, {}], [500, { x: 9, y: -1 }], [860, { x: 17, s: 1.1 }]) }, 1000);
  }

  {
    const smile = d => `M4.4 16.5C9.2 ${n(19.6 + d)} 14.4 ${n(19.9 + d)} 19 17.3`;
    const dot = (x, y) => C(x, y, .35);
    /* lines: the same letters as point lists, drawn taller from the baseline in bold */
    const word = (d, lines, base, k, up, o) => [{ line: (s, b) => b ? '' : d, solid: d, width: 1.15, ...o },
      ...lines.flatMap(q => beads(q.map(([x, y]) => [x, n(base - (base - (up ? Math.min(y, 10.4) : y)) * k - up)]), 1.2, o))];
    const oval_ = (x, y, rx, ry, a0 = 0, a1 = 360) => arc(0, 0, 1, a0, a1, 12).map(([u, v]) => [n(x + u * rx), n(y + v * ry)]);
    const prime = [[[3, 11.2], [3, 6.2]], oval_(4.4, 7.7, 1.4, 1.6), [[7.7, 9.2], [7.7, 6.2]], [[7.7, 7.1], [8.4, 6.2], [9.3, 6.1]], [[11, 9.2], [11, 6.2]], [[10.95, 4.4], [11.05, 4.4]],
      [[12.7, 9.2], [12.7, 6.2]], [[12.7, 6.9], [13.7, 6], [14.8, 7.3], [14.8, 9.2]], [[14.8, 6.9], [15.8, 6], [16.9, 7.3], [16.9, 9.2]], [[18.6, 7.7], [21.3, 7.7], ...oval_(19.95, 7.6, 1.35, 1.6, 90, -240).slice(1)]];
    const video = [[[3, 11.6], [4.5, 14.6], [6, 11.6]], [[7.8, 14.6], [7.8, 11.6]], [[7.75, 9.9], [7.85, 9.9]], [[12.5, 9.9], [12.5, 14.6]], oval_(11.05, 13.05, 1.45, 1.6),
      [[14.3, 13.1], [17, 13.1], ...oval_(15.65, 13, 1.35, 1.6, 90, -240).slice(1)], oval_(20.2, 13.1, 1.5, 1.6)];
    add('prime-video', 'The words hop and the smile arrow stretches under them', 'amazon, prime, streaming, movies, shows, video, watch, logo', [
      { style: 'line', body: 'M3 6.8C4 5.7 5.9 5.9 5.9 7.6S4 9.4 3 8.8Z' },
      ...word('M3 11.2V6.2M3 6.8C4 5.7 5.9 5.9 5.9 7.6S4 9.4 3 8.8M7.7 9.2V6.2M7.7 7.1C8.1 6.2 8.7 6 9.3 6.1M11 9.2V6.2M12.7 9.2V6.2M12.7 6.9C13.3 5.9 14.8 5.8 14.8 7.3V9.2M14.8 6.9C15.4 5.9 16.9 5.8 16.9 7.3V9.2M18.6 7.7H21.3C21.3 5.6 18.6 5.6 18.6 7.7C18.6 9.4 20.4 9.6 21.2 8.8' + dot(11, 4.4), prime, 9.2, 1.2, 1.3, { move: 'one' }),
      ...word('M3 11.6L4.5 14.6L6 11.6M7.8 14.6V11.6M12.5 9.9V14.6M12.5 12C11.6 11.2 9.6 11.3 9.6 13.1S11.5 15 12.5 14.1M14.3 13.1H17C17 11 14.3 11 14.3 13.1C14.3 14.8 16.1 15 16.9 14.2M18.7 13.1a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0Z' + dot(7.8, 9.9), video, 14.6, 1.15, 0, { tone: 3, move: 'two' }),
      pen(smile(0), 1.4, { tone: 2, move: 'grin' }),
      pen('M17 16.6C18.6 16.1 20 16.2 20.1 16.7C20.2 17.6 19.7 18.9 19 19.6', 1.2, { tone: 2, move: 'head', pivot: [19, 17] })
    ], {
      one: spring({ y: -.9 }, { y: .3 }, 0, 400), two: spring({ y: -.75 }, { y: .3 }, 180, 400),
      grin: [[0, {}, 'io'], [420, { m: smile(1.75) }, 'io'], [640, { m: smile(-1) }, 'io'], [800, {}], [900, {}]],
      head: [[0, {}, 'io'], [420, { y: .9 }, 'io'], [640, { y: -.5 }, 'io'], [800, {}], [900, {}]]
    });
  }

  {
    const sky = 'M4 20C2.7 18.2 2 16.2 2 14C2 8.5 6.5 4 12 4S22 8.5 22 14C22 16.2 21.3 18.2 20 20C19.7 19.8 19.5 19.6 19.2 19.3C17.8 17.5 16.8 16.4 16.6 16.2C16.1 15.6 15.8 15.6 15.3 15.2L13.4 11.9C13.2 11.6 13 11.3 12.8 11.2L12.3 10.8C12.2 10.7 12.1 10.7 12 10.8L11.5 11.2L10.6 12.5L10.1 12.8L7.1 16.7L6.6 16.9L4.8 19.3C4.6 19.5 4.4 19.8 4 20Z';
    const spots = [[4.6, 15.8], [4.9, 11.4], [7.6, 8], [12, 6.4], [16.4, 8], [19.1, 11.4], [19.4, 15.8]];
    const star = ([x, y], r = 1.25) => poly([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(k => arc(x, y, k % 2 ? r * .45 : r, k * 36, k * 36, 1)[0]), .15);
    const moves = {};
    spots.forEach((_, i) => { moves['s' + i] = [[0, {}], [i * 80 + 1, {}, 'out'], [i * 80 + 160, { s: 1.35, r: 72 }, 'io'], [i * 80 + 340, { r: 72 }], [i * 80 + 341, {}], [900, {}]]; });
    add('paramount', 'The stars flare one after another round the arc over the peak', 'movies, studio, mountain, streaming, film, cinema, pictures, logo', [
      { style: 'line', line: sky, body: sky },
      { style: 'line', tone: 2, line: 'M12.2 11.6L11.2 14.2L12.8 17L12 19.8' },
      { style: 'solid', solid: sky, cuts: spots.map((c, i) => ({ d: star(c), move: 's' + i, pivot: c })) },
      { style: 'solid', tone: 2, solid: 'M12.4 12L15.4 17L18.8 20H14.2L12 14.6Z' },
      ...spots.map((c, i) => ({ style: 'line', fill: star(c, 1), tone: i % 2 ? 3 : 2, move: 's' + i, pivot: c }))
    ], moves);
  }

  {
    const p = 'M10.1 2C13.8 2 16.6 4.6 16.6 8.2C16.6 10.8 15 12.9 12.3 13.9L8.1 15.5L7 14.4V22H4.1V8C4.1 4.7 6.8 2 10.1 2ZM7 12.8L11.2 11.2C12.6 10.6 13.3 9.4 13.3 8C13.3 6.2 11.9 4.7 10.1 4.7S7 6.2 7 8Z';
    const fat = 'M9.9 2C13.8 2 16.9 4.6 16.9 8.2C16.9 11 15.2 13.1 12.4 14.1L8.3 15.7L7.4 14.8V22H3.8V8C3.8 4.7 6.5 2 9.9 2ZM7.4 12.2L11 10.8C12.2 10.3 12.9 9.3 12.9 8C12.9 6.4 11.7 5.2 10.1 5.2S7.4 6.4 7.4 8Z';
    const ys = [3.6, 6.9, 10.2, 13.6, 17, 20.4], moves = {};
    ys.forEach((_, i) => { moves['d' + i] = spring({ x: 1, s: 1.25 }, { x: -.4 }, i * 80, 400, 900); });
    add('peacock', 'The six feather dots pop out one after another beside the P', 'streaming, nbc, television, shows, movies, sport, video, logo', [
      { line: (s, b) => b ? '' : p, body: p, solid: p },
      { style: 'line', fill: (s, b) => b ? fat : '' },
      ...ys.map((y, i) => ({ fill: (s, b) => C(19.5, y, b ? 1.35 : 1.2), tone: i % 2 ? 3 : 2, move: 'd' + i, pivot: [19.5, y] }))
    ], moves);
  }

  {
    /* w lifts the wing: the leading tips of the feathers; the wing and the rest of the bird part on one chord */
    const body = 'C20.75 7.4 21 7.05 21.3 6.55Q22 5.7 21.2 6.15';
    const head = `M21.2 6.15C20.7 6.3 20.2 6.35 19.6 6.4C20.5 5.9 21 5.3 21.25 4.75Q21.6 4 21 4.45C20.4 4.75 19.7 4.95 18.9 5.1C18.1 4.3 17 3.9 15.8 3.9C13.5 3.9 11.7 5.7 11.7 8C11.7 8.3 11.7 8.6 11.8 8.9`;
    const feathers = w => `C8.4 8.8 5.4 ${n(7.1 + w / 2)} 3.4 ${n(4.6 + w)}C3 5.2 2.8 5.9 2.8 ${n(6.7 + w)}C2.8 8.1 3.5 9.35 4.6 10.1C3.9 10.1 3.4 9.95 3.1 9.8Q2.75 9.6 2.75 10.1C2.75 11.6 4.2 13.3 6.1 13.65C5.7 13.75 5.35 13.8 4.9 13.8C4.7 13.8 4.4 13.8 4.2 13.75C4.7 15.35 6.25 16.55 8.05 16.6`;
    const tail = 'C6.65 17.7 4.9 18.35 3 18.35L2.7 18.35Q1.7 18.35 2.6 18.9C3.8 19.6 5.9 20.2 8.3 20.2C15.85 20.2 19.95 13.95 19.95 8.5L19.95 8';
    const bird = w => scale(head + feathers(w) + tail + body + 'Z', .89);
    const wing = w => scale('M11.8 8.9' + feathers(w) + 'Z', .89);
    const rest = scale(head + 'L8.05 16.6' + tail + body + 'Z', .89);
    add('twitter', 'The bird beats its wing', 'tweet, social, bird, post, microblog, x, follow, logo', [
      { style: 'line', line: bird(0), body: bird(0), move: 'flap' },
      { style: 'solid', solid: wing(0), tone: 2, move: 'wing' },
      { style: 'solid', solid: rest }
    ], Object.fromEntries([['flap', bird], ['wing', wing]].map(([k, g]) => [k, [[0, {}, 'io'], [190, { m: g(4) }, 'io'], [360, { m: g(-1.5) }, 'io'], [550, { m: g(3.5) }, 'io'], [720, { m: g(-1) }, 'io'], [900, {}]]])));
  }

  {
    const shield = 'M5 2H19C20.3 2 20.6 2.6 20.6 3.7V17.4C20.6 18.6 20 19.2 19.3 19.5L13 21.8Q12 22.2 11 21.8L4.7 19.5C4 19.2 3.4 18.6 3.4 17.4V3.7C3.4 2.6 3.7 2 5 2Z';
    const tubes = (list, w) => s => list.map(q => tube(q, w)(s)).join('');
    const epic = [
      [[[8.3, 5.2], [6.3, 5.2], [6.3, 11.6], [8.3, 11.6]], [[6.95, 8.4], [8, 8.4]]],
      [[[9.9, 11.8], [9.9, 5.2], [11.3, 5.2], [11.9, 5.9], [11.9, 8.3], [11.3, 9], [10.5, 9]]],
      [[[13.8, 4.7], [13.8, 12.1]]],
      [[[17.6, 6.7], [17.4, 5.3], [16.2, 5.2], [15.6, 5.9], [15.6, 10.9], [16.2, 11.6], [17.4, 11.5], [17.6, 10.1]]]
    ];
    const games = [
      [[7.6, 13.6], [6, 13.6], [6, 15.6], [7.6, 15.6], [7.6, 14.7], [6.9, 14.7]],
      [[8.5, 15.8], [9.4, 13.5], [10.3, 15.8]],
      [[11.2, 15.8], [11.2, 13.5], [12.1, 14.7], [13, 13.5], [13, 15.8]],
      [[15.5, 13.6], [14, 13.6], [14, 15.6], [15.5, 15.6]],
      [[17.9, 13.6], [16.5, 13.6], [16.5, 14.6], [17.9, 14.6], [17.9, 15.6], [16.4, 15.6]]
    ];
    const tri = poly([[8.7, 17.5], [15.3, 17.5], [12, 18.8]], .1);
    const low = s => tubes(games, .6)(s) + tri(s);
    const cuts = [...epic.map((g, i) => ({ d: tubes(g, 1.15), move: 'e' + i })), { d: low, move: 'g' }];
    const hop = t => [[0, {}], [t + 1, {}, 'io'], [t + 160, { y: -1.25 }, 'io'], [t + 340, { y: .4 }, 'io'], [t + 470, {}], [900, {}]];
    const moves = { g: hop(360) };
    epic.forEach((_, i) => { moves['e' + i] = hop(i * 90); });
    add('epic-games', 'The letters of EPIC hop in turn and GAMES follows', 'games, store, launcher, unreal, fortnite, pc, gaming, logo', [
      { style: 'line', line: shield, body: shield },
      ...epic.map((g, i) => ({ style: 'line', tone: 2, fill: (s, b) => tubes(g, b ? 1.35 : 1.1)(s), move: 'e' + i })),
      { style: 'line', tone: 3, fill: (s, b) => tubes(games, b ? .75 : .6)(s) + tri(s), move: 'g' },
      { style: 'solid', solid: shield, cuts },
      ...cuts.map(c => ({ style: 'solid', tones: ['duotone', 'tritone'], tone: 2, solid: c.d, move: c.move }))
    ], moves);
  }

  {
    add('hacker-news', 'The arms of the Y open wide and snap back as the Y hops', 'ycombinator, news, tech, startup, forum, developer, links, logo',
      badge(rect(2, 2, 22, 22, 2.5), [
        glyph([[[7.75, 7], [12, 13]]], { w: 2.25, move: 'left', pivot: [12, 13] }),
        glyph([[[16.25, 7], [12, 13]]], { w: 2.25, move: 'right', pivot: [12, 13] }),
        glyph([[[12, 13], [12, 17.5]]], { w: 2.25, tone: 3, move: 'stem', pivot: [12, 17.5] })
      ]),
    { left: [[0, {}, 'io'], [230, { r: -32, y: 1.25 }, 'io'], [450, { r: 14, y: -1.5 }, 'io'], [640, { y: .4 }, 'io'], [800, {}], [900, {}]],
      right: [[0, {}, 'io'], [230, { r: 32, y: 1.25 }, 'io'], [450, { r: -14, y: -1.5 }, 'io'], [640, { y: .4 }, 'io'], [800, {}], [900, {}]],
      stem: [[0, {}, 'io'], [230, { sy: .72 }, 'io'], [450, { sy: 1.33, y: 0 }, 'io'], [640, { sy: .92 }, 'io'], [800, {}], [900, {}]] });
  }

  {
    const badgeBox = rect(2, 2, 22, 22, 7);
    const rim = C(12, 12, 7.25);
    const p = [[10, 16.25], [10, 8.75], [12, 8.75], ...cub([12, 8.75], [15.5, 8.75], [15.5, 13], [12, 13], 10).slice(1), [10, 13]];
    const bowl = pieces(p.slice(1), 1.8, [[p.slice(0, 2), 1.8]]);
    const letter = s => tube(p.slice(0, 2), 1.8)(s) + bowl.map(f => f(s)).join('');
    add('peerlist', 'The ring pulses inside the badge and the P pops in answer', 'developer, profile, portfolio, network, jobs, community, launch, logo', [
      { style: 'line', line: badgeBox, body: badgeBox },
      { style: 'line', tone: 3, line: rim, move: 'rim' },
      { style: 'line', tone: 2, line: P(p, 0, false), move: 'pop', pivot: [12, 12] },
      { style: 'solid', solid: badgeBox, cuts: [{ d: ring(12, 12, 8, 6.5), move: 'rim', pivot: [12, 12] }, { d: letter, move: 'pop', pivot: [12, 12] }] },
      { style: 'solid', tones: ['duotone', 'tritone'], tone: 3, solid: ring(12, 12, 8, 6.5), move: 'rim' },
      { style: 'solid', tones: ['duotone', 'tritone'], tone: 2, solid: letter, move: 'pop', pivot: [12, 12] }
    ], {
      rim: [[0, {}, 'io'], [260, { s: 1.14 }, 'io'], [480, { s: .9 }, 'io'], [660, {}], [900, {}]],
      pop: [[0, {}], [200, {}, 'io'], [340, { s: .7 }, 'io'], [540, { s: 1.2 }, 'io'], [760, {}], [900, {}]]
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
    const p = 'M9.6 4.5C11.1 4.7 12.6 5.2 14 5.7C16.6 6.6 17.6 7.8 17.6 10.3C17.6 12.9 16 13.8 14 12.9V8.2C14 7.6 14 7.05 13.4 6.9C13 6.8 13 7.2 13 7.7V19.5L9.6 18.5Z';
    const left = 'M9.1 13V14.8L5.7 15.9C5.2 16.2 5.1 16.5 5.6 16.6C6.2 16.8 6.8 16.7 7.5 16.5L9.1 16V17.6C7.2 18 5.4 17.8 3.8 17.3C2.2 16.9 2 15.9 2.7 15.5C3.3 15.1 3.8 14.8 4.4 14.6Z';
    const right = 'M13.6 14.3H13.8C14.5 14 15.2 13.8 16 13.8C17.4 13.7 18.9 13.8 20.3 14.3C21.9 14.8 22 15.5 21.7 16C21.3 16.4 20.8 16.6 20.3 16.8L13.6 19.3V17.5L18.5 15.7C19.1 15.4 19.2 15.1 18.7 15C18.1 14.8 17.4 14.9 16.8 15.1L13.6 16.2Z';
    add('playstation', 'The P lifts off and drops back while the two halves of the S part under it', 'sony, console, games, gaming, ps5, controller, play, logo', [
      mark(p, { move: 'stand' }),
      ...slim(left, { tone: 2, move: 'l' }),
      ...slim(right, { tone: 2, move: 'r' })
    ], {
      stand: [[0, {}, 'io'], [280, { y: -2 }, 'io'], [520, { y: .6 }, 'io'], [700, {}], [900, {}]],
      l: [[0, {}], [350, {}, 'io'], [520, { x: -.6, y: .6 }, 'io'], [720, {}], [900, {}]],
      r: [[0, {}], [350, {}, 'io'], [520, { x: -.1, y: .9 }, 'io'], [720, {}], [900, {}]]
    });
  }

  {
    const disc = 'M12 2C17.5 2 22 6.5 22 12S17.5 22 12 22C7.4 22 3.6 18.9 2.4 14.7L6.2 16.3C6.5 17.6 7.6 18.6 9 18.6C10.5 18.6 11.8 17.3 11.8 15.8V15.6L15.2 13.2H15.3C17.4 13.2 19.1 11.5 19.1 9.4S17.4 5.7 15.3 5.7S11.5 7.3 11.5 9.4V9.5L9.1 12.9H9C8.4 12.9 7.8 13.1 7.4 13.4L2 11.2C2.4 6.1 6.7 2 12 2Z';
    const knob = 'M7.1 16.7L8.3 17.2C9.1 17.5 10 17.1 10.3 16.3C10.7 15.5 10.3 14.6 9.5 14.3L8.2 13.8C8.7 13.6 9.3 13.6 9.8 13.8C10.3 14 10.7 14.4 10.9 14.9C11.1 15.5 11.1 16 10.9 16.6C10.5 17.6 9.2 18.2 8.2 17.7C7.7 17.5 7.3 17.1 7.1 16.7Z';
    const wheel = { move: 'wheel', pivot: [15.3, 9.4] }, crank = { move: 'crank', pivot: [15.3, 9.4] };
    add('steam', 'The crank swings on the wheel and the wheel winds up', 'games, store, valve, pc, gaming, library, engine, logo', [
      ...slim(disc),
      { style: 'line', tone: 2, line: (s, b) => b ? '' : C(15.3, 9.4, 1.9), ...wheel },
      { style: 'line', tone: 2, fill: (s, b) => b ? ring(15.3, 9.4, 2.5, 1.2) : '', ...wheel },
      { style: 'solid', tone: 2, solid: ring(15.3, 9.4, 2.6, 1.7), ...wheel },
      ...slim(knob, { tone: 3, ...crank })
    ], {
      wheel: spring({ s: .55 }, { s: 1.15 }, 150, 550),
      crank: [[0, {}, 'io'], [240, { r: -12 }, 'io'], [430, { r: 6 }, 'io'], [620, { r: -8 }, 'io'], [760, { r: 3 }, 'io'], [900, {}]]
    });
  }

  {
    const foot = scale('M11 21.9C9.5 21.7 7.9 21.2 6.6 20.3C5.5 19.6 5.2 19.3 5.2 18.7C5.2 17.5 6.5 15.4 8.8 13C10.1 11.6 11.9 10 12.1 10.1C12.4 10.2 15.4 13.1 16.6 14.5C18.3 16.7 19.1 18.4 18.7 19.2C18.4 19.8 16.5 21 15 21.5C13.8 21.8 12.3 22 11 21.9Z', .95);
    const left = scale('M3.7 17.4C2.8 16 2.3 14.6 2.1 12.6C2 11.9 2.1 11.6 2.3 10.2C2.5 8.5 3.5 6.5 4.7 5.3C5.2 4.8 5.2 4.7 5.8 5C6.6 5.2 7.4 5.7 8.6 6.9L9.3 7.5L8.9 8C7.1 10.2 5.2 13.3 4.5 15.3C4.1 16.3 3.9 17.4 4.1 17.8C4.2 18.1 4.1 18 3.7 17.4Z', .95);
    const right = scale('M20 17.7C20.1 17.2 20 16.4 19.7 15.6C19.1 13.8 17.1 10.5 15.3 8.2L14.8 7.5L15.4 6.9C16.2 6.2 16.7 5.7 17.3 5.4C17.8 5.1 18.5 4.8 18.8 4.8C19 4.8 19.6 5.5 20.1 6.2C20.9 7.3 21.5 8.6 21.8 10C22 10.9 22 12.9 21.8 13.8C21.7 14.5 21.3 15.5 21.1 16.1C20.8 16.6 20.3 17.6 20 17.9C19.9 18 19.9 18 20 17.7Z', .95);
    const cap = scale('M11.2 4.5C10.3 4.1 9.1 3.6 8.3 3.5C8.1 3.4 7.7 3.4 7.4 3.4C6.8 3.5 6.8 3.4 7.8 3C8.6 2.6 9.2 2.4 10.1 2.2C11.1 2 13 2 13.9 2.2C15 2.4 16.2 2.9 16.9 3.3L17.1 3.5L16.7 3.4C15.7 3.4 14.3 3.8 12.8 4.5C12.4 4.7 12 4.9 12 4.9C11.9 4.9 11.6 4.7 11.2 4.5Z', .95);
    const out = (x, y) => [[0, {}, 'io'], [280, { x: -x, y: -y }, 'io'], [560, { x: x / 8, y: y / 8 }, 'io'], [760, {}], [900, {}]];
    add('xbox', 'The four pieces of the ball draw together and settle', 'microsoft, console, games, gaming, controller, gamepass, sphere, logo', [
      mark(foot, { move: 'f' }),
      mark(left, { tone: 2, move: 'l' }),
      mark(right, { tone: 2, move: 'r' }),
      ...slim(cap, { tone: 3, move: 'c' })
    ], { f: out(0, 1.2), l: out(-1.2, 0), r: out(1.2, 0), c: out(0, -1.2) });
  }
}
