/* Brand marks, redrawn on the 24 unit grid. */
{
  const ring = (x, y, r, q) => C(x, y, r) + `M${x-q} ${y}a${q} ${q} 0 1 0 ${2*q} 0a${q} ${q} 0 1 0 ${-2*q} 0Z`;
  const poly = pts => P(pts);
  const outline = (line, solid, tone = 1) => [
    { line, body: line, tone },
    { solid, tone }
  ];

  { /* SQLite: feather nib and the SQLite wordmark */
    const tile = box(2.5, 4.5, 16.5, 20.5, 2);
    const quill = 'M21.5 2.75C15 3.5 11 9 10.75 17L10.25 21.5L12.5 18C17.5 16.5 21.5 9.5 21.5 2.75Z';
    icon({ name: 'sqlite', src: 'own', keys: 'database, sql, feather, sqlite, storage, query, code, brand', parts: [
      { line: tile, body: tile, solid: tile + quill, tone: 1 },
      { line: quill, body: quill, tone: 2, style: 'line' },
      { solid: quill, tone: 2, style: 'solid', tones: ['duotone'] }
    ] });
  }

  { /* SST: three interlocking folded bands */
    const bandA = 'M7.3 16.5L3.25 16.39Q2 16.39 2 15.14V9.34Q2 9.1 2.19 8.65L4.32 4.94Q4.54 4.31 5.41 4.31H18.32Q19.11 4.31 18.96 5.45L17.57 7.67L9.8 8Q9.37 8 9.05 8.58L6.3 13.1L8.54 12.68H17.66L16.1 15.15H8.54Q8.22 15.15 7.79 15.62L6.88 18.57H18.37Q19.18 18.57 20.49 16.13L21.54 16.45Q20.55 18.1 20.16 18.8Q19.86 19.35 18.65 19.69H6.54Q5.74 19.54 5.92 18.52Z';
    const bands = [
      'M5.4 4.31H18.3L16.2 8H9.8L7.9 11.1H5.4Z',
      'M5.9 12.68H17.9L16.1 15.15H8.5L6.9 18.57H18.4L20.5 15.92H9.2Z',
      'M10.3 8.77H20.5Q21 8.77 21 9.4V14.5Q21 15.15 20.5 15.15H18.3L20 12.6H8.2Z'
    ];
    icon({ name: 'sst', src: 'own', keys: 'server, framework, bands, layers, stack, cloud, code, brand', parts: [
      { line: (s,b) => bandA, body: bandA }, { solid: bandA },
      ...bands.flatMap((d,i) => [{ line: d, body: d, tone: i === 1 ? 2 : 1 }, { solid: d, tone: i === 1 ? 2 : 1 }])
    ] });
  }

  { /* Stimulus: three linked horizontal ribbons */
    const top = 'M2.6 2H21.4Q22 2 22 2.6V4.94H17.31Q16.7 4.94 16.21 5.23L7.21 10.52Q6.7 10.82 6.12 10.82H2V7.29H6.12Q6.7 7.3 7.21 7.59L8.21 8.17Q8.65 8.39 9.15 8.2L10.49 7.42Q10.8 7.22 10.53 6.84L7.8 5.24Q7.3 4.98 6.71 4.94H2Z';
    const middle = 'M2 13.18H6.69Q7.3 13.17 7.79 12.88L16.79 7.59Q17.3 7.29 17.88 7.29H22V10.82H17.31Q16.7 10.84 16.21 11.12L7.21 16.41Q6.7 16.68 6.12 16.71H2Z';
    const bottom = 'M2 19.07H6.69Q7.3 19.06 7.79 18.77L16.79 13.49Q17.3 13.22 17.88 13.19H22V16.72H17.88Q17.3 16.7 16.79 16.42L15.79 15.84Q15.4 15.62 14.85 15.81L13.51 16.59Q13.2 16.78 13.47 17.16L16.2 18.76Q16.7 19.03 17.29 19.06H22V21.42Q22 22 21.4 22H2.6Q2 22 2 21.4Z';
    icon({ name: 'stimulus', src: 'own', keys: 'javascript, framework, ribbons, signal, layers, web, code, brand', parts: [
      ...outline(top, top), ...outline(middle, middle, 2), ...outline(bottom, bottom)
    ] });
  }

  { /* Storyblok: speech tile with a stepped B punched through it */
    const tile = 'M8.93 2H15.07Q22 2 22 8.93V15.07Q22 22 15.07 22H10.2L6.63 22V18.94H4.36Q3.5 18.94 3.5 18.18V2.86Q3.5 2 4.36 2Z';
    const b = 'M9.07 8.07H15.8Q15.93 8.07 15.93 8.2V14.93H12.5V11.5H9.07Z M12.37 11.5H12.5V11.63H12.37Z M9.07 11.5H12.37Q12.5 11.5 12.5 11.63V14.93H9.2Q9.07 14.93 9.07 14.8Z';
    const solidTile = tile + b;
    icon({ name: 'storyblok', src: 'own', keys: 'cms, speech, bubble, content, block, editor, code, brand', parts: [
      { line: tile, body: tile },
      { line: b, body: b, tone: 2 },
      { solid: solidTile },
      { tone: 2, tones: ['duotone'], style: 'solid', solid: b },
      { tone: 2, style: 'line', fill: b }
    ] });
  }

  { /* Strapi: three folded facets inside its app tile */
    const tile = 'M8.93 2H15.07Q22 2 22 8.93V15.07Q22 22 15.07 22H8.93Q2 22 2 15.07V8.93Q2 2 8.93 2Z';
    const upper = 'M9.07 8.07H15.8Q15.93 8.07 15.93 8.2V14.93H12.5V11.5H9.07Z';
    const left = 'M9.07 11.5H12.37Q12.5 11.5 12.5 11.63V14.93H9.2Q9.07 14.93 9.07 14.8Z M9.07 11.5L5.79 11.5Q5.73 11.5 5.75 11.39L9.07 8.07Z';
    const fold = 'M12.5 14.93H15.93L12.61 18.25Q12.5 18.32 12.5 18.21Z';
    const brand = upper + left + fold;
    icon({ name: 'strapi', src: 'own', keys: 'cms, tile, facets, blocks, content, app, code, brand', parts: [
      { line: tile, body: tile },
      { line: upper, body: upper, tone: 2 }, { line: left, body: left }, { line: fold, body: fold, tone: 2 },
      { solid: tile + brand },
      { tone: 2, tones: ['duotone'], style: 'solid', solid: upper + fold },
      { tone: 2, style: 'line', fill: upper + fold }
    ] });
  }

  { /* Styled Components: framed name with code brackets and a polish mark */
    const frame = box(2.25, 2.25, 21.75, 21.75);
    const left = 'M6.1 8.1L3.1 10L6.1 11.9';
    const right = 'M17.9 8.1L20.9 10L17.9 11.9';
    const polish = 'M10.1 5.1L11.1 3.3L13.1 3.9L12.5 5.7L14.6 6.4L13.2 10.1L8.6 8.4L10.1 5.1Z M13.8 4.3L14.4 2.7L16.2 3.3L15.7 4.9Z M9 8.8L13 10.3';
    const word = 'M4.43 18.1H7.35V18.52H4.43Z M8.1 18.1H10.8V18.52H8.1Z M11.4 18.1H14.4V18.52H11.4Z M15 18.1H18.55V18.52H15Z M4.43 19.05H8.1V19.47H4.43Z M8.8 19.05H12.6V19.47H8.8Z M13.3 19.05H18.55V19.47H13.3Z';
    icon({ name: 'styled-components', src: 'own', keys: 'css, styling, components, brackets, polish, framework, code, brand', parts: [
      { line: frame, body: frame },
      { line: left, body: left, tone: 2 }, { line: right, body: right, tone: 2 },
      { line: polish, body: polish, tone: 2 }, { line: word, body: word },
      { solid: frame }, { tone: 2, solid: left + right + polish, tones: ['duotone'] }, { solid: word },
      { tone: 2, style: 'line', fill: polish }
    ] });
  }
}
