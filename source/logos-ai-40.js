{
  const add = (name, keys, ...parts) => icon({ name, src: 'own', keys, parts: parts.flat() });

  { /* Smiling face of four round-ended strokes: two angled brows, bent nose and curved smile. */
    const browL = L([2.76, 7.15], [5.95, 5.02], [8.08, 7.94]);
    const browR = L([15.79, 9.01], [18.85, 7.01], [21.24, 9.94]);
    const nose = L([14.59, 2.89], [9.94, 14.73], [13.93, 15.52]);
    const smile = 'M11.4 19.78C13.7 21.86 16.19 21.55 18.85 18.85';
    add('lindy', 'lindy, lindy ai, ai assistant, agent, automation, workflow, face, smile',
      { line: browL + browR + nose, tone: 2 },
      { line: smile, body: smile + 'Z', lit: true, halo: true },
      { style: 'solid', solid: browL + browR + nose, width: 2, tone: 2 },
      { style: 'solid', solid: smile, width: 2 });
  }

  { /* Eight discs arranged symmetrically in a ring. */
    const left = [[3.88, 9.29], [3.88, 14.71], [9.29, 3.88], [9.29, 20.12]];
    const right = [[14.71, 3.88], [14.71, 20.12], [20.12, 9.29], [20.12, 14.71]];
    const ring = (pts, r) => pts.map(([x, y]) => C(x, y, r)).join('');
    const d1l = ring(left, 1.25), d2l = ring(right, 1.25);
    const d1s = ring(left, 1.88), d2s = ring(right, 1.88);
    add('retell-ai', 'retell ai, retell, voice ai, calling, phone agent, dots, ring, circle',
      { line: (s, b) => b ? '' : d1l, body: (s, b) => b ? d1s : d1l, style: 'line' },
      { line: (s, b) => b ? '' : d2l, style: 'line', tone: 2 },
      { fill: (s, b) => b ? d1s : '', style: 'line', tones: ['normal'] },
      { fill: (s, b) => b ? d2s : '', style: 'line', tone: 2 },
      { style: 'solid', solid: d1s },
      { style: 'solid', solid: d2s, tone: 2 });
  }

  { /* Two overlapping discs with a central quarter-circle leaf separated by clean gaps in solid. */
    const leftLine = 'M8.9 18.2A6.2 6.2 0 1 1 12 6.63A6.2 6.2 0 0 0 8.9 12Z';
    const rightLine = 'M15.1 5.8A6.2 6.2 0 1 1 12 17.37A6.2 6.2 0 0 0 15.1 12Z';
    const leafTop = 'M12 6.63A6.2 6.2 0 0 1 15.1 5.8';
    const leafBot = 'M12 17.37A6.2 6.2 0 0 1 8.9 18.2';
    const leftSolid = 'M8.11 18.65A6.67 6.67 0 1 1 11.43 5.93A7.22 7.22 0 0 0 8.11 12Z';
    const rightSolid = 'M15.89 5.35A6.67 6.67 0 1 1 12.57 18.07A7.22 7.22 0 0 0 15.89 12Z';
    const leafSolid = 'M9.21 12A6.12 6.12 0 0 1 14.79 5.9L14.79 12A6.12 6.12 0 0 1 9.21 18.1Z';
    add('chroma', 'chroma, chromadb, vector database, embeddings, ai memory, rag, circles, leaf',
      { line: leftLine + rightLine, body: leftLine + rightLine },
      { line: leafTop + leafBot, tone: 2 },
      { style: 'solid', solid: leftSolid + rightSolid },
      { style: 'solid', solid: leafSolid, tone: 2 });
  }

  { /* Two interlocked slanted brackets forming a rounded parallelogram ring. */
    const ulLine = 'M18.23 5.67H7.53A4.37 4.37 0 0 0 3.18 9.57L2.6 14.8H6.15L6.69 9.95A0.85 0.85 0 0 1 7.53 9.2H17.85Z';
    const lrLine = 'M5.77 18.33H16.47A4.37 4.37 0 0 0 20.82 14.43L21.4 9.2H17.85L17.31 14.05A0.85 0.85 0 0 1 16.47 14.8H6.15Z';
    const ulSolid = 'M18.63 5.27H7.24A4.65 4.65 0 0 0 2.62 9.41L2 14.98H5.78L6.35 9.82A0.9 0.9 0 0 1 7.24 9.02H18.22Z';
    const lrSolid = 'M5.37 18.73H16.76A4.65 4.65 0 0 0 21.38 14.59L22 9.02H18.22L17.65 14.18A0.9 0.9 0 0 1 16.76 14.98H5.78Z';
    add('synthesia', 'synthesia, video ai, ai video, avatar, presenter, brackets, ring, parallelogram',
      { line: ulLine, body: ulLine },
      { line: lrLine, tone: 2 },
      { style: 'solid', solid: ulSolid },
      { style: 'solid', solid: lrSolid, tone: 2 });
  }
}
