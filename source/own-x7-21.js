/* Wind, percussion and folk instruments, drawn on the project 24-grid. */
const own21 = (name, keys, parts) => icon({ name, src: 'own', keys, parts });
{
  const spots = [[17.5, 12], [12, 17.5], [6.5, 12], [12, 6.5]];
  const dots = r => spots.map(([x, y]) => C(x, y, r)).join('');
  own21('tambourine', 'tambourine, jingles, percussion, rhythm, shake, instrument, music', [
    { line: C(12, 12, 9.25), body: C(12, 12, 9.25) + C(12, 12, 4), solid: C(12, 12, 10.25) + C(12, 12, 4) + dots(2.4) },
    { line: C(12, 12, 4), solid: '' },
    { tone: 2, style: 'line', fill: dots(1.5) },
    { tone: 2, style: 'solid', solid: dots(1.4) }
  ]);
}
{
  const bell = 'M15 9.8C18 9.4 19.8 8 21.5 6V16C19.8 14 18 12.6 15 12.2Z';
  const loop = box(6.5, 11, 15, 16.5, 2.75);
  const valves = 'M8.25 11V7M11.25 11V7M14.25 11V7';
  const caps = 'M7.5 6.75H9M10.5 6.75H12M13.5 6.75H15';
  own21('trumpet', 'trumpet, horn, brass, fanfare, jazz, valves, instrument, music', [
    { line: bell, body: bell, solid: bell },
    { line: 'M2.5 11H15M2.5 9.25V12.75', solid: 'M2.5 11H15M2.5 9.25V12.75', width: 2.2 },
    { tone: 2, line: loop, solid: loop, width: 2 },
    { tone: 2, line: valves + caps, solid: valves + caps, width: 1.8 }
  ]);
}
{
  const body = 'M4.5 2.75H9C11.25 2.75 12.75 4.5 12.75 6.75V15.25C12.75 16.75 14.75 16.75 15 15.25L15.5 10.5H21.75C20.25 12 20 13.75 19.75 16C19.25 19.75 17 21.75 13.75 21.75C10.5 21.75 8.25 19.25 8.25 15.75V7.5C8.25 6.5 7.75 6 6.75 6H4.5Z';
  const keys = r => C(10.5, 9, r) + C(10.5, 12.25, r) + C(10.5, 15.5, r);
  own21('saxophone', 'saxophone, sax, jazz, woodwind, reed, instrument, music, blues', [
    { line: body, body, solid: body + keys(1.15) },
    { tone: 2, style: 'line', fill: keys(.8) },
    { tone: 2, style: 'solid', tones: ['duotone'], solid: keys(1.15) }
  ]);
}
{
  const tube = s => P([[2.25, 19], [19, 2.25], [21.75, 5], [5, 21.75]], s ? 0 : 1.5);
  const holes = r => C(7.25, 16.75, r) + C(10, 14, r) + C(12.75, 11.25, r) + C(17.5, 6.5, r + .35);
  own21('flute', 'flute, woodwind, orchestra, melody, pipe, instrument, music, transverse', [
    { line: tube, body: tube, solid: s => tube(s) + holes(1) },
    { tone: 2, style: 'line', fill: holes(.75) },
    { tone: 2, style: 'solid', tones: ['duotone'], solid: holes(1) }
  ]);
}
{
  const body = 'M10 6C10 3.5 11.25 2 13.5 2V6H14.5V17C14.75 19 15.75 20.25 17.5 22H6.5C8.25 20.25 9.25 19 9.5 17V6Z';
  const holes = r => C(12, 8.9, r) + C(12, 11.75, r) + C(12, 14.6, r);
  own21('clarinet', 'clarinet, woodwind, reed, orchestra, jazz, instrument, music, pipe', [
    { line: body, body, solid: body + holes(1) + 'M9.5 5.9H14.5V6.8H9.5ZM9.5 16.5H14.5V17.4H9.5Z' },
    { line: 'M9.5 6H14.5M9.5 17H14.5', solid: '' },
    { tone: 2, style: 'line', fill: holes(.85) },
    { tone: 2, line: 'M17 8.5V13.5', solid: 'M17 8.5V13.5', width: 2 }
  ]);
}
{
  const body = s => box(2.5, 7.25, 21.5, 16.75, s ? 0 : 2);
  const holes = [4.9, 7.9, 10.9, 13.9, 16.9].map(x => box(x, 12.25, x + 2.2, 14.75)).join('');
  own21('harmonica', 'harmonica, mouth organ, blues, harp, reed, instrument, music, folk', [
    { line: body, body, solid: s => body(s) + holes + 'M4.5 9.6H19.5V10.6H4.5Z' },
    { line: 'M5 10H19', solid: '' },
    { tone: 2, style: 'line', fill: holes },
    { tone: 2, style: 'solid', tones: ['duotone'], solid: holes }
  ]);
}
{
  const left = s => box(2, 4, 7, 20, s ? 0 : 1.5), right = s => box(17, 4, 22, 20, s ? 0 : 1.5);
  const bellows = 'M7 5.75L9.5 4.75L12 5.75L14.5 4.75L17 5.75V18.25L14.5 19.25L12 18.25L9.5 19.25L7 18.25Z';
  const buttons = C(19.5, 8, 1) + C(19.5, 12, 1) + C(19.5, 16, 1);
  const keys = box(2, 7.5, 4.75, 8.75) + box(2, 11.4, 4.75, 12.65) + box(2, 15.25, 4.75, 16.5);
  own21('accordion-instrument', 'accordion, squeezebox, concertina, bellows, folk, instrument, music, keys', [
    { tone: 2, line: left, body: left, solid: s => left(s) + keys },
    { tone: 2, line: right, body: right, solid: s => right(s) + buttons },
    { line: bellows + 'M9.5 5V19M12 6V18M14.5 5V19', body: bellows, solid: 'M7.9 5.6L9.5 4.9L10.3 5.2V18.9L9.5 19.2L7.9 18.6ZM11.2 5.6L12 5.9L12.8 5.6V18.4L12 18.1L11.2 18.4ZM13.7 5.2L14.5 4.9L16.1 5.6V18.6L14.5 19.2L13.7 18.9Z' },
    { tone: 2, style: 'line', fill: buttons }
  ]);
}
{
  const head = s => P([[17, 4.25], [19.75, 1.75], [22.25, 4.25], [19.75, 7]], s ? 0 : 1);
  own21('banjo', 'banjo, strings, bluegrass, country, folk, instrument, music, pluck', [
    { line: C(8.5, 15.5, 6.25), body: C(8.5, 15.5, 6.25), solid: C(8.5, 15.5, 7.25) + C(8.5, 15.5, 5) + C(8.5, 15.5, 4) },
    { tone: 2, line: 'M13 11L18.75 5.25', solid: 'M12 12L19 5', width: 2.4 },
    { tone: 2, line: head, solid: head },
    { tone: 2, line: 'M6.25 15.5L8.5 17.75M7.4 16.6L11 13', solid: 'M6.25 15.5L8.5 17.75', width: 1.8 }
  ]);
}
{
  const oval = (x, y, a, b) => `M${x - a} ${y}a${a} ${b} 0 1 0 ${2 * a} 0a${a} ${b} 0 1 0 ${-2 * a} 0Z`;
  const bayan = 'M2 10C1.5 16.5 3 20.5 6.5 20.5C10 20.5 11.5 16.5 11 10';
  const dayan = 'M14.25 7.5C13.75 12.5 14 17 15 20.5H20.5C21.5 17 21.75 12.5 21.25 7.5';
  own21('tabla', 'tabla, drums, indian, percussion, dayan, bayan, instrument, music', [
    { line: bayan + oval(6.5, 10, 4.5, 2.25), body: bayan + 'Z', solid: 'M2 12.2C4 13.8 9 13.8 11 12.2C11 17 9.5 20.75 6.5 20.75C3.5 20.75 2 17 2 12.2Z' },
    { tone: 2, style: 'solid', solid: oval(6.5, 9.75, 5, 2.75) + oval(6.5, 9.75, 2.2, 1.1) },
    { line: dayan + oval(17.75, 7.5, 3.5, 2), body: dayan + 'Z', solid: 'M14.1 9.6C15.5 11 20 11 21.4 9.6C21.5 13.5 21.25 17 20.5 20.75H15C14.25 17 14 13.5 14.1 9.6Z' },
    { tone: 2, style: 'solid', solid: oval(17.75, 7.25, 4, 2.5) + oval(17.75, 7.25, 1.7, 1) },
    { tone: 2, style: 'line', fill: oval(6.5, 10, 2, .9) + oval(17.75, 7.5, 1.5, .8) }
  ]);
}
