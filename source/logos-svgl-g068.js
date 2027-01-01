/* Work and system logos, svgl group g068. */
{
  const add = (name, keys, parts) => icon({ name, src: 'own', keys, parts });
  const fit = (d, k, cx = 12, cy = 12) => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (m, x, y) => n(12 + (x - cx) * k) + ' ' + n(12 + (y - cy) * k));
  const strong = solid => ({ tone: 2, style: 'solid', tones: ['duotone'], solid });
  /* The Office letter tile, cut clear of the sheets behind it. */
  const office = (name, keys, sheets, letter, lines, body, cover) => {
    const tile = s => box(2.3, 11.45, 11.15, 20.35, s ? 0 : 1.8);
    add(name, keys, [
      { style: 'line', line: s => P([[5.8, 11], [5.8, 2.75], [20.95, 2.75], [20.95, 21.25], [11.5, 21.25]], s ? 0 : 2, false) + lines },
      { style: 'line', body, line: tile },
      { style: 'line', tone: 2, line: letter },
      { style: 'solid', solid: sheets },
      { style: 'solid', tone: 2, solid: s => tile(s) + cover }
    ]);
  };

  { /* medusa: hexagonal disc with a round hole */
    const hex = 'M18.9 5.25L14.4 2.65Q12 1.35 9.65 2.65L5.1 5.25Q2.75 6.7 2.75 9.35L2.75 14.6Q2.75 17.3 5.1 18.75L9.6 21.35Q12 22.7 14.4 21.35L18.9 18.75Q21.25 17.3 21.25 14.6L21.25 9.35Q21.3 6.7 18.9 5.25Z';
    const hole = C(12, 12, 4.65), rim = fit(hex, .925);
    add('medusa', 'medusa, commerce, headless, ecommerce, store, open source', [
      { line: rim, body: rim, solid: hex + hole },
      { tone: 2, style: 'line', line: C(12, 12, 5.4) },
      strong('M12 1.65L18.9 5.25Q21.3 6.7 21.25 9.35L21.25 14.6Q21.25 17.3 18.9 18.75L12 22.35L12 16.65C18.2 16.65 18.2 7.35 12 7.35Z')
    ]);
  }

  { /* microsoft: four squares */
    add('microsoft', 'microsoft, windows, squares, company, four, software', [[2, 2, 1], [12.5, 2, 2], [2, 12.5, 2], [12.5, 12.5, 1]].map(([x, y, tone]) => {
      const rim = s => box(x + .75, y + .75, x + 8.75, y + 8.75, s ? 0 : .5);
      return { tone, line: rim, body: rim, solid: s => box(x, y, x + 9.5, y + 9.5, s ? 0 : .6) };
    }));
  }

  { /* azure: the folded A */
    const left = 'M8.67 2.58L14.6 2.58L8.45 20.8Q8.25 21.4 7.55 21.42L2.95 21.42Q1.8 21.25 2.05 20.18L7.77 3.22Q8 2.6 8.67 2.58Z';
    const fold = 'M17.27 14.8L7.88 14.8Q7.2 15.05 7.6 15.55L13.6 21.17Q13.9 21.42 14.26 21.42L19.58 21.42Z';
    const right = 'M8.74 2.58L15.33 2.58Q16 2.65 16.23 3.22L21.95 20.18Q22.15 21.3 21.06 21.42L14.46 21.42Q15.6 21.25 15.35 20.18L9.63 3.22Q9.4 2.65 8.74 2.58Z';
    const rim = fit('M8.67 2.58L15.33 2.58Q16 2.65 16.23 3.22L21.95 20.18Q22.15 21.3 21.06 21.42L14.26 21.42L8.9 16.4L7.55 21.42L2.95 21.42Q1.8 21.25 2.05 20.18L7.77 3.22Q8 2.6 8.67 2.58Z', .93);
    add('microsoft-azure', 'azure, microsoft, cloud, computing, devops, a', [
      { line: rim, body: rim, solid: left },
      { style: 'line', tone: 2, line: 'M14 4.5L8.9 19.4M8.5 15.25L16.5 15.25' },
      { style: 'solid', solid: fold }, { style: 'solid', tone: 2, solid: right }
    ]);
  }

  { /* defender: shield with a curved split */
    const out = 'M12 2C13.71 2 17.14 2.86 19.2 3.43Q20.89 3.85 20.89 5.13L20.89 12.17C20.88 17.26 14.54 22 12 22C9.45 21.75 7.29 19.88 5.68 18.02C4.4 10.07 6.9 6.18 12 2Z';
    const right = 'M20.88 5.82L20.88 12.17C20.88 17.26 14.54 22 12 22Q10 21.8 9.47 20.52C8.58 12.03 11.87 9.34 20.88 5.82Z';
    const rim = fit(out, .925);
    add('microsoft-defender', 'defender, microsoft, security, antivirus, shield, protection', [
      { line: rim, body: rim, solid: out, cuts: [{ d: 'M20.89 5.3C11.9 8.6 8.5 12 9.4 21.4L10.5 21.8C9.5 12.8 12.4 9.7 20.89 6.4Z' }] },
      { tone: 2, style: 'line', line: fit('M20.5 6C12 9.4 8.8 12.2 9.5 20.5', .925) },
      strong(right)
    ]);
  }

  office('microsoft-excel', 'excel, microsoft, spreadsheet, office, cells, x',
    'M5.05 5.35Q5.1 2.05 8.4 2L19.8 2Q21.7 2.05 21.7 3.95L21.7 20.05Q21.7 21.95 19.8 22L9.5 22L9.5 21.1Q11.9 21 11.9 18.7L11.9 9.4L5.05 9.4ZM13 2.75L13 8.65L14.3 8.65L14.3 2.75ZM13 9.9L13 14.6L12.5 15.3L12.5 16L21 16L21 14.7L14.3 14.7L14.3 9.9L21 9.9L21 8.65L13 8.65Z',
    'M4.75 13.75L8.75 18M8.75 13.75L4.75 18', 'M13.4 3L13.4 21M13.4 9L20.5 9M13.4 15L20.5 15',
    'M5.8 2.75L20.95 2.75L20.95 21.25L5.8 21.25Z',
    'M4.55 13.35L5.9 13.35L6.75 14.9L7.6 13.35L8.95 13.35L7.5 15.9L9.05 18.45L7.65 18.45L6.75 16.85L5.85 18.45L4.45 18.45L6 15.9Z');

  office('microsoft-onenote', 'onenote, microsoft, notes, notebook, office, n',
    'M5.05 5.35Q5.1 2.05 8.4 2L19.8 2Q21.7 2.05 21.7 3.95L21.7 6.7Q21.7 8.65 19.8 8.65L18.1 8.65Q16.2 8.7 16.15 10.6L16.15 13.4Q16.1 15.3 14.2 15.35L11.9 15.35L11.9 12.5Q11.5 10.75 9.4 10.7L5.05 10.7ZM17 9.9L21.7 9.7L21.7 13.5Q21.65 15.3 19.9 15.35L17 15.35ZM11.9 16.4L21.7 16.4L21.7 20.2Q21.6 21.95 19.9 22L9.5 22L9.5 21.1Q11.9 21 11.9 18.7Z',
    'M4.9 18L4.9 13.75L8.55 18L8.55 13.75', 'M16 8.9Q16 15.25 11.5 15.25M13.5 16L20.5 16',
    'M5.8 2.75L20.95 2.75L20.95 21.25L5.8 21.25Z',
    'M4.25 18.35L4.25 13.35L5.5 13.35L7.9 16.3L7.9 13.35L9.2 13.35L9.2 18.35L7.95 18.35L5.55 15.4L5.55 18.35Z');
}
