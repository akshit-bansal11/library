{
  const add = (name, keys, ...parts) => icon({ name, src: 'own', keys, parts: parts.flat() });

  { /* The shield split down its axis. */
    const l = 'M3.15 4.89L12 2V22C5.68 19.33 3.15 14.22 3.15 11.33Z';
    const r = 'M20.85 4.89L12 2V22C18.32 19.33 20.85 14.22 20.85 11.33Z';
    const li = 'M3.9 5.45L11.25 3.05V20.8C6 18.35 3.9 13.9 3.9 11.35Z';
    const ri = 'M20.1 5.45L12 2.8V21.15C17.7 18.5 20.1 13.9 20.1 11.35Z';
    add('trust-wallet', 'trust, wallet, crypto, shield, security, web3, tokens, blockchain',
      { line: li, body: li }, { line: ri, body: ri, tone: 2 }, { style: 'solid', solid: l }, { style: 'solid', solid: r, tone: 2 });
  }

  { /* Three rising slants. */
    const a = 'M5.18 6.88C3.86 6.88 2.96 7.46 2.27 8.1L2 8.37L4.88 11.26L7.76 8.37C7.21 7.62 6.19 6.88 5.18 6.88Z';
    const b = 'M12.29 6.88C10.98 6.88 10.07 7.46 9.39 8.1L9.12 8.37L5.56 11.93L8.44 14.81L14.87 8.37C14.32 7.62 13.3 6.88 12.29 6.88Z';
    const c = 'M19.42 6.88C18.11 6.88 17.2 7.46 16.51 8.1L16.24 8.37L9.12 15.5L9.87 16.25C11.03 17.41 12.94 17.41 14.11 16.25L22 8.37C21.46 7.62 20.43 6.88 19.42 6.88Z';
    const al = 'M5.1 7.65C4.3 7.65 3.65 7.95 3.05 8.4L4.9 10.2L6.7 8.4C6.25 7.95 5.7 7.65 5.1 7.65Z';
    const bl = 'M12.25 7.65C11.4 7.65 10.7 8 9.9 8.7L6.65 11.95L8.45 13.75L13.8 8.4C13.35 7.95 12.8 7.65 12.25 7.65Z';
    const cl = 'M19.4 7.65C18.5 7.65 17.8 8 17.05 8.7L10.2 15.5L10.4 15.7C11.3 16.6 12.65 16.6 13.55 15.7L20.9 8.4C20.45 7.95 19.9 7.65 19.4 7.65Z';
    add('whop', 'whop, marketplace, creators, commerce, memberships, digital, store, community',
      { line: al + bl, body: al + bl }, { line: cl, body: cl, tone: 2 }, { style: 'solid', solid: a + b }, { style: 'solid', solid: c, tone: 2 });
  }

  { /* The x of two facing curves on a disc. */
    const top = 'M16.24 7.33H17.98L14.37 10.91C13.06 12.2 10.94 12.2 9.63 10.91L6.02 7.33H7.76L10.5 10.05C11.33 10.87 12.67 10.87 13.5 10.05Z';
    const low = 'M7.74 17.27H6L9.63 13.68C10.94 12.38 13.06 12.38 14.37 13.68L18 17.27H16.26L13.5 14.53C12.67 13.71 11.33 13.71 10.5 14.53Z';
    add('xrp', 'xrp, ripple, crypto, currency, coin, payments, ledger, blockchain',
      { line: C(12, 12, 9.25), body: C(12, 12, 9.25) }, { fill: top + low, style: 'line', tone: 2 },
      { style: 'solid', solid: C(12, 12, 10) + top + low }, { style: 'solid', tones: ['duotone'], solid: top + low, tone: 2 });
  }

  { /* The butterfly, two mirrored wings. */
    const wing = (k) => {
      const x = v => +(12 + k * v).toFixed(3);
      return `M12 11.47C${x(-.91)} 9.6 ${x(-3.37)} 6.11 ${x(-5.66)} 4.39C${x(-7.32)} 3.14 ${x(-10)} 2.18 ${x(-10)} 5.24C${x(-10)} 5.85 ${x(-9.65)} 10.37 ${x(-9.44)} 11.11C${x(-8.73)} 13.66 ${x(-6.13)} 14.31 ${x(-3.81)} 13.91C${x(-7.86)} 14.6 ${x(-8.89)} 16.88 ${x(-6.67)} 19.16C${x(-2.45)} 23.49 ${x(-.6)} 18.08 ${x(-.13)} 16.69L12 16.42Z`;
    };
    const line = (k) => {
      const x = v => +(12 + k * v).toFixed(3);
      return `M12 13.2C${x(-1.2)} 10.5 ${x(-3.7)} 6.9 ${x(-6.1)} 5C${x(-8)} 3.6 ${x(-9.25)} 3.4 ${x(-9.25)} 5.3C${x(-9.25)} 6 ${x(-8.9)} 10.2 ${x(-8.7)} 10.9C${x(-7.8)} 13.9 ${x(-3.2)} 13.1 ${x(-1.5)} 12.9C${x(-6.5)} 13.6 ${x(-8.6)} 16.2 ${x(-6.1)} 18.6C${x(-3)} 21.8 ${x(-1.2)} 18.2 12 15`;
    };
    add('bluesky', 'bluesky, butterfly, social, posts, network, atproto, microblog, sky',
      { line: line(1), body: line(1) }, { line: line(-1), body: line(-1), tone: 2 },
      { style: 'solid', solid: wing(1) }, { style: 'solid', solid: wing(-1), tone: 2 });
  }

  { /* The speech disc with its zigzag. */
    const out = 'M12 2C6.37 2 2 6.13 2 11.7C2 14.62 3.19 17.13 5.14 18.87C5.3 19.02 5.4 19.23 5.41 19.45L5.46 21.22C5.48 21.79 6.07 22.16 6.59 21.93L8.57 21.05C8.74 20.98 8.93 20.97 9.11 21.02C10.02 21.27 10.99 21.4 12 21.4C17.63 21.4 22 17.27 22 11.7C22 6.13 17.63 2 12 2Z';
    const line = 'M12 2.75C6.8 2.75 2.75 6.5 2.75 11.7C2.75 14.4 3.8 16.7 5.65 18.35C5.95 18.65 6.15 19 6.15 19.45L6.2 21.2L8.25 20.35C8.6 20.2 8.95 20.2 9.3 20.3C10.15 20.55 11.05 20.65 12 20.65C17.2 20.65 21.25 16.9 21.25 11.7C21.25 6.5 17.2 2.75 12 2.75Z';
    const zig = 'M6 14.54L8.93 9.88C9.4 9.14 10.4 8.95 11.1 9.48L13.44 11.23C13.65 11.39 13.95 11.39 14.16 11.23L17.32 8.83C17.74 8.51 18.29 9.02 18 9.46L15.07 14.12C14.6 14.87 13.6 15.05 12.9 14.52L10.56 12.77C10.35 12.61 10.05 12.61 9.84 12.77L6.68 15.17C6.26 15.49 5.71 14.98 6 14.54Z';
    add('messenger', 'messenger, facebook, chat, messaging, meta, bubble, conversation, social',
      { line, body: line }, { fill: zig, style: 'line', tone: 2 },
      { style: 'solid', solid: out + zig }, { style: 'solid', tones: ['duotone'], solid: zig, tone: 2 });
  }

  { /* The endless loop of two uneven lobes. */
    const left = 'M3.35 14C3.35 10.3 5.1 6.5 7.75 6.5C9.6 6.5 11 8.3 13.3 12C15.4 15.5 16.5 17.5 18.5 17.5';
    const right = 'M3.35 14C3.35 16.2 4.3 17.5 5.75 17.5C7.3 17.5 8.4 15.8 10.5 12.5C12.6 9 14.2 6.45 16.4 6.45C19.1 6.45 21 10.2 21 14C21 16.2 20.1 17.5 18.5 17.5';
    add('meta', 'meta, facebook, infinity, loop, company, social, metaverse, llama',
      { line: left, tone: 2 }, { line: right }, { body: 'M12 10.5C13.5 8 14.8 6.45 16.4 6.45C19.1 6.45 21 10.2 21 14C21 19 17 18.5 12 10.5Z' },
      { style: 'solid', solid: left, width: 2, tone: 2 }, { style: 'solid', solid: right, width: 2 });
  }
}
