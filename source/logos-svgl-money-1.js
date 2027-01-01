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

  /* skipped: bnb = binance; the same mark and circle as the existing icon. */

  { /* bitcoin: a circular coin and the slanted B with two counters and four stem ends */
    const ring = (s, b) => C(12, 12, b ? 8.75 : 9.25);
    const B = k => {
      const X = x => n(12 + (x - 12) * (1 - k / 6)), Y = y => n(12 + (y - 12) * (1 - k / 6));
      return `M${X(16.6)} ${Y(10.6)}C${X(16.9)} ${Y(9.2)} ${X(15.8)} ${Y(8.4)} ${X(14.4)} ${Y(8)}` +
        `L${X(14.9)} ${Y(6.1)} ${X(13.8)} ${Y(5.8)} ${X(13.3)} ${Y(7.7)}` +
        `L${X(12.4)} ${Y(7.5)} ${X(12.9)} ${Y(5.6)} ${X(11.8)} ${Y(5.3)} ${X(11.3)} ${Y(7.3)}` +
        `L${X(8.9)} ${Y(6.7)} ${X(8.6)} ${Y(7.9)}C${X(9.5)} ${Y(8.1)} ${X(10)} ${Y(8.4)} ${X(10)} ${Y(8.8)}` +
        `L${X(9.5)} ${Y(10.9)} ${X(8.7)} ${Y(14)}C${X(8.6)} ${Y(14.3)} ${X(8.5)} ${Y(14.3)} ${X(8.2)} ${Y(14.2)}` +
        `L${X(7.3)} ${Y(14)} ${X(6.8)} ${Y(15.3)} ${X(8.3)} ${Y(15.7)} ${X(9.1)} ${Y(15.9)}` +
        `L${X(8.6)} ${Y(17.8)} ${X(9.8)} ${Y(18.1)} ${X(10.2)} ${Y(16.2)}` +
        `L${X(11.2)} ${Y(16.5)} ${X(10.7)} ${Y(18.4)} ${X(11.8)} ${Y(18.6)} ${X(12.3)} ${Y(16.7)}` +
        `C${X(14.3)} ${Y(17.1)} ${X(15.8)} ${Y(16.9)} ${X(16.4)} ${Y(15.2)}` +
        `C${X(16.9)} ${Y(13.7)} ${X(16.4)} ${Y(12.9)} ${X(15.3)} ${Y(12.4)}` +
        `C${X(16.1)} ${Y(12.2)} ${X(16.6)} ${Y(11.7)} ${X(16.6)} ${Y(10.6)}Z` +
        `M${X(14.2)} ${Y(14.4)}C${X(13.8)} ${Y(15.8)} ${X(11.4)} ${Y(15)} ${X(10.6)} ${Y(14.8)}` +
        `L${X(11.3)} ${Y(12.3)}C${X(12)} ${Y(12.5)} ${X(14.5)} ${Y(12.9)} ${X(14.2)} ${Y(14.4)}Z` +
        `M${X(14.5)} ${Y(10.7)}C${X(14.2)} ${Y(12)} ${X(12.2)} ${Y(11.3)} ${X(11.5)} ${Y(11.1)}` +
        `L${X(12.1)} ${Y(8.8)}C${X(12.8)} ${Y(9)} ${X(14.8)} ${Y(9.3)} ${X(14.5)} ${Y(10.7)}Z`;
    };
    icon({
      name: 'bitcoin', src: 'own', keys: 'bitcoin, btc, cryptocurrency, crypto, coin, currency, payment, letter b, finance, logo',
      parts: [
        { tone: 1, line: ring, body: ring, solid: C(12, 12, 10) + B(0) },
        { style: 'line', tone: 2, line: (s, b) => b ? '' : B(.75), fill: (s, b) => b ? B(0) : '' },
        { style: 'solid', tone: 2, tones: ['duotone'], solid: B(0) }
      ]
    });
  }

  { /* chainlink: a circular tile and a sharp hexagonal ring */
    const ring = (s, b) => C(12, 12, b ? 8.75 : 9.25);
    const outer = [[12, 4.5], [18.5, 8.25], [18.5, 15.75], [12, 19.5], [5.5, 15.75], [5.5, 8.25]];
    const inner = [[12, 7.68], [15.74, 9.84], [15.74, 14.16], [12, 16.32], [8.26, 14.16], [8.26, 9.84]];
    const hex = poly(outer) + poly(inner);
    const middle = poly([[12, 6.09], [17.12, 9.05], [17.12, 14.95], [12, 17.91], [6.88, 14.95], [6.88, 9.05]]);
    icon({
      name: 'chainlink', src: 'own', keys: 'chainlink, link, cryptocurrency, crypto, oracle, blockchain, hexagon, coin, payment, logo',
      parts: [
        { tone: 1, line: ring, body: ring, solid: C(12, 12, 10) + hex },
        { style: 'line', tone: 2, line: middle },
        { style: 'solid', tone: 2, tones: ['duotone'], solid: hex }
      ]
    });
  }

  { /* coinbase: a rounded coin tile and the open C with flat ends */
    const tile = (s, b) => box(b ? 3.25 : 2.75, b ? 3.25 : 2.75, b ? 20.75 : 21.25, b ? 20.75 : 21.25, b ? 3.37 : 3.87);
    const Cmark = k => {
      const X = n(19.08 - k), x = n(15.53 + k), y = n(11.29 - k), Y = n(12.71 + k);
      const R = n(7.12 - k), r = n(3.6 + k);
      return `M${X} ${y}A${R} ${R} 0 1 0 ${X} ${Y}L${x} ${Y}A${r} ${r} 0 1 1 ${x} ${y}Z`;
    };
    const mark = Cmark(0);
    icon({
      name: 'coinbase', src: 'own', keys: 'coinbase, cryptocurrency, crypto, exchange, coin, currency, letter c, wallet, payment, logo',
      parts: [
        { tone: 1, line: tile, body: tile, solid: box(2, 2, 22, 22, 4.62) + mark },
        { style: 'line', tone: 2, line: (s, b) => b ? '' : Cmark(.75), fill: (s, b) => b ? mark : '' },
        { style: 'solid', tone: 2, tones: ['duotone'], solid: mark }
      ]
    });
  }

  { /* dingocoin: a coin rim around the upright-eared Dingo head */
    const rim = (s, b) => C(12, 12, b ? 9 : 9.35);
    const ring = C(12, 12, 10) + hole(12, 12, 8.7);
    const head = 'M5.55 9.35L4.77 3.26Q4.67 2.54 5.28 2.93L9.15 5.52Q12 4.63 14.78 5.6L18.64 2.82Q19.13 2.46 19.04 3.18L18.18 9.28Q19.1 10.7 18.59 12.62C18.13 14.54 16.61 16.37 14.64 17.34L12.36 20.18Q12.02 20.61 11.61 20.22L9.52 18.45C7.12 17.45 5.56 15.29 5.22 12.67Z';
    const muzzle = 'M9.11 12.12C9.65 11.56 10.48 11.25 11.36 11.32L12.16 11.42L13.09 11.19C14.16 11.02 15.15 11.46 15.67 12.19L15.17 14.42C14.48 15.51 13.36 16.2 12.2 16.25C10.86 16.14 9.8 15.33 9.28 14.18Z';
    const eyes = C(8.84, 9.3, .48) + C(15.05, 9.3, .48);
    const nose = C(12.27, 12.18, .62);
    const chest = 'M8.7 16.96Q10.4 17.9 12.07 17.92Q13.74 17.82 15.42 16.91L14.18 19.14L12.23 20.38L10.14 19.05Z';
    icon({
      name: 'dingocoin', src: 'own', keys: 'dingocoin, dingo, dog, coin, cryptocurrency, crypto, currency, finance, logo',
      parts: [
        { tone: 1, line: rim, body: rim, solid: ring },
        { tone: 1, line: head, body: head, solid: head },
        { tone: 2, line: muzzle, fill: muzzle, solid: muzzle },
        { tone: 2, line: (s, b) => b ? '' : eyes, fill: (s, b) => b ? eyes : '', solid: eyes },
        { tone: 1, line: (s, b) => b ? '' : nose, fill: (s, b) => b ? nose : '', solid: nose },
        { tone: 2, line: chest, fill: chest, solid: chest }
      ]
    });
  }

  { /* dodo-payments: the side-facing dodo silhouette and its eye */
    const bird = 'M19.72 11.53C18.69 9.16 15.92 9.25 14.15 9.45C13.75 9.49 13.55 9.36 13.37 9.04C12.14 7.12 9.95 6.15 7.91 6.67C7.11 6.47 6.01 6.55 5.13 7.04L6.07 7.37C5.57 7.56 5.22 7.87 5 8.2L5.82 8.42C4.35 10.56 5.7 13.61 7.12 15.74L8.94 18.72L13.58 18.72C12.8 17.38 12.02 15.65 12.29 14.57C12.38 14.23 12.62 14.08 13.02 14.08C14.39 14.04 16.54 13.75 17.99 14.62C18.47 14.9 18.8 15.3 19.02 15.83C19.14 16.11 19.34 16.05 19.45 15.78C19.91 14.61 20.19 12.8 19.72 11.53Z';
    const eye = C(10.39, 10.13, .72);
    icon({
      name: 'dodo-payments', src: 'own', keys: 'dodo payments, dodo, bird, payment, checkout, commerce, finance, logo',
      parts: [
        { tone: 1, line: bird, body: bird, solid: bird },
        { tone: 2, line: (s, b) => b ? '' : eye, fill: (s, b) => b ? eye : '', solid: eye }
      ]
    });
  }

  { /* dogecoin: the letter D and its short crossbar on a coin */
    const coin = (s, b) => C(12, 12, b ? 9 : 9.35);
    const D = 'M8.62 5.19H13.1C17.07 5.19 19.12 7.61 19.12 12C19.12 16.39 17.07 18.81 13.1 18.81H8.62V13.11H6.12V10.89H8.62ZM10.84 8.12V15.88H12.88C15.44 15.88 16.47 14.82 16.47 12C16.47 9.18 15.44 8.12 12.88 8.12Z';
    icon({
      name: 'dogecoin', src: 'own', keys: 'dogecoin, doge, letter d, coin, cryptocurrency, crypto, currency, finance, logo',
      parts: [
        { tone: 1, line: coin, body: coin, solid: C(12, 12, 10) },
        { tone: 2, line: (s, b) => b ? 'M8.62 5.19H13.1C17.07 5.19 19.12 7.61 19.12 12C19.12 16.39 17.07 18.81 13.1 18.81H8.62V13.11H6.12V10.89H8.62Z' : D, fill: (s, b) => b ? D : '', solid: D }
      ]
    });
  }

  { /* ethereum: the split upper and lower facets of the ether diamond on a coin */
    const coin = (s, b) => C(12, 12, b ? 9 : 9.35);
    const facets = [
      [[12.33, 4], [7.33, 12.15], [12.33, 9.91]],
      [[12.33, 4], [12.33, 9.91], [17.33, 12.15]],
      [[7.33, 12.15], [12.33, 9.91], [12.33, 15.05]],
      [[12.33, 9.91], [17.33, 12.15], [12.33, 15.05]],
      [[7.33, 13.08], [12.33, 15.98], [12.33, 20]],
      [[12.33, 15.98], [17.33, 13.08], [12.33, 20]]
    ];
    const facet = pts => poly(pts);
    icon({
      name: 'ethereum', src: 'own', keys: 'ethereum, ether, eth, diamond, blockchain, cryptocurrency, crypto, coin, logo',
      parts: [
        { tone: 1, line: coin, body: coin, solid: C(12, 12, 10) },
        ...facets.map((pts, i) => ({ tone: i % 2 ? 2 : 1, line: facet(pts), body: facet(pts), solid: facet(pts) }))
      ]
    });
  }
}
