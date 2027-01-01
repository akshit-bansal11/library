/* Redrawn project marks from review/ref/geometry on the shared 24 grid. */
{
  const ring = 'M12 4.29C17.52 4.29 22 7.29 22 10.98C22 14.69 17.52 17.68 12 17.68C6.48 17.68 2 14.69 2 10.98C2 7.29 6.48 4.29 12 4.29ZM13.53 6.91C9.33 6.91 5.93 8.96 5.93 11.49C5.93 14.01 9.33 16.07 13.53 16.07C17.73 16.07 20.83 14.66 20.83 11.49C20.83 8.31 17.73 6.91 13.53 6.91Z';
  const r = 'M10.24 8.45H17.09C19.1 8.45 20.21 9.55 20.21 11.47C20.21 13.16 18.91 14.56 17.23 14.66L21.28 19.71H17.42L15.62 16.33C15.45 16.03 15.25 15.76 15.02 15.51C14.91 15.38 14.74 15.3 14.57 15.3H13.65V19.71H10.24Z M13.68 10.89V12.8H15.75C16.28 12.8 16.7 12.38 16.7 11.83C16.7 11.3 16.28 10.89 15.75 10.89Z';
  icon({ name: 'r', src: 'own', keys: 'r, language, programming, statistics, letter, code, logo', parts: [
    { line: ring, body: ring, solid: ring + r },
    { line: r, body: r, tone: 2, solid: r }
  ] });
}
{
  const outer = 'M13.43 2H10.57C7.42 2 4.86 4.56 4.86 7.71V16.29C4.86 19.44 7.42 22 10.57 22H13.43C16.58 22 19.14 19.44 19.14 16.29V7.71C19.14 4.56 16.58 2 13.43 2Z';
  const arrow = 'M13.64 15.07C13.92 14.79 14.37 14.79 14.65 15.07C14.93 15.35 14.93 15.8 14.65 16.08L12.51 18.22C12.37 18.35 12.19 18.43 12 18.43C11.81 18.43 11.63 18.35 11.49 18.22L9.35 16.08C9.07 15.8 9.07 15.35 9.35 15.07C9.63 14.79 10.08 14.79 10.36 15.07L11.29 15.99V8.01L10.36 8.93C10.08 9.21 9.63 9.21 9.35 8.93C9.07 8.65 9.07 8.2 9.35 7.92L11.49 5.78C11.63 5.65 11.81 5.57 12 5.57C12.19 5.57 12.37 5.65 12.51 5.78L14.65 7.92C14.92 8.2 14.92 8.65 14.64 8.93C14.37 9.2 13.92 9.21 13.64 8.93L12.71 8.01V15.99Z';
  icon({ name: 'react-wheel-picker', src: 'own', keys: 'react, wheel, picker, scroll, select, arrow, control', parts: [
    { line: outer, body: outer, solid: outer + arrow },
    { fill: arrow, tone: 2, solid: arrow, tones: ['duotone'], style: 'line' }
  ] });
}
{
  /* Three layers: the top one with its three marks, the two below as their front edges. */
  const top = P([[3.5, 7.5], [12, 2.5], [20.5, 7.5], [12, 12.5]]);
  const marks = 'M7.2 7.5a1.5 .9 0 1 0 3 0a1.5 .9 0 1 0 -3 0Z' + P([[12.5, 5], [14, 6.9], [11, 6.8]]) + P([[12, 8.3], [14.8, 7.9], [13.3, 9.6]]);
  const layers = L([3.5, 11.6], [12, 16.6], [20.5, 11.6]) + L([3.5, 15.7], [12, 20.7], [20.5, 15.7]);
  icon({ name: 'redis', src: 'own', keys: 'redis, database, cache, stack, server, storage, logo', parts: [
    /* The side of the middle layer is soft in duo. */
    { line: top, fill: (s, b) => b ? top + marks : '', body: top + P([[3.5, 11.6], [12, 16.6], [20.5, 11.6], [20.5, 15.7], [12, 20.7], [3.5, 15.7]]) },
    { style: 'line', tone: 2, fill: (s, b) => b ? '' : marks },
    { style: 'solid', solid: top + marks },
    { style: 'solid', tones: ['duotone'], tone: 2, solid: marks },
    { tone: 2, line: layers, solid: layers, width: 2.2 }
  ] });
}
{
  const tile = 'M13.49 2.35C12.55 1.88 11.45 1.88 10.51 2.35L3.84 5.69C2.71 6.25 2 7.4 2 8.67V15.33C2 16.6 2.71 17.75 3.84 18.31L10.51 21.65C11.45 22.12 12.55 22.12 13.49 21.65L20.16 18.31C21.29 17.75 22 16.6 22 15.33V8.67C22 7.4 21.29 6.25 20.16 5.69Z';
  const hole = 'M12 5.33C13.84 5.33 15.33 6.83 15.33 8.67V15.33C15.33 17.17 13.84 18.67 12 18.67C10.16 18.67 8.67 17.17 8.67 15.33V8.67C8.67 6.83 10.16 5.33 12 5.33Z';
  const dot = 'M12 7C12.92 7 13.67 7.75 13.67 8.67C13.67 9.59 12.92 10.33 12 10.33C11.08 10.33 10.33 9.59 10.33 8.67C10.33 7.75 11.08 7 12 7Z';
  icon({ name: 'refine', src: 'own', keys: 'refine, framework, hexagon, keyhole, dot, development, logo', parts: [
    { line: tile, body: tile, solid: tile + hole },
    { line: dot, body: dot, tone: 2, solid: dot }
  ] });
}
