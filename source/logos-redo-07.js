/* Redrawn logos for review/ref/TASK-redo.txt (16 still styles). */

{ /* x-twitter: hollow diagonal bar and cross-slash */
  const barSolid = s => {
    const r = s ? 0 : 0.25, ir = s ? 0 : 0.15;
    return P([[2.22, 2], [8.04, 2], [21.78, 22], [15.96, 22]], r) +
      P([[4.57, 3.27], [7.22, 3.27], [19.43, 20.73], [16.78, 20.73]], ir);
  };
  const armsSolid = s => {
    const r = s ? 0 : 0.2;
    return P([[19.42, 2, r], [21.15, 2, r], [13.86, 10.47, 0], [13.09, 9.35, 0]], r) +
      P([[9.86, 13.12, 0], [10.62, 14.23, 0], [3.94, 22, r], [2.22, 22, r]], r);
  };
  const barLine = (s, b) => b
    ? P([[3.72, 3.25], [8.26, 3.25], [20.28, 20.75], [15.74, 20.75]])
    : P([[3.64, 2.75], [7.65, 2.75], [20.36, 21.25], [16.35, 21.25]]);
  const armsLine = (s, b) => b
    ? L(s ? [19.59, 2.81] : [19.21, 3.25], [13.13, 10.32]) + L([10.87, 13.68], s ? [3.78, 21.19] : [4.15, 20.75])
    : L(s ? [19.86, 2.49] : [19.64, 2.75], [12.97, 10.5]) + L([11.03, 13.5], s ? [3.5, 21.51] : [3.72, 21.25]);
  icon({
    name: 'x-twitter', src: 'own',
    keys: 'x, twitter, social, media, microblog, post, brand, logo',
    parts: [
      { style: 'line', line: barLine, body: barLine },
      { style: 'line', tone: 2, line: armsLine },
      { style: 'solid', solid: barSolid },
      { style: 'solid', tone: 2, solid: armsSolid }
    ]
  });
}

{ /* cisco: nine bridge wave bars above CISCO wordmark */
  const cols = [
    [2.44, 9.57, 11.35], [4.83, 8.37, 11.35], [7.22, 6.73, 12.21],
    [9.61, 8.37, 11.35], [12, 9.57, 11.35], [14.39, 8.37, 11.35],
    [16.78, 6.73, 12.21], [19.17, 8.37, 11.35], [21.56, 9.57, 11.35]
  ];
  const bar = (x, y1, y2, hw, s) => box(x - hw, y1, x + hw, y2, s ? 0 : hw);
  const barsLine = (s, b) => b ? '' : cols.map(([x, y1, y2]) => L([x, s ? y1 : n(y1 + 0.65)], [x, s ? y2 : n(y2 - 0.65)])).join('');
  const barsBold = (s, b) => b ? cols.map(([x, y1, y2]) => bar(x, y1, y2, 0.825, s)).join('') : '';
  const barsSolid = s => cols.map(([x, y1, y2]) => bar(x, y1, y2, 0.435, s)).join('');
  const letterC = dx => `M${n(6.45 + dx)} 13.79A1.95 1.8 0 1 0 ${n(6.45 + dx)} 17.15V16.21A1.05 0.93 0 1 1 ${n(6.45 + dx)} 14.73Z`;
  const word = letterC(0) + box(7.66, 13.73, 8.53, 17.21) +
    'M11.86 13.78Q11.43 13.67 11 13.67C10.2 13.67 9.71 14.11 9.71 14.76C9.71 15.33 10.12 15.62 10.61 15.77L10.79 15.83C11.01 15.9 11.18 16 11.18 16.18C11.18 16.38 10.98 16.51 10.55 16.51C10.16 16.51 9.8 16.4 9.72 16.38V17.18Q10.2 17.27 10.67 17.27C11.34 17.27 12.1 16.98 12.1 16.11C12.1 15.68 11.84 15.29 11.28 15.11L11.03 15.03C10.89 14.99 10.63 14.91 10.63 14.7C10.63 14.54 10.82 14.42 11.17 14.42C11.48 14.42 11.85 14.52 11.86 14.52Z' +
    letterC(9.15) +
    'M16.52 15.47a1.84 1.8 0 1 0 3.68 0a1.84 1.8 0 1 0 -3.68 0Z' +
    'M17.455 15.47a0.905 0.91 0 1 1 1.81 0a0.905 0.91 0 1 1 -1.81 0Z';
  icon({
    name: 'cisco', src: 'own',
    keys: 'cisco, network, networking, router, bridge, hardware, tech, logo',
    parts: [
      { style: 'line', tones: ['normal'], fill: word },
      { style: 'line', tones: ['duotone'], body: word },
      { style: 'line', tone: 2, line: barsLine, fill: barsBold },
      { style: 'solid', tone: 1, solid: word },
      { style: 'solid', tone: 2, solid: barsSolid }
    ]
  });
}

{ /* lemon-squeezy: four rounded teardrop wedges fanning from the left */
  const wedges = [
    [7.57, 4.85, 2.83, 7.78, 10.95, 0.42],
    [13.85, 7.15, 2.75, 9.3, 11.61, 0.42],
    [16.58, 13.11, 2.74, 9.95, 13.14, 0.45],
    [13.78, 19.22, 2.78, 9.28, 14.6, 0.42]
  ];
  const drop = (Cx, Cy, R, ax, ay, r) => {
    const dx = ax - Cx, dy = ay - Cy, d = Math.hypot(dx, dy);
    const ux = dx / d, uy = dy / d, vx = -uy, vy = ux;
    const cosA = (R - r) / d, sinA = Math.sqrt(Math.max(0, 1 - cosA * cosA));
    const pt = (ox, oy, rad, sgn) => `${n(ox + rad * (cosA * ux + sgn * sinA * vx))} ${n(oy + rad * (cosA * uy + sgn * sinA * vy))}`;
    return `M${pt(Cx, Cy, R, 1)}L${pt(ax, ay, r, 1)}${r > 0 ? `A${n(r)} ${n(r)} 0 0 0 ${pt(ax, ay, r, -1)}` : ''}L${pt(Cx, Cy, R, -1)}A${n(R)} ${n(R)} 0 1 0 ${pt(Cx, Cy, R, 1)}Z`;
  };
  const insetDrop = (w, k, kTip) => {
    const [Cx, Cy, R, ax, ay, r] = w;
    const dx = ax - Cx, dy = ay - Cy, d = Math.hypot(dx, dy);
    const sinB = (R - r) / d, dV = d * R / (R - r);
    const dV2 = dV - kTip / sinB;
    return drop(Cx, Cy, R - k, Cx + dx / d * dV2, Cy + dy / d * dV2, 0);
  };
  const solidDrop = (w, sharp) => {
    const [Cx, Cy, R, ax, ay, r] = w;
    const dx = ax - Cx, dy = ay - Cy, d = Math.hypot(dx, dy);
    return drop(Cx, Cy, R, ax - dx / d * 0.14, ay - dy / d * 0.14, sharp ? 0 : 0.3);
  };
  icon({
    name: 'lemon-squeezy', src: 'own',
    keys: 'lemon, squeezy, payments, commerce, wedges, fruit, store, logo',
    parts: wedges.flatMap((w, i) => {
      const tone = i % 2 === 0 ? 2 : 1;
      const line = (s, b) => insetDrop(w, b ? 1.13 : 0.75, b ? 1.38 : 0.75);
      return [
        { style: 'line', tone, line, body: line },
        { style: 'solid', tone, solid: s => solidDrop(w, s) }
      ];
    })
  });
}

{ /* homebrew: beer mug with handle, frothy foam cloud, drip, and two top leaves */
  const leaves = 'M10.55 5.45C9.1 4.75 8.35 3.6 8.55 2.05C10.05 2.65 10.65 3.85 10.55 5.45Z' +
    'M11.4 5.45C11.25 4.35 11.55 3.5 12.45 3.1C12.2 3.7 11.9 4.4 11.95 5.45Z';
  const mugLine = (s, b) => {
    const x1 = b ? 7.1 : 6.8, x2 = b ? 15.2 : 15.5, y1 = 10.9, y2 = b ? 20.5 : 21.1;
    const hx = b ? 18.9 : 17.9, hy1 = 12.1, hy2 = 18.5;
    const mug = s ? P([[x1, y1], [x1, y2], [x2, y2], [x2, y1]], 0, false)
      : `M${x1} ${y1}V${n(y2 - 0.8)}Q${x1} ${y2} ${n(x1 + 1.2)} ${y2}Q11.15 ${n(y2 + 0.35)} ${n(x2 - 1.2)} ${y2}Q${x2} ${y2} ${x2} ${n(y2 - 0.8)}V${y1}`;
    const handle = P([[x2, hy1], [hx, hy1], [hx, hy2], [x2, hy2]], s ? 0 : 1.1, false);
    return mug + handle;
  };
  const foamLine = (s, b) => {
    const lx = b ? 6.6 : 6.1, rx = b ? 15.8 : 16.3;
    const dx1 = b ? 12.2 : 12.4, dx2 = b ? 14.3 : 14.1, dy = b ? 12.7 : 12.8;
    return `M6.8 10.8C${lx} 10.7 ${lx - 0.7} 9.1 6.9 8.4C7.2 6.8 8.7 5.3 10.7 5.6` +
      `C11.4 5.7 12.1 5.2 13.2 5.3C14.5 5.4 15.3 6.8 15.2 8.4` +
      `C${rx + 0.6} 8.9 ${rx + 0.3} 10.7 15.5 10.8L14.4 11.1` +
      `Q${dx2} 12.8 13.25 ${dy}Q${dx1} 12.8 12.2 11.3Q9.5 11.4 6.8 10.8Z`;
  };
  const beerBody = 'M7.5 11.4Q10 11.7 12.1 11.6Q13.2 13.2 14.4 11.5L14.8 11.4V20.4Q11.15 20.8 7.5 20.4Z';
  const shineLine = (s, b) => b ? '' : L([9.4, 13.3], [9.4, 18.8]);
  const shineBold = (s, b) => b ? box(9.35, 13.2, 10.25, 18.9, s ? 0 : 0.45) : '';
  const mugSolid = s => {
    const hr = s ? 0 : 1.1, ir = s ? 0 : 0.35;
    /* single outer contour for foam + mug + handle so evenodd never self-intersects */
    const outer = 'M6.4 11.15C5.1 10.7 5.1 8.6 6.4 8.2C6.8 6.3 8.5 4.9 10.7 5.2C11.4 5.3 12.1 4.9 13.3 4.9C14.8 5.0 15.8 6.5 15.7 8.2C17.0 8.6 17.0 10.7 15.6 11.15V11.5' +
      (s ? 'H18.4V19.2H15.6V21.8H6.4Z'
        : `H${n(18.4 - hr)}Q18.4 11.5 18.4 ${n(11.5 + hr)}V${n(19.2 - hr)}Q18.4 19.2 ${n(18.4 - hr)} 19.2H15.6V20.9Q15.6 21.7 14.4 21.85Q11 22.15 7.6 21.85Q6.4 21.7 6.4 20.9Z`);
    const foamIn = 'M7.2 10.3C6.2 10.1 6.2 9.0 7.2 8.8C7.6 7.1 8.9 5.8 10.6 6.1C11.4 6.2 12.1 5.8 13.2 5.8C14.2 5.9 14.9 7.1 14.8 8.8C15.9 9.0 15.9 10.2 14.9 10.3L13.9 10.6C13.7 11.7 13.6 12.1 13.25 12.1C12.9 12.1 12.8 11.6 12.65 10.8C10.5 10.9 8.6 10.7 7.2 10.3Z';
    const mugIn = s
      ? 'M7.35 12.05C9.5 12.25 11.0 12.25 11.8 12.25C12.15 13.5 12.7 14.0 13.25 14.0C13.8 14.0 14.3 13.4 14.65 12.05V20.85H7.35Z'
      : 'M7.35 12.05C9.5 12.25 11.0 12.25 11.8 12.25C12.15 13.5 12.7 14.0 13.25 14.0C13.8 14.0 14.3 13.4 14.65 12.05V20.1Q14.65 20.75 13.7 20.85Q11 21.1 8.3 20.85Q7.35 20.75 7.35 20.1Z';
    const handleHole = P([[16.05, 12.55], [17.45, 12.55], [17.45, 18.15], [16.05, 18.15]], ir);
    return outer + foamIn + mugIn + handleHole;
  };
  const beerSolid = s => 'M8.25 13.05C9.5 13.15 10.4 13.2 11.2 13.2C11.55 14.3 12.3 14.9 13.25 14.9C13.45 14.9 13.6 14.88 13.75 14.85V19.9Q11 20.2 8.25 19.9Z' +
    box(9.15, 13.8, 10.05, 19.1, s ? 0 : 0.45);
  icon({
    name: 'homebrew', src: 'own',
    keys: 'homebrew, brew, beer, mug, macos, package, manager, logo',
    parts: [
      { style: 'line', body: beerBody },
      { style: 'line', tone: 2, line: mugLine },
      { style: 'line', tone: 2, line: foamLine },
      { style: 'line', tone: 2, fill: leaves },
      { style: 'line', tone: 2, line: shineLine, fill: shineBold },
      { style: 'solid', tone: 1, solid: beerSolid },
      { style: 'solid', tone: 2, solid: s => mugSolid(s) + leaves }
    ]
  });
}

{ /* vim: rotated diamond behind overhanging V and italic im */
  const im = 'M13.6 13.4H14.85L14.5 14.45H13.25Z' +
    'M12.25 15H13.95L13.75 15.55H13.25L12.4 18.1H12.95L12.75 18.65H11.05L11.25 18.1H11.7L12.55 15.55H12.05Z' +
    'M14.6 15H16L16.25 15.4H17L17.35 15H18.35L18.6 15.4H19.35L19.7 15H20.9L21.1 15.35L20.2 18.1H20.6L20.4 18.65H18.85L19.05 18.1H19.35L20 15.9H19.05L18.35 18.1H18.7L18.5 18.65H17L17.2 18.1H17.5L18.15 15.9H17.2L16.5 18.1H16.85L16.65 18.65H15.1L15.3 18.1H15.65L16.3 15.9H15.35L14.65 18.1H15L14.8 18.65H13.3L13.5 18.1H13.85L14.7 15.55H14.4Z';
  const vSolid = s => P([[3.5, 3.1], [10.8, 3.1], [10.8, 4.9], [9.2, 4.9], [9.2, 11], [15.3, 4.9], [14.1, 4.9], [14.1, 3.1], [21.2, 3.1], [21.2, 4.2], [6.7, 18.7], [4.9, 18.7], [4.4, 18.2], [4.4, 4.9], [3.5, 4.9]], s ? 0 : 0.35);
  /* four diamond pieces clipped strictly inside the diamond boundary around V and im */
  const diamondSolid =
    P([[12, 2], [13.15, 3.15], [13.15, 5.75], [10.15, 8.75], [10.15, 5.85], [11.75, 5.85], [11.75, 2.25]]) +
    P([[2, 12], [3.45, 10.55], [3.45, 13.45]]) +
    P([[18.38, 8.37], [22, 12], [20.1, 13.9], [15.85, 13.9], [15.85, 10.9]]) +
    P([[8.38, 18.37], [9.95, 16.8], [9.95, 19.95], [14.05, 19.95], [12, 22]]);
  const vLine = (s, b) => {
    const r = s ? 0 : 0.25;
    return b
      ? P([[4.3, 3.9], [10, 3.9], [10, 4.3], [9.3, 4.3], [9.3, 11.4], [16.3, 4.4], [14.9, 4.4], [14.9, 3.9], [20.7, 3.9], [20.7, 4.4], [7, 18.1], [5.8, 18.1], [5.8, 4.3], [4.3, 4.3]], r)
      : P([[4.2, 3.8], [10.1, 3.8], [10.1, 4.3], [8.9, 4.3], [8.9, 12.3], [16.8, 4.4], [15, 4.4], [15, 3.8], [20.8, 3.8], [20.8, 4.4], [6.6, 18.6], [5.4, 18.6], [5.4, 4.3], [4.2, 4.3]], r);
  };
  const diamondLine = (s, b) => b
    ? L([11.6, 4.17], [12, 3.77], [12.4, 4.17]) +
      L([4.3, 11.47], [3.77, 12], [4.3, 12.53]) +
      L([18.4, 10.17], [20.23, 12], [19.1, 13.13]) +
      L([11.2, 19.43], [12, 20.23], [12.8, 19.43])
    : L([10.9, 4.16], [12, 3.06], [13.1, 4.16]) +
      L([4.3, 10.76], [3.06, 12], [4.3, 13.24]) +
      L([17.9, 8.96], [20.94, 12], [19.1, 13.84]) +
      L([11.2, 20.14], [12, 20.94], [12.8, 20.14]);
  const diamondBody =
    P([[12, 2], [14.9, 4.9], [14.9, 5.5], [9.3, 11.1], [9.3, 4.3], [10.1, 4.3], [10.1, 3.9]]) +
    P([[2, 12], [5.4, 8.6], [5.4, 15.4]]) +
    P([[16.3, 6.3], [22, 12], [12, 22], [6.6, 16.6]]);
  icon({
    name: 'vim', src: 'own',
    keys: 'vim, editor, text, code, terminal, vi, ide, logo',
    parts: [
      { style: 'line', tone: 1, line: diamondLine, body: diamondBody },
      { style: 'line', tone: 2, line: vLine },
      { style: 'line', tone: 2, fill: im },
      { style: 'solid', tone: 1, solid: diamondSolid },
      { style: 'solid', tone: 2, solid: s => vSolid(s) + im }
    ]
  });
}

{ /* auth0: five-sided curved shield with five-pointed star cutout */
  const shieldLine = (s, b) => {
    const k = b ? 1.25 : 0.75;
    const xTL = n(5.63 + 0.73 * k), yT = n(2 + k), xTR = n(24 - xTL);
    const xSL = n(3.68 + 1.11 * k), yS = n(8.21 + 0.15 * k), xSR = n(24 - xSL);
    const xBL = n(6.86 + 0.56 * k), yB = n(18.21 - 0.81 * k), xBR = n(24 - xBL);
    const cp1x = n(2.56 + 1 * k), cp1y = n(11.8 - 0.15 * k);
    const cp2x = n(3.71 + 0.85 * k), cp2y = n(15.88 - 0.52 * k);
    const yBot = n(22 - 1.236 * k);
    return `M${xTL} ${yT}H${xTR}L${xSR} ${yS}C${n(24 - cp1x)} ${cp1y} ${n(24 - cp2x)} ${cp2y} ${xBR} ${yB}L12 ${yBot}L${xBL} ${yB}C${cp2x} ${cp2y} ${cp1x} ${cp1y} ${xSL} ${yS}Z`;
  };
  const starLine = (s, b) => {
    const k = b ? 1.25 : 0.75;
    const T = [
      [12, n(2 + k)],
      [n(20.32 - 1.11 * k), n(8.21 + 0.15 * k)],
      [n(17.14 - 0.56 * k), n(18.21 - 0.81 * k)],
      [n(6.86 + 0.56 * k), n(18.21 - 0.81 * k)],
      [n(3.68 + 1.11 * k), n(8.21 + 0.15 * k)]
    ];
    const V = [
      [13.97, 8.18], [15.18, 12.01], [12, b ? 13.75 : 14.39], [8.82, 12.01], [10.03, 8.18]
    ];
    return [0, 1, 2, 3, 4].map(i => P([T[i], V[i], T[(i + 1) % 5]], 0, false)).join('');
  };
  const shieldPieces = (k, r, botY) => {
    const xTL = n(5.63 + 0.73 * k), yT = n(2 + k), xTR = n(24 - xTL);
    const xSL = n(3.68 + 1.11 * k), yS = n(8.21 + 0.15 * k), xSR = n(24 - xSL);
    const xBL = n(6.86 + 0.56 * k), yB = n(18.21 - 0.81 * k), xBR = n(24 - xBL);
    const cp1x = n(2.56 + 1 * k), cp1y = n(11.8 - 0.15 * k);
    const cp2x = n(3.71 + 0.85 * k), cp2y = n(15.88 - 0.52 * k);
    const yBot = n(22 - 1.236 * k);
    return {
      top: P([[xTL, yT, r], [12, yT, 0], [10.03, 8.18, 0], [xSL, yS, 0]], 0) +
        P([[12, yT, 0], [xTR, yT, r], [xSR, yS, 0], [13.97, 8.18, 0]], 0),
      low: `M${xSL} ${yS}C${cp1x} ${cp1y} ${cp2x} ${cp2y} ${xBL} ${yB}L8.82 12.01Z` +
        `M${xSR} ${yS}L15.18 12.01L${xBR} ${yB}C${n(24 - cp2x)} ${cp2y} ${n(24 - cp1x)} ${cp1y} ${xSR} ${yS}Z` +
        P([[12, botY, 0], [xBR, yB, 0], [12, yBot, r], [xBL, yB, 0]], 0)
    };
  };
  icon({
    name: 'auth0', src: 'own',
    keys: 'auth0, authentication, security, identity, shield, star, login, logo',
    parts: [
      { style: 'line', tone: 1, body: (s, b) => { const p = shieldPieces(b ? 1.25 : 0.75, 0, b ? 13.75 : 14.39); return p.top + p.low; } },
      { style: 'line', tone: 2, line: shieldLine },
      { style: 'line', tone: 2, line: starLine },
      { style: 'solid', tone: 1, solid: s => shieldPieces(0, s ? 0 : 0.35, 14.39).top },
      { style: 'solid', tone: 2, solid: s => shieldPieces(0, s ? 0 : 0.35, 14.39).low }
    ]
  });
}
