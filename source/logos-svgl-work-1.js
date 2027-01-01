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
}
