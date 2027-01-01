/* Redrawn from the measured geometry in review/ref/geometry. */
{
  const lower = 'M18.56 18.24V11.69H10.75V12C6.61 12 3.25 15.36 3.25 19.5V20.75C3.25 21.44 3.81 22 4.5 22H10.75C13.91 22 16.73 20.53 18.56 18.24Z';
  const upper = 'M10.75 2H4.5C3.81 2 3.25 2.56 3.25 3.25V4.5C3.25 8.64 6.61 12 10.75 12H13.56C16.32 12 18.56 14.24 18.56 17C18.56 17.53 18.48 18.05 18.32 18.53C19.84 16.78 20.75 14.5 20.75 12C20.75 6.48 16.27 2 10.75 2Z';
  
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
