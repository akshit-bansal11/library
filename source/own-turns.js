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
