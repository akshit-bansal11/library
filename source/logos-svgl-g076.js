/* Work and system logos, svgl group g076. */
{
  const add = (name, keys, parts) => icon({ name, src: 'own', keys, parts });
  const fit = (d, k, cx = 12, cy = 12) => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (m, x, y) => n(12 + (x - cx) * k) + ' ' + n(12 + (y - cy) * k));
  const strong = solid => ({ tone: 2, style: 'solid', tones: ['duotone'], solid });
  const poly = (pts, k = 1, r = .5) => s => P(pts.map(([x, y]) => [n(12 + (x - 12) * k), n(12 + (y - 12) * k)]), s ? 0 : r);

  { /* snapchat: ghost on a soft square */
    const ghost = 'M12 5.15C14.7 5.15 15.75 7.2 15.9 8.2Q16.05 9.3 15.9 10.75Q16.4 11.1 17 10.75Q17.8 10.6 17.8 11.15Q17.7 11.6 16.9 11.85Q15.85 12.2 16.05 12.9Q17.15 15.3 19.3 15.75Q19.4 16.4 17.4 16.65L17.15 17.45Q16.9 17.7 15.8 17.45Q14.9 17.4 14.1 18.1Q13.1 18.9 12 18.85Q10.9 18.9 9.9 18.1Q9.1 17.4 8.2 17.45Q7.1 17.7 6.85 17.45L6.6 16.65Q4.6 16.4 4.7 15.75Q6.85 15.3 7.95 12.9Q8.15 12.2 7.1 11.85Q6.3 11.6 6.2 11.15Q6.2 10.6 7 10.75Q7.6 11.1 8.1 10.75Q7.95 9.3 8.1 8.2C8.25 7.2 9.3 5.15 12 5.15Z';
    const rim = s => box(2.75, 2.75, 21.25, 21.25, s ? 0 : 4.25);
    add('snapchat', 'snapchat, snap, ghost, social, camera, messaging', [
      { line: rim, body: rim, solid: s => box(2, 2, 22, 22, s ? 0 : 5) + ghost },
      strong(ghost),
      { tone: 2, style: 'line', fill: fit(ghost, .9) }
    ]);
  }

  { /* spinnaker: two sails */
    const a = 'M4.84 16.75C11.5 17.4 16.9 13.45 18.2 11.75C19.55 10.1 17.5 2 17.5 2C15.3 7.4 11.3 15.6 4.84 16.75Z';
    const b = 'M7.9 14.6C11.85 14.75 14.85 12.25 15.6 11.25C16.3 10.2 15.2 5.6 15.2 5.6C14.1 8.8 11.05 13.45 7.9 14.6Z';
    const big = d => fit(d, 1.35, 11.75, 9.4), small = d => fit(d, 1.25, 11.75, 9.4);
    add('spinnaker', 'spinnaker, continuous delivery, deploy, sail, devops, cloud', [
      { line: (s, b) => fit(a, s ? (b ? .9 : 1.05) : 1.25, 11.75, 9.4), body: small(a), solid: big(a) + big(b) },
      strong(big(b)),
      { tone: 2, style: 'line', fill: fit(b, 1.15, 11.75, 9.4) }
    ]);
  }

  { /* stackblitz: bolt */
    const bolt = [[11, 13.82], [5.03, 13.82], [15.94, 2], [13, 10.18], [18.97, 10.18], [8.06, 22]];
    add('stackblitz', 'stackblitz, online ide, bolt, lightning, web development, editor', [
      { line: poly(bolt, .9), body: poly(bolt, .9), solid: poly(bolt, 1, .3) },
      strong(poly([[5.03, 13.82], [15.94, 2], [13, 10.18], [11, 13.82]], 1, 0))
    ]);
  }

  { /* stately: open diamond, chevron and dot */
    const at = (d, k = 3.67) => fit(d, k, 4.28, 12);
    const dot = C(n(12 + (5.15 - 4.28) * 3.67), n(12 + (9.84 - 12) * 3.67), 2.05);
    const upper = 'M6.5 12.3L3.49 9.28Q2.85 10.05 3.49 10.86L4.99 12.36Q5.05 12.44 4.99 12.52L4.36 13.15Q4.28 13.2 4.2 13.15L3.57 12.52Q3.5 12.44 3.57 12.36Q4.1 11.7 3.48 11.16L3.33 11.02L2.06 12.29Q1.95 12.44 2.06 12.59L4.12 14.65Q4.28 14.8 4.43 14.65L6.5 12.6Q6.65 12.44 6.5 12.3Z';
    add('stately-ai', 'stately, state machines, statecharts, xstate, logic, ai', [
      { line: at(upper, 3.45), body: at(upper, 3.45), solid: at(upper) },
      { tone: 2, line: dot, body: dot, solid: dot }
    ]);
  }

  { /* storybook: book with an S and a bookmark */
    const book = 'M4.6 20.45L3.95 3.9Q3.95 2.95 4.9 2.9L18.95 2Q19.95 2 20.05 3L20.05 21Q20 22 19 22L5.55 21.4Q4.65 21.35 4.6 20.45Z';
    const mark = 'M15.83 4.46L15.92 2.15L17.85 2L17.93 4.4L16.95 3.92L16.07 4.58Z';
    const s = 'M13.36 9.54C13.36 9.93 16 9.74 16.35 9.47C16.35 6.8 14.92 5.4 12.3 5.4C9.69 5.4 8.22 6.82 8.22 8.96C8.22 12.67 13.23 12.74 13.23 14.77C13.23 15.34 12.95 15.68 12.34 15.68C11.54 15.68 11.23 15.27 11.26 13.88C11.26 13.58 8.22 13.49 8.13 13.88C7.9 17.24 9.98 18.21 12.38 18.21C14.7 18.21 16.52 16.97 16.52 14.73C16.52 10.75 11.43 10.86 11.43 8.89C11.43 8.09 12.02 7.98 12.38 7.98C12.75 7.98 13.42 8.05 13.36 9.54Z';
    const rim = fit(book, .925);
    add('storybook', 'storybook, components, ui library, documentation, book, frontend', [
      { line: rim, body: rim, solid: book + mark + s },
      strong(s + mark),
      { tone: 2, style: 'line', fill: fit(s, .92) }
    ]);
  }

  { /* sublime text: folded ribbon */
    const all = [[19.7, 2], [19.7, 7.3], [8.75, 10.75], [19.7, 12], [19.7, 17.2], [4.3, 22], [4.3, 16.7], [15.25, 13.25], [4.3, 12], [4.3, 6.75]];
    add('sublime-text', 'sublime text, code editor, programming, s, ribbon, development', [
      { line: poly(all, .93), body: poly(all, .93), solid: poly(all) },
      strong(poly([[4.3, 6.9], [19.7, 11.7], [19.7, 17.1], [15.25, 13.25], [4.3, 12]]))
    ]);
  }
}
