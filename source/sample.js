/* Times are ms of a 500 ms act. A key is [ms, state, ease to the next key]; unnamed values are at rest. */
{
  const house = s => P([[3, 10], [12, 2.5], [21, 10], [21, 21.5], [3, 21.5]], s ? 0 : 2);
  icon({
    name: 'home', does: 'The door swings open and shuts', src: 'own',
    keys: 'house, start, dashboard, main page, landing, address, residence, property',
    parts: [
      { line: house, body: house,
        solid: s => P([[2.5, 9.5, 2], [12, 2, 2], [21.5, 9.5, 2], [21.5, 22, 2], [15, 22, .5], [15, 14, 1.5], [9, 14, 1.5], [9, 22, .5], [2.5, 22, 2]], s ? 0 : 1) },
      { tone: 2, line: (s, b) => P([[b ? 9 : 9.5, 21.5], [b ? 9 : 9.5, 14], [b ? 15 : 14.5, 14], [b ? 15 : 14.5, 21.5]], s ? 0 : 1.5, false) },
      { tone: 2, tones: ['duotone', 'tritone'], move: 'swing', pivot: [9.25, 14], solid: s => P([[9, 22], [9, 14], [15, 14], [15, 22]], s ? 0 : 1.5) },
      { tone: 2, solidTone: 3,
        line: (s, b) => b ? L([17.5, 3.5], [17.5, 6.5]) : P([[15.5, 5.5], [15.5, 3.5], [18, 3.5], [18, 7.5]], s ? 0 : .5, false),
        solid: s => P([[16, 2.5], [19, 2.5], [19, 7.53], [16, 5.16]], s ? 0 : .5) },
      /* line styles: the frame stays and only the outline of the leaf swings; solid: the leaf itself */
      { extra: true, tone: 2, style: 'line', move: 'door', pivot: [9.5, 14],
        line: (s, b) => box(b ? 9 : 9.5, 14, b ? 15 : 14.5, 21.5, s ? 0 : 1.5) },
      { extra: true, tone: 2, solidTone: 1, style: 'solid', move: 'door', pivot: [9.25, 14], fill: s => box(9.25, 14, 14.75, 21.75, s ? 0 : 1) }
    ],
    moves: {
      door: [[0, { o: 0 }], [30, { o: 1 }], [70, { o: 1 }, 'out'], [220, { sx: .55, k: 10 }, 'linear'], [310, { sx: .55, k: 10 }, 'in'], [420, {}, 'out'], [450, { o: 1 }], [500, { o: 0 }]],
      swing: [[0, {}], [70, {}, 'out'], [220, { sx: .55, k: 10 }, 'linear'], [310, { sx: .55, k: 10 }, 'in'], [420, {}], [500, {}]]
    }
  });
}

/* 8 teeth: one tooth worked out, turned 8 times, snapped to the 0.5 grid. */

{
  const capsule = box(8.5, 2.5, 15.5, 14.5, 3.5);
  const slot1 = s => box(10, 5.5, 14, 7, s ? 0 : .75), slot2 = s => box(10, 9, 14, 10.5, s ? 0 : .75);
  const level = s => box(10.5, 4.5, 13.5, 12.5, s ? 0 : 1.5);
  const stand = 'M5 11a7 7 0 0 0 14 0';
  const waves = [L([4.5, 4.5], [4.5, 7.5]) + L([19.5, 4.5], [19.5, 7.5]), L([2, 3], [2, 9]) + L([22, 3], [22, 9])];
  
}

{
  const board = s => box(2, 4, 22, 20, s ? 0 : 3);
  /* two staggered rows of four over a short space bar; in bold the keys stay 1.5 apart */
  const keys = [8.625, 12.375].flatMap((y, row) => [0, 1, 2, 3].map(i => [5.625 + 1.5 * row + 3.75 * i, y]));
  const key = (x, y, h) => s => box(x - h, y - h, x + h, y + h, s ? 0 : .7);
  const space = s => box(9, 15, 15, 17.25, s ? 0 : 1);
  const at = [12, 16];
  const press = t => t === 0 ? [[0, {}, 'out'], [40, { y: 1.2 }, 'io'], [100, {}], [500, {}]]
    : [[0, {}], [t, {}, 'out'], [t + 40, { y: 1.2 }, 'io'], [t + 100, {}], [500, {}]];
  
}

