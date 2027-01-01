/* Folk instruments and music notation, drawn on the project 24-grid. */
{
  const I = (name, keys, parts) => icon({ name, src: 'own', keys, parts });
  const join = (d, h) => typeof d === 'function' ? (s, b) => d(s, b) + h : d + h;
  const B = (d, holes = '') => ({ line: d, body: d, solid: join(d, holes) });
  const T = (d, w = 2.2) => ({ tone: 2, line: d, solid: d, width: w });
  const D = d => [{ tone: 2, style: 'line', fill: d }, { tone: 2, style: 'solid', tones: ['duotone'], solid: d }];
  {
    const gourd = C(7.5, 16.5, 5.25), rose = C(7.5, 16.5, 1.5);
    I('sitar', 'sitar, indian, strings, raga, gourd, classical, instrument, music', [
      B(gourd, rose), ...D(rose),
      T('M11.5 12.5L20.25 3.75', 3),
      T('M13 7.5L15 9.5M16 4.5L18 6.5M17.5 9L19 10.5', 1.8),
      T(C(19.75, 11.25, 1), 1.5)
    ]);
  }
  {
    const bell = 'M4.25 17.5C6 16 6.25 14.25 6.25 11C6.25 7.25 8.75 4.75 12 4.75C15.25 4.75 17.75 7.25 17.75 11C17.75 14.25 18 16 19.75 17.5Z';
    I('bell-instrument', 'bell, handbell, chime, ring, clapper, brass, instrument, music', [
      B(bell),
      T('M9.5 4.75C9.5 1.5 14.5 1.5 14.5 4.75', 2),
      T('M10 20.25C10.5 22 13.5 22 14 20.25', 2.2)
    ]);
  }
  {
    const bar = (x, h) => s => box(x, n(12 - h), x + 3.5, n(12 + h), s ? 0 : 1.25);
    I('xylophone', 'xylophone, glockenspiel, marimba, bars, mallet, percussion, instrument, music', [
      B(bar(2.25, 9)), { tone: 2, line: bar(7.6, 7.5), body: bar(7.6, 7.5), solid: bar(7.6, 7.5) },
      B(bar(12.9, 6)), { tone: 2, line: bar(18.25, 4.5), body: bar(18.25, 4.5), solid: bar(18.25, 4.5) }
    ]);
  }
  {
    const a = C(7, 7, 4.75), b = C(17, 7, 4.75);
    I('maracas', 'maracas, shakers, rumba, percussion, latin, rattle, instrument, music', [
      B(a, box(3.5, 6.4, 10.5, 7.6)),
      { tone: 2, line: b, body: b, solid: b + box(13.5, 6.4, 20.5, 7.6) },
      { style: 'line', line: 'M3 7H11M13 7H21' },
      T('M9 11.75L14 21M15 11.75L10 21', 2.4)
    ]);
  }
  const head = (x, y) => `M${n(x - 3.4)} ${n(y + 1)}a3.5 2.75 -22 1 0 6.8 -2a3.5 2.75 -22 1 0 -6.8 2Z`;
  {
    const h = head(9, 18);
    I('music-note', 'music note, note, quaver, eighth, song, melody, sound, tune', [
      B(h),
      T('M12.4 17V3', 2.2),
      T('M12.4 3C13 7 19 7 18.75 13', 2.4)
    ]);
  }
  {
    I('music-notes', 'music notes, notes, beamed, song, melody, playlist, sound, tune', [
      B(head(5.75, 18.25)), B(head(17, 16.25)),
      T('M9 17.5V6M20.25 15.5V4', 2),
      { tone: 2, line: 'M9 5.75L20.25 3.75V6.5L9 8.5Z', body: 'M9 5.75L20.25 3.75V6.5L9 8.5Z', solid: 'M8 4.9L21.25 2.6V7.3L8 9.6Z' }
    ]);
  }
  {
    const clef = 'M12.75 19.5C13.75 22.5 9 23 8.5 20.5M12.75 19.5L11.25 6C10.75 2 14 .75 14.75 3.5C15.5 7 6.5 9 6.5 14C6.5 17.5 10 18.75 13 18C16 17.25 17.25 14.5 15.75 12.75C14 11 10.5 11.75 10.5 14.25C10.5 15.25 11 16 12 16.25';
    I('treble-clef', 'treble clef, g clef, music, notation, staff, score, melody, symbol', [
      { line: clef, solid: clef, width: 2.2 },
      { style: 'line', tones: ['duotone'], body: 'M12.75 12C17 11.5 17.5 17.5 13 18L11 17C8 14 9 12 12.75 12Z' },
      { tone: 2, style: 'solid', solid: C(8.75, 20.5, 1.6) }
    ]);
  }
  {
    const curl = 'M4.5 9C4.5 5.5 7 3.75 10 3.75C13.5 3.75 15.5 6.25 15.5 9.5C15.5 14.5 11 18.5 4.5 20.75';
    const dot = C(6.75, 9, 2.25), colon = C(19.5, 7, 1.4) + C(19.5, 12, 1.4);
    I('bass-clef', 'bass clef, f clef, music, notation, staff, score, low, symbol', [
      { line: curl, solid: curl, width: 2.6 },
      { style: 'line', tones: ['duotone'], body: curl + 'Z' },
      { tone: 2, fill: dot, solid: dot },
      { tone: 2, fill: colon, solid: colon }
    ]);
  }
  {
    const body = s => P([[9, 2.75], [15, 2.75], [19.5, 21.25], [4.5, 21.25]], s ? 0 : 1.75);
    const base = box(7, 16.25, 17, 17.75), rod = 'M10.9 16.25L16.4 4.6L18 5.4L12.5 17Z';
    I('metronome', 'metronome, tempo, beat, timing, pendulum, rhythm, practice, music', [
      B(body, base + 'M10.6 14.5L15.5 4.25L17.3 5.1L12.4 15.4Z'),
      T('M12 15L18 3.5', 1.8),
      { tone: 2, style: 'line', line: 'M6.5 17H17.5' },
      { tone: 2, style: 'solid', tones: ['duotone'], solid: base }
    ]);
  }
}
