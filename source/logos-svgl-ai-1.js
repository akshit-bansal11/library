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
        { style: 'solid', solid: rings.map(([a1, a2, , rIn, rOut]) => band(14.36, 12, rIn, rOut, a1, a2)).join('') },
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
}
