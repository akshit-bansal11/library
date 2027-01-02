/* Edgepad additions: clipboard-send, remote-touch, phone-cast and phone-cast-off. */
{
  const n = v => +v.toFixed(3);
  const g = (d, s, b) => typeof d === 'function' ? d(s, b) : d;
  const J = (...a) => (s, b) => a.map(d => g(d, s, b)).join('');
  const B = (x, y, X, Y, r = 1.5) => s => box(x, y, X, Y, s ? 0 : r);
  const Q = (pts, r = 1.5, closed = true) => s => P(pts, s ? 0 : r, closed);
  const O = (...p) => s => P(p, s ? 0 : 1, false);
  const sh = (d, tone = 1, holes = '') => [
    { line: d, body: d, solid: J(d, holes), tone },
    { style: 'solid', solid: d, width: 2, tone }
  ];
  const st = (d, tone = 1, body, w = 2.4) => [{ line: d, body, solid: d, width: w, tone }];
  const add = (name, keys, ...parts) => icon({ name, src: 'own', keys, parts: parts.flat(Infinity) });

  /* clipboard-send: same board and clip as clipboard, open top-right edge with diagonal arrow */
  {
    const boardLine = Q([[15.5, 8], [15.5, 4.25], [3.5, 4.25], [3.5, 21.75], [15.5, 21.75], [15.5, 18]], 2.5, false);
    /* the board with the gaps round clip and arrow already in its outline, so the SVG needs no mask */
    const boardSolid = s => s
      ? 'M5 3.25H2.5V22.75H16.5V15.5H8V10.5H16.5V3.25H14V8.5H5Z'
      : 'M5 3.25A2.5 2.5 0 0 0 2.5 5.75V19.25A3.5 3.5 0 0 0 6 22.75H13A3.5 3.5 0 0 0 16.5 19.25V15.5H10.5A2.5 2.5 0 0 1 10.5 10.5H16.5V5.75A2.5 2.5 0 0 0 14 3.25V7A1.5 1.5 0 0 1 12.5 8.5H6.5A1.5 1.5 0 0 1 5 7Z';
    add('clipboard-send', 'clipboard, send, share, export, paste, copy, transfer, push, device, forward',
      { line: boardLine, body: B(3.5, 4.25, 15.5, 21.75, 2.5), solid: boardSolid, tone: 1 },
      sh(B(7.25, 2, 11.75, 6.25), 2),
      st(J(L([10.5, 13], [21.75, 13]), O([18.5, 9.75], [21.75, 13], [18.5, 16.25])), 2, undefined, 2.4));
  }

  /* remote-touch: tall handheld body with upper touch ring and lower play triangle */
  {
    const marks = C(12, 7.25, 2.85) + C(10.1, 13.75, 1.2) + C(13.9, 13.75, 1.2) + C(10.1, 17.75, 1.2) + C(13.9, 17.75, 1.2);
    add('remote-touch', 'remote, touch, touchpad, trackpad, control, media, buttons, handheld, controller',
      sh(B(7, 2, 17, 22, 3), 1, marks),
      { style: 'line', fill: marks, tone: 2 },
      { style: 'solid', solid: marks, tone: 2, tones: ['duotone'] });
  }

  /* phone-cast and phone-cast-off: shared laptop and phone geometry */
  {
    const LAP = [2.25, 3.25, 13.25, 15.25], BASE = [2.25, 18.75, 13.25, 18.75], PH = [16.5, 8, 21.75, 20.5];
    const lapBox = B(...LAP, 1.5);
    const basePart = st(L([BASE[0], BASE[1]], [BASE[2], BASE[3]]), 1, B(BASE[0], BASE[1] - 1.25, BASE[2], BASE[3] + 1.25, 1.25), 2.5);
    const phX = (PH[0] + PH[2]) / 2, phDot = C(phX, 18, .65), phDotCut = C(phX, 18, .9);
    const phoneParts = [
      sh(B(...PH, 1.25), 2, phDotCut),
      { style: 'line', fill: phDot, tone: 2 }
    ];
    const castScreen = s => s
      ? 'M1.25 2.25H14.25V7.85H8.75V4.5L3.75 9.25L8.75 14V10.65H14.25V16.25H1.25Z'
      : 'M3.75 2.25H11.75A2.5 2.5 0 0 1 14.25 4.75V7.85H8.75V5.2Q8.75 4.5 8.2 5.02L4.45 8.585Q3.75 9.25 4.45 9.915L8.2 13.48Q8.75 14 8.75 13.3V10.65H14.25V13.75A2.5 2.5 0 0 1 11.75 16.25H3.75A2.5 2.5 0 0 1 1.25 13.75V4.75A2.5 2.5 0 0 1 3.75 2.25Z';
    const castArrow = s => s
      ? 'M14.25 7.85H8.75V4.5L3.75 9.25L8.75 14V10.65H14.25Z'
      : 'M14.25 7.85H8.75V5.2Q8.75 4.5 8.2 5.02L4.45 8.585Q3.75 9.25 4.45 9.915L8.2 13.48Q8.75 14 8.75 13.3V10.65H14.25Z';
    const offCross = s => s
      ? 'M9.588 9.25L11.639 11.301L9.801 13.139L7.75 11.088L5.699 13.139L3.861 11.301L5.912 9.25L3.861 7.199L5.699 5.361L7.75 7.412L9.801 5.361L11.639 7.199Z'
      : 'M9.588 9.25L10.861 10.523A1.3 1.3 0 0 1 9.023 12.361L7.75 11.088L6.477 12.361A1.3 1.3 0 0 1 4.639 10.523L5.912 9.25L4.639 7.977A1.3 1.3 0 0 1 6.477 6.139L7.75 7.412L9.023 6.139A1.3 1.3 0 0 1 10.861 7.977Z';
    const screenFull = B(1.25, 2.25, 14.25, 16.25, 2.5);
    const castLine = Q([[13.25, 5.5], [13.25, 3.25], [2.25, 3.25], [2.25, 15.25], [13.25, 15.25], [13.25, 13]], 1.5, false);
    add('phone-cast', 'phone, cast, screen, share, mirror, laptop, display, project, stream, reverse',
      { line: castLine, body: lapBox, solid: castScreen, tone: 1 },
      basePart,
      phoneParts,
      { style: 'line', line: J(L([13.25, 9.25], [5, 9.25]), O([8.75, 5.5], [5, 9.25], [8.75, 13])), tone: 2 },
      { style: 'solid', solid: castArrow, tone: 2, tones: ['duotone'] });
    add('phone-cast-off', 'phone, cast, off, stop, screen, share, mirror, laptop, disconnect, close',
      { line: lapBox, body: lapBox, solid: J(screenFull, offCross), tone: 1 },
      basePart,
      phoneParts,
      { style: 'line', line: 'M5.25 6.75L10.25 11.75M10.25 6.75L5.25 11.75', tone: 2 },
      { style: 'solid', solid: offCross, tone: 2, tones: ['duotone'] });
  }
}
