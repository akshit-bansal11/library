/* Signs, warnings and religious symbols. */
{
  const { join, pg, bx, arc, bez, seg, D, ln, dot, ring, win, flat, B, S, SL, O, add } = X7B;
  const rot = (p, a, c) => {
    const q = a * Math.PI / 180, x = p[0] - c[0], y = p[1] - c[1];
    return [n(c[0] + x * Math.cos(q) - y * Math.sin(q)), n(c[1] + x * Math.sin(q) + y * Math.cos(q))];
  };
  const star = (cx, cy, r, turn = -90) => P(Array.from({ length: 10 }, (_, i) => arc(cx, cy, i % 2 ? r * .42 : r, i % 2 ? r * .42 : r, turn + i * 36, turn + i * 36, 1)[0].map(n)));

  add('heart-shape', 'heart, love, like, favourite, romance, shape, valentine, care',
    B('M12 21C6 16.5 2.5 12.8 2.5 8.6C2.5 5.5 4.8 3 7.6 3C9.5 3 11 4 12 5.8C13 4 14.5 3 16.4 3C19.2 3 21.5 5.5 21.5 8.6C21.5 12.8 18 16.5 12 21Z'));
  add('cross', 'cross, multiply, times, x mark, cancel, maths, wrong, symbol',
    B(pg([[3, 6], [6, 3], [12, 9], [18, 3], [21, 6], [15, 12], [21, 18], [18, 21], [12, 15], [6, 21], [3, 18], [9, 12]], .8)));
  add('asterisk', 'asterisk, star sign, footnote, wildcard, required, symbol, punctuation, typing',
    B(pg(Array.from({ length: 6 }, (_, i) => i * 60 - 90).flatMap(a => [[-2.2, -1.9], [-1.6, -9.5], [1.6, -9.5], [2.2, -1.9]].slice(1, 3)
      .map(([x, y]) => rot([12 + x, 12 + y], a + 90, [12, 12])).concat([rot([12, 8.8], a + 120, [12, 12])])), .5)));
  add('at-sign', 'at sign, email, address, mention, username, symbol, at, mail',
    B(C(12, 12, 4)), S('M16 8V13.5Q16 16 18.5 16Q21.5 16 21.5 12A9.5 9.5 0 1 0 16.5 20.4', 2.2));
  add('ampersand', 'ampersand, and sign, symbol, punctuation, conjunction, typography, join, plus',
    S('M19.5 21L8 8.8C6 6.5 6.8 3 10.3 3C13.8 3 14.8 6.8 12 9L6.8 12.6C3.5 15 4 21 10.2 21C14.5 21 17.8 17.5 18.8 12.5', 2.6));
  add('question', 'question mark, help, ask, unknown, query, punctuation, faq, support',
    B(seg([[6.8, 8.2], ...arc(12, 8.2, 5.2, 5.2, 180, 380, 20), [13.2, 13.4], [12, 15], [12, 16.5]], 3.4)), B(C(12, 20.5, 2)));
  add('question-circle', 'question circle, help, support, faq, info, ask, unknown, assistance',
    B(C(12, 12, 10), win(seg([[8.6, 9.3], ...arc(12, 9.3, 3.4, 3.2, 180, 385, 18), [12.4, 13], [12, 14.5]], 2)), dot(12, 17.5, 1.25)));
  add('exclamation', 'exclamation mark, attention, important, warning, alert, punctuation, notice, caution',
    B(pg([[9.6, 2.5], [14.4, 2.5], [13.4, 15], [10.6, 15]], 1)), B(C(12, 19.5, 2.2)));
  add('copyright', 'copyright, c in circle, legal, rights reserved, licence, law, intellectual property, symbol',
    B(C(12, 12, 10), win(seg(arc(12, 12, 4.6, 4.6, 45, 315, 30), 1.9))));

  add('peace', 'peace sign, peace, harmony, no war, hippie, love, calm, symbol',
    S(C(12, 12, 9.5), 2.2), SL([12, 2.5], [12, 21.5]), SL([12, 12], [5.3, 18.7]), SL([12, 12], [18.7, 18.7]));
  const dark = 'M12 2.5A9.500 9.500 0 0 1 12 21.5A4.750 4.750 0 0 1 12 12A4.750 4.750 0 0 0 12 2.5Z';
  add('yin-yang', 'yin yang, balance, taoism, harmony, duality, chinese, zen, symbol',
    { line: C(12, 12, 9.5) + 'M12 2.5A4.750 4.750 0 0 1 12 12A4.750 4.750 0 0 0 12 21.5', body: dark, solid: dark + C(12, 16.75, 1.6) + C(12, 7.25, 1.6) },
    { style: 'solid', line: '', solid: C(12, 12, 9.5), width: 1.2 }, { tone: 2, style: 'line', fill: C(12, 7.25, 1.5) + C(12, 16.75, 1.5) });
  add('recycle', 'recycle, recycling, reuse, eco, green, environment, sustainability, loop',
    ...[0, 120, 240].flatMap(a => {
      const at = p => rot(p, a, [12, 13.2]);
      return [S(P([[7.6, 11.2], [4.4, 16.6], [5.8, 18.8], [9.5, 18.8]].map(at), a || 1 ? .8 : 0, false), 2.6),
        B(P([[9.3, 15.6], [13.8, 18.8], [9.3, 22]].map(at), .4))];
    }));
  const blade = a => {
    const o = rot([12, 8.2], a, [12, 13]), i = rot([12, 6.6], a, [12, 13]);
    return C(o[0], o[1], 5.3) + C(i[0], i[1], 3.7);
  };
  add('biohazard', 'biohazard, biological danger, toxic, virus, warning, contamination, infection, hazard',
    ...[0, 120, 240].map(a => B(blade(a))), S(C(12, 13, 4.2), 1.2));
  const sector = a => {
    const p = (r, t) => rot([12 + r, 12], a + t, [12, 12]).join(' ');
    return `M${p(3.6, -30)}L${p(10, -30)}A10 10 0 0 1 ${p(10, 30)}L${p(3.6, 30)}A3.600 3.600 0 0 0 ${p(3.6, -30)}Z`;
  };
  add('radioactive', 'radioactive, radiation, nuclear, trefoil, warning, danger, atomic, hazard',
    ...[-90, 30, 150].map(a => B(sector(a))), B(C(12, 12, 2)));
  add('poison', 'poison, skull and crossbones, toxic, danger, death, hazard, pirate, warning',
    B('M12 1.8C7.5 1.8 5 4.8 5 8.3C5 10.6 6 11.9 7.5 12.6V14.8Q7.5 15.5 8.3 15.5H15.7Q16.5 15.5 16.5 14.8V12.6C18 11.9 19 10.6 19 8.3C19 4.8 16.5 1.8 12 1.8Z',
      dot(9, 8.5, 1.8), dot(15, 8.5, 1.8), win(pg([[12, 10.6], [13.2, 12.8], [10.8, 12.8]], .2))),
    SL([4.5, 17], [19.5, 21.5]), SL([19.5, 17], [4.5, 21.5]), O(4, 16.8, 1.4), O(20, 16.8, 1.4), O(4, 21.4, 1.4), O(20, 21.4, 1.4));
  const tri = pg([[12, 2.5], [22, 20.5], [2, 20.5]], 2);
  add('high-voltage', 'high voltage, electric shock, danger, electricity, warning, power, hazard, lightning',
    B(tri, win(pg([[13, 7], [9, 14], [11.6, 14], [10.6, 19], [15.2, 12], [12.5, 12], [14, 7]], .2))));
  add('flammable', 'flammable, fire hazard, inflammable, combustible, warning, flame, danger, label',
    B(pg([[12, 1.8], [22.2, 12], [12, 22.2], [1.8, 12]], 1.2),
      win('M12.5 6C13 8.500 16.500 10 16.500 13C16.500 15.500 14.500 16.500 12 16.500S7.500 15.500 7.500 13C7.500 11.500 8.300 10.500 9.300 9.800C9.300 11 9.800 11.800 10.600 12C10 9.500 11 7 12.500 6Z'),
      ln([[8, 18], [16, 18]], 1.3)));
  add('no-smoking', 'no smoking, smoke free, ban, prohibited, cigarette, health, forbidden, sign',
    S(C(12, 12, 9.8), 2), B(bx(5.5, 13, 18.5, 16, .4), ln([[15, 13.5], [15, 15.5]], 1)),
    S('M15.5 11Q17 9.5 15.5 8T15.5 5.5', 1.4), SL([5, 5], [19, 19]));
  add('smoking', 'smoking, cigarette, smoke, tobacco, smoking area, nicotine, habit, lounge',
    B(bx(2, 16, 22, 20.5, 1), ln([[16, 17], [16, 19.5]], 1.2)),
    S('M17 13.5C17 10.5 12 11 12 8S15 5.5 14.5 2.5', 1.8), S('M21 13.5C21 10 17.5 10.5 17.5 7.5', 1.8));
  add('wifi-off', 'wifi off, no internet, offline, disconnected, no signal, network, wireless, slash',
    ...[5.5, 10.5].map(r => S(P(arc(12, 19, r, r, 225, 315).map(p => p.map(n)), 0, false), 2.2)),
    S(P(arc(12, 19, 15, 15, 229, 311).map(p => p.map(n)), 0, false), 2.2), O(12, 19, 1.8), SL([4, 3], [20, 21]));
  add('airplane-mode', 'airplane mode, flight mode, plane, aeroplane, offline, travel, flying, setting',
    B('M12 1.8Q14 1.800 14 4.500V9L22 14V16.500L14 14V18.500L17 20.800V22.500L12 21L7 22.500V20.800L10 18.500V14L2 16.500V14L10 9V4.500Q10 1.800 12 1.8Z'));
  add('accessibility', 'accessibility, universal access, a11y, person, inclusive, disability, human, assistive',
    B(C(12, 12, 10), dot(12, 5.800, 1.6),
      win(pg([[6, 8.3], [12, 9.2], [18, 8.3], [18.4, 10.2], [13.8, 11.2], [13.8, 13.5], [16.2, 18.6], [14.3, 19.5], [12, 14.6], [9.7, 19.5], [7.8, 18.6], [10.2, 13.5], [10.2, 11.2], [5.6, 10.2]], .4))));
  add('om', 'om, aum, hindu, hinduism, mantra, meditation, yoga, sacred',
    S('M4 8.5C5.5 5.5 11 5.5 11 9C11 11.5 9 12.5 6.5 12.5C10.5 12 13 14.5 12.5 17.5C11.5 22 4.5 22.5 2.5 17.5', 2.2),
    S('M9.5 13C13 9.500 20 10 21.2 14.5C22 18.5 18.5 20.5 16.5 18.5C15 17 15 14.500 13 13.5', 2.2),
    S('M13 6C14.500 9.500 20 9.500 21.500 6', 1.8), B(pg([[17.2, 1.8], [19, 3.6], [17.2, 5.4], [15.4, 3.6]], .6)));
  add('cross-christian', 'christian cross, christianity, church, jesus, faith, religion, latin cross, easter',
    B(pg([[10, 2], [14, 2], [14, 7], [19, 7], [19, 11], [14, 11], [14, 22], [10, 22], [10, 11], [5, 11], [5, 7], [10, 7]], .6)));
  add('crescent-star', 'crescent and star, islam, muslim, ramadan, eid, faith, moon, religion',
    B('M14 3.5A9 9 0 1 0 14 20.5A8.600 8.600 0 1 1 14 3.5Z'), B(star(17.3, 12, 4.3, 180)));
  const t1 = 'M12 2L20.660 17H3.340Z', t2 = 'M12 22L3.340 7H20.660Z';
  const david = 'M12 2L14.890 7H20.660L17.770 12L20.660 17H14.890L12 22L9.110 17H3.340L6.230 12L3.340 7H9.110Z';
  add('star-of-david', 'star of david, judaism, jewish, magen david, hexagram, faith, israel, religion',
    { line: t1 + t2, body: david, solid: david + 'M9.110 7L6.230 12L9.110 17H14.890L17.770 12L14.890 7Z' });
  add('dharma-wheel', 'dharma wheel, dharmachakra, buddhism, buddhist, eightfold path, faith, religion, wheel',
    S(C(12, 12, 7), 2), ...Array.from({ length: 8 }, (_, i) => S(P([rot([14.5, 12], i * 45, [12, 12]), rot([22, 12], i * 45, [12, 12])], 0, false), 1.6)),
    B(C(12, 12, 2.6)));
}
