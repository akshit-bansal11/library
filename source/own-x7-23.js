/* Players, headset and writing tools, drawn on the project 24-grid. */
{
  const I = (name, keys, parts) => icon({ name, src: 'own', keys, parts });
  const join = (d, h) => typeof d === 'function' ? (s, b) => d(s, b) + h : d + h;
  const B = (d, holes = '') => ({ line: d, body: d, solid: join(d, holes) });
  const T = (d, w = 2.2) => ({ tone: 2, line: d, solid: d, width: w });
  const D = d => [{ tone: 2, style: 'line', fill: d }, { tone: 2, style: 'solid', tones: ['duotone'], solid: d }];
  const R = (x, y, X, Y, r = 2) => s => box(x, y, X, Y, s ? 0 : r);
  {
    const body = R(2.5, 8, 21.5, 21, 2.5), dial = C(8, 14.5, 3), bars = box(13.5, 11.5, 18.5, 13) + box(13.5, 16, 18.5, 17.5);
    I('radio', 'radio, fm, broadcast, station, antenna, news, music, audio', [
      B(body, dial + bars),
      T('M6 8L18 2.75', 1.8),
      { tone: 2, style: 'line', line: 'M14 12.25H18M14 16.75H18' },
      { tone: 2, line: dial, tones: ['duotone', 'normal'], style: 'line' },
      { tone: 2, style: 'solid', tones: ['duotone'], solid: C(8, 14.5, 3) + bars }
    ]);
  }
  {
    const shell = R(2.25, 4.75, 21.75, 19.25, 2), win = box(5, 8, 19, 13.5, 2.75), reels = C(8, 10.75, 1.6) + C(16, 10.75, 1.6);
    const mouth = 'M7 19.25L8.5 16H15.5L17 19.25';
    I('cassette', 'cassette, tape, audio tape, mixtape, retro, recording, music, eighties', [
      B(shell, win + reels + 'M8 16H16L17 18H7Z'),
      { tone: 2, style: 'line', line: win + mouth, fill: C(8, 10.75, 1.25) + C(16, 10.75, 1.25) },
      { tone: 2, style: 'solid', tones: ['duotone'], solid: win + reels }
    ]);
  }
  {
    const body = R(2, 8, 22, 20, 2.5), sp = C(7, 14.5, 3) + C(17, 14.5, 3), mid = C(7, 14.5, 1) + C(17, 14.5, 1);
    I('boombox', 'boombox, stereo, ghetto blaster, speakers, party, radio, music, retro', [
      B(body, sp + mid + box(10.5, 10, 13.5, 11.25)),
      T('M6.5 8V5.5Q6.5 4 8 4H16Q17.5 4 17.5 5.5V8', 2),
      { tone: 2, style: 'line', line: C(7, 14.5, 2.75) + C(17, 14.5, 2.75) },
      { tone: 2, style: 'solid', tones: ['duotone'], solid: sp + mid }
    ]);
  }
  {
    const base = R(2.25, 4, 21.75, 20, 2.5), disc = C(10, 12, 6), pin = C(10, 12, 1.5);
    I('turntable', 'turntable, record player, vinyl, dj, deck, album, music, retro', [
      B(base, disc + pin),
      { tone: 2, style: 'line', line: disc, fill: pin },
      { tone: 2, style: 'solid', tones: ['duotone'], solid: disc + pin },
      T('M18.75 7V12.5L16.5 15.5', 1.8)
    ]);
  }
  {
    const body = R(2.75, 3.5, 21.25, 20.5, 2), grill = box(5.5, 11, 18.5, 18, 1), knobs = C(7, 7.25, 1.2) + C(12, 7.25, 1.2) + C(17, 7.25, 1.2);
    I('amplifier', 'amplifier, amp, guitar amp, speaker, cabinet, loud, sound, music', [
      B(body, grill + knobs),
      { tone: 2, style: 'line', line: grill, fill: knobs },
      { tone: 2, style: 'solid', tones: ['duotone'], solid: grill + knobs }
    ]);
  }
  {
    const band = 'M4 13V11A8 8 0 0 1 20 11V13';
    const left = R(2.5, 11.5, 7, 18, 2), right = R(17, 11.5, 21.5, 18, 2);
    I('headset', 'headset, headphones, microphone, support, call centre, gaming, audio, help', [
      T(band, 2.2),
      B(left), B(right),
      T('M19.25 18Q19.25 20.75 15.5 20.75', 1.8),
      { tone: 2, fill: box(11.5, 19.25, 15.5, 22.25, 1.5), solid: box(11.5, 19.25, 15.5, 22.25, 1.5) }
    ]);
  }
  {
    const page = s => P([[4, 2.25], [14.5, 2.25], [20, 7.75], [20, 21.75], [4, 21.75]], s ? 0 : 2);
    const notes = C(8.75, 17, 2) + C(15, 15.75, 2), beam = 'M9.5 10L17 8.5V11.5L9.5 13Z';
    I('music-sheet', 'music sheet, score, notation, song, partition, composition, page, notes', [
      B(page, notes + beam),
      { tone: 2, style: 'line', fill: notes + beam, line: 'M10.25 16.75V11.5M16.5 15.5V10' },
      { tone: 2, style: 'solid', tones: ['duotone'], solid: notes + beam }
    ]);
  }
  {
    const shaft = s => P([[3, 21], [4.5, 15.5], [16.25, 3.75], [20.25, 7.75], [8.5, 19.5]], s ? 0 : 1);
    I('pencil', 'pencil, write, edit, draw, sketch, school, stationery, compose', [
      B(shaft, 'M13.6 5.5L14.5 4.6L19.4 9.5L18.5 10.4Z' + 'M4.9 15.6L5.6 14.9L9.1 18.4L8.4 19.1Z'),
      { tone: 2, style: 'line', line: 'M4.5 15.5L8.5 19.5M13.75 6.25L17.75 10.25' },
      { tone: 2, style: 'solid', tones: ['duotone'], solid: 'M3 21L4.5 15.5L8.5 19.5ZM16.25 3.75L20.25 7.75L18.5 9.5L14.5 5.5Z' }
    ]);
  }
  {
    const nib = s => P([[12, 21.25], [5.75, 13], [8.25, 7.5], [15.75, 7.5], [18.25, 13]], s ? 0 : 1);
    const slit = C(12, 13.25, 1.75) + 'M11.4 14.5H12.6V20H11.4Z';
    const grip = R(8, 2, 16, 5.5, 1);
    I('pen-fountain', 'fountain pen, nib, ink, write, calligraphy, signature, author, stationery', [
      B(nib, slit), B(grip),
      { tone: 2, style: 'line', line: 'M12 14V20', fill: C(12, 13.25, 1.6) },
      { tone: 2, style: 'solid', tones: ['duotone'], solid: slit }
    ]);
  }
}
