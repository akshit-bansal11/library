/* Work and system logos, svgl group g069. */
{
  const add = (name, keys, parts) => icon({ name, src: 'own', keys, parts });
  const fit = (d, k, cx = 12, cy = 12) => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (m, x, y) => n(12 + (x - cx) * k) + ' ' + n(12 + (y - cy) * k));
  const strong = solid => ({ tone: 2, style: 'solid', tones: ['duotone'], solid });

  { /* outlook: open envelope */
    const back = 'M3.05 10.6L3.05 8.9Q3.1 8.05 3.75 7.6L10.75 3.05Q12.55 1.95 14.3 3.05L21.3 7.6Q22 8.1 22 8.9L22 10L12.4 15.9L11.95 15.9L11.95 13Q11.7 10.7 9.5 10.6Z';
    const body = 'M11.9 16L22 9.7L22 18.2Q21.9 21.4 18.7 21.45L9.5 21.45L9.5 21.1Q11.9 21 11.9 18.7Z';
    const tile = s => box(2.3, 11.45, 11.15, 20.35, s ? 0 : 1.8), oh = C(6.72, 15.9, 2.6) + C(6.72, 15.9, 1.35);
    const flap = 'M4.1 11.95L14.05 5.6Q15.5 4.4 14.2 3L19.75 6.6L6.2 15.2Z';
    const rim = fit('M3.05 8.9Q3.1 8.05 3.75 7.6L10.75 3.05Q12.55 1.95 14.3 3.05L21.3 7.6Q22 8.1 22 8.9L22 18.2Q21.9 21.4 18.7 21.45L11 21.45Q8.85 21.35 8.8 19.25Q8.8 17.95 9.75 17.45L12.5 15.7L3.8 10.2Q3.1 9.75 3.05 8.9Z', .93);
    add('microsoft-outlook', 'outlook, microsoft, email, calendar, mail, envelope', [
      { line: rim, body: rim, solid: back, cuts: [{ d: flap }] },
      { style: 'line', tone: 2, line: fit('M4.1 11.95L17.75 3.3M12.5 15.7L22 9.9', .88) },
      { style: 'line', line: tile },
      { style: 'line', tone: 2, line: C(6.72, 15.9, 1.95) },
      { style: 'solid', solid: body }, { style: 'solid', tones: ['duotone'], tone: 2, solid: flap },
      { style: 'solid', tone: 2, solid: s => tile(s) + oh }
    ]);
  }

  { /* to do: ribbon check */
    const long = 'M18.65 4.1Q18.1 3.65 17.45 4.1L6.55 15Q6.1 15.6 6.55 16.2L9.4 19.05Q9.95 19.55 10.6 19.05L21.5 8.15Q21.95 7.55 21.5 6.95Z';
    const short = 'M2.5 11Q2 11.6 2.5 12.15L9.4 19.05Q9.95 19.55 10.6 19.05L13.4 16.2Q13.9 15.6 13.4 15L6.55 8.15Q5.95 7.65 5.35 8.15Z';
    add('microsoft-todo', 'microsoft to do, todo, tasks, check, list, productivity', [
      { tone: 2, line: fit(long, .9), body: fit(long, .9), solid: long },
      { line: fit(short, .9), body: fit(short, .9), solid: short }
    ]);
  }

  { /* word: stacked sheets and the W tile */
    const sheets = 'M5.05 5.35Q5.1 2.05 8.4 2L19.8 2Q21.7 2.05 21.7 3.95L21.7 20.05Q21.7 21.95 19.8 22L8.4 22Q5.1 21.95 5.05 18.65Z';
    const tile = s => box(2.3, 11.45, 11.15, 20.35, s ? 0 : 1.8);
    const clear = s => box(1.55, 10.7, 11.9, 21.1, s ? 0 : 2.4);
    const w = 'M9.77 13.35L8.68 18.43L7.37 18.43L6.72 15.38L6.05 18.43L4.73 18.43L3.68 13.35L4.75 13.35L5.4 16.7L6.05 13.35L7.37 13.35L8.04 16.7L8.68 13.35Z';
    add('microsoft-word', 'word, microsoft, document, office, writing, w', [
      { style: 'line', line: s => P([[5.8, 11], [5.8, 2.75], [20.95, 2.75], [20.95, 21.25], [11.5, 21.25]], s ? 0 : 2, false) + 'M6.25 8.25L20.5 8.25M11.5 15L20.5 15' },
      { style: 'line', body: fit(sheets, .9), line: tile },
      { style: 'line', tone: 2, fill: w },
      { style: 'solid', solid: 'M5.05 5.35Q5.1 2.05 8.4 2L19.8 2Q21.7 2.05 21.7 3.95L21.7 8.1L8 8.1Q6 8.4 5.05 9.6ZM11.9 8.85L21.7 8.85L21.7 14.9L11.9 14.9L11.9 12.5ZM11.9 15.65L21.7 15.65L21.7 20.05Q21.7 21.95 19.8 22L9.5 22L9.5 21.1Q11.9 21 11.9 18.7Z' },
      { style: 'solid', tone: 2, solid: s => tile(s) + w }
    ]);
  }

  { /* milanote: envelope-like m on a disc */
    const m = 'M16.44 8.11Q16.35 7.2 15.5 7.72L12 11.21L8.5 7.72Q7.65 7.2 7.56 8.11L7.56 15.89Q7.6 16.4 8.11 16.44L15.89 16.44Q16.4 16.4 16.44 15.89Z';
    const holes = 'M12 12.79L14.55 15.33L9.45 15.33ZM15.33 9.45L15.33 14.55L12.79 12ZM8.67 9.45L11.21 12L8.67 14.55Z';
    const ring = C(12, 12, 9.25);
    add('milanote', 'milanote, mood board, notes, visual, planning, creative', [
      { line: ring, body: ring, solid: C(12, 12, 10) + m + holes },
      strong(m + holes),
      { tone: 2, style: 'line', fill: m + holes }
    ]);
  }

  { /* monkeytype: keyboard */
    const keys = 'M5.35 12L5.35 10.65C5.35 8.9 8 8.9 8 10.65L8 12M8 10.65C8 8.9 10.65 8.9 10.65 10.65L10.65 12M13.35 12L18.6 12M16 12.7L16 14.65M16 9.35L18.65 9.35M9.35 14.65L13.35 14.65M5.35 14.65L6.65 14.65M13 9.35L13.35 9.35M18.65 14.65L18.7 14.65';
    const body = s => box(2.65, 6.65, 21.35, 17.35, s ? 0 : 2.9);
    add('monkeytype', 'monkeytype, typing test, keyboard, speed, words, practice', [
      { line: body, body, solid: s => box(2, 6, 22, 18, s ? 0 : 3.3) + box(3.3, 7.35, 20.7, 16.65, s ? 0 : 2) },
      { tone: 2, style: 'line', line: keys },
      { tone: 2, style: 'solid', solid: keys, width: 1.33 }
    ]);
  }

  { /* mulesoft: M in a ring */
    const at = d => fit(d, 3.3, 5.02, 12);
    const m = at('M7.2 11.4Q6.96 10.49 6.21 10.08L6.12 10.21L5.03 11.92L3.93 10.21L3.85 10.08Q3.09 10.49 2.85 11.4C2.68 11.99 2.76 12.62 3.08 13.14Q3.5 13.8 4.07 14.05L4.27 13.28C3.82 13.06 3.49 12.63 3.49 12.07Q3.49 11.65 3.73 11.28L4.67 12.76L5.38 12.76L6.32 11.28Q6.56 11.65 6.56 12.07C6.56 12.63 6.23 13.06 5.78 13.28L5.98 14.05Q6.6 13.75 6.98 13.14C7.29 12.62 7.37 11.99 7.2 11.4Z');
    const ring = C(12, 12, 9.55);
    add('mulesoft', 'mulesoft, integration, api, salesforce, connect, m', [
      { line: ring, body: ring, solid: C(12, 12, 10) + C(12, 12, 8.5) },
      { tone: 2, style: 'line', fill: m },
      { tone: 2, style: 'solid', solid: m }
    ]);
  }
}
