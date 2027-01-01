/* Logos measured from review/ref/geometry and originals-07.png. */
{
  const petalA = 'M14.6 17.8C17.5 17.4 20.2 15.9 21.7 13.3C21 19.7 14 23.8 8.3 21.3C6.2 20.3 5.3 16.1 5.9 13.3C7.7 16.3 11.2 18.1 14.6 17.8Z';
  const petalB = 'M5.8 11.4C4.6 14.1 4.6 17.3 6 19.9C1 16.1 1 7.9 6 4.1C8 2.6 12.2 4.3 14 6C10.6 6.1 7.3 8.2 5.8 11.4Z';
  const petalC = 'M15.6 6.9C13.9 4.5 11.2 2.8 8.3 2.8C14 .2 21 4.4 21.7 10.6C22.1 13.2 18.4 16.1 16.1 16.7C17.8 13.6 17.6 9.8 15.6 6.9Z';
  icon({ name: 'convex', src: 'own', keys: 'convex, database, backend, functions, serverless, platform, logo', parts: [
    { line: petalA, body: petalA, solid: petalA },
    { line: petalB, body: petalB, solid: petalB, tone: 2 },
    { line: petalC, body: petalC, solid: petalC, tone: 2 }
  ]});
}
{
  const stick = 'M11.3 10.3H13.4V21C13.4 22.3 11.3 22.3 11.3 21Z';
  const capsule = 'M12.4 4.7C10.2 4.7 8.3 6.5 8.3 8.7V15.9C8.3 17.2 9.3 18.2 10.6 18.2H14.1C15.4 18.2 16.5 17.2 16.5 15.9V8.7C16.5 6.5 14.6 4.7 12.4 4.7Z';
  const stripe1 = 'M12.2 6.3L14.8 8.8L9.1 14.5L6.5 12Z';
  const stripe2 = 'M14.8 8.8L17.3 11.3L11.6 17L9.1 14.5Z';
  const stripe3 = 'M17.3 11.3L19.8 13.8L14.1 19.5L11.6 17Z';
  
}
{
  const cOuter = 'M4.8 13.1C4.5 12.4 4.4 11.7 4.4 12C4.4 9.8 5.8 8.2 7.8 8.2C9.5 8.2 10.8 9.3 11.2 10.8L9.2 11.5C8.9 10.7 8.4 10.3 7.8 10.3C6.8 10.3 6.4 11 6.4 12C6.4 13 6.9 13.7 7.9 13.7C8.5 13.7 9 13.3 9.2 12.5L11.2 13.1C10.8 14.7 9.5 15.7 7.8 15.7C6.4 15.7 5.3 14.7 4.8 13.1Z';
  const word = 'M11.4 10.7H13.3V11.4C13.8 10.8 14.4 10.6 15 10.6C16.6 10.6 17.5 11.7 17.5 13.2C17.5 14.8 16.5 15.8 15 15.8C14.4 15.8 13.8 15.6 13.4 15.1V17.4H11.4ZM15.5 13.2C15.5 12.5 15.1 12.1 14.5 12.1C13.8 12.1 13.4 12.5 13.4 13.2C13.4 13.9 13.8 14.3 14.5 14.3C15.1 14.3 15.5 13.9 15.5 13.2Z M18 10.7H20V11.4C20.4 10.9 20.9 10.6 21.5 10.6C22 10.6 22.4 10.8 22.6 11.1L21.8 12.7C21.5 12.4 21.2 12.3 20.9 12.3C20.3 12.3 20 12.7 20 13.3V15.7H18Z';
  
}
{
  const dLeft = 'M3.6 3.6L18.9 20.4H2V3.6Z';
  const dRight = 'M3.6 3.6H22V20.4H18.9Z';
  const d3 = 'M3.6 3.6L20.4 20.4';
  
}
{
  const top = C(12, 8.34, 6.1) + C(12, 8.34, 5.9);
  const base = 'M9 15.9H15C16.7 15.9 18.1 17.3 18.1 19C18.1 20.7 16.7 22 15 22H9C7.3 22 5.9 20.7 5.9 19C5.9 17.3 7.3 15.9 9 15.9Z';
  const pupil = C(12, 8.34, 2.73);
  
}
{
  const f1 = 'M6.1 17.9L2.7 14.5C2.1 13.9 1.9 12.8 2.3 12L5.4 5.4Z';
  const f2 = 'M5.4 5.4L11.7 2.3C12.7 1.9 13.7 2.2 14.4 2.7L17.8 6.1L18.4 10.3L12 12Z';
  const f3 = 'M5.4 5.4L18.4 18.4H6.6L5.4 17.9Z';
  const f4 = 'M5.4 5.4L16 5.4C16.7 5.4 17.4 5.7 17.8 6.1L22 10.3V18.4H18.4Z';
  const foot = 'M10.2 22H18.4V18.4H12.3L6.6 18.4Z';
  icon({ name: 'dart', src: 'own', keys: 'dart, programming, language, google, flutter, development, logo', parts: [
    { style: 'line', line: 'M2.5 11.8L5.4 5.4L11.7 2.5Q13.5 2 14.4 2.9L21.5 10V18H18V21.5H10.2L2.8 14.2Q2.2 13 2.5 11.8ZM5.4 5.4L18 18', body: f3 },
    { style: 'solid', tones: ['normal'], solid: 'M2.3 12L5.4 5.4L11.7 2.3Q13.5 1.8 14.4 2.7L22 10.3V18.4H18.4V22H10.2L2.7 14.5Q2 13.5 2.3 12ZM5.1 5.7L5.7 5.1L18.7 18.1L18.1 18.7ZM6.4 18H17V18.8H7.2ZM6.8 5.4H16.4L17.2 6.2H7.6Z' },
    { solid: f1, tone: 2, style: 'solid', tones: ['duotone'] },
    { solid: f2, style: 'solid', tones: ['duotone'] },
    { solid: f3, tone: 2, style: 'solid', tones: ['duotone'] },
    { solid: f4, style: 'solid', tones: ['duotone'] },
    { solid: foot, tone: 2, style: 'solid', tones: ['duotone'] }
  ]});
}


{
  const a = 'M7 11.4V7.5A5 5 0 0 1 15 3.4Z', b = 'M7 13.4L16.3 4.1Q17 5.6 17 7.5V9L9.4 16.6Q7 15.6 7 13.4Z', c = 'M17 11V12A5 5 0 0 1 12 17H11Z';
  const stick = 'M10.7 18.4H13.3V20.7A1.3 1.3 0 0 1 10.7 20.7Z';
  icon({ name: 'crossplane', src: 'own', keys: 'crossplane, cloud, control plane, infrastructure, kubernetes, platform, logo', parts: [
    { line: a, body: a, solid: a, tone: 2 },
    { line: b, body: b, solid: b },
    { line: c, body: c, solid: c, tone: 2 },
    { style: 'line', line: 'M12 19V21.5' },
    { style: 'solid', solid: stick }
  ] });
}

{
  icon({ name: 'cypress', src: 'own', keys: 'cypress, testing, browser, end to end, javascript, automation, logo', parts: [
    { line: 'M10 8.6A4.8 4.8 0 1 0 10 15.4', body: 'M10 8.6A4.8 4.8 0 1 0 10 15.4', solid: 'M10 8.6A4.8 4.8 0 1 0 10 15.4', width: 3.2 },
    { tone: 2, line: 'M13 8L16.8 16M20.5 8L15 19.5', body: 'M13 8L16.8 16M20.5 8L15 19.5', solid: 'M13 8L16.8 16M20.5 8L15 19.5', width: 3.2 }
  ] });
}

{
  const d = 'M2 4H5C10 4 12.5 7.5 12.5 12S10 20 5 20H2V16H5C7.5 16 8.5 14.5 8.5 12S7.5 8 5 8H2Z';
  const three = 'M13 4H18Q22 4 22 8Q22 10.5 20.5 12Q22 13.5 22 16Q22 20 18 20H13Q15 18.5 16 16.5H17.5Q18.5 16.5 18.5 15.3Q18.5 14 17 14H15V10H17Q18.5 10 18.5 9Q18.5 7.5 17 7.5H16Q15 5.5 13 4Z';
  
}

{
  const base = 'M9 16.5H15A2.75 2.75 0 0 1 15 22H9A2.75 2.75 0 0 1 9 16.5Z';
  icon({ name: 'daisyui', src: 'own', keys: 'daisyui, daisy, user interface, theme, components, tailwind, logo', parts: [
    { line: C(12,8.4,5.6), body: C(12,8.4,5.6), solid: C(12,8.4,6.4) + C(12,8.4,4.4) },
    { tone: 2, line: C(12,8.4,2), fill: C(12,8.4,2), solid: C(12,8.4,2.8) },
    { tone: 2, line: base, body: base, solid: base }
  ] });
}

{
  const d = 'M2 2.5H3.62A9.5 9.5 0 0 1 3.62 21.5H2V17.32H3.62A5.32 5.32 0 0 0 3.62 6.68H2Z';
  const three = 'M9.57 2.5H16.25A5.79 5.79 0 0 1 20.7 12A5.79 5.79 0 0 1 16.25 21.5H9.57A11.2 11.2 0 0 0 13.48 17.33H16.25A1.62 1.62 0 0 0 16.25 14.1H14.63A11.2 11.2 0 0 0 14.63 9.93H16.25A1.62 1.62 0 0 0 16.25 6.7H13.48A11.2 11.2 0 0 0 9.57 2.53Z';
  icon({ name: 'd3', src: 'own', keys: 'd3, data, visualization, charts, javascript, web, logo', parts: [
    { line: d, body: d, solid: d },
    { tone: 2, line: three, body: three, solid: three }
  ] });
}
