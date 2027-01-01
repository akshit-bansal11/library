/* Logos measured from review/ref/geometry and originals-07.png. */
{
  const petalA = 'M14.6 17.8C17.5 17.4 20.2 15.9 21.7 13.3C21 19.7 14 23.8 8.3 21.3C6.2 20.3 5.3 16.1 5.9 13.3C7.7 16.3 11.2 18.1 14.6 17.8Z';
  const petalB = 'M5.8 11.4C4.6 14.1 4.6 17.3 6 19.9C1 16.1 1 7.9 6 4.1C8 2.6 12.2 4.3 14 6C10.6 6.1 7.3 8.2 5.8 11.4Z';
  const petalC = 'M15.6 6.9C13.9 4.5 11.2 2.8 8.3 2.8C14 .2 21 4.4 21.7 10.6C22.1 13.2 18.4 16.1 16.1 16.7C17.8 13.6 17.6 9.8 15.6 6.9Z';
  icon({ name: 'convex', src: 'own', keys: 'convex, database, backend, functions, serverless, platform, logo, logo, brand, company, icon, symbol', parts: [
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
  icon({ name: 'crossplane', src: 'own', keys: 'crossplane, cloud, control plane, infrastructure, kubernetes, platform, logo, logo, brand, company, icon, symbol', parts: [
    { line: stick, body: stick, solid: stick, tone: 1 },
    { line: capsule, body: capsule, solid: capsule, tone: 1 },
    { line: stripe1, body: stripe1, solid: stripe1, tone: 2 },
    { line: stripe2, body: stripe2, solid: stripe2, tone: 2 },
    { line: stripe3, body: stripe3, solid: stripe3, tone: 2 }
  ]});
}
{
  const cOuter = 'M4.8 13.1C4.5 12.4 4.4 11.7 4.4 12C4.4 9.8 5.8 8.2 7.8 8.2C9.5 8.2 10.8 9.3 11.2 10.8L9.2 11.5C8.9 10.7 8.4 10.3 7.8 10.3C6.8 10.3 6.4 11 6.4 12C6.4 13 6.9 13.7 7.9 13.7C8.5 13.7 9 13.3 9.2 12.5L11.2 13.1C10.8 14.7 9.5 15.7 7.8 15.7C6.4 15.7 5.3 14.7 4.8 13.1Z';
  const word = 'M11.4 10.7H13.3V11.4C13.8 10.8 14.4 10.6 15 10.6C16.6 10.6 17.5 11.7 17.5 13.2C17.5 14.8 16.5 15.8 15 15.8C14.4 15.8 13.8 15.6 13.4 15.1V17.4H11.4ZM15.5 13.2C15.5 12.5 15.1 12.1 14.5 12.1C13.8 12.1 13.4 12.5 13.4 13.2C13.4 13.9 13.8 14.3 14.5 14.3C15.1 14.3 15.5 13.9 15.5 13.2Z M18 10.7H20V11.4C20.4 10.9 20.9 10.6 21.5 10.6C22 10.6 22.4 10.8 22.6 11.1L21.8 12.7C21.5 12.4 21.2 12.3 20.9 12.3C20.3 12.3 20 12.7 20 13.3V15.7H18Z';
  icon({ name: 'cypress', src: 'own', keys: 'cypress, testing, browser, end to end, javascript, automation, logo, logo, brand, company, icon, symbol', parts: [
    { line: cOuter, body: cOuter, solid: cOuter, tone: 2 },
    { line: word, body: word, solid: word }
  ]});
}
{
  const dLeft = 'M3.6 3.6L18.9 20.4H2V3.6Z';
  const dRight = 'M3.6 3.6H22V20.4H18.9Z';
  const d3 = 'M3.6 3.6L20.4 20.4';
  icon({ name: 'd3', src: 'own', keys: 'd3, data, visualization, charts, javascript, web, logo, logo, brand, company, icon, symbol', parts: [
    { line: dLeft, body: dLeft, solid: dLeft },
    { line: dRight, body: dRight, solid: dRight, tone: 2 },
    { line: d3, body: d3, solid: 'M3.2 3.2L4 2.4L20.8 19.6L20 20.4Z', tone: 2 }
  ]});
}
{
  const top = C(12, 8.34, 6.1) + C(12, 8.34, 5.9);
  const base = 'M9 15.9H15C16.7 15.9 18.1 17.3 18.1 19C18.1 20.7 16.7 22 15 22H9C7.3 22 5.9 20.7 5.9 19C5.9 17.3 7.3 15.9 9 15.9Z';
  const pupil = C(12, 8.34, 2.73);
  icon({ name: 'daisyui', src: 'own', keys: 'daisyui, daisy, user interface, theme, components, tailwind, logo, logo, brand, company, icon, symbol', parts: [
    { line: top, body: top, solid: top },
    { line: base, body: base, solid: base, tone: 2 },
    { line: pupil, body: pupil, solid: pupil, tone: 2 }
  ]});
}
{
  const f1 = 'M6.1 17.9L2.7 14.5C2.1 13.9 1.9 12.8 2.3 12L5.4 5.4Z';
  const f2 = 'M5.4 5.4L11.7 2.3C12.7 1.9 13.7 2.2 14.4 2.7L17.8 6.1L18.4 10.3L12 12Z';
  const f3 = 'M5.4 5.4L18.4 18.4H6.6L5.4 17.9Z';
  const f4 = 'M5.4 5.4L16 5.4C16.7 5.4 17.4 5.7 17.8 6.1L22 10.3V18.4H18.4Z';
  const foot = 'M10.2 22H18.4V18.4H12.3L6.6 18.4Z';
  icon({ name: 'dart', src: 'own', keys: 'dart, programming, language, google, flutter, development, logo, logo, brand, company, icon, symbol', parts: [
    { line: f1, body: f1, solid: f1, tone: 2 },
    { line: f2, body: f2, solid: f2 },
    { line: f3, body: f3, solid: f3, tone: 2 },
    { line: f4, body: f4, solid: f4 },
    { line: foot, body: foot, solid: foot, tone: 2 }
  ]});
}

