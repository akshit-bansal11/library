/* Redrawn logos (batch 08). Still icons, 16 styles (4 weights x 2 corners x 2 tones). */
{
  const n = v => +v.toFixed(3);

  { /* typesense: t, s and cursor bar */
    const sLine = (s, b) => {
      const xL = b ? 10.2 : 9.8, xB = b ? 9.7 : 9.2;
      return `M16.2 9.75C14.9 8.95 13.6 8.85 12.6 9.05C11.1 9.35 ${xL} 10.15 ${xL} 11.4` +
        `C${xL} 12.75 11.5 13.25 13 13.75C14.6 14.3 15.65 14.85 15.65 16.15` +
        `C15.65 17.45 14.4 18.2 12.6 18.2C11.3 18.2 10.2 17.9 ${xB} 17.3`;
    };
    const tLine = (s, b) => {
      const x = b ? 4 : 4.3, xBarL = s ? 2 : 2.6, xBarR = b ? 6.3 : 7.5, xFoot = b ? 6.1 : 7.2;
      return P([[x, 5.5], [x, 18.25], [xFoot, 18.25]], s ? 0 : 1.2, false) + L([xBarL, 8.95], [xBarR, 8.95]);
    };
    const barLine = (s, b) => L([21.2, s ? 2 : 3.25], [21.2, s ? 22 : 20.75]);
    const barSolid = s => box(20.47, 2.06, 22, 21.94, s ? 0 : .75);

    const tSolid = 'M7.87 8.34C7.93 8.76 7.93 9.15 7.87 9.56H5.14V16.76C5.14 17.36 5.42 17.66 5.98 17.66H7.61' +
      'C7.76 18.08 7.78 18.5 7.72 18.85C7.06 18.93 6.38 18.97 5.68 18.97C4.29 18.97 3.59 18.38 3.59 17.19V9.54H2.06' +
      'C2 9.15 2 8.76 2.06 8.34H3.59V6.1C3.59 5.39 3.88 5.03 4.43 5.03H5.01L5.14 5.15V8.38Z';
    const sSolid = 'M8.69 18.12C8.72 17.46 9.04 16.69 9.52 16.19C10.65 16.81 11.64 17.11 12.5 17.11' +
      'C13.5 17.11 14.08 16.74 14.08 16.09C14.08 15.59 13.7 15.19 12.93 14.89L11.73 14.44C9.93 13.78 9.03 12.73 9.03 11.29' +
      'C9.03 9.48 10.67 7.95 13.01 7.95C14.2 7.95 15.61 8.28 16.74 8.78C16.72 9.52 16.43 10.35 15.94 10.75' +
      'C14.82 10.26 13.84 10.01 13.01 10.01C12.2 10.01 11.81 10.38 11.81 10.97C11.81 11.41 12.17 11.76 12.88 12.02' +
      'L14.19 12.49C16.05 13.15 16.97 14.27 16.97 15.83C16.97 17.85 15.32 19.17 12.58 19.17C11.2 19.17 9.9 18.82 8.69 18.12Z';

    icon({
      name: 'typesense', src: 'own', keys: 'search, database, engine, text, cursor, letters, ts, logo',
      parts: [
        { style: 'line', tone: 2, line: tLine },
        { style: 'line', tone: 2, line: sLine },
        { style: 'line', tones: ['normal'], line: barLine },
        { style: 'line', tones: ['duotone'], body: barSolid },
        { style: 'solid', tone: 2, solid: tSolid + sSolid },
        { style: 'solid', tone: 1, solid: barSolid }
      ]
    });
  }

  { /* microsoft-access: three-tier cylinder behind a front rounded tile with letter A */
    const cylLine = (s, b) => {
      const o = b ? 1.25 : .75, xL = 5.75 + o, xR = 20.75 - o, rx = 7.5 - o, ry = b ? 2.05 : 2.3;
      const cyT = n(2 + o + ry), cyB = n(22 - o - ry), cy1 = 9.6, cy2 = 14.5;
      const dy = n(ry * Math.sqrt(1 - (2.75 / rx) ** 2));
      return `M${xL} ${cyT}A${rx} ${ry} 0 1 0 ${xR} ${cyT}A${rx} ${ry} 0 1 0 ${xL} ${cyT}Z` +
        `M${xL} ${cyT}V12.25M${xR} ${cyT}V${cyB}` +
        `M${xL} ${cy1}A${rx} ${ry} 0 0 0 ${xR} ${cy1}` +
        `M10.5 ${n(cy2 + dy)}A${rx} ${ry} 0 0 0 ${xR} ${cy2}` +
        `M10.5 ${n(cyB + dy)}A${rx} ${ry} 0 0 0 ${xR} ${cyB}`;
    };
    const cylBody = (s, b) => {
      const o = b ? 1.25 : .75, xL = 5.75 + o, xR = 20.75 - o, rx = 7.5 - o, ry = b ? 2.05 : 2.3;
      const cyT = n(2 + o + ry), cyB = n(22 - o - ry);
      const dy = n(ry * Math.sqrt(1 - (2.75 / rx) ** 2));
      return `M${xL} ${cyT}A${rx} ${ry} 0 0 1 ${xR} ${cyT}V${cyB}A${rx} ${ry} 0 0 1 10.5 ${n(cyB + dy)}V12.25H${xL}Z`;
    };
    const tileLine = s => box(4, 12.25, 10.5, 18.75, s ? 0 : 1);
    const letterA = (s, b) => {
      if (b) return 'M5.9 17L6.85 14H7.65L8.6 17H7.9L7.7 16.35H6.8L6.6 17ZM6.95 15.75H7.55L7.25 14.7Z';
      return 'M5.45 17.3L6.65 13.7H7.85L9.05 17.3H8.15L7.9 16.5H6.6L6.35 17.3ZM6.8 15.8H7.7L7.25 14.4Z';
    };

    const cylSolid = (() => {
      const rx = 7.5, ry = 2.5, xL = 5.75, xR = 20.75, xC = 12.2;
      const dy = n(ry * Math.sqrt(1 - ((13.25 - xC) / rx) ** 2));
      const bandRight = (cyTop, cyBot) =>
        `M${xC} ${n(cyTop + dy)}A${rx} ${ry} 0 0 0 ${xR} ${cyTop}V${cyBot}A${rx} ${ry} 0 0 1 ${xC} ${n(cyBot + dy)}Z`;
      const top = `M${xL} 4.5A${rx} ${ry} 0 1 0 ${xR} 4.5A${rx} ${ry} 0 1 0 ${xL} 4.5Z`;
      const b1 = `M${xL} 5.45A${rx} ${ry} 0 0 0 ${xR} 5.45V8A${rx} ${ry} 0 0 1 ${xL} 8Z`;
      return top + b1 + bandRight(8.95, 14.2) + bandRight(15.15, 19.5);
    })();
    const tileSolid = s => box(3.25, 11.5, 11.25, 19.5, s ? 0 : 1.6);
    const aSolid = 'M5 17.8L6.6 13.2H7.9L9.5 17.8H8.35L8.05 16.9H6.45L6.15 17.8ZM6.65 15.95H7.85L7.25 14.1Z';

    icon({
      name: 'microsoft-access', src: 'own', keys: 'microsoft, access, database, office, cylinder, letter a, tile, logo',
      parts: [
        { style: 'line', line: cylLine, body: cylBody },
        { style: 'line', tone: 2, line: tileLine, fill: letterA },
        { style: 'solid', tone: 1, solid: cylSolid },
        { style: 'solid', tone: 2, solid: s => tileSolid(s) + aSolid }
      ]
    });
  }

  { /* microsoft-sql-server: wireframe database cylinder with sweeping wireframe wing */
    const domeLine = (s, b) => {
      const yT = b ? 3.25 : 2.75, xL = b ? 6.4 : 6.1;
      return `M${xL} 4.5C6.8 3.7 8.7 ${n(yT + .1)} 10.4 ${yT}C10.6 3.7 10.9 4.7 11.3 5.45`;
    };
    const bowlLine = (s, b) => {
      const o = b ? 1.25 : .75, xL = 2.8 + o, yB = 22 - o, xR = b ? 13.5 : 13.8;
      return `M5.5 15.1C4.1 16.2 ${xL} 17.4 ${xL} 18.6C${xL} 20.5 7.2 ${yB} 11.6 ${yB}C12.8 19.8 14.4 16.4 ${xR} 12.1`;
    };
    const cylBody = (s, b) => {
      const o = b ? 1.25 : .75, xL = 2.8 + o, yB = 22 - o, xR = b ? 13.5 : 13.8;
      return domeLine(s, b) + 'Z' + bowlLine(s, b) + 'Z';
    };
    const bowlRibs = 'M4.7 17.6Q8.8 16.7 12.8 15M9.5 14Q9.4 17.4 7.9 20.6';
    const bowlRibsFill = 'M4.6 17.2Q8.8 16.3 12.9 14.6L13 15.35Q8.9 17.1 4.7 17.95Z' +
      'M9.1 14.2H9.9Q9.8 17.4 8.3 20.7L7.5 20.5Q9 17.3 9.1 14.2Z';

    const wingLine = (s, b) => {
      const xTip = b ? 19.8 : 20.4, xTail = b ? 4.8 : 4.2, yTail = b ? 15.1 : 15.5;
      return `M6.5 4.8Q5.9 4.25 6.8 4.6C11.2 5.7 15.8 6.5 18.8 9.2Q${xTip} 10.25 18.7 11.1` +
        `C14.3 12 9.4 13.2 5.1 15.1Q${xTail} ${yTail} 5 14.5C7.6 12.2 8.4 9.7 8 8.1C7.7 6.8 7.1 5.6 6.5 4.8Z`;
    };
    const wingRibs = 'M8.5 9.75Q12.3 9.3 15.9 9.65M11.1 6.2Q11.4 9.2 10.4 12.1';
    const wingRibsFill = 'M8.5 9.4Q12.3 8.95 15.9 9.3V10.05Q12.3 9.7 8.5 10.1Z' +
      'M10.75 6.2H11.5Q11.75 9.2 10.8 12.15L10.05 11.95Q11 9.1 10.75 6.2Z';

    const domeSolid = 'M6.6 3.3C7.3 2.7 8.9 2.2 10.6 2C10.7 3 10.9 3.9 11.3 4.65C9.6 4.1 7.9 3.7 6.6 3.3Z';
    const bowlSolid = 'M5 16.8C3.4 17.7 2.7 18.6 2.9 19.6C3.4 21.1 7.4 22 12 22C13.1 20.4 14.7 17 14 13C11.4 13.6 7.8 15 5 16.8Z' +
      'M4.5 18.6C5.4 17.8 6.6 17 7.9 16.5L7.7 20C6 19.7 4.7 19.2 4.5 18.6Z' +
      'M9.1 16C10.2 15.5 11.3 15.1 12.4 14.8C12.5 15.5 12.5 16.3 12.4 17L8.9 17.8Z' +
      'M8.8 18.9L12.1 18.2C11.8 19.2 11.4 20 11 20.7C10.2 20.6 9.4 20.5 8.6 20.3Z';
    const wingSolid = 'M5.8 4.1C6.8 4.9 8.7 5.3 11 5.6C15.1 6.2 18.9 7.1 21.2 10.4C16.5 11.1 11.4 12.5 6.8 14.5L3.8 16C5.6 13.9 8.2 11.8 8.2 9.7C8.2 7.3 6.2 5.6 5.8 4.1Z' +
      'M9.6 6.8L14.8 7.5L14.5 8.9H9.8Z' +
      'M9.7 9.95H14.5L14 11.3L8.9 12.3Z';

    icon({
      name: 'microsoft-sql-server', src: 'own', keys: 'microsoft, sql, server, database, wireframe, wing, cylinder, logo',
      parts: [
        { style: 'line', tone: 1, line: domeLine },
        { style: 'line', tone: 1, line: bowlLine, body: cylBody },
        { style: 'line', tone: 1, line: (s, b) => b ? '' : bowlRibs, fill: (s, b) => b ? bowlRibsFill : '' },
        { style: 'line', tone: 2, line: wingLine },
        { style: 'line', tone: 2, line: (s, b) => b ? '' : wingRibs, fill: (s, b) => b ? wingRibsFill : '' },
        { style: 'solid', tone: 1, solid: domeSolid + bowlSolid },
        { style: 'solid', tone: 2, solid: wingSolid }
      ]
    });
  }

  { /* nuxthub: two overlapping triangulated wireframe Nuxt mountains */
    const leftOuter = (s, b) => P([[9.62, b ? 6.7 : 6.1], [b ? 3.35 : 2.8, b ? 17.4 : 17.9], [b ? 9.8 : 10.2, b ? 17.4 : 17.9], [b ? 12.1 : 12.4, b ? 13.8 : 14.2]], s ? .001 : 1);
    const leftInner = 'M9.62 9.4L5.7 16H9.7L11.1 13.2Z';
    const rightOuter = (s, b) => {
      const yB = b ? 17.4 : 17.9, xR = b ? 20.65 : 21.2, r = s ? .001 : 1;
      return P([[12.2, 12.8], [15.57, b ? 8.3 : 8.1], [xR, yB], [12.9, yB], [14.1, 15.8]], r, false);
    };
    const rightInner = 'M15.57 11.3L13.6 15.9H18.2Z';
    const meshFill = (s, b) => {
      const w = b ? .4 : .32;
      const seg = (x1, y1, x2, y2) => {
        const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy), nx = -dy / len * w, ny = dx / len * w;
        return `M${n(x1 + nx)} ${n(y1 + ny)}L${n(x2 + nx)} ${n(y2 + ny)}L${n(x2 - nx)} ${n(y2 - ny)}L${n(x1 - nx)} ${n(y1 - ny)}Z`;
      };
      return seg(7.4, 9.6, 11.3, 9.3) + seg(4.6, 14.4, 5.9, 16) + seg(5.9, 16, 4.9, 17.6) +
        seg(11.3, 12.6, 13.7, 10.7) + seg(13.7, 10.7, 15.1, 10.9) + seg(10.3, 15.6, 12.4, 15.6) +
        seg(14.3, 16, 16.8, 17.5) + seg(16.8, 17.5, 18.7, 16) + seg(13.9, 10.8, 17.1, 10.8);
    };

    const leftSolid = s => {
      const r = s ? 0 : 1.1, q = s ? 0 : .001;
      const outer = P([[9.62, 5.33, r], [2, 18.67, r], [10.3, 18.67, 0], [12.8, 14.3, 0], [11.5, 12, 0], [13.2, 9.8, 0]], q);
      const holes = 'M9.62 9.2L6.2 14.7H10.2L11.2 12.6Z' +
        'M5.4 15.7L4.3 17.7H7Z' +
        'M8.1 15.7H10.3L9.2 17.7Z';
      return outer + holes;
    };
    const rightSolid = s => {
      const r = s ? 0 : 1.1, q = s ? 0 : .001;
      const outer = P([[15.57, 7.35, r], [13.2, 9.8, 0], [11.5, 12, 0], [12.8, 14.3, 0], [11.1, 17.3, 0], [12.7, 18.67, 0], [22, 18.67, r]], q);
      const holes = 'M15.57 10.6L13.6 14.7H17.9Z' +
        'M13.6 15.7H16.4L14.9 17.7Z' +
        'M17.5 15.7L18.8 17.7H16.2Z';
      return outer + holes;
    };

    icon({
      name: 'nuxthub', src: 'own', keys: 'nuxt, hub, mountains, wireframe, mesh, triangles, vue, logo',
      parts: [
        { style: 'line', tone: 1, line: leftOuter, body: leftOuter },
        { style: 'line', tone: 1, line: (s, b) => b ? '' : leftInner },
        { style: 'line', tone: 2, line: rightOuter },
        { style: 'line', tone: 2, line: (s, b) => b ? '' : rightInner },
        { style: 'line', tone: 2, fill: meshFill },
        { style: 'solid', tone: 1, solid: leftSolid },
        { style: 'solid', tone: 2, solid: rightSolid }
      ]
    });
  }

  { /* pinia: pineapple with three crown leaves, eyes and smile */
    const bodyLine = (s, b) => b
      ? 'M11.63 9.26C8.8 9.26 6.56 12.3 6.56 16.39C6.56 19.7 8.7 20.75 11.63 20.75C14.56 20.75 16.7 19.7 16.7 16.39C16.7 12.3 14.46 9.26 11.63 9.26Z'
      : 'M11.63 8.76C8.6 8.76 6.06 12.1 6.06 16.39C6.06 20.1 8.4 21.25 11.63 21.25C14.86 21.25 17.2 20.1 17.2 16.39C17.2 12.1 14.66 8.76 11.63 8.76Z';
    const leavesLine = s => {
      const m = s
        ? 'M10.65 8.8C10.5 6.3 11.6 3.8 12.85 2.75Q13.05 2.55 13.15 2.85C13.9 4.5 14 6.8 13.25 8.95'
        : 'M10.65 8.8C10.45 6.4 11.75 3.4 12.85 2.75C13.65 3.4 14.25 6.4 13.25 8.95';
      const l = s
        ? 'M8.1 10.5C7.15 8.6 6.95 6.3 7.35 5.25Q7.45 5.05 7.65 5.15C8.65 5.6 9.85 7.1 10.25 8.9'
        : 'M8.1 10.5C7.1 8.5 6.9 6 7.45 5.25C8.3 5.2 9.8 6.8 10.25 8.9';
      const r = s
        ? 'M13.7 9.25C14.6 7.5 16.3 6.3 17.75 6.35Q17.95 6.35 17.9 6.6C17.7 8 16.6 9.8 15.2 10.9'
        : 'M13.7 9.25C14.7 7.4 16.6 6.2 17.85 6.45C18.1 7.3 17.1 9.6 15.2 10.9';
      return m + l + r;
    };
    const leavesBoldFill = s => {
      const m = s
        ? 'M11.6 7.1C10.6 5.9 10.9 3.6 12.95 2.1Q13.15 1.95 13.3 2.2C14.5 3.9 14.1 6.2 12.75 7.15Z'
        : 'M11.6 7.1C10.4 5.9 10.9 3.2 13.05 2C14.6 3.5 14.3 6.3 12.6 7.15Z';
      const l = s
        ? 'M9.7 7.7C8.2 7.5 7 5.8 7 4.7Q7 4.45 7.25 4.5C8.7 4.8 10.2 6.2 9.95 7.6Z'
        : 'M9.7 7.7C8.1 7.5 6.8 5.6 7 4.7C8.3 4.6 10.2 6.1 9.95 7.6Z';
      const r = s
        ? 'M14.2 8.2C14.3 6.7 16.4 5.8 18.45 6Q18.7 6.05 18.6 6.3C18.2 7.5 16.2 8.9 14.3 8.45Z'
        : 'M14.2 8.2C14.2 6.6 16.5 5.7 18.55 6.1C18.4 7.5 16.2 9 14.3 8.45Z';
      return m + l + r;
    };
    const faceLineFill = C(8.75, 13.7, .9) + C(14.5, 13.85, .9) +
      'M10.55 14.65C11.15 15.25 12.05 15.25 12.65 14.7A.3 .3 0 0 1 13.05 15.15C12.25 15.85 10.95 15.85 10.15 15.1A.3 .3 0 0 1 10.55 14.65Z';

    const bodySolid = 'M11.63 22C15.12 22 17.95 20.99 17.95 16.39C17.95 11.79 15.12 8.01 11.63 8.01C8.14 8.01 5.31 11.79 5.31 16.39C5.31 20.99 8.14 22 11.63 22Z';
    const faceSolid = C(8.6, 13.7, .92) + C(14.65, 13.85, .92) +
      'M10.65 14.55C11.2 15.05 12.05 15.05 12.6 14.6A.45 .45 0 0 1 13.2 15.28C12.35 16.02 10.9 16.02 10.05 15.23A.45 .45 0 0 1 10.65 14.55Z';
    const leavesSolid = s => {
      const m = s
        ? 'M11.7 7.05C10.6 5.9 10.9 3.6 13.05 2.05Q13.2 1.95 13.35 2.15C14.55 3.9 14.1 6.2 12.8 7.1Z'
        : 'M11.7 7.05C10.45 5.9 10.9 3.2 13.15 2C14.7 3.5 14.3 6.3 12.65 7.1Z';
      const l = s
        ? 'M9.5 7.65C8 7.45 6.9 5.7 6.95 4.7Q7 4.45 7.25 4.5C8.7 4.8 10 6.1 9.75 7.55Z'
        : 'M9.5 7.65C7.9 7.45 6.7 5.5 6.98 4.69C8.3 4.6 10 6.1 9.75 7.55Z';
      const r = s
        ? 'M14.3 8.2C14.4 6.7 16.5 5.8 18.55 6.05Q18.75 6.1 18.65 6.3C18.2 7.5 16.3 8.9 14.4 8.45Z'
        : 'M14.3 8.2C14.3 6.6 16.6 5.7 18.61 6.15C18.45 7.5 16.3 9 14.4 8.45Z';
      return m + l + r;
    };

    icon({
      name: 'pinia', src: 'own', keys: 'pinia, vue, pineapple, store, state, kawaii, fruit, logo',
      parts: [
        { style: 'line', tone: 1, line: bodyLine, body: bodyLine },
        { style: 'line', tone: 2, line: (s, b) => b ? '' : leavesLine(s), fill: (s, b) => b ? leavesBoldFill(s) : '' },
        { style: 'line', tone: 2, fill: faceLineFill },
        { style: 'solid', tone: 1, solid: bodySolid + faceSolid },
        { style: 'solid', tone: 2, tones: ['duotone'], solid: faceSolid },
        { style: 'solid', tone: 2, solid: leavesSolid }
      ]
    });
  }

  { /* qwik: hexagon with tail and lightning bolt cutout */
    const hexLine = (s, b) => {
      const o = b ? 1.25 : .75, r = s ? .001 : 1.3;
      return P([
        [7.4, 2 + o], [16.5, 2 + o], [21.35 - o, 10.6], [17.1, 18.4 - o],
        [18.2, 21.2 - o * .4, s ? .001 : .4], [11.6, 19.25 - o], [7.4, 19.25 - o], [2.65 + o, 10.6]
      ], r);
    };
    const hexBody = (s, b) => {
      const o = b ? 1.25 : .75, r = s ? .001 : 1.3;
      return P([[9, 2 + o], [7.4, 2 + o], [2.65 + o, 10.6], [7.4, 19.25 - o], [14.5, 19.25 - o]], r);
    };
    const boltLine = s => P([[15.7, 10.7], [9.8, 5.2], [10.3, 9.1], [8.1, 10.7], [14.3, 16], [13.9, 12]], s ? .001 : .25);
    const boltBold = s => P([[15.8, 10.7], [9.8, 5.3], [10.4, 9.4], [8.2, 10.7], [14.3, 16.1], [13.8, 12]], s ? .001 : .25);

    const leftSolid = s => {
      const r = s ? 0 : 1.5, q = s ? 0 : .001;
      return P([[9.2, 2, 0], [7.4, 2, r], [2.65, 10.6, r], [7.4, 19.25, r], [14.8, 19.25, 0], [14.8, 18, 0], [7.85, 10.67, 0], [10, 9, 0], [9.2, 3.3, 0]], q);
    };
    const rightSolid = s => {
      const r = s ? 0 : 1.5, q = s ? 0 : .001;
      return P([[9.2, 2, 0], [16.5, 2, r], [21.35, 10.6, r], [17.2, 18.2, 0], [18.9, 22, s ? 0 : .25], [11.5, 19.25, 0], [14.8, 19.25, 0], [14.8, 18, 0], [14.4, 12, 0], [16, 10.75, 0], [9.2, 3.3, 0]], q);
    };

    icon({
      name: 'qwik', src: 'own', keys: 'qwik, framework, bolt, lightning, hexagon, letter q, web, logo',
      parts: [
        { style: 'line', tone: 1, line: hexLine, body: hexBody },
        { style: 'line', tone: 2, line: (s, b) => b ? '' : boltLine(s), fill: (s, b) => b ? boltBold(s) : '' },
        { style: 'solid', tone: 1, solid: leftSolid },
        { style: 'solid', tone: 2, solid: rightSolid }
      ]
    });
  }
}

