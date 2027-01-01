/* New project marks, built from review/ref/geometry and the originals sheet. */
{
  const shape = (line, solid, more = {}) => [
    { line, body: line, ...more, style: 'line' },
    { solid, ...more, style: 'solid' }
  ];
  const tile = 'M6.65 2C4.2 2 2.25 4 2.25 6.5V17.5C2.25 20 4.2 22 6.65 22C12.7 21.8 18.2 18.7 21.45 13.5C22.1 12.5 21.9 11.4 21.3 10.5C18 5.4 12.4 2.2 6.65 2Z';
  const play = 'M8.2 5.6L18.6 11.2Q19.7 12 18.6 12.8L8.2 18.4Q6.9 19.1 6.9 17.7V6.3Q6.9 4.9 8.2 5.6Z';
  icon({ name: 'remotion', src: 'own', keys: 'remotion, video, play, triangle, media, framework, logo', parts: [
    { line: (s,b) => b ? 'M8.2 4.75L19.05 10.7Q20.9 12 19.05 13.3L8.2 19.25Q5.65 20.7 5.65 17.7V6.3Q5.65 3.3 8.2 4.75Z' : 'M8.2 4.75L19.05 10.7Q20.9 12 19.05 13.3L8.2 19.25Q5.65 20.7 5.65 17.7V6.3Q5.65 3.3 8.2 4.75Z', body: tile, solid: tile + play },
    { tone: 2, line: play, fill: play, solid: play }
  ] });
}
{
  const P = pts => 'M' + pts.map(p => p.join(' ')).join('L') + 'Z';
  const letters = 'M5.1 8.1H10.1V10.15H7.2V11.4H10V13.45H7.2V15.9H5.1Z M13.3 8.1H18.3V10.15H15.4V11.4H18.2V13.45H15.4V15.9H13.3Z';
  icon({ name: 'rowy', src: 'own', keys: 'rowy, letters, developer, platform, form, gradient, logo', parts: [
    { line: 'M5.1 8.1H10.1V10.15H7.2V11.4H10V13.45H7.2V15.9H5.1Z', fill: 'M5.1 8.1H10.1V10.15H7.2V11.4H10V13.45H7.2V15.9H5.1Z', solid: 'M5.1 8.1H10.1V10.15H7.2V11.4H10V13.45H7.2V15.9H5.1Z', tone: 2 },
    { line: 'M13.3 8.1H18.3V10.15H15.4V11.4H18.2V13.45H15.4V15.9H13.3Z', fill: 'M13.3 8.1H18.3V10.15H15.4V11.4H18.2V13.45H15.4V15.9H13.3Z', solid: 'M13.3 8.1H18.3V10.15H15.4V11.4H18.2V13.45H15.4V15.9H13.3Z', tone: 2 }
  ] });
}
{
  const gem = 'M12 2L18.8 2.2L22 6.1L21 16.8L12 22L3 16.8L2 6.1L5.2 2.2Z';
  const facets = 'M12 2L15.8 8.4L12 16.8L8.2 8.4Z M5.2 2.2L8.2 8.4L2 6.1Z M18.8 2.2L22 6.1L15.8 8.4Z M2 6.1L8.2 8.4L12 16.8L3 16.8Z M22 6.1L15.8 8.4L12 16.8L21 16.8Z M3 16.8L12 16.8L12 22Z M21 16.8L12 16.8L12 22Z';
  icon({ name: 'ruby', src: 'own', keys: 'ruby, gem, gemstone, crystal, facets, programming, logo', parts: [
    { line: 'M5.2 2.75L18.8 2.75L21.25 6.2L20.4 16.3L12 21.1L3.6 16.3L2.75 6.2Z', body: 'M5.2 2.75L18.8 2.75L21.25 6.2L20.4 16.3L12 21.1L3.6 16.3L2.75 6.2Z', solid: gem, tone: 1 },
    { tone: 2, style: 'solid', solid: facets, tones: ['duotone'] },
    { tone: 2, style: 'line', fill: facets }
  ] });
}
{
  const tile = 'M4.5 2H19.5Q22 2 22 4.5V19.5Q22 22 19.5 22H4.5Q2 22 2 19.5V4.5Q2 2 4.5 2Z';
  const glyph = 'M6.6 8.17L5.24 15.91H7.43L8.21 11.51H11.29L11.87 8.17Z M19.26 8.17L17.89 15.91H15.7L16.47 11.51H13.39L13.98 8.17Z';
  icon({ name: 'runframe', src: 'own', keys: 'runframe, frame, letters, developer, build, app, logo', parts: [
    { line: (s,b) => b ? 'M4.5 2H19.5Q22 2 22 4.5V19.5Q22 22 19.5 22H4.5Q2 22 2 19.5V4.5Q2 2 4.5 2Z' : 'M4.5 2H19.5Q22 2 22 4.5V19.5Q22 22 19.5 22H4.5Q2 22 2 19.5V4.5Q2 2 4.5 2Z', body: tile, solid: tile + glyph },
    { tone: 2, fill: glyph, solid: glyph }
  ] });
}
