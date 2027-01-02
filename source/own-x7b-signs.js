/* Signs, warnings and religious symbols. */
{
  const { join, pg, bx, arc, bez, seg, D, ln, dot, ring, win, flat, B, S, SL, O, add } = X7B;
  const rot = (p, a, c) => {
    const q = a * Math.PI / 180, x = p[0] - c[0], y = p[1] - c[1];
    return [n(c[0] + x * Math.cos(q) - y * Math.sin(q)), n(c[1] + x * Math.sin(q) + y * Math.cos(q))];
  };
  const star = (cx, cy, r, turn = -90) => P(Array.from({ length: 10 }, (_, i) => arc(cx, cy, i % 2 ? r * .42 : r, i % 2 ? r * .42 : r, turn + i * 36, turn + i * 36, 1)[0].map(n)));

  /* The part of a polygon right of the axis, for the strong half of solid duo. */
  const right = pts => pts.flatMap((p, i) => {
    const q = pts[(i + 1) % pts.length], out = p[0] >= 12 ? [p] : [];
    if ((p[0] - 12) * (q[0] - 12) < 0) out.push([12, p[1] + (q[1] - p[1]) * (12 - p[0]) / (q[0] - p[0]), 0]);
    return out;
  });
  const half = d => ({ tone: 2, style: 'solid', tones: ['duotone'], solid: d });
  const both = (pts, r) => [B(pg(pts, r)), half(pg(right(pts), r))];
  const F = d => ({ tone: 2, line: d, body: d, solid: d });

  add('heart-shape', 'heart, love, like, favourite, romance, shape, valentine, care',
    B('M12 21C6 16.5 2.5 12.8 2.5 8.6C2.5 5.5 4.8 3 7.6 3C9.5 3 11 4 12 5.8C13 4 14.5 3 16.4 3C19.2 3 21.5 5.5 21.5 8.6C21.5 12.8 18 16.5 12 21Z'), half('M12 5.8C13 4 14.5 3 16.4 3C19.2 3 21.5 5.5 21.5 8.6C21.5 12.8 18 16.5 12 21Z'));
  add('cross', 'cross, multiply, times, x mark, cancel, maths, wrong, symbol',
    ...both([[3, 6.5], [6.5, 3], [12, 8.5], [17.5, 3], [21, 6.5], [15.5, 12], [21, 17.5], [17.5, 21], [12, 15.5], [6.5, 21], [3, 17.5], [8.5, 12]], .8));
  const astPts = Array.from({ length: 6 }, (_, i) => i * 60 - 90).flatMap(a => [[-1.9, -9.4], [1.9, -9.4]]
    .map(([x, y]) => rot([12 + x, 12 + y], a + 90, [12, 12])).concat([rot([12, 8.2], a + 120, [12, 12])]));
  add('asterisk', 'asterisk, star sign, footnote, wildcard, required, symbol, punctuation, typing',
    { style: 'line', tone: 2, line: 'M12 3.5L12 20.5M4.639 7.75L19.361 16.25M4.639 16.25L19.361 7.75', body: s => box(3, 3, 21, 21, s ? 0 : 3.5) },
    { style: 'solid', solid: pg(astPts, .5) },
    half(pg(right(astPts), .5)));
  add('at-sign', 'at sign, email, address, mention, username, symbol, at, mail',
    B(C(12, 12, 4)), S('M16 8V13.5Q16 16 18.5 16Q21.5 16 21.5 12A9.5 9.5 0 1 0 16.5 20.4', 2.2));
  const amp = 'M19.5 21L8 8.8C6 6.5 6.8 3 10.3 3C13.8 3 14.8 6.8 12 9L6.8 12.6C3.5 15 4 21 10.2 21C14.5 21 17.8 17.5 18.8 12.5';
  add('ampersand', 'ampersand, and sign, symbol, punctuation, conjunction, typography, join, plus',
    { style: 'line', tone: 2, line: amp },
    { style: 'solid', solid: amp, width: 2.6 },
    { style: 'solid', tone: 2, tones: ['duotone'], solid: 'M19.5 21L8 8.8M12 9L6.8 12.6C3.5 15 4 21 10.2 21C14.5 21 17.8 17.5 18.8 12.5', width: 2.6 });
  const tile = s => box(3, 3, 21, 21, s ? 0 : 3.5);
  const markDot = { style: 'line', tone: 2, fill: (s, b) => C(12, 20, b ? 1.75 : 1.25) };
  add('question', 'question mark, help, ask, unknown, query, punctuation, faq, support',
    { style: 'line', line: 'M7.5 8.25C7.5 5.5 9.5 3.5 12 3.5C14.75 3.5 16.5 5.25 16.5 7.75C16.5 11 12 11.5 12 15.25', body: tile },
    markDot,
    { style: 'solid', solid: seg([[6.8, 8.2], ...arc(12, 8.2, 5.2, 5.2, 180, 380, 20), [13.2, 13.4], [12, 15], [12, 16.5]], 3.4) },
    { tone: 2, style: 'solid', solid: C(12, 20.5, 2) });
  add('question-circle', 'question circle, help, support, faq, info, ask, unknown, assistance',
    B(C(12, 12, 10), win(seg([[8.6, 9.3], ...arc(12, 9.3, 3.4, 3.2, 180, 385, 18), [12.4, 13], [12, 14.5]], 2)), dot(12, 17.5, 1.25)));
  add('exclamation', 'exclamation mark, attention, important, warning, alert, punctuation, notice, caution',
    { style: 'line', line: 'M12 3.5L12 15', body: tile },
    markDot,
    { style: 'solid', solid: pg([[9.6, 2.5], [14.4, 2.5], [13.4, 15], [10.6, 15]], 1) },
    { tone: 2, style: 'solid', solid: C(12, 19.5, 2.2) });
  add('copyright', 'copyright, c in circle, legal, rights reserved, licence, law, intellectual property, symbol',
    B(C(12, 12, 10), win(seg(arc(12, 12, 4.6, 4.6, 45, 315, 30), 1.9))));

  add('peace', 'peace sign, peace, harmony, no war, hippie, love, calm, symbol',
    { style: 'line', body: C(12, 12, 9.5) }, { style: 'solid', tones: ['duotone'], solid: C(12, 12, 9.5) },
    S(C(12, 12, 9.5), 2.2), SL([12, 2.5], [12, 21.5]), SL([12, 12], [5.3, 18.7]), SL([12, 12], [18.7, 18.7]));
  const dark = 'M12 2.5A9.500 9.500 0 0 1 12 21.5A4.750 4.750 0 0 1 12 12A4.750 4.750 0 0 0 12 2.5Z';
  add('yin-yang', 'yin yang, balance, taoism, harmony, duality, chinese, zen, symbol',
    { line: C(12, 12, 9.5) + 'M12 2.5A4.750 4.750 0 0 1 12 12A4.750 4.750 0 0 0 12 21.5', body: dark, solid: dark + C(12, 16.75, 1.6) + C(12, 7.25, 1.6) },
    { style: 'solid', line: '', solid: C(12, 12, 9.5), width: 1.2 }, { tone: 2, style: 'line', fill: C(12, 7.25, 1.5) + C(12, 16.75, 1.5) },
    half(dark + C(12, 16.75, 1.6) + C(12, 7.25, 1.6)));
  const blade = a => {
    const o = rot([12, 8.2], a, [12, 13]), i = rot([12, 6.6], a, [12, 13]);
    return C(o[0], o[1], 5.3) + C(i[0], i[1], 3.7);
  };
  const sector = a => {
    const p = (r, t) => rot([12 + r, 12], a + t, [12, 12]).join(' ');
    return `M${p(3.6, -30)}L${p(10, -30)}A10 10 0 0 1 ${p(10, 30)}L${p(3.6, 30)}A3.600 3.600 0 0 0 ${p(3.6, -30)}Z`;
  };
  add('radioactive', 'radioactive, radiation, nuclear, trefoil, warning, danger, atomic, hazard',
    ...[-90, 30, 150].map(a => B(sector(a))), F(C(12, 12, 2)));
  add('poison', 'poison, skull and crossbones, toxic, danger, death, hazard, pirate, warning',
    B('M12 1.8C7.5 1.8 5 4.8 5 8.3C5 10.6 6 11.9 7.5 12.6V14.8Q7.5 15.5 8.3 15.5H15.7Q16.5 15.5 16.5 14.8V12.6C18 11.9 19 10.6 19 8.3C19 4.8 16.5 1.8 12 1.8Z',
      dot(9, 8.5, 1.8), dot(15, 8.5, 1.8), win(pg([[12, 10.6], [13.2, 12.8], [10.8, 12.8]], .2))),
    SL([4.5, 17], [19.5, 21.5]), SL([19.5, 17], [4.5, 21.5]), O(4, 16.8, 1.4), O(20, 16.8, 1.4), O(4, 21.4, 1.4), O(20, 21.4, 1.4));
  const tri = pg([[12, 2.5], [22, 20.5], [2, 20.5]], 2);
  add('high-voltage', 'high voltage, electric shock, danger, electricity, warning, power, hazard, lightning',
    B(tri, D('M13.25 8L10 14H14L11.25 18', pg([[13, 7], [9, 14], [11.6, 14], [10.6, 19], [15.2, 12], [12.5, 12], [14, 7]], .2))));
  const diamond = pg([[12, 1.8], [22.2, 12], [12, 22.2], [1.8, 12]], 1.2);
  const flame = 'M12.5 6C13 8.500 16.500 10 16.500 13C16.500 15.500 14.500 16.500 12 16.500S7.500 15.500 7.500 13C7.500 11.500 8.300 10.500 9.300 9.800C9.300 11 9.800 11.800 10.600 12C10 9.500 11 7 12.500 6Z';
  const flameBold = 'M12.5 5.25C13 7.75 16.5 9.25 16.5 12.25C16.5 14.75 14.5 15.75 12 15.75S7.5 14.75 7.5 12.25C7.5 10.75 8.3 9.75 9.3 9.05C9.3 10.25 9.8 11.05 10.6 11.25C10 8.75 11 6.25 12.5 5.25Z';
  const bar = [[8, 18], [16, 18]];
  add('flammable', 'flammable, fire hazard, inflammable, combustible, warning, flame, danger, label',
    { line: diamond, body: diamond, solid: diamond, cuts: [{ d: flame }, { d: seg(bar, 1.3) }] },
    { tone: 2, style: 'line', line: (s, b) => b ? '' : flame, fill: (s, b) => b ? flameBold : '' },
    { tone: 2, style: 'line', line: P(bar, 0, false) },
    { tone: 3, tones: ['duotone'], style: 'solid', solid: flame },
    { tone: 3, tones: ['duotone'], style: 'solid', solid: seg(bar, 1.3) });
  {
    const cig = bx(5.5, 13, 18.5, 16, .4), filt = ln([[15, 13.5], [15, 15.5]], 1);
    add('no-smoking', 'no smoking, smoke free, ban, prohibited, cigarette, health, forbidden, sign',
      S((s, b) => C(12, 12, b ? 9.75 : 9.8), 2),
      { line: (s, b) => b ? '' : cig(s), body: (s, b) => b ? '' : cig(s), fill: (s, b) => b ? box(6, 13, 18, 16, s ? 0 : .4) : '', solid: cig, cuts: [{ d: filt.hole }] },
      { tone: 2, style: 'line', line: (s, b) => b ? '' : filt.line },
      { tone: 3, tones: ['duotone'], style: 'solid', solid: filt.hole },
      S((s, b) => b ? '' : 'M15.5 11Q17 9.5 15.5 8T15.5 5.5', 1.4),
      { tone: 2, line: (s, b) => b ? 'M5.106 5.106L18.894 18.894' : L([5, 5], [19, 19]), solid: L([5, 5], [19, 19]), width: 2 });
  }
  add('smoking', 'smoking, cigarette, smoke, tobacco, smoking area, nicotine, habit, lounge',
    B(bx(2, 16, 22, 20.5, 1), ln([[16, 17], [16, 19.5]], 1.2)),
    S('M17 13.5C17 10.5 12 11 12 8S15 5.5 14.5 2.5', 1.8), S('M21 13.5C21 10 17.5 10.5 17.5 7.5', 1.8));
  add('wifi-off', 'wifi off, no internet, offline, disconnected, no signal, network, wireless, slash',
    ...[5.5, 10.5].map(r => ({ ...S(P(arc(12, 19, r, r, 225, 315).map(p => p.map(n)), 0, false), 2.2), solidTone: 1 })),
    { ...S(P(arc(12, 19, 15, 15, 229, 311).map(p => p.map(n)), 0, false), 2.2), solidTone: 1 }, O(12, 19, 1.8), SL([4, 3], [20, 21]));
  add('airplane-mode', 'airplane mode, flight mode, plane, aeroplane, offline, travel, flying, setting',
    B('M12 1.8Q14 1.800 14 4.500V9L22 14V16.500L14 14V18.500L17 20.800V22.500L12 21L7 22.500V20.800L10 18.500V14L2 16.500V14L10 9V4.500Q10 1.800 12 1.8Z'),
    half('M12 1.8Q14 1.8 14 4.5V9L22 14V16.5L14 14V18.5L17 20.8V22.5L12 21Z'));
  add('accessibility', 'accessibility, universal access, a11y, person, inclusive, disability, human, assistive',
    B(C(12, 12, 10), dot(12, 5.800, 1.6),
      win(pg([[6, 8.3], [12, 9.2], [18, 8.3], [18.4, 10.2], [13.8, 11.2], [13.8, 13.5], [16.2, 18.6], [14.3, 19.5], [12, 14.6], [9.7, 19.5], [7.8, 18.6], [10.2, 13.5], [10.2, 11.2], [5.6, 10.2]], .4))));
  add('om', 'om, aum, hindu, hinduism, mantra, meditation, yoga, sacred',
    { style: 'line', body: 'M6.5 12.5C10.5 12 13 14.5 12.5 17.5C11.5 22 4.5 22.5 2.5 17.5Z' },
    S('M4 8.5C5.5 5.5 11 5.5 11 9C11 11.5 9 12.5 6.5 12.5C10.5 12 13 14.5 12.5 17.5C11.5 22 4.5 22.5 2.5 17.5', 2.2),
    { ...S('M9.5 13C13 9.500 20 10 21.2 14.5C22 18.5 18.5 20.5 16.5 18.5C15 17 15 14.500 13 13.5', 2.2), tone: 1 },
    { ...S('M13 6C14.500 9.500 20 9.500 21.500 6', 1.8), tone: 1 }, B(pg([[17.2, 1.8], [19, 3.6], [17.2, 5.4], [15.4, 3.6]], .6)));
  add('cross-christian', 'christian cross, christianity, church, jesus, faith, religion, latin cross, easter',
    ...both([[9.7, 2.5], [14.3, 2.5], [14.3, 6.7], [19, 6.7], [19, 11.3], [14.3, 11.3], [14.3, 21.5], [9.7, 21.5], [9.7, 11.3], [5, 11.3], [5, 6.7], [9.7, 6.7]], .6));
  const st = star(17, 12, 3, 180);
  add('crescent-star', 'crescent and star, islam, muslim, ramadan, eid, faith, moon, religion',
    B('M17.32 5.59A9 9 0 1 0 17.32 18.41A7 7 0 1 1 17.32 5.59Z'),
    { tone: 2, style: 'line', fill: st },
    { tone: 2, style: 'solid', solid: st });
  /* Points 8.4 from the centre, so that the sharp bold corners stay inside the frame. */
  const t1 = 'M12 3.6L19.27 16.2H4.73Z', t2 = 'M12 20.4L4.73 7.8H19.27Z';
  const david = 'M12 3.6L14.42 7.8H19.27L16.85 12L19.27 16.2H14.42L12 20.4L9.58 16.2H4.73L7.15 12L4.73 7.8H9.58Z';
  add('star-of-david', 'star of david, judaism, jewish, magen david, hexagram, faith, israel, religion',
    { line: t1 + t2, body: david, solid: david + 'M9.58 7.8L7.15 12L9.58 16.2H14.42L16.85 12L14.42 7.8Z' },
    half('M12 3.6L14.42 7.8H12ZM14.42 7.8H19.27L16.85 12ZM16.85 12L19.27 16.2H14.42ZM12 16.2H14.42L12 20.4Z'));
  add('dharma-wheel', 'dharma wheel, dharmachakra, buddhism, buddhist, eightfold path, faith, religion, wheel',
    S(C(12, 12, 7), 2), ...Array.from({ length: 8 }, (_, i) => S(P([rot([14.5, 12], i * 45, [12, 12]), rot([22, 12], i * 45, [12, 12])], 0, false), 1.6)),
    B(C(12, 12, 2.6)));
}
