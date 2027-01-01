/* Elements and landscape: fire, water, mountains, coasts and rocks. */
{
  const add = (name, keys, parts) => icon({ name, src: 'own', keys, parts });
  const S = (d, w = 2.5, more = {}) => ({ line: d, solid: d, width: w, tone: 2, ...more });
  const F = (d, more = {}) => ({ fill: d, line: d, solid: d, tone: 2, ...more });
  const O = (d, more = {}) => ({ line: d, body: d, solid: d, ...more });
  const halo = d => ({ body: d, solid: d, tones: ['duotone'] });
  const poly = (pts, r = .9) => (sharp) => P(pts, sharp ? 0 : r);
  const rect = (x, y, X, Y, r = 1) => (sharp) => box(x, y, X, Y, sharp ? 0 : r);
  const water = (y, x = 2.5, X = 21.5) => { const s = (X - x) / 4; return `M${x} ${y}q${n(s / 2)} -2 ${n(s)} 0t${n(s)} 0t${n(s)} 0t${n(s)} 0`; };
  const ground = y => S(L([2, y], [22, y]), 1.8);

  add('campfire', 'campfire, fire, camping, bonfire, wood, outdoor, flame', [
    O((sharp) => `M12 ${sharp ? 5 : 3}C13 ${sharp ? 7.500 : 6.500} 17.500 8.500 17.500 12C17.500 15 15 16.500 12 16.500S6.500 15 6.500 12C6.500 9.500 8 8.500 9 7C9.500 8.500 10 9 11 9.500C11 7 11 ${sharp ? 6.500 : 5} 12 ${sharp ? 5 : 3}Z`),
    S(L([3.500, 17.500], [20.500, 21.500]) + L([20.500, 17.500], [3.500, 21.500]), 2.400)
  ]);
  const drop = (x, y, s) => `M${x} ${y}C${n(x + 2 * s)} ${n(y + 4 * s)} ${n(x + 7 * s)} ${n(y + 8 * s)} ${n(x + 7 * s)} ${n(y + 12.5 * s)}a${n(7 * s)} ${n(7 * s)} 0 0 1 ${n(-14 * s)} 0C${n(x - 7 * s)} ${n(y + 8 * s)} ${n(x - 2 * s)} ${n(y + 4 * s)} ${x} ${y}Z`;
  add('water-drop', 'water, drop, liquid, rain, droplet, blue, drink', [false, true].flatMap(tip => carved(drop(12, tip ? 4 : 2, tip ? .95 : 1.05), [bend([8.500, 14.500], [8.800, 18.200], [12, 18.700])]).map(p => {
    /* the sharp tip is mitred, so that outline starts lower */
    const only = g => g && ((sharp) => sharp === tip ? g : '');
    return { ...p, line: only(p.line), body: only(p.body), solid: only(p.solid), fill: only(p.fill), cuts: p.cuts?.map(c => ({ d: only(c.d) })) };
  })));
  add('water-drops', 'water, drops, liquid, splash, droplets, humid, rain', [
    O(drop(8.500, 2.500, .85)), O(drop(17.500, 11, .55), { tone: 2 })
  ]);
  {
    const curl = 'M2 20.500C2 10.500 8 3.500 15 3.500C19.500 3.500 22 6.500 22 9.500C20 8 16.500 8 15.500 10.500C14.500 13.500 17 17 22 17.500V20.500Z';
    add('wave', 'wave, sea, ocean, surf, water, tide, beach', carved(curl, [bend([7, 17.500], [7, 12], [10, 8.500], [13, 7])]));
  }
  add('waves', 'waves, sea, ocean, water, swim, river, tide', [
    { body: (sharp) => box(2, 3, 22, 21, sharp ? 0 : 4), tones: ['duotone'] }, S(water(7), 1.800), S(water(12.500), 1.800, { tone: 1 }), S(water(18), 1.800)
  ]);
  add('whirlpool', 'whirlpool, vortex, spiral, water, swirl, sea, eddy', [
    halo(C(12, 12, 10)),
    S('M12 12C13 11 14.500 12 14 13.500C13.200 16 9 15.500 8.500 12.500C8 8.500 12 6.500 15 7.500C19 9 19.500 15 16.500 18C13 21.500 6 21 3.500 16C1.500 11 4 4.500 10 3C14 2 18 3 20.500 5.500', 2)
  ]);
  add('mountain', 'mountain, peak, summit, hiking, climb, nature, landscape', [
    O(poly([[2, 20.500], [12, 3.500], [22, 20.500]]), { cuts: [{ d: 'M8.300 11.500L10 10.500L12 12L14 10.500L15.700 11.500L12 5.500Z' }] }),
    S('M7.500 11L10 10L12 11.800L14 10L16.500 11', 1.200, { style: 'line' }),
    { solid: 'M8.300 11.500L10 10.500L12 12L14 10.500L15.700 11.500L12 5.500Z', style: 'solid', tone: 2, tones: ['duotone'] }
  ]);
  add('mountains', 'mountains, range, snow, peaks, alps, hiking, landscape', [
    O(poly([[1.500, 20], [9, 5], [16.500, 20]]), { cuts: [{ d: 'M6.800 11L9 12.500L11.200 11L9 6.800Z' }] }),
    O(poly([[14, 15], [17, 9], [22.500, 20], [16.500, 20]]), { tone: 2 }),
    S('M6 11L7.500 12.500L9 11.500L10.500 12.500L12 11', 1.200, { style: 'line' }),
    { solid: 'M6.800 11L9 12.500L11.200 11L9 6.800Z', style: 'solid', tone: 2, tones: ['duotone'] }
  ]);
  add('volcano', 'volcano, eruption, lava, mountain, magma, disaster, smoke', [
    ...carved(poly([[2, 21.500], [8.500, 10.500], [15.500, 10.500], [22, 21.500]]), [[[12, 12.300], [12, 15], [10.500, 18.500]]]),
    S('M12 7.500V2.500M8 7.500L5.500 4.500M16 7.500L18.500 4.500', 2)
  ]);
  add('hill', 'hill, mound, green, landscape, countryside, slope, nature', [
    ...carved('M2 20C5 20 7 9 12.500 9S19 20 22 20Z', [bend([7.800, 17], [9.500, 12.500], [12.500, 11.800])]), F(C(18.500, 6, 2.500))
  ]);
  add('desert', 'desert, dunes, sand, sun, dry, sahara, cactus, landscape', [
    F(C(18, 5.500, 2.800)),
    S('M7.500 16.500V4', 3), S('M7.500 12.500H3.500V8.500M7.500 10H11.500V7', 2),
    ...carved('M2 18.500C6 16 10 15.500 13.500 17C16 13.500 19 13.500 22 15V21.500H2Z', [bend([16, 15.500], [15.500, 18.500], [12.500, 20])])
  ]);
  {
    const stream = 'M11 6.500H13C12 8.500 16.500 10 16 12.500S12 15 14 17.500S20 19.500 21 22H3C4 19 9 17.500 10 15S12.500 12.500 11 11S9.800 8 11 6.500Z';
    add('river', 'river, stream, water, flow, nature, landscape, bank, valley', [
      O(stream, { tone: 2 }), S('M2 6.500H22M3.500 6.500Q7 1 10.500 6.500M12.500 6.500Q17 0 21 6.500', 1.600, { tone: 1 })
    ]);
  }
  {
    const rock = [[2, 10.5], [9.5, 10.5], [8, 13.5], [9.5, 16.5], [2, 16.5]];
    add('waterfall', 'waterfall, cascade, water, falls, cliff, pool, nature, river', [
      O(poly(rock)),
      S((sharp, bold) => bold ? 'M2 2.5H11C17 2.5 20 7 20 16M2 7H9.500C13 7 14 10 14 16' : 'M2 2.500H11C17 2.500 20 7 20 16M2 5.300H10.500C15 5.300 17 9 17 16M2 8H10C12.500 8 14 10.500 14 16', 1.700),
      S(water(19.500, 2, 22), 1.600), S(water(22, 7, 19), 1.400)
    ]);
  }
  {
    const lake = 'M3 16C3 13 7 12.500 11 13S21 12.500 21.500 16S17 21 12 21S3 19.500 3 16Z';
    add('lake', 'lake, pond, water, nature, landscape, fishing, shore', [
      ...carved(lake, [[[7, 16], [11.500, 16]], [[12.500, 18.300], [17, 18.300]]]), S(L([6.500, 10], [6.500, 12]) + L([17, 10], [17, 12]), 1.600),
      O(poly([[6.500, 3], [10, 10], [3, 10]]), { tone: 2 }), O(poly([[17, 5], [20, 10], [14, 10]]), { tone: 2 })
    ]);
  }
  add('island', 'island, palm, tropical, beach, sand, sea, holiday', [
    O('M4 18C6 14.500 9 14 12 14S18 14.500 20 18Z'),
    S('M11.500 14C11.500 11 12.500 9 14 7.500', 2),
    S('M14 7.500C11.500 4.500 8 5 6.500 8M14 7.500C13 4 10 2.500 8 3M14 7.500C15.500 4 18.500 3.500 20.500 5M14 7.500C17.500 7 20 9 20 12', 1.800),
    S(water(21, 2, 22), 1.600)
  ]);
  add('beach', 'beach, umbrella, sand, sea, summer, holiday, sun', [
    O('M3 10C3 5.500 7 2.500 11.500 3.500S18 7.500 18 12.500C15.500 11 14 11 12.500 11.500C11.500 9.500 9.500 9.500 8 10C6.500 9 4.500 9 3 10Z', { tone: 2 }),
    S(L([11, 10.500], [8, 19]), 1.800), O('M2 19C7 17 17 17 22 19V21.500H2Z'), F(C(19.500, 5, 2.200))
  ]);
  {
    const rock = 'M2 21.500C2 12 5 4 12 3.500S22 11 22 21.500Z', mouth = 'M7.500 21.500V17C7.500 11 16.500 11 16.500 17V21.500Z';
    add('cave', 'cave, cavern, tunnel, rock, grotto, shelter, mountain', [
      { line: rock, body: rock, solid: rock, cuts: [{ d: mouth }] }, { line: mouth, tone: 2 }, { solid: mouth, style: 'solid', tone: 2, tones: ['duotone'] }
    ]);
  }
  add('cliff', 'cliff, edge, rock, drop, coast, height, sea, landscape', [
    ...carved(poly([[2, 5], [15, 5], [15.5, 7.5], [11.5, 11], [12.5, 13], [10, 17], [11, 21.5], [2, 21.5]], .6), [[[6.5, 8.5], [8, 12], [6, 17.5]]]),
    S('M5 5V3.5M8.5 5V3M12 5V3.5', 1.4), S(water(16.5, 14, 22), 1.6), S(water(20.5, 13.5, 21.5), 1.6)
  ]);
  const boulder = poly([[3, 20], [2.500, 14], [6.500, 7.500], [13, 5], [19, 9], [21.500, 15], [20, 20]], 2);
  add('rock', 'rock, stone, boulder, pebble, mineral, nature, heavy', carved(boulder, [[[13, 7], [11, 11.500], [14.500, 14.500]], [[9.500, 12], [6, 13.500]]]));
  add('rocks', 'rocks, stones, pebbles, gravel, boulders, pile, nature', [
    O(poly([[6, 12], [7.500, 5], [13, 3], [17, 7], [16, 12]], 2), { tone: 2 }),
    O(poly([[2, 21], [2.500, 15.500], [7, 13.500], [11, 16], [11, 21]], 2)),
    O(poly([[13, 21], [12.500, 16], [17, 14], [21.500, 16.500], [22, 21]], 2))
  ]);
  add('crystal', 'crystal, gem, mineral, quartz, shard, stone, magic', [
    ...carved(poly([[8.500, 6], [12, 2], [15.500, 6], [15.500, 21], [8.500, 21]], .6), [[[12, 6.500], [12, 18]]], { tone: 2 }),
    O(poly([[2.500, 11.500], [5.500, 10], [8.500, 14], [8.500, 21], [5, 21]], .6), { solid: poly([[2.500, 11.500], [5.500, 10], [7.400, 13], [7.400, 21], [5, 21]], .6) }),
    O(poly([[15.500, 14], [18.500, 10], [21.500, 11.500], [19, 21], [15.500, 21]], .6), { solid: poly([[16.600, 13], [18.500, 10], [21.500, 11.500], [19, 21], [16.600, 21]], .6) })
  ]);
  add('iceberg', 'iceberg, ice, arctic, glacier, sea, frozen, cold', [
    O(poly([[5, 10], [9, 6], [10.500, 8], [13.500, 2.500], [19, 10]])),
    O(poly([[4, 13], [20, 13], [21.500, 16], [17, 21.500], [9, 21], [3, 16.500]]), { tone: 2 }),
    S(L([1.500, 11.500], [22.500, 11.500]), 1.300)
  ]);
  add('footpath', 'footpath, path, trail, walk, track, route, hiking', [
    O('M11 10H13C12.500 13 20 14 19 21.500H5C6.500 17 14 16 11 10Z'),
    S(L([2, 8], [6, 4], [9, 8]) + L([14, 8], [18, 3], [22, 8]), 1.600), ground(8)
  ]);
  const pine = (x, top, bottom, w) => poly([[x, top], [x + w / 2, n(top + (bottom - top) / 2)], [x + w / 4, n(top + (bottom - top) / 2)], [x + w, bottom], [x - w, bottom], [x - w / 4, n(top + (bottom - top) / 2)], [x - w / 2, n(top + (bottom - top) / 2)]], .5);
  add('forest', 'forest, trees, woods, pine, nature, park, jungle', [
    O(pine(7.500, 3, 18, 5)), O(pine(17, 6, 18, 5), { tone: 2 }), S(L([7.500, 18], [7.500, 22]) + L([17, 18], [17, 22]), 2.200)
  ]);
}
