{
  const tile = 'M6.11 2H17.89A4.11 4.11 0 0 1 22 6.11V17.89A4.11 4.11 0 0 1 17.89 22H6.11A4.11 4.11 0 0 1 2 17.89V6.11A4.11 4.11 0 0 1 6.11 2Z';
  const fxmark = 'M11.5 5.77C12.06 5.77 12.48 5.88 12.87 6.09L12.47 7.26C12.18 7.11 11.87 7.03 11.55 7.03C10.91 7.03 10.7 7.39 10.57 8.15L10.48 8.55H11.8L11.61 9.72H10.24L8.93 15.93C8.67 17.48 7.98 18.21 6.74 18.21C6.38 18.21 6.06 18.15 5.78 18.03V16.73C6.07 16.86 6.35 16.93 6.65 16.93C7.11 16.93 7.35 16.62 7.51 15.73L8.77 9.72H7.67L7.82 8.92L9.02 8.52L9.13 8.06C9.45 6.48 10.16 5.77 11.5 5.77Z M11.76 9L13.33 8.58L14.77 10.69L16.2 8.56H18.12L15.79 11.9L18.22 15.33H16.4L14.72 12.92L13.27 15.37H11.23L13.34 12.32Z';
  icon({
    name: 'fx', src: 'own', keys: 'fx, developer, tools, code, functions, platform, logo, logo, brand, company, icon, symbol',
    parts: [
      { line: tile, body: tile, solid: tile + fxmark },
      { tone: 2, fill: fxmark, tones: ['normal', 'duotone'] },
      { tone: 2, style: 'solid', tones: ['duotone'], solid: fxmark }
    ]
  });
}

{
  const upper = 'M3.5 13L13 3.5V7.4C13 10.49 10.49 13 7.4 13Z';
  const lower = 'M11 16.6C11 13.51 13.51 11 16.6 11H20.5L11 20.5Z';
  icon({
    name: 'glide', src: 'own', keys: 'glide, app, builder, no code, platform, diagonal, logo, logo, brand, company, icon, symbol',
    parts: [
      { line: upper, body: upper, solid: upper },
      { tone: 2, line: lower, body: lower, solid: lower }
    ]
  });
}

{
  const disc = 'M12 2C17.47 2 21.91 6.48 21.91 12S17.47 22 12 22S2.09 17.52 2.09 12S6.53 2 12 2Z';
  const face = 'M11.9 7.68A1.63 1.63 0 1 0 11.9 10.94A1.63 1.63 0 0 0 11.9 7.68Z M16.01 11.28L14.29 11.47C14.07 11.49 13.91 11.69 13.91 11.92C13.91 13.05 13.01 13.96 11.89 13.96C10.78 13.96 9.88 13.05 9.88 11.92C9.88 11.69 9.72 11.49 9.49 11.47L7.77 11.28C7.76 11.43 7.75 11.58 7.75 11.73C7.75 14.04 9.61 15.92 11.89 15.92C14.18 15.92 16.04 14.04 16.04 11.73C16.04 11.58 16.03 11.43 16.01 11.28Z';
  icon({
    name: 'goil', src: 'own', keys: 'goil, oil, energy, face, smile, circle, logo, logo, brand, company, icon, symbol',
    parts: [
      { line: disc, body: disc, solid: disc + face },
      { tone: 2, fill: face, tones: ['normal', 'duotone'] },
      { tone: 2, style: 'solid', tones: ['duotone'], solid: face }
    ]
  });
}

{
  const stem = 'M12 20.93C12.77 20.93 13.4 20.3 13.4 19.53V7.4H10.6V19.53C10.6 20.3 11.23 20.93 12 20.93Z';
  const rightLow = 'M17.58 11.83C16.07 10.32 13.81 10.01 12 10.91L17.99 16.9C18.24 17.15 18.66 17.05 18.77 16.72C19.3 15.05 18.9 13.15 17.58 11.83Z';
  const leftLow = 'M6.42 11.83C7.93 10.32 10.19 10.01 12 10.91L6.01 16.9C5.76 17.15 5.34 17.05 5.23 16.72C4.7 15.05 5.1 13.15 6.42 11.83Z';
  const rightMid = 'M17.13 7.18C14.75 7.18 12.72 8.74 12 10.91H21.47C21.86 10.91 22.12 10.5 21.94 10.15C21.04 8.38 19.23 7.18 17.13 7.18Z';
  const rightTop = 'M12.99 4.64C11.3 6.33 10.98 8.86 12 10.91L18.7 4.21C18.97 3.93 18.87 3.46 18.5 3.34C16.61 2.73 14.47 3.16 12.99 4.64Z';
  const leftTop = 'M11.01 4.64C12.7 6.33 13.02 8.86 12 10.91L5.3 4.21C5.03 3.93 5.13 3.46 5.5 3.34C7.39 2.73 9.53 3.16 11.01 4.64Z';
  const leftMid = 'M6.87 7.18C9.25 7.18 11.28 8.74 12 10.91H2.53C2.14 10.91 1.88 10.5 2.06 10.15C2.96 8.38 4.77 7.18 6.87 7.18Z';
  icon({
    name: 'google-palm', src: 'own', keys: 'google, palm, ai, flower, petals, artificial intelligence, logo, logo, brand, company, icon, symbol',
    parts: [
      { line: 'M12 8.15V19.53M10.6 8.15H13.4', body: stem, solid: stem },
      { tone: 2, line: 'M17.55 12.5L18 16.7L14.1 12.8', body: rightLow, solid: rightLow },
      { line: 'M6.45 12.5L6 16.7L9.9 12.8', body: leftLow, solid: leftLow },
      { tone: 2, line: 'M13 10.2H21', body: rightMid, solid: rightMid },
      { line: 'M12.1 9.8L18 4.2', body: rightTop, solid: rightTop },
      { tone: 2, line: 'M11.9 9.8L6 4.2', body: leftTop, solid: leftTop },
      { line: 'M11 10.2H3', body: leftMid, solid: leftMid }
    ]
  });
}

{
  const spiral = 'M18.9 3.4C16.8 2.3 14.8 2 13.15 2C7.2 2 2.42 6.35 2.42 11.93C2.42 17.52 6.55 22 11.89 22C17.64 22 21.58 18.67 21.58 13.67C21.58 9.42 18.57 6.53 14.26 6.53C10.47 6.53 7.58 8.94 7.58 12.03C7.58 14.84 9.78 16.85 12.9 16.85C14.8 16.85 16.25 15.92 16.25 14.03C16.25 12.34 15.3 11.49 14.4 11.49C13.3 11.49 12.61 12.2 12.61 13.1C12.61 13.98 13.22 14.54 14.07 14.54';
  const spiralFill = spiral + 'C14.07 15.23 13.52 15.75 12.82 15.75C11.3 15.75 10.1 14.23 10.1 12.42C10.1 10.18 11.85 8.68 14.05 8.68C17.2 8.68 19.07 10.78 19.07 13.55C19.07 16.92 16.08 19.37 12.09 19.37C7.18 19.37 4.35 16.08 4.35 11.93C4.35 7.28 8.15 4.02 13.98 4.02C15.42 4.02 16.52 4.28 18.21 4.99C19.02 5.33 19.59 4.81 19.59 4.38C19.59 3.95 19.3 3.66 18.9 3.4Z';
  icon({
    name: 'granola', src: 'own', keys: 'granola, notes, meeting, spiral, recording, assistant, logo, logo, brand, company, icon, symbol',
    parts: [
      { line: spiralFill, body: spiralFill, solid: spiralFill }
    ]
  });
}

{
  const tile = 'M2 2H22V22H2Z';
  const gmark = 'M14.74 6.88C15.57 7.6 16.15 8.67 16.15 10.13V13.81C16.16 15.1 15.83 16.05 15.02 16.85C14.1 17.7 13.25 18.02 12.05 18.02C10.9 18.02 9.86 17.65 9.06 16.93L10.26 15.73C10.87 16.26 11.54 16.49 12.35 16.43C13.04 16.29 13.59 15.98 14.04 15.43C14.46 14.76 14.5 14.22 14.49 13.43V8.3C13.75 7.69 12.58 7.36 11.65 7.52C10.4 7.73 9.46 8.78 9.46 10.18C9.46 11.57 10.24 12.38 11.24 12.59C11.83 12.7 12.58 12.66 13.34 12.65V14.24C11.68 14.31 10.4 14.3 9.08 13.16C8.26 12.33 7.75 11.21 7.72 10.05C7.75 8.77 8.24 7.75 9.02 7.02C10.43 5.54 12.95 5.43 14.74 6.88Z';
  icon({
    name: 'groq', src: 'own', keys: 'groq, ai, inference, chip, platform, g, logo, logo, brand, company, icon, symbol',
    parts: [
      { line: tile, body: tile, solid: tile + gmark },
      { tone: 2, fill: gmark, tones: ['normal', 'duotone'] },
      { tone: 2, style: 'solid', tones: ['duotone'], solid: gmark }
    ]
  });
}
