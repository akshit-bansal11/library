{
  const add = (name, keys, ...parts) => icon({ name, src: 'own', keys, parts: parts.flat() });

  { /* Luma: left folded panel and a front diamond sharing the middle fold. */
    const left = (s) => P([[4.69, 7.75], [12, 3.5], [12, 11.57], [4.44, 15.82]], s ? 0 : .45);
    const dia = (s) => P([[4.94, 16.68], [12.25, 12.43], [19.31, 16.25], [12, 20.5]], s ? 0 : .45);
    const out = (s) => P([[4.69, 7.75], [12, 3.5], [12, 12], [19.31, 16.25], [12, 20.5], [4.69, 16.25]], s ? 0 : .45);
    add('luma', 'luma, ai, video, dream machine, generate, creative, 3d, ray',
      { line: out, body: out },
      { line: () => 'M4.69 16.25L12 12L12 20.5', tone: 2 },
      { style: 'solid', solid: left, tone: 2 },
      { style: 'solid', solid: dia });
  }

  { /* Pika: the chunky p body with a star spark. */
    const body = (s) => P([[4.2, 5.2], [16.2, 8.4], [16.6, 12.2], [11.2, 13.8], [12.2, 18.8], [4.2, 18.8], [2.6, 13.8], [4.8, 10.8]], s ? 0 : .9);
    const star = (s) => P([[18.2, 4.2], [19.1, 6.5], [21.4, 7.4], [19.1, 8.3], [18.2, 10.6], [17.3, 8.3], [15, 7.4], [17.3, 6.5]], s ? 0 : .2);
    const eye = C(8.2, 9.6, 1.2);
    add('pika', 'pika, ai, video, generate, animation, creative, art, sparkle',
      { line: body, body: body },
      { line: star, body: star, tone: 2 },
      { line: eye, tone: 2 },
      { style: 'solid', solid: body, cuts: [{ d: eye }] },
      { style: 'solid', solid: star, tone: 2 },
      { style: 'solid', tones: ['duotone'], solid: star, tone: 2 });
  }

  { /* Krea: three organic corner blobs around an open square. */
    const tl = (s) => P([[4.2, 3.2], [7.6, 3.2], [8.4, 5.4], [6.8, 7.6], [4.4, 7.8], [3.2, 5.8]], s ? 0 : .9);
    const tr = (s) => P([[14.4, 4.2], [19.2, 4.2], [20.4, 6.2], [19.8, 9.6], [17.0, 11.4], [14.0, 9.8], [13.0, 7.0]], s ? 0 : 1.0);
    const bl = (s) => P([[4.0, 13.2], [7.4, 13.2], [9.4, 15.2], [9.0, 18.4], [6.8, 20.4], [4.0, 20.0], [3.0, 17.2]], s ? 0 : 1.0);
    const br = (s) => P([[13.0, 13.2], [18.2, 13.2], [20.6, 15.8], [20.0, 19.0], [17.2, 21.0], [14.0, 20.4], [12.6, 17.4]], s ? 0 : 1.0);
    add('krea', 'krea, ai, image, generate, creative, design, realtime, art',
      { line: tl, body: tl, tone: 2 },
      { line: tr, body: tr },
      { line: bl, body: bl },
      { line: br, body: br, tone: 2 },
      { style: 'solid', solid: tl, tone: 2 },
      { style: 'solid', solid: tr },
      { style: 'solid', solid: bl },
      { style: 'solid', solid: br, tone: 2 });
  }

  { /* Ideogram: rounded i bars with a spark and a dot. */
    const bar = (x, y, w, h, r) => (s) => P([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], s ? 0 : r);
    const b1 = bar(3.2, 4.0, 7.2, 2.4, 1.2);
    const b2 = bar(3.2, 10.8, 7.2, 2.4, 1.2);
    const b3 = bar(3.2, 17.6, 7.2, 2.4, 1.2);
    const bars = s => b1(s) + b2(s) + b3(s);
    const spark = (s) => P([[17.0, 4.0], [18.5, 5.9], [20.4, 7.4], [18.5, 8.9], [17.0, 10.8], [15.5, 8.9], [13.6, 7.4], [15.5, 5.9]], s ? 0 : .25);
    const dot = C(19.4, 15.8, 1.6);
    add('ideogram', 'ideogram, ai, image, generate, text, typography, creative, art',
      { line: (s, b) => b ? '' : b1(s), body: (s, b) => b ? '' : b1(s) },
      { line: (s, b) => b ? '' : b2(s), body: (s, b) => b ? '' : b2(s) },
      { line: (s, b) => b ? '' : b3(s), body: (s, b) => b ? '' : b3(s) },
      { line: (s, b) => b ? '' : spark(s), body: (s, b) => b ? '' : spark(s), tone: 2 },
      { line: (s, b) => b ? '' : dot, body: (s, b) => b ? '' : dot, tone: 2 },
      { style: 'line', tones: ['normal'], fill: (s, b) => b ? bars(s) + spark(s) + dot : '' },
      { style: 'line', tones: ['duotone'], body: (s, b) => b ? bars(s) : '' },
      { style: 'line', tones: ['duotone'], tone: 2, fill: (s, b) => b ? spark(s) + dot : '' },
      { style: 'solid', solid: b1 },
      { style: 'solid', solid: b2 },
      { style: 'solid', solid: b3 },
      { style: 'solid', solid: spark, tone: 2 },
      { style: 'solid', solid: dot, tone: 2 });
  }

  { /* Udio: bold U block with a stepped inner right edge. */
    const out = (s) => P([[3.8, 2.4], [8.4, 2.4], [8.4, 14.4], [12.6, 14.4], [12.6, 2.4], [20.2, 2.4], [20.2, 15.2], [18.2, 18.8], [14.2, 21.4], [8.2, 21.4], [3.8, 17.2]], s ? 0 : .5);
    const inner = (s) => P([[14.6, 4.4], [18.2, 4.4], [18.2, 14.4], [16.6, 17.2], [14.6, 18.4]], s ? 0 : .35);
    add('udio', 'udio, ai, music, audio, song, generate, sound, create',
      { line: out, body: out },
      { line: inner, tone: 2 },
      { style: 'solid', solid: out, cuts: [{ d: inner }] },
      { style: 'solid', tones: ['duotone'], solid: out, tone: 1 },
      { style: 'solid', tones: ['duotone'], solid: inner, tone: 2 });
  }

  { /* fal: rounded square frame with a centered circle. */
    const frameOut = (s) => P([[4.2, 2.8], [19.8, 2.8], [21.2, 4.2], [21.2, 19.8], [19.8, 21.2], [4.2, 21.2], [2.8, 19.8], [2.8, 4.2]], s ? 0 : 1.2);
    const frameIn = (s) => P([[6.0, 4.8], [18.0, 4.8], [19.2, 6.0], [19.2, 18.0], [18.0, 19.2], [6.0, 19.2], [4.8, 18.0], [4.8, 6.0]], s ? 0 : .9);
    const dot = C(12, 12, 4.1);
    add('fal', 'fal, ai, inference, fast, generative, media, cloud, api',
      { line: frameOut, body: frameOut },
      { line: frameIn, tone: 2 },
      { line: dot, body: dot, tone: 2 },
      { style: 'solid', solid: frameOut, cuts: [{ d: frameIn }] },
      { style: 'solid', solid: dot, tone: 2 });
  }

  { /* exa: E block with diagonal arrow cuts. */
    const out = (s) => P([[4.2, 2.5], [19.8, 2.5], [19.8, 4.8], [13.6, 12], [19.8, 19.2], [19.8, 21.5], [4.2, 21.5]], s ? 0 : .35);
    const topNotch = (s) => P([[6.6, 4.8], [15.8, 4.8], [11.2, 10.2]], s ? 0 : .25);
    const botNotch = (s) => P([[6.6, 19.2], [11.2, 13.8], [15.8, 19.2]], s ? 0 : .25);
    const midTop = (s) => P([[6.2, 7.4], [9.2, 10.8], [6.2, 10.8]], s ? 0 : .2);
    const midBot = (s) => P([[6.2, 13.2], [9.2, 13.2], [6.2, 16.6]], s ? 0 : .2);
    const mark = (s) => topNotch(s) + botNotch(s) + midTop(s) + midBot(s);
    add('exa', 'exa, ai, search, web, neural, api, find, answers',
      { line: (s, b) => b ? '' : out(s), body: (s, b) => b ? '' : out(s) },
      { line: (s, b) => b ? '' : topNotch(s), tone: 2 },
      { line: (s, b) => b ? '' : botNotch(s), tone: 2 },
      { line: (s, b) => b ? '' : midTop(s), tone: 2 },
      { line: (s, b) => b ? '' : midBot(s), tone: 2 },
      { fill: (s, b) => b ? out(s) + mark(s) : '', style: 'line', tones: ['normal'] },
      { body: (s, b) => b ? out(s) : '', style: 'line', tones: ['duotone'] },
      { fill: (s, b) => b ? mark(s) : '', style: 'line', tones: ['duotone'], tone: 2 },
      { style: 'solid', solid: out, cuts: [{ d: mark }], tones: ['normal'] },
      { style: 'solid', solid: out, tones: ['duotone'], tone: 1 },
      { style: 'solid', solid: mark, tones: ['duotone'], tone: 2 });
  }

  { /* Jina: a circle and a j-shaped pill. */
    const dot = C(7.2, 16.2, 4.2);
    const pill = (s) => P([[12.8, 3.2], [19.6, 3.2], [20.8, 4.4], [20.8, 11.8], [20.0, 15.2], [17.8, 18.0], [14.8, 20.2], [11.8, 20.8], [11.8, 4.2]], s ? 0 : 1.0);
    add('jina', 'jina, ai, search, embeddings, rag, neural, vector, multimodal',
      { line: dot, body: dot, tone: 2 },
      { line: pill, body: pill },
      { style: 'solid', solid: dot, tone: 2 },
      { style: 'solid', solid: pill });
  }
}
