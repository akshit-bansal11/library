/* Transport, drawn from the real things. Side views face right; wheels share one ground line. */
{
  const { n, add, join, B, Q, shape, draw, fill, S, dot, pip } = X5;

  /* A body whose bottom edge arches over its wheels. pts run from the rear bottom over the top to the front bottom. */
  const veh = (pts, { xs = [7, 17], y = 17, r = 2, rad = 1.5, holes = [], tone = 1 } = {}) => {
    const out = (R, flat) => sharp => P(pts, sharp ? 0 : rad, false) +
      (flat ? `L${n(xs[xs.length - 1] + R)} ${y}A${R} ${R} 0 0 0 ${n(xs[xs.length - 1])} ${n(y - R)}L${n(xs[0])} ${n(y - R)}A${R} ${R} 0 0 0 ${n(xs[0] - R)} ${y}`
        : [...xs].reverse().map(x => `L${n(x + R)} ${y}A${R} ${R} 0 0 0 ${n(x - R)} ${y}`).join('')) + 'Z';
    /* In bold the arches are wider, so that a gap stays round each wheel, and the lower edge runs straight between them. */
    const line = (sharp, bold) => out(bold ? 4.6 : r + 1.75, bold)(sharp);
    return [{ line, body: line, solid: join(out(r + 2.25), ...holes), tone }, { solid: out(r + 2.25), width: 1.5, tone },
      xs.map(x => [{ line: (sharp, bold) => bold ? '' : C(x, y, r), solid: C(x, y, r + .75) + C(x, y, .9), tone: 2 },
        { fill: (sharp, bold) => bold ? C(x, y, 2.6) : '', tone: 2 }])];
  };
  /* The saloon that car, taxi and police car share. */
  const saloon = (...more) => veh([[2.25, 17], [2.25, 11.75], [5.5, 10.5], [8.25, 6], [15, 6], [18.25, 10.5], [21.75, 12.25], [21.75, 17]],
    { holes: [Q([[8.75, 7.75], [11, 7.75], [11, 10], [7.3, 10]], .5), Q([[12.75, 7.75], [14.5, 7.75], [16.2, 10], [12.75, 10]], .5), ...more] });
  /* Inner lines: in bold only the ones that still leave room, so that the body does not fill up. */
  const lines = (all, bold = '') => draw((sharp, heavy) => { const g = heavy ? bold : all; return typeof g === 'function' ? g(sharp, heavy) : g; });
  const glass = lines('M5.4 10.5H18.4M11.75 6V10.5', 'M5.4 10.5H18.4');

  add('car', 'car, automobile, vehicle, sedan, drive, auto, transport', saloon(), glass);
  add('taxi', 'taxi, cab, ride, hire, car, fare, transport',
    saloon(), glass, shape(B(9, 2.75, 14.25, 6, 1), [], 2));
  add('police-car', 'police, car, cop, patrol, siren, law, emergency, vehicle',
    saloon(), glass, shape('M9.25 6V5.5a2.5 2.5 0 0 1 5 0V6Z', [], 2),
    S((sharp, bold) => bold ? 'M11.75 1.75V1.9' : 'M11.75 1.75V1.9M6.75 2.75L7.75 3.75M16.75 2.75L15.75 3.75', 2, 1.6));

  const plus = (x, y, a, b) => P([[x - a, y - b], [x - a, y - a], [x - b, y - a], [x - b, y + a], [x - a, y + a], [x - a, y + b],
    [x + a, y + b], [x + a, y + a], [x + b, y + a], [x + b, y - a], [x + a, y - a], [x + a, y - b]]);
  add('ambulance', 'ambulance, emergency, medical, hospital, rescue, paramedic, vehicle',
    veh([[2.25, 17], [2.25, 6], [14.5, 6], [14.5, 9], [18, 9], [21.75, 13], [21.75, 17]],
      { holes: [plus(8, 10.25, .9, 2.4), Q([[15.75, 10.75], [17.25, 10.75], [19.25, 13], [15.75, 13]], .5)] }),
    { fill: plus(8, 10.25, .75, 2.5), tone: 2, style: 'line' }, lines('M14.5 9V13H21', 'M14.5 9V12.4H21.19'), shape(B(5.75, 3, 10.25, 6, 1), [], 2));
  add('fire-truck', 'fire truck, fire engine, ladder, emergency, rescue, firefighter, vehicle',
    veh([[2.25, 17], [2.25, 10.5], [13.5, 10.5], [13.5, 7], [19.5, 7], [21.75, 12], [21.75, 17]],
      { holes: [Q([[15.25, 8.75], [18.25, 8.75], [19.5, 11.5], [15.25, 11.5]], .5)] }),
    lines('M15 11.5H20M13.5 10.5V13', 'M15 11.5H20M13.5 10.5V12.4'), S('M2.25 3.5H12.5M2.25 7H12.5M5.5 3.5V7M9.25 3.5V7', 2, 1.4));
  add('van', 'van, delivery, minivan, vehicle, courier, transport, cargo',
    veh([[2.25, 17], [2.25, 6.5], [15.5, 6.5], [21.75, 13], [21.75, 17]],
      { rad: 2.5, holes: [Q([[13.25, 8.5], [15.25, 8.5], [18.5, 12], [13.25, 12]], .75), B(9.75, 8.5, 11.25, 14.5, .5)] }),
    lines(Q([[13.25, 6.5], [13.25, 12], [20.75, 12]], 0, false), 'M13.25 6.5V12H20.75'));
  add('truck', 'truck, lorry, cargo, freight, haul, delivery, transport',
    veh([[2.25, 17], [2.25, 4.75], [13.75, 4.75], [13.75, 8.5], [18.5, 8.5], [21.75, 13], [21.75, 17]],
      { rad: 1, holes: [box(13.25, 8.5, 14.5, 15), Q([[16, 10.25], [17.75, 10.25], [19.5, 12.75], [16, 12.75]], .5)] }),
    lines('M13.75 8.5V15.13M16.5 12.75H21', 'M13.75 8.5V12.4'));
  const panes = [[4, 7.5], [9, 12.25], [13.75, 17], [18.5, 20.25]].map(([a, b]) => B(a, 7.75, b, 10.5, .5));
  add('bus', 'bus, coach, public transport, transit, commute, vehicle',
    veh([[2.25, 17], [2.25, 5.5], [21.75, 5.5], [21.75, 17]], { rad: 2.5, holes: panes }),
    lines('M2.25 11H21.75M8.25 5.5V11M13 5.5V11M17.75 5.5V11', 'M2.25 11H21.75M12 5.5V11'));
  add('school-bus', 'school bus, students, pupils, school, transport, ride, vehicle',
    veh([[2.25, 17], [2.25, 5.5], [16, 5.5], [17.5, 11.5], [21.75, 12], [21.75, 17]],
      { rad: 1.25, holes: [B(4, 7.75, 7, 11, .5), B(8.75, 7.75, 11.25, 11, .5), Q([[13, 7.75], [14.75, 7.75], [15.5, 11], [13, 11]], .5)] }),
    draw('M2.25 11H17.5M7.75 5.5V11M12 5.5V11'), S('M12 2.75H16', 2, 2));

  add('tram', 'tram, streetcar, trolley, light rail, public transport, city, pantograph',
    shape(B(5, 6.5, 19, 18.75, 3), [B(7.25, 8.75, 16.75, 13, 1), C(8.75, 15.75, 1.1), C(15.25, 15.75, 1.1)]),
    draw(B(7.75, 9.25, 16.25, 12.5, 1)), pip(8.75, 15.75), pip(15.25, 15.75),
    S('M9 6.5L12 3L15 6.5M8 2.75H16', 2, 1.6), S('M8 19L6.75 21.75M16 19L17.25 21.75', 2, 2));
  add('train', 'train, railway, rail, locomotive, station, travel, track',
    shape(B(5, 2.5, 19, 17, 4.5), [B(7.25, 5.5, 16.75, 10.5, 1.5), C(8.75, 13.75, 1.1), C(15.25, 13.75, 1.1)]),
    draw(B(7.75, 6, 16.25, 10, 1)), pip(8.75, 13.75), pip(15.25, 13.75),
    S('M8.5 17L5.75 21.75M15.5 17L18.25 21.75M7.25 19.75H16.75', 2, 1.75));
  add('metro', 'metro, subway, underground, tube, tunnel, rapid transit, train',
    S('M2.75 21.25V11.75a9.25 9.25 0 0 1 18.5 0V21.25', 1, 2.25),
    shape(B(7.25, 8, 16.75, 17.5, 3), [B(9, 9.75, 15, 12.25, .75), C(9.75, 15, .9), C(14.25, 15, .9)], 2),
    draw('M7.25 12.75H16.75'), pip(9.75, 15.25, .9), pip(14.25, 15.25, .9), S('M9.5 17.5L8.5 21.25M14.5 17.5L15.5 21.25', 2, 1.75));
  const nose = sharp => sharp ? 'M2.25 6.5H11L17 8.75L21.75 13.5V16.5H2.25Z'
    : 'M2.25 6.5H10.5C15.5 6.5 21.75 11 21.75 14.25C21.75 15.75 20.75 16.5 19 16.5H2.25Z';
  const screenshield = 'M12.75 8.5C14.75 8.75 16.75 10 18.25 11.75H12.75Z';
  add('high-speed-train', 'high speed train, bullet train, shinkansen, express, rail, fast, travel',
    shape(nose, [B(3.75, 9, 6.25, 11.75, .5), B(7.75, 9, 10.25, 11.75, .5), screenshield]),
    draw('M2.25 11.75H10.75'), { fill: screenshield, tone: 2, style: 'line' }, S('M2.25 20H21.75', 2, 2));

  add('car-front', 'car, front, vehicle, automobile, drive, parking, headlights',
    shape(Q([[2.75, 18], [2.75, 12.25], [4.75, 11], [6.75, 4.75], [17.25, 4.75], [19.25, 11], [21.25, 12.25], [21.25, 18]], 1.75),
      [Q([[8, 6.75], [16, 6.75], [17, 10.25], [7, 10.25]], .75), C(6.75, 14.5, 1.25), C(17.25, 14.5, 1.25)]),
    draw('M4.75 11H19.25'), pip(6.75, 14.5, 1.25), pip(17.25, 14.5, 1.25), S('M5.75 18.5V21M18.25 18.5V21', 2, 3));

  /* Open wheels for two wheelers and machines: a ring with a hub dot. */
  const wheel = (x, y, r, tone = 1) => [{ line: C(x, y, r), body: C(x, y, r), solid: C(x, y, r + .9) + C(x, y, r - .9), tone }, dot(x, y, .9, tone)];

  {
    /* In bold the bicycle is drawn as filled pieces 1.75 wide, so that nothing closes up. */
    const heavy = d => ({ fill: (s, b) => b ? d : '', tone: 2 });
    const hub = x => x < 12 ? 6.25 : 17.75;
    add('bicycle', 'bicycle, bike, cycle, ride, pedal, cycling, two wheeler',
      [6, 18].map(x => {
        const r = (s, b) => b ? '' : C(x, 16, 3.75);
        return [{ line: r, body: (s, b) => C(b ? hub(x) : x, 16, b ? 3.375 : 3.75), solid: C(x, 16, 4.65) + C(x, 16, 2.85) }, { fill: (s, b) => b ? '' : C(x, 16, .9), tone: 1 },
          heavy(C(hub(x), 16, 5.125) + C(hub(x), 16, 3.375))];
      }),
      S((s, b) => b ? '' : 'M6 16L9 9.5L11.25 16ZM9 9.5H15.25L11.25 16M18 16L14.5 5.75H16.75M7.25 8.25H10.75M9 9.5L8.75 8.25', 2, 1.7),
      [[[6.25, 16], [9, 9.5]], [[6.25, 16], [11.5, 16]], [[9, 9.5], [11.5, 16]], [[9, 9.5], [15.25, 9.5]], [[15.25, 9.5], [11.5, 16]],
        [[14.25, 6], [17.75, 16]], [[9, 9.5], [8.75, 7.5]], [[7.25, 7.25], [10.75, 7.25]], [[14.25, 6], [17, 6]]].map(([a, c]) => {
        const len = Math.hypot(c[0] - a[0], c[1] - a[1]), x = (a[1] - c[1]) / len * .875, y = (c[0] - a[0]) / len * .875;
        return [heavy(P([[a[0] + x, a[1] + y], [c[0] + x, c[1] + y], [c[0] - x, c[1] - y], [a[0] - x, a[1] - y]])),
          [a, c].map(([u, v]) => ({ fill: (s, b) => b && !s ? C(u, v, .875) : '', tone: 2 }))];
      }));
  }
  add('motorcycle', 'motorcycle, motorbike, bike, ride, two wheeler, biker, vehicle',
    wheel(5.5, 16.25, 3.25, 2), wheel(18.5, 16.25, 3.25, 2),
    shape(Q([[3.5, 9.25], [10, 10], [11.5, 7.75], [15, 7.75], [16.25, 11], [13.5, 16.25], [9, 16.25], [7.25, 11.75]], 1)),
    S('M13.75 5H16L18.5 16.25M5.5 16.25L9.5 14.5', 2, 1.8));
  add('scooter', 'scooter, moped, motor scooter, ride, two wheeler, delivery, city',
    wheel(5.75, 17.75, 2.5, 2), wheel(18.25, 17.75, 2.5, 2),
    shape('M2.75 14.25C2.75 11.5 5 10.25 7.75 10.25H10C11.5 10.25 11.75 13 13 15H9.25C8.5 13.75 7.25 13.25 5.75 13.25C4.5 13.25 3.5 13.5 2.75 14.25Z'),
    S('M4.75 7.5H10.25', 2, 2.5), S('M12.75 17.25H14.75L17.75 8.75L18.25 17.75M17.75 8.75L16.25 4.25H19.5', 2, 2));
  add('kick-scooter', 'kick scooter, push scooter, scooter, e-scooter, micromobility, ride, toy',
    wheel(5, 18.75, 2.25, 2), wheel(19, 18.75, 2.25, 2),
    shape(B(8, 16.25, 15.25, 19, 1.25)), S('M15.25 17.75H16.25L19 18.75L15.25 3.5M12.5 3.5H18', 2, 2));
  add('skateboard', 'skateboard, skate, board, skating, sport, street, deck',
    S('M2.25 8.75C3.25 11.75 4.75 12.25 7 12.25H17C19.25 12.25 20.75 11.75 21.75 8.75', 1, 2.5),
    [7, 17].map(x => ({ line: C(x, 16.75, 2), body: C(x, 16.75, 2), solid: C(x, 16.75, 2.75) + C(x, 16.75, .9), tone: 2 })),
    S('M7 12.25V14.5M17 12.25V14.5', 2, 2));
  add('rickshaw', 'rickshaw, auto, tuk tuk, autorickshaw, three wheeler, taxi, ride',
    veh([[2.5, 17], [2.5, 8], [5.5, 4], [14.5, 4], [17.25, 11], [21.75, 13.5], [21.75, 17]],
      { rad: 2, holes: [B(5.75, 7.25, 11.25, 11.75, 1), Q([[13.75, 6.75], [14, 6.75], [15.5, 10.5], [13.75, 10.5]], .25)] }),
    draw(B(5.75, 7.25, 11, 11.5, 1)), draw('M13.25 4V11H17.25'));

  add('tractor', 'tractor, farm, agriculture, field, vehicle, farming, plough',
    wheel(6.75, 15.5, 4.25, 2), wheel(18.5, 17.5, 2.25, 2),
    shape(sharp => sharp ? 'M6.75 9.25V2.75H12.75L14 9.25H21V13.5H13L12.75 15.5A6 6 0 0 0 6.75 9.25Z'
      : 'M6.75 9.25V3.75Q6.75 2.75 7.75 2.75H12Q12.75 2.75 13 3.75L14 9.25H20Q21 9.25 21 10.25V13.5H13Q12.75 14.25 12.75 15.5A6 6 0 0 0 6.75 9.25Z',
      [B(8.75, 4.75, 11, 7.5, .25)]),
    S('M17.75 9V5', 2, 1.75));
  add('excavator', 'excavator, digger, construction, dig, machine, site, earthmover',
    shape(B(2.25, 16.25, 15, 21, 2.25), [C(5.25, 18.75, .9), C(8.75, 18.75, .9), C(12, 18.75, .9)], 2),
    pip(5.25, 18.75, .8), pip(8.75, 18.75, .8), pip(12, 18.75, .8),
    shape(Q([[3, 14.5], [3, 7], [8.25, 7], [10.5, 14.5]], 1.25), [B(4.75, 8.75, 7.25, 11, .25)]),
    S('M9 12.5L14.5 4L19.5 10.5', 2, 2.25), shape(Q([[18.25, 10.25], [22, 11.5], [20.75, 15.5], [16.5, 14]], 1), [], 2));
  add('crane', 'crane, tower crane, construction, lift, hoist, building site, heavy',
    S('M7.5 21V3M3.5 21.5H11.5', 1, 2.5), S('M2.5 7H21.5M2.5 7L7.5 2.75L18 7M17.25 7V13.5C17.25 15 20 15 20 13.25', 2, 1.75),
    shape(B(9, 8.25, 12.5, 12, .75)), shape(B(2.5, 8, 5, 11.5, .5)));
  add('forklift', 'forklift, warehouse, lift truck, pallet, cargo, loading, logistics',
    wheel(5.5, 18.25, 2.25, 2), wheel(12.5, 18.25, 2.25, 2),
    shape(Q([[2.5, 14.5], [2.5, 10], [5.25, 10], [6.25, 3], [11.25, 3], [13, 11], [15, 11], [15, 14.5]], .75),
      [Q([[7.75, 4.75], [9.75, 4.75], [11, 10.5], [7, 10.5]], .25)]),
    S('M17.75 3V19.25H22', 2, 2));

  add('plane', 'plane, airplane, aeroplane, flight, travel, airport, aircraft',
    shape('M12 2C13 2 13.75 3.25 13.75 4.5V8.75L22 13.75V16.25L13.75 13.75V17.5L16.25 19.5V21.75L12 20.5L7.75 21.75V19.5L10.25 17.5V13.75L2 16.25V13.75L10.25 8.75V4.5C10.25 3.25 11 2 12 2Z'),
    fill(B(10.25, 2, 13.75, 19.5, 1.75)), draw('M12 5V8'));
  /* The plane seen from above, nose up to the right, over the ground. */
  const flight = deg => {
    const a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
    const path = ZOOKIT.map('M12 2C13 2 13.75 3.25 13.75 4.5L13.75 8.75L22 13.75L22 16.25L13.75 13.75L13.75 17.5L16.25 19.5L16.25 21.75L12 20.5L7.75 21.75L7.75 19.5L10.25 17.5L10.25 13.75L2 16.25L2 13.75L10.25 8.75L10.25 4.5C10.25 3.25 11 2 12 2Z',
      (x, y) => { const u = (x - 12) * .8, v = (y - 12) * .8; return [12 + u * c - v * s, 10.5 + u * s + v * c]; });
    return [shape(path, [], 2), S('M2.75 21.5H21.25', 1, 2)];
  };
  add('plane-takeoff', 'plane takeoff, departure, flight, airport, take off, leaving, airplane', flight(60));
  add('plane-landing', 'plane landing, arrival, flight, airport, land, arriving, airplane', flight(120));
  add('helicopter', 'helicopter, chopper, copter, aircraft, rescue, flight, rotor',
    shape('M8 11.75C8 9.75 10 8.5 13 8.5C18 8.5 21.75 11 21.75 14C21.75 16 19.75 17 17 17H12.5C10 17 8 14.5 8 11.75Z',
      ['M14.5 10.25C17 10.5 19 11.75 19.75 13.5H14.5Z']),
    draw('M13.75 8.5V13.5H21.5'), S('M8.25 11.75L3 11M3 7.5V14.5M13 8.5V5M4.5 4.5H21.5M12 17V20.5M17 17V20.5M9 20.5H19.5L21.5 19', 2, 1.75));
  add('drone', 'drone, quadcopter, uav, fly, camera, aerial, remote',
    [[5.5, 5.5], [18.5, 5.5], [5.5, 18.5], [18.5, 18.5]].map(([x, y]) => wheel(x, y, 3)),
    S('M7.75 7.75L10 10M16.25 7.75L14 10M7.75 16.25L10 14M16.25 16.25L14 14', 2, 2), shape(B(9, 9, 15, 15, 2), [C(12, 12, 1.25)], 2), pip(12, 12, 1.1));

  const sea = S('M2.25 20.5C3.75 21.75 5.5 21.75 7.25 20.5C9 19.25 10.25 19.25 12 20.5C13.75 21.75 15 21.75 16.75 20.5C18.5 19.25 20.25 19.25 21.75 20.5', 2, 1.75);

  add('ship', 'ship, cargo ship, container, freight, shipping, sea, vessel',
    shape(Q([[3.25, 12.75], [20.75, 12.75], [19, 17.75], [5, 17.75]], 1)),
    shape(B(4.25, 5, 8.25, 12.75, .75), [B(5.5, 6.75, 7, 8.25, .25)], 2),
    shape(B(11, 8.75, 18.75, 12.75, .5), [], 2), draw('M14.75 8.75V12.75'), sea);
  add('cruise-ship', 'cruise ship, liner, cruise, holiday, voyage, sea, vacation',
    shape(Q([[3.25, 13.25], [20.75, 12.25], [18.75, 17.75], [5, 17.75]], 1)),
    shape(Q([[4.25, 13.25], [5.25, 9.25], [16.5, 9.25], [18.5, 12.5]], .75), [C(8, 11.25, .75), C(11, 11.25, .75), C(14, 11.25, .75)]),
    pip(8, 11.25, .75), pip(11, 11.25, .75), pip(14, 11.25, .75),
    shape(Q([[8.5, 9.25], [9, 5], [11.5, 5], [12, 9.25]], .5), [], 2), shape(Q([[12.75, 9.25], [13.25, 5], [15.75, 5], [16.25, 9.25]], .5), [], 2), sea);
  add('sailboat', 'sailboat, sail, yacht, boat, wind, sea, regatta',
    shape(Q([[13, 2.75], [14.25, 2.75], [19.75, 14.75], [13, 14.75]], .75), [], 2), shape(Q([[9.25, 5.5], [10.5, 5.5], [10.5, 14.75], [4, 14.75]], .75)),
    shape(Q([[3.5, 17.75], [20.5, 17.75], [18.5, 21.5], [5.5, 21.5]], 1)));
  add('speedboat', 'speedboat, motorboat, boat, speed, water, marine, powerboat',
    shape(Q([[4.25, 11.75], [20.5, 11.75], [16.5, 17.25], [4.25, 17.25]], 1)),
    shape(Q([[9.25, 11.75], [11.75, 7.75], [13.5, 7.75], [17, 11.75]], .75), [], 2),
    shape(B(2.25, 10, 4.25, 14, .5), [], 2), sea);
  add('ferry', 'ferry, boat, crossing, passenger, water transport, harbour, sea',
    shape(Q([[3, 13.5], [12, 11.75], [21, 13.5], [18.25, 18], [5.75, 18]], 1)),
    shape(Q([[6, 12.75], [6, 8], [18, 8], [18, 12.75], [12, 11.75]], .75), [B(7.75, 9.25, 10.25, 11, .25), B(13.75, 9.25, 16.25, 11, .25)]),
    shape(B(8.5, 3.75, 15.5, 8, 1), [], 2), S('M12 3.75V2.25', 2, 1.75), draw('M12 12V18'), sea);
  add('canoe', 'canoe, kayak, paddle, boat, rowing, river, adventure',
    shape('M2.25 9.5C6.5 12.5 17.5 12.5 21.75 9.5C20.75 14.75 17.5 16.5 12 16.5S3.25 14.75 2.25 9.5Z'),
    S('M8 3L13 11.75', 2, 1.75), shape(Q([[12.5, 12.5], [15.25, 11], [17, 14], [14.25, 15.5]], 1.25), [], 2), sea);
  add('submarine', 'submarine, sub, underwater, ocean, dive, navy, periscope',
    shape(B(4, 10.5, 21.75, 19, 4.25), [C(9, 14.75, 1.1), C(13, 14.75, 1.1), C(17, 14.75, 1.1)]),
    pip(9, 14.75, 1.1), pip(13, 14.75, 1.1), pip(17, 14.75, 1.1),
    shape(Q([[10, 10.5], [10.75, 6.5], [15, 6.5], [15.75, 10.5]], .75), [], 2),
    S('M13 6.5V3.5H15.75M2.25 11.75V17.75M2.25 14.75H4', 2, 1.75));
  add('anchor', 'anchor, port, harbour, marine, ship, dock, nautical',
    { line: C(12, 5, 2.25), body: C(12, 5, 2.25), solid: C(12, 5, 3.1) + C(12, 5, 1.2), tone: 2 },
    S('M12 7.25V20.75M8 10.25H16', 2, 2.25), S('M3.5 13.75C3.5 18 7.25 20.75 12 20.75S20.5 18 20.5 13.75', 1, 2.25),
    shape(() => P([[2.75, 14.75], [4, 11.75], [6.25, 14.25]], .75)), shape(() => P([[21.25, 14.75], [20, 11.75], [17.75, 14.25]], .75)));
  add('cable-car', 'cable car, gondola, ropeway, ski lift, aerial, mountain, cabin',
    S('M2.25 6.25L21.75 2.75M12 4.5V9', 2, 1.75),
    shape(B(4.75, 9, 19.25, 21.25, 3), [B(6.75, 11.25, 11, 15.25, .5), B(13, 11.25, 17.25, 15.25, .5)]),
    draw('M4.75 15.5H19.25M12 9V15.5'));
  add('parachute', 'parachute, skydiving, jump, airdrop, glide, paragliding, delivery',
    shape('M2.5 11C2.5 6 6.75 2.5 12 2.5S21.5 6 21.5 11C20 9.75 17 9.75 15.25 11C13.75 9.75 10.25 9.75 8.75 11C7 9.75 4 9.75 2.5 11Z'),
    S('M2.5 11L11 17.5M8.75 11L11.5 17.5M15.25 11L12.5 17.5M21.5 11L13 17.5', 2, 1.4), shape(B(9.75, 17.75, 14.25, 22, .75), [], 2));
  const gore = 'M12 2.5C14.75 3.75 15.5 7 15.5 9.5C15.5 12.75 14 15.25 13.25 16.5H10.75C10 15.25 8.5 12.75 8.5 9.5C8.5 7 9.25 3.75 12 2.5Z';
  add('hot-air-balloon', 'hot air balloon, balloon, flight, sky, adventure, travel, ride',
    shape('M12 2.5C16.5 2.5 19.5 5.75 19.5 9.5C19.5 12.75 16.75 14.75 14.25 16.5H9.75C7.25 14.75 4.5 12.75 4.5 9.5C4.5 5.75 7.5 2.5 12 2.5Z', [gore]),
    draw(gore), fill('M12 5C13.25 6.25 13.75 8 13.75 9.75C13.75 12 13 14 12.5 15H11.5C11 14 10.25 12 10.25 9.75C10.25 8 10.75 6.25 12 5Z'), S('M10.25 16.5L10.75 19M13.75 16.5L13.25 19', 2, 1.4), shape(B(9.75, 19, 14.25, 22, 1), [], 2));

  add('wheel', 'wheel, rim, alloy, car wheel, spoke, hubcap, vehicle',
    { line: C(12, 12, 9.5), body: C(12, 12, 9.5), solid: C(12, 12, 10.25) + C(12, 12, 7), tone: 1 },
    draw((sharp, bold) => bold ? '' : C(12, 12, 6), 1), S([0, 1, 2, 3, 4].map(i => {
      const a = (i * 72 - 90) * Math.PI / 180;
      return `M12 12L${n(12 + 6.5 * Math.cos(a))} ${n(12 + 6.5 * Math.sin(a))}`;
    }).join(''), 2, 2), { line: C(12, 12, 1.75), solid: C(12, 12, 2.75), tone: 2 });
  add('tyre', 'tyre, tire, tread, rubber, car, puncture, garage',
    shape(B(5.5, 2.25, 18.5, 21.75, 4.5), ['M8 5.75L12 8.25L16 5.75V8L12 10.5L8 8Z', 'M8 11L12 13.5L16 11V13.25L12 15.75L8 13.25Z', 'M8 16.25L12 18.75L16 16.25V18L12 20.25L8 18Z']),
    draw('M8 6.5L12 9L16 6.5M8 11.25L12 13.75L16 11.25M8 16L12 18.5L16 16'));
  add('steering-wheel', 'steering wheel, drive, driver, driving, car, control, helm',
    { line: C(12, 12, 9.25), body: C(12, 12, 9.25), solid: C(12, 12, 10.25) + C(12, 12, 7.5), tone: 1 },
    { line: C(12, 12, 2.75), solid: C(12, 12, 3.5), tone: 2 },
    S('M3 10.75L9.5 11.5M21 10.75L14.5 11.5M12 14.75V20.75', 2, 2.5));
  add('engine', 'engine, motor, machine, check engine, mechanic, car, power',
    shape(Q([[6.5, 9.5], [16.5, 9.5], [18.5, 11.5], [20, 11.5], [20, 10], [22, 10], [22, 18], [20, 18], [20, 16.5], [18.5, 16.5], [18.5, 19], [11, 19], [8.25, 16.25], [6.5, 16.25], [6.5, 14], [4, 14], [4, 17], [2.25, 17], [2.25, 9.5], [4, 9.5], [4, 12], [6.5, 12]], .5)),
    shape(B(8.5, 4, 14.5, 6.5, .75), [], 2), S('M11.5 6.5V9.5', 2, 2));
  const post = (x, X, ...holes) => shape(Q([[x, 21], [x, 3], [X, 3], [X, 21]], 1.75), holes);
  add('fuel-pump', 'fuel pump, petrol, gas station, diesel, refuel, filling station, fuel',
    post(3.75, 13.75, B(6, 5.5, 11.5, 10, .75)), draw(B(6.25, 5.75, 11.25, 9.75, .75)),
    S('M2.25 21.25H15.25', 2, 1.75),
    S('M13.75 12.5H14.75C16 12.5 16.75 13.25 16.75 14.5V17C16.75 19.75 21 19.75 21 17V8.5L17.75 5.25', 2, 1.75));
  const bolt = [[9.75, 6], [5.75, 13], [8.5, 13], [7.5, 18], [11.75, 10.75], [9, 10.75]];
  add('ev-charger', 'ev charger, electric vehicle, charging station, plug, charge, electric car, power',
    post(2.75, 14.75, Q(bolt, .25)), draw(Q(bolt, .25)), S('M2.25 21.25H16', 2, 1.75),
    shape(B(16.5, 7.5, 21.5, 12, 1.25), [], 2), S('M14.75 17.5H17C18.5 17.5 19 16.5 19 15V12M17.75 7.5V4.5M20.25 7.5V4.5', 2, 1.6));
  add('car-key', 'car key, key fob, remote, unlock, ignition, vehicle, keyless',
    shape(B(6, 10.5, 18, 22, 4.5), [C(12, 14.25, 1.5), C(12, 18.25, 1.5)]),
    pip(12, 14.25, 1.25), pip(12, 18.25, 1.25), S('M12 10.5V2.75M12 4H15M12 7.25H14', 2, 2.25));

  add('traffic-light', 'traffic light, signal, stoplight, road, crossing, red green, junction',
    shape(B(7, 2.25, 17, 18.75, 4.5), [C(12, 6, 1.6), C(12, 10.5, 1.6), C(12, 15, 1.6)]),
    draw(C(12, 6, 1.5) + C(12, 10.5, 1.5) + C(12, 15, 1.5)), fill(C(12, 6, .8)), S('M12 19V22', 2, 2.5));
  const stripes = [Q([[9.6, 7.75], [14.4, 7.75], [15.2, 10.5], [8.8, 10.5]], 0), Q([[8, 13.25], [16, 13.25], [16.8, 16], [7.2, 16]], 0)];
  add('traffic-cone', 'traffic cone, cone, roadwork, construction, barrier, safety, caution',
    shape(Q([[10.5, 2.75], [13.5, 2.75], [18.25, 19], [5.75, 19]], 1), stripes),
    draw('M9.25 9H14.75M7.75 14.5H16.25'), shape(B(2.75, 19, 21.25, 22, 1.25), [], 2));
  add('road', 'road, highway, street, route, drive, lane, motorway',
    shape(Q([[7.75, 3], [16.25, 3], [21.5, 21], [2.5, 21]], 1), [B(11.25, 5.25, 12.75, 8, .25), B(11, 10.5, 13, 13.5, .25), B(10.75, 16, 13.25, 19.25, .25)]),
    draw('M12 5.75V7.75M12 11V13.5M12 16.75V18.75'));
  const oct = (r, y = 10) => sharp => {
    const k = r * .4142;
    return P([[12 - k, y - r], [12 + k, y - r], [12 + r, y - k], [12 + r, y + k], [12 + k, y + r], [12 - k, y + r], [12 - r, y + k], [12 - r, y - k]], sharp ? 0 : 1);
  };
  add('stop-sign', 'stop sign, stop, road sign, traffic sign, halt, warning, octagon',
    shape(oct(8), [oct(6)]), draw(oct(4.5)), fill(oct(4.25)), S('M12 18V22', 2, 2.5));
  const pee = 'M8.5 17.5V6.5H13a3.75 3.75 0 0 1 0 7.5H11V17.5Z' + 'M11 9V11.5H13a1.25 1.25 0 0 0 0-2.5Z';
  add('parking', 'parking, park, car park, lot, garage, sign, p',
    shape(B(3, 3, 21, 21, 4), [pee]), draw('M9.75 17V7.75H13a3 3 0 0 1 0 6H9.75'));
  add('crosswalk', 'crosswalk, zebra crossing, pedestrian, walk, road, crossing, safety',
    shape(C(13, 3.75, 1.75), [], 2), fill(C(13, 3.75, 1.75)), S('M12.5 7.5L11.5 11.75M12.5 7.5L15.75 10H17.5M12.25 8L9 9.75L8.5 12M11.5 11.75L14.25 13.5V16M11.5 11.75L10.75 13.75L8.25 16', 2, 1.75),
    [0, 1, 2].map(i => shape(Q([[4.75 + i * 6.5, 18.25], [7.75 + i * 6.5, 18.25], [6.5 + i * 6.5, 21.75], [3.5 + i * 6.5, 21.75]], .25))));
  add('no-entry', 'no entry, do not enter, forbidden, prohibited, road sign, restricted, stop',
    shape(C(12, 12, 9.25), [B(5.75, 9.75, 18.25, 14.25, 1)]), draw(B(6.5, 10, 17.5, 14, 1)), fill(B(7, 10.75, 17, 13.25, .5)));
  const marks = [10.75, 15.75].map(x => P([[x, 9], [x + 2.5, 9], [x + .75, 13], [x - 1.75, 13]]));
  add('toll', 'toll, barrier, gate, checkpoint, booth, boom gate, toll plaza',
    shape(B(2.75, 7.5, 8, 21, 1.5), [C(5.4, 11, 1.1)]), pip(5.4, 11),
    shape(B(8, 9, 22, 13, 1), marks, 2), draw('M13.25 9L11.5 13M18.25 9L16.5 13'), S('M2.25 21.25H21.75', 2, 1.75));
}
