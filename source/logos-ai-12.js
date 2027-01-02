{
  const add = (name, keys, ...parts) => icon({ name, src: 'own', keys, parts: parts.flat() });

  { /* Two square brackets with a slash between them, scaled to fill 2 to 22. */
    const S = ([x, y]) => [12 + (x - 12) * .8333, 12 + (y - 12) * .8333];
    const brk = P([[4.71, 6.24], [4.71, 3.5], [0, 3.5], [0, 20.48], [4.71, 20.48], [4.71, 17.74], [2.94, 17.74], [2.94, 6.24]].map(S))
      + P([[20.87, 3.5], [19.29, 3.5], [19.29, 6.24], [21.07, 6.24], [21.07, 17.74], [19.29, 17.74], [19.29, 20.48], [24, 20.48], [24, 3.5]].map(S));
    const slash = P([[13.22, 3.5], [12.67, 6.58], [9.62, 6.58], [10.16, 3.5]].map(S))
      + P([[14.4, 8.4], [12.26, 20.48], [9.21, 20.48], [11.34, 8.4]].map(S));
    add('codeflicker', 'codeflicker, code, coding, ide, developer, brackets, slash, programming',
      { fill: brk, body: brk, style: 'line' },
      { fill: slash, style: 'line', tone: 2 },
      { style: 'solid', solid: brk + slash },
      { style: 'solid', tones: ['duotone'], solid: slash, tone: 2 });
  }
}
