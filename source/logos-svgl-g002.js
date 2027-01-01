/* Adobe tile logos, redrawn on the 24-unit grid from the supplied geometry. */
{
  const tileLine = (s, b) => box(b ? 3.25 : 2.75, b ? 3.25 : 2.75, b ? 20.75 : 21.25, b ? 20.75 : 21.25, s ? 0 : 3);
  const tileBody = tileLine;
  const tileSolid = (s) => box(2, 2.25, 22, 21.75, s ? 0 : 3.5);
  const tileHole = (s) => box(2.66, 2.84, 21.41, 21.16, s ? 0 : 2.8);
  const cp = 'M11.5 15.7Q10.9 16.1 9.9 16.1Q5.85 16.1 5.85 11.4Q5.85 6.65 10.1 6.65Q11.1 6.65 11.55 6.9L11.55 8.25Q10.9 7.9 10.1 7.9Q7.4 7.9 7.4 11.35Q7.4 14.75 10.1 14.75Q10.9 14.75 11.5 14.5Z M14.15 10.5Q14.8 10.35 15.1 10.35Q18.1 10.35 18.1 12.45Q18.1 15.95 14.6 15.95Q14.4 15.95 14.15 15.9L14.15 18.1L12.65 18.2L12.65 9.65Q13.2 9.4 14.15 9.2ZM14.15 11L14.15 14.75Q14.5 14.85 14.65 14.85Q16.55 14.85 16.55 12.5Q16.55 10.4 14.9 10.4Q14.5 10.4 14.15 10.5Z';
  const tileParts = mark => [
    { line: tileLine, body: tileBody },
    { tone: 2, style: 'line', fill: mark },
    { style: 'solid', solid: (s) => tileSolid(s) + tileHole(s) },
    { tone: 2, style: 'solid', solid: mark }
  ];
  {
    const mark = cp;
    icon({ name: 'captivate', src: 'own', keys: 'adobe, captivate, cp, authoring, course, learning, tile, logo, logo, brand, company, icon, symbol', parts: tileParts(mark) });
  }
  {
    const mark = cp;
    icon({ name: 'captivate-prime', src: 'own', keys: 'adobe, captivate, prime, cp, learning, manager, course, tile, logo, brand, company, icon, symbol', parts: tileParts(mark) });
  }
  {
    const tileLine = (s, b) => box(b ? 3.25 : 2.75, b ? 3.25 : 2.75, b ? 20.75 : 21.25, b ? 20.75 : 21.25, s ? 0 : 3);
    const tileBody = tileLine;
    const tileSolid = (s) => box(2, 2.25, 22, 21.75, s ? 0 : 4.15);
    const tileHole = (s) => box(2.66, 2.84, 21.41, 21.16, s ? 0 : 3.45);
    const mark = 'M11.8 14.35L11.8 15.75Q10.9 16.15 9.85 16.15Q5.25 16.15 5.25 11.65Q5.25 7.1 10.1 7.1Q11.1 7.1 11.9 7.4L11.9 8.95Q11 8.75 10.05 8.75Q6.9 8.75 6.9 11.65Q6.9 14.55 10.05 14.55Q10.95 14.55 11.8 14.35Z M18.5 11.9L18.5 15.9L16.75 16L16.75 15.35Q15.95 16.15 14.55 16.15Q12.25 16.15 12.25 14.05Q12.25 11.75 15.6 11.75L16.75 11.75L16.75 11.55Q16.75 10.55 15.2 10.55Q13.95 10.55 12.75 11.2L12.75 9.65Q14.05 9.2 15.55 9.2Q18.5 9.2 18.5 11.9ZM16.75 13.05L15.85 13.05Q13.95 13.05 13.95 13.95Q13.95 14.85 15.05 14.85Q16.75 14.85 16.75 13.45Z';
    const parts = [
      { line: tileLine, body: tileBody },
      { tone: 2, style: 'line', fill: mark },
      { style: 'solid', solid: (s) => tileSolid(s) + tileHole(s) },
      { tone: 2, style: 'solid', solid: mark }
    ];
    icon({ name: 'capture', src: 'own', keys: 'adobe, capture, ca, camera, assets, color, tile, logo, logo, brand, company, icon, symbol', parts });
  }
  {
    const mark = 'M10.9 15.95Q6.95 15.95 6.95 11.25Q6.95 6.55 11.15 6.55Q12.05 6.55 12.65 6.8L12.65 8.1Q12 7.85 11.15 7.85Q8.5 7.85 8.5 11.25Q8.5 14.6 11.15 14.6Q12 14.6 12.55 14.4L12.55 15.7Q11.85 15.95 10.9 15.95Z M13.1 10.65Q13 10.65 13 10.5L13 9.35L13.9 9.35L13.9 8.9Q13.9 6.55 15.95 6.55Q16.3 6.55 16.6 6.65L16.6 7.9Q16.3 7.85 16.1 7.85Q15.4 7.85 15.4 8.9L15.4 9.35L16.6 9.35L16.6 10.65L15.4 10.65L15.4 15.9L13.9 16L13.9 10.65Z';
    icon({ name: 'character-animator', src: 'own', keys: 'adobe, character, animator, ch, animation, puppet, tile, logo, logo, brand, company, icon, symbol', parts: tileParts(mark) });
  }
  {
    const mark = 'M12.55 15.65Q11.9 15.95 10.95 15.95Q6.95 15.95 6.95 11.25Q6.95 6.55 11.15 6.55Q12.1 6.55 12.65 6.8L12.65 8.1Q12 7.85 11.15 7.85Q8.5 7.85 8.5 11.25Q8.5 14.6 11.15 14.6Q11.9 14.6 12.55 14.4Z M13.05 9.35L13.9 9.35L13.9 8.9Q13.9 6.55 15.95 6.55Q16.3 6.55 16.6 6.65L16.6 7.9Q16.3 7.85 16.1 7.85Q15.4 7.85 15.4 8.9L15.4 9.35L16.6 9.35L16.6 10.65L15.4 10.65L15.4 15.9L13.9 16L13.9 10.65L13.05 10.65Z';
    icon({ name: 'coldfusion', src: 'own', keys: 'adobe, coldfusion, cf, development, web, server, tile, logo, logo, brand, company, icon, symbol', parts: tileParts(mark) });
  }
  {
    const mark = 'M12.55 15.65Q11.9 15.95 10.95 15.95Q6.95 15.95 6.95 11.25Q6.95 6.55 11.15 6.55Q12.1 6.55 12.65 6.8L12.65 8.1Q12 7.85 11.15 7.85Q8.5 7.85 8.5 11.25Q8.5 14.6 11.15 14.6Q11.9 14.6 12.55 14.4Z M14.65 11.2L14.65 15.9L12.8 16L12.8 6.55L14.65 6.55L14.65 9.8Q15.5 9.25 16.4 9.25Q18.65 9.25 18.65 11.95L18.65 15.9L16.85 16L16.85 12.1Q16.85 10.85 15.75 10.85Q15.1 10.85 14.65 11.2Z';
    icon({ name: 'coldfusion-builder', src: 'own', keys: 'adobe, coldfusion, builder, cf, development, web, server, tile, logo, brand, company, icon, symbol', parts: tileParts(mark) });
  }
}
