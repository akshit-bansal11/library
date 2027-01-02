{
  const add = (name, keys, ...parts) => icon({ name, src: 'own', keys, parts: parts.flat() });
  const fit = (pts, dy = 0) => pts.map(p => [n(2 + p[0] * 20 / 24), n(2 + (p[1] + dy) * 20 / 24)]);
  const shape = (pts, dy = 0) => P(fit(pts, dy));

  { /* Two stepped pieces: a left L with a foot, and a top-right staircase. */
    const a = shape([[0, 0], [0, 24], [14.4, 24], [14.4, 19.2], [19.2, 19.2], [19.2, 24], [24, 24], [24, 19.2], [19.2, 19.2], [19.2, 14.4], [14.4, 14.4], [14.4, 19.2], [4.8, 19.2], [4.8, 0]]);
    const b = shape([[14.4, 14.4], [14.4, 9.6], [19.2, 9.6], [19.2, 4.8], [24, 4.8], [24, 0], [19.2, 0], [19.2, 4.8], [14.4, 4.8], [14.4, 9.6], [9.6, 9.6], [9.6, 14.4]]);
    add('livekit', 'livekit, video, realtime, webrtc, streaming, voice, ai, conferencing',
      { line: a, body: a },
      { line: b, body: b, tone: 2 },
      { style: 'solid', solid: a + b },
      { style: 'solid', tones: ['duotone'], solid: b, tone: 2 });
  }

  { /* Chevron V: left arm and right arm meeting at a flat bottom tip. */
    const v = shape([[0, 0], [5.4, 0], [12, 16.4], [18.6, 0], [24, 0], [13.1, 24], [10.8, 24]]);
    const r = shape([[12, 16.4], [18.6, 0], [24, 0], [13.1, 24], [12, 24]]);
    add('voyage', 'voyage, voyage ai, embeddings, embedding, retrieval, rerank, ai, model',
      { line: v, body: v },
      { line: r, body: r, tone: 2 },
      { style: 'solid', solid: v },
      { style: 'solid', tones: ['duotone'], solid: r, tone: 2 });
  }

  { /* Two angled strokes forming an A with a gap at the apex. */
    const l = shape([[10.6, 1.5], [13.5, 1.5], [13.5, 4.8], [12.9, 7.8], [11.3, 7.8], [5.43, 22.26], [0, 22.26]], -1.5);
    const r = shape([[13.4, 1.5], [24, 22.26], [18.5, 22.26], [12.6, 9.6], [11.5, 4.6]], -1.5);
    add('assemblyai', 'assemblyai, transcription, speech to text, speech recognition, audio, voice, ai, asr',
      { line: l, body: l },
      { line: r, body: r, tone: 2 },
      { style: 'solid', solid: l + r },
      { style: 'solid', tones: ['duotone'], solid: r, tone: 2 });
  }
}
