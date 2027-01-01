{
  const add = (name, keys, ...parts) => icon({ name, src: 'own', keys, parts: parts.flat() });

  { /* Three equal dots in a triangle. */
    const dot = (x, y, tone) => [{ line: C(x, y, 3.6), body: C(x, y, 3.6), tone }, { style: 'solid', solid: C(x, y, 4.35), tone }];
    add('asana', 'asana, tasks, projects, work, management, team, planning, dots',
      dot(12, 7.11, 2), dot(6.35, 16.89, 1), dot(17.65, 16.89, 1));
  }

  { /* The mountain of two curved flanks. */
    const a = 'M6.9 11.3C7.15 10.95 7.6 10.95 7.9 11.25C10.5 14 11.35 18.6 9.9 21.65C9.8 21.9 9.65 21.97 9.4 21.97H2.52C2.15 21.97 1.9 21.55 2.05 21.2Z';
    const b = 'M11.53 2.32C11.75 1.93 12.3 1.93 12.47 2.32L21.95 21.2C22.1 21.6 21.8 21.97 21.4 21.97H14.58C14.35 21.97 14.1 21.9 14.04 21.66L10.75 15.08C8.95 11.5 8.8 6.7 11.53 2.32Z';
    const al = 'M7.35 12.35C9.2 14.7 9.9 18.2 9.15 21.2H3Z';
    const bl = 'M12 3.4L21.1 21.2H14.65L11.4 14.75C9.9 11.6 9.9 7.4 12 3.4Z';
    add('atlassian', 'atlassian, jira, confluence, teamwork, software, mountain, collaboration, work',
      { line: al, body: al }, { line: bl, body: bl, tone: 2 }, { style: 'solid', solid: a }, { style: 'solid', solid: b, tone: 2 });
  }

  { /* Three orbits round a nucleus, on a disc. */
    const orbit = (a, rx, ry) => {
      const t = a * Math.PI / 180, x = +(rx * Math.cos(t)).toFixed(3), y = +(rx * Math.sin(t)).toFixed(3);
      return `M${12 - x} ${12 - y}A${rx} ${ry} ${a} 1 0 ${12 + x} ${12 + y}A${rx} ${ry} ${a} 1 0 ${12 - x} ${12 - y}Z`;
    };
    const angles = [5, 65, -55];
    const orbits = angles.map(a => orbit(a, 6.6, 2.5)).join('');
    const rings = angles.map(a => orbit(a, 7, 2.9) + orbit(a, 6.2, 2.1)).join('');
    const core = C(12, 12, 1.15);
    add('atom', 'atom, editor, code, text, github, electron, orbit, developer',
      { line: (s, b) => b ? '' : C(12, 12, 9.25), body: C(12, 12, 9.25) }, { line: (s, b) => b ? angles.map(a => orbit(a, 8.6, 3.2)).join('') : orbits, tone: 2 }, { fill: core, style: 'line', tone: 2 },
      { style: 'solid', solid: C(12, 12, 10), cuts: [{ d: rings + core }] },
      { style: 'solid', tones: ['duotone'], solid: rings + core, tone: 2 });
  }

  { /* Two slanted blocks, each with its own slot. */
    const a = 'M8.96 4.43C9.21 4.03 9.64 3.79 10.12 3.79H13.89C14.36 3.79 14.79 4.03 15.04 4.43L16.85 7.32C17.12 7.76 17.12 8.33 16.85 8.76L10.09 19.57C9.85 19.97 9.42 20.21 8.94 20.21H5.17C4.7 20.21 4.27 19.97 4.02 19.57L2.21 16.67C1.93 16.24 1.93 15.67 2.21 15.24Z';
    const b = 'M16.14 11.69L18.83 11.7C19.3 11.7 19.73 11.94 19.98 12.33L21.79 15.23C22.07 15.67 22.07 16.24 21.79 16.67L19.98 19.57C19.74 19.97 19.3 20.21 18.83 20.21H15.06C14.59 20.21 14.16 19.97 13.91 19.57L12.56 17.42Z';
    const al = 'M9.7 4.75C9.85 4.6 10 4.55 10.2 4.55H13.85C14.1 4.55 14.25 4.65 14.4 4.85L16.2 7.75C16.35 7.95 16.35 8.15 16.2 8.4L9.45 19.15C9.3 19.35 9.15 19.45 8.9 19.45H5.2C5 19.45 4.8 19.35 4.65 19.15L2.85 16.25C2.7 16.05 2.7 15.85 2.85 15.65Z';
    const bl = 'M16.55 12.45H18.8C19.05 12.45 19.2 12.55 19.35 12.75L21.15 15.65C21.3 15.85 21.3 16.05 21.15 16.25L19.35 19.15C19.2 19.35 19.05 19.45 18.8 19.45H15.1C14.85 19.45 14.7 19.35 14.55 19.15L13.45 17.4Z';
    const slotA = 'M14.28 4.97Q14.47 4.75 14.67 4.97L16.34 7.64Q16.55 8.05 16.34 8.44L9.72 19.03Q9.53 19.25 9.33 19.03L7.66 16.35Q7.45 15.95 7.66 15.56Z';
    const slotB = 'M19.22 12.88Q19.42 12.65 19.61 12.88L21.29 15.55Q21.5 15.95 21.29 16.35L19.61 19.03Q19.42 19.3 19.22 19.03L17.55 16.35Q17.35 15.95 17.55 15.56Z';
    add('attio', 'attio, crm, customers, sales, relationships, records, pipeline, workspace',
      { line: al, body: al }, { line: bl, body: bl, tone: 2 }, { style: 'solid', solid: a + slotA }, { style: 'solid', solid: b + slotB, tone: 2 });
  }

  { /* The hollow triangle with a notch in its right side and one in its base. */
    const out = 'M9.38 3.95C9.58 3.62 10.06 3.35 10.45 3.35H14.17C14.75 3.35 15.05 3.8 14.74 4.29L13.28 6.73C12.97 7.25 13.22 7.67 13.84 7.67H16.51C16.9 7.67 17.39 7.94 17.58 8.27L21.85 15.42C22.05 15.75 22.05 16.29 21.85 16.61L19.79 20.05C19.59 20.38 19.11 20.65 18.71 20.65H10.11C9.72 20.65 9.24 20.38 9.04 20.05L7.72 17.86C7.41 17.34 6.9 17.34 6.59 17.86L5.14 20.26C4.83 20.78 4.32 20.78 4.01 20.26L2.15 17.16C1.95 16.84 1.95 16.3 2.15 15.97Z';
    const hole = 'M11.61 9.51C11.92 9 12.43 9 12.74 9.51L16.08 15.08C16.39 15.6 16.14 16.02 15.52 16.02H8.83C8.21 16.02 7.96 15.6 8.27 15.08Z';
    const line = 'M10.25 4.15H13.9L12.6 6.35C11.8 7.6 12.4 8.45 13.85 8.45H16.7L21.15 15.85V16.2L19.15 19.7L18.7 19.9H10.1L9.7 19.65L8.4 17.45C7.75 16.4 6.55 16.4 5.9 17.45L4.55 19.75L2.85 16.75V16.35Z';
    add('axiom', 'axiom, logs, observability, events, data, analytics, triangle, monitoring',
      { line, body: line + hole }, { line: hole, tone: 2 },
      { style: 'solid', solid: out + hole }, { style: 'solid', tones: ['duotone'], solid: hole, tone: 2 });
  }

  { /* The wordmark's first letter. */
    const stem = 'M6 3.5V20.5', top = 'M6 3.5H12.5C15.5 3.5 17 5.3 17 7.5C17 9.9 15 11.6 12.5 11.6H6', low = 'M12.5 11.6C15.8 11.6 18 13.4 18 16C18 18.7 16 20.5 12.8 20.5H6';
    const S = (d, tone) => [{ line: d, tone }, { style: 'solid', solid: d, width: 3.2, tone }];
    add('beacon', 'beacon, crm, sales, signals, lighthouse, letter, b, platform',
      S(stem, 2), S(top, 2), S(low, 1), [{ body: 'M6 3.5H12.5C19 4 18 11 12.5 11.6C20 12 20 20 12.8 20.5H6Z' }]);
  }
}
