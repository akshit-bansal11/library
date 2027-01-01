/* Our own general icons, lane own-c: connection, devices, drawing, files, media, shapes, text and tools. */
const OwnC = (() => {
  const n = v => +v.toFixed(3);
  const g = (d, s, b) => typeof d === 'function' ? d(s, b) : d;
  const J = (...a) => (s, b) => a.map(d => g(d, s, b)).join('');
  /* rounded box and polygon that go sharp by themselves */
  const B = (x, y, X, Y, r = 1.5) => s => box(x, y, X, Y, s ? 0 : r);
  const Q = (pts, r = 1.5) => s => P(pts, s ? 0 : r);
  const O = (...p) => s => P(p, s ? 0 : 1, false);
  /* bar with half-circle ends, square ends when sharp */
  const cap = (x, y, X, Y, w = 3) => s => {
    const h = w / 2, len = Math.hypot(X - x, Y - y), ux = (X - x) / len, uy = (Y - y) / len, px = -uy * h, py = ux * h;
    const at = (a, b) => `${n(a)} ${n(b)}`;
    return s ? `M${at(x - ux * h + px, y - uy * h + py)}L${at(X + ux * h + px, Y + uy * h + py)}L${at(X + ux * h - px, Y + uy * h - py)}L${at(x - ux * h - px, y - uy * h - py)}Z`
      : `M${at(x + px, y + py)}L${at(X + px, Y + py)}A${h} ${h} 0 0 0 ${at(X - px, Y - py)}L${at(x - px, y - py)}A${h} ${h} 0 0 0 ${at(x + px, y + py)}Z`;
  };
  /* closed shape: outline, soft body, and a solid as wide as bold; holes stay their own size */
  const sh = (d, tone = 1, holes = '') => [
    { line: d, body: d, solid: J(d, holes), tone },
    { style: 'solid', solid: d, width: 2, tone }
  ];
  /* open stroke; body is what duo softens behind it */
  const st = (d, tone = 1, body, w = 3) => [{ line: d, body, solid: d, width: w, tone }];
  /* straight strokes [x, y, X, Y] with a soft halo in duo */
  const bars = (list, tone = 1, w = 3, halo = 4.5) => {
    const d = list.map(p => `M${p[0]} ${p[1]}L${p[2]} ${p[3]}`).join('');
    return st(d, tone, J(...list.map(p => cap(...p, halo))), w);
  };
  /* a frame turned 45 degrees: u runs up to the right, v down to the right */
  const R = (u, v) => [n(12 + (u + v) * .7071), n(12 + (v - u) * .7071)];
  const add = (name, keys, ...parts) => icon({ name, src: 'own', keys, parts: parts.flat() });
  return { n, g, J, B, Q, O, cap, sh, st, bars, R, add };
})();

{ /* connection */
  const { J, B, Q, O, cap, sh, st, bars, R, add } = OwnC;
  { /* three columns that reach the top of the frame, on the baseline of the weaker signals */
    const col = (x, y, t) => sh(B(x, y, x + 3.5, 18, .75), t);
    add('signal-high', 'signal, high, strong, full, reception, bars, connection, cellular',
      st(L([3.25, 21], [20.75, 21]), 1, undefined, 2.5), col(3.75, 12.5, 1), col(10.25, 8, 1), col(16.75, 3.25, 2));
  }
  add('broadcast', 'broadcast, antenna, mast, radio, transmit, live, waves, signal',
    sh(C(12, 8, 2), 2),
    st(J(O([8, 21.5], [12, 11], [16, 21.5]), 'M9.7 17L14.3 17'), 1, 'M8 21.5L12 11L16 21.5Z', 2.6),
    st('M8.1 4.1A5.5 5.5 0 0 0 8.1 11.9M15.9 4.1A5.5 5.5 0 0 1 15.9 11.9', 2),
    st('M5.1 2.2A9 9 0 0 0 5.1 13.8M18.9 2.2A9 9 0 0 1 18.9 13.8', 1));
  add('network', 'network, machines, server, nodes, connected, lan, topology, hub',
    sh(B(4, 2.75, 20, 9), 1, C(7.75, 5.9, 1.3)),
    st('M12 9L12 17M5 17L5 13.5L19 13.5L19 17', 1, undefined, 2.6),
    sh(C(5, 19.25, 2), 2), sh(C(12, 19.25, 2), 2), sh(C(19, 19.25, 2), 2));
  {
    /* a chain link along the rising diagonal, from u = a to u = b */
    const ring = (a, b, h = 3.5) => s => {
      const p = (u, v) => R(u, v).join(' ');
      return s ? `M${p(a, -h)}L${p(b, -h)}L${p(b, h)}L${p(a, h)}Z`
        : `M${p(a + h, -h)}L${p(b - h, -h)}A${h} ${h} 0 0 1 ${p(b - h, h)}L${p(a + h, h)}A${h} ${h} 0 0 1 ${p(a + h, -h)}Z`;
    };
    const line = (u, v, U, V) => `M${R(u, v).join(' ')}L${R(U, V).join(' ')}`;
    add('link', 'link, chain, url, hyperlink, attach, connect, join, address',
      st(ring(-11.25, 1.75), 1, ring(-11.25, 1.75), 2.6), st(ring(-1.75, 11.25), 2, ring(-1.75, 11.25), 2.6));
    add('unlink', 'unlink, broken, chain, detach, disconnect, remove, link, separate',
      st(ring(-11.5, -2.25, 3.25), 1, ring(-11.5, -2.25, 3.25), 2.6), st(ring(2.25, 11.5, 3.25), 1, ring(2.25, 11.5, 3.25), 2.6),
      st(line(0, -5, 0, -8.5) + line(0, 5, 0, 8.5), 2));
  }
  add('share', 'share, send, people, apps, distribute, forward, spread, export',
    sh(C(5.5, 12, 2.75), 2),
    st(J('M10 10L19.75 4.75', O([15.5, 3.75], [19.75, 4.75], [18.5, 9])), 1, cap(10, 10, 19.75, 4.75, 4.5)),
    st(J('M10 14L19.75 19.25', O([15.5, 20.25], [19.75, 19.25], [18.5, 15])), 1, cap(10, 14, 19.75, 19.25, 4.5)));
  add('reconnect', 'reconnect, retry, restore, connection, plug, again, resume, refresh',
    st('M20.75 12A8.75 8.75 0 1 1 19.58 7.63', 1, C(12, 12, 8.75)),
    st(O([15.25, 6.5], [19.6, 7.6], [20.75, 3.25]), 1),
    sh(Q([[8.75, 10.5], [15.25, 10.5], [15.25, 12.5], [13.5, 14.5], [10.5, 14.5], [8.75, 12.5]], 1), 2),
    st('M10.25 10.5L10.25 8M13.75 10.5L13.75 8M12 14.5L12 16.75', 2, undefined, 2.4));
  add('globe', 'globe, world, earth, desk, stand, geography, international, language',
    sh(C(11, 10, 6.25), 2, 'M4.6 9.4Q11 13.4 17.4 9.4L17.4 11.6Q11 15.8 4.6 11.6Z'),
    { style: 'line', line: 'M4.75 10Q11 14 17.25 10', tone: 2 },
    st('M16.16 2.63A9 9 0 0 1 5.84 17.37', 1, undefined, 2.6),
    st('M11 19L11 21.75M7 21.75L15 21.75', 1, undefined, 2.5));
}

{ /* devices, drawing and editing */
  const { J, B, Q, O, cap, sh, st, bars, R, add } = OwnC;
  add('plug-upright', 'plug, power, prongs, electric, charger, socket, cord, upright',
    sh(Q([[5.5, 8], [18.5, 8], [18.5, 13], [15, 17], [9, 17], [5.5, 13]]), 1),
    bars([[9, 3, 9, 7], [15, 3, 15, 7]], 2, 3), st('M12 17L12 21.75', 2));
  add('power', 'power, on, off, button, switch, shutdown, standby, energy',
    st('M17.62 6.05A8.75 8.75 0 1 1 6.38 6.05', 1, C(12, 12.75, 8.75)),
    bars([[12, 2.75, 12, 11.5]], 2));
  add('power-off', 'power, off, disabled, shutdown, slash, unplugged, energy, stop',
    st('M17.62 5.8A8.75 8.75 0 0 1 19.58 16.9M16.1 20.2A8.75 8.75 0 0 1 4.07 8.8', 1, C(12, 12.5, 8.75)),
    st('M12 2.5L12 7', 1), bars([[3.5, 3.5, 20.5, 20.5]], 2));
  {
    const turn = (x, y) => [+(12 + x * .94 - y * .342).toFixed(2), +(12 + x * .342 + y * .94).toFixed(2)];
    add('vibrate', 'vibrate, vibration, phone, shake, buzz, silent, ring, haptic',
      sh(Q([turn(-4, -7.5), turn(4, -7.5), turn(4, 7.5), turn(-4, 7.5)], 2.5), 1, C(...turn(0, 4.75), 1.25)),
      st('M2.25 9.5Q2.75 4 8 2.25', 2), st('M21.75 14.5Q21.25 20 16 21.75', 2));
  }
  {
    const at = (u, v) => R(u, v).join(' ');
    add('pen', 'pen, write, ink, ballpoint, compose, sign, edit, draw',
      sh(Q([R(-12.5, 0), R(-8, -2.75), R(11, -2.75), R(11, 2.75), R(-8, 2.75)], 1), 1, `M${at(.25, -3)}L${at(1.75, -3)}L${at(1.75, 3)}L${at(.25, 3)}Z`),
      { style: 'line', line: `M${at(1, -2.75)}L${at(1, 2.75)}` },
      st(O(R(9.5, -2.75), R(9.5, -5.5), R(2.5, -5.5)), 2, undefined, 2.4));
  }
  add('brush', 'brush, paint, paintbrush, decorate, art, colour, bristles, draw',
    sh(B(10, 2.5, 14, 9.5, 2), 1, C(12, 5.25, 1)),
    sh(B(5.5, 9.5, 18.5, 13.5, .75), 1),
    sh(Q([[5.5, 16], [18.5, 16], [19.25, 21.5], [4.75, 21.5]], 1), 2, 'M8.9 17.5L10.1 17.5L10.1 23L8.9 23ZM13.9 17.5L15.1 17.5L15.1 23L13.9 23Z'),
    { style: 'line', line: 'M5.5 13.5L5.5 16M18.5 13.5L18.5 16M9.5 21.5L9.5 18.25M14.5 21.5L14.5 18.25', tone: 2 });
  {
    const vane = s => s ? 'M12 2.25L17.5 6.5L18.5 10L14.5 11.5L18 13L16 17.5L12.5 18.5L8 15L6.5 9Z'
      : 'M12 2.25C15.5 3.75 18 6.5 18.5 10L14.5 11.5L18 13Q17.25 16.5 12.5 18.5C8 15.5 5.5 8.5 12 2.25Z';
    add('feather', 'feather, quill, light, bird, write, soft, plume, lightweight',
      sh(vane, 1, 'M14.1 5.6Q10.4 12 11.9 18L13.4 17.6Q12.4 12 15.3 6.4Z'),
      st('M14 6.5Q10.75 13 12.5 18.5Q13 20.5 14.5 22', 2));
  }
  add('highlighter', 'highlighter, marker, mark, emphasise, pen, annotate, study, text',
    sh(Q([[7.5, 2.5], [16.5, 2.5], [16.5, 10], [14.5, 13], [9.5, 13], [7.5, 10]]), 1, 'M6 6.5L18 6.5L18 8L6 8Z'),
    { style: 'line', line: 'M7.5 7.25L16.5 7.25' },
    sh(Q([[10, 13], [14, 13], [14, 15.5], [10, 17]], .5), 1),
    bars([[5, 21, 19, 21]], 2, 3.25, 4));
}

{ /* files */
  const { J, B, Q, O, cap, sh, st, bars, R, add } = OwnC;
  add('archive', 'archive, box, storage, keep, carton, put away, backup, store',
    sh(Q([[5.5, 3.5], [18.5, 3.5], [21.25, 9], [2.75, 9]], 1), 2),
    sh(B(4, 11.5, 20, 21), 1, B(8.5, 14.25, 15.5, 17.25, .75)),
    { style: 'line', line: B(8.5, 14.75, 15.5, 17.75, .75) });
  add('clipboard', 'clipboard, board, paste, notes, checklist, form, clip, task',
    sh(B(4.5, 4.25, 19.5, 21.75, 2.5), 1, J(B(7, 2, 17, 8.5), B(8, 11.5, 16, 13.5, 1), B(8, 15.75, 13.5, 17.75, 1))),
    sh(B(9, 2, 15, 6.25), 2),
    { style: 'line', line: 'M8.5 12L15.5 12M8.5 16.5L13 16.5', tone: 2 });
  add('copy', 'copy, duplicate, clone, pages, documents, paste, files, twice',
    sh(Q([[8.5, 7], [15.5, 7], [20.5, 12], [20.5, 21.5], [8.5, 21.5]]), 2, 'M14.25 8.5L15.75 8.5L15.75 11.75L19 11.75L19 13.25L14.25 13.25Z'),
    { style: 'line', line: 'M15.5 7L15.5 12L20.5 12', tone: 2 },
    st(O([5.5, 17.5], [3.5, 17.5], [3.5, 2.5], [14, 2.5], [14, 4]), 1, B(3.5, 2.5, 14, 17.5), 2.6));
  add('sticky-note', 'sticky, note, memo, reminder, tape, paper, jot, postit',
    sh(s => s ? 'M3.5 4.5L20.5 4.5L20.5 18Q12 18 3.5 21.5Z' : 'M5 4.5L19 4.5Q20.5 4.5 20.5 6L20.5 18Q12 18 3.5 21.5L3.5 6Q3.5 4.5 5 4.5Z', 1,
      J(B(7, 3, 17, 8), B(7, 10, 17, 12, 1), B(7, 14, 13, 16, 1))),
    sh(B(9, 2.25, 15, 6.25, .75), 2),
    { style: 'line', line: 'M7.5 11L16.5 11M7.5 14.5L12.5 14.5', tone: 2 });
  add('scroll-text', 'scroll, text, document, parchment, script, terms, history, roll',
    sh(B(3, 2.5, 21, 6.5, 2), 2), sh(B(3, 17.5, 21, 21.5, 2), 2),
    sh(B(5.5, 8.5, 18.5, 15.5, 0), 1, 'M8.5 9.5L15.5 9.5L15.5 11.25L8.5 11.25ZM8.5 12.75L13.5 12.75L13.5 14.5L8.5 14.5Z'),
    { style: 'line', line: 'M9 10.5L15 10.5M9 13.5L13 13.5', tone: 2 });
  add('book', 'book, read, library, manual, novel, cover, study, literature',
    sh(B(4.5, 2.5, 19.5, 21.5, 2.5), 1, J('M7.75 1L9.25 1L9.25 23L7.75 23Z', B(11.5, 6, 17, 10.5, .75))),
    { style: 'line', line: 'M8.5 2.5L8.5 21.5' },
    sh(B(12.5, 7, 16, 9.5, .5), 2));
  add('bookmark', 'bookmark, save, ribbon, favourite, mark, later, keep, page',
    sh(Q([[5.75, 2.75], [18.25, 2.75], [18.25, 21.25], [12, 16], [5.75, 21.25]]), 1, B(8.5, 6, 15.5, 8.5, 1)),
    bars([[9.5, 7.25, 14.5, 7.25]], 2, 2.5, 3.5));
  add('paperclip', 'paperclip, attach, attachment, clip, file, office, fasten, enclose',
    st('M14 6A3.75 3.75 0 0 0 6.5 6L6.5 16.5A5.5 5.5 0 0 0 17.5 16.5L17.5 7', 1, 'M6.5 6A3.75 3.75 0 0 1 14 6L17.5 7L17.5 16.5A5.5 5.5 0 0 1 6.5 16.5Z', 2.6),
    st('M14 6L14 15.5A2 2 0 0 1 10 15.5L10 7.5', 2, undefined, 2.6));
}
