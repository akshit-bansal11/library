/* Work and system logos, svgl group g066. */
{
  const add = (name, keys, parts) => icon({ name, src: 'own', keys, parts });
  const fit = (d, k, cx = 12, cy = 12) => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (m, x, y) => n(12 + (x - cx) * k) + ' ' + n(12 + (y - cy) * k));
  const strong = solid => ({ tone: 2, style: 'solid', tones: ['duotone'], solid });
  /* JetBrains product marks: coloured shards, a square cut out, two letters and a bar in it. */
  const product = (name, keys, out, face, letters) => {
    const hole = s => box(5.75, 5.75, 18.25, 18.25, s ? 0 : .5), rim = fit(out, .93);
    const bar = 'M7.35 15.9L12 15.9L12 16.75L7.35 16.75Z';
    add(name, keys, [
      { line: rim, body: rim, solid: s => out + hole(s) },
      strong(face),
      { tone: 2, style: 'line', line: (s, b) => b ? fit(letters, 1.35, 12, 9.9) : letters, fill: bar },
      { tone: 2, style: 'solid', solid: letters, width: 1.05 },
      { tone: 2, style: 'solid', solid: bar }
    ]);
  };

  product('jetbrains-phpstorm', 'phpstorm, jetbrains, php, ide, code editor, ps',
    'M13.05 5.5L12.35 3.5L9.3 5L5.2 5.35L5.35 7.25L2 5.85L3.9 17.3L7.65 17.25L7.8 19.65L14.55 22L22 17.55L18.25 10.5L22 10.6L19.4 4.1L14.35 3.2L13 4.4Z',
    'M19.4 4.1L22 10.6L18.25 14.3L18.25 5.75L14 5.75L14.35 3.2Z',
    'M8 11.9L8 7.85L9.5 7.85Q10.9 7.85 10.9 9.05Q10.9 10.3 9.5 10.3L8 10.3M15.9 8.2Q14.9 7.6 13.7 7.9Q12.7 8.6 13.5 9.5Q14 9.85 15 10.1Q16.1 10.6 15.6 11.4Q14.6 12.3 12.9 11.4');
  product('jetbrains-rider', 'rider, jetbrains, dotnet, c#, ide, code editor',
    'M8 2L14.25 5.85L14.65 2.3L16.4 6.6L22 9.8L19.3 14.7L22 18.55L16.1 22L12.35 20L9.95 21.95L4.25 19.75L2 6Z',
    'M8 2L14.25 5.75L5.75 5.75L5.75 18.25L4.25 19.75L2 6Z',
    'M7.85 12L7.85 7.85L9.4 7.85Q10.7 7.85 10.7 8.95Q10.7 10.05 9.4 10.05L7.85 10.05M9.4 10.05L10.75 12M12.6 7.85L13.9 7.85Q15.9 7.95 15.9 9.65Q15.9 11.45 13.9 11.5L12.6 11.5Z');
  product('jetbrains-rubymine', 'rubymine, jetbrains, ruby, rails, ide, code editor',
    'M8.4 2L12.9 4.05L18.65 2L22 5.9L19.85 16.9L18.45 18.25L16.65 18.25L17.8 20.5L10.3 21.5L6.2 22L2 16.05L2 5.55L6.35 4.5L6.9 5.75L6.9 5.7Z',
    'M9.3 3.75L2 5.55L2 16.05L5.75 16.5L5.75 5.75L12.75 5.75Z',
    'M8.05 12L8.05 7.85L9.6 7.85Q10.9 7.85 10.9 8.95Q10.9 10.05 9.6 10.05L8.05 10.05M9.6 10.05L10.95 12M12.65 12L12.65 7.9L14.5 10.5L16.35 7.9L16.35 12');

  { /* jetbrains: four capsules round a square */
    const a = 'M10.8 11.15L5.25 6.5Q4.25 5.75 3.1 6.25Q1.95 6.95 2 8.2Q2.15 9.5 3.35 9.95L10.35 12.05Q10.85 12.2 11 11.7Q11.1 11.35 10.8 11.15Z';
    const b = 'M11.9 3.45Q11.85 2.55 11.15 2.2Q10.35 1.8 9.65 2.25L2.9 6.35Q1.95 7.1 2.05 8.2Q2.3 9.5 3.3 9.8Q4.45 10.25 5.3 9.55L11.35 4.6Q11.9 4.15 11.9 3.45Z';
    const c = 'M21.7 12.25L11.45 2.45Q10.4 1.65 9.4 2.5Q8.65 3.6 9.5 4.55L20.35 13.7Q21.1 14.3 21.75 13.65Q22.35 12.9 21.7 12.25Z';
    const d = 'M22 13Q21.95 12.35 21.45 12.1Q20.9 11.85 20.4 12.2L8.1 18.2Q7 18.8 7 20Q7 21.2 8.05 21.8Q9.15 22.3 10.15 21.65L21.55 13.8Q22 13.45 22 13Z';
    const mid = s => box(7.9, 8, 15.9, 16, s ? 0 : .4);
    const bar = 'M9.15 13.7L12.15 13.7L12.15 14.5L9.15 14.5Z';
    add('jetbrains', 'jetbrains, ide, developer tools, intellij, programming, software', [
      { line: fit(b, .9), body: fit(b, .9), solid: a },
      { tone: 2, line: fit(c, .9), body: fit(c, .9), solid: c },
      { line: fit(d, .9), body: fit(d, .9), solid: d },
      { tone: 2, line: mid, body: mid, solid: mid, cuts: [{ d: bar }] },
      { tone: 2, style: 'line', fill: bar },
      { style: 'solid', solid: b }
    ]);
  }

  { /* fleet: disc with an oval eye */
    const ring = C(12, 12, 9.25);
    const oval = 'M21.7 10.65C21.7 13.7 18.45 16.2 14.4 16.2C10.35 16.2 7.1 13.7 7.1 10.65C7.1 7.6 10.35 5.1 14.4 5.1C18.45 5.1 21.7 7.6 21.7 10.65Z';
    add('jetbrains-fleet', 'fleet, jetbrains, code editor, ide, development, programming', [
      { line: ring, body: ring, solid: C(12, 12, 10) + fit(oval, .9, 13.5, 11) },
      { tone: 2, style: 'line', line: fit(oval, .88, 13.5, 11) },
      strong(fit(oval, .6, 12.5, 11))
    ]);
  }

  { /* space: rounded square split by two swooshes */
    const top = 'M3.9 2.05Q4.75 2 5.65 2C12.15 2 18.25 5.2 22 10.55L14.4 10.55C11.8 6.75 8.15 3.8 3.9 2.05Z';
    const low = 'M15 11.4L21.6 11.4C18.6 17.4 12.8 21.3 6.8 21.9C8 21 14.1 16.5 15 11.4Z';
    const left = 'M3.9 2.05C7.6 3.75 10.95 6.75 13.45 10.55C12.55 15.9 5.6 22 5.6 22C1.5 16.15 .85 8.55 3.9 2.05Z';
    add('jetbrains-space', 'space, jetbrains, team collaboration, git hosting, ci, workspace', [
      { line: fit(left, .91), body: fit(left, .91), solid: left },
      { tone: 2, line: fit(top, .91), body: fit(top, .91), solid: top },
      { line: fit(low, .91), body: fit(low, .91), solid: low }
    ]);
  }
}
