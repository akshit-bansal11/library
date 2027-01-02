/* Home and furniture. */
{
  const { n, add, join, B, Q, shape, draw, fill, S, dot, pip } = X5;
  const R = (x, y, X, Y, r = 1, holes = [], tone = 1) => shape(B(x, y, X, Y, r), holes, tone);
  const poly = (pts, r = .75, holes = [], tone = 1) => shape(Q(pts, r), holes, tone);
  const ring = (x, y, r, tone = 2) => ({ line: C(x, y, r), body: C(x, y, r), solid: C(x, y, r + .75), tone });

  add('bed', 'bed, sleep, bedroom, single bed, rest, furniture, mattress',
    S('M3 4.5V20.5M21 12.5V20.5M3 17H21'), R(3, 12.5, 21, 17, 1), R(5, 9, 10, 12.5, 1.5, [], 2));
  add('double-bed', 'double bed, bed, bedroom, sleep, couple, hotel, furniture',
    R(4, 4, 20, 12, 2, [B(5.75, 7.25, 11, 11.25, 1), B(13, 7.25, 18.25, 11.25, 1)]), draw(join(B(6, 7.75, 10.75, 12, 1), B(13.25, 7.75, 18, 12, 1))), fill(join(B(6.75, 8.25, 10, 10.25, .5), B(14, 8.25, 17.25, 10.25, .5))), R(2.5, 12, 21.5, 17.5, 1.25),
    S('M4 17.5V21M20 17.5V21'));
  add('crib', 'crib, cot, baby bed, nursery, infant, cradle, furniture',
    S('M3.5 4V21.5M20.5 4V21.5'), S('M3.5 8.5H20.5M8 8.5V15M12 8.5V15M16 8.5V15', 1, 2), R(3.5, 15, 20.5, 18.5, .5, [], 1));
  add('sofa', 'sofa, couch, settee, lounge, living room, seat, furniture',
    R(7.5, 4.5, 16.5, 11.75, 2),
    poly([[2.25, 10], [5.25, 10], [5.25, 14], [18.75, 14], [18.75, 10], [21.75, 10], [21.75, 18], [2.25, 18]], 1.25, [], 2),
    S('M4.5 18.5V20.75M19.5 18.5V20.75'));
  add('armchair', 'armchair, chair, seat, lounge, recliner, living room, furniture',
    R(8.75, 3, 15.25, 11.75, 2.25),
    poly([[4, 10], [6.5, 10], [6.5, 14], [17.5, 14], [17.5, 10], [20, 10], [20, 18], [4, 18]], 1.25, [], 2),
    S('M6.25 18.5V21M17.75 18.5V21'));
  add('chair', 'chair, seat, dining chair, sit, furniture, wooden chair, office',
    R(6, 2.5, 18, 10, 1.5, [box(8.5, 5, 15.5, 7.5)]), draw('M8.75 5.25H15.25V7.25H8.75Z'),
    R(5, 13, 19, 16, .75, [], 2), S('M7.25 10V13M16.75 10V13M7 16V21.5M17 16V21.5'));
  add('stool', 'stool, bar stool, seat, sit, counter, furniture, round',
    R(5, 3.5, 19, 7, 1.75, [], 2), S('M7.75 7L5.5 21.25M16.25 7L18.5 21.25M12 7V21.25'), S('M6.75 14.5H17.25', 1, 2));
  add('desk', 'desk, table, work, office, study, workspace, furniture',
    R(2.25, 6.5, 21.75, 9.5, .75, [], 2), R(13, 9.5, 20, 17, .75, [B(15.25, 12.5, 17.75, 14, .25)]), draw('M15.25 13.25H17.75'),
    S('M4.25 9.5V20.5M19 17V20.5M14 17V20.5'));
  add('table-furniture', 'table, coffee table, furniture, surface, side table, wood, home',
    R(2.25, 7, 21.75, 10.5, 1, [], 2), R(4.25, 10.5, 19.75, 13.5, .5), S('M5.75 13.5V20M18.25 13.5V20'));
  add('dining-table', 'dining table, dinner, meal, table, chairs, dining room, furniture',
    R(6.25, 8.25, 17.75, 12, .75, [], 2), S('M12 12V20M8.75 20.25H15.25'),
    S('M2.75 4.5V13.5H6V20.5M2.75 13.5V20.5M21.25 4.5V13.5H18V20.5M21.25 13.5V20.5', 1, 2));
  const books = [box(6.25, 5, 8.25, 9.5), box(9.5, 6, 11.5, 9.5), box(13, 5, 17.5, 6.25), box(13, 7.75, 17.5, 9.5),
    box(6.25, 14, 11, 16), box(6.25, 17, 11, 18.5), box(13, 13.5, 15, 18.5), box(15.75, 14.5, 17.75, 18.5)];
  add('bookshelf', 'bookshelf, bookcase, books, library, shelf, furniture, study',
    R(4, 2.75, 20, 21.25, 1.5, books), books.map(d => ({ fill: d, tone: 2, style: 'line' })), S('M4 11.75H20', 2, 1.75));
  add('wardrobe', 'wardrobe, closet, cupboard, clothes, storage, armoire, furniture',
    R(4.25, 2.5, 19.75, 19, 1.5, [box(11.4, 4.5, 12.6, 17), C(9.25, 11, 1.1), C(14.75, 11, 1.1)]),
    draw('M12 2.5V19'), pip(9.5, 11), pip(14.5, 11), S('M6.25 19V21.75M17.75 19V21.75'));
  add('dresser', 'dresser, drawers, chest of drawers, storage, cabinet, bedroom, furniture',
    R(3.25, 4, 20.75, 19, 1.5, [box(5, 8.4, 19, 9.6), box(5, 13.4, 19, 14.6), B(10, 5.5, 14, 7, .25), B(10, 10.75, 14, 12.25, .25), B(10, 15.75, 14, 17.25, .25)]),
    draw('M3.25 9H20.75M3.25 14H20.75M10.5 6.5H13.5M10.5 11.5H13.5M10.5 16.5H13.5'), S('M5.5 19V21.5M18.5 19V21.5'));
  add('nightstand', 'nightstand, bedside table, drawer, cabinet, bedroom, furniture, side table',
    R(4.5, 8, 19.5, 18, 1, [box(6.25, 12.4, 17.75, 13.6), C(12, 10.25, 1), C(12, 15.75, 1)]),
    draw('M4.5 13H19.5'), pip(12, 10.5), pip(12, 15.5), S('M3 7.5H21M6.5 18V21.5M17.5 18V21.5'),
    poly([[10, 2.25], [14, 2.25], [15, 5], [9, 5]], .25, [], 2), S('M12 5V7', 2, 1.5));
  add('mirror', 'mirror, reflection, looking glass, dressing, vanity, bathroom, furniture',
    shape('M5.75 9a6.25 6.25 0 0 1 12.5 0v6a6.25 6.25 0 0 1-12.5 0Z', ['M8.25 9a3.75 3.75 0 0 1 7.5 0v6a3.75 3.75 0 0 1-7.5 0Z']),
    draw('M9.5 11L13 7.5M10 14.5L14.5 10'), fill('M9.5 9.5C9.75 8 10.75 7.25 11.75 7L9.5 12Z'), S('M10 15.5L14.25 10', 2, 1.5));

  const shade = (pts, tone = 2) => poly(pts, .75, [], tone);
  add('lamp-desk', 'desk lamp, lamp, light, study, reading, office, adjustable',
    R(3.5, 18.5, 13.5, 21.5, 1), S('M8.5 18.5L5.5 12L12 5.75'), dot(5.5, 12, 1.75),
    shade([[11, 3.5], [15.5, 3], [21, 9], [13.25, 13]]), S('M18 13.5L19.25 16M21 11.75L22 13', 1, 1.5));
  add('lamp-floor', 'floor lamp, lamp, light, standing lamp, living room, shade, home',
    shade([[8, 2.5], [16, 2.5], [18.5, 9.5], [5.5, 9.5]]), S('M12 9.5V20M14.5 9.5V13'), R(7.5, 19.5, 16.5, 22, 1.25));
  add('lamp-ceiling', 'ceiling lamp, pendant, light, hanging lamp, chandelier, fixture, home',
    S('M12 2V7M9 2.25H15'), shape('M3.5 16C3.5 10.5 7.25 7.25 12 7.25S20.5 10.5 20.5 16Z'),
    shape('M9 16.5C9 20.5 15 20.5 15 16.5Z', [], 2), S('M5.5 19L4 20.5M18.5 19L20 20.5M12 20.75V22', 1, 1.5));
  add('candle', 'candle, flame, light, wax, decoration, vigil, relax',
    shape('M12 2.5C13.5 4 14.75 5 14.75 6.5C14.75 8.25 13.5 9.25 12 9.25S9.25 8.25 9.25 6.5C9.25 5 10.5 4 12 2.5Z', [], 2),
    S('M12 9.5V11.5', 2, 1.4), R(8, 11.5, 16, 19.5, 1), S('M4.5 21.25H19.5'));
  add('curtains', 'curtains, drapes, window, blinds, fabric, home, decor',
    S('M2.25 3H21.75'), shape('M4 4H11C11 10 9 13 6.5 14.5C8.5 16.5 9 18.5 9 21.25H4Z'),
    shape('M20 4H13C13 10 15 13 17.5 14.5C15.5 16.5 15 18.5 15 21.25H20Z'), S('M4 14.5H6.5M20 14.5H17.5', 2, 2));
  add('carpet', 'carpet, rug, mat, floor, persian rug, home, decor',
    R(5, 4.5, 19, 19.5, .5, ['M12 8L15.5 12L12 16L8.5 12Z']), draw(Q([[12, 8], [15.5, 12], [12, 16], [8.5, 12]], .5)),
    fill('M12 10L13.75 12L12 14L10.25 12Z'), S('M6.5 4V2M9.25 4V2M12 4V2M14.75 4V2M17.5 4V2M6.5 20V22M9.25 20V22M12 20V22M14.75 20V22M17.5 20V22', 2, 1.4));
  add('pillow', 'pillow, cushion, sleep, bed, soft, rest, bedding',
    shape('M3 5C7 6.75 17 6.75 21 5C19.75 9 19.75 15 21 19C17 17.25 7 17.25 3 19C4.25 15 4.25 9 3 5Z'),
    S('M7 9C6.75 10 6.75 11 6.75 12M17 15C17.25 14 17.25 13 17.25 12', 2, 1.75));
  add('blanket', 'blanket, quilt, duvet, bedding, throw, warm, sleep',
    R(3.25, 4, 20.75, 20, 2.5, [box(5, 8.4, 19, 9.6)]), draw('M3.25 9H20.75'),
    poly([[20.75, 12], [20.75, 20], [10, 20]], .75, [], 2), S('M6.5 13H9.5M6.5 16H8', 2, 1.5));
  add('door', 'door, open door, entrance, exit, doorway, enter, room',
    S('M3.5 21.25V3H16.5V21.25'), poly([[7, 3.5], [16.5, 6], [16.5, 21.5], [7, 19]], .25, [C(13.5, 13, 1.25)]),
    pip(13.5, 13, 1.1), S('M2 21.25H5M16.5 21.25H22'));
  add('door-closed', 'door closed, door, entrance, room, shut, doorway, home',
    R(5, 2.5, 19, 21.25, 1, [B(8, 5.5, 16, 10, .5), C(15.25, 14, 1.25)]), draw(B(8.25, 5.75, 15.75, 9.75, .5)),
    fill(B(9.25, 6.75, 14.75, 8.75, .25)), pip(15.25, 14, 1.1), S('M2.5 21.25H21.5'));
  add('window', 'window, glass, pane, frame, view, home, house',
    R(4, 2.75, 20, 18.5, 1.5, [box(6, 4.75, 11.25, 10), box(12.75, 4.75, 18, 10), box(6, 11.5, 11.25, 16.5), box(12.75, 11.5, 18, 16.5)]),
    draw('M12 2.75V18.5M4 10.75H20'), S('M2.5 20.75H21.5'));
  {
    const steps = Q([[2.5, 21.5], [2.5, 16.75], [7.25, 16.75], [7.25, 12], [12, 12], [12, 7.25], [16.75, 7.25], [16.75, 2.5], [21.5, 2.5], [21.5, 21.5]], .25);
    const band = P([[1.75, 16], [6.5, 16], [6.5, 11.25], [11.25, 11.25], [11.25, 6.5], [16, 6.5], [16, 1.75], [22.25, 1.75],
      [22.25, 3.75], [18, 3.75], [18, 8.5], [13.25, 8.5], [13.25, 13.25], [8.5, 13.25], [8.5, 18], [1.75, 18]]);
    add('stairs', 'stairs, staircase, steps, floor, climb, upstairs, building',
      shape(steps),
      { tone: 2, style: 'solid', tones: ['duotone'], solid: band, body: steps, rim: 1.5 });
  }
  add('elevator', 'elevator, lift, floor, building, up, down, access',
    R(4, 7.25, 20, 21.5, 1, [box(11.4, 9.5, 12.6, 21), box(6.25, 9.5, 9, 21), box(15, 9.5, 17.75, 21)]),
    draw('M7 21.5V10H17V21.5M12 10V21.5'), fill(box(6.75, 10, 8.5, 20.5) + box(15.5, 10, 17.25, 20.5)),
    poly([[5.5, 5.25], [8.25, 2.75], [11, 5.25]], .25, [], 2), poly([[13, 2.75], [18.5, 2.75], [15.75, 5.25]], .25, [], 2));
  add('key', 'key, lock, unlock, password, access, security, house',
    shape(C(7.5, 12, 5), [C(6.75, 12, 1.6)]), draw(C(6.75, 12, 1.5)), S('M12.5 12H21.25M17 12V16M20.25 12V15', 2, 2.5));
  add('keys', 'keys, keychain, bunch of keys, ring, unlock, access, house',
    S(C(8, 7, 4.5), 1, 1.6), { body: C(8, 7, 4.5) },
    ring(11, 11.25, 2.5), S('M12.75 13L20 20.25M17 17.25L15 19.25M20 20.25L18.25 22'),
    ring(6.75, 14.25, 2.5), S('M6.75 16.75V22M6.75 19.25H9.25M6.75 22H8.75'));
  add('doorbell', 'doorbell, bell, ring, button, entrance, visitor, buzzer',
    R(5.5, 2.5, 18.5, 21.5, 4, [C(12, 15, 3.5), box(9, 5.75, 15, 7), box(9, 8.75, 15, 10)]),
    draw('M9.25 6.5H14.75M9.25 9.5H14.75'), draw(C(12, 15.5, 3)), fill(C(12, 15, 2)), pip(12, 15.5, 1.1));

  add('fireplace', 'fireplace, chimney, fire, hearth, warm, winter, living room',
    R(2.25, 3, 21.75, 6, .75, [], 2), R(3.5, 6, 20.5, 21.25, .5, ['M6.5 22V11Q12 8 17.5 11V22Z']),
    draw('M6.5 21.25V11Q12 8 17.5 11V21.25'),
    fill('M12 12.5C13.25 14.5 15 15.5 15 17.5C15 19.25 13.75 20.25 12 20.25S9 19.25 9 17.5C9 16.25 9.75 15.5 10.25 15C10.5 16 11 16.25 11.25 16.25C11 14.75 11.25 13.5 12 12.5Z'),
    draw('M12 12.5C13.25 14.5 15 15.5 15 17.5C15 19.25 13.75 20.25 12 20.25S9 19.25 9 17.5C9 16.25 9.75 15.5 10.25 15C10.5 16 11 16.25 11.25 16.25C11 14.75 11.25 13.5 12 12.5Z'));
  add('radiator', 'radiator, heating, heat, warm, central heating, home, winter',
    [3, 7.75, 12.5, 17.25].map(x => R(x, 4, x + 3.75, 18.5, 1.9)), S('M6.75 7H7.75M11.5 7H12.5M16.25 7H17.25M6.75 15.5H7.75M11.5 15.5H12.5M16.25 15.5H17.25'),
    S('M5 18.5V21.5M19 18.5V21.5'));
  add('air-conditioner', 'air conditioner, ac, cooling, air, split unit, climate, summer',
    R(2.25, 4, 21.75, 13, 2.5, [box(5, 9.25, 19, 10.75)]), draw('M5 10H19'), pip(18, 7),
    S('M7 16C7 18 6 18.5 4.75 19.5M12 16V20.5M17 16C17 18 18 18.5 19.25 19.5', 2, 1.75));
  add('heater', 'heater, electric heater, room heater, heat, warm, winter, appliance',
    R(4, 7, 20, 19.5, 2.5, [box(6.5, 10, 17.5, 11.25), box(6.5, 13, 17.5, 14.25), box(6.5, 16, 17.5, 17.25)]),
    draw('M7 10.5H17M7 13.5H17M7 16.5H17'), S('M7 19.5V21.75M17 19.5V21.75'),
    S('M8 4.75C9 3.75 7 3.25 8 2M12 4.75C13 3.75 11 3.25 12 2M16 4.75C17 3.75 15 3.25 16 2', 2, 1.4));
  const machine = (more = []) => [R(4, 2.5, 20, 21.5, 2, [C(12, 14, 5), box(6.25, 4.75, 10, 6.25), C(16.75, 5.5, 1), ...more]),
    draw('M4 8.25H20M7 5.5H9.5'), pip(16.75, 5.5), draw(C(12, 14.5, 4.25))];
  add('washing-machine', 'washing machine, washer, laundry, clothes, appliance, cleaning, wash',
    machine(), fill('M8.25 14C9.5 13 10.75 13 12 14S14.5 15 15.75 14C15.75 19 8.25 19 8.25 14Z'), draw('M8 14.5C9.25 13.5 10.5 13.5 12 14.5S14.75 15.5 16 14.5'));
  const wavy = 'M10 12C8.75 13.25 11.25 14.75 10 16.25M14 12C12.75 13.25 15.25 14.75 14 16.25';
  add('dryer', 'dryer, tumble dryer, laundry, clothes, drying, appliance, heat',
    R(4, 2.5, 20, 21.5, 2, [C(12, 14, 5), box(6.25, 4.75, 10, 6.25), C(16.75, 5.5, 1)]),
    draw((s, b) => b ? 'M4 8.25H20' : 'M4 8.25H20M7 5.5H9.5'), pip(16.75, 5.5),
    draw((s, b) => b ? C(12, 15, 3) : C(12, 14.5, 4.25)),
    S((s, b) => b ? '' : wavy, 2, 1.5));
  add('iron', 'iron, ironing, press, clothes, steam, laundry, appliance',
    shape('M2.25 18.5C3 12 8 9.5 14 9.5H18.5C20 9.5 21.25 10.75 21.25 12.5V18.5Z', [B(11, 12, 17.5, 13.75, .75)]),
    draw('M11.5 13H17'), S('M8.5 9.75C8.5 6 10 5 12.5 5H18C19.75 5 20.25 6.5 20 9.75'), S('M2.25 21H21.25', 1, 1.75), dot(7, 15.5, 1.1));
  add('ironing-board', 'ironing board, ironing, laundry, clothes, press, household, chore',
    shape('M3 7.5C5 5.75 7 5 9.5 5H21.5V10H9.5C7 10 5 9.25 3 7.5Z'), S('M8 10L18 21.25M17 10L7 21.25'), S('M5 21.25H9M16 21.25H20', 2, 2));
  add('vacuum', 'vacuum cleaner, vacuum, hoover, cleaning, dust, housework, appliance',
    R(11.5, 12, 21.5, 19, 3.5), ring(18.5, 19, 2.25), S('M11.75 14C9 13.5 10 4 7 3.5C5.5 3.25 5 4.25 5.25 6L6.25 18'),
    poly([[2.25, 18], [9.5, 18], [9.5, 21.25], [2.25, 21.25]], 1, [], 2));
  add('robot-vacuum', 'robot vacuum, robot cleaner, smart home, cleaning, automatic, roomba, appliance',
    shape(C(12, 12, 8.5), [C(12, 9.5, 2.75)]), ring(12, 9.5, 2), S('M8 16.5H16', 2, 1.75),
    S('M4 18L2 20.5M4.75 19L4 22M20 18L22 20.5M19.25 19L20 22', 1, 1.3));
  add('broom', 'broom, sweep, brush, cleaning, housework, dust, witch',
    S('M20.5 3.5L12.5 11.5'), poly([[10, 8.75], [15.25, 14], [13.5, 15.75], [8.25, 10.5]], .5, [], 2),
    poly([[8, 11.25], [12.75, 16], [9.25, 21], [2.75, 14.75]], .75), draw('M9.5 14L5.75 18'), S('M8.5 15.5L7 17', 2, 1.3));
  add('mop', 'mop, floor cleaning, clean, wet, wipe, housework, janitor',
    S('M21.5 2L12 11.5', 2, 2.5), S('M9 8.5L15.5 15', 2, 3.25),
    shape('M8.5 10L14 15.5C13.75 18 12.5 21 10 22.25L8.75 19.5L5.5 21.5L5 18.25L1.75 18C3 15 5.5 11.5 8.5 10Z'),
    draw((sharp, bold) => bold ? '' : 'M9 13C7.5 14.5 6 16.5 5 18.25M11.5 15.5C10.5 17 9.5 18 8.75 19.5'));
  add('bucket', 'bucket, pail, water, cleaning, container, mop, wash',
    shape('M4 9H20L18 21.25H6Z'), R(3, 8, 21, 10.5, 1, [], 2), S('M5 8C5 1 19 1 19 8', 2, 1.75));
  add('spray-bottle', 'spray bottle, spray, cleaner, disinfectant, mist, cleaning, sanitiser',
    shape('M9 10H14C17 12.5 17 14 17 16V20.5C17 21.25 16.5 21.75 15.75 21.75H7.25C6.5 21.75 6 21.25 6 20.5V16C6 14 6 12.5 9 10Z'),
    poly([[7.5, 3], [15.5, 3], [15.5, 6], [13.25, 6], [13.25, 10], [9.75, 10], [9.75, 6], [7.5, 6]], .5, [], 2),
    S('M13.25 6.5L15.75 9.5', 2, 1.6), dot(19, 2.5, .9), dot(20.5, 4.75, .9), dot(19, 7, .9), R(8.5, 14.5, 14.5, 18.5, 1, [], 2));
  add('sponge', 'sponge, scrub, cleaning, washing, dishes, foam, kitchen',
    R(2.75, 9, 21.25, 19.5, 2.5, [C(7.5, 15.25, 1.25), C(12.5, 16.5, 1), C(16.75, 14.5, 1.5)]),
    draw('M2.75 12.5H21.25'), pip(7.5, 16), pip(12.5, 17), pip(17, 15.5), R(2.75, 9, 21.25, 11.5, 1.25, [], 2),
    ring(8, 4.5, 2), ring(13.5, 5.5, 1.25));
  add('soap', 'soap, bar of soap, wash, hygiene, bubbles, clean, bath',
    R(2.75, 11.5, 21.25, 20, 4.25), shape(B(7, 14, 17, 17.5, 1.75), [], 2), ring(7.5, 7, 2.25), ring(14, 4.5, 2.5), ring(18, 9, 1.25));
  add('towel', 'towel, bath towel, cloth, dry, bathroom, linen, spa',
    S('M2.5 4H21.5'), R(5.5, 4, 18.5, 20.5, 1.25, [box(7, 15, 17, 16.5)]), draw('M5.5 15.75H18.5'),
    R(5.5, 4, 18.5, 7.5, 1, [], 2), S('M8 20.5V22M12 20.5V22M16 20.5V22', 2, 1.4));
  add('toilet', 'toilet, wc, restroom, bathroom, lavatory, loo, washroom',
    R(4, 2.5, 9.5, 11.5, 1), shape('M4 11.5H20.5C20.5 15 18 17 14.5 17.5L15.5 21.5H7.5L8.5 16.5C5.5 15.5 4 14 4 11.5Z'),
    S('M9.75 10H20.5'), S('M6 5H7.5', 2, 1.6));
  add('toilet-paper', 'toilet paper, tissue, roll, bathroom, paper, wc, hygiene',
    shape('M7.5 3C4.5 3 3 6 3 10S4.5 17 7.5 17H17V10C17 6 15.5 3 13.5 3Z'),
    shape('M7.5 3C10.5 3 12 6 12 10S10.5 17 7.5 17S3 14 3 10S4.5 3 7.5 3Z', [C(7.5, 10, 1.75)], 2), draw(C(7.5, 10, 1.75)),
    poly([[12, 17], [17, 10], [17, 21.5], [12, 21.5]], .25), S('M12 17.5H17', 2, 1.3));
  add('sink', 'sink, basin, washbasin, tap, bathroom, wash hands, kitchen',
    shape('M2.5 12H21.5C21.5 16.5 18 18.5 12 18.5S2.5 16.5 2.5 12Z'), S('M12 12V5.5C12 2.75 17 2.75 17 6.5M8.5 9H15.5'),
    R(9.5, 18.5, 14.5, 22, .5, [], 2));
  add('shower', 'shower, bath, bathroom, wash, water, spray, hygiene',
    S('M4.5 21.5V6C4.5 2 12 2 14 5.5', 1), shape('M8.75 10.5C9 6 12.5 4.75 14.5 5.25S19.25 7.5 19.25 10.5Z', [], 2),
    [[10, 13.25], [14, 13.75], [18, 13.25], [9.25, 17], [14, 17.75], [18.75, 17], [9, 20.75], [19, 20.75]].map(([x, y]) => dot(x, y, .9)));
  add('bathtub', 'bathtub, bath, tub, bathroom, soak, relax, wash',
    shape('M3 12H21V14.5C21 17.5 18.75 19.5 16 19.5H8C5.25 19.5 3 17.5 3 14.5Z'), R(1.75, 10.5, 22.25, 13, 1, [], 2),
    S('M5 10.5V5C5 2.5 9.5 2.5 9.5 5.5M7.5 19.5L6.5 21.75M16.5 19.5L17.5 21.75'), S('M7.75 7H11.25', 2, 1.6));
  add('tap-water', 'tap, faucet, water, plumbing, drip, drinking water, kitchen',
    poly([[2.5, 7.5], [16, 7.5], [20.5, 9.5], [20.5, 14], [16.5, 14], [16.5, 12.5], [2.5, 12.5]], 1.5),
    S('M10 7.5V4M6.5 3.5H13.5'), R(2.25, 6.5, 4.75, 13.5, .5, [], 2),
    shape('M18.5 16C19.75 18 21 19 21 20.25C21 21.5 19.9 22.25 18.5 22.25S16 21.5 16 20.25C16 19 17.25 18 18.5 16Z', [], 2));
  add('toothbrush', 'toothbrush, brush, teeth, dental, hygiene, bathroom, oral care',
    R(2, 13.5, 22, 17, 1.75), poly([[13.5, 7.5], [21.5, 7.5], [21.5, 11.5], [13.5, 11.5]], .75, [box(16, 7.5, 16.9, 11), box(18.4, 7.5, 19.3, 11)], 2),
    S('M14.5 11.5V13.5M17.5 11.5V13.5M20.5 11.5V13.5', 2, 1.6));
  add('toothpaste', 'toothpaste, tube, dental, teeth, hygiene, bathroom, paste',
    poly([[5, 2.5], [19, 2.5], [15, 17], [9, 17]], .75), S('M5 4.75H19', 2, 1.5), R(9.5, 17, 14.5, 21.75, 1, [], 2),
    S('M10.5 8.5H13.5', 2, 2));
  add('razor', 'razor, shave, blade, grooming, barber, bathroom, safety razor',
    R(4, 3, 20, 8.5, 1.5, [box(6, 5.25, 18, 6.25)]), draw('M6.5 5.75H17.5'), S('M12 8.5V11', 2, 2),
    R(9.75, 11, 14.25, 21.75, 2.25, [box(11.25, 14, 12.75, 18.5)], 2), draw('M12 14V18.5'));
  add('comb', 'comb, hair, grooming, barber, salon, brush, styling',
    R(2.25, 6, 21.75, 11, 2), S('M4 11V18M7.2 11V18M10.4 11V18M13.6 11V18M16.8 11V18M20 11V18', 2, 1.6));
  add('hair-dryer', 'hair dryer, blow dryer, hair, salon, styling, bathroom, appliance',
    shape('M8.5 4H9C12 4 14 5 20 5V13C14 13 12 14 9 14H8.5C5.5 14 3.5 11.75 3.5 9S5.5 4 8.5 4Z', [C(8.5, 9, 2.25)]), draw(C(8.5, 9, 2.25)),
    poly([[7.5, 14], [12, 14], [11, 21.5], [7, 21.5]], 1, [], 2), R(20, 4.5, 22, 13.5, .25, [], 2));
  add('clothes-hanger', 'hanger, clothes hanger, wardrobe, closet, clothing, laundry, coat',
    poly([[12, 9.5], [21, 16.75], [20, 18.5], [4, 18.5], [3, 16.75]], 1.25, ['M12 12.25L18.5 16.5H5.5Z']),
    draw('M12 11.75L18.75 16H5.25Z'), S('M12 9.5V8C12 7 14.75 6.75 14.75 4.75C14.75 2 9.75 2 9.5 4.5'), S('M4.5 18.5H19.5', 2, 2));
  add('laundry-basket', 'laundry basket, hamper, laundry, clothes, washing, basket, chore',
    poly([[4, 10], [20, 10], [18, 21.5], [6, 21.5]], 1.25, [B(7.25, 13, 9, 18.5, .75), B(11.15, 13, 12.85, 18.5, .75), B(15, 13, 16.75, 18.5, .75)]),
    draw('M8.25 13.5V18M12 13.5V18M15.75 13.5V18'), R(2.5, 8, 21.5, 10.5, 1, [], 2),
    shape('M5.5 8C5 3.5 10 3 11.5 6C13 2 19 3.5 18.5 8Z'));
  add('sewing-machine', 'sewing machine, sew, tailor, stitch, fabric, clothing, craft',
    poly([[3, 5], [20, 5], [21, 7], [21, 17.5], [16, 17.5], [16, 10.5], [8.5, 10.5], [8.5, 12.5], [3, 12.5]], 1.25),
    R(2.25, 17.5, 21.75, 21.5, 1, [], 2), S('M5.75 12.5V17', 2, 1.4), ring(18.5, 10, 1.5), S('M12 5V2.5', 2, 2));
  add('needle-thread', 'needle, thread, sewing, stitch, tailor, mend, craft',
    shape('M21.25 2.75C22.5 4 21.75 6 20 7.75L5.5 21.5L2.5 21.5L2.5 18.5L16.25 4C18 2.25 20 1.5 21.25 2.75Z', ['M19.75 4.25C20.5 5 19 6.75 17.75 8S15.75 7.25 17 6S19 3.5 19.75 4.25Z']),
    S('M18.5 5.75C14 3 8 3 6 7S10 12 13 12.5S21.5 14 20 18S15 21.5 12.5 20', 2, 1.4));
  add('button-clothes', 'button, sewing button, clothing, shirt button, tailor, fastener, craft',
    shape(C(12, 12, 9.5), [C(9.5, 9.5, 1.4), C(14.5, 9.5, 1.4), C(9.5, 14.5, 1.4), C(14.5, 14.5, 1.4)]),
    draw(C(12, 12, 6.5), 1), pip(9.75, 9.75), pip(14.25, 9.75), pip(9.75, 14.25), pip(14.25, 14.25), draw('M9.5 9.5L14.5 14.5M14.5 9.5L9.5 14.5'));
}
