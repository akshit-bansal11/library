{
  const add = (name, keys, ...parts) => icon({ name, src: 'own', keys, parts: parts.flat() });

  { /* Two halves of a hexagon ring, offset at the seams. */
    const a = 'M2 12C2 12.4 2.11 12.76 2.29 13.08L5.79 19.15C6.15 19.76 6.69 20.27 7.38 20.48C8.68 20.92 10.09 20.38 10.77 19.22L11.6 17.74L8.28 11.96L11.82 5.86L12.65 4.42C12.9 3.99 13.23 3.62 13.62 3.34H8.21C7.27 3.34 6.37 3.84 5.9 4.67L2.29 10.92C2.11 11.24 2 11.6 2 12Z';
    const b = 'M22 12C22 11.6 21.89 11.24 21.71 10.92L18.17 4.78C17.49 3.59 16.08 3.08 14.78 3.52C14.09 3.73 13.55 4.24 13.19 4.85L12.36 6.22L15.72 12L12.18 18.1L11.35 19.58C11.1 20.01 10.77 20.38 10.38 20.66H15.83C16.77 20.66 17.67 20.16 18.14 19.33L21.75 13.08C21.89 12.76 22 12.4 22 12Z';
    const al = 'M2.75 12L6.55 5.15C6.9 4.5 7.5 4.1 8.25 4.1H12L7.4 12L10.75 17.75L10.1 18.9C9.5 19.8 8.6 20.1 7.6 19.75C7.1 19.55 6.75 19.25 6.45 18.75L3 12.7Z';
    const bl = 'M21.25 12L17.45 18.85C17.1 19.5 16.5 19.9 15.75 19.9H12L16.6 12L13.25 6.25L13.9 5.1C14.5 4.2 15.4 3.9 16.4 4.25C16.9 4.45 17.25 4.75 17.55 5.25L21 11.3Z';
    add('workos', 'workos, authentication, sso, enterprise, identity, login, developers, hexagon',
      { line: al, body: al }, { line: bl, body: bl, tone: 2 }, { style: 'solid', solid: a }, { style: 'solid', solid: b, tone: 2 });
  }

  { /* The wordmark's heavy x, its upper right arm split off. */
    const main = 'M3.5 4H8L12 9.6L20 20.5H15.5L12 15.6L8.5 20.5H4L9.7 12.4Z';
    const arm = 'M15.8 4H20.5L15.2 11.4C13.9 9.8 13.6 7.4 15.8 4Z';
    add('xstate', 'xstate, state, machines, statecharts, stately, javascript, logic, actors',
      { line: 'M4.9 4.75H7.6L19 19.75H15.9L12 14.35L8.1 19.75H5.4L10.6 12.5Z', body: main },
      { line: 'M16.2 4.75H19.05L15.25 10.1C14.7 8.9 14.8 7.2 16.2 4.75Z', body: arm, tone: 2 },
      { style: 'solid', solid: main }, { style: 'solid', solid: arm, tone: 2 });
  }

  { /* Two bars joined by a slanted link. */
    const top = 'M2 4.18H22V9.92L9.78 14.08H2L15.38 9.92H2Z';
    const low = 'M9.85 14.08H22V19.82H2V14.08Z';
    const a = s => P([[2.75, 4.95], [21.25, 4.95], [21.25, 9.4], [9.65, 13.35], [6.9, 13.35], [14.5, 9.15], [2.75, 9.15]], 0);
    const b = s => box(2.75, 14.85, 21.25, 19.05, s ? 0 : .4);
    add('zeabur', 'zeabur, deploy, hosting, cloud, platform, services, letter, z',
      { line: a, body: a, tone: 2 }, { line: b, body: b }, { style: 'solid', solid: top, tone: 2 }, { style: 'solid', solid: low });
  }

  { /* The z between its two square brackets. */
    const z = 'M12.56 9.87H7.73V7.72H14.72L19.49 6.16L11.48 14.18H16.33V16.33H9.34L4.57 17.84Z';
    const left = 'M2 7.72H6.78V9.87H4.15V14.18H7.38L5.23 16.33H2Z';
    const right = 'M19.85 9.87H16.62L18.77 7.72H22V16.33H17.22V14.18H19.85Z';
    add('zig', 'zig, language, programming, compiler, systems, developer, brackets, code',
      { line: 'M8.5 8.6H14.9L18 7.6L10.4 15.2L6 16.6L10.8 9.1H8.5Z', body: z, tone: 2 },
      { line: 'M2.75 8.45H6M2.75 8.45V15.6H5.6M21.25 8.45H18.4M21.25 8.45V15.6H18' },
      { style: 'solid', solid: z, tone: 2 }, { style: 'solid', solid: left + right });
  }

  { /* The cut stone with slanting facets. */
    const out = 'M17.91 4.06H6.26L2 8.3L11.66 19.94L12.43 19.07L22 8.34Z';
    const inner = 'M6.67 5.06H17.48L20.65 8.37L11.69 18.41L3.35 8.37Z';
    const bands = 'M13.48 5.06L4.69 10.13L3.33 8.43L9.21 5.03ZM19.74 7.42L8.05 14.18L6.52 12.27L15.58 7.04L15.41 6.75L17.82 5.36ZM13.86 16.04H9.62L7.71 13.69H13.13V13.36H16.23Z';
    const line = s => P([[6.55, 4.75], [17.6, 4.75], [21.05, 8.35], [11.7, 19], [2.9, 8.4]], s ? 0 : .3);
    add('zod', 'zod, typescript, schema, validation, types, parsing, library, gem',
      { line, body: line }, { line: 'M4.3 10L12.8 5M7.4 13.4L18.3 6.9M9.8 15H14.6', tone: 2 },
      { style: 'solid', solid: out + inner }, { style: 'solid', solid: bands, tone: 2 });
  }

  { /* The sign before the wordmark: the leaning l and its round foot. */
    const l = 'M3.5 5.5H12C13.5 5.5 14.2 7 13.6 8.4L9 16.4C8.4 17.5 9.2 18.3 10.2 18.3H6C3.8 18.3 2.6 16.2 3.6 14.4L7.2 8.2L3.6 6.8C2.8 6.4 2.9 5.5 3.5 5.5Z';
    const foot = 'M14.4 10.2C17.6 9.6 18 13.5 16.4 14C19 13.6 19.8 14.8 20 15.8L21.5 18.5H10.2C12 18.3 13 16 13 14.5C13 12.5 13.2 10.7 14.4 10.2Z';
    const eye = C(15.9, 12.6, .75);
    add('zyft', 'zyft, shopping, deals, prices, retail, savings, letter, sign',
      { line: l, body: l }, { line: foot, body: foot, tone: 2 }, { fill: eye, style: 'line', tone: 2 },
      { style: 'solid', solid: l }, { style: 'solid', solid: foot + eye, tone: 2 });
  }
}
