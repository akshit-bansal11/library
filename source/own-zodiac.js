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
    const mane = (sharp) => P([[12, 1.800], [15, 3.500], [18.500, 3.500], [19.500, 7], [22, 9.500], [20.500, 13], [21.500, 16.500], [18, 18], [16.500, 21.500], [12, 20.500], [7.500, 21.500], [6, 18], [2.500, 16.500], [3.500, 13], [2, 9.500], [4.500, 7], [5.500, 3.500], [9, 3.500]], sharp ? 0 : 1.300);
    const face = 'M8.500 8Q12 6.500 15.500 8C17 11.500 15.500 17.500 12 17.500S7 11.500 8.500 8Z';
    const ears = C(8, 7.500, 1.400) + C(16, 7.500, 1.400);
    fig('leo-lion', 'lion, leo, mane, king, zodiac, animal, figure, astrology', [
      { line: mane, body: mane, solid: mane, cuts: [{ d: 'M8 7Q12 5 16 7C18 12 16 19 12 19S6 12 8 7Z' }] },
      { line: face, tone: 2 }, F(ears, { style: 'line' }),
      { solid: face, cuts: [hole(10, 11), hole(14, 11), { d: 'M10.300 13.500H13.700L12 15.500Z' }], style: 'solid', tone: 2 },
      eye(10, 11), eye(14, 11), F('M10.800 13.500H13.200L12 15Z', { style: 'line' })
    ]);
  }
  {
    const hair = 'M12 2.500C7 2.500 5.500 6 5.500 9.500C5.500 13.500 4 15.500 3 17C5.500 18 8 17.500 9 16H15C16 17.500 18.500 18 21 17C20 15.500 18.500 13.500 18.500 9.500C18.500 6 17 2.500 12 2.500Z';
    const face = 'M8.500 9C11 9 13 8 14 6.500C14.500 8 15 8.800 15.500 9.200V11C15.500 13.500 14 15 12 15S8.500 13.500 8.500 11Z';
    fig('virgo-maiden', 'maiden, virgo, woman, girl, zodiac, figure, astrology, hair', [
      O(hair, { cuts: [{ d: face }] }), { line: face, tone: 2 }, { solid: 'M9.600 10C11.500 10 13 9.300 13.800 8.300L14.500 10.200V11C14.500 13 13.500 14 12 14S9.600 13 9.600 11Z', style: 'solid', tone: 2 },
      O('M5 22C5.500 19 8 17.500 10.500 17.500Q12 19 13.500 17.500C16 17.500 18.500 19 19 22Z', { tone: 2 })
    ]);
  }
  {
    const pan = x => O(`M${x - 3.5} 13.500H${x + 3.5}C${x + 3} 17 ${x - 3} 17 ${x - 3.5} 13.500Z`, { tone: 2 });
    fig('libra-scales', 'scales, libra, balance, justice, zodiac, figure, astrology, weigh', [
      { body: C(12, 12, 10), solid: C(12, 12, 10), tones: ['duotone'] },
      S(L([5.500, 6], [18.500, 6]) + L([12, 4], [12, 20]), 2), S(L([2.800, 13], [5.500, 6], [8.200, 13]) + L([15.800, 13], [18.500, 6], [21.200, 13]), 1.200),
      pan(5.800), pan(18.200), O((sharp) => P([[8.500, 19], [15.500, 19], [17, 21.500], [7, 21.500]], sharp ? 0 : .75)), F(C(12, 3.500, 1.300))
    ]);
  }
  {
    const body = 'M12 9C14.500 9 15.500 11 15.500 13.500S14 17.500 12 17.500S8.500 16 8.500 13.500S9.500 9 12 9Z';
    const claw = x => `M${x(9)} 9.500C${x(5)} 9 ${x(3)} 7 ${x(3.500)} 4L${x(5.500)} 6L${x(7)} 3.500C${x(8.500)} 5.500 ${x(8)} 7.500 ${x(9)} 9.500`;
    fig('scorpio-scorpion', 'scorpion, scorpio, sting, tail, zodiac, animal, figure, astrology', [
      O(body), S(claw(v => v) + claw(v => 24 - v), 1.800),
      S('M12 17.500C12 22 17 23 19.500 20.500S21 15 18.500 14.500', 2.400), F('M19.800 11.500L20.300 15.500L16.800 14.500Z'),
      S('M8.500 12L5 11.500L3.500 13.500M8.500 14.500L5 15.500L4 18M15.500 12L19 10.500', 1.300)
    ]);
  }
  fig('sagittarius-archer', 'archer, sagittarius, bow, arrow, zodiac, figure, astrology, hunter', [
    { body: C(12, 12, 10), solid: C(12, 12, 10), tones: ['duotone'] }, S('M8 2.500C17 4 20 9 20 14', 2), S('M8 2.500L9.500 13L20 14', 1),
    S(L([3, 21], [19.500, 4.500]), 1.800), F('M21.500 2.500L20.500 8L16 3.500Z'),
    S(L([3, 21], [3, 17]) + L([3, 21], [7, 21]) + L([5.500, 18.500], [5.500, 15]) + L([5.500, 18.500], [9, 18.500]), 1.500)
  ]);
  {
    const goat = 'M6.500 7C9 6 11 7 11.500 10C14 10 15.500 11.500 15.500 14C15.500 17 12.500 18 10 17C8 16 7.500 14 7.500 12.500L3.500 12C2.500 10 4.500 7.500 6.500 7Z';
    fig('capricorn-sea-goat', 'sea, goat, capricorn, tail, zodiac, animal, figure, astrology', [
      O(goat, { cuts: [hole(6.500, 9.500, .9)] }), eye(6.500, 9.500),
      S('M8 6.500C8.500 3 12 1.500 15 3.500M4.500 12.500L4 15.500', 2),
      S('M13.500 16C16 20.500 21 19 20 14', 3), O('M20 15L16.500 9.500Q18.500 11 20 9Q20.500 11 21.800 11Z', { tone: 2 })
    ]);
  }
  {
    const jar = 'M13 3.500L16.500 2C20.500 2.500 22.500 6 21 9C19.500 12 15.500 11.500 14 9.500L12 8.500L13.500 7C12.500 6 12.500 4.500 13 3.500Z';
    fig('aquarius-water-bearer', 'water, bearer, aquarius, jar, pour, zodiac, figure, astrology', [
      O(C(6.500, 4.500, 2.500)), O('M3 17V11C3 9 4.500 8 6.500 8S10 9 10 11V17Z'),
      O(jar, { tone: 2 }), S('M9 10L14.500 9', 1.800),
      S('M12.500 9.500C12 12.500 13.500 14 13 17', 2),
      S('M3 20.500Q5.500 18.500 8 20.500T13 20.500T18 20.500T21 20.500', 1.800)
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
