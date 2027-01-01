/* Own general icons, drawn from the thing itself on the shared 24 unit grid. */
{
  const n = v => +v.toFixed(3);
  const add = (name, keys, ...parts) => icon({ name, src: 'own', keys, parts: parts.flat(Infinity) });
  const at = (g, sharp) => typeof g === 'function' ? g(sharp) : g;
  const join = (...g) => sharp => g.map(x => at(x, sharp)).join('');
  /* Corner radius only in the rounded style. */
  const B = (x, y, X, Y, r = 3) => sharp => box(x, y, X, Y, sharp ? 0 : r);
  const Q = (pts, r = 1.5) => sharp => P(pts, sharp ? 0 : r);
  const Z = (...polys) => polys.map(p => L(...p)).join('');
  /* A closed shape: stroke, soft duo body, filled form. */
  const shape = (line, solid, tone = 1) => ({ line, body: line, solid, tone });
  const fill = (solid, tone = 2) => ({ solid, tone });
  const draw = (line, tone = 1) => ({ line, tone });
  /* An open stroke; in solid it grows into a bar. */
  const S = (d, tone = 1, width = 3.3) => ({ line: d, solid: d, width, tone });
  /* Soft duo band behind straight strokes, one path per piece so that no winding cancels. */
  const halo = (polys, w = 4.4) => polys.map(p => [
    p.slice(1).map((b, i) => {
      const a = p[i], len = Math.hypot(b[0] - a[0], b[1] - a[1]);
      const x = (a[1] - b[1]) / len * w / 2, y = (b[0] - a[0]) / len * w / 2;
      return { body: `M${n(a[0] + x)} ${n(a[1] + y)}L${n(b[0] + x)} ${n(b[1] + y)}L${n(b[0] - x)} ${n(b[1] - y)}L${n(a[0] - x)} ${n(a[1] - y)}Z` };
    }),
    p.map(q => ({ body: sharp => sharp ? '' : C(q[0], q[1], w / 2) }))
  ]);
  const strokes = (soft, strong, w, bar) => [halo([...soft, ...strong], w), soft.length ? S(Z(...soft), 1, bar) : [], S(Z(...strong), 2, bar)];

  /* Arrows. Chevrons share one right angle: the whole mark, with its second arm strong in duo. */
  const chevron = (name, keys, pts) => add(name, keys, halo([pts]), S(L(...pts)), S(L(pts[1], pts[2]), 2));
  chevron('chevron-left', 'chevron, left, back, previous, angle, navigation', [[15.5, 5], [8.5, 12], [15.5, 19]]);
  chevron('chevron-right', 'chevron, right, next, forward, angle, navigation', [[8.5, 5], [15.5, 12], [8.5, 19]]);
  chevron('chevron-down', 'chevron, down, open, dropdown, angle, navigation', [[5, 8.5], [12, 15.5], [19, 8.5]]);
  add('chevron-first', 'first, start, beginning, jump, skip, sequence', strokes(
    [[[18, 5], [11, 12], [18, 19]]], [[[5.5, 5], [5.5, 19]]]));
  add('arrow-right', 'arrow, right, next, forward, continue, direction', strokes(
    [[[3.25, 12], [20.5, 12]]], [[[15, 6.5], [20.5, 12], [15, 17.5]]]));
  add('arrow-down', 'arrow, down, lower, below, scroll, direction', strokes(
    [[[12, 3.25], [12, 20.5]]], [[[6.5, 15], [12, 20.5], [17.5, 15]]]));
  add('arrow-right-to-line', 'arrow, right, tab, boundary, end, stop, jump', strokes(
    [[[3, 12], [16, 12]]], [[[11, 7], [16, 12], [11, 17]], [[20.75, 5], [20.75, 19]]]));
  add('sort', 'sort, order, ascending, descending, arrange, up, down', strokes(
    [[[7.5, 20], [7.5, 4.5]], [[3.5, 8.5], [7.5, 4.5], [11.5, 8.5]]],
    [[[16.5, 4], [16.5, 19.5]], [[12.5, 15.5], [16.5, 19.5], [20.5, 15.5]]], 4, 3));

  /* Devices. A screen is a case with a hole, and the picture inside it strong in solid. */
  const screen = (x, y, X, Y, r = 2.5) => [
    shape(B(x, y, X, Y, r), join(B(x - .75, y - .75, X + .75, Y + .75, r + .75), B(x + 1.25, y + 1.25, X - 1.25, Y - 1.25, 1))),
    fill(B(x + 2.5, y + 2.5, X - 2.5, Y - 2.5, .75))
  ];
  const star = (x, y, r) => sharp => {
    const k = r * (sharp ? .36 : .24);
    return sharp ? P([[x, y - r], [x + k, y - k], [x + r, y], [x + k, y + k], [x, y + r], [x - k, y + k], [x - r, y], [x - k, y - k]])
      : `M${x} ${n(y - r)}Q${n(x + k)} ${n(y - k)} ${n(x + r)} ${y}Q${n(x + k)} ${n(y + k)} ${x} ${n(y + r)}Q${n(x - k)} ${n(y + k)} ${n(x - r)} ${y}Q${n(x - k)} ${n(y - k)} ${x} ${n(y - r)}Z`;
  };
  add('sparkle', 'sparkle, ai, magic, shine, star, new, generate',
    shape(star(10.75, 13.25, 7.5), star(10.75, 13.25, 8.25)), shape(star(17.75, 6.25, 3), star(17.75, 6.25, 3.75), 2));
  add('laptop', 'laptop, computer, notebook, device, screen, work',
    screen(5, 4.75, 19, 15.25, 2), S('M2.75 19.25H21.25', 2, 2.75), { body: B(2.75, 17.5, 21.25, 21, 1.75) });
  add('phone', 'phone, mobile, smartphone, device, cell, handset',
    shape(B(6.5, 2.75, 17.5, 21.25, 3), join(B(5.75, 2, 18.25, 22, 3.75), B(8.25, 5, 15.75, 16, 1), B(10, 17.75, 14, 19.75, 1))),
    draw('M10.5 18.25H13.5', 2), fill(B(9.5, 6.25, 14.5, 14.75, .5)));
  add('monitor', 'monitor, display, screen, desktop, computer, device',
    screen(2.75, 3.75, 21.25, 16), S('M12 16V20.25M7.75 20.25H16.25', 2, 2.5));
  add('webcam', 'webcam, camera, video call, lens, stream, meeting',
    shape(C(12, 10, 7.25), C(12, 10, 8) + C(12, 10, 4.75)), shape(C(12, 10, 2.75), C(12, 10, 3.25), 2),
    S('M12 17.25V21M6.5 21H17.5', 2, 2.5));
  add('tv', 'tv, television, screen, antenna, broadcast, watch',
    screen(2.75, 7.25, 21.25, 20.75), S('M8 2.75L12 7.25L16 2.75', 2, 2.5));
  const mouse = [[9, 2.75], [15, 2.75], [18.25, 7], [18.25, 16], [15, 21.25], [9, 21.25], [5.75, 16], [5.75, 7]];
  add('mouse', 'mouse, pointer, click, scroll, device, wheel',
    shape(Q(mouse, 4), join(Q([[8.6, 2], [15.4, 2], [19, 6.7], [19, 16.2], [15.4, 22], [8.6, 22], [5, 16.2], [5, 6.7]], 4.5), B(9.75, 5, 14.25, 12.5, 2.25))),
    S('M12 7.25V10.25', 2, 2));
  const keys = [7, 12, 17].map(x => B(x - 1.25, 8.25, x + 1.25, 10.75, .5));
  add('keyboard', 'keyboard, keys, type, input, device, typing',
    shape(B(2.25, 5.25, 21.75, 18.75, 3), join(B(1.5, 4.5, 22.5, 19.5, 3.75), ...keys, B(6.5, 13.25, 17.5, 16.75, 1))),
    [7, 12, 17].map(x => ({ line: C(x, 9.5, .5), tone: 2 })), draw('M8.5 15H15.5', 2), fill(B(7.75, 14.25, 16.25, 15.75, .5)));

  /* Drawing and editing. */
  add('pen-line', 'pen, write, line, sign, edit, draft, compose',
    shape(Q([[5.25, 16.75], [6.5, 12.25], [13, 5.75], [16.75, 9.5], [10.25, 16]], 1), Q([[4.25, 17.75], [5.75, 11.75], [10.75, 6.75], [15.75, 11.75], [10.75, 16.75]], 1)),
    shape(Q([[13, 5.75], [15.75, 3], [19.5, 6.75], [16.75, 9.5]], 1), Q([[12.5, 5.1], [15.75, 1.85], [20.65, 6.75], [17.4, 10]], 1), 2),
    S('M3.75 21H20.25', 2, 2.75));

  /* Files: one page with a folded corner. */
  const page = (x, y, X, Y, f = 5.5) => Q([[x, y, 2.5], [X - f, y, .5], [X, y + f, .5], [X, Y, 2.5], [x, Y, 2.5]], 2.5);
  const fold = draw('M13.5 3V8.5H19', 2);
  const leaf = Q([[4, 2, 3], [12.5, 2, 0], [12.5, 9.5, 1], [20, 9.5, 0], [20, 22, 3], [4, 22, 3]], 3);
  const flap = fill(Q([[14, 2.25], [19.75, 8], [14, 8]], .75));
  const paper = (...holes) => [shape(page(4.75, 2.75, 19.25, 21.25), join(leaf, ...holes)), fold, flap];
  add('file', 'file, document, page, paper, blank, sheet', paper());
  add('file-down', 'file, download, save, document, export, arrow',
    paper(C(12, 15.5, 5)), S('M12 12.25V18.25M9.25 15.5L12 18.25L14.75 15.5', 2, 1.9));
  const hill = [[7.5, 18.25], [10.75, 13.75], [13, 16.25], [14.25, 15], [16.75, 18.25]];
  add('file-image', 'file, image, picture, photo, document, mountain',
    paper(B(6.25, 11, 17.75, 20, 1.5)), draw(Q(hill, .5), 2), fill(Q(hill, .5)));
  add('file-video', 'file, video, movie, clip, document, play',
    paper(B(6.25, 11, 17.75, 20, 1.5)), draw(Q([[9.75, 11.75], [15.75, 15.25], [9.75, 18.75]], 1), 2),
    fill(Q([[9.25, 12], [15.25, 15.5], [9.25, 19]], 1)));
  add('files', 'files, documents, copies, pages, stack, multiple',
    S(P([[4, 17.5], [4, 2.75], [13.5, 2.75]], 0, false), 1, 2.75), { body: page(4, 2.75, 16, 17.5) },
    shape(page(8, 6.5, 20, 21.25, 5), Q([[7.25, 5.75], [15.25, 5.75], [15.25, 11.75], [20.75, 11.75], [20.75, 22], [7.25, 22]], 1.5), 2),
    draw('M15 7V11.5H19.5', 2), fill(Q([[16.5, 6], [20.5, 10], [16.5, 10]], .5)));
  const tick = 'M5 12.25L7 14.25L10.25 11';
  add('keep-pages', 'keep, pages, select, extract, document, choose, tick',
    shape(B(2.75, 4.75, 12.25, 19.25, 2), join(B(2, 4, 13, 20, 2.75), C(7.5, 12.5, 4.5))),
    S(tick, 2, 2),
    S('M16 4.75H20.75V8.25M20.75 10.75V13.25M20.75 15.75V19.25H16', 1, 2.5));
  const ribbon = [[10.25, 3], [15.25, 3], [15.25, 11.5], [12.75, 9.25], [10.25, 11.5]];
  add('docs', 'docs, documentation, manual, book, guide, handbook',
    shape(B(4.75, 2.75, 19.25, 21.25, 2.5), join(Q([[4, 2], [20, 2], [20, 16], [4, 16]], 2), Q([[9, 2], [16.5, 2], [16.5, 13.5], [12.75, 11.5], [9, 13.5]], .5))),
    draw('M4.75 17H19.25', 1), draw(Q(ribbon, .5), 2), fill(Q(ribbon, .5)),
    fill(Q([[4, 18], [20, 18], [20, 22], [4, 22]], 2), 1));

  /* Layout and windows. Four corner marks, one diagonal pair strong in duo. */
  const marks = (a, b) => [[[a, b], [a, a], [b, a]], [[24 - b, a], [24 - a, a], [24 - a, b]], [[24 - a, 24 - b], [24 - a, 24 - a], [24 - b, 24 - a]], [[b, 24 - a], [a, 24 - a], [a, 24 - b]]];
  const corner = (name, keys, [tl, tr, br, bl]) => add(name, keys, strokes([tl, br], [tr, bl]));
  corner('fullscreen', 'fullscreen, maximize, corners, enlarge, whole screen, view', marks(3.5, 9));
  corner('fullscreen-exit', 'fullscreen, exit, minimize, corners, leave, view', [
    [[3.5, 9], [9, 9], [9, 3.5]], [[15, 3.5], [15, 9], [20.5, 9]], [[20.5, 15], [15, 15], [15, 20.5]], [[9, 20.5], [9, 15], [3.5, 15]]]);
  add('expand', 'expand, larger, grow, enlarge, arrows, out, resize', strokes(
    [[[10, 14], [4, 20]], [[3.75, 14.5], [3.75, 20.25], [9.5, 20.25]]],
    [[[14, 10], [20, 4]], [[14.5, 3.75], [20.25, 3.75], [20.25, 9.5]]], 4, 3));
  add('shrink', 'shrink, smaller, reduce, collapse, arrows, in, resize', strokes(
    [[[3.5, 20.5], [9.75, 14.25]], [[4.25, 14], [10, 14], [10, 19.75]]],
    [[[20.5, 3.5], [14.25, 9.75]], [[14, 4.25], [14, 10], [19.75, 10]]], 4, 3));
  const bent = 'M3.25 3.25H11.25A9.5 9.5 0 0 1 20.75 12.75V20.75H3.25Z';
  add('corners', 'corners, round, radius, shape, border, curve',
    shape(bent, 'M2.5 2.5H11.25A10.25 10.25 0 0 1 21.5 12.75V21.5H2.5Z'),
    S(P([[17, 3.25], [20.75, 3.25], [20.75, 7]], 0, false), 2, 2.5), { tone: 2, tones: ['duotone'], line: 'M11.25 3.25A9.5 9.5 0 0 1 20.75 12.75' });
  const horseshoe = 'M4.25 3.25H9.25V12A2.75 2.75 0 0 0 14.75 12V3.25H19.75V12A7.75 7.75 0 0 1 4.25 12Z';
  add('magnet', 'magnet, snap, attract, align, stick, pull',
    { line: horseshoe, body: horseshoe, solid: 'M3.5 9H10V12A2 2 0 0 0 14 12V9H20.5V12A8.5 8.5 0 0 1 3.5 12Z' },
    draw('M4.25 7.75H9.25M14.75 7.75H19.75', 2), fill(join(B(3.5, 2.5, 10, 7.25, .75), B(14, 2.5, 20.5, 7.25, .75))));
  add('add-app', 'add app, new, install, tile, plus, launcher',
    shape(B(3.25, 9, 15, 20.75, 3.5), B(2.5, 8.25, 15.75, 21.5, 4.25)),
    S('M17.75 2.75V10.25M14 6.5H21.5', 2, 3), halo([[[17.75, 2.75], [17.75, 10.25]], [[14, 6.5], [21.5, 6.5]]], 3.75));
  add('grid-2x2', 'grid, tiles, four, layout, squares, dashboard',
    [[3.25, 3.25, 1], [13.75, 3.25, 2], [3.25, 13.75, 2], [13.75, 13.75, 1]].map(([x, y, t]) =>
      shape(B(x, y, x + 7, y + 7, 2), B(x - .75, y - .75, x + 7.75, y + 7.75, 2.75), t)));

  /* Photo and video. */
  const polar = (r, deg) => [n(12 + r * Math.cos(deg * Math.PI / 180)), n(12 + r * Math.sin(deg * Math.PI / 180))];
  const turn = ([x, y], deg) => {
    const a = deg * Math.PI / 180, dx = x - 12, dy = y - 12;
    return [n(12 + dx * Math.cos(a) - dy * Math.sin(a)), n(12 + dx * Math.sin(a) + dy * Math.cos(a))];
  };
  const six = [0, 60, 120, 180, 240, 300];
  /* The edge of the six sided opening runs on to the rim: one blade line. */
  const blade = deg => L(turn([14.125, 8.32], deg), turn([19.43, 17.51], deg));
  /* Solid: six blades with open seams, every other one soft. */
  const leafs = odd => six.filter((_, i) => i % 2 === odd).map(deg => {
    const p = q => turn(q, deg).join(' ');
    return `M${p([16.6, 11.6])}L${p([21.9, 11.6])}A10 10 0 0 1 ${p([19.3, 18.8])}L${p([14.9, 16.1])}Z`;
  }).join('');
  add('aperture', 'aperture, lens, camera, shutter, photo, iris',
    { line: C(12, 12, 9.25), body: C(12, 12, 9.25) }, draw(six.map(blade).join(''), 2),
    fill(leafs(0), 1), fill(leafs(1), 2));
  const land = [[5.75, 16.25], [9.75, 11], [12.5, 14], [14.25, 12.5], [18.25, 16.25]];
  add('image', 'image, picture, photo, landscape, mountain, media',
    shape(B(2.75, 4.25, 21.25, 19.75, 3), join(B(2, 3.5, 22, 20.5, 3.75), B(4.5, 6, 19.5, 18, 1.5))),
    draw(Q(land, .5), 2), draw(C(16, 9, 1.25), 2), fill(join(Q(land, .5), C(16, 9, 2))));
  const small = [[9, 17.25], [12.25, 12.75], [14.25, 15], [15.5, 14], [18.75, 17.25]];
  add('gallery', 'gallery, album, photos, pictures, collection, images',
    S(sharp => P([[2.75, 17], [2.75, 3.25], [17, 3.25]], sharp ? 0 : 2.5, false), 1, 2.75), { body: B(2.75, 3.25, 17, 17, 2.5) },
    shape(B(6.5, 7, 21.25, 20.75, 2.5), join(B(5.75, 6.25, 22, 21.5, 3.25), B(8.25, 8.75, 19.5, 19, 1)), 2),
    draw(Q(small, .5), 2), fill(join(Q(small, .5), C(16.25, 11.5, 1.5))));
  const play = [[13.5, 13.25], [20.5, 17], [13.5, 20.75]];
  const view = [[6.25, 15], [9.75, 10.5], [12.25, 13.25]];
  add('image-play', 'image, play, slideshow, animation, picture, media',
    S(sharp => P([[10, 19.25], [3.25, 19.25], [3.25, 3.25], [20.75, 3.25], [20.75, 9.5]], sharp ? 0 : 3, false), 1, 2.75), { body: B(3.25, 3.25, 20.75, 19.25, 3) },
    shape(Q(play, 1), Q([[12.75, 12], [22, 17], [12.75, 22]], 1.25), 2),
    draw(C(15, 8, 1), 2), fill(C(15, 8, 2)), S(L(...view), 2, 2.75));
  const lens = [[17.25, 10.25], [21.75, 7], [21.75, 17], [17.25, 13.75]];
  add('video', 'video, camera, record, movie, film, call',
    shape(B(2.25, 5.75, 15, 18.25, 3), join(B(1.5, 5, 15.75, 19, 3.75), C(6.75, 10, 2.25))),
    shape(Q(lens, 1), Q([[16.75, 10.5], [22.5, 6], [22.5, 18], [16.75, 13.5]], 1), 2),
    draw(C(6.75, 10, .75), 2), fill(C(6.75, 10, 1.25)));
  const frames = [B(9.5, 4, 14.5, 11, .75), B(9.5, 13, 14.5, 20, .75)];
  add('film', 'film, movie, reel, strip, cinema, frames',
    shape(B(4.25, 2.75, 19.75, 21.25, 2.5), join(B(3.5, 2, 20.5, 22, 3.25), ...frames,
      ...[5, 10.75, 16.5].flatMap(y => [B(5, y, 7, y + 2.5, .5), B(17, y, 19, y + 2.5, .5)]))),
    draw('M8.5 2.75V21.25M15.5 2.75V21.25M8.5 12H15.5M4.25 8H8.5M4.25 16H8.5M15.5 8H19.75M15.5 16H19.75', 2),
    fill(join(B(10.5, 5, 13.5, 10, .5), B(10.5, 14, 13.5, 19, .5))));
  const arm = [[3, 6.25], [18.75, 2.25], [20, 6.5], [4.25, 10.5]];
  add('clapperboard', 'clapperboard, film, movie, scene, take, action, cinema',
    shape(B(3.75, 10.5, 20.75, 20.75, 2), join(B(3, 11.5, 21.5, 21.5, 2.75), B(6.25, 14.5, 18.25, 16.25, .75))),
    draw('M7 15.5H17.5', 2), shape(Q(arm, 1), Q([[2.1, 5.75], [19.25, 1.4], [20.9, 7], [3.75, 11.35]], 1), 2),
    draw('M8 5L10.75 8.75M13.25 3.75L16 7.5', 2));

  /* Places: a pin standing over its spot. */
  const pin = 'M12 17C8.5 14 5.75 11.25 5.75 8.75a6.25 6.25 0 0 1 12.5 0C18.25 11.25 15.5 14 12 17Z';
  const gem = [[12, 6.25], [14.5, 8.75], [12, 11.25], [9.5, 8.75]];
  add('location', 'location, pin, place, map, position, marker',
    { line: pin, body: pin, solid: join('M12 18C8 14.75 5 11.75 5 8.75a7 7 0 0 1 14 0C19 11.75 16 14.75 12 18Z', Q([[12, 5.5], [15.25, 8.75], [12, 12], [8.75, 8.75]], .75)) },
    draw(Q(gem, .5), 2), fill(Q([[12, 7], [13.75, 8.75], [12, 10.5], [10.25, 8.75]], .25)),
    S('M6.5 21H17.5', 2, 2.5));

  /* Text and code. Letters are single strokes; solid thickens them. */
  add('text', 'text, type, font, letter, writing, words',
    strokes([[[12, 4.25], [12, 19.75]], [[8.5, 19.75], [15.5, 19.75]]], [[[4.25, 7.75], [4.25, 4.25], [19.75, 4.25], [19.75, 7.75]]], 4, 3.2));
  const word = (soft, strong, w = 3.6, bar = 2.9) => strokes(soft, strong, w, bar);
  add('text-size', 'text size, font size, big, small, scale, letter', word(
    [[[2.25, 19.5], [7.25, 4.5], [12.25, 19.5]], [[4, 14.5], [10.5, 14.5]]],
    [[[15.25, 19.5], [18.5, 10.25], [21.75, 19.5]], [[16.5, 16.5], [20.5, 16.5]]], 3, 2.6));
  const bowl = (x, y, r) => [{ line: C(x, y, r), body: C(x, y, r), solid: C(x, y, r), width: 2.6, tone: 2 }];
  add('case-sensitive', 'case sensitive, match, capital, small, letters, search',
    word([[[2.25, 19.5], [7, 4.5], [11.75, 19.5]]], [[[3.9, 14.5], [10.1, 14.5]]]),
    bowl(17.5, 16, 3.5), S('M21 11.5V19.75', 2, 2.6));
  const Bee = 'M13.75 4.5H17a3.5 3.5 0 0 1 0 7H13.75ZM13.75 11.5H17.5a4 4 0 0 1 0 8H13.75Z';
  add('case-upper', 'uppercase, capitals, caps, letters, text, transform',
    word([[[2.25, 19.5], [6.75, 5.25], [11.25, 19.5]]], [[[3.75, 14.5], [9.75, 14.5]]]),
    { line: Bee, body: Bee, solid: Bee, width: 2.6, tone: 2 });
  add('case-lower', 'lowercase, small letters, text, transform, letters, type',
    bowl(6.25, 15.75, 3.75), S('M10 11V19.75', 2, 2.6), bowl(18, 15.75, 3.75).map(p => ({ ...p, tone: 1 })), S('M14.25 4.25V19.75', 1, 2.6));
  const rows = (...r) => r.map(([x, y, X]) => [[x, y], [X, y]]);
  add('align-left', 'align, left, text, paragraph, justify, lines', word(
    rows([3.5, 4.75, 20.5], [3.5, 14.25, 20.5]), rows([3.5, 9.5, 14], [3.5, 19, 14]), 3.8, 2.9));
  add('indent', 'indent, tab, paragraph, increase, text, margin', word(
    rows([3.5, 4.5, 20.5], [11.5, 9.5, 20.5], [11.5, 14.5, 20.5], [3.5, 19.5, 20.5]),
    [[[3.75, 8.75], [7, 12], [3.75, 15.25]]], 3.6, 2.7));
  const one = [[[3.25, 5], [5.25, 3.25], [5.25, 10]]];
  const two = 'M3.25 15.25Q3.5 13.5 5.25 13.5Q7.25 13.5 7.25 15.25Q7.25 16.25 6 17.5L3.25 20.75H7.5';
  add('list-ordered', 'list, ordered, numbered, steps, sequence, items',
    halo([...one, ...rows([11.5, 6.75, 20.75], [11.5, 17.25, 20.75])], 3.8),
    S(Z(...one) + two, 2, 2.4), S(Z(...rows([11.5, 6.75, 20.75], [11.5, 17.25, 20.75])), 1, 3.2));
}
