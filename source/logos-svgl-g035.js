/* Logos drawn from review/ref/geometry on a 24 unit grid. */
{
  const gear = () => {
    const pts = [];
    for (let i = 0; i < 48; i++) {
      const a = -Math.PI / 2 + i * Math.PI / 24;
      const r = i % 2 ? 9.1 : 10;
      pts.push([12 + Math.cos(a) * r, 12 + Math.sin(a) * r]);
    }
    return P(pts);
  };
  const ring = 'M12 4.6A7.4 7.4 0 1 0 12 19.4A7.4 7.4 0 1 0 12 4.6Z';
  const rustR = 'M8.1 7.1H13.2C16.2 7.1 17.8 8.7 17.8 11.1C17.8 12.8 16.9 14 15.4 14.6L18.2 18.9H14.1L11.8 15.1H11.7V18.9H8.1Z M11.7 10.1V12.4H13.1C14 12.4 14.5 12 14.5 11.2C14.5 10.5 14 10.1 13.1 10.1Z';
  icon({ name: 'rust', src: 'own', keys: 'rust, gear, cog, code, programming, language, developer, brand', parts: [
    { line: (s,b) => gear(), body: (s,b) => gear(), solid: gear() + ring },
    { tone: 2, line: rustR, fill: rustR, solid: rustR }
  ]});
}
{
  const outer = 'M12.8 3.1C17.8 2.5 21.1 6.3 21.8 9.2C22.5 12.1 20.9 15.6 18.4 18.2C16.2 20.6 12.2 22 8.8 21.6C5.4 21.2 2.8 18.5 2.3 15.3C1.7 11.7 3.1 8.1 5.8 5.5C7.8 3.6 10.3 2.9 12.8 3.1Z';
  const inner = 'M7.2 8.2C9.5 6.2 13.4 5.7 16.6 7.1C18.4 7.9 19.6 9.6 19.4 11.4C19.1 14.1 16.7 16.7 14.1 17.8C11.4 19 8.2 18.2 6.7 16.2C5.1 14 5.4 10.2 7.2 8.2Z';
  const eye = 'M13.2 4.2C15.1 4 17.1 4.8 18.3 6.2C17.5 6.9 16.8 7.8 16.2 8.7C14.5 7.7 12.7 7 10.9 6.3C11.5 5.3 12.3 4.6 13.2 4.2Z';
  const sparkle = 'M8.1 13.2C9.3 14.4 10.5 15.3 11.9 15.9C11.2 17.8 10.8 19.6 11 21.1C8.1 20.8 5.6 18.8 4.8 16.3C5.7 15 6.8 14 8.1 13.2Z';
  icon({ name: 'rxjs', src: 'own', keys: 'rxjs, reactive, javascript, stream, observables, code, programming, brand', parts: [
    { line: outer, body: outer, solid: outer },
    { tone: 2, line: inner, body: inner, solid: inner },
    { tone: 2, line: eye, body: eye, solid: eye },
    { line: sparkle, body: sparkle, solid: sparkle }
  ]});
}
{
  const strokes = [
    'M2 9.8L5.9 4.7L7.2 5.7L4.5 9.2L12.1 4.8L13 6.2L5.8 12.7L2.7 10.8Z',
    'M6.1 12.4L15.8 7L16.7 8.5L9.5 14.8L20 9L20.8 10.5L10 17.2Z',
    'M10 17.5L21.9 11L22 15.1L18.7 20.3L17.2 19.3L19.1 16.7L10 21.9L8.9 20.4L14.1 15.7L5 20.9L3.8 19.3Z'
  ];
  icon({ name: 'sanity', src: 'own', keys: 'sanity, content, studio, zigzag, editor, code, platform, brand', parts: [
    ...strokes.map((p,i) => ({ line: p, body: p, solid: p, tone: i===1 ? 2 : 1 }))
  ]});
}
{
  const s = 'M18.9 8.6C19 6.9 16.5 5 14.2 3.4C11.6 1.7 8.5 2.8 6.6 3.8C4.1 5.1 2.5 7.5 2.1 10.5C1.8 13.1 2.6 15.7 4.1 17.4C5.5 19.2 7.5 20.4 10.1 21.2C13.3 22.2 16.2 21.6 18.3 20.2C20.2 19 21.5 17.3 22 15.3C20 16.5 18.8 17.1 17.3 17.4C19 16.3 20.1 15.2 20.8 13.7C19.7 14.4 18.6 14.8 17.5 14.9C19 13.5 19.8 12 20 10.5C18.9 11.5 17.6 12.1 16 12.4C18 11.5 18.9 10.2 18.9 8.6Z';
  const a = 'M7.5 17.8C8.6 16 9.3 14.2 10.2 12.7C11.2 11 12.6 10.3 13.8 11.4C14.7 12.3 14.5 14 13.5 15.5C12.6 16.9 11.1 18 9.5 18.2C8.6 18.3 7.7 18 7.5 17.8Z';
  icon({ name: 'sass', src: 'own', keys: 'sass, stylesheet, css, script, web, design, language, brand', parts: [
    { line: s, body: s, solid: s + a },
    { tone: 2, line: a, fill: a, solid: a, tones: ['duotone'] },
    { tone: 2, line: a, fill: a, tones: ['normal'] }
  ]});
}
{
  const r1 = 'M5.85 2H18.15V6.62C18.15 7.9 15.4 8.3 12 8.55C8.6 8.8 5.85 9.2 5.85 9.69Z';
  const r2 = 'M5.85 8.15C5.85 8.9 8.6 9.3 12 9.55C15.4 9.8 18.15 10.2 18.15 11.23V14.31C18.15 13.1 15.4 12.8 12 12.55C8.6 12.3 5.85 12.7 5.85 13.08Z';
  const r3 = 'M5.85 14.31C5.85 13.7 8.6 13.3 12 13.05C15.4 12.8 18.15 13.2 18.15 14.31V17.38C18.15 18 15.4 18.4 12 18.65C8.6 18.9 5.85 19.3 5.85 20Z';
  icon({ name: 'scala', src: 'own', keys: 'scala, language, code, programming, ribbons, backend, developer, brand', parts: [
    { line: r1, body: r1, solid: r1 },
    { line: r2, body: r2, solid: r2, tone: 2 },
    { line: r3, body: r3, solid: r3 }
  ]});
}
{
  const top = 'M3.35 7L12 2L20.65 7L12 12Z';
  const left = 'M3.35 7L12 12V22L3.35 17Z';
  const right = 'M12 12L20.65 7V17L12 22Z';
  const cube = (x,y) => {
    const topFace = `M${x-2.4} ${y+1.42}L${x} ${y}L${x+2.4} ${y+1.42}L${x} ${y+2.84}Z`;
    const leftFace = `M${x-2.4} ${y+1.42}L${x} ${y+2.84}V${y+5.64}L${x-2.4} ${y+4.24}Z`;
    const rightFace = `M${x} ${y+2.84}L${x+2.4} ${y+1.42}V${y+4.24}L${x} ${y+5.64}Z`;
    return [topFace,leftFace,rightFace];
  };
  const centers = [[12.1,5.32],[8.9,7.09],[15.1,7.16],[12.1,8.92],[11.9,9.16],[8.9,10.92],[15.1,10.99],[12.1,12.76]];
  icon({ name: 'sequelize', src: 'own', keys: 'sequelize, database, orm, javascript, cube, data, code, brand', parts: [
    { line: top, body: top, solid: top }, { line: left, body: left, solid: left, tone: 2 }, { line: right, body: right, solid: right },
    ...centers.flatMap((p,i) => cube(...p).map((face,j) => ({ line: face, body: face, solid: face, tone: (i+j)%3===0 ? 2 : 1 })))
  ]});
}


