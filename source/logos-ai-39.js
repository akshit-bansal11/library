{
  const add = (name, keys, ...parts) => icon({ name, src: 'own', keys, parts: parts.flat() });

  { /* The G cut from a coin. */
    const g = s => P([[15.75, 5.02], [16.17, 8.04], [10.13, 9.08], [8.88, 10.13], [9.5, 14.29], [10.54, 15.13], [14.08, 14.81], [10.96, 13.15], [10.75, 10.54], [16.58, 9.92], [17.63, 17.63], [8.25, 18.46], [6.17, 16.58], [5.13, 9.29], [7.21, 6.38]], s ? 0 : .25);
    add('gamma', 'gamma, gamma app, presentations, slides, deck, ai, generator, pitch',
      { line: C(12, 12, 9.25), body: C(12, 12, 9.25) }, { fill: g, style: 'line', tone: 2 },
      { style: 'solid', solid: s => C(12, 12, 10) + g(s) }, { style: 'solid', tones: ['duotone'], solid: g, tone: 2 });
  }

  { /* Hooded portrait with slanted eyes and a drooping moustache. */
    const hood = s => P([[12, 2], [15.2, 3.2], [17.79, 6.91], [19.3, 10.7], [20.77, 15.25], [19.7, 18.6], [16.9, 21], [12, 22], [7.1, 21], [4.3, 18.6], [3.23, 15.25], [4.7, 10.7], [6.21, 6.91], [8.8, 3.2]], s ? 0 : .5);
    const rim = s => P([[12, 2.8], [15.01, 3.93], [17.44, 7.22], [18.86, 10.78], [20.24, 15.06], [19.24, 18.2], [16.61, 20.46], [12, 21.4], [7.39, 20.46], [4.76, 18.2], [3.76, 15.06], [5.14, 10.78], [6.56, 7.22], [8.99, 3.93]], s ? 0 : .5);
    const brow = (s, b) => L(b ? [9.9, 8.5] : [9, 8.5], b ? [14.1, 8.5] : [15, 8.5]);
    const centre = L([12, 8.5], [12, 21.4]);
    const eyeL = s => P([[10.9, 10.481], [10.622, 9.625], [9.1, 10.119], [9.378, 10.975]], s ? 0 : .45);
    const eyeR = s => P([[13.1, 10.481], [13.378, 9.625], [14.9, 10.119], [14.622, 10.975]], s ? 0 : .45);
    const mL = 'M12 13.49C10.3 12.95 8.2 14.7 7.96 18.75L8.42 19.65C9.7 17.6 11 15.75 12 14.81Z';
    const mR = 'M12 13.49C13.7 12.95 15.8 14.7 16.04 18.75L15.58 19.65C14.3 17.6 13 15.75 12 14.81Z';
    const cutBrow = slot([[9, 8.5], [15, 8.5]], 1.1);
    const cutCentre = slot([[12, 8.5], [12, 19.64]], 1.1);
    const mask = s => eyeL(s) + eyeR(s) + mL + mR;
    add('leonardo-ai', 'leonardo-ai, leonardo ai, leonardo, ai, image, art, generator, portrait',
      { line: rim, body: rim }, { line: brow }, { line: centre },
      { fill: (s, b) => b ? '' : eyeL(s) + eyeR(s), style: 'line', tone: 2 }, { fill: mL + mR, style: 'line', tone: 2 },
      { style: 'solid', solid: s => hood(s) + mask(s) + cutBrow + cutCentre, tone: 1 },
      { style: 'solid', tones: ['duotone'], solid: s => mask(s) + cutBrow + cutCentre, tone: 2 });
  }

  { /* The stitched pill cut from a coin. */
    const pill = 'M7.72 9.08H16.28A2.92 2.92 0 0 1 16.28 14.92H7.72A2.92 2.92 0 0 1 7.72 9.08Z';
    const mark = pill + C(10.5, 12, .8) + C(13.5, 12, .8);
    add('google-stitch', 'google-stitch, google stitch, stitch, ui, design, google, prototype, ai',
      { line: C(12, 12, 9.25), body: C(12, 12, 9.25) }, { fill: mark, style: 'line', tone: 2 },
      { style: 'solid', solid: C(12, 12, 10) + mark }, { style: 'solid', tones: ['duotone'], solid: mark, tone: 2 });
  }

  { /* Serif j with its tittle and tail ball. */
    const stem = 'M14.5 6.6V12.6C14.5 16.9 12.7 20.6 9.7 20.6';
    const slab = L([9.5, 6.6], [14.5, 6.6]);
    const dot = C(14.5, 3.05, 1.05);
    const ball = C(9.7, 20.6, 1.4);
    add('jasper', 'jasper, jasper ai, ai, copywriting, marketing, content, writer, generator',
      { line: stem, tone: 2 }, { line: slab, tone: 2 }, { fill: ball, style: 'line', tone: 2 },
      { fill: dot, style: 'line', tones: ['normal'] }, { body: dot, style: 'line', tones: ['duotone'] },
      { style: 'solid', solid: s => box(8.8, 5.3, 15.8, 7.9, s ? 0 : .2), tone: 2 },
      { style: 'solid', solid: stem, width: 2.6, tone: 2 },
      { style: 'solid', solid: ball, tone: 2 }, { style: 'solid', solid: dot, tone: 1 });
  }

  { /* Rounded tile with the keyhole open to its right edge. */
    const tile = s => box(2, 2, 22, 22, s ? 0 : 3.04);
    const rim = s => box(2.75, 2.75, 21.25, 21.25, s ? 0 : 2.29);
    const key = 'M22 11.29H14.77A2.86 2.86 0 1 0 14.77 12.71H22Z';
    add('copy-ai', 'copy-ai, copy.ai, copyai, copywriting, marketing, ai, content, writer',
      { line: rim, body: rim },
      { line: C(12, 12, 2.11), tone: 2 }, { line: L([14.11, 12], [21.25, 12]), tone: 2 },
      { style: 'solid', solid: s => tile(s) + key }, { style: 'solid', tones: ['duotone'], solid: key, tone: 2 });
  }

  { /* Lowercase b with its dot. */
    const outer = s => {
      const r = s ? 0 : .45, xL = 2.45, xR = 6.09, top = 2, bot = 21.89;
      if (!r) return `M${xL} ${top}H${xR}V9.25A6.82 6.82 0 1 1 ${xR} 20.65V${bot}H${xL}Z`;
      return `M${xL + r} ${top}H${xR - r}A${r} ${r} 0 0 1 ${xR} ${top + r}V9.25A6.82 6.82 0 1 1 ${xR} 20.65V${bot - r}A${r} ${r} 0 0 1 ${xR - r} ${bot}H${xL + r}A${r} ${r} 0 0 1 ${xL} ${bot - r}V${top + r}A${r} ${r} 0 0 1 ${xL + r} ${top}Z`;
    };
    const hole = 'M6.09 14.95A3.24 4.2 0 0 0 12.57 14.95A3.24 4.2 0 0 0 6.09 14.95Z';
    const stem = L([4.27, 3.25], [4.27, 20.9]);
    const loop = C(9.84, 14.95, 5.57);
    const dot = C(19.27, 19.73, 2.27);
    add('beautiful-ai', 'beautiful-ai, beautiful ai, beautifulai, presentations, slides, ai, design, deck',
      { line: stem, body: s => outer(s), tone: 1 }, { line: loop, tone: 1 }, { fill: dot, style: 'line', tone: 2 },
      { style: 'solid', solid: s => outer(s) + hole, tone: 1 }, { style: 'solid', solid: dot, tone: 2 });
  }
}
