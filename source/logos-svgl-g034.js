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
{
  const body = 'M7.2 17.2C4.7 17.9 2.2 15.9 2.2 12.4C2.2 9 4.2 6.5 7.6 6.6C9 6.6 10.5 7.2 11.5 8.4C12.4 6.8 13.7 6 15.1 6.1C16 4.5 18 3.8 18.9 4.2C18.7 5.3 18 6.1 17.4 6.6C20 6.4 20.2 7.6 18.9 8.4C20.7 8.7 21.7 10.3 21.8 12.1C21.9 14.5 20.1 16.2 17.8 16.1C17.7 18.4 15.6 20.2 12.7 20.6C10.7 20.8 8.8 19.8 7.2 17.2Z';
  const eye = 'M5.1 9.1C6 8.5 7.1 8.8 7.4 9.7C7.7 10.6 7 11.5 6.1 11.5C5 11.5 4.5 9.9 5.1 9.1Z M8.4 13.4L9.4 12.7L10 14.8L8.8 15.4Z M15.3 10.2C15.4 9.3 16.1 8.7 16.9 9C17.8 9.3 17.7 10.6 16.8 10.9C16 11.2 15.3 10.8 15.3 10.2Z M18 12.5C18.7 12 19.6 12.7 19.4 13.4C19.1 14.2 18.2 14.1 18 13.5Z';
  const bolt = 'M15.3 4.9L20.3 3.6L18 6.4L20.1 6.5L16.2 9.1L17.1 6.8L14.4 6.9Z';
  icon({ name: 'rsbuild', src: 'own', keys: 'rsbuild, mascot, animal, crab, builder, bolt, logo', parts: [
    { line: body, body, solid: body + eye, tone: 1 },
    { tone: 2, line: eye, fill: eye, solid: eye, tones: ['duotone'] },
    { tone: 2, line: eye, fill: eye, tones: ['normal'] },
    { tone: 2, line: bolt, fill: bolt, solid: bolt },
    { line: 'M8.1 16.2L6 18.2M9.8 17.1L8.4 19.4M15.2 16.8L16.7 19M17 15.9L19 17.5', fill: 'M8.1 16.2L6 18.2L7.1 18.9L9 17ZM9.8 17.1L8.4 19.4L9.5 19.7L11 17.5ZM15.2 16.8L16.7 19L17.6 18.3L16.1 16.2ZM17 15.9L19 17.5L19.6 16.5L17.8 15Z', solid: 'M8.1 16.2L6 18.2L7.1 18.9L9 17ZM9.8 17.1L8.4 19.4L9.5 19.7L11 17.5ZM15.2 16.8L16.7 19L17.6 18.3L16.1 16.2ZM17 15.9L19 17.5L19.6 16.5L17.8 15Z', tone: 2 }
  ] });
}
{
  const body = 'M7.2 17.2C4.7 17.9 2.2 15.9 2.2 12.4C2.2 9 4.2 6.5 7.6 6.6C9 6.6 10.5 7.2 11.5 8.4C12.4 6.8 13.7 6 15.1 6.1C16 4.5 18 3.8 18.9 4.2C18.7 5.3 18 6.1 17.4 6.6C20 6.4 20.2 7.6 18.9 8.4C20.7 8.7 21.7 10.3 21.8 12.1C21.9 14.5 20.1 16.2 17.8 16.1C17.7 18.4 15.6 20.2 12.7 20.6C10.7 20.8 8.8 19.8 7.2 17.2Z';
  const eyes = 'M4.7 9.4C5.7 8.3 7 8.7 7.4 9.8C7.7 10.7 7 11.5 6 11.5C4.9 11.5 4.3 10.3 4.7 9.4Z M8 12.9C8.7 11.8 9.9 12 10.2 12.9C10.4 13.7 9.5 14.3 8.7 14.1C8 14 7.7 13.4 8 12.9Z M15 9.9C15.3 8.9 16.5 8.7 17 9.5C17.5 10.4 16.8 11.2 15.9 11.1C15.2 11.1 14.8 10.5 15 9.9Z M18 12.1C18.6 11.6 19.5 12.1 19.4 12.8C19.3 13.5 18.5 13.7 18.1 13.2Z';
  const bolt = 'M15.3 4.9L20.3 3.6L18 6.4L20.1 6.5L16.2 9.1L17.1 6.8L14.4 6.9Z';
  icon({ name: 'rspack', src: 'own', keys: 'rspack, mascot, animal, crab, pack, bolt, logo', parts: [
    { line: body, body, solid: body + eyes, tone: 1 },
    { tone: 2, line: eyes, fill: eyes, solid: eyes, tones: ['duotone'] },
    { tone: 2, line: eyes, fill: eyes, tones: ['normal'] },
    { tone: 2, line: bolt, fill: bolt, solid: bolt },
    { line: 'M8.1 16.2L6 18.2M9.8 17.1L8.4 19.4M15.2 16.8L16.7 19M17 15.9L19 17.5', fill: 'M8.1 16.2L6 18.2L7.1 18.9L9 17ZM9.8 17.1L8.4 19.4L9.5 19.7L11 17.5ZM15.2 16.8L16.7 19L17.6 18.3L16.1 16.2ZM17 15.9L19 17.5L19.6 16.5L17.8 15Z', solid: 'M8.1 16.2L6 18.2L7.1 18.9L9 17ZM9.8 17.1L8.4 19.4L9.5 19.7L11 17.5ZM15.2 16.8L16.7 19L17.6 18.3L16.1 16.2ZM17 15.9L19 17.5L19.6 16.5L17.8 15Z', tone: 2 }
  ] });
}
