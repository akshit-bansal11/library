{
  const add = (name, keys, ...parts) => icon({ name, src: 'own', keys, parts: parts.flat() });

  { /* Terminal frame with the prompt chevron inside. */
    const frame = s => box(2.75, 2.75, 21.25, 21.25, s ? 0 : 3);
    const chevron = L([8.05, 8], [15.2, 12.24], [8.05, 16.48]);
    const tile = s => box(2, 2, 22, 22, s ? 0 : 3.66) + box(3.3, 3.3, 20.7, 20.7, s ? 0 : 2.36);
    const prompt = 'M8.03 6.8L16 10.63V13.85L8.03 17.68V15.35L14.49 12.24L8.03 9.14Z';
    add('gemini-cli', 'gemini, cli, google, terminal, code, command, prompt, ai',
      { line: frame, body: frame }, { line: chevron, tone: 2 },
      { style: 'solid', solid: tile }, { style: 'solid', solid: prompt, tone: 2 });
  }

  { /* Two interlocking diagonal g-hooks meeting at the centre. */
    const rot = pts => pts.map(([x, y, ...r]) => [+(24 - x).toFixed(2), +(24 - y).toFixed(2), ...r]);
    const hookPts = [
      [7.25, 5.95, 1], [8.75, 7.45, 1], [5.15, 11.05], [5.15, 12.15], [8.2, 15.2], [9.25, 15.2],
      [9.95, 14.5], [9.95, 13.4], [10.75, 12.6], [13.25, 12.6], [13.85, 13.95], [9.3, 18.5],
      [8.2, 18.5], [2.15, 12.45], [2.15, 11.35]
    ];
    const h1 = s => P(hookPts, s ? 0 : .7);
    const h2 = s => P(rot(hookPts), s ? 0 : .7);
    const linePts = [[8, 6.7, 0], [2.95, 11.75], [8.75, 17.55], [12.5, 13.8, .4], [13.3, 13.8, 0]];
    const l1 = s => P(linePts, s ? 0 : .7, false);
    const l2 = s => P(rot(linePts), s ? 0 : .7, false);
    const slimPts = [
      [7.55, 6.25, .6], [8.45, 7.15, .6], [3.85, 11.75], [8.75, 16.65],
      [12.2, 13.2], [13.3, 13.2, .6], [13.3, 14.4, .6], [12.75, 14.4], [8.75, 18.4], [2.1, 11.75]
    ];
    const slim = s => P(slimPts, s ? 0 : .5);
    add('codegeex', 'codegeex, code, ai, coding, assistant, autocomplete, ide, programming',
      { style: 'line', line: (s, b) => b ? '' : l1(s), tones: ['normal'] },
      { style: 'line', body: (s, b) => b ? h1(s) : slim(s), tones: ['duotone'] },
      { style: 'line', fill: (s, b) => b ? h1(s) : '', tones: ['normal'] },
      { style: 'line', line: (s, b) => b ? '' : l2(s), fill: (s, b) => b ? h2(s) : '', tone: 2 },
      { style: 'solid', solid: h1 }, { style: 'solid', solid: h2, tone: 2 });
  }

  { /* Two continuous rounded wave ribbons forming a stylized m. */
    const waveLine = (x0, ys) => {
      let d = `M${x0} ${ys[0]}`;
      for (let i = 1; i < ys.length - 1; i++) {
        const x = +(x0 + i * 2.5).toFixed(2), sw = i % 2 ? 0 : 1;
        d += `V${ys[i]}A1.25 1.25 0 0 ${sw} ${x} ${ys[i]}`;
      }
      return d + `V${ys[ys.length - 1]}`;
    };
    const waveBand = (x0, ys, w, s) => {
      const h = +(w / 2).toFixed(3), R = +(1.25 + h).toFixed(3), r = +(1.25 - h).toFixed(3);
      let d = `M${+(x0 - h).toFixed(2)} ${ys[0]}`;
      for (let i = 1; i < ys.length - 1; i++) {
        const down = i % 2 === 1, x = x0 + i * 2.5;
        const nx = +(x + (down ? h : -h)).toFixed(2), rad = down ? R : r, sw = down ? 0 : 1;
        d += `V${ys[i]}A${rad} ${rad} 0 0 ${sw} ${nx} ${ys[i]}`;
      }
      const xEnd = x0 + (ys.length - 2) * 2.5, yEnd = ys[ys.length - 1];
      d += `V${yEnd}` + (s ? `H${+(xEnd + h).toFixed(2)}` : `A${h} ${h} 0 0 0 ${+(xEnd + h).toFixed(2)} ${yEnd}`);
      for (let i = ys.length - 2; i >= 1; i--) {
        const down = i % 2 === 1, x = x0 + (i - 1) * 2.5;
        const px = +(x + (down ? h : -h)).toFixed(2), rad = down ? r : R, sw = down ? 1 : 0;
        d += `V${ys[i]}A${rad} ${rad} 0 0 ${sw} ${px} ${ys[i]}`;
      }
      d += `V${ys[0]}` + (s ? '' : `A${h} ${h} 0 0 0 ${+(x0 - h).toFixed(2)} ${ys[0]}`);
      return d + 'Z';
    };
    const leftY = [11.55, 12.8, 9.4, 17.4, 4.9, 14.9];
    const rightY = [17.55, 19.1, 4.9, 16.1, 9.4, 15.2];
    add('minimax', 'minimax, ai, model, audio, video, hailuo, voice, chat',
      { style: 'line', line: (s, b) => b ? '' : waveLine(2, leftY), tones: ['normal'] },
      { style: 'line', body: (s, b) => waveBand(2, leftY, b ? 1.5 : 1.2, s), tones: ['duotone'] },
      { style: 'line', fill: (s, b) => b ? waveBand(2, leftY, 1.5, s) : '', tones: ['normal'] },
      { style: 'line', line: (s, b) => b ? '' : waveLine(12, rightY), fill: (s, b) => b ? waveBand(12, rightY, 1.5, s) : '', tone: 2 },
      { style: 'solid', solid: s => waveBand(2, leftY, 1.1, s) },
      { style: 'solid', solid: s => waveBand(12, rightY, 1.1, s), tone: 2 });
  }

  { /* Folded rounded bean silhouette in four interlocking regions. */
    const outer = 'M3.65 16.1V8.9C3.75 6.4 5.2 4.15 7.45 3.15C9.5 2.25 11.95 2.4 13.75 4.05L16.7 6.8C18.1 8.1 19.55 9.5 20.25 10.6C20.65 11.2 20.5 13 19.3 15.2C17.85 17.9 14.8 20.15 11.05 21.15C9.95 21.45 8.85 21.55 7.85 21.35C5.45 20.9 3.65 18.7 3.65 16.1Z';
    const seams = 'M13.75 4.05C14.15 6.2 14.5 9.2 14.1 12.6C13.75 15.65 12.85 18.55 11.05 21.15M3.65 16.1C4.65 13.5 6.45 10.6 8.9 9.25C11.35 7.9 14.2 7.8 17.1 8.95C18.45 9.45 19.5 10.05 20.25 10.6M8.9 9.25C7.6 10.8 6.85 12.95 7.05 15.1C7.25 17.2 8.75 18.65 12.64 18.33';
    const flapTop = 'M13.75 4.05C14.1 6.1 14.25 7.6 14.25 8.35C16.75 8.75 18.9 9.7 20.25 10.6C18.5 8.9 16.05 6.45 13.75 4.05Z';
    const curlBody = 'M3.65 16.1C4.65 13.5 6.45 10.6 8.9 9.25C7.6 10.8 6.85 12.95 7.05 15.1C7.25 17.2 8.75 18.65 12.64 18.33C12.15 19.35 11.6 20.3 11.05 21.15C9.95 21.45 8.85 21.55 7.85 21.35C5.45 20.9 3.65 18.7 3.65 16.1Z';
    const domeSolid = 'M13.8 3.55C12.7 2.6 11.25 2 9.7 2C8.15 2 6.8 2.55 5.65 3.5C4.2 4.75 3.25 6.6 3.15 8.75V16.45C3.9 14.25 5.7 11.25 8.45 9.5C8.85 9.25 9.3 9 9.75 8.8C11.3 8.15 13 8.05 14.55 8.25C14.35 5.9 13.95 4.05 13.8 3.55Z';
    const wingSolid = 'M20.65 10.55C19.65 9.8 17.25 8.55 14.5 8.2C14.75 11.4 14.6 15.55 12.75 18.9C12.2 19.85 11.6 20.7 10.9 21.4C14.05 20.2 16.55 18.5 18.05 17.05C20.4 14.8 20.85 12.7 20.85 11.5C20.85 11.15 20.8 10.85 20.65 10.55Z';
    const flapSolid = 'M13.8 3.55C13.95 4.05 14.35 5.9 14.55 8.25C17.3 8.55 19.65 9.8 20.65 10.55C19.55 9.5 17.75 7.65 16.25 6.15Z';
    const curlSolid = 'M6.3 15.15C6.45 12 7.85 10.15 8.45 9.5C5.7 11.25 3.9 14.25 3.15 16.45V17.35C3.15 19.95 5.4 22 8.2 22C9.15 22 10.05 21.75 10.9 21.4C11.6 20.65 12.25 19.8 12.75 18.9C8.7 20.9 6.15 18.95 6.3 15.15Z';
    const domeGap = 'M13.4 4C12.35 3.1 11.05 2.55 9.6 2.55C8.1 2.55 6.8 3.1 5.7 4C4.3 5.15 3.4 6.95 3.3 8.95V15.3C4.25 13.15 5.95 10.55 8.5 8.95C10.1 7.95 12 7.65 13.9 7.8C13.75 5.85 13.5 4.4 13.4 4Z';
    const wingGap = 'M20.5 11.05C19.3 10.25 17.3 9.2 15.05 8.9C15.2 12.1 14.85 15.95 13.15 19.05C12.75 19.75 12.3 20.35 11.8 20.9C14.5 19.75 16.7 18.25 18.05 16.95C20.25 14.85 20.7 12.85 20.7 11.7C20.7 11.45 20.65 11.25 20.5 11.05Z';
    const flapGap = 'M14.7 4.45C14.85 5.2 15.05 6.3 15.15 7.4C16.95 7.75 18.55 8.45 19.7 9.1C18.45 7.9 16.2 5.9 14.7 4.45Z';
    const curlGap = 'M5.75 15.15C5.85 13.1 6.45 11.6 7.1 10.6C5.15 12.3 3.9 14.5 3.25 16.65V17.4C3.25 19.9 5.45 21.85 8.15 21.85C8.85 21.85 9.55 21.7 10.25 21.45C10.8 20.85 11.25 20.2 11.65 19.5C8.05 20.95 5.6 18.9 5.75 15.15Z';
    add('doubao', 'doubao, bytedance, ai, chat, assistant, bean, model, china',
      { style: 'line', line: outer, body: flapTop }, { style: 'line', body: curlBody },
      { style: 'line', line: seams, tone: 2 },
      { style: 'solid', tones: ['normal'], solid: domeGap + wingGap + flapGap + curlGap },
      { style: 'solid', tones: ['duotone'], solid: flapSolid + curlSolid },
      { style: 'solid', tones: ['duotone'], solid: domeSolid + wingSolid, tone: 2 });
  }

  { /* Swirled taiji waves inside a circular ring. */
    const swirl1 = 'M4.16 7.1A9.25 9.25 0 0 1 12.32 2.76C15.9 3.9 15.3 7.3 14.3 8.6C13.5 9.6 11.7 10.1 11.1 10.8C10.6 11.4 10.2 12.1 10.1 12.8C8.5 13.3 7.4 14.8 7.2 16.5C7 18.1 7.6 19.8 10.08 21.05A9.25 9.25 0 0 1 8.99 20.75C4.5 17.4 3.9 13.8 7 9.2A1.86 1.86 0 1 0 4.16 7.1Z';
    const swirl2 = 'M13.61 2.89C14.05 2.95 14.45 3.05 14.86 3.2C19.9 5.4 21 10.8 16.2 15.1A3.15 3.15 0 0 1 11.7 14.8A3.05 3.05 0 0 1 11 12.3A4.4 4.4 0 0 1 12.3 12.1A4.72 4.72 0 0 0 13.61 2.89Z';
    const hole2 = 'M4.24 7.15A9.15 9.15 0 0 0 9.02 20.65C4.5 17.4 3.9 13.8 7 9.2A1.86 1.86 0 1 0 4.24 7.15Z';
    const hole13 = 'M10.11 20.95A9.15 9.15 0 0 0 14.83 3.3C19.9 5.4 21 10.8 16.2 15.1A3.15 3.15 0 0 1 11.7 14.8A3.05 3.05 0 0 1 11 12.3A4.4 4.4 0 0 1 12.3 12.1A4.72 4.72 0 0 0 13.6 2.99A9.15 9.15 0 0 0 12.32 2.86C15.9 3.9 15.3 7.3 14.3 8.6C13.5 9.6 11.7 10.1 11.1 10.8C10.6 11.4 10.2 12.1 10.1 12.8C8.5 13.3 7.4 14.8 7.2 16.5C7 18.1 7.6 19.8 10.11 20.95Z';
    add('hunyuan', 'hunyuan, tencent, ai, model, swirl, taiji, video, chat',
      { line: C(12, 12, 9.25), body: swirl1 },
      { fill: swirl1, style: 'line', tones: ['normal'] },
      { fill: swirl2, style: 'line', tone: 2 },
      { style: 'solid', tones: ['normal'], solid: C(12, 12, 10) + hole2 + hole13 },
      { style: 'solid', tones: ['duotone'], solid: C(12, 12, 10) + C(12, 12, 9.15) },
      { style: 'solid', tones: ['duotone'], solid: swirl1 },
      { style: 'solid', tones: ['duotone'], solid: swirl2, tone: 2 });
  }

  { /* Offset crescent wings wrapping a tilted oval centre. */
    const oval = 'M8.49 9.98A4.05 6.05 30 1 1 15.51 14.02A4.05 6.05 30 1 1 8.49 9.98Z';
    const w1 = s => `M7.36 13.98L2.9 11.4` + (s ? 'L2.3 10.05L2.85 8.5' : 'C2.1 10.95 2.15 9.8 2.85 8.5') + 'C5.7 3.55 11.7 1.85 16.4 4.55C17.3 5.05 17.4 6.1 15.75 7.42';
    const w2 = s => `M16.64 10.02L21.1 12.6` + (s ? 'L21.7 13.95L21.15 15.5' : 'C21.9 13.05 21.85 14.2 21.15 15.5') + 'C18.3 20.45 12.3 22.15 7.6 19.45C6.7 18.95 6.6 17.9 8.25 16.58';
    const outer = s => 'M6.35 13.4L2.71 11.29' + (s ? 'L2.05 9.75L2.75 7.9' : 'C1.9 10.8 1.9 9.5 2.75 7.9') + 'C5.65 2.9 11.85 1.05 16.6 3.8C17.65 4.4 17.95 6.6 17.49 10.52L21.29 12.71' + (s ? 'L21.95 14.25L21.25 16.1' : 'C22.1 13.2 22.1 14.5 21.25 16.1') + 'C18.35 21.1 12.15 22.95 7.4 20.2C6.35 19.6 6.05 17.4 6.35 13.4Z';
    const half1 = s => 'M17.65 10.6L21.29 12.71' + (s ? 'L21.95 14.25L21.25 16.1' : 'C22.1 13.2 22.1 14.5 21.25 16.1') + 'C18.35 21.1 12.15 22.95 7.4 20.2C6.35 19.6 6.05 17.4 6.35 13.4L7.36 13.98A4.05 6.05 30 0 0 15.51 14.02A4.05 6.05 30 0 0 16.64 10.02Z';
    const half2 = s => 'M6.35 13.4L2.71 11.29' + (s ? 'L2.05 9.75L2.75 7.9' : 'C1.9 10.8 1.9 9.5 2.75 7.9') + 'C5.65 2.9 11.85 1.05 16.6 3.8C17.65 4.4 17.95 6.6 17.65 10.6L16.64 10.02A4.05 6.05 30 0 0 8.49 9.98A4.05 6.05 30 0 0 7.36 13.98Z';
    add('kling', 'kling, klingai, kuaishou, ai, video, generation, animation, film',
      { line: oval, body: half1 }, { line: w2 }, { line: w1, tone: 2 },
      { style: 'solid', tones: ['normal'], solid: s => outer(s) + oval },
      { style: 'solid', tones: ['duotone'], solid: half1 },
      { style: 'solid', tones: ['duotone'], solid: half2, tone: 2 });
  }

  { /* Rounded bracket frame crossed by two diagonal scissor blades. */
    const r1 = s => P([[17.2, 8.26, 0], [17.2, 5.3, 1.4], [3.4, 5.3, 1.4], [3.4, 8.3, .4], [21.2, 17.9, 0]], s ? 0 : 1.4, false);
    const r2 = s => P([[17.2, 15.74, 0], [17.2, 18.7, 1.4], [3.4, 18.7, 1.4], [3.4, 15.7, .4], [21.2, 6.1, 0]], s ? 0 : 1.4, false);
    const topBody = s => P([[17.2, 8.26, 0], [17.2, 5.3, 1.4], [3.4, 5.3, 1.4], [3.4, 8.3, 0], [10.25, 12, 0]], s ? 0 : 1.4);
    const topRibbon = s => 'M2 9.28V' + (s ? '4.14H18.25' : '6.13C2 4.89 2.82 4.14 4.18 4.14H16.07C17.36 4.14 18.25 4.89 18.25 6.13') + 'V6.25L16.65 7.07H3.78L22 16.56V19.72L13.28 15.14L7.25 12Z';
    const botRibbon = s => 'M2 14.74V' + (s ? '19.86H18.25' : '17.88C2 19.11 2.83 19.86 4.18 19.86H16.07C17.36 19.86 18.25 19.11 18.25 17.89') + 'V17.73L16.7 16.93H3.78L22 7.39V4.28L13.28 8.86L7.25 12Z';
    const full = s => 'M22 7.39V4.28L18.25 6.25V' + (s ? '4.14H2' : '6.13C18.25 4.89 17.36 4.14 16.07 4.14H4.18C2.82 4.14 2 4.89 2 6.13') + 'V9.28L7.25 12L2 14.74V' + (s ? '19.86H18.25' : '17.88C2 19.11 2.83 19.86 4.18 19.86H16.07C17.36 19.86 18.25 19.11 18.25 17.89') + 'V17.73L22 19.72V16.56L13.28 12ZM16.65 7.07L10.25 10.43L3.78 7.07ZM10.25 13.55L16.7 16.93H3.78Z';
    add('capcut', 'capcut, video, editor, bytedance, scissors, cut, montage, ai',
      { line: r1, body: topBody }, { line: r2, tone: 2 },
      { style: 'solid', tones: ['normal'], solid: full },
      { style: 'solid', tones: ['duotone'], solid: topRibbon },
      { style: 'solid', tones: ['duotone'], solid: botRibbon, tone: 2 });
  }

  { /* Isometric parallelogram overlapped by a horizontal rhombus. */
    const leftLine = s => P([[4.55, 7.7], [12, 3.4], [12, 20.6], [4.55, 16.3]], s ? 0 : .4);
    const rightLine = s => P([[4.55, 16.3, 0], [12, 12, 0], [19.45, 16.3], [12, 20.6, 0]], s ? 0 : .4, false);
    const leftSolid = s => P([[3.34, 7], [12, 2], [12, 22], [3.34, 17]], s ? 0 : .4);
    const rightSolid = s => P([[3.34, 17], [12, 12], [20.66, 17], [12, 22]], s ? 0 : .4);
    const facets = s =>
      P([[3.34, 7], [12, 2], [12, 11.37], [3.34, 16.37]], s ? 0 : .35) +
      P([[3.89, 17.32], [11.45, 12.95], [11.45, 21.68]], s ? 0 : .35) +
      P([[12.55, 12.32], [20.66, 17], [12.55, 21.68]], s ? 0 : .35);
    add('dream-machine', 'dream, machine, luma, ai, video, 3d, generation, cube',
      { line: leftLine, body: leftLine }, { line: rightLine, tone: 2 },
      { style: 'solid', tones: ['normal'], solid: facets },
      { style: 'solid', tones: ['duotone'], solid: leftSolid },
      { style: 'solid', tones: ['duotone'], solid: rightSolid, tone: 2 });
  }
}
