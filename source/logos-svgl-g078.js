/* Work and system logos, svgl group g078. */
{
  const add = (name, keys, parts) => icon({ name, src: 'own', keys, parts });
  const fit = (d, k, cx = 12, cy = 12) => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (m, x, y) => n(12 + (x - cx) * k) + ' ' + n(12 + (y - cy) * k));
  const strong = solid => ({ tone: 2, style: 'solid', tones: ['duotone'], solid });

  { /* trustpilot: the star with its dark nick */
    const star = [[6.79, 11.29], [4.96, 11.29], [4.4, 9.55], [3.83, 11.29], [2, 11.29], [3.48, 12.36], [2.91, 14.1], [4.39, 13.02], [5.87, 14.1], [5.31, 12.36]];
    const at = k => star.map(([x, y]) => [n(12 + (x - 4.395) * k), n(12 + (y - 11.825) * k)]);
    const nick = k => fit('M5.44 12.75L5.31 12.36L4.4 13.02Z', k, 4.395, 11.825);
    const rim = s => P(at(s ? 3.15 : 3.55), s ? 0 : .5);
    add('trustpilot', 'trustpilot, reviews, rating, star, feedback, trust', [
      { line: rim, body: rim },
      { style: 'solid', tones: ['normal'], solid: s => P(at(4.17), s ? 0 : .3) + nick(4.17) },
      { style: 'solid', tones: ['duotone'], solid: s => P(at(4.17), s ? 0 : .3) },
      { tone: 2, style: 'line', fill: nick(3.7) },
      strong(nick(4.17))
    ]);
  }

  { /* typesense: t, s and a text cursor */
    const t = s => P([[4.4, 5.8], [4.4, 18.2], [7, 18.2]], s ? 0 : 1.6, false) + L([2.75, 9], [7.2, 9]);
    const ess = 'M16 9.7Q14.5 9 13 9Q10.4 9.1 10.4 11.2Q10.4 12.6 12.5 13.4Q15.5 14.4 15.5 16Q15.4 18.1 12.6 18.1Q11 18.1 9.2 17.2';
    const bar = 'M21.25 2.75L21.25 21.25';
    add('typesense', 'typesense, search engine, database, instant search, ts, api', [
      { line: t, solid: t, width: 1.6 },
      { line: ess, solid: ess, width: 2.05 },
      { tone: 2, line: bar, solid: bar, width: 1.55 },
      { style: 'line', tones: ['duotone'], body: C(4.8, 12, 2.4) + C(13, 13.6, 3.5) }
    ]);
  }

  { /* uber: the U of the wordmark */
    const d = 'M7.4 8.53L7.4 15.35L6.39 15.35L6.39 14.72Q5.7 15.47 4.58 15.47C3 15.47 2 14.4 2 12.8L2 8.53L3.02 8.53L3.02 12.74C3.02 13.9 3.7 14.55 4.7 14.55C5.7 14.55 6.38 13.8 6.38 12.74L6.38 8.53Z';
    const u = fit(d, 2.88, 4.7, 12), rim = fit(d, 2.76, 4.7, 12);
    add('uber', 'uber, ride, taxi, transport, delivery, u', [
      { line: rim, body: rim, solid: u },
      strong(fit('M7.4 8.53L7.4 15.35L6.39 15.35L6.39 8.53Z', 2.88, 4.7, 12))
    ]);
  }

  { /* ubuntu: circle of friends */
    const at = (r, deg) => `${n(12 + r * Math.cos(deg * Math.PI / 180))} ${n(12 + r * Math.sin(deg * Math.PI / 180))}`;
    const spans = [[4.2, 47], [73, 115.8], [124.2, 167], [193, 235.8], [244.2, 287], [313, 355.8]];
    const sector = ([a, b]) => `M${at(5.8, a)}A5.8 5.8 0 0 1 ${at(5.8, b)}L${at(3.9, b)}A3.9 3.9 0 0 0 ${at(3.9, a)}Z`;
    const arcs = spans.map(([a, b]) => `M${at(4.85, a)}A4.85 4.85 0 0 1 ${at(4.85, b)}`).join('');
    const dots = [60, 180, 300].map(d => C(n(12 + 6.8 * Math.cos(d * Math.PI / 180)), n(12 + 6.8 * Math.sin(d * Math.PI / 180)), 1.33)).join('');
    const white = spans.map(sector).join('') + dots;
    const rim = C(12, 12, 9.25);
    add('ubuntu', 'ubuntu, linux, canonical, operating system, distro, circle of friends', [
      { line: rim, body: rim, solid: C(12, 12, 10) + white },
      { tone: 2, style: 'line', line: arcs, fill: dots },
      strong(white)
    ]);
  }

  { /* udacity: double walled U */
    const solid = 'M8.65 2L2 5.85L2 14.65C2 18.7 5.25 22 9.3 22Q11.3 22 13 21.05L18.4 17.95C20.55 16.8 22 14.6 22 12L22 2.8L20.7 2.05L15 5.1L15 14.7Q15 16 14.4 17.3Q11.9 16.75 10.85 14.95Q10 13.7 10 12L10 2.8ZM11.9 20.1Q10.7 20.65 9.5 20.65C6.1 20.65 3.5 17.9 3.5 14.65L3.5 6.6L8.5 3.55L8.5 12C8.5 15.2 10.85 17.9 13.85 18.55Q13.05 19.6 11.9 20.1ZM20.4 13.1C20 15.3 18.2 16.9 16 17.2Q16.5 16.1 16.5 14.7L16.5 5.85L20.5 3.55L20.5 12Q20.5 12.55 20.4 13.1Z';
    const lines = 'M9.25 3L2.75 6.3L2.75 14.65C2.75 18.4 5.7 21.3 9.3 21.3Q11 21.3 12.6 20.4L18 17.3C20 16.2 21.25 14.2 21.25 12L21.25 2.9L15.75 5.6L15.75 14.7Q15.75 16.4 14.9 17.9C11.8 17.4 9.25 15 9.25 12Z';
    add('udacity', 'udacity, online courses, education, nanodegree, learning, u', [
      { style: 'line', body: lines, line: lines },
      { style: 'solid', solid },
      strong('M22 2.8L20.7 2.05L15 5.1L15 14.7Q15 16 14.4 17.3L13 21.05L18.4 17.95C20.55 16.8 22 14.6 22 12Z')
    ]);
  }

  { /* udemy: the roof and the u */
    const at = (d, k = 3.3) => fit(d, k, 3.555, 11.26);
    const roof = 'M5.11 10.03L3.55 9.14L2 10.03L2 9.14L3.55 8.24L5.11 9.14Z';
    const u = 'M2 10.79L2.81 10.79L2.81 12.77C2.8 13.2 3.1 13.53 3.55 13.53C4 13.53 4.29 13.2 4.29 12.76L4.29 10.79L5.11 10.79L5.11 12.81C5.11 13.7 4.5 14.27 3.55 14.27C2.6 14.27 2 13.7 2 12.83Z';
    add('udemy', 'udemy, online courses, education, learning, teaching, u', [
      { tone: 2, line: at(roof, 3.1), body: at(roof, 3.1), solid: at(roof) },
      { line: at(u, 3.15), body: at(u, 3.15), solid: at(u) }
    ]);
  }
}
