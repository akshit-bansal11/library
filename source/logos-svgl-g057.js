{
  const add = (name, keys, ...parts) => icon({ name, src: 'own', keys, parts: parts.flat() });

  { /* The slanted slab: a box seen from above with its three compartments. */
    const top = 'M2.15 11.35C1.9 10.75 1.95 10.15 2.45 9.6L9.05 4.35C10.2 3.4 11 2.85 12 2.85C13 2.85 13.8 3.4 14.95 4.35L21.55 9.6C22.05 10.15 22.1 10.75 21.85 11.35C21.65 11.8 21.15 12.2 20.15 13L14.95 17.05C13.8 17.95 13 18.5 12 18.5C11 18.5 10.2 17.95 9.05 17.05L3.85 13C2.85 12.2 2.35 11.8 2.15 11.35Z';
    const side = 'M2.15 13.9C2.35 14.4 2.85 14.8 3.85 15.6L9.05 19.65C10.2 20.6 11 21.15 12 21.15C13 21.15 13.8 20.6 14.95 19.65L20.15 15.6C21.15 14.8 21.65 14.4 21.85 13.9';
    const red = s => P([[12, 4.4], [15.15, 6.85], [12, 9.3], [8.85, 6.85]], s ? 0 : 1);
    const green = s => P([[16.9, 8.25], [20.05, 10.75], [16.9, 13.2], [13.75, 10.75]], s ? 0 : 1);
    const blue = s => P([[7.1, 8.25], [15.15, 14.55], [12, 17], [3.9, 10.75]], s ? 0 : 1);
    const tiles = (s, b) => red(s) + green(s) + blue(s);
    const small = s => tiles(s).replace(/(-?[\d.]+) (-?[\d.]+)/g, (m, x, y) => n(12 + (x - 12) * .86) + ' ' + n(10.7 + (y - 10.7) * .86));
    add('bento', 'bento, profile, links, page, box, grid, portfolio, bio',
      { line: top, body: top }, { line: side }, { style: 'line', line: (s, b) => b ? '' : tiles(s), fill: (s, b) => b ? small(s) : '', tone: 2 },
      { style: 'solid', solid: top, cuts: [{ d: tiles }] }, { style: 'solid', solid: side, width: 1.4 },
      { style: 'solid', tones: ['duotone'], solid: tiles, tone: 2 });
  }

  { /* The folded b: a tall stem and a bowl swept from its foot. */
    const stem = 'M5.4 2L9.35 4.05C9.75 4.45 10 4.95 10 5.5V18.25L8.95 18.9C8.55 19.15 8.15 19.25 7.7 19.25C6.55 19.25 5.65 18.45 5.4 17.25Z';
    const bowl = 'M11.4 9C11.45 8.5 11.9 8.2 12.4 8.4L16 10.25C17.7 11.2 18.6 12.9 18.6 15C18.6 17.2 17.7 18.5 16 19.6L12.4 21.9C10.2 23 6.6 21.8 5.5 17.7C6.2 19.5 8.4 19.8 10 18.8L15.2 15.55C15.6 15.25 15.6 14.9 15.2 14.7L13.5 13.65C13.1 13.4 12.9 13.1 12.8 12.9L11.45 9.45Z';
    const a = 'M6.15 3.25L8.7 4.6C9 4.9 9.25 5.2 9.25 5.55V17.8C8 18.9 6.15 18.5 6.15 17Z';
    const b = 'M12.4 9.4L15.65 10.9C17.1 11.75 17.85 13.2 17.85 15C17.85 16.9 17.1 18 15.6 19L12 21.25C10.5 22 8.6 21.5 7.4 20C8.5 20.2 9.5 20 10.4 19.45L15.6 16.2C16.6 15.5 16.5 14.6 15.6 14.05L13.75 13Z';
    add('bing', 'bing, search, engine, microsoft, web, browser, find, copilot',
      { line: a, body: a }, { line: b, body: b, tone: 2 },
      { style: 'solid', solid: stem }, { style: 'solid', solid: bowl, tone: 2 });
  }

  { /* A tile with a figure eight, its quarters alternately cut. */
    const tile = box(2, 2, 22, 22, 1.56);
    const eight = 'M7.94 12.32A4.33 4.33 0 1 1 14.86 12.32A4.33 4.33 0 1 1 7.94 12.32Z';
    const lit = 'M11.4 5.39V10.59C9.9 10.6 8.8 11.2 7.94 12.32A4.33 4.33 0 0 1 11.4 5.39ZM7.94 12.32C8.8 11.2 9.9 10.59 11.4 10.59C12.9 10.59 14 11.2 14.86 12.32C14 13.45 12.9 14.05 11.4 14.05C9.9 14.05 8.8 13.45 7.94 12.32ZM14.86 12.32A4.33 4.33 0 0 1 11.4 19.25V14.05C12.9 14.05 14 13.45 14.86 12.32Z';
    const frame = s => box(2.75, 2.75, 21.25, 21.25, s ? 0 : 1.5);
    add('bklit', 'bklit, analytics, studio, charts, eight, sphere, dashboard, components',
      { line: frame, body: frame }, { line: eight }, { fill: lit, style: 'line', tone: 2 },
      { style: 'solid', solid: s => box(2, 2, 22, 22, s ? 0 : 1.56) + lit }, { style: 'solid', tones: ['duotone'], solid: lit, tone: 2 });
  }

  { /* The lion head on its shield. */
    const shield = 'M20.5 8.45L19.9 6.8L20.35 5.8C20.4 5.7 20.35 5.55 20.25 5.45L19.1 4.3C18.6 3.8 17.85 3.6 17.15 3.85L16.8 3.95L15.05 2H8.95L7.2 3.95L6.85 3.85C6.15 3.6 5.4 3.8 4.9 4.3L3.7 5.5C3.6 5.6 3.6 5.7 3.65 5.8L4.1 6.8L3.5 8.5L5.7 16.85C6 17.9 6.6 18.6 7.5 19.2L10.65 21.35C11.5 22.15 12.5 22.15 13.35 21.35L16.5 19.2C17.4 18.6 18 17.9 18.3 16.85Z';
    const lion = 'M14.75 5.45L16.4 5.15L18.45 7.85C18.75 8.35 18.75 8.8 18.4 9.2L15.9 12C15.6 12.4 15.9 12.9 16.1 13.4C16.4 14.2 15.8 15 15.2 15.4C14.5 15 13.4 14.4 12.7 13.8L14.9 12.2L14 10.4C13.9 10 14 9.7 14.4 9.5L16.9 8.5L13.2 8.2L12.9 9L13.5 12.1L12 12.6L10.5 12.1L11.1 9L10.8 8.2L7.1 8.5L9.6 9.5C10 9.7 10.1 10 10 10.4L9.1 12.2L11.3 13.8C10.6 14.4 9.5 15 8.8 15.4C8.2 15 7.6 14.2 7.9 13.4C8.1 12.9 8.4 12.4 8.1 12L5.6 9.2C5.25 8.8 5.25 8.35 5.55 7.85L7.6 5.15L9.25 5.45C10.2 5.6 11 5 12 5C13 5 13.8 5.6 14.75 5.45Z';
    const chin = 'M12 14.25L14.9 15.65L12 17.95L9.1 15.65Z';
    add('brave-browser', 'brave, browser, lion, privacy, web, shield, adblock, internet',
      { line: shield, body: shield }, { style: 'line', line: (s, b) => b ? '' : lion, fill: (s, b) => b ? lion : '', tone: 2 }, { line: (s, b) => '', fill: (s, b) => b ? '' : chin, style: 'line', tone: 2 },
      { style: 'solid', solid: shield + lion + chin }, { style: 'solid', tones: ['duotone'], solid: lion + chin, tone: 2 });
  }

  { /* The wordmark's first three letters as centre lines. */
    const c = 'M9 9.2C8.3 8.35 7.4 8 6.4 8C4 8 2.5 9.8 2.5 12C2.5 14.2 4 16 6.4 16C7.4 16 8.3 15.65 9 14.8';
    const a = 'M17 13C17 11.1 15.8 10 14.2 10C12.6 10 11.4 11.3 11.4 13C11.4 14.7 12.6 16 14.2 16C15.8 16 17 14.9 17 13M17 10.2V16';
    const l = 'M20.75 7V16';
    const S = (d, tone = 1) => [{ line: d, tone }, { style: 'solid', solid: d, width: 3, tone }];
    add('cal-com', 'cal, calcom, scheduling, calendar, booking, meetings, appointments, open',
      S(c, 2), S(a), S(l), [{ body: C(14.2, 13, 2.8) }]);
  }

  { /* A ring around the thick c, with the two links joining them. */
    const ring = 'M19.5 12.9C20.25 13.05 20.95 13.35 21.55 13.75C20.3 18.5 16.4 22 12 22C6.5 22 2 17.5 2 12C2 6.5 6.5 2 12 2C16.4 2 20.3 5.5 21.55 10.25C20.95 10.65 20.25 10.95 19.5 11.1';
    const ringLine = 'M20.55 13.5C19.5 18.1 16 21.25 12 21.25C6.9 21.25 2.75 17.1 2.75 12C2.75 6.9 6.9 2.75 12 2.75C16 2.75 19.5 5.9 20.55 10.5';
    const c = 'M19.2 10.05C18.95 10.1 18.75 10.1 18.5 10.1C16.6 10.1 16 7.75 12.8 7.75H11.9C9.7 7.75 8.15 9.4 8.15 11.4V12.6C8.15 14.6 9.7 16.25 11.9 16.25H12.8C16 16.25 16.6 13.9 18.5 13.9C18.75 13.9 18.95 13.9 19.2 13.95C19.35 13.6 19.45 13.25 19.5 12.9C19.2 12.85 18.85 12.8 18.5 12.8C14.95 12.8 15.15 15.15 12.8 15.15H11.9C10.3 15.15 9.25 14.05 9.25 12.6V11.4C9.25 9.95 10.3 8.85 11.9 8.85H12.8C15.15 8.85 14.95 11.2 18.5 11.2C18.85 11.2 19.2 11.15 19.5 11.1C19.45 10.75 19.35 10.4 19.2 10.05Z';
    add('calendly', 'calendly, scheduling, calendar, booking, meetings, appointments, invite, time',
      { line: ringLine }, { body: C(12, 12, 9.25) }, { line: c, tone: 2 }, { fill: c, style: 'line', tone: 2 },
      { style: 'solid', solid: ring, width: 1.4 }, { style: 'solid', solid: c, tone: 2 }, { style: 'solid', solid: c, width: .8, tone: 2 });
  }
}
