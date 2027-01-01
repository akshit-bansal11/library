/* Independently drawn navigation marks, built from measured strokes and arrow geometry. */
{
  const n = v => +v.toFixed(3);
  const line = (x, y, X, Y) => `M${x} ${y}L${X} ${Y}`;
  const bar = (x, y, X, Y, w = 2.7) => {
    const dx = X - x, dy = Y - y, len = Math.hypot(dx, dy), px = -dy / len * w / 2, py = dx / len * w / 2;
    return `M${n(x + px)} ${n(y + py)}L${n(X + px)} ${n(Y + py)}L${n(X - px)} ${n(Y - py)}L${n(x - px)} ${n(y - py)}Z`;
  };
  const leg = (a, b, c, d, tone = 1) => ({ line: line(a, b, c, d), body: bar(a, b, c, d, 3.15), solid: bar(a, b, c, d, 2.8), tone });
  { /* left chevron: two long arms meet at a low point, with open space to the right */
    icon({ name: 'chevron-left', src: 'own', keys: 'chevron, left, back, previous, angle, navigation, direction', parts: [
      leg(15.5, 4, 7.5, 12, 1), leg(7.5, 12, 15.5, 20, 2)
    ] });
  }
  { /* right chevron: the same measured angle turns toward the next item */
    icon({ name: 'chevron-right', src: 'own', keys: 'chevron, right, next, forward, angle, navigation, direction', parts: [
      leg(8.5, 4, 16.5, 12, 1), leg(16.5, 12, 8.5, 20, 2)
    ] });
  }
  { /* down chevron: a broad roof shape points into the lower half of the frame */
    icon({ name: 'chevron-down', src: 'own', keys: 'chevron, down, lower, next, angle, navigation, direction', parts: [
      leg(4, 8, 12, 16, 1), leg(12, 16, 20, 8, 2)
    ] });
  }
}
{
  const n = v => +v.toFixed(3);
  const seg = (x, y, X, Y, w = 2.7) => {
    const dx = X - x, dy = Y - y, len = Math.hypot(dx, dy), px = -dy / len * w / 2, py = dx / len * w / 2;
    return `M${n(x + px)} ${n(y + py)}L${n(X + px)} ${n(Y + py)}L${n(X - px)} ${n(Y - py)}L${n(x - px)} ${n(y - py)}Z`;
  };
  const stroke = (points, tone = 1) => {
    const line = points.map(p => `M${p[0]} ${p[1]}L${p[2]} ${p[3]}`).join('');
    const body = points.map(p => seg(...p, 3.15)).join('');
    const solid = points.map(p => seg(...p, 2.8)).join('');
    return { line, body, solid, tone };
  };
  { /* right arrow: long center shaft arrives at a two-armed pointed end */
    icon({ name: 'arrow-right', src: 'own', keys: 'arrow, right, next, forward, send, navigation, direction', parts: [
      stroke([[3.25, 12, 20.5, 12]], 1), stroke([[15.25, 6.75, 20.5, 12], [20.5, 12, 15.25, 17.25]], 2)
    ] });
  }
  { /* down arrow: a centered vertical stem feeds an open, broad point */
    icon({ name: 'arrow-down', src: 'own', keys: 'arrow, down, lower, next, scroll, navigation, direction', parts: [
      stroke([[12, 3.25, 12, 20.5]], 1), stroke([[6.75, 15.25, 12, 20.5], [12, 20.5, 17.25, 15.25]], 2)
    ] });
  }
  { /* right-to-line: the arrow stops with visible clearance before a firm boundary */
    icon({ name: 'arrow-right-to-line', src: 'own', keys: 'arrow, right, line, stop, boundary, end, navigation', parts: [
      stroke([[3.25, 12, 18.25, 12]], 1), stroke([[13, 7, 18, 12], [18, 12, 13, 17]], 2),
      { line: 'M21 6.5L21 17.5', body: seg(21, 6.5, 21, 17.5, 3.15), solid: seg(21, 6.5, 21, 17.5, 2.8), tone: 2 }
    ] });
  }
  { /* sort: two small opposing arrows share a central vertical spine */
    const upper = [[8, 10.2, 12, 6], [12, 6, 16, 10.2]], lower = [[8, 13.8, 12, 18], [12, 18, 16, 13.8]];
    const both = [...upper, ...lower];
    icon({ name: 'sort', src: 'own', keys: 'sort, order, ascending, descending, arrange, sequence, direction', parts: [
      stroke([[12, 8.2, 12, 15.8]], 1), stroke(both, 2)
    ] });
  }
  { /* first: a leftward point and a separate edge mark the start of a sequence */
    icon({ name: 'chevron-first', src: 'own', keys: 'first, start, beginning, left, jump, sequence, navigation', parts: [
      stroke([[20.5, 12, 8.25, 12]], 1), stroke([[13.25, 6.75, 8, 12], [8, 12, 13.25, 17.25]], 2),
      { line: 'M3.25 5.5L3.25 18.5', body: seg(3.25, 5.5, 3.25, 18.5, 3.15), solid: seg(3.25, 5.5, 3.25, 18.5, 2.8), tone: 2 }
    ] });
  }
}
