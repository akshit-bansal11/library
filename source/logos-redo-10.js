/* Second drawings of the six measured marks in TASK-redo.txt. */
{
  // Sequelize: the large hexagonal frame and the offset cluster of cube faces.
  {
    const hex = r => P([[0, -1], [.866, -.5], [.866, .5], [0, 1], [-.866, .5], [-.866, -.5]].map(([x, y]) => [12 + x * r, 12 + y * r]));
    const ring = hex(9.25);
    /* Each face of the inner cube is four small cubes, with a gap between them. */
    const [t, ur, lr, b, ll, ul, m] = [[12, 5.75], [17.41, 8.875], [17.41, 15.125], [12, 18.25], [6.59, 15.125], [6.59, 8.875], [12, 12]];
    const cubes = [[ul, t, ur, m], [m, ur, lr, b], [ul, m, b, ll]].map(([p, q, r, s]) => {
      const at = (u, v) => [0, 1].map(k => (p[k] * (1 - u) + q[k] * u) * (1 - v) + (s[k] * (1 - u) + r[k] * u) * v);
      return [[0, 0], [1, 0], [0, 1], [1, 1]].map(([i, j]) => {
        const c = [at(i / 2, j / 2), at((i + 1) / 2, j / 2), at((i + 1) / 2, (j + 1) / 2), at(i / 2, (j + 1) / 2)];
        const mid = at((2 * i + 1) / 4, (2 * j + 1) / 4);
        return P(c.map(([x, y]) => [mid[0] + (x - mid[0]) * .7, mid[1] + (y - mid[1]) * .7]));
      }).join('');
    }).join('');
    icon({ name: 'sequelize', src: 'own', keys: 'sequelize, database, cube, stack, isometric, orm, storage, logo', parts: [
      { line: ring, body: ring, solid: hex(10) + hex(8) },
      { tone: 2, style: 'line', fill: cubes },
      { tone: 2, style: 'solid', solid: cubes }
    ] });
  }

  // Shiki: the block S cuts across its three bars; the colored overlaps remain separate.
  {
    const bars = [
      'M2 5.61H22V10.5H2Z',
      'M13.43 2H18.32V22H13.43Z',
      'M18.32 2H19.64C21 2 22 3.42 22 5.5V5.61H18.32Z'
    ];
    const s = 'M10.23 12.86C10.2 12.44 10.04 12.11 9.75 11.87C9.47 11.63 9.05 11.51 8.48 11.51C7.53 11.51 6.9 11.86 6.9 12.5C6.89 12.66 6.92 12.8 6.98 12.93C7.16 13.16 7.63 13.45 8.65 13.75L9.72 13.98C12.45 14.55 13.79 15.92 13.79 17.97C13.78 20.45 11.85 21.96 8.5 21.96C5.04 21.96 2.95 20.27 2.88 17.23H6.24C6.3 18.43 7.06 19.06 8.45 19.06C9.55 19.06 10.18 18.64 10.18 17.97C10.18 17.32 9.68 17.02 8.22 16.7L6.93 16.42C4.48 15.88 3.21 14.7 3.21 12.76C3.21 10.23 5.29 8.61 8.48 8.61C11.63 8.61 13.55 10.17 13.61 12.86Z';
    const parts = [];
    bars.forEach((d, i) => parts.push({ line: d, body: d, solid: d, tone: i === 1 ? 2 : 1 }));
    parts.push({ line: s, body: s, fill: s, solid: s, tone: 2 });
    icon({ name: 'shiki', src: 'own', keys: 'shiki, letter s, bars, code, language, block, stripe, logo', parts });
  }
}

{
  // SST: two interlocking, slanted band forms with the central cross gaps intact.
  {
    const upper = 'M4.7 4.31H18.32Q18.95 4.31 18.61 4.9L16.87 7.67H8.6Q8.2 7.67 7.98 8.02L5.56 11.83H3.15Q2 11.83 2 10.68V8.62L4.32 4.94Q4.54 4.55 4.7 4.31Z';
    const middle = 'M8.6 8H20.9Q22 8 22 9.11V11.46Q22 12.08 21.54 12.8L20.16 15.1Q19.86 15.62 18.65 15.62H5.97L8.1 12.3Q8.28 12.02 8.6 12.02H17.66L18.9 10.1Q19.04 9.8 18.65 9.8H7.45Z';
    const lower = 'M7.3 16.39H20.12Q20.57 16.39 20.49 16.9L18.65 19.69H6.54Q5.68 19.69 6.1 18.8Z';
    const paths = [upper, middle, lower];
    icon({ name: 'sst', src: 'own', keys: 'sst, bands, interlock, slant, framework, stack, cloud, logo', parts: paths.flatMap((d, i) => [
      { line: d, body: d, tone: i === 1 ? 2 : 1 },
      { solid: d, tone: i === 1 ? 2 : 1 }
    ]) });
  }

  // Stimulus: three routed rails, with the center branches and open terminal ends preserved.
  // SurrealDB: a hexagonal frame around one continuous angular S path.
  {
    const frame = 'M12 2L20.57 6.74V17.26L12 22L3.43 17.26V6.74Z';
    const maze = 'M5.33 7.79L12 4.1L18.67 7.79V13.05L11.05 8.84L9.14 8.84L18.67 14.11V16.21L12 19.89L5.33 16.21V10.95L12.95 15.16L14.86 15.16L5.33 9.89Z';
    const core = 'M7.24 8.84L12 6.21L16.76 8.84V9.9L12 7.26L9.14 8.84L17.71 14.63V15.68L12 18.84L6.29 15.68V12.53L12 15.68L14.86 14.11L7.24 9.89Z';
    const rim = 'M12 2.5L20.5 7.25V16.75L12 21.5L3.5 16.75V7.25Z', zig = 'M16.25 9.75L12 7.25L7.75 9.75L16.25 14.25L12 16.75L7.75 14.25';
    icon({ name: 'surrealdb', src: 'own', keys: 'surrealdb, hexagon, spiral, letter s, database, maze, angular, logo', parts: [
      { line: rim, body: rim, solid: rim, width: 3 }, { tone: 2, line: zig, solid: zig, width: 3 }
    ] });
  }

  // TanStack: the oval field, palm, trunk, and three stacked waves.
  {
    const oval = 'M12 2C17.52 2 19.64 5.42 19.64 12C19.64 18.58 17.52 22 12 22C6.48 22 4.36 18.58 4.36 12C4.36 5.42 6.48 2 12 2Z';
    const palm = 'M12.15 7.28C11.97 6.67 11.64 6.11 11.14 5.67C10.83 5.39 10.48 5.17 10.1 5.02C9.42 4.75 8.88 5.64 9.42 6.12L11.41 7.92C10.76 7.48 9.98 7.22 9.14 7.22C8.67 7.22 8.23 7.29 7.82 7.44C7.12 7.67 7.31 8.71 8.05 8.71H10.82C10.21 8.83 9.63 9.1 9.14 9.54C8.84 9.81 8.58 10.14 8.39 10.51C8.06 11.15 8.88 11.78 9.42 11.3L11.66 9.28L11.49 14.83L12.77 14.83L12.6 9.25L14.87 11.29C15.41 11.78 16.24 11.16 15.9 10.5C15.71 10.15 15.47 9.81 15.15 9.53C14.67 9.09 14.09 8.83 13.47 8.71H16.25C16.98 8.71 17.17 7.67 16.48 7.43C16.05 7.29 15.61 7.22 15.16 7.22C14.32 7.22 13.54 7.48 12.88 7.92L14.87 6.12C15.41 5.64 14.87 4.75 14.19 5.02C13.82 5.17 13.46 5.38 13.15 5.67C12.66 6.11 12.32 6.67 12.15 7.28Z';
    const waves = 'M7.38 15.15C8.1 15.15 8.49 14.95 8.81 14.8C9.08 14.66 9.29 14.55 9.77 14.55C10.24 14.55 10.45 14.66 10.72 14.8C11.04 14.95 11.43 15.15 12.15 15.15C12.86 15.15 13.25 14.95 13.57 14.8C13.84 14.66 14.05 14.55 14.53 14.55C15 14.55 15.21 14.66 15.48 14.8C15.8 14.95 16.19 15.15 16.91 15.15V16.2C16.19 16.2 15.8 16 15.48 15.85C15.21 15.71 15 15.6 14.53 15.6C14.05 15.6 13.84 15.71 13.57 15.85C13.25 16 12.86 16.2 12.15 16.2C11.43 16.2 11.04 16 10.72 15.85C10.45 15.71 10.24 15.6 9.77 15.6C9.29 15.6 9.08 15.71 8.81 15.85C8.49 16 8.1 16.2 7.38 16.2Z M7.38 16.57C8.1 16.57 8.49 16.77 8.81 16.92C9.08 17.06 9.29 17.17 9.76 17.17C10.24 17.17 10.45 17.06 10.72 16.92C11.04 16.77 11.43 16.57 12.15 16.57C12.86 16.57 13.25 16.77 13.57 16.92C13.84 17.06 14.05 17.17 14.53 17.17C15 17.17 15.21 17.06 15.48 16.92C15.8 16.77 16.19 16.57 16.91 16.57V17.61C16.19 17.61 15.8 17.81 15.48 17.96C15.21 18.1 15 18.21 14.53 18.21C13.81 18.21 13.42 18.01 13.1 17.86C12.83 17.72 12.62 17.61 12.15 17.61C11.67 17.61 11.46 17.72 11.19 17.86C10.87 18.01 10.48 18.21 9.76 18.21C9.05 18.21 8.66 18.01 8.34 17.86C8.07 17.72 7.86 17.61 7.38 17.61Z';
    icon({ name: 'tanstack', src: 'own', keys: 'tanstack, palm, waves, tree, stack, framework, nature, logo', parts: [
      { line: oval, body: oval },
      { tone: 2, style: 'line', fill: palm + waves },
      { style: 'solid', tones: ['normal'], solid: oval + palm + waves },
      { style: 'solid', tones: ['duotone'], solid: oval },
      { style: 'solid', tone: 2, tones: ['duotone'], solid: palm + waves }
    ] });
  }
}
