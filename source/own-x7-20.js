/* String, keyboard and drum instruments, drawn on the project 24-grid. */
{
  const I = (name, keys, parts) => icon({ name, src: 'own', keys, parts });
  const join = (d, h) => typeof d === 'function' ? (s, b) => d(s, b) + h : d + h;
  const B = (d, holes = '') => ({ line: d, body: d, solid: join(d, holes) });
  const T = (d, w = 2.2) => ({ tone: 2, line: d, solid: d, width: w });
  const D = d => [{ tone: 2, style: 'line', fill: d }, { tone: 2, style: 'solid', tones: ['duotone'], solid: d }];
  const R = (x, y, X, Y, r = 2) => s => box(x, y, X, Y, s ? 0 : r);
  {
    const body = 'M9.5 10C7.5 9.25 5.5 10.25 5.75 12.25C6 13.5 5.5 14 4.25 14.5C2.25 15.5 2.25 18 4.25 19.75C6 21.75 8.5 21.75 9.5 19.75C10 18.5 10.5 18 11.75 18.25C13.75 18.5 14.75 16.5 14 14.5Z';
    const hole = C(9, 15, 1.6);
    I('guitar', 'guitar, acoustic, strings, music, instrument, folk, play, song', [
      B(body, hole), ...D(hole),
      T('M11.75 12.25L19 5', 2.4),
      T('M17.75 3.75L20.25 6.25M19 5L21 3', 2)
    ]);
  }
  {
    const body = s => P([[10.5, 10.25], [9.5, 6.5, 1], [7, 10.25, 1.5], [4, 12.5, 2.5], [2.25, 17, 2], [7, 21.75, 2], [11.5, 20, 2.5], [13.75, 17, 1.5], [17.5, 14.5, 1], [13.75, 13.5]], s ? 0 : 2);
    const pickups = 'M6 14.25L9.75 18M8.25 12L12 15.75';
    I('electric-guitar', 'electric guitar, rock, strings, music, instrument, solo, band, amp', [
      B(body, 'M5.25 14.9L6.65 13.5L10.5 17.35L9.1 18.75Z'),
      { tone: 2, style: 'line', line: 'M6.25 14.5L9.5 17.75' },
      { tone: 2, style: 'solid', tones: ['duotone'], solid: 'M5.25 14.9L6.65 13.5L10.5 17.35L9.1 18.75Z' },
      T('M12.25 11.75L19 5', 2.4),
      T('M18 2.75L21.25 6M19 5L19.75 4.25', 2.4)
    ]);
  }
  const fiddle = (dx, top, bot) => {
    const y = t => n(top + (bot - top) * t), x = v => n(12 + v * dx);
    return `M12 ${y(0)}C${x(3.5)} ${y(0)} ${x(4.5)} ${y(.17)} ${x(3.5)} ${y(.3)}Q${x(2)} ${y(.43)} ${x(3.75)} ${y(.54)}C${x(7)} ${y(.7)} ${x(5.5)} ${y(1)} 12 ${y(1)}C${x(-5.5)} ${y(1)} ${x(-7)} ${y(.7)} ${x(-3.75)} ${y(.54)}Q${x(-2)} ${y(.43)} ${x(-3.5)} ${y(.3)}C${x(-4.5)} ${y(.17)} ${x(-3.5)} ${y(0)} 12 ${y(0)}Z`;
  };
  {
    const body = fiddle(1.15, 7.5, 21.5), bridge = box(9.5, 15.5, 14.5, 17);
    I('violin', 'violin, fiddle, strings, orchestra, classical, bow, instrument, music', [
      B(body, box(11.25, 10, 12.75, 14.5) + bridge),
      T('M12 7.5V3.5M10 4H14', 2),
      T(C(12, 2.75, .75), 1.5),
      { tone: 2, style: 'line', line: 'M12 10V19M10 16.25H14' },
      { tone: 2, style: 'solid', tones: ['duotone'], solid: box(11.25, 10, 12.75, 14.5) + bridge }
    ]);
  }
  {
    const body = fiddle(1.3, 6, 19.5);
    const fholes = 'M8.25 14V16.75H9.6V14ZM14.4 14V16.75H15.75V14Z';
    I('cello', 'cello, violoncello, strings, orchestra, classical, bass, instrument, music', [
      B(body, fholes),
      T('M12 6V3M10 3H14', 2),
      T('M12 19.5V22.25', 1.8),
      { tone: 2, style: 'line', line: 'M12 9V17M8.75 14.25V16.25M15.25 14.25V16.25' },
      { tone: 2, style: 'solid', tones: ['duotone'], solid: fholes + box(11.4, 9, 12.6, 17) }
    ]);
  }
  {
    const frame = 'M4 2.75C7 2.75 8.5 5.5 12 7C15 8.25 17.5 7 20 4.75L20.75 7L13 21.25H4Z';
    const inside = 'M6.75 7.5C9.5 10 13.5 11.25 16.75 10L11.5 18.5H6.75Z';
    I('harp', 'harp, strings, orchestra, classical, angel, celtic, instrument, music', [
      { line: frame, body: frame, solid: frame + inside },
      { tone: 2, style: 'line', line: 'M8.25 9V18M11.5 10.5V17.5' },
      { tone: 2, style: 'solid', solid: 'M8 8.5H9.25V19H8ZM11 10H12.25V19H11Z' }
    ]);
  }
  {
    const lid = 'M3 11V3H10C14 3 13 7.5 17 8C20 8.25 21 9 21 11Z';
    const keys = box(2.5, 11, 21.5, 16);
    I('piano', 'piano, grand piano, keyboard, classical, concert, keys, instrument, music', [
      B(lid),
      { tone: 2, line: keys, solid: keys + 'M5 13H6.5V16H5ZM9 13H10.5V16H9ZM13.5 13H15V16H13.5ZM17.5 13H19V16H17.5Z' },
      { tone: 2, style: 'line', line: 'M6 11.5V13.5M10 11.5V13.5M14 11.5V13.5M18 11.5V13.5' },
      T('M4.5 16V21M19.5 16V21', 2)
    ]);
  }
  {
    const frame = R(2.25, 5, 21.75, 19, 2);
    const black = box(6.25, 5, 9, 13) + box(10.75, 5, 13.5, 13) + box(15.25, 5, 18, 13);
    const slits = 'M7.15 13H8.1V19H7.15ZM11.65 13H12.6V19H11.65ZM16.15 13H17.1V19H16.15Z';
    I('piano-keys', 'piano keys, keyboard, synthesizer, notes, octave, play, instrument, music', [
      B(frame, black + slits),
      { tone: 2, style: 'line', fill: black, line: 'M7.6 13V19M12.1 13V19M16.6 13V19' },
      { tone: 2, style: 'solid', tones: ['duotone'], solid: black }
    ]);
  }
  {
    const shell = 'M3 10.5C3 13 7 15 12 15C17 15 21 13 21 10.5V17C21 19.5 17 21.5 12 21.5C7 21.5 3 19.5 3 17Z';
    const head = 'M3 10.5a9 4 0 1 0 18 0a9 4 0 1 0 -18 0Z';
    I('drum', 'drum, snare, percussion, beat, rhythm, drumsticks, instrument, music', [
      { line: shell, body: shell, solid: 'M3 12C4.5 14.75 8 15.9 12 15.9C16 15.9 19.5 14.75 21 12V17C21 19.75 17 22 12 22C7 22 3 19.75 3 17ZM7.4 16.5L8.6 16.75V20.6L7.4 20.3ZM15.4 16.75L16.6 16.5V20.3L15.4 20.6Z' },
      { line: head, body: head, solid: 'M2.25 10.5a9.75 4.4 0 1 0 19.5 0a9.75 4.4 0 1 0 -19.5 0Z', tone: 2 },
      { style: 'line', line: 'M8 15.5V20.75M16 15.5V20.75' },
      T('M3.5 3L10 9.5M20.5 3L14 9.5', 1.8)
    ]);
  }
  {
    const kick = C(12, 15.5, 5.75);
    const tom = (x, y) => s => box(x, y, x + 6.5, y + 4, s ? 0 : 1.25);
    const cym = 'M1.75 5L8.25 3.5M15.75 3.5L22.25 5';
    I('drums', 'drum kit, drum set, percussion, band, cymbals, bass drum, instrument, music', [
      B(kick, C(12, 15.5, 2.25)), ...D(C(12, 15.5, 1.75)),
      { tone: 2, line: tom(4.5, 6), body: tom(4.5, 6), solid: tom(4.5, 6) },
      { tone: 2, line: tom(13, 6), body: tom(13, 6), solid: tom(13, 6) },
      T(cym, 1.8),
      T('M4 4.5V20M20 4.5V20', 1.5)
    ]);
  }
}
