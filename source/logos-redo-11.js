/* Redrawn from review/ref/geometry and the originals sheets. */
{
  const mesh = 'M2.32 2L4.52 12.04L6.93 21.83L21.84 7.96L16.92 6.19L7.32 3.43Z M2.63 2.55L6.76 3.73L3.66 6.72Z M7.51 3.95L11.56 5.12L8.52 8.05Z M7.07 4.05L8.09 8.16L4.02 6.99Z M12.31 5.33L16.37 6.5L13.32 9.44Z M11.87 5.44L12.88 9.52L8.84 8.36Z M17.12 6.72L21.25 7.91L18.15 10.88Z M16.69 6.82L17.7 10.92L13.64 9.76Z M3.83 7.4L7.96 8.59L4.86 11.57Z M8.71 8.79L12.77 9.96L9.72 12.9Z M8.27 8.91L9.3 13.09L5.17 11.89Z M13.5 10.19L17.64 11.37L14.53 14.36Z M13.07 10.29L14.1 14.47L9.97 13.28Z M5.04 12.32L9.11 13.49L6.06 16.43Z M9.92 13.73L13.98 14.9L10.94 17.82Z M9.47 13.76L10.48 17.87L6.42 16.7Z M6.23 17.11L10.42 18.31L7.27 21.35Z';
  const line = 'M2.32 2L4.52 12.04L6.93 21.83L21.84 7.96L16.92 6.19L7.32 3.43Z M6.76 3.73L3.66 6.72L8.09 8.16L4.02 6.99L7.96 8.59L4.86 11.57L9.3 13.09L5.17 11.89L9.11 13.49L6.06 16.43L10.48 17.87L6.42 16.7L7.27 21.35L10.42 18.31L13.98 14.9L10.94 17.82L14.1 14.47L9.97 13.28L12.77 9.96L9.72 12.9L8.84 8.36L11.56 5.12L12.88 9.52L13.32 9.44L16.37 6.5L17.7 10.92L18.15 10.88L21.25 7.91 M3.66 6.72L7.07 4.05 M7.96 8.59L8.52 8.05 M12.77 9.96L13.64 9.76 M17.64 11.37L14.53 14.36';
  icon({name:'three-js',src:'own',keys:'three js, triangle, mesh, geometry, wireframe, framework, code, logo',parts:[
    {line,body:line,solid:mesh},
    {tone:2,tones:['duotone'],style:'solid',solid:mesh}
  ]});
}
{
  const low='M10.38 15.08V17.39Q10.38 19.22 12.54 19.19Q14.06 19.16 14.06 17.62V15.07 M15.1 15.1V18.75 M15.86 15.13Q16.35 14.56 17.33 14.56Q18.87 14.56 18.87 16.51V18.79';
  const letters='M10.38 15.08V17.39Q10.38 19.22 12.54 19.19Q14.06 19.16 14.06 17.62V15.07 M15.1 15.1V18.75 M15.86 15.13Q15.9 14.75 16.25 14.63Q17.4 14.25 18.2 15Q18.87 15.45 18.87 16.51V18.79';
  const u = 'M3 6.5V13.5Q3 17.5 6.25 17.5Q9.5 17.5 9.5 13.5V6.5', en = 'M14.5 17.5V6.5M14.5 10.5Q14.5 6.5 17.75 6.5Q21 6.5 21 10.5V17.5';
  icon({name:'unjs',src:'own',keys:'unjs, javascript, framework, letters, open source, code, logo, web',parts: [
    { line: u, body: u, solid: u, width: 3.4 }, { tone: 2, line: en, solid: en, width: 3.4 }
  ]});
}
{
  const upper='M7.49 16.51C4.17 13.19 4.17 7.81 7.49 4.49C10.81 1.17 16.19 1.17 19.51 4.49L18.01 5.99C15.52 3.5 11.48 3.5 9 5.99C6.51 8.48 6.51 12.52 9 15Z M10.5 13.5C8.84 11.84 8.84 9.15 10.5 7.49C12.16 5.83 14.85 5.83 16.51 7.49L15 9C14.17 8.17 12.83 8.17 12 9C11.17 9.83 11.17 11.17 12 12Z';
  const lower='M16.51 7.49C19.83 10.81 19.83 16.19 16.51 19.51C13.19 22.83 7.81 22.83 4.49 19.51L5.99 18.01C8.48 20.5 12.52 20.5 15 18.01C17.49 15.52 17.49 11.48 15 9Z M13.5 10.5C15.16 12.16 15.16 14.85 13.5 16.51C11.84 18.17 9.15 18.17 7.49 16.51L9 15C9.83 15.83 11.17 15.83 12 15C12.83 14.17 12.83 12.83 12 12Z';
  icon({name:'upstash',src:'own',keys:'upstash, swirl, loops, serverless, database, cloud, logo, green',parts: [
    { line: (s, b) => b ? 'M8.25 15.75A7.43 7.43 0 0 1 18.75 5.25M11.25 12.75A3.18 3.18 0 0 1 15.75 8.25' : upper, body: upper, solid: upper },
    { tone: 2, line: (s, b) => b ? 'M15.75 8.25A7.43 7.43 0 0 1 5.25 18.75M12.75 11.25A3.18 3.18 0 0 1 8.25 15.75' : lower, body: lower, solid: lower }
  ]});
}
{
  const outer='M4.5 7.45C2.1 10.02 2.1 14 4.5 16.57H5.85C4.05 14 4.05 10.02 5.85 7.45Z M19.5 7.45C21.9 10.02 21.9 14 19.5 16.57H18.15C19.95 14 19.95 10.02 18.15 7.45Z';
  const zero='M12 7.46C14.52 7.46 16.55 9.5 16.55 12.01C16.55 14.52 14.52 16.56 12 16.56C9.49 16.56 7.46 14.52 7.46 12.01C7.46 9.5 9.49 7.46 12 7.46Z M14.4 9.6L9.6 14.4 M13.44 8.81L9.61 13.98Q9.5 14.11 9.24 13.93 M14.77 10.1Q15.11 10.6 15.11 12.01Q15.11 15.46 12 15.46';
  const glyph='M4.5 7.45C2.1 10.02 2.1 14 4.5 16.57H5.85C4.05 14 4.05 10.02 5.85 7.45Z M19.5 7.45C21.9 10.02 21.9 14 19.5 16.57H18.15C19.95 14 19.95 10.02 18.15 7.45Z M12 7.46A4.55 4.55 0 1 1 12 16.56A4.55 4.55 0 1 1 12 7.46Z M14.35 9.65L9.65 14.35';
  const arcs = 'M4.75 6.5Q2.75 9 2.75 12T4.75 17.5M19.25 6.5Q21.25 9 21.25 12T19.25 17.5', ring = C(12, 12, 4.75), slash = 'M14.75 9.25L9.25 14.75';
  icon({name:'voidzero',src:'own',keys:'voidzero, zero, parentheses, slash, javascript, runtime, tooling, logo',parts: [
    { line: arcs, solid: arcs, width: 2.6 }, { tone: 2, line: ring, body: ring, solid: ring, width: 2.6 },
    { tone: 2, line: slash, solid: slash, width: 2 }
  ]});
}
{
  const edge='M6.64 3.84L6.48 4L2 12L6.64 20.16L17.36 20.16L19.76 16L22 12L19.6 8.16L17.36 3.84Z M10 8.64L13.36 8.64L15.44 12L13.36 15.36L10 15.36L8.08 12Z';
  const left='M11.76 19.52L7.28 12L11.76 4.48L6.96 4.48L2.64 12L6.96 19.52Z';
  const top='M9.68 8L11.76 4.48L16.88 4.48L18.96 8L14.16 8.64L19.28 8.64L21.04 11.68L15.92 11.68Z';
  const bottom='M9.68 16L11.76 19.52L16.88 19.52L18.96 16L14.16 15.36L19.28 15.36L21.04 12.32L15.92 12.32Z';
  const right='M21.2 12L19.28 15.36L16.4 12L19.28 8.64Z';
  const half = 'M6.96 4.48H11.76L7.28 12L11.76 19.52H6.96L2.64 12Z';
  const upper = 'M12.9 4.48H16.9L21 11.4H15.6L13.8 8.4H10.6Z', lower = 'M12.9 19.52H16.9L21 12.6H15.6L13.8 15.6H10.6Z';
  icon({name:'web-components',src:'own',keys:'web components, hexagon, browser, standard, web, framework, logo, technology',parts: [
    { line: edge, body: edge }, { style: 'line', tone: 2, line: left, body: left },
    { style: 'line', tone: 2, line: top, body: top }, { style: 'line', tone: 2, line: bottom, body: bottom }, { style: 'line', line: right, body: right },
    { style: 'solid', tones: ['normal'], solid: half + upper + lower },
    { style: 'solid', tones: ['duotone'], solid: half }, { style: 'solid', tone: 2, tones: ['duotone'], solid: upper + lower }
  ]});
}
{
  const docs = 'M8.4 5.7Q8.4 5.45 8.7 5.45H12.8Q13.1 5.45 13.1 5.75V11.1Q13.1 11.4 12.8 11.4H8.7Q8.4 11.4 8.4 11.1Z M8.4 12.7Q8.4 12.45 8.7 12.45H12.8Q13.1 12.45 13.1 12.75V18.1Q13.1 18.4 12.8 18.4H8.7Q8.4 18.4 8.4 18.1Z';
  const rules='M9 7H12.6 M9 8.1H12.6 M9 9.35H12.6 M9 10.35H11.8 M9 13.55H12.6 M9 14.65H12.6 M9 15.8H12.6 M9 17H11.8';
  const braces='M6.35 3Q3.6 2.9 3.55 5.35V9.4Q3.55 11.5 2.4 11.6V12.4Q3.55 12.5 3.55 14.6V18.65Q3.6 21.1 6.35 21 M17.65 3Q20.4 2.9 20.45 5.35V9.4Q20.45 11.5 21.6 11.6V12.4Q20.45 12.5 20.45 14.6V18.65Q20.4 21.1 17.65 21';
  const connector='M14.1 8.5H15.7V15.5H14.1 M15.7 12H16.5';
  icon({name:'typeorm',src:'own',keys:'typeorm, database, entity, braces, code, orm, diagram, logo',parts:[
    {line:docs,body:docs,solid:docs},{line:rules,body:rules,solid:rules,width:.65},
    {tone:2,line:braces,body:braces,solid:braces},
    {tone:2,line:connector,body:connector,solid:connector,width:.65},
    {tone:2,tones:['duotone'],style:'solid',solid:'M3 3.8H4.55V10.4H3Z M19.45 3.8H21V10.4H19.45Z'}
  ]});
}
