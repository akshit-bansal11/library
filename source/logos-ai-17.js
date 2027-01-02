/* AI logos 17: jimeng, kolors, reve, hedra, topaz-labs, tripo, meshy. */

{
  const add = (name, keys, ...parts) => icon({ name, src: 'own', keys, parts: parts.flat() });

  { /* A rising curved flame-swoosh with a pointed leaf at the lower right. */
    const flame = 'M5.4 2C4.5 2.1 4.2 2.7 4.5 3.5C6.3 9 6 14.7 3.3 17.9C3 18.2 2.6 18.5 2.4 18.7C2.3 20.4 3.4 20.5 4.5 20.1C6.5 19.6 9.8 18.4 13 16.3C15 14.8 18 12.8 20.5 10.8C21 10.8 21.6 10.3 21.6 9.8C21.6 9.1 20.4 8.3 19.3 8.6C14.3 9.6 9.2 7.2 6 2.7C5.8 2.5 5.6 2.2 5.4 2Z';
    const leaf = 'M18.9 13.4C16.9 15.8 16.4 18.6 16.7 21.3C15.6 20.7 14.8 20.3 13.9 19.8C11.5 19.6 9.8 19.7 8.3 19.8C10.5 18.9 12.2 18.1 13.7 17.4C15.6 16.2 17.4 14.7 18.9 13.4Z';
    add('jimeng', 'jimeng, dreamina, ai, video, image, creative, seed, bytedance',
      { line: flame, body: flame },
      { line: leaf, body: leaf, tone: 2 },
      { style: 'solid', solid: flame },
      { style: 'solid', solid: leaf, tone: 2 });
  }

  { /* A rounded square loop with a tilted oval opening, split into two halves. */
    const outerL = 'M12.2 2.1C8.4 2.1 5.2 2.5 3.7 4.7C2.2 6.8 2.1 9.1 2.1 12.6C2.1 15.8 2.4 18.1 4.1 19.9C5.8 21.7 8.3 22 12.2 22';
    const outerR = 'M12.2 2.1C17.2 2.1 20.6 3.3 21.6 6.3C22 8.4 22 10.5 22 13.2C22 16.2 20.6 19.6 18.2 21.2C16.6 22 14.5 22 12.2 22';
    const inRC = 'C15.2 19.84 18.29 18.25 19.39 16.35C21.68 12.38 19.44 7.84 15.9 5.79C14.34 4.89 13.3 4.75 12.2 4.86';
    const inLC = 'C11.4 19.65 11.1 20.11 8.5 18.61C4.53 16.32 2.72 12.02 5.01 8.05C7.06 4.51 10.2 4.95 12.2 4.86';
    const inL = 'M12.2 4.86C10.2 4.95 7.06 4.51 5.01 8.05C2.72 12.02 4.53 16.32 8.5 18.61C11.1 20.11 11.4 19.65 12.2 19.54';
    const inR = 'M12.2 19.54' + inRC;
    const outer = outerL + 'C14.5 22 16.6 22 18.2 21.2C20.6 19.6 22 16.2 22 13.2C22 10.5 22 8.4 21.6 6.3C20.6 3.3 17.2 2.1 12.2 2.1Z';
    const hole = inR + inL.replace('M12.2 4.86', 'L12.2 4.86') + 'Z';
    const left = outerL + 'L12.2 19.54' + inLC + 'L12.2 2.1Z';
    const right = outerR + 'L12.2 19.54' + inRC + 'L12.2 2.1Z';
    add('kolors', 'kolors, kling, ai, image, art, color, kuaishou, generate',
      { line: outerL + inL, body: left, solid: outer + hole },
      { line: outerR + inR, body: right, solid: right, tone: 2 });
  }

  { /* A symmetrical pixel glyph of narrow mirrored bars. */
    const cols = [[2, 2.66], [3.21, 3.87], [4.42, 5.08], [5.63, 6.28], [6.83, 7.49], [8.04, 8.71], [9.25, 9.92], [10.46, 11.13], [11.67, 12.33]];
    const rcols = [[21.34, 22], [20.13, 20.79], [18.92, 19.58], [17.72, 18.37], [16.51, 17.17], [15.29, 15.96], [14.08, 14.75], [12.87, 13.54]];
    const blocks = [
      [6, 2, 4.16], [7, 5.24, 6.86], [6, 7.4, 13.35], [7, 9.03, 12.27],
      [3, 4.16, 8.49], [2, 4.16, 11.73], [1, 4.7, 9.03], [0, 5.24, 6.86],
      [5, 6.32, 8.49], [4, 5.24, 7.4], [5, 10.11, 13.35], [4, 11.19, 13.35],
      [3, 10.11, 13.35], [6, 14.43, 17.14], [5, 14.43, 16.05], [4, 14.43, 17.14],
      [6, 18.22, 21.46], [5, 19.3, 22], [4, 18.22, 20.92],
      [7, 14.97, 19.84], [3, 14.97, 19.3], [2, 15.51, 17.68]
    ];
    const bars = (s, mirror) => blocks.map(([c, y1, y2]) => {
      const [x1, x2] = mirror ? rcols[c] : cols[c];
      return box(x1, y1, x2, y2, s ? 0 : 0.08);
    }).join('');
    const halfL = s => bars(s, false) + box(11.67, 7.95, 12.33, 17.14, s ? 0 : 0.08);
    const halfR = s => bars(s, true);
    const all = s => halfL(s) + halfR(s);
    add('reve', 'reve, ai, image, creative, art, generate, design, pixel, logo',
      { fill: all, style: 'line', tones: ['normal'] },
      { body: halfL, tones: ['duotone'] },
      { fill: halfR, style: 'line', tone: 2 },
      { style: 'solid', tones: ['normal'], solid: all },
      { style: 'solid', tones: ['duotone'], solid: halfL, tone: 1 },
      { style: 'solid', tones: ['duotone'], solid: halfR, tone: 2 });
  }

  { /* Six identical angular arms rotated 60 degrees around a hexagonal centre. */
    const arm = [[10.3, 20.93], [11.7, 18.52], [13.7, 21.85], [16.24, 20.54], [13.95, 16.58], [13.38, 15.6], [12.72, 14.45], [10.67, 14.45], [10.01, 15.6], [9.44, 16.58], [7.77, 19.47]];
    const rot = (k, s) => {
      const a = k * Math.PI / 3, c = Math.cos(a), sn = Math.sin(a);
      const r = v => +v.toFixed(2);
      return P(arm.map(([x, y]) => {
        const dx = x - 12, dy = y - 12;
        return [r(12 + dx * c - dy * sn), r(12 + dx * sn + dy * c)];
      }), s ? 0.25 : 0);
    };
    const group = ks => (s, b) => ks.map(k => rot(k, s)).join('');
    add('hedra', 'hedra, ai, video, avatar, character, hexagon, star, animation',
      { line: group([1, 3, 5]), body: group([1, 3, 5]) },
      { line: group([0, 2, 4]), body: group([0, 2, 4]), tone: 2 },
      { style: 'solid', solid: group([1, 3, 5]) },
      { style: 'solid', solid: group([0, 2, 4]), tone: 2 });
  }

  { /* Three equal squares stepping up the diagonal, meeting at their corners. */
    const sq = (x, y, s) => box(x, y, x + 6.67, y + 6.67, s ? 0.3 : 0);
    const outer = s => sq(2, 15.33, s) + sq(15.33, 2, s);
    const mid = s => sq(8.67, 8.67, s);
    add('topaz-labs', 'topaz labs, topaz, ai, photo, video, enhance, upscale, software',
      { line: outer, body: outer },
      { line: mid, body: mid, tone: 2 },
      { style: 'solid', solid: outer },
      { style: 'solid', solid: mid, tone: 2 });
  }

  { /* A hooked upper chevron above a broad notched v-ribbon. */
    const top = s => P([[12.34, 5.86], [7.16, 5.81], [5.28, 2.73], [18.5, 2.71], [21.86, 5.78], [16.14, 5.85], [12.5, 11.92], [11.3, 12.2], [10.18, 10.49], [10.15, 9.61]], s ? 0.25 : 0);
    const v = s => P([[10.75, 16.05], [12.84, 16.02], [17.66, 7.89], [21.63, 7.87], [14.71, 19.04], [9.52, 19.94], [8.62, 18.65], [2.14, 7.69], [3.2, 3.33]], s ? 0.25 : 0);
    add('tripo', 'tripo, tripo ai, 3d, model, generation, mesh, avatar, creative',
      { line: top, body: top },
      { line: v, tone: 2 },
      { style: 'solid', solid: top },
      { style: 'solid', solid: v, tone: 2 });
  }

  { /* A swirling m-creature with two sparkles, two eyes and a curled tail. */
    const star1 = P([[5.07, 2.99], [5.55, 4.31], [6.86, 4.8], [5.55, 5.29], [5.07, 6.46], [4.58, 5.29], [3.27, 4.8], [4.58, 4.31]]);
    const star2 = P([[3.02, 6.4], [3.3, 7.16], [4.04, 7.44], [3.3, 7.72], [3.02, 8.48], [2.74, 7.72], [2, 7.44], [2.74, 7.16]]);
    const swirl = 'M15.8 4.09C17.6 4.6 19.1 7.5 17.8 13.9C17.6 14.7 15.4 16.8 13.8 17.6C15 16.4 14.8 13.8 13.8 13C13.2 14.2 12.6 15.2 12 15.9C11.6 17.5 11.1 18.1 9.9 18.1C10.5 17.4 10.8 16.7 11 16C8.8 16.2 6.2 15.2 5.9 12.6C6.3 13.5 7.3 14.3 9.7 14.4C10.3 15 10.8 15.1 11 14.7C10.8 13.9 10.1 13 9.56 12.55C10.2 11.8 11.6 10 14.8 7.2C14 8.6 12.5 9.6 10.1 10.4L7.7 10.4L14.4 4.8C11.4 4.6 8.9 6 7.7 8.1C10.5 7 13.1 5.2 15.8 4.09Z';
    const horn = 'M18.01 8.58C17.7 9.5 17.9 10.8 18.53 11.6L17.83 12.26C17.1 11.8 16.84 10.4 16.98 9.19C17.6 8.1 18.4 7.4 19.05 6.94C18.9 7.2 18.7 7.5 18.59 7.42Z';
    const tail = 'M19.12 14.2C21.6 15.3 18.7 20 10.84 21.12C10.5 21.08 10.2 21.03 9.96 21.01C13.4 20.8 14.8 19.7 16.43 18.74C11.3 21.5 5.2 20.4 6.34 17.48C6.1 19.6 13.5 19.5 18.64 16.25C18 18 16.6 19.5 15.89 20.04C19 18.7 20.5 16.6 19.12 14.2Z';
    const eyeL = 'M8.78 9.61C9.25 9.58 9.8 9.34 9.8 7.65C9.52 7.42 9.17 7.46 9.17 7.87C9.01 8.64 8.99 8.85 9.05 9.07Z';
    const eyeR = 'M11.77 8.42C11.5 8.57 11.3 8.45 11.24 8.23C11.4 7.66 11.69 7.02 12.18 6.75C12.47 6.75 12.47 6.98 12.36 8.45Z';
    const body1 = s => swirl + horn + star1;
    const details = s => tail + eyeL + eyeR + star2;
    add('meshy', 'meshy, ai, 3d, model, mesh, generation, creative, sparkle',
      { line: (s, b) => b ? '' : body1(s), fill: (s, b) => b ? body1(s) : '', body: body1 },
      { fill: details, body: details, tone: 2 },
      { style: 'solid', solid: body1 },
      { style: 'solid', solid: details, tone: 2 });
  }
}
