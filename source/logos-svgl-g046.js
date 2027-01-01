{
  const add = (name, keys, ...parts) => icon({ name, src: 'own', keys, parts: parts.flat() });

  { /* The disc cut into slices with its lettered tile. */
    const tile = s => box(2, 11.8, 12.4, 22, s ? 0 : 1.5);
    const p = 'M5.2 14.2H7.8C9.4 14.2 10.4 15.2 10.4 16.6C10.4 18 9.4 19 7.8 19H6.9V20.4H5.2ZM6.9 15.6V17.6H7.7C8.3 17.6 8.7 17.2 8.7 16.6C8.7 16 8.3 15.6 7.7 15.6Z';
    const arc = 'M2.75 10.3C3.5 6 7.5 3.1 12.3 3.1C17.25 3.1 21.25 7.1 21.25 12C21.25 16.9 17.5 20.7 14 20.9';
    add('microsoft-powerpoint', 'powerpoint, microsoft, slides, presentation, office, deck, ppt, pie',
      { line: arc, body: arc }, { line: 'M12.3 3.1V9.5C12.3 10.8 13.2 12 14.5 12H21.2', tone: 2 },
      { line: s => box(2.75, 12.55, 11.65, 21.25, s ? 0 : 1), body: tile }, { fill: p, style: 'line', tone: 2 },
      { style: 'solid', solid: 'M2.65 10.8C3.2 6 7.3 2.32 12.32 2.32V10.27C12.32 10.6 12.4 10.8 12.4 10.8Z' },
      { style: 'solid', solid: 'M13.1 2.35C18.1 2.75 22 6.9 22 12H14.06C13.5 12 13.1 11.5 13.1 10.9ZM22 12.8C21.6 17.6 18 21.2 13.2 21.65V12.8Z', tone: 2 },
      { style: 'solid', solid: (s, b) => tile(s) + p });
  }

  { /* The two interlocking corner frames. */
    const a = 'M22 14.31H14.31V5.08H5.08V2H22Z';
    const b = 'M5.08 5.08V14.31H14.31V22H2V5.08Z';
    add('paper', 'paper, design, tool, canvas, frames, interface, layout, shapes',
      { line: s => P([[5.8, 2.75], [21.25, 2.75], [21.25, 13.55], [15.05, 13.55], [15.05, 4.35], [5.8, 4.35]], 0), body: a },
      { line: s => P([[2.75, 5.8], [4.35, 5.8], [4.35, 15.05], [13.55, 15.05], [13.55, 21.25], [2.75, 21.25]], 0), body: b, tone: 2 },
      { style: 'solid', solid: a }, { style: 'solid', solid: b, tone: 2 });
  }

  { /* The crowned box with its three horns. */
    const out = 'M8.38 2L10.47 4.95L11.99 2.81L13.52 4.96L15.62 2L17.73 4.96V6.63L19.57 7.5V18.42L12 22L4.43 18.42V7.5L6.28 6.64V4.96Z';
    const slots = 'M5.3 8.88L11.56 11.83V20.83L5.3 17.87ZM18.7 8.88V17.87L12.44 20.83V11.83ZM6.97 5.44H8.09V9.23L6.97 8.7ZM15.92 5.44H17.03V8.7L15.92 9.23Z';
    const line = s => P([[8.4, 3.4], [10.45, 6.2], [12, 4.1], [13.55, 6.2], [15.6, 3.4], [16.95, 5.3], [16.95, 7.1], [18.8, 8], [18.8, 17.95], [12, 21.15], [5.2, 17.95], [5.2, 8], [7.05, 7.1], [7.05, 5.3]], s ? 0 : .3);
    add('penpot', 'penpot, design, prototype, open, source, interface, vector, collaboration',
      { line, body: line }, { line: 'M5.2 8L12 11.2L18.8 8M12 11.2V21.15', tone: 2 },
      { style: 'solid', solid: out + slots }, { style: 'solid', tones: ['duotone'], solid: slots, tone: 2 });
  }

  { /* The tile with the spiral p cut out. */
    const swirl = 'M7.31 21.25L7.29 13.32C7.29 10.06 9.88 7.41 13.09 7.41C15.01 7.41 16.57 9 16.57 10.96C16.57 12.92 15.01 14.5 13.09 14.5C12.45 14.5 11.93 13.97 11.93 13.32C11.93 12.67 12.45 12.14 13.09 12.14C13.73 12.14 14.25 11.61 14.25 10.96C14.25 10.31 13.73 9.78 13.09 9.78C11.16 9.78 9.6 11.35 9.6 13.32L9.65 21.25Z';
    const tile = s => box(2, 2, 22, 22, s ? 0 : 3.25), line = s => box(2.75, 2.75, 21.25, 21.25, s ? 0 : 2.5);
    add('photopea', 'photopea, photo, editor, image, online, design, raster, retouch',
      { line, body: line }, { fill: swirl, style: 'line', tone: 2 },
      { style: 'solid', solid: (s, b) => tile(s) + swirl }, { style: 'solid', tones: ['duotone'], solid: swirl, tone: 2 });
  }

  { /* The three nested p strokes: bowl, inner hook and foot. */
    const bowl = 'M5.86 3.95C5.86 2.72 6.97 1.79 8.2 2.04L15.2 3.4C19.02 4.23 21.08 7.19 20.84 10.45C20.65 13.13 18.49 15.57 15.78 15.66V13.63C15.78 11.78 14.46 10.18 12.64 9.81L5.86 8.48Z';
    const hook = 'M4.47 11.56C4.47 10.64 5.27 9.96 6.17 10.15L12.3 11.35C13.41 11.56 14.21 12.52 14.15 13.66V17.79C14.15 18.71 13.35 19.39 12.45 19.21L10.91 18.9V18.28C10.91 16.86 9.89 15.63 8.51 15.35L4.47 14.58Z';
    const foot = 'M4.25 16.09L8.26 16.86C8.94 17.02 9.43 17.6 9.4 18.28V21.06C9.4 21.64 8.88 22.1 8.29 21.98L4.29 21.21C3.61 21.09 3.11 20.47 3.14 19.79V17.02C3.14 16.43 3.67 15.97 4.25 16.09Z';
    const a = 'M6.6 3.95C6.6 3.2 7.3 2.65 8.05 2.8L15.05 4.15C18.35 4.9 20.3 7.4 20.1 10.4C19.95 12.5 18.6 14.2 16.5 14.75V13.6C16.5 11.4 14.95 9.55 12.8 9.1L6.6 7.85Z';
    const b = 'M5.2 11.55C5.2 11.1 5.6 10.8 6.05 10.9L12.15 12.1C12.9 12.25 13.45 12.9 13.4 13.65V17.8C13.4 18.25 13 18.55 12.55 18.45L11.65 18.3C11.55 16.5 10.35 15 8.65 14.6L5.2 13.95Z';
    add('pitch', 'pitch, presentations, slides, deck, collaborative, startup, design, meeting',
      { line: a, body: a }, { line: b, body: b, tone: 2 },
      { line: s => box(3.9, 16.95, 8.65, 21.15, s ? 0 : .7), body: foot },
      { style: 'solid', solid: bowl }, { style: 'solid', solid: hook, tone: 2 }, { style: 'solid', solid: foot });
  }

  { /* The cut gem. */
    const out = s => P([[6.4, 3.55], [12, 2.9], [17.6, 3.55], [21.95, 9.45], [12, 21.1], [2.05, 9.45]], s ? 0 : .25);
    const line = s => P([[6.75, 4.2], [12, 3.65], [17.25, 4.2], [21.05, 9.4], [12, 19.95], [2.95, 9.4]], s ? 0 : .25);
    const facets = 'M6.4 10L12 4.9L17.6 10ZM7 11.1H17L12 18.6Z';
    add('sketch', 'sketch, design, vector, mac, diamond, gem, interface, ui',
      { line, body: line }, { line: 'M3 9.4H21M7.4 9.4L12 3.7L16.6 9.4L12 19.9Z', tone: 2 },
      { style: 'solid', solid: (s, b) => out(s) + facets }, { style: 'solid', tones: ['duotone'], solid: facets, tone: 2 });
  }
}
