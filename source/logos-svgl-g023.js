/* Six measured project marks, redrawn on the 24 unit grid. */
{
  const ring = (r, q) => `M12 ${12-r}A${r} ${r} 0 1 1 12 ${12+r}A${r} ${r} 0 1 1 12 ${12-r}ZM12 ${12-q}A${q} ${q} 0 1 0 12 ${12+q}A${q} ${q} 0 1 0 12 ${12-q}Z`;
  const slash = 'M3.95 10.05L5.28 8.72L15.28 18.72L13.95 20.05Z';
  const gshape = 'M12 11.25H20.5V12A8.5 8.5 0 0 1 12 20.5A8.5 8.5 0 0 1 3.5 12A8.5 8.5 0 0 1 12 3.5C14.7 3.5 17.1 4.75 18.7 6.7L17.3 8A7 7 0 0 0 12 5.5A6.5 6.5 0 1 0 18.35 13H12Z';
  icon({ name: 'gatsby', src: 'own', keys: 'gatsby, framework, web, development, javascript, logo', parts: [
    { line: C(12,12,9.25), body: C(12,12,9.25), solid: ring(10,8.2) },
    { line: 'M4.6 9.4L14.6 19.4', body: slash, solid: slash, tone: 2 },
    { line: 'M17.5 6.8Q15 4.4 12 4.4Q7.5 4.6 5.3 8.5M13 12H21Q20 17 15.5 19', body: C(12,12,9.25), solid: gshape, tone: 2 }
  ] });
}
{
  const star = (r, y) => `M12 2.81L15.12 7.22L20.74 9.02L18.32 14.08L18.35 19.97L12 19.24L5.65 19.97L6.16 15.57L2.67 10.82L7.61 8.14Z`;
  const starfill = 'M11.05 3.36C11.47 2.63 12.53 2.63 12.95 3.36L15.12 7.22C15.39 7.7 15.86 8.04 16.39 8.14L20.74 9.02C21.57 9.19 21.9 10.2 21.33 10.82L18.32 14.08C17.95 14.48 17.78 15.03 17.84 15.57L18.35 19.97C18.45 20.81 17.59 21.43 16.82 21.08L12.79 19.24C12.29 19.01 11.71 19.01 11.21 19.24L7.18 21.08C6.41 21.43 5.56 20.81 5.65 19.97L6.16 15.57C6.22 15.03 6.05 14.48 5.68 14.08L2.67 10.82C2.1 10.2 2.43 9.19 3.26 9.02L7.61 8.14C8.14 8.04 8.61 7.7 8.88 7.22Z';
  const eyes = C(8.78,12.5,.79)+C(15.22,12.5,.79);
  const smile = 'M11 13.75Q12 15.85 13 13.75';
  const mouth = 'M10.97 13.54Q12 15.48 13.03 13.54Q13.03 14.86 12 14.86Q10.97 14.86 10.97 13.54Z';
  icon({ name: 'gleam', src: 'own', keys: 'gleam, star, mascot, smile, face, logo', parts: [
    { line: star, body: star, solid: starfill + eyes + mouth },
    { style: 'line', line: eyes + smile, body: eyes + smile, tone: 2 },
    { style: 'solid', tones: ['duotone'], solid: eyes + mouth, tone: 2 }
  ] });
}
{
  const go = 'M7.25 10.1C7.25 8.1 8.75 6.6 10.8 6.6C12.2 6.6 13.3 7.2 14 8.25L12.05 9.25C11.7 8.8 11.3 8.6 10.8 8.6C9.95 8.6 9.35 9.2 9.35 10.1C9.35 11 9.95 11.6 10.8 11.6C11.35 11.6 11.8 11.4 12.05 11H10.4V9.6H14.35V10.25C14.35 12.25 12.9 13.7 10.8 13.7C8.75 13.7 7.25 12.2 7.25 10.1Z';
  const o = 'M17.55 6.6C15.45 6.6 13.95 8.1 13.95 10.15C13.95 12.2 15.45 13.7 17.55 13.7C19.65 13.7 21.15 12.2 21.15 10.15C21.15 8.1 19.65 6.6 17.55 6.6ZM17.55 8.6C18.45 8.6 19.05 9.2 19.05 10.15C19.05 11.1 18.45 11.7 17.55 11.7C16.65 11.7 16.05 11.1 16.05 10.15C16.05 9.2 16.65 8.6 17.55 8.6Z';
  const speed = ['M2.5 8.1H7.1','M3.5 9.8H6.8','M2 11.5H7.1'];
  
}
{
  const gmark = 'M5.9 11.6A3.9 3.9 0 1 1 9.8 15.5H8.8V13.9H9.8A2.3 2.3 0 1 0 7.5 11.6V12.2H5.9Z';
  const letters = [
    'M8 13.8V11H10.5V11.65H8.8V12.05H10.2V12.7H8.8V13.15H10.5V13.8Z',
    'M11.7 11.65A1.1 1.1 0 1 1 11.7 13.85A1.1 1.1 0 1 1 11.7 11.65ZM11.7 12.25A.5 .5 0 1 0 11.7 13.25A.5 .5 0 1 0 11.7 12.25Z',
    'M13.1 11H14.2A1.4 1.4 0 0 1 14.2 13.8H13.1ZM13.8 11.65V13.15H14.15A.75 .75 0 0 0 14.15 11.65Z',
    'M15 12.2H16.25V13.8H15.6V13.55Q15.35 13.85 14.95 13.85V13.25Q15.55 13.25 15.6 12.75H15Z',
    'M16.45 11H17.1V11.85Q17.3 11.65 17.65 11.65V12.25Q17.1 12.25 17.1 12.75V13.8H16.45Z',
    'M18 11H18.65V11.85Q18.85 11.65 19.2 11.65V12.25Q18.65 12.25 18.65 12.75V13.8H18Z',
    'M19.45 11.7H20.1L20.5 12.75L20.85 11.7H21.5L20.65 13.65Q20.4 14.2 19.7 14.2V13.65Q20 13.65 20.1 13.45Z'
  ];
  
}
{
  const hex = 'M12 3.3L19.54 7.65V16.35L12 20.71L4.46 16.35V7.65Z';
  const edges = ['M12 3.3L12 20.71','M4.46 7.65L12 20.71','M19.54 7.65L12 20.71'];
  const dots = [[12,3.78],[19.12,7.89],[19.12,16.11],[12,20.22],[4.88,16.11],[4.88,7.89]];
  
}
{
  const left = 'M5.48 4.17H2L7.22 12L2 19.83H5.48L10.7 12Z';
  const mid = 'M10.26 4.17H6.78L12 12L6.78 19.83H10.26L13.81 14.5L17.22 19.83H20.7L15.4 12Z';
  const bar1 = 'M14.76 8.96H22V11.57H14.76Z';
  const bar2 = 'M17.36 12.87H22V15.48H17.36Z';
  icon({ name: 'haskell', src: 'own', keys: 'haskell, language, functional, programming, lambda, logo', parts: [
    {line:'M2 4.17L7.22 12L2 19.83',body:left,solid:left},
    {line:'M6.78 4.17L12 12L6.78 19.83M12 12L17.22 19.83',body:mid,solid:mid,tone:2},
    {line:'M15.5 10.3H21.2',body:bar1,solid:bar1,tone:2},
    {line:'M18 14.2H21.2',body:bar2,solid:bar2,tone:2}
  ] });
}

{
  const speed = 'M1.8 9H5M2.8 11.8H5M1.5 14.6H5', g = 'M12.8 9A3.4 3.4 0 1 0 13.4 12H11', o = C(18.4,11.5,2.9);
  icon({ name: 'go', src: 'own', keys: 'go, golang, language, programming, speed, logo', parts: [
    { tone: 2, line: speed, solid: speed, width: 1.4 },
    { line: g, body: g, solid: g, width: 3 },
    { tone: 2, line: o, body: o, solid: o, width: 3 }
  ] });
}

{
  const a = 'M12 19C7.5 17 3.5 13 3.5 8.8C3.5 6 5.3 4.5 7.5 4.5C10.5 4.5 12 7.5 12 11', b = 'M12 11C12 7.5 13.5 4.5 16.5 4.5C18.7 4.5 20.5 6 20.5 8.8C20.5 13 16.5 17 12 19';
  icon({ name: 'godaddy', src: 'own', keys: 'godaddy, hosting, domain, web, company, logo', parts: [
    { line: a, body: a, solid: a, width: 3 },
    { tone: 2, line: b, body: b, solid: b, width: 3 }
  ] });
}

{
  const hex = 'M12 3.8L19.1 7.9V16.1L12 20.2L4.9 16.1V7.9Z', tri = 'M12 3.8L19.1 16.1H4.9Z';
  const dots = [[12,3.8],[19.1,7.9],[19.1,16.1],[12,20.2],[4.9,16.1],[4.9,7.9]].map(([x,y]) => C(x,y,1.9)).join('');
  icon({ name: 'graphql', src: 'own', keys: 'graphql, query, api, graph, nodes, logo', parts: [
    { line: hex, body: hex, solid: hex, width: 1.4 },
    { tone: 2, line: tri, solid: tri, width: 1.4 },
    { tone: 2, fill: dots, solid: dots }
  ] });
}
