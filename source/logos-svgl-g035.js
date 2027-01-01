/* Logos drawn from review/ref/geometry on a 24 unit grid. */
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
  const r1 = 'M5.85 2H18.15V6.62C18.15 7.9 15.4 8.3 12 8.55C8.6 8.8 5.85 9.2 5.85 9.69Z';
  const r2 = 'M5.85 8.15C5.85 8.9 8.6 9.3 12 9.55C15.4 9.8 18.15 10.2 18.15 11.23V14.31C18.15 13.1 15.4 12.8 12 12.55C8.6 12.3 5.85 12.7 5.85 13.08Z';
  const r3 = 'M5.85 14.31C5.85 13.7 8.6 13.3 12 13.05C15.4 12.8 18.15 13.2 18.15 14.31V17.38C18.15 18 15.4 18.4 12 18.65C8.6 18.9 5.85 19.3 5.85 20Z';
  icon({ name: 'scala', src: 'own', keys: 'scala, language, code, programming, ribbons, backend, developer, brand', parts: [
    { line: r1, body: r1, solid: r1 },
    { line: r2, body: r2, solid: r2, tone: 2 },
    { line: r3, body: r3, solid: r3 }
  ]});
}
