/* Stars: point stars, marked stars and star kinds, on one shared point builder. */
{
  const add = (name, keys, parts) => icon({ name, src: 'own', keys, parts });
  const S = (d, w = 2.5, more = {}) => ({ line: d, solid: d, width: w, tone: 2, ...more });
  const F = (d, more = {}) => ({ fill: d, line: d, solid: d, tone: 2, ...more });
  const O = (d, more = {}) => ({ line: d, body: d, solid: d, ...more });
  const halo = d => ({ body: d, solid: d, tones: ['duotone'] });
  /* a star of `points` points: outer R, inner R * k, corner radius r */
  const poly = (points, x, y, R, k, r = .7, turn = 0) => (sharp) => P(Array.from({ length: points * 2 }, (_, i) => {
    const a = i * Math.PI / points - Math.PI / 2 + turn, q = i % 2 ? R * k : R;
    return [n(x + q * Math.cos(a)), n(y + q * Math.sin(a))];
  }), sharp ? 0 : r);
  const five = (x, y, R, more = .48) => poly(5, x, y, R, more);
  const poly0 = pts => (sharp) => P(pts, sharp ? 0 : .6);
  /* four curved points: a twinkle */
  const twinkle = (x, y, r) => `M${x} ${n(y - r)}Q${x} ${y} ${n(x + r)} ${y}Q${x} ${y} ${x} ${n(y + r)}Q${x} ${y} ${n(x - r)} ${y}Q${x} ${y} ${x} ${n(y - r)}Z`;
  const rays = (count, from, to, turn = 0, x = 12, y = 12) => Array.from({ length: count }, (_, i) => {
    const a = i * 2 * Math.PI / count + turn;
    return L(...[from, to].map(r => [n(x + r * Math.cos(a)), n(y + r * Math.sin(a))]));
  }).join('');
  /* a shape with a strong centre: a hole in solid, filled again in solid duo */
  const cored = (shape, core, more = []) => [
    { line: shape, body: shape, solid: shape, cuts: [{ d: core }] },
    F(core, { style: 'line' }), { solid: core, style: 'solid', tone: 2, tones: ['duotone'] }, ...more
  ];
  /* a plain star; in duo its right half is the strong one */
  const halved = (shape, half) => [
    { line: shape, body: shape, solid: shape },
    { fill: half, solid: half, tone: 2, tones: ['duotone'] }
  ];
  /* tight is the radius of the sharp outline, whose mitred tips would else leave the frame */
  const starred = (points, x, y, R, k, r, tight = R) => {
    const pts = R => Array.from({ length: points * 2 }, (_, i) => {
      const a = i * Math.PI / points - Math.PI / 2, q = i % 2 ? R * k : R;
      return [n(x + q * Math.cos(a)), n(y + q * Math.sin(a))];
    });
    const line = (sharp) => P(pts(sharp ? tight : R), sharp ? 0 : r);
    return [
      { line, body: line, solid: (sharp) => P(pts(R), sharp ? 0 : r) },
      { fill: (sharp) => P(pts(sharp ? tight : R).slice(0, points + 1), sharp ? 0 : Math.min(r, .7)), solid: (sharp) => P(pts(R).slice(0, points + 1), sharp ? 0 : Math.min(r, .7)), tone: 2, tones: ['duotone'] }
    ];
  };
  const kinds = 'star, shape, sparkle';

  const big = five(12, 12.8, 10.2);
  add('star-filled-half', 'star, half, rating, score, review, favourite', [
    { line: big, body: big, solid: big, cuts: [{ d: (sharp) => P([[12, 6], [13.5, 10.8], [17.6, 10.9], [14.4, 13.8], [15.6, 18], [12, 15.6]], sharp ? 0 : .4) }] },
    F((sharp) => P([[12, 2.6], [12, 17.7], [6, 21], [7.1, 14.4], [2.3, 9.7], [9, 8.7]], sharp ? 0 : .6))
  ]);
  add('star-rounded', `${kinds}, rounded, soft, favourite`, starred(5, 12, 12.800, 10.200, .58, 2.600));
  add('star-four', `${kinds}, four, twinkle, shine, glint`, halved(twinkle(12, 12, 10.500), 'M12 1.500Q12 12 22.500 12Q12 12 12 22.500Z'));
  add('star-six', `${kinds}, six, points, hexagram`, starred(6, 12, 12, 10.200, .56, .7, 9));
  add('star-eight', `${kinds}, eight, points, octagram`, starred(8, 12, 12, 10.200, .58, .7, 8.800));
  add('star-twelve', `${kinds}, twelve, burst, badge, sale`, starred(12, 12, 12, 10.200, .72, .4, 9.200));
  {
    const outer = (s, bold) => poly(5, 12, 12.800, s ? 9.800 : 11, .55)(s), middle = (s, bold) => bold ? '' : poly(5, 12, 12.800, 4.500, .52, .4)(s);
    add('star-outline-double', `${kinds}, double, outline, frame`, [
      { line: outer, body: outer, solid: poly(5, 12, 12.800, 11, .55), cuts: [{ d: poly(5, 12, 12.800, 8, .55) }] },
      { line: middle, fill: (s, bold) => bold ? poly(5, 12, 13, 3.400, .55, .4)(s) : '', solid: poly(5, 12, 12.800, 4.800, .52, .4), tone: 2 }
    ]);
  }
  add('stars', 'stars, three, sparkle, night, rating, magic', [
    O(five(9.500, 10.500, 7.300)), ...[[18, 15, 4.500], [8.500, 19.500, 3.200]].map(([x, y, r]) => ({ line: (s, bold) => bold ? '' : five(x, y, r)(s), fill: (s, bold) => bold ? five(x, y, r)(s) : '', solid: five(x, y, r), tone: 2 }))
  ]);
  add('star-small', `${kinds}, small, little, tiny, dot`, starred(5, 12, 12.400, 6.500, .52, .6));
  add('star-circle', `${kinds}, circle, featured, favourite, badge`, [
    { line: C(12, 12, 9.75), body: C(12, 12, 9.75), solid: C(12, 12, 10.5), cuts: [{ d: five(12, 12.5, 6.2) }] },
    F(five(12, 12.5, 5.2), { style: 'line' }), { solid: five(12, 12.5, 6.2), style: 'solid', tone: 2, tones: ['duotone'] }
  ]);
  {
    const badge = poly(10, 12, 12, 10.5, .86, 1.2);
    add('star-badge', `${kinds}, badge, award, quality, seal`, [
      { line: badge, body: badge, solid: badge, cuts: [{ d: five(12, 12.5, 5.6) }] },
      F(five(12, 12.5, 4.6), { style: 'line' }), { solid: five(12, 12.5, 5.6), style: 'solid', tone: 2, tones: ['duotone'] }
    ]);
  }
  add('star-shine', `${kinds}, shine, rays, glow, bright`, [O(five(12, 12.5, 6)), S(rays(5, 8.5, 10.8, Math.PI / 2), 2)]);
  add('star-off', 'star, off, unfavourite, remove, disabled, rating', [
    O(big), S(L([3.5, 3.5], [20.5, 20.5]), 2.2)
  ]);
  add('star-plus', 'star, plus, add, favourite, rate, new', [
    O(five(10, 13.5, 8.5)), S(L([19, 2], [19, 9]) + L([15.5, 5.5], [22.5, 5.5]), 2)
  ]);
  {
    const pts = [[12, 1.500], [14.200, 9.800], [21, 12], [14.200, 14.200], [12, 22.500], [9.800, 14.200], [3, 12], [9.800, 9.800]];
    add('star-north', 'north, star, pole, polaris, guide, compass', [
      ...[0].flatMap(() => {
        /* sharp: the long tips are blunted, their mitre would leave the frame */
        const at = (sharp) => sharp ? pts.map(([x, y]) => x === 12 ? [x, y, 2.500] : [x, y]) : pts;
        return halved((s) => P(at(s), s ? .01 : .6), (s) => P(at(s).slice(0, 5), s ? .01 : .6));
      }),
      S(rays(4, 6.800, 8.800, Math.PI / 4), 1.500)
    ]);
  }
  add('star-falling', 'falling, star, shooting, wish, drop, night', [
    O(five(12, 16.5, 5.8)), S(L([12, 2], [12, 8]) + L([7.5, 4.5], [7.5, 10]) + L([16.5, 4.5], [16.5, 10]), 2)
  ]);
  add('star-dwarf', 'dwarf, star, white, small, astronomy, space', [
    halo(C(12, 12, 9.5)), F(C(12, 12, 3.8)), { line: C(12, 12, 7.5), solid: C(12, 12, 7.5), width: 1.2 }
  ]);
  add('star-giant', 'giant, star, red, flares, sun, astronomy', cored(
    'M12 3.5C14 3.5 14.5 5 16 5.5S19.5 5 20 7S19 9.5 19.8 11S22 13.5 20.5 15S18.5 16 18 17.5S17 21 15 20.5S13.5 19 12 19.5S9 22 8 20S7 17.5 5.5 17S2 16 3 14S4.5 12.5 4 11S2.5 7 5 6.5S7.5 6.5 9 5S10 3.5 12 3.5Z', C(12, 12, 3.5)));
  add('star-neutron', 'neutron, star, pulsar, beams, astronomy, space', [
    O(C(12, 12, 4.2), { tone: 2, solid: C(12, 12, 4.6) }),
    O('M13.5 7.8L17 1.5L22.5 7L16.2 10.5Z'), O('M10.5 16.2L7 22.5L1.5 17L7.8 13.5Z')
  ]);
  add('star-binary', 'binary, star, double, pair, orbit, astronomy', [
    { line: C(12, 12, 8), solid: C(12, 12, 8), width: 1.2 },
    F(C(6.3, 6.3, 4)), F(C(17.7, 17.7, 2.8)), halo(C(12, 12, 8))
  ]);
  add('supernova', 'supernova, explosion, star, burst, blast, space', [
    O(poly(9, 12, 12, 7, .55, .3), { tone: 2 }), S(rays(9, 8.8, 10.8, -Math.PI / 2 + Math.PI / 9), 1.8), halo(C(12, 12, 10))
  ]);
  add('sun-flare', 'sun, flare, solar, eruption, prominence, space', [
    O(C(10, 14, 6.800), { solid: C(10, 14, 7.300) }),
    S('M11.500 7.300C12 1 22.500 1.500 21.500 9C21 12.500 18.500 13.500 16.700 12.800', 2)
  ]);
}
