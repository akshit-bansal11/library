/* Redrawn logos from review/ref/TASK-redo.txt. Still icons, 16 styles (no animation, no tritone). */
{
  /* ember: cursive lowercase 'e' from the wordmark, with entry tail, tilted oval counter, and lower cup */
  const emberEye = (x, y, rx, ry) =>
    `M${n(x + rx * .35)} ${n(y - ry)}C${n(x - rx * .55)} ${n(y - ry)} ${n(x - rx)} ${n(y - ry * .2)} ${n(x - rx * .8)} ${n(y + ry * .65)}` +
    `C${n(x - rx * .55)} ${n(y + ry * 1.15)} ${n(x + rx * .35)} ${n(y + ry * .8)} ${n(x + rx * .85)} ${n(y + ry * .05)}` +
    `C${n(x + rx * 1.15)} ${n(y - ry * .55)} ${n(x + rx * .85)} ${n(y - ry)} ${n(x + rx * .35)} ${n(y - ry)}Z`;

  const emberOuter = (s, b) => {
    const tip = s ? 'L21 16L20.6 17.1' : 'Q20.7 15.1 20.7 16.6';
    if (b) {
      return `M14.6 3.15C17.8 3.15 20.1 4.4 19.8 6.8C19.5 9.5 16.5 12.6 12.4 14.4` +
        `C14.2 15.6 16.8 15.4 19.3 14.3` + tip +
        `C19.5 19.2 16.6 20.75 13.2 20.75C9.6 20.75 8.1 18.2 8.2 14.6` +
        `C8.2 9.4 10.6 3.15 14.6 3.15Z`;
    }
    return `M14.6 2.65C17.6 2.65 19.7 3.8 19.5 6C19.2 8.6 16.2 12.2 12.2 14.3` +
      `C14 16 17.2 15.7 19.5 14` + (s ? `L21.3 16.4` : `Q21 14.7 21.3 16.4`) +
      `C19.8 19.5 16.4 21.35 13.2 21.35C9.8 21.35 8.1 18.7 7.6 15.5` +
      `C5.5 15.3 3.4 14.7 2.65 13.8` + (s ? `L2.65 12.2` : `C2.25 13 2.55 11.8 3.6 11.5`) +
      `C5.1 11.3 6.5 11.9 7.8 11.7C8.5 7.4 10.9 2.65 14.6 2.65Z`;
  };

  const emberTail = s => `M8.6 11.6C6.4 11.6 4.4 11.1 3.2 11.3` + (s ? `L2 12.2V14` : `C2 11.8 1.8 13.2 2.2 14`) +
    `C3.2 14.9 5.5 15.5 8.6 15.6Z`;

  const emberEyeLine = (_, b) => b ? emberEye(13.9, 8.85, 1.85, 1.85) : emberEye(14.1, 8.45, 2.0, 2.25);

  const emberSolidTop = s =>
    `M7.6 11.7C8.3 7.1 10.8 2 14.6 2C18 2 20.3 3.4 20 5.9C19.7 8.8 16.5 12.4 12.2 14.4L7.6 11.7Z` +
    emberEye(14.1, 8.35, 2.15, 2.45);

  const emberSolidBot = s =>
    `M7.6 11.7L12.2 14.4C14 16.2 17.3 15.9 19.8 13.9` + (s ? `L21.8 16.4` : `Q21.4 14.6 21.8 16.4`) +
    `C20.2 19.9 16.6 22 13.2 22C9.5 22 7.5 19.1 7.1 15.8C5 15.6 2.9 14.9 2.1 13.9` +
    (s ? `L2.1 12.1` : `C1.7 13 2.1 11.6 3.3 11.2`) + `C4.9 11 6.4 11.7 7.6 11.7Z`;

  const emberSolidFull = s =>
    `M14.6 2C18 2 20.3 3.4 20 5.9C19.7 8.8 16.5 12.4 12.2 14.4` +
    `C14 16.2 17.3 15.9 19.8 13.9` + (s ? `L21.8 16.4` : `Q21.4 14.6 21.8 16.4`) +
    `C20.2 19.9 16.6 22 13.2 22C9.5 22 7.5 19.1 7.1 15.8C5 15.6 2.9 14.9 2.1 13.9` +
    (s ? `L2.1 12.1` : `C1.7 13 2.1 11.6 3.3 11.2`) + `C4.9 11 6.4 11.7 7.6 11.7C8.3 7.1 10.8 2 14.6 2Z` +
    emberEye(14.1, 8.35, 2.15, 2.45);

  icon({
    name: 'ember', src: 'own',
    keys: 'ember, emberjs, letter e, cursive, script, framework, frontend, logo',
    parts: [
      { style: 'line', line: emberOuter, body: (s, b) => emberOuter(s, b) + emberEyeLine(s, b) },
      { style: 'line', line: emberEyeLine },
      { style: 'line', fill: (s, b) => b ? emberTail(s) : '' },
      { style: 'solid', tones: ['normal'], solid: emberSolidFull },
      { style: 'solid', tones: ['duotone'], tone: 1, solid: emberSolidBot },
      { style: 'solid', tones: ['duotone'], tone: 2, solid: emberSolidTop }
    ]
  });
}

{
  /* cypress: the 'cy' monogram inside its open circular ring; upper arc soft, 'cy' + lower tail strong */
  const cx = 12.5, cy = 12;
  const pt = (a, r) => [n(cx + r * Math.cos(a * Math.PI / 180)), n(cy + r * Math.sin(a * Math.PI / 180))];
  const ringArc = (a1, a2, r, sweep = 1) => {
    const [x1, y1] = pt(a1, r), [x2, y2] = pt(a2, r);
    const large = Math.abs(a2 - a1) > 180 ? 1 : 0;
    return `M${x1} ${y1}A${r} ${r} 0 ${large} ${sweep} ${x2} ${y2}`;
  };
  const ringBand = (a1, a2, rIn, rOut, s) => {
    const [ox1, oy1] = pt(a1, rOut), [ox2, oy2] = pt(a2, rOut);
    const [ix2, iy2] = pt(a2, rIn), [ix1, iy1] = pt(a1, rIn);
    const large = Math.abs(a2 - a1) > 180 ? 1 : 0;
    const cap = (ax, ay, bx, by, sweep) => {
      const r = n((rOut - rIn) / 2);
      return s ? `L${bx} ${by}` : `A${r} ${r} 0 0 ${sweep} ${bx} ${by}`;
    };
    return `M${ox1} ${oy1}A${rOut} ${rOut} 0 ${large} 1 ${ox2} ${oy2}` +
      cap(ox2, oy2, ix2, iy2, 1) +
      `A${rIn} ${rIn} 0 ${large} 0 ${ix1} ${iy1}Z`;
  };

  /* 'c' centered at (9.25, 12), radius 2.5, open +-38 deg on the right */
  const cX = 9.25, cY = 12;
  const cPt = (a, r) => [n(cX + r * Math.cos(a * Math.PI / 180)), n(cY + r * Math.sin(a * Math.PI / 180))];
  const cLine = () => {
    const [x1, y1] = cPt(38, 2.5), [x2, y2] = cPt(-38, 2.5);
    return `M${x1} ${y1}A2.5 2.5 0 1 1 ${x2} ${y2}`;
  };
  const cSolid = (rIn, rOut, s) => {
    const [ox1, oy1] = cPt(38, rOut), [ox2, oy2] = cPt(-38, rOut);
    const [ix2, iy2] = cPt(-38, rIn), [ix1, iy1] = cPt(38, rIn);
    const capR = n((rOut - rIn) / 2);
    return `M${ox1} ${oy1}A${rOut} ${rOut} 0 1 1 ${ox2} ${oy2}` +
      (s ? `L${ix2} ${iy2}` : `A${capR} ${capR} 0 0 1 ${ix2} ${iy2}`) +
      `A${rIn} ${rIn} 0 1 0 ${ix1} ${iy1}` +
      (s ? 'Z' : `A${capR} ${capR} 0 0 1 ${ox1} ${oy1}Z`);
  };

  /* 'y' arm & diagonal tail flowing into the bottom of the ring at (12.5, 21.05) */
  const yLine = 'M13.35 8.75L15.65 14.3M18.68 8.75L14.02 20.13Q13.64 21.05 12.5 21.05';
  const yBoldFill = s => {
    const capL = s ? 'H14.1' : 'A.75 .75 0 0 1 14.1 8.75';
    const capR = s ? 'H19.45' : 'A.77 .77 0 0 1 19.45 8.75';
    return `M12.6 8.75${capL}L15.9 13.2L17.9 8.75${capR}L14.65 19.9Q14.15 21.1 12.5 21.8V20.3Q13.45 20.15 13.7 19.5L15.15 15.1Z`;
  };
  const ySolid = (rIn, rOut, s) => {
    const [ox1, oy1] = pt(165, rOut), [ix1, iy1] = pt(165, rIn);
    const [oxB, oyB] = pt(90, rOut), [ixB, iyB] = pt(90, rIn);
    return `M${ox1} ${oy1}A${rOut} ${rOut} 0 0 0 ${oxB} ${oyB}` +
      `Q14.07 ${oyB} 14.75 20.2L19.45 8.75` +
      (s ? 'H17.9' : 'A.78 .78 0 0 0 17.9 8.75') +
      `L15.9 13.2L14.12 8.75` +
      (s ? 'H12.6' : 'A.76 .76 0 0 0 12.6 8.75') +
      `L15.2 15.1L13.5 19.65Q13.25 ${iyB} ${ixB} ${iyB}` +
      `A${rIn} ${rIn} 0 0 1 ${ix1} ${iy1}Z`;
  };

  icon({
    name: 'cypress', src: 'own',
    keys: 'cypress, testing, e2e, browser, automation, javascript, cy, logo',
    parts: [
      /* soft disc body inside the ring in line duo so normal and duo differ in all weights */
      { style: 'line', body: C(cx, cy, 9.05) },
      /* upper ring arc (165..332 deg) */
      { style: 'line', line: ringArc(165, 332, 9.05, 1) },
      /* lower ring arc (165 -> 90 deg) + y tail */
      { style: 'line', tone: 2, line: ringArc(165, 90, 9.05, 0) },
      /* c and y: strokes in thin/line, filled at real size in bold so they never collide */
      { style: 'line', tone: 2, line: (_, b) => b ? '' : cLine(), fill: (s, b) => b ? cSolid(1.75, 3.25, s) : '' },
      { style: 'line', tone: 2, line: (_, b) => b ? '' : yLine, fill: (s, b) => b ? yBoldFill(s) : '' },
      /* solid: upper green ring (tone 1), lower arc + y + c (tone 2) */
      { style: 'solid', tone: 1, solid: s => ringBand(165, 332, 8.25, 9.85, s) },
      { style: 'solid', tone: 2, solid: s => ySolid(8.25, 9.85, s) + cSolid(1.75, 3.25, s) }
    ]
  });
}

{
  /* kotlin: K-flag square; bold sharp pulls right corners in so 45-deg miters stay within 1..23 */
  const kLine = (s, b) => {
    const rx = b && s ? 19.5 : b ? 20.75 : 20.6;
    const t = b ? 3.25 : 2.75, bt = b ? 20.75 : 21.25;
    const nx = n(rx - (12 - t));
    return P([[t, t], [rx, t], [nx, 12], [rx, bt], [t, bt]], s ? 0 : .8);
  };
  icon({
    name: 'kotlin', src: 'own',
    keys: 'kotlin, jetbrains, android, jvm, language, flag, chevron, logo',
    parts: [
      { style: 'line', line: kLine, body: kLine },
      { style: 'solid', tones: ['normal'], solid: s => P([[2, 2], [22, 2], [12, 12], [22, 22], [2, 22]], s ? 0 : .8) },
      { style: 'solid', tones: ['duotone'], tone: 1, solid: s => P([[2, 2], [22, 2], [12, 12, 0], [2, 22, 0]], s ? 0 : .8) },
      { style: 'solid', tones: ['duotone'], tone: 2, solid: s => P([[12, 12, 0], [22, 22], [2, 22, 0]], s ? 0 : .8) }
    ]
  });
}

{
  /* sentry: continuous winding triangle & nested signal waves */
  const sentryTri = s => P([[12, 4.05], [20.95, 19.95], [2.95, 19.95]], s ? .9 : 1.8);
  const sentryOuterLine = (_, b) =>
    `M8.8 8.3L11.1 4.45Q12 3.3 12.9 4.45L20.5 18.85Q21.25 20.05 19.9 20.05H${b ? 18.8 : 18.4}`;
  const sentryInnerLine = 'M4.08 16.45L3.1 18.55Q2.55 20.05 4.1 20.05H8.85C8.9 17.5 7.45 15.3 5.1 14.3L6.9 11.3C10.2 13.05 12.1 16.35 12.25 20.05H15.65C15.65 14.95 13.05 10.25 8.8 8.3';
  /* in bold, inner continuous ribbon is filled at 1.35 wide and nudged slightly inward for >=1.2 clearance from bold outer frame */
  const sentryInnerBold = s =>
    `M3.5 16.15L2.6 18.05C2.05 19.2 2.7 20.7 4 20.7H9.4C9.5 17.9 8.15 15.35 5.95 13.95L7.1 12.05C9.85 13.85 11.4 17.05 11.55 20.7H16.05` +
    `C16.1 15.4 13.5 10.55 9.4 7.85L8.3 8.55C12.1 10.65 14.45 14.75 14.65 19.35H12.9C12.65 15.45 10.45 12.05 6.8 10.2L4.35 14.0` +
    `C6.3 14.95 7.65 16.85 7.95 19.35H3.9C3.65 19.35 3.6 19.1 3.75 18.85L4.7 16.85` +
    (s ? 'Z' : 'A.67 .67 0 0 0 3.5 16.15Z');

  const sentrySolidOuter = s =>
    `M7.75 8.6L10.4 4.1C11.15 2.85 12.85 2.85 13.6 4.1L21.75 18.05C22.4 19.25 21.55 20.8 20.15 20.8H18.25` +
    (s ? 'V19.3H20.15' : 'A.75 .75 0 0 1 18.25 19.3H20.15') +
    `C20.4 19.3 20.5 19 20.35 18.8L12.15 4.75C12 4.65 11.8 4.7 11.7 4.85L9.85 8.05Z`;

  const sentrySolidInner = s =>
    `M7.75 8.6C11.85 10.65 14.55 14.7 14.85 19.3H13C12.7 15.35 10.35 11.9 6.8 10.2L4.4 14.4C6.35 15.3 7.75 17.1 8.1 19.3H3.85` +
    `C3.55 19.3 3.45 19 3.6 18.8L4.75 16.8` + (s ? 'L3.4 16.05' : 'A.77 .77 0 0 0 3.4 16.05') +
    `L2.25 18.05C1.65 19.2 2.45 20.8 3.85 20.8H9.65C9.85 18.1 8.65 15.45 6.45 13.85L7.35 12.25C10.15 14.2 11.7 17.45 11.5 20.8H16.4` +
    `C16.65 15.7 14.15 10.85 9.85 8.05Z`;

  icon({
    name: 'sentry', src: 'own',
    keys: 'sentry, monitoring, errors, crash, triangle, waves, devops, logo',
    parts: [
      { style: 'line', body: sentryTri },
      { style: 'line', line: sentryOuterLine },
      { style: 'line', tone: 2, line: (_, b) => b ? '' : sentryInnerLine, fill: (s, b) => b ? sentryInnerBold(s) : '' },
      { style: 'solid', tone: 1, solid: sentrySolidOuter },
      { style: 'solid', tone: 2, solid: sentrySolidInner }
    ]
  });
}

