/* Code logos redrawn from review/ref/geometry and the originals sheet. */
{
  const emberE = 'M3.1 8.1Q3.1 7.9 3.35 7.9H10.1Q10.35 7.9 10.35 8.15V9.25Q10.35 9.5 10.1 9.5H5V11.1H9.45Q9.7 11.1 9.7 11.35V12.55Q9.7 12.8 9.45 12.8H5V14.5H10.15Q10.4 14.5 10.4 14.75V15.85Q10.4 16.1 10.15 16.1H3.35Q3.1 16.1 3.1 15.85Z';
  
}
{
  const disc = C(12, 12, 10), chevrons = 'M7.4 6.6L12.8 12L7.4 17.4L6.1 16.1L10.2 12L6.1 7.9Z M13.4 6.6L18.8 12L13.4 17.4L12.1 16.1L16.2 12L12.1 7.9Z';
  icon({ name: 'esbuild', src: 'own', keys: 'esbuild, bundler, javascript, build, tooling, code, logo', parts: [
    { line: disc, body: disc, solid: disc + chevrons },
    { tone: 2, style: 'line', fill: chevrons },
    { tone: 2, style: 'solid', tones: ['duotone'], solid: chevrons }
  ] });
}
{
  const orbitA = 'M3.2 19.8C2.2 18.8 5.1 13.7 9.7 9.1C14.3 4.5 19.2 1.6 20.3 2.7C21.1 3.5 19.4 6.8 16.3 10.5L14.8 9.1C16 7.6 17 6.1 17.6 5.1C15.2 6.7 13 8.6 11.1 10.5C9.1 12.5 7.2 14.7 5.6 17.1C6.6 16.5 8.1 15.5 9.6 14.3L11 15.8C7.2 18.9 3.9 20.6 3.2 19.8Z';
  const orbitB = 'M20.7 20.8C19.7 21.8 14.6 18.9 10 14.3C5.4 9.7 2.5 4.8 3.6 3.7C4.4 2.9 7.7 4.6 11.4 7.7L10 9.2C8.5 8 7 7 6 6.4C7.6 8.8 9.5 11 11.4 12.9C13.4 14.9 15.6 16.8 18 18.4C17.4 17.4 16.4 15.9 15.2 14.4L16.7 13C19.8 16.8 21.5 20.1 20.7 20.8Z';
  icon({ name: 'exome', src: 'own', keys: 'exome, database, orm, typescript, data, code, logo', parts: [
    { line: orbitA, body: orbitA, solid: orbitA },
    { line: orbitB, body: orbitB, solid: orbitB, tone: 2 }
  ] });
}
{
  const disc = C(12, 12, 10), bolt = 'M13 4L7.99 13.74H11.48V20.02L16.36 10.26H13Z';
  icon({ name: 'fastapi', src: 'own', keys: 'fastapi, python, api, framework, web, code, logo', parts: [
    { line: disc, body: disc, solid: disc + bolt },
    { tone: 2, style: 'line', fill: bolt },
    { tone: 2, style: 'solid', tones: ['duotone'], solid: bolt }
  ] });
}
{
  const beast = 'M2 12.7L4.8 10.6Q5.5 8.3 8.4 7.1Q10.7 6.4 12.7 6.8Q14.2 6.9 16.2 5.6Q16.6 6.6 15.7 7.3L22 5.7L21.4 7.4L15.4 9V10.5L20.7 9.2L20 10.9L15.4 12.1V13.7L19.3 12.7L18.7 14.4L13.5 15.8Q11.8 16.5 9.1 18.3Q8.3 18.6 6.9 17.8L6.6 16.7Q7.3 16.7 7.8 16.3L9 15.4Q9.9 14.8 9.6 13.8Q9.2 12.8 8.2 13.1L6.7 13.6L6.5 14.3L5.8 14.1L5.9 14.7L5.2 14.5L5.3 15.1Q4.3 15.6 3.3 14.8L2.3 14.1L3.9 12.1Z';
  const face = 'M3.2 12.1L6.1 10.5Q6.6 8.1 8.4 7.1Q10.7 6.4 12.7 6.8Q14.2 6.9 16.2 5.6L15.7 7.3L12 8.7L10.2 10.4L9.2 11.2L8 13.1L6.7 13.6L6.5 14.3L5.8 14.1L5.9 14.7L5.2 14.5L5.3 15.1Q4.3 15.6 3.3 14.8L2.3 14.1Z';
  icon({ name: 'fastify', src: 'own', keys: 'fastify, node, javascript, server, framework, code, logo', parts: [
    { line: beast, body: beast, solid: beast },
    { tone: 2, line: face, body: face, solid: face }
  ] });
}
{
  const horn = 'M3 7.2Q2.2 6.8 2.2 6.1Q2.2 5.5 3.1 5.4Q3.5 4.8 3.8 4.1Q4.6 3.3 5.3 3.7Q5.7 4 5.4 4.6Q6.3 4.9 7.4 5.8Q8.4 6 9.3 6.8Q10.4 7.1 11.1 8Q12.6 9.1 13.6 10.6Q15.4 13.2 18 15.5Q19.4 16.8 22 17.7Q20.3 18.6 17.8 18.4Q14.5 18.2 11.8 16.6Q9.2 15.1 7.6 12.8Q6.3 10.8 5.4 8.7Q4.7 7.5 3 7.2Z';
  
}

{
  const e = 'M5.8 12H18.2C18.2 8.4 15.6 5.8 12 5.8S5.8 8.6 5.8 12S8.6 18.2 12.4 18.2Q15.4 18.2 17.6 16.4';
  icon({ name: 'ember', src: 'own', keys: 'ember, framework, javascript, web, frontend, code, logo', parts: [
    { line: e, body: e, solid: e, width: 3.4 },
    { tone: 2, style: 'solid', tones: ['duotone'], solid: 'M6 12H17.5', width: 3.4 }
  ] });
}

{
  const horn = 'M3 7.2Q2.2 6.8 2.2 6.1Q2.2 5.5 3.1 5.4Q3.5 4.8 3.8 4.1Q4.6 3.3 5.3 3.7Q5.7 4 5.4 4.6Q6.3 4.9 7.4 5.8Q8.4 6 9.3 6.8Q10.4 7.1 11.1 8Q12.6 9.1 13.6 10.6Q15.4 13.2 18 15.5Q19.4 16.8 22 17.7Q20.3 18.6 17.8 18.4Q14.5 18.2 11.8 16.6Q9.2 15.1 7.6 12.8Q6.3 10.8 5.4 8.7Q4.7 7.5 3 7.2Z';
  const core = 'M12 12.6Q14.4 15.4 18 16.9Q14.6 17.4 12 12.6Z';
  icon({ name: 'flask-logo', src: 'own', keys: 'flask, python, framework, web, pallets, code, logo', parts: [
    { line: horn, body: horn, solid: horn + core },
    { tone: 2, style: 'solid', tones: ['duotone'], solid: core }
  ] });
}
