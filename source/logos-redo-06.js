/* Redo logos: batch 06 (binance, carrd, docusaurus, google-idx, monkeytype, codium). */

{ /* binance: black coin disc with the 5-part Binance diamond mark */
  const ring = C(12, 12, 9.25), disc = C(12, 12, 10);
  const mark = s => {
    const r = s ? 0 : 0.25;
    return [
      [[12, 5.33], [16.1, 9.43], [14.59, 10.94], [12, 8.35], [9.41, 10.94], [7.9, 9.43]],
      [[14.59, 13.06], [16.1, 14.57], [12, 18.67], [7.9, 14.57], [9.41, 13.06], [12, 15.65]],
      [[12, 10.47], [13.53, 12], [12, 13.53], [10.47, 12]],
      [[6.84, 10.49], [8.35, 12], [6.84, 13.51], [5.33, 12]],
      [[17.16, 10.49], [18.67, 12], [17.16, 13.51], [15.65, 12]]
    ].map(pts => P(pts, r)).join('');
  };
  icon({
    name: 'binance', src: 'own',
    keys: 'binance, bnb, crypto, exchange, blockchain, diamond, coin, token',
    parts: [
      { line: ring, body: ring, solid: s => disc + mark(s) },
      { tone: 2, style: 'solid', tones: ['duotone'], solid: mark },
      { tone: 2, style: 'line', fill: mark }
    ]
  });
}

{ /* carrd: folded 3D two-page card without the circular app-icon background */
  const bar = (x1, y1, x2, y2, t, s) => {
    const h = t / 2, r = s ? 0 : h;
    const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy);
    const nx = -dy / len * h, ny = dx / len * h;
    return P([[x1 + nx, y1 + ny], [x2 + nx, y2 + ny], [x2 - nx, y2 - ny], [x1 - nx, y1 - ny]], r);
  };
  const frontPts = [[9.9, 9.4], [19.5, 4.8], [19.5, 16.6], [9.9, 21.2]];
  const backLine = [[9.9, 17.0], [4.5, 14.7], [4.5, 2.9], [14.3, 7.3]];
  const backFill = [[9.9, 17.0], [4.5, 14.7], [4.5, 2.9], [14.3, 7.3], [9.9, 9.4]];
  const rightBars = [[12.4, 11.6, 17.0, 9.4], [12.4, 14.1, 17.0, 11.9], [12.4, 16.6, 17.0, 14.4]];
  const leftBars = [[7.0, 7.15, 11.3, 8.7], [7.0, 9.7, 9.9, 10.9], [7.0, 12.25, 9.9, 13.45]];
  const solidBack = s => {
    const r = s ? 0 : 0.45, c = s ? 0 : 0.65;
    return P([
      [4.0, 2.2, c], [13.7, 6.55, 0], [11.35, 7.67, 0], [8.5, 6.42, r], [8.05, 7.42, r], [10.05, 8.29, 0],
      [9.3, 8.65, 0], [9.3, 9.3, 0], [6.1, 7.95, r], [6.1, 9.05, r], [9.3, 10.4, 0],
      [9.3, 11.9, 0], [6.1, 10.55, r], [6.1, 11.65, r], [9.3, 13.0, 0],
      [9.3, 17.0, 0], [4.0, 14.7, c]
    ], s ? 0 : 0.45);
  };
  const solidFront = s => {
    const c = s ? 0 : 0.65;
    const page = P([[10.4, 9.2], [20.0, 4.6], [20.0, 17.2], [10.4, 21.8]], c);
    const cuts = [
      bar(12.3, 11.8, 18.1, 9.02, 1.1, s),
      bar(12.3, 14.4, 18.1, 11.62, 1.1, s),
      bar(12.3, 17.0, 18.1, 14.22, 1.1, s)
    ].join('');
    return page + cuts;
  };
  icon({
    name: 'carrd', src: 'own',
    keys: 'carrd, card, website, builder, profile, page, brochure, folded',
    parts: [
      { style: 'line', line: s => P(backLine, s ? 0 : 0.6, false), body: s => P(backFill, s ? 0 : 0.6) },
      { style: 'line', tone: 2, line: s => P(frontPts, s ? 0 : 0.6), body: s => P(frontPts, s ? 0 : 0.6) },
      {
        style: 'line',
        line: (s, b) => b ? '' : leftBars.map(p => L([p[0], p[1]], [p[2], p[3]])).join(''),
        fill: (s, b) => b ? leftBars.map(p => bar(...p, 0.9, s)).join('') : ''
      },
      {
        style: 'line', tone: 2,
        line: (s, b) => b ? '' : rightBars.map(p => L([p[0], p[1]], [p[2], p[3]])).join(''),
        fill: (s, b) => b ? rightBars.map(p => bar(...p, 0.9, s)).join('') : ''
      },
      { style: 'solid', tone: 1, solid: solidBack },
      { style: 'solid', tone: 2, solid: solidFront }
    ]
  });
}

{ /* google-idx: 8 pills and dots in a chevron prompt layout */
  const pill = (x1, x2, y, r, s) => box(n(x1 - r), n(y - r), n(x2 + r), n(y + r), s ? 0 : r);
  const outer = (r, s) =>
    C(4.86, 3.43, r) + pill(9.14, 12.48, 3.43, r, s) + pill(4.86, 12.48, 20.57, r, s);
  const inner = (r, s) =>
    pill(8.19, 15.81, 7.715, r, s) + pill(11.52, 14.86, 12.0, r, s) + C(19.14, 12.0, r) +
    pill(8.19, 9.62, 16.285, r, s) + pill(13.9, 15.33, 16.285, r, s);

  icon({
    name: 'google-idx', src: 'own',
    keys: 'google idx, project idx, ide, editor, code, chevron, prompt, pills',
    parts: [
      {
        style: 'line', tone: 2,
        line: (s, b) => b ? '' : outer(1.0, s),
        fill: (s, b) => b ? outer(1.05, s) : '',
        body: (s, b) => b ? '' : outer(1.0, s)
      },
      {
        style: 'line', tone: 1,
        line: (s, b) => b ? '' : inner(1.0, s),
        fill: (s, b) => b ? inner(1.05, s) : '',
        tones: ['normal']
      },
      {
        style: 'line', tone: 1,
        line: (s, b) => b ? '' : inner(1.0, s),
        body: (s, b) => inner(b ? 1.05 : 1.0, s),
        tones: ['duotone']
      },
      { style: 'solid', tone: 2, solid: s => outer(1.43, s) },
      { style: 'solid', tone: 1, solid: s => inner(1.43, s) }
    ]
  });
}

{ /* monkeytype: rounded keyboard frame with stylized m, t, dashes and dot */
  const frame = (s, b) => b
    ? box(2.3, 6.1, 21.7, 17.9, s ? 0 : 2.8)
    : box(2.67, 6.67, 21.33, 17.33, s ? 0 : 2.67);
  const pill = (x1, y1, x2, y2, r, s) =>
    box(n(x1 - r), n(y1 - r), n(x2 + r), n(y2 + r), s ? 0 : r);
  const mStroke = s => s
    ? 'M5.33 12V9.33H8V12M8 9.33H10.67V12'
    : 'M5.33 12V10.67A1.335 1.335 0 0 1 8 10.67V12M8 10.67A1.335 1.335 0 0 1 10.67 10.67V12';
  const mFill = (r, s) => {
    if (s) {
      return P([
        [5.33 - r, 12 + r], [5.33 - r, 9.33 - r], [10.67 + r, 9.33 - r], [10.67 + r, 12 + r],
        [10.67 - r, 12 + r], [10.67 - r, 9.33 + r], [8 + r, 9.33 + r], [8 + r, 12 + r],
        [8 - r, 12 + r], [8 - r, 9.33 + r], [5.33 + r, 9.33 + r], [5.33 + r, 12 + r]
      ].map(p => [n(p[0]), n(p[1])]), 0);
    }
    const R = n(1.335 + r), ri = n(1.335 - r);
    const yn = n(10.67 - Math.sqrt(R * R - 1.335 * 1.335));
    return `M${n(5.33 - r)} 12V10.67A${R} ${R} 0 0 1 8 ${yn}A${R} ${R} 0 0 1 ${n(10.67 + r)} 10.67V12` +
      `A${r} ${r} 0 0 1 ${n(10.67 - r)} 12V10.67A${ri} ${ri} 0 0 0 ${n(8 + r)} 10.67V12` +
      `A${r} ${r} 0 0 1 ${n(8 - r)} 12V10.67A${ri} ${ri} 0 0 0 ${n(5.33 + r)} 10.67V12` +
      `A${r} ${r} 0 0 1 ${n(5.33 - r)} 12Z`;
  };
  const tFill = (r, s) => {
    const c = s ? 0 : r;
    return P([
      [n(13.33 - r), n(12 - r), c], [n(18.67 + r), n(12 - r), c], [n(18.67 + r), n(12 + r), c],
      [n(16 + r), n(12 + r), 0], [n(16 + r), n(14.67 + r), c], [n(16 - r), n(14.67 + r), c],
      [n(16 - r), n(12 + r), 0], [n(13.33 - r), n(12 + r), c]
    ], c);
  };
  const marksStroke = s => mStroke(s) +
    L([13.33, 12], [18.67, 12]) + L([16, 12], [16, 14.67]) +
    L([5.33, 14.67], [6.67, 14.67]) + L([9.33, 14.67], [13.33, 14.67]) +
    L([13.0, 9.33], [13.33, 9.33]) + L([16, 9.33], [18.67, 9.33]);
  const marksFill = (r, s) => mFill(r, s) + tFill(r, s) +
    pill(5.33, 14.67, 6.67, 14.67, r, s) + pill(9.33, 14.67, 13.33, 14.67, r, s) +
    pill(13.0, 9.33, 13.33, 9.33, r, s) + pill(16, 9.33, 18.67, 9.33, r, s) +
    C(18.67, 14.67, r);

  icon({
    name: 'monkeytype', src: 'own',
    keys: 'monkeytype, typing, keyboard, speed, wpm, test, terminal, minimal',
    parts: [
      { style: 'line', line: frame, body: frame },
      {
        style: 'line', tone: 2,
        line: (s, b) => b ? '' : marksStroke(s),
        fill: (s, b) => b ? marksFill(0.55, s) : C(18.67, 14.67, 0.65)
      },
      {
        style: 'solid', tone: 1,
        solid: s => box(2, 6, 22, 18, s ? 0 : 3.33) + box(3.33, 7.33, 20.67, 16.67, s ? 0 : 2)
      },
      { style: 'solid', tone: 2, solid: s => marksFill(0.665, s) }
    ]
  });
}

{ /* codium: four overlapping ellipses stepping right into a crescent tunnel */
  const el = (cx, cy, rx, ry) =>
    `M${n(cx - rx)} ${cy}a${rx} ${ry} 0 1 0 ${n(2 * rx)} 0a${rx} ${ry} 0 1 0 ${n(-2 * rx)} 0Z`;
  const boldOuter = 'M8.7 5.6H18.6A2.65 6.4 0 0 1 18.6 18.4H8.7A5.95 6.4 0 0 1 8.7 5.6Z';
  const boldDivs = 'M11.5 5.6A3.7 6.4 0 0 0 11.5 18.4M15.0 5.6A2.6 6.4 0 0 0 15.0 18.4M18.6 5.6A1.7 6.4 0 0 0 18.6 18.4';
  const lineOuter = 'M8.125 5.6H18.75A3 6.4 0 0 1 18.75 18.4H8.125A5.625 6.4 0 0 1 8.125 5.6Z';
  const lineAll = el(8.125, 12, 5.625, 6.4) + el(13.0, 12, 4.75, 6.4) + el(15.75, 12, 4.0, 6.4) + el(18.75, 12, 3.0, 6.4);
  const solidAll = el(8.63, 12, 6.63, 6.63) + el(13.38, 12, 5.15, 6.63) + el(16.75, 12, 3.68, 6.63) + el(19.79, 12, 2.21, 6.63);
  const solidAccent =
    'M18.65 6.32A2.21 6.63 0 1 1 18.65 17.68A3.68 6.63 0 0 0 18.65 6.32Z' +
    'M13.85 7.92A6.63 6.63 0 0 1 13.85 16.08A3.68 6.63 0 0 1 13.85 7.92Z' +
    'M17.87 8.75A5.15 6.63 0 0 1 17.87 15.25A2.21 6.63 0 0 1 17.87 8.75Z';

  icon({
    name: 'codium', src: 'own',
    keys: 'codium, codeium, windsurf, ai, autocomplete, editor, ellipses, lenses',
    parts: [
      {
        style: 'line',
        line: (s, b) => b ? boldOuter + boldDivs : lineAll,
        body: (s, b) => b ? boldOuter : lineOuter
      },
      { style: 'solid', tone: 1, solid: solidAll },
      { style: 'solid', tone: 2, tones: ['duotone'], solid: solidAccent }
    ]
  });
}
