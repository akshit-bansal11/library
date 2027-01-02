{
  const add = (name, keys, ...parts) => icon({ name, src: 'own', keys, parts: parts.flat() });
  const r2 = v => +v.toFixed(2);
  /* 180-degree rotation around (12, 12); preserves arc sweep flags. */
  const turn180 = d => d.replace(/([MLCQA])([^MLCQAZ]*)/g, (_, c, args) => {
    const a = args.trim().split(/[ ,]+/).map(Number);
    if (c === 'A') return `A${a[0]} ${a[1]} ${a[2]} ${a[3]} ${a[4]} ${r2(24 - a[5])} ${r2(24 - a[6])}`;
    return c + a.map(v => r2(24 - v)).join(' ');
  });
  const star4 = (cx, cy, r, arc, tip = 0) => {
    const pts = [[cx, cy - r], [cx + r, cy], [cx, cy + r], [cx - r, cy]];
    if (!tip) return `M${r2(pts[0][0])} ${r2(pts[0][1])}` + pts.map((_, i) => {
      const q = pts[(i + 1) % 4];
      return `A${arc} ${arc} 0 0 0 ${r2(q[0])} ${r2(q[1])}`;
    }).join('') + 'Z';
    const d = tip;
    return `M${r2(cx - d)} ${r2(cy - r + d)}A${d} ${d} 0 0 1 ${r2(cx + d)} ${r2(cy - r + d)}` +
      `A${arc} ${arc} 0 0 0 ${r2(cx + r - d)} ${r2(cy - d)}A${d} ${d} 0 0 1 ${r2(cx + r - d)} ${r2(cy + d)}` +
      `A${arc} ${arc} 0 0 0 ${r2(cx + d)} ${r2(cy + r - d)}A${d} ${d} 0 0 1 ${r2(cx - d)} ${r2(cy + r - d)}` +
      `A${arc} ${arc} 0 0 0 ${r2(cx - r + d)} ${r2(cy + d)}A${d} ${d} 0 0 1 ${r2(cx - r + d)} ${r2(cy - d)}` +
      `A${arc} ${arc} 0 0 0 ${r2(cx - d)} ${r2(cy - r + d)}Z`;
  };

  { /* DeepMind: two interlocking 180-degree symmetric swirls. */
    const s1 = s => {
      const head = s ? 'M6.99 3.35' : 'M6.9 3.58';
      const tail = s ? '6.99 3.35' : '6.77 3.48A0.1 0.1 0 0 1 6.9 3.58';
      const hook = s
        ? 'A3.6 3.6 0 0 0 14.77 9.69C15.29 9.98 15.8 10.33 16.28 10.78'
        : 'A3.6 3.6 0 0 0 15.05 9.83A0.15 0.15 0 0 1 15.32 10.02C15.65 10.22 15.98 10.48 16.28 10.78';
      return `${head}A7.12 7.12 0 0 0 4.88 9.04C5.17 12.71 8.63 15.7 11.78 15.7C14.69 15.7 15.84 13.15 15.56 11.42${hook}C17.54 11.95 18.31 13.47 18.43 15.03C18.7 18.47 16.15 22 11.88 22A10 10 0 0 1 ${tail}Z`;
    };
    const s2 = s => turn180(s1(s));
    const l1 = 'M4.28 6.9L4.18 7.55A7.85 7.85 0 0 0 4.05 9.04C4.55 12.6 8.15 16.45 11.78 16.45C14.95 16.45 16.6 13.75 16.28 11.35L15.5 10.65L15.85 10.45L16.85 11.35C17.6 12.3 18.05 13.75 17.5 15.25C17.85 17.9 15.6 21.25 11.88 21.25A9.25 9.25 0 0 1 4.28 6.9Z';
    const l2 = turn180(l1);
    add('deepmind', 'deepmind, google deepmind, ai, research, swirl, loop, intelligence, lab',
      { style: 'line', line: l1, body: l1 },
      { style: 'line', line: l2, body: l2, tone: 2 },
      { style: 'solid', solid: s1 },
      { style: 'solid', solid: s2, tone: 2 });
  }

  { /* NotebookLM: three nested arches sharing one left vertical stem. */
    const outerLine = 'M2.92 19.33V14.58A9.08 9.08 0 0 1 21.08 14.58V19.33';
    const midLine = 'M2.92 16.81A7.05 7.05 0 0 1 17.02 16.81V19.33';
    const innerLine = 'M2.92 18.86A4.98 4.98 0 0 1 12.88 18.86V19.33';
    const body = outerLine + 'Z';
    const solidFull = 'M12 4.67A10 9.91 0 0 0 2 14.58V19.33H3.84V18.86A4.06 4.02 0 0 1 11.95 18.86V19.33H13.8V18.86A5.9 5.85 0 0 0 4.49 14.08A6.13 6.08 0 0 1 9.97 10.74A6.12 6.07 0 0 1 16.09 16.81V19.33H17.93V16.81A7.97 7.9 0 0 0 4.79 10.81A8.16 8.09 0 0 1 20.16 14.58V19.33H22V14.58A10 9.91 0 0 0 12 4.67Z';
    const solidOuter = 'M12 4.67A10 9.91 0 0 0 2 14.58V19.33H3.84V14.58A8.16 8.09 0 0 1 20.16 14.58V19.33H22V14.58A10 9.91 0 0 0 12 4.67Z';
    const solidInner = 'M3.82 18.86A4.06 4.02 0 0 1 11.95 18.86V19.33H13.8V18.86A5.9 5.85 0 0 0 4.49 14.08A6.13 6.08 0 0 1 9.97 10.74A6.12 6.07 0 0 1 16.09 16.81V19.33H17.93V16.81A7.97 7.9 0 0 0 4.79 10.81A8.16 8.09 0 0 0 3.82 14.58Z';
    add('notebooklm', 'notebooklm, notebook lm, google, notes, research, audio, arches, ai',
      { style: 'line', line: outerLine, body },
      { style: 'line', line: midLine, tone: 2 },
      { style: 'line', line: innerLine, tone: 2 },
      { style: 'solid', tones: ['normal'], solid: solidFull },
      { style: 'solid', tones: ['duotone'], solid: solidOuter },
      { style: 'solid', tones: ['duotone'], solid: solidInner, tone: 2 });
  }

  { /* Google AI Studio: open rounded frame and a four-pointed sparkle at top-right. */
    const frameLine = 'M9.81 5H6.2A3.11 3.11 0 0 0 3.09 8.11V18.17A3.11 3.11 0 0 0 6.2 21.28H16.27A3.11 3.11 0 0 0 19.38 18.17V13.47';
    const frameBody = frameLine + 'L16.38 12.5A6.2 6.2 0 0 0 11.13 7.25Z';
    const frameSolid = 'M9.38 5.72H6.2A2.39 2.39 0 0 0 3.81 8.11V18.17A2.39 2.39 0 0 0 6.2 20.56H16.27A2.39 2.39 0 0 0 18.66 18.17V13.96L20.1 12.97V18.17A3.83 3.83 0 0 1 16.27 22H6.2A3.83 3.83 0 0 1 2.37 18.17V8.11A3.83 3.83 0 0 1 6.2 4.28H10.23Z';
    const starSolid = s => star4(16.38, 7.25, 5.25, 6.2, s ? 0 : .24);
    const starLine = s => star4(16.38, 7.25, 4.65, 5.8, s ? 0 : .2);
    add('google-ai-studio', 'google ai studio, ai studio, gemini, api, prompt, frame, sparkle, developer',
      { line: frameLine, body: frameBody, solid: frameSolid },
      { tone: 2, line: (s, b) => b ? '' : starLine(s), fill: (s, b) => b ? starSolid(s) : '', solid: starSolid });
  }

  { /* Vertex AI: five columns of dots and capsules above a V and bottom ring node. */
    const pills = [[5.62, 2.92, 4.92], [8.81, 9.95, 11.97], [12, 12.31, 14.33], [15.19, 7.58, 9.6], [18.38, 5.18, 7.2]];
    const dots = [
      [5.62, 7.26], [5.62, 9.62], [5.62, 11.97],
      [8.81, 5.27], [8.81, 7.63], [8.81, 14.33],
      [12, 7.63], [12, 9.99], [12, 16.69],
      [15.19, 5.27], [15.19, 11.97], [15.19, 14.33],
      [18.38, 2.92], [18.38, 9.62], [18.38, 11.97]
    ];
    const cap = (x, y1, y2, r) => `M${r2(x - r)} ${y1}A${r} ${r} 0 0 1 ${r2(x + r)} ${y1}V${y2}A${r} ${r} 0 0 1 ${r2(x - r)} ${y2}Z`;
    const pillLines = pills.map(([x, y1, y2]) => L([x, y1], [x, y2])).join('');
    const pillFills = r => pills.map(([x, y1, y2]) => cap(x, y1, y2, r)).join('');
    const dotFills = r => dots.map(([x, y]) => C(x, y, r)).join('');
    const ringLine = (s, b) => b ? C(12, 20.15, 1.55) : C(12, 20.2, 1.45);
    const vLine = (s, b) => b
      ? L([3.45, 14.35], [10.72, 19.27]) + L([20.55, 14.35], [13.28, 19.27])
      : L([3.45, 14.35], [10.8, 19.38]) + L([20.55, 14.35], [13.2, 19.38]);
    const vSolid = L([3.45, 14.35], [10.75, 19.4]) + L([20.55, 14.35], [13.25, 19.4]);
    add('vertex-ai', 'vertex ai, google cloud, machine learning, ml, platform, dots, chevron, ai',
      { style: 'line', free: true, line: (s, b) => b ? '' : pillLines, fill: (s, b) => (b ? pillFills(.72) : '') + dotFills(b ? .62 : .72) },
      { style: 'line', tone: 2, lit: true, line: (s, b) => ringLine(s, b) + vLine(s, b), body: ringLine },
      { style: 'solid', solid: pillFills(.8) + dotFills(.8) },
      { style: 'solid', tone: 2, solid: C(12, 20.25, 1.6) + C(12, 20.25, .8) },
      { style: 'solid', tone: 2, solid: vSolid, width: 1.6 });
  }

  { /* Gemma: blueprint crosshairs, faceted rosette, and central four-pointed star. */
    const rotPts = (pts, k) => pts.map(([x, y]) => {
      let a = x - 12, b = y - 12;
      for (let i = 0; i < k; i++) [a, b] = [-b, a];
      return [r2(12 + a), r2(12 + b)];
    });
    const rotPath = (d, k) => d.replace(/([MLA])([^MLAZ]*)/g, (_, c, args) => {
      const a = args.trim().split(/[ ,]+/).map(Number);
      if (c === 'A') {
        const [x, y] = rotPts([[a[5], a[6]]], k)[0];
        return `A${a[0]} ${a[1]} ${a[2]} ${a[3]} ${a[4]} ${x} ${y}`;
      }
      return c + rotPts([[a[0], a[1]]], k)[0].join(' ');
    });
    const cross = 'M12 2.75V5.1M12 18.9V21.25M2.75 12H5.1M18.9 12H21.25';
    const grid = 'M4.5 7H19.5M4.5 17H19.5M7 4.5V19.5M17 4.5V19.5';
    const diags = 'M7 7L10.83 10.83M13.17 13.17L17 17';
    const starLine = s => star4(12, 12, 2.75, 4.6, s ? 0 : .15);
    /* Disjoint solid facets using M/L/A only so rotPath rotates every vertex cleanly. */
    const segTR = 'M12.35 5.41A6.6 6.6 0 0 1 15.93 6.7L12.35 6.7Z';
    const segTL = 'M11.65 5.41A6.6 6.6 0 0 0 8.07 6.7L11.65 6.7Z';
    const segs = [0, 1, 2, 3].map(k => rotPath(segTR, k) + rotPath(segTL, k)).join('');
    const cornerTR = 'M12.35 7.3L16.7 7.3L16.7 11.65L15.14 11.65A6.4 6.4 0 0 1 12.35 8.86Z';
    const splitUpper = 'M7.72 7.3L11.65 7.3L11.65 8.86A6.4 6.4 0 0 1 10.68 10.26Z';
    const splitLower = 'M7.3 7.72L10.26 10.68A6.4 6.4 0 0 1 8.86 11.65L7.3 11.65Z';
    const corners = cornerTR + rotPath(cornerTR, 2) + splitUpper + splitLower + rotPath(splitUpper, 2) + rotPath(splitLower, 2);
    const ticks = s => [0, 1, 2, 3].map(k => {
      const tick = P(rotPts([[11.6, 2], [12.4, 2], [12.4, 5.2], [11.6, 5.2]], k), s ? 0 : .15);
      const lCorner = P(rotPts([[4.5, 6.6], [6.6, 6.6], [6.6, 4.5], [7.25, 4.5], [7.25, 7.25], [4.5, 7.25]], k), s ? 0 : .15);
      return tick + lCorner;
    }).join('');
    const starSolid = s => star4(12, 12, 3.25, 5.4, s ? 0 : .15);
    const facets = segs + corners;
    add('gemma', 'gemma, google gemma, open model, llm, star, facets, diamond, ai',
      { style: 'line', line: (s, b) => b ? '' : cross + grid + C(12, 12, 6.9), body: (s, b) => b ? '' : C(12, 12, 6.9) },
      { style: 'line', free: true, line: (s, b) => b ? '' : diags },
      { style: 'line', tone: 2, line: (s, b) => b ? '' : starLine(s), fill: (s, b) => b ? starSolid(s) : starLine(s) },
      { style: 'line', tones: ['normal'], fill: (s, b) => b ? facets + ticks(s) : '' },
      { style: 'line', tones: ['duotone'], body: (s, b) => b ? facets + ticks(s) : '' },
      { style: 'solid', solid: s => facets + ticks(s) },
      { style: 'solid', tone: 2, solid: starSolid });
  }

  { /* Nano Banana: curved banana body with two side wings and upper arch. */
    const lowerLine = 'M10.1 11.4L16.3 10.6C17.6 10 19.2 10.2 20.1 11.2L21 12.15C21.35 12.5 21.15 12.9 20.65 12.9H18.45V18.95C18.45 19.75 17.65 20 17.1 19.35L15.4 17.35C13.7 19.4 11.4 20.8 9.2 21.4C7 21.9 4.8 21.6 3.9 19.85C3.15 19.85 3 18.7 3.8 18.7C4.1 17.2 5.2 16 6.5 15.4C7.5 14.9 8.4 14 8.9 13.1H4.3C3.7 13.1 3.55 12.5 3.95 12.1L5 11.05C6.3 9.75 8.5 9.85 9.7 11.15Z';
    const archLine = 'M10.5 11.35C10.8 9.2 10.9 7.2 10.9 5.5C10.9 3.4 11.7 2.65 12.7 2.65C14.5 2.65 15.75 6.3 16 10.64';
    const slotLine = 'M5.2 18.9C8.2 18.7 10.8 17.2 12.6 14.5';
    const bellySolid = 'C14.05 19.61 11.61 21.14 9.27 21.77C6.93 22.39 4.7 22.12 3.71 20.48';
    const lowerTail = s => 'M9.88 11.16H15.68L17.06 10.02A3.01 3.01 0 0 1 20.27 10.76L21.8 12.33' +
      (s ? 'L21.41 13.29' : 'C22.15 12.69 21.9 13.29 21.41 13.29') +
      'H18.9L19 14.08V19.46C19 20.33 18.06 20.69 17.48 20.01L15.43 17.62' + bellySolid +
      'H2.95A0.94 0.94 0 1 1 2.95 18.6H3.19C3.2 17 4.36 15.61 5.89 15.01A7.08 7.08 0 0 0 8.52 13.2H3.87' +
      (s ? 'L3.49 12.24' : 'C3.36 13.2 3.14 12.59 3.49 12.24') +
      'L5.01 10.67A3.01 3.01 0 0 1 9.35 10.67Z';
    const slotCut = 'M12.39 14.16C10.84 17.17 7.66 18.63 4.68 18.79A0.53 0.53 0 0 0 4.73 19.86C7.86 19.7 11.3 18.2 13.13 15.03Z';
    const archHole = 'M15.68 11.16V10.79A14.91 14.91 0 0 0 15.08 7.05C14.72 5.83 14.23 4.83 13.72 4.21C13.2 3.57 12.86 3.53 12.69 3.55C12.48 3.58 12.41 3.64 12.39 3.67C12.34 3.72 12.26 3.84 12.19 4.1C12.04 4.64 12.05 5.32 12.05 6.41C12.05 7.49 12.04 8.34 11.91 9.18A10.73 10.73 0 0 1 11.4 11.16Z';
    const upperArch = 'M9.88 11.17C10.58 9.34 10.63 8.5 10.62 6.15C10.61 4.46 10.6 2.41 12.49 2.14C14.96 1.78 16.77 6.15 17.06 10.02L15.68 11.16V10.79A14.91 14.91 0 0 0 15.08 7.05C14.72 5.83 14.23 4.83 13.72 4.21C13.2 3.57 12.86 3.53 12.69 3.55C12.48 3.58 12.41 3.64 12.39 3.67C12.34 3.72 12.26 3.84 12.19 4.1C12.04 4.64 12.05 5.32 12.05 6.41C12.05 7.49 12.04 8.34 11.91 9.18A10.73 10.73 0 0 1 11.4 11.16Z';
    const solidNormal = s => 'M8.52 13.2H3.87' +
      (s ? 'L3.49 12.24' : 'C3.36 13.2 3.14 12.59 3.49 12.24') +
      'L5.01 10.67A3.01 3.01 0 0 1 9.35 10.67L9.88 11.17C10.58 9.34 10.63 8.5 10.62 6.15C10.61 4.46 10.6 2.41 12.49 2.14C14.96 1.78 16.77 6.15 17.06 10.02A3.01 3.01 0 0 1 20.27 10.76L21.8 12.33' +
      (s ? 'L21.41 13.29' : 'C22.15 12.69 21.9 13.29 21.41 13.29') +
      'H18.9L19 14.08V19.46C19 20.33 18.06 20.69 17.48 20.01L15.43 17.62' + bellySolid +
      'H2.95A0.94 0.94 0 1 1 2.95 18.6H3.19C3.2 17 4.36 15.61 5.89 15.01A7.08 7.08 0 0 0 8.52 13.2Z' +
      archHole + slotCut;
    add('nano-banana', 'nano banana, google, image, generation, banana, mascot, gemini, ai',
      { style: 'line', line: lowerLine, body: lowerLine },
      { style: 'line', tone: 2, line: archLine, body: archLine + 'Z' },
      { style: 'line', free: true, line: (s, b) => b ? '' : slotLine },
      { style: 'solid', tones: ['normal'], solid: solidNormal },
      { style: 'solid', tones: ['duotone'], solid: s => lowerTail(s) + slotCut },
      { style: 'solid', tones: ['duotone'], tone: 2, solid: upperArch });
  }
}
