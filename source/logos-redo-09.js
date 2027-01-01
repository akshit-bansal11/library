/* Redrawn logos (batch redo-09): react-query, redwoodjs, rsbuild, rspack, rust, rxjs. */

{ /* react-query: six rotational petals around a central flat-topped hexagon */
  const rot = (x, y, deg) => {
    const a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
    return [n(12 + x * c - y * s), n(12 + x * s + y * c)];
  };
  const pt = (x, y, deg) => { const [px, py] = rot(x, y, deg); return `${px} ${py}`; };
  const petal = (p1, c1, p2, c2, p3, c3) => deg =>
    `M${pt(p1[0], p1[1], deg)}Q${pt(c1[0], c1[1], deg)} ${pt(p2[0], p2[1], deg)}` +
    `Q${pt(c2[0], c2[1], deg)} ${pt(p3[0], p3[1], deg)}Q${pt(c3[0], c3[1], deg)} ${pt(p1[0], p1[1], deg)}Z`;
  const hex = (r, rad) => P([...Array(6)].map((_, i) => rot(r, 0, i * 60)), rad);

  const pLine = petal([6.4, -1.8], [9.15, -1.3], [9.15, .2], [9.15, 1.9], [4.5, 2], [4.9, .1]);
  const pBold = petal([6.8, -1.5], [8.8, -2.1], [8.8, .2], [8.8, 2.5], [4.8, 1.4], [5.4, 0]);
  const pSolid = petal([6.3, -2.5], [9.9, -2], [9.9, .2], [9.9, 2.5], [3.6, 2.6], [4.5, .1]);

  const petals = fn => [0, 60, 120, 180, 240, 300].map(fn).join('');
  const hLine = (s, b) => b ? '' : hex(2.8, s ? 0 : .45);
  const hBoldFill = (s, b) => b ? hex(3.1, s ? 0 : .5) : '';

  icon({
    name: 'react-query',
    src: 'own',
    keys: 'react, query, tanstack, atom, petals, hexagon, state, async, cache, code',
    parts: [
      {
        style: 'line',
        line: (s, b) => petals(b ? pBold : pLine),
        body: (s, b) => petals(b ? pBold : pLine)
      },
      { style: 'line', tone: 2, line: hLine, fill: hBoldFill, body: s => hex(2.8, s ? 0 : .45) },
      { style: 'solid', solid: petals(pSolid) },
      { style: 'solid', tone: 2, solid: s => hex(3.55, s ? 0 : .55) }
    ]
  });
}

{ /* redwoodjs: pinecone lattice of 9 rounded scales (1-2-3-2-1) */
  const scale = (pts, r) => s => P(pts, s ? 0 : r);
  const mirrorPts = pts => pts.map(([x, y]) => [n(24 - x), y]);

  /* Central column (top, center, bottom = tone 2); side scales & wings (tone 1) */
  const topLine = (s, b) => scale(b ? [[12, 2.65], [14.7, 4.3], [12, 5.85], [9.3, 4.3]] : [[12, 2.65], [15.65, 4.6], [12, 7.05], [8.35, 4.6]], s ? 0 : .5)(s);
  const topSolid = scale([[12, 2], [16.4, 4.4], [12, 7.6], [7.6, 4.4]], .6);

  const midLine = (s, b) => scale(b ? [[12, 10.3], [14.7, 12], [12, 13.7], [9.3, 12]] : [[12, 9.35], [15.2, 11.95], [12, 14.75], [8.8, 11.95]], s ? 0 : .5)(s);
  const midSolid = scale([[12, 8.95], [15.85, 11.9], [12, 15.45], [8.15, 11.9]], .6);

  const botLine = (s, b) => scale(b ? [[12, 18.15], [14.7, 19.7], [12, 21.35], [9.3, 19.7]] : [[12, 17.15], [15.5, 19.15], [12, 21.35], [8.5, 19.15]], s ? 0 : .5)(s);
  const botSolid = scale([[12, 16.8], [16.1, 18.85], [12, 22], [7.9, 18.85]], .6);

  const r2PtsL = b => b ? [[5.6, 6.7], [8.3, 8.25], [5.6, 9.8], [3.5, 8.25]] : [[7.1, 6.1], [10.0, 8.4], [7.0, 10.65], [4.35, 8.35]];
  const r2SolidL = [[7.1, 5.5], [10.7, 8.4], [7.0, 11.2], [3.65, 8.4]];

  const r4PtsL = b => b ? [[5.6, 14.2], [8.3, 15.75], [5.6, 17.3], [3.5, 15.75]] : [[6.95, 13.35], [10.0, 15.6], [6.0, 17.9], [4.4, 15.45]];
  const r4SolidL = [[6.95, 12.7], [10.7, 15.6], [5.8, 18.6], [3.65, 15.45]];

  const wingLineL = [[3.4, 10.45], [5.3, 11.95], [2.9, 13.3]];
  const wingFillL = [[2.5, 11.1], [3.8, 12], [2.1, 12.9]];
  const wingSolidL = [[3.65, 10.2], [5.75, 11.95], [2.8, 13.55]];

  const pairLine = (ptsFn, r) => [false, true].map(flip => ({
    style: 'line',
    line: (s, b) => { const p = ptsFn(b); return scale(flip ? mirrorPts(p) : p, s ? 0 : r)(s); },
    body: (s, b) => { const p = ptsFn(b); return scale(flip ? mirrorPts(p) : p, s ? 0 : r)(s); }
  }));
  const pairSolid = (pts, r, tone = 1) => [false, true].map(flip => ({
    style: 'solid',
    tone,
    solid: scale(flip ? mirrorPts(pts) : pts, r)
  }));
  const wingPair = [false, true].map(flip => {
    const tr = p => flip ? mirrorPts(p) : p;
    return [
      { style: 'line', fill: (s, b) => scale(tr(b ? wingFillL : wingLineL), s ? 0 : .4)(s) },
      { style: 'solid', solid: scale(tr(wingSolidL), .45) }
    ];
  }).flat();

  icon({
    name: 'redwoodjs',
    src: 'own',
    keys: 'redwood, redwoodjs, pinecone, scales, diamond, framework, jamstack, react, fullstack, code',
    parts: [
      ...pairLine(r2PtsL, .5),
      ...pairLine(r4PtsL, .5),
      ...wingPair,
      { style: 'line', tone: 2, line: topLine, body: topLine },
      { style: 'line', tone: 2, line: midLine, body: midLine },
      { style: 'line', tone: 2, line: botLine, body: botLine },
      ...pairSolid(r2SolidL, .55),
      ...pairSolid(r4SolidL, .55),
      { style: 'solid', tone: 2, solid: topSolid },
      { style: 'solid', tone: 2, solid: midSolid },
      { style: 'solid', tone: 2, solid: botSolid }
    ]
  });
}

{ /* rsbuild: crab mascot holding a lightning-bolt hammer */
  const oval = (x, y, rx, ry) => `M${n(x - rx)} ${y}a${rx} ${ry} 0 1 0 ${n(2 * rx)} 0a${rx} ${ry} 0 1 0 ${n(-2 * rx)} 0Z`;
  const eyeHole = (x, y, r) => `M${n(x - r)} ${y}a${r} ${r} 0 1 1 ${n(2 * r)} 0a${r} ${r} 0 1 1 ${n(-2 * r)} 0Z`;

  const hammerPoly = (b, solid) => s => P(
    solid || b ? [[5.7, 2.7], [11.3, 3.8], [11.0, 7.1], [5.5, 7.1], [4.4, 6.1], [4.7, 3.4]]
      : [[6.1, 3.4], [10.6, 4.3], [10.4, 6.4], [6.0, 6.4], [5.2, 5.8], [5.3, 4.1]],
    s ? 0 : .3
  );
  const boltHammer = s => P([[8.6, 4.0], [7.2, 5.2], [8.3, 5.3], [7.7, 6.5], [9.5, 5.2], [8.4, 5.1]], s ? 0 : .15);
  const boltHammerSm = s => P([[8.4, 4.3], [7.4, 5.1], [8.2, 5.2], [7.8, 6.0], [9.0, 5.1], [8.3, 5.0]], s ? 0 : .1);
  const boltHead = s => P([[16.9, 5.4], [11.9, 8.5], [14.5, 8.9], [14.0, 10.4], [17.3, 7.8], [15.1, 7.5]], s ? 0 : .25);
  const cape = s => P([[3.6, 17.6], [5.1, 18.2], [2.4, 19.5]], s ? 0 : .3);

  const clawSolid = 'M6.7 8.0Q2.0 8.0 2.0 12.7Q2.0 17.4 6.7 17.4Q9.4 17.4 10.8 14.1Q11.1 13.3 10.3 13.1L7.6 13.0Q6.5 12.9 6.7 12.0Q6.9 11.3 7.8 11.3L10.5 11.3Q11.4 11.3 11.1 10.4Q10.0 8.0 6.7 8.0Z';
  const clawLine = (s, b) => b
    ? 'M6.7 9.25Q3.25 9.25 3.25 12.7Q3.25 16.15 6.7 16.15Q8.5 16.15 9.5 14.2L7.2 13.9Q5.6 13.7 5.8 12.2Q6.0 10.5 7.7 10.4L9.7 10.3Q8.8 9.25 6.7 9.25Z'
    : 'M6.7 8.75Q2.75 8.75 2.75 12.7Q2.75 16.65 6.7 16.65Q8.9 16.65 10.1 13.9L7.4 13.7Q5.8 13.5 6.0 12.0Q6.2 10.6 7.8 10.6L10.2 10.6Q9.2 8.75 6.7 8.75Z';

  const bodySolid = 'M8.5 14.7Q12.8 13.5 17.0 14.7Q17.9 17.1 16.4 19.0Q12.8 20.2 9.1 19.0Q7.6 17.1 8.5 14.7Z' +
    'M11.9 16.0Q13.1 17.0 14.3 16.0L14.3 16.9Q13.1 17.9 11.9 16.9Z';
  const bodyLine = (s, b) => b
    ? 'M9.6 15.8Q12.8 14.9 16.0 15.8Q16.7 17.1 15.4 18.1Q12.8 19.0 10.2 18.1Q8.9 17.1 9.6 15.8Z'
    : 'M9.2 15.5Q12.8 14.4 16.4 15.5Q17.2 17.1 15.9 18.5Q12.8 19.5 9.7 18.5Q8.4 17.1 9.2 15.5Z';

  const rClaw = 'M20.2 12.4Q22.1 12.4 22.1 14.2L20.3 14.5Q19.8 14.8 20.3 15.1L22.0 15.4Q21.4 16.8 20.1 16.8Q18.7 16.8 18.7 14.6Q18.7 12.4 20.2 12.4Z';
  const legs = s => [
    [[6.3, 18.3], [7.3, 18.5], [5.9, 19.6]],
    [[7.7, 19.7], [8.8, 19.8], [7.1, 21.0]],
    [[9.7, 20.5], [10.9, 20.6], [9.4, 21.9]],
    [[14.9, 20.6], [16.1, 20.5], [16.5, 21.9]],
    [[16.8, 19.8], [17.8, 19.3], [18.5, 20.8]],
    [[18.0, 18.4], [18.9, 17.8], [19.9, 19.1]]
  ].map(p => P(p, s ? 0 : .25)).join('');

  const eyes = oval(11.9, 12.0, 1.25, 1.65) + eyeHole(11.55, 11.55, .45) +
               oval(15.5, 12.3, 1.25, 1.65) + eyeHole(15.15, 11.85, .45);

  icon({
    name: 'rsbuild',
    src: 'own',
    keys: 'rsbuild, rspack, crab, hammer, lightning, bundler, build, rust, web, code',
    parts: [
      { style: 'line', line: clawLine, body: clawLine },
      { style: 'line', line: bodyLine, body: bodyLine },
      { style: 'line', line: (s, b) => b ? '' : 'M12.0 16.6Q13.1 17.4 14.2 16.6' },
      { style: 'line', fill: rClaw },
      { style: 'line', fill: legs },
      { style: 'line', tone: 2, line: (s, b) => b ? '' : hammerPoly(false, false)(s), body: s => hammerPoly(false, false)(s), fill: (s, b) => b ? hammerPoly(true, false)(s) + boltHammer(s) : boltHammerSm(s) },
      { style: 'line', tone: 2, line: (s, b) => b ? L([7.8, 7.1], [7.8, 8.0]) : L([7.8, 6.4], [7.8, 8.75]) },
      { style: 'line', tone: 2, fill: boltHead },
      { style: 'line', tone: 2, fill: cape },
      { style: 'line', tone: 2, fill: eyes },
      { style: 'solid', solid: clawSolid + bodySolid + rClaw + legs(false) },
      { style: 'solid', tone: 2, solid: s => hammerPoly(false, true)(s) + boltHammer(s) + box(7.1, 7.1, 8.5, 8.0) + boltHead(s) + cape(s) + eyes }
    ]
  });
}

{ /* rspack: crab mascot with raised claw and lightning bolt */
  const oval = (x, y, rx, ry) => `M${n(x - rx)} ${y}a${rx} ${ry} 0 1 0 ${n(2 * rx)} 0a${rx} ${ry} 0 1 0 ${n(-2 * rx)} 0Z`;
  const eyeHole = (x, y, r) => `M${n(x - r)} ${y}a${r} ${r} 0 1 1 ${n(2 * r)} 0a${r} ${r} 0 1 1 ${n(-2 * r)} 0Z`;

  const boltHead = s => P([[18.3, 3.7], [13.4, 6.5], [16.2, 6.9], [15.7, 8.5], [18.9, 5.9], [16.7, 5.6]], s ? 0 : .25);

  const clawSolid = 'M6.8 6.3Q2.0 6.3 2.0 10.9Q2.0 15.5 6.8 15.5Q9.5 15.5 10.9 12.8Q11.2 12.1 10.3 11.9L7.4 11.9Q6.3 11.8 6.5 10.9Q6.7 10.2 7.7 10.2L10.7 10.2Q11.6 10.2 11.3 9.3Q10.1 6.3 6.8 6.3Z';
  const clawLine = (s, b) => b
    ? 'M6.8 7.55Q3.25 7.55 3.25 10.9Q3.25 14.25 6.8 14.25Q8.6 14.25 9.6 12.9L7.1 12.7Q5.5 12.5 5.6 11.0Q5.7 9.3 7.5 9.2L9.8 9.1Q8.9 7.55 6.8 7.55Z'
    : 'M6.8 7.05Q2.75 7.05 2.75 10.9Q2.75 14.75 6.8 14.75Q9.0 14.75 10.1 12.6L7.3 12.6Q5.7 12.4 5.8 11.0Q5.9 9.5 7.6 9.5L10.4 9.5Q9.3 7.05 6.8 7.05Z';

  const bodySolid = 'M10.2 14.2Q14.3 13.0 18.4 14.2Q19.3 16.4 17.8 18.1Q14.3 19.3 10.8 18.1Q9.3 16.4 10.2 14.2Z' +
    'M13.3 15.3Q14.5 16.2 15.7 15.3L15.7 16.2Q14.5 17.1 13.3 16.2Z';
  const bodyLine = (s, b) => b
    ? 'M11.3 15.2Q14.3 14.3 17.1 15.2Q17.8 16.5 16.6 17.4Q14.3 18.2 11.8 17.4Q10.6 16.5 11.3 15.2Z'
    : 'M10.9 14.9Q14.3 13.8 17.7 14.9Q18.6 16.4 17.2 17.6Q14.3 18.6 11.4 17.6Q10.0 16.4 10.9 14.9Z';

  const rClaw = 'M20.7 10.9Q22.2 10.9 22.2 12.6L20.6 13.0Q20.1 13.3 20.6 13.6L22.1 13.9Q21.7 15.2 20.6 15.2Q19.5 15.2 19.5 13.1Q19.5 10.9 20.7 10.9Z';
  const legs = s => [
    [[7.5, 16.6], [8.6, 16.8], [7.1, 17.9]],
    [[8.8, 18.0], [9.9, 18.1], [8.3, 19.4]],
    [[10.6, 19.2], [11.8, 19.3], [10.3, 20.6]],
    [[16.1, 19.3], [17.3, 19.2], [17.6, 20.6]],
    [[17.8, 18.1], [18.8, 17.7], [19.5, 19.1]],
    [[18.9, 16.7], [19.7, 16.2], [20.7, 17.4]]
  ].map(p => P(p, s ? 0 : .25)).join('');

  const eyes = oval(13.6, 10.9, 1.25, 1.65) + eyeHole(13.25, 10.45, .45) +
               oval(17.2, 11.2, 1.25, 1.65) + eyeHole(16.85, 10.75, .45);

  icon({
    name: 'rspack',
    src: 'own',
    keys: 'rspack, crab, lightning, bundler, webpack, rust, build, compiler, web, code',
    parts: [
      { style: 'line', line: clawLine, body: clawLine },
      { style: 'line', line: bodyLine, body: bodyLine },
      { style: 'line', line: (s, b) => b ? '' : 'M13.3 15.9Q14.4 16.7 15.5 15.9' },
      { style: 'line', fill: rClaw },
      { style: 'line', fill: legs },
      { style: 'line', tone: 2, fill: boltHead },
      { style: 'line', tone: 2, fill: eyes },
      { style: 'solid', solid: clawSolid + bodySolid + rClaw + legs(false) },
      { style: 'solid', tone: 2, solid: s => boltHead(s) + eyes }
    ]
  });
}

{ /* rust: 32-tooth gear ring with 5 rivet lugs and slab-serif R */
  const at = (deg, r) => [n(12 + r * Math.cos(deg * Math.PI / 180)), n(12 + r * Math.sin(deg * Math.PI / 180))];
  const hole = (x, y, r) => `M${n(x - r)} ${y}a${r} ${r} 0 1 1 ${n(2 * r)} 0a${r} ${r} 0 1 1 ${n(-2 * r)} 0Z`;

  /* 32 outer teeth for solid */
  const gearOuter = s => {
    const pts = [];
    for (let i = 0; i < 32; i++) {
      const a = i * 11.25 - 90;
      pts.push(at(a - 3.0, 9.05), at(a - 1.2, 10.0), at(a + 1.2, 10.0), at(a + 3.0, 9.05));
    }
    return P(pts, s ? 0 : .18);
  };

  /* 32 small filled teeth for line/thin/bold */
  const teethFill = (s, b) => {
    const r0 = b ? 9.0 : 8.75, r1 = b ? 10.05 : 9.95;
    let d = '';
    for (let i = 0; i < 32; i++) {
      const a = i * 11.25 - 90;
      d += P([at(a - 2.1, r0), at(a - .9, r1), at(a + .9, r1), at(a + 2.1, r0)], s ? 0 : .15);
    }
    return d;
  };

  /* Inner edge of solid gear ring with 5 inward lugs (at -90, -18, 54, 126, 198 deg) */
  const gearInner = s => {
    const pts = [];
    for (let k = 0; k < 5; k++) {
      const a = k * 72 - 90;
      pts.push(at(a - 13, 7.3), at(a - 8, 6.25), at(a, 6.05), at(a + 8, 6.25), at(a + 13, 7.3));
      for (let j = 1; j <= 4; j++) pts.push(at(a + 13 + j * (46 / 5), 7.3));
    }
    return P(pts, s ? 0 : .35);
  };

  const rivets = [0, 1, 2, 3, 4].map(k => {
    const [x, y] = at(k * 72 - 90, 7.6);
    return C(x, y, .55);
  }).join('');

  /* Slab-serif R with counter hole; full size in solid (touches r=7.30 cleanly), 0.76x in line styles */
  const rShape = (k, s) => {
    const m = (x, y) => [n(12 + (x - 12) * k), n(12 + (y - 12) * k)];
    const outer = P([
      m(6.5, 7.2), m(14.3, 7.2), m(16.4, 7.9), m(17.0, 9.5), m(16.5, 11.0), m(15.5, 11.6),
      m(16.6, 12.4), m(16.7, 13.7), m(17.5, 14.0), m(18.4, 13.7), m(18.4, 12.5), m(19.25, 12.5),
      m(18.9, 14.4), m(17.5, 15.9), m(14.8, 15.9), m(13.8, 15.0), m(13.4, 13.5), m(12.6, 12.7),
      m(10.3, 12.7), m(10.3, 14.0), m(12.2, 14.0), m(12.2, 15.9), m(6.1, 15.9), m(5.0, 14.0),
      m(7.0, 14.0), m(7.0, 9.3), m(5.5, 9.3)
    ], s ? 0 : .22);
    const counter = P([m(10.3, 9.3), m(12.8, 9.3), m(13.7, 10.0), m(12.8, 10.7), m(10.3, 10.7)], s ? 0 : .2);
    return outer + counter;
  };

  icon({
    name: 'rust',
    src: 'own',
    keys: 'rust, rustlang, gear, cog, letter r, systems, compiler, cargo, language, code',
    parts: [
      {
        style: 'line',
        line: (s, b) => C(12, 12, b ? 8.0 : 8.5),
        body: C(12, 12, 9.1) + hole(12, 12, 7.2),
        fill: teethFill
      },
      { style: 'line', tone: 2, fill: s => rShape(.76, s) },
      { style: 'solid', solid: s => gearOuter(s) + gearInner(s) + rivets },
      { style: 'solid', tone: 2, solid: s => rShape(1, s) }
    ]
  });
}

{ /* rxjs: curled electric eel / ribbon with dorsal scallops, eye, and flared tail */
  const eyeHole = (x, y, r) => `M${n(x - r)} ${y}a${r} ${r} 0 1 1 ${n(2 * r)} 0a${r} ${r} 0 1 1 ${n(-2 * r)} 0Z`;

  /* Full eel contour for line styles (bold has smooth waves & clean 2-tip tail; thin/line has sharper fins) */
  const eelLine = (s, b) => b
    ? 'M11.6 3.5Q16.2 4.1 19.0 7.9Q19.5 8.6 18.6 9.0Q15.2 9.4 11.7 7.8Q8.4 7.7 7.1 10.7Q6.4 13.7 8.4 16.5' +
      'Q11.8 18.6 16.2 17.0Q18.6 14.6 20.4 12.3Q20.7 12.0 20.5 12.8Q19.2 14.5 17.8 15.5Q19.3 16.2 20.8 16.2' +
      'Q20.2 18.7 17.8 20.1Q13.8 21.9 9.4 20.6Q5.2 19.0 4.2 16.2Q3.2 14.6 3.4 13.0Q2.4 10.8 3.4 8.8' +
      'Q3.2 6.6 5.0 5.5Q6.1 3.7 8.2 3.7Q10.0 2.9 11.6 3.5Z'
    : 'M11.5 2.9Q16.8 3.8 19.6 8.1Q20.0 9.0 18.6 9.5Q15.0 9.9 11.4 8.2Q7.8 8.0 6.8 11.4Q6.0 14.6 8.2 17.2' +
      'Q11.8 19.5 16.4 17.8Q19.1 15.6 21.2 11.7Q21.6 11.2 21.3 12.3Q20.4 14.8 18.8 16.3Q20.2 16.5 21.6 16.1' +
      'Q20.9 18.9 18.3 20.4Q13.8 22.6 9.0 21.1Q4.4 19.4 3.1 15.6Q2.1 13.6 3.1 11.8Q2.0 9.6 3.6 7.8' +
      'Q3.6 5.4 5.8 4.7Q7.4 2.5 9.9 2.9Q10.9 2.6 11.5 2.9Z';

  /* Split solid into upper head+dorsal (tone 2) and lower body+tail (tone 1) along natural curve */
  const solidTop = 'M11.6 2.5Q17.2 3.5 19.9 8.2Q20.3 9.3 18.6 9.9Q14.8 10.4 11.2 8.4Q7.8 8.3 7.2 11.4' +
    'Q5.1 12.8 3.2 15.4Q2.0 13.4 3.0 11.5Q1.8 9.2 3.5 7.4Q3.5 4.9 5.9 4.2Q7.6 2.0 10.1 2.4Q11.0 2.1 11.6 2.5Z' +
    eyeHole(14.3, 6.2, .55);

  const solidBot = 'M3.2 15.4Q5.1 12.8 7.2 11.4Q6.5 14.9 8.8 17.5Q12.2 19.8 16.8 18.0Q19.5 15.6 21.6 11.2' +
    'Q22.1 10.7 21.8 12.1Q20.9 14.9 19.2 16.5Q20.6 16.7 21.9 16.0Q21.2 19.1 18.4 20.8Q13.7 23.0 8.6 21.4' +
    'Q4.3 19.6 3.2 15.4Z';

  icon({
    name: 'rxjs',
    src: 'own',
    keys: 'rxjs, reactive, observable, stream, eel, ribbon, async, rx, javascript, code',
    parts: [
      { style: 'line', line: eelLine, body: eelLine },
      { style: 'line', tone: 2, fill: (s, b) => C(14.3, 6.3, b ? .5 : .55) },
      { style: 'solid', solid: solidBot },
      { style: 'solid', tone: 2, solid: solidTop }
    ]
  });
}
