/* Social and media logos (batch 1), redrawn in this library's style. */
{
  const R = (s, r) => s ? 0 : r;
  const bar = (ax, ay, bx, by, w, s) => {
    const h = w / 2, l = Math.hypot(bx - ax, by - ay), ux = (by - ay) / l * h, uy = (ax - bx) / l * h;
    const [x1, y1, x2, y2, x3, y3, x4, y4] = [ax + ux, ay + uy, bx + ux, by + uy, bx - ux, by - uy, ax - ux, ay - uy].map(n);
    return s ? `M${x1} ${y1}L${x2} ${y2}L${x3} ${y3}L${x4} ${y4}Z`
      : `M${x1} ${y1}L${x2} ${y2}A${h} ${h} 0 0 1 ${x3} ${y3}L${x4} ${y4}A${h} ${h} 0 0 1 ${x1} ${y1}Z`;
  };

  { /* arc-dev: disc with the curved wing mark cut out */
    const ring = C(12, 12, 9.25);
    const wing = s => s
      ? 'M5.02 12.35C7.6 11.7 9.4 12.9 10.05 15.2C10.25 15.95 10.65 15.95 10.85 15.1C11.75 11.7 14.8 9.2 19.05 10.0'
      : 'M5.4 12.25C7.7 11.75 9.35 12.85 10 15.2C10.2 16 10.65 16 10.85 15.15C11.75 11.75 14.8 9.25 18.7 9.9';
    const swoosh = 'M17.65 8.85C18.5 8.95 19.35 9.2 19.35 9.25L18.85 10.8C17.8 10.45 16.75 10.4 15.9 10.55C13.45 11.05 11.55 13.1 11.3 15.6C11.15 16.8 9.75 16.85 9.6 15.9C9.4 14.5 8.65 13.5 7.4 13.1C6.6 12.85 5.8 12.95 5.25 13.1L4.8 11.55C5.7 11.25 6.85 11.2 7.8 11.45C8.8 11.75 9.6 12.35 10.25 13.15C11.55 10.4 14.6 8.55 17.65 8.85Z';
    icon({
      name: 'arc-dev', src: 'own', keys: 'arc, remote, jobs, developer, hiring, tech, talent, career',
      parts: [
        { line: ring, body: ring, solid: C(12, 12, 10) + swoosh },
        { style: 'line', tone: 2, line: wing },
        { style: 'solid', tone: 2, tones: ['duotone'], solid: swoosh }
      ]
    });
  }

  { /* carrd: circular badge with folded two-page card */
    const ring = C(12, 12, 9.25);
    const card = s => P([[7.1, 6.2], [13.75, 9.2], [17.1, 7.8], [17.1, 15.65], [10.5, 18.7], [10.5, 15.6], [7.1, 14.1]], R(s, .25)) +
      (s
        ? 'M7.65 6.95L13.1 9.55L11.75 10.2L8.6 8.9V9.4L10.5 10.15V11.25L8.6 10.6V11.1L10.5 11.85V13L8.6 12.35V12.85L10.5 13.6V15L7.65 13.8Z'
        : 'M7.65 6.95L13.1 9.55L11.75 10.2L8.95 8.9Q8.6 8.9 8.6 9.2Q8.6 9.4 8.9 9.5L10.5 10.15V11.25L8.95 10.6Q8.6 10.6 8.6 10.9Q8.6 11.1 8.9 11.2L10.5 11.85V13L8.95 12.35Q8.6 12.35 8.6 12.65Q8.6 12.85 8.9 12.95L10.5 13.6V15L7.65 13.8Z') +
      'M11.05 11.1L16.55 8.5V15.4L11.05 18Z' +
      [12.1, 13.85, 15.6].map(y => bar(12.2, y, 15.4, n(y - 1.5), .55, s)).join('');
    const leftLines = (s, b) => b ? '' : L([8.8, 9.7], [10.3, 10.35]) + L([8.8, 12.1], [10.3, 12.75]);
    const rightLines = (s, b) => b ? L([12.8, 14.0], [15.2, 12.9])
      : L([12.6, 12.55], [15.4, 11.2]) + L([12.6, 15.25], [15.4, 13.9]);
    icon({
      name: 'carrd', src: 'own', keys: 'carrd, website, builder, landing page, profile, portfolio, one page, card',
      parts: [
        { line: ring, body: ring, solid: s => C(12, 12, 10) + card(s) },
        { style: 'line', tone: 2, line: s => P([[10.8, 10.6], [17.2, 7.8], [17.2, 15.5], [10.8, 18.4]], R(s, .3)) + P([[13.2, 9.4], [6.8, 6.4], [6.8, 13.8], [10.8, 15.5]], R(s, .3), false) },
        { style: 'line', tone: 2, line: leftLines },
        { style: 'line', tone: 2, line: rightLines },
        { style: 'solid', tone: 2, tones: ['duotone'], solid: card }
      ]
    });
  }

  { /* daily-dev: interlocking chevrons and diagonal ribbon */
    const diamonds = s => P([[3.17, 12], [7.59, 7.59], [12, 12], [7.59, 16.41]], R(s, .7)) +
      P([[12, 12], [16.41, 7.59], [20.83, 12], [16.41, 16.41]], R(s, .7));
    const rightSolid = s => s
      ? 'M19.17 12L16.97 9.8L18.07 7.59L22.48 12L17.24 17.24L15.59 15.59Z'
      : 'M19.17 12L16.97 9.8L18.07 7.59L21.66 11.18C22.11 11.63 22.11 12.38 21.66 12.83L17.24 17.25C16.78 17.68 16.06 17.68 15.61 17.23C15.16 16.78 15.15 16.05 15.59 15.59Z';
    const leftSolid = s => s
      ? 'M16.41 5.93L18.07 7.59L7.59 18.07L5.93 16.41ZM11.45 9.79L9.79 11.45L7.59 9.24L4.83 12L7.03 14.21L5.93 16.42L1.52 12L7.59 5.93Z'
      : 'M15.59 6.76C16.05 6.3 16.79 6.3 17.24 6.76L18.07 7.59L8.41 17.24C7.95 17.7 7.22 17.7 6.76 17.24L5.93 16.42ZM11.45 9.79L9.79 11.45L7.59 9.24L4.83 12L7.03 14.21L5.93 16.42L2.34 12.83C1.89 12.37 1.89 11.63 2.34 11.17L6.76 6.76C7.22 6.3 7.95 6.3 8.41 6.76Z';
    icon({
      name: 'daily-dev', src: 'own', keys: 'daily dev, developers, news, feed, programming, articles, community, tech',
      parts: [
        { style: 'line', body: diamonds },
        { style: 'line', line: s => P([[18.1, 9.3], [20.83, 12], [16.41, 16.41]], R(s, .8), false) },
        { style: 'line', tone: 2, line: s => P([[10.4, 10.4], [7.59, 7.59], [3.17, 12], [7.59, 16.41], [16.41, 7.59]], R(s, .8), false) },
        { style: 'solid', solid: rightSolid },
        { style: 'solid', tone: 2, solid: leftSolid }
      ]
    });
  }

  { /* developer-student-club: four angled pills forming < > */
    const chev = left => s => {
      const d = s
        ? 'M8.225 6.832L9.975 9.268L6.172 12L9.975 14.732L8.225 17.168L1.028 12Z'
        : 'M8.225 6.832A1.5 1.5 0 0 1 9.975 9.268L6.172 12L9.975 14.732A1.5 1.5 0 0 1 8.225 17.168L2.725 13.218A1.5 1.5 0 0 1 2.725 10.782Z';
      if (left) return d;
      return d.replace(/A1\.5 1\.5 0 0 1/g, 'A1.5 1.5 0 0 0')
        .replace(/([ML]|0 0 0 )([\d.]+) ([\d.]+)/g, (_, p, x, y) => `${p}${n(24 - +x)} ${y}`);
    };
    const pill = (ax, ay, bx, by, s) => bar(ax, ay, bx, by, 3, s);
    icon({
      name: 'developer-student-club', src: 'own', keys: 'google, gdsc, student, developer, club, community, campus, code',
      parts: [
        { style: 'line', body: s => chev(true)(s) + chev(false)(s) },
        { style: 'line', line: s => P([[9.1, 8.05], [3.6, 12], [9.1, 15.95]], R(s, .4), false) },
        { style: 'line', tone: 2, line: s => P([[14.9, 8.05], [20.4, 12], [14.9, 15.95]], R(s, .4), false) },
        { style: 'solid', tones: ['normal'], solid: s => chev(true)(s) + chev(false)(s) },
        { style: 'solid', tones: ['duotone'], tone: 1, solid: s => pill(3.6, 12, 9.1, 8.05, s) + pill(20.4, 12, 14.9, 15.95, s) },
        { style: 'solid', tones: ['duotone'], tone: 2, solid: s => pill(3.6, 12, 9.1, 15.95, s) + pill(20.4, 12, 14.9, 8.05, s) }
      ]
    });
  }

  { /* devto: DEV block letters */
    const dLine = s => s ? 'M2.95 8H5.2L6.75 9.6V14.4L5.2 16H2.95Z' : 'M2.95 8H4.8Q6.75 8 6.75 10V14Q6.75 16 4.8 16H2.95Z';
    const eLine = s => s ? 'M13.55 8H9.55V16H13.55M9.55 12H12.3' : 'M12.8 8H10.1Q9.55 8 9.55 8.55V15.45Q9.55 16 10.1 16H12.8M9.55 12H11.6';
    const vLine = s => s ? 'M15.6 7.1L18.3 15.2L21 7.1' : 'M15.6 7.8L18.3 15.9L21 7.8';
    const dSolid = s => s
      ? 'M2 7.1H5.5L7.6 9.3V14.7L5.5 16.9H2ZM3.85 8.9H5.1L5.95 9.8V14.2L5.1 15.1H3.85Z'
      : 'M2 7.1H4.8C6.9 7.1 7.6 8.8 7.6 9.9V14.1C7.6 15.2 6.9 16.9 4.8 16.9H2ZM3.85 8.9H4.9C5.5 8.9 5.95 9.35 5.95 9.95V14.1C5.95 14.65 5.5 15.1 4.9 15.1H3.85Z';
    const eSolid = s => s
      ? 'M8.65 7.1H13.6V8.85H10.4V11.1H12.35V12.85H10.4V15.15H13.6V16.9H8.65Z'
      : 'M9.85 7.1H13.6V8.85H10.4V11.1H12.35V12.85H10.4V15.15H13.6V16.9H9.9Q8.65 16.9 8.65 15.75V8.3Q8.65 7.1 9.85 7.1Z';
    const vSolid = s => s
      ? 'M14.65 7.1H16.55L18.3 13.85L20.05 7.1H22L19.1 16.9H17.5Z'
      : 'M14.65 7.1H16.55L18.3 13.85L20.05 7.1H22L19.7 15.7C18.95 17.5 17.55 17.15 16.9 15.7Z';
    icon({
      name: 'devto', src: 'own', keys: 'dev, devto, community, blog, developers, articles, writing, coding',
      parts: [
        { style: 'line', tone: 2, line: dLine, body: dLine },
        { style: 'line', line: eLine },
        { style: 'line', tone: 2, line: vLine },
        { style: 'solid', tone: 2, solid: dSolid },
        { style: 'solid', solid: eSolid },
        { style: 'solid', tone: 2, solid: vSolid }
      ]
    });
  }

  { /* dribbble: basketball ring with three curved seams */
    const ring = C(12, 12, 9.25);
    const quadBand = (a, b, c, w) => {
      const h = w / 2, pts = Array.from({ length: 15 }, (_, i) => {
        const t = .03 + .94 * i / 14, u = 1 - t;
        return [0, 1].map(j => u * u * a[j] + 2 * u * t * b[j] + t * t * c[j]);
      });
      const nrm = (p, q) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [-(q[1] - p[1]) / l, (q[0] - p[0]) / l]; };
      const side = k => pts.map((p, i) => {
        const u = i ? nrm(pts[i - 1], p) : nrm(p, pts[1]), v = i < pts.length - 1 ? nrm(p, pts[i + 1]) : u;
        const m = k * h / Math.max(1 + u[0] * v[0] + u[1] * v[1], .5);
        return [n(p[0] + (u[0] + v[0]) * m), n(p[1] + (u[1] + v[1]) * m)];
      });
      return P([...side(1), ...side(-1).reverse()]);
    };
    const s1 = [[7.85, 3.75], [19.8, 9.8], [14.6, 20.9]];
    const s2 = [[3.7, 7.95], [11.0, 12.2], [18.3, 5.25]];
    const s3 = [[7.85, 20.3], [11.4, 10.5], [21.25, 11.65]];
    const qPath = ([a, b, c]) => `M${a[0]} ${a[1]}Q${b[0]} ${b[1]} ${c[0]} ${c[1]}`;
    icon({
      name: 'dribbble', src: 'own', keys: 'dribbble, design, portfolio, showcase, basketball, shots, ui, creative',
      parts: [
        { style: 'line', line: ring, body: ring },
        { style: 'line', tone: 2, line: [s1, s2, s3].map(qPath).join('') },
        { style: 'solid', tones: ['duotone'], tone: 1, solid: C(12, 12, 8.4) },
        { style: 'solid', tone: 2, solid: C(12, 12, 10) + C(12, 12, 8.35) },
        { style: 'solid', tone: 2, solid: quadBand(...s1, 1.65) },
        { style: 'solid', tone: 2, solid: quadBand(...s2, 1.65) + quadBand(...s3, 1.65) }
      ]
    });
  }
}
