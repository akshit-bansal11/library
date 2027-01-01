/* Work and system logos, svgl group g065. */
{
  const add = (name, keys, parts) => icon({ name, src: 'own', keys, parts });
  const fit = (d, k, cx = 12, cy = 12) => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (m, x, y) => n(12 + (x - cx) * k) + ' ' + n(12 + (y - cy) * k));
  const strong = solid => ({ tone: 2, style: 'solid', tones: ['duotone'], solid });
  const mark = (d, k, tone = 1) => ({ tone, line: fit(d, k), body: fit(d, k), solid: d });

  { /* hoppscotch: a tilted planet ring with three spots */
    const ring = 'M15.02 5.96C17.67 7.13 19.37 9.7 19.43 12.57C20.99 13.79 22.54 15.51 21.82 17.12C20.65 19.74 15.17 18.42 10.42 16.3C5.67 14.19 1.01 11 2.18 8.38C2.89 6.76 5.2 6.77 7.16 7.1C9.33 5.23 12.38 4.78 15.02 5.96Z';
    const slot = 'M3.55 8.99C3.15 9.87 5.26 12.37 11.03 14.93C16.79 17.5 20.06 17.39 20.45 16.51Q20.8 15.5 17.91 13.3C16.98 12.72 14.88 11.42 12.97 10.57Q12 10 12.41 9.08Q12.8 8.2 14.31 8.12Q15 8.1 14.93 7.84C12.5 6 9 6.5 7.4 8.6Q4.2 7.6 3.55 8.99Z';
    const moon = 'M6.21 14.09C7.42 14.85 8.85 15.61 10.42 16.3C11.98 17 13.5 17.56 14.88 17.95C13.27 18.84 11.32 18.95 9.58 18.18C7.85 17.4 6.62 15.88 6.21 14.09Z';
    const spots = C(7.55, 10.85, 1) + C(11.77, 13.26, 1) + C(16.38, 14.8, 1);
    add('hoppscotch', 'hoppscotch, api client, rest, testing, planet, developer', [
      { line: fit(ring, .93), body: fit(ring, .93), solid: ring + slot },
      { tone: 2, style: 'line', line: fit(moon, .93), fill: spots },
      { tone: 2, style: 'solid', solid: moon + spots }
    ]);
  }

  { /* ibm: eight stripes */
    const runs = [
      [[2, 5.9], [6.45, 11.4], [13.1, 16.3], [18.8, 22]],
      [[2, 5.9], [6.45, 12.55], [13.1, 16.65], [18.45, 22]],
      [[3.1, 4.8], [7.55, 9.25], [10.9, 12.6], [14.2, 17], [18.15, 20.85]],
      [[3.1, 4.8], [7.55, 11.7], [14.2, 20.85]],
      [[3.1, 4.8], [7.55, 11.7], [14.2, 15.9], [16.35, 18.7], [19.15, 20.85]],
      [[3.1, 4.8], [7.55, 9.25], [10.9, 12.6], [14.2, 15.9], [16.7, 18.35], [19.15, 20.85]],
      [[2, 5.9], [6.45, 12.55], [13.1, 15.9], [17.1, 17.95], [19.15, 22]],
      [[2, 5.9], [6.45, 11.4], [13.1, 15.9], [19.15, 22]]
    ];
    const stripe = odd => runs.map((row, i) => i % 2 !== odd ? '' : row.map(([x, X]) => box(x, n(8 + i * 1.067), X, n(8.6 + i * 1.067))).join('')).join('');
    add('ibm', 'ibm, computing, enterprise, technology, stripes, company', [
      { style: 'line', fill: stripe(0) + stripe(1) },
      { style: 'solid', solid: stripe(0) },
      { style: 'solid', tone: 2, solid: stripe(1) },
      { style: 'line', tones: ['duotone'], body: box(2, 8, 22, 16) }
    ]);
  }

  { /* inngest: the i of the wordmark */
    const dot = 'M9.3 3.4Q10.2 2 12 2Q13.8 2 14.7 3.4Q15.4 4.75 14.7 6.2Q13.8 7.5 12 7.5Q10.2 7.5 9.3 6.2Q8.6 4.75 9.3 3.4Z';
    const stem = 'M9.25 8.9L14.75 8.9L14.75 22L9.25 22Z';
    add('inngest', 'inngest, queues, workflows, background jobs, serverless, i', [mark(stem, .9), mark(dot, .9, 2)]);
  }

  { /* instatus: tilted egg and swoosh */
    const egg = 'M9.44 19.91C7.66 19.21 6.18 17.9 5.29 16.21C3.2 12.29 4.68 7.42 8.6 5.33C12.42 3.3 17.13 4.65 19.31 8.34C18.28 10.73 16.64 13.25 14.47 15.6C12.87 17.33 11.15 18.78 9.44 19.91Z';
    const tail = 'M3.91 21.81C3.02 21.14 3.88 18.9 5 17.39L5.35 17.88C4.93 18.86 4.21 20.85 7.18 18.55C10.15 16.25 15.13 9.85 17.27 5.98C18.98 2.89 17.13 3.62 16.02 4.34L15.54 4.07C16.67 2.98 18.63 1.66 19.57 2.08C21.61 2.98 20.09 8.81 15.5 14.47C10.92 20.13 5.18 22.76 3.91 21.81Z';
    const back = 'M20.38 11.55C20.73 14.82 19.06 17.98 16.16 19.52Q14.7 20.3 12.99 20.45C14.03 18.51 15.43 16.52 17.15 14.63Q18.8 12.9 20.38 11.55Z';
    add('instatus', 'instatus, status page, uptime, incidents, monitoring, swoosh', [
      { line: fit(egg, .92), body: fit(egg, .92), solid: egg, cuts: [{ d: 'M12.99 20.45C14.03 18.51 15.43 16.52 17.15 14.63Q18.8 12.9 20.38 11.55L19.75 10.85Q18.1 12.3 16.45 14C14.7 15.9 13.2 18 12 20.15Z' }] },
      { tone: 2, style: 'line', line: fit(back, .92) },
      { style: 'solid', tones: ['duotone'], solid: back },
      strong(tail)
    ]);
  }

  { /* intello: three curved bands */
    const band = x => `M${x} 2C${n(x + 3.23)} 4.16 ${n(x + 5.35)} 7.83 ${n(x + 5.35)} 12C${n(x + 5.35)} 16.17 ${n(x + 3.22)} 19.84 ${x} 22L${x} 18.53C${n(x + 1.65)} 16.85 ${n(x + 2.66)} 14.54 ${n(x + 2.66)} 12C${n(x + 2.66)} 9.46 ${n(x + 1.65)} 7.15 ${x} 5.47Z`;
    const thin = x => `M${n(x + .75)} 3.6C${n(x + 3.3)} 5.8 ${n(x + 4.6)} 8.8 ${n(x + 4.6)} 12C${n(x + 4.6)} 15.2 ${n(x + 3.3)} 18.2 ${n(x + .75)} 20.4L${n(x + .75)} 18.8C${n(x + 2.4)} 17 ${n(x + 3.4)} 14.6 ${n(x + 3.4)} 12C${n(x + 3.4)} 9.4 ${n(x + 2.4)} 7 ${n(x + .75)} 5.2Z`;
    add('intello', 'intello, ai, analytics, signal, waves, arcs', [3.98, 9.33, 14.67].map((x, i) => (
      { tone: i === 1 ? 2 : 1, line: thin(x), body: band(x), solid: band(x) })));
  }

  { /* interfere: a dot matrix growing to the right */
    const cells = [[2, 11.63, .75], [4.64, 8.25, 1.5], [4.64, 14.25, 1.5], [7.16, 4.75, 2.5], [7.66, 11.25, 1.5], [7.16, 16.75, 2.5], [10.18, 7.75, 2.5], [10.18, 13.75, 2.5], [12.94, 4.5, 3], [13.2, 10.75, 2.5], [12.94, 16.5, 3], [15.96, 7.5, 3], [15.96, 13.5, 3], [18.98, 10.5, 3]];
    const set = odd => cells.filter((_, i) => i % 2 === odd).map(([x, y, s]) => box(x, y, n(x + s), n(y + s))).join('');
    add('interfere', 'interfere, dots, matrix, pixels, arrow, signal', [
      { style: 'line', fill: set(0) + set(1) },
      { style: 'line', tones: ['duotone'], body: 'M2 12L12 2L22 12L12 22Z' },
      { style: 'solid', solid: set(0) },
      { style: 'solid', tone: 2, solid: set(1) }
    ]);
  }
}
