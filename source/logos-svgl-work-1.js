/* Work and system logos drawn from review/ref/geometry/ (still icons, 16 styles). */
{
  const tile = s => box(2, 2, 22, 22, s ? 0 : 1.95);
  const frame = s => box(2.75, 2.75, 21.25, 21.25, s ? 0 : 1.75);
  const prism = s => P([[2.75, 17.57, 0], [11.31, 2.75, 0], [21.25, 2.75], [21.25, 21.25], [2.75, 21.25]], s ? 0 : 1.75);
  const diag = L([2.75, 17.57], [11.31, 2.75]);

  /* affinity-photo: rounded square tile with a 6-blade shutter crystal prism */
  {
    const hex = s => P([[10.8, 9.88], [13.2, 9.88], [14.4, 11.96], [13.2, 14.03], [10.8, 14.03], [9.6, 11.96]], s ? 0 : 0.72);
    const pieces = s =>
      (s ? 'M20.54 14.7V20.54H14.61L11.23 14.7Z' : 'M20.54 14.7V19.75A0.79 0.79 0 0 1 19.75 20.54H14.61L11.23 14.7Z') +
      'M13.84 20.53H4.7L9.27 12.63Z' +
      (s ? 'M3.47 20.54V16.33L7.18 9.9H10.08L3.94 20.54Z' : 'M3.97 20.48A0.79 0.79 0 0 1 3.47 19.75V16.33L7.18 9.9H10.08Z') +
      hex(s) +
      (s ? 'M20.04 3.46H20.54V14.03H13.93Z' : 'M20.01 3.51A0.79 0.79 0 0 1 20.54 4.25V14.03H13.93Z') +
      'M10.89 3.46H19.26L14.74 11.3L10.55 4.06Z' +
      'M12.77 9.23H7.56L10.17 4.72Z';
    const rays = s =>
      diag +
      L([13.39, 9.6], [7.35, 9.6]) +
      L([10.61, 14.4], [21.25, 14.4]) +
      L([10.61, 9.6], s ? [3.88, 21.25] : [3.94, 21.14]) +
      L([13.39, 14.4], s ? [20.12, 2.75] : [20.05, 2.87]) +
      L([9.23, 12], [14.57, 21.25]) +
      L([14.77, 12], [10.37, 4.37]);
    icon({
      name: 'affinity-photo',
      src: 'own',
      keys: 'photo editor, serif, image, retouch, layers, aperture, prism, design, logo',
      parts: [
        { style: 'line', body: prism, line: frame },
        { style: 'line', line: rays },
        { style: 'solid', solid: s => tile(s) + pieces(s) },
        { style: 'solid', tone: 2, tones: ['duotone'], solid: pieces }
      ]
    });
  }

  /* affinity-publisher: rounded square tile with five parallel 60-degree fanned strips */
  {
    const strips = s =>
      (s ? 'M11.1 20.54H3.47V16.33L6.07 11.82Z' : 'M11.1 20.54H4.25A0.79 0.79 0 0 1 3.47 19.75V16.33L6.07 11.82Z') +
      (s ? 'M14.78 20.54H11.87L6.49 11.15L7.91 8.64Z' : 'M14.78 20.54H11.87L6.85 11.84Q6.5 11.15 6.85 10.46L7.91 8.64Z') +
      'M18.45 20.54H15.54L8.33 7.9L9.74 5.46Z' +
      (s ? 'M20.54 17.79V20.54H19.22L10.13 4.8L10.89 3.46H12.26Z' : 'M20.54 17.79V19.75A0.79 0.79 0 0 1 19.75 20.54H19.22L10.13 4.8L10.89 3.46H12.26Z') +
      (s ? 'M20.54 3.46V16.46L13.03 3.46Z' : 'M19.75 3.46A0.79 0.79 0 0 1 20.54 4.25V16.46L13.03 3.46Z');
    const slices =
      diag +
      L([6.26, 11.5], [11.89, 21.25]) +
      L([8.1, 8.31], [15.57, 21.25]) +
      L([9.94, 5.12], [19.25, 21.25]) +
      L([12.24, 2.75], [21.25, 18.36]);
    icon({
      name: 'affinity-publisher',
      src: 'own',
      keys: 'publishing, serif, layout, book, magazine, print, page, design, logo',
      parts: [
        { style: 'line', body: prism, line: frame },
        { style: 'line', line: slices },
        { style: 'solid', solid: s => tile(s) + strips(s) },
        { style: 'solid', tone: 2, tones: ['duotone'], solid: strips }
      ]
    });
  }

  /* ahrefs: bold geometric lowercase a (L-stem and C-bowl split in solid duo) */
  {
    const sStem = 'M4.86 2H20.57V22H16.29V6.29H4.86Z';
    const sBowl = 'M16.29 9.14L11.62 9.22C5.36 9.81 3.43 11.3 3.43 15.74V16.91C3.43 20.31 5.99 22 9.14 22C10.57 22 12.06 21.72 13.61 20.93L16.29 19.86V15.57L13.05 16.91C11.93 17.53 10.76 17.86 9.85 17.86C8.73 17.86 7.71 17.66 7.71 16.29V15.37C7.8 13.92 9.03 13.38 12.4 13.04L16.29 12.71Z';
    const sFull =
      'M4.86 2V6.29H16.29V9.14L11.62 9.22C5.36 9.81 3.43 11.3 3.43 15.74V16.91C3.43 20.31 5.99 22 9.14 22C10.57 22 12.06 21.72 13.61 20.93L16.29 19.86V22H20.57V2Z' +
      'M16.29 15.57L13.05 16.91C11.93 17.53 10.76 17.86 9.85 17.86C8.73 17.86 7.71 17.66 7.71 16.29V15.37C7.8 13.92 9.03 13.38 12.4 13.04L16.29 12.71Z';
    const lStem = (s, b) => b ? 'M5.61 2.45H20.1V21.55H16.8V5.75H5.61Z' : 'M5.61 2.75H19.82V21.25H17.04V5.54H5.61Z';
    const lBowl = (s, b) => b
      ? 'M16.8 9.5L11.7 9.58C5.9 10.1 3.9 11.4 3.9 15.74V16.91C3.9 20.0 6.1 21.55 9.14 21.55C10.6 21.55 12.0 21.25 13.4 20.45L16.8 19.0V16.05L13.35 17.4C12.1 18.05 10.9 18.25 9.85 18.25C8.35 18.25 7.2 17.65 7.2 16.29V15.37C7.3 13.6 8.85 13.1 12.4 12.8L16.8 12.45Z'
      : 'M17.04 9.89L11.7 9.97C6.0 10.5 4.18 11.7 4.18 15.74V16.91C4.18 19.75 6.3 21.25 9.14 21.25C10.6 21.25 12.0 20.95 13.4 20.2L17.04 18.7V16.32L13.4 17.75C12.1 18.4 10.9 18.61 9.85 18.61C8.15 18.61 6.96 17.95 6.96 16.29V15.37C7.08 13.3 8.65 12.68 12.4 12.29L17.04 11.96Z';
    const lOutline = (s, b) => b
      ? 'M5.61 2.45V5.75H16.8V9.5L11.7 9.58C5.9 10.1 3.9 11.4 3.9 15.74V16.91C3.9 20.0 6.1 21.55 9.14 21.55C10.6 21.55 12.0 21.25 13.4 20.45L16.8 19.0V21.55H20.1V2.45Z' +
        'M16.8 16.05L13.35 17.4C12.1 18.05 10.9 18.25 9.85 18.25C8.35 18.25 7.2 17.65 7.2 16.29V15.37C7.3 13.6 8.85 13.1 12.4 12.8L16.8 12.45Z'
      : 'M5.61 2.75V5.54H17.04V9.89L11.7 9.97C6.0 10.5 4.18 11.7 4.18 15.74V16.91C4.18 19.75 6.3 21.25 9.14 21.25C10.6 21.25 12.0 20.95 13.4 20.2L17.04 18.7V21.25H19.82V2.75Z' +
        'M17.04 16.32L13.4 17.75C12.1 18.4 10.9 18.61 9.85 18.61C8.15 18.61 6.96 17.95 6.96 16.29V15.37C7.08 13.3 8.65 12.68 12.4 12.29L17.04 11.96Z';
    icon({
      name: 'ahrefs',
      src: 'own',
      keys: 'seo, backlinks, analytics, marketing, search, letter a, web, logo',
      parts: [
        { style: 'line', body: (s, b) => lStem(s, b) + lBowl(s, b), line: lOutline },
        { style: 'solid', tones: ['normal'], solid: sFull },
        { style: 'solid', tone: 1, tones: ['duotone'], solid: sBowl },
        { style: 'solid', tone: 2, tones: ['duotone'], solid: sStem }
      ]
    });
  }

  /* airbnb: symmetric Belo loop (single centerline stroke; solid silhouette with teardrop hole) */
  {
    const beloLine =
      'M12 2.66C10.5 2.66 9.5 4.2 8.7 5.8C6.8 9.5 5.2 12.8 4.1 15.3C3.4 16.9 3.3 18.2 3.8 19.3C4.5 20.8 6.0 21.4 7.4 21.3C9.2 21.1 10.8 19.9 12 18.25' +
      'C13.8 16.0 14.8 14.0 14.75 12.3C14.7 10.9 13.5 9.98 12 9.98C10.5 9.98 9.3 10.9 9.25 12.3C9.2 14.0 10.2 16.0 12 18.25' +
      'C13.2 19.9 14.8 21.1 16.6 21.3C18.0 21.4 19.5 20.8 20.2 19.3C20.7 18.2 20.6 16.9 19.9 15.3C18.8 12.8 17.2 9.5 15.3 5.8C14.5 4.2 13.5 2.66 12 2.66Z';
    const beloOuterLine =
      'M12 2.66C10.5 2.66 9.5 4.2 8.7 5.8C6.8 9.5 5.2 12.8 4.1 15.3C3.4 16.9 3.3 18.2 3.8 19.3C4.5 20.8 6.0 21.4 7.4 21.3C9.2 21.1 10.8 19.9 12 18.25' +
      'C13.2 19.9 14.8 21.1 16.6 21.3C18.0 21.4 19.5 20.8 20.2 19.3C20.7 18.2 20.6 16.9 19.9 15.3C18.8 12.8 17.2 9.5 15.3 5.8C14.5 4.2 13.5 2.66 12 2.66Z';
    const beloSolid =
      'M12 2C10.5 2 9.4 2.9 8.4 4.9C6.6 8.5 4.9 11.9 3.5 15.0C2.7 16.7 2.55 18.3 3.2 19.7C4.1 21.4 5.7 22 7.2 22C8.9 22 10.6 20.9 12 19.2' +
      'C13.4 20.9 15.1 22 16.8 22C18.3 22 19.9 21.4 20.8 19.7C21.45 18.3 21.3 16.7 20.5 15.0C19.1 11.9 17.4 8.5 15.6 4.9C14.6 2.9 13.5 2 12 2Z';
    const teardrop = 'M12 10.6C10.8 10.6 9.88 11.4 9.88 12.7C9.88 14.1 10.7 15.6 12 17.25C13.3 15.6 14.12 14.1 14.12 12.7C14.12 11.4 13.2 10.6 12 10.6Z';
    icon({
      name: 'airbnb',
      src: 'own',
      keys: 'travel, stay, lodging, booking, rental, home, belo, loop, logo',
      parts: [
        { style: 'line', body: beloOuterLine, line: beloLine },
        { style: 'solid', solid: beloSolid + teardrop },
        { style: 'solid', tone: 2, tones: ['duotone'], solid: teardrop }
      ]
    });
  }

  /* alacritty: tall chevron A over a flame diamond */
  {
    const lChevron = s => P([[10.4, 2.75], [13.6, 2.75], [20.7, 18.8], [17.2, 18.8], [12, 6.8], [6.8, 18.8], [3.3, 18.8]], s ? 0 : 0.4);
    const lFlame = 'M12 11.1L10.6 15.1Q11.4 18.0 12 20.8Q12.6 18.0 13.4 15.1Z';
    const bFlame = 'M12 11.5L10.95 15.0Q11.55 18.0 12 21.25Q12.45 18.0 13.05 15.0Z';
    const sChevron = s => P([[10.39, 2], [13.61, 2], [20.75, 19.72], [17.76, 19.72], [12, 6.19], [6.24, 19.72], [3.25, 19.72]], s ? 0 : 0.3);
    const sFlame = 'M12 10.28L10.09 14.92C11.31 18.7 11.31 18.7 12 22C12.69 18.7 12.69 18.7 13.91 14.92Z';
    icon({
      name: 'alacritty',
      src: 'own',
      keys: 'terminal, emulator, gpu, cli, shell, rust, chevron, flame, logo',
      parts: [
        { style: 'line', body: lChevron, line: lChevron },
        { style: 'line', body: (s, b) => b ? '' : lFlame, line: (s, b) => b ? '' : lFlame, fill: (s, b) => b ? bFlame : '' },
        { style: 'solid', tone: 1, solid: sFlame },
        { style: 'solid', tone: 2, solid: sChevron }
      ]
    });
  }

  /* aliexpress: shopping bag tile with curved top lip and smiling U-handle */
  {
    const lFrame = s => box(2.75, 2.75, 21.25, 21.25, s ? 0 : 1.5);
    const lLip = s => s ? box(2.75, 2.75, 21.25, 6.25)
      : 'M4.25 2.75H19.75A1.5 1.5 0 0 1 21.25 4.25V7.75A1.5 1.5 0 0 0 19.75 6.25H4.25A1.5 1.5 0 0 0 2.75 7.75V4.25A1.5 1.5 0 0 1 4.25 2.75Z';
    const lLipLine = s => s ? L([2.75, 6.25], [21.25, 6.25]) : 'M2.75 7.75A1.5 1.5 0 0 1 4.25 6.25H19.75A1.5 1.5 0 0 1 21.25 7.75';
    const lSmile = 'M7.25 10.25A4.75 4.75 0 0 0 16.75 10.25';
    const sLip = s => s ? box(2, 2, 22, 4.6)
      : 'M3.56 2H20.44A1.56 1.56 0 0 1 22 3.56V6.16A1.56 1.56 0 0 0 20.44 4.6H3.56A1.56 1.56 0 0 0 2 6.16V3.56A1.56 1.56 0 0 1 3.56 2Z';
    const sBody = s => s ? box(2, 5.35, 22, 22)
      : 'M2 6.91A1.56 1.56 0 0 1 3.56 5.35H20.44A1.56 1.56 0 0 1 22 6.91V20.44A1.56 1.56 0 0 1 20.44 22H3.56A1.56 1.56 0 0 1 2 20.44Z';
    const sSmile = 'M6.33 9.2A5.67 5.67 0 0 0 17.67 9.2A0.72 0.72 0 0 0 16.23 9.2A4.23 4.23 0 0 1 7.77 9.2A0.72 0.72 0 0 0 6.33 9.2Z';
    icon({
      name: 'aliexpress',
      src: 'own',
      keys: 'shopping, marketplace, ecommerce, store, bag, smile, alibaba, logo',
      parts: [
        { style: 'line', body: lLip, line: lFrame },
        { style: 'line', line: lLipLine },
        { style: 'line', line: lSmile },
        { style: 'solid', tone: 1, solid: s => sBody(s) + sSmile },
        { style: 'solid', tone: 2, solid: sLip }
      ]
    });
  }

  /* apache-kafka: vertical column of three rings (middle larger) and two angled rings at +-30 deg */
  {
    const ring = (x, y, R, r) => C(x, y, R) + C(x, y, r);
    const hubs = [
      [9.19, 4.65],
      [9.19, 19.35],
      [15.56, 8.33],
      [15.56, 15.67]
    ];
    const lRings = C(9.19, 12, 2.59) + hubs.map(([x, y]) => C(x, y, 1.94)).join('');
    const lLinks =
      L([9.19, 6.59], [9.19, 9.41]) +
      L([9.19, 14.59], [9.19, 17.41]) +
      L([11.43, 10.71], [13.88, 9.3]) +
      L([11.43, 13.29], [13.88, 14.7]);
    const sLinks = [
      box(8.64, 7.18, 9.74, 8.72),
      box(8.64, 15.28, 9.74, 16.82),
      P([[11.76, 9.88], [13.09, 9.11], [13.64, 10.07], [12.31, 10.84]]),
      P([[11.76, 14.12], [13.09, 14.89], [13.64, 13.93], [12.31, 13.16]])
    ];
    icon({
      name: 'apache-kafka',
      src: 'own',
      keys: 'kafka, streaming, event, broker, queue, messaging, apache, nodes, logo',
      parts: [
        { style: 'line', body: lRings, line: lRings + lLinks },
        ...sLinks.map(d => ({ style: 'solid', tone: 1, solid: d })),
        ...hubs.map(([x, y]) => ({ style: 'solid', tone: 1, solid: ring(x, y, 2.65, 1.23) })),
        { style: 'solid', tone: 2, solid: ring(9.19, 12, 3.39, 1.78) }
      ]
    });
  }

  /* apidog: symmetric horizontal X-bone with notched V-hearts top and bottom */
  {
    const sBone =
      'M2.65 10.44A2.21 2.21 0 0 1 5.77 7.32L6.91 8.43A7.2 7.2 0 0 0 17.09 8.43L18.23 7.32' +
      'A2.21 2.21 0 0 1 21.35 10.44L19.79 12L21.35 13.56A2.21 2.21 0 0 1 18.23 16.68' +
      'L17.09 15.57A7.2 7.2 0 0 0 6.91 15.57L5.77 16.68A2.21 2.21 0 0 1 2.65 13.56L4.21 12Z';
    const sEarTop = 'M7.32 5.77A2.21 2.21 0 0 1 10.44 2.65L12 4.21L13.56 2.65A2.21 2.21 0 0 1 16.68 5.77L15.12 7.33A4.41 4.41 0 0 1 8.88 7.33Z';
    const sEarBot = 'M16.68 18.23A2.21 2.21 0 0 1 13.56 21.35L12 19.79L10.44 21.35A2.21 2.21 0 0 1 7.32 18.23L8.88 16.67A4.41 4.41 0 0 1 15.12 16.67Z';
    const lBone =
      'M3.18 9.91A1.46 1.46 0 0 1 5.24 7.85L6.38 8.96A7.95 7.95 0 0 0 17.62 8.96L18.76 7.85' +
      'A1.46 1.46 0 0 1 20.82 9.91L18.73 12L20.82 14.09A1.46 1.46 0 0 1 18.76 16.15' +
      'L17.62 15.04A7.95 7.95 0 0 0 6.38 15.04L5.24 16.15A1.46 1.46 0 0 1 3.18 14.09L5.27 12Z';
    const lEarTop = 'M7.85 5.24A1.46 1.46 0 0 1 9.91 3.18L12 5.27L14.09 3.18A1.46 1.46 0 0 1 16.15 5.24L14.59 6.8A3.66 3.66 0 0 1 9.41 6.8Z';
    const lEarBot = 'M16.15 18.76A1.46 1.46 0 0 1 14.09 20.82L12 18.73L9.91 20.82A1.46 1.46 0 0 1 7.85 18.76L9.41 17.2A3.66 3.66 0 0 1 14.59 17.2Z';
    icon({
      name: 'apidog',
      src: 'own',
      keys: 'api, testing, documentation, mock, debug, design, butterfly, logo',
      parts: [
        { style: 'line', body: lBone + lEarTop + lEarBot, line: lBone + lEarTop + lEarBot },
        { style: 'solid', tone: 1, solid: sEarTop + sEarBot },
        { style: 'solid', tone: 2, solid: sBone }
      ]
    });
  }

  /* apollo-io: yellow rounded square tile with stylized A and floating inverted triangle dot */
  {
    const sTile = s => box(2, 2, 22, 22, s ? 0 : 1.25);
    const lFrame = s => box(2.75, 2.75, 21.25, 21.25, s ? 0 : 1.1);
    const sDot = 'M16.23 7.65H14.26L15.28 9.39Z';
    const sA = s => s
      ? 'M18.95 17.47L12 5.91L5.05 17.47H10.4L13.03 13.06L11.99 11.32L9.39 15.69H8.22L12 9.29L16.83 17.47Z'
      : 'M18.95 17.47L12 5.91L5.05 17.47H8.76C9.26 17.47 9.75 17.34 10.18 17.1C10.65 16.84 11 16.47 11.27 16.02' +
        'L13.03 13.06L11.99 11.32L9.95 14.71C9.68 15.14 9.32 15.55 8.79 15.66C8.65 15.69 8.5 15.69 8.22 15.69' +
        'L12 9.29L16.83 17.47Z';
    const sMark = s => sDot + sA(s);
    const lA = s => s
      ? 'M17.4 16.65L12 7.65L6.6 16.65H9.3L11.8 12.5'
      : 'M17.4 16.65L12 7.65L6.6 16.65H8.3Q9.3 16.65 9.8 15.8L11.8 12.5';
    icon({
      name: 'apollo-io',
      src: 'own',
      keys: 'sales, outreach, crm, leads, b2b, prospecting, letter a, tile, logo',
      parts: [
        { style: 'line', body: lFrame, line: lFrame },
        { style: 'line', line: lA },
        { style: 'line', fill: sDot },
        { style: 'solid', solid: s => sTile(s) + sMark(s) },
        { style: 'solid', tone: 2, tones: ['duotone'], solid: sMark }
      ]
    });
  }

  /* apple-logo: bitten apple silhouette with tilted leaf */
  {
    const sBody =
      'M19.62 8.82C19.51 8.91 17.46 10.06 17.46 12.63C17.46 15.6 20.06 16.65 20.14 16.67' +
      'C20.13 16.74 19.73 18.11 18.77 19.51C17.91 20.74 17.02 21.97 15.66 21.97' +
      'C14.3 21.97 13.95 21.18 12.38 21.18C10.85 21.18 10.3 22 9.06 22' +
      'C7.81 22 6.95 20.86 5.95 19.46C4.79 17.82 3.86 15.26 3.86 12.84' +
      'C3.86 8.95 6.39 6.89 8.87 6.89C10.2 6.89 11.3 7.75 12.13 7.75' +
      'C12.92 7.75 14.15 6.83 15.66 6.83C16.23 6.83 18.27 6.89 19.62 8.82Z';
    const sLeaf =
      'M14.94 5.19C15.56 4.45 16 3.43 16 2.4C16 2.26 15.99 2.12 15.97 2' +
      'C14.95 2.04 13.75 2.67 13.02 3.52C12.45 4.16 11.92 5.19 11.92 6.23' +
      'C11.92 6.38 11.95 6.54 11.96 6.59C12.02 6.6 12.13 6.61 12.23 6.61' +
      'C13.14 6.61 14.28 6.01 14.94 5.19Z';
    const lBody =
      'M18.65 9.15C17.4 9.85 16.71 10.8 16.71 12.63C16.71 14.8 17.8 15.85 19.25 16.45' +
      'C19.15 16.9 18.85 18.1 18.05 19.2C17.35 20.2 16.6 21.22 15.55 21.22' +
      'C14.45 21.22 13.95 20.43 12.38 20.43C10.85 20.43 10.3 21.25 9.15 21.25' +
      'C8.1 21.25 7.45 20.3 6.55 19.05C5.45 17.5 4.61 15.1 4.61 12.84' +
      'C4.61 9.5 6.8 7.64 8.95 7.64C10.15 7.64 11.2 8.5 12.13 8.5' +
      'C13.0 8.5 14.15 7.58 15.55 7.58C16.5 7.58 17.7 7.85 18.65 9.15Z';
    const lLeaf =
      'M14.75 5.05C15.3 4.4 15.65 3.45 15.6 2.5C14.75 2.55 13.75 3.1 13.1 3.85' +
      'C12.55 4.5 12.25 5.35 12.35 6.1C13.15 6.1 14.15 5.7 14.75 5.05Z';
    icon({
      name: 'apple-logo',
      src: 'own',
      keys: 'apple, mac, iphone, ipad, ios, macos, fruit, tech, brand, logo',
      parts: [
        { style: 'line', body: lBody, line: lBody },
        { style: 'line', body: (s, b) => b ? '' : lLeaf, line: (s, b) => b ? '' : lLeaf, fill: (s, b) => b ? sLeaf : '' },
        { style: 'solid', tone: 1, solid: sBody },
        { style: 'solid', tone: 2, solid: sLeaf }
      ]
    });
  }

  /* appwrite: geometric C with bottom bar and separate middle bar */
  {
    const sMain = 'M22 16.47V20.95H10.95A8.95 8.95 0 1 1 19.56 9.55H14.69A4.47 4.47 0 1 0 10.95 16.47Z';
    const sMid = 'M22 10.78V15.24H14.03A4.47 4.47 0 0 0 15.25 10.78Z';
    const lMain = 'M21.25 17.22V20.2H10.95A8.2 8.2 0 1 1 18.5 8.8H15.07A5.22 5.22 0 1 0 10.95 17.22Z';
    const lMid = 'M21.25 11.53V14.49H15.54A5.22 5.22 0 0 0 16.15 11.53Z';
    icon({
      name: 'appwrite',
      src: 'own',
      keys: 'backend, baas, cloud, database, auth, open source, dev, api, logo',
      parts: [
        { style: 'line', body: lMain + lMid, line: lMain + lMid },
        { style: 'solid', tone: 1, solid: sMain },
        { style: 'solid', tone: 2, solid: sMid }
      ]
    });
  }

  /* arc-browser: stylized A ribbon intertwined over-under with a curved U swoosh */
  {
    const arc = (w, g = 0) => {
      const O = [11.55, 7.25], Rc = 8.3, ri = n(Rc - w), ro = n(Rc + w), r = n(w);
      const A = [11.54, 5.81], BL = [5.65, 18.16], BR = [17.43, 18.16];
      const nl = [-0.9026, -0.4305], ul = [-0.4305, 0.9026];
      const nr = [0.9026, -0.4305], ur = [0.4305, 0.9026];
      const pt = (b, nm, uv, u, t) => `${n(b[0] + u * nm[0] + t * uv[0])} ${n(b[1] + u * nm[1] + t * uv[1])}`;
      const hit = (dx, dy, nm, uv, u, R) => {
        const dn = dx * nm[0] + dy * nm[1], du = dx * uv[0] + dy * uv[1];
        return -du + Math.sqrt(R * R - (dn + u) * (dn + u));
      };
      const tip = (R, deg) => `${n(O[0] + R * Math.cos(deg * Math.PI / 180))} ${n(O[1] + R * Math.sin(deg * Math.PI / 180))}`;
      const dx = A[0] - O[0], dy = A[1] - O[1];
      const lOi = pt(A, nl, ul, w, hit(dx, dy, nl, ul, w, ri - g));
      const lOo = pt(A, nl, ul, w, hit(dx, dy, nl, ul, w, ro + g));
      const lIi = pt(A, nl, ul, -w, hit(dx, dy, nl, ul, -w, ri - g));
      const lIo = pt(A, nl, ul, -w, hit(dx, dy, nl, ul, -w, ro + g));
      const rOi = pt(A, nr, ur, w + g, hit(dx, dy, nr, ur, w + g, ri));
      const rOo = pt(A, nr, ur, w + g, hit(dx, dy, nr, ur, w + g, ro));
      const rIi = pt(A, nr, ur, -w - g, hit(dx, dy, nr, ur, -w - g, ri));
      const rIo = pt(A, nr, ur, -w - g, hit(dx, dy, nr, ur, -w - g, ro));
      const I = `${A[0]} ${n(A[1] + w / 0.4305)}`;
      return {
        aUp: `M${lOi}L${pt(A, nl, ul, w, 0)}A${r} ${r} 0 0 1 ${pt(A, nr, ur, w, 0)}L${pt(BR, nr, ur, w, 0)}A${r} ${r} 0 0 1 ${pt(BR, nr, ur, -w, 0)}L${I}L${lIi}A${ri} ${ri} 0 0 1 ${lOi}Z`,
        aFoot: `M${lOo}A${ro} ${ro} 0 0 0 ${lIo}L${pt(BL, nl, ul, -w, 0)}A${r} ${r} 0 0 1 ${pt(BL, nl, ul, w, 0)}Z`,
        sL: `M${tip(ri, 152)}A${ri} ${ri} 0 0 0 ${rIi}L${rIo}A${ro} ${ro} 0 0 1 ${tip(ro, 152)}A${r} ${r} 0 0 1 ${tip(ri, 152)}Z`,
        sR: `M${rOi}A${ri} ${ri} 0 0 0 ${tip(ri, 9)}A${r} ${r} 0 0 1 ${tip(ro, 9)}A${ro} ${ro} 0 0 1 ${rOo}Z`
      };
    };
    const S = arc(2.17, .9), L1 = arc(1.42), B1 = arc(1.65);
    const lAll = (s, b) => { const g = b ? B1 : L1; return g.aUp + g.aFoot + g.sL + g.sR; };
    icon({
      name: 'arc-browser',
      src: 'own',
      keys: 'browser, web, internet, the browser company, letter a, swoosh, tabs, logo',
      parts: [
        { style: 'line', body: lAll, line: lAll },
        { style: 'solid', tone: 1, solid: S.sL + S.sR },
        { style: 'solid', tone: 2, solid: S.aUp + S.aFoot }
      ]
    });
  }
}
