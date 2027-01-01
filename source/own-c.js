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
      return s ? `M${p(a + 1.5, -h)}L${p(b - 1.5, -h)}L${p(b, 1.5 - h)}L${p(b, h - 1.5)}L${p(b - 1.5, h)}L${p(a + 1.5, h)}L${p(a, h - 1.5)}L${p(a, 1.5 - h)}Z`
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
      sh(Q([R(-12.5, 0), R(-8, -2.75), R(10, -2.75), R(10, 2.75), R(-8, 2.75)], 1), 1, `M${at(.25, -3)}L${at(1.75, -3)}L${at(1.75, 3)}L${at(.25, 3)}Z`),
      { style: 'line', line: `M${at(1, -2.75)}L${at(1, 2.75)}` },
      st(O(R(8.5, -2.75), R(8.5, -5.25), R(2, -5.25)), 2, undefined, 2.4));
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
    sh(Q([[5.75, 2.75], [18.25, 2.75], [18.25, 20], [12, 15.5], [5.75, 20]]), 1, B(8.5, 6, 15.5, 8.5, 1)),
    bars([[9.5, 7.25, 14.5, 7.25]], 2, 2.5, 3.5));
  add('paperclip', 'paperclip, attach, attachment, clip, file, office, fasten, enclose',
    st('M14 6A3.75 3.75 0 0 0 6.5 6L6.5 16.5A5.5 5.5 0 0 0 17.5 16.5L17.5 7', 1, 'M6.5 6A3.75 3.75 0 0 1 14 6L17.5 7L17.5 16.5A5.5 5.5 0 0 1 6.5 16.5Z', 2.6),
    st('M14 6L14 15.5A2 2 0 0 1 10 15.5L10 7.5', 2, undefined, 2.6));
}

{ /* media and sound */
  const { J, B, Q, O, cap, sh, st, bars, R, add } = OwnC;
  {
    const head = (x, y) => `M${x - 3.25} ${y}a3.25 2.6 0 1 0 6.5 0a3.25 2.6 0 1 0 -6.5 0Z`;
    add('music', 'music, notes, song, melody, tune, audio, track, beam',
      sh(head(6, 18.5), 1), sh(head(17, 16.5), 1), st('M9.25 18.5L9.25 8M20.25 16.5L20.25 6', 1, undefined, 2.4),
      sh(Q([[9.25, 5], [20.25, 2.5], [20.25, 6], [9.25, 8.5]], .5), 2));
  }
  add('vinyl', 'vinyl, record, disc, album, music, lp, turntable, player',
    sh(C(12, 12, 9.25), 1, J(C(12, 12, 4.75), 'M5.2 11.5A6.8 6.8 0 0 1 11.5 5.2L11.5 6.8A5.2 5.2 0 0 0 6.8 11.5ZM18.8 12.5A6.8 6.8 0 0 1 12.5 18.8L12.5 17.2A5.2 5.2 0 0 0 17.2 12.5Z')),
    { style: 'line', line: 'M5.75 11.5A6.25 6.25 0 0 1 11.5 5.75M18.25 12.5A6.25 6.25 0 0 1 12.5 18.25' },
    { style: 'line', line: C(12, 12, 3.25), fill: C(12, 12, 1), tone: 2 },
    { style: 'solid', solid: C(12, 12, 3.75) + C(12, 12, 1.25), tone: 2 });
  add('waveform', 'waveform, audio, sound, levels, voice, recording, equaliser, amplitude',
    bars([[3, 10, 3, 14], [12, 3, 12, 21], [21, 10.5, 21, 13.5]], 1, 3, 4.4),
    bars([[7.5, 6, 7.5, 18], [16.5, 7.5, 16.5, 16.5]], 2, 3, 4.4));
  {
    const a = 'M2 12C3.75 12 4 8 5.75 8S7.5 12 8.5 14', mid = 'M8.5 14C9.25 17 9.75 20 10.75 20C12.5 20 12.25 4 14 4C15 4 15.5 8 16 12', z = 'M16 12C16.5 15 17 16.5 18 16.5C19.75 16.5 20 12 22 12';
    add('sound-wave', 'sound, wave, signal, audio, frequency, oscillation, pitch, noise',
      st(a, 1, a + 'Z', 2.8), st(mid, 2, mid + 'Z', 2.8), st(z, 1, z + 'Z', 2.8));
  }
  {
    const driver = (name, keys, ...more) => add(name, keys,
      sh(B(2.75, 9, 6, 15, .75), 1),
      sh(s => s ? 'M6 9L12.5 3.5Q15 12 12.5 20.5L6 15Z' : 'M6 9L11.25 4.5Q12.5 3.5 13 5Q14.5 12 13 19Q12.5 20.5 11.25 19.5L6 15Z', 1),
      ...more);
    driver('volume-up', 'volume, up, louder, increase, sound, speaker, audio, plus',
      bars([[17, 12, 22, 12], [19.5, 9.5, 19.5, 14.5]], 2, 2.6, 4));
    driver('volume-down', 'volume, down, quieter, decrease, sound, speaker, audio, minus',
      bars([[17, 12, 22, 12]], 2, 2.6, 4));
    driver('volume-mute', 'volume, mute, silent, off, sound, speaker, audio, cross',
      bars([[16.75, 9.5, 21.75, 14.5], [21.75, 9.5, 16.75, 14.5]], 2, 2.6, 4));
    driver('mono', 'mono, single, channel, one, sound, speaker, audio, output',
      st(O([17, 9], [19.75, 7], [19.75, 17]), 2, cap(19.75, 7, 19.75, 17, 4.5), 2.6));
  }
}

{ /* shapes, counting, shopping */
  const { J, B, Q, O, cap, sh, st, bars, R, add } = OwnC;
  add('dot', 'dot, point, bullet, circle, spot, marker, status, small',
    { line: C(12, 12, 4), fill: C(12, 12, 4), body: C(12, 12, 8.5), solid: C(12, 12, 6.5), tone: 2 },
    { solid: C(12, 12, 9.75), tone: 1, tones: ['duotone'] });
  add('equal', 'equal, equals, same, math, result, identical, sum, sign',
    bars([[4.75, 8.5, 19.25, 8.5]], 1, 3.5, 5), bars([[4.75, 15.5, 19.25, 15.5]], 2, 3.5, 5));
  add('tally-1', 'tally, one, count, stroke, score, mark, number, single',
    bars([[12, 4, 12, 20]], 2, 3.75, 6), { style: 'solid', solid: cap(12, 4, 12, 20, 8.5), tone: 1, tones: ['duotone'] });
  add('tally-2', 'tally, two, count, strokes, score, marks, number, pair',
    bars([[8.5, 4, 8.5, 20]], 1, 3.5, 5.5), bars([[15.5, 4, 15.5, 20]], 2, 3.5, 5.5));
  add('pyramid', 'pyramid, triangle, solid, geometry, three, dimensional, egypt, shape',
    { line: Q([[12, 4], [14, 21], [2.75, 16.5]], .75), body: Q([[12, 4], [14, 21], [2.75, 16.5]], .75), tone: 1,
      solid: Q([[11.1, 4], [13, 21], [2.5, 16.75]], .75) },
    { line: Q([[12, 4], [21.25, 15.5], [14, 21]], .75), tone: 2, solid: Q([[13, 4.5], [21.75, 15.5], [14.75, 21]], .75) });
  add('cuboid', 'cuboid, box, block, brick, solid, geometry, dimensional, shape',
    sh(B(4, 9.5, 14.5, 20, .75), 1, ''),
    { line: Q([[4, 9.5], [9, 5], [19.75, 5], [14.5, 9.5]], .5), tone: 2, solid: Q([[6.5, 7.25], [9.25, 4.75], [18.75, 4.75], [15.75, 7.25]], .5) },
    { line: Q([[14.5, 9.5], [19.75, 5], [19.75, 15.5], [14.5, 20]], .5), tone: 2, solid: Q([[17, 9.25], [20.25, 6.5], [20.25, 15.25], [17, 18]], .5) });
  add('receipt', 'receipt, bill, invoice, purchase, payment, total, shop, paper',
    sh(Q([[4.75, 2.75], [19.25, 2.75], [19.25, 20.5], [16.85, 18.5], [14.4, 20.5], [12, 18.5], [9.6, 20.5], [7.15, 18.5], [4.75, 20.5]], .75), 1,
      J(B(7.5, 6.25, 16.5, 8, .5), B(7.5, 10, 16.5, 11.75, .5), B(11.5, 13.75, 16.5, 16, .5))),
    { style: 'line', line: 'M8 7L16 7M8 11L16 11' },
    { style: 'line', line: 'M12 15L16 15', tone: 2 },
    { style: 'solid', solid: B(11.5, 13.75, 16.5, 16, .5), tone: 2, tones: ['duotone'] });
  add('tag', 'tag, price, label, sale, discount, category, shop, offer',
    sh(Q([[2.5, 12], [8.25, 5.25], [21.25, 5.25], [21.25, 18.75], [8.25, 18.75]]), 1, J(C(8.5, 12, 2), B(12.5, 11, 18, 13, 1))),
    { line: C(8.5, 12, 1.5), tone: 2 },
    { style: 'line', line: 'M13 12L17.5 12', tone: 2 },
    { style: 'solid', solid: B(12.5, 11, 18, 13, 1), tone: 2, tones: ['duotone'] });
}

{ /* text, code, tools and objects */
  const { J, B, Q, O, cap, sh, st, bars, R, add } = OwnC;
  {
    const zero = (x, y, t) => st(B(x, y, x + 5, y + 7.5, 2.5), t, B(x, y, x + 5, y + 7.5, 2.5), 2.8);
    const one = (x, y, t) => st(O([x - 2.25, y + 2], [x, y], [x, y + 7.5]), t, cap(x, y, x, y + 7.5, 4.5), 2.8);
    add('binary', 'binary, ones, zeros, code, data, digital, bits, machine',
      one(7.5, 3.75, 2), zero(13.5, 3.75, 1), zero(5, 13.75, 1), one(17, 13.75, 2));
  }
  add('git-branch', 'git, branch, fork, version, code, repository, split, merge',
    st('M7 17.5L17 17.5', 1, undefined, 2.6), st('M8 17.5C13.5 17.5 10.5 6.5 16.5 6.5', 1, 'M8 17.5C13.5 17.5 10.5 6.5 16.5 6.5L19 17.5Z', 2.6),
    sh(C(4.75, 17.5, 2.5), 2), sh(C(19.25, 17.5, 2.5), 2), sh(C(19.25, 6.5, 2.5), 2));
  add('bug', 'bug, beetle, insect, error, defect, debug, issue, fault',
    sh(s => s ? 'M7 9L17 9L18 12L18 18L15 21L9 21L6 18L6 12Z' : 'M7 9L17 9Q18 11 18 14.5C18 18.5 15.5 21.25 12 21.25S6 18.5 6 14.5Q6 11 7 9Z', 1, 'M11.25 11.5L12.75 11.5L12.75 23L11.25 23Z'),
    { style: 'line', line: 'M12 9L12 21.25' },
    sh(s => s ? 'M8.75 9L8.75 5L15.25 5L15.25 9Z' : 'M8.75 9C8.75 3.75 15.25 3.75 15.25 9Z', 2),
    st('M9.5 4.75L7.5 2.25M14.5 4.75L16.5 2.25M6 12L2.75 10M6 15.5L2.25 15.5M6.75 18.5L3.5 21.25M18 12L21.25 10M18 15.5L21.75 15.5M17.25 18.5L20.5 21.25', 2, undefined, 2.2));
  {
    const head = s => {
      const pts = [[-11, 0], [-9.5, -3.5], [-5.5, -3.5], [-4, -1.6], [4.5, -1.6], [6, -4.25], [9.5, -4.5], [11, -2.75], [7.5, -1.5], [7.5, 1.5], [11, 2.75], [9.5, 4.5], [6, 4.25], [4.5, 1.6], [-4, 1.6], [-5.5, 3.5], [-9.5, 3.5]];
      return P(pts.map(p => R(...p)), s ? 0 : 1);
    };
    const eye = C(...R(-7.5, 0), 1.25);
    add('wrench', 'wrench, spanner, repair, fix, tool, settings, maintenance, mechanic',
      sh(head, 1, eye), { style: 'line', line: eye, tone: 2 },
      { style: 'solid', solid: C(...R(-7.5, 0), 1.25), tone: 2, tones: ['duotone'] });
  }
  add('calculator', 'calculator, math, sum, numbers, compute, accounting, keypad, count',
    sh(B(4.5, 2.5, 19.5, 21.5, 2.5), 1, J(B(7, 5, 17, 9.5, .5), C(8.5, 13.25, 1.25), C(12, 13.25, 1.25), C(8.5, 17.5, 1.25), C(12, 17.5, 1.25), B(14.75, 12, 17.25, 18.75, .75))),
    { style: 'line', line: B(7.5, 5.5, 16.5, 9, .75), tone: 2 },
    { style: 'line', line: 'M8.5 13.25L8.6 13.25M12 13.25L12.1 13.25M8.5 17.5L8.6 17.5M12 17.5L12.1 17.5M15.75 13.25L15.75 17.5' },
    { style: 'solid', solid: B(7, 5, 17, 9.5, .5), tone: 2, tones: ['duotone'] });
  {
    const bulb = s => s ? 'M9.5 2.75L14.5 2.75L14.5 9L18.5 12.5L18.5 18L14.75 21.25L9.25 21.25L5.5 18L5.5 12.5L9.5 9Z'
      : 'M9.5 2.75L14.5 2.75L14.5 9C17 10 18.75 12.25 18.75 14.75C18.75 18.5 15.75 21.25 12 21.25S5.25 18.5 5.25 14.75C5.25 12.25 7 10 9.5 9Z';
    const liquid = 'M7.5 14Q9.75 12.5 12 14T16.5 14C17 17 15 19 12 19S7 17 7.5 14Z';
    add('flask', 'flask, lab, chemistry, science, experiment, test, liquid, research',
      sh(bulb, 1, liquid),
      { style: 'line', line: 'M8 2.75L16 2.75' },
      { style: 'line', line: 'M5.5 14.5Q8.75 12.5 12 14.5T18.5 14.5', tone: 2 },
      { style: 'solid', solid: 'M8.5 14.75Q10.25 13.75 12 14.75T15.5 14.75C15.5 16.75 14 18 12 18S8.5 16.75 8.5 14.75Z', tone: 2 },
      { style: 'solid', solid: B(8, 1.75, 16, 3.75, .75) });
  }
  add('bulb', 'bulb, light, idea, lamp, tip, hint, bright, inspiration',
    sh(s => s ? 'M9 16L9 14L5.5 11L5.5 6L9 2.5L15 2.5L18.5 6L18.5 11L15 14L15 16Z' : 'M9 16C9 13.5 5.5 12.5 5.5 9A6.5 6.5 0 0 1 18.5 9C18.5 12.5 15 13.5 15 16Z', 1,
      'M8.5 8.75L9.75 7.5L12 9.75L14.25 7.5L15.5 8.75L12.9 11.35L12.9 17L11.1 17L11.1 11.35Z'),
    { style: 'line', line: 'M9.5 8.75L12 11.25L14.5 8.75M12 11.25L12 16', tone: 2 },
    { style: 'solid', solid: 'M9.25 8.75L9.75 8.25L12 10.5L14.25 8.25L14.75 8.75L12.5 11L12.5 15L11.5 15L11.5 11Z', tone: 2, tones: ['duotone'] },
    bars([[9.25, 18.75, 14.75, 18.75], [10.5, 21.75, 13.5, 21.75]], 2, 2, 2.5));
  add('scale', 'scale, weigh, weight, balance, kitchen, measure, mass, dial',
    bars([[4.5, 3.25, 19.5, 3.25]], 2, 2.75, 3.75), st('M12 3.25L12 8', 1, undefined, 2.5),
    sh(Q([[7, 8], [17, 8], [20.5, 21.25], [3.5, 21.25]], 2), 1, C(12, 15, 4)),
    { style: 'line', line: C(12, 15, 3.5) },
    { style: 'line', line: 'M12 15L14 13', tone: 2 },
    { style: 'solid', solid: cap(12, 15, 14, 13, 1.75), tone: 2 });
}
