{
  const add = (name, keys, ...parts) => icon({ name, src: 'own', keys, parts: parts.flat() });
  const disc = (name, keys, mark, extra = []) => add(name, keys,
    { line: C(12, 12, 9.25), body: C(12, 12, 9.25) }, { fill: mark, style: 'line', tone: 2 },
    { style: 'solid', solid: C(12, 12, 10) + mark }, { style: 'solid', tones: ['duotone'], solid: mark, tone: 2 }, extra);

  { /* The a of three sticks, cut from the tile. */
    const a = 'M11.91 6.6L12.32 5.9C12.57 5.46 13.13 5.31 13.56 5.56C14 5.81 14.15 6.37 13.9 6.81L10 13.56H12.82C13.73 13.56 14.25 14.63 13.85 15.38H5.57C5.07 15.38 4.66 14.97 4.66 14.47C4.66 13.96 5.07 13.56 5.57 13.56H7.89L10.86 8.41L9.94 6.8C9.69 6.37 9.83 5.81 10.27 5.56C10.71 5.31 11.26 5.46 11.52 5.89Z';
    const foot = 'M8.4 16.32L7.53 17.83C7.28 18.27 6.72 18.42 6.28 18.17C5.85 17.92 5.7 17.36 5.95 16.92L6.6 15.8C7.33 15.57 7.93 15.75 8.4 16.32Z';
    const right = 'M15.94 13.56H18.31C18.81 13.56 19.22 13.97 19.22 14.47C19.22 14.98 18.81 15.38 18.31 15.38H16.99L17.88 16.92C18.13 17.36 17.98 17.91 17.54 18.17C17.11 18.42 16.55 18.27 16.3 17.83C14.8 15.24 13.68 13.3 12.94 12.01C12.17 10.7 12.72 9.38 13.26 8.9C13.86 9.93 14.76 11.49 15.94 13.56Z';
    const mark = a + foot + right;
    const tile = s => box(2, 2, 22, 22, s ? 0 : 4.04), line = s => box(2.75, 2.75, 21.25, 21.25, s ? 0 : 3.5);
    add('app-store', 'app, store, apple, ios, download, applications, mobile, marketplace',
      { line, body: line }, { fill: mark, style: 'line', tone: 2 },
      { style: 'solid', solid: (s, b) => tile(s) + mark }, { style: 'solid', tones: ['duotone'], solid: mark, tone: 2 });
  }

  { /* Five diamonds and chevrons cut from the coin. */
    const mark = 'M9.41 10.94L12 8.35L14.59 10.94L16.1 9.43L12 5.33L7.9 9.43ZM5.33 12L6.84 10.49L8.35 12L6.84 13.51ZM9.41 13.06L12 15.65L14.59 13.06L16.1 14.57L12 18.67L7.9 14.57ZM15.65 12L17.16 10.49L18.67 12L17.16 13.51ZM13.53 12L12 13.53L10.47 12L12 10.47Z';
    disc('bnb', 'bnb, binance, coin, crypto, chain, exchange, token, blockchain', mark);
  }

  { /* The crossed d cut from the coin. */
    const d = 'M8.32 12.6H7.33V11.07H8.32V6.67H12.69C15.5 6.67 17.33 9 17.33 12C17.33 15 15.5 17.33 12.69 17.33H8.32ZM10.17 11.07H13.04V12.6H10.17V15.81H11.98C14.5 15.81 15.49 14.2 15.49 12C15.49 9.8 14.5 8.19 11.98 8.19H10.17Z';
    disc('dogecoin', 'dogecoin, doge, crypto, coin, currency, meme, shiba, blockchain', d);
  }

  { /* The two-part crystal on the coin. */
    const gem = 'M12.33 15.98L17.33 13.08L12.33 20L7.33 13.08ZM12.33 4L17.33 12.15L12.33 15.05L7.33 12.15Z';
    disc('ethereum', 'ethereum, eth, crypto, coin, ether, web3, blockchain, crystal', gem);
  }

  { /* Eight petals round the hub, turned in steps of an eighth. */
    const turn = ([x, y], k) => {
      const a = k * Math.PI / 4, c = Math.cos(a), s = Math.sin(a), u = x - 12, v = y - 12;
      return [+(12 + u * c - v * s).toFixed(3), +(12 + u * s + v * c).toFixed(3)];
    };
    const wide = k => s => P([[9.35, 2.4], [11.2, 2.05], [11.2, 4.55], [12.8, 4.55], [12.8, 2.05], [14.65, 2.4], [13.05, 7.4], [12, 8.2], [10.95, 7.4]].map(p => turn(p, k)), s ? 0 : .35);
    const thin = k => s => P([[10, 3.1], [12, 2.75], [14, 3.1], [12.6, 7], [12, 7.4], [11.4, 7]].map(p => turn(p, k)), s ? 0 : .4);
    const part = (k, tone) => [{ line: thin(k), body: thin(k), tone }, { style: 'solid', solid: wide(k), tone }];
    add('formance', 'formance, ledger, fintech, payments, infrastructure, money, flows, open',
      [0, 1, 2, 3, 4, 5, 6, 7].map(k => part(k, k % 2 ? 1 : 2)).flat());
  }

  { /* The play triangle in its four facets. */
    const left = 'M2.95 3.64C2.9 3.8 2.9 4.02 2.9 4.23V19.77C2.9 19.99 2.9 20.15 2.95 20.37L11.4 11.97Z';
    const top = 'M10.69 12.68L15.76 7.67L6.33 2.33C6 2.11 5.57 2 5.13 2C4.1 2 3.17 2.71 2.95 3.64Z';
    const low = 'M10.71 11.29L2.95 20.37C3.23 21.33 4.13 22 5.13 22C5.57 22 5.95 21.89 6.28 21.67L15.81 16.23Z';
    const tip = 'M19.85 10.01L15.76 7.67L11.4 11.97L15.81 16.23L19.9 13.94C20.61 13.55 21.1 12.79 21.1 11.97C21.05 11.16 20.56 10.39 19.85 10.01Z';
    const out = 'M3.65 4.2C3.75 3.35 4.35 2.75 5.15 2.75C5.45 2.75 5.7 2.85 5.95 3L19.5 10.65C20.1 11 20.35 11.45 20.35 11.95C20.35 12.5 20.05 13 19.5 13.3L5.9 21.05C5.65 21.2 5.4 21.25 5.15 21.25C4.35 21.25 3.65 20.6 3.65 19.75Z';
    add('google-play', 'google, play, store, android, apps, download, games, triangle',
      { line: out, body: out }, { line: 'M3.9 3.4L15.8 15.6M3.9 20.6L15.8 8.4', tone: 2 },
      ...[[left], [tip], [top, 2], [low, 2]].map(([solid, tone]) => ({ style: 'solid', tones: ['duotone'], solid, tone })),
      /* One strength: the four facets stand apart. */
      { style: 'solid', tones: ['normal'], solid: 'M3 3.4L10.2 12L3 20.6ZM4.4 2.4Q5.3 1.8 6.3 2.4L15 7.3L11.5 10.9ZM4.4 21.6L11.5 13.1L15 16.7L6.3 21.6Q5.3 22.2 4.4 21.6ZM16.4 8.1L20 10.1Q22 12 20 13.9L16.4 15.9L12.7 12Z' });
  }
}
