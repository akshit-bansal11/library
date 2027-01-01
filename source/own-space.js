/* Space: planets told apart by their real features, moon phases, deep sky and spacecraft. */
{
  const add = (name, keys, parts) => icon({ name, src: 'own', keys, parts });
  /* stroke in line styles, bar of width w in solid */
  const S = (d, w = 2.5, more = {}) => ({ line: d, solid: d, width: w, tone: 2, ...more });
  /* the same filled patch in every style */
  const F = (d, more = {}) => ({ fill: d, line: d, solid: d, tone: 2, ...more });
  /* outlined closed shape, filled in solid */
  const O = (d, more = {}) => ({ line: d, body: d, solid: d, ...more });
  /* soft plate seen only in duo */
  const halo = d => ({ body: d, solid: d, tones: ['duotone'] });
  /* a round body: features are lines in line styles, holes in solid, and come back strong in solid duo */
  const ball = (r, lines, holes, more = []) => {
    const rim = C(12, 12, r);
    return [
      { line: rim, body: rim, solid: C(12, 12, r + .75), cuts: holes.map(d => ({ d })) },
      ...lines.map(d => ({ line: d, tone: 2 })),
      ...holes.map(d => ({ solid: d, style: 'solid', tone: 2, tones: ['duotone'] })),
      ...more
    ];
  };

  {
    const thin = d => (s, bold) => bold ? '' : d;
    const pits = [C(9.900, 10.200, 1.700), C(13.900, 14, 1.900), C(14.600, 9.200, .5)], big = [C(9.800, 10, 1.500), C(14, 14, 1.700)];
    const holes = [C(9.900, 10.200, 2), C(13.900, 14.100, 2.200), C(14.900, 9, 1)];
    const rim = C(12, 12, 6.750);
    add('mercury', 'mercury, planet, small, craters, solar, system, astronomy, space', [
      { line: rim, body: rim, solid: C(12, 12, 7.500), cuts: holes.map(d => ({ d })) },
      ...pits.map(d => ({ line: thin(d), tone: 2 })),
      ...big.map(d => ({ fill: (s, bold) => bold ? d : '', tone: 2 })),
      ...holes.map(d => ({ solid: d, style: 'solid', tone: 2, tones: ['duotone'] }))
    ]);
  }
  add('venus', 'venus, planet, clouds, bands, solar, system, astronomy, space', ball(9.25,
    ['M3.3 9C6.5 6.5 9 10.5 13 9.5S18 7.5 20.7 9', 'M3.3 15C6 13 9 16.5 13 15.5S18 13.5 20.7 15'],
    ['M4.4 8.6C7.5 6.5 9.5 9.6 13 8.8S17.5 7 19.6 8.4V10.2C17.5 8.9 16.5 10.2 13.2 10.8S7.5 8.8 4.4 10.4Z', 'M4.4 14.6C7.5 12.8 9.5 15.6 13 14.8S17.5 13 19.6 14.4V16.2C17.5 14.9 16.5 16.2 13.2 16.8S7.5 14.8 4.4 16.4Z']));
  const land = [
    [[5, 6], [9, 4.8], [11.5, 7.5], [9.2, 9], [9, 11.8], [6.8, 11], [4.2, 9]],
    [[9.5, 13], [13, 14.5], [11.8, 17], [10.2, 19], [8.8, 15.5]],
    [[14.5, 8.5], [18.8, 8.8], [19.5, 11.5], [17.5, 13.5], [16.8, 16.5], [15.2, 13], [13.5, 11]]
  ].map(p => (sharp) => P(p, sharp ? 0 : 1.2));
  add('earth', 'earth, world, globe, planet, continents, map, geography, space', ball(9.25, land, land));
  add('mars', 'mars, red, planet, polar, cap, canyon, solar, space', ball(9.25,
    ['M7.5 4C8.5 8 15.500 8 16.500 4', 'M5.5 13.5C8 11.5 10 14 13 12.5S16.5 11.5 18.5 11', C(10, 17, 1.3)],
    ['M8.400 5C10 7.4 14 7.4 15.600 5C13.5 3.700 10.500 3.700 8.400 5Z', 'M5.5 14C7.5 10.5 10.5 13 13 11.8S17 10.500 18.5 11C17 12.500 16 12.800 13.500 13.800S8 12.500 5.5 14Z', C(10, 17, 1.5)]));
  add('jupiter', 'jupiter, giant, planet, bands, red, spot, solar, space', ball(9.25,
    ['M3.7 8H20.3', 'M2.8 12.500H21.2', 'M12 17a2.500 1.600 0 1 0 5 0a2.500 1.600 0 1 0 -5 0Z'],
    ['M5 7.200H19V8.900H5Z', 'M4 11.500H20V13.300H4Z', 'M11.500 16.700a2.900 1.900 0 1 0 5.800 0a2.900 1.900 0 1 0 -5.800 0Z']));

  const ringed = (name, keys, disc, ring, solid, more = []) => add(name, keys, [
    { line: disc, body: disc, solid },
    S(ring, 1.9),
    ...more
  ]);
  ringed('saturn', 'saturn, planet, ring, rings, tilted, solar, system, space', C(12, 12, 5.5),
    'M15.15 7.49A10.5 3.5 -20 1 1 6.69 10.57',
    'M6.96 15.25A6 6 0 1 1 17.95 11.25A10.5 1.6 -20 0 1 6.96 15.25ZM16.63 15.82A6 6 0 0 1 10.9 17.9A10.5 5.4 -20 0 0 16.63 15.82Z');
  ringed('uranus', 'uranus, planet, upright, ring, ice, giant, solar, space', C(12, 12, 6.25),
    'M9.42 6.31A3.2 9.6 0 1 1 9.42 17.69',
    'M13.07 18.67A6.75 6.75 0 1 1 13.07 5.33A1.4 9.6 0 0 1 13.07 18.67ZM16.16 6.69A6.75 6.75 0 0 1 16.16 17.31A5 9.6 0 0 0 16.16 6.69Z');
  ringed('planet', 'planet, world, ring, moon, space, astronomy, sphere, orbit', C(11, 13, 6),
    'M16.71 11.14A9 2.4 0 1 1 5.29 11.14',
    'M4.52 13.52A6.5 6.5 0 1 1 17.48 13.52A9 .7 0 0 1 4.52 13.52ZM16.55 16.39A6.5 6.5 0 0 1 5.45 16.39A9 4.3 0 0 0 16.55 16.39Z',
    [O(C(19.25, 4.75, 2), { tone: 2 })]);

  add('neptune', 'neptune, planet, blue, storm, dark, spot, solar, space', ball(9.25,
    ['M7.500 7Q12.500 5.500 17 7.500', 'M5 10.500Q8 9.500 11.500 10', C(14, 15, 2.300)],
    ['M7 6.500Q12.500 4.500 18 7.500Q12.500 6.800 7 8Z', 'M4.500 10Q8 8.500 12.500 9.800Q8 10.300 4.800 11.500Z', C(14, 15, 2.700)]));
  const heart = 'M13.5 16.5C10.5 14.5 9.5 13 9.5 11.5C9.5 9 12.5 8.5 13.5 10.8C14.5 8.5 17.2 9 17.2 11.5C17.2 13 16.5 14.5 13.5 16.5Z';
  add('pluto', 'pluto, dwarf, planet, heart, plain, small, solar, space', ball(7, [heart], [heart]));

  const maria = [C(9, 8.8, 2.4), C(15, 15, 2.8), C(8, 15.8, 1.2)];
  add('moon-full', 'moon, full, phase, craters, night, lunar, sky, astronomy', ball(9.25, maria, maria));

  /* phases: the whole disc stays outlined, the lit part is filled */
  const phase = (name, keys, lit, bright) => add(name, keys, [
    { line: C(12, 12, 9.25), body: C(12, 12, 9.25), solid: C(12, 12, 10) + C(12, 12, 8.4) },
    F(lit, { solid: bright })
  ]);
  const moon = [
    ['crescent-waxing', 1, 'crescent', 'waxing'], ['half-first', 2, 'half', 'first, quarter'], ['gibbous-waxing', 3, 'gibbous', 'waxing'],
    ['gibbous-waning', -3, 'gibbous', 'waning'], ['half-last', -2, 'half', 'last, quarter'], ['crescent-waning', -1, 'crescent', 'waning']
  ];
  for (const [id, k, a, b] of moon) {
    const side = k > 0 ? 1 : 0, kind = Math.abs(k);
    const shape = r => `M12 ${12 - r}A${r} ${r} 0 0 ${side} 12 ${12 + r}` + (kind === 2 ? 'Z' : `A${n(r * .48)} ${r} 0 0 ${kind === 1 ? 1 - side : side} 12 ${12 - r}Z`);
    phase(`moon-${id}`, `moon, ${a}, ${b}, phase, night, lunar, sky`, shape(9.25), shape(10));
  }
  {
    const dashes = Array.from({ length: 8 }, (_, i) => {
      const at = t => `${n(12 + 9.25 * Math.cos(t))} ${n(12 + 9.25 * Math.sin(t))}`, t = i * Math.PI / 4;
      return `M${at(t - .2)}A9.25 9.25 0 0 1 ${at(t + .2)}`;
    }).join('');
    add('moon-new', 'moon, new, phase, dark, night, lunar, sky, astronomy', [
      S(dashes),
      { body: C(12, 12, 6.5), solid: C(12, 12, 6.5) }
    ]);
  }

  add('galaxy', 'galaxy, spiral, arms, stars, universe, cosmos, space, astronomy', [
    halo(C(12, 12, 8.5)),
    F(C(12, 12, 2.2)),
    S('M13.5 12C14.5 8.5 10 7 7 9.500S4 17 9 20.500'),
    S('M10.5 12C9.500 15.500 14 17 17 14.500S20 7 15 3.500')
  ]);
  {
    const band = 'M2 16.500C5 15 7 12 10 10S16 5 19 2.500C21 3 22 4.500 22 6.500C19.500 8 17.500 11.500 14.500 14S8.500 18 6.500 22C4 21.500 2.500 19.500 2 16.500Z';
    const star = (x, y, r) => `M${x} ${n(y - r)}Q${x} ${y} ${n(x + r)} ${y}Q${x} ${y} ${x} ${n(y + r)}Q${x} ${y} ${n(x - r)} ${y}Q${x} ${y} ${x} ${n(y - r)}Z`;
    const dots = [star(6, 6, 4), star(18.500, 18, 3.500), C(11.500, 3.500, 1), C(21, 12.500, 1)];
    const lane = [[5, 18], [8.500, 15.200], [11.500, 13], [13.500, 10.500], [16.500, 8], [19.500, 5]];
    add('milky-way', 'milky, way, galaxy, band, stars, night, universe, space', [
      { line: band, body: band, solid: band, cuts: [{ d: slot(lane, 1.100) }] },
      { line: (s, bold) => bold ? '' : P(lane, 0, false), tone: 2 },
      { solid: slot(lane, 1.100), style: 'solid', tone: 2, tones: ['duotone'] },
      ...dots.map(d => ({ fill: d, solid: d, tone: 2 }))
    ]);
  }
  add('solar-system', 'solar, system, sun, orbits, planets, astronomy, space, universe', [
    halo(C(12, 12, 9.500)),
    { line: C(12, 12, 6) + C(12, 12, 10), solid: C(12, 12, 6) + C(12, 12, 10), width: 1.100, solidTone: 2 },
    F(C(12, 12, 2)), F(C(16.200, 7.800, 1.500)), F(C(5, 19, 1.500)), F(C(3.800, 7, 1))
  ]);
  const twinkle = (x, y, r) => `M${x} ${n(y - r)}Q${x} ${y} ${n(x + r)} ${y}Q${x} ${y} ${x} ${n(y + r)}Q${x} ${y} ${n(x - r)} ${y}Q${x} ${y} ${x} ${n(y - r)}Z`;
  add('star-cluster', 'star, cluster, stars, group, night, sky, astronomy, space', [
    halo(C(12, 12, 10)),
    ...[twinkle(8, 8, 6), twinkle(17, 13.500, 5), twinkle(8.500, 18, 4), C(17.500, 4.500, 1.400), C(16, 20.500, 1.400)].map(d => ({ fill: d, solid: d, tone: 2 }))
  ]);

  const star = (x, y, R, k = .45) => (sharp) => P(Array.from({ length: 10 }, (_, i) => {
    const a = i * Math.PI / 5 - Math.PI / 2, r = i % 2 ? R * k : R;
    return [n(x + r * Math.cos(a)), n(y + r * Math.sin(a))];
  }), sharp ? 0 : .6);
  add('shooting-star', 'shooting, star, wish, trail, meteor, night, sky, magic', [
    O(star(14, 10, 6)),
    S(L([3, 15], [7, 11]), 2), S(L([3.500, 21.500], [11, 14]), 2), S(L([10.500, 20.500], [13.500, 17.500]), 2)
  ]);
  add('comet-tail', 'comet, tail, ice, orbit, sky, astronomy, space, halley', [
    O('M4.300 13.300C8 8 14 4 21 3C20 10 16 16 10.700 19.700A4.500 4.500 0 0 0 4.300 13.300Z', { solid: 'M4 13C8 8 14 3.500 21.500 2.500C20.500 10 16.500 16 11 20A5 5 0 0 0 4 13Z' }),
    O(C(7.500, 16.500, 4.500), { tone: 2, solid: C(7.500, 16.500, 4.200) })
  ]);
  {
    const rock = (sharp) => P([[8, 3.500], [15, 3], [20.500, 8], [20, 14.500], [16, 20.500], [9, 20], [3.500, 15.500], [4, 8.500]], sharp ? 0 : 2);
    const pits = [C(9.500, 9, 2), C(15.500, 13, 2.500), C(9, 15.500, 1.200)];
    add('asteroid', 'asteroid, rock, space, craters, meteorite, astronomy, boulder, belt', [
      O(rock, { cuts: pits.map(d => ({ d })) }),
      ...pits.map(d => ({ line: d, tone: 2 })),
      ...pits.map(d => ({ solid: d, style: 'solid', tone: 2, tones: ['duotone'] }))
    ]);
  }
  add('meteor', 'meteor, fire, falling, rock, burning, impact, space, fireball', [
    O((sharp) => P([[5, 12], [10, 10.500], [14, 13.500], [13.500, 19], [9, 21.500], [4, 19], [3, 15]], sharp ? 0 : 1.500), { tone: 2, cuts: [{ d: C(7.500, 15, 1.300) }, { d: C(10.500, 18, 1) }] }),
    F(C(7.500, 15, 1), { style: 'line' }), F(C(10.500, 18, .7), { style: 'line' }),
    S('M7 9.500C10 6 14 4 20 2.500M12 11C14.500 8.500 17 7.500 21.500 6.500M15 15C16.500 13 18.500 12 21 11.500', 2.200),
    halo('M5 12L21.500 2.500L21 11.500L14 19Z')
  ]);
  add('black-hole', 'black, hole, gravity, horizon, disc, light, space, physics', [
    halo(C(12, 12, 10)),
    F(C(12, 11.500, 3.800)),
    S('M4.800 12C4.800 7.500 8 4.300 12 4.300S19.200 7.500 19.200 12', 2),
    S('M7.500 14.800C4.500 14.500 2 13.800 2 13C2 15.800 6.500 18 12 18S22 15.800 22 13C22 13.800 19.500 14.500 16.500 14.800', 2)
  ]);
  {
    const gas = 'M7 5C10 2 13 6.500 16 5S22 7 20.500 11S23 17 18.500 18.500S13 22.500 9.500 19.500S2 18.500 3.500 14S2.500 7.500 7 5Z';
    add('nebula', 'nebula, gas, cloud, stars, dust, cosmos, space, astronomy', [
      O(gas, { cuts: [{ d: twinkle(10, 10, 4) }, { d: twinkle(15.500, 15, 3) }] }),
      F(twinkle(10, 10, 3.500), { style: 'line' }), F(twinkle(15.500, 15, 2.800), { style: 'line' }),
      ...[twinkle(10, 10, 4), twinkle(15.500, 15, 3)].map(d => ({ solid: d, style: 'solid', tone: 2, tones: ['duotone'] }))
    ]);
  }
  {
    const rays = Array.from({ length: 8 }, (_, i) => {
      const a = i * Math.PI / 4, at = r => [n(12 + r * Math.cos(a)), n(12 + r * Math.sin(a))];
      return L(at(8.800), at(i % 2 ? 9.300 : 10));
    }).join('');
    add('solar-eclipse', 'solar, eclipse, sun, moon, corona, sky, astronomy, dark', [
      halo(C(12, 12, 8)),
      F(C(12, 12, 5.800)),
      S(rays, 2)
    ]);
  }
  add('lunar-eclipse', 'lunar, eclipse, moon, earth, shadow, alignment, astronomy, sky', [
    O(C(7.500, 12, 5), { solid: C(7.500, 12, 5.500) }),
    { body: 'M7 6.500L22 10V14L7 17.500Z', solid: 'M13.500 8.500L22.500 10.500V13.500L13.500 15.500Q15 12 13.500 8.500Z', tones: ['duotone'] },
    S(L([9, 5.800], [22, 9]) + L([9, 18.200], [22, 15]), 1.300),
    F(C(18, 12, 2.200))
  ]);
  add('orbit', 'orbit, path, planet, moon, revolve, gravity, space, trajectory', [
    halo('M3.500 16.800C1.800 14 5 9.800 10.500 6.600S21 3.800 22.500 7.200Z'),
    { line: 'M20.500 7.200C22.200 10 19 14.200 13.500 17.400S5.200 19.600 3.500 16.800S5 9.800 10.500 6.600S18.800 4.400 20.500 7.200Z', solid: 'M20.500 7.200C22.200 10 19 14.200 13.500 17.400S5.200 19.600 3.500 16.800S5 9.800 10.500 6.600S18.800 4.400 20.500 7.200Z', width: 1.500 },
    O(C(12, 12, 3.300), { tone: 2, solid: C(12, 12, 3.800) }),
    F(C(18.800, 6, 2.200))
  ]);

  /* a box on its own axes, turned by deg about (cx, cy) */
  const turned = (cx, cy, deg) => (x, y, X, Y, r = .75) => (sharp) => {
    const c = Math.cos(deg * Math.PI / 180), s = Math.sin(deg * Math.PI / 180);
    return P([[x, y], [X, y], [X, Y], [x, Y]].map(([u, v]) => [n(cx + u * c - v * s), n(cy + u * s + v * c)]), sharp ? 0 : r);
  };
  {
    const t = turned(12, 12, 45);
    add('satellite', 'satellite, orbit, solar, panels, signal, space, communication, gps', [
      O(t(-2.800, -3.800, 2.800, 3.800, 1.200), { tone: 2 }),
      O(t(-10.500, -3, -5.500, 3)), O(t(5.500, -3, 10.500, 3)),
      S(L([8, 8], [10, 10]) + L([14, 14], [16, 16]), 1.500),
      { line: (s, bold) => bold ? '' : 'M3.500 17A4 4 0 0 0 7 20.500', solid: 'M3.500 17A4 4 0 0 0 7 20.500', width: 1.800, tone: 2 }
    ]);
  }
  add('space-station', 'space, station, iss, orbit, panels, module, science, astronaut', [
    O((sharp) => box(9.500, 7, 14.500, 17, sharp ? 0 : 2.500), { tone: 2 }),
    ...[[2, 2.500], [17.500, 2.500], [2, 14.500], [17.500, 14.500]].map(([x, y]) => O((sharp) => box(x, y, x + 4.500, y + 7, sharp ? 0 : .75))),
    S(L([4.200, 12], [9.500, 12]) + L([14.500, 12], [19.800, 12]) + L([4.200, 9.500], [4.200, 14.500]) + L([19.800, 9.500], [19.800, 14.500]), 1.500),
    S(L([12, 3.500], [12, 7]) + L([12, 17], [12, 20.500]), 1.800)
  ]);
  {
    const t = turned(12, 10, -32);
    add('telescope', 'telescope, astronomy, stargazing, observe, lens, tripod, science, space', [
      O(t(-8.500, -2.200, 4, 2.200)), O(t(4, -3.300, 8.500, 3.300), { tone: 2 }),
      S(L([11, 12], [6.500, 21.500]) + L([11, 12], [16, 21.500]) + L([11, 12], [11.300, 21]), 1.800)
    ]);
  }
  {
    const dome = 'M4.500 12.500A7.500 8.500 0 0 1 19.500 12.500Z', slit = 'M11 4.600H14.500V11H11Z';
    add('observatory', 'observatory, dome, telescope, astronomy, stars, science, building, sky', [
      { line: dome, body: dome, solid: 'M4 12.500A8 9 0 0 1 20 12.500Z', cuts: [{ d: slit }] },
      O((sharp) => box(5.500, 12.500, 18.500, 21, sharp ? 0 : 1), { tone: 2, solid: (sharp) => box(5, 14, 19, 21.500, sharp ? 0 : 1), cuts: [{ d: 'M10.500 21.500V18a1.500 1.500 0 0 1 3 0V21.500Z' }] }),
      S('M11.500 11L18.500 3.500', 2.800),
      S(L([11, 21], [11, 18]) + L([13, 18], [13, 21]), 1, { style: 'line' })
    ]);
  }
  {
    const helmet = C(12, 10.500, 8.500), visor = (sharp) => box(6.800, 7, 17.200, 14.500, sharp ? 0 : 3.500);
    add('astronaut', 'astronaut, helmet, cosmonaut, spaceman, space, suit, visor, nasa', [
      { line: helmet, body: helmet, solid: C(12, 10.500, 9.300), cuts: [{ d: visor }] },
      { line: visor, tone: 2 },
      { solid: (sharp) => box(8, 8.200, 16, 13.300, sharp ? 0 : 2.400), style: 'solid', tone: 2 },
      O('M5 22C5.500 19.500 7 18.500 8.500 18C10.500 19.500 13.500 19.500 15.500 18C17 18.500 18.500 19.500 19 22Z', { tone: 2 })
    ]);
  }
  {
    const saucer = 'M2 13.500C2 11 6.500 9.500 12 9.500S22 11 22 13.500S17.500 17.500 12 17.500S2 16 2 13.500Z';
    const dome = 'M7 10C7 6.500 9 4 12 4S17 6.500 17 10Q12 11.500 7 10Z';
    add('ufo', 'ufo, flying, saucer, alien, spaceship, abduction, space, extraterrestrial', [
      O(dome, { tone: 2, solid: 'M6.800 9C7.200 5.500 9 3.500 12 3.500S16.800 5.500 17.200 9Q12 8 6.800 9Z' }),
      O(saucer, { cuts: [{ d: C(6.500, 13.500, 1) }, { d: C(12, 14.500, 1) }, { d: C(17.500, 13.500, 1) }] }),
      ...[C(6.500, 13.500, .5), C(12, 14.500, .5), C(17.500, 13.500, .5)].map(d => F(d, { style: 'line' })),
      S(L([8, 19.500], [6.500, 22]) + L([16, 19.500], [17.500, 22]) + L([12, 20], [12, 22]), 1.500)
    ]);
  }
  add('moon-rover', 'moon, rover, lunar, vehicle, wheels, exploration, robot, mars', [
    O((sharp) => box(3, 11, 20, 14.500, sharp ? 0 : 1)),
    ...[5.200, 18.800].map(x => O(C(x, 19, 2.800), { tone: 2, solid: C(x, 19, 3.100) + C(x, 19, 1) })),
    O((s, bold) => bold ? '' : C(12, 19, 2.800), { tone: 2, solid: C(12, 19, 3.100) + C(12, 19, 1) }),
    S(L([15.500, 11], [15.500, 6]), 1.800),
    O((sharp) => box(13.500, 2.500, 20, 7, sharp ? 0 : 1), { tone: 2 }),
    { line: (s, bold) => bold ? L([8, 11], [6, 5]) : L([7.500, 11], [6, 7]) + 'M2.500 6Q6 9.500 9.500 6', solid: L([7.500, 11], [6, 7]) + 'M2.500 6Q6 9.500 9.500 6', width: 1.800, tone: 2 }
  ]);
  {
    const dish = 'M3.500 5C2.500 10 4.500 14 8.500 15.500S16 15 18.500 12Z';
    add('radio-telescope', 'radio, telescope, dish, antenna, signal, astronomy, observatory, science', [
      O(dish),
      S(L([11, 8.500], [15.500, 4]), 1.800), F(C(16.500, 3.500, 1.700)),
      O((sharp) => P([[9.500, 16], [13.500, 15], [16, 21.500], [7, 21.500]], sharp ? 0 : .75), { tone: 2 }),
      S(L([4, 21.500], [19, 21.500]), 1.800)
    ]);
  }
}
