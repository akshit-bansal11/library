{
  const add = (name, keys, ...parts) => icon({ name, src: 'own', keys, parts: parts.flat() });

  { /* Hexagonal 3-ring dot rosette with central 4-node connected metaball. */
    const meta = 'M10.86 7.82A1.7 1.7 0 0 0 12.29 9.87A2.15 2.15 0 0 1 12 14.15C11.35 14.15 11 14.65 11 15.1C11 15.55 11.45 15.8 12 15.8C12.65 15.8 13.15 15.72 13.6 15.38A1.5 1.5 0 1 1 13.6 17.62A2.4 2.4 0 0 0 10.4 17.62A1.5 1.5 0 1 1 8.95 15.07A1.7 1.7 0 0 0 10.01 12.81A2.15 2.15 0 0 1 10.01 11.19A1.7 1.7 0 0 0 8.95 8.93A1.5 1.5 0 1 1 10.86 7.82Z';
    const dots =
      C(17.2, 12, 1.5) + C(6.8, 12, 1.5) + C(14.6, 7.5, 1.5) +
      C(18.5, 15.76, .95) + C(12, 19.51, .95) + C(5.5, 15.76, .95) +
      C(5.5, 8.24, .95) + C(12, 4.49, .95) + C(18.5, 8.24, .95) +
      C(21.43, 12, .57) + C(16.72, 20.17, .57) + C(7.28, 20.17, .57) +
      C(2.57, 12, .57) + C(7.28, 3.83, .57) + C(16.72, 3.83, .57);
    add('zhipu', 'zhipu, zhipu-ai, glm, chatglm, z-ai, bigmodel, ai, llm',
      { body: dots, style: 'line' }, { fill: dots, style: 'line', tones: ['normal'] },
      { fill: meta, style: 'line', tone: 2 },
      { style: 'solid', solid: dots, tone: 1 }, { style: 'solid', solid: meta, tone: 2 });
  }

  { /* Circle sliced into five 15-degree slanted bands stepped along a crescent arc. */
    const b1 = 'M8.02 2.83A10 10 0 0 1 20.03 6.05Z';
    const b2 = 'M6.72 3.51L16.71 6.19A17.25 17.25 0 0 0 15.28 7.6L21.63 9.3A10 10 0 0 1 21.97 11.22L3.75 6.34A10 10 0 0 1 6.72 3.51Z';
    const b3 = 'M3.21 7.23L13.48 9.98A17.25 17.25 0 0 0 12.61 11.54L21.8 14A10 10 0 0 1 21.29 15.7L2.11 10.56A10 10 0 0 1 3.21 7.23Z';
    const b4 = 'M2.01 11.57L11.58 14.13A17.25 17.25 0 0 0 11.16 15.81L19.89 18.15A10 10 0 0 1 18.49 19.61L2.57 15.34A10 10 0 0 1 2.01 11.57Z';
    const b5 = 'M3.08 16.51L10.84 18.6A17.25 17.25 0 0 0 10.88 20.4L15.07 21.52A10 10 0 0 1 3.08 16.51Z';
    const c1 = L([7.68, 3.82], [16.27, 6.12], [15.58, 6.77], [20.36, 8.05]);
    const c2 = L([4.11, 7.17], [13.53, 9.7], [13.01, 10.39], [21.23, 12.59]);
    const c3 = L([2.79, 11.13], [11.74, 13.52], [11.55, 14.3], [20.04, 16.58]);
    const c4 = L([3.49, 15.63], [10.96, 17.63], [10.94, 18.46], [16.66, 19.99]);
    const cap = 'M4.11 7.17L13.53 9.7L13.01 10.39L21.23 12.59A9.25 9.25 0 0 0 4.11 7.17Z';
    add('moonshot', 'moonshot, moonshot-ai, kimi, moon, ai, llm, chatbot',
      { line: C(12, 12, 9.25), body: cap }, { line: c1, tone: 2 }, { line: c2, tone: 2 }, { line: c3 }, { line: c4 },
      { style: 'solid', solid: b1 + b2, tone: 2 }, { style: 'solid', solid: b3 + b4 + b5, tone: 1 });
  }

  { /* Disc with five square stairstep cutouts. */
    const sqs = (c1, c2, c3, s, r) =>
      box(c1, c3, c1 + s, c3 + s, r) + box(c2, c3, c2 + s, c3 + s, r) +
      box(c2, c2, c2 + s, c2 + s, r) + box(c2, c1, c2 + s, c1 + s, r) +
      box(c3, c1, c3 + s, c1 + s, r);
    const lineSqs = (s, b) => b ? sqs(6.9, 10.7, 14.5, 2.6, s ? 0 : .2) : sqs(6.8, 10.6, 14.4, 2.8, s ? 0 : .25);
    const solidSqs = s => sqs(5.75, 10.25, 14.75, 3.5, s ? 0 : .25);
    add('stepfun', 'stepfun, step, step-ai, steps, grid, squares, ai, llm',
      { line: C(12, 12, 9.25), body: C(12, 12, 9.25) }, { fill: lineSqs, style: 'line', tone: 2 },
      { style: 'solid', solid: s => C(12, 12, 10) + solidSqs(s) },
      { style: 'solid', tones: ['duotone'], solid: solidSqs, tone: 2 });
  }

  { /* Three vertical bars with a chamfered left stream and split right bar. */
    const l1 = s => P([[6.24, 3.66], [7.92, 3.66], [7.92, 17.1], [6.27, 20.34], [3.22, 20.34], [4.69, 17.1], [4.69, 7.02]], s ? 0 : .25);
    const l2 = s => box(11.36, 3.66, 14.58, 20.34, s ? 0 : .25);
    const l3 = s => box(18.02, 8.87, 21.25, 20.34, s ? 0 : .25);
    const l4 = s => box(18.02, 3.5, 21.25, 6, s ? 0 : .25);
    const s1 = s => P([[5.76, 2.91], [8.67, 2.91], [8.67, 17.27], [6.73, 21.09], [2, 21.09], [3.94, 17.27], [3.94, 6.85]], s ? 0 : .25);
    const s2 = s => box(10.61, 2.91, 15.33, 21.09, s ? 0 : .25);
    const s3 = s => box(17.27, 8.12, 22, 21.09, s ? 0 : .25);
    const s4 = s => box(17.27, 2.91, 22, 6.67, s ? 0 : .25);
    add('baichuan', 'baichuan, baichuan-ai, chuan, ai, llm, china, bars, stream',
      { line: (s, b) => b ? '' : l1(s), body: (s, b) => b ? s1(s) : l1(s), style: 'line' },
      { line: (s, b) => b ? '' : l2(s), body: (s, b) => b ? s2(s) : l2(s), style: 'line' },
      { fill: (s, b) => b ? s1(s) + s2(s) : '', style: 'line', tones: ['normal'] },
      { line: (s, b) => b ? '' : l3(s) + l4(s), fill: (s, b) => b ? s3(s) + s4(s) : '', style: 'line', tone: 2 },
      { style: 'solid', solid: s => s1(s) + s2(s), tone: 1 },
      { style: 'solid', solid: s => s3(s) + s4(s), tone: 2 });
  }

  { /* Separated left Y arm, main Y diagonal and stem, short i stem and leaning dot. */
    const yLeft = L([3.6, 3.13], [7.99, 8.57]);
    const yMain = L([17.31, 3.76], [11.23, 11.22], [11.23, 20.87]);
    const iStem = L([18.62, 15.05], [18.62, 20.87]);
    const iDot = C(20.15, 10.69, 1.35);
    add('yi', 'yi, 01-ai, lingyi, lingyi-wanwu, ai, llm, model, china',
      { line: yLeft, tone: 2 }, { line: yMain, tone: 2 },
      { line: iStem, tone: 1 },
      { body: iDot, style: 'line', tones: ['duotone'] },
      { fill: iDot, style: 'line', tones: ['normal'], tone: 1 },
      { style: 'solid', solid: yLeft + yMain, width: 2.22, tone: 2 },
      { style: 'solid', solid: iStem, width: 2.22, tone: 1 },
      { style: 'solid', solid: iDot, tone: 1 });
  }

  { /* Oval disc with swirling wave face cutout, pill eye and winking chevron eye. */
    const ovalLine = 'M2.75 12a9.25 8.76 0 1 0 18.5 0a9.25 8.76 0 1 0 -18.5 0Z';
    const ovalSolid = 'M2 12a10 9.47 0 1 0 20 0a10 9.47 0 1 0 -20 0Z';
    const faceLine = 'M16.88 15.44C13.3 18.02 8.07 17.54 5.65 14.24C4.1 11.6 4.7 7 7.35 4.44C5.9 6 5.8 7.5 6.82 9.14C8.05 10.82 10.82 10.6 12.62 9.24C14.65 7.71 17.65 7.74 18.65 10.03C19.41 11.87 18.7 14.14 16.88 15.44Z';
    const faceSolid = 'M16.88 15.44C13.3 18.02 8.07 17.54 5.65 14.24C3.27 10.97 4.53 6.15 7.89 3.65C6.33 4.88 5.67 7.57 6.82 9.14C8.05 10.82 10.82 10.6 12.62 9.24C14.65 7.71 17.65 7.74 18.65 10.03C19.41 11.87 18.7 14.14 16.88 15.44Z';
    const lEyeLine = L([9.9, 12.4], [9.9, 14.15]);
    const rEyeLine = L([14.6, 12.15], [13.45, 13.28], [14.6, 14.4]);
    const lEyeSolid = 'M9.13 13.1a0.97 1.65 0 1 0 1.94 0a0.97 1.65 0 1 0 -1.94 0Z';
    const rEyeSolid = L([14.35, 11.98], [13.49, 13.1], [14.35, 14.22]);
    add('yuanbao', 'yuanbao, tencent, tencent-yuanbao, hunyuan, ai, chatbot, assistant, llm',
      { line: ovalLine }, { line: faceLine, body: faceLine },
      { line: lEyeLine, tone: 2 }, { line: rEyeLine, tone: 2 },
      { style: 'solid', solid: ovalSolid, cuts: [{ d: faceSolid }], tone: 1 },
      { style: 'solid', solid: lEyeSolid, tone: 2 },
      { style: 'solid', solid: rEyeSolid, width: 1.15, tone: 2 });
  }

  { /* Isometric hexagon with right face and top-left L cutouts. */
    const outer = s => P([[12, 2.6], [20.55, 7.3], [20.55, 16.7], [12, 21.4], [3.45, 16.7], [3.45, 7.3]], s ? 0 : 1.1);
    const rPts = [[12, 12], [18.1, 8.65], [18.1, 15.35], [12, 18.7]];
    const rCut = (s, k = 1) => P(rPts.map(([x, y]) =>
      [+(15.05 + (x - 15.05) * k).toFixed(2), +(13.675 + (y - 13.675) * k).toFixed(2)]), s ? 0 : .7);
    const lCut = s => P([[12, 5.3], [5.9, 8.65], [5.9, 15.35], [8.95, 17.03], [8.95, 10.33, 1.3], [15.05, 6.98]], s ? 0 : .7);
    add('wenxin', 'wenxin, ernie, ernie-bot, baidu, yiyan, cube, hexagon, ai, llm',
      { line: (s, b) => b ? '' : outer(s) },
      { line: (s, b) => b ? '' : rCut(s), body: s => rCut(s), tone: 2 },
      { line: (s, b) => b ? '' : lCut(s) },
      { fill: (s, b) => b ? outer(s) + rCut(s) + lCut(s) : '', style: 'line', tone: 1 },
      { style: 'solid', solid: outer, cuts: [{ d: s => rCut(s, 1.18) }, { d: lCut }], tone: 1 },
      { style: 'solid', solid: s => rCut(s, .82), tone: 2 });
  }
}
