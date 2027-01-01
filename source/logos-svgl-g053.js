{
  const add = (name, keys, ...parts) => icon({ name, src: 'own', keys, parts: parts.flat() });

  { /* The envelope with its folded flap and the right-hand leaf. */
    const body = 'M2 4.35C2 3.96 2.45 3.74 2.75 4L10.68 10.66C11.44 11.3 12.56 11.3 13.32 10.66L21.25 4C21.55 3.74 22 3.96 22 4.35V18.02C22 19.17 21.07 20.11 19.93 20.11H4.07C2.93 20.11 2 19.17 2 18.02Z';
    const slit = 'M17.4 8.45L18.1 7.85V19.4H17.4Z';
    const flap = 'M2 7.79L8.32 13.1C9.01 13.69 10.03 13.68 10.71 13.07L17.75 6.94';
    const line = 'M2.75 5.4L10.2 11.25C11.3 12.15 12.7 12.15 13.8 11.25L21.25 5.4V18C21.25 18.75 20.7 19.35 19.9 19.35H4.1C3.35 19.35 2.75 18.75 2.75 18Z';
    add('proton-mail', 'proton, mail, email, encrypted, privacy, inbox, envelope, secure',
      { line, body: line }, { line: 'M2.75 8.4L8.8 13.5C9.4 13.9 10 13.85 10.5 13.4L17.75 7.4V19.3', tone: 2 },
      { style: 'solid', tones: ['duotone'], solid: body + slit },
      { style: 'solid', tones: ['normal'], solid: body + slit + 'M2 7.4L8.6 12.95Q9.5 13.65 10.4 12.95L17.4 7.1V8.4L11.2 13.7Q9.5 15 7.9 13.7L2 8.75Z' },
      { style: 'solid', tones: ['duotone'], solid: 'M17.75 6.94L22 3.9V18.02C22 19.17 21.07 20.11 19.93 20.11H17.75Z', tone: 2 });
  }

  { /* The two-lobed cloud with its s cut out. */
    const cloud = 'M20.54 12.73C20.59 12.36 20.62 11.99 20.62 11.62C20.62 6.95 16.84 3.16 12.17 3.16C11.8 3.16 11.43 3.19 11.06 3.24C8.97 2.12 6.4 2.5 4.73 4.17C3.05 5.85 2.68 8.42 3.8 10.5C3.75 10.87 3.72 11.24 3.72 11.62C3.72 16.28 7.5 20.07 12.17 20.07C12.54 20.07 12.91 20.04 13.28 19.99C15.37 21.11 17.94 20.73 19.61 19.06C21.29 17.39 21.66 14.81 20.54 12.73Z';
    const line = 'M19.8 12.6C19.85 12.3 19.85 11.95 19.85 11.6C19.85 7.4 16.4 3.9 12.15 3.9C11.75 3.9 11.35 3.95 10.9 4.05C9.1 2.95 6.8 3.3 5.3 4.7C3.85 6.15 3.45 8.4 4.55 10.35C4.5 10.75 4.45 11.2 4.45 11.6C4.45 15.85 7.9 19.3 12.15 19.3C12.55 19.3 12.95 19.3 13.35 19.2C15.25 20.25 17.6 20 19.05 18.5C20.55 17.05 20.85 14.65 19.8 12.6Z';
    const s = 'M15 7.9C14.2 7.3 13.2 7.9 12.3 7.9C11.4 7.9 10.7 8.3 10.75 9.25C10.8 10.2 12 10.5 13 10.9C14.5 11.5 15.55 12.4 15.55 13.8C15.55 15.6 14 16.5 12 16.5C10.6 16.5 8.8 16 8.8 15C8.8 14.3 9.6 14.05 10.4 14.5C11 14.85 11.6 15 12.2 15C13 15 13.6 14.6 13.6 13.9C13.6 12.9 12 12.5 10.8 11.95C9.6 11.4 8.8 10.6 8.8 9.35C8.8 7.6 10.5 6.7 12.4 6.7C13.5 6.7 15.2 7 15.2 7.95C15.2 8.1 15.1 7.98 15 7.9Z';
    add('skype', 'skype, call, video, chat, voice, messaging, microsoft, phone',
      { line, body: line }, { fill: s, style: 'line', tone: 2 },
      { style: 'solid', solid: cloud + s }, { style: 'solid', tones: ['duotone'], solid: s, tone: 2 });
  }

  { /* Six sound bars running into the cloud. */
    const cloud = 'M11.8 8.56C11.8 8.3 11.92 8.06 12.16 7.96C12.16 7.96 12.8 7.52 14.11 7.52C16.35 7.52 18.15 9.05 18.53 11.11C18.77 11.04 19.01 11 19.25 11C20.75 11 22 12.25 22 13.82C21.92 15.32 20.66 16.48 19.16 16.46H12.35C12.04 16.46 11.8 16.2 11.8 15.9Z';
    const line = 'M12.55 8.55C13 8.35 13.5 8.25 14.1 8.25C16.15 8.25 17.65 9.9 17.9 12.05C18.3 11.85 18.75 11.75 19.25 11.75C20.35 11.75 21.25 12.65 21.25 13.8C21.2 14.9 20.3 15.75 19.15 15.7H12.55Z';
    const bars = 'M10.7 9.2V16M8.9 9.9V16M7.15 10.3V16M5.4 11.2V16M3.65 11.8V16M2.2 12.6V15';
    add('soundcloud', 'soundcloud, music, audio, streaming, cloud, tracks, podcast, sound',
      { line: line, body: line, tone: 2 }, { line: 'M10.5 9.2V16M8.15 9.7V16M5.5 10.8V16M2.75 12V15.2' },
      { style: 'solid', solid: cloud, tone: 2 }, { style: 'solid', solid: 'M10.5 9.2V16M8.6 9.9V16M6.7 10.5V16M4.8 11.6V16M2.8 12.2V15.4', width: 1.05 });
  }

  { /* The paper plane cut out of the disc. */
    const plane = 'M6.53 11.89C9.44 10.62 11.39 9.79 12.36 9.38C15.14 8.23 15.71 8.03 16.09 8.02C16.4 8.02 16.65 8.15 16.65 8.55C16.6 9.6 15.85 14.2 15.5 15.99C15.36 16.74 15.09 16.99 14.82 17.02C14.24 17.07 13.8 16.63 13.23 16.26C12.35 15.69 11.86 15.33 11 14.76C10.02 14.11 10.66 13.76 11.22 13.17C11.37 13.02 13.92 10.69 13.97 10.48C14 10.25 13.85 10.25 13.72 10.28C13.63 10.3 12.23 11.23 9.5 13.07C9.1 13.35 8.7 13.5 8.35 13.5L6.2 12.9C5.65 12.7 5.7 12.25 6.53 11.89Z';
    add('telegram', 'telegram, messenger, chat, plane, messaging, channels, send, social',
      { line: C(12, 12, 9.25), body: C(12, 12, 9.25) }, { fill: plane, style: 'line', tone: 2 },
      { style: 'solid', solid: C(12, 12, 10) + plane }, { style: 'solid', tones: ['duotone'], solid: plane, tone: 2 });
  }

  { /* The at-like knot, as the centre line of its stroke. */
    const curl = 'M9.2 9C9.9 8 10.95 7.55 12.2 7.55C14.5 7.55 15.6 9 15.7 11.65C12.4 10.8 9.2 11.65 9.2 14.05C9.2 15.5 10.6 16.4 12.3 16.4C14.7 16.4 15.65 14.5 15.65 11.65C17.9 12.55 18.9 14 18.9 15.9C18.9 18.9 16.2 21.15 12.15 21.15C7 21.15 4.25 17.75 4.25 12C4.25 6.25 7 2.9 12.15 2.9C16.05 2.9 18.7 4.9 19.75 8.55';
    add('threads', 'threads, meta, social, posts, text, network, instagram, conversation',
      { line: curl }, { body: 'M15.7 11.65C12.4 10.8 9.2 11.65 9.2 14.05C9.2 15.5 10.6 16.4 12.3 16.4C14.7 16.4 15.65 14.5 15.65 11.65Z' },
      { style: 'solid', solid: curl, width: 1.75 }, { style: 'solid', tones: ['duotone'], solid: 'M19.75 8.55C18.7 4.9 16.05 2.9 12.15 2.9C7 2.9 4.25 6.25 4.25 12', width: 1.75, tone: 2 });
  }

  { /* Four equal diamonds. */
    const d = (x, y, r) => s => P([[x, y - r], [x + r, y], [x, y + r], [x - r, y]], s ? 0 : .25);
    const tone = (x, y, t) => [{ line: d(x, y, 2.6), body: d(x, y, 2.6), tone: t }, { style: 'solid', solid: d(x, y, 3.33), tone: t }];
    add('tidal', 'tidal, music, streaming, audio, hifi, diamonds, songs, player',
      tone(5.34, 8.67, 1), tone(12, 8.67, 1), tone(18.66, 8.67, 1), tone(12, 15.33, 2));
  }
}
