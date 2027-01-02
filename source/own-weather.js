/* Weather: skies, rain and snow, storms and the instruments that measure them. */
{
  const add = (name, keys, parts) => icon({ name, src: 'own', keys, parts });
  const S = (d, w = 2.5, more = {}) => ({ line: d, solid: d, width: w, tone: 2, ...more });
  const F = (d, more = {}) => ({ fill: d, line: d, solid: d, tone: 2, ...more });
  const O = (d, more = {}) => ({ line: d, body: d, solid: d, ...more });
  const halo = d => ({ body: d, solid: d, tones: ['duotone'] });
  const poly = (pts, r = .75) => (sharp) => P(pts, sharp ? 0 : r);
  /* a flat-bottomed cloud 20 wide and 12.5 high at scale 1, its top left at (x, y) */
  const cloud = (x, y, s = 1) => {
    const p = (u, v) => `${n(x + u * s)} ${n(y + v * s)}`;
    return `M${p(5, 12.5)}C${p(2, 12.5)} ${p(0, 10.5)} ${p(0, 8.3)}S${p(2.2, 4.3)} ${p(5, 4.5)}C${p(6, 1.8)} ${p(8.3, 0)} ${p(11, 0)}C${p(14.5, 0)} ${p(16.5, 2.5)} ${p(16.5, 5.3)}C${p(18.7, 5.4)} ${p(20, 7)} ${p(20, 9)}S${p(18.2, 12.5)} ${p(16, 12.5)}Z`;
  };
  const up = O(cloud(2, 2.5));
  const drops = (pts, dx = -1.2, dy = 3) => pts.map(([x, y]) => L([x, y], [x + dx, y + dy])).join('');
  const dots = (pts, r) => pts.map(([x, y]) => F(C(x, y, r)));
  const flake = (x, y, r) => [0, 1, 2].map(i => { const a = i * Math.PI / 3 + Math.PI / 2, u = n(r * Math.cos(a)), v = n(r * Math.sin(a)); return L([n(x - u), n(y - v)], [n(x + u), n(y + v)]); }).join('');
  const rays = (x, y, from, to, angles) => angles.map(d => { const a = d * Math.PI / 180; return L(...[from, to].map(r => [n(x + r * Math.cos(a)), n(y + r * Math.sin(a))])); }).join('');

  add('sunset', 'sunset, sun, evening, dusk, down, horizon, sky', [
    O('M6.500 17a5.500 5.500 0 0 1 11 0Z'), S(L([2, 17], [22, 17]) + L([6, 21], [18, 21]), 1.800),
    S(L([12, 2.500], [12, 8]) + L([9.500, 5.500], [12, 8], [14.500, 5.500]) + rays(12, 17, 8, 10.200, [180, 215, 325, 360]), 1.800)
  ]);
  add('clouds', 'clouds, cloudy, overcast, weather, sky, grey, cover', [
    O(cloud(1.500, 9.500, .85)), S('M8.500 6.500C9.500 4 12 3 14 3.500S17 5.500 17 7.500C20 7 22.500 9 22.500 11.500C22.500 13.500 21.500 14.500 20 15', 1.800)
  ]);
  add('cloud-sun', 'cloud, sun, partly, cloudy, weather, day, sky', [
    O(cloud(2, 10, .9)), O('M9.500 8.800C9.800 6.500 11.500 5 14 5S18.500 7 18.500 9.500C18.500 10 18.400 10.500 18.200 11C17 9.500 15 9 13.500 9.800C12.300 8.900 11 8.600 9.500 8.800Z', { tone: 2 }),
    S(rays(14, 9.500, 6.300, 7.300, [-90, -45, 0, -135]), 1.600)
  ]);
  add('cloud-moon', 'cloud, moon, night, cloudy, weather, sky, evening', [
    O(cloud(2, 9.800, .9)), O((sharp) => `M13 ${sharp ? 4 : 2.500}C12 ${sharp ? 7 : 6.500} 15 10 20.500 9.500C20 12 18 13 16.500 12C15.500 9.500 13 8.500 11 9C9.500 6 11 ${sharp ? 4.500 : 3.500} 13 ${sharp ? 4 : 2.500}Z`, { tone: 2 })
  ]);
  add('drizzle', 'drizzle, light, rain, shower, weather, cloud, mist', [up, ...dots([[7, 18], [12, 17.500], [17, 18], [9.500, 21.500], [14.500, 21.500]], 1)]);
  add('heavy-rain', 'heavy, rain, downpour, storm, weather, cloud, monsoon', [up, S(drops([[7, 16.500], [11, 16.500], [15, 16.500], [19, 16.500]], -2.500, 5.500), 2)]);
  add('hail', 'hail, hailstones, ice, storm, weather, cloud, pellets', [
    up, ...[[7, 18.200], [16.500, 18.200], [12, 20.500]].map(([x, y]) => O(C(x, y, 1.700), { tone: 2, solid: C(x, y, 1.900) }))
  ]);
  add('sleet', 'sleet, rain, snow, mixed, weather, winter, cloud, pellets', [up, S(drops([[8, 17], [18, 17]], -1.800, 5), 2), ...[17.500, 21.600].map(y => ({ fill: C(12, y, 1.400), solid: C(12, y, 1.400), tone: 2 }))]);
  {
    const arms = [0, 1, 2, 3, 4, 5].map(i => {
      const a = i * Math.PI / 3 - Math.PI / 2, at = (r, off = 0) => [n(12 + r * Math.cos(a + off)), n(12 + r * Math.sin(a + off))];
      return L([12, 12], at(10)) + L(at(8.600, .3), at(6), at(8.600, -.3));
    }).join('');
    add('snowflake', 'snowflake, snow, winter, cold, frost, ice, freeze', [halo(C(12, 12, 10)), S(arms, 1.600), F(C(12, 12, 2))]);
  }
  {
    const head = [[10.600, 7.500], [13.400, 7.500]], belly = [[12, 14.500], [12, 18.500]];
    const ball = (cy, r, holes, hr) => [
      { line: C(12, cy, r), body: C(12, cy, r), solid: C(12, cy, r + .3), cuts: holes.map(([x, y]) => ({ d: C(x, y, hr) })) },
      ...holes.map(([x, y]) => ({ fill: C(x, y, .8), tone: 2, style: 'line' })),
      ...holes.map(([x, y]) => ({ solid: C(x, y, hr), style: 'solid', tone: 2, tones: ['duotone'] }))
    ];
    add('snowman', 'snowman, winter, snow, christmas, cold, holiday, frosty', [
      ...ball(16.500, 5.500, belly, 1.100), ...ball(8, 3.600, head, .8),
      F((sharp) => box(9.500, 1.500, 14.500, 3.800, sharp ? 0 : .5)), S(L([7.500, 4.300], [16.500, 4.300]), 1.200),
      S(L([6.500, 14], [2, 10.500]) + L([17.500, 14], [22, 10.500]), 1.500)
    ]);
  }
  add('lightning', 'lightning, bolt, thunder, electric, flash, power, strike', [
    O(poly([[13.500, 2.500], [5, 13.500], [10.500, 13.500], [9, 21.500], [10.200, 21.800], [19, 10], [13.500, 10], [17, 2.500]], .6))
  ]);
  add('tornado', 'tornado, twister, cyclone, storm, whirlwind, disaster, wind', [
    halo(poly([[2, 3], [22, 3], [11, 22]], 2)),
    S(L([3, 4], [21, 4]) + L([5, 8], [18, 8]) + L([8, 12], [18, 12]) + L([9, 16], [15, 16]) + L([10, 20], [13, 20]), 2.200)
  ]);
  add('hurricane', 'hurricane, cyclone, typhoon, storm, eye, disaster, weather', [
    O(C(12, 12, 5.500), { solid: C(12, 12, 6) + C(12, 12, 2.200) }), F(C(12, 12, 2), { style: 'line' }),
    S('M6.500 12C6.500 6 11.500 2.500 19 2.500M17.500 12C17.500 18 12.500 21.500 5 21.500', 2.600)
  ]);
  add('fog', 'fog, mist, haze, weather, visibility, cloud, smog', [
    O('M6 12C3.500 12 2 10.500 2 8.800S4 6 6 6.200C7 4 9 2.500 11.500 2.500S16.500 4.500 16.500 7C20 6.500 22 8 22 9.500S20.500 12 18 12Z'),
    S(L([2, 15.500], [17, 15.500]) + L([7, 18.800], [22, 18.800]) + L([4, 22], [16, 22]), 1.700)
  ]);
  {
    const arc = R => `M${n(12 - R)} 18A${R} ${R} 0 0 1 ${n(12 + R)} 18`;
    add('rainbow', 'rainbow, colours, arc, sky, weather, spectrum, pride', [
      { body: arc(10) + 'Z', tones: ['duotone'] }, S(arc(10), 2), S(arc(6.200), 2, { tone: 1 }), S(arc(2.400), 2)
    ]);
  }
  {
    const canopy = 'M2 12C2 6.500 6.500 3 12 3S22 6.500 22 12C20.500 10.500 17 10.500 15.500 12C14 10.500 10 10.500 8.500 12C7 10.500 3.500 10.500 2 12Z';
    add('umbrella', 'umbrella, rain, cover, protection, weather, parasol, insurance', [
      O(canopy), S('M12 11.500V19a2.500 2.500 0 0 1 -5 0', 2), S(L([12, 1.500], [12, 3]), 1.600)
    ]);
  }
  add('umbrella-closed', 'umbrella, closed, folded, rain, furled, weather, accessory', [
    ...carved(poly([[12, 3.500], [16.500, 15], [14, 16], [10, 16], [7.500, 15]], 1), [[[12, 7], [12, 14]]]),
    S('M12 16V20a1.800 1.800 0 0 1 -3.600 0M12 1.500V3.500', 1.800)
  ]);
  const tube = 'M4.500 13.800V6a3.250 3.250 0 0 1 6.500 0V13.800a5 5 0 1 1 -6.500 0Z';
  const thermo = (name, keys, level, more) => add(name, keys, [
    { line: tube, body: tube, solid: tube, cuts: [{ d: C(7.750, 17.700, 2.800) }] },
    F((s, bold) => C(7.750, 17.700, bold ? 2 : 2.300), { style: 'line' }), { solid: C(7.750, 17.700, 2.800), style: 'solid', tone: 2, tones: ['duotone'] },
    { line: (s, bold) => bold ? '' : L([7.750, level], [7.750, 16]), fill: (s, bold) => bold ? slot([[7.750, level + 1], [7.750, 16.500]], 1.300) : '', tone: 2 },
    ...more
  ]);
  const thermoKeys = 'thermometer, temperature, weather, degrees';
  thermo('thermometer', `${thermoKeys}, measure, climate`, 9, [S(L([15, 5], [20, 5]) + L([15, 9.500], [18, 9.500]) + L([15, 14], [20, 14]), 1.600)]);
  thermo('thermometer-hot', `${thermoKeys}, hot, heat`, 5.500, [F((s, bold) => C(18, 7, bold ? 2.200 : 2)), S(rays(18, 7, 3.800, 4.600, [0, 90, 180, 270]), 1.500)]);
  thermo('thermometer-cold', `${thermoKeys}, cold, freeze`, 13, [{ line: (s, bold) => bold ? '' : flake(18, 7.500, 4), fill: (s, bold) => bold ? [0, 1, 2].map(i => { const a = i * Math.PI / 3 + Math.PI / 2, u = 4.200 * Math.cos(a), v = 4.200 * Math.sin(a); return slot([[18 - u, 7.500 - v], [18 + u, 7.500 + v]], 1.300); }).join('') : '', solid: flake(18, 7.500, 4), width: 1.300, tone: 2 }]);
  {
    const drop = 'M8.500 3C10 6.500 15 10 15 14.500a6.500 6.500 0 0 1 -13 0C2 10 7 6.500 8.500 3Z';
    add('humidity', 'humidity, moisture, water, percent, weather, damp, drop', [
      O(drop), S(L([16.500, 10.500], [21.500, 3]), 1.700), ...dots([[16.500, 4], [21.500, 9.500]], 1.500)
    ]);
  }
  add('uv-index', 'uv, index, ultraviolet, sun, radiation, weather, protection', [
    { line: (s, b) => b ? '' : C(12, 8.5, 2.5), body: C(12, 8.5, 2.5), fill: (s, b) => b ? C(12, 8.5, 2.6) : '', solid: C(12, 8.5, 2.8) },
    S(rays(12, 8.5, 5, 6.4, [165, 207, 249, 291, 333, 375]), 1.600),
    S('M4.5 13.75V16.5A2.75 2.75 0 0 0 10 16.5V13.75M14 13.75L16.75 19.25L19.5 13.75', 2)
  ]);
  add('wind-sock', 'wind, sock, windsock, airport, direction, breeze, aviation', [
    S(L([4, 2.500], [4, 21.500]), 2),
    O(poly([[6, 4], [21, 7], [21, 11], [6, 14]]), { cuts: [{ d: poly([[10, 5.800], [13, 6.400], [13, 11.600], [10, 12.200]], .2) }] }),
    S(L([11.500, 5.500], [11.500, 12.500]), 2.600, { style: 'line' }),
    { solid: poly([[10, 5.800], [13, 6.400], [13, 11.600], [10, 12.200]], .2), style: 'solid', tone: 2, tones: ['duotone'] }
  ]);
  add('weather-vane', 'weather, vane, wind, direction, rooster, roof, compass', [
    O(poly([[2.500, 3], [7.500, 7], [2.500, 11]], .5)), O(poly([[16.500, 3], [22, 7], [16.500, 11]], .5), { tone: 2 }),
    S(L([7, 7], [17, 7]) + L([12, 7], [12, 21.500]) + L([7, 16], [17, 16]) + L([8, 21.500], [16, 21.500]), 1.700),
    F(C(12, 3, 1.500)), ...dots([[5.500, 16], [18.500, 16]], 1.200)
  ]);
  add('earthquake', 'earthquake, quake, seismic, crack, disaster, tremor, house', [
    ...carved((sharp) => { const x = sharp ? 4.300 : 3; return poly([[x, 10], [12, 3], [24 - x, 10], [19, 10], [19, 16], [5, 16], [5, 10]])(sharp); }, [[[13, 5.500], [10.500, 9.500], [13.500, 11.500], [11.500, 14.800]]]),
    S('M2 20.500H6L8 18.500L11 22L14 18.500L16 20.500H22', 1.600)
  ]);
  {
    const house = poly([[3.500, 9.500], [12, 2.500], [20.500, 9.500], [18, 9.500], [18, 14.500], [6, 14.500], [6, 9.500]]);
    const door = (sharp) => box(10, 8, 14, 14.500 - 1.100, sharp ? 0 : .6);
    add('flood', 'flood, water, house, disaster, deluge, overflow, rain', [
      { line: house, body: house, solid: house, cuts: [{ d: door }] },
      { line: door, tone: 2 }, { solid: door, style: 'solid', tone: 2, tones: ['duotone'] },
      S('M2 17.500q2.500 -2 5 0t5 0t5 0t5 0M2 21.500q2.500 -2 5 0t5 0t5 0t5 0', 1.800)
    ]);
  }
}
