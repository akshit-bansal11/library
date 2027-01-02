{
  const add = (name, keys, ...parts) => icon({ name, src: 'own', keys, parts: parts.flat() });
  // Scale k about the point (cx, cy), then centre on the 24 grid.
  const fit = (pts, k, cx = 12, cy = 12) => pts.map(([x, y]) => [12 + (x - cx) * k, 12 + (y - cy) * k]);

  { /* Stepped block letter b: blocky stacked bars with notches on both sides. */
    const k = 20 / 24;
    const sil = P(fit([[2, 4.8], [17, 4.8], [17, 9.6], [7, 9.6], [7, 14.4], [17, 14.4], [17, 19.2], [12, 19.2], [12, 24], [17, 24], [17, 19.2], [22, 19.2], [22, 14.4], [17, 14.4], [17, 9.6], [22, 9.6], [22, 4.8], [17, 4.8], [17, 0], [2, 0]], k));
    const foot = P(fit([[12, 19.2], [17, 19.2], [17, 24], [12, 24]], k));
    add('baseten', 'baseten, inference, model, serving, machine, learning, deploy, blocks',
      { line: sil, body: sil },
      { line: foot, tone: 2 },
      { style: 'solid', solid: sil },
      { style: 'solid', tones: ['duotone'], solid: foot, tone: 2 });
  }

  { /* Six-piece hexagonal A: top, two upper sides, two lower sides and bottom. */
    const k = 20 / 22;
    const pcs = [
      [[17.58, 12.34], [14.61, 17.5], [20.6, 17.5], [23.93, 12.34]],
      [[23.93, 11.66], [21.14, 6.81], [20.6, 6.5], [14.61, 6.5], [17.58, 11.66]],
      [[8.65, 6.5], [14.61, 6.5], [11.61, 1.31], [11.07, 1], [5.48, 1]],
      [[4.88, 1.34], [2.08, 6.19], [2.08, 6.81], [5.08, 12], [8.06, 6.84]],
      [[8.06, 17.16], [5.08, 12], [2.08, 17.19], [2.08, 17.81], [4.88, 22.66]],
      [[5.48, 23], [11.07, 23], [14.61, 17.5], [8.65, 17.5]]
    ].map(p => P(fit(p, k, 13, 12)));
    const all = pcs.join('');
    const top = pcs[2];
    add('anyscale', 'anyscale, ray, compute, scaling, distributed, cluster, ai, python',
      { line: all, body: all },
      { fill: top, style: 'line', tone: 2 },
      { style: 'solid', solid: all },
      { style: 'solid', tones: ['duotone'], solid: top, tone: 2 });
  }

  { /* Square frame with a lambda glyph inside. */
    const frame = box(2, 2, 22, 22) + P([[3.77, 20.24], [20.23, 20.24], [20.23, 3.76], [3.77, 3.76]]);
    const glyph = P([[7.28, 5.33], [10.76, 11.5], [6.89, 18.66], [9.38, 18.66], [11.96, 13.77], [14.71, 18.66], [17.25, 18.66], [9.82, 5.32]]);
    add('lambda', 'lambda, gpu, cloud, compute, servers, ai, training, inference',
      { fill: frame, body: frame, style: 'line' },
      { fill: glyph, style: 'line', tone: 2 },
      { style: 'solid', solid: frame + glyph },
      { style: 'solid', tones: ['duotone'], solid: glyph, tone: 2 });
  }

  { /* Two vertical bars with a diagonal band between them. */
    const k = 20 / 24;
    const left = P(fit([[0, 10], [4, 5.2], [4, 22], [0, 22]], k));
    const right = P(fit([[20, 2.3], [20, 19.1], [24, 14.3], [24, 2.3]], k));
    const band = slot(fit([[5.6, 3.6], [21.6, 17.8]], k), 4.3 * k);
    const bars = left + right;
    add('nebius', 'nebius, ai, cloud, gpu, infrastructure, compute, inference, n',
      { line: bars, body: bars },
      { line: band, tone: 2 },
      { style: 'solid', solid: bars + band },
      { style: 'solid', tones: ['duotone'], solid: band, tone: 2 });
  }

  { /* Two offset bars stepping down to the left. */
    const k = 20 / 24;
    const sil = P(fit([[24, 6.52], [11.48, 6.52], [11.48, 11.74], [0, 11.74], [0, 18], [12.52, 18], [12.52, 12.78], [24, 12.78]], k, 12, 12.26));
    const low = P(fit([[0, 11.74], [12.52, 11.74], [12.52, 18], [0, 18]], k, 12, 12.26));
    add('siliconflow', 'siliconflow, ai, inference, models, api, cloud, bars, stack',
      { line: sil, body: sil },
      { line: low, tone: 2 },
      { style: 'solid', solid: sil },
      { style: 'solid', tones: ['duotone'], solid: low, tone: 2 });
  }
}
