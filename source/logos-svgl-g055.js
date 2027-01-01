{
  const add = (name, keys, ...parts) => icon({ name, src: 'own', keys, parts: parts.flat() });

  { /* Speech ring with its tail, and the handset. */
    const out = 'M19.05 4.91C17.18 3.03 14.69 2 12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91Z';
    const in_ = 'M12.04 20.15C10.56 20.15 9.11 19.76 7.85 19.01L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 14.98 3.8 13.47 3.8 11.91C3.81 7.37 7.5 3.67 12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15Z';
    const phone = 'M16.56 13.99C16.31 13.86 15.09 13.26 14.87 13.18C14.64 13.1 14.48 13.06 14.31 13.3C14.15 13.55 13.67 14.11 13.53 14.27C13.38 14.44 13.24 14.46 12.99 14.34C12.74 14.21 11.94 13.95 11 13.11C10.26 12.45 9.77 11.64 9.62 11.39C9.48 11.14 9.61 11.01 9.73 10.89C9.84 10.78 9.98 10.6 10.1 10.45C10.23 10.31 10.27 10.21 10.35 10.04C10.43 9.87 10.39 9.73 10.33 9.61C10.27 9.48 9.77 8.26 9.56 7.77C9.36 7.29 9.16 7.35 9.01 7.34C8.86 7.34 8.7 7.33 8.53 7.33C8.37 7.33 8.1 7.4 7.87 7.64C7.65 7.89 7.01 8.49 7.01 9.71C7.01 10.93 7.89 12.11 8.02 12.27C8.14 12.44 9.76 14.94 12.25 16.01C12.84 16.27 13.3 16.42 13.66 16.53C14.25 16.72 14.79 16.69 15.22 16.63C15.69 16.56 16.68 16.03 16.89 15.45C17.1 14.87 17.1 14.38 17.03 14.28C16.97 14.17 16.81 14.11 16.56 13.99Z';
    const line = 'M12 2.9C7.1 2.9 2.95 6.9 2.95 11.9C2.95 13.6 3.5 15.2 4.35 16.55L3.2 20.85L7.45 19.75C8.85 20.55 10.4 21 12.05 21C17.05 21 21.1 16.95 21.1 11.95C21.1 6.9 17.05 2.9 12 2.9Z';
    add('whatsapp', 'whatsapp, chat, messaging, phone, messenger, message, call, social',
      { line, body: line }, { line: phone, tone: 2 }, { fill: phone, style: 'line', tone: 2 },
      { style: 'solid', solid: out + in_ }, { style: 'solid', solid: phone, tone: 2 });
  }

  { /* One broad stroke crossing one hairline stroke, drawn as in the mark. */
    const out = 'M2.22 2H8.04L13.09 9.35L19.42 2H21.15L13.86 10.47L21.78 22H15.96L10.62 14.23L3.94 22H2.22L9.86 13.12Z';
    const hole = 'M4.56 3.3H7.22L12.19 10.41L12.96 11.52L19.42 20.76H16.77L11.5 13.22L10.72 12.11Z';
    const thick = 'M3.4 2.65H7.65L20.6 21.35H16.35Z';
    const thin = 'M20 2.75L13.5 10.3M10.5 13.75L3.5 21.75';
    add('x-twitter', 'x, twitter, social, posts, tweet, network, elon, microblog',
      { line: thick, body: thick, tone: 2 }, { line: thin },
      { style: 'solid', solid: out + hole, tone: 1 }, { style: 'solid', tones: ['duotone'], solid: hole, tone: 2 });
  }

  { /* A disc with the folded z cut out of it. */
    const top = 'M16.66 8.36C16.66 8.88 16.42 9.35 16.07 9.63L12.59 12.73C12.53 12.79 12.44 12.7 12.49 12.63L13.76 10.07C13.8 10 13.75 9.91 13.68 9.91H8.73C7.97 9.91 7.34 9.21 7.34 8.36C7.34 7.51 7.97 6.81 8.73 6.81H15.27C16.03 6.81 16.66 7.51 16.66 8.36Z';
    const low = 'M16.66 15.64C16.66 16.49 16.03 17.19 15.27 17.19H8.73C7.97 17.19 7.34 16.49 7.34 15.64C7.34 15.12 7.58 14.65 7.93 14.37L11.41 11.27C11.47 11.21 11.56 11.3 11.51 11.37L10.24 13.93C10.2 14 10.25 14.09 10.32 14.09H15.27C16.03 14.09 16.66 14.79 16.66 15.64Z';
    add('zulip', 'zulip, chat, team, messaging, threads, topics, open, source',
      { line: C(12, 12, 9.25), body: C(12, 12, 9.25) }, { fill: top + low, style: 'line', tone: 2 },
      { style: 'solid', solid: C(12, 12, 10) + top + low }, { style: 'solid', tones: ['duotone'], solid: top + low, tone: 2 });
  }

  { /* A disc with the notched keyhole bar. */
    const key = 'M10.16 6.37C10.1 6.49 10.1 6.65 10.1 6.98V9.55C10.1 9.67 10.12 9.74 10.27 9.91L10.95 10.46C11.1 10.6 11.1 10.68 10.95 10.82L10.27 11.37C10.12 11.5 10.1 11.6 10.1 11.73V17.02C10.1 17.6 10.4 17.85 11 17.85H13C13.6 17.85 13.9 17.6 13.9 17.02V14.45C13.9 14.33 13.88 14.26 13.73 14.09L13.05 13.54C12.9 13.4 12.9 13.32 13.05 13.18L13.73 12.63C13.88 12.5 13.9 12.4 13.9 12.27V6.98C13.9 6.4 13.6 6.15 13 6.15H11C10.55 6.15 10.28 6.2 10.16 6.37Z';
    add('1password', '1password, password, manager, vault, security, keyhole, secrets, login',
      { line: C(12, 12, 9.25), body: C(12, 12, 9.25) }, { fill: key, style: 'line', tone: 2 },
      { style: 'solid', solid: C(12, 12, 10) + key }, { style: 'solid', tones: ['duotone'], solid: key, tone: 2 });
  }

  { /* The robot's head: a dome, two antennae, two eyes. */
    const head = 'M2.75 17C3.4 12.65 7.3 9.6 12 9.6C16.7 9.6 20.6 12.65 21.25 17Z';
    const feelers = 'M7.6 10.5L5.75 7.25M16.4 10.5L18.25 7.25';
    const eyes = C(7.4, 14.15, .95) + C(16.6, 14.15, .95);
    add('android', 'android, robot, mobile, google, phone, app, system, bugdroid',
      { line: head, body: head }, { line: feelers }, { fill: eyes, style: 'line', tone: 2 },
      { style: 'solid', solid: 'M2 17.82C2.5 13.5 5 10.9 8.7 9.41C10.8 8.65 13.4 8.65 15.6 9.5C19 10.9 21.5 13.8 22 17.82Z' + eyes },
      { style: 'solid', solid: feelers, width: 1.5 }, { style: 'solid', tones: ['duotone'], solid: eyes, tone: 2 });
  }

  { /* The three lower-case letters, as centre lines of their thick strokes. */
    const a = 'M8.9 15.85V12C8.9 10.4 7.6 9.25 6 9.25C4.4 9.25 3.15 10.5 3.15 12C3.15 13.55 4.4 14.75 6 14.75H7.3';
    const r = 'M11.5 15.85V12C11.5 10.4 12.75 9.25 14.35 9.25C14.9 9.25 15.4 9.4 15.8 9.65';
    const c = 'M21.2 10.05C20.65 9.55 19.95 9.25 19.15 9.25C17.6 9.25 16.3 10.5 16.3 12C16.3 13.5 17.6 14.75 19.15 14.75C19.95 14.75 20.6 14.5 21.15 14';
    const S = (d, tone) => [{ line: d, tone }, { style: 'solid', solid: d, width: 2.25, tone }];
    add('arc-fintech', 'arc, fintech, banking, treasury, startup, finance, wordmark, money',
      S(a, 2), S(r, 1), S(c, 2), [{ body: C(6, 12, 2.85) + C(19.15, 12, 2.85) }]);
  }
}
