/* Wireless, cloud, home devices and hardware. */
{
  const { join, pg, bx, arc, bez, seg, D, ln, dot, ring, win, flat, B, S, SL, O, add } = X7B;
  const A = (cx, cy, r, a, b, w = 2.2) => S(P(arc(cx, cy, r, r, a, b).map(p => p.map(n)), 0, false), w);
  const cloud = 'M7 19.5C4 19.5 1.8 17.6 1.8 14.8C1.8 12.3 3.8 10.3 6.3 10.2C6.8 7 9.3 4.8 12.4 4.8C15.6 4.8 18 7.2 18.2 10.3C20.6 10.5 22.2 12.4 22.2 14.8C22.2 17.5 20.2 19.5 17.5 19.5Z';

  {
    const nShape = pg([[6, 17], [6, 7], [8.3, 7], [11, 12.2], [11, 7], [13, 7], [13, 17], [10.7, 17], [8, 11.8], [8, 17]], .2);
    add('nfc', 'nfc, contactless, tap to pay, near field, wireless payment, tag, card reader, connect',
      B(bx(2, 2, 22, 22, 4),
        D((s, b) => b ? 'M6.5 15.75V8.25L12.5 15.75V8.25' : nShape(s), nShape),
        D((s, b) => b ? 'M16.36 8.11A4.4 5.5 0 0 1 16.36 15.89' : P(arc(13, 12, 3, 4, -55, 55), 0, false), seg(arc(13, 12, 3, 4, -55, 55), 1.4)),
        D((s, b) => b ? '' : P(arc(13, 12, 5.8, 7, -48, 48), 0, false), seg(arc(13, 12, 5.8, 7, -48, 48), 1.4))));
  }
  add('airdrop-waves', 'airdrop, wireless share, send nearby, transfer, beam, broadcast, waves, file share',
    A(12, 11.5, 9.5, 130, 410), A(12, 11.5, 5.5, 130, 410), O(12, 11.5, 2), B(pg([[12, 14.5], [17, 22], [7, 22]], 1)));
  add('gps', 'gps, satellite navigation, location, position, target, crosshair, tracking, coordinates',
    B(C(12, 12, 7), win(C(12, 12, 3.2))), SL([12, 1.5], [12, 5]), SL([12, 19], [12, 22.5]), SL([1.5, 12], [5, 12]), SL([19, 12], [22.5, 12]));
  add('cloud-check', 'cloud check, synced, saved, backup done, online, uploaded, cloud, success',
    B(cloud, ln([[8.3, 13.5], [11, 16.2], [16, 11.2]], 1.9)));
  add('cloud-off', 'cloud off, offline, disconnected, no sync, unavailable, cloud, network, slash',
    B(cloud, ln([[8, 8], [18, 18]], 4)), SL([3, 3], [21, 21]));
  add('cloud-download', 'cloud download, fetch, save from cloud, restore, backup, arrow down, cloud, get',
    B(cloud, D((s, b) => b ? 'M12 8.5V16M9 13L12 16L15 13' : P([[10.9, 8.5], [13.1, 8.5], [13.1, 13.5], [14.9, 11.7], [16.5, 13.3], [12, 17.8], [7.5, 13.3], [9.1, 11.7], [10.9, 13.5]], s ? 0 : .3), P([[10.9, 8.5], [13.1, 8.5], [13.1, 13.5], [14.9, 11.7], [16.5, 13.3], [12, 17.8], [7.5, 13.3], [9.1, 11.7], [10.9, 13.5]]))));
  add('cloud-upload', 'cloud upload, send to cloud, publish, backup, sync, arrow up, cloud, put',
    B(cloud, D((s, b) => b ? 'M12 17.8V10.3M9 13.3L12 10.3L15 13.3' : P([[10.9, 8.5], [13.1, 8.5], [13.1, 13.5], [14.9, 11.7], [16.5, 13.3], [12, 17.8], [7.5, 13.3], [9.1, 11.7], [10.9, 13.5]].map(([x, y]) => [x, 26.300 - y]), s ? 0 : .3), P([[10.9, 8.5], [13.1, 8.5], [13.1, 13.5], [14.9, 11.7], [16.5, 13.3], [12, 17.8], [7.5, 13.3], [9.1, 11.7], [10.9, 13.5]].map(([x, y]) => [x, 26.300 - y])))));
  add('api', 'api, application interface, programming, integration, developer, endpoint, backend, code',
    B(bx(2.3, 4, 21.7, 20, 3), ln([[4.5, 16.5], [7, 7.5], [9.5, 16.5]], 1.4), ln([[5.6, 13.5], [8.4, 13.5]], 1.2),
      D('M12 16.5V7.5H14Q16.5 7.5 16.5 10T14 12.5H12', seg([[12, 16.5], [12, 7.5], [14.5, 7.8], [16, 9], [16, 11], [14.5, 12.2], [12.6, 12.4]], 1.4)), ln([[19.3, 7.5], [19.3, 16.5]], 1.5)));

  add('e-reader', 'e reader, ebook, kindle, reading device, digital book, tablet, library, novel',
    B(bx(4, 2, 20, 22, 2.5), flat(bx(6.5, 4.5, 17.5, 17.5, .5)), ln([[10, 19.8], [14, 19.8]], 1.1)),
    ...[8.8, 13.2].map(y => S(P([[9, y], [15, y]], 0, false), 1.3)));
  add('vr-headset', 'vr headset, virtual reality, goggles, metaverse, gaming, immersive, 3d, visor',
    B('M4 6.5H20Q22 6.5 22 8.5V16Q22 18 20 18H16C14.5 18 14 15 12 15S9.5 18 8 18H4Q2 18 2 16V8.5Q2 6.5 4 6.5Z', win(bx(4.5, 9, 19.5, 12.8, 1.9))),
    S('M5 6.5C6 2.5 18 2.5 19 6.5', 1.8));
  add('smart-home', 'smart home, home automation, connected house, iot, wifi home, domotics, house, control',
    B(pg([[12, 2], [22, 10.5], [20, 10.5], [20, 22], [4, 22], [4, 10.5], [2, 10.5]], .6),
      ln(arc(12, 18.5, 6.4, 6.4, 227, 313), 1.5), ln(arc(12, 18.5, 3.2, 3.2, 225, 315), 1.5), dot(12, 18.5, 1.3)));
  add('smart-speaker', 'smart speaker, voice assistant, alexa, homepod, audio, iot, music, home',
    B('M6 5.5Q6 2.5 12 2.5T18 5.5V19Q18 22 12 22T6 19Z', ln(bez([6.8, 6.2], [9, 8.4], [15, 8.4], [17.2, 6.2]), 1.1), dot(12, 4.8, .8),
      ...[11.5, 14.5, 17.5].flatMap((y, i) => (i % 2 ? [10.5, 13.5] : [9, 12, 15]).map(x => dot(x, y, .8)))));
  add('smart-plug', 'smart plug, smart socket, outlet, wifi plug, iot, power, adapter, automation',
    B(bx(4, 5, 17, 19, 3.5), ring(10.5, 12, 3.8), dot(9, 12, .9), dot(12, 12, .9)),
    B(bx(17, 8, 19.5, 16, .4)), SL([19.5, 10], [22.5, 10]), SL([19.5, 14], [22.5, 14]));
  add('light-switch', 'light switch, wall switch, toggle, on off, power, lamp, electric, room',
    B(bx(4, 2, 20, 22, 2.5), flat(bx(8.5, 6, 15.5, 18, 1)), dot(12, 3.9, .7), dot(12, 20.1, .7)),
    B(pg([[10, 7.5], [14, 7.5], [14.3, 13], [9.7, 13]], .5)));
  add('remote-control', 'remote control, tv remote, channel, infrared, buttons, television, zapper, controller',
    B(bx(6.5, 1.5, 17.5, 22.5, 3), dot(12, 4.8, 1.2), ring(12, 10, 2.6),
      ...[15, 18.5].flatMap(y => [9.5, 12, 14.5].map(x => dot(x, y, .9)))));
  add('printer-3d', '3d printer, additive manufacturing, maker, prototype, fabrication, filament, print, model',
    S('M4 20V3.5H20V20', 2), SL([4, 7], [20, 7]),
    B(bx(9, 5, 15, 10, .8)), B(pg([[10.5, 10], [13.5, 10], [12, 12.5]], .2)),
    B(pg([[9.5, 18], [9.5, 15], [12, 13.8], [14.5, 15], [14.5, 18]], .5)), B(bx(2, 19, 22, 22.3, .8)));
  add('robot-arm', 'robot arm, industrial robot, automation, manufacturing, factory, mechanical, gripper, engineering',
    B(pg([[3, 22], [4.5, 18], [11.5, 18], [13, 22]], .6)),
    B(seg([[8, 18], [5, 9]], 3.4)), B(seg([[5, 9], [15.5, 4.5]], 3)),
    B(C(8, 17.5, 2.4), dot(8, 17.5, .8)), B(C(5, 8.8, 2.7), dot(5, 8.8, 1)), B(C(16, 4.5, 2.2), dot(16, 4.5, .8)),
    S('M16.5 6.5L18 10', 2), S('M15 13.5V11.5Q15 10 16.500 10H19.5Q21 10 21 11.5V13.5', 1.8));

  add('server-rack', 'server rack, data center, cabinet, hosting, servers, infrastructure, network, datacenter',
    B(bx(4, 1.5, 20, 21, 1.5), ...[4.5, 12.5].map(y => flat((s, b) => b ? '' : box(6.5, y, 17.5, y + 5.5, s ? 0 : .8), box(6.5, y, 17.5, y + 5.5, .8)))),
    ...[7.25, 15.25].flatMap(y => [O(9.5, y, 1), S(P([[12.8, y], [15, y]], 0, false), 1.3)]),
    SL([6.5, 21], [6.5, 22.8]), SL([17.5, 21], [17.5, 22.8]));
  add('router', 'router, wifi, network, internet, wireless, gateway, broadband, home network',
    SL([5.5, 13], [3.5, 4]), SL([18.5, 13], [20.5, 4]), A(12, 9.5, 2.8, 225, 315, 1.6), A(12, 9.5, 5.8, 228, 312, 1.6), O(12, 9.5, 1.1),
    B(bx(2, 13, 22, 20.5, 2.2), dot(6, 16.75, 1), dot(9.5, 16.75, 1), ln([[14, 16.75], [18, 16.75]], 1.2)),
    SL([5, 20.5], [5, 22.5]), SL([19, 20.5], [19, 22.5]));
  add('modem', 'modem, broadband, internet box, network, isp, cable, dsl, connection',
    B(bx(6, 2, 18, 20, 2), ...[6, 9.5, 13].flatMap(y => [dot(9.5, y, 1), ln([[12.5, y], [15, y]], 1.1)]), ln([[9.5, 17], [14.5, 17]], 1.1)),
    B(pg([[4, 22.5], [5.5, 20], [18.5, 20], [20, 22.5]], .5)));
  add('antenna', 'antenna, signal, broadcast, radio tower, transmitter, reception, mast, frequency',
    SL([12, 10], [6.5, 22]), SL([12, 10], [17.5, 22]), SL([9.6, 15.2], [14.4, 15.2]), SL([8, 18.8], [16, 18.8]), B(C(12, 8, 2.4)),
    A(12, 8, 5.2, 140, 220, 1.8), A(12, 8, 8.8, 140, 220, 1.8), A(12, 8, 5.2, -40, 40, 1.8), A(12, 8, 8.8, -40, 40, 1.8));
  add('ethernet', 'ethernet, lan cable, network port, rj45, wired internet, connector, socket, jack',
    B(bx(2.5, 3, 21.5, 21, 2.5), win(pg([[6, 7], [18, 7], [18, 14.5], [15.5, 14.5], [15.5, 17.5], [8.5, 17.5], [8.5, 14.5], [6, 14.5]], .4))),
    ...[8.5, 10.8, 13.2, 15.5].map(x => S(P([[x, 7.5], [x, 10.5]], 0, false), 1.1)));
  add('hdmi', 'hdmi, video cable, port, connector, display, tv, monitor, plug',
    B(pg([[2, 7], [22, 7], [22, 12.5], [18, 17], [6, 17], [2, 12.5]], .8),
      win(pg([[4.5, 9.5], [19.5, 9.5], [19.5, 11.5], [17, 14.5], [7, 14.5], [4.5, 11.5]], .4))),
    S('M7.5 11.5H16.5', 1.4));
  add('sim-card', 'sim card, mobile, phone card, cellular, chip, subscriber, network, esim',
    B(pg([[4.5, 2], [14, 2], [19.5, 7.5], [19.5, 22], [4.5, 22]], 2), D(join(bx(7.5, 11, 16.5, 19, 2), L([12, 11], [12, 19]), L([7.5, 15], [16.5, 15])), [[8, 11.5], [12.8, 11.5]].flatMap(([x]) => [11.5, 15.7].map(y => box(x, y, x + 3.2, y + 2.8, .5))).join(''))));
  add('smartwatch', 'smartwatch, smart watch, wearable, fitness tracker, apple watch, wrist, time, health',
    B(pg([[8, 6], [9, 1.5], [15, 1.5], [16, 6]], .6)), B(pg([[8, 18], [9, 22.5], [15, 22.5], [16, 18]], .6)),
    B(bx(5.5, 5.5, 18.5, 18.5, 4), ln([[12, 8.8], [12, 12], [14.8, 13.8]], 1.4)),
    SL([20.3, 10], [20.3, 13]));
  add('tablet', 'tablet, ipad, touchscreen, device, mobile, slate, screen, computer',
    B(bx(3.5, 1.5, 20.5, 22.5, 2.5), win(bx(6, 4.5, 18, 18, .8)), dot(12, 20.3, 1.1)));

  const bat = (name, keys, ...det) => add(name, keys, B(bx(1.5, 6.5, 19.5, 17.5, 2.5), ...det), B(bx(20.3, 9.5, 22.8, 14.5, .8)));
  const cell = x => win(bx(x, 9.2, x + 3.2, 14.8, .4));
  bat('battery-low', 'battery low, power low, charge, energy, empty soon, level, cell, percent', cell(4.2));
  bat('battery-half', 'battery half, half charged, medium power, charge, energy, level, cell, percent', cell(4.2), cell(8.9));
  bat('battery-full', 'battery full, fully charged, power, charge, energy, level, cell, percent', cell(4.2), cell(8.9), cell(13.6));
  bat('battery-warning', 'battery warning, battery alert, power problem, error, charge, exclamation, energy, fault',
    ln([[10.5, 8.5], [10.5, 12.8]], 2), dot(10.5, 15.2, 1.1));

  add('circuit', 'circuit, circuit board, pcb, electronics, traces, wiring, hardware, tech',
    O(5, 5, 2), O(19, 5, 2), O(5, 19, 2), O(19, 19, 2), B(bx(9, 9, 15, 15, 1)),
    S('M5 5H9L12 8V9', 1.6), S('M19 5V10L17 12H15', 1.6), S('M5 19V14L7 12H9', 1.6), S('M19 19H15L12 16V15', 1.6));
  add('chip', 'chip, processor, cpu, microchip, semiconductor, integrated circuit, hardware, silicon',
    B(bx(5, 5, 19, 19, 2), win(bx(9, 9, 15, 15, .6))),
    ...[8.5, 12, 15.5].flatMap(v => [SL([v, 2], [v, 5]), SL([v, 19], [v, 22]), SL([2, v], [5, v]), SL([19, v], [22, v])]));
  add('memory-card', 'memory card, microsd, storage, flash card, camera card, data, tf card, removable',
    B(pg([[7, 2], [17, 2], [17, 10], [18.5, 11.5], [18.5, 13.5], [17.5, 14.5], [19, 16], [19, 22], [5, 22], [5, 12], [7, 10]], 1),
      ...[9.5, 12, 14.5].map(x => ln([[x, 4], [x, 8]], 1.2)), ln([[8, 18.5], [16, 18.5]], 1.4)));
  add('sd-card', 'sd card, memory card, storage, camera card, flash, data, removable, media',
    B(pg([[9, 2], [20, 2], [20, 22], [4, 22], [4, 7]], 1.5), ...[10.5, 13.8, 17.1].map(x => ln([[x, 4.5], [x, 8.5]], 1.4)), win(bx(6.5, 12, 17.5, 19, 1))));
  add('usb-stick', 'usb stick, flash drive, pen drive, thumb drive, storage, memory, data, removable',
    B(bx(8, 1.5, 16, 8, .6), dot(10.5, 4.5, 1), dot(13.5, 4.5, 1)),
    B(bx(6, 8, 18, 22.5, 2.5), ring(12, 18.5, 1.7)));
  add('floppy-disk', 'floppy disk, diskette, save, storage, retro, data, old computer, backup',
    B(pg([[2.5, 2.5], [17, 2.5], [21.5, 7], [21.5, 21.5], [2.5, 21.5]], 1.5),
      D(P([[7, 2.5], [7, 8.5], [16, 8.5], [16, 2.5]], 0, false), box(7, 4, 16, 8.5) + box(12.5, 5, 14.5, 7.5)),
      win(bx(6, 12.5, 18, 19.5, .8))),
    SL([8.5, 16], [15.5, 16]));
  add('cd', 'cd, compact disc, dvd, disc, optical, music, data, rom',
    B(C(12, 12, 10), ring(12, 12, 3), dot(12, 12, 1), ln(arc(12, 12, 6.8, 6.8, 190, 260), 1.3), ln(arc(12, 12, 6.8, 6.8, 10, 80), 1.3)));
  add('server', 'server, host, database machine, data center, backend, computer, rack unit, cloud',
    ...[2.5, 13.5].map(y => B(bx(2, y, 22, y + 8, 2), dot(6, y + 4, 1.2), dot(9.8, y + 4, 1.2), ln([[14, y + 4], [18.5, y + 4]], 1.3))));

  add('beaker', 'beaker, laboratory, glassware, chemistry, science, experiment, liquid, measure',
    S('M3.5 2.5Q5.5 2.5 5.5 4.5V19Q5.5 21.5 8 21.5H16Q18.5 21.5 18.5 19V2.5', 2),
    B('M7.5 12Q9.8 10.800 12 12T16.5 12V18.5Q16.5 19.5 15.5 19.5H8.5Q7.5 19.5 7.5 18.5Z'),
    SL([14.5, 5], [18, 5]), SL([15.5, 8], [18, 8]));
  {
    const flame = 'M12 1.5C15 5 16 7 15 9.2C14 11.3 10 11.3 9 9.2C8 7 9 5 12 1.5Z';
    const flameIn = win('M12 6C13.200 7.500 13.500 8.300 13 9Q12 10 11 9C10.5 8.3 10.8 7.5 12 6Z');
    const flameBold = 'M12 0.8C15.5 4.6 16.5 6.8 15.4 9.1C14.2 11.2 9.8 11.2 8.6 9.1C7.5 6.8 8.5 4.6 12 0.8ZM12 5.2C13.1 6.7 13.6 7.8 13.1 8.8Q12 9.9 10.9 8.8C10.4 7.8 10.9 6.7 12 5.2Z';
    const barrel = bx(10, 11.5, 14, 19, .3);
    const air = dot(12, 16.5, .9);
    const base = pg([[5, 22], [7, 19], [17, 19], [19, 22]], .8);
    const baseBold = s => P([[4.5, 22.8], [6.8, 18.8], [17.2, 18.8], [19.5, 22.8]], s ? 0 : .8);
    const barrelBold = s => box(9.6, 12.2, 14.4, 19.2, s ? 0 : .3);
    const hoseBold = s => P([[9.8, 15.8], [3.6, 15.8], [3.6, 12.2]], s ? 0 : 2, false);
    add('lab-burner', 'bunsen burner, lab burner, flame, gas, chemistry, heating, laboratory, science',
      { line: (s, b) => b ? '' : flame, body: (s, b) => b ? '' : flame, fill: (s, b) => b ? flameBold : '', solid: flame, cuts: [{ d: flameIn.hole }] },
      { tone: 2, style: 'line', line: (s, b) => b ? '' : flameIn.line },
      { tone: 3, tones: ['duotone'], style: 'solid', solid: flameIn.hole },
      { line: (s, b) => b ? '' : barrel(s), body: (s, b) => b ? '' : barrel(s), fill: (s, b) => b ? barrelBold(s) : '', solid: barrel, cuts: [{ d: air.hole }] },
      { tone: 2, style: 'line', fill: (s, b) => b ? '' : air.fill },
      { tone: 3, tones: ['duotone'], style: 'solid', solid: air.hole },
      { line: (s, b) => b ? '' : base(s), body: (s, b) => b ? '' : base(s), fill: (s, b) => b ? baseBold(s) : '', solid: base },
      S((s, b) => b ? hoseBold(s) : 'M10 17H6Q4 17 4 15V14', 1.8));
  }
  add('gyroscope', 'gyroscope, gyro, rotation, balance, orientation, sensor, physics, spin',
    S((s, b) => b ? C(12, 12, 9.2) : C(12, 11, 9), 1.8),
    { tone: 2, line: (s, b) => b ? 'M2.8 12A9.2 3.8 0 0 0 21.2 12A9.2 3.8 0 0 0 2.8 12Z' : 'M3 11A9 3.5 0 0 0 21 11A9 3.5 0 0 0 3 11Z',
      body: (s, b) => b ? 'M2.8 12A9.2 3.8 0 0 0 21.2 12A9.2 3.8 0 0 0 2.8 12Z' : '',
      solid: 'M3 11A9 3.5 0 0 0 21 11A9 3.5 0 0 0 3 11Z', width: 1.4 },
    S((s, b) => b ? 'M12 2.8V21.2' : P([[12, 2], [12, 7]], 0, false)),
    S((s, b) => b ? '' : P([[12, 15], [12, 20]], 0, false)),
    { line: (s, b) => b ? '' : C(12, 11, 3), body: (s, b) => b ? '' : C(12, 11, 3), solid: C(12, 11, 3) },
    S((s, b) => b ? '' : P([[12, 20], [12, 22.3]], 0, false)),
    S((s, b) => b ? '' : P([[8, 22.3], [16, 22.3]], 0, false)));
  {
    const panel = pg([[5, 9.5], [19, 9.5], [22.5, 19], [1.5, 19]], .6);
    const panelBold = pg([[5, 9], [19, 9], [22.2, 18], [1.8, 18]], .6);
    const grid = [ln([[3.4, 14], [20.6, 14]], 1), ln([[10, 10.5], [8.8, 18]], 1), ln([[14, 10.5], [15.2, 18]], 1)];
    const gridBold = 'M3.4 13.5H20.6M12 9V18';
    const sun = C(12, 3.8, 2.2);
    const sunBold = C(12, 3.8, 2.6);
    const rays = [[[6.5, 3.8], [7.8, 3.8]], [[16.2, 3.8], [17.5, 3.8]], [[7.8, 7], [8.8, 6.2]], [[15.2, 6.2], [16.2, 7]]];
    add('solar-panel', 'solar panel, solar energy, photovoltaic, renewable, sun power, green energy, electricity, roof',
      { line: (s, b) => (b ? panelBold : panel)(s), body: (s, b) => (b ? panelBold : panel)(s), solid: panel, cuts: grid.map(c => ({ d: c.hole })) },
      { tone: 2, style: 'line', line: (s, b) => b ? gridBold : grid[0].line },
      { tone: 3, tones: ['duotone'], style: 'solid', solid: grid[0].hole },
      ...grid.slice(1).flatMap(c => [
        { tone: 2, style: 'line', line: (s, b) => b ? '' : c.line },
        { tone: 3, tones: ['duotone'], style: 'solid', solid: c.hole }
      ]),
      S((s, b) => b ? 'M12 18V22' : P([[12, 19], [12, 22]], 0, false)),
      S((s, b) => b ? 'M7.8 22H16.2' : P([[8, 22.3], [16, 22.3]], 0, false)),
      { line: (s, b) => b ? '' : sun, body: (s, b) => b ? '' : sun, fill: (s, b) => b ? sunBold : '', solid: sun },
      ...rays.map((r, i) => S((s, b) => b ? (i === 0 ? 'M4.5 3.8H6.5' : i === 1 ? 'M17.5 3.8H19.5' : '') : P(r, 0, false))));
  }
  /* Line styles: each blade one line from the hub. Duo: the tower is the soft part. */
  {
    const turn = (a, u, v) => { const q = a * Math.PI / 180; return `${n(12 + u * Math.cos(q) - v * Math.sin(q))} ${n(9.5 + u * Math.sin(q) + v * Math.cos(q))}`; };
    const angles = [-90, 30, 150], hub = C(12, 9.5, 2), tower = pg([[11, 11.23], [13, 11.23], [14.5, 22], [9.5, 22]], .2);
    const vanes = angles.map(a => `M${turn(a, 1.5, -.9)}L${turn(a, 3.75, -1.4)}L${turn(a, 7.75, 0)}L${turn(a, 3.75, .9)}L${turn(a, 1.5, .9)}Z`).join('');
    add('wind-turbine', 'wind turbine, windmill, wind energy, renewable, green power, electricity, blades, climate',
      { line: tower, body: tower, solid: tower },
      { tone: 2, style: 'line', line: hub + angles.map(a => `M${turn(a, 2, 0)}L${turn(a, 7, 0)}`).join('') },
      { tone: 2, style: 'solid', solid: vanes },
      { tone: 2, style: 'solid', solid: C(12, 9.5, 2.2) });
  }
  add('nuclear-plant', 'nuclear power plant, cooling tower, reactor, atomic energy, electricity, steam, industry, radiation',
    B('M3 10H12C11 13 11.500 18 13.500 21.500H1.500C3.500 18 4 13 3 10Z'),
    B(pg([[15, 21.5], [15, 15], [16, 13], [18.8, 12.5], [21.5, 13], [22.5, 15], [22.5, 21.5]], 2), win(bx(17.5, 17.5, 20, 21.5, .2))),
    S('M7.5 7.5C5 6.5 5.5 3.5 8 3.5C8.5 1.5 12 1.500 12.500 3.500C15 3 15.500 6 13.500 6.500', 1.8));
}
