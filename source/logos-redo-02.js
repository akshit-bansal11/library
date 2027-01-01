/* Redrawn brand logos (still icons, 16 styles). */
{
  /* electron: 3 open 240-deg elliptical orbits with crossing breaks, 3 electron rings/dots, 1 center nucleus */
  const rx = 4.4, ry = 8.8, rDot = 8.75;
  const pt = (rot, deg, a = rx, b = ry) => {
    const t = deg * Math.PI / 180, c = Math.cos(rot * Math.PI / 180), s = Math.sin(rot * Math.PI / 180);
    const x0 = a * Math.sin(t), y0 = -b * Math.cos(t);
    return [n(12 + x0 * c - y0 * s), n(12 + x0 * s + y0 * c)];
  };
  const pStr = p => p[0] + ' ' + p[1];
  const arc = (rot, d1, d2, a = rx, b = ry, sweep = 0) => {
    const large = Math.abs(d1 - d2) > 180 ? 1 : 0;
    return `M${pStr(pt(rot, d1, a, b))}A${a} ${b} ${rot} ${large} ${sweep} ${pStr(pt(rot, d2, a, b))}`;
  };
  const fullEllipse = rot =>
    `M${pStr(pt(rot, 0))}A${rx} ${ry} ${rot} 0 1 ${pStr(pt(rot, 180))}A${rx} ${ry} ${rot} 0 1 ${pStr(pt(rot, 0))}Z`;
  const ribbon = (rot, d1, d2, s) => {
    const ao = 4.85, bo = 9.25, ai = 3.95, bi = 8.35;
    const large = Math.abs(d1 - d2) > 180 ? 1 : 0;
    const o1 = pStr(pt(rot, d1, ao, bo)), o2 = pStr(pt(rot, d2, ao, bo));
    const i1 = pStr(pt(rot, d1, ai, bi)), i2 = pStr(pt(rot, d2, ai, bi));
    const cap2 = s ? `L${i2}` : `A0.45 0.45 0 0 0 ${i2}`;
    const cap1 = s ? `L${o1}` : `A0.45 0.45 0 0 0 ${o1}`;
    return `M${o1}A${ao} ${bo} ${rot} ${large} 0 ${o2}${cap2}A${ai} ${bi} ${rot} ${large} 1 ${i1}${cap1}Z`;
  };
  const rots = [0, 120, 240];
  const nodes = rots.map(r => pt(r, 0, rDot, rDot));
  const orbitsLine = (_, b) => rots.map(r => b
    ? arc(r, 216, 15)
    : arc(r, 232, 150) + arc(r, 112, 15)
  ).join('');
  const orbitsBody = rots.map(fullEllipse).join('');
  const orbitsSolid = s => rots.map(r => ribbon(r, 232, 150, s) + ribbon(r, 112, 16, s)).join('');
  const nodeRings = nodes.map(([x, y]) => C(x, y, 1.15)).join('');
  const nodeBold = nodes.map(([x, y]) => C(x, y, 1.4)).join('');
  const nodeSolid = nodes.map(([x, y]) => C(x, y, 1.5) + C(x, y, 0.6)).join('');

  icon({
    name: 'electron', src: 'own',
    keys: 'electron, atom, desktop, javascript, framework, orbits, app, logo',
    parts: [
      { style: 'line', line: orbitsLine, body: orbitsBody },
      { style: 'line', tone: 2, line: (_, b) => b ? '' : nodeRings, fill: (_, b) => b ? nodeBold : '' },
      { style: 'line', tone: 2, fill: (_, b) => C(12, 12, b ? 1.1 : 1) },
      { style: 'solid', tone: 1, solid: orbitsSolid },
      { style: 'solid', tone: 2, solid: nodeSolid + C(12, 12, 1.1) }
    ]
  });
}

{
  /* qdrant: outer hexagonal Q with cut and descending leg, inner isometric cube */
  const hex = (r, s, cr = 0.4) => {
    const k = n(r * 0.8660254), h = n(r * 0.5);
    return P([[12, n(12 - r)], [n(12 + k), n(12 - h)], [n(12 + k), n(12 + h)], [12, n(12 + r)], [n(12 - k), n(12 + h)], [n(12 - k), n(12 - h)]], s ? 0 : cr);
  };
  const qSolid = s => P([
    [12, 2], [3.34, 7], [3.34, 17], [12, 22], [15.25, 20.13], [15.25, 16.38], [12, 18.25],
    [6.59, 15.13], [6.59, 8.88], [12, 5.75], [17.41, 8.88], [17.41, 21.38], [20.66, 19.5], [20.66, 7]
  ], s ? 0 : 0.45);
  const qInset = (ro, ri, xCut, xLegIn, xLegOut, legDrop, s) => {
    const ko = n(ro * 0.8660254), ho = n(ro * 0.5), ki = n(ri * 0.8660254), hi = n(ri * 0.5);
    const yCutOut = n(12 + ro - (xCut - 12) * 0.57735), yCutIn = n(12 + ri - (xCut - 12) * 0.57735);
    const yLegInTop = n(12 - ri + (xLegIn - 12) * 0.57735), yLegInBot = n(12 + ro - (xLegIn - 12) * 0.57735 + legDrop);
    const yLegOutBot = n(12 + ho + legDrop);
    return P([
      [12, n(12 - ro)], [n(12 - ko), n(12 - ho)], [n(12 - ko), n(12 + ho)], [12, n(12 + ro)],
      [xCut, yCutOut], [xCut, yCutIn], [12, n(12 + ri)], [n(12 - ki), n(12 + hi)],
      [n(12 - ki), n(12 - hi)], [12, n(12 - ri)], [xLegIn, yLegInTop], [xLegIn, yLegInBot],
      [xLegOut, yLegOutBot], [xLegOut, n(12 - ho)]
    ], s ? 0 : 0.35);
  };
  const qBoldLine = s => P([
    [14.9, 18.88], [12, 20.56], [4.59, 16.28], [4.59, 7.72], [12, 3.44], [19.04, 7.5], [19.04, 20.44]
  ], s ? 0 : 0.6, false);
  const cubeSpokes = r => {
    const k = n(r * 0.8660254), h = n(r * 0.5);
    return L([12, 12], [n(12 - k), n(12 - h)]) + L([12, 12], [n(12 + k), n(12 - h)]) + L([12, 12], [12, n(12 + r)]);
  };

  icon({
    name: 'qdrant', src: 'own',
    keys: 'qdrant, vector, database, hexagon, cube, ai, search, logo',
    parts: [
      {
        style: 'line',
        line: (s, b) => b ? qBoldLine(s) : qInset(9.134, 6.885, 14.5, 18.06, 19.91, 2.5, s),
        body: (s, b) => b ? qInset(9.5, 6.5, 15.0, 17.6, 20.1, 2.1, s) : qInset(9.134, 6.885, 14.5, 18.06, 19.91, 2.5, s)
      },
      {
        style: 'line', tone: 2,
        line: (s, b) => b ? hex(2.55, s, 0.35) : hex(2.88, s, 0.35) + cubeSpokes(2.88),
        body: (s, b) => hex(b ? 2.55 : 2.88, s, 0.35)
      },
      { style: 'solid', tone: 1, solid: qSolid },
      { style: 'solid', tone: 2, solid: s => hex(3.75, s, 0.4) }
    ]
  });
}

{
  /* fastify: winged helmet/head facing left with inner slit + 3 slanted speed bars on right */
  const barsSolid = s => P([[15.5, 7.35], [22, 5.72], [21.35, 7.42], [15.5, 8.97]], s ? 0 : 0.25) +
    P([[15.5, 10.55], [20.68, 9.18], [20.02, 10.9], [15.5, 12.1]], s ? 0 : 0.25) +
    P([[15.5, 13.7], [19.35, 12.68], [18.68, 14.41], [13.55, 15.75]], s ? 0 : 0.25);
  const headSolid = s => {
    const c = (x1, y1, x2, y2, x, y) => `C${x1} ${y1} ${x2} ${y2} ${x} ${y}`;
    return `M15.5 7.35L16.15 5.65` +
      c(14.3, 6.8, 12.6, 6.85, 10.6, 6.85) +
      c(7.5, 6.9, 5.9, 8.7, 4.7, 10.55) +
      `L2 12.65L3.85 12.1L2.3 14.05` +
      c(3.1, 15.1, 4.4, 15.45, 5.6, 15.3) +
      `L6.45 13.6L7.35 10.75L10.45 8.7L8.55 11.2L7.45 13.35L8.25 13.35` +
      c(9.5, 13.7, 9.8, 15.1, 9.5, 15.65) +
      `L7.75 17.15L6.65 16.75L6.95 17.75` +
      c(7.8, 18.4, 8.7, 18.45, 9.4, 18.2) +
      c(10.8, 17.5, 12.2, 16.3, 13.55, 15.75) +
      `L15.5 13.7Z`;
  };
  const headLine = (s, b) => {
    if (b) {
      return P([
        [15.0, 7.1, s ? 0.7 : 0.4], [11.5, 7.4], [7.5, 8.4], [3.1, 13.0, s ? 0.8 : 0.5],
        [6.2, 14.1], [9.0, 14.8], [8.2, 17.4, s ? 0.6 : 0.4], [13.4, 15.4], [15.0, 13.4]
      ], s ? 0 : 0.5);
    }
    return P([
      [15.5, 6.4, s ? 0.6 : 0.3], [12.5, 7.4], [8.2, 7.7], [5.1, 10.7],
      [2.5, 12.5, s ? 0.7 : 0.3], [4.3, 12.0], [2.7, 14.3, s ? 0.7 : 0.3],
      [5.9, 14.4], [7.6, 14.0], [9.3, 15.6], [7.5, 17.3, s ? 0.5 : 0.3],
      [9.2, 17.8], [13.6, 15.3], [15.0, 13.5], [15.0, 7.9]
    ], s ? 0 : 0.4);
  };
  const slitLine = (s, b) => b ? L([6.7, 14.22], [8.6, 11.5]) : L([6.6, 14.1], [7.5, 11.3], [9.2, 10.2]);
  const barsLine = L([15.0, 8.2], [21.0, 6.65]) + L([15.0, 11.35], [19.8, 10.1]) + L([14.4, 14.65], [18.5, 13.6]);
  const barsBold = s => P([[15.0, 7.4], [22.0, 5.72], [21.35, 7.42], [15.0, 9.0]], s ? 0 : 0.25) +
    P([[15.0, 10.55], [20.68, 9.18], [20.02, 10.9], [15.0, 12.1]], s ? 0 : 0.25) +
    P([[14.4, 13.8], [19.35, 12.68], [18.68, 14.41], [13.55, 15.65]], s ? 0 : 0.25);

  icon({
    name: 'fastify', src: 'own',
    keys: 'fastify, node, web, server, speed, helmet, wing, logo',
    parts: [
      { style: 'line', tone: 2, line: headLine, body: headLine },
      { style: 'line', tone: 2, line: slitLine },
      { style: 'line', tone: 1, line: (_, b) => b ? '' : barsLine, fill: (s, b) => b ? barsBold(s) : '' },
      { style: 'solid', tone: 1, solid: barsSolid },
      { style: 'solid', tone: 2, solid: headSolid }
    ]
  });
}

{
  /* biomejs: equilateral triangle with curved lower-left wave and inner J-hook cut */
  const biomeTop = s => `M12 3.34L16.91 11.85L14.32 11.23L12.82 10.87C11.05 10.46 9.24 10.53 7.55 11.06Z`;
  const biomeBase = s => `M14.32 11.23L16.91 11.85L22 20.66L2 20.66C2 18.06 3.19 15.6 5.23 13.99C7.27 12.38 9.93 11.78 12.46 12.38L11.75 15.37C9.19 14.77 6.68 16.1 5.62 18.29L7.01 18.97C7.76 17.42 9.55 16.44 11.4 16.88L12.91 17.23Z`;
  const biomeBody = (_, b) => b
    ? `M12 4.9L20.4 19.6L3.1 19.6C3.1 17.5 3.7 15.6 5.2 14.2L8.7 15.8C9.5 15.6 10.4 15.6 11.4 15.9L11.4 11.4C10.3 11.1 9.2 11.0 7.8 11.3Z`
    : `M12 4.7L20.7 19.8L2.8 19.8C2.8 17.6 3.6 15.6 5.3 14.1C7.4 12.6 9.8 12.1 12.1 12.6L11.5 15.4C9.5 14.9 7.8 15.8 7.2 17.6C8.2 16.4 10.2 15.8 12.1 16.4L13.3 11.1C11.4 10.6 9.5 10.6 7.7 11.2Z`;
  const biomeLine = (s, b) => b
    ? `M5.2 14.2C3.7 15.6 3.1 17.5 3.1 19.6L20.4 19.6L12 4.9L7.8 11.3C9.2 11.0 10.3 11.1 11.4 11.4L11.4 15.9C10.4 15.6 9.5 15.6 8.7 15.8`
    : `M5.3 14.1C3.6 15.6 2.8 17.6 2.8 19.8L20.7 19.8L12 4.7L7.7 11.2C9.5 10.6 11.4 10.6 13.3 11.1L12.1 16.4C10.2 15.8 8.2 16.4 7.2 17.6`;

  icon({
    name: 'biomejs', src: 'own',
    keys: 'biome, biomejs, linter, formatter, javascript, triangle, wave, logo',
    parts: [
      { style: 'line', line: biomeLine, body: biomeBody },
      { style: 'solid', tone: 1, solid: biomeBase },
      { style: 'solid', tone: 2, solid: biomeTop }
    ]
  });
}

{
  /* dropbox: five open-box diamonds (top 4 around hollow diamond center + 5th below) */
  const dia = (cx, cy, a, b, r) => P([[cx, n(cy - b)], [n(cx + a), cy], [cx, n(cy + b)], [n(cx - a), cy]], r);
  const top4 = (a, b, y1, r) => {
    const y3 = n(y1 + 2 * b);
    return dia(n(12 - a), y1, a, b, r) + dia(n(12 + a), y1, a, b, r) + dia(n(12 - a), y3, a, b, r) + dia(n(12 + a), y3, a, b, r);
  };
  const cfg = b => b ? [4.4, 2.75, 5.85, 18.46, 0.5] : [4.65, 2.9, 6.2, 18.0, 0.25];
  const lineTop4 = (s, b) => { const [a, h, y1, , r] = cfg(b); return top4(a, h, y1, s ? (b ? r : 0.25) : 0.3); };
  const lineBot = (s, b) => { const [a, h, , y5, r] = cfg(b); return dia(12, y5, a, h, s ? (b ? r : 0.25) : 0.3); };

  icon({
    name: 'dropbox', src: 'own',
    keys: 'dropbox, cloud, storage, files, box, diamonds, sync, logo',
    parts: [
      { style: 'line', tone: 1, line: lineTop4, body: lineTop4 },
      { style: 'line', tone: 2, line: lineBot, body: lineBot },
      { style: 'solid', tone: 1, solid: s => top4(4.9, 3.08, 6.78, s ? 0 : 0.35) },
      { style: 'solid', tone: 2, solid: s => dia(12, 17.22, 4.9, 3.08, s ? 0 : 0.35) }
    ]
  });
}

{
  /* django: lowercase slab-sans d and j with square dot */
  const dSolid = s => {
    const outer = `M${s ? '11.28 2' : '11.28 2.35Q11.28 2 11.63 2'}H${s ? '14.58' : '14.23Q14.58 2 14.58 2.35'}V17.14C13.17 17.43 11.74 17.58 10.3 17.59C6.26 17.58 4.16 15.78 4.16 12.32C4.16 8.99 6.39 6.82 9.84 6.82C10.33 6.81 10.81 6.86 11.28 6.99V${s ? 2 : 2.35}Z`;
    const hole = `M11.28 9.62C10.92 9.5 10.54 9.44 10.17 9.45C8.5 9.45 7.53 10.47 7.53 12.26C7.53 14 8.45 14.96 10.14 14.96C10.52 14.96 10.9 14.93 11.28 14.87Z`;
    return outer + hole;
  };
  const jSolid = s => {
    const stem = `M16.54 7.05H19.83V14.63C19.83 17.24 19.64 18.5 19.06 19.58C18.48 20.68 17.52 21.54 16.36 22L13.3 20.56C14.41 20.17 15.35 19.39 15.92 18.37C16.39 17.43 16.54 16.35 16.54 13.5Z`;
    const dot = box(16.53, 2.02, 19.84, 5.37, s ? 0 : 0.4);
    return stem + dot;
  };
  /* d outer clockwise + d counter counter-clockwise so nonzero body fill keeps counter open */
  const dOutLine = (_, b) => b
    ? `M11 3.25H14.7V16.0C13.3 17.2 11.7 17.6 10.0 17.6C6.4 17.6 3.6 15.2 3.6 12.05C3.6 8.9 6.4 6.3 10.0 6.3L11 6.35Z`
    : `M11.1 2.65H14.2V16.6C12.8 17.0 11.4 17.1 10.0 17.1C6.8 17.1 4.4 15.3 4.4 12.25C4.4 9.2 6.8 7.4 9.8 7.4L11.1 7.6Z`;
  const dCntLine = (_, b) => b
    ? `M11 10.1L9.6 10.05C8.1 10.05 7.3 10.8 7.3 12.05C7.3 13.3 8.1 14.05 9.6 14.05L11 13.9Z`
    : `M11.1 9.85L9.8 9.7C8.2 9.7 7.3 10.6 7.3 12.25C7.3 13.9 8.2 14.8 9.8 14.8L11.1 14.65Z`;
  const jLine = s => `M17 7.6H19.6V14.5C19.6 17.0 19.4 18.2 18.9 19.2C18.3 20.1 17.4 20.9 16.4 21.3L14.1 20.1C15.1 19.6 15.8 19.0 16.2 18.4C16.7 17.4 17 16.0 17 14.0Z`;
  const jDotLine = s => box(17.0, 2.65, 19.6, 5.15, s ? 0 : 0.35);
  const jBoldFill = s => `M17.2 7.05H20.5V14.6C20.5 17.2 20.3 18.5 19.7 19.6C19.1 20.7 18.1 21.5 16.8 22L14 20.7C15.2 20.2 16.3 19.5 17.0 18.8C17.1 17.6 17.2 16.0 17.2 13.5Z` +
    box(17.2, 2.02, 20.5, 5.35, s ? 0 : 0.4);

  icon({
    name: 'django', src: 'own',
    keys: 'django, python, web, framework, backend, dj, letters, logo',
    parts: [
      { style: 'line', tone: 1, line: (s, b) => dOutLine(s, b) + dCntLine(s, b), body: (s, b) => dOutLine(s, b) + dCntLine(s, b) },
      { style: 'line', tone: 2, line: (s, b) => b ? '' : jLine(s) + jDotLine(s), body: (s, b) => b ? '' : jLine(s) + jDotLine(s), fill: (s, b) => b ? jBoldFill(s) : '' },
      { style: 'solid', tone: 1, solid: dSolid },
      { style: 'solid', tone: 2, solid: jSolid }
    ]
  });
}
