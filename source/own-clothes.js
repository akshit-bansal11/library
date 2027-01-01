/* Clothes and accessories. `kit` holds the helpers that the people and sports files (own-*.js, later in file order) share. */
const kit = (() => {
  const n = v => +v.toFixed(3);
  const at = (g, s, b) => typeof g === 'function' ? g(s, b) : g;
  const join = (...g) => (s, b) => g.map(x => at(x, s, b)).join('');
  const add = (name, keys, ...parts) => icon({ name, src: 'own', keys, parts: parts.flat(Infinity).filter(Boolean) });
  const R = (x, y, X, Y, r = 2) => s => box(x, y, X, Y, s ? 0 : r);
  const Q = (pts, r = 1.5) => s => P(pts, s ? 0 : r);
  const D = (x, y, r) => (s, b) => C(x, y, b ? r + .25 : r);
  const E = (x, y, rx, ry) => `M${n(x - rx)} ${y}a${rx} ${ry} 0 1 0 ${n(2 * rx)} 0a${rx} ${ry} 0 1 0 ${n(-2 * rx)} 0Z`;
  /* Points along a quadratic curve, and along an arc (degrees, clockwise from 3 o'clock). */
  const qp = (a, c, b, k = 10) => Array.from({ length: k + 1 }, (_, i) => {
    const t = i / k, u = 1 - t;
    return [u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]];
  });
  const arc = (x, y, r, from, to, k = 14) => Array.from({ length: k + 1 }, (_, i) => {
    const a = (from + (to - from) * i / k) * Math.PI / 180;
    return [x + r * Math.cos(a), y + r * Math.sin(a)];
  });
  const path = pts => pts.map((p, i) => (i ? 'L' : 'M') + n(p[0]) + ' ' + n(p[1])).join('');
  /* The closed outline of a stroke of width w along the points: a bar that can be a hole or a solid piece. */
  const band = (pts, w) => s => {
    const h = w / 2;
    const unit = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
    const ds = pts.map((p, i) => unit(pts[Math.max(0, i - 1)], pts[Math.min(pts.length - 1, i + 1)]));
    const left = pts.map((p, i) => [p[0] + ds[i][1] * h, p[1] - ds[i][0] * h]);
    const right = pts.map((p, i) => [p[0] - ds[i][1] * h, p[1] + ds[i][0] * h]).reverse();
    const cap = (p, [ux, uy]) => {
      const a = [p[0] + uy * h, p[1] - ux * h], b = [p[0] - uy * h, p[1] + ux * h], k = s ? h / 2 : h * 1.333;
      return s ? `L${n(a[0] + ux * k)} ${n(a[1] + uy * k)}L${n(b[0] + ux * k)} ${n(b[1] + uy * k)}L${n(b[0])} ${n(b[1])}`
        : `C${n(a[0] + ux * k)} ${n(a[1] + uy * k)} ${n(b[0] + ux * k)} ${n(b[1] + uy * k)} ${n(b[0])} ${n(b[1])}`;
    };
    const last = pts.length - 1, [fx, fy] = ds[0];
    return path(left) + cap(pts[last], ds[last]) + path(right).replace('M', 'L') + cap(pts[0], [-fx, -fy]) + 'Z';
  };
  const shape = (line, solid = line, tone = 1) => ({ line, body: line, solid, tone });
  const strong = (line, solid = line) => shape(line, solid, 2);
  /* An open stroke; in solid it grows into a bar. */
  const S = (d, tone = 2, width = 3) => ({ line: d, solid: d, width, tone });
  const dot = (d, tone = 2) => ({ fill: d, tone });
  /* A body with marks on it. A mark is { line | fill: what line styles draw, hole: what is cut out of the solid body };
     in solid duo the holes are painted strong. */
  /* The holes of the marks on the outline d: a stroke that ends on it is cut through the edge. */
  const holesOf = (d, marks) => (s, b) => {
    const drawn = marks.filter(m => m.pts), cut = grooves(at(d, s, b), drawn.map(m => m.pts));
    return marks.map(m => m.pts ? band(cut[drawn.indexOf(m)], m.w)(s, b) : at(m.hole, s, b)).join('');
  };
  const marked = (line, solid, ...marks) => {
    const holes = holesOf(line, marks);
    return [
      shape(line, join(solid, holes)),
      marks.map(m => m.line ? { line: m.line, tone: 2 } : m.fill ? { style: 'line', fill: m.fill, tone: 2 } : null),
      { style: 'solid', tone: 2, tones: ['duotone'], solid: holes, body: solid, rim: 0 }
    ];
  };
  /* A drawn stroke as a mark, and a dot as a mark. */
  const stroke = (pts, w = 1.7) => ({ line: path(pts), hole: band(pts, w), pts, w });
  const spot = (x, y, r = 1.25) => ({ fill: D(x, y, r), hole: C(x, y, r + .15) });
  const blob = (d, hole = d) => ({ fill: d, hole });
  return { n, at, join, add, R, Q, D, E, qp, arc, path, band, shape, strong, S, dot, holesOf, marked, stroke, spot, blob };
})();
{
  const { join, add, R, E, qp, path, band, S, dot, holesOf, stroke, spot, blob } = kit;
  /* One piece: d is its outline; solid is the same shape grown by its own edge. marks are seams and buttons (holes in solid);
     the rest are further parts. */
  const piece = d => [{ line: d, body: d, tone: 1 }, { style: 'solid', solid: d, width: 1.5, tone: 1 }];
  const more = d => [{ line: d, body: d, solid: d, tone: 2 }, { style: 'solid', solid: d, width: 1.5, tone: 2 }];
  const item = (name, keys, d, marks = [], ...extra) => {
    const holes = holesOf(d, marks);
    add(name, keys,
      { line: d, body: d, tone: 1 }, { style: 'solid', solid: join(d, holes), tone: 1 }, { style: 'solid', solid: d, width: 1.5, tone: 1 },
      marks.map(m => m.line ? { line: m.line, tone: 2 } : m.fill ? { style: 'line', fill: m.fill, tone: 2 } : null),
      marks.length ? { style: 'solid', tone: 2, tones: ['duotone'], solid: holes, body: d, rim: 1.5 } : null, extra);
  };
  const v = (...p) => stroke(p, 1.1);
  const curve = (a, c, b, w = 1.1) => stroke(qp(a, c, b), w);

  const tee = 'M8.5 3.5Q12 6.5 15.5 3.5L21.5 7L19.5 11.5L17.25 10.5V20.5H6.75V10.5L4.5 11.5L2.5 7Z';
  item('t-shirt', 'tshirt, tee, shirt, clothes, apparel, top, fashion', tee, [curve([8.25, 4.75], [12, 8.75], [15.75, 4.75])]);
  const longs = 'M8.5 3.25H15.5L19.5 5L22 17.5L18.75 18.25L17.25 11V20.75H6.75V11L5.25 18.25L2 17.5L4.5 5Z';
  item('shirt', 'shirt, formal, collar, buttons, clothes, apparel, office', longs,
    [v([8.5, 3.5], [9.5, 7], [12, 4.5], [14.5, 7], [15.5, 3.5]), spot(12, 10, .8), spot(12, 13.5, .8), spot(12, 17, .8)]);
  item('polo', 'polo, shirt, collar, golf, clothes, apparel, uniform', tee,
    [v([8.75, 4], [9, 7.5], [12, 5.75], [15, 7.5], [15.25, 4]), v([12, 6], [12, 12]), spot(12, 14.25, .6)]);
  item('sweater', 'sweater, jumper, pullover, knitwear, winter, clothes', longs,
    [curve([8.5, 4], [12, 7.5], [15.5, 4]), v([7, 17.75], [17, 17.75]), v([7, 13], [9.5, 11], [12, 13], [14.5, 11], [17, 13])]);
  item('hoodie', 'hoodie, hooded, sweatshirt, casual, streetwear, clothes',
    'M8.5 7C8 4 9.75 2.5 12 2.5S16 4 15.5 7L19 8.25L22 18L18.75 19L17.25 13.5V21H6.75V13.5L5.25 19L2 18L5 8.25Z',
    [stroke(qp([8.5, 7], [12, 12.5], [15.5, 7]), 1.1), v([10.5, 10], [10.5, 13]), v([13.5, 10], [13.5, 13]), v([8.5, 20.5], [9.5, 16.5], [14.5, 16.5], [15.5, 20.5])]);
  item('jacket', 'jacket, zip, outerwear, coat, clothes, winter', longs,
    [v([8.5, 3.5], [10, 6.5], [12, 5], [14, 6.5], [15.5, 3.5]), v([12, 5], [12, 20.5]), v([7.75, 15], [9.75, 12.5]), v([16.25, 15], [14.25, 12.5])]);
  item('coat', 'coat, overcoat, trench, winter, outerwear, clothes',
    'M8.5 2.75H15.5L19 4.5L21.5 16L18.5 16.75L17 10.5V14L19 21.25H5L7 14V10.5L5.5 16.75L2.5 16L5 4.5Z',
    [v([8.75, 3], [12, 9.5], [15.25, 3]), v([12, 9.5], [12, 21]), v([7.25, 14], [16.75, 14])]);
  item('suit', 'suit, blazer, tuxedo, formal, business, clothes', longs,
    [v([8.5, 3.5], [8.25, 7], [12, 15.5], [15.75, 7], [15.5, 3.5]), blob('M11 4.5H13L13.5 10L12 12L10.5 10Z'), spot(12, 18, .9)]);
  item('tie', 'tie, necktie, formal, office, business, clothes', 'M9 2.75H15L13.75 7L16.75 17L12 21.5L7.25 17L10.25 7Z',
    [v([9.75, 7], [14.25, 7])], more('M9 2.75H15L13.75 7H10.25Z'));
  item('bow-tie', 'bow tie, bowtie, formal, party, tuxedo, clothes',
    'M9.5 10L3.25 7Q2.5 6.75 2.5 7.75V16.25Q2.5 17.25 3.25 17L9.5 14H14.5L20.75 17Q21.5 17.25 21.5 16.25V7.75Q21.5 6.75 20.75 7L14.5 10Z',
    [v([9.75, 10], [9.75, 14]), v([14.25, 10], [14.25, 14])], more(R(9.75, 9.5, 14.25, 14.5, 1)(false)));
  item('dress', 'dress, gown, frock, woman, clothes, fashion', 'M9 3.5L10.5 5.5H13.5L15 3.5L16.5 7L14.75 10.5L19.5 21.25H4.5L9.25 10.5L7.5 7Z',
    [v([9, 10.5], [15, 10.5])]);
  item('skirt', 'skirt, pleated, woman, clothes, fashion, apparel', 'M7.5 3.5H16.5L21 20.5H3Z',
    [v([7.5, 7], [16.5, 7]), v([10, 9.5], [8, 19]), v([14, 9.5], [16, 19])]);
  const legs = 'M6.5 2.75H17.5L19.25 21.25H14L12 10L10 21.25H4.75Z';
  item('trousers', 'trousers, pants, slacks, formal, clothes, legs', legs, [v([6.5, 6], [17.5, 6]), v([12, 6], [12, 9.5])]);
  item('jeans', 'jeans, denim, pants, pockets, casual, clothes', legs,
    [v([6.5, 5.75], [17.5, 5.75]), curve([7, 10.5], [10, 10.5], [10, 6]), curve([17, 10.5], [14, 10.5], [14, 6]), v([5.5, 18], [9.75, 18.5]), v([18.5, 18], [14.25, 18.5])]);
  item('shorts', 'shorts, short pants, summer, sport, swim, clothes', 'M5 5H19L21.25 18.5L14.5 19.5L12 13L9.5 19.5L2.75 18.5Z',
    [v([5, 8.5], [19, 8.5]), v([10.5, 9], [10, 12]), v([13.5, 9], [14, 12])]);
  item('underwear', 'underwear, briefs, pants, undergarment, laundry, clothes', 'M3 6H21V10.5Q15.5 12 14 18.5H10Q8.5 12 3 10.5Z',
    [v([3.5, 9], [20.5, 9])]);
  item('bra', 'bra, brassiere, lingerie, undergarment, swimwear, clothes',
    'M2.5 11Q8 9.5 11 13H13Q16 9.5 21.5 11Q21 18.5 16.5 18.5Q13 18.5 12 15Q11 18.5 7.5 18.5Q3 18.5 2.5 11Z', [],
    S('M5 10.25Q5.5 6 7 4.5M19 10.25Q18.5 6 17 4.5', 2, 1.75));
  item('socks', 'socks, sock, hosiery, feet, laundry, clothes',
    'M9.5 2.75H16.5V12.5L10.75 19.25Q8.25 22 5.5 20Q2.75 17.5 5.25 14.75L9.5 10Z', [v([9.5, 6], [16.5, 6]), curve([10.5, 14], [10, 17], [12.75, 17])],
    more('M9.5 2.75H16.5V6H9.5Z'));
  /* Shoes, all seen from the side with the toe to the right. */
  item('sneaker', 'sneaker, trainer, running shoe, sport, footwear, kicks',
    'M3 7H8Q9.5 10 12.5 9.5L14.5 12Q21.5 13 21.5 16.5V19H3Q2.5 13 3 7Z', [v([3, 16], [21.25, 16]), v([10.25, 12.5], [12, 10.75]), v([12.5, 14], [14.25, 12.25])]);
  item('shoe', 'shoe, oxford, formal, leather, footwear, men',
    'M3.5 9Q7.5 11.5 10.5 8.5Q14 12 18 13Q21.5 14 21.5 17V18.5H8.5V16.75H6.5V18.5H3Q2.25 13 3.5 9Z', [v([10, 11], [8.5, 13]), curve([16, 12.75], [14, 14], [14.25, 16.75])]);
  item('boot', 'boot, boots, hiking, winter, footwear, work',
    'M5 2.75H12.5V11Q13 13 16 13.5Q21 14.25 21 18V21.25H14.5V19.5H11.5V21.25H5Z', [v([5, 6], [12.5, 6]), v([10, 9.5], [12.5, 9.5]), v([10, 12.5], [12.5, 12.5])]);
  item('heel', 'heel, high heel, stiletto, woman, footwear, fashion',
    'M3 6.5Q8 9 13.5 15Q16 17 19 16.75Q22 17 21.5 19.5H14Q11.5 19.5 9.5 15.5Q8.25 13.25 5.75 13.25L5 20.5H3.5L3 12Z');
  item('sandal', 'sandal, flip flop, thong, beach, summer, footwear', 'M12 2.5C17 2.5 18.5 6 17.5 10.5C16.75 14 17.5 16 17 18.5Q16 21.5 12 21.5T7 18.5C6.5 16 7.25 14 6.5 10.5C5.5 6 7 2.5 12 2.5Z',
    [v([7.25, 12.5], [12, 6.5], [16.75, 12.5]), spot(12, 6, 1)]);
  item('slipper', 'slipper, house shoe, home, cosy, footwear, indoor',
    'M2.75 14.5Q3 12 6 12.5L10 13Q11.5 8 16 8.5Q21.5 9.5 21.5 15.5V18H2.75Z', [curve([10, 13.25], [13.5, 13], [14.75, 18]), v([2.75, 16.25], [14, 16.25])]);
  /* Hats. */
  item('hat', 'hat, top hat, magician, formal, headwear, clothes', 'M7 3.5H17L16.25 16H21.5V19.5H2.5V16H7.75Z', [v([7.5, 12.75], [16.5, 12.75]), v([7.75, 16], [16.25, 16])]);
  item('cap', 'cap, baseball cap, sport, headwear, visor, clothes', 'M3 17C3 10 6.5 6.5 11.5 6.5S19 10 19.5 14Q22 15 22 17Z',
    [curve([11.5, 7], [15, 10], [15, 16.5]), v([15, 14.5], [19.5, 14.5])], S('M10.25 4.75H12.75', 2, 2));
  item('beanie', 'beanie, winter hat, wool, knit, warm, headwear', 'M4.5 16C4.5 9 7.5 6.5 12 6.5S19.5 9 19.5 16V21H4.5Z',
    [v([4.5, 16], [19.5, 16]), v([9, 16], [9, 21]), v([15, 16], [15, 21])], more(E(12, 4.5, 2.25, 2)));
  item('straw-hat', 'straw hat, sun hat, summer, beach, farmer, headwear',
    'M2.5 16.5Q4.5 13.5 7 13.5C7 7.5 8.75 5 12 5S17 7.5 17 13.5Q19.5 13.5 21.5 16.5Q18 19.5 12 19.5T2.5 16.5Z',
    [curve([7, 13], [12, 15.75], [17, 13], 1.4)]);
  item('crown', 'crown, king, queen, royal, winner, premium', 'M4 18.5L3 6.5L8 11L12 4.5L16 11L21 6.5L20 18.5Z', [v([4, 15], [20, 15])],
    S('M4.5 21.25H19.5', 2, 2));
  item('scarf', 'scarf, muffler, winter, warm, neck, clothes',
    'M5 6Q5 3 12 3T19 6Q19 9.5 14.5 10.5L16.5 21.25H11.5L10 10.75Q5 10 5 6Z',
    [curve([8, 6], [12, 8.75], [16, 6]), v([10.5, 13], [15, 12.5]), v([11, 17.5], [15.75, 17])]);
  item('glove', 'glove, gloves, hand, winter, protection, work',
    'M7 21V16.5L3.5 12.5Q2.75 11 4 10.25T6.5 11L7 11.5V5.5Q7 4 8.5 4T10 5.5V4Q10 2.5 11.5 2.5T13 4V4.75Q13 3.5 14.5 3.5T16 5V7Q16 5.75 17.5 5.75T19 7.25V15L17 18V21Z',
    [v([10, 5.5], [10, 11]), v([13, 5], [13, 11]), v([16, 7], [16, 11]), v([7, 18], [17, 18])]);
  item('mitten', 'mitten, mittens, winter, glove, warm, clothes',
    'M7.5 21V16L4 12.5Q3 10.75 4.5 10T7.5 11V9C7.5 4.5 9.75 2.75 13 2.75S18.5 4.5 18.5 9V15L17 17.5V21Z', [v([7.5, 17.75], [17, 17.75])],
    more('M7.5 17.5H17V21H7.5Z'));
  item('belt', 'belt, waist, buckle, strap, leather, clothes', 'M2.5 8.5H21.5V15.5H2.5Z',
    [blob('M7 10H12.5V14H7ZM8.5 11.25V12.75H11V11.25Z'), spot(15.5, 12, .8), spot(18.5, 12, .8)], more(R(5.25, 7, 13.5, 17, 1.25)(false) + R(7.75, 9.5, 11, 14.5, .5)(false)));
  {
    const l = 'M2.5 8.5H10V12Q10 16.5 6.25 16.5T2.5 12Z', r = 'M14 8.5H21.5V12Q21.5 16.5 17.75 16.5T14 12Z';
    add('sunglasses', 'sunglasses, shades, glasses, summer, sun, eyewear', piece(l), more(r),
      S('M10 9.75Q12 8.25 14 9.75', 2, 1.75), { style: 'solid', solid: l, tone: 1 });
  }
  add('watch', 'watch, wristwatch, time, clock, accessory, strap',
    { line: C(12, 12, 6.25), body: C(12, 12, 6.25), solid: C(12, 12, 7) + C(12, 12, 4.75), tone: 1 }, more('M8.5 6.25L9.25 2.5H14.75L15.5 6.25Q12 4.75 8.5 6.25Z'), more('M8.5 17.75L9.25 21.5H14.75L15.5 17.75Q12 19.25 8.5 17.75Z'),
    { line: 'M12 9V12H14.5', tone: 2 }, { style: 'solid', tone: 2, solid: band([[12, 9], [12, 12], [14.5, 12]], 1.4), tones: ['normal'] },
    { style: 'solid', tone: 2, solid: band([[12, 9], [12, 12], [14.5, 12]], 1.4), tones: ['duotone'] });
  {
    const ring = C(12, 15, 6.5) + C(12, 15, 4);
    add('ring-jewel', 'ring, diamond, engagement, jewel, wedding, jewellery', piece(ring),
      { style: 'solid', solid: ring, tone: 1 }, more('M9.25 5L10.75 2.75H13.25L14.75 5L12 8Z'));
  }
  add('necklace', 'necklace, pendant, chain, jewellery, jewel, accessory', S('M3.5 3Q3.5 14.5 12 14.5T20.5 3', 1, 2),
    more('M12 14.75L15.25 18L12 21.5L8.75 18Z'));
  add('earring', 'earring, earrings, jewellery, drop, pearl, accessory',
    [6.5, 17.5].map((x, i) => [S(`M${x} 9.5V6.5A2 2 0 0 1 ${x + 2} 4.5`, 1, 1.75), i ? more(C(x, 14.5, 4)) : piece(C(x, 14.5, 4))]));
  {
    const beads = Array.from({ length: 10 }, (_, i) => { const a = i * Math.PI / 5; return [n(12 + 8.25 * Math.sin(a)), n(12 - 8.25 * Math.cos(a))]; });
    add('bracelet', 'bracelet, bangle, wrist, jewellery, band, beads, accessory', beads.map(([x, y], i) => {
      const line = (sharp, bold) => C(x, y, bold ? 1.2 : 1.65);
      return { line, body: line, solid: C(x, y, 2.35), tone: 1 + i % 2 };
    }), { tones: ['duotone'], body: C(12, 12, 8.25) });
  }
  item('handbag', 'handbag, bag, tote, fashion, shopping, accessory', 'M4 9.5H20L21.5 21H2.5Z', [v([4, 13], [20, 13])],
    S('M8 9V7A4 4 0 0 1 16 7V9', 2, 2));
  item('backpack', 'backpack, rucksack, bag, school, travel, hiking',
    'M5 11C5 6.5 8 4.5 12 4.5S19 6.5 19 11V21H5Z', [v([8, 21], [8, 13.5], [16, 13.5], [16, 21]), v([8, 16.5], [16, 16.5])],
    S('M9.5 4.5V3.75Q9.5 2.5 12 2.5T14.5 3.75V4.5', 2, 1.75));
  item('suitcase', 'suitcase, luggage, travel, trolley, baggage, trip', R(5, 7, 19, 19, 2)(false),
    [v([9, 9.5], [9, 16.5]), v([12, 9.5], [12, 16.5]), v([15, 9.5], [15, 16.5])],
    S('M9 6.5V2.75H15V6.5M8 20V21.5M16 20V21.5', 2, 2));
  item('briefcase', 'briefcase, work, business, office, bag, portfolio', R(2.75, 7.5, 21.25, 20, 2)(false),
    [v([2.75, 12.5], [21.25, 12.5]), blob(R(10, 11, 14, 14.5, .75)())], S('M8 7V5Q8 3.5 9.5 3.5H14.5Q16 3.5 16 5V7', 2, 2));
  item('wallet', 'wallet, money, billfold, cash, payment, leather',
    'M3 7.5Q3 5 5.5 5H18V8H21V20H5.5Q3 20 3 17.5Z', [v([3, 8], [18, 8]), blob(R(14.5, 11.5, 21, 16.5, 1.5)()), spot(17, 14, .9)]);
  item('purse', 'purse, coin purse, money, clasp, pouch, bag',
    'M6 9H18Q21.5 13 21.5 16.5Q21.5 21 12 21T2.5 16.5Q2.5 13 6 9Z', [v([6, 11.5], [18, 11.5])],
    S('M6 8.5Q7 6 12 6T18 8.5', 2, 2), dot(C(10.75, 4, 1.4)), dot(C(13.25, 4, 1.4)));
  item('perfume', 'perfume, fragrance, scent, cologne, bottle, beauty',
    'M7 9.5H13Q16 9.5 16 12.5V18.5Q16 21.5 13 21.5H7Q4 21.5 4 18.5V12.5Q4 9.5 7 9.5Z', [v([4, 14], [16, 14])],
    more('M7.5 3.5H12.5V9.5H7.5Z'), dot(C(17, 4.5, 1.1)), dot(C(20.5, 3, 1.1)), dot(C(20.5, 7, 1.1)));
  item('lipstick', 'lipstick, makeup, cosmetics, beauty, lips, gloss', 'M7.5 14H16.5V21.5H7.5Z', [v([7.5, 17], [16.5, 17])],
    more('M9.25 13.5V6.5L14.75 3.5V13.5Z'));
  item('nail-polish', 'nail polish, varnish, manicure, beauty, cosmetics, bottle',
    'M8.5 11H15.5Q19 12.5 19 16V19Q19 21.5 16.5 21.5H7.5Q5 21.5 5 19V16Q5 12.5 8.5 11Z', [v([5, 15.5], [19, 15.5])],
    more('M9.5 2.5H14.5L15.25 11H8.75Z'));
  add('makeup-brush', 'makeup brush, cosmetics, beauty, blush, powder, bristles',
    piece('M12.5 7.5Q14 3 20.5 3.5Q21 10 16.5 11.5Z'), more('M10.75 9.25L12.5 7.5L16.5 11.5L14.75 13.25Z'),
    S('M11.5 12.5L3.75 20.25', 2, 3));
  {
    /* The sari alone: blouse with two short sleeves, waist seam, flared skirt, pleats, and an unfilled diagonal sash from left hip to right shoulder. */
    const dress = 'M9 3H15L19.75 4.5L18.5 8L15 6.75V9L20 21.5H4L9 9V6.75L5.5 8L4.25 4.5Z';
    const sashA = 'M9 6.75L12.75 3', sashB = 'M7.672 12.321L16.514 3.478';
    const sashBody = 'M9 6.75L12.75 3H15L16.514 3.478L7.672 12.321L9 9Z';
    const pleatsL = (s, b) => (b ? ['M9.75 17L9.25 21.5', 'M14.25 17L14.75 21.5'] : ['M8.75 17L8.25 21.5', 'M12 17V21.5', 'M15.25 17L15.75 21.5']).join('');
    const sashCut = P([[12.901, 2], [18.841, 2], [2, 18.841], [2, 12.901]], 0);
    const sashS = P([[14.599, 2], [17.144, 2], [2, 17.144], [2, 14.599]], 0);
    const waistCut = P([[11, 8.4], [17, 8.4], [17, 9.6], [11, 9.6]], 0);
    const pleatsCut = [band([[8.75, 17], [8.111, 22.75]], 1.2), band([[12, 17], [12, 22.75]], 1.2), band([[15.25, 17], [15.889, 22.75]], 1.2)];
    add('saree', 'saree, sari, indian, dress, drape, traditional, woman',
      { line: dress, tone: 2 },
      { line: (s, b) => b ? '' : sashA + sashB, tone: 2 },
      { line: (s, b) => b ? 'M9 9H15' : 'M10.993 9H15', tone: 2 },
      { line: pleatsL, tone: 2 },
      { body: sashBody, tones: ['duotone'], tone: 1 },
      { style: 'solid', solid: dress, cuts: [{ d: sashCut }, { d: waistCut }, ...pleatsCut.map(d => ({ d }))], tone: 2 },
      { style: 'solid', solid: dress, width: 1.5, tone: 2 },
      { style: 'solid', solid: sashS, body: dress, rim: 1.5, tone: 1 });
  }
  item('kurta', 'kurta, tunic, indian, traditional, men, clothes',
    'M9 2.75H15L19.5 5L21.5 16.5L18.25 17L16.75 10L18 21.25H6L7.25 10L5.75 17L2.5 16.5L4.5 5Z',
    [v([12, 3], [12, 11]), spot(12, 13.25, .7), v([9.25, 3], [12, 4.75], [14.75, 3])]);
  item('turban', 'turban, pagri, headwear, sikh, indian, traditional',
    'M4.5 11C3.5 5 7.5 2 12 2S20.5 5 19.5 11Q12 8 4.5 11Z',
    [curve([5, 8], [9, 7], [14, 2.75]), curve([9, 9.5], [15, 8], [18.75, 5])],
    piece('M6 11.5Q12 9.5 18 11.5V14Q18 21.75 12 21.75T6 14Z'), { fill: C(9.5, 14, 1) + C(14.5, 14, 1), tone: 2, style: 'line' },
    { line: 'M9.5 17.75Q12 19.25 14.5 17.75', tone: 2 }, { style: 'solid', tone: 2, solid: join(C(9.5, 14, 1.1), C(14.5, 14, 1.1), band(qp([9.5, 17.75], [12, 19.5], [14.5, 17.75]), 1)) });
}
