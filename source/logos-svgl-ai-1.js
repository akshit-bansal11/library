/* AI logos from svgl, batch 1. Still icons only (16 styles). */
{
  const R = (s, r) => s ? 0 : r;
  const val = (g, s, b) => typeof g === 'function' ? g(s, b) : g;
  const nb = g => (s, b) => b ? '' : val(g, s, b);
  const ob = g => (s, b) => b ? val(g, s, b) : '';
  const shape = (line, solid, more = {}) => [
    { style: 'line', line, ...(more.tone > 1 ? {} : { body: line }), ...more },
    { style: 'solid', solid, ...more }
  ];

  { /* amazon-q: rounded purple hexagon with Q-ring, central hexagon and diagonal tail */
    const hex = (rad, r = 0, cx = 12, cy = 12) => s => P([
      [cx, n(cy - rad)],
      [n(cx + rad * .866), n(cy - rad * .5)],
      [n(cx + rad * .866), n(cy + rad * .5)],
      [cx, n(cy + rad)],
      [n(cx - rad * .866), n(cy + rad * .5)],
      [n(cx - rad * .866), n(cy - rad * .5)]
    ], R(s, r));
    const outerLine = (s, b) => hex(b ? (s ? 8.65 : 9) : (s ? 9.25 : 9.6), b ? 1.6 : 1.8)(s);
    const outerSolid = s => hex(s ? 10 : 10.45, 2.1)(s);
    const qRingLine = (s, b) => hex(b ? 5.65 : 6.75, b ? 1 : 1.2)(s);
    const qOuter = hex(7.7, 1.3);
    const innerIsland = s => {
      const k = R(s, .9), t = R(s, .25);
      return P([
        [17.37, 14.4, t], [17.37, 8.9, k], [12, 5.8, k], [6.63, 8.9, k], [6.63, 15.1, k], [12, 18.2, k], [16.7, 15.49, t],
        [12.24, 12.96, t], [12, 13.45, t], [10.74, 12.72, t], [10.74, 11.27, t], [12, 10.55, t], [13.26, 11.27, t], [12.85, 11.86, t]
      ], 0);
    };
    const qCut = s => qOuter(s) + innerIsland(s);
    icon({
      name: 'amazon-q',
      src: 'own',
      keys: 'aws, amazon, ai, assistant, hexagon, letter q, developer, coding',
      parts: [
        { style: 'line', line: outerLine, body: outerLine },
        { style: 'line', tone: 2, line: qRingLine },
        { style: 'line', tone: 2, line: (s, b) => L([12, 12], b ? [16.33, 14.5] : [17.2, 15]) },
        { style: 'line', tone: 2, fill: hex(1.35, .25) },
        { style: 'solid', solid: s => outerSolid(s) + qCut(s) },
        { style: 'solid', tone: 2, tones: ['duotone'], solid: qCut }
      ]
    });
  }

  { /* amux-ai: wide symmetric arch ribbon with flat feet */
    const fullLine = (s, b) => {
      const k = b ? 1.25 : .75, x = n(2 + k), y = n(19.5 - k), top = n(4.5 + k), peak = n(13.17 - k);
      const bx = n(5.33 + .7 * k), ix = n(21 - k), c1 = n(17 - .7 * k), c2 = n(16.67 - .6 * k);
      const footR = s ? `L${n(24 - x)} ${y}H${ix}` : `Q${n(24 - x)} ${y} ${n(24 - x - .6)} ${y}H${ix}`;
      const footL = s ? `H${x}Z` : `H${n(x + .6)}Q${x} ${y} ${x} ${n(18.5 - .5 * k)}Z`;
      return `M${x} ${n(18.5 - .5 * k)}C${x} ${n(18.5 - .5 * k)} ${bx} ${top} 12 ${top}C${n(24 - bx)} ${top} ${n(24 - x)} ${n(18.5 - .5 * k)} ${n(24 - x)} ${n(18.5 - .5 * k)}` +
        footR + `C${c1} ${y} ${c2} ${peak} 12 ${peak}C${n(24 - c2)} ${peak} ${n(24 - c1)} ${y} ${n(24 - ix)} ${y}` + footL;
    };
    const leftSolid = s => 'M2 18.5C2 18.5 5.33 4.5 12 4.5V13.17C7.33 13.17 7 19.5 3 19.5' + (s ? 'H2Z' : 'Q2 19.5 2 18.5Z');
    const rightSolid = s => 'M12 4.5C18.67 4.5 22 18.5 22 18.5' + (s ? 'V19.5' : 'Q22 19.5 21 19.5') + 'C17 19.5 16.67 13.17 12 13.17Z';
    const fullSolid = s => 'M2 18.5C2 18.5 5.33 4.5 12 4.5C18.67 4.5 22 18.5 22 18.5' +
      (s ? 'V19.5' : 'Q22 19.5 21 19.5') + 'C17 19.5 16.67 13.17 12 13.17C7.33 13.17 7 19.5 3 19.5' + (s ? 'H2Z' : 'Q2 19.5 2 18.5Z');
    icon({
      name: 'amux-ai',
      src: 'own',
      keys: 'amux, ai, arch, ribbon, letter a, wave, bridge, logo',
      parts: [
        { style: 'line', line: fullLine, body: fullLine },
        { style: 'solid', tones: ['normal'], solid: fullSolid },
        { style: 'solid', tones: ['duotone'], solid: leftSolid },
        { style: 'solid', tone: 2, tones: ['duotone'], solid: rightSolid }
      ]
    });
  }

  { /* basewell: two overlapping D-shaped lobes, lower-left cyan and upper-right royal blue */
    const lobe = (x, y, X, Y, k = 0) => {
      const x0 = n(x + k), y0 = n(y + k), rl = n(4.84 - k), rr = n(5.18 - k), cx = n(X - 5.18), y1 = n(Y - k);
      return `M${x0} ${n(y + 4.84)}A${rl} ${rl} 0 0 1 ${n(x + 4.84)} ${y0}H${cx}A${rr} ${rr} 0 0 1 ${cx} ${y1}H${x0}Z`;
    };
    const l1 = (s, b) => lobe(2, 10.31, 16.52, 20.67, b ? 1.25 : .75);
    const l2 = (s, b) => lobe(7.48, 3.33, 22, 13.69, b ? 1.25 : .75);
    const l1Duo = 'M2 15.15A4.84 4.84 0 0 1 6.84 10.31H7.48V13.69H16.2A5.18 5.18 0 0 1 11.34 20.67H2Z';
    const l1Norm = s => 'M2 15.15A4.84 4.84 0 0 1 6.84 10.31H6.88' +
      (s ? 'V14.29H16.38' : 'V13.99Q6.88 14.29 7.18 14.29H16.38') + 'A5.18 5.18 0 0 1 11.34 20.67H2Z';
    const l2Solid = lobe(7.48, 3.33, 22, 13.69, 0);
    icon({
      name: 'basewell',
      src: 'own',
      keys: 'basewell, ai, layers, overlap, lobes, speech, knowledge, logo',
      parts: [
        { style: 'line', line: l1, body: l1 },
        { style: 'line', tone: 2, line: l2 },
        { style: 'solid', tones: ['normal'], solid: s => l1Norm(s) + l2Solid },
        { style: 'solid', tones: ['duotone'], solid: l1Duo },
        { style: 'solid', tone: 2, tones: ['duotone'], solid: l2Solid }
      ]
    });
  }

  { /* buildship: three-loop folded ribbon forming a B with a left curl */
    const part1 = (h, gap = 0) => {
      const x0 = n(12 - h), x1 = n(12 + h), rO = n(2.94 + h), rI = n(2.94 - h), yO = n(6.12 + rO), yI = n(6.12 + rI);
      const cutTop = n(14.94 - h - gap), cutBot = n(14.94 + h + gap);
      const hole = `M${x1} 6.12A${rI} ${rI} 0 1 1 14.94 ${yI}H${x1}Z`;
      const top = `M${x0} 6.12A${rO} ${rO} 0 1 1 14.94 ${yO}H${x1}V${cutTop}H${x0}Z`;
      const foot = `M${x0} ${cutBot}H${x1}V17.88H${x0}Z`;
      return top + foot + hole;
    };
    const part2 = h => {
      const x0 = n(12 - h), x1 = n(12 + h), rO = n(2.94 + h), rI = n(2.94 - h);
      return `M${x0} ${n(12 - rO)}H9.06A${rO} ${rO} 0 0 0 9.06 ${n(12 + rO)}H14.94` +
        `A${rI} ${rI} 0 1 1 ${x1} 17.88H${x0}A${rO} ${rO} 0 1 0 14.94 ${n(17.88 - rO)}H9.06` +
        `A${rI} ${rI} 0 0 1 9.06 ${n(12 - rI)}H${x0}Z`;
    };
    const stemLoop = 'M12 17.88V6.12A2.94 2.94 0 1 1 14.94 9.06H12';
    const curlLoop = 'M12 9.06H9.06A2.94 2.94 0 1 0 9.06 14.94H14.94A2.94 2.94 0 1 1 12 17.88';
    const loopBodies = C(14.94, 6.12, 2.94) + C(14.94, 17.88, 2.94) + C(9.06, 12, 2.94);
    icon({
      name: 'buildship',
      src: 'own',
      keys: 'buildship, ai, workflow, builder, ribbon, letter b, automation, logo',
      parts: [
        { style: 'line', body: loopBodies },
        { style: 'line', line: nb(stemLoop) },
        { style: 'line', tone: 2, line: nb(curlLoop) },
        { style: 'line', fill: ob(part1(.925)) },
        { style: 'line', tone: 2, fill: ob(part2(.925)) },
        { style: 'solid', tones: ['normal'], solid: part1(1.176, .45) + part2(1.176) },
        { style: 'solid', tones: ['duotone'], solid: part1(1.176) },
        { style: 'solid', tone: 2, tones: ['duotone'], solid: part2(1.176) }
      ]
    });
  }

  { /* cerebras: four concentric brain-wave arcs around a central C */
    const pt = (cx, cy, r, deg) => {
      const a = deg * Math.PI / 180;
      return [n(cx + r * Math.cos(a)), n(cy + r * Math.sin(a))];
    };
    const arc = (cx, cy, r, a1, a2) => {
      const [x1, y1] = pt(cx, cy, r, a1), [x2, y2] = pt(cx, cy, r, a2), lg = Math.abs(a2 - a1) > 180 ? 1 : 0;
      return `M${x1} ${y1}A${r} ${r} 0 ${lg} 0 ${x2} ${y2}`;
    };
    const band = (cx, cy, rIn, rOut, a1, a2, roundEnd = false) => {
      const [ox1, oy1] = pt(cx, cy, rOut, a1), [ox2, oy2] = pt(cx, cy, rOut, a2);
      const [ix2, iy2] = pt(cx, cy, rIn, a2), [ix1, iy1] = pt(cx, cy, rIn, a1);
      const lg = Math.abs(a2 - a1) > 180 ? 1 : 0, rc = n((rOut - rIn) / 2);
      const end2 = roundEnd ? `A${rc} ${rc} 0 0 0 ${ix2} ${iy2}` : `L${ix2} ${iy2}`;
      const end1 = roundEnd ? `A${rc} ${rc} 0 0 0 ${ox1} ${oy1}` : 'Z';
      return `M${ox1} ${oy1}A${rOut} ${rOut} 0 ${lg} 0 ${ox2} ${oy2}${end2}A${rIn} ${rIn} 0 ${lg} 1 ${ix1} ${iy1}${end1}`;
    };
    const rings = [[-90, -270, 9.35, 8.69, 10], [-50, -230, 7.53, 6.87, 8.19], [-62, -242, 5.7, 5.04, 6.36], [-90, -270, 3.9, 3.24, 4.55]];
    const boldRings = [[-90, -270, 9.4], [-50, -230, 7.55], [-62, -242, 5.7], [-90, -270, 3.85]];
    const cArc = arc(14.58, 12, 2.14, -45, -315);
    const cBand = (rIn, rOut, roundEnd = false) => band(14.58, 12, rIn, rOut, -45, -315, roundEnd);
    const brainBody = 'M14.36 2.65A9.35 9.35 0 0 0 14.36 21.35V15.9A3.9 3.9 0 0 1 14.36 8.1Z';
    icon({
      name: 'cerebras',
      src: 'own',
      keys: 'cerebras, ai, wafer, chip, brain, rings, compute, logo',
      parts: [
        { style: 'line', body: brainBody },
        ...rings.map(([a1, a2, r]) => ({ style: 'line', line: nb(arc(14.36, 12, r, a1, a2)) })),
        ...boldRings.map(([a1, a2, r]) => ({ style: 'line', fill: ob(s => band(14.36, 12, n(r - .81), n(r + .81), a1, a2, !s)) })),
        { style: 'line', tone: 2, line: nb(cArc) },
        { style: 'line', tone: 2, fill: ob(s => cBand(1.24, 2.86, !s)) },
        { style: 'solid', solid: rings.map(([a1, a2, , rIn, rOut]) => band(14.36, 12, n(rIn - .12), n(rOut + .12), a1, a2)).join('') },
        { style: 'solid', tone: 2, solid: cBand(1.53, 2.75) }
      ]
    });
  }

  { /* claude-code: pixel-art mascot with side arms, two eyes and four legs */
    const bodyLine = (s, b) => {
      const k = b ? 1.25 : .75, r = R(s, .3);
      return P([
        [4.5 + k, 5.75 + k], [19.5 - k, 5.75 + k], [19.5 - k, 10.71 + k], [22 - k, 10.71 + k],
        [22 - k, 13.29 - k], [19.5 - k, 13.29 - k], [19.5 - k, 15.82 - k], [4.5 + k, 15.82 - k],
        [4.5 + k, 13.29 - k], [2 + k, 13.29 - k], [2 + k, 10.71 + k], [4.5 + k, 10.71 + k]
      ].map(([x, y]) => [n(x), n(y)]), r);
    };
    const bodySolid = s => P([
      [4.5, 5.75], [19.5, 5.75], [19.5, 10.71], [22, 10.71], [22, 13.29], [19.5, 13.29], [19.5, 15.82],
      [18.25, 15.82], [18.25, 18.25], [17, 18.25], [17, 15.82], [15.75, 15.82], [15.75, 18.25], [14.5, 18.25], [14.5, 15.82],
      [9.5, 15.82], [9.5, 18.25], [8.25, 18.25], [8.25, 15.82], [7, 15.82], [7, 18.25], [5.75, 18.25], [5.75, 15.82],
      [4.5, 15.82], [4.5, 13.29], [2, 13.29], [2, 10.71], [4.5, 10.71]
    ], R(s, .35));
    const eyes = (s, b) => {
      const r = R(s, .2);
      return b ? box(7.15, 8.75, 8.35, 11.05, r) + box(15.65, 8.75, 16.85, 11.05, r)
        : box(7, 8.34, 8.25, 10.71, r) + box(15.75, 8.34, 17, 10.71, r);
    };
    const legsX = [6.375, 8.875, 15.125, 17.625];
    const legStrokes = s => legsX.map(x => L([x, 15.07], [x, s ? 18.25 : 17.5])).join('');
    const legBoxes = s => legsX.map(x => box(n(x - .775), 14.57, n(x + .775), 18.25, R(s, .25))).join('');
    icon({
      name: 'claude-code',
      src: 'own',
      keys: 'claude code, anthropic, ai, terminal, coding agent, pixel, mascot, cli',
      parts: [
        { style: 'line', line: bodyLine, body: bodyLine },
        { style: 'line', line: nb(legStrokes) },
        { style: 'line', fill: ob(legBoxes) },
        { style: 'line', tone: 2, fill: eyes },
        { style: 'solid', solid: s => bodySolid(s) + eyes(s, false) },
        { style: 'solid', tone: 2, tones: ['duotone'], solid: s => eyes(s, false) }
      ]
    });
  }

  { /* codex: six-lobe cloud with terminal prompt >_ cut out */
    const cloud = r => {
      const d = 4.6, rc = d * .866025 + Math.sqrt(r * r - (d / 2) ** 2);
      const pts = [...Array(6)].map((_, k) => {
        const a = (-135 + k * 60) * Math.PI / 180;
        return [n(12 + rc * Math.cos(a)), n(12 + rc * Math.sin(a))];
      });
      return 'M' + pts[0].join(' ') + pts.map((_, k) => `A${n(r)} ${n(r)} 0 1 1 ${pts[(k + 1) % 6].join(' ')}`).join('') + 'Z';
    };
    const cloudLine = (s, b) => cloud(b ? 3.55 : 4.05);
    const prompt = L([7.45, 9.25], [9.05, 12.1], [7.45, 14.95]) + L([12.65, 14.83], [16.61, 14.83]);
    const chev = s => s
      ? P([[8.07, 8.9], [9.86, 12.1], [8.07, 15.3], [6.83, 14.6], [8.24, 12.1], [6.83, 9.6]])
      : 'M8.07 8.9A.71 .71 0 1 0 6.83 9.6L8.24 12.1L6.83 14.6A.71 .71 0 1 0 8.07 15.3L9.68 12.46Q9.88 12.1 9.68 11.74Z';
    const cut = s => chev(s) + box(11.94, 14.12, 17.32, 15.54, R(s, .71));
    icon({
      name: 'codex',
      src: 'own',
      keys: 'openai, codex, ai, coding agent, cli, terminal, cloud, logo',
      parts: [
        { style: 'line', line: cloudLine, body: cloudLine },
        { style: 'line', tone: 2, line: prompt },
        { style: 'solid', solid: s => cloud(4.75) + cut(s) },
        { style: 'solid', tone: 2, tones: ['duotone'], solid: cut }
      ]
    });
  }

  { /* codium: four overlapping perspective-narrowing ellipses */
    const E = [[8.63, 6.63], [13.38, 5.16], [16.75, 3.68], [19.79, 2.21]];
    const ell = (cx, rx, ry = 6.63) => `M${n(cx - rx)} 12a${n(rx)} ${n(ry)} 0 1 0 ${n(2 * rx)} 0a${n(rx)} ${n(ry)} 0 1 0 ${n(-2 * rx)} 0Z`;
    const ix = (c1, r1, c2, r2, ry = 6.63) => {
      const x = (c1 * r2 + c2 * r1) / (r1 + r2), dy = ry * Math.sqrt(Math.max(0, 1 - ((x - c1) / r1) ** 2));
      return [n(x), n(12 - dy), n(12 + dy)];
    };
    const arc = (rx, ry, lg, sw, x, y) => `A${n(rx)} ${n(ry)} 0 ${lg} ${sw} ${x} ${y}`;
    const setA = (() => {
      const [x12, y12t, y12b] = ix(8.63, 6.63, 13.38, 5.16);
      const [x13, y13t, y13b] = ix(8.63, 6.63, 16.75, 3.68);
      const [x23, y23t, y23b] = ix(13.38, 5.16, 16.75, 3.68);
      const [x24, y24t, y24b] = ix(13.38, 5.16, 19.79, 2.21);
      const [x34, y34t, y34b] = ix(16.75, 3.68, 19.79, 2.21);
      return [
        `M${x12} ${y12t}${arc(6.63, 6.63, 1, 0, x12, y12b)}${arc(5.16, 6.63, 0, 1, x12, y12t)}Z`,
        `M${x12} ${y12t}${arc(5.16, 6.63, 0, 1, x23, y23t)}${arc(3.68, 6.63, 0, 0, x13, y13t)}${arc(6.63, 6.63, 0, 0, x12, y12t)}Z`,
        `M${x12} ${y12b}${arc(6.63, 6.63, 0, 0, x13, y13b)}${arc(3.68, 6.63, 0, 0, x23, y23b)}${arc(5.16, 6.63, 0, 1, x12, y12b)}Z`,
        `M${x13} ${y13t}${arc(6.63, 6.63, 0, 1, x13, y13b)}${arc(3.68, 6.63, 0, 1, x13, y13t)}Z`,
        `M${x23} ${y23t}${arc(3.68, 6.63, 0, 1, x34, y34t)}${arc(2.21, 6.63, 0, 0, x24, y24t)}${arc(5.16, 6.63, 0, 0, x23, y23t)}Z`,
        `M${x23} ${y23b}${arc(5.16, 6.63, 0, 0, x24, y24b)}${arc(2.21, 6.63, 0, 0, x34, y34b)}${arc(3.68, 6.63, 0, 1, x23, y23b)}Z`,
        `M${x24} ${y24t}${arc(5.16, 6.63, 0, 1, x24, y24b)}${arc(2.21, 6.63, 0, 1, x24, y24t)}Z`,
        `M${x34} ${y34t}${arc(2.21, 6.63, 1, 1, x34, y34b)}${arc(3.68, 6.63, 0, 0, x34, y34t)}Z`
      ].join('');
    })();
    const setB = (g = 0) => {
      const ry = 6.63 - g;
      const [r1, r2, r3] = [6.63 - g, 5.16 - g, 3.68 + g];
      const [x12, y12t, y12b] = ix(8.63, r1, 13.38, r2, ry);
      const [x13, y13t, y13b] = ix(8.63, r1, 16.75, r3, ry);
      const p4 = `M${x12} ${y12t}${arc(r1, ry, 0, 1, x13, y13t)}${arc(r3, ry, 0, 0, x13, y13b)}${arc(r1, ry, 0, 1, x12, y12b)}${arc(r2, ry, 0, 1, x12, y12t)}Z`;
      const [s1, s2, s3, s4] = [6.63 + g, 5.16 - g, 3.68 - g, 2.21 + g];
      const [a23, b23t, b23b] = ix(13.38, s2, 16.75, s3, ry);
      const [a24, b24t, b24b] = ix(13.38, s2, 19.79, s4, ry);
      const [a13, b13t, b13b] = ix(8.63, s1, 16.75, s3, ry);
      const p7 = `M${a13} ${b13t}${arc(s3, ry, 0, 1, a23, b23t)}${arc(s2, ry, 0, 1, a24, b24t)}${arc(s4, ry, 0, 0, a24, b24b)}${arc(s2, ry, 0, 1, a23, b23b)}${arc(s3, ry, 0, 1, a13, b13b)}${arc(s1, ry, 0, 0, a13, b13t)}Z`;
      const [t2, t3, t4] = [5.16 + g, 3.68 - g, 2.21 - g];
      const [c24, d24t, d24b] = ix(13.38, t2, 19.79, t4, ry);
      const [c34, d34t, d34b] = ix(16.75, t3, 19.79, t4, ry);
      const p11 = `M${c24} ${d24t}${arc(t4, ry, 0, 1, c34, d34t)}${arc(t3, ry, 0, 1, c34, d34b)}${arc(t4, ry, 0, 1, c24, d24b)}${arc(t2, ry, 0, 0, c24, d24t)}Z`;
      return p4 + p7 + p11;
    };
    const bodies = (s, b) => b
      ? E.slice(0, 3).map(([cx, rx]) => ell(cx, n(rx - 1.25), 5.38)).join('') + ell(19.79, 1.38, 5.38)
      : E.map(([cx, rx]) => ell(cx, n(rx - .75), 5.88)).join('');
    icon({
      name: 'codium',
      src: 'own',
      keys: 'codium, qodo, ai, code review, testing, ellipses, discs, logo',
      parts: [
        { style: 'line', body: bodies },
        ...[0, 1, 2].map(i => ({ style: 'line', tone: i % 2 + 1, line: (s, b) => ell(E[i][0], n(E[i][1] - (b ? 1.25 : .75)), b ? 5.38 : 5.88) })),
        { style: 'line', tone: 2, line: nb(ell(19.79, 1.46, 5.88)) },
        { style: 'line', tone: 2, fill: ob(ell(19.79, 2.21, 6.63) + ell(19.79, .55, 4.13)) },
        { style: 'solid', tones: ['normal'], solid: setA + setB(.3) },
        { style: 'solid', tones: ['duotone'], solid: setA },
        { style: 'solid', tone: 2, tones: ['duotone'], solid: setB(0) }
      ]
    });
  }

  { /* cody: horizontal purple pill, vertical red pill, wide cyan smile */
    const pillH = (r, s) => box(n(5.02 - r), n(7.72 - r), n(9.24 + r), n(7.72 + r), R(s, r));
    const pillV = (r, s) => box(n(16.87 - r), n(4.82 - r), n(16.87 + r), n(9.04 + r), R(s, r));
    const smile = (r, s) => {
      const ux = .752 * r, uy = .659 * r, ro = n(10.85 + r), ri = n(10.85 - r);
      const lx1 = n(3.84 - ux), ly1 = n(15.49 + uy), rx1 = n(20.16 + ux), ry1 = n(15.49 + uy);
      const rx2 = n(20.16 - ux), ry2 = n(15.49 - uy), lx2 = n(3.84 + ux), ly2 = n(15.49 - uy);
      const capR = s ? `L${rx2} ${ry2}` : `A${r} ${r} 0 0 0 ${rx2} ${ry2}`;
      const capL = s ? 'Z' : `A${r} ${r} 0 0 0 ${lx1} ${ly1}Z`;
      return `M${lx1} ${ly1}A${ro} ${ro} 0 0 0 ${rx1} ${ry1}${capR}A${ri} ${ri} 0 0 1 ${lx2} ${ly2}${capL}`;
    };
    const bodyFor = fn => (s, b) => fn(b ? 1.35 : 1.09, s);
    const ringFor = fn => (s, b) => b ? fn(2.25, s) + fn(.45, s) : fn(1.09, s);
    icon({
      name: 'cody',
      src: 'own',
      keys: 'cody, sourcegraph, ai, coding assistant, smile, face, pills, logo',
      parts: [
        { style: 'line', body: bodyFor(smile), line: nb(s => smile(1.09, s)), fill: ob(s => smile(2.25, s) + smile(.45, s)) },
        { style: 'line', tone: 2, body: bodyFor(pillH), line: nb(s => pillH(1.09, s)), fill: ob(s => ringFor(pillH)(s, true)) },
        { style: 'line', tone: 2, body: bodyFor(pillV), line: nb(s => pillV(1.09, s)), fill: ob(s => ringFor(pillV)(s, true)) },
        { style: 'solid', solid: s => smile(1.84, s) },
        { style: 'solid', tone: 2, solid: s => pillH(1.84, s) + pillV(1.84, s) }
      ]
    });
  }

  { /* cohere: three rounded organic pebbles (top dark wedge, bottom-left pill, bottom-right pebble) */
    const kOf = b => b ? 1.25 : .75;
    const top = k => {
      const r1 = n(5.95 - k), r2 = n(4.13 - k);
      return `M7.95 ${n(2 + k)}H17.55A${r2} ${r2} 0 0 1 ${n(17.55 + .365 * r2)} ${n(6.13 + .931 * r2)}` +
        `L${n(7.95 + .365 * r1)} ${n(7.95 + .931 * r1)}A${r1} ${r1} 0 1 1 7.95 ${n(2 + k)}Z`;
    };
    const right = k => {
      const r1 = n(4 - k), r2 = n(4.64 - k), x1 = n(14.11 - .383 * r1), y1 = n(18 - .924 * r1);
      return `M${x1} ${y1}L${n(17.36 - .383 * r2)} ${n(17.36 - .924 * r2)}` +
        `A${r2} ${r2} 0 1 1 17.36 ${n(22 - k)}H14.11A${r1} ${r1} 0 0 1 ${x1} ${y1}Z`;
    };
    const left = k => box(n(2 + k), n(14.69 + k), n(8.88 - k), n(22 - k), n(3.44 - k));
    icon({
      name: 'cohere',
      src: 'own',
      keys: 'cohere, ai, llm, embeddings, pebbles, stones, enterprise, logo',
      parts: [
        ...shape((s, b) => right(kOf(b)), right(0)),
        ...shape((s, b) => left(kOf(b)), left(0)),
        ...shape((s, b) => top(kOf(b)), top(0), { tone: 2 })
      ]
    });
  }

  { /* conductor: blocky letter C in five horizontal rows */
    const rows = [
      [1, 2, [[7.79, 18.32]]],
      [2, 1, [[5.68, 9.89], [14.11, 18.32]]],
      [3, 2, [[5.68, 9.89]]],
      [4, 1, [[5.68, 9.89], [14.11, 18.32]]],
      [5, 2, [[7.79, 16.21]]]
    ];
    const ys = [2, 6.21, 10.42, 14.63, 18.84];
    const h = 3.16;
    const blockLine = (x1, x2, y, s) => box(n(x1 + .6), n(y + .6), n(x2 - .6), n(y + h - .6), R(s, .2));
    const blockBold = (x1, x2, y, s) =>
      box(n(x1 - .25), n(y - .35), n(x2 + .25), n(y + h + .35), R(s, .25)) +
      box(n(x1 + 1.35), n(y + 1.25), n(x2 - 1.35), n(y + h - 1.25), R(s, .1));
    const blockSolid = (x1, x2, y, s) => box(x1, y, x2, n(y + h), R(s, .25));
    const group = (fn, s) => r => r[2].map(([x1, x2]) => fn(x1, x2, ys[r[0] - 1], s)).join('');
    const byTone = tone => rows.filter(r => r[1] === tone);
    icon({
      name: 'conductor',
      src: 'own',
      keys: 'conductor, ai, coding agents, blocks, bricks, letter c, orchestrate, logo',
      parts: [
        ...[1, 2].map(t => ({ style: 'line', tone: t, body: s => byTone(t).map(group(blockLine, s)).join(''), line: nb(s => byTone(t).map(group(blockLine, s)).join('')), fill: ob(s => byTone(t).map(group(blockBold, s)).join('')) })),
        ...[1, 2].map(t => ({ style: 'solid', tone: t, solid: s => byTone(t).map(group(blockSolid, s)).join('') }))
      ]
    });
  }

  { /* deepseek: blue whale facing left with tail flukes, dorsal fin, belly wing, eye and brow */
    const whale = k => `M${n(21.85 - .9 * k)} ${n(5.95 + .8 * k)}` +
      `C${n(20.8 - .6 * k)} ${n(6.8 + .7 * k)} ${n(19.4 - .2 * k)} ${n(6.6 + .8 * k)} 18.3 ${n(7.41 + .9 * k)}` +
      `C${n(18 - .2 * k)} ${n(6.3 + .7 * k)} ${n(16.6 + .2 * k)} ${n(5.9 + .9 * k)} ${n(15.97 + .2 * k)} ${n(4.65 + k)}` +
      `C${n(15.1 + k)} ${n(6 + .5 * k)} ${n(15.2 + k)} 8.2 ${n(16.74 + .7 * k)} 10.1` +
      `C15.2 ${n(9.6 + .8 * k)} 13.7 ${n(8 + .8 * k)} 12.28 ${n(6.89 + .8 * k)}` +
      `C${n(11.6 + .3 * k)} ${n(6.1 + .6 * k)} ${n(12.9 - .4 * k)} ${n(5.3 + .8 * k)} 12.15 ${n(5.01 + k)}` +
      `C11.1 ${n(5 + k)} 10.2 ${n(5.5 + k)} 9.33 ${n(5.69 + k)}` +
      `C${n(5.4 + .3 * k)} ${n(5.2 + k)} ${n(1.7 + k)} ${n(7.8 + .5 * k)} ${n(2.05 + k)} 11.8` +
      `C${n(2.4 + k)} ${n(16 - .5 * k)} ${n(6 + .5 * k)} ${n(19.5 - k)} 10.29 ${n(19.34 - k)}` +
      `C12 ${n(19.25 - k)} 13.2 ${n(18.8 - k)} 14.45 ${n(17.79 - k)}` +
      `C16.2 ${n(18.4 - k)} ${n(18.2 - k)} ${n(18.1 - .5 * k)} ${n(17.75 - k)} ${n(17.25 - .2 * k)}` +
      `C${n(16.7 - .5 * k)} ${n(16.7 - .5 * k)} ${n(16.3 - .5 * k)} ${n(16.7 - .5 * k)} ${n(15.95 - .7 * k)} ${n(16.45 - .5 * k)}` +
      `C${n(17.4 - .8 * k)} 14.7 ${n(18.75 - k)} 12.6 ${n(18.8 - .7 * k)} 9.85` +
      `C${n(20.4 - .7 * k)} ${n(9.6 - .5 * k)} ${n(22.1 - k)} ${n(8.2 - .3 * k)} ${n(21.85 - .9 * k)} ${n(5.95 + .8 * k)}Z`;
    const bellySolid = 'M11.65 17.14C9.91 15.77 9.07 15.32 8.72 15.34C8.39 15.36 8.45 15.73 8.52 15.98C8.7 16.4 9 16.8 8.74 17.1C8.18 17.44 7.2 16.98 7.16 16.96C5.2 15.8 3.5 13.4 3.32 10.47C3.31 10.14 3.4 10.03 3.72 9.97C4.14 9.89 4.57 9.88 4.99 9.94C7.3 10.3 9.2 11.6 10.6 13.5C11.7 15 12.7 16.5 14.2 17.65C13.53 17.73 12.41 17.74 11.65 17.14Z';
    const bellyBold = 'M11.4 15.7C10.1 14.7 9.4 14.3 9.1 14.3C8.8 14.3 8.9 14.7 8.9 14.9C9 15.2 9.2 15.5 9 15.7C8.5 15.9 7.8 15.6 7.7 15.5C6.3 14.7 5.2 12.9 5 10.8C5 10.6 5.1 10.5 5.4 10.5C5.7 10.4 6 10.4 6.3 10.5C8 10.8 9.5 11.7 10.6 13.1C11.4 14.2 12.1 15.2 13.2 16.1C12.7 16.1 11.9 16.1 11.4 15.7Z';
    const bellyLine = 'M8.1 16.3C5.8 15 4.3 13 4 10.6C6.9 10.9 9.5 13.1 12.3 16.7';
    const browSolid = 'M12.55 10.6C13.3 10.35 14.3 10.8 15.25 12.65C15.35 12.9 15.1 13.2 14.7 13.2C14.1 13.25 13.5 12.85 13.45 12.3C13.45 11.6 13.2 11.2 12.65 11.1C12.35 11.05 12.3 10.7 12.55 10.6Z';
    const browLine = 'M12.75 10.7C13.6 10.75 14.25 11.4 14.65 12.6';
    const eyeSolid = C(12.74, 11.82, .45);
    const cuts = bellySolid + browSolid + eyeSolid;
    const whaleLine = (s, b) => whale(b ? 1.25 : .75);
    icon({
      name: 'deepseek',
      src: 'own',
      keys: 'deepseek, ai, whale, llm, reasoning, ocean, mascot, logo',
      parts: [
        { style: 'line', line: whaleLine, body: whaleLine },
        { style: 'line', tone: 2, line: nb(bellyLine + browLine), fill: ob(bellyBold + browSolid) },
        { style: 'line', tone: 2, fill: (s, b) => C(12.7, 12.05, b ? .45 : .38) },
        { style: 'solid', solid: whale(0) + cuts },
        { style: 'solid', tone: 2, tones: ['duotone'], solid: cuts }
      ]
    });
  }
}
