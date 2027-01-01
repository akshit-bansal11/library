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
  const disc = C(12, 12, 10), bolt = 'M13 4L7.99 13.74H11.48V20.02L16.36 10.26H13Z';
  icon({ name: 'fastapi', src: 'own', keys: 'fastapi, python, api, framework, web, code, logo', parts: [
    { line: disc, body: disc, solid: disc + bolt },
    { tone: 2, style: 'line', fill: bolt },
    { tone: 2, style: 'solid', tones: ['duotone'], solid: bolt }
  ] });
}
{
  const horn = 'M3 7.2Q2.2 6.8 2.2 6.1Q2.2 5.5 3.1 5.4Q3.5 4.8 3.8 4.1Q4.6 3.3 5.3 3.7Q5.7 4 5.4 4.6Q6.3 4.9 7.4 5.8Q8.4 6 9.3 6.8Q10.4 7.1 11.1 8Q12.6 9.1 13.6 10.6Q15.4 13.2 18 15.5Q19.4 16.8 22 17.7Q20.3 18.6 17.8 18.4Q14.5 18.2 11.8 16.6Q9.2 15.1 7.6 12.8Q6.3 10.8 5.4 8.7Q4.7 7.5 3 7.2Z';
  
}

