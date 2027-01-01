/* Six project marks redrawn on the library's 24 unit grid. */
{
  const sqlGrey = 'M3.2 16.1C5.4 13.8 8.9 12.2 12.8 11.3C16.1 10.5 18.8 10.2 20.6 10.1C19.7 8.9 17.8 7.6 15.7 7C13.4 6.3 10.2 6 8.4 5.6';
  const sqlRed = 'M3.2 16.1C5.4 13.8 8.9 12.2 12.8 11.3C16.1 10.5 18.8 10.2 20.6 10.1C19.7 11 18.6 12 17.1 13C14.2 15 10.2 17 6.3 18.3';
  const sqlBars = [
    'M6.2 15.1L9.2 17.2L10.6 19.3', 'M8.8 13.8L12 15.7L13.2 18.7',
    'M12 12.9L14.5 14.2L16 17.1', 'M15.5 12L17 12.8L18.5 15.5',
    'M6.3 18.3L9.6 16.8L12.8 15.6L17.1 13', 'M5.1 15.1L8.7 16.2L11.7 17.8'
  ];
  icon({
    name: 'microsoft-sql-server', src: 'own', keys: 'database, sql, server, microsoft, web, network, code, logo',
    parts: [
      { line: sqlGrey, solid: sqlGrey, width: 1.3, tone: 1 },
      { line: sqlRed, solid: sqlRed, width: 1.3, tone: 2 },
      ...sqlBars.map(d => ({ line: d, body: d, solid: d, width: .9, tone: 1 }))
    ]
  });
}
{
  const left = 'M12.09 12.03C10.75 13.32 8.94 14.04 7.04 14.04C5.15 14.04 3.34 13.32 2 12.03L7.04 7.1Z';
  const right = 'M22 12.03C20.66 13.32 18.85 14.05 16.96 14.05C15.06 14.05 13.25 13.32 11.91 12.03L16.96 7.1Z';
  const top = 'M7.04 7.1C7.96 5.79 9.84 4.9 11.99 4.9C14.15 4.9 16.02 5.79 16.94 7.1C16.02 8.4 14.15 9.29 11.99 9.29C9.84 9.29 7.96 8.4 7.04 7.1Z';
  const upper = 'M7.08 16.88C8 15.56 9.87 14.66 12.03 14.66C14.19 14.66 16.06 15.56 16.98 16.88C16.06 18.2 14.19 19.1 12.03 19.1C9.87 19.1 8 18.2 7.08 16.88Z';
  const petal = d => ({ line: d, body: d, solid: d, tone: 1 });
  icon({ name: 'million', src: 'own', keys: 'million, framework, petal, abstract, purple, code, frontend, logo', parts: [petal(top), petal(left), petal(right), { ...petal(upper), tone: 2 }] });
}
{
  const c1 = C(8.35, 13.13, 6.345), c2 = C(11.9, 12.01, 6.35), c3 = C(15.65, 10.87, 6.345);
  const crescent2 = 'M8.35 6.78A6.35 6.35 0 1 0 14.69 13.13A9.1 9.1 0 0 1 8.35 6.78Z';
  const crescent3 = 'M11.9 5.66A6.35 6.35 0 1 0 18.25 12.01A9.1 9.1 0 0 1 11.9 5.66Z';
  icon({ name: 'moon-js', src: 'own', keys: 'moon, javascript, circles, eclipse, purple, runtime, code, logo', parts: [
    { line: c1, body: c1, solid: c1, tone: 1 },
    { line: c2, body: c2, solid: crescent2, tone: 2 },
    { line: c3, body: c3, solid: crescent3, tone: 1 }
  ] });
}
{
  const neon = 'M2.09 2H21.91V22L14.18 15.3V22H2.09Z M4.52 4.43V19.57H11.75V9.97L19.48 16.81V4.43Z';
  const neonLine = 'M2.84 2.75H21.16V20.3L14.18 14.25V21.25H2.84Z M5.27 5.18V18.82H11V8.3L18.73 15.14V5.18Z';
  icon({ name: 'neon', src: 'own', keys: 'neon, database, angular, letter n, green, cloud, code, logo', parts: [
    { line: neonLine, body: neonLine, solid: neon, tone: 2 }
  ] });
}
{
  const dragon = 'M13.8 2.2C13.4 2 13 2.2 13.3 2.8C13.5 3.3 13.3 3.8 13.7 4.6L12.2 4.3C9.5 3.9 7.2 4.7 5.5 6.2C4.7 6.9 4 7.3 3.1 7.4C2.4 7.5 2 8.1 2 8.7C2 9.3 2.5 9.7 3.2 10C3.4 10.7 3.9 10.9 4.5 10.9C5.7 10.4 7.5 10.7 8.7 11.8C7.3 12.3 6.2 13 5.3 14C3.4 14.6 2.4 15.4 2.1 16.4C3.6 16.5 5.1 16.1 6.4 15.2C7.5 15.5 8.5 15.3 9.5 14.7C9.2 16.1 8.3 17.7 7.1 19.1C8.5 19 10.2 18.4 11.5 17.6C11.9 18.5 11.6 19.4 10.9 20.2C12.7 20.1 14.3 19.4 15.3 18.1C15.2 19.3 14.8 20.1 14.2 21C16.2 20 17.3 18.4 17.7 16.7C18.5 17.1 18.8 18.2 18.7 19.2C20.3 17.4 21 15.4 20.6 13.4C22.1 12.6 22.1 11.6 21 10.8C20.2 9.1 18.5 7.7 16.5 7C15.4 6.6 14.8 5.9 14.7 5.2C15.3 4.7 15.5 4 15.4 3.5C15.1 3.9 14.8 4.1 14.4 4.1C14.5 3.3 14.3 2.7 13.8 2.2Z';
  icon({ name: 'nestjs', src: 'own', keys: 'nestjs, dragon, framework, red, fire, node, backend, logo', parts: [
    { line: dragon, body: dragon, solid: dragon, tone: 2 },
    { line: 'M9.5 12.1C10.5 12.5 11.5 12.4 12.5 12', fill: 'M9.5 12.1C10.5 12.5 11.5 12.4 12.5 12', tone: 2, style: 'line' }
  ] });
}
{
  const bladeTop = 'M12 10.3L20.9 2L22 2.1V11.4L14.2 15.3L12 13.1Z';
  const bladeRight = 'M13.2 12L22 8.9V13.2L14 21.8L12 20.4Z';
  const bladeLow = 'M10.8 12L12.2 13.2L12.2 21.9L11.6 22L8.6 19L8.6 14.1Z';
  const diamond = 'M4.85 9.15L7.55 11.85L4.85 14.85L2.15 12Z';
  icon({ name: 'netlify', src: 'own', keys: 'netlify, deploy, hosting, web, diamond, blades, cloud, logo', parts: [
    { line: bladeTop, body: bladeTop, solid: bladeTop, tone: 1 },
    { line: bladeRight, body: bladeRight, solid: bladeRight, tone: 1 },
    { line: bladeLow, body: bladeLow, solid: bladeLow, tone: 1 },
    { line: diamond, body: diamond, solid: diamond, tone: 2 }
  ] });
}
