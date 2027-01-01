/* Money and shop logos from svgl.app, redrawn in this set's own geometry. Still icons. */
{
  const n = v => +v.toFixed(3);
  const poly = (pts, r = 0) => P(pts, r);
  const hole = (x, y, r) => `M${n(x - r)} ${y}a${r} ${r} 0 1 1 ${n(2 * r)} 0a${r} ${r} 0 1 1 ${n(-2 * r)} 0Z`;

  { /* abacatepay: a tilted avocado with a pointed leaf at the stem and a round pit */
    const avo = k => {
      const R1 = n(8.06 - k), R2 = n(5.13 - k), rad = Math.PI / 180;
      const at = (cx, cy, r, a) => `${n(cx + r * Math.cos(a * rad))} ${n(cy + r * Math.sin(a * rad))}`;
      const s45 = at(15.98, 7.13, R2, 45), s135 = at(15.98, 7.13, R2, -135);
      const b94 = at(10.18, 12.95, R1, -94.3), b4 = at(10.18, 12.95, R1, 4);
      return `M${s45}A${R2} ${R2} 0 0 0 ${s135}` +
        `C${n(11.52 - .3 * k)} ${n(4.35 + .7 * k)} ${n(10.57 - .3 * k)} ${n(4.79 + .7 * k)} ${b94}` +
        `A${R1} ${R1} 0 1 0 ${b4}` +
        `C${n(18.33 - .5 * k)} ${n(12.55 - .5 * k)} ${n(18.77 - .5 * k)} ${n(11.61 - .5 * k)} ${s45}Z`;
    };
    const pit = r => C(10.5, 12.66, r);
    const leaf = 'M19.17 3.4L20.56 4.73C21.41 5.54 21.88 6.65 21.88 7.79C21.88 8.94 21.41 10.05 20.56 10.86L19.94 11.45L19.62 10.76A5.13 5.13 0 0 0 19.62 3.5Z';
    const leafLine = 'M19.5 4.1L20.6 5.2C21.3 5.9 21.3 6.8 21.3 7.8C21.3 8.8 21.1 9.8 20.4 10.4L19.9 10.9';
    icon({
      name: 'abacatepay', src: 'own', keys: 'avocado, fruit, payment, checkout, green, pit, leaf, finance, logo',
      parts: [
        { tone: 1, line: (s, b) => avo(b ? 1.25 : .75), body: (s, b) => avo(b ? 1.25 : .75), solid: avo(0) + pit(3.24) },
        { tone: 2, line: (s, b) => b ? '' : leafLine, fill: (s, b) => b ? leaf : '', solid: leaf },
        { style: 'line', tone: 2, line: (s, b) => C(10.5, 12.66, b ? 2 : 2.5) },
        { style: 'solid', tone: 2, tones: ['duotone'], solid: pit(3.24) }
      ]
    });
  }

  { /* algorand: a fine circle with the angular zigzag A */
    const ring = (s, b) => C(12, 12, b ? 8.75 : 9.25);
    const band = C(12, 12, 10) + hole(12, 12, 9.55);
    const pts = [[6.33, 17.33], [12.56, 6.67], [14.17, 6.67], [14.83, 9.31], [16.53, 9.31], [15.4, 11.29], [17, 17.33], [15.3, 17.33], [14.26, 13.27], [11.9, 17.33], [10.01, 17.33], [13.7, 11.1], [13.04, 8.93], [8.22, 17.33]];
    const shrink = k => pts.map(([x, y]) => [n(12 + (x - 12) * k), n(12 + (y - 12) * k)]);
    const A = poly(pts), Aline = poly(shrink(.87));
    icon({
      name: 'algorand', src: 'own', keys: 'algorand, blockchain, cryptocurrency, crypto, coin, letter a, zigzag, payment, logo',
      parts: [
        { tone: 1, line: ring, body: ring, solid: band },
        { tone: 2, line: (s, b) => b ? '' : Aline, fill: (s, b) => b ? A : '', solid: A }
      ]
    });
  }

  { /* app-store: the stylized A of three rounded strokes, split left and right */
    const left = L([12.38, 7.61], [8.945, 13.56]) + L([6.48, 14.47], [12, 14.47]);
    const foot = L([7.17, 16.62], [6.9, 17.5]);
    const right = L([13.55, 9.45], [17.09, 17.38]) + L([12, 14.47], [12.94, 14.47]);
    icon({
      name: 'app-store', src: 'own', keys: 'app store, apple, apps, letter a, download, marketplace, iphone, logo',
      parts: [
        { tone: 1, line: left, solid: left, width: 1.85 },
        { tone: 1, line: foot, solid: foot, width: 1.4 },
        { tone: 2, line: right, solid: right, width: 1.85 }
      ]
    });
  }

  { /* binance: five diamonds and chevrons of the mark inside a fine circle */
    const ring = (s, b) => C(12, 12, b ? 8.75 : 9.25);
    const top = 'M12 5.33L16.1 9.43L14.59 10.94L12 8.35L9.41 10.94L7.91 9.43Z';
    const bottom = 'M14.59 13.06L16.1 14.57L12 18.66L7.91 14.57L9.41 13.06L12 15.65Z';
    const diamond = (x, y, r) => `M${x} ${n(y - r)}L${n(x + r)} ${y}L${x} ${n(y + r)}L${n(x - r)} ${y}Z`;
    const mid = diamond(12, 12, 1.53), left = diamond(6.84, 12, 1.51), right = diamond(17.16, 12, 1.51);
    const mark = top + bottom + mid + left + right;
    const topLine = L([7.91, 9.43], [12, 5.33], [16.1, 9.43]);
    const bottomLine = L([7.91, 14.57], [12, 18.66], [16.1, 14.57]);
    const dots = [[6.84, 1.51], [12, 1.53], [17.16, 1.51]];
    icon({
      name: 'binance', src: 'own', keys: 'binance, bnb, cryptocurrency, crypto, exchange, diamond, coin, payment, logo',
      parts: [
        { tone: 1, line: ring, body: ring, solid: C(12, 12, 10) + mark },
        { style: 'line', tone: 2, line: topLine },
        { style: 'line', tone: 2, line: bottomLine },
        ...dots.map(([x, r]) => ({ style: 'line', tone: 2, line: (s, b) => b ? '' : diamond(x, 12, n(r - .75)), fill: (s, b) => b ? diamond(x, 12, n(r - .5)) : '' })),
        { style: 'solid', tone: 2, tones: ['duotone'], solid: mark }
      ]
    });
  }
}
