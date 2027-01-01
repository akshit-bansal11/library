/* Redrawn logos from review/ref/TASK-redo.txt (g003). */
{ /* microsoft-copilot: two sweeping outer wings and two tucked center flaps around an open window */
  const rot = (x, y) => [n(24 - x), n(24 - y)];
  const wingLine = (s, b, flip) => {
    const pt = (x, y) => (flip ? rot(x, y) : [x, y]).join(' ');
    const [yt, xl, xb, xi1, xi2, xt] = b
      ? [3.85, 3.25, 4.8, 9.2, 10.9, 13.6]
      : [3.66, 2.75, 4.5, 9.6, 11.4, 13.8];
    return s
      ? `M${pt(xt, yt)}L${pt(7.3, yt)}C${pt(4.8, yt)} ${pt(3.6, yt + 3.2)} ${pt(xl, 11.4)}C${pt(xl - .4, 14.3)} ${pt(xl, 15.6)} ${pt(xb, 16)}L${pt(7.8, 16)}L${pt(xi1, 14.7)}L${pt(xi2, 8)}L${pt(xt, yt)}Z`
      : `M${pt(xt, yt)}L${pt(7.3, yt)}C${pt(4.8, yt)} ${pt(3.6, yt + 3.2)} ${pt(xl, 11.4)}C${pt(xl - .4, 14.3)} ${pt(xl, 15.6)} ${pt(xb, 16)}L${pt(7.8, 16)}Q${pt(9.1, 16)} ${pt(xi1, 14.7)}L${pt(xi2, 8)}Q${pt(12.3, 5.2)} ${pt(xt, yt)}Z`;
  };
  const flapLine = (s, b, flip) => {
    const pt = (x, y) => (flip ? rot(x, y) : [x, y]).join(' ');
    const [yt, xi, xt, xr] = b ? [3.85, 10.9, 13.6, 19.2] : [3.66, 11.4, 13.8, 19.5];
    return `M${pt(xt, yt)}Q${pt(16.6, yt)} ${pt(17.2, 6.2)}Q${pt(17.7, 8)} ${pt(xr, 8)}M${pt(xi, 8)}L${pt(16.2, 8)}`;
  };
  const wingSolid = (s, flip) => {
    const pt = (x, y) => (flip ? rot(x, y) : [x, y]).join(' ');
    return s
      ? `M${pt(13.8, 2.9)}L${pt(7.2, 2.9)}C${pt(5.1, 2.9)} ${pt(3.8, 5.6)} ${pt(3, 8.4)}C${pt(2.1, 11.6)} ${pt(1.2, 16)} ${pt(4.5, 16)}L${pt(7.6, 16)}L${pt(9.6, 14.5)}L${pt(11.9, 6.7)}L${pt(13.8, 2.9)}Z`
      : `M${pt(13.8, 2.9)}L${pt(7.2, 2.9)}C${pt(5.1, 2.9)} ${pt(3.8, 5.6)} ${pt(3, 8.4)}C${pt(2.1, 11.6)} ${pt(1.2, 16)} ${pt(4.5, 16)}L${pt(7.6, 16)}C${pt(8.6, 16)} ${pt(9.4, 15.4)} ${pt(9.7, 14.5)}L${pt(11.9, 6.7)}C${pt(12.3, 5.4)} ${pt(12.7, 4.1)} ${pt(13.8, 2.9)}Z`;
  };
  const flapSolid = (s, flip) => {
    const pt = (x, y) => (flip ? rot(x, y) : [x, y]).join(' ');
    return s
      ? `M${pt(14.9, 2.9)}L${pt(16.6, 3.6)}L${pt(17.5, 5.9)}L${pt(18.6, 7.05)}L${pt(12.6, 7.05)}L${pt(13.7, 3.9)}Z`
      : `M${pt(14.9, 2.9)}C${pt(15.9, 2.9)} ${pt(16.6, 3.5)} ${pt(16.9, 4.4)}L${pt(17.4, 6)}C${pt(17.6, 6.6)} ${pt(18.1, 7.05)} ${pt(18.7, 7.05)}L${pt(12.6, 7.05)}L${pt(13.7, 3.9)}Q${pt(14.2, 2.9)} ${pt(14.9, 2.9)}Z`;
  };
  icon({
    name: 'microsoft-copilot', src: 'own',
    keys: 'microsoft, copilot, ai, assistant, ribbon, fold, swirl, bing',
    parts: [
      { style: 'line', line: (s, b) => wingLine(s, b, false), body: (s, b) => wingLine(s, b, false) },
      { style: 'line', line: (s, b) => wingLine(s, b, true), body: (s, b) => wingLine(s, b, true) },
      { style: 'line', tone: 2, line: (s, b) => flapLine(s, b, false) },
      { style: 'line', tone: 2, line: (s, b) => flapLine(s, b, true) },
      { style: 'solid', solid: s => wingSolid(s, false) },
      { style: 'solid', solid: s => wingSolid(s, true) },
      { style: 'solid', tone: 2, solid: s => flapSolid(s, false) },
      { style: 'solid', tone: 2, solid: s => flapSolid(s, true) }
    ]
  });
}

{ /* microsoft-editor: diagonal pencil over three horizontal rounded-right bars */
  const ux = -0.589, uy = 0.808, vx = 0.808, vy = 0.589;
  const pt = (t, s, ox = 15.5, oy = 3.7) => [n(ox + t * ux + s * vx), n(oy + t * uy + s * vy)];
  const pencilLine = (s, b) => {
    const w = b ? 1.88 : 1.6, es = b ? 3.7 : 2.8, tipW = s ? 0.45 : 0.35;
    const tl = pt(0, -w), tr = pt(0, w), bl = pt(16.5, -w), br = pt(16.5, w);
    const tipL = pt(20.6, -tipW), tipR = pt(20.6, tipW);
    const sl = pt(es, -w), sr = pt(es, w);
    const body = P([tl, tr, br, tipR, tipL, bl], s ? 0 : 0.45);
    return body + L(sl, sr);
  };
  const rightEdgeX = (y, w, pad = 0) => {
    const x0 = 15.5 + w * vx, y0 = 3.7 + w * vy;
    return n(x0 + (y - y0) * (ux / uy) + pad);
  };
  const barPill = (xTop, xBot, xR, y, Y, s) => {
    const r = n((Y - y) / 2);
    return s
      ? `M${xTop} ${y}H${xR}V${Y}H${xBot}Z`
      : `M${xTop} ${y}H${n(xR - r)}A${r} ${r} 0 0 1 ${n(xR - r)} ${Y}H${xBot}Z`;
  };
  const barsLine = (s, b) => {
    const w = b ? 1.88 : 1.6, pad = b ? 1.0 : 0;
    const rows = b ? [[6.7, 9.9, 21.6], [11.5, 14.7, 18.1], [16.3, 19.5, 14.6]]
      : [[7.35, 9.5, 21.25], [12.2, 14.35, 17.8], [17.05, 19.2, 14.35]];
    return rows.map(([y, Y, xR]) => barPill(rightEdgeX(y, w, pad), rightEdgeX(Y, w, pad), xR, y, Y, s)).join('');
  };
  const eraserSolid = s => P([pt(0, -2.3), pt(0, 2.3), pt(2.5, 2.3), pt(2.5, -2.3)], s ? 0 : 0.4);
  const bodySolid = s => {
    const tip = s ? [pt(22.1, 0)] : [pt(21.1, 0.35), pt(21.6, -0.35)];
    return P([pt(3.45, -2.3), pt(3.45, 2.3), pt(16.6, 2.3), ...tip, pt(16.6, -2.3)], s ? 0 : 0.3);
  };
  const barsSolid = s => {
    const rows = [[6.8, 10.2, 22], [11.6, 15, 18.5], [16.4, 19.8, 15]];
    return rows.map(([y, Y, xR]) => barPill(rightEdgeX(y, 2.3, 1.25), rightEdgeX(Y, 2.3, 1.25), xR, y, Y, s)).join('');
  };
  icon({
    name: 'microsoft-editor', src: 'own',
    keys: 'microsoft, editor, writing, grammar, pencil, pen, lines, ai',
    parts: [
      { style: 'line', line: (s, b) => b ? '' : barsLine(s, b), fill: (s, b) => b ? barsLine(s, b) : '', body: (s, b) => b ? '' : barsLine(s, b) },
      { style: 'line', tone: 2, line: pencilLine, body: pencilLine },
      { style: 'solid', solid: barsSolid },
      { style: 'solid', tone: 2, solid: s => eraserSolid(s) + bodySolid(s) }
    ]
  });
}

{ /* premiere-elements: tilted rounded-square frame around a play disc with cut-out triangle */
  const sq = (h, r, rev = false) => {
    const pts = [
      [n(12 - 0.366 * h), n(12 - 1.366 * h)],
      [n(12 + 1.366 * h), n(12 - 0.366 * h)],
      [n(12 + 0.366 * h), n(12 + 1.366 * h)],
      [n(12 - 1.366 * h), n(12 + 0.366 * h)]
    ];
    return P(rev ? pts.reverse() : pts, r);
  };
  const playTri = (xL, xR, dy, r) => P([[xL, n(12 - dy)], [xR, 12], [xL, n(12 + dy)]], r);
  const frameLine = (s, b) => sq(b ? 6.35 : 6.55, s ? 0 : 1.5);
  const triLine = s => playTri(10.95, 13.45, 1.35, s ? 0 : 0.2);
  const discBold = s => C(12, 12, 3.85) + playTri(10.8, 13.9, 1.75, s ? 0 : 0.2);
  const frameSolid = s => sq(7.3, s ? 0 : 1.7) + sq(5.3, s ? 0 : 0.9, true);
  const discSolid = s => C(12, 12, 4.1) + playTri(10.55, 14.15, 1.95, s ? 0 : 0.25);
  icon({
    name: 'premiere-elements', src: 'own',
    keys: 'adobe, premiere, elements, video, editor, play, frame, film',
    parts: [
      { style: 'line', line: frameLine, body: frameLine },
      { style: 'line', tone: 2, line: (s, b) => b ? '' : C(12, 12, 3.35), fill: (s, b) => b ? discBold(s) : triLine(s) },
      { style: 'solid', solid: frameSolid },
      { style: 'solid', tone: 2, solid: discSolid }
    ]
  });
}

{ /* radius: geometric R built from left bar, top bar, quarter-ring and 45-degree leg */
  const qRing = (ox, oy, xCut, ri, ro, rev = false) => {
    const xi = n(ox + Math.sqrt(ri * ri - (xCut - oy) * (xCut - oy)));
    const xo = n(ox + Math.sqrt(ro * ro - (xCut - oy) * (xCut - oy)));
    const yi = xi, yo = xo;
    return rev
      ? `M${xCut} ${yi}A${ri} ${ri} 0 0 0 ${xi} ${xCut}H${xo}A${ro} ${ro} 0 0 1 ${xCut} ${yo}Z`
      : `M${xCut} ${yi}A${ri} ${ri} 0 0 0 ${xi} ${xCut}H${xo}A${ro} ${ro} 0 0 1 ${xCut} ${yo}Z`;
  };
  const leftLine = (s, b) => b ? box(2.75, 9.75, 6.25, 20.9) : box(2.75, 7.75, 6.25, 21.25);
  const topLine = (s, b) => b ? box(9.75, 2.75, 20.9, 6.25) : box(7.75, 2.75, 21.25, 6.25);
  const ringLine = (s, b) => b ? qRing(8.5, 8.5, 9.75, 6.6, 10.1) : qRing(7, 7, 7.75, 7.85, 11.35);
  const legLine = (s, b, closed = false) => {
    const pts = b
      ? [[16.77, 14.29], [20.9, 18.42], [18.42, 20.9], [14.29, 16.77]]
      : [[16.17, 13.69], [20.94, 18.46], [18.46, 20.94], [13.69, 16.17]];
    return P(pts, 0, closed);
  };
  const legSolid = s => {
    const r = s ? 0 : 0.6;
    const pts = [[17.8, 14.41], [22, 18.61], [18.61, 22], [14.41, 17.8]];
    return s
      ? `M17.8 14.41L22 18.61L18.61 22L14.41 17.8A13.1 13.1 0 0 0 17.8 14.41Z`
      : P(pts, r, false) + `A13.1 13.1 0 0 0 17.8 14.41Z`;
  };
  icon({
    name: 'radius', src: 'own',
    keys: 'radius, ai, letter r, geometric, ribbon, arch, startup, tech',
    parts: [
      { style: 'line', line: leftLine },
      { style: 'line', line: ringLine },
      { style: 'line', tone: 2, line: topLine, body: topLine },
      { style: 'line', tone: 2, line: (s, b) => legLine(s, b, false), body: (s, b) => legLine(s, b, true) },
      { style: 'solid', solid: s => box(2, 7.6, 6.6, 22, s ? 0 : 0.6) + qRing(7, 7, 7.6, 7.3, 12.1) },
      { style: 'solid', tone: 2, solid: s => box(7.6, 2, 22, 6.6, s ? 0 : 0.6) + legSolid(s) }
    ]
  });
}

{ /* http-dynamic-streaming: two slanted ribbons with a lens between them, all cut by four gaps */
  const ribbons = 'M9.95 17.55C9.77 16.6 9.6 15.57 9.47 14.45L4.67 14.45C4.81 15.57 4.97 16.6 5.14 17.55L9.95 17.55ZM8.82 9.55C8.67 8.43 8.51 7.4 8.34 6.45L3.55 6.45C3.71 7.4 3.88 8.43 4.03 9.55L8.82 9.55ZM9.34 13.55C9.21 12.51 9.08 11.49 8.94 10.45L4.15 10.45C4.29 11.49 4.41 12.51 4.55 13.55L9.34 13.55ZM6.79 21.56L11.59 21.56C10.96 21.56 10.51 20.32 10.12 18.46L5.33 18.46C5.7 20.32 6.18 21.56 6.79 21.56ZM6.7 2.44L1.9 2.44C2.53 2.44 2.99 3.68 3.37 5.54L8.16 5.54C7.79 3.68 7.33 2.44 6.7 2.44ZM14.67 10.45C14.79 11.49 14.93 12.51 15.07 13.55L19.86 13.55C19.73 12.51 19.6 11.49 19.47 10.45L14.67 10.45ZM15.19 14.45C15.34 15.57 15.49 16.6 15.67 17.55L20.47 17.55C20.29 16.6 20.14 15.57 19.99 14.45L15.19 14.45ZM14.07 6.45C14.25 7.4 14.4 8.43 14.55 9.55L19.34 9.55C19.19 8.43 19.04 7.4 18.86 6.45L14.07 6.45ZM17.32 21.56L22.1 21.56C21.47 21.56 21.01 20.32 20.63 18.46L15.82 18.46C16.22 20.32 16.69 21.56 17.32 21.56ZM13.9 5.54L18.7 5.54C18.3 3.68 17.84 2.44 17.22 2.44L12.42 2.44C13.04 2.44 13.51 3.68 13.9 5.54Z';
  const lens = 'M12.26 21.39C12.65 21.04 12.97 19.98 13.23 18.46L11.28 18.46C11.55 19.98 11.86 21.04 12.26 21.39ZM10.29 10.45C10.4 11.49 10.51 12.51 10.63 13.55L13.72 13.55C13.61 12.51 13.5 11.49 13.39 10.45L10.29 10.45ZM10.72 14.45C10.85 15.57 10.99 16.6 11.13 17.55L13.39 17.55C13.53 16.6 13.67 15.57 13.79 14.45L10.72 14.45ZM10.66 6.45C10.52 7.4 10.38 8.43 10.25 9.55L13.27 9.55C13.15 8.43 13.01 7.4 12.86 6.45L10.66 6.45ZM11.77 2.5C11.38 2.87 11.07 4.05 10.81 5.54L12.73 5.54C12.47 4.05 12.16 2.87 11.77 2.5Z';
  const whole = 'M1.9 2.44L6.7 2.44L8.16 5.54L8.82 9.55L9.34 13.55L9.95 17.55L11.59 21.56L6.79 21.56L5.14 17.55L4.55 13.55L4.03 9.55L3.37 5.54ZM12.42 2.44L17.22 2.44L18.7 5.54L19.34 9.55L19.86 13.55L20.47 17.55L22.1 21.56L17.32 21.56L15.67 17.55L15.07 13.55L14.55 9.55L13.9 5.54Z';
  icon({
    name: 'http-dynamic-streaming', src: 'own',
    keys: 'adobe, http, dynamic, streaming, hds, video, filmstrip, ribbon',
    parts: [
      { style: 'line', boldWidth: .3, line: (s, b) => b ? ribbons + lens : '', fill: ribbons + lens, body: whole },
      { style: 'solid', solid: ribbons },
      { style: 'solid', tone: 2, solid: lens }
    ]
  });
}


