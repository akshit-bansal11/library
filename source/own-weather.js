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
    O(cloud(2, 9, .9)), O('M9 7.500C9 5 11 3 13.500 3S18.500 5.500 18 8.500C16.500 7.500 14 7.500 12.500 9C11.500 8 10.500 7.500 9 7.500Z', { tone: 2 }),
    S(rays(13.500, 7.500, 6.300, 8.500, [-90, -45, 0, -135]), 1.600)
  ]);
  add('cloud-moon', 'cloud, moon, night, cloudy, weather, sky, evening', [
    O(cloud(2, 9, .9)), O('M13 1.500C12 5.500 15 9 20.500 8.500C20 11 18 12 16.500 11C15.500 8.500 13 7.500 11 8C9.500 5 11 2.500 13 1.500Z', { tone: 2 })
  ]);
  add('drizzle', 'drizzle, light, rain, shower, weather, cloud, mist', [up, ...dots([[7, 18], [12, 17.500], [17, 18], [9.500, 21.500], [14.500, 21.500]], 1)]);
  add('heavy-rain', 'heavy, rain, downpour, storm, weather, cloud, monsoon', [up, S(drops([[7, 16.500], [11, 16.500], [15, 16.500], [19, 16.500]], -2.500, 5.500), 2)]);
  add('hail', 'hail, hailstones, ice, storm, weather, cloud, pellets', [
    up, ...[[7, 18.200], [16.500, 18.200], [12, 20.500]].map(([x, y]) => O(C(x, y, 1.700), { tone: 2, solid: C(x, y, 1.900) }))
  ]);
  add('sleet', 'sleet, rain, snow, mixed, weather, winter, cloud', [up, S(drops([[8, 17], [18, 17]], -1.500, 4), 2), S(flake(12.500, 19.500, 2.600), 1.400)]);
  {
    const arms = [0, 1, 2, 3, 4, 5].map(i => {
      const a = i * Math.PI / 3 - Math.PI / 2, at = (r, off = 0) => [n(12 + r * Math.cos(a + off)), n(12 + r * Math.sin(a + off))];
      return L([12, 12], at(10)) + L(at(8.600, .3), at(6), at(8.600, -.3));
    }).join('');
    add('snowflake', 'snowflake, snow, winter, cold, frost, ice, freeze', [halo(C(12, 12, 10)), S(arms, 1.600), F(C(12, 12, 2))]);
  }
  add('snowman', 'snowman, winter, snow, christmas, cold, holiday, frosty', [
    O(C(12, 16.500, 5.500), { solid: C(12, 16.500, 5.800) }), O(C(12, 8, 3.600), { solid: C(12, 8, 3.800) }),
    F((sharp) => box(9.500, 1.500, 14.500, 4.500, sharp ? 0 : .5)), S(L([7.500, 4.500], [16.500, 4.500]), 1.400),
    ...dots([[12, 15], [12, 18.500]], .9), S(L([6.500, 14], [2, 10.500]) + L([17.500, 14], [22, 10.500]), 1.500)
  ]);
  add('lightning', 'lightning, bolt, thunder, electric, flash, power, strike', [
    O(poly([[13.500, 2], [4.500, 13.500], [11, 13.500], [10, 22], [19.500, 10], [13, 10], [15.500, 2]])), S(L([12.500, 5.500], [9, 10.500]), 1.200, { style: 'line' }),
    F(C(19, 18, 1.500)), F(C(5, 5, 1.500))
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
    const band = (R, r) => `M${12 - R} 18A${R} ${R} 0 0 1 ${12 + R} 18H${12 + r}A${r} ${r} 0 0 0 ${12 - r} 18Z`;
    add('rainbow', 'rainbow, colours, arc, sky, weather, spectrum, pride', [
      O(band(10.500, 7.800)), O(band(5.500, 2.800), { tone: 2 }), S('M5.400 18A6.600 6.600 0 0 1 18.600 18', 1, { style: 'line' })
    ]);
  }
  {
    const canopy = 'M2 12C2 6.500 6.500 3 12 3S22 6.500 22 12C20.500 10.500 17 10.500 15.500 12C14 10.500 10 10.500 8.500 12C7 10.500 3.500 10.500 2 12Z';
    add('umbrella', 'umbrella, rain, cover, protection, weather, parasol, insurance', [
      O(canopy), S('M12 11.500V19a2.500 2.500 0 0 1 -5 0', 2), S(L([12, 1.500], [12, 3]), 1.600)
    ]);
  }
  add('umbrella-closed', 'umbrella, closed, folded, rain, furled, weather, accessory', [
    O(poly([[12, 3.500], [16, 15], [14, 16], [10, 16], [8, 15]], 1)), S('M12 16V20a1.800 1.800 0 0 1 -3.600 0M12 1.500V3.500', 1.800), S(L([12, 7], [12, 14]), 1, { style: 'line' })
  ]);
  const tube = 'M9 13.500V5a2.500 2.500 0 0 1 5 0V13.500a4.800 4.800 0 1 1 -5 0Z';
  const thermo = (name, keys, level, more) => add(name, keys, [
    { line: tube, body: tube, solid: tube, cuts: [{ d: C(11.500, 17.500, 2.800) }] },
    F(C(11.500, 17.500, 2.300), { style: 'line' }), { solid: C(11.500, 17.500, 2.800), style: 'solid', tone: 2, tones: ['duotone'] },
    S(L([11.500, level], [11.500, 16]), 1.600, { style: 'line' }), ...more
  ]);
  const thermoKeys = 'thermometer, temperature, weather, degrees';
  thermo('thermometer', `${thermoKeys}, measure, climate`, 9, [S(L([17, 5], [20, 5]) + L([17, 9], [20, 9]), 1.600)]);
  thermo('thermometer-hot', `${thermoKeys}, hot, heat`, 5, [O(C(19, 7, 2), { tone: 2 }), S(rays(19, 7, 3.700, 4.800, [0, 90, 180, 270, 45, 135, 225, 315]), 1)]);
  thermo('thermometer-cold', `${thermoKeys}, cold, freeze`, 13, [S(flake(18.800, 7.500, 3.500), 1.300)]);
  {
    const drop = 'M8.500 3C10 6.500 15 10 15 14.500a6.500 6.500 0 0 1 -13 0C2 10 7 6.500 8.500 3Z';
    add('humidity', 'humidity, moisture, water, percent, weather, damp, drop', [
      O(drop), S(L([16.500, 10.500], [21.500, 3]), 1.700), ...dots([[16.500, 4], [21.500, 9.500]], 1.500)
    ]);
  }
  add('uv-index', 'uv, index, ultraviolet, sun, radiation, weather, protection', [
    O(C(12, 7.500, 3.500), { solid: C(12, 7.500, 3.800) }), S(rays(12, 7.500, 5.300, 7, [180, 225, 270, 315, 360]), 1.600),
    S('M4.500 13.500V18a2.800 2.800 0 0 0 5.600 0V13.500M13.500 13.500L16.500 21L19.500 13.500', 2)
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
    O(poly([[3, 10], [12, 3], [21, 10], [19, 10], [19, 16], [5, 16], [5, 10]])),
    S('M13 5L10.500 9.500L13.500 11.500L11.500 16', 1.300),
    S('M2 20.500H6L8 18.500L11 22L14 18.500L16 20.500H22', 1.600)
  ]);
  add('flood', 'flood, water, house, disaster, deluge, overflow, rain', [
    O(poly([[3.500, 9.500], [12, 2.500], [20.500, 9.500], [18, 9.500], [18, 14], [6, 14], [6, 9.500]])),
    F((sharp) => box(10.500, 8.500, 13.500, 11.500, sharp ? 0 : .5)),
    S('M2 17q2.500 -2 5 0t5 0t5 0t5 0M2 21q2.500 -2 5 0t5 0t5 0t5 0', 1.800)
  ]);
}
