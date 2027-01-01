/* Logos built from the measured originals (the last redraws). */
{
  /* Filled marks in two tones: one shape in normal, a soft and a strong part of it in duo. */
  const two = (all, soft, strong) => [
    { style: 'line', tones: ['normal'], fill: all },
    { style: 'line', tones: ['duotone'], body: soft, fill: strong, tone: 2 },
    { style: 'solid', tones: ['normal'], solid: all },
    { style: 'solid', tones: ['duotone'], solid: soft },
    { style: 'solid', tones: ['duotone'], solid: strong, tone: 2 }
  ];
  const add = (name, keys, parts, boldWidth) => icon({ name, src: 'own', keys, parts: boldWidth ? parts.map(p => p.line ? { boldWidth, ...p } : p) : parts });

  { /* polars: the bear in thin bars */
    const cols = [[2, [14.51, 16.45]], [3.02, [12.25, 14.67], [14.95, 16.99]], [4.04, [9.98, 13.6], [13.92, 15.2], [16.06, 16.99]],
      [5.05, [8.36, 10.99], [11.29, 14.77]], [6.07, [7.87, 9.7], [9.98, 12.51], [12.85, 15.15]], [7.09, [7.46, 10.8], [11.13, 12.16], [12.39, 15.83]],
      [8.11, [7.06, 7.99], [8.27, 13.22], [13.55, 15.13], [15.46, 16.59]], [9.12, [7.01, 9.85], [10.18, 14.07], [15.21, 16.99]],
      [10.14, [7.06, 11.66], [11.99, 14.07], [15.96, 16.99]], [11.16, [7.26, 8.79], [9.12, 14.07]], [12.18, [7.36, 10.35], [10.68, 13.22], [13.55, 14.88]],
      [13.19, [7.51, 11.96], [12.29, 15.88]], [14.2, [7.36, 9.44], [9.78, 15.23], [15.56, 16.84]], [15.22, [7.31, 10.65], [10.98, 12.26], [15.26, 16.99]],
      [16.25, [7.56, 11.71], [16.06, 16.99]], [17.25, [7.87, 9.14], [9.48, 11.61]], [18.28, [8.12, 9.04], [9.32, 10.2], [10.48, 11.71]],
      [19.3, [8.42, 11.86]], [20.31, [9.32, 11.76]], [21.31, [10.48, 11.41]]];
    const bars = (list, w) => s => list.map(([x, ...ys]) => ys.map(([y, Y]) => box(x + .34 - w / 2, y, x + .34 + w / 2, Y, s ? 0 : w / 3)).join('')).join('');
    const line = list => (s, b) => bars(list, b ? .8 : .55)(s);
    add('polars', 'data, dataframe, analytics, chart, bars, database, rust, logo', [
      { style: 'line', tones: ['normal'], fill: line(cols) },
      { style: 'line', tones: ['duotone'], body: line(cols.slice(0, 10)), fill: line(cols.slice(10)), tone: 2 },
      { style: 'solid', tones: ['normal'], solid: bars(cols, .68) },
      { style: 'solid', tones: ['duotone'], solid: bars(cols.slice(0, 10), .68) },
      { style: 'solid', tones: ['duotone'], solid: bars(cols.slice(10), .68), tone: 2 }
    ]);
  }

  { /* webflow: the three strokes of the W */
    const whole = 'M22 5.76L15.62 18.24H9.62L12.29 13.07H12.17C9.97 15.93 6.68 17.81 2 18.24V13.14C2 13.14 5 12.96 6.76 11.11H2V5.76H7.35V10.16H7.47L9.65 5.76H13.7V10.13H13.82L16.08 5.76Z';
    const left = 'M2 5.76H7.35V10.16H7.47L9.65 5.76H13.7V10.13H13.82L12.29 13.07H12.17C9.97 15.93 6.68 17.81 2 18.24V13.14C2 13.14 5 12.96 6.76 11.11H2Z';
    const right = 'M16.08 5.76H22L15.62 18.24H9.62Z';
    const a = 'M2.75 6.51H6.6V10.9H7.95L10.1 6.51H12.95V8.6L10.9 12.6C9 15 6.3 16.8 2.75 17.4V13.85C5 13.6 7 12.6 8.3 11.2L7.3 10.36H2.75Z';
    const c = 'M16.55 6.51H20.8L15.17 17.49H10.87Z';
    add('webflow', 'webflow, web, design, website, visual, builder, letter', [
      { style: 'line', line: a, body: a },
      { style: 'line', line: c, body: c, tone: 2 },
      { style: 'solid', tones: ['normal'], solid: whole },
      { style: 'solid', tones: ['duotone'], solid: left },
      { style: 'solid', tones: ['duotone'], solid: right, tone: 2 }
    ], 2);
  }

  { /* three.js: the triangle of sixteen cells */
    const A = [2.1, 2.1], B = [7.1, 21.9], C3 = [21.9, 7.7];
    const mid = [(A[0] + B[0] + C3[0]) / 3, (A[1] + B[1] + C3[1]) / 3];
    const at = (i, j) => [A[0] + (B[0] - A[0]) * i / 4 + (C3[0] - A[0]) * j / 4, A[1] + (B[1] - A[1]) * i / 4 + (C3[1] - A[1]) * j / 4];
    const cells = [];
    for (let i = 0; i < 4; i++) for (let j = 0; i + j < 4; j++) {
      cells.push([at(i, j), at(i + 1, j), at(i, j + 1)]);
      if (i + j < 3) cells.push([at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)]);
    }
    const scale = (pts, c, k) => pts.map(p => [c[0] + (p[0] - c[0]) * k, c[1] + (p[1] - c[1]) * k]);
    const centre = t => [(t[0][0] + t[1][0] + t[2][0]) / 3, (t[0][1] + t[1][1] + t[2][1]) / 3];
    /* The frame is scaled about the middle so that the grid keeps its width at the rim. */
    const holes = k => cells.map(c => { const s = scale(c, mid, .94); return P(scale(s, centre(s), k)); }).join('');
    const outer = P([A, B, C3], .2);
    const mesh = (s, b) => outer + holes(b ? .56 : .7);
    add('three-js', 'three js, triangle, mesh, geometry, wireframe, framework, code, logo', [
      { style: 'line', fill: mesh, body: outer },
      { style: 'solid', tones: ['normal'], solid: outer + holes(.64) },
      { style: 'solid', tones: ['duotone'], solid: holes(.64) },
      { style: 'solid', tones: ['duotone'], solid: outer + holes(.64), tone: 2 }
    ]);
  }

  { /* web components: the dark left chevron and the two right folds */
    const left = 'M2.64 12L6.96 4.48H11.76L7.28 12L11.76 19.52H6.96Z';
    const top = 'M10.6 8L12.75 4.48H16.88L21.04 11.68H15.92L13.8 8Z';
    const low = 'M10.6 16L12.75 19.52H16.88L21.04 12.32H15.92L13.8 16Z';
    const a = 'M3.5 12L7.4 5.23H10.44L6.41 12L10.44 18.77H7.4Z';
    const up = 'M11.5 7.4L12.9 5.23H16.45L19.75 10.93H16.35L14.3 7.4Z';
    const down = 'M11.5 16.6L12.9 18.77H16.45L19.75 13.07H16.35L14.3 16.6Z';
    add('web-components', 'web components, hexagon, browser, standard, web, framework, logo, technology', [
      { style: 'line', line: a, body: a },
      { style: 'line', line: up + down, body: up + down, tone: 2 },
      { style: 'solid', solid: left },
      { style: 'solid', solid: top + low, tone: 2 }
    ], 1.8);
  }

  { /* jcode: the halftone disc with its hole high and right */
    const dots = '7,3,43 9,3,66 11,3,72 13,3,65 15,3,52 5,5,39 7,5,95 9,5,62 11,5,47 13,5,39 15,5,47 17,5,60 19,5,27 5,7,69 7,7,80 9,7,41 17,7,41 19,7,65 3,9,60 5,9,86 7,9,90 9,9,35 17,9,34 19,9,88 21,9,37 3,11,51 5,11,68 7,11,75 9,11,35 17,11,35 19,11,83 21,11,47 3,13,43 5,13,59 7,13,73 9,13,54 11,13,23 17,13,63 19,13,93 21,13,48 3,15,27 5,15,55 7,15,72 9,15,61 11,15,61 13,15,55 15,15,70 17,15,82 19,15,93 21,15,35 5,17,38 7,17,68 9,17,62 11,17,68 13,17,71 15,17,78 17,17,76 19,17,76 7,19,47 9,19,51 11,19,57 13,19,62 15,19,62 17,19,55 19,19,37 9,21,26 11,21,35 13,21,39 15,21,35'
      .split(' ').map(d => d.split(',').map(Number));
    const draw = (keep, k) => dots.filter(keep).map(([x, y, r]) => C(x, y, n(Math.min(1.05, (.25 + r / 130) * k)))).join('');
    const strong = ([x, y]) => y > x;
    const all = () => true;
    add('jcode', 'jcode, halftone, dots, circle, ring, matrix, ai, code, gradient', [
      { style: 'line', tones: ['normal'], fill: (s, b) => draw(all, b ? 1.15 : .9) },
      { style: 'line', tones: ['duotone'], body: (s, b) => draw(d => !strong(d), b ? 1.15 : .9), fill: (s, b) => draw(strong, b ? 1.15 : .9), tone: 2 },
      { style: 'solid', tones: ['normal'], solid: draw(all, 1.03) },
      { style: 'solid', tones: ['duotone'], solid: draw(d => !strong(d), 1.03) },
      { style: 'solid', tones: ['duotone'], solid: draw(strong, 1.03), tone: 2 }
    ]);
  }

  { /* hugo: four hexagon tiles with the letters cut out */
    /* Tiles a little taller than a regular hexagon, so that the letters can be as large as they are. */
    const hex = (x, w, s) => P([[x, 12 - w * 1.42], [x + w, 12 - w * .77], [x + w, 12 + w * .77], [x, 12 + w * 1.42], [x - w, 12 + w * .77], [x - w, 12 - w * .77]], s ? 0 : .5);
    const xs = [4.4, 9.47, 14.53, 19.6];
    const letter = (i, x) => [
      `M${n(x - 1.55)} 9.9h1v1.6h1.1v-1.6h1v4.2h-1v-1.6h-1.1v1.6h-1Z`,
      `M${n(x - 1.55)} 9.9h1v2.65a.55 .55 0 0 0 1.1 0v-2.65h1v2.65a1.55 1.55 0 0 1 -3.1 0Z`,
      `M${n(x + 1.3)} 10.5A1.6 2.1 0 1 0 ${n(x + 1.55)} 11.7H${x}v.95h.6A.65 1.1 0 1 1 ${n(x + .55)} 11.1Z`,
      `M${n(x - 1.65)} 12a1.65 2.1 0 1 0 3.3 0a1.65 2.1 0 1 0 -3.3 0ZM${n(x - .65)} 12a.65 1.1 0 1 0 1.3 0a.65 1.1 0 1 0 -1.3 0Z`
    ][i];
    const tiles = (which, w) => s => which.map(i => hex(xs[i], w, s) + letter(i, xs[i])).join('');
    const line = which => (s, b) => tiles(which, b ? 2.45 : 2.38)(s);
    const marks = (s, b) => [0, 2].map(i => letter(i, xs[i])).join('');
    add('hugo', 'hugo, static, site, generator, go, hexagons, letters, web', [
      { style: 'line', tones: ['normal'], fill: line([0, 1, 2, 3]) },
      { style: 'line', tones: ['duotone'], body: line([0, 2]), fill: line([1, 3]), tone: 2 },
      { style: 'line', tones: ['duotone'], fill: marks },
      { style: 'solid', tones: ['normal'], solid: tiles([0, 1, 2, 3], 2.4) },
      { style: 'solid', tones: ['duotone'], solid: tiles([0, 2], 2.4) },
      { style: 'solid', tones: ['duotone'], solid: tiles([1, 3], 2.4), tone: 2 }
    ]);
  }

  { /* GIMP: the mascot with its big eyes, black nose and the brush in its mouth */
    const head = 'M6.25 6.4C6.25 6.4 7.5 8.98 10.43 8.91C16.55 8.75 17.63 5.56 17.78 5.1C17.93 4.63 18.17 4.7 18.22 5.13C20.22 23.27 4.36 15.48 3.79 12.4C6.94 11.47 6.18 9.71 6.18 9.71Z';
    const eyes = C(7.7, 10.3, 1.75) + C(11.5, 10.5, 2.1);
    const pupils = C(8, 10.5, .8) + C(11.85, 10.75, 1);
    const nose = 'M2.84 9.9C3.69 9.29 5.06 9.76 5.92 10.95C6.78 12.14 6.79 13.59 5.95 14.2C5.1 14.81 3.72 14.34 2.87 13.15C2.01 11.96 2 10.51 2.84 9.9Z';
    const handle = s => P([[12.6, 13.9], [13.4, 12.9], [19.6, 16.3], [18.8, 17.6]], s ? 0 : .35);
    const bristle = 'M22 19.44C21.5 17.7 21.3 16.3 19.9 16.4C18.8 16.5 18.8 18.1 19.9 18.5C21 18.9 22 19.44 22 19.44Z';
    const slot = P([[11.9, 13.9], [13.3, 12.1], [16.4, 13.8], [15.2, 15.7]]);
    add('gimp', 'gimp, image, editor, photo, wilber, paint, brush, open', [
      { style: 'line', line: head, body: head },
      { style: 'line', line: eyes, boldWidth: 1.3 },
      { style: 'line', fill: pupils + nose + handle(false) + bristle, tone: 2 },
      { style: 'solid', solid: head + eyes + pupils + slot },
      { style: 'solid', solid: nose, tone: 2 },
      { style: 'solid', solid: handle, tone: 2 },
      { style: 'solid', solid: bristle, tone: 2 }
    ], 1.7);
  }

  { /* stimulus: three routed ribbons */
    const top = 'M2.6 2H21.4Q22 2 22 2.6V4.94H17.31Q16.7 4.94 16.21 5.23L7.21 10.52Q6.7 10.82 6.12 10.82H2V7.29H6.12Q6.7 7.3 7.21 7.59L8.21 8.17Q8.65 8.39 9.15 8.2L10.49 7.42Q10.8 7.22 10.53 6.84L7.8 5.24Q7.3 4.98 6.71 4.94H2V2.6Q2 2 2.6 2Z';
    const middle = 'M2 13.18H6.69Q7.3 13.17 7.79 12.88L16.79 7.59Q17.3 7.29 17.88 7.29H22V10.82H17.31Q16.7 10.84 16.21 11.12L7.21 16.41Q6.7 16.68 6.12 16.71H2Z';
    const bottom = 'M2 19.07H6.69Q7.3 19.06 7.79 18.77L16.79 13.49Q17.3 13.22 17.88 13.19H22V16.72H17.88Q17.3 16.7 16.79 16.42L15.79 15.84Q15.4 15.62 14.85 15.81L13.51 16.59Q13.2 16.78 13.47 17.16L16.2 18.76Q16.7 19.03 17.29 19.06H22V21.42Q22 22 21.4 22H2.6Q2 22 2 21.4Z';
    const inner = d => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (m, x, y) => n(12 + (x - 12) * .95) + ' ' + y);
    const part = (d, tone) => [
      { style: 'line', line: (s, b) => b ? '' : inner(d), fill: (s, b) => b ? d : '', body: d, tone },
      { style: 'solid', solid: d, tone }
    ];
    add('stimulus', 'javascript, framework, ribbons, signal, layers, web, code, brand', [...part(top, 1), ...part(middle, 2), ...part(bottom, 1),
      { style: 'solid', solid: top + middle + bottom, width: .4, tones: ['normal'] }]);
  }

  { /* shiki: two crossed bars, the corner and the S in front */
    const cross = 'M2 5.61H13.43V2H19.64C21 2 22 3.42 22 5.5V10.5H18.32V22H13.43V9.1H2Z';
    const soft = 'M2 5.61H13.43V9.1H2ZM18.32 2H19.64C21 2 22 3.42 22 5.5V10.5H18.32Z';
    const stem = 'M13.43 2H18.32V22H13.43Z';
    const S = 'M10 13.77C9.97 13.39 9.83 13.1 9.57 12.88C9.31 12.66 8.94 12.55 8.43 12.55C7.57 12.55 7.01 12.87 7.01 13.45C7 13.59 7.03 13.72 7.08 13.84C7.24 14.04 7.67 14.31 8.58 14.57L9.55 14.78C12 15.3 13.21 16.53 13.21 18.38C13.2 20.61 11.46 21.96 8.45 21.96C5.34 21.96 3.46 20.44 3.39 17.71H6.42C6.47 18.79 7.15 19.35 8.4 19.35C9.39 19.35 9.96 18.97 9.96 18.38C9.96 17.79 9.51 17.52 8.67 17.33L7.02 16.95C5 16.5 3.69 15.52 3.69 13.68C3.69 11.5 5.58 9.95 8.43 9.95C11.2 9.95 13.04 11.5 13.04 13.77Z';
    const a = 'M2.75 6.36H14.18V2.75H19.6C20.6 2.8 21.25 4 21.25 5.5V9.75H17.57V21.25H14.18V8.35H2.75Z';
    add('shiki', 'shiki, letter s, bars, code, language, block, stripe, logo', [
      { style: 'line', line: (s, b) => b ? '' : a, body: a },
      { style: 'line', tones: ['normal'], fill: (s, b) => b ? cross : '' },
      { style: 'line', tones: ['duotone'], body: soft, fill: (s, b) => b ? stem : '' },
      { style: 'line', fill: S, tone: 2 },
      { style: 'solid', tones: ['normal'], solid: cross },
      { style: 'solid', tones: ['normal'], solid: cross, width: .4 },
      { style: 'solid', tones: ['duotone'], solid: soft },
      { style: 'solid', tones: ['duotone'], solid: stem, tone: 2 },
      { style: 'solid', solid: S, tone: 2 }
    ]);
  }

  { /* bolt.new: the italic wordmark */
    const b = 'M2.2 16.2L3.8 8.02H5.73L5.18 10.53Q5.82 9.86 6.59 9.86Q8.51 9.86 8.51 12.02Q8.51 15.27 5.76 15.27Q4.9 15.27 4.27 14.61L4.16 15.16ZM4.55 13.24Q4.75 13.59 5.41 13.59Q6.51 13.59 6.51 12.41Q6.51 11.59 5.65 11.59Q5.1 11.59 4.86 11.94Z';
    const o = 'M11.45 15.27C9.61 15.27 8.71 14.22 8.71 12.88C8.71 11.55 9.96 9.86 11.8 9.86C13.65 9.86 14.55 10.92 14.55 12.25C14.55 13.59 13.29 15.27 11.45 15.27ZM11.53 13.59C12.16 13.59 12.59 13 12.59 12.37C12.59 11.74 12.27 11.59 11.73 11.59C11.18 11.59 10.67 12.18 10.67 12.8C10.67 13.43 10.98 13.59 11.53 13.59Z';
    const l = 'M14.59 15.16L16.16 8.02H18.08L16.51 15.16Z';
    const t = 'M20.08 15.27Q18.16 15.27 18.16 13.98Q18.16 13.71 18.2 13.59L18.63 11.67H17.76L18.16 10.02H19.02L19.33 8.61L21.49 7.71L21.25 8.61L20.94 10.02H22L21.61 11.67H20.55L20.27 12.92V13.16Q20.27 13.59 20.75 13.59Q21.06 13.59 21.25 13.55L21.02 15.08Q20.6 15.27 20.08 15.27Z';
    const all = b + o + l + t;
    add('bolt-new', 'bolt, bolt new, startup, builder, code, javascript, wordmark, logo', [
      ...two(all, b + l + t, o),
      { style: 'line', line: (s, w) => w ? all : '', boldWidth: .5 }
    ]);
  }
}
