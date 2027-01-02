/* Icons redrawn after looking at the pictures: one set of measures, marks that stay open in bold and solid. */
{
  const n = v => +v.toFixed(3);
  const at = (g, s, b) => typeof g === 'function' ? g(s, b) : g;
  const join = (...g) => (s, b) => g.map(x => at(x, s, b)).join('');
  const add = (name, keys, ...parts) => icon({ name, src: 'own', keys, parts: parts.flat(Infinity).filter(Boolean) });
  const R = (x, y, X, Y, r = 3) => s => box(x, y, X, Y, s ? 0 : r);
  const Q = (pts, r = 1.5) => s => P(pts, s ? 0 : r);
  const Ln = (...p) => L(...p);
  /* A straight bar of width w from one point to another, round ends unless sharp. */
  const bar = (x, y, X, Y, w = 2) => s => {
    const len = Math.hypot(X - x, Y - y), ux = (X - x) / len, uy = (Y - y) / len, h = w / 2;
    const px = -uy * h, py = ux * h, k = h * 1.333;
    const a = [n(x + px), n(y + py)], b = [n(X + px), n(Y + py)], c = [n(X - px), n(Y - py)], d = [n(x - px), n(y - py)];
    if (s) return `M${n(a[0] - ux * h / 2)} ${n(a[1] - uy * h / 2)}L${n(b[0] + ux * h / 2)} ${n(b[1] + uy * h / 2)}L${n(c[0] + ux * h / 2)} ${n(c[1] + uy * h / 2)}L${n(d[0] - ux * h / 2)} ${n(d[1] - uy * h / 2)}Z`;
    return `M${a}L${b}C${n(b[0] + ux * k)} ${n(b[1] + uy * k)} ${n(c[0] + ux * k)} ${n(c[1] + uy * k)} ${c}L${d}C${n(d[0] - ux * k)} ${n(d[1] - uy * k)} ${n(a[0] - ux * k)} ${n(a[1] - uy * k)} ${a}Z`;
  };
  const D = (x, y, r) => (s, b) => C(x, y, b ? r + .35 : r);
  /* A closed shape: stroke, soft duo body, filled form. */
  const dots3 = (r, ...pts) => ({ fill: (s, b) => pts.map(([x, y]) => C(x, y, b ? r + .25 : r)).join('') });
  const lineDot = d => ({ style: 'line', fill: d, tone: 2 });
  const shape = (line, solid = line, tone = 1) => ({ line, body: line, solid, tone });
  const strong = (line, solid = line) => shape(line, solid, 2);
  /* An open stroke; in solid it grows into a bar. */
  const S = (d, tone = 2, width = 3) => ({ line: d, solid: d, width, tone });
  const dot = (d, tone = 2) => ({ fill: d, tone });
  const soft = d => ({ tones: ['duotone'], body: d });
  /* A panel with marks: the marks are cut out of the filled panel, and painted strong in duo. */
  const panel = (line, solid, marks, holes) => [
    shape(line, join(solid, holes)),
    marks && (marks.fill ? { style: 'line', fill: marks.fill, tone: 2 } : { line: marks, tone: 2 }),
    { style: 'solid', tone: 2, tones: ['duotone'], solid: holes }
  ];
  const frame = R(3.25, 3.25, 20.75, 20.75), full = R(2.25, 2.25, 21.75, 21.75, 4);
  const wide = R(2.75, 4.75, 21.25, 19.25), wideS = R(1.75, 3.75, 22.25, 20.25, 4);
  const card = (name, keys, marks, holes, line = frame, solid = full) => add(name, keys, panel(line, solid, marks, holes));

  /* Pages: every file has the same folded corner. */
  const leaf = Q([[4, 2, 3], [14, 2, 0], [20, 8, 0], [20, 22, 3], [4, 22, 3]], 3);
  const page = Q([[4.75, 2.75, 2.5], [13.5, 2.75, .5], [19.25, 8.5, .5], [19.25, 21.25, 2.5], [4.75, 21.25, 2.5]], 2.5);
  const file = (what, keys, marks, holes) => add('file-' + what, 'file, document, ' + keys, panel(page, leaf, marks, holes));
  file('archive', 'archive, zip, compressed, package',
    Ln([10.5, 7.5], [10.5, 9]) + Ln([13, 11.5], [13, 13]) + Ln([10.5, 15.5], [10.5, 17]),
    join(bar(10.5, 7.5, 10.5, 9), bar(13, 11.5, 13, 13), bar(10.5, 15.5, 10.5, 17)));
  file('audio', 'audio, sound, music, recording', Ln([8, 13.5], [8, 16.5]) + Ln([12, 11], [12, 18]) + Ln([16, 13.5], [16, 16.5]),
    join(bar(8, 13.5, 8, 16.5), bar(12, 11, 12, 18), bar(16, 13.5, 16, 16.5)));
  file('code', 'code, source, script, program', Ln([10, 12], [7.5, 15], [10, 18]) + Ln([14, 12], [16.5, 15], [14, 18]),
    join(Q([[9.2, 10.9], [11, 12.4], [8.8, 15], [11, 17.6], [9.2, 19.1], [5.8, 15]], .5), Q([[14.8, 10.9], [18.2, 15], [14.8, 19.1], [13, 17.6], [15.2, 15], [13, 12.4]], .5)));
  file('music', 'music, song, note, track', C(10, 16.5, 2) + Ln([12, 16.5], [12, 10.5], [15.5, 12]),
    join(C(10, 16.5, 2.75), 'M10.9 10H13.1L16.5 11.4L15.6 13.5L13.1 12.5V13.6L10.9 13.6Z'));
  file('pen', 'pen, edit, write, draft', Q([[8, 18], [8.75, 14.75], [13.75, 9.75], [16.25, 12.25], [11.25, 17.25]], .75),
    Q([[7, 19], [8, 14.25], [13.75, 8.5], [17.5, 12.25], [11.75, 18]], .75));
  file('spreadsheet', 'spreadsheet, table, sheet, excel', box(7.5, 11.5, 16.5, 18.5, 1) + Ln([7.5, 15], [16.5, 15]) + Ln([12, 11.5], [12, 18.5]),
    join(R(7, 11, 11.25, 14.25, .75), R(12.75, 11, 17, 14.25, .75), R(7, 15.75, 11.25, 19, .75), R(12.75, 15.75, 17, 19, .75)));
  file('type', 'type, font, text, typography', Ln([8, 12], [16, 12]) + Ln([12, 12], [12, 18]),
    'M7 10.75H17V13.25H13.25V19H10.75V13.25H7Z');

  /* Cards and screens. */
  card('contact', 'contact, card, person, profile, address, id',
    C(9, 9.75, 2) + 'M6.25 16.25Q9 11.75 11.75 16.25M14.5 10H17.25M14.5 14.5H17.25',
    join(C(9, 9.75, 2.5), 'M5.5 17Q6 13.25 9 13.25Q12 13.25 12.5 17Z', bar(14.5, 10, 17.25, 10), bar(14.5, 14.5, 17.25, 14.5)));
  card('message-square', 'message, chat, note, text, comment, square', 'M8 9.5H16M8 14.5H13',
    join(bar(8, 9.5, 16, 9.5, 2.25), bar(8, 14.5, 13, 14.5, 2.25)));
  card('close-square', 'close, cancel, remove, delete, square, cross', 'M8.5 8.5L15.5 15.5M15.5 8.5L8.5 15.5',
    Q([[7, 8.9], [8.9, 7], [12, 10.1], [15.1, 7], [17, 8.9], [13.9, 12], [17, 15.1], [15.1, 17], [12, 13.9], [8.9, 17], [7, 15.1], [10.1, 12]], .4));
  add('close-circle', 'close, cancel, remove, error, circle, cross',
    panel(C(12, 12, 9.25), C(12, 12, 10.25), 'M8.75 8.75L15.25 15.25M15.25 8.75L8.75 15.25',
      Q([[7.25, 9.15], [9.15, 7.25], [12, 10.1], [14.85, 7.25], [16.75, 9.15], [13.9, 12], [16.75, 14.85], [14.85, 16.75], [12, 13.9], [9.15, 16.75], [7.25, 14.85], [10.1, 12]], .4)));
  card('bottom-sheet', 'bottom sheet, drawer, panel, mobile, layout, overlay', 'M3.25 12.75H20.75M9 16.75H15',
    join(R(4.5, 11.75, 19.5, 13.75, .5), bar(9, 17.25, 15, 17.25, 2)));
  card('menu-fullscreen', 'menu, fullscreen, navigation, overlay, list, page', 'M8 8H16M8 12H16M8 16H16',
    join(bar(8, 7.75, 16, 7.75), bar(8, 12, 16, 12), bar(8, 16.25, 16, 16.25)));
  add('menu-dropdown', 'menu, dropdown, navigation, select, open, list',
    panel(R(3.25, 2.75, 20.75, 8), R(2.25, 1.75, 21.75, 9, 2.5), 'M7 5.4H13', bar(7, 5.4, 13, 5.4)),
    panel(R(5, 12, 19, 21.25, 2), R(4, 11, 20, 22.25, 3), 'M9 16.6H15', bar(9, 16.6, 15, 16.6, 2.25)));
  add('dropdown', 'dropdown, select, menu, choose, options, open',
    panel(R(2.75, 2.75, 21.25, 11.25), R(1.75, 1.75, 22.25, 12.25, 3), 'M14.25 6L16.25 8L18.25 6', Q([[13.1, 6], [14.5, 4.6], [16.25, 6.4], [18, 4.6], [19.4, 6], [16.25, 9.4]], .4)),
    S('M4 15.5H20', 1), S('M4 20.5H14', 1));
  add('menu-pill', 'menu, pill, navigation, toggle, capsule, bar',
    panel(R(2.75, 6.25, 21.25, 17.75, 5.75), R(1.75, 5.25, 22.25, 18.75, 6.75), dots3(1.4, [7.5, 12], [12, 12], [16.5, 12]),
      join(C(7.5, 12, 1.6), C(12, 12, 1.6), C(16.5, 12, 1.6))));
  card('toast', 'toast, notification, snackbar, message, alert, popup', 'M7 10.75V13.25M11.5 12H17.5',
    join(bar(7, 10.75, 7, 13.25, 2.5), bar(11.5, 12, 17.5, 12)), R(2.75, 6.25, 21.25, 17.75), R(1.75, 5.25, 22.25, 18.75, 4));
  card('search-field', 'search, field, input, find, box, query', C(9.5, 11.25, 2.5) + 'M11.25 13L13.75 15.5M15.75 12H18',
    join(C(9.5, 11.25, 3.25), C(9.5, 11.25, 1.25), bar(12.35, 14.1, 13.85, 15.6, 1.75), bar(15.75, 12, 18, 12)), R(2.75, 6.25, 21.25, 17.75), R(1.75, 5.25, 22.25, 18.75, 4));
  card('passcode', 'passcode, password, pin, security, code, dots', dots3(1.4, [7, 12], [12, 12], [17, 12]),
    join(C(7, 12, 1.75), C(12, 12, 1.75), C(17, 12, 1.75)), R(2.75, 6.25, 21.25, 17.75), R(1.75, 5.25, 22.25, 18.75, 4));
  card('slide-to-unlock', 'slide, unlock, swipe, gesture, lock, handle', C(8.5, 12, 1.75) + 'M13.5 9L16.5 12L13.5 15',
    join(C(8.5, 12, 3), Q([[12.6, 9.4], [14.4, 7.6], [18.8, 12], [14.4, 16.4], [12.6, 14.6], [15.2, 12]], .4)),
    R(2.75, 5.25, 21.25, 18.75, 6.75), R(1.75, 4.25, 22.25, 19.75, 7.75));

  /* Speech bubbles. */
  const bubble = Q([[2.75, 3.75, 3], [21.25, 3.75, 3], [21.25, 17, 3], [11.5, 17, 1], [6.5, 20.5, .5], [6.5, 17, 1], [2.75, 17, 3]], 3);
  const bubbleS = Q([[1.75, 2.75, 4], [22.25, 2.75, 4], [22.25, 18, 4], [11.9, 18, 1], [5.5, 22, .5], [5.5, 18, 1], [1.75, 18, 4]], 4);
  const talk = (name, keys, marks, holes) => card(name, keys, marks, holes, bubble, bubbleS);
  talk('message', 'message, chat, note, speech, reply, text, conversation, inbox', 'M7 8.25H17M7 12.75H13',
    join(bar(7, 8.25, 17, 8.25, 2.25), bar(7, 12.75, 13, 12.75, 2.25)));
  talk('typing', 'typing, chat, writing, reply, dots, indicator', dots3(1.4, [7.5, 10.4], [12, 10.4], [16.5, 10.4]),
    join(C(7.5, 10.4, 1.7), C(12, 10.4, 1.7), C(16.5, 10.4, 1.7)));
  talk('voice-message', 'voice, message, audio, recording, chat, speech', 'M7.5 9V12M12 7.5V13.5M16.5 9V12',
    join(bar(7.5, 9, 7.5, 12), bar(12, 7.5, 12, 13.5), bar(16.5, 9, 16.5, 12)));
  add('thinking', 'thinking, thought, loading, ai, bubble, idea',
    panel(R(2.75, 3.75, 21.25, 15.25, 5.75), R(1.75, 2.75, 22.25, 16.25, 6.75), dots3(1.4, [7.5, 9.5], [12, 9.5], [16.5, 9.5]),
      join(C(7.5, 9.5, 1.7), C(12, 9.5, 1.7), C(16.5, 9.5, 1.7))),
    dot(D(6, 20.25, 1.75), 1));

  /* Eyes and faces. */
  const almond = 'M2.5 12Q6.75 5 12 5T21.5 12Q17.25 19 12 19T2.5 12Z';
  const almondS = 'M1.25 12Q5.75 3.75 12 3.75T22.75 12Q18.25 20.25 12 20.25T1.25 12Z';
  add('eye', 'eye, view, show, visible, see, preview, watch',
    panel(almond, almondS, null, C(12, 12, 4.25)), strong(C(12, 12, 2.75), C(12, 12, 2.25)));
  const corner = (d = 5) => `M3 ${3 + d}V5Q3 3 5 3H${3 + d}M${21 - d} 3H19Q21 3 21 5V${3 + d}M21 ${21 - d}V19Q21 21 19 21H${21 - d}M${3 + d} 21H5Q3 21 3 19V${21 - d}`;
  add('face-scan', 'face, scan, id, recognition, biometric, unlock',
    S(corner(), 1, 2.5),
    panel(C(12, 12, 5.5), C(12, 12, 6.5), 'M9.75 13.75Q12 15.75 14.25 13.75',
      join(C(9.75, 10.5, 1.25), C(14.25, 10.5, 1.25), 'M8.75 13.25Q12 14.5 15.25 13.25Q14.5 16.5 12 16.5T8.75 13.25Z')), lineDot(dots3(1.1, [9.75, 10.5], [14.25, 10.5]).fill));
  add('smile', 'smile, happy, face, emoji, mood, feedback',
    panel(C(12, 12, 9.25), C(12, 12, 10.25), 'M8 14Q12 18.5 16 14',
      join(C(9, 9.5, 1.6), C(15, 9.5, 1.6), 'M6.75 13.25Q12 15.25 17.25 13.25Q16 18.25 12 18.25T6.75 13.25Z')), lineDot(dots3(1.4, [9, 9.5], [15, 9.5]).fill));


  const bunny = 'M9.5 11Q5.75 3 8.25 2.25T12 10.5Q13.25 1.5 15.75 2.25T14.5 11Q19.25 12.5 19.25 16.25Q19.25 21.25 12 21.25T4.75 16.25Q4.75 12.5 9.5 11Z';
  add('rabbit', 'rabbit, animal, bunny, ears, nature, face, wildlife, hare',
    panel(bunny, 'M9 10.5Q4.5 2.5 8 1.25T12 8.5Q13 .75 16 1.25T15 10.5Q20.25 12 20.25 16.25Q20.25 22.25 12 22.25T3.75 16.25Q3.75 12 9 10.5Z',
      dots3(1.1, [9, 15.5], [15, 15.5], [12, 18.5]), join(C(9, 15.5, 1.4), C(15, 15.5, 1.4), C(12, 18.75, 1.25))));

  /* A whole drawing in normal, two halves in duo. */
  const halves = (line, solid, one, two) => [
    { line, body: line, tone: 2 }, { style: 'solid', tone: 2, tones: ['normal'], solid },
    { style: 'solid', tones: ['duotone'], solid: one }, { style: 'solid', tone: 2, tones: ['duotone'], solid: two }
  ];
  /* One hand for every gesture: index finger up, three folded fingers, thumb. cx is the finger's middle. */
  const hand = (cx, oy, k) => s => {
    const x = v => n(cx + (v - 5.5) * k), y = v => n(oy + v * k);
    const tip = s ? `V${y(1)}H${x(7)}` : `V${y(2.5)}Q${x(4)} ${y(1)} ${x(5.5)} ${y(1)}Q${x(7)} ${y(1)} ${x(7)} ${y(2.5)}`;
    return `M${x(4)} ${y(11)}${tip}V${y(8)}Q${x(9.75)} ${y(6.75)} ${x(9.75)} ${y(9)}Q${x(12.25)} ${y(7.75)} ${x(12.25)} ${y(10)}Q${x(14.5)} ${y(9)} ${x(14.5)} ${y(11.5)}V${y(13)}Q${x(14.5)} ${y(18)} ${x(10.5)} ${y(18)}H${x(8)}Q${x(6)} ${y(18)} ${x(5)} ${y(16.5)}L${x(2)} ${y(12.5)}Q${x(.5)} ${y(10.25)} ${x(2.25)} ${y(10.25)}Q${x(3)} ${y(10.25)} ${x(4)} ${y(11)}Z`;
  };
  const palm = (d, tone = 2) => [{ line: d, body: d, solid: d, tone }, { style: 'solid', solid: d, width: 1.25, tone }];
  add('tap', 'tap, touch, press, finger, gesture, click',
    S('M7.25 10.5A5.25 5.25 0 1 1 16.75 10.5', 1, 2.25), palm(hand(12, 7, .8)));
  add('double-tap', 'double tap, touch, gesture, finger, click, twice',
    S('M9 9.75A3.25 3.25 0 1 1 15 9.75', 1, 2), S('M5.75 11.75A6.75 6.75 0 1 1 18.25 11.75', 1, 2), palm(hand(12, 7.75, .75)));
  add('drag', 'drag, hand, move, pull, gesture, pointer',
    S('M5.25 3.75L2.75 6.25L5.25 8.75M16.75 3.75L19.25 6.25L16.75 8.75', 1, 2.25), palm(hand(11, 2.5, 1)));
  add('swipe', 'swipe, gesture, touch, finger, slide, scroll',
    S('M4 5H20M6.5 2.5L4 5L6.5 7.5M17.5 2.5L20 5L17.5 7.5', 2, 2), palm(hand(12, 8.75, .72), 1));
  add('long-press', 'long press, hold, touch, gesture, finger, context',
    strong(C(12, 12, 3.5), C(12, 12, 4.25)),
    shape(C(12, 12, 9.25), C(12, 12, 10.5) + C(12, 12, 7.5)));

  /* Trends and charts. */
  /* Two halves, so that solid duo differs: the start soft, the arrow end strong. */
  /* Two halves, so that solid duo differs: the start soft, the arrow end strong. */
  /* Two halves, so that solid duo differs: the start soft, the arrow end strong. */
  const trend = (name, keys, start, end) => add(name, keys, soft(Q([[3, 3], [21, 3], [21, 21], [3, 21]], 3)), S(start, 1, 2.75), S(end, 2, 2.75));
  trend('trend-up', 'trend, up, growth, increase, chart, rise', 'M3 17L9 11L12 14', 'M12 14L13 15L20.5 7.5M15 6.5H21V12.5');
  trend('trend-down', 'trend, down, decline, decrease, chart, fall', 'M3 7L9 13L12 10', 'M12 10L13 9L20.5 16.5M15 17.5H21V11.5');
  add('sparkline', 'sparkline, chart, data, line graph, metrics, trend',
    S('M3 16L7.5 10L11.5 14L16 6.5L19.5 12', 2, 2.75), S('M3 20.5H21', 2, 2.5));
  add('usage', 'usage, meter, quota, limit, gauge, consumption',
    shape('M3 17.5A9 9 0 0 1 21 17.5Z', 'M2 18.5A10 10 0 0 1 22 18.5Z' + 'M4.75 16H19.25A7.25 7.25 0 0 0 4.75 16Z'),
    S('M12 16L16 11', 2, 2.5), dot(D(12, 16, 1.75)));
  add('progress-ring', 'progress, ring, loading, percent, circle, status',
    soft(C(12, 12, 9)), { style: 'line', line: 'M12 3A9 9 0 1 1 3 12', tone: 2 }, { style: 'solid', solid: C(12, 12, 10.25) + C(12, 12, 7.75), tone: 1, tones: ['duotone'] },
    { style: 'solid', tone: 2, solid: 'M12 1.5A10.5 10.5 0 1 1 1.5 12H6.5A5.5 5.5 0 1 0 12 6.5Z' });

  /* Dots. */
  const dots = (name, keys, pts, r, strongAt) => add(name, keys, soft((s, b) => strongAt.map(i => C(pts[i][0], pts[i][1], r + 1.5)).join('')),
    pts.flatMap((p, i) => [['line', (s, b) => b ? r + .3 : r], ['solid', () => r + .9]].map(([style, rr]) => ({ style, tone: strongAt.includes(i) ? 2 : 1,
      [style === 'line' ? 'fill' : 'solid']: (s, b) => s ? box(p[0] - rr(s, b), p[1] - rr(s, b), p[0] + rr(s, b), p[1] + rr(s, b)) : C(p[0], p[1], rr(s, b)) }))));
  const grid = (xs, ys) => ys.flatMap(y => xs.map(x => [x, y]));
  dots('dots-four', 'dots, four, grid, menu, apps, more', grid([7, 17], [7, 17]), 2.75, [0, 3]);
  dots('dots-nine', 'dots, nine, grid, menu, apps, launcher', grid([5, 12, 19], [5, 12, 19]), 2.1, [0, 4, 8]);
  dots('grip', 'grip, drag, handle, dots, control, reorder', grid([8.5, 15.5], [5, 12, 19]), 2, [1, 3, 5]);
  dots('halftone', 'halftone, dots, print, pattern, screen, texture', grid([5, 12, 19], [5, 12, 19]).filter((p, i) => i % 2 === 0), 2.75, [2]);
  add('pagination', 'pagination, pages, dots, carousel, steps, slides',
    soft(R(1.5, 8, 22.5, 16, 4)), S('M4.25 12H8.5', 2, 3.25), dot(D(14.25, 12, 1.6), 1), dot(D(19.75, 12, 1.6), 1));

  /* Layers and stacks. */
  const rhomb = Q([[12, 2.75], [20.25, 7.5], [12, 12.25], [3.75, 7.5]], 1);
  add('layers', 'layers, stack, levels, sheets, depth, overlay',
    strong(rhomb, Q([[12, 1.75], [23.75, 7.5], [12, 13.25], [2.25, 7.5]], 1)),
    S('M4 12.25L12 17L20 12.25', 1, 2.5), S('M4 17L12 21.75L20 17', 1, 2.5));

  /* Controls. */
  add('dashboard', 'dashboard, panels, overview, widgets, home, layout',
    shape(R(3.25, 3.25, 10, 12.5, 2), R(2.25, 2.25, 11, 13.5, 2.5)), shape(R(14, 3.25, 20.75, 7.5, 1.5), R(13, 2.25, 21.75, 8.5, 2), 2),
    shape(R(14, 11.5, 20.75, 20.75, 2), R(13, 10.5, 21.75, 21.75, 2.5)), shape(R(3.25, 16.5, 10, 20.75, 1.5), R(2.25, 15.5, 11, 21.75, 2), 2));
  add('resize', 'resize, size, scale, drag, corner, adjust',
    shape(R(3.25, 10.75, 13.25, 20.75, 2), R(2.25, 9.75, 14.25, 21.75, 3)),
    S('M12 12L20 4M13.5 3.5H20.5V10.5', 2, 2.75), S('M3.5 6V3.5H6M3.5 3.5H8', 1, 2.5));
  add('stepper', 'stepper, quantity, number, plus, minus, counter',
    panel(R(2.75, 6.25, 21.25, 17.75), R(1.75, 5.25, 22.25, 18.75, 4), 'M6 12H9.5M14.5 12H18.5M16.5 10V14',
      join(bar(5.5, 12, 9.5, 12), 'M15.5 9H17.5V11H19.5V13H17.5V15H15.5V13H13.5V11H15.5Z')));
  add('tabs', 'tabs, navigation, sections, browser, panels, switch',
    strong(Q([[3.25, 4], [10.75, 4], [10.75, 9.5], [3.25, 9.5]], 1.5), Q([[2.25, 3], [11.75, 3], [11.75, 9.5], [2.25, 9.5]], 2)),
    shape(Q([[3.25, 9.5, 0], [20.75, 9.5], [20.75, 20], [3.25, 20]], 3), Q([[2.25, 10.75, 0], [21.75, 10.75], [21.75, 21], [2.25, 21]], 3)),
    S('M15.5 5H20', 1, 2.5));
  add('accordion', 'accordion, collapse, expand, sections, faq, list',
    panel(R(3.25, 3.25, 20.75, 11), R(2.25, 2.25, 21.75, 12, 3), 'M7 7.1H14', bar(7, 7.1, 14, 7.1, 2.25)),
    S('M3.5 16H20.5', 1, 2.5), S('M3.5 20.75H20.5', 1, 2.5));
  add('skeleton', 'skeleton, loading, placeholder, content, shimmer, wait',
    dot(D(6, 6.5, 3)), S('M12.5 4.75H20.5M12.5 9H17', 2, 2.5), S('M3.5 14.5H20.5M3.5 19.5H15', 2, 2.75));
  add('keypad', 'keypad, numbers, dial, phone, buttons, pin',
    grid([5, 12, 19], [4, 9.5, 15]).map(([x, y]) => dot(D(x, y, 1.9), 1)), dot(D(12, 20.5, 1.9)),
    soft(C(12, 20.5, 3.4)));

  /* Gauges of time and measure. */
  card('ruler', 'ruler, measure, length, size, scale, straightedge', 'M7.5 7.5V11M12 7.5V12.5M16.5 7.5V11',
    join(bar(7.5, 8.5, 7.5, 11), bar(12, 8.5, 12, 13), bar(16.5, 8.5, 16.5, 11)),
    R(2.75, 6.25, 21.25, 17.75, 2), R(1.75, 5.25, 22.25, 18.75, 3));
  card('odometer', 'odometer, counter, digits, mileage, numbers, meter', 'M7.5 9.5V14.5M12 9.5V14.5M16.5 9.5V14.5',
    join(bar(7, 9.5, 7, 14.5), bar(12, 9.5, 12, 14.5), bar(17, 9.5, 17, 14.5)),
    R(2.75, 5.75, 21.25, 18.25), R(1.75, 4.75, 22.25, 19.25, 4));

  /* Objects. */
  add('battery', 'battery, charge, power, energy, level, cell',
    panel(R(2.75, 6.25, 18.75, 17.75), R(1.75, 5.25, 19.75, 18.75, 4), 'M7 10V14M11.5 10V14', join(bar(7, 10, 7, 14, 2.5), bar(11.75, 10, 11.75, 14, 2.5))),
    S('M22 10.5V13.5', 2, 2));
  add('battery-charging', 'battery, charging, charge, power, energy, plug',
    panel(R(2.75, 6.25, 18.75, 17.75), R(1.75, 5.25, 19.75, 18.75, 4), null, Q([[12.5, 7], [6.5, 13], [10, 13], [9, 17], [15, 11], [11.5, 11]], 0)),
    { style: 'line', fill: Q([[12.75, 7.75], [7.5, 13], [10.5, 13], [9, 16.25], [14, 11], [11, 11]], 0), tone: 2 },
    S('M22 10.5V13.5', 2, 2));
  add('before-after', 'before, after, compare, split, slider, difference',
    shape('M9.5 4.75H4.75Q2.75 4.75 2.75 6.75V17.25Q2.75 19.25 4.75 19.25H9.5Z', 'M10 3.75H4.75Q1.75 3.75 1.75 6.75V17.25Q1.75 20.25 4.75 20.25H10Z', 2),
    shape('M14.5 4.75H19.25Q21.25 4.75 21.25 6.75V17.25Q21.25 19.25 19.25 19.25H14.5Z', 'M14 3.75H19.25Q22.25 3.75 22.25 6.75V17.25Q22.25 20.25 19.25 20.25H14Z'),
    S('M12 2V22', 2, 2));
  add('blinds', 'blinds, window, shade, curtain, shutter, home',
    S('M3 3.5H21', 2, 3), S('M4.5 8.5H19.5M4.5 13H19.5M4.5 17.5H19.5', 1, 2.5), dot(D(12, 21.25, 1.5)), soft(R(4.5, 3.5, 19.5, 17.5, 0)));
  card('blueprint', 'blueprint, plan, drawing, architecture, design, layout', 'M8 16.5V8H16.5V13H12',
    'M6.75 6.75H17.75V14.25H12V11.75H15.25V9.25H9.25V17.5H6.75Z');
  add('contour-map', 'contour, map, terrain, elevation, topography, height',
    shape('M12 2.75C18 2.5 21.75 7 21 12.5S16 21.75 10.5 21S2.25 16 3 10.5S7 3 12 2.75Z', 'M12 1.75C19 1.5 22.75 7 22 12.5S16.5 22.75 10.5 22S1.25 16 2 10.5S6.5 2 12 1.75Z' + 'M12 5.25C8 5.5 5 8 4.75 11S7 18.5 11 19S18.5 16.5 19 12.5S17 5 12 5.25Z'),
    strong(C(11.5, 12, 3.5), C(11.5, 12, 4.25)));
  add('crop', 'crop, trim, cut, frame, image, edit',
    S('M6.5 2.5V17.5H21.5', 2, 2.75), S('M2.5 6.5H17.5V21.5', 1, 2.75), soft(box(6.5, 6.5, 17.5, 17.5)));
  add('cuboid', 'cuboid, cube, box, shape, solid, 3d',
    shape(Q([[4, 8.5], [15.5, 8.5], [15.5, 20], [4, 20]], 1.5), Q([[3.25, 8], [16, 8], [16, 21], [3.25, 21]], 1.5)),
    strong(Q([[4, 8.5, 0], [8.5, 4], [20, 4], [15.5, 8.5, 0]], 1), Q([[2.75, 7], [8, 3], [20.25, 3], [16.25, 7]], .5)),
    strong(Q([[15.5, 8.5, 0], [20, 4], [20, 15.5], [15.5, 20, 0]], 1), Q([[17, 8], [21, 4], [21, 16], [17, 20]], .5)));
  add('pyramid', 'pyramid, triangle, shape, solid, 3d, geometry',
    shape(Q([[12, 5], [13.5, 20.5], [3.25, 16.5]], 1), Q([[11.5, 4], [13, 21.5], [2, 17]], 1)),
    strong(Q([[12, 5], [20.75, 16.5], [13.5, 20.5]], 1), Q([[13, 4.75], [22, 17], [14.25, 21.5]], 1)));
  card('hard-drive', 'hard drive, disk, storage, data, hdd, save', C(12, 10, 3.75) + 'M7.5 17.5H16.5',
    join(C(12, 10, 4.5), C(12, 10, 1.75), bar(8, 17.5, 16, 17.5)),
    R(4.25, 2.75, 19.75, 21.25), R(3.25, 1.75, 20.75, 22.25, 4));
  add('heart-pulse', 'heart, pulse, health, heartbeat, medical, vital',
    panel('M12 20.75C6 16.5 2.75 13 2.75 8.75C2.75 3 9.5 2 12 6.5C14.5 2 21.25 3 21.25 8.75C21.25 13 18 16.5 12 20.75Z',
      'M12 22C5 17.25 1.75 13.5 1.75 8.75C1.75 2 9.5 1 12 5C14.5 1 22.25 2 22.25 8.75C22.25 13.5 19 17.25 12 22Z',
      'M7 11.5H9.5L11 8.5L13.5 14.5L15 11.5H17',
      Q([[5.5, 10.5], [8.9, 10.5], [11.1, 6.25], [13.6, 12.25], [14.4, 10.5], [18.5, 10.5], [18.5, 12.5], [15.6, 12.5], [13.4, 17], [10.9, 11], [10.1, 12.5], [5.5, 12.5]], .3)));
  add('feather', 'feather, quill, write, light, pen, bird',
    panel('M20.5 3.5Q11 2.5 7.5 9Q5.5 13 6.5 17.5Q11 18.5 15 16Q21.5 12 20.5 3.5Z', 'M21.5 2.5Q10.5 1 6.5 8.5Q4.25 13 5.5 18.5Q11 20 15.5 17Q22.75 12.5 21.5 2.5Z',
      'M6.5 17.5L15 9', bar(8.5, 15.5, 16, 8, 2)),
    S('M3.5 20.5L6 18', 2, 2.5));
  const tri = (x, y, X, Y) => `M${x} ${y}L${X} ${Y}`;
  add('newtons-cradle', 'newtons cradle, pendulum, physics, balls, motion, desk',
    S('M3 4H21', 2, 2.5), S('M8.5 4V15M13 4V15' + tri(17.5, 4, 20, 14), 1, 2), S(tri(6.5, 4, 4, 14), 1, 2),
    dot(D(3.75, 16, 2.25)), dot(D(8.75, 17.5, 2.25), 1), dot(D(13.5, 17.5, 2.25), 1), dot(D(20.25, 16, 2.25)), soft(box(3, 4, 21, 12)));
  add('palette', 'palette, colour, paint, art, design, theme',
    panel('M12 2.75C6.75 2.75 2.75 7 2.75 12S6.75 21.25 12 21.25C14 21.25 14.25 20 13.75 18.5C13.25 17 14 15.5 16 15.5H18C20 15.5 21.25 14.25 21.25 12C21.25 7 17 2.75 12 2.75Z',
      'M12 1.75C6 1.75 1.75 6.5 1.75 12S6 22.25 12 22.25C15 22.25 15.5 20.25 14.75 18.25C14.25 17 14.75 16.5 16 16.5H18C21 16.5 22.25 14.75 22.25 12C22.25 6.5 17.75 1.75 12 1.75Z',
      dots3(1.25, [7, 11.5], [11, 7], [16, 8.5], [8.5, 16.5]), join(C(7, 11.5, 1.6), C(11, 7, 1.6), C(16, 8.5, 1.6), C(8.5, 16.5, 1.6))));
  add('pin', 'pin, marker, place, location, map, drop',
    panel('M12 21.25Q4.75 14.5 4.75 9.75A7.25 7 0 0 1 19.25 9.75Q19.25 14.5 12 21.25Z', 'M12 22.75Q3.75 15 3.75 9.75A8.25 8 0 0 1 20.25 9.75Q20.25 15 12 22.75Z', null, C(12, 9.75, 3.5)),
    strong(C(12, 9.75, 2.5), C(12, 9.75, 1.75)));
  add('presenter', 'presenter, speaker, presentation, talk, screen, teach',
    panel(R(9.5, 3.25, 21.25, 13, 2), R(8.5, 2.25, 22.25, 14, 3), 'M13 8H18', bar(13, 8, 18, 8, 2)),
    S('M15.5 14V20.5', 1, 2.5), dot(D(5, 9.5, 2.5)), S('M5 14.5V21', 2, 4));
  add('push-panel', 'push, panel, drawer, slide, sidebar, layout',
    panel(R(2.75, 3.25, 10.25, 20.75, 2), R(1.75, 2.25, 11.25, 21.75, 3), 'M6.5 8V9.5', bar(6.5, 8, 6.5, 10)),
    S('M13.5 12H20.5M17 8L21 12L17 16', 2, 2.75));
  add('radial-menu', 'radial, menu, circle, wheel, actions, pie',
    strong(C(12, 16.5, 4.5), C(12, 16.5, 5)),
    [[3.5, 16.5], [5.9, 9], [12, 5], [18.1, 9], [20.5, 16.5]].map(([x, y], i) => dot(D(x, y, 2.25), i === 2 ? 2 : 1)),
    soft(C(12, 5, 3.75)));
  add('scissors', 'scissors, cut, trim, clip, snip, edit',
    shape(C(6, 6.5, 3), C(6, 6.5, 4.25) + C(6, 6.5, 1.75)), shape(C(6, 17.5, 3), C(6, 17.5, 4.25) + C(6, 17.5, 1.75)),
    S('M9 8.5L20.5 18M9 15.5L20.5 6', 2, 2.5));
  card('scroll-text', 'scroll, text, document, script, manuscript, terms', 'M8.5 9H15.5M8.5 13.5H13',
    join(bar(9, 9, 15.5, 9), bar(9, 13.5, 13.5, 13.5)),
    'M5 3.25H18.25Q20.75 3.25 20.75 6V8H18V17.5Q18 20.75 15 20.75H5.5Q3.25 20.75 3.25 18V16H6V6.5Q6 3.25 9 3.25Z',
    'M5 2.25H18.25Q21.75 2.25 21.75 6V9H19V17.5Q19 21.75 15 21.75H5.5Q2.25 21.75 2.25 18V15H5V6.5Q5 2.25 9 2.25Z');
  add('swatches', 'swatches, colours, samples, palette, fan, theme',
    strong(R(3.25, 3.25, 9.5, 20.75, 2), R(2.25, 2.25, 10.5, 21.75, 3)),
    shape('M9.5 8.5L14.5 4L18.75 8.75L9.5 17Z', 'M11 7L14.5 3L20 8.75L11 17Z'),
    shape('M11.5 15H20.75V20.75H9.5Z', 'M12.75 14H21.75V21.75H10Z'), dot(D(6.4, 17, 1.4), 1));
  add('ticket', 'ticket, pass, coupon, admission, event, voucher',
    panel('M2.75 6Q2.75 5 3.75 5H20.25Q21.25 5 21.25 6V9A3 3 0 0 0 21.25 15V18Q21.25 19 20.25 19H3.75Q2.75 19 2.75 18V15A3 3 0 0 0 2.75 9Z',
      'M1.75 6Q1.75 4 3.75 4H20.25Q22.25 4 22.25 6V10A2 2 0 0 0 22.25 14V18Q22.25 20 20.25 20H3.75Q1.75 20 1.75 18V14A2 2 0 0 0 1.75 10Z',
      'M14.5 8.5V10M14.5 14V15.5', join(bar(14.5, 7.5, 14.5, 10), bar(14.5, 14, 14.5, 16.5))));
  add('turtle', 'turtle, tortoise, slow, animal, shell, speed',
    shape('M3 16Q3 6 10 6T17 16Z', 'M2 17Q2 5 10 5T18 17Z'), strong(C(19.5, 11.5, 2), C(19.75, 11.5, 2.75)),
    S('M6 16V19.5M14 16V19.5', 2, 2.75));
  add('wifi', 'wifi, wireless, internet, network, signal, connection',
    soft('M12 20L2 8.5Q12 .5 22 8.5Z'),
    S('M2.5 9Q12 .5 21.5 9', 1, 2.75), S('M6.5 13.75Q12 8.75 17.5 13.75', 2, 2.75), dot(D(12, 19, 2)));
  /* Things drawn like the real ones. */
  const holed = (line, solid, hole, mark = hole) => [shape(line, join(solid, hole)), lineDot(mark), { style: 'solid', tone: 2, tones: ['duotone'], solid: hole }];
  card('book', 'book, read, library, manual, novel, cover, study, literature', 'M4.5 18.5Q4.5 17 6.5 17H19.5M9.5 7.5H14.5',
    join(bar(7.5, 17.75, 17.5, 17.75, 1.5), bar(9.5, 8, 14.5, 8, 2.5)), R(4.5, 2.75, 19.5, 21.25, 2.5), R(3.5, 1.75, 20.5, 22.25, 3.5));
  const bigA = S('M2.5 19L7 5L11.5 19M4.25 14.25H9.75', 1, 2.75);
  add('case-sensitive', 'case sensitive, match, capital, small, letters, search', soft('M7 5L11.5 19H2.5Z'), bigA, S(C(17.5, 15.5, 3.5) + 'M21 11.5V19', 2, 2.75));
  add('case-upper', 'uppercase, capitals, caps, letters, text, transform', soft('M7 5L11.5 19H2.5Z'), bigA,
    S('M14.5 5H17.25A3.5 3.5 0 0 1 17.25 12H14.5M14.5 12H18A3.5 3.5 0 0 1 18 19H14.5V5', 2, 2.75));
  const needle = Q([[16.75, 7.25], [13.75, 13.75], [7.25, 16.75], [10.25, 10.25]], .5);
  const north = 'M16.75 7.25L13.75 13.75L10.25 10.25Z';
  add('compass', 'compass, direction, north, bearing, explore, navigation, needle, heading',
    shape(C(12, 12, 9.25), join(C(12, 12, 10.25), needle)), { line: needle, tone: 2 }, lineDot(north), { style: 'solid', tone: 2, tones: ['duotone'], solid: north });
  card('corners', 'corners, radius, rounded, border, shape, style', 'M8 16V13Q8 8 13 8H16', 'M7 17V13Q7 7 13 7H17V9.5H13Q9.5 9.5 9.5 13V17Z',
    'M3.25 20.75V12.25Q3.25 3.25 12.25 3.25H20.75V20.75Z', 'M2.25 21.75V12.25Q2.25 2.25 12.25 2.25H21.75V21.75Z');
  card('crosshair', 'crosshair, target, aim, focus, precision, locate', 'M12 2.75V8M12 16V21.25M2.75 12H8M16 12H21.25',
    join(bar(12, 4, 12, 8), bar(12, 16, 12, 20), bar(4, 12, 8, 12), bar(16, 12, 20, 12), C(12, 12, 1.75)), C(12, 12, 9.25), C(12, 12, 10.25));
  ICONS.at(-1).parts.push(lineDot(dots3(1.5, [12, 12]).fill));
  const hills = 'M6.5 15L10 10.25L12 12.5L14 10.25L17.5 15Z';
  add('gallery-vertical', 'gallery, vertical, carousel, slides, stack, images', S('M6.5 3H17.5', 1, 2.5),
    holed(R(3.25, 7.25, 20.75, 16.75, 2), R(2.25, 6.25, 21.75, 17.75, 3), hills, 'M8 14L10.25 11L12 13L13.75 11L16 14Z'), S('M6.5 21H17.5', 1, 2.5));
  add('sticky-note', 'sticky note, memo, post, reminder, paper, note',
    panel(Q([[3.25, 3.25], [20.75, 3.25], [20.75, 14, 0], [14, 20.75, 0], [3.25, 20.75]], 2.5),
      Q([[2.25, 2.25], [21.75, 2.25], [21.75, 12.75, 0], [12.75, 12.75, 0], [12.75, 21.75, 0], [2.25, 21.75]], 3), 'M7.5 8.5H16.5M7.5 12.5H11',
      join(bar(7.5, 8.25, 16.5, 8.25), bar(7.5, 12.5, 11, 12.5))),
    strong('M19.5 14H14V19.5Z', 'M21 14H14V21Z'));
  card('progress-bar', 'progress, bar, loading, percent, status, download', 'M6.5 12H12', bar(6.5, 12, 12.5, 12, 3),
    R(2.75, 8.25, 21.25, 15.75, 3.75), R(1.75, 7.25, 22.25, 16.75, 4.75));
  card('send', 'send, paper plane, message, submit, share, deliver', 'M10.5 13.5L15.5 8.5', bar(11, 13, 16, 8, 1.75),
    Q([[21, 3], [13.5, 21], [10.5, 13.5], [3, 10.5]], 1), Q([[22.5, 1.5], [13.75, 22.5], [9.5, 14.5], [1.5, 10.25]], 1));
  add('stamp', 'stamp, approve, seal, ink, official, certify',
    strong('M9.5 9.5C7 7.5 8 2.75 12 2.75S17 7.5 14.5 9.5L15 13H19.5Q20.75 13 20.75 14.25V17.25H3.25V14.25Q3.25 13 4.5 13H9Z'), S('M4 21H20', 1, 2.5));
  add('calendar-arrow-down', 'calendar, download, date, import, schedule, export',
    panel(R(3.25, 4.75, 20.75, 21.25), R(2.25, 3.75, 21.75, 22.25, 4), 'M3.25 9.5H20.75M12 12V18M9 15.25L12 18.25L15 15.25',
      join(bar(5, 9.5, 19, 9.5, 1.25), 'M11 11.75H13V15.25L14.5 13.75L16 15.25L12 19.25L8 15.25L9.5 13.75L11 15.25Z')),
    S('M8 2.5V5M16 2.5V5', 1, 2.5));
  add('camera', 'camera, photo, picture, snapshot, lens, photography',
    shape('M2.75 8.75Q2.75 7 4.5 7H7.5L9 4.25H15L16.5 7H19.5Q21.25 7 21.25 8.75V18Q21.25 19.75 19.5 19.75H4.5Q2.75 19.75 2.75 18Z',
      join('M1.75 8.5Q1.75 6 4.5 6H7L8.5 3.25H15.5L17 6H19.5Q22.25 6 22.25 8.5V18Q22.25 20.75 19.5 20.75H4.5Q1.75 20.75 1.75 18Z', C(12, 13.25, 5), C(12, 13.25, 2.75))),
    { line: C(12, 13.25, 3.5), tone: 2 }, { style: 'solid', tone: 2, tones: ['duotone'], solid: C(12, 13.25, 2.75) });
  add('macro', 'macro, flower, close up, camera, mode, tulip',
    strong('M6.5 3.5L9.5 6L12 2.75L14.5 6L17.5 3.5V9.5A5.5 5.5 0 0 1 6.5 9.5Z'), S('M12 16.5V21.5', 2, 2.5),
    shape('M11 21Q4.5 21 3.5 15Q10 14.5 11 21Z'), shape('M13 21Q19.5 21 20.5 15Q14 14.5 13 21Z'));
  const spark = (x, y, r) => s => {
    const k = r * .3;
    return s ? P([[x, y - r], [x + k, y - k], [x + r, y], [x + k, y + k], [x, y + r], [x - k, y + k], [x - r, y], [x - k, y - k]])
      : `M${x} ${n(y - r)}Q${n(x + k)} ${n(y - k)} ${n(x + r)} ${y}Q${n(x + k)} ${n(y + k)} ${x} ${n(y + r)}Q${n(x - k)} ${n(y + k)} ${n(x - r)} ${y}Q${n(x - k)} ${n(y - k)} ${x} ${n(y - r)}Z`;
  };
  add('sparkles', 'sparkles, ai, magic, shine, stars, new', shape(spark(10, 10, 6.75)), strong(spark(17, 17, 3.5)));
  card('minimize', 'minimize, window, hide, shrink, collapse, tray', 'M7.5 16.5H16.5', bar(7.5, 16.25, 16.5, 16.25, 2.5));
  add('abacus', 'abacus, count, math, calculate, beads, arithmetic',
    shape(R(3.25, 3.25, 20.75, 20.75), join(full, R(5.25, 5.25, 18.75, 18.75, 1))),
    S('M4 9H20M4 15H20', 1, 1.5), [[8, 9], [12.25, 9], [11.75, 15], [16, 15]].map(([x, y]) => dot(D(x, y, 2))));
  card('dice', 'dice, die, random, game, chance, roll', dots3(1.5, [8, 8], [16, 8], [12, 12], [8, 16], [16, 16]),
    join(C(8, 8, 1.75), C(16, 8, 1.75), C(12, 12, 1.75), C(8, 16, 1.75), C(16, 16, 1.75)));
  add('spotlight', 'spotlight, stage, lamp, light, theatre, focus',
    S('M12 1.75V4', 1, 2.5), strong(Q([[8.75, 3.75], [15.25, 3.75], [17.5, 10.25], [6.5, 10.25]], 1.5), Q([[8, 2.75], [16, 2.75], [18.75, 11], [5.25, 11]], 1.5)),
    shape(Q([[8, 13.75], [16, 13.75], [20.75, 21.25], [3.25, 21.25]], 1), Q([[7.5, 12.75], [16.5, 12.75], [22, 22], [2, 22]], 1)));
  add('confetti', 'confetti, party, celebrate, popper, congratulations, birthday',
    shape(Q([[2.75, 21.25], [7.75, 9], [15, 16.25]], 1)), S('M12.5 9Q12.5 4.5 17 3M15.5 12.5Q18 10 21 11.5', 2, 2),
    [[8, 3.75], [20.25, 6], [20, 17.5]].map(p => dot(D(p[0], p[1], 1.5))));
  add('thumbs-up', 'thumbs up, like, approve, good, agree, vote',
    strong(R(2.75, 10.5, 6.25, 20.75, 1)),
    shape('M9 11L12 3.5Q12.5 2.5 13.75 2.9Q15.75 3.75 15 6.5L14.25 9H19.25Q21.5 9.25 21.25 11.5L19.75 18.75Q19.25 20.75 17 20.75H9Z'));
  add('pull-to-refresh', 'pull, refresh, reload, gesture, mobile, update',
    soft(C(12, 14.5, 5.5)), S('M4 3.5H20', 1, 2.5), S('M17.5 14.5A5.5 5.5 0 1 1 14 9.4', 2, 3.4), dot('M12.75 6.5L18.5 10.5L12.5 12.75Z'));
  add('drop-zone', 'drop, zone, upload, drag, file, target', soft(R(6, 6, 18, 18, 2)),
    S('M3 7V4.5Q3 3 4.5 3H7M17 3H19.5Q21 3 21 4.5V7M21 17V19.5Q21 21 19.5 21H17M7 21H4.5Q3 21 3 19.5V17M10.75 3H13.25M10.75 21H13.25M3 10.75V13.25M21 10.75V13.25', 1, 2.25),
    S('M12 7V16M8 12.5L12 16.5L16 12.5', 2, 2.75));
  add('spinner', 'spinner, loading, wait, progress, busy, process', soft(join(bar(12, 2.75, 12, 7, 5), bar(18.5, 5.5, 15.5, 8.5, 5), bar(21.25, 12, 17, 12, 5))),
    S('M12 2.75V7M18.5 5.5L15.5 8.5M21.25 12H17', 2, 2.75), S('M18.5 18.5L15.5 15.5M12 21.25V17M5.5 18.5L8.5 15.5M2.75 12H7M5.5 5.5L8.5 8.5', 1, 2.75));
  add('day-night', 'day, night, sun, moon, theme, cycle',
    strong(C(7, 7, 3.5), C(7, 7, 4.25)), shape('M16 11.5A5 5 0 1 0 20.25 18.5A4.5 4.5 0 0 1 16 11.5Z'), S('M20.5 3.5L3.5 20.5', 1, 2));
  add('drawer', 'drawer, cabinet, chest, storage, furniture, dresser',
    panel(R(3.25, 3.25, 20.75, 19), R(2.25, 2.25, 21.75, 20, 3), 'M3.25 11.25H20.75M10 7.25H14M10 15.25H14',
      join(bar(4.5, 11.25, 19.5, 11.25, 1.25), bar(10, 7, 14, 7), bar(10, 15.25, 14, 15.25))),
    S('M6 20V21.5M18 20V21.5', 1, 2.5));
  card('side-drawer', 'side drawer, sidebar, panel, navigation, layout, menu', 'M10 3.25V20.75M6 8H7M6 12H7',
    join(bar(10, 4.5, 10, 19.5, 1.5), bar(5.5, 8, 7, 8), bar(5.5, 12, 7, 12)));
  const waves = y => `M3 ${y}Q5.25 ${y - 2.75} 7.5 ${y}T12 ${y}T16.5 ${y}T21 ${y}`;
  add('menu-wave', 'menu, wave, navigation, lines, list, hamburger', soft('M3 10Q5.25 7.25 7.5 10T12 10T16.5 10T21 10V14Q18.75 16.75 16.5 14T12 14T7.5 14T3 14Z'), S(waves(5.5) + waves(18.5), 2, 2.25), S(waves(12), 1, 2.25));
  const zig = y => `M3 ${y + 1.25}L7.5 ${y - 1.25}L12 ${y + 1.25}L16.5 ${y - 1.25}L21 ${y + 1.25}`;
  add('menu-zigzag', 'menu, zigzag, navigation, lines, list, hamburger', soft('M3 11L7.5 8.5L12 11L16.5 8.5L21 11V15.5L16.5 13L12 15.5L7.5 13L3 15.5Z'), S(zig(5.5) + zig(18.5), 2, 2.25), S(zig(12), 1, 2.25));
  add('bug', 'bug, insect, beetle, debug, error, issue',
    holed('M12 8C15.75 8 17.5 10.5 17.5 14.5C17.5 18.75 15.25 21.5 12 21.5S6.5 18.75 6.5 14.5C6.5 10.5 8.25 8 12 8Z',
      'M12 7C16.25 7 18.75 10 18.75 14.5C18.75 19.25 16 22.75 12 22.75S5.25 19.25 5.25 14.5C5.25 10 7.75 7 12 7Z',
      bar(12, 10.5, 12, 19, 1.4), bar(12, 11.5, 12, 18, 1.5)),
    strong('M9 5.5A3 3 0 0 1 15 5.5Z', 'M8.5 5.75A3.5 3.5 0 0 1 15.5 5.75Z'),
    S('M9.5 3L7.75 1.75M14.5 3L16.25 1.75M5.5 10.5L2.5 8M18.5 10.5L21.5 8M5 14.5H2M19 14.5H22M5.75 18.5L2.75 21M18.25 18.5L21.25 21', 1, 2.25));
  add('star', 'star, favourite, rating, bookmark, like, award',
    halves(Q([[12, 2.75], [14.75, 8.6], [21.25, 9.4], [16.5, 13.9], [17.7, 20.4], [12, 17.2], [6.3, 20.4], [7.5, 13.9], [2.75, 9.4], [9.25, 8.6]], .75),
      Q([[12, 1.25], [15.25, 7.9], [22.75, 8.9], [17.25, 14.1], [18.7, 21.75], [12, 18], [5.3, 21.75], [6.75, 14.1], [1.25, 8.9], [8.75, 7.9]], .75),
      Q([[12, 1.25], [12, 18, 0], [5.3, 21.75], [6.75, 14.1], [1.25, 8.9], [8.75, 7.9]], .75),
      Q([[12, 1.25], [15.25, 7.9], [22.75, 8.9], [17.25, 14.1], [18.7, 21.75], [12, 18, 0]], .75)));
  add('play', 'play, start, media, video, music, resume',
    halves(Q([[6.5, 4], [20, 12], [6.5, 20]], 2), Q([[5.25, 2], [22, 12], [5.25, 22]], 2.5),
      Q([[5.25, 12, 0], [22, 12, 1], [5.25, 22]], 2.5), Q([[5.25, 2], [22, 12, 1], [5.25, 12, 0]], 2.5)));
  add('bookmark', 'bookmark, save, favourite, ribbon, mark, keep',
    halves(Q([[5.75, 2.75, 2.5], [18.25, 2.75, 2.5], [18.25, 20.25, 1], [12, 15.75, .5], [5.75, 20.25, 1]], 2),
      Q([[4.75, 1.75, 3], [19.25, 1.75, 3], [19.25, 21.5, 1], [12, 16.75, .5], [4.75, 21.5, 1]], 2),
      Q([[4.75, 1.75, 3], [12, 1.75, 0], [12, 16.75, 0], [4.75, 21.5, 1]], 2), Q([[12, 1.75, 0], [19.25, 1.75, 3], [19.25, 21.5, 1], [12, 16.75, 0]], 2)));
  add('rectangle', 'rectangle, shape, box, draw, select, frame',
    halves(R(2.75, 5.75, 21.25, 18.25, 2), R(1.75, 4.75, 22.25, 19.25, 3),
      Q([[1.75, 4.75, 3], [12, 4.75, 0], [12, 19.25, 0], [1.75, 19.25, 3]], 3), Q([[12, 4.75, 0], [22.25, 4.75, 3], [22.25, 19.25, 3], [12, 19.25, 0]], 3)));
  add('combine', 'combine, merge, union, join, shapes, unite',
    halves('M3 3H15V9H21V21H9V15H3Z', 'M2 2H16V8H22V22H8V16H2Z', 'M2 2H16V8L8 16H2Z', 'M16 8H22V22H8V16Z'));
  add('shield', 'shield, protect, security, safety, defense, guard',
    halves('M12 2.75L20 5.75V11.5Q20 18 12 21.25Q4 18 4 11.5V5.75Z', 'M12 1.75L21 5.25V11.5Q21 19 12 22.5Q3 19 3 11.5V5.25Z',
      'M12 1.75V22.5Q3 19 3 11.5V5.25Z', 'M12 1.75L21 5.25V11.5Q21 19 12 22.5Z'));
  add('maximize', 'maximize, enlarge, window, full, expand, size',
    S('M14 4H20V10M20 4L13.5 10.5', 2, 2.75), S('M10 20H4V14M4 20L10.5 13.5', 2, 2.75));
  add('pinch', 'pinch, zoom, gesture, touch, fingers, shrink',
    S('M3.5 3.5L9.5 9.5M9.5 4.5V9.5H4.5', 2, 2.75), S('M20.5 20.5L14.5 14.5M14.5 19.5V14.5H19.5', 2, 2.75));
  const upper = 'M7.73 4.83Q9.75 3.75 12 3.75Q18.25 3.75 22.75 12Q21.23 14.78 19.52 16.62Z';
  const lower = 'M16.27 19.17Q14.25 20.25 12 20.25Q5.75 20.25 1.25 12Q2.77 9.22 4.48 7.38Z';
  add('eye-off', 'eye, off, hide, hidden, invisible, private',
    shape('M2.5 12Q6.75 5 12 5T21.5 12Q17.25 19 12 19T2.5 12Z', upper + lower), S('M4.25 4.25L19.75 19.75', 2, 2.25));
  add('flip-clock', 'flip clock, time, digits, counter, retro, countdown',
    [[2.75, 'M7 7.5V16.5'], [13, 'M15 8H18.5L16 16.5']].map(([x, d]) => [
      { line: R(x, 4.75, x + 8.25, 19.25, 2), body: R(x, 4.75, x + 8.25, 19.25, 2) }, { line: (s, b) => b ? d : d + `M${x} 12H${n(x + 2)}M${x + 6.25} 12H${x + 8.25}`, tone: 2 }]),
    { style: 'solid', tone: 2, solid: join(R(1.75, 3.75, 11.5, 11.5, 2), 'M6.25 7H8V11.5H6.25Z', R(12.5, 3.75, 22.25, 11.5, 2), 'M14.75 7H19.5V8.5L18.75 11.5H16.9L17.6 8.75H14.75Z') },
    { style: 'solid', solid: join(R(1.75, 12.5, 11.5, 20.25, 2), 'M6.25 12.5H8V17H6.25Z', R(12.5, 12.5, 22.25, 20.25, 2), 'M16.7 12.5H18.5L17.2 17H15.4Z') });
  add('flip-card', 'flip, card, turn, reverse, back, rotate',
    strong(R(2.75, 9, 10.25, 21.25, 2), R(1.75, 8, 11.25, 22.25, 2.5)), shape(R(13.75, 9, 21.25, 21.25, 2), R(12.75, 8, 22.25, 22.25, 2.5)),
    S('M6.5 5.5Q12 .75 17.5 5M13.75 5.25H17.75V1.75', 2, 2.25));
  const holes3 = x => [6, 12, 18].map(y => box(x, y - 1, x + 2, y + 1)).join('');
  add('film', 'film, movie, video, reel, cinema, strip',
    shape(R(3.25, 3.25, 20.75, 20.75), join(full, holes3(4.5), holes3(17.5), R(8.75, 4.5, 15.25, 11, .5), R(8.75, 13, 15.25, 19.5, .5))),
    { line: 'M8.75 3.25V20.75M15.25 3.25V20.75M8.75 12H15.25', tone: 2 }, { style: 'line', fill: holes3(5) + holes3(17), tone: 2 },
    { style: 'solid', tone: 2, tones: ['duotone'], solid: join(R(8.75, 4.5, 15.25, 11, .5), R(8.75, 13, 15.25, 19.5, .5)) });
  add('hourglass', 'hourglass, time, wait, sand, timer, loading',
    holed('M6.5 3H17.5V7.5L13.5 12L17.5 16.5V21H6.5V16.5L10.5 12L6.5 7.5Z', 'M5.5 3H18.5V8L14.75 12L18.5 16V21H5.5V16L9.25 12L5.5 8Z', 'M8.75 19.25L12 15.5L15.25 19.25Z'),
    S('M4.75 3H19.25M4.75 21H19.25', 2, 2.5));
  const bun = 'M3.5 10Q3.5 3 12 3T20.5 10Z';
  const base = 'M3.75 18.5H20.25V19.25Q20.25 21.5 18 21.5H6Q3.75 21.5 3.75 19.25Z';
  const seeds = [[8.5, 7], [12, 5.75], [15.5, 7]];
  add('burger', 'burger, hamburger, bun, patty, food, lettuce',
    shape(bun, join('M2.5 10.5Q2.5 2 12 2T21.5 10.5Z', seeds.map(([x, y]) => C(x, y, .9)).join(''))),
    lineDot(dots3(.8, ...seeds).fill),
    S('M3 13Q4.5 11.5 6 13T9 13T12 13T15 13T18 13T21 13', 1, 1.75), S('M4 15.75H20', 2, 2.5),
    shape(base, 'M3 18H21V19.25Q21 22.25 18 22.25H6Q3 22.25 3 19.25Z'));
}
