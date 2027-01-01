{
  const add = (name, keys, ...parts) => icon({ name, src: 'own', keys, parts: parts.flat() });

  { /* The heavy capital d, split at its middle. */
    const top = 'M3.3 2H10.42C13.71 2 16.24 2.87 18.03 4.61C19.81 6.34 20.7 8.82 20.7 12H3.3Z';
    const low = 'M3.3 12H20.7C20.7 15.24 19.83 17.68 18.08 19.41C16.34 21.14 13.84 22 10.59 22H3.3Z';
    const line = 'M4.05 2.75H10.4C16.5 2.75 19.95 6.1 19.95 12C19.95 17.9 16.55 21.25 10.6 21.25H4.05Z';
    add('designali', 'designali, design, creative, community, letter, d, studio, resources',
      { line, body: line }, { style: 'solid', solid: top }, { style: 'solid', solid: low, tone: 2 });
  }

  { /* The mascot holding its brush: head, big eyes and the brush below. */
    const head = 'M6.25 6.4C6.25 6.4 7.5 8.98 10.43 8.91C16.55 8.75 17.63 5.56 17.78 5.1C17.93 4.63 18.17 4.7 18.22 5.13C19.4 12 17 16.3 12 16.3C8 16.3 5 13.9 3.8 12.4C6.9 11.5 6.2 9.7 6.2 9.7Z';
    const brush = 'M4 17.2C7 19.7 16 20.3 20.2 16.2C19.5 19.3 15.8 21.2 11.8 21.2C8 21.2 4.6 19.6 4 17.2Z';
    const eyes = C(7.8, 10.5, 1.5) + C(13, 11.3, 2);
    const nose = C(2.9 + 1.6, 13.4, 1.4);
    add('gimp', 'gimp, image, editor, photo, wilber, paint, brush, open',
      { line: head, body: head }, { line: eyes, tone: 2 }, { fill: nose, style: 'line', tone: 2 }, { line: brush },
      { style: 'solid', solid: head + eyes + C(8.2, 10.6, .7) + C(13.4, 11.4, .9) }, { style: 'solid', solid: brush, tone: 2 }, { style: 'solid', solid: nose, tone: 2 });
  }

  { /* Two leaves of the turning g. */
    const a = 'M8.73 2C11.21 2 13.37 3.38 14.5 5.42C11.21 5.79 8.65 8.59 8.65 11.98V15.13L8.76 22L2.14 15.51V8.57C2.16 4.94 5.1 2 8.73 2Z';
    const b = 'M15.27 8.6C18.87 8.6 21.8 11.5 21.86 15.09V21.96L15.24 15.47H8.65V15.13C8.65 11.5 11.6 8.6 15.27 8.6Z';
    const al = 'M8.75 2.75C10.4 2.75 11.9 3.5 12.9 4.7C10 6.1 7.9 8.7 7.9 12V20.2L2.9 15.2V8.6C2.9 5.35 5.5 2.75 8.75 2.75Z';
    const bl = 'M15.3 9.35C18.45 9.35 21.1 11.9 21.1 15.1V20.15L15.55 14.72H9.5C9.9 11.65 12.35 9.35 15.3 9.35Z';
    add('grida', 'grida, design, code, canvas, editor, interface, leaves, tool',
      { line: al, body: al }, { line: bl, body: bl, tone: 2 }, { style: 'solid', solid: a }, { style: 'solid', solid: b, tone: 2 });
  }

  { /* Three stacked slanted cards. */
    const a = 'M2.3 13.41L2.35 6.14C2.36 4.82 3.28 3.69 4.55 3.44L11.57 2.05C13.26 1.72 14.83 3.04 14.82 4.78V4.9L7.99 6.34C6.72 6.6 5.8 7.72 5.79 9.04L5.74 16.1C3.8 16.4 2.3 15.1 2.3 13.41Z';
    const b = 'M5.74 16.31L5.79 9.04C5.8 7.72 6.72 6.6 7.99 6.34L15.02 4.95C16.7 4.62 18.27 5.94 18.26 7.69V7.9L11.43 9.25C10.16 9.5 9.24 10.63 9.23 11.94L9.18 19C7.3 19.38 5.73 18.06 5.74 16.31Z';
    const c = 'M9.18 19.22L9.23 11.94C9.24 10.63 10.16 9.5 11.43 9.25L18.46 7.85C20.14 7.52 21.71 8.84 21.7 10.59L21.65 17.86C21.64 19.18 20.72 20.31 19.45 20.56L12.43 21.95C10.74 22.28 9.17 20.96 9.18 19.22Z';
    const front = s => P([[10, 10.2], [20.95, 8.2], [20.9, 19.7], [9.95, 21.4]], s ? 0 : 1.8);
    add('layers-to', 'layers, stack, cards, components, design, blocks, slides, library',
      { line: 'M3.05 15V6.2C3.1 5.1 3.7 4.35 4.7 4.15L11.7 2.8C13 2.55 14 3.4 14.05 4.5M6.5 17.9V9.1C6.55 8.1 7.1 7.25 8.15 7.05L15.15 5.7C16.5 5.45 17.5 6.3 17.5 7.4' },
      { line: front, body: front, tone: 2 }, { style: 'solid', tones: ['duotone'], solid: a }, { style: 'solid', tones: ['duotone'], solid: b }, { style: 'solid', solid: c, tone: 2 },
      { style: 'solid', tones: ['normal'], width: 1.6, solid: 'M3.05 15V6.2C3.1 5.1 3.7 4.35 4.7 4.15L11.7 2.8C13 2.55 14 3.4 14.05 4.5M6.5 17.9V9.1C6.55 8.1 7.1 7.25 8.15 7.05L15.15 5.7C16.5 5.45 17.5 6.3 17.5 7.4' });
  }

  { /* The tile with the s-shaped motion curve. */
    const curve = 'M17.2 7.47C13 7.5 13 16.5 6.8 16.53';
    const mark = 'M17.2 6.48C13.76 6.48 12.48 8.94 11.46 10.91L10.79 12.18C9.7 14.27 8.89 15.54 6.8 15.54C6.25 15.54 5.81 15.98 5.81 16.53C5.81 17.08 6.25 17.52 6.8 17.52C10.24 17.52 11.52 15.06 12.54 13.09L13.21 11.82C14.3 9.73 15.11 8.46 17.2 8.46C17.75 8.46 18.19 8.02 18.19 7.47C18.19 6.92 17.75 6.48 17.2 6.48Z';
    const tile = s => box(2, 2, 22, 22, s ? 0 : 5.06), line = s => box(2.75, 2.75, 21.25, 21.25, s ? 0 : 4.3);
    add('lottiefiles', 'lottiefiles, lottie, animation, motion, files, curve, json, design',
      { line, body: line }, { fill: mark, style: 'line', tone: 2 },
      { style: 'solid', solid: (s, b) => tile(s) + mark }, { style: 'solid', tones: ['duotone'], solid: mark, tone: 2 });
  }

  { /* The tile with the looped l. */
    const loop = 'M12.35 6.33C10.18 5.92 9.4 13.51 10.68 15.88C11.95 18.22 14.31 18.22 15.39 15.52M12.35 6.33C14.53 6.74 12.17 13.41 8.7 16.87';
    const tile = s => box(2.07, 2.07, 21.93, 21.93, s ? 0 : 5.87), line = s => box(2.75, 2.75, 21.25, 21.25, s ? 0 : 5);
    const holes = 'M12.5 5.5C14.6 5.9 14.4 9.5 12.9 12.2C12.3 13.4 11.4 14.7 10.3 15.9C9.2 13 9.6 5.2 12.5 5.5ZM12.2 7.3C11 7.4 10.4 10.8 10.7 13.6C12.4 11.2 13.4 7.6 12.2 7.3Z';
    add('lottielab', 'lottielab, lottie, animation, motion, editor, loop, design, curve',
      { line, body: line }, { line: loop, tone: 2 },
      { style: 'solid', solid: (s, b) => tile(s) + holes + 'M10.9 16.6C12.5 19 15 18.5 16.2 15.8L14.6 15.2C13.8 17 12.4 17.4 11.5 16.1Z' }, { style: 'solid', tones: ['duotone'], solid: 'M10.68 15.88C11.95 18.22 14.31 18.22 15.39 15.52', width: 1.7, tone: 2 },
      { style: 'solid', tones: ['duotone'], solid: holes, tone: 2 });
  }
}
