/* Redrawn logos from review/ref/geometry; all geometry uses the shared 24 grid. */
{
  const outline = (line, solid, tone = 1) => [
    { line, body: line },
    { style: 'solid', tones: ['normal'], solid },
    { style: 'solid', tone, tones: ['duotone'], solid }
  ];
  {
    /* Sass is a single handwritten wordmark; the connected script is kept as one mark. */
    const script = 'M19.2 13.1C17.4 13.1 16.8 14.1 17.3 15.1C17.8 16.1 20.2 16.4 21.5 15.7C22.7 15.1 21.6 13.5 19.5 13.5C16.8 13.4 16.2 15.8 14.7 16.8C13.3 17.8 12.4 16.8 13.2 15.1L16.8 10.9M13.3 11.6L10.1 17C9.4 18.2 8.3 17.8 8.6 15.4C8.8 13.8 10.3 12.3 10.8 12.8C11.3 13.3 9 16.6 7.1 14.9C5.7 13.7 2.8 12.6 2.2 10.9C1.6 9.2 4.1 7 7.4 5.6C11 4.1 13.8 5.1 13.1 6.8C12.6 8.2 10.5 10.3 8 10.8C6.9 11 6.3 10.7 6.1 10.4';
    const full = 'M19.2 13.1C17.4 13.1 16.8 14.1 17.3 15.1C17.8 16.1 20.2 16.4 21.5 15.7C22.7 15.1 21.6 13.5 19.5 13.5C16.8 13.4 16.2 15.8 14.7 16.8C13.3 17.8 12.4 16.8 13.2 15.1L16.8 10.9C15.8 10.5 15.2 11.2 14.4 12.7C13.5 14.5 12.5 16.5 11.8 16.8C11.2 17.1 10.8 16.6 11.2 15.2C11.6 13.8 11.1 13.5 10.7 13.1C10.2 12.7 9.2 13.1 8.5 14.3C7.8 15.6 7.2 17 6.2 17.8C5.2 18.6 3.9 18.6 3.5 18C2.7 16.8 4.8 15.3 6 14.7C4.4 13.4 2 12.2 2 10.8C2 9 4.4 7 7.5 5.7C10.6 4.4 13.3 4.7 13.5 6.1C13.8 7.7 11.1 10.2 8.2 10.8C7 11.1 6.3 10.7 6 10.4C5.7 10.1 5.8 9.9 6.2 10.2C7.7 11.4 11.5 10.4 13.2 8.3';
    icon({ name: 'sass', src: 'own', keys: 'sass, stylesheet, css, preprocessor, script, programming, web, logo', parts: [
      { line: script, body: script, width: (s,b) => b ? 1.25 : 0.68 },
      { style: 'solid', tones: ['normal'], solid: full },
      { style: 'solid', tone: 2, tones: ['duotone'], solid: 'M2 10.8C2 8 7.2 4.2 11.4 4.6C14.6 4.9 13.6 7.4 11.2 9.2C8.9 11 6.2 11.2 6 10.4C8.5 11.7 12.7 10.3 14.2 7.8L16.8 10.9L13.2 15.1C12.4 16.8 13.3 17.8 14.7 16.8C16.2 15.8 16.8 13.4 19.5 13.5C21.6 13.5 22.7 15.1 21.5 15.7C20.2 16.4 17.8 16.1 17.3 15.1C16.8 14.1 17.4 13.1 19.2 13.1L20 13.1L21.8 14.1L22 15.7L20.6 16.7L18.3 16.6L16.4 15.9L14.8 17.2L13 17.6L12.2 16.6L12.5 15.4L14.1 12.8L15.9 10.7Z' }
    ] });
  }
  {
    /* Parcel's open cardboard box: top flaps, front faces and the small stamped mark. */
    const lidL = 'M2.6 6.2L9 4.5L11.3 7.9L7 9.5Z', lidR = 'M11.4 7.9L13.4 4.9L20.8 6.2L16.5 9.1Z';
    const boxFront = 'M2 8.3L10.2 10.3L12.9 12.1L13 19.5L5.5 16.7L5.1 10.2Z', boxSide = 'M13 12.3L18.9 9.6L22 6.8L21.9 15.9L13 19.5Z';
    const line = lidL + lidR + boxFront + boxSide + 'M10.8 7.8L11.3 7.7L11.4 11.1L10.8 10.8Z';
    const solid = lidL + lidR + boxFront + boxSide + 'M9.6 15.1L12.5 16V18.9L9.7 17.8Z M16.5 13.2L18.5 13.2L18.3 15.7L16.5 16.9Z';
    icon({ name: 'parcel', src: 'own', keys: 'parcel, box, package, bundler, shipping, javascript, web, logo', parts: [
      { line, body: line }, { style: 'solid', tones: ['normal'], solid },
      { style: 'solid', tone: 2, tones: ['duotone'], solid: lidL + lidR + 'M13 12.3L18.9 9.6L22 6.8L21.9 15.9L13 19.5Z' }
    ] });
  }
  {
    /* Redis stack: three separated, shallow database plates and the top star/key mark. */
    const plate = y => `M2 ${y+1.1}C5 ${y} 9 ${y-.7} 11 ${y-.9}C13 ${y-1.1} 18 ${y+.2} 22 ${y+1}L22 ${y+1.8}C18 ${y+3.1} 15 ${y+3.5} 13 ${y+3.7}C11 ${y+3.9} 6 ${y+2.2} 2 ${y+1.8}Z`;
    const stacks = [3.4,5,6.7,8.35,10,11.65].map(plate).join('');
    const line = stacks;
    const solid = stacks+'M5.3 7.45C5.3 6.9 6.4 6.5 7.8 6.5C9.2 6.5 10.2 6.9 10.2 7.45C10.2 8 9.2 8.4 7.8 8.4C6.4 8.4 5.3 8 5.3 7.45Z M10.7 5.3L12.2 5.8L13.5 5.4L13.1 6.2L14.5 6.7L12.8 6.9L12.3 7.8L11.7 6.8L9.7 6.6Z';
    icon({ name: 'redis', src: 'own', keys: 'redis, database, cache, server, stack, key value, data, logo', parts: [
      { line, body: line }, { style: 'solid', tones: ['normal'], solid },
      { style: 'solid', tone: 2, tones: ['duotone'], solid: 'M5.3 7.45C5.3 6.9 6.4 6.5 7.8 6.5C9.2 6.5 10.2 6.9 10.2 7.45C10.2 8 9.2 8.4 7.8 8.4C6.4 8.4 5.3 8 5.3 7.45Z M10.7 5.3L12.2 5.8L13.5 5.4L13.1 6.2L14.5 6.7L12.8 6.9L12.3 7.8L11.7 6.8L9.7 6.6Z' }
    ] });
  }
  {
    /* Webflow's compact W: three rising diagonal strokes form one angular monogram. */
    const mark = 'M2 11.1H6.8L2 5.8H7.3L9.6 10.2L11.8 5.8H13.7V10.2L16.1 5.8H22L15.6 18.2H9.6L12.3 13.1H12.2C10 16 6.7 17.8 2 18.2V13.1C2 13.1 5 13 6.8 11.1Z';
    const line = 'M2 8.4H7.1L9.6 13.1L12 8.4H13.7V13.1L16.1 8.4H22L15.6 15.6H9.6L12.3 12.7H12.2C10 14.6 6.7 15.8 2 16.1';
    icon({ name: 'webflow', src: 'own', keys: 'webflow, web design, website, cms, builder, visual, development, logo', parts: [
      { line, body: mark }, { style: 'solid', tones: ['normal'], solid: mark },
      { style: 'solid', tone: 2, tones: ['duotone'], solid: 'M2 5.8H7.3L9.6 10.2L11.8 5.8H13.7V10.2L16.1 5.8H22L18.8 12.1H13.7V10.3L12.3 13.1H9.6L7.5 9.1H2Z' }
    ] });
  }
  {
    /* Polars' bar-built fish, with the rising back and tapering tail. */
    const heights = [2,3,4,5,6,7,8,9,10,10,9,8,7,6,5,4,3,2,1,1];
    const bar = (i, top) => { const h=heights[i], x=2+i*1.02, y=12-h/2, cut=y+h/2; const y1=top?y:cut, y2=top?cut:y+h; return `M${x} ${y1}Q${x} ${y1-.12} ${x+.12} ${y1-.12}H${x+.34}Q${x+.46} ${y1-.12} ${x+.46} ${y1}V${y2-.12}Q${x+.46} ${y2} ${x+.34} ${y2}H${x+.12}Q${x} ${y2} ${x} ${y2-.12}Z`; };
    const bars = heights.map((_,i) => bar(i,false)).join(''), tops = heights.map((_,i) => bar(i,true)).join('');
    const spine = 'M2.2 12.2C6 9.4 11 8.1 15.1 9.3C18.3 10.1 20.2 11 22 12C20 13 18 14.2 15.1 14.8C10.8 15.9 6.2 14.4 2.2 12.2Z';
    icon({ name: 'polars', src: 'own', keys: 'polars, dataframe, data, analytics, fish, columnar, query, logo', parts: [
      { line: bars, body: bars }, { style: 'solid', tones: ['normal'], solid: bars+tops },
      { style: 'solid', tone: 1, tones: ['duotone'], solid: bars },
      { style: 'solid', tone: 2, tones: ['duotone'], solid: tops }
    ] });
  }
  {
    /* TensorFlow's three-piece angular T, with the central stem and split crossbar. */
    const left = 'M2 7.2L7.5 4.1V20L4.2 18.1V9.1Z';
    const right = 'M13 4L22 9.2V13L16.3 9.7V15L13 13.1Z';
    const stem = 'M8.2 5.1L11.8 3V22L8.2 19.9Z';
    const line = left+right+stem;
    icon({ name: 'tensorflow', src: 'own', keys: 'tensorflow, machine learning, neural, artificial intelligence, model, data, framework, logo', parts: [
      { line, body: line }, { style: 'solid', tones: ['normal'], solid: left+right+stem },
      { style: 'solid', tone: 2, tones: ['duotone'], solid: right }
    ] });
  }
}
