{
  const S = (d, w, tone = 1) => [{ line: d, tone }, { style: 'solid', solid: d, width: w, tone }];
  const add = (name, keys, ...parts) => icon({ name, src: 'own', keys, parts: parts.flat() });

  { /* Two wavy rings, four-fold: the quadrant is turned three times. */
    const ring = (top, segs) => {
      const turn = (p, k) => { let [x, y] = p; for (let i = 0; i < k; i++) [x, y] = [24 - y, x]; return [+x.toFixed(3), +y.toFixed(3)].join(' '); };
      let d = 'M' + turn([12, top], 0);
      for (let k = 0; k < 4; k++) for (const s of segs) d += 'C' + s.map(p => turn(p, k)).join(' ');
      return d + 'Z';
    };
    const outer = ring(2.6, [[[13, 2.6], [13.8, 3.3], [15, 4.6]], [[17.3, 4.65], [18.2, 4.75], [18.73, 5.27]], [[19.25, 5.8], [19.35, 6.7], [19.4, 9]], [[20.7, 10.2], [21.4, 11], [21.4, 12]]]);
    const inner = ring(6.15, [[[12.5, 6.15], [13, 6.65], [13.85, 7.45]], [[15.2, 7.5], [15.9, 7.6], [16.15, 7.85]], [[16.4, 8.1], [16.5, 8.8], [16.55, 10.15]], [[17.35, 11], [17.85, 11.5], [17.85, 12]]]);
    add('documenso', 'documenso, documents, signing, signature, contracts, esign, open, source',
      S(outer, 1.15), S(inner, 1.15, 2), [{ body: inner }]);
  }

  { /* The dinosaur: spiked back, snout with its mouth, closed eye, two nostrils, keyboard. */
    const dino = 'M6.1 4.1L6.4 3.5L7.15 4.1L7.65 3.5L8.15 4.1L8.65 3.5L9.2 4.1H18.4C19.55 4.1 20.46 5 20.46 6.15V18.45C20.46 19.6 19.55 20.5 18.4 20.5H6.1C4.95 20.5 4.05 19.6 4.05 18.45C3.3 18.45 2.65 18.05 2.3 17.4C2.8 17 3.6 17.2 4.05 17.6V16.4L3.5 16L4.05 15.4L3.5 14.8L4.05 14.35L3.5 13.8L4.05 13.3L3.5 12.8L4.05 12.3L3.5 11.8L4.05 11.25L3.5 10.75L4.05 10.25L3.5 9.7L4.05 9.2L3.5 8.7L4.05 8.2L3.5 7.7L4.05 7.15L3.5 6.65L4.05 6.15C4.05 5 4.95 4.1 6.1 4.1Z';
    const mouth = s => s ? 'M20.46 7.2L13.3 7.65H12.3V9.75H13.3L20.46 10.25' : 'M20.46 7.2L13.3 7.65C12.7 7.65 12.3 8.15 12.3 8.7C12.3 9.3 12.7 9.75 13.3 9.8L20.46 10.25';
    const eye = 'M6.9 7.6a1.35 1.35 0 0 1 2.7 0';
    const dots = C(15.2, 5.9, .35) + C(17.3, 5.8, .35);
    const keys = s => P([[12.2, 13], [20.8, 10.5], [21.75, 13.75], [13.15, 16.25]], s ? 0 : .6);
    const slot = 'M20.46 7.6L13.3 8.1C12.5 8.2 12.5 9.25 13.3 9.35L20.46 9.8Z';
    add('docusaurus', 'docusaurus, documentation, docs, dinosaur, static, site, generator, react',
      { line: dino, body: dino }, { line: mouth }, { line: eye, tone: 2 }, { fill: dots, tone: 2, style: 'line' },
      { line: keys, tone: 2 },
      { style: 'solid', solid: dino, cuts: [{ d: (s) => slot + keys(s) + C(15.2, 5.9, .6) + C(17.3, 5.8, .6) + 'M6.3 7.7a1.95 1.95 0 0 1 3.9 0h-1.2a.75.75 0 0 0-1.5 0Z' }] },
      { style: 'solid', solid: s => P([[13.6, 13.35], [19.9, 11.5], [20.5, 13.4], [14.15, 15.25]], s ? 0 : .4), tone: 2 },
      { style: 'solid', tones: ['duotone'], solid: slot, tone: 2 });
  }

  { /* A disc with a round counter and the ascender cut through its rim. */
    const disc = 'M16.73 4.65A9.32 9.32 0 1 1 14.59 3.73V9.14A4.78 4.78 0 1 0 16.73 13.12Z';
    const line = 'M17.45 6.07A8.57 8.57 0 1 1 13.85 4.31V7.93A5.53 5.53 0 1 0 17.45 12.5Z';
    const mark = 'M14.59 3.73Q15.7 4 16.73 4.65V13.12A4.78 4.78 0 1 1 14.59 9.14Z';
    add('dub', 'dub, links, short, shortener, url, analytics, attribution, marketing',
      { line, body: line }, { style: 'solid', solid: disc }, { style: 'solid', tones: ['duotone'], solid: mark, tone: 2 },
      { line: mark, tones: ['duotone'], tone: 2 });
  }

  { /* The duck in its ringed disc: eyes, beak and bow tie. */
    const duck = 'M8.2 5.4C10 5 11.4 5.6 12 6.6C14 7 15 8.8 15.1 10.9C16 11 17.2 10.5 17.6 11C18 11.8 16.6 12.5 15.2 12.7C16.2 13.2 17 13.5 17 14.1C16.5 14.9 14.5 15.2 12.4 15C12.4 15.5 12.5 15.9 12.7 16.4C13.4 16.4 14.7 15.7 15.4 15.9C16 16.5 16.1 18.6 15.7 19.3C15 19.5 14 19.1 13.4 18.9L13.8 20C12.5 20.5 11.2 20.5 9.9 20.1L8.2 14.2C7.5 11.4 6.7 8.6 8.5 7.3C8.9 7 9.4 6.8 10 6.6C9.5 6 8.9 5.9 8.2 6.2Z';
    const eyes = C(10.1, 9.2, .8) + C(13.6, 8.9, .65);
    const beak = 'M12.4 12.9Q14.5 13.3 16.6 12.3Q15.2 14.5 12.4 12.9Z';
    const bow = 'M10.6 16.9Q11.6 17 12.3 17.5Q12.9 17.2 13.4 17.5Q14.2 16.9 15 16.7Q15.4 17.7 15 18.6Q14.2 18.5 13.5 18.1Q12.8 18.5 12.2 18.2Q11.6 18.8 10.8 19Q10.4 18 10.6 16.9Z';
    add('duckduckgo', 'duckduckgo, duck, search, engine, privacy, private, browser, web',
      { line: C(12, 12, 9.25), body: C(12, 12, 9.25) }, { line: duck, tone: 2 }, { fill: eyes + bow, style: 'line', tone: 2 },
      { style: 'solid', solid: C(12, 12, 10) + C(12, 12, 9.2) + C(12, 12, 8.45), cuts: [{ d: duck + eyes + beak + bow }] },
      { style: 'solid', tones: ['duotone'], solid: duck + eyes + beak + bow, tone: 2 });
  }

  { /* The four lower-case letters as centre lines. */
    const e = 'M2.5 12.1H6.5C6.5 11 5.8 10.25 4.5 10.25C3.3 10.25 2.5 11 2.5 12.2C2.5 13.4 3.3 14 4.6 14C5.5 14 6.2 13.6 6.4 13.1';
    const b = 'M7.5 8V14.3M7.5 11.3C8 10.5 8.7 10.25 9.7 10.25C11 10.25 11.7 11 11.7 12.1C11.7 13.2 10.9 14 9.7 14C8.6 14 7.9 13.5 7.5 12.9';
    const a = 'M13 11C13.2 10.4 13.9 10.2 14.7 10.2C15.8 10.2 16.4 10.7 16.4 11.5V14.3M16.4 11.9C14.2 11.9 12.6 12 12.6 13C12.6 13.7 13.2 14.1 14.1 14.1C15.4 14.1 16.4 13.3 16.4 12.4';
    const y = 'M16.9 10L19.25 14.6M21.5 10L18.4 16';
    add('ebay', 'ebay, auction, marketplace, shopping, buy, sell, store, commerce',
      S(e, 1.4), S(b, 1.4, 2), S(a, 1.4), S(y, 1.4, 2), [{ body: C(4.5, 12.1, 2) + C(9.6, 12.1, 2.1) + C(14.4, 13, 1.7) }]);
  }
}
