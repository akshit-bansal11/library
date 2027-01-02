/* Edgepad additions: clipboard-send, remote-touch, phone-cast and phone-cast-off. */
{
  const n = v => +v.toFixed(3);
  const g = (d, s, b) => typeof d === 'function' ? d(s, b) : d;
  const J = (...a) => (s, b) => a.map(d => g(d, s, b)).join('');
  const B = (x, y, X, Y, r = 1.5) => s => box(x, y, X, Y, s ? 0 : r);
  const Q = (pts, r = 1.5, closed = true) => s => P(pts, s ? 0 : r, closed);
  const O = (...p) => s => P(p, s ? 0 : 1, false);
  /* bar with half-circle ends, square ends when sharp */
  const cap = (x, y, X, Y, w = 3) => s => {
    const h = w / 2, len = Math.hypot(X - x, Y - y), ux = (X - x) / len, uy = (Y - y) / len, px = -uy * h, py = ux * h;
    const at = (a, b) => `${n(a)} ${n(b)}`;
    return s ? `M${at(x - ux * h + px, y - uy * h + py)}L${at(X + ux * h + px, Y + uy * h + py)}L${at(X + ux * h - px, Y + uy * h - py)}L${at(x - ux * h - px, y - uy * h - py)}Z`
      : `M${at(x + px, y + py)}L${at(X + px, Y + py)}A${h} ${h} 0 0 0 ${at(X - px, Y - py)}L${at(x - px, y - py)}A${h} ${h} 0 0 0 ${at(x + px, y + py)}Z`;
  };
  const sh = (d, tone = 1, holes = '') => [
    { line: d, body: d, solid: J(d, holes), tone },
    { style: 'solid', solid: d, width: 2, tone }
  ];
  const st = (d, tone = 1, body, w = 2.4) => [{ line: d, body, solid: d, width: w, tone }];
  const add = (name, keys, ...parts) => icon({ name, src: 'own', keys, parts: parts.flat(Infinity) });

  /* clipboard-send: same board and clip as clipboard, open top-right edge with diagonal arrow */
  {
    const board = B(4.5, 4.25, 19.5, 21.75, 2.5);
    const boardLine = Q([[15, 4.25], [4.5, 4.25], [4.5, 21.75], [19.5, 21.75], [19.5, 13]], 2.5, false);
    const boardBody = Q([[4.5, 4.25], [15, 4.25], [19.5, 13], [19.5, 21.75], [4.5, 21.75]], 2.5);
    const clipCut = B(7, 2, 17, 8.5);
    const arrowCut = cap(11.5, 15, 21.25, 5.25, 5.4);
    const cornerCut = B(16, 1, 23.5, 13, 0);
    add('clipboard-send', 'clipboard, send, share, export, paste, copy, transfer, push, device, forward',
      { line: boardLine, body: boardBody, solid: J(board, clipCut, arrowCut, cornerCut), tone: 1 },
      { style: 'solid', solid: board, width: 2, tone: 1 },
      sh(B(9, 2, 15, 6.25), 2),
      st(J(L([11.5, 15], [21.25, 5.25]), O([18.25, 5.25], [21.25, 5.25], [21.25, 8.25])), 2, undefined, 2.4));
  }

  /* remote-touch: tall handheld body with upper touch ring and lower play triangle */
  {
    const ringCut = C(12, 8.5, 3.55) + C(12, 8.5, 2.45);
    const playTri = Q([[10.25, 14.25], [14.75, 16.5], [10.25, 18.75]], .6);
    add('remote-touch', 'remote, touch, touchpad, trackpad, control, media, play, handheld, controller',
      sh(B(6, 2, 18, 22, 3), 1, J(ringCut, playTri)),
      { style: 'line', line: C(12, 8.5, 3), tone: 2 },
      { style: 'line', fill: playTri, tone: 2 },
      { style: 'solid', solid: ringCut, tone: 2, tones: ['duotone'] },
      { style: 'solid', solid: playTri, tone: 2, tones: ['duotone'] });
  }

  /* phone-cast and phone-cast-off: shared laptop and phone geometry */
  {
    const LAP = [2.25, 3.25, 13.25, 15.25], BASE = [2.25, 18.75, 13.25, 18.75], PH = [16.5, 8, 21.75, 20.5];
    const lapBox = B(...LAP, 1.5);
    const lapOpen = Q([[LAP[2], 5.75], [LAP[2], LAP[1]], [LAP[0], LAP[1]], [LAP[0], LAP[3]], [LAP[2], LAP[3]], [LAP[2], 12.75]], 1.5, false);
    const basePart = st(L([BASE[0], BASE[1]], [BASE[2], BASE[3]]), 1, B(BASE[0], BASE[1] - 1.25, BASE[2], BASE[3] + 1.25, 1.25), 2.5);
    const phX = (PH[0] + PH[2]) / 2, phDot = C(phX, 18, .65), phDotCut = C(phX, 18, .9);
    const phoneParts = [
      sh(B(...PH, 1.25), 2, phDotCut),
      { style: 'line', fill: phDot, tone: 2 }
    ];
    add('phone-cast', 'phone, cast, screen, share, mirror, laptop, display, project, stream, reverse',
      { line: lapOpen, body: lapBox, solid: lapOpen, width: 2, tone: 1 },
      basePart,
      phoneParts,
      { style: 'line', line: J(L([PH[0], 9.25], [5.5, 9.25]), O([8.5, 6.25], [5.5, 9.25], [8.5, 12.25])), tone: 2 },
      { style: 'solid', solid: Q([[PH[0], 8.25], [8.5, 8.25], [8.5, 5.75], [4.75, 9.25], [8.5, 12.75], [8.5, 10.25], [PH[0], 10.25]], .35), tone: 2 });
    add('phone-cast-off', 'phone, cast, off, stop, screen, share, mirror, laptop, disconnect, close',
      { line: lapBox, body: lapBox, solid: lapBox, width: 2, tone: 1 },
      basePart,
      phoneParts,
      st('M5.25 6.75L10.25 11.75M10.25 6.75L5.25 11.75', 2, undefined, 2));
  }
}
