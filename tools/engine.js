/* Builder: icon data -> SVG string. Data format and rules: README.md. */
const n = v => +v.toFixed(3);
/* Path through points with corner radius r. A point may carry its own radius as a third value. */
function P(pts, r = 0, closed = true) {
  let d = '';
  pts.forEach((p, i) => {
    const end = !closed && (i === 0 || i === pts.length - 1);
    const k = r ? (p[2] ?? r) : 0;
    if (end || !k) { d += (i ? 'L' : 'M') + n(p[0]) + ' ' + n(p[1]); return; }
    const toward = q => {
      const dx = q[0] - p[0], dy = q[1] - p[1], len = Math.hypot(dx, dy), t = Math.min(k, len / 2) / len;
      return n(p[0] + dx * t) + ' ' + n(p[1] + dy * t);
    };
    d += (i ? 'L' : 'M') + toward(pts[(i - 1 + pts.length) % pts.length]) + 'Q' + p[0] + ' ' + p[1] + ' ' + toward(pts[(i + 1) % pts.length]);
  });
  return d + (closed ? 'Z' : '');
}
const C = (x, y, r) => `M${n(x - r)} ${y}a${r} ${r} 0 1 0 ${n(2 * r)} 0a${r} ${r} 0 1 0 ${n(-2 * r)} 0Z`;
const box = (x, y, X, Y, r = 0) => P([[x, y], [X, y], [X, Y], [x, Y]], r);
const L = (...p) => P(p, 0, false);

/* Geometry, without the DOM: path data -> subpaths of segments and sample points. ICON-RULES.md 6, 7, 14, 15. */
const hypot = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
/* An arc as centre, radii, start angle and sweep (SVG 1.1, F.6.5). */
function arcOf(p, q, [rx, ry, deg, large, sweep]) {
  rx = Math.abs(rx); ry = Math.abs(ry);
  if (!rx || !ry || (p[0] === q[0] && p[1] === q[1])) return null;
  const a = deg * Math.PI / 180, cos = Math.cos(a), sin = Math.sin(a), dx = (p[0] - q[0]) / 2, dy = (p[1] - q[1]) / 2;
  const x = cos * dx + sin * dy, y = cos * dy - sin * dx;
  const grow = Math.max(1, Math.sqrt(x * x / (rx * rx) + y * y / (ry * ry)));
  rx *= grow; ry *= grow;
  const k = (large === sweep ? -1 : 1) * Math.sqrt(Math.max(0, (rx * rx * ry * ry - rx * rx * y * y - ry * ry * x * x) / (rx * rx * y * y + ry * ry * x * x)));
  const u = k * rx * y / ry, v = -k * ry * x / rx;
  const from = Math.atan2((y - v) / ry, (x - u) / rx);
  let turn = Math.atan2((-y - v) / ry, (-x - u) / rx) - from;
  if (sweep && turn < 0) turn += 2 * Math.PI;
  if (!sweep && turn > 0) turn -= 2 * Math.PI;
  return { x: cos * u - sin * v + (p[0] + q[0]) / 2, y: sin * u + cos * v + (p[1] + q[1]) / 2, rx, ry, cos, sin, from, turn };
}
/* A segment is { k: 'L' | 'Q' | 'C' | 'A', p: [start, ...controls, end] }; an arc also has r and its centre form c. */
function pointOn(s, t) {
  if (s.k === 'A' && s.c) {
    const c = s.c, a = c.from + c.turn * t, x = c.rx * Math.cos(a), y = c.ry * Math.sin(a);
    return [c.x + c.cos * x - c.sin * y, c.y + c.sin * x + c.cos * y];
  }
  let p = s.p;
  while (p.length > 1) p = p.slice(1).map((q, i) => mix(p[i], q, t));
  return p[0];
}
/* Sample points of a subpath, `step` apart at most; at[i] says where point i lies: [segment, t]. */
function sample(sub, step = .25) {
  sub.pts = [sub.segs.length ? sub.segs[0].p[0] : sub.start]; sub.at = [[0, 0]];
  sub.segs.forEach((s, i) => {
    let rough = 0;
    if (s.c) rough = Math.abs(s.c.turn) * Math.max(s.c.rx, s.c.ry);
    else for (let j = 1; j < s.p.length; j++) rough += hypot(s.p[j - 1], s.p[j]);
    const count = Math.max(1, Math.min(96, Math.ceil(rough / step)));
    for (let j = 1; j <= count; j++) { sub.pts.push(pointOn(s, j / count)); sub.at.push([i, j / count]); }
  });
  sub.len = sub.pts.reduce((sum, p, i) => sum + (i ? hypot(sub.pts[i - 1], p) : 0), 0);
  return sub;
}
const ARG_COUNT = { M: 2, L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, T: 2, A: 7, Z: 0 };
const BAD = {};
/* Every command, absolute and relative. Returns subpaths: { segs, closed, pts, at, len }. */
function flatten(d, step) {
  const subs = [];
  let i = 0, cmd = '', cur = [0, 0], start = [0, 0], sub = null, cubic = null, quad = null;
  const skip = () => { while (i < d.length && ' ,\n\t'.includes(d[i])) i++; };
  const number = () => { skip(); const m = /^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?/i.exec(d.slice(i, i + 32)); if (!m) throw BAD; i += m[0].length; return +m[0]; };
  const flag = () => { skip(); return +d[i++]; };
  const open = () => { if (!sub) { sub = { segs: [], closed: false, start: cur }; subs.push(sub); } };
  const add = (k, ...p) => { open(); sub.segs.push({ k, p: [cur, ...p] }); cur = p[p.length - 1]; };
  /* Bad path data ends the path where it goes wrong, as in a browser; check.py names such icons. */
  try { while (skip(), i < d.length) {
    if (/[a-z]/i.test(d[i])) cmd = d[i++];
    const up = cmd.toUpperCase(), rel = cmd !== up, ox = rel ? cur[0] : 0, oy = rel ? cur[1] : 0;
    const point = () => { const x = number() + ox, y = number() + oy; return [x, y]; };
    const mirror = c => c ? [2 * cur[0] - c[0], 2 * cur[1] - c[1]] : cur;
    let nextCubic = null, nextQuad = null;
    if (!(up in ARG_COUNT)) throw BAD;
    if (up === 'M') { cur = start = point(); sub = null; open(); cmd = rel ? 'l' : 'L'; }
    else if (up === 'Z') {
      open(); sub.closed = true;
      if (hypot(cur, start) > 1e-6) sub.segs.push({ k: 'L', p: [cur, start], z: true });
      cur = start; sub = null; cmd = '';
    }
    else if (up === 'L') add('L', point());
    else if (up === 'H') add('L', [number() + ox, cur[1]]);
    else if (up === 'V') add('L', [cur[0], number() + oy]);
    else if (up === 'C') { const a = point(), b = point(), c = point(); add('C', a, b, c); nextCubic = b; }
    else if (up === 'S') { const a = mirror(cubic), b = point(), c = point(); add('C', a, b, c); nextCubic = b; }
    else if (up === 'Q') { const a = point(), b = point(); add('Q', a, b); nextQuad = a; }
    else if (up === 'T') { const a = mirror(quad), b = point(); add('Q', a, b); nextQuad = a; }
    else {
      const r = [number(), number(), number(), flag(), flag()], from = cur, to = point(), c = arcOf(from, to, r);
      add(c ? 'A' : 'L', to);
      if (c) Object.assign(sub.segs[sub.segs.length - 1], { r, c });
    }
    cubic = nextCubic; quad = nextQuad;
  } } catch (e) { if (e !== BAD) throw e; }
  for (const s of subs) {
    sample(s, step);
    s.closed ||= s.segs.length > 0 && hypot(s.pts[0], s.pts[s.pts.length - 1]) < .02;
  }
  return subs.filter(s => s.segs.length);
}
const toPath = subs => subs.map(s => {
  const f = p => `${n(p[0])} ${n(p[1])}`;
  return 'M' + f(s.segs[0].p[0]) + s.segs.map(g => g.z ? '' : g.k === 'A'
    ? `A${n(g.r[0])} ${n(g.r[1])} ${n(g.r[2])} ${g.r[3]} ${g.r[4]} ${f(g.p[1])}`
    : g.k + g.p.slice(1).map(f).join(' ')).join('') + (s.segs.some(g => g.z) ? 'Z' : '');
}).join('');

/* Distance from a point to a polyline, with the nearest point and the direction of the line there. */
function nearestOn(pts, q) {
  let best = { d: Infinity };
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], dx = pts[i][0] - a[0], dy = pts[i][1] - a[1], l = dx * dx + dy * dy;
    const t = l ? Math.max(0, Math.min(1, ((q[0] - a[0]) * dx + (q[1] - a[1]) * dy) / l)) : 0;
    const p = [a[0] + dx * t, a[1] + dy * t], d = hypot(p, q);
    if (d < best.d) best = { d, p, u: l ? [dx / Math.sqrt(l), dy / Math.sqrt(l)] : [0, 0] };
  }
  return best;
}
/* Even-odd: is the point inside this outline? */
function inside(pts, q) {
  let odd = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const a = pts[i], b = pts[j];
    if ((a[1] > q[1]) !== (b[1] > q[1]) && q[0] < a[0] + (b[0] - a[0]) * (q[1] - a[1]) / (b[1] - a[1])) odd = !odd;
  }
  return odd;
}
/* The depth of each subpath: how many others hold more than half of its points. bad: two of them overlap in part.
   `bodies`: so many subpaths are the body; a later one that reaches into a body is a hole even when most of it sticks out. */
const ANALYSED = new Map();
function analyse(d, bodies) {
  const key = (bodies ?? '') + ':' + d;
  let found = ANALYSED.get(key);
  if (found) return found;
  const subs = flatten(d, .3);
  const boxes = subs.map(s => { const x = s.pts.map(p => p[0]), y = s.pts.map(p => p[1]); return [Math.min(...x), Math.min(...y), Math.max(...x), Math.max(...y)]; });
  const depth = subs.map(() => 0), pairs = [];
  /* [share of a's points inside b, some strictly inside, some strictly outside] */
  const relate = (a, b) => {
    let held = 0, ins = false, out = false;
    for (const p of a.pts) {
      const is = inside(b.pts, p);
      if (is) held++;
      if (!(is ? ins : out) && nearestOn(b.pts, p).d > .08) is ? ins = true : out = true;
    }
    return [held / a.pts.length, ins, out];
  };
  for (let i = 0; i < subs.length; i++) for (let j = i + 1; j < subs.length; j++) {
    const a = boxes[i], b = boxes[j];
    if (a[0] >= b[2] || b[0] >= a[2] || a[1] >= b[3] || b[1] >= a[3]) continue;
    const ab = relate(subs[i], subs[j]), ba = relate(subs[j], subs[i]);
    if (ab[0] > .5) depth[i]++;
    if (ba[0] > .5) depth[j]++;
    if (ab[1] && ab[2] || ba[1] && ba[2]) pairs.push([i, j]);
  }
  if (bodies !== undefined) for (const [i, j] of pairs) if (i < bodies && j >= bodies && !depth[j]) depth[j] = 1;
  /* Two holes that overlap are one cut: both take the lower depth. */
  for (let again = true; again;) {
    again = false;
    for (const [i, j] of pairs) {
      const low = Math.min(depth[i], depth[j]);
      if (low && depth[i] !== depth[j]) { depth[i] = depth[j] = low; again = true; }
    }
  }
  found = { subs, depth, bad: pairs.length > 0 };
  ANALYSED.set(key, found);
  return found;
}
/* A filled path for solid. Even-odd alone would ink the place where two holes overlap again: such a path is
   painted through a mask, the layers in depth order. rim: an outline stroke that the holes cut as well.
   clip: { d, rim } keeps the paint inside that body. Returns one element. */
function fillSolid(d, colour, id, bodies, rim, clip) {
  const filled = x => `<path d="${x}" fill="${colour}" fill-rule="evenodd"/>`;
  const masked = content => {
    const name = id();
    return `<mask id="${name}" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">${content}</mask>` +
      `<path d="M0 0H24V24H0Z" fill="${colour}" mask="url(#${name})"/>`;
  };
  const white = (x, width) => `<path d="${x}" fill="#fff"/>` + (width ? `<path d="${x}" stroke="#fff" stroke-width="${width}"/>` : '');
  const { subs, depth, bad } = analyse(d, bodies);
  const deep = Math.max(0, ...depth);
  const layers = from => subs.map((s, i) => [depth[i], toPath([s])]).filter(x => x[0] >= from).sort((a, b) => a[0] - b[0])
    .map(([k, x]) => `<path d="${x}" fill="${k % 2 ? '#000' : '#fff'}"/>`).join('');
  if (clip) {
    const name = id();
    return `<mask id="${name}" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">${white(clip.d, clip.rim)}</mask>` +
      `<g mask="url(#${name})">${fillSolid(d, colour, id)}</g>`;
  }
  if (rim) {
    const base = subs.map((s, i) => depth[i] ? '' : toPath([s])).join('');
    return masked(`<path d="${base}" fill="#fff"/><path d="${rim.d}" stroke="#fff" stroke-width="${rim.width}"/>` + layers(1));
  }
  if (!bad) return filled(d);
  if (!deep) return subs.map(s => filled(toPath([s]))).join('');
  return masked(layers(0));
}
/* True when a hole in `rest` reaches the centre line of the outline d, or past it. */
function cutsRim(d, rest) {
  const body = flatten(d, .3);
  /* a hole that starts inside and has a point on or beyond the outline */
  const within = p => body.filter(b => inside(b.pts, p)).length % 2 === 1;
  return flatten(rest, .3).some(h => h.pts.some(within) && h.pts.some(p => !within(p) || body.some(b => nearestOn(b.pts, p).d < .05)));
}

/* Line ends (ICON-RULES.md 6 to 8). `paths` are the lines of one drawing, drawn in one style. */
const reverse = sub => {
  sub.segs = sub.segs.map(g => {
    const out = { k: g.k, p: [...g.p].reverse() };
    if (g.k === 'A') { out.r = [...g.r.slice(0, 4), g.r[4] ? 0 : 1]; out.c = { ...g.c, from: g.c.from + g.c.turn, turn: -g.c.turn }; }
    return out;
  }).reverse();
  return sample(sub);
};
const endOf = s => s.pts[s.pts.length - 1];
const headingOf = s => {
  const b = endOf(s);
  for (let i = s.pts.length - 2; i >= 0; i--) {
    const l = hypot(s.pts[i], b);
    if (l > .05) return [(b[0] - s.pts[i][0]) / l, (b[1] - s.pts[i][1]) / l];
  }
  return [0, 0];
};
const cross = (a, b) => a[0] * b[1] - a[1] * b[0];
/* Where the piece a-b meets the piece c-e: the share of a-b, or null. */
function meet(a, b, c, e) {
  const r = [b[0] - a[0], b[1] - a[1]], s = [e[0] - c[0], e[1] - c[1]], k = cross(r, s);
  if (Math.abs(k) < 1e-9) return null;
  const w = [c[0] - a[0], c[1] - a[1]], t = cross(w, s) / k, u = cross(w, r) / k;
  return t >= 0 && t <= 1 && u >= -1e-6 && u <= 1 + 1e-6 ? t : null;
}
/* Moves the last point of a subpath to q, and the control next to it by as much. */
function moveEnd(sub, q) {
  const g = sub.segs[sub.segs.length - 1], last = g.p.length - 1, by = [q[0] - g.p[last][0], q[1] - g.p[last][1]];
  g.p = [...g.p];
  if (last > 1) g.p[last - 1] = [g.p[last - 1][0] + by[0], g.p[last - 1][1] + by[1]];
  g.p[last] = q;
  if (g.k === 'A') { g.c = arcOf(g.p[0], q, g.r); if (!g.c) g.k = 'L'; }
  sample(sub);
}
/* Ends the subpath at share t of segment i (de Casteljau for curves, the shorter sweep for arcs). */
function cutAt(sub, i, t, q) {
  sub.segs = sub.segs.slice(0, i + 1);
  const g = sub.segs[i];
  if (g.k === 'A') {
    const turn = g.c.turn * t;
    g.r = [g.c.rx, g.c.ry, g.r[2], Math.abs(turn) > Math.PI ? 1 : 0, g.r[4]];
    g.c = { ...g.c, turn };
    g.p = [g.p[0], q];
  } else {
    let p = g.p;
    const left = [p[0]];
    while (p.length > 1) { p = p.slice(1).map((x, j) => mix(p[j], x, t)); left.push(p[0]); }
    left[left.length - 1] = q;
    g.p = left;
  }
  delete g.z;
  sample(sub);
}
const openSubs = subs => subs.filter(s => !s.closed && s.len >= 1.5);
/* The nearest other line to an end. */
function nearestLine(subs, s) {
  let best = { d: Infinity };
  for (const o of subs) {
    if (o === s || o.len < .1) continue;
    const found = nearestOn(o.pts, endOf(s));
    if (found.d < best.d) best = { ...found, o };
  }
  return best;
}
/* An end that meets nothing keeps 2.5 from every other line (ICON-RULES.md 8): it is drawn back by 2 at most, and where 2.5 cannot be had, to the clearest point on the way. */
function spaceEnd(subs, s) {
  const near = nearestLine(subs, s).d;
  if (near <= .02 || near >= 2.5) return;
  const others = subs.filter(o => o !== s && o.len >= .1);
  let back = 0, best = null, most = near + .4;
  for (let i = s.pts.length - 2; i > 0; i--) {
    back += hypot(s.pts[i + 1], s.pts[i]);
    if (back > 2 || s.len - back < Math.max(2, s.len * .5)) break;
    const clear = Math.min(...others.map(o => nearestOn(o.pts, s.pts[i]).d));
    if (clear > most) { most = clear; best = i; }
    if (clear >= 2.5) break;
  }
  if (best !== null) cutAt(s, s.at[best][0], s.at[best][1], s.pts[best]);
}
/* True when moving the end to q would turn a straight last piece by more than 3 degrees. */
function tilts(s, q) {
  const g = s.segs[s.segs.length - 1];
  if (g.p.length !== 2 || g.k === 'A') return false;
  const u = headingOf(s), v = [q[0] - g.p[0][0], q[1] - g.p[0][1]], l = Math.hypot(v[0], v[1]);
  return l < .05 || Math.abs(cross(u, v)) / l > .052 || u[0] * v[0] + u[1] * v[1] < 0;
}

function mendEnd(subs, s, max) {
  const E = endOf(s), near = nearestLine(subs, s);
  if (near.d <= .02) return;
  /* crosses a line and goes on a little: cut there */
  let back = 0;
  for (let i = s.pts.length - 1; i > 0 && back <= max; i--) {
    const a = s.pts[i], b = s.pts[i - 1], l = hypot(a, b);
    let first = null;
    for (const o of subs) if (o !== s && o.len >= .1) for (let j = 1; j < o.pts.length; j++) {
      const t = meet(a, b, o.pts[j - 1], o.pts[j]);
      if (t !== null && (first === null || t < first)) first = t;
    }
    if (first !== null && back + first * l <= max && back + first * l > .02) {
      const [seg, hi] = s.at[i], lo = s.at[i - 1][0] === seg ? s.at[i - 1][1] : 0;
      if (s.len - back - first * l >= .5) cutAt(s, seg, hi - (hi - lo) * first, mix(a, b, first));
      return;
    }
    back += l;
  }
  if (near.d > max) return;
  const u = headingOf(s);
  /* a line alongside, or the next dash of the same line, is not one to run into */
  if (Math.abs(cross(u, near.u)) < .3) return;
  const reach = max > 1 ? 2.2 : max, far = [E[0] + u[0] * reach, E[1] + u[1] * reach];
  let along = null;
  for (const o of subs) if (o !== s && o.len >= .1) for (let j = 1; j < o.pts.length; j++) {
    const t = meet(E, far, o.pts[j - 1], o.pts[j]);
    if (t !== null && (along === null || t < along)) along = t;
  }
  /* a straight line keeps its direction: it is not pulled aside to reach a line next to it */
  if (along === null && near.d > .3 && tilts(s, near.p)) return;
  moveEnd(s, along === null ? near.p : mix(E, far, along));
}
/* Two open ends close to each other that are meant to be one point get the same point. */
function joinEnds(subs, a, b, max) {
  const A = endOf(a), B = endOf(b), d = hypot(A, B);
  if (d <= .02 || d > max || nearestLine(subs.filter(s => s !== b), a).d <= .02 || nearestLine(subs.filter(s => s !== a), b).d <= .02) return;
  const u = headingOf(a), v = headingOf(b), k = cross(u, v);
  let q = mix(A, B, .5);
  if (Math.abs(k) >= .3) {
    const t = cross([B[0] - A[0], B[1] - A[1]], v) / k, at = [A[0] + u[0] * t, A[1] + u[1] * t], reach = max > 1 ? 2.2 : max;
    if (hypot(at, A) <= reach && hypot(at, B) <= reach) q = at;
  } else if (u[0] * v[0] + u[1] * v[1] > 0 || Math.abs(cross(u, [B[0] - A[0], B[1] - A[1]])) > .2) return; /* side by side */
  else if (d > .5) return; /* a gap between dashes */
  moveEnd(a, q); moveEnd(b, q);
}
/* paths in, paths out; only a changed path is written anew. free[i]: leave that path's ends alone. */
function mend(paths, max = 1.6, free = []) {
  const groups = paths.map(d => flatten(d)), subs = groups.flat();
  const before = groups.map(g => toPath(g));
  const loose = openSubs(subs).filter(s => !free[groups.findIndex(g => g.includes(s))]);
  /* every end once: the subpath as it is, then turned round */
  const ends = () => loose.forEach(s => { mendEnd(subs, s, max); reverse(s); mendEnd(subs, s, max); reverse(s); });
  loose.forEach((a, i) => loose.slice(i + 1).forEach(b => {
    for (const turnA of [false, true]) for (const turnB of [false, true]) {
      const d = hypot(turnA ? a.pts[0] : endOf(a), turnB ? b.pts[0] : endOf(b));
      if (d <= .02 || d > max) continue;
      if (turnA) reverse(a);
      if (turnB) reverse(b);
      joinEnds(subs, a, b, max);
      if (turnB) reverse(b);
      if (turnA) reverse(a);
    }
  }));
  ends();
  if (max > 1) loose.forEach(s => { spaceEnd(subs, s); reverse(s); spaceEnd(subs, s); reverse(s); });
  return paths.map((d, i) => { const out = toPath(groups[i]); return out === before[i] ? d : out; });
}
/* The ends that are still wrong: 0.02 to 2.5 away from the nearest line. Returns { d, p }. A line may reach past a line it touches, as the top of an hourglass does. */
function looseEnds(paths, free = []) {
  const groups = paths.map(d => flatten(d)), subs = groups.flat(), out = [];
  for (const s of openSubs(subs)) {
    if (free[groups.findIndex(g => g.includes(s))]) continue;
    for (let turn = 0; turn < 2; turn++, reverse(s)) {
      if (nearestLine(subs, s).d <= .02) continue;
      const { d } = nearestLine(subs.filter(o => o === s || !s.pts.some(p => nearestOn(o.pts, p).d <= .15)), s);
      if (d < 2.5) out.push({ d, p: endOf(s).map(n) });
    }
  }
  return out;
}
/* The line parts of an icon that one style draws, with their geometry. */
function linesOf(ic, sharp, bold, tone) {
  const out = [];
  const walk = parts => {
    for (const p of parts) {
      if (p.parts) walk(p.parts);
      else if (p.line && !p.extra && p.style !== 'solid' && (!p.tones || p.tones.includes(tone)))
        out.push({ p, d: typeof p.line === 'function' ? p.line(sharp, bold) : p.line });
    }
  };
  walk(ic.parts);
  return out;
}
/* A brand's shape must not change: only the smallest slips are mended in a logo. */
let CATEGORY = null;
const isLogo = name => {
  CATEGORY ||= new Map(typeof LIST === 'undefined' ? [] : LIST);
  return (CATEGORY.get(name) || '').endsWith(' logos');
};
const MENDED = new WeakMap();
function mended(ic, sharp, bold, tone) {
  let cache = MENDED.get(ic);
  if (!cache) MENDED.set(ic, cache = {});
  const key = [sharp, bold, tone].join();
  if (!cache[key]) {
    const lines = linesOf(ic, sharp, bold, tone);
    const out = mend(lines.map(l => l.d), isLogo(ic.name) ? .8 : 1.6, lines.map(l => l.p.free));
    cache[key] = new Map(lines.map((l, i) => [l.p, out[i]]));
  }
  return cache[key];
}

/* A bar w wide along a polyline, as a closed outline: a groove that can be cut out of a solid shape, or a line of its own width. */
function slot(pts, w = 1) {
  const h = w / 2, dir = i => { const [a, b] = [pts[i], pts[i + 1]], len = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / len, (b[1] - a[1]) / len]; };
  const side = s => pts.map((p, i) => {
    const a = dir(Math.max(i - 1, 0)), b = dir(Math.min(i, pts.length - 2));
    const k = s * h / Math.max(1 + a[0] * b[0] + a[1] * b[1], .5);
    const end = i === 0 ? -h : i === pts.length - 1 ? h : 0;
    return [p[0] - (a[1] + b[1]) * k + a[0] * end, p[1] + (a[0] + b[0]) * k + a[1] * end];
  });
  return P([...side(1), ...side(-1).reverse()]);
}
/* Points along a quadratic or cubic curve, for slot. */
const bend = (...c) => Array.from({ length: 11 }, (_, i) => {
  let p = c;
  while (p.length > 1) p = p.slice(1).map((q, j) => [p[j][0] + (q[0] - p[j][0]) * i / 10, p[j][1] + (q[1] - p[j][1]) * i / 10]);
  return p[0];
});
/* Points of the strokes after their ends are mended against the outline d and each other; an end that lies on
   the outline is lengthened by 1.25, so that its groove cuts through the edge. */
function grooves(d, lines) {
  const path = pts => pts.map((p, i) => (i ? 'L' : 'M') + n(p[0]) + ' ' + n(p[1])).join('');
  const body = flatten(d);
  return mend([d, ...lines.map(path)]).slice(1).map(x => {
    const s = flatten(x, 100)[0], pts = [s.segs[0].p[0], ...s.segs.map(g => g.p[g.p.length - 1])];
    for (let turn = 0; turn < 2; turn++, pts.reverse()) {
      const [a, b] = [pts[pts.length - 2], pts[pts.length - 1]], l = hypot(a, b);
      if (l && body.some(o => nearestOn(o.pts, b).d < .05)) pts[pts.length - 1] = [b[0] + (b[0] - a[0]) / l * 1.25, b[1] + (b[1] - a[1]) / l * 1.25];
    }
    return pts;
  });
}
/* A filled body with inner lines: drawn in line styles, cut out in solid, strong again in solid duo. */
const carved = (shape, lines, more = {}) => {
  const at = (sharp, bold) => typeof shape === 'function' ? shape(sharp, bold) : shape;
  /* a string stays a string: source files pass these parts on */
  const groove = i => typeof shape === 'function' ? (sharp, bold) => slot(grooves(at(sharp, bold), lines)[i], 1.1) : slot(grooves(shape, lines)[i], 1.1);
  return [
    { line: shape, body: shape, solid: shape, cuts: lines.map((l, i) => ({ d: groove(i) })), ...more },
    ...lines.map(l => ({ line: P(l, 0, false), tone: 2 })),
    ...lines.map((l, i) => ({ solid: groove(i), body: shape, rim: 0, style: 'solid', tone: 2, tones: ['duotone'] }))
  ];
};

const ICONS = [];
const icon = def => ICONS.push(def);

const WEIGHTS = [['thin', 'Thin', 1], ['line', 'Line', 1.5], ['bold', 'Bold', 2.5], ['solid', 'Solid', 0]];
const ORDER = [WEIGHTS[1], WEIGHTS[0], WEIGHTS[2], WEIGHTS[3]];
const CORNERS = ['rounded', 'sharp'];
const TONES = [['normal', 'Normal'], ['duotone', 'Duo']];
const VARIANTS = ORDER.flatMap(w => CORNERS.flatMap(c => TONES.map(t => [w, c, t[0]])));
/* Without an accent, duo softens the body behind the lines and tone 1 in solid. */
const SOFT = { line: .25, solid: .35 };

/* colours: null, or { main, accent } (each a colour or null). */
function svg(ic, weight, corner, tone, size = 24, colours = null) {
  const sharp = corner === 'sharp', solid = !weight[2], bold = weight[0] === 'bold';
  const geo = g => typeof g === 'function' ? g(sharp, bold) : g;
  const duo = tone === 'duotone', { main, accent } = colours || {};
  const ink = main || 'currentColor';
  /* In solid duo tone 1 is the soft part: an accent paints it at full strength. */
  const paint = t => accent && solid && duo && t === 1 ? accent : ink;
  const alpha = t => solid && duo && t === 1 && !accent ? SOFT.solid : 1;

  const layers = { fill: [], 1: [], 2: [], 3: [] };
  let serial = 0;
  const id = () => `${ic.name}-${weight[0]}-${corner}-${tone}-${++serial}`;
  const lines = solid ? null : mended(ic, sharp, bold, tone);
  const filledAt = []; /* solid paths so far, so that an outline stroke can join the fill it belongs to */
  const walk = parts => {
    for (const p of parts) {
      if (p.parts) { walk(p.parts); continue; }
      if (p.extra || (p.tones && !p.tones.includes(tone)) || (p.style && p.style !== (solid ? 'solid' : 'line'))) continue;
      const t = (solid ? p.solidTone : null) ?? p.tone ?? 1;
      /* Line styles with an accent: a 'lit' part takes the accent, in place of a 'halo' body that would only ring it. */
      const colour = p.lit && !solid && duo && accent ? accent : paint(t);
      const filled = d => `<path d="${d}" fill="${colour}" fill-rule="evenodd"/>`;
      const stroked = (d, width) => `<path d="${d}" stroke="${colour}"${width ? ` stroke-width="${width}"` : ''}/>`;
      if (p.fill && geo(p.fill)) layers[t].push(solid ? fillSolid(geo(p.fill), colour, id) : filled(geo(p.fill)));
      if (solid) {
        if (!p.solid) continue;
        let d = geo(p.solid);
        const cuts = (p.cuts || []).filter(c => !c.extra).map(c => geo(c.d)).join('');
        const bodies = cuts ? flatten(d, .3).length : undefined;
        d += cuts;
        if (p.width) {
          /* join(outline, holes) filled and then the outline stroked: a groove that reaches the edge cuts the stroke too */
          const under = filledAt.find(f => f.t === t && f.d.length > d.length && f.d.startsWith(d));
          if (under && cutsRim(d, under.d.slice(d.length)))
            layers[t][under.i] = fillSolid(under.d, colour, id, flatten(d, .3).length, { d, width: p.width });
          else layers[t].push(stroked(d, p.width));
        } else {
          filledAt.push({ t, d, i: layers[t].length });
          const clip = p.body && p.rim !== undefined && cutsRim(geo(p.body), d) ? { d: geo(p.body), rim: p.rim } : null;
          layers[t].push(fillSolid(d, colour, id, bodies, null, clip));
        }
      } else {
        if (p.body && duo && !(p.halo && accent)) layers.fill.push(`<path d="${geo(p.body)}" fill="${accent || ink}"/>`);
        if (p.line) layers[t].push(stroked(lines.get(p) ?? geo(p.line), bold && p.boldWidth));
      }
    }
  };
  walk(ic.parts);

  const layer = (items, opacity) => !items.length ? '' : opacity < 1 ? `<g opacity="${opacity}">${items.join('')}</g>` : items.join('');
  let body = solid ? '' : layer(layers.fill, accent ? 1 : SOFT.line);
  for (const t of solid ? [1, 2, 3] : [3, 2, 1]) body += layer(layers[t], alpha(t));
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none"` +
    (solid ? '' : ` stroke-width="${weight[2]}"`) +
    ` stroke-linecap="${sharp ? 'butt' : 'round'}" stroke-linejoin="${sharp ? 'miter' : 'round'}">${body}</svg>`;
}
