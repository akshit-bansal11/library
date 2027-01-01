{
  const add = (name, keys, ...parts) => icon({ name, src: 'own', keys, parts: parts.flat() });
  const disc = (name, keys, mark, extra = []) => add(name, keys,
    { line: C(12, 12, 9.25), body: C(12, 12, 9.25) }, { fill: mark, style: 'line', tone: 2 },
    { style: 'solid', solid: C(12, 12, 10) + mark }, { style: 'solid', tones: ['duotone'], solid: mark, tone: 2 }, extra);

  { /* Four leaning blocks around a centre channel. */
    const ur = 'M12.34 2.41C12.34 2.12 12.66 1.95 12.89 2.12L16.76 5C17.08 5.23 17.06 5.69 16.74 5.89L12.87 8.41C12.64 8.57 12.34 8.4 12.34 8.13Z';
    const ul = 'M11.66 2.35C11.66 2.07 11.37 1.92 11.15 2.05L5.97 5.29C5.77 5.42 5.65 5.65 5.65 5.88V11.29C5.65 11.54 5.79 11.75 5.97 11.88L11.13 15.12C11.36 15.27 11.66 15.1 11.66 14.84Z';
    const lr = 'M12.34 14.84V9.91C12.34 9.68 12.45 9.46 12.66 9.32L17.31 6.41C17.76 6.12 18.35 6.44 18.35 6.99V11.24C18.35 11.6 18.16 11.92 17.85 12.11L12.85 15.14C12.63 15.27 12.34 15.1 12.34 14.84Z';
    const ll = 'M11.66 21.66V16.6C11.66 16.37 11.55 16.15 11.34 16.01L6.39 12.91C6.07 12.7 5.65 12.94 5.65 13.3V18.12C5.65 18.34 5.77 18.57 5.97 18.7L11.15 21.94C11.37 22.09 11.66 21.92 11.66 21.66Z';
    const a = s => P([[10.9, 3.35], [10.9, 13.9], [6.4, 11.1], [6.4, 6.15]], s ? 0 : .3);
    const b = s => P([[13.1, 3.5], [15.85, 5.5], [13.1, 7.3]], s ? 0 : .3);
    const c = s => P([[13.1, 9.95], [17.6, 7.15], [17.6, 11.4], [13.1, 14.15]], s ? 0 : .3);
    const d = s => P([[6.4, 13.75], [10.9, 16.55], [10.9, 20.75], [6.4, 17.95]], s ? 0 : .3);
    add('procure', 'procure, procurement, purchasing, spend, vendors, orders, blocks, finance',
      { line: a, body: a, tone: 2 }, { line: b, body: b }, { line: c, body: c, tone: 2 }, { line: d, body: d },
      { style: 'solid', solid: ul, tone: 2 }, { style: 'solid', solid: ur + ll }, { style: 'solid', solid: lr, tone: 2 });
  }

  { /* Three slanted bars on the coin, the middle one leaning back. */
    const top = 'M7.5 7.13C7.58 7.05 7.69 7 7.81 7H18.45C18.64 7 18.74 7.23 18.6 7.37L16.5 9.47C16.42 9.56 16.31 9.6 16.19 9.6H5.55C5.34 9.6 5.28 9.35 5.4 9.23Z';
    const mid = 'M16.5 11.03C16.42 10.94 16.31 10.9 16.19 10.9H5.55C5.34 10.9 5.28 11.15 5.4 11.27L7.5 13.37C7.58 13.45 7.69 13.5 7.81 13.5H18.45C18.64 13.5 18.74 13.27 18.6 13.13Z';
    const low = 'M7.5 14.98C7.58 14.89 7.69 14.85 7.81 14.85H18.45C18.64 14.85 18.74 15.08 18.6 15.22L16.5 17.32C16.42 17.4 16.31 17.45 16.19 17.45H5.55C5.34 17.45 5.28 17.2 5.4 17.08Z';
    disc('solana', 'solana, sol, crypto, blockchain, coin, web3, currency, token', top + mid + low);
  }

  { /* Wordmark only: its first letter, the heavy s with square ends. */
    const s = 'M16.75 6.3C15.6 5 14 4.25 12 4.25C9.3 4.25 7.25 5.6 7.25 8C7.25 10.2 9 11 12.2 11.7C15.4 12.4 17 13.4 17 15.8C17 18.3 14.9 19.75 12 19.75C9.8 19.75 8 19.1 6.7 17.8';
    add('soldera', 'soldera, wordmark, letter, s, platform, software, company, brand',
      { line: s }, { body: 'M12.2 11.7C15.4 12.4 17 13.4 17 15.8C17 18.3 14.9 19.75 12 19.75C9.8 19.75 8 19.1 6.7 17.8Z' },
      { style: 'solid', solid: s, width: 3.4 }, { style: 'solid', tones: ['duotone'], solid: 'M16.75 6.3C15.6 5 14 4.25 12 4.25C9.3 4.25 7.25 5.6 7.25 8C7.25 10.2 9 11 12.2 11.7', width: 3.4, tone: 2 });
  }

  { /* The gem with the t and its ring. */
    const gem = 'M5.66 3.39L2.01 11.05C1.99 11.1 2 11.18 2.05 11.22L11.9 20.66C11.95 20.71 12.05 20.71 12.1 20.66L21.95 11.22C22 11.18 22.01 11.11 21.99 11.05L18.34 3.39C18.31 3.33 18.26 3.3 18.2 3.3H5.8C5.74 3.3 5.69 3.33 5.66 3.39Z';
    const t = 'M7.25 5.67H16.75V8H13.27V9.7C15.76 9.81 17.63 10.24 17.63 10.76C17.63 11.29 15.76 11.72 13.27 11.83V17.13H10.74V11.83C8.24 11.72 6.37 11.29 6.37 10.76C6.37 10.24 8.24 9.81 10.74 9.7V8H7.25Z';
    const line = s => P([[6.2, 4.05], [17.8, 4.05], [21.2, 11.05], [12, 19.9], [2.8, 11.05]], s ? 0 : .3);
    add('tether', 'tether, usdt, stablecoin, crypto, dollar, coin, currency, token',
      { line, body: line }, { fill: t, style: 'line', tone: 2 },
      { style: 'solid', solid: (s, b) => gem + t }, { style: 'solid', tones: ['duotone'], solid: t, tone: 2 });
  }

  { /* The faceted gem cut from the disc. */
    const out = 'M8.59 7.58H15.41C16.67 7.58 17.47 8.94 16.84 10.03L12.62 17.34C12.34 17.81 11.66 17.81 11.38 17.34L7.17 10.03C6.53 8.94 7.33 7.58 8.59 7.58Z';
    const holes = 'M11.38 15.15V8.83H8.58C8.28 8.83 8.1 9.15 8.24 9.41L10.46 13.37ZM12.62 15.15L13.54 13.37L15.75 9.41C15.9 9.15 15.72 8.83 15.41 8.83H12.62Z';
    disc('ton', 'ton, toncoin, telegram, crypto, blockchain, gem, coin, web3', out + holes);
  }

  { /* The folded paper triangle with its three creases. */
    const out = 'M6.82 6.87C6.95 6.86 13.94 8.11 15.44 8.38C15.52 8.41 15.59 8.44 15.69 8.51C16.31 9.04 17.07 9.79 17.62 10.28L17.79 10.5L11.72 17.8C11.72 17.8 11.42 18.18 11.32 18.18C11.19 18.16 11.12 17.96 11.08 17.85C10.47 16.23 7.36 9.36 6.57 7.26V7.09C6.62 6.95 6.7 6.88 6.82 6.87Z';
    const creases = 'M8 7.9L14.9 9.15L12.4 11.45ZM15.65 9.55L16.85 10.65L13.6 11.35ZM12.2 12.5L16.1 11.65L11.65 17ZM7.6 8.65L11.55 11.95L10.95 15.9Z';
    disc('tron', 'tron, trx, crypto, blockchain, coin, web3, currency, token', out + creases);
  }
}
