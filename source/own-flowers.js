/* Flowers. Helpers are in own-fruits.js. */
{
  /* A petal pointing up from the centre, turned by `deg`. */
  const petal = (x, y, r, w, deg) => rot(`M${x} ${y}C${n(x - w)} ${n(y - r * .35)} ${n(x - w)} ${n(y - r)} ${x} ${n(y - r)}C${n(x + w)} ${n(y - r)} ${n(x + w)} ${n(y - r * .35)} ${x} ${y}Z`, deg, x, y);
  const round = (count, x, y, r, w, start = 0) => Array.from({ length: count }, (_, i) => petal(x, y, r, w, start + i * 360 / count));
  const leaf = (x, y, X, Y) => `M${x} ${y}Q${n((x + X) / 2)} ${n(y - 5)} ${X} ${Y}Q${n((x + X) / 2)} ${n(Y + 4)} ${x} ${y}Z`;

  nat('flower', 'flower, blossom, bloom, floral, spring, garden, nature, plant',
    body(bumps(ring(5, 12, 12, 7.25, -126), .6), { holes: C(12, 12, 3.5), grow: .8 }), { tone: 2, fill: C(12, 12, 2.25) },
    ln(ring(5, 12, 12, 7.25, -126).map(p => L(p, [n(12 + (p[0] - 12) * .48), n(12 + (p[1] - 12) * .48)])).join('')));
  nat('tulip', 'tulip, flower, spring, bloom, holland, garden, bulb, gift',
    body('M6 3.5L9.5 6.5L12 2.5L14.5 6.5L18 3.5V9C18 12.75 15.5 14.75 12 14.75C8.5 14.75 6 12.75 6 9Z'),
    stem('M12 15V22', 2), body('M11.5 21.5C7 21.5 4.5 18.5 4 14.5C8.5 14.75 11 17.5 11.5 21.5Z', { tone: 2, grow: .6 }), body('M12.5 21.5C17 21.5 19.5 18.5 20 14.5C15.5 14.75 13 17.5 12.5 21.5Z', { tone: 2, grow: .6 }));
  {
    const head = 'M12 2.5C17 2.5 19.5 5.5 19 9.5C18.5 13.5 15.5 15.5 12 15.5C8.5 15.5 5.5 13.5 5 9.5C4.5 5.5 7 2.5 12 2.5Z';
    nat('rose', 'rose, flower, love, romance, valentine, bloom, gift, red',
      body(head, { holes: 'M12 5C15 5 16.75 6.75 16.5 9C16.25 11.25 13.5 12.25 11.75 11C10.25 10 10.5 8 12.25 7.75C13.25 7.75 13.75 8.75 13.25 9.25L14 10C15.5 9 15 6.5 12.25 6.5C9.5 6.75 8.75 9.5 10.5 11.75L9.75 12.5C7 10 7.5 5.25 12 5Z' }),
      ln((s, b) => b ? 'M10 7C9 12 14.8 12.4 14.2 7.4' : 'M13 9C13.75 7.5 11 7.25 10.75 9C10.5 11.25 14.75 11.75 15.75 9C16.5 6.5 14 4.75 11.5 5.25C8 6 7.25 10 10 12.5'),
      ln((s, b) => b ? '' : 'M5.25 8C6 12 8.5 13.5 12 15.5'),
      stem('M12 16V22.5', 2), body(leaf(12, 20, 19.5, 17.5), { tone: 2, grow: .6 }), body(leaf(12, 20.5, 5, 18), { tone: 2, grow: .6 }));
  }
  {
    const seeds = [[12, 12], [10, 10.5], [14, 10.5], [10, 13.5], [14, 13.5]];
    nat('sunflower', 'sunflower, flower, summer, sun, seeds, yellow, field, bloom',
      body(bumps(ring(14, 12, 12, 9.25, -90), 1.05), { holes: C(12, 12, 5.75), grow: .6 }),
      ln(ring(14, 12, 12, 9.25, -90).map(p => L(p, [n(12 + (p[0] - 12) * .6), n(12 + (p[1] - 12) * .6)])).join('')),
      body(C(12, 12, 4.75), { holes: holes(seeds, .8), tone: 2, grow: 0 }), dots(seeds, .7));
  }
  nat('daisy', 'daisy, flower, chamomile, meadow, spring, bloom, camomile, white',
    body(Array.from({ length: 8 }, (_, i) => rot('M12 7.5C10 6.25 10 2 12 2C14 2 14 6.25 12 7.5Z', i * 45)).join(''), { grow: .6 }),
    body(C(12, 12, 3), { tone: 2, grow: 0 }));
  nat('lotus', 'lotus, water lily, yoga, meditation, zen, flower, spa, calm',
    body('M12 3C15.5 6.5 16.5 11.5 12 17.5C7.5 11.5 8.5 6.5 12 3Z', { tone: 2, grow: .8 }),
    body('M11 18C6 17.5 3.5 13 3.75 7.5C8.5 8.5 11 12.5 11 18Z', { grow: .8 }), body('M13 18C18 17.5 20.5 13 20.25 7.5C15.5 8.5 13 12.5 13 18Z', { grow: .8 }),
    body('M10.5 19.5C6.5 21 3 19.5 1.5 15.5C5.5 14.5 9 16 10.5 19.5ZM13.5 19.5C17.5 21 21 19.5 22.5 15.5C18.5 14.5 15 16 13.5 19.5Z', { grow: .8 }), stem('M7 22H17', 1.5, 1));
  {
    const ends = [[8, 3.25], [16, 3.25]];
    nat('lily', 'lily, flower, easter, bloom, lilium, elegant, trumpet, garden',
      body('M12 16C8.5 14.5 7.5 10.5 2.5 9C5.5 6.5 8.5 7.5 10 9.5C9.5 6.5 10 4.5 12 2C14 4.5 14.5 6.5 14 9.5C15.5 7.5 18.5 6.5 21.5 9C16.5 10.5 15.5 14.5 12 16Z', { holes: 'M11.5 13.5C9.5 12 8.5 10.5 7 9.5C9.5 10 11 11.5 11.5 13.5ZM12.5 13.5C14.5 12 15.5 10.5 17 9.5C14.5 10 13 11.5 12.5 13.5Z', grow: .8 }),
      ln('M10 9.5Q10.5 13 12 16Q13.5 13 14 9.5'), stem('M10 9L8 3.75M14 9L16 3.75', 1.25), { tone: 2, fill: holes(ends, 1.25) },
      stem('M12 16.5V22.5', 2), body('M12 22C16 21.5 18.5 19.5 19.5 16C15.5 16.5 13 18.5 12 22Z', { tone: 2, grow: .6 }));
  }
  nat('orchid', 'orchid, flower, exotic, tropical, elegant, bloom, houseplant, spa',
    body(petal(12, 11, 9.5, 4.25, 0), { grow: .6 }), body(petal(12, 11, 9.75, 5.5, 78) + petal(12, 11, 9.75, 5.5, -78), { grow: .6 }),
    body(petal(12, 11, 10, 3, 147) + petal(12, 11, 10, 3, -147), { grow: .6 }),
    body('M12 10.5C13.5 10.5 16 13 15.5 15.25C15 17.25 13 16.5 12 18.25C11 16.5 9 17.25 8.5 15.25C8 13 10.5 10.5 12 10.5Z', { tone: 2, grow: .8 }));
  {
    const buds = [[12, 3.75, 0], [9.5, 7, -40], [14.5, 7, 40], [9.25, 11, -40], [14.75, 11, 40], [12, 8.75, 0], [12, 13.5, 0]];
    nat('lavender', 'lavender, flower, aromatherapy, herb, purple, scent, provence, relax',
      body(buds.map(([x, y, d]) => E(x, y, 1.5, 2.25, d)).join(''), { grow: .6 }),
      stem('M12 15V22.5', 1.75), body(leaf(11.5, 21, 5, 15.5), { tone: 2, grow: .5 }), body(leaf(12.5, 21, 19, 15.5), { tone: 2, grow: .5 }));
  }
  {
    const at = (a, r) => polar(12, 12.5, r, a).join(' ');
    const flower = (inner, mid, notch) => `M${at(-126, inner)}` + [0, 1, 2, 3, 4].map(i => {
      const a = i * 72 - 90;
      return `C${at(a - 40, 9)} ${at(a - 24, 11.75)} ${at(a - 10, 10.25)}L${at(a, notch)}L${at(a + 10, 10.25)}C${at(a + 24, 11.75)} ${at(a + 40, mid)} ${at(a + 36, inner)}`;
    }).join('') + 'Z';
    const fine = flower(3.5, 9, 7.75), plump = flower(6, 10, 8.5);
    const shape = (s, b) => b ? plump : fine;
    const tips = ring(5, 12, 12.5, 4.5, -90);
    nat('cherry-blossom', 'cherry blossom, sakura, japan, spring, flower, bloom, pink, hanami',
      { line: shape, body: shape, solid: fine + C(12, 12.5, 2.25) + holes(tips, .9) }, { solid: fine, width: .8 },
      { style: 'line', line: (s, b) => b ? '' : tips.map(p => L([12, 12.5], p)).join(''), tone: 2 }, { style: 'line', tone: 2, fill: (s, b) => b ? '' : holes(tips, 1) },
      { tone: 2, fill: (s, b) => C(12, 12.5, b ? 2.25 : 1.5) });
  }
  {
    const ends = [[16.5, 5], [19.25, 6.25], [19, 3.25]];
    nat('hibiscus', 'hibiscus, flower, tropical, hawaii, tea, summer, bloom, exotic',
      body(bumps(ring(5, 12, 13, 8, -90), .52), { holes: C(12, 13, 2.5), grow: .8 }),
      ln(ring(5, 12, 13, 8, -90).map(p => L(p, [n(12 + (p[0] - 12) * .4), n(13 + (p[1] - 13) * .4)])).join('')),
      stem('M12 13L17.5 5', 2), { tone: 2, fill: ends.map(([x, y]) => C(x, y, 1.4)).join('') }, { tone: 2, fill: C(12, 13, 1.5) });
  }
  nat('poppy', 'poppy, flower, remembrance, red, meadow, bloom, anzac, field',
    body('M12 15C6 15 2 12 2.5 8.5C3 5.5 6.5 5 8.5 6C9 3.5 10.5 2.5 12 2.5C13.5 2.5 15 3.5 15.5 6C17.5 5 21 5.5 21.5 8.5C22 12 18 15 12 15Z', { holes: C(12, 10, 3), grow: .8 }),
    { tone: 2, fill: C(12, 10, 2.25) }, ln('M8.5 6Q9 8 10 8.75M15.5 6Q15 8 14 8.75'), stem('M12 15Q11 19 13 22.5', 2), body(leaf(11.75, 20.5, 5.5, 18), { tone: 2, grow: .5 }));
  nat('bouquet', 'bouquet, flowers, bunch, gift, wedding, florist, anniversary, celebration',
    body(bumps(ring(5, 7, 7.5, 3.5, -90), .65), { holes: C(7, 7.5, 1.25), grow: .6 }), body(bumps(ring(5, 17, 7.5, 3.5, -90), .65), { holes: C(17, 7.5, 1.25), grow: .6 }),
    body(bumps(ring(5, 12, 5, 3, -90), .65), { tone: 2, grow: .6 }),
    body('M5 12.5L12 14.5L19 12.5L14.25 19H9.75Z', { grow: 1 }), body('M10 19H14L16 22.5L12 21.25L8 22.5Z', { tone: 2, grow: .6 }));
  nat('petal', 'petal, petals, blossom, flower, falling, spa, romance, soft',
    body('M4 20C2.5 13 6 5.5 12.5 3.5L14.5 6.5L18.5 4.5C22.5 11 16 20.5 4 20Z', { holes: 'M7 17C8.5 12.5 10.5 10 14 8.5C11.5 11 9.5 13.5 8 17.5Z' }),
    ln('M4 20C8 14 10.5 11 14.5 8.5'), body('M17.5 22.5C15.5 20.5 16 18 18 17L19 18.5L21 17.5C23 20 21 22.75 17.5 22.5Z', { tone: 2, grow: .4 }));
}
