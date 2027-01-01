/* Logo geometry from review/ref/geometry; still drawings in all 16 styles. */
{
  const hole = (x, y, r) => `M${x-r} ${y}a${r} ${r} 0 1 1 ${2*r} 0a${r} ${r} 0 1 1 ${-2*r} 0Z`;
  const pill = (x1, y1, x2, y2, r) => `M${x1+r} ${y1}H${x2-r}A${r} ${r} 0 0 1 ${x2} ${y1+r}V${y2-r}A${r} ${r} 0 0 1 ${x2-r} ${y2}H${x1+r}A${r} ${r} 0 0 1 ${x1} ${y2-r}V${y1+r}A${r} ${r} 0 0 1 ${x1+r} ${y1}Z`;
  const outline = (line, solid, opts = {}) => [
    { line, body: line, ...opts },
    { solid, ...opts }
  ];

  { /* Suno: black rounded tile with the two opposing oval cutouts. */
    const tile = pill(2, 2, 22, 22, 4.25);
    const cut = `M19.33 12C19.33 7.95 17.28 4.67 14.75 4.67C12.22 4.67 10.17 7.95 10.17 12H4.67C4.67 16.05 6.72 19.33 9.25 19.33C11.78 19.33 13.83 16.05 13.83 12Z`;
    icon({ name: 'suno', src: 'own', keys: 'music, ai, sound, generation, tile, oval, logo, brand', parts: [
      { line: (s, b) => pill(b ? 3.25 : 2.75, b ? 3.25 : 2.75, b ? 20.75 : 21.25, b ? 20.75 : 21.25, s ? 4 : 4.25), body: (s, b) => pill(b ? 3.25 : 2.75, b ? 3.25 : 2.75, b ? 20.75 : 21.25, b ? 20.75 : 21.25, s ? 4 : 4.25), solid: tile + cut },
      { tone: 2, tones: ['duotone'], style: 'solid', solid: cut },
      { tone: 2, style: 'line', fill: cut }
    ] });
  }

  { /* Tembo: three separate quarter-round strokes. */
    const upperL = 'M10.91 10.96C11.41 4.87 6.41 1.6 2 2.09V6.3C4.87 5.65 7.39 8.11 6.69 10.96Z';
    const upperR = 'M13.09 10.96C12.59 4.87 17.59 1.6 22 2.09V6.3C19.13 5.65 16.61 8.11 17.31 10.96Z';
    const lower = 'M9.96 13.04C9.46 19.13 14.46 22.4 18.87 21.91V17.7C16 18.35 13.48 15.89 14.18 13.04Z';
    icon({ name: 'tembo', src: 'own', keys: 'tembo, curves, three, blocks, abstract, logo, brand, ai', parts: [
      ...outline((s,b) => b ? upperL : upperL, upperL),
      ...outline((s,b) => upperR, upperR, { tone: 2 }),
      ...outline((s,b) => lower, lower)
    ] });
  }

  { /* Together AI is a wordmark only; compact letter forms preserve its wide ratio. */
    const t = 'M2 10.35H4.1V10.9H3.35V13.65H2.75V10.9H2Z';
    const o = 'M4.35 12.25C4.35 11.4 4.9 10.85 5.65 10.85C6.4 10.85 6.95 11.4 6.95 12.25C6.95 13.1 6.4 13.65 5.65 13.65C4.9 13.65 4.35 13.1 4.35 12.25ZM5 12.25C5 12.75 5.25 13.05 5.65 13.05C6.05 13.05 6.3 12.75 6.3 12.25C6.3 11.75 6.05 11.45 5.65 11.45C5.25 11.45 5 11.75 5 12.25Z';
    const word = 'M7.2 10.35H7.8V11.05C8 10.9 8.25 10.85 8.5 10.85C9.2 10.85 9.6 11.35 9.6 12.15V13.65H9V12.2C9 11.7 8.85 11.45 8.45 11.45C8 11.45 7.8 11.75 7.8 12.2V13.65H7.2Z M10.1 10.35H10.7V11H11.3V11.5H10.7V12.75Q10.7 13.1 11.05 13.1H11.3V13.65H10.95Q10.1 13.65 10.1 12.8V11.5H9.75V11H10.1Z M11.55 12.25Q11.55 10.85 12.75 10.85Q13.9 10.85 13.9 12.15V12.45H12.15Q12.2 13.1 12.8 13.1Q13.15 13.1 13.4 12.85L13.75 13.2Q13.35 13.65 12.75 13.65Q11.55 13.65 11.55 12.25ZM12.15 12H13.3Q13.25 11.4 12.75 11.4Q12.2 11.4 12.15 12Z M14.35 10.35H14.95V11.05Q15.2 10.85 15.55 10.85Q16.6 10.85 16.6 12.25Q16.6 13.65 15.55 13.65Q15.2 13.65 14.95 13.4V13.65H14.35ZM14.95 12.25Q14.95 13.05 15.45 13.05Q16 13.05 16 12.25Q16 11.45 15.45 11.45Q14.95 11.45 14.95 12.25Z M17.1 10.35H17.7V13.65H17.1Z M18 12.25Q18 10.85 19.2 10.85Q20.4 10.85 20.4 12.25Q20.4 13.65 19.2 13.65Q18 13.65 18 12.25ZM18.6 12.25Q18.6 13.05 19.2 13.05Q19.8 13.05 19.8 12.25Q19.8 11.45 19.2 11.45Q18.6 11.45 18.6 12.25Z M21 11H21.6V13.65H21Z';
    
  }

  { /* TypeSafe: three interlocking outlined cube faces with their real inner edges. */
    const top = 'M12 2L18.86 6.46L12 10.92L5.14 6.46Z';
    const left = 'M5.14 6.46L12 10.92V22L5.14 17.54Z';
    const right = 'M12 10.92L18.86 6.46V17.54L12 22Z';
    const center = 'M8.24 8.48L12 6.04L15.76 8.48L12 10.92Z';
    const innerL = 'M8.24 8.48V14L12 16.44V10.92Z';
    const innerR = 'M15.76 8.48V14L12 16.44V10.92Z';
    icon({ name: 'typesafe-ai', src: 'own', keys: 'cube, geometry, interlocking, security, typesafe, ai, logo, brand', parts: [
      { tone: 2, line: top, body: top, solid: top, width: 1.7 }, { line: left, body: left, solid: left, width: 1.7 }, { tone: 2, line: right, body: right, solid: right, width: 1.7 },
      { line: center, body: center, solid: center, width: 1.7 }, { line: innerL, body: innerL, solid: innerL, width: 1.7 }, { tone: 2, line: innerR, body: innerR, solid: innerR, width: 1.7 }
    ] });
  }

  { /* Windsurf: a single continuous W ribbon, open channels retained as cutouts. */
    const ribbon = 'M2 6.4C2 6.2 2.25 6.15 2.36 6.3L6.98 12.92C7.26 13.32 7.73 13.56 8.2 13.56C9.01 13.56 9.67 12.9 9.67 12.09V8.01C9.67 7.02 10.52 6.22 11.46 6.22C12.07 6.22 12.63 6.51 12.97 7L17.12 12.92C17.4 13.32 17.87 13.56 18.34 13.56C19.14 13.56 19.81 12.9 19.81 12.09V8.04C19.81 7.03 20.62 6.22 21.63 6.22H22V10.44H21.65C20.84 10.44 20.19 11.1 20.19 11.91V15.99C20.19 16.98 19.36 17.78 18.4 17.78C17.76 17.78 17.23 17.49 16.89 17L12.74 11.08C12.46 10.68 12.01 10.44 11.52 10.44C10.71 10.44 10.05 11.1 10.05 11.91V15.99C10.05 17.11 8.99 17.99 7.85 17.73C7.39 17.63 6.99 17.34 6.72 16.96L2.16 10.44C2.05 10.3 2 10.12 2 9.94Z';
    
  }

  { /* Xata: four independent tapered leaves around a clear central cross. */
    const a = 'M4.21 2C1.37 4.85 1.37 9.43 4.21 12.28L9.31 17.37C11.84 14.84 11.84 10.74 9.31 8.21Z';
    const b = 'M19.79 2C22.63 4.85 22.63 9.43 19.79 12.28L14.69 17.37C12.16 14.84 12.16 10.74 14.69 8.21Z';
    const c = 'M3.6 13.25L8.57 18.21L4.77 22C2.39 19.59 2.01 16.02 3.6 13.25Z';
    const d = 'M20.4 13.25L15.43 18.21L19.23 22C21.61 19.59 21.99 16.02 20.4 13.25Z';
    icon({ name: 'xata', src: 'own', keys: 'leaves, petals, abstract, x, data, database, logo, brand', parts: [
      ...outline(a, a), ...outline(b, b, { tone: 2 }), ...outline(c, c, { tone: 2 }), ...outline(d, d)
    ] });
  }
}

{
  const t = 'M5 5V15Q5 18 8 18M3 9.5H8.5', dot = C(10.8,18,1), ai = C(15,15,3) + 'M18 12V18M21.5 12V18', tittle = C(21.5,8.7,.9);
  icon({ name: 'together-ai', src: 'own', keys: 'together, ai, wordmark, text, letters, company, logo, brand', parts: [
    { line: t, body: t, solid: t, width: 3 },
    { tone: 2, line: dot, fill: dot, solid: dot },
    { line: ai, body: ai, solid: ai, width: 2.4 },
    { fill: tittle, solid: tittle }
  ] });
}

{
  const ribbon = 'M2 6.4C2 6.2 2.25 6.15 2.36 6.3L6.98 12.92C7.26 13.32 7.73 13.56 8.2 13.56C9.01 13.56 9.67 12.9 9.67 12.09V8.01C9.67 7.02 10.52 6.22 11.46 6.22C12.07 6.22 12.63 6.51 12.97 7L17.12 12.92C17.4 13.32 17.87 13.56 18.34 13.56C19.14 13.56 19.81 12.9 19.81 12.09V8.04C19.81 7.03 20.62 6.22 21.63 6.22H22V10.44H21.65C20.84 10.44 20.19 11.1 20.19 11.91V15.99C20.19 16.98 19.36 17.78 18.4 17.78C17.76 17.78 17.23 17.49 16.89 17L12.74 11.08C12.46 10.68 12.01 10.44 11.52 10.44C10.71 10.44 10.05 11.1 10.05 11.91V15.99C10.05 17.11 8.99 17.99 7.85 17.73C7.39 17.63 6.99 17.34 6.72 16.96L2.16 10.44C2.05 10.3 2 10.12 2 9.94Z';
  icon({ name: 'windsurf', src: 'own', keys: 'wind, surf, w, ribbon, wave, editor, logo, brand', parts: [
    { line: ribbon, body: ribbon, solid: ribbon }
  ] });
}
