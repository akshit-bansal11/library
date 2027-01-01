/* Redrawn from the measured geometry in review/ref/geometry. */
{
  const bladeA = 'M16.61 4.42C16.35 3.52 15.53 2.91 14.59 2.91L13.98 2.91C12.96 2.91 12.09 3.63 11.91 4.63L10.86 10.37L11.12 9.47C11.38 8.58 12.2 7.96 13.14 7.96H16.71L18.2 8.54L19.65 7.96H19.23C18.29 7.96 17.47 7.34 17.21 6.45Z';
  const bladeB = 'M7.6 19.57C7.87 20.47 8.69 21.09 9.63 21.09H10.93C12.07 21.09 13.01 20.18 13.04 19.04L13.18 13.51L12.88 14.53C12.62 15.42 11.8 16.04 10.86 16.04H7.26L5.98 15.34L4.59 16.04H5C5.94 16.04 6.76 16.66 7.02 17.56Z';
  const bladeC = 'M14.5 2.91H7.21C5.13 2.91 3.88 5.66 3.04 8.41C2.06 11.68 .76 16.04 4.5 16.04H7.65C8.59 16.04 9.42 15.42 9.67 14.51C10.42 11.91 11.17 9.31 11.93 6.71C12.32 5.42 12.64 4.31 13.13 3.62C13.4 3.23 13.86 2.91 14.5 2.91Z';
  const bladeD = 'M9.5 21.09H16.79C18.87 21.09 20.12 18.34 20.96 15.58C21.94 12.32 23.24 7.96 19.5 7.96H16.35C15.41 7.96 14.58 8.58 14.33 9.49C13.58 12.09 12.83 14.69 12.07 17.29C11.68 18.58 11.36 19.69 10.87 20.38C10.6 20.77 10.14 21.09 9.5 21.09Z';
  icon({ name: 'microsoft-copilot', src: 'own', keys: 'microsoft, copilot, ribbon, loop, ai, assistant, brand', parts: [
    { line: bladeA, body: bladeA, solid: bladeA },
    { line: bladeB, body: bladeB, solid: bladeB, tone: 2 },
    { line: bladeC, body: bladeC, solid: bladeC },
    { line: bladeD, body: bladeD, solid: bladeD, tone: 2 }
  ] });
}

{
  const lower = 'M18.56 18.24V11.69H10.75V12C6.61 12 3.25 15.36 3.25 19.5V20.75C3.25 21.44 3.81 22 4.5 22H10.75C13.91 22 16.73 20.53 18.56 18.24Z';
  const upper = 'M10.75 2H4.5C3.81 2 3.25 2.56 3.25 3.25V4.5C3.25 8.64 6.61 12 10.75 12H13.56C16.32 12 18.56 14.24 18.56 17C18.56 17.53 18.48 18.05 18.32 18.53C19.84 16.78 20.75 14.5 20.75 12C20.75 6.48 16.27 2 10.75 2Z';
  
}

{
  const bars = [
    'M5.68 16.35H13.08C14.04 16.35 14.83 17.14 14.83 18.1C14.83 19.06 14.04 19.84 13.08 19.84H5.68Z',
    'M12.21 6.78H20.05C21.01 6.78 21.79 7.56 21.79 8.52C21.79 9.48 21.01 10.26 20.05 10.26H12.21ZM9.17 11.57H16.57C17.53 11.57 18.31 12.35 18.31 13.31C18.31 14.27 17.53 15.05 16.57 15.05H9.17Z'
  ];
  const pencil = 'M2.83 21.8Q2.54 21.8 2.41 21.51L2.88 19.99L2.76 19.9Q2.69 19.85 2.72 19.79L3.7 16.53L13.08 3.68L14.11 2.27Q14.16 2.23 14.24 2.23C14.53 2.25 16.7 3.49 17.45 4.53Q17.52 4.64 17.51 4.65L16.48 6.08L7.13 18.95L4.34 20.95L4.24 20.94L4.12 20.87L2.83 21.83Z';
  const nib = 'M2.51 19.73L3.14 21.01L10.73 12.34L16.37 5.22L13.3 3.3L12.92 3.52L3.51 16.42Z';
  const point = 'M3.2 20.67L4.12 21.12Q4.3 21.22 4.45 21.11L7.28 19.1L16.65 6.2L14.99 4.35Z';
  icon({ name: 'microsoft-editor', src: 'own', keys: 'microsoft, editor, pencil, writing, text, proofread, brand', parts: [
    { line: bars[0], body: bars[0], solid: bars[0] },
    { line: bars[1], body: bars[1], solid: bars[1], tone: 2 },
    { line: pencil, body: pencil, solid: pencil },
    { line: nib, body: nib, solid: nib, tone: 2 },
    { line: point, body: point, solid: point, tone: 2 }
  ] });
}

{
  const tile = (s) => `M5 ${s ? 2 : 2.5}H19A${s ? 3 : 2.5} ${s ? 3 : 2.5} 0 0 1 22 ${s ? 5 : 4.5}V19A${s ? 3 : 2.5} ${s ? 3 : 2.5} 0 0 1 19 22H5A${s ? 3 : 2.5} ${s ? 3 : 2.5} 0 0 1 2 ${s ? 19 : 19.5}V5A${s ? 3 : 2.5} ${s ? 3 : 2.5} 0 0 1 5 ${s ? 2 : 2.5}Z`;
  const wheel = 'M12 5.15A6.85 6.85 0 1 0 12 18.85A6.85 6.85 0 1 0 12 5.15Z';
  const spokes = Array.from({ length: 12 }, (_, i) => {
    const a = i * Math.PI / 6, ux = Math.cos(a), uy = Math.sin(a), px = -uy * .22, py = ux * .22;
    const x1 = 12 + ux * .45, y1 = 12 + uy * .45, x2 = 12 + ux * 6.8, y2 = 12 + uy * 6.8;
    const d = `M${x1 + px} ${y1 + py}L${x2 + px} ${y2 + py}L${x2 - px} ${y2 - py}L${x1 - px} ${y1 - py}Z`;
    const line = `M${x1} ${y1}L${x2} ${y2}`;
    return { line, d };
  });
  icon({ name: 'midday', src: 'own', keys: 'midday, wheel, sun, spokes, tile, time, brand', parts: [
    { line: (s) => tile(s), body: (s) => tile(s), solid: (s) => tile(s) + wheel },
    { line: wheel, body: wheel },
    ...spokes.map(({ line, d }, i) => ({ line: i % 2 ? '' : line, body: line, solid: d, tone: i % 3 === 0 ? 2 : 1 }))
  ] });
}

{
  const rect = (x, y, X, Y) => `M${x} ${y}H${X}V${Y}H${x}Z`;
  const squares = [
    [16.55,2.91,20.18,6.55],[18.36,2.91,22,6.55],
    [2,2.91,5.64,6.55],[2,6.55,5.64,10.18],[2,10.18,5.64,13.82],[2,13.82,5.64,17.45],[2,17.45,5.64,21.09],
    [3.82,2.91,7.45,6.55],[18.36,6.55,22,10.18],[3.82,6.55,7.45,10.18],[12.91,6.55,16.55,10.18],
    [14.73,6.55,18.36,10.18],[7.45,6.55,11.09,10.18],[11.09,10.18,14.73,13.82],[14.73,10.18,18.36,13.82],[7.45,10.18,11.09,13.82],
    [9.27,13.82,12.91,17.45],[11.09,13.82,14.73,17.45],[18.36,10.18,22,13.82],[3.82,10.18,7.45,13.82],
    [16.55,13.82,20.18,17.45],[18.36,13.82,22,17.45],[16.55,17.45,20.18,21.09],[3.82,13.82,7.45,17.45],
    [18.36,17.45,22,21.09],[3.82,17.45,7.45,21.09]
  ];
  
}

{
  const wave = 'M7.17 16.08V13.8C7.17 12.2 5.04 11.64 4.24 13.03L3.46 14.39C3.24 14.77 2.74 14.9 2.36 14.67C2 14.45 1.9 13.96 2.11 13.59L5.81 7.15C6.61 5.76 8.74 6.32 8.74 7.92V10.21C8.74 11.81 10.87 12.37 11.67 10.98L13.88 7.14C14.68 5.75 16.81 6.32 16.81 7.92V10.22C16.81 11.82 18.94 12.38 19.74 10.99L20.54 9.61C20.76 9.23 21.26 9.1 21.64 9.33C22 9.55 22.1 10.04 21.89 10.41L18.17 16.86C17.38 18.25 15.24 17.68 15.24 16.08V13.79C15.24 12.19 13.11 11.63 12.31 13.01L10.1 16.85C9.3 18.24 7.17 17.68 7.17 16.08Z';
  icon({ name: 'mocha', src: 'own', keys: 'mocha, wave, m, ribbon, ai, creative, brand', parts: [
    { line: wave, body: wave, solid: wave }
  ] });
}

{
  const lower = 'M18.56 18.24V12H10.75C6.61 12 3.25 15.36 3.25 19.5V20.75C3.25 21.44 3.81 22 4.5 22H10.75C13.91 22 16.73 20.53 18.56 18.24Z';
  const upper = 'M10.75 2H4.5C3.81 2 3.25 2.56 3.25 3.25V4.5C3.25 7.6 6.61 10.4 10.75 10.4H20.6C19.9 5.65 15.8 2 10.75 2Z';
  icon({ name: 'microsoft-designer', src: 'own', keys: 'microsoft, designer, loop, gradient, creative, ai, brand', parts: [
    { line: lower, body: lower, solid: lower },
    { tone: 2, line: upper, body: upper, solid: upper }
  ] });
}

{
  const m = 'M2 2.91H7.45V6.55H11.09V10.18H12.91V6.55H16.55V2.91H22V21.09H16.55V13.82H14.73V17.45H9.27V13.82H7.45V21.09H2Z';
  icon({ name: 'mistral-ai', src: 'own', keys: 'mistral, ai, pixel, letter, m, blocks, brand', parts: [
    { line: m, body: m },
    { style: 'solid', tones: ['normal'], solid: m + 'M2 10.18H22V10.95H2ZM2 13.05H22V13.82H2Z' },
    { style: 'solid', tones: ['duotone'], solid: m },
    { tone: 2, style: 'solid', tones: ['duotone'], solid: 'M2 10.18H22V13.82H2Z' }
  ] });
}
