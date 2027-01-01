/* Work and system logos, svgl group g073. */
{
  const add = (name, keys, parts) => icon({ name, src: 'own', keys, parts });
  const strong = solid => ({ tone: 2, style: 'solid', tones: ['duotone'], solid });
  const poly = (pts, r = 0) => s => P(pts, s ? 0 : r);

  { /* pulumi: twelve discs of a cube */
    const oval = (x, y, major, minor, deg) => {
      const a = deg * Math.PI / 180, dx = major * Math.cos(a), dy = major * Math.sin(a);
      return `M${n(x - dx)} ${n(y - dy)}A${major} ${minor} ${deg} 1 0 ${n(x + dx)} ${n(y + dy)}A${major} ${minor} ${deg} 1 0 ${n(x - dx)} ${n(y - dy)}Z`;
    };
    const top = [[12, 3.55], [6.95, 6.45], [17.05, 6.45], [12, 9.35]];
    const left = [[4.45, 10.8], [4.45, 16.65], [9.5, 13.75], [9.5, 19.55]];
    const set = (pts, deg, k) => pts.map(([x, y]) => oval(x, y, n(2.65 * k), n(1.5 * k), deg)).join('');
    const cube = k => [set(top, 0, k), set(left, 60, k), set(left.map(([x, y]) => [n(24 - x), y]), 120, k)];
    const [t, l, r] = cube(1), [ti, li, ri] = cube(.75);
    add('pulumi', 'pulumi, infrastructure as code, cloud, devops, deploy, cube', [
      { tone: 2, line: (s, b) => b ? '' : ti, fill: (s, b) => b ? cube(.85)[0] : '', body: ti, solid: t },
      { line: (s, b) => b ? '' : li + ri, fill: (s, b) => b ? cube(.85).slice(1).join('') : '', body: li + ri, solid: l + r }
    ]);
  }

  { /* put.io: pixel cloud P */
    const grid = pts => pts.map(([x, y]) => [n(12 + (x - 12.35) * 1.45), n(12 + (y - 12.15) * 1.45)]);
    const out = grid([[6.6, 9], [7.2, 9], [7.2, 7.5], [8.1, 7.5], [8.1, 6.2], [9.6, 6.2], [9.6, 5.3], [13.4, 5.3], [13.4, 5.9], [15.1, 5.9], [15.1, 7], [16, 7], [16, 8.8], [16.9, 8.8], [16.9, 11.9], [16, 11.9], [16, 13.5], [15.1, 13.5], [15.1, 14.5], [13.6, 14.5], [13.6, 15.4], [9.3, 15.4], [9.3, 17.8], [6.6, 17.8]]);
    const hole = grid([[9.6, 9.2], [10.4, 9.2], [10.4, 8.3], [13, 8.3], [13, 9.2], [13.9, 9.2], [13.9, 11.4], [13, 11.4], [13, 12.3], [10.4, 12.3], [10.4, 11.4], [9.6, 11.4]]);
    const shade = grid([[17.2, 9.4], [18.05, 9.4], [18.05, 13.6], [17.2, 13.6], [17.2, 14.8], [15.9, 14.8], [15.9, 16], [14, 16], [14, 17], [10.5, 17], [10.5, 19], [8.1, 19], [8.1, 18.3], [9.7, 18.3], [9.7, 16.1], [13.8, 16.1], [13.8, 15.2], [15.4, 15.2], [15.4, 14], [16.3, 14], [16.3, 12.8], [17.2, 12.8]]);
    const both = s => P(out, 0) + P(hole, 0);
    add('putio', 'put.io, putio, cloud storage, downloads, pixel, p', [
      { line: both, body: both, solid: both },
      { tone: 2, style: 'line', line: poly(shade) },
      { tone: 2, style: 'solid', solid: poly(shade) }
    ]);
  }

  { /* qt: cut corner tile with Qt */
    const tile = [[2, 19.7], [2, 7.4], [5.45, 3.9], [22, 3.9], [22, 16.6], [18.55, 20.1]];
    const small = [[2.75, 19], [2.75, 7.7], [5.8, 4.65], [21.25, 4.65], [21.25, 16.3], [18.2, 19.35]];
    const q = C(9.25, 11.25, 4.1) + C(9.25, 11.25, 2.5) + 'M9.5 14.75L11.2 14.75L13 17L11.1 17Z';
    const t = 'M15.2 7.75L16.7 7.75L16.7 9.6L18.4 9.6L18.4 11L16.7 11L16.7 13.6Q16.7 14.4 17.5 14.4L18.4 14.3L18.4 15.7Q15.2 16.5 15.2 13.8L15.2 11L14 11L14 9.6L15.2 9.6Z';
    add('qt', 'qt, framework, c++, cross platform, gui, development', [
      { line: poly(small, .5), body: poly(small, .5), solid: s => P(tile, s ? 0 : .4) + C(9.25, 11.25, 4.1) + C(9.25, 11.25, 2.5) + t + 'M9.3 15.35L11.1 15.2L13 17.5L11.3 17.5Z' },
      { tone: 2, style: 'line', line: C(9.25, 11.25, 3.3) + 'M10.25 13.75L12.25 16.25M15.9 8.25L15.9 13.75Q15.9 15.25 18 14.9M14.5 10.25L18 10.25' },
      { tone: 2, style: 'solid', tones: ['duotone'], solid: q + t }
    ]);
  }

  { /* railway: track lines under a dome */
    const dome = 'M12 2C8.4 2 5.05 3.95 3.3 7.1L7.25 7.1C10.35 7.1 10.45 7.1 11.05 7.15C12.7 7.2 14.3 7.3 15.6 8.25C16.3 8.8 17.25 9.95 17.85 10.75C18.4 11.5 18.55 12.35 18.2 13.2C17.85 13.95 17.1 14.4 16.2 14.4L2.35 14.4L2.55 15.15L21.5 15.15Q22 13.65 22 12C22 6.5 17.5 2 12 2Z';
    const low = 'M2.9 16.15C2.9 16.15 5.2 21.9 12 22C16 22 19.5 19.6 21.1 16.15Z';
    const bars = 'M2.3 9.55L10.1 9.55L10.1 10.55L2.1 10.55Q2.15 10.05 2.3 9.55ZM2 12.6L17.3 12.6Q17.1 13.4 16.2 13.4L2.1 13.4Q2.05 13 2 12.6Z';
    add('railway', 'railway, hosting, deploy, cloud platform, train, infrastructure', [
      { line: 'M4.25 6.75Q7 2.75 12 2.75C17.1 2.75 21.25 6.9 21.25 12Q21.25 13.2 20.9 14.4L18.6 14.4', body: dome },
      { tone: 2, line: 'M2.75 10L10 10M2.75 13L16.2 13C18.2 12.9 19 11.6 17.5 9.9C15.8 7.6 13.6 7.6 11 7.6L3.5 7.6' },
      { style: 'line', line: 'M4 16.9L19.9 16.9C18.4 19.4 15.5 21.25 12 21.25C8.5 21.25 5.6 19.4 4 16.9Z', body: low },
      { style: 'solid', solid: dome + low }, { style: 'solid', tone: 2, solid: bars }
    ]);
  }

  { /* raindrop: one drop over two */
    const drop = 'M16.85 6.05C19.5 8.65 19.5 12.85 16.85 15.45L12 19.9L7.15 15.45C4.5 12.85 4.5 8.65 7.15 6.05C9.85 3.45 14.15 3.45 16.85 6.05Z';
    const left = 'M7 9.9C9.75 9.9 12 12.15 12 14.9L12 19.9L7 19.9C4.25 19.9 2 17.65 2 14.9C2 12.15 4.25 9.9 7 9.9Z';
    const right = 'M12 19.9L12 14.9C12 12.15 14.25 9.9 17 9.9C19.75 9.9 22 12.15 22 14.9C22 17.65 19.75 19.9 17 19.9Z';
    add('raindrop-io', 'raindrop.io, bookmarks, bookmark manager, collections, save links, drop', [
      { tone: 2, line: drop, body: drop },
      { line: left }, { line: right },
      { style: 'solid', tones: ['normal'], solid: drop + left + right },
      { style: 'solid', tones: ['duotone'], tone: 2, solid: drop },
      { style: 'solid', tones: ['duotone'], solid: left }, { style: 'solid', tones: ['duotone'], solid: right }
    ]);
  }

  { /* randevum: a calendar on a laptop */
    const base = 'M4.8 13.25L19.2 13.25L21.4 19.2L2.6 19.2Z';
    const screen = 'M4.8 4.2L19.2 4.2L19.2 13.25L4.8 13.25ZM4.8 19.2L4.8 21.1L19.2 21.1L19.2 19.2';
    const pins = 'M6.7 2.95L6.7 4.2M17.3 2.95L17.3 4.2';
    const days = [8.4, 11.2, 14].map(x => `M${x} 8.25L${n(x + 1.6)} 8.25M${x} 10.6L${n(x + 1.6)} 10.6`).join('');
    add('randevum', 'randevum, appointments, booking, calendar, scheduling, laptop', [
      { line: screen, body: 'M4.8 4.2L19.2 4.2L19.2 13.25L4.8 13.25Z', solid: screen + pins, width: 1.5 },
      { tone: 2, line: base, body: base, solid: base },
      { tone: 2, line: (s, b) => b ? pins + [8.4, 11.2, 14].map(x => `M${x} 9.4L${n(x + 1.6)} 9.4`).join('') : pins + days, solid: days, width: 1.2 }
    ]);
  }
}
