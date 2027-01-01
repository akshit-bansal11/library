/* Fruits, and the shared helpers of the four plant files (function declarations: the sources are one script). */
function nat(name, keys, ...parts) {
  /* Drawings whose stroke reaches past the grid: their paths are scaled down a little about the centre. */
  const tight = ('coconut dragon-fruit durian mango melon pineapple pomegranate strawberry watermelon-slice bouquet hibiscus lavender lily lotus orchid petal poppy rose tulip ' +
    'artichoke asparagus beetroot broccoli carrot celery garlic leek lettuce okra onion radish spinach spring-onion turnip zucchini bush grass').split(' ');
  const k = 'bouquet cherry-blossom pineapple pomegranate beetroot'.split(' ').includes(name) ? .88 : name === 'dragon-fruit' ? .85 : name === 'tree-palm' ? .95 : tight.includes(name) ? .92 : 1;
  const flat = parts.flat(Infinity);
  icon({ name, src: 'own', keys, parts: k < 1 ? flat.map(p => shrunk(p, k)) : flat });
}
function shrunk(part, k) {
  const ARGS = { M: 2, L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, T: 2, A: 7, Z: 0 };
  const path = d => {
    let out = '', i = 0, cmd = '';
    const skip = () => { while (i < d.length && ' ,\n'.includes(d[i])) i++; };
    const number = () => { skip(); const m = /^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?/i.exec(d.slice(i)); i += m[0].length; return +m[0]; };
    const flag = () => { skip(); return d[i++]; };
    while (skip(), i < d.length) {
      if (/[a-z]/i.test(d[i])) cmd = d[i++];
      const up = cmd.toUpperCase(), abs = cmd === up;
      const at = v => n(abs ? 12 + (v - 12) * k : v * k);
      const size = v => n(v * k);
      out += cmd;
      if (up === 'A') out += [size(number()), size(number()), number(), flag(), flag(), at(number()), at(number())].join(' ');
      else out += Array.from({ length: ARGS[up] }, () => at(number())).join(' ') + ' ';
      if (up === 'M') cmd = abs ? 'L' : 'l';
    }
    return out;
  };
  const q = { ...part };
  for (const key of ['line', 'body', 'solid', 'fill']) {
    const g = q[key];
    if (g) q[key] = typeof g === 'function' ? (s, b) => path(g(s, b)) : path(g);
  }
  return q;
}
/* Closed body: soft fill in duo; in solid the outline is grown by half a stroke and `holes` are cut out. */
function body(d, { holes = '', tone = 1, grow = 1.4 } = {}) {
  return [{ line: d, body: d, solid: d + holes, tone }, ...(grow ? [{ solid: d, width: grow, tone }] : [])];
}
/* Open stroke: a bar in solid. */
function stem(d, width = 2.5, tone = 2) { return { line: d, solid: d, width, tone }; }
/* Detail drawn in the line styles only (solid shows it as a hole of the body). */
function ln(d, tone = 2) { return { style: 'line', line: d, tone }; }
/* Seeds and pores, always filled shapes. holes() is the same dots a little bigger, for solid. */
function dots(at, r = .8, tone = 2) { return { style: 'line', fill: at.map(([x, y]) => C(x, y, r)).join(''), tone }; }
function holes(at, r = 1) { return at.map(([x, y]) => C(x, y, r)).join(''); }
/* Ellipse out of curves, so that it can be turned. */
function E(x, y, rx, ry, deg = 0) {
  const k = .5523, a = rx * k, b = ry * k;
  const d = `M${n(x - rx)} ${y}C${n(x - rx)} ${n(y - b)} ${n(x - a)} ${n(y - ry)} ${x} ${n(y - ry)}C${n(x + a)} ${n(y - ry)} ${n(x + rx)} ${n(y - b)} ${n(x + rx)} ${y}C${n(x + rx)} ${n(y + b)} ${n(x + a)} ${n(y + ry)} ${x} ${n(y + ry)}C${n(x - a)} ${n(y + ry)} ${n(x - rx)} ${n(y + b)} ${n(x - rx)} ${y}Z`;
  return deg ? rot(d, deg, x, y) : d;
}
/* Turns a path of absolute M, L, H, V, C, Q, Z about a point. */
function rot(d, deg, cx = 12, cy = 12) {
  const c = Math.cos(deg * Math.PI / 180), s = Math.sin(deg * Math.PI / 180);
  let at = [0, 0];
  return d.replace(/([MLHVCQZ])([^MLHVCQZ]*)/g, (m, cmd, rest) => {
    if (cmd === 'Z') return cmd;
    const v = rest.trim().split(/[ ,]+/).map(Number);
    const pts = cmd === 'H' ? v.map(x => [x, at[1]]) : cmd === 'V' ? v.map(y => [at[0], y]) : v.flatMap((x, i) => i % 2 ? [] : [[x, v[i + 1]]]);
    at = pts[pts.length - 1];
    return (cmd === 'H' || cmd === 'V' ? 'L' : cmd) + pts.map(([x, y]) => n(cx + (x - cx) * c - (y - cy) * s) + ' ' + n(cy + (x - cx) * s + (y - cy) * c)).join(' ');
  });
}
/* Bumpy outline: an outward arc from each point to the next, points clockwise. */
function bumps(pts, k = .62) {
  return `M${pts[0][0]} ${pts[0][1]}` + pts.map((p, i) => {
    const q = pts[(i + 1) % pts.length], r = n(Math.hypot(q[0] - p[0], q[1] - p[1]) * k);
    return `A${r} ${r} 0 0 1 ${q[0]} ${q[1]}`;
  }).join('') + 'Z';
}
/* A point at an angle, clockwise from three o'clock. */
function polar(x, y, r, deg) { return [n(x + r * Math.cos(deg * Math.PI / 180)), n(y + r * Math.sin(deg * Math.PI / 180))]; }
/* Segment of a cut citrus between two angles, `gap` wide between neighbours. */
function wedge(x, y, r, a0, a1, gap = 1.1) {
  const off = Math.asin(gap / 2 / r) * 180 / Math.PI;
  const p = polar(x, y, r, a0 + off), q = polar(x, y, r, a1 - off), t = polar(x, y, gap / 2 / Math.sin((a1 - a0) * Math.PI / 360), (a0 + a1) / 2);
  return `M${t.join(' ')}L${p.join(' ')}A${r} ${r} 0 0 1 ${q.join(' ')}Z`;
}
function ring(count, x, y, r, start = 0) { return Array.from({ length: count }, (_, i) => polar(x, y, r, start + i * 360 / count)); }

{
  {
    const d = 'M6.5 5.5C8.5 4.25 10.5 4.5 12 6C13.5 4.5 15.5 4.25 17.5 5.5C17.5 8 15 8.5 15 12.5C15 16.5 17.5 17 17.5 19.5C15.5 21.75 13.5 21.75 12 21C10.5 21.75 8.5 21.75 6.5 19.5C6.5 17 9 16.5 9 12.5C9 8.5 6.5 8 6.5 5.5Z';
    const seeds = [[12, 11.25], [12, 15]];
    nat('apple-core', 'apple core, eaten, leftover, waste, compost, bitten, fruit, trash',
      body(d, { holes: holes(seeds, 1.1) }), dots(seeds, 1), stem('M12 6Q11.75 3.25 14 2'));
  }
  nat('pear', 'pear, fruit, food, fresh, orchard, healthy, juicy, snack',
    body('M12 6.5C14 6.5 14.75 8 15 10C15.25 12 18.75 13.25 18.75 16.75C18.75 20 15.75 21.75 12 21.75C8.25 21.75 5.25 20 5.25 16.75C5.25 13.25 8.75 12 9 10C9.25 8 10 6.5 12 6.5Z'),
    stem('M12 6.5Q11.75 4 13 2'), body('M12.5 4.5C14 2.25 16.75 2.25 19 3.5C17.25 6 14.25 6.25 12.5 4.5Z', { tone: 2, grow: .8 }));
  nat('peach', 'peach, fruit, fuzzy, stone fruit, summer, sweet, food, nectarine',
    body('M12 9C14 7 20.75 7 20.75 13.5C20.75 18.25 16.5 20.5 12 22C7.5 20.5 3.25 18.25 3.25 13.5C3.25 7 10 7 12 9Z', { holes: 'M11.75 10.5C9 13 9 16.5 12 19.25C7.5 17 7 12.25 11.75 10.5Z' }),
    ln('M12 9C8.5 11.5 8 16.5 12 19.5'), body('M12 6C12.5 3 15.75 1.5 19 2.25C18.25 5.25 15 6.75 12 6Z', { tone: 2, grow: .8 }));
  nat('apricot', 'apricot, fruit, stone fruit, dried fruit, summer, orange fruit, food, kernel',
    body('M12 7.5C17 6 20.25 9.75 20.25 14.25C20.25 18.75 16.75 21.75 12 21.75C7.25 21.75 3.75 18.75 3.75 14.25C3.75 9.75 7 6 12 7.5Z', { holes: 'M12.25 9C15.75 11.5 16 16.5 13 20C14.5 16 14.25 12 12.25 9Z' }),
    ln('M12 7.5C15.25 10.75 15.75 17 12.75 21'), stem('M12 7V4.5'), body('M11.5 5C10 2.25 7 1.75 4.5 2.75C5.75 5.5 9 6.5 11.5 5Z', { tone: 2, grow: .8 }));
  nat('plum', 'plum, fruit, prune, stone fruit, damson, purple, food, orchard',
    body('M12 7C16 7 18.25 10.25 18.25 14.25C18.25 18.75 15.5 21.75 12 21.75C8.5 21.75 5.75 18.75 5.75 14.25C5.75 10.25 8 7 12 7Z', { holes: 'M11.5 8.5C8 11.5 7.75 17 10.75 20C9.75 16 9.75 12 11.5 8.5Z' }),
    ln('M12 7C9 10 8.5 16.5 11 20'), stem('M12 7Q11.75 3.5 15.5 2'));
  nat('cherry', 'cherry, fruit, sweet, berry, red, stem, food, dessert',
    body(C(10, 15.25, 6.5), { holes: 'M6.5 15.5C6.5 13 8 11.5 10.5 11.5C9 12.25 7.75 13.5 7.75 15.5Z' }),
    ln('M7 15Q7.25 12.25 10 11.75'), stem('M10.5 8.75Q11.5 4 17 2.5', 2), body('M13.5 5C16 4 19.5 5 21 8.5C17.5 9.5 14.5 8 13.5 5Z', { tone: 2, grow: .8 }));
  nat('cherries', 'cherries, fruit, pair, sweet, berry, slot, food, dessert',
    body(C(7, 16.75, 4.5), { grow: 1 }), body(C(17, 17.25, 4.5), { grow: 1 }),
    stem('M7 12.25Q8.5 6.5 14 3M17 12.75Q16.75 7 14 3', 1.75), body('M14 3C16 1.25 19.5 2 21.5 5C18.5 6.5 15.25 5.75 14 3Z', { tone: 2, grow: .8 }));
  {
    const seeds = [[8, 12], [12, 13], [16, 12], [9.75, 16.25], [14.25, 16.25], [12, 19]];
    nat('strawberry', 'strawberry, fruit, berry, red, sweet, summer, jam, dessert',
      { line: 'M7 7.5C4.75 8 3.75 9.25 3.75 11.25C3.75 16 8.5 21.75 12 21.75C15.5 21.75 20.25 16 20.25 11.25C20.25 9.25 19.25 8 17 7.5L14 8.25L12 10.25L10 8.25Z', body: 'M7 7.5C4.75 8 3.75 9.25 3.75 11.25C3.75 16 8.5 21.75 12 21.75C15.5 21.75 20.25 16 20.25 11.25C20.25 9.25 19.25 8 17 7.5L14 8.25L12 10.25L10 8.25Z',
        solid: 'M6 9C4.25 9.5 3.25 10 3.25 11.5C3.25 16.5 8.25 22.25 12 22.25C15.75 22.25 20.75 16.5 20.75 11.5C20.75 10 19.75 9.5 18 9L14.5 9.5L12 11.75L9.5 9.5Z' + holes(seeds, .95) },
      dots(seeds, .85), body('M7 7.5L10 6L12 2.25L14 6L17 7.5L14 8.25L12 10.25L10 8.25Z', { tone: 2, grow: .6 }));
  }
  {
    const seeds = [[9, 10.5], [12, 10], [15, 10.5], [10.25, 14], [13.75, 14], [12, 17.5]];
    nat('raspberry', 'raspberry, berry, fruit, red, sweet, bramble, jam, food',
      body(bumps([[8, 7], [12, 6.5], [16, 7], [19, 10.5], [18.5, 14.5], [16, 18.25], [12, 20.5], [8, 18.25], [5.5, 14.5], [5, 10.5]]), { holes: holes(seeds, 1.05), grow: 1 }),
      dots(seeds, 1), stem('M7.5 2.5L9.5 5L12 2.25L14.5 5L16.5 2.5', 2));
  }
  {
    const seeds = [[10, 11], [14, 11], [12, 14.5], [10.5, 18], [14, 17.5]];
    nat('blackberry', 'blackberry, berry, fruit, bramble, dark, mulberry, sweet, food',
      body(bumps([[10, 7.25], [14, 7.25], [16.25, 10.25], [16.5, 14], [15.5, 18], [12, 21], [8.5, 18], [7.5, 14], [7.75, 10.25]], .6), { holes: holes(seeds, 1.5), grow: 1 }),
      dots(seeds, 1.4), stem('M12 6.5V2M12 5.5L7 3.5M12 5.5L17 3.5', 2));
  }
  {
    const star = 'M9.5 9.5L10.4 11.6L12.6 11.4L11 13L11.9 15L9.5 14L7.1 15L8 13L6.4 11.4L8.6 11.6Z';
    nat('blueberry', 'blueberry, berry, fruit, bilberry, antioxidant, sweet, food, blue',
      body(C(9.5, 14.5, 6.75), { holes: star }), { style: 'line', line: star, fill: star, tone: 2 },
      body(C(18, 7, 3.75), { holes: C(18, 6.5, 1.1), tone: 2, grow: .8 }), dots([[18, 6.5]], 1));
  }
  nat('cranberry', 'cranberry, berry, fruit, sauce, juice, red, bog, holiday',
    body(E(8.25, 15.5, 4.75, 5.75, 12)), body(E(17.25, 14.5, 3.75, 4.75, -15), { grow: 1 }),
    stem('M3 3Q11 2.5 14 6.5Q16.5 8 17 10M14 6.5Q9.5 7 8.5 10', 1.5), body('M13 5C13.5 2.25 17 1.5 20 3C18.5 5.5 15 6.25 13 5Z', { tone: 2, grow: .8 }));
  nat('grapes', 'grapes, grape, fruit, bunch, vine, wine, vineyard, food',
    body([[6.5, 9], [12, 9], [17.5, 9], [9.25, 13.75], [14.75, 13.75], [12, 18.75]].map(([x, y]) => C(x, y, 2.5)).join(''), { grow: .4 }),
    stem('M12 6.5V4.5Q12.25 2.5 15 2', 2), body('M11.5 4.5C10 2 7 1.75 5 3C6.5 5.75 9.75 6 11.5 4.5Z', { tone: 2, grow: .6 }));

  {
    const pores = [[7.75, 13.5], [9, 17], [12, 18.5]];
    nat('orange', 'orange, fruit, citrus, juice, vitamin c, food, fresh, peel',
      body(C(12, 13.5, 8.25), { holes: holes(pores, .9) }), dots(pores, .8),
      body('M12 5C13 2.25 16.25 1.5 19 2.5C17.75 5.25 14.75 6 12 5Z', { tone: 2, grow: .8 }), stem('M12 5.5V3'));
  }
  {
    const a = 'M3 7.5H21C21 13 17 17.5 12 17.5C7 17.5 3 13 3 7.5Z';
    const cut = [[0, 60], [60, 120], [120, 180]].map(([a0, a1]) => wedge(12, 8.5, 7, a0, a1, 1.2)).join('');
    nat('orange-slice', 'orange slice, citrus, half, cut, fruit, juice, segment, cocktail',
      body(a, { holes: cut }), ln('M5.5 8C5.5 11.75 8.5 14.75 12 14.75C15.5 14.75 18.5 11.75 18.5 8M12 8V14.5M12 8L8.75 13.5M12 8L15.25 13.5'));
  }
  nat('mandarin', 'mandarin, tangerine, clementine, satsuma, citrus, fruit, orange, snack',
    body('M12 9C14 7 21.5 7.5 21.5 14.25C21.5 19.25 17 21.25 12 21.25C7 21.25 2.5 19.25 2.5 14.25C2.5 7.5 10 7 12 9Z'),
    stem('M12 8.5V5'), body('M11.5 5.5C10 2.5 7 2 4.5 3C5.75 6 9 7 11.5 5.5Z', { tone: 2, grow: .8 }), body('M12.5 5.5C14 2.5 17 2 19.5 3C18.25 6 15 7 12.5 5.5Z', { tone: 2, grow: .8 }));
  {
    const d = rot('M2 12C3.25 11.75 4 11.25 4.5 10C6 7 8.75 5.75 12 5.75C15.25 5.75 18 7 19.5 10C20 11.25 20.75 11.75 22 12C20.75 12.25 20 12.75 19.5 14C18 17 15.25 18.25 12 18.25C8.75 18.25 6 17 4.5 14C4 12.75 3.25 12.25 2 12Z', -35);
    const pores = [[10.5, 15.5], [13.5, 14.5], [15.5, 12]];
    nat('lemon', 'lemon, citrus, sour, fruit, juice, yellow, food, zest',
      body(d, { holes: holes(pores, .9) }), dots(pores, .8), body('M8.5 7C8 4 5.5 2.5 2.5 2.5C2.5 5.5 5 7.5 8.5 7Z', { tone: 2, grow: .6 }));
  }
  {
    const cut = [0, 1, 2, 3, 4, 5].map(i => wedge(12, 12, 7, i * 60, i * 60 + 60, 1.2)).join('');
    nat('lemon-slice', 'lemon slice, citrus, wheel, cut, sour, drink, cocktail, garnish',
      body(C(12, 12, 9.5), { holes: cut }), ln(C(12, 12, 6.5) + ring(6, 12, 12, 6.5).map(p => L([12, 12], p)).join('')));
  }
  {
    const cut = [0, 1, 2, 3, 4, 5].map(i => wedge(8.5, 15.5, 4.75, i * 60, i * 60 + 60, 1.1)).join('');
    nat('lime', 'lime, citrus, green, sour, fruit, mojito, juice, wedge',
      body(C(8.5, 15.5, 6.5), { holes: cut, grow: .8 }), ln((s, b) => b ? '' : ring(6, 8.5, 15.5, 4).map(p => L([8.5, 15.5], p)).join('')),
      { style: 'line', tone: 2, fill: (s, b) => b ? [0, 1, 2, 3, 4, 5].map(i => wedge(8.5, 15.5, 4, i * 60, i * 60 + 60, 1.4)).join('') : '' },
      body('M10 7.5C11.25 4.5 13.5 2.75 16.5 2.75C19 2.75 20 3 21 2.75C21 4 21.5 5.25 21.5 7.75C21.5 11.5 19 15 16.25 15.75C16.25 11.25 13.75 8.25 10 7.5Z', { tone: 2, grow: .6 }));
  }
  {
    const cut = [0, 1, 2, 3, 4, 5].map(i => {
      const a = i * 60, p = polar(0, 0, 1, a + 8), q = polar(0, 0, 1, a + 52), m = polar(0, 0, 1, a + 30);
      return `M${n(12 + m[0] * 1.6)} ${n(9.25 + m[1] * .9)}L${n(12 + p[0] * 7.25)} ${n(9.25 + p[1] * 3.5)}A7.25 3.5 0 0 1 ${n(12 + q[0] * 7.25)} ${n(9.25 + q[1] * 3.5)}Z`;
    }).join('');
    nat('grapefruit', 'grapefruit, citrus, half, breakfast, pink, fruit, diet, juice',
      body('M2.5 9.25C2.5 6.25 6.75 4 12 4C17.25 4 21.5 6.25 21.5 9.25C21.5 16 17.25 20.5 12 20.5C6.75 20.5 2.5 16 2.5 9.25Z', { holes: cut }),
      ln(E(12, 9.25, 9.5, 5.25)), ln((s, b) => b ? 'M8 8L16 10.5M16 8L8 10.5' : ring(6, 0, 0, 1).map(([x, y]) => L([12, 9.25], [n(12 + x * 7), n(9.25 + y * 3.25)])).join('')));
  }
  nat('banana', 'banana, fruit, yellow, potassium, snack, food, tropical, peel',
    body('M16.5 2.5H19.25L19 5.75C21.75 10 21.25 15.75 16.75 19.25C12.75 22.25 7 22 2.75 19.75C2.25 18.5 2.75 18 4 18C9 18 12.25 16.5 14.25 13.75C16 11.25 17 8.75 16.75 6Z', { holes: 'M18.25 8C19 12.5 14 19 6 19.5C12 17.5 16.5 13.5 18.25 8Z', grow: 1 }),
    ln('M18 6C19.5 12.5 13.5 19.5 3.5 19'));
  nat('bananas', 'bananas, bunch, fruit, yellow, grocery, tropical, potassium, food',
    body('M14.5 2.5H18V5C21.75 9 22.25 16 17 19.75C12.5 22.75 6.5 21.25 2.5 18C2 16.5 2.75 15.75 4 16C3 14.5 3.5 13 5.25 13.25C6 12.25 7.25 12.25 8 13.25C12 12 14.5 9 14.5 5Z', { holes: 'M16 8C15.5 12.5 11 16 6 16C10 14.5 14.5 12 16 8ZM18.25 9C20 14.5 14 20.25 6.5 18.5C13 18.5 17.75 14.5 18.25 9Z', grow: 1 }),
    ln('M15.5 6C16 12 11 16.5 4 16M17 6C20 13 14 21.5 4.5 18'), stem('M14.5 2.75H18', 2));
  {
    const at = [[12, 11.5], [9.5, 14], [14.5, 14], [12, 16.5], [9.5, 19], [14.5, 19]];
    const hole = at.map(([x, y]) => P([[x, y - 1.25], [x + 1.25, y], [x, y + 1.25], [x - 1.25, y]], 0)).join('');
    const clip = (k, o) => {
      const pts = [];
      for (let t = -9; t <= 9; t += .05) { const x = t, y = k * (t - o); if (x * x / 37 + y * y / 47 <= 1) pts.push([n(12 + x), n(15.25 + y)]); }
      return pts.length ? L(pts[0], pts[pts.length - 1]) : '';
    };
    nat('pineapple', 'pineapple, fruit, tropical, ananas, juice, summer, sweet, food',
      body(E(12, 15.25, 6.5, 6.75), { holes: hole }), ln((s, b) => (b ? [0] : [-3.5, 1, 5]).map(o => clip(1, o) + clip(-1, -o)).join(''), 1),
      body('M12 8.5L8.5 7L6.5 3L10 4.75L12 1.5L14 4.75L17.5 3L15.5 7Z', { tone: 2, grow: .8 }));
  }
  nat('mango', 'mango, fruit, tropical, sweet, ripe, summer, food, juice',
    body('M14.5 5.5C19 6.5 21.25 10.25 20.25 14.25C18.75 19.75 13.25 22.25 8.5 21C4.25 19.75 2.5 16 3.75 12.75C5 9.5 8 9.75 10 8C11.75 6.25 12.75 5.25 14.5 5.5Z', { holes: 'M17.5 9C19 13 17.5 16.5 14.5 18.25C16.75 15.5 18 12.5 17.5 9Z' }),
    ln('M17.5 9C18.25 12.5 17 15.5 14.5 17.5'), stem('M14.5 5.5L15.5 2.5'), body('M15.5 3.5C17.25 1.5 20 1.5 22 3C20.25 5.25 17.5 5.5 15.5 3.5Z', { tone: 2, grow: .6 }));
  {
    const d = rot('M12 2C14.5 2 15 5 16.5 8C18.25 11 19.5 13 19.5 15.5C19.5 19.5 16 22 12 22C8 22 4.5 19.5 4.5 15.5C4.5 13 5.75 11 7.5 8C9 5 9.5 2 12 2Z', 35);
    const seeds = [[12, 11.5], [10.75, 14], [13.25, 14], [12, 16.5]].map(([x, y]) => { const m = rot(`M${x} ${y}`, 35).slice(1).split(' '); return [+m[0], +m[1]]; });
    nat('papaya', 'papaya, pawpaw, fruit, tropical, cut, seeds, enzyme, food',
      body(d, { holes: rot(E(12, 14, 3.5, 5.25), 35) + holes(seeds, 1) }), ln(rot(E(12, 14, 3.5, 5.25), 35)), dots(seeds, 1));
  }
  {
    const seeds = ring(9, 12, 12, 5.25, -90);
    nat('kiwi', 'kiwi, kiwifruit, fruit, cut, slice, green, vitamin, seeds',
      body(C(12, 12, 9.5), { holes: E(12, 12, 2.75, 2.25) + holes(seeds, .95) }), ln(E(12, 12, 2.75, 2.25)), dots(seeds, .85));
  }
  {
    const shell = 'M2 15C2 13.25 4.9 12 8.5 12S15 13.25 15 15C15 19.25 12.25 22 8.5 22S2 19.25 2 15Z';
    const eyes = [[14.25, 6.75], [17.75, 6.25], [16.25, 9.75]];
    nat('coconut', 'coconut, half, tropical, palm, fruit, shell, milk, beach',
      body(C(16, 8, 5.75), { holes: holes(eyes, 1.1), grow: .8 }), dots(eyes, 1),
      body(shell, { holes: E(8.5, 15, 5, 1.9) + E(8.5, 15, 2.5, .75), grow: .8 }), ln(E(8.5, 15, 4, 1.4)));
  }
  {
    const stripes = 'M12 6C9.5 9 14.5 12 12 15C9.75 17.5 13 19 12 20.5M7 7.5C4.25 10 8 12.5 6 15C5 16.5 6 18 6.75 18.5M17 7.5C19.75 10 16 12.5 18 15C19 16.5 18 18 17.25 18.5';
    const cut = 'M11.25 7.5C8.75 10.5 13.5 13 11.25 15.5C9.75 17 11 18.5 11.25 19C14.5 17.5 11.75 16.5 13.25 15C15.5 12 10.75 10 13 7.25ZM6.75 9C4.75 11 8 13 6.25 15.5C5.5 16.5 6 17.25 6.75 17.5C7.75 16.25 7 15.75 8 14.5C9.5 12.5 6.5 11 8 9.25ZM17.25 9C19.25 11 16 13 17.75 15.5C18.5 16.5 18 17.25 17.25 17.5C16.25 16.25 17 15.75 16 14.5C14.5 12.5 17.5 11 16 9.25Z';
    nat('watermelon', 'watermelon, melon, fruit, summer, whole, juicy, picnic, food',
      body(E(12, 13.25, 10, 7.75), { holes: cut }), ln(stripes), stem('M12 5.5Q12 2.5 15.5 2.5', 2));
  }
  {
    const seeds = [[12, 8.75], [9.5, 12.75], [14.5, 12.75]];
    const drop = ([x, y], k) => `M${x} ${n(y - 1.5 * k)}C${n(x + .5 * k)} ${n(y - .75 * k)} ${n(x + k)} ${y} ${n(x + k)} ${n(y + .5 * k)}C${n(x + k)} ${n(y + 1.75 * k)} ${n(x - k)} ${n(y + 1.75 * k)} ${n(x - k)} ${n(y + .5 * k)}C${n(x - k)} ${y} ${n(x - .5 * k)} ${n(y - .75 * k)} ${x} ${n(y - 1.5 * k)}Z`;
    nat('watermelon-slice', 'watermelon slice, wedge, summer, fruit, picnic, juicy, seeds, snack',
      body('M12 2.5L21.75 17C19.25 20 15.75 21.5 12 21.5C8.25 21.5 4.75 20 2.25 17Z', { holes: seeds.map(p => drop(p, 1.1)).join('') + 'M4 15.5C6.25 17.5 9 18.5 12 18.5C15 18.5 17.75 17.5 20 15.5L19.25 14.25C17 16.25 14.75 17 12 17C9.25 17 7 16.25 4.75 14.25Z' }),
      { style: 'line', fill: seeds.map(p => drop(p, .95)).join(''), tone: 2 }, ln('M4.25 14.25C6.5 16.5 9 17.5 12 17.5C15 17.5 17.5 16.5 19.75 14.25'));
  }
  {
    const seeds = [[7, 11.5], [10.25, 12.75], [13.75, 12.75], [17, 11.5]];
    nat('melon', 'melon, cantaloupe, honeydew, wedge, slice, fruit, breakfast, sweet',
      body('M2 7C3.5 16 7.5 20 12 20C16.5 20 20.5 16 22 7C18.5 9.25 15.5 10.25 12 10.25C8.5 10.25 5.5 9.25 2 7Z', { holes: holes(seeds, .95) + 'M4.5 12.25C6.25 15.25 8.75 17 12 17C15.25 17 17.75 15.25 19.5 12.25C18.5 16 15.5 18.25 12 18.25C8.5 18.25 5.5 16 4.5 12.25Z', grow: .8 }),
      dots(seeds, .95), ln('M4 11C5.75 15 8.5 17 12 17C15.5 17 18.25 15 20 11'));
  }
  {
    const seeds = [[12, 10.25], [9, 12], [15, 12], [12, 13.5], [9, 15.5], [15, 15.5], [12, 17.25]];
    nat('pomegranate', 'pomegranate, fruit, seeds, cut, arils, red, juice, food',
      body(C(12, 13.75, 8.25), { holes: holes(seeds, 1.2) }), dots(seeds, 1.1),
      body('M9 6L8.25 2L10.5 3.5L12 2L13.5 3.5L15.75 2L15 6C13 5.25 11 5.25 9 6Z', { tone: 2, grow: .6 }));
  }
  {
    const seeds = [[12, 12.75], [9.75, 15], [14.25, 15], [12, 16.25], [10.25, 18], [13.75, 18]];
    const flesh = 'M12 10C14.5 12.5 17.25 13.75 17.25 16.25C17.25 18.75 15 20 12 20C9 20 6.75 18.75 6.75 16.25C6.75 13.75 9.5 12.5 12 10Z';
    nat('fig', 'fig, fruit, mediterranean, sweet, cut, seeds, food, autumn',
      body('M12 4C12 7.5 13 8 15.75 10.25C18.75 12.75 20.75 14.5 20.75 16.75C20.75 20.25 16.75 22 12 22C7.25 22 3.25 20.25 3.25 16.75C3.25 14.5 5.25 12.75 8.25 10.25C11 8 12 7.5 12 4Z', { holes: flesh + holes(seeds, .85), grow: 1 }),
      ln(flesh), dots(seeds, .8), stem('M12 4.5Q12.25 2.5 14.5 2'));
  }
  {
    const one = (x, y, deg, tone) => {
      const d = E(x, y, 4.25, 7.25, deg), w = rot(`M${x - 1.5} ${y - 3}Q${x} ${y - 1} ${x - 1} ${y + 1}M${x + 1.5} ${y - .5}Q${x} ${y + 1.5} ${x + 1} ${y + 3.5}`, deg, x, y);
      const h = rot(`M${x - 2} ${y - 3}Q${x + .75} ${y - 1} ${x - .5} ${y + 1.25}Q${x - .5} ${y - 1} ${x - 2} ${y - 3}ZM${x + 2} ${y - .5}Q${x - .75} ${y + 1.5} ${x + .5} ${y + 3.75}Q${x + .5} ${y + 1.5} ${x + 2} ${y - .5}Z`, deg, x, y);
      return [body(d, { holes: h, tone, grow: .8 }), ln((s, b) => b ? '' : w), stem(rot(`M${x} ${y - 7}L${x} ${y - 9}`, deg, x, y), 2.5)];
    };
    nat('date', 'date, dates, dried fruit, palm, ramadan, sweet, iftar, food',
      stem('M12 2V12M12 4.5Q7.5 4.5 7 9M12 4.5Q16.5 4.5 17 9', 1.5, 1),
      one(6, 13.5, 16, 1), one(18, 13.5, -16, 1), one(12, 16.75, 0, 2));
  }
  nat('dragon-fruit', 'dragon fruit, pitaya, pitahaya, tropical, exotic, cactus fruit, pink, food',
    body('M12 2.5C12.75 4.5 13.5 5.75 14.75 6.25L19 3.75C18.5 6.5 17.75 8.25 18 9.75L22 9.5C20.5 11.25 19.25 12.25 19 13.75L21.25 16.5C19.5 16.5 18.25 17 17.5 18C16 20.5 14.25 21.75 12 21.75C9.75 21.75 8 20.5 6.5 18C5.75 17 4.5 16.5 2.75 16.5L5 13.75C4.75 12.25 3.5 11.25 2 9.5L6 9.75C6.25 8.25 5.5 6.5 5 3.75L9.25 6.25C10.5 5.75 11.25 4.5 12 2.5Z', { holes: 'M8 10.5C9.5 11 10.5 12 10.75 13.75C9.25 13 8.25 12 8 10.5ZM16 10.5C14.5 11 13.5 12 13.25 13.75C14.75 13 15.75 12 16 10.5ZM12 14.5C13 15.75 13 17.25 12 19C11 17.25 11 15.75 12 14.5Z', grow: .8 }),
    ln('M7.75 10.25Q10.75 11 11 14M16.25 10.25Q13.25 11 13 14M12 14.5V18.5'));
  {
    const seeds = [[10, 9.5], [14.25, 10], [8.75, 13.25], [12, 12.5], [15.25, 13.75], [10.5, 15.75], [13.5, 16.25]];
    const pulp = bumps(ring(8, 12, 12.75, 6.25, -90), .75);
    nat('passion-fruit', 'passion fruit, maracuja, granadilla, tropical, half, seeds, pulp, fruit',
      body(C(12, 12.75, 9.5), { holes: pulp + seeds.map(([x, y]) => E(x, y, 1.25, 1.5, 30)).join('') }), ln(C(12, 12.75, 6.75)),
      { style: 'line', fill: seeds.map(([x, y]) => E(x, y, .95, 1.25, 30)).join(''), tone: 2 });
  }
  {
    const seeds = ring(7, 12, 15, 3.5, -90);
    nat('guava', 'guava, fruit, tropical, cut, seeds, pink, vitamin c, food',
      body('M12 5C15 5 16 7.5 17.25 9.5C18.75 11.75 19.75 13 19.75 15.25C19.75 19.25 16.25 21.75 12 21.75C7.75 21.75 4.25 19.25 4.25 15.25C4.25 13 5.25 11.75 6.75 9.5C8 7.5 9 5 12 5Z', { holes: holes(seeds, .9) + C(12, 15, 1.25) }),
      dots(seeds, .8), ln(C(12, 15, 1.25)), stem('M12 5V2.5'), body('M12.5 3.75C14.25 1.75 17 1.75 19.5 3C17.75 5.5 14.75 5.75 12.5 3.75Z', { tone: 2, grow: .6 }));
  }
  {
    const marks = [[6.75, 12.75], [4.75, 15.5], [8.75, 15.25], [6.75, 17.25]];
    const cup = 'M12.5 16.25L14.25 17.75L15.75 16.25L17 17.75L18.5 16.25L20 17.75L21.75 16.25C21.75 19.5 19.75 22 17.25 22C14.5 22 12.5 19.5 12.5 16.25Z';
    const flesh = 'M13.5 15C13.5 12.25 15 10.25 17.25 10.25C19.25 10.25 20.75 12.25 20.75 15L18.75 14.5L17 16L15.75 14.5L14.25 16Z';
    nat('lychee', 'lychee, litchi, fruit, tropical, asian, sweet, bumpy, food',
      body(bumps(pts, .7), { holes: holes(marks, .95), grow: 1 }), { style: 'line', fill: (s, b) => holes(b ? [marks[0], marks[3], marks[4]] : marks, .85), tone: 2 },
      stem('M12 6Q11.75 3.5 13.5 2', 2), body('M12 5C10.5 2.25 7.5 2 5 3C6.5 5.75 9.5 6.5 12 5Z', { tone: 2, grow: .6 }));
  }
  {
    const pts = ring(10, 12, 12.75, 1, -90).map(([x, y], i) => { const r = i % 2 ? 4.75 : 10.25; return [n(12 + (x - 12) * r), n(12.75 + (y - 12.75) * r), i % 2 ? 1 : 2.5]; });
    const inner = ring(5, 12, 12.75, 5.5, -90), seeds = ring(5, 12, 12.75, 2.75, -54);
    nat('star-fruit', 'star fruit, carambola, tropical, slice, exotic, fruit, cut, yellow',
      body(P(pts, 1), { holes: holes(seeds, .9) }), dots(seeds, .8), ln((s, b) => b ? '' : inner.map(p => L([12, 12.75], p)).join('')));
  }
  nat('persimmon', 'persimmon, kaki, sharon fruit, fruit, autumn, orange, sweet, food',
    body('M12 9C15.5 7 21.5 8.5 21.5 14C21.5 19.25 17.25 21.25 12 21.25C6.75 21.25 2.5 19.25 2.5 14C2.5 8.5 8.5 7 12 9Z', { holes: 'M12 12.75C8.75 13.25 6.5 11.25 5.75 10H18.25C17.5 11.25 15.25 13.25 12 12.75Z' }),
    body('M12 11C9.5 11.75 7 10.5 5.5 8C7.25 7 8.75 6.75 10 7C9.5 5 10.25 3.75 12 2.5C13.75 3.75 14.5 5 14 7C15.25 6.75 16.75 7 18.5 8C17 10.5 14.5 11.75 12 11Z', { tone: 2, grow: .6 }));
  {
    const d = 'M12 2.5C15 2.5 15.5 5.75 16.75 8.5C18.25 11.5 19.75 13 19.75 15.5C19.75 19.5 16.25 22 12 22C7.75 22 4.25 19.5 4.25 15.5C4.25 13 5.75 11.5 7.25 8.5C8.5 5.75 9 2.5 12 2.5Z';
    nat('avocado', 'avocado, guacamole, half, stone, pit, fruit, healthy, food',
      body(d, { holes: C(12, 15.25, 4.5), grow: 1 }), { solid: C(12, 15.25, 3.25), tone: 2 },
      { line: C(12, 15.25, 3.5), body: C(12, 15.25, 3.5), tone: 2 }, { style: 'line', fill: C(12, 15.25, 3.5), tone: 2, tones: ['duotone'] });
  }
  nat('olive', 'olive, olives, oil, mediterranean, branch, fruit, martini, food',
    body(E(8, 16, 4.25, 5.75, 20), { holes: C(9, 12.75, 1.25) }), dots([[9, 12.75]], 1.1), body(E(17.25, 14.25, 3.75, 5.25, -20), { grow: 1 }),
    stem('M2.5 3Q10 3 12.5 7M12.5 7L9.5 10.75M12.5 7Q15 7.5 15.75 9.5', 1.5), body('M11 5C13.5 1.75 18 1.5 21.5 3C19 6 14.5 7 11 5Z', { tone: 2, grow: .6 }));
  {
    const pts = ring(24, 0, 0, 1, -90).map(([x, y], i) => { const k = i % 2 ? .91 : 1; return [n(12 + x * 8.25 * k), n(13 + y * 9.5 * k)]; });
    const cut = E(13.25, 14, 3.75, 5.5), pods = [11.25, 14, 16.75];
    const marks = [[7.25, 10.5], [7.25, 14], [7.75, 17.5], [10, 6.75], [14, 6.75]];
    nat('jackfruit', 'jackfruit, kathal, fruit, tropical, large, bumpy, vegan, food',
      body(bumps([[10, 5.5], [14, 5.5], [17, 7.5], [18.5, 11], [18.5, 15], [17, 18.5], [14, 21], [10, 21], [7, 18.5], [5.5, 15], [5.5, 11], [7, 7.5]], .65), { holes: holes(marks, 1), grow: 1 }),
      { style: 'line', fill: (s, b) => holes(b ? [marks[3], marks[0], marks[1]] : marks, .9), tone: 2 }, stem('M12 5V2', 3));
  }
  {
    const pts = ring(14, 0, 0, 1, -90).flatMap(([x, y], i) => {
      const m = polar(0, 0, 1, -90 + (i + .5) * 360 / 14);
      return [[n(12 + x * 9.25), n(13.25 + y * 8.75)], [n(12 + m[0] * 7), n(13.25 + m[1] * 6.5)]];
    });
    const seams = 'M12 6.75C9.5 10 9.5 16.5 12 19.75M12 6.75C14.5 10 14.5 16.5 12 19.75';
    nat('durian', 'durian, fruit, spiky, thorny, smelly, tropical, asian, king of fruits',
      body(P(pts), { holes: 'M11.25 8C8 11 8 15.5 11.25 18.5C10 15 10 11.5 11.25 8ZM12.75 8C16 11 16 15.5 12.75 18.5C14 15 14 11.5 12.75 8Z', grow: .6 }),
      ln(seams), stem('M12 4.5V2', 3));
  }
}
