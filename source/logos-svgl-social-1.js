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

{ /* Social and media logos (batch 2), redrawn in this library's style. */
  const R = (s, r) => s ? 0 : r;

  { /* hashnode: rounded diamond ring with circular centre hole */
    const diamond = k => {
      const r = n(4.7 - k), a = n(6.7 - r * .7071), b = n(12 - r * .7071), A = n(24 - a), B = n(24 - b);
      return `M${a} ${b}A${r} ${r} 0 0 0 ${a} ${B}L${b} ${A}A${r} ${r} 0 0 0 ${B} ${A}L${A} ${B}A${r} ${r} 0 0 0 ${A} ${b}L${B} ${a}A${r} ${r} 0 0 0 ${b} ${a}Z`;
    };
    const hole = r => `M${n(12 - r)} 12a${r} ${r} 0 1 1 ${n(2 * r)} 0a${r} ${r} 0 1 1 ${n(-2 * r)} 0Z`;
    icon({
      name: 'hashnode', src: 'own', keys: 'hashnode, blogging, developers, articles, community, writing, publishing, tech',
      parts: [
        { line: (_, b) => diamond(b ? 1.25 : .75), body: (_, b) => diamond(b ? 1.25 : .75) + hole(b ? 4.1 : 4.03), solid: diamond(0) + C(12, 12, 3.28) },
        { style: 'line', tone: 2, line: (_, b) => C(12, 12, b ? 4.1 : 4.03) },
        { style: 'solid', tone: 2, tones: ['duotone'], solid: C(12, 12, 3.28) }
      ]
    });
  }

  { /* infojobs: rounded square tile with slanted IJ monogram */
    const tileLine = (s, b) => box(b ? 3.25 : 2.75, b ? 3.25 : 2.75, b ? 20.75 : 21.25, b ? 20.75 : 21.25, R(s, b ? 2.1 : 2.6));
    const tileSolid = s => box(2, 2.14, 22, 21.86, R(s, 3.35));
    const ijSolid = s => P([[9.42, 6.31], [11.43, 6.31], [10.39, 15.25], [8.38, 15.25]], R(s, .15)) +
      (s
        ? 'M13.59 6.31H15.61L14.49 15.37C14.26 17.24 13.09 17.67 11.68 17.67H10.3L10.42 16.41H11.33C11.96 16.36 12.39 16.3 12.51 15.41Z'
        : 'M13.59 6.31H15.61L14.49 15.37C14.26 17.24 13.09 17.67 11.68 17.67H10.45Q10.3 17.65 10.3 17.43L10.39 16.66Q10.42 16.41 10.68 16.41H11.33C11.96 16.36 12.39 16.3 12.51 15.41Z');
    const ijLine = (s, b) => (s
      ? L([10.42, 6.31], [9.38, 15.25]) + 'M14.65 6.31L13.55 15.25Q13.3 17.05 10.35 17.05'
      : b
        ? L([10.33, 7.5], [9.47, 14]) + 'M14.5 7.5L13.55 15.25Q13.3 17.05 11.2 17.05'
        : L([10.33, 7.05], [9.47, 14.5]) + 'M14.55 7.05L13.55 15.25Q13.3 17.05 11.05 17.05');
    icon({
      name: 'infojobs', src: 'own', keys: 'infojobs, jobs, career, employment, hiring, recruitment, work, spain',
      parts: [
        { line: tileLine, body: tileLine, solid: s => tileSolid(s) + ijSolid(s) },
        { style: 'line', tone: 2, line: ijLine },
        { style: 'solid', tone: 2, tones: ['duotone'], solid: ijSolid }
      ]
    });
  }

  { /* kick: wordmark-only original, redrawn as its pixel-art K */
    const kSpec = [
      [0, 0, 1, 1], [3, 0, -1, 1], [3, 2, -1, 1], [4, 2, 1, 1], [4, 1, 1, 1], [5, 1, 1, 1],
      [5, 0, 1, 1], [8, 0, -1, 1], [8, 3, -1, -1], [7, 3, -1, -1], [7, 4, -1, -1], [6, 4, -1, -1],
      [6, 5, -1, 1], [7, 5, -1, 1], [7, 6, -1, 1], [8, 6, -1, 1], [8, 9, -1, -1], [5, 9, 1, -1],
      [5, 8, 1, -1], [4, 8, 1, -1], [4, 7, 1, -1], [3, 7, -1, -1], [3, 9, -1, -1], [0, 9, 1, -1]
    ];
    const kPts = k => kSpec.map(([c, r, ox, oy]) => [n(3.2 + c * 2.2 + ox * k), n(2.1 + r * 2.2 + oy * k)]);
    const kPoly = k => P(kPts(k));
    const kArms = P(kPts(0).slice(2, 22));
    icon({
      name: 'kick', src: 'own', keys: 'kick, streaming, live, video, gaming, creators, broadcast, pixel',
      parts: [
        { style: 'line', line: (_, b) => kPoly(b ? 1.25 : .75), body: kPoly(.75) },
        { style: 'solid', tones: ['normal'], solid: kPoly(0) },
        { style: 'solid', tones: ['duotone'], solid: box(3.2, 2.1, 9.8, 21.9) },
        { style: 'solid', tones: ['duotone'], tone: 2, solid: kArms }
      ]
    });
  }

  { /* manzdev: tilted pixel-art portrait (hair, beard, shirt, face, eyes) */
    const px = (c, r) => [n(12 + 1.232 * (c - 5) + .136 * (r - 7.5)), n(12 - .136 * (c - 5) + 1.232 * (r - 7.5))];
    const poly = pts => P(pts.map(([c, r]) => px(c, r)));
    const eye = (c0, r0, c1, r1) => poly([[c0, r0], [c1, r0], [c1, r1], [c0, r1]]);
    const face = [[9, 3], [7, 3], [7, 2], [3, 2], [3, 4], [2, 4], [2, 8], [3, 8], [3, 9], [5, 9], [5, 10], [7, 10], [7, 9], [6, 9], [6, 8], [8, 8], [8, 10], [9, 10]];
    const hair = [[2, 0], [8, 0], [8, 1], [10, 1], [10, 3], ...face, [9, 15], [0, 15], [0, 11], [1, 11], [1, 10], [2, 10], [2, 9], [1, 9], [1, 8], [0, 8], [0, 2], [1, 2], [1, 1], [2, 1]];
    const outerSpec = [
      [2, 0, 1, 1], [8, 0, -1, 1], [8, 1, -1, 1], [10, 1, -1, 1], [10, 3, -1, -1], [9, 3, -1, -1],
      [9, 15, -1, -1], [0, 15, 1, -1], [0, 11, 1, -1], [1, 11, -1, -1], [1, 10, -1, 1], [2, 10, -1, 1],
      [2, 9, -1, -1], [1, 9, -1, -1], [1, 8, -1, -1], [0, 8, 1, -1], [0, 2, 1, 1], [1, 2, 1, 1], [1, 1, 1, 1], [2, 1, 1, 1]
    ];
    const outerThin = P(outerSpec.map(([c, r, ox, oy]) => px(c + ox * .45, r + oy * .45)));
    const outerBold = poly([[1, 2], [2, 2], [2, 1], [7, 1], [7, 2], [9, 2], [9, 3], [8, 3], [8, 14], [1, 14], [1, 10], [2, 10], [2, 9], [1, 9]]);
    const faceLine = P([[9, 3], [7, 3], [7, 2.2], [3.2, 2.2], [3.2, 4.1], [2.3, 4.1], [2.3, 8], [3.2, 8], [3.2, 9], [5, 9], [5, 10], [7, 10], [7, 9], [6, 9], [6, 8], [8, 8], [8, 10], [8.55, 10]].map(([c, r]) => px(c, r)), 0, false);
    const eyesLine = eye(4.15, 4.1, 5, 5.9) + eye(6.75, 4.1, 7.6, 5.9);
    const eyesBold = eye(3.15, 4.1, 4.05, 5.9) + eye(5.25, 4.1, 6.15, 5.9);
    const boldCaps = poly([[1.8, 1.8], [8.2, 1.8], [8.2, 3.1], [2.8, 3.1], [2.8, 3.8], [1.8, 3.8]]) + poly([[5.5, 9.2], [8, 9.2], [8, 10.6], [5.5, 10.6]]);
    const eyesSolid = eye(4, 4, 5, 6) + eye(7, 4, 8, 6);
    icon({
      name: 'manzdev', src: 'own', keys: 'manzdev, developer, pixel art, avatar, twitch, streamer, frontend, mascot',
      parts: [
        { style: 'line', line: (_, b) => b ? outerBold : outerThin, body: poly(hair) },
        { style: 'line', line: (_, b) => b ? '' : faceLine, fill: (_, b) => b ? boldCaps : '' },
        { style: 'line', tone: 2, fill: (_, b) => b ? eyesBold : eyesLine },
        { style: 'solid', tone: 2, solid: poly(hair) },
        { style: 'solid', tones: ['duotone'], solid: poly(face) + eyesSolid },
        { style: 'solid', tone: 2, solid: eyesSolid }
      ]
    });
  }

  { /* mastodon: speech bubble with curled trunk tail and rounded lowercase m */
    const bubbleSolid = 'M21.31 6.43C21.02 4.28 19.15 2.59 16.93 2.26C16.55 2.2 15.13 2 11.85 2C8.55 2 7.83 2.2 7.45 2.26C5.29 2.58 3.32 4.1 2.84 6.27C2.61 7.34 2.59 8.53 2.63 9.62C2.69 11.18 2.7 12.74 2.85 14.3C2.94 15.33 3.12 16.35 3.36 17.36C3.81 19.23 5.65 20.78 7.46 21.41C9.39 22.07 11.46 22.18 13.45 21.73C14.1 21.55 15.15 21.22 15.58 20.9V19.35C14.26 19.64 12.95 19.79 11.64 19.79C9.39 19.79 8.78 18.72 8.61 18.28C8.47 17.89 8.38 17.49 8.35 17.05C9.65 17.34 10.93 17.49 12.22 17.49C14.45 17.45 15.82 17.38 17.15 17.12C19.19 16.72 21.11 15.51 21.3 12.44C21.33 11.05 21.47 8.02 21.31 6.43Z';
    const bubbleThin = 'M20.55 6.5C20.25 4.75 18.65 3.3 16.8 3C16.4 2.95 15 2.75 11.9 2.75C8.7 2.75 8 2.95 7.6 3C5.8 3.3 4.05 4.6 3.6 6.4C3.35 7.45 3.35 8.6 3.4 9.7C3.45 11.2 3.45 12.7 3.6 14.2C3.7 15.2 3.85 16.2 4.1 17.15C4.5 18.75 6.1 20.1 7.7 20.65C9.45 21.25 11.4 21.35 13.25 20.95C13.8 20.8 14.5 20.6 14.85 20.35V20.1C13.75 20.35 12.65 20.55 11.55 20.55C9.1 20.55 8.2 19.35 7.9 18.6C7.7 18.1 7.6 17.4 7.6 16.3C9.1 16.65 10.6 16.75 12.1 16.75C14.3 16.7 15.7 16.65 16.95 16.4C18.65 16.05 20.35 15 20.55 12.35C20.6 11 20.7 8 20.55 6.5Z';
    const bubbleBold = 'M20.05 6.6C19.8 5.1 18.4 3.8 16.7 3.5C16.3 3.45 15 3.25 11.9 3.25C8.8 3.25 8.2 3.45 7.8 3.5C6.1 3.8 4.5 5 4.1 6.6C3.85 7.6 3.85 8.7 3.9 9.7C3.95 11.1 3.95 12.6 4.1 14C4.2 15 4.3 15.9 4.55 16.85C4.95 18.4 6.4 19.7 7.9 20.2C9.55 20.75 11.4 20.85 13.1 20.5C13.6 20.4 14.1 20.25 14.35 20.1V19.9C13.4 20 12.4 20.1 11.4 20.1C8.8 20.1 7.6 18.8 7.25 17.95C7.05 17.45 6.95 16.8 6.95 15.9C8.6 16.2 10.3 16.3 12 16.3C14.1 16.25 15.4 16.2 16.65 15.95C18.2 15.65 19.85 14.7 20.05 12.25C20.1 11 20.2 8 20.05 6.6Z';
    const mSolid = 'M18 8.85V14.18H15.9V9C15.9 7.9 15.45 7.35 14.55 7.35C13.55 7.35 13.05 8 13.05 9.3V12.15H10.95V9.3C10.95 8 10.45 7.35 9.45 7.35C8.55 7.35 8.1 7.9 8.1 9V14.18H6V8.85C6 6.7 7.15 5.27 9.05 5.27C10.15 5.27 10.95 5.7 11.5 6.52L12 7.4L12.5 6.52C13.05 5.7 13.85 5.27 14.95 5.27C16.85 5.27 18 6.7 18 8.85Z';
    const mLine = (s, b) => {
      const y1 = s ? 14.18 : b ? 12.95 : 13.43, y2 = s ? 12.15 : b ? 10.9 : 11.4;
      return `M7.05 ${y1}V8.7C7.05 5.5 12 5.5 12 8.7V${y2}M12 8.7C12 5.5 16.95 5.5 16.95 8.7V${y1}`;
    };
    icon({
      name: 'mastodon', src: 'own', keys: 'mastodon, fediverse, social, microblog, open source, elephant, toot, community',
      parts: [
        { line: (_, b) => b ? bubbleBold : bubbleThin, body: (_, b) => b ? bubbleBold : bubbleThin, solid: bubbleSolid + mSolid },
        { style: 'line', tone: 2, line: mLine },
        { style: 'solid', tone: 2, tones: ['duotone'], solid: mSolid }
      ]
    });
  }

  { /* matrix: square brackets framing a lowercase m */
    const brLine = (s, b) => {
      const o = b ? 3.25 : 2.75, i = s ? (b ? 4.5 : 4.2) : (b ? 4 : 3.6);
      const O = n(24 - o), I = n(24 - i);
      return `M${i} ${o}H${o}V${O}H${i}M${I} ${o}H${O}V${O}H${I}`;
    };
    const brSolid = s => P([[2, 2], [4.5, 2], [4.5, 3.3], [3.3, 3.3], [3.3, 20.7], [4.5, 20.7], [4.5, 22], [2, 22]], R(s, .15)) +
      P([[22, 2], [19.5, 2], [19.5, 3.3], [20.7, 3.3], [20.7, 20.7], [19.5, 20.7], [19.5, 22], [22, 22]], R(s, .15));
    const mLine = (s, b) => {
      const y0 = s ? 8.5 : b ? 9.6 : 9.25, y1 = s ? 15.65 : b ? 14.4 : 14.9, ay = b ? 8.65 : 8.35, cy = b ? 11.1 : 10.9;
      return `M7.53 ${y0}V${y1}M7.53 ${cy}C7.53 ${ay} 12 ${ay} 12 ${cy}V${y1}M12 ${cy}C12 ${ay} 16.47 ${ay} 16.47 ${cy}V${y1}`;
    };
    const mSolid = 'M6.55 8.51H8.4V9.47C8.95 8.65 9.7 8.32 10.6 8.32C11.55 8.32 12.25 8.7 12.69 9.5C13.2 8.75 13.95 8.32 14.84 8.32C16.55 8.32 17.45 9.35 17.45 10.87V15.65H15.49V11.6C15.49 10.35 15.05 9.86 14.29 9.86C13.45 9.86 12.98 10.55 12.98 11.67V15.65H11.02V11.64C11.02 10.45 10.6 9.87 9.83 9.87C9 9.87 8.51 10.5 8.51 11.51V15.65H6.55Z';
    icon({
      name: 'matrix', src: 'own', keys: 'matrix, chat, protocol, decentralized, messaging, encryption, open source, element',
      parts: [
        { line: brLine, body: (_, b) => brLine(true, b), solid: brSolid },
        { tone: 2, line: mLine, solid: mSolid }
      ]
    });
  }
}
