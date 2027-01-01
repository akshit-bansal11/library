/* Design logos (svgl batch 1): still icons, 16 styles (thin, line, bold, solid x rounded, sharp x normal, duo). */
{
  { /* makehuman: thin ring round a symmetric human figure with raised arms whose body forms an H */
    const ringLine = (s, b) => C(12, 12, b ? 8.75 : 9.25);
    const ringSolid = C(12, 12, 10) + C(12, 12, 9);
    const head = C(12, 6.4, 1.1);
    const figSolid = s => P([
      [6.1, 7.1], [11.25, 9.4], [11.25, 10.85], [12.75, 10.85], [12.75, 9.4], [17.9, 7.1],
      [14.1, 10.6], [13.15, 19.3], [12.75, 19.3], [12.75, 12.15],
      [11.25, 12.15], [11.25, 19.3], [10.85, 19.3], [9.9, 10.6]
    ], s ? 0 : 0.15);
    const figLine = (s, b) => b
      ? L([7.8, 8.1], [10.35, 10], [10.35, 17.5]) + L([16.2, 8.1], [13.65, 10], [13.65, 17.5]) + L([10.35, 12], [13.65, 12])
      : L([6.8, 7.6], [10.65, 10.1], [10.85, 18.2]) + L([17.2, 7.6], [13.35, 10.1], [13.15, 18.2]) + L([10.7, 11.6], [13.3, 11.6]);
    icon({
      name: 'makehuman', src: 'own',
      keys: 'makehuman, 3d, character, human, figure, modeling, avatar, ring, letter h, logo',
      parts: [
        { line: ringLine, body: ringLine, solid: ringSolid },
        { tone: 2, style: 'line', fill: head, line: figLine },
        { tone: 2, style: 'solid', solid: s => head + figSolid(s) }
      ]
    });
  }

  { /* poly-haven: isometric folded origami ribbon forming a P, five alternating facets on a 30-degree grid */
    const facet = (pts, s) => P(pts, s ? 0 : 0.35);
    const outer = s => P([
      [12, 2], [19, 6], [19, 10], [8.5, 16], [8.5, 20], [5, 22],
      [5, 10], [8.5, 12], [15.5, 8], [12, 6], [8.5, 8], [5, 6]
    ], s ? 0 : 0.35);
    const cyan = s => facet([[5, 6], [12, 2], [15.5, 4, 0], [12, 6, 0], [8.5, 8]], s);
    const lavender = s => facet([[12, 6, 0], [15.5, 4, 0], [19, 6], [19, 10, 0]], s);
    const orange = s => facet([[8.5, 12, 0], [15.5, 8, 0], [19, 10, 0], [12, 14, 0]], s);
    const green = s => facet([[5, 10], [8.5, 12, 0], [12, 14, 0], [8.5, 16, 0], [5, 14, 0]], s);
    const violet = s => facet([[5, 14, 0], [8.5, 16, 0], [8.5, 20], [5, 22]], s);
    const outline = P([
      [12, 2.58], [18.5, 6.29], [18.5, 9.71], [8, 15.71], [8, 19.71], [5.5, 21.14],
      [5.5, 10.86], [8.5, 12.58], [16.51, 8], [12, 5.42], [8.5, 7.42], [6.01, 6]
    ], 0);
    const boldLine = L([6.75, 7], [12, 4], [17.25, 7], [17.25, 9], [6.75, 15]) + L([6.75, 12.5], [6.75, 20]);
    const boldBody = 'M6.75 7L12 4L17.25 7L17.25 9L6.75 15Z';
    icon({
      name: 'poly-haven', src: 'own',
      keys: 'poly haven, polyhaven, 3d, assets, textures, hdri, models, letter p, ribbon, origami, logo',
      parts: [
        { style: 'line', line: (s, b) => b ? boldLine : outline, body: (s, b) => b ? boldBody : outline },
        { style: 'solid', tones: ['normal'], solid: outer },
        { style: 'solid', tones: ['duotone'], tone: 1, solid: s => lavender(s) + green(s) },
        { style: 'solid', tones: ['duotone'], tone: 2, solid: s => cyan(s) + orange(s) + violet(s) }
      ]
    });
  }

  { /* affinity: rounded square tile framing the calligraphic italic lowercase a */
    const tileLine = (s, b) => box(b ? 3.25 : 2.75, b ? 3.25 : 2.75, b ? 20.75 : 21.25, b ? 20.75 : 21.25, b ? 3.75 : 4.25);
    const tileSolid = box(2, 2, 22, 22, 5);
    const glyphA = 'M11.4 15.8C10.5 15.8 10 15.3 10 14.6C10 11.8 17.5 11.2 17.5 8.2C17.5 6.3 15.35 5.5 12.6 5.5C10.95 5.5 9.05 5.8 7.35 6.4V10C9.9 8.15 12.75 7.3 14.6 7.3C15.75 7.3 16.55 7.65 16.55 8.25C16.55 10.6 6.2 10.25 6.2 15.4C6.2 17.4 7.55 18.5 9.45 18.5C12.35 18.5 14.55 15.7 16.2 12.25L16.5 12.4C15.65 14.5 13.85 16.8 13.5 18.25H17.25V10.6H16.4C15.15 13.35 13.3 15.8 11.4 15.8Z';
    icon({
      name: 'affinity', src: 'own',
      keys: 'affinity, studio, design, vector, photo, canva, letter a, creative, logo',
      parts: [
        { style: 'line', line: tileLine, body: tileLine },
        { style: 'line', tone: 2, fill: glyphA },
        { style: 'solid', tones: ['normal'], solid: tileSolid + glyphA },
        { style: 'solid', tones: ['duotone'], tone: 1, solid: tileSolid + glyphA },
        { style: 'solid', tones: ['duotone'], tone: 2, solid: glyphA }
      ]
    });
  }

  { /* affinity-designer: rounded square tile framing the 4-piece geometric cyan A */
    const sc = (pts, k) => pts.map(p => [n(12 + (p[0] - 12) * k), n(12 + (p[1] - 12) * k), ...(p.length > 2 ? [n(p[2] * k)] : [])]);
    const tileLine = (s, b) => box(b ? 3.25 : 2.75, b ? 3.25 : 2.75, b ? 20.75 : 21.25, b ? 20.75 : 21.25, b ? 0.7 : 1.2);
    const tileSolid = box(2, 2, 22, 22, 1.95);
    const leg = [[3.46, 20.54, 0.78], [3.46, 16.33, 0], [10.89, 3.46, 0], [13.79, 3.46, 0], [7.52, 14.33, 0], [11.1, 20.54, 0]];
    const topWedge = [[20.54, 3.46, 0.78], [20.54, 14.03, 0], [13.75, 14.03, 0], [11.1, 9.45, 0], [14.56, 3.46, 0]];
    const botTrapezoid = [[20.54, 20.54, 0.78], [11.87, 20.54, 0], [8.5, 14.7, 0], [20.54, 14.7, 0]];
    const tri = (k, s) => P(sc([[12.98, 14.03, 0], [8.46, 14.03, s ? 0 : 1.59], [10.72, 10.12, 0]], k), s ? 0 : 0.01);
    const markA = (k, s) => P(sc(leg, k), 0.01) + P(sc(topWedge, k), 0.01) + P(sc(botTrapezoid, k), 0.01) + tri(k, s);
    const markSolid = s => markA(1, s);
    const markLine = (s, b) => markA(b ? 0.74 : 0.83, s);
    icon({
      name: 'affinity-designer', src: 'own',
      keys: 'affinity designer, vector, illustration, design, serif, letter a, geometric, logo',
      parts: [
        { style: 'line', line: tileLine, body: tileLine },
        { style: 'line', tone: 2, fill: markLine },
        { style: 'solid', tones: ['normal'], solid: s => tileSolid + markSolid(s) },
        { style: 'solid', tones: ['duotone'], tone: 1, solid: s => tileSolid + markSolid(s) },
        { style: 'solid', tones: ['duotone'], tone: 2, solid: markSolid }
      ]
    });
  }

  { /* axure: wordmark sign ax, geometric lowercase a beside the three-piece split x */
    const aOuter = 'M3 6.2H6.1C9.5 6.2 10.7 7.3 10.7 9.7V16.6C10.7 17.4 10.3 17.8 9.3 17.8H6C3.1 17.8 2 16.8 2 14.3C2 12 3.1 11.1 5.6 11.1H8.85V9.8C8.85 8.5 8 8 6.1 8H3Z';
    const aHole = 'M8.85 12.9H5.6C4.3 12.9 3.9 13.2 3.9 14.3C3.9 15.5 4.1 16 6.1 16H8.85Z';
    const aArch = (s, b) => `M${b ? 3.5 : 3.1} 7.1H6.5C8.9 7.1 9.75 8 9.75 9.8V16.9`;
    const aBowl = (s, b) => `M9.75 12H5.6C${b ? 3.25 : 2.95} 12 ${b ? 3.25 : 2.95} 12.8 ${b ? 3.25 : 2.95} 14.45C${b ? 3.25 : 2.95} 16.1 ${b ? 3.25 : 2.95} 16.9 5.6 16.9H9.75Z`;
    const xBlueLine = s => L([s ? 13.35 : 13.9, s ? 6.3 : 7.1], [17.15, 12], [s ? 13.35 : 13.9, s ? 17.7 : 16.9]);
    const xArmsLine = s => L([s ? 20.82 : 20.29, s ? 6.3 : 7.1], [18.81, 9.32]) + L([18.81, 14.68], [s ? 20.82 : 20.29, s ? 17.7 : 16.9]);
    const xBlueSolid = s => P([[12.2, 6.3], [14.5, 6.3], [18.3, 12], [14.5, 17.7], [12.2, 17.7], [16, 12]], s ? 0 : 0.2);
    const xArmsSolid = s => P([[19.67, 6.3], [21.97, 6.3], [19.38, 10.18], [18.23, 8.46]], s ? 0 : 0.2)
      + P([[18.23, 15.54], [19.38, 13.82], [21.97, 17.7], [19.67, 17.7]], s ? 0 : 0.2);
    icon({
      name: 'axure', src: 'own',
      keys: 'axure, rp, prototype, wireframe, ux, design, letters ax, mockup, logo',
      parts: [
        { style: 'line', line: aArch },
        { style: 'line', line: aBowl, body: aBowl },
        { style: 'line', tone: 2, line: xBlueLine },
        { style: 'line', tone: 2, line: xArmsLine },
        { style: 'solid', solid: aOuter + aHole },
        { style: 'solid', tone: 2, solid: s => xBlueSolid(s) + xArmsSolid(s) }
      ]
    });
  }

  { /* blender: swept three-arm swirl ring around a perspective oval eye and inner pupil */
    const E = (x, y, rx, ry) => `M${n(x - rx)} ${n(y)}a${n(rx)} ${n(ry)} 0 1 0 ${n(2 * rx)} 0a${n(rx)} ${n(ry)} 0 1 0 ${n(-2 * rx)} 0Z`;
    const ringLine = E(15.05, 13.25, 5.65, 5.45);
    const armsLine = L([12.4, 4.7], [17.6, 8.5]) + L([5.85, 8.4], [13.4, 8.4]) + L([3.25, 15.85], [10.1, 10.65]);
    const pupilLine = (s, b) => E(15.13, 13.13, b ? 2.3 : 2.2, b ? 2.1 : 2);
    const bodySolid = 'M9.9 9.41L2.48 14.85A1.25 1.25 0 0 0 4.03 16.8L8.18 13.66A6.95 6.88 0 1 0 19.55 8.91L13.31 4.12A1.02 1.02 0 0 0 11.64 5.29L14.24 7.41H5.85A1 1 0 0 0 5.85 9.41Z'
      + E(15.04, 13.25, 4.24, 3.85);
    const pupilSolid = E(15.13, 13.13, 2.7, 2.45);
    icon({
      name: 'blender', src: 'own',
      keys: 'blender, 3d, modeling, animation, render, sculpt, graphics, eye, swirl, logo',
      parts: [
        { style: 'line', line: ringLine, body: ringLine },
        { style: 'line', line: armsLine },
        { style: 'line', tone: 2, line: pupilLine },
        { style: 'solid', solid: bodySolid },
        { style: 'solid', tone: 2, solid: pupilSolid }
      ]
    });
  }

  { /* designali: solid capital letter D with straight stem and symmetric superellipse bowl */
    const dCurve = (k, close) => {
      const H = 10 - k, W = 10.2 - k;
      const x = t => n(10.5 + t * W);
      const y = t => n(12 - t * H);
      const Y = t => n(12 + t * H);
      const d = `M10.5 ${y(1)}C${x(0.322)} ${y(1)} ${x(0.57)} ${y(0.913)} ${x(0.741)} ${y(0.739)}`
        + `C${x(0.914)} ${y(0.566)} ${x(1)} ${y(0.319)} ${x(1)} 12`
        + `C${x(1)} ${Y(0.319)} ${x(0.914)} ${Y(0.566)} ${x(0.741)} ${Y(0.739)}`
        + `C${x(0.57)} ${Y(0.913)} ${x(0.322)} ${Y(1)} 10.5 ${Y(1)}`;
      return close ? d + 'Z' : d;
    };
    const dFull = k => dCurve(k, false) + `H${n(3.3 + k)}V${n(2 + k)}Z`;
    const dLine = (s, b) => dFull(b ? 1.25 : 0.75);
    const stemSolid = box(3.3, 2, 10.5, 22, 0);
    const bowlSolid = dCurve(0, true);
    icon({
      name: 'designali', src: 'own',
      keys: 'designali, design, letter d, creative, branding, agency, studio, bold, logo',
      parts: [
        { style: 'line', line: dLine, body: dLine },
        { style: 'solid', tones: ['normal'], solid: dFull(0) },
        { style: 'solid', tones: ['duotone'], tone: 1, solid: bowlSolid },
        { style: 'solid', tones: ['duotone'], tone: 2, solid: stemSolid }
      ]
    });
  }

  { /* grida: two curved pillar arches cut on parallel 45-degree diagonals */
    const leftPts = [
      [14.5, 5.45],   // k = 0 (solid)
      [13.26, 4.94],  // k = 0.75 (line/thin)
      [12.38, 4.71]   // k = 1.25 (bold)
    ];
    const leftArch = (k, tip) => {
      const rOut = n(6.6 - k), rIn = n(6.6 + k);
      const xL = n(2.1 + k), xR = n(8.7 - k);
      const yBL = n(15.4 - 0.414 * k), yBR = n(22 - 2.414 * k);
      return `M${xL} ${yBL}V8.6A${rOut} ${rOut} 0 0 1 ${tip[0]} ${tip[1]}A${rIn} ${rIn} 0 0 0 ${xR} 12V${yBR}Z`;
    };
    const rightArch = k => {
      const r = n(6.6 - k);
      const xL = n(15.3 + k), xR = n(21.9 - k);
      const yTop = n(15.2 - Math.sqrt(Math.max(0, r * r - k * k)));
      const yBL = n(15.4 - 0.414 * k), yBR = n(22 - 2.414 * k);
      return `M${xL} ${yTop}A${r} ${r} 0 0 1 ${xR} 15.2V${yBR}L${xL} ${yBL}Z`;
    };
    const leftLine = (s, b) => b ? leftArch(1.25, leftPts[2]) : leftArch(0.75, leftPts[1]);
    const rightLine = (s, b) => rightArch(b ? 1.25 : 0.75);
    const leftSolid = leftArch(0, leftPts[0]);
    const rightSolid = rightArch(0);
    icon({
      name: 'grida', src: 'own',
      keys: 'grida, design, canvas, ui, code, builder, arch, pillar, open source, logo',
      parts: [
        { style: 'line', tone: 2, line: leftLine, body: leftLine },
        { style: 'line', tone: 1, line: rightLine, body: rightLine },
        { style: 'solid', tone: 2, solid: leftSolid },
        { style: 'solid', tone: 1, solid: rightSolid }
      ]
    });
  }
}
