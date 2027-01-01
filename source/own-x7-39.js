/* Typographic signs and figures, drawn from the real marks (still icons, 16 styles). */
{
  /* registered: circle with a capital R inside; the R is a hole in solid normal and strong in solid duo */
  const ring = C(12, 12, 9.25);
  const disc = C(12, 12, 10);
  const r = 'M9 7 H12.5 A2.5 2.5 0 0 1 12.5 12 L15.2 17 H12.8 L11.1 13.4 V17 H9 Z' +
    'M11.1 8.5 H12.5 A1 1 0 0 1 12.5 10.5 H11.1 Z';
  icon({
    name: 'registered', src: 'own',
    keys: 'registered, trademark, copyright, legal, sign, letter r, circle, brand',
    parts: [
      { line: ring, body: ring, solid: disc + r },
      { style: 'line', fill: r, tone: 2 },
      { style: 'solid', tones: ['duotone'], solid: r, tone: 2 }
    ]
  });
}
{
  /* trademark: geometric sans T and M, no enclosing circle */
  const t = 'M2.5 3 H8.5 V6.6 H7.2 V21 H3.8 V6.6 H2.5 Z';
  const m = 'M12.2 3 H15.6 L16.85 6.09 L18.1 3 H21.5 V21 H18.1 V11.41 L16.85 14.49 L15.6 11.41 V21 H12.2 Z';
  icon({
    name: 'trademark', src: 'own',
    keys: 'trademark, brand, legal, letters, t, m, sign, mark, symbol',
    parts: [
      { line: t, body: t, solid: t },
      { line: m, body: m, solid: m, tone: 2 }
    ]
  });
}
