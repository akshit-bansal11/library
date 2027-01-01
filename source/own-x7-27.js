/* Office machines and a lamp, drawn on the project 24-grid. */
{
  const I = (name, keys, parts) => icon({ name, src: 'own', keys, parts });
  const join = (d, h) => typeof d === 'function' ? (s, b) => d(s, b) + h : d + h;
  const B = (d, holes = '') => ({ line: d, body: d, solid: join(d, holes) });
  const T = (d, w = 2.2) => ({ tone: 2, line: d, solid: d, width: w });
  const H = (holes, line) => [{ tone: 2, style: 'line', line }, { tone: 2, style: 'solid', tones: ['duotone'], solid: holes }];
  const R = (x, y, X, Y, r = 2) => s => box(x, y, X, Y, s ? 0 : r);
  const Q = (x, y, X, Y, r = 1) => ({ tone: 2, line: R(x, y, X, Y, r), body: R(x, y, X, Y, r), solid: R(x, y, X, Y, r) });
  {
    const body = s => s ? 'M2.5 8.5H21.5V18H18V13.5H6V18H2.5Z' : 'M4.5 8.5H19.5Q21.5 8.5 21.5 10.5V16Q21.5 18 19.5 18H18V13.5H6V18H4.5Q2.5 18 2.5 16V10.5Q2.5 8.5 4.5 8.5Z';
    I('printer', 'printer, print, paper, document, office, output, copy, machine', [
      B(body, C(18, 11.25, 1)),
      T('M7 8.5V2.75H17V8.5', 2),
      Q(7, 14.75, 17, 21.5, .75)
    ]);
  }
  {
    const base = R(2.25, 13, 21.75, 21, 2), lid = 'M3.5 11.25L19.5 3.5';
    I('scanner', 'scanner, scan, flatbed, document, copy, digitise, office, machine', [
      B(base, box(5, 16.25, 13, 17.75) + C(17.5, 17, 1.25)),
      ...H(box(5, 16.25, 13, 17.75) + C(17.5, 17, 1.25), 'M5.5 17H12.5M17 17H18'),
      T(lid, 2.6)
    ]);
  }
  {
    const body = R(7.5, 7, 21.75, 21, 2), set = R(2.25, 5, 7.5, 21, 2);
    const keys = [12.25, 15.25, 18.25].flatMap(x => [15, 18].map(y => box(x - .9, y - .9, x + .9, y + .9))).join('');
    const screen = box(11, 9.5, 18.5, 12);
    I('fax', 'fax, fax machine, telephone, send, document, office, transmit, retro', [
      B(body, screen + keys), Q(2.25, 5, 7.5, 21, 2),
      { tone: 2, style: 'line', fill: keys, line: screen },
      { tone: 2, style: 'solid', tones: ['duotone'], solid: screen + keys },
      T('M11 7V2.75H18V7', 1.8)
    ]);
  }
  {
    const head = R(3, 7, 21, 12.5, 1.5);
    I('shredder', 'shredder, paper shredder, destroy, document, confidential, privacy, office, machine', [
      B(head, box(7, 9, 17, 10.4)),
      T('M7 7V2.75H17V7', 2),
      T('M5.5 14.5V21.5M9.75 14.5V18.5M14.25 14.5V21.5M18.5 14.5V18.5', 2)
    ]);
  }
  {
    const body = R(2.25, 7.5, 21.75, 17.5, 2.5), lens = C(15.5, 12.5, 3), vents = box(5, 10.5, 9.5, 12) + box(5, 13.5, 9.5, 15);
    I('projector', 'projector, beamer, video, cinema, presentation, slides, screen, office', [
      B(body, lens + C(15.5, 12.5, 1.2) + vents),
      { tone: 2, style: 'line', line: lens + 'M5.5 11.25H9M5.5 14.25H9' },
      { tone: 2, style: 'solid', tones: ['duotone'], solid: lens + C(15.5, 12.5, 1.2) + vents },
      T('M6 17.5V20M18 17.5V20', 2.4)
    ]);
  }
  {
    const sheet = R(4, 5, 20, 16, .5);
    I('projector-screen', 'projector screen, projection, cinema, presentation, roll down, slides, meeting, display', [
      B(sheet),
      T('M2.25 3.5H21.75', 2.8),
      T('M12 16V19.5', 1.8),
      T(C(12, 20.75, 1.25), 1.5)
    ]);
  }
  {
    const shade = 'M12.5 4.5L18.5 2.5C21.5 5 22.5 8.5 21.5 11.5L12.5 4.5Z';
    const head = 'M11.5 5.75L16 2.25L22 10L17.5 13.5Z';
    I('desk-lamp', 'desk lamp, lamp, light, study, table lamp, reading, work, office', [
      B(head),
      T('M12.5 5.5L5 10.5L9.5 19.5', 2.2),
      Q(3, 19.5, 16, 22, 1),
      { tone: 2, line: 'M14.5 13.5L13.5 16M17.5 15.5L18 18', solid: 'M14.5 13.5L13.5 16M17.5 15.5L18 18', width: 1.8 }
    ]);
  }
  {
    const top = s => P([[12, 3], [22.25, 8.5], [12, 14], [1.75, 8.5]], s ? 0 : 1);
    const cap = 'M6 12.25V17C7.5 19 9.75 20 12 20C14.25 20 16.5 19 18 17V12.25L12 15.5Z';
    I('graduation-cap', 'graduation cap, mortarboard, degree, university, student, education, academic, school', [
      B(top),
      { tone: 2, line: cap, body: cap, solid: 'M6 13L12 16.25L18 13V17.25C16.5 19.5 14.25 20.75 12 20.75C9.75 20.75 7.5 19.5 6 17.25Z' },
      T('M21 9.5V16.5', 1.8)
    ]);
  }
  {
    const roll = s => P([[2.5, 7.5], [21.5, 7.5], [21.5, 16], [2.5, 16]], s ? 0 : 3.5);
    const ribbon = box(10.5, 7.5, 13.5, 16);
    I('diploma', 'diploma, scroll, degree, certificate, graduation, award, qualification, school', [
      B(roll, box(9.75, 7.5, 14.25, 16) + 'M5.5 10H6.75V13.5H5.5Z'),
      Q(10.75, 7.5, 13.25, 16, 0),
      T('M11.25 16L9.5 20.5M12.75 16L14.5 20.5', 2.2),
      { style: 'line', line: 'M6 10V13.5' }
    ]);
  }
}
