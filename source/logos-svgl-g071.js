/* Work and system logos, svgl group g071. */
{
  const add = (name, keys, parts) => icon({ name, src: 'own', keys, parts });
  const fit = (d, k, cx = 12, cy = 12) => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (m, x, y) => n(12 + (x - cx) * k) + ' ' + n(12 + (y - cy) * k));
  const strong = solid => ({ tone: 2, style: 'solid', tones: ['duotone'], solid });

  { /* openbootcamp: a disc over a B */
    const disc = C(9.98, 8.75, 6.75), small = C(9.98, 8.75, 6);
    const bee = 'M10 16.6C13.7 16.4 16.6 13.9 17.4 9.55C19.4 9.5 20.8 10.7 20.8 12.3C20.8 13.6 20.05 14.75 19 15.4C20.05 16 20.8 17.15 20.8 18.45C20.8 20.4 19.2 22 17.25 22L10 22Z';
    const line = 'M10.75 17.25C14 16.75 16.8 14.3 18 10.35Q20.05 10.6 20.05 12.3Q20 14 17.5 15.4Q20.05 16.6 20.05 18.45Q19.9 21.1 17.25 21.25L10.75 21.25Z';
    add('openbootcamp', 'openbootcamp, bootcamp, coding courses, education, programming, learning', [
      { tone: 2, line: small, body: small, solid: disc },
      { line, body: line, solid: bee }
    ]);
  }

  { /* opera: two crescents forming an O */
    const back = 'M8.7 17.65C7.6 16.35 6.9 14.4 6.85 12.25L6.85 11.75C6.9 9.6 7.6 7.65 8.7 6.35C10.15 4.5 12.3 3.3 14.65 3.3C16.1 3.3 17.5 3.75 18.65 4.55C16.9 2.95 14.6 2 12 2C6.5 2 2 6.5 2 12C2 17.35 6.2 21.75 11.5 22L12 22C14.55 22 16.9 21.05 18.65 19.45C17.5 20.25 16.1 20.7 14.65 20.7C12.3 20.7 10.15 19.5 8.7 17.65Z';
    const front = 'M8.7 6.35C9.65 5.3 10.8 4.65 12.1 4.65C15 4.65 17.4 7.95 17.4 12C17.4 16.05 15 19.35 12.1 19.35C10.8 19.35 9.65 18.7 8.7 17.65C10.15 19.5 12.3 20.7 14.65 20.7C16.1 20.7 17.5 20.25 18.65 19.45C20.7 17.6 22 14.95 22 12C22 9.05 20.7 6.4 18.65 4.55C17.5 3.75 16.1 3.3 14.65 3.3C12.3 3.3 10.15 4.5 8.7 6.35Z';
    const ring = C(12, 12, 9.25), hole = 'M12 5.5C14.5 5.5 16.25 8.4 16.25 12C16.25 15.6 14.5 18.5 12 18.5C9.5 18.5 7.75 15.6 7.75 12C7.75 8.4 9.5 5.5 12 5.5Z';
    add('opera', 'opera, browser, web, internet, o, norway', [
      { style: 'line', line: ring, body: ring + hole },
      { style: 'line', tone: 2, line: hole },
      { style: 'solid', solid: back }, { style: 'solid', tone: 2, solid: front }
    ]);
  }

  { /* ossium: lens rings */
    const outer = C(12, 12, 7.3), iris = C(12, 12, 5.2), pupil = C(12, 12, 2.55);
    add('ossium', 'ossium, open source, community, lens, rings, o', [
      { line: C(12, 12, 9.25), body: C(12, 12, 9.25), solid: C(12, 12, 10) + C(12, 12, 7.9) },
      { tone: 2, line: iris, solid: C(12, 12, 6) + C(12, 12, 4.4) },
      { tone: 2, style: 'line', fill: pupil },
      { tone: 2, style: 'solid', solid: pupil }
    ]);
  }

  { /* perspective: the p tile */
    const p = 'M15.95 8.1C17 9.55 16.95 11.85 15.85 13.3C14.85 14.6 12.7 15.1 10.45 14.05L10.45 18.15L8.6 18.15L8.6 6.65L10.4 6.65L10.45 7.2C13.1 6.2 14.85 6.5 15.95 8.1ZM13.8 12.65Q14.8 11.9 14.8 10.55C14.8 9.15 13.9 8.15 12.65 8.15C11.4 8.15 10.4 9.3 10.4 10.7C10.4 12.1 11.4 13.1 12.65 13.1Q13.3 13.05 13.8 12.65Z';
    const rim = 'M21.25 12C21.25 19 19 21.25 12 21.25C5 21.25 2.75 19 2.75 12C2.75 5 5 2.75 12 2.75C19 2.75 21.25 5 21.25 12Z';
    add('perspective', 'perspective, funnels, mobile, marketing, landing pages, p', [
      { line: rim, body: rim, solid: 'M22 12C22 19.5 19.5 22 12 22C4.5 22 2 19.5 2 12C2 4.5 4.5 2 12 2C19.5 2 22 4.5 22 12Z' + p },
      strong(p),
      { tone: 2, style: 'line', fill: p }
    ]);
  }

  { /* plainsignal: a signal line through a disc */
    const wave = 'M16.35 8.25L17.4 8.45Q17.75 9 17.6 9.3L12.05 15.35Q11.3 15.2 9.5 13.65Q8.75 13.95 7.15 15.75Q6.35 15.55 6.05 14.95L6.05 14.5L8.85 11.4Q9.6 11.5 11.4 13.05Q12.2 12.7 13.3 11.6Z';
    const rim = s => box(2.75, 2.75, 21.25, 21.25, s ? 0 : 1.75);
    add('plainsignal', 'plainsignal, analytics, web statistics, privacy, signal, chart', [
      { line: rim, body: rim, solid: s => box(2, 2, 22, 22, s ? 0 : 2.5) + C(12, 12, 7.5) + wave },
      { style: 'line', line: C(12, 12, 6.5) },
      { tone: 2, style: 'line', fill: wave },
      strong(wave)
    ]);
  }

  { /* platzi: folded diamond */
    const d = 'M10.9 2.95L4.1 9.75Q3.15 10.7 3.15 12Q3.15 13.3 4.1 14.25L10.9 21.05Q11.85 22 13.15 22Q14.45 22 15.4 21.05L17.65 18.8L15.4 16.55L13.15 18.8L6.35 12L13.15 5.2L17.65 9.75L13.15 14.25L15.4 16.55L19.9 12Q20.85 11.05 20.85 9.75Q20.85 8.45 19.9 7.45L15.4 2.95Q14.45 2 13.15 2Q11.85 2 10.9 2.95Z';
    const rim = fit(d, .93);
    add('platzi', 'platzi, online courses, education, learning, diamond, p', [
      { line: rim, body: rim, solid: d },
      strong('M13.15 14.25L15.4 16.55L19.9 12Q20.85 11.05 20.85 9.75Q20.85 8.45 19.9 7.45L15.4 2.95Q14.45 2 13.15 2Q11.85 2 10.9 2.95L13.15 5.2L17.65 9.75Z')
    ]);
  }
}
