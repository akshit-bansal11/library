/* Design logos (svgl batch 1): still icons, 16 styles (thin, line, bold, solid x rounded, sharp x normal, duo). */
{
  { /* makehuman: thin ring round a symmetric human figure with raised arms whose body forms an H */
    const ringLine = (s, b) => C(12, 12, b ? 8.75 : 9.25);
    const ringSolid = C(12, 12, 10) + C(12, 12, 9);
    const head = C(12, 6.4, 1.1);
    const figSolid = s => P([
      [6.1, 7.1], [11.25, 9.4], [11.25, 10.85], [12.75, 10.85], [12.75, 9.4], [17.9, 7.1],
      [14.1, 10.6], [13.15, 19.3], [12.75, 19.3], [12.75, 12.15],
      [11.25, 12.15], [11.25, 19.3], [10.85, 19.3], [9.9, 10.6]
    ], s ? 0 : 0.15);
    const figLine = (s, b) => b
      ? L([7.8, 8.1], [10.35, 10], [10.35, 17.5]) + L([16.2, 8.1], [13.65, 10], [13.65, 17.5]) + L([10.35, 12], [13.65, 12])
      : L([6.8, 7.6], [10.65, 10.1], [10.85, 18.2]) + L([17.2, 7.6], [13.35, 10.1], [13.15, 18.2]) + L([10.7, 11.6], [13.3, 11.6]);
    icon({
      name: 'makehuman', src: 'own',
      keys: 'makehuman, 3d, character, human, figure, modeling, avatar, ring, letter h, logo',
      parts: [
        { line: ringLine, body: ringLine, solid: ringSolid },
        { tone: 2, style: 'line', fill: head, line: figLine },
        { tone: 2, style: 'solid', solid: head + figSolid }
      ]
    });
  }

  { /* poly-haven: isometric folded origami ribbon forming a P, five alternating facets on a 30-degree grid */
    const facet = (pts, s) => P(pts, s ? 0 : 0.35);
    const outer = s => P([
      [12, 2], [19, 6], [19, 10], [8.5, 16], [8.5, 20], [5, 22],
      [5, 10], [8.5, 12], [15.5, 8], [12, 6], [8.5, 8], [5, 6]
    ], s ? 0 : 0.35);
    const cyan = s => facet([[5, 6], [12, 2], [15.5, 4, 0], [12, 6, 0], [8.5, 8]], s);
    const lavender = s => facet([[12, 6, 0], [15.5, 4, 0], [19, 6], [19, 10, 0]], s);
    const orange = s => facet([[8.5, 12, 0], [15.5, 8, 0], [19, 10, 0], [12, 14, 0]], s);
    const green = s => facet([[5, 10], [8.5, 12, 0], [12, 14, 0], [8.5, 16, 0], [5, 14, 0]], s);
    const violet = s => facet([[5, 14, 0], [8.5, 16, 0], [8.5, 20], [5, 22]], s);
    const outline = P([
      [12, 2.58], [18.5, 6.29], [18.5, 9.71], [8, 15.71], [8, 19.71], [5.5, 21.14],
      [5.5, 10.86], [8.5, 12.58], [16.51, 8], [12, 5.42], [8.5, 7.42], [6.01, 6]
    ], 0);
    const boldLine = L([6.75, 7], [12, 4], [17.25, 7], [17.25, 9], [6.75, 15]) + L([6.75, 12.5], [6.75, 20]);
    const boldBody = 'M6.75 7L12 4L17.25 7L17.25 9L6.75 15Z';
    icon({
      name: 'poly-haven', src: 'own',
      keys: 'poly haven, polyhaven, 3d, assets, textures, hdri, models, letter p, ribbon, origami, logo',
      parts: [
        { style: 'line', line: (s, b) => b ? boldLine : outline, body: (s, b) => b ? boldBody : outline },
        { style: 'solid', tones: ['normal'], solid: outer },
        { style: 'solid', tones: ['duotone'], tone: 1, solid: s => lavender(s) + green(s) },
        { style: 'solid', tones: ['duotone'], tone: 2, solid: s => cyan(s) + orange(s) + violet(s) }
      ]
    });
  }
}
