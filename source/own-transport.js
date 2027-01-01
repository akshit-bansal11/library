/* Transport, drawn from the real things. Side views face right; wheels share one ground line. */
{
  const { n, add, join, B, Q, shape, draw, fill, S, dot, pip } = X5;

  /* A body whose bottom edge arches over its wheels. pts run from the rear bottom over the top to the front bottom. */
  const veh = (pts, { xs = [7, 17], y = 17, r = 2, rad = 1.5, holes = [], tone = 1 } = {}) => {
    const out = R => sharp => P(pts, sharp ? 0 : rad, false) +
      [...xs].reverse().map(x => `L${n(x + R)} ${y}A${R} ${R} 0 0 0 ${n(x - R)} ${y}`).join('') + 'Z';
    const line = (sharp, bold) => out(r + (bold ? 2.25 : 1.75))(sharp);
    return [{ line, body: line, solid: join(out(r + 2.25), ...holes), tone }, { solid: out(r + 2.25), width: 1.5, tone },
      xs.map(x => ({ line: C(x, y, r), solid: C(x, y, r + .75) + C(x, y, .9), tone: 2 }))];
  };
  /* The saloon that car, taxi and police car share. */
  const saloon = (...more) => veh([[2.25, 17], [2.25, 11.75], [5.5, 11], [8.25, 7], [15, 7], [18.25, 11], [21.75, 12.25], [21.75, 17]],
    { holes: [Q([[8.75, 8.5], [11, 8.5], [11, 10.5], [7.4, 10.5]], .5), Q([[12.75, 8.5], [14.5, 8.5], [16.2, 10.5], [12.75, 10.5]], .5), ...more] });
  const glass = draw('M5.5 11H18.25M11.75 7V11');

  add('car', 'car, automobile, vehicle, sedan, drive, auto, transport', saloon(), glass);
  const checks = [[9, 12.25], [10.75, 14], [12.5, 12.25]].map(([x, y]) => box(x, y, x + 1.75, y + 1.75));
  add('taxi', 'taxi, cab, ride, hire, car, fare, transport',
    saloon(...checks), glass, checks.map(d => ({ fill: d, tone: 2, style: 'line' })), shape(B(9.25, 3.75, 14, 7, 1), [], 2));
  add('police-car', 'police, car, cop, patrol, siren, law, emergency, vehicle',
    saloon(), glass, shape('M9.25 7V6.5a2.5 2.5 0 0 1 5 0V7Z', [], 2),
    S('M11.75 2V2.75M6.75 3.5L7.75 4.5M16.75 3.5L15.75 4.5', 2, 1.6));

  const plus = (x, y, a, b) => P([[x - a, y - b], [x - a, y - a], [x - b, y - a], [x - b, y + a], [x - a, y + a], [x - a, y + b],
    [x + a, y + b], [x + a, y + a], [x + b, y + a], [x + b, y - a], [x + a, y - a], [x + a, y - b]]);
  add('ambulance', 'ambulance, emergency, medical, hospital, rescue, paramedic, vehicle',
    veh([[2.25, 17], [2.25, 6], [14.5, 6], [14.5, 9], [18, 9], [21.75, 13], [21.75, 17]],
      { holes: [plus(8, 10.25, .9, 2.4), Q([[15.75, 10.75], [17.25, 10.75], [19.25, 13], [15.75, 13]], .5)] }),
    { fill: plus(8, 10.25, .75, 2.5), tone: 2, style: 'line' }, draw('M14.5 9V13H21'), shape(B(5.75, 3, 10.25, 6, 1), [], 2));
  add('fire-truck', 'fire truck, fire engine, ladder, emergency, rescue, firefighter, vehicle',
    veh([[2.25, 17], [2.25, 10.5], [13.5, 10.5], [13.5, 7], [19.5, 7], [21.75, 12], [21.75, 17]],
      { holes: [Q([[15.25, 8.75], [18.25, 8.75], [19.5, 11.5], [15.25, 11.5]], .5)] }),
    draw('M15 11.5H20M13.5 10.5V13'), S('M2.25 4H12M2.25 7.5H12M4.25 4V7.5M7.25 4V7.5M10.25 4V7.5', 2, 1.4));
  add('van', 'van, delivery, minivan, vehicle, courier, transport, cargo',
    veh([[2.25, 17], [2.25, 6.5], [15.5, 6.5], [21.75, 13], [21.75, 17]],
      { rad: 2.5, holes: [Q([[13.25, 8.5], [15.25, 8.5], [18.5, 12], [13.25, 12]], .75), B(9.75, 8.5, 11.25, 14.5, .5)] }),
    draw(Q([[13.25, 6.5], [13.25, 12], [20.75, 12]], 0, false)), draw('M9.5 6.5V13.5'));
  add('truck', 'truck, lorry, cargo, freight, haul, delivery, transport',
    veh([[2.25, 17], [2.25, 4.75], [13.75, 4.75], [13.75, 8.5], [18.5, 8.5], [21.75, 13], [21.75, 17]],
      { rad: 1, holes: [box(13.25, 8.5, 14.5, 15), Q([[16, 10.25], [17.75, 10.25], [19.5, 12.75], [16, 12.75]], .5)] }),
    draw('M13.75 8.5V15.5M16.5 12.75H21'));
  const panes = [[4, 7.5], [9, 12.25], [13.75, 17], [18.5, 20.25]].map(([a, b]) => B(a, 7.75, b, 11, .5));
  add('bus', 'bus, coach, public transport, transit, commute, vehicle',
    veh([[2.25, 17], [2.25, 5.5], [21.75, 5.5], [21.75, 17]], { rad: 2.5, holes: panes }),
    draw('M2.25 11.5H21.75M8.25 5.5V11.5M13 5.5V11.5M17.75 5.5V11.5'));
  add('school-bus', 'school bus, students, pupils, school, transport, ride, vehicle',
    veh([[2.25, 17], [2.25, 5.5], [16, 5.5], [17.5, 11.5], [21.75, 12], [21.75, 17]],
      { rad: 1.25, holes: [B(4, 7.75, 7, 11, .5), B(8.75, 7.75, 11.25, 11, .5), Q([[13, 7.75], [14.75, 7.75], [15.5, 11], [13, 11]], .5)] }),
    draw('M2.25 11.5H17.5M7.75 5.5V11.5M12 5.5V11.5'), S('M12 2.75H16', 2, 2));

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
}
