{
  const add = (name, keys, ...parts) => icon({ name, src: 'own', keys, parts: parts.flat() });

  { /* Six-lobed puffy cloud tilted 15 degrees with two tilted oval eyes containing sparkles and dots. */
    const cloud = (dips, r) => {
      let out = `M${dips[0][0]} ${dips[0][1]}`;
      for (let i = 1; i <= dips.length; i++) {
        const p = dips[i % dips.length];
        out += `A${r} ${r} 0 0 1 ${p[0]} ${p[1]}`;
      }
      return out + 'Z';
    };
    const solidDips = [[14.29, 3.46], [20.54, 9.71], [18.25, 18.25], [9.71, 20.54], [3.46, 14.29], [5.75, 5.75]];
    const lineDips = [[14.12, 4.1], [19.9, 9.88], [17.78, 17.78], [9.88, 19.9], [4.1, 14.12], [6.22, 6.22]];
    const cloudSolid = cloud(solidDips, 5.15);
    const cloudLine = cloud(lineDips, 4.76);
    const cap = (cx, cy, rx, h, ccw = false) => {
      const ux = .2588, uy = .9659, vx = .9659, vy = -.2588;
      const tx = cx - h * ux, ty = cy - h * uy, bx = cx + h * ux, by = cy + h * uy;
      const pt = (x, y) => `${+x.toFixed(2)} ${+y.toFixed(2)}`;
      const tl = pt(tx - rx * vx, ty - rx * vy), tr = pt(tx + rx * vx, ty + rx * vy);
      const br = pt(bx + rx * vx, by + rx * vy), bl = pt(bx - rx * vx, by - rx * vy);
      return ccw
        ? `M${tr}A${rx} ${rx} 0 0 0 ${tl}L${bl}A${rx} ${rx} 0 0 0 ${br}Z`
        : `M${tl}A${rx} ${rx} 0 0 1 ${tr}L${br}A${rx} ${rx} 0 0 1 ${bl}Z`;
    };
    const star = (cx, cy, r) => {
      const ux = .2588, uy = .9659, vx = .9659, vy = -.2588, k = .3 * r;
      const pt = (dv, du) => `${+(cx + dv * vx + du * ux).toFixed(2)} ${+(cy + dv * vy + du * uy).toFixed(2)}`;
      return `M${pt(0, -r)}Q${pt(k, -k)} ${pt(r, 0)}Q${pt(k, k)} ${pt(0, r)}Q${pt(-k, k)} ${pt(-r, 0)}Q${pt(-k, -k)} ${pt(0, -r)}Z`;
    };
    const eyeCutL = cap(8.8, 11.5, 2.15, .95), eyeCutR = cap(14.6, 9.95, 2.15, .95);
    const eyeLineL = cap(8.65, 11.54, 1.9, .95), eyeLineR = cap(14.75, 9.91, 1.9, .95);
    const eyeHoleL = cap(8.65, 11.54, 1.9, .95, true), eyeHoleR = cap(14.75, 9.91, 1.9, .95, true);
    const pupilsSolid = star(8.16, 10.84, 1.05) + C(9.92, 12.19, .52) + star(13.96, 9.29, 1.05) + C(15.72, 10.64, .52);
    const pupilsLine = star(8.51, 11.01, .65) + C(9.13, 12.19, .35) + star(14.61, 9.38, .65) + C(15.23, 10.56, .35);
    add('sora', 'sora, openai, video, ai, cloud, generation, film, text to video',
      { style: 'line', line: cloudLine, body: cloudLine + eyeHoleL + eyeHoleR },
      { style: 'line', line: (s, b) => b ? '' : eyeLineL + eyeLineR, fill: (s, b) => b ? eyeLineL + eyeLineR : pupilsLine, tone: 2 },
      { style: 'solid', solid: cloudSolid + eyeCutL + eyeCutR },
      { style: 'solid', solid: pupilsSolid, tone: 2 });
  }

  { /* Five equal swatch blocks in a horizontal bar. */
    const frame = s => box(2.75, 9.9, 21.25, 14.1, s ? 0 : .4);
    const dividers = L([6.45, 9.9], [6.45, 14.1]) + L([10.15, 9.9], [10.15, 14.1]) +
      L([13.85, 9.9], [13.85, 14.1]) + L([17.55, 9.9], [17.55, 14.1]);
    const softBody = s => P([[13.85, 9.9, 0], [2.75, 9.9], [2.75, 14.1], [13.85, 14.1, 0]], s ? 0 : .4);
    const bars = (xs, s) => xs.map(([x, X]) => box(x, 9.9, X, 14.1, s ? 0 : .3)).join('');
    add('dall-e', 'dall-e, dalle, openai, image, ai, art, generation, palette',
      { style: 'line', line: frame, body: softBody },
      { style: 'line', line: dividers },
      { style: 'solid', solid: s => bars([[2, 5.12], [6.22, 9.34], [10.44, 13.56]], s) },
      { style: 'solid', solid: s => bars([[14.66, 17.78], [18.88, 22]], s), tone: 2 });
  }

  { /* Open A-frame triangle with an inner small triangle, diagonal slash and outer triangle. */
    const mainLine = s => P([[14.8, 18.8], [3.45, 18.8], [12, 5.83], [21.07, 18.8]], s ? 0 : .25, false);
    const mainSolid = s => P([[2, 19.58], [12, 4.42], [22, 19.58], [20.14, 19.58], [12, 7.24], [4.89, 18.01], [14.85, 18.01], [15.88, 19.58]], s ? 0 : .25);
    const slashLine = L([13.25, 12.32], [17.95, 18.8]);
    const slashSolid = s => P([[17.05, 19.58], [12.35, 12.32], [14.15, 12.32], [18.88, 19.58]], s ? 0 : .2);
    const triIn = s => P([[8.72, 16.28], [10.45, 13.68], [12.18, 16.28]], s ? 0 : .15);
    const triOutLine = s => P([[18.9, 12.05], [20.45, 9.7], [22, 12.05]], s ? 0 : .15);
    const triOutSolid = s => P([[18.45, 12.07], [20.23, 9.41], [22, 12.07]], s ? 0 : .15);
    add('flux', 'flux, black forest labs, image, ai, triangle, generation, art, model',
      { style: 'line', line: mainLine, body: mainSolid },
      { style: 'line', line: slashLine, fill: s => triIn(s) + triOutLine(s), tone: 2 },
      { style: 'solid', solid: mainSolid },
      { style: 'solid', solid: s => slashSolid(s) + triIn(s) + triOutSolid(s), tone: 2 });
  }

  { /* Folded left ribbon overlapped by a rounded play triangle. */
    const outerLine = s => P([[10.55, 2.75], [17.95, 10.65], [11.2, 15.9], [12.35, 19.7], [10.7, 21.25], [6.45, 18.75], [6.45, 5.45]], s ? 0 : 1.4);
    const creases = L([7.95, 4.05], [11.2, 15.9]) + L([6.45, 18.75], [11.2, 15.9]);
    const flapB = s => P([[5.72, 6.2, s ? 0 : .8], [7.35, 4.25, s ? 0 : .3], [10.7, 15.7, s ? 0 : .3], [5.72, 18.65, s ? 0 : .3]], s ? 0 : .4);
    const flapD = s => P([[5.72, 19.95], [11.15, 16.7], [12.4, 20.45], [10.7, 22]], s ? 0 : .6);
    const flapDLine = s => P([[6.45, 18.75], [11.2, 15.9], [12.35, 19.7], [10.7, 21.25]], s ? 0 : .6);
    const wingC = s => P([[10.55, 2, s ? 0 : 2.1], [18.75, 10.75, s ? 0 : 2.2], [11.85, 15.7, s ? 0 : .3], [8.2, 3.65, s ? 0 : .3]], s ? 0 : 1.2);
    const bodyLeft = s => P([[6.45, 5.45], [7.95, 4.05], [11.2, 15.9], [12.35, 19.7], [10.7, 21.25], [6.45, 18.75]], s ? 0 : 1);
    add('pixverse', 'pixverse, video, ai, play, generation, animation, film, studio',
      { style: 'line', line: outerLine, body: bodyLeft },
      { style: 'line', line: creases, fill: (s, b) => b ? flapDLine(s) : '' },
      { style: 'solid', solid: s => flapB(s) + flapD(s) },
      { style: 'solid', solid: wingC, tone: 2 });
  }

  { /* Continuous curved ribbon forming a stylized double-loop V. */
    const leftStroke = 'M9.95 14.2C8.95 11.4 7.9 8.75 7.15 8.1C5.9 7.05 4.1 7.6 3.55 9.2C3 10.8 4.45 14.1 5.35 15.9C6.45 18.1 7.75 18.85 8.75 18.7C9.65 18.55 10.45 17.55 11.1 16.2C11.75 14.95 12.25 14.65 12.87 14.58';
    const rightStroke = 'M12.87 14.58C13.95 11.2 14.85 8.2 15.35 6.8C16.15 4.65 18.35 4.25 19.65 5.45C20.9 6.6 20.95 8.45 20.3 10.4C19.65 12.35 18.7 15.15 18.1 16.5C17.25 18.45 15.55 19.15 13.9 18.45';
    const leftSolid = 'M11.66 14.57C10.95 16.65 9.85 17.53 8.76 17.53C7.4 17.53 6.7 16.25 6.41 15.5L4.39 10.11C4.15 9.54 4.4 8.41 5.34 8.07C6.34 7.71 6.99 8.55 7.15 9L9.67 15.44C10.27 14.67 10.65 13.41 10.9 12.52L9.25 8.18C8.46 6.15 6.39 5.23 4.47 5.94C2.91 6.51 1.42 8.48 2.23 10.95L4.32 16.31C4.63 17.13 5.88 19.78 8.71 19.78C11.4 19.78 13.15 17.2 14.09 14.6Z';
    const rightSolid = 'M14.09 14.6C14.8 12.25 16.38 7.27 16.38 7.27C16.66 6.35 17.8 6.08 18.52 6.31C19.02 6.48 19.93 7.17 19.64 8.25C19.58 8.45 18.04 13.42 17.47 14.94C17.17 15.73 16.42 17.44 14.7 17.2C14.18 18.36 13.74 19.04 13.08 19.64C15.23 20.66 18.35 19.63 19.66 15.66C20.15 14.18 21.87 8.86 21.87 8.86C22.37 7.22 21.48 4.88 19.17 4.12C16.74 3.32 14.65 5.03 14.16 6.59L11.66 14.57Z';
    add('vidu', 'vidu, shengshu, video, ai, ribbon, generation, film, animation',
      { style: 'line', line: leftStroke, body: leftSolid },
      { style: 'line', line: rightStroke, tone: 2 },
      { style: 'solid', solid: leftSolid },
      { style: 'solid', solid: rightSolid, tone: 2 });
  }

  { /* Stylized V figure with top beak crest and outer right wing trail. */
    const mainLine = s => P([[2.8, 5.9], [5.05, 5.9], [7.95, 6.7], [13.8, 14]], s ? 0 : .3, false) +
      P([[2.8, 5.9], [11.6, 18.8], [16.7, 7.7], [18.55, 5.5]], s ? 0 : .3, false) +
      P([[16.7, 7.7], [13.35, 6.85], [10.7, 4.7], [16.05, 4.75], [18.55, 5.5]], s ? 0 : .2, false);
    const wingLine = s => P([[12.52, 16.8, 0], [13.8, 19.2, .3], [21.2, 8.75, 1.5], [21.1, 6, 1.2], [18.55, 5.5, 0]], s ? 0 : .4, false);
    const beakFill = s => P([[10.7, 4.7], [16.05, 4.75], [16.7, 7.7], [13.35, 6.85]], s ? 0 : .2);
    const mainSolid = s => P([[2.04, 5.56], [4.4, 5.65], [10.15, 14.6], [11.25, 13.85], [5.75, 5.9], [7.8, 6.6], [12.75, 13.6], [16.78, 7.6], [13.3, 6.72], [10.38, 4.08], [16.04, 4.25], [19, 5.05], [19.45, 7.9], [12.55, 18.55], [11.65, 19.85]], s ? 0 : .25);
    const wingSolid = s => P([[13.7, 19.35], [20.75, 8.65], [20.25, 6.3], [19, 5.05], [21.4, 5.78], [22, 8.94], [14.65, 19.92]], s ? 0 : .3);
    add('viggle', 'viggle, video, ai, character, motion, animation, generation, dance',
      { style: 'line', line: mainLine, body: mainSolid },
      { style: 'line', line: wingLine, fill: (s, b) => b ? beakFill(s) : '', tone: 2 },
      { style: 'solid', solid: mainSolid },
      { style: 'solid', solid: wingSolid, tone: 2 });
  }

  { /* Diagonal peanut band flanked by two corner circles. */
    const peanut = 'M3.95 9.92A4.31 4.31 0 1 1 9.92 3.95C11.3 6 10.9 9.52 12.69 11.31C14.48 13.1 18 12.7 20.05 14.08A4.31 4.31 0 1 1 14.08 20.05C12.7 18 13.1 14.48 11.31 12.69C9.52 10.9 6 11.3 3.95 9.92Z';
    const bridge = L([8.83, 8.83], [15.17, 15.17]);
    const diagLine = C(6.31, 6.31, 3.56) + C(17.69, 17.69, 3.56);
    const cornerLine = C(17.69, 6.31, 3.56) + C(6.31, 17.69, 3.56);
    const cornerSolid = C(17.69, 6.31, 4.31) + C(6.31, 17.69, 4.31);
    add('haiper', 'haiper, video, ai, generation, animation, dots, infinity, film',
      { style: 'line', line: diagLine + bridge, body: peanut },
      { style: 'line', line: cornerLine, tone: 2 },
      { style: 'solid', solid: peanut },
      { style: 'solid', solid: cornerSolid, tone: 2 });
  }

  { /* Rounded chat-like badge with an inner nautilus spiral cutout. */
    const badgeLine = s => 'M21.25 12A9.25 9.25 0 1 0 12 21.25' + (s ? 'H21.25Z' : 'H18.09A3.16 3.16 0 0 0 21.25 18.09Z');
    const badgeSolid = s => 'M22 12A10 10 0 1 0 12 22' + (s ? 'H22Z' : 'H18.58A3.42 3.42 0 0 0 22 18.58Z');
    const spiralLine = 'M21.25 15.8C19.65 14.5 18.3 11.9 17.2 8.6C16.25 6.45 13.7 5.85 11.5 6.55C8.95 7.35 6.8 9.85 6.55 13.1C6.35 15.55 8.1 17.15 10.45 17.1C12.95 17.05 14.5 15.4 14.5 13.3C14.5 11.65 13.1 10.8 11.4 11.2';
    const spiralCut = 'M6.86 17.55C4.85 15.8 4.1 13.1 4.35 11.1C4.8 7.4 7.8 4.6 11.8 4.4C15.6 4.2 19.6 7 19.6 11.8C19.6 13.1 19.35 14.25 18.75 14.55C18.25 14.8 17.95 14.4 17.9 13.75C17.65 11.65 16.95 9.85 15.85 8.65C14.65 7.35 12.75 7.15 11.1 7.85C9.25 8.65 7.65 10.35 7.35 12.55C7.05 14.65 8.2 16.3 10.1 16.75C12.05 17.2 14.2 16.1 14.55 14.1C14.85 12.35 13.65 11.1 11.85 11.05C11.25 11.05 10.95 10.75 11 10.25C11.05 9.75 11.6 9.55 12.25 9.65C14.55 10.05 15.95 11.85 15.8 14.45C15.65 16.95 13.55 18.85 10.8 18.85C9.25 18.85 7.85 18.4 6.86 17.55Z';
    add('hailuo', 'hailuo, minimax, video, ai, shell, swirl, generation, film',
      { style: 'line', line: badgeLine, body: badgeLine },
      { style: 'line', line: spiralLine, tone: 2 },
      { style: 'solid', solid: s => badgeSolid(s) + spiralCut },
      { style: 'solid', tones: ['duotone'], solid: spiralCut, tone: 2 });
  }
}
