{
  const outline = (line, solid, tone = 1, more = {}) => [
    { line, body: line, tone, ...more },
    { solid, tone, ...more }
  ];
  const dot = (x, y, r) => C(x, y, r);

  // Hugging Face: face disc, two eyes, smile, tongue, and the two cupped hands.
  {
    const face = C(11.9, 11.56, 7.36);
    const rim = C(11.9, 11.56, 8.21) + `M4.54 11.56a7.36 7.36 0 1 1 14.72 0a7.36 7.36 0 1 1 -14.72 0Z`;
    const eyeL = dot(9.15, 9.08, 1.05), eyeR = dot(14.45, 9.08, 1.05);
    const smile = 'M9.1 11.9Q11.85 14.65 14.6 11.9Q14.6 14.65 11.85 14.65Q9.1 14.65 9.1 11.9Z';
    const tongue = 'M10.06 14.96Q11.9 13.2 13.74 14.96A1.84 1.84 0 0 1 10.06 14.96Z';
    const handL = 'M5.1 13.25Q4.55 12.85 4.2 13.2Q3.75 13.65 4.25 14.25L6.6 17.2Q7.65 18.35 9.35 18.1Q10.55 17.9 11.05 17.05L9.4 14.9Q8.55 14.45 7.8 15.15L6.05 13.6Q5.55 13.15 5.1 13.25Z';
    const handR = 'M18.7 13.25Q19.25 12.85 19.6 13.2Q20.05 13.65 19.55 14.25L17.2 17.2Q16.15 18.35 14.45 18.1Q13.25 17.9 12.75 17.05L14.4 14.9Q15.25 14.45 16 15.15L17.75 13.6Q18.25 13.15 18.7 13.25Z';
    icon({ name: 'hugging-face', src: 'own', keys: 'hugging face, smile, mascot, emoji, hands, expression, ai, logo', parts: [
      { body: C(11.9,11.56,8.21) },
      { style: 'solid', tones: ['normal'], solid: C(11.9,11.56,8.21) + eyeL + eyeR + smile + handL + handR + 'M4.37 12.62A7.6 7.6 0 1 1 19.43 12.62L18.83 12.54A7 7 0 1 0 4.97 12.54ZM10.6 13.9Q11.85 12.9 13.1 13.9Q11.85 14.4 10.6 13.9Z' },
      { style: 'solid', tones: ['duotone'], solid: face },
      { tone: 2, line: (s,b) => C(11.9,11.56,b ? 8.21 : 8.46), body: C(11.9,11.56,8.21) },
      { tone: 2, style: 'solid', tones: ['duotone'], solid: rim },
      { body: eyeL, fill: eyeL, tone: 2, style: 'line' }, { style: 'solid', tones: ['duotone'], solid: eyeL, tone: 2 },
      { body: eyeR, fill: eyeR, tone: 2, style: 'line' }, { style: 'solid', tones: ['duotone'], solid: eyeR, tone: 2 },
      { line: smile, body: smile, fill: smile, tone: 2, style: 'line' }, { style: 'solid', tones: ['duotone'], solid: smile, tone: 2 },
      { body: tongue, tone: 2, style: 'line' }, { style: 'solid', tones: ['duotone'], solid: tongue, tone: 2 },
      { line: handL, body: handL }, { line: handR, body: handR },
      { style: 'solid', tones: ['duotone'], solid: handL + handR, tone: 2 }
    ] });
  }

  // Hume: seven separate soft colored dots, measured from the source grid.
  {
    const pts = [[3.85,14.27,1.85],[5.45,7.2,1.85],[8.42,19.96,1.85],[15.63,19.95,1.85],[20.13,14.27,1.85],[18.8,7.2,1.85],[12,4.05,1.85]];
    icon({ name: 'hume-ai', src: 'own', keys: 'hume, dots, orbit, circle, ai, abstract, gradient, logo', parts: pts.flatMap(([x,y,r],i) => outline((s,b)=>C(x,y,b?r-.4:r-.15),C(x,y,r), i===0?2:1)) });
  }

  // Intlayer: three independent capsule bars; the middle bar is longest.
  {
    const pill = (x,X,y,Y) => { const r=(Y-y)/2; return `M${x+r} ${y}H${X-r}A${r} ${r} 0 0 1 ${X-r} ${Y}H${x+r}A${r} ${r} 0 0 1 ${x+r} ${y}Z`; };
    const bars = [[2.04,16.24,2.72,6.53],[2.04,21.96,10.14,13.95],[2.04,13.48,17.47,21.28]];
    icon({ name: 'intlayer', src: 'own', keys: 'intlayer, bars, lines, capsule, code, text, language, logo', parts: bars.flatMap(([x,X,y,Y],i) => outline((s,b)=>pill(x+.75,X-.75,y+.75,Y-.75),pill(x,X,y,Y),2)) });
  }

  // Inflection: the tall slab serif I, kept as one filled outline.
  {
    const I = 'M9.32 2H14.68Q15.33 2 15.33 2.69V2.91Q15.33 3.34 14.79 3.68L14 3.97Q13.23 4.2 13.23 5.05V18.94Q13.23 19.54 13.99 20.03L14.78 20.31Q15.33 20.65 15.33 21.08V21.31Q15.33 22 14.67 22H9.31Q8.67 22 8.67 21.31V21.09Q8.67 20.66 9.21 20.32L10 20.03Q10.73 19.8 10.73 18.94V5.06Q10.73 4.2 10 3.97L9.21 3.68Q8.67 3.34 8.67 2.91V2.69Q8.67 2 9.32 2Z';
    
  }

  // Kimi: angular K monogram with its separate blue accent dot.
  {
    const k = 'M7.12 7.61H8.91V11.21H11.15L12.74 7.6H14.74L13.56 10.23Q13.36 10.69 12.49 11.21H13.47Q15.13 11.28 15.13 13V16.93H13.34V12.19Q13.11 13 12.07 13H8.91V16.93H7.12Z';
    const blue = 'M16.25 7.22Q17.5 7.05 17.52 8.3Q17.5 9.38 16.55 9.42L15.56 9.42Q15.9 9.1 15.77 9.03Q15.35 8.55 15.61 7.74Q15.75 7.3 16.25 7.22Z';
    
  }

  // jcode: measured concentric halftone ring, with dots thinning into a clear centre.
  {
    const parts = [];
    const cx=12, cy=12;
    for (let row=0; row<8; row++) for (let col=0; col<8; col++) {
      const x=2.9+col*2.6, y=2.9+row*2.6;
      const dx=x-cx, dy=y-cy, r=Math.hypot(dx,dy);
      if (r<4.2 || r>9.55) continue;
      const d=C(x,y,.9);
      parts.push({ line:(s,b)=>b?'':C(x,y,.25), body:d, fill:(s,b)=>b?C(x,y,1.15):'', solid:d, tone:(row+col)%5===0?2:1 });
    }
    icon({ name: 'jcode', src: 'own', keys: 'jcode, halftone, dots, ring, code, texture, circle, logo', parts });
  }
}




{
  const k = 'M3.8 4.9H6.6V10.5H10.1L12.9 4.9H16L14 9.4L13.6 10.6Q16.6 10.8 16.6 13.4V19.3H13.8V13.2H6.6V19.3H3.8Z', dot = C(19, 6.5, 1.6);
  icon({ name: 'kimi', src: 'own', keys: 'kimi, letter k, monogram, blue dot, ai, mark, tile, logo', parts: [
    { tone: 2, line: k, body: k, solid: k },
    { tone: 2, line: dot, fill: dot, solid: dot }
  ] });
}

{
  const I = 'M9.32 2H14.68Q15.33 2 15.33 2.69V2.91Q15.33 3.34 14.79 3.68L14 3.97Q13.23 4.2 13.23 5.05V18.94Q13.23 19.54 13.99 20.03L14.78 20.31Q15.33 20.65 15.33 21.08V21.31Q15.33 22 14.67 22H9.31Q8.67 22 8.67 21.31V21.09Q8.67 20.66 9.21 20.32L10 20.03Q10.73 19.8 10.73 18.94V5.06Q10.73 4.2 10 3.97L9.21 3.68Q8.67 3.34 8.67 2.91V2.69Q8.67 2 9.32 2Z';
  icon({ name: 'inflection-ai', src: 'own', keys: 'inflection, letter i, serif, type, pillar, slab, ai, logo', parts: [
    { tone: 2, line: I, body: I, solid: I }
  ] });
}
