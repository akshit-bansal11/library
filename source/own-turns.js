/* Turning and moving. Straight ones share the arrow kit; loops are true arcs with the same two-stroke head. */
{
  const { halo, S } = ARROWKIT;
  const put = (name, keys, soft, strong, extra = []) => icon({ name, src: 'own', keys,
    parts: [halo([...soft, ...strong]), S(soft, 1), S(strong, 2), extra].flat(Infinity) });
  const map = (groups, f) => groups.map(g => g.map(line => line.map(p => f(p).map(n))));
  const mirrorX = ([x, y]) => [24 - x, y], mirrorY = ([x, y]) => [x, 24 - y], quarter = ([x, y]) => [24 - y, x];

  /* ---------- sort and swap ---------- */
  const sort = [
    [[[7.5, 20], [7.5, 4]], [[3.5, 8], [7.5, 4], [11.5, 8]]],
    [[[16.5, 4], [16.5, 20]], [[12.5, 16], [16.5, 20], [20.5, 16]]]
  ];
  const swap = map(sort, quarter);
  put('sort', 'sort, order, ascending, descending, arrange, up, down', ...sort);
  put('sort-flipped', 'sort, order, reverse, arrange, down, up, flipped', ...map(sort, mirrorX));
  put('swap', 'swap, exchange, trade, switch, transfer, reverse, right, left', ...swap);
  put('swap-flipped', 'swap, exchange, trade, switch, transfer, left, right, flipped', ...map(swap, mirrorX));

  /* ---------- axes ---------- */
  const axes = [
    [[[6, 3], [6, 18], [21, 18]]],
    [[[2.5, 6.25], [6, 2.75], [9.5, 6.25]], [[17.75, 14.5], [21.25, 18], [17.75, 21.5]]]
  ];
  for (const [name, f, words] of [
    ['direction', p => p, 'up, right'],
    ['direction-up-left', mirrorX, 'up, left'],
    ['direction-down-right', mirrorY, 'down, right'],
    ['direction-down-left', p => mirrorX(mirrorY(p)), 'down, left']
  ]) put(name, `direction, axis, axes, orientation, heading, ${words}`, ...map(axes, f));

  /* ---------- four ways ---------- */
  const move = (r, angle) => {
    const a = angle * Math.PI / 180;
    const turn = ([x, y]) => [12 + x * Math.cos(a) - y * Math.sin(a), 12 + x * Math.sin(a) + y * Math.cos(a)];
    return map([
      [[[-r, 0], [r, 0]], [[0, -r], [0, r]]],
      [0, 1, 2, 3].map(i => [[r - 3.5, -3.5], [r, 0], [r - 3.5, 3.5]].map(([x, y]) => [[x, y], [-y, x], [-x, -y], [y, -x]][i]))
    ], turn);
  };
  put('move', 'move, drag, four way, compass, navigate, position, arrows, pan', ...move(9.75, 0));
  put('move-diagonal', 'move, drag, diagonal, four way, resize, expand, arrows, pan', ...move(12.25, 45));

  /* ---------- loops ---------- */
  const R = 8;
  const polar = (a, r = R) => [12 + r * Math.cos(a * Math.PI / 180), 12 + r * Math.sin(a * Math.PI / 180)];
  /* Right-angle head, arms 4.75, at the clockwise end (angle a) of an arc. */
  const tip = a => {
    const [x, y] = polar(a);
    const arm = turn => { const h = (a + 90 + turn) * Math.PI / 180; return [x - 4.75 * Math.cos(h), y - 4.75 * Math.sin(h)]; };
    return [arm(45), [x, y], arm(-45)];
  };
  /* arcs: [from, to, tone, head?], angles clockwise from three o'clock. */
  const loop = (name, keys, arcs, mirror) => {
    const pts = arcs.flatMap(([a, b, , head]) => [...Array((b - a) / 5 + 1).keys()].map(i => polar(a + i * 5)).concat(head ? tip(b) : []));
    const [dx, dy] = [0, 1].map(i => 12 - (Math.min(...pts.map(p => p[i])) + Math.max(...pts.map(p => p[i]))) / 2);
    const at = ([x, y]) => [n(mirror ? 24 - x - dx : x + dx), n(y + dy)];
    const way = mirror ? 0 : 1;
    const arc = (r, a, b) => `${at(polar(a, r)).join(' ')}A${r} ${r} 0 ${b - a > 180 ? 1 : 0} ${way} ${at(polar(b, r)).join(' ')}`;
    const parts = [];
    for (const [a, b, tone, head] of arcs) {
      const out = n(R + 2.2), back = n(R - 2.2);
      parts.push({ body: `M${arc(out, a, b)}L${at(polar(b, back)).join(' ')}A${back} ${back} 0 ${b - a > 180 ? 1 : 0} ${1 - way} ${at(polar(a, back)).join(' ')}Z` });
      for (const end of [a, b]) parts.push({ body: sharp => sharp ? '' : C(...at(polar(end)), 2.2) });
      const d = 'M' + arc(R, a, b);
      parts.push({ line: d, solid: d, width: 3.3, tone });
      if (head) {
        const h = tip(b).map(at);
        parts.push(halo([h]), S([h], tone));
      }
    }
    icon({ name, src: 'own', keys, parts: parts.flat(Infinity) });
  };
  const refresh = [[20, 170, 1], [170, 315, 2, true]];
  loop('refresh', 'refresh, reload, renew, sync, retry, rotate, clockwise, update', refresh);
  loop('refresh-ccw', 'refresh, reload, renew, retry, rotate, anticlockwise, counterclockwise, reset', refresh, true);
  const cycle = [[190, 320, 1, true], [10, 140, 2, true]];
  loop('iteration-cw', 'iteration, cycle, repeat, loop, sync, process, clockwise, recycle', cycle);
  loop('iteration-ccw', 'iteration, cycle, repeat, loop, sync, anticlockwise, counterclockwise, return', cycle, true);
}

/* Arrows in a circle, two heads, corners, U-turns, branches, scrolling, undo and rotate. */
{
  const { halo, S } = ARROWKIT;
  const DIRS = ['up', 'up-right', 'right', 'down-right', 'down', 'down-left', 'left', 'up-left'];
  const add = (name, keys, ...parts) => icon({ name, src: 'own', keys, parts: parts.flat(Infinity) });
  /* Strokes turned round (0,0) and set on the middle of the grid. */
  const place = (lines, angle) => {
    const a = angle * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
    return lines.map(l => l.map(([x, y]) => [n(12 + x * c - y * s), n(12 + x * s + y * c)]));
  };
  /* The outline of an arrow 2 wide pointing right, tip at t: for holes and strong marks in solid. */
  const head = (t, a, w = 1) => {
    const end = t - a - 1.41 * w, up = 1.41 * w - a;
    return [[t - 3.83 * w, -w], [end, up], [t - a, -a], [t, 0], [t - a, a], [end, -up], [t - 3.83 * w, w]];
  };
  const one = (from, t, a, w = 1) => [[from, -w], ...head(t, a, w), [from, w]];
  const both = (t, a, w = 1) => [...head(t, a, w), ...head(t, a, w).map(([x, y]) => [-x, -y])];
  const outline = (pts, angle) => sharp => P(place([pts], angle)[0], sharp ? 0 : .5);

  /* ---------- arrow in a circle ---------- */
  DIRS.forEach((dir, i) => {
    const angle = i * 45 - 90, ring = C(12, 12, 9.25), hole = outline(one(-5.25, 5.25, 4.5), angle);
    const mark = place([[[-4.75, 0], [4.75, 0]], [[.75, -4], [4.75, 0], [.75, 4]]], angle).map(l => L(...l)).join('');
    add(`arrow-circle-${dir}`, `arrow, circle, round button, direction, go, ${dir.replace('-', ' ')}`,
      { line: ring, body: ring, solid: C(12, 12, 10.25), cuts: [{ d: hole }] },
      { line: mark, tone: 2, style: 'line' },
      { solid: hole, tone: 2, tones: ['duotone'], style: 'solid' });
  });

  /* ---------- two heads on one shaft ---------- */
  for (const [name, angle, h, words] of [
    ['arrow-left-right', 0, 8.75, 'left, right, horizontal, width'],
    ['arrow-up-down', 90, 8.75, 'up, down, vertical, height'],
    ['arrow-diagonal-up', -45, 10.5, 'diagonal, bottom left, top right, resize'],
    ['arrow-diagonal-down', 45, 10.5, 'diagonal, top left, bottom right, resize']
  ]) {
    const tip = t => [[t - Math.sign(t) * 5.5, -5.5], [t, 0], [t - Math.sign(t) * 5.5, 5.5]];
    const [shaft, a, b] = place([[[-h, 0], [h, 0]], tip(h), tip(-h)], angle);
    add(name, `arrow, both ways, double headed, ${words}`, halo([shaft, a, b]), S([shaft], 1), S([a, b], 2));
  }

  /* ---------- square corners ---------- */
  const id = p => p, mx = ([x, y]) => [24 - x, y], my = ([x, y]) => [x, 24 - y], tr = ([x, y]) => [y, x];
  const both2 = (...fs) => p => fs.reduce((q, f) => f(q), p);
  const bend = [[4.75, 20.25], [4.75, 8.25], [19.25, 8.25]], bendTip = [[14.75, 3.75], [19.25, 8.25], [14.75, 12.75]];
  for (const [way, f] of [
    ['up-right', id], ['up-left', mx], ['down-right', my], ['down-left', both2(mx, my)],
    ['left-down', tr], ['right-down', both2(tr, mx)], ['left-up', both2(tr, my)], ['right-up', both2(tr, mx, my)]
  ]) {
    const pts = bend.map(p => f(p).map(n)), h = bendTip.map(p => f(p).map(n));
    const d = sharp => P(pts, sharp ? 0 : 3, false);
    const [first, then] = way.split('-');
    add(`corner-${way}`, `corner, turn, arrow, elbow, ${first} then ${then}, ${then}`,
      halo([pts, h]), { line: d, solid: d, width: 3.3, tone: 1 }, S([h], 2));
  }

  /* ---------- U-turns ---------- */
  for (const [way, f, flips, words] of [
    ['left', id, false, 'turn back left, return'], ['right', mx, true, 'turn back right, return'],
    ['up', tr, true, 'turn back upward, return'], ['down', both2(tr, my), false, 'turn back downward, return']
  ]) {
    const at = p => f(p).map(n).join(' ');
    const d = `M${at([19, 20.25])}L${at([19, 9])}A5 5 0 0 ${flips ? 1 : 0} ${at([9, 9])}L${at([9, 17.25])}`;
    const h = [[5, 13.25], [9, 17.25], [13, 13.25]].map(p => f(p).map(n));
    const band = `M${at([21.2, 9])}A7.2 7.2 0 0 ${flips ? 1 : 0} ${at([6.8, 9])}L${at([11.2, 9])}A2.8 2.8 0 0 ${flips ? 0 : 1} ${at([16.8, 9])}Z`;
    const legs = [[[19, 20.25], [19, 9]], [[9, 9], [9, 17.25]]].map(l => l.map(p => f(p).map(n)));
    add(`u-turn-${way}`, `u turn, arrow, back, reverse, ${words}`,
      halo([...legs, h]), { body: band }, { line: d, solid: d, width: 3.3, tone: 1 }, S([h], 2));
  }

  /* ---------- branches ---------- */
  const branch = (name, keys, soft, strong) => add(name, keys, halo([...soft, ...strong]), S(soft, 1), S(strong, 2));
  branch('arrow-split', 'split, branch, fork, diverge, two ways, arrow',
    [[[12, 19.75], [12, 11.75], [5, 4.75]], [[12, 11.75], [19, 4.75]]],
    [[[5, 9.25], [5, 4.75], [9.5, 4.75]], [[14.5, 4.75], [19, 4.75], [19, 9.25]]]);
  branch('arrow-merge', 'merge, join, combine, converge, branch, arrow',
    [[[5, 20.25], [12, 13.25], [19, 20.25]], [[12, 13.25], [12, 3.75]]],
    [[[6.5, 9.25], [12, 3.75], [17.5, 9.25]]]);
  branch('arrow-bounce', 'bounce, rebound, deflect, ricochet, floor, arrow',
    [[[3.5, 8], [10.5, 16]], [[3.5, 20.25], [19, 20.25]]],
    [[[10.5, 16], [20.5, 6]], [[15, 6], [20.5, 6], [20.5, 11.5]]]);

  /* ---------- scrolling: the mouse of `scroll`, with its arrow turned ---------- */
  const mouse = box(6.5, 2.5, 17.5, 21.5, 5.5), shell = box(5.5, 1.5, 18.5, 22.5, 6.5);
  for (const [name, angle, shape, length, two, words] of [
    ['scroll-up', -90, one(-4, 4, 3.25, .7), 3.5, false, 'up, page up'],
    ['scroll-left', 180, one(-3.75, 3.75, 3.25, .7), 3.25, false, 'left, horizontal'],
    ['scroll-right', 0, one(-3.75, 3.75, 3.25, .7), 3.25, false, 'right, horizontal'],
    ['scroll-vertical', 90, both(5.5, 3.25, .7), 5, true, 'up, down, vertical']
  ]) {
    const hole = outline(shape, angle);
    /* Bold gets the smaller head, so that it stays clear of the mouse. */
    const mark = (sharp, bold) => {
      const a = bold ? 2.25 : 2.75, tip = t => [[t - Math.sign(t) * a, -a], [t, 0], [t - Math.sign(t) * a, a]];
      return place([[[-length, 0], [length, 0]], tip(length), ...(two ? [tip(-length)] : [])], angle).map(l => L(...l)).join('');
    };
    add(name, `scroll, mouse, wheel, swipe, navigate, ${words}`,
      { line: mouse, body: mouse, solid: shell, cuts: [{ d: hole }] },
      { line: mark, tone: 2, style: 'line' },
      { solid: hole, tone: 2, tones: ['duotone'], style: 'solid' });
  }

  /* ---------- undo, redo and rotate ---------- */
  for (const [name, mirror, keys] of [
    ['undo', false, 'undo, back, revert, reverse, return, previous, step'],
    ['redo', true, 'redo, forward, repeat, again, restore, next, step']
  ]) {
    const x = v => n(mirror ? 24 - v : v);
    const d = `M${x(4)} 8.5L${x(14.5)} 8.5A5.5 5.5 0 0 ${mirror ? 0 : 1} ${x(14.5)} 19.5L${x(9)} 19.5`;
    const h = [[8.5, 4], [4, 8.5], [8.5, 13]].map(([a, b]) => [x(a), b]);
    const band = `M${x(14.5)} 6.3A7.7 7.7 0 0 ${mirror ? 0 : 1} ${x(14.5)} 21.7L${x(14.5)} 17.3A3.3 3.3 0 0 ${mirror ? 1 : 0} ${x(14.5)} 10.7Z`;
    const legs = [[[4, 8.5], [14.5, 8.5]], [[14.5, 19.5], [9, 19.5]]].map(l => l.map(([a, b]) => [x(a), b]));
    add(name, keys, halo([...legs, h]), { body: band }, { line: d, solid: d, width: 3.3, tone: 1 }, S([h], 2));
  }
  /* An arc over a diamond: the thing that is turned. */
  for (const [name, mirror, keys] of [
    ['rotate-cw', false, 'rotate, clockwise, turn, right, spin, angle, transform'],
    ['rotate-ccw', true, 'rotate, counterclockwise, turn, left, spin, angle, transform']
  ]) {
    const x = v => n(mirror ? 24 - v : v), sweep = mirror ? 0 : 1;
    const on = (a, r) => [12 + r * Math.cos(a * Math.PI / 180), 13 + r * Math.sin(a * Math.PI / 180)];
    const at = (a, r = 8) => { const [px, py] = on(a, r); return `${x(px)} ${n(py)}`; };
    const d = `M${at(170)}A8 8 0 0 ${sweep} ${at(330)}`;
    const [ex, ey] = on(330, 8);
    const arm = deg => [ex - 5 * Math.cos(deg * Math.PI / 180), ey - 5 * Math.sin(deg * Math.PI / 180)];
    const h = [arm(15), [ex, ey], arm(105)].map(([a, b]) => [x(a), n(b)]);
    const gem = [[12, 11.5], [16.5, 16], [12, 20.5], [7.5, 16]];
    const big = [[12, 10.5], [17.5, 16], [12, 21.5], [6.5, 16]];
    add(name, keys,
      { body: `M${at(170, 10.2)}A10.2 10.2 0 0 ${sweep} ${at(330, 10.2)}L${at(330, 5.8)}A5.8 5.8 0 0 ${1 - sweep} ${at(170, 5.8)}Z` },
      { line: d, solid: d, width: 3.3, tone: 1 }, halo([h]), S([h], 1),
      { line: s => P(gem, s ? 0 : 1), body: s => P(gem, s ? 0 : 1), solid: s => P(big, s ? 0 : 1), tone: 2 });
  }
}
