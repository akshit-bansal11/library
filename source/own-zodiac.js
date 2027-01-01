/* Zodiac: the twelve signs as symbols, and their figures. */
{
  const add = (name, keys, parts) => icon({ name, src: 'own', keys, parts });
  const S = (d, w = 2.5, more = {}) => ({ line: d, solid: d, width: w, tone: 2, ...more });
  const F = (d, more = {}) => ({ fill: d, line: d, solid: d, tone: 2, ...more });
  const O = (d, more = {}) => ({ line: d, body: d, solid: d, ...more });
  const plate = s => box(2, 2, 22, 22, s ? 0 : 5);
  const sign = (id, keys, d) => add(`zodiac-${id}`, `${id}, zodiac, ${keys}, sign, astrology, horoscope`, [
    { body: plate, solid: plate, tones: ['duotone'] }, S(d, 3.3)
  ]);

  sign('aries', 'ram, horns', 'M12 20.500V9C11 5 9 3.500 7 3.500S3.500 5.200 3.500 7.500S5 11 6.500 11M12 9C13 5 15 3.500 17 3.500S20.500 5.200 20.500 7.500S19 11 17.500 11');
  sign('taurus', 'bull, horns', C(12, 15, 5.5) + 'M4.500 3.500C7.500 3.500 8 9.500 12 9.500S16.500 3.500 19.500 3.500');
  sign('gemini', 'twins, pillars', 'M4.500 4Q12 7 19.500 4M4.500 20Q12 17 19.500 20M8.800 5.400V18.600M15.200 5.400V18.600');
  sign('cancer', 'crab, curls', C(7, 9.5, 3.3) + 'M3.800 8.800C6 3.500 15 3.500 20.500 7' + C(17, 14.5, 3.3) + 'M20.200 15.200C18 20.500 9 20.500 3.500 17');
  sign('leo', 'lion, loop', C(7, 14, 3.5) + 'M10.500 14C10.500 10 8 9 8 7.500C8 5 10 3.500 12.500 3.500S17 5.500 17 8C17 11 14.500 13 14.500 16.500C14.500 19 15.500 20.500 17.500 20.500S20 19 20.500 17.500');
  sign('virgo', 'maiden, letter', 'M3 5C4.500 5 5 6 5 8V18M5 8C5 4 10 4 10 8V18M10 8C10 4 15 4 15 8V16C15 19.500 17 21 19.500 21M15 12C17 8.500 21 9.500 21 12.500C21 16.500 16 19.500 12.500 21');
  sign('libra', 'scales, balance', 'M3.500 20H20.500M3.500 15.500H8.500C5.500 12 6 4.500 12 4.500S18.500 12 15.500 15.500H20.500');
  sign('scorpio', 'scorpion, arrow', 'M3 5C4.500 5 5 6 5 8V18M5 8C5 4 10 4 10 8V18M10 8C10 4 15 4 15 8V15C15 18 17 18.500 21 18.500M18.500 16L21 18.500L18.500 21');
  sign('sagittarius', 'archer, arrow', 'M4 20L19.500 4.500M11.500 4.500H19.500V12.500M6.500 11.500L12.500 17.500');
  sign('capricorn', 'goat, sea', 'M3 5C5.500 5 7 7 7 9.500V15.500M7 9.500C8 5 13 4.500 13 9.500C13 13 13.500 16 15.500 17.500' + C(16.8, 16.5, 3.4) + 'M15.500 17.500C14.500 20.500 12 21.500 9.500 21');
  sign('aquarius', 'water, waves', 'M3 10L7 6.500L10 10L14 6.500L17 10L21 6.500M3 17.500L7 14L10 17.500L14 14L17 17.500L21 14');
  sign('pisces', 'fish, arcs', 'M5 3.500C10.500 8 10.500 16 5 20.500M19 3.500C13.500 8 13.500 16 19 20.500M4 12H20');

  const fig = (name, keys, parts) => add(name, keys, parts);
  const eye = (x, y) => F(C(x, y, .8), { style: 'line' });
  const hole = (x, y, r = 1) => ({ d: C(x, y, r) });

  {
    const face = 'M8 8.500Q12 5.500 16 8.500C17 11 15.500 16 14.500 19.500Q12 22 9.500 19.500C8.500 16 7 11 8 8.500Z';
    const horns = 'M8.500 7.500C6 2.500 1.500 4 2 9C2.300 12.500 6 13 6.500 10.500M15.500 7.500C18 2.500 22.500 4 22 9C21.700 12.500 18 13 17.500 10.500';
    fig('aries-ram', 'ram, aries, sheep, horns, zodiac, animal, figure, astrology', [
      O(face, { cuts: [hole(10, 11.500), hole(14, 11.500), { d: 'M10.500 17.500H13.500L12 19.500Z' }] }), eye(10, 11.500), eye(14, 11.500),
      S(L([10.800, 18], [12, 19]) + L([13.200, 18], [12, 19]), 1, { style: 'line' }), S(horns, 2.400)
    ]);
  }
  {
    const face = 'M6.500 9Q12 6.500 17.500 9C17.500 12 16 14 15.500 16C17 18 16 21.500 12 21.500S7 18 8.500 16C8 14 6.500 12 6.500 9Z';
    fig('taurus-bull', 'bull, taurus, ox, horns, zodiac, animal, figure, astrology', [
      O(face, { cuts: [hole(9.500, 11), hole(14.500, 11), hole(10.300, 18.500), hole(13.700, 18.500)] }),
      eye(9.500, 11), eye(14.500, 11), eye(10.300, 18.500), eye(13.700, 18.500),
      S('M7 8.500C2.500 8 2 5 3 2.500M17 8.500C21.500 8 22 5 21 2.500', 2.400)
    ]);
  }
  {
    const twin = (x, dir) => [
      O(C(x, 6, 3), { solid: C(x, 6, 3.300) }),
      O((sharp) => P([[x - 3.500, 21], [x - 3.500, 14], [x - 1.500, 11], [x + 1.500, 11], [x + 3.500, 14], [x + 3.500, 21]], sharp ? 0 : 2), { tone: dir })
    ];
    fig('gemini-twins', 'twins, gemini, pair, people, zodiac, figure, astrology, siblings', [
      ...twin(7, 1), ...twin(17, 2), S(L([10.500, 15.500], [13.500, 15.500]), 1.600)
    ]);
  }
  {
    const shell = 'M6 14.500C6 11 8.500 9.500 12 9.500S18 11 18 14.500S15.500 19 12 19S6 18 6 14.500Z';
    const claw = (x) => `M${x(6)} 10.500C${x(2)} 9.500 ${x(2)} 6 ${x(4.500)} 3.800L${x(5)} 6.500L${x(8)} 4.500C${x(9.500)} 7 ${x(8.500)} 10 ${x(6)} 10.500Z`;
    fig('cancer-crab', 'crab, cancer, claws, shellfish, zodiac, animal, figure, astrology', [
      O(shell, { cuts: [hole(10, 12.500), hole(14, 12.500)] }), eye(10, 12.500), eye(14, 12.500),
      O(claw(v => v), { tone: 2 }), O(claw(v => 24 - v), { tone: 2 }),
      S('M6 14L2.500 15.500M6.500 17L3.500 20M9 18.500L8 21.500M18 14L21.500 15.500M17.500 17L20.500 20M15 18.500L16 21.500', 1.600)
    ]);
  }
  {
    const mane = (sharp) => {
      const at = (i, r) => { const a = i * Math.PI / 11 - Math.PI / 2; return [n(12 + r * Math.cos(a)), n(12 + r * Math.sin(a))]; };
      if (sharp) return P(Array.from({ length: 22 }, (_, i) => at(i, i % 2 ? 9.600 : 8.200)), 0);
      return `M${at(0, 8.600).join(' ')}` + Array.from({ length: 11 }, (_, i) => `A2.600 2.600 0 0 1 ${at(2 * i + 2, 8.600).join(' ')}`).join('') + 'Z';
    };
    const face = 'M7.200 10C5.700 6.500 9 5.800 10 7.500Q12 6.700 14 7.500C15 5.800 18.300 6.500 16.800 10C17.800 13.500 15.500 17.800 12 17.800S6.200 13.500 7.200 10Z';
    const ring = 'M6 10C4 4.800 9.300 4 10.600 6.200Q12 5.500 13.400 6.200C14.700 4 20 4.800 18 10C19.200 14.200 16.500 19.200 12 19.200S4.800 14.200 6 10Z';
    const eyes = [[9.900, 11.300], [14.100, 11.300]], nose = 'M10.400 13.300H13.600L12 15.300Z';
    fig('leo-lion', 'lion, leo, mane, king, zodiac, animal, figure, astrology', [
      { line: mane, body: mane, solid: mane, cuts: [{ d: ring }] },
      { line: (s, bold) => bold ? '' : face, tone: 2 },
      { solid: face, cuts: [...eyes.map(([x, y]) => hole(x, y, 1)), { d: nose }], style: 'solid', tone: 2 },
      ...eyes.map(([x, y]) => ({ fill: C(x, y, 1), tone: 2, style: 'line' })),
      { fill: nose, tone: 2, style: 'line' }
    ]);
  }
  {
    const hair = 'M12 2.500C6.500 2.500 4.500 6 4.500 9.500C4.500 13.500 3.500 15.500 2.500 17C5 18 7.500 17.500 9 16H15C16.500 17.500 19 18 21.500 17C20.500 15.500 19.500 13.500 19.500 9.500C19.500 6 17.500 2.500 12 2.500Z';
    const face = (s, bold) => bold ? 'M8.800 10C8.800 7.500 10 6.500 12 6.500S15.200 7.500 15.200 10S14 14 12 14S8.800 12.500 8.800 10Z'
      : 'M8.500 9C11 9 13 8 14 6.500C14.500 8 15 8.800 15.500 9.200V11C15.500 13.500 14 15 12 15S8.500 13.500 8.500 11Z';
    fig('virgo-maiden', 'maiden, virgo, woman, girl, zodiac, figure, astrology, hair', [
      O(hair, { cuts: [{ d: face }] }), { line: face, tone: 2 }, { solid: 'M9.600 10C11.500 10 13 9.300 13.800 8.300L14.500 10.200V11C14.500 13 13.500 14 12 14S9.600 13 9.600 11Z', style: 'solid', tone: 2 },
      O('M5 22C5.500 19.500 8 18.500 10.500 18.500Q12 19.500 13.500 18.500C16 18.500 18.500 19.500 19 22Z', { tone: 2 })
    ]);
  }
  {
    const pan = x => O(`M${x - 3.500} 13.500H${x + 3.500}C${x + 3} 17.500 ${x - 3} 17.500 ${x - 3.500} 13.500Z`, { tone: 2 });
    const chains = (x) => ({ line: (s, bold) => bold ? L([x, 6], [x, 13]) : L([x - 2.700, 13], [x, 6], [x + 2.700, 13]), solid: L([x - 2.700, 13], [x, 6], [x + 2.700, 13]), width: 1.200, tone: 2 });
    fig('libra-scales', 'scales, libra, balance, justice, zodiac, figure, astrology, weigh', [
      { body: C(12, 12, 10), solid: C(12, 12, 10), tones: ['duotone'] },
      S(L([5.500, 6], [18.500, 6]) + L([12, 4], [12, 20.500]), 2), chains(5.500), chains(18.500),
      pan(5.500), pan(18.500), S(L([7.500, 20.500], [16.500, 20.500]), 2), F(C(12, 3.500, 1.300))
    ]);
  }
  {
    const body = 'M5 16.500C5 14.500 7.500 13.500 10.500 13.500S16 14.500 16 16.500S13.500 19 10.500 19S5 18.500 5 16.500Z';
    const claw = 'M5 12.500C2 12 1.500 8 4 6L4.800 9.300L7.500 7.500C8.500 10.500 7.500 12.700 5 12.500Z';
    fig('scorpio-scorpion', 'scorpion, scorpio, sting, tail, zodiac, animal, figure, astrology', [
      O(body), O(claw, { tone: 2 }), S('M5.500 12.500L7 15', 1.800),
      ...[[18.500, 15, 1.800], [20.700, 11, 1.700], [20, 6.700, 1.600], [16.300, 4.300, 1.500]].map(([x, y, r]) => ({ fill: C(x, y, r), solid: C(x, y, r), tone: 2 })),
      F('M14 2.500C9.500 2 8 5.500 9.500 10C10 7.500 11.500 6.300 14 6Z'),
      S('M8 18.500L6 21.500M13 18.500L15 21.500', 1.500)
    ]);
  }
  {
    const bow = 'M4 4.500C12 2.500 21.500 12 19.500 20Z';
    fig('sagittarius-archer', 'archer, sagittarius, bow, arrow, zodiac, figure, astrology, hunter', [
      { body: bow, solid: bow, tones: ['duotone'] },
      S('M4 4.500C12 2.500 21.500 12 19.500 20', 2.200), S(L([4, 4.500], [19.500, 20]), 1),
      S(L([3, 21], [20.500, 3.500]), 1.800), S(L([15, 3], [21, 3], [21, 9]), 2),
      S(L([2.500, 17.500], [6.500, 17.500], [6.500, 21.500]) + L([5, 15], [9, 15], [9, 19]), 1.400)
    ]);
  }
  {
    const goat = 'M2.500 9L6 5.500C7.500 4.500 10 5 10.500 7C11 9.500 13 10 14 12C15.500 15 13.500 17.500 10.500 17C8 16.500 7 14 7.500 11.500L4.500 12C3 12 2 10.500 2.500 9Z';
    fig('capricorn-sea-goat', 'sea, goat, capricorn, tail, zodiac, animal, figure, astrology', [
      O(goat, { cuts: [hole(6.500, 8.300, 1)] }), eye(6.500, 8.300),
      S('M8.500 5C10 2 13.500 1.500 16.500 4', 2),
      S('M8.500 16L6 18V21.500M11 17V21.500', 1.800),
      S('M13.500 15C15 20 21 20.500 20.500 15.500C20.200 13 19 12.500 18 11.500', 2.600),
      F((sharp) => P([[18, 12.500], [14.500, 7.500], [17.500, 9], [20, 6.500], [21, 11.500]], sharp ? 0 : .6))
    ]);
  }
  {
    /* a jug drawn upright, then tipped so that its mouth points down to the left */
    const tip = (u, v) => [n(14.500 - .574 * u + .819 * v), n(8.500 - .819 * u - .574 * v)];
    const jug = (sharp) => P([[-2, -8], [2, -8], [1.700, -4], [5, -2.500], [6, 1.500], [2.800, 6.500], [-2.800, 6.500], [-6, 1.500], [-5, -2.500], [-1.700, -4]].map(([u, v]) => tip(u, v)), sharp ? 0 : 1.800);
    const handle = P([[-1.800, -6.500], [-7.500, -5.500], [-5.500, -1.500]].map(([u, v]) => tip(u, v)), 2.500, false);
    const rim = (v, w) => L(tip(-w, v), tip(w, v));
    fig('aquarius-water-bearer', 'water, bearer, aquarius, jug, pour, zodiac, figure, astrology', [
      O(jug), S(handle, 1.600), S(rim(-8, 3.600) + rim(7, 3.200), 1.800),
      S('M6.500 14C4 15.500 6.500 17 4.500 18.500S4 20.500 4.500 21.500M10 16C8.500 17.500 11.500 18.500 10 21.500', 1.800)
    ]);
  }
  {
    const fish = (cx, cy, d) => {
      const x = v => n(cx + d * v);
      return `M${x(8)} ${cy}C${x(5)} ${cy - 4.5} ${x(-1)} ${cy - 4.5} ${x(-4.5)} ${cy - 1}L${x(-8)} ${cy - 3.5}V${cy + 3.5}L${x(-4.5)} ${cy + 1}C${x(-1)} ${cy + 4.5} ${x(5)} ${cy + 4.5} ${x(8)} ${cy}Z`;
    };
    fig('pisces-fish', 'fish, pisces, two, swim, zodiac, animal, figure, astrology', [
      O(fish(12.500, 6.500, 1), { cuts: [hole(17, 5.800)] }), eye(17, 5.800),
      O(fish(11.500, 17.500, -1), { tone: 2, cuts: [hole(7, 16.800)] }), eye(7, 16.800)
    ]);
  }
}
