/* Work and system logos, svgl group g067. */
{
  const add = (name, keys, parts) => icon({ name, src: 'own', keys, parts });
  const fit = (d, k, cx = 12, cy = 12) => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (m, x, y) => n(12 + (x - cx) * k) + ' ' + n(12 + (y - cy) * k));
  const strong = solid => ({ tone: 2, style: 'solid', tones: ['duotone'], solid });
  const polar = (r, deg) => [n(12 + r * Math.sin(deg * Math.PI / 180)), n(12 - r * Math.cos(deg * Math.PI / 180))];

  { /* kubernetes: seven spoke wheel in a heptagon */
    const hept = 'M11.91 2.29Q12.25 2.28 12.57 2.41L19.52 5.74Q20.15 6.05 20.26 6.62L21.97 14.11Q22.05 14.75 21.71 15.22L16.9 21.2Q16.5 21.7 15.84 21.71L8.13 21.71Q7.5 21.7 7.1 21.2L2.29 15.22Q1.9 14.7 2.03 14.11L3.74 6.65Q3.9 6 4.46 5.74L11.4 2.41Q11.65 2.3 11.91 2.29Z';
    const turns = [0, 1, 2, 3, 4, 5, 6].map(i => i * 360 / 7);
    const spokes = turns.map(a => `M${polar(1.8, a).join(' ')}L${polar(7.2, a).join(' ')}`).join('');
    const wheel = C(12, 12, 4.9) + C(12, 12, 1.6);
    const rim = fit(hept, .93);
    add('kubernetes', 'kubernetes, k8s, containers, orchestration, devops, helm wheel', [
      { style: 'line', line: rim, body: rim },
      { tone: 2, style: 'line', line: (s, b) => b ? spokes : C(12, 12, 4.75) + spokes, fill: (s, b) => C(12, 12, b ? 2.6 : 1.5) },
      { style: 'solid', solid: hept, cuts: [{ d: C(12, 12, 5.8) }] },
      { style: 'solid', tone: 2, solid: spokes, width: 1.2 },
      { style: 'solid', tone: 2, solid: wheel }
    ]);
  }

  { /* learnthis: three swept feathers */
    const low = 'M3.9 12.26C3.9 12.26 5.81 13.83 8.13 14.67C8.13 14.67 10.03 15.5 12.77 15.92C12.77 15.92 15.27 16.43 16.62 17.22C16.62 17.22 18.94 18.57 20.1 22C20.1 22 18.94 20.47 16.85 20.1C16.85 20.1 15.64 19.63 12.07 19.49C12.07 19.49 9.47 19.54 7.1 18.06C7.1 18.06 5.39 17.08 4.41 14.06C4.27 14.06 3.95 13.09 3.9 12.26Z';
    const mid = 'M5.9 6.6C5.9 6.6 7.6 8.8 12.3 10.15C12.3 10.15 15.8 11.15 17.4 13.05C17.4 13.05 19.05 14.3 19.65 18.7C19.65 18.7 18.3 16.1 14.4 15.1C14.4 15.1 10.3 14.05 9.25 13.45C8.15 12.85 6.95 11.8 6.5 10.3C6.05 8.8 5.8 7.1 5.9 6.6Z';
    const top = 'M10.45 2C10.45 2 11.65 3.85 13.8 4.95C13.8 4.95 15.8 6.1 16.9 7.3C16.9 7.3 17.9 8.2 18.6 10.15C18.6 10.15 19.05 11.25 19.15 13.55C19.15 13.55 18.25 11.9 17.4 11.35C17.4 11.35 16.5 10.6 15.3 10C14.15 9.4 13.15 8.9 12.25 8.1C11.35 7.25 10.7 6.25 10.55 5.2C10.35 4.15 10.35 2.75 10.45 2Z';
    add('learnthis', 'learnthis, academy, courses, education, learning, feathers', [
      { tone: 2, line: (s, b) => fit(mid, s ? (b ? .76 : .84) : .93), body: mid, solid: mid },
      { line: (s, b) => fit(low, s ? (b ? .76 : .84) : .93), body: low, solid: low },
      { line: (s, b) => fit(top, s ? (b ? .76 : .84) : .93), body: top, solid: top }
    ]);
  }

  { /* lemon squeezy: two lemon drops and a ray */
    const low = 'M9.63 14.28L15 16.76C15.66 17.06 16.13 17.58 16.39 18.17C17.03 19.67 16.15 21.21 14.78 21.76C13.4 22.31 11.93 21.95 11.27 20.39L8.93 14.92C8.75 14.5 9.2 14.08 9.63 14.28Z';
    const ray = 'M9.95 12.67L15.49 10.58C17.33 9.88 19.34 11.2 19.32 13.15C19.28 15.05 17.32 16.3 15.52 15.64L9.96 13.61C9.52 13.44 9.51 12.84 9.95 12.67Z';
    const top = 'M9.64 11.94L15.09 9.63C16.9 8.86 17.36 6.55 15.94 5.22Q15.9 5.2 15.88 5.17C14.49 3.88 12.2 4.33 11.41 6.03L8.96 11.28C8.77 11.7 9.21 12.13 9.64 11.94Z';
    const all = fit(low + ray + top, 1, 14, 13), rim = fit(all, .94);
    add('lemon-squeezy', 'lemon squeezy, payments, checkout, saas, store, lemon', [
      { line: rim, body: rim, solid: all },
      strong(fit(ray, 1, 14, 13))
    ]);
  }

  { /* linear: sliced disc */
    const a = 'M2.25 14.3Q2.2 13.95 2.56 14.13L9.87 21.44Q10.05 21.8 9.7 21.75C6.01 20.89 3.11 17.99 2.25 14.3Z';
    const b = 'M2 11.38L2.06 11.53L12.47 21.94L12.62 22Q13.3 21.97 14.01 21.81Q14.25 21.65 14.11 21.48L2.52 9.89Q2.3 9.75 2.19 9.99Q2.05 10.65 2 11.38Z';
    const c = 'M2.84 7.94Q2.8 8.05 2.88 8.16L15.84 21.12Q15.95 21.2 16.06 21.16Q16.6 20.9 17.1 20.62L17.2 20.4Q17.25 20.3 17.15 20.2L3.8 6.85Q3.65 6.75 3.6 6.9Q3.15 7.4 2.84 7.94Z';
    const d = 'M4.6 5.7Q4.5 5.55 4.6 5.4C6.43 3.32 9.08 2 12.05 2C17.55 2 22 6.46 22 11.96C22 14.92 20.7 17.58 18.62 19.4Q18.45 19.5 18.3 19.4Z';
    add('linear', 'linear, issue tracker, project management, tasks, software, planning', [
      { tone: 2, line: fit(d, .925), body: fit(d, .925), solid: d },
      { style: 'line', line: 'M3.4 8.6L15.4 20.6M2.9 11.9L12.1 21.1M3.8 16.4L7.6 20.2' },
      { style: 'solid', solid: a + b + c }
    ]);
  }

  { /* loom: twelve rays round a ring */
    const star = 'M22 10.89L16.15 10.89L21.22 7.96L20.1 6.04L15.04 8.96L17.96 3.9L16.04 2.78L13.11 7.85L13.11 2L10.89 2L10.89 7.85L7.96 2.78L6.04 3.9L8.96 8.96L3.9 6.04L2.78 7.96L7.85 10.89L2 10.89L2 13.11L7.85 13.11L2.78 16.04L3.9 17.96L8.96 15.04L6.04 20.1L7.96 21.22L10.89 16.15L10.89 22L13.11 22L13.11 16.15L16.04 21.22L17.96 20.1L15.04 15.04L20.1 17.96L21.22 16.04L16.15 13.11L22 13.11Z';
    const hole = C(12, 12, 3.04);
    const rays = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(a => `M${polar(4.2, a).join(' ')}L${polar(9.4, a).join(' ')}`).join('');
    add('loom', 'loom, video messaging, screen recording, async, share, star', [
      { style: 'line', line: C(12, 12, 3.9) + rays, body: star },
      { style: 'solid', solid: star + hole },
      strong('M12 2L13.11 2L13.11 7.85L16.04 2.78L17.96 3.9L15.04 8.96L20.1 6.04L21.22 7.96L16.15 10.89L22 10.89L22 13.11L16.15 13.11L21.22 16.04L20.1 17.96L15.04 15.04L17.96 20.1L16.04 21.22L13.11 16.15L13.11 22L12 22L12 15.04C16.05 15.04 16.05 8.96 12 8.96Z')
    ]);
  }

  { /* mattermost: open ring with a drop */
    const ring = 'M11.42 2.02C7.49 2.3 4.14 4.72 2.71 8.33C1.43 11.57 1.93 15.24 4.03 18.03C5.62 20.14 7.92 21.5 10.6 21.9Q11.9 22.1 13.14 21.95C15.08 21.7 16.82 20.97 18.29 19.78Q19.3 19 19.98 18.04C21.04 16.62 21.69 15.01 21.94 13.23Q22.05 12 21.94 10.79C21.78 9.66 21.46 8.6 20.97 7.61C20.46 6.57 19.91 5.8 19.1 4.98Q18.4 4.25 17.91 3.96L17.97 6.03L18.25 6.38C19.01 7.33 19.56 8.52 19.78 9.7C19.88 10.26 19.9 11.42 19.82 11.93C19.4 15.5 16 18.1 12.2 18.1C8.3 18.1 5 14.9 5 11C5 7.2 7.5 4 11.42 2.02Z';
    const drop = 'M14.86 2.98L14.22 3.73L12.9 5.37C10.86 7.86 10.26 8.64 10.08 9.01Q9.75 9.65 9.72 10.33C9.67 11.12 9.92 11.77 10.47 12.33Q11 12.85 11.7 13.08Q12.1 13.2 12.66 13.21Q13.2 13.25 13.56 13.09C14.49 12.73 15.12 11.95 15.36 10.86Q15.45 10.2 15.38 7.67L15.3 4.79Q15.25 3.1 15.18 3.04Q15.05 2.85 14.86 2.98Z';
    add('mattermost', 'mattermost, team chat, messaging, collaboration, self hosted, devops', [
      { line: fit(ring, .93), body: fit(ring, .93), solid: ring },
      { tone: 2, line: fit(drop, .93, 12.5, 8), body: drop, solid: drop }
    ]);
  }
}
