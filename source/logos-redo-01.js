/* Redrawn logos: exact 24-grid geometry, 16 still styles. */

{ /* elysiajs: arctic fox curled in a moon disc, two ears, closed eye, curled tail */
  const foxLine = (s, b) => {
    const ears = b
      ? 'L6.0 4.0Q6.1 3.4 6.5 3.7L7.9 4.7L8.9 3.1Q9.2 2.6 9.6 3.0'
      : (s ? 'L5.9 3.6Q6.0 3.1 6.3 3.4L7.9 4.3L8.8 2.7Q9.1 2.2 9.5 2.7'
        : 'L5.9 3.5Q6.0 3.0 6.3 3.4L7.9 4.3L8.8 2.6Q9.1 2.1 9.5 2.7');
    const back = b
      ? 'M4.9 18.9C3.0 16.2 2.9 12.3 4.8 9.7Q4.7 9.0 5.7 8.4Q6.1 7.5 6.8 6.8Q6.3 5.5 6.0 4.0'
      : 'M4.8 19.1C2.6 16.3 2.5 12.2 4.6 9.5L4.2 9.0L5.4 8.7Q5.9 7.5 6.8 6.8Q6.2 5.4 5.9 3.5';
    const face = b
      ? 'Q12.6 4.4 13.8 6.4Q14.3 7.4 15.5 8.5Q14.2 9.5 12.2 9.7L12.4 11.9Q8.4 13.5 4.9 18.9Z'
      : 'Q12.7 4.2 13.9 6.3Q14.4 7.3 15.9 8.6Q14.5 9.6 12.2 9.7L12.4 11.9Q8.4 13.5 4.8 19.1Z';
    return back + ears + face;
  };
  const tailStroke = (s, b) => b
    ? 'M12.4 11.9C15.9 11.1 19.3 12.6 19.4 16.0C19.5 18.3 18.4 20.1 17.1 20.9Q16.6 21.2 16.9 20.4C17.4 19.0 17.0 18.1 15.8 18.3C14.2 18.6 12.4 20.2 9.6 20.5C7.4 20.7 5.8 20.0 4.9 18.9'
    : 'M12.4 11.9C16.0 11.0 19.5 12.6 19.7 16.1C19.8 18.5 18.6 20.4 17.2 21.4Q16.7 21.8 17.0 20.9C17.6 19.3 17.2 18.4 16.0 18.5C14.3 18.7 12.5 20.3 9.6 20.7C7.4 20.9 5.7 20.1 4.8 19.1';
  const tailBody = (s, b) => tailStroke(s, b) + 'Q8.4 13.5 12.4 11.9Z';
  const moonArc = (s, b) => b
    ? 'M10.5 3.3A9.3 9.3 0 0 1 19.3 17.4'
    : 'M10.4 3.0A9.6 9.6 0 0 1 19.6 17.7';
  const moonBody = (s, b) => moonArc(s, b) + (b
    ? 'C19.3 13.6 16.2 11.2 12.4 11.9L12.2 9.7Q14.2 9.5 15.5 8.5Q14.3 7.4 13.8 6.4Q12.6 4.4 10.5 3.3Z'
    : 'C19.5 13.6 16.2 11.1 12.4 11.9L12.2 9.7Q14.5 9.6 15.9 8.6Q14.4 7.3 13.9 6.3Q12.7 4.2 10.4 3.0Z');

  /* solid paths */
  const solidFox = s => {
    const tips = s ? 'L5.7 3.0L7.9 4.1L9.1 2.0' : 'Q5.8 2.9 6.2 3.2L7.9 4.1L8.9 2.4Q9.1 2.0 9.5 2.4';
    const snout = s ? 'Q12.6 3.9 13.9 6.2Q14.4 7.3 16.3 8.6Q14.6 9.6 12.2 9.7'
      : 'Q12.6 3.9 13.9 6.2Q14.4 7.3 16.1 8.4Q16.4 8.6 16.0 8.8Q14.4 9.6 12.2 9.7';
    const outer = `M12.4 11.9Q8.2 13.5 4.8 19.3C2.4 16.4 2.2 12.0 4.4 9.3L4.0 8.8L5.3 8.5Q5.8 7.3 6.7 6.5Q6.0 5.0 5.7 3.5${tips}${snout}Z`;
    const inner = 'M11.3 10.9Q7.6 12.4 4.8 17.0C3.8 14.8 4.0 12.1 5.6 10.2Q6.8 9.2 7.8 7.6Q7.3 6.2 7.1 4.9L8.2 5.4L9.3 3.7Q12.0 4.6 13.4 6.5Q13.9 7.5 14.6 8.3Q13.0 9.0 11.2 9.0Z';
    const eye = 'M10.0 5.6C10.4 6.5 11.2 7.0 12.2 6.9C11.8 6.1 11.0 5.7 10.0 5.6Z';
    return outer + inner + eye;
  };
  const solidMoon = 'M10.3 2.8A9.9 9.9 0 0 1 20.4 17.2C19.6 13.2 16.4 10.3 12.4 10.9L12.2 9.7Q14.6 9.6 16.3 8.6Q14.4 7.3 13.9 6.2Q12.6 3.9 10.3 2.8Z';
  const solidTail = 'M12.7 12.7C15.9 11.8 19.2 13.2 19.2 16.5C19.3 18.8 18.2 20.8 16.8 22.0C17.6 20.0 17.4 18.7 16.3 18.7C14.5 18.7 12.5 20.4 9.6 20.8C7.5 21.0 6.2 20.2 5.6 19.3Q8.6 14.5 12.7 12.7Z';

  icon({
    name: 'elysiajs', src: 'own', keys: 'elysia, fox, arctic, curl, crescent, moon, web, framework, typescript',
    parts: [
      { style: 'line', tone: 1, line: tailStroke, body: tailBody },
      { style: 'line', tone: 2, line: foxLine },
      { style: 'line', tone: 2, line: moonArc, body: moonBody },
      { style: 'line', tone: 2, line: (s, b) => b ? '' : 'M10.3 5.8Q11.1 6.8 12.2 6.8', fill: (s, b) => b ? 'M10.0 5.6C10.4 6.5 11.2 7.0 12.2 6.9C11.8 6.1 11.0 5.7 10.0 5.6Z' : '' },
      { style: 'solid', tone: 1, solid: solidTail },
      { style: 'solid', tone: 2, solid: solidFox },
      { style: 'solid', tone: 2, solid: solidMoon }
    ]
  });
}

{ /* hugo: four pointy-top hexagons in a horizontal row spelling H U G O */
  const cxs = [3.75, 9.25, 14.75, 20.25];
  const hex = (cx, w, h, r) => P([[cx, 12 - h], [cx + w, 12 - h / 2], [cx + w, 12 + h / 2], [cx, 12 + h], [cx - w, 12 + h / 2], [cx - w, 12 - h / 2]], r);
  const letter = (i, cx, lw, lh, t, s) => {
    const cy = 12, ht = n(t / 2);
    if (i === 0) { /* H */
      return `M${n(cx - lw)} ${n(cy - lh)}H${n(cx - lw + t)}V${n(cy - ht)}H${n(cx + lw - t)}V${n(cy - lh)}H${n(cx + lw)}V${n(cy + lh)}H${n(cx + lw - t)}V${n(cy + ht)}H${n(cx - lw + t)}V${n(cy + lh)}H${n(cx - lw)}Z`;
    }
    if (i === 1) { /* U */
      if (s) return `M${n(cx - lw)} ${n(cy - lh)}H${n(cx - lw + t)}V${n(cy + lh - t)}H${n(cx + lw - t)}V${n(cy - lh)}H${n(cx + lw)}V${n(cy + lh)}H${n(cx - lw)}Z`;
      const ir = n(lw - t), b = n(cy + lh - lw);
      return `M${n(cx - lw)} ${n(cy - lh)}H${n(cx - lw + t)}V${b}A${ir} ${ir} 0 0 0 ${n(cx + lw - t)} ${b}V${n(cy - lh)}H${n(cx + lw)}V${b}A${lw} ${lw} 0 0 1 ${n(cx - lw)} ${b}Z`;
    }
    if (i === 2) { /* G */
      if (s) return `M${n(cx + lw)} ${n(cy - lh)}V${n(cy - lh + t)}H${n(cx - lw + t)}V${n(cy + lh - t)}H${n(cx + lw - t)}V${n(cy + ht)}H${cx}V${n(cy - ht)}H${n(cx + lw)}V${n(cy + lh)}H${n(cx - lw)}V${n(cy - lh)}Z`;
      const rx = lw, ry = lh, ix = n(lw - t), iy = n(lh - t);
      const a = 0.72, ca = Math.cos(a), sa = Math.sin(a);
      const ox = n(cx + rx * ca), oy = n(cy - ry * sa), jx = n(cx + ix * ca), jy = n(cy - iy * sa);
      const xOut = n(cx + rx * Math.sqrt(1 - (ht / ry) ** 2)), xIn = n(cx + ix * Math.sqrt(1 - (ht / iy) ** 2));
      return `M${ox} ${oy}A${rx} ${ry} 0 1 0 ${xOut} ${n(cy - ht)}H${cx}V${n(cy + ht)}H${xIn}A${ix} ${iy} 0 1 1 ${jx} ${jy}Z`;
    }
    /* O */
    if (s) return box(cx - lw, cy - lh, cx + lw, cy + lh) + box(cx - lw + t, cy - lh + t, cx + lw - t, cy + lh - t);
    const ix = n(lw - t), iy = n(lh - t);
    return `M${n(cx - lw)} ${cy}A${lw} ${lh} 0 1 0 ${n(cx + lw)} ${cy}A${lw} ${lh} 0 1 0 ${n(cx - lw)} ${cy}Z` +
      `M${n(cx - ix)} ${cy}A${ix} ${iy} 0 1 0 ${n(cx + ix)} ${cy}A${ix} ${iy} 0 1 0 ${n(cx - ix)} ${cy}Z`;
  };

  const parts = [];
  cxs.forEach((cx, i) => {
    const tone = i % 2 ? 2 : 1;
    const tileBody = (s, b) => hex(cx, b ? 2.45 : 2.15, b ? 2.85 : 2.5, s ? 0 : 0.45);
    const tileLine = (s, b) => b ? '' : hex(cx, 1.70, 2.05, s ? 0 : 0.35);
    const tileBoldRing = s => hex(cx, 2.5, 2.95, s ? 0 : 0.45) + hex(cx, 0.85, 1.25, s ? 0 : 0.15);
    const glyphLine = (s, b) => b ? letter(i, cx, 0.48, 0.72, 0.25, s) : letter(i, cx, 0.58, 0.82, 0.28, s);
    const solidTile = s => hex(cx, 2.28, 2.65, s ? 0 : 0.45) + letter(i, cx, 0.82, 1.12, 0.42, s);
    parts.push(
      { style: 'line', tone: 2, line: tileLine, body: tileBody, fill: (s, b) => b ? tileBoldRing(s) : '' },
      { style: 'line', tone: 2, fill: glyphLine },
      { style: 'solid', tone, solid: solidTile }
    );
  });

  icon({
    name: 'hugo', src: 'own', keys: 'hugo, static, site, generator, go, hexagons, letters, web',
    parts
  });
}

{ /* logbrew: pixel-art beer mug with puffy foam, left foam drip, handle, three vertical ribs */
  const mugPts = b => {
    const t = b ? 3.25 : 2.75, bt = b ? 20.75 : 21.25, hx = b ? 20.5 : 19.7;
    return [
      [8.6, t], [12.4, t], [12.4, t + 1], [15.1, t + 1], [15.1, t + 2], [17.1, t + 2], [17.1, 5.4],
      [18.0, 5.4], [18.0, 8.4], [16.5, 8.4], [16.5, 10.1], [19.4, 10.1], [19.4, 11.2], [hx, 11.2],
      [hx, 16.4], [19.4, 16.4], [19.4, 17.5], [16.5, 17.5], [16.5, bt], [5.1, bt], [5.1, 8.4],
      [3.7, 8.4], [3.7, 5.4], [5.0, 5.4], [5.0, t + 2], [6.8, t + 2], [6.8, t + 1], [8.6, t + 1]
    ];
  };
  const mugLine = (s, b) => {
    const pts = mugPts(b), main = P(pts, s ? 0 : 0.3);
    const side = L([16.5, 10.1], [16.5, 17.5]);
    if (b) return main + side;
    const wave = P([[5.1, 12.0], [7.2, 12.0], [7.2, 9.5], [8.6, 9.5], [8.6, 10.5], [11.4, 10.5], [11.4, 9.4], [14.0, 9.4], [14.0, 10.5], [16.5, 10.5]], s ? 0 : 0.25, false);
    const ribs = [8.1, 10.8, 13.5].map(x => L([x, 13.6], [x, 18.8])).join('');
    return main + side + wave + ribs;
  };
  const boldFill = s => {
    const wave = P([[5.4, 11.5], [6.7, 11.5], [6.7, 9.0], [9.1, 9.0], [9.1, 10.0], [10.9, 10.0], [10.9, 8.9], [14.5, 8.9], [14.5, 10.0], [16.2, 10.0],
      [16.2, 11.1], [13.4, 11.1], [13.4, 10.0], [12.0, 10.0], [12.0, 11.1], [8.0, 11.1], [8.0, 10.1], [7.8, 10.1], [7.8, 12.6], [5.4, 12.6]], s ? 0 : 0.2);
    const ribs = [7.55, 10.25, 12.95].map(x => box(x, 13.5, x + 1.1, 18.9, s ? 0 : 0.25)).join('');
    return wave + ribs;
  };
  const beerBody = (s, b) => P([[5.4, 12.1], [7.3, 12.1], [7.3, 9.6], [8.6, 9.6], [8.6, 10.6], [11.4, 10.6], [11.4, 9.5], [14.0, 9.5], [14.0, 10.6], [16.2, 10.6], [16.2, b ? 20.5 : 21.0], [5.4, b ? 20.5 : 21.0]], s ? 0 : 0.2);

  /* solid paths */
  const solidOuter = s => {
    const r = s ? 0 : 0.25;
    const outer = P([[8.4, 2.0], [12.6, 2.0], [12.6, 3.0], [15.4, 3.0], [15.4, 4.0], [17.4, 4.0], [17.4, 5.0],
      [18.4, 5.0], [18.4, 8.8], [16.9, 8.8], [16.9, 9.6], [20.2, 9.6], [20.2, 10.4], [21.1, 10.4],
      [21.1, 17.2], [20.2, 17.2], [20.2, 18.0], [16.9, 18.0], [16.9, 22.0], [4.7, 22.0], [4.7, 8.8],
      [3.1, 8.8], [3.1, 5.0], [4.6, 5.0], [4.6, 4.0], [6.6, 4.0], [6.6, 3.0], [8.4, 3.0]], r);
    const foamHole = P([[8.4, 3.1], [12.6, 3.1], [12.6, 4.1], [15.4, 4.1], [15.4, 5.1], [17.2, 5.1], [17.2, 7.8],
      [15.8, 7.8], [15.8, 9.8], [13.9, 9.8], [13.9, 8.8], [11.3, 8.8], [11.3, 9.8], [8.5, 9.8],
      [8.5, 8.8], [7.0, 8.8], [7.0, 11.4], [5.8, 11.4], [5.8, 7.8], [4.2, 7.8], [4.2, 5.1], [6.6, 5.1], [6.6, 4.1], [8.4, 4.1]], r);
    const mugHole = P([[5.8, 12.5], [7.9, 12.5], [7.9, 9.9], [8.5, 9.9], [8.5, 10.9], [11.3, 10.9], [11.3, 9.9], [13.9, 9.9], [13.9, 10.9], [15.8, 10.9], [15.8, 20.9], [5.8, 20.9]], r);
    const handleHole = P([[17.0, 10.9], [19.4, 10.9], [19.4, 16.7], [17.0, 16.7]], r);
    return outer + foamHole + mugHole + handleHole;
  };
  const solidBeer = s => P([[5.8, 12.5], [7.9, 12.5], [7.9, 9.9], [8.5, 9.9], [8.5, 10.9], [11.3, 10.9], [11.3, 9.9], [13.9, 9.9], [13.9, 10.9], [15.8, 10.9], [15.8, 20.9], [5.8, 20.9]], s ? 0 : 0.2);
  const solidRibs = s => [7.65, 10.32, 13.0].map(x => box(x, 13.5, x + 0.95, 18.8, s ? 0 : 0.2)).join('');

  icon({
    name: 'logbrew', src: 'own', keys: 'logbrew, beer, mug, pixel, foam, brew, drink, logs',
    parts: [
      { style: 'line', tone: 2, line: mugLine, body: beerBody, fill: (s, b) => b ? boldFill(s) : '' },
      { style: 'solid', tone: 1, solid: (s) => solidBeer(s) + solidRibs(s) },
      { style: 'solid', tone: 2, tones: ['duotone'], solid: solidRibs },
      { style: 'solid', tone: 2, solid: solidOuter }
    ]
  });
}

{ /* lit: faceted four-column origami flame/W with three peaks */
  const lineOuter = (s, b) => {
    const x = b ? [4.95, 8.48, 12, 15.52, 19.05] : [4.65, 8.32, 12, 15.68, 19.35];
    const y = b ? [3.4, 6.9, 10.4, 14.0, 17.6, 20.8] : [2.9, 6.6, 10.3, 14.0, 17.7, 21.1];
    const r = s ? (b ? 0.6 : 0.3) : 0.65;
    return P([[x[0], y[2]], [x[1], y[3]], [x[1], y[1]], [x[2], y[0]], [x[2], y[2]], [x[3], y[1]], [x[3], y[3]], [x[4], y[2]], [x[4], y[4]], [x[3], y[5]], [x[2], y[4]], [x[1], y[5]], [x[0], y[4]]], r);
  };
  const lineInner = (s, b) => {
    if (b) return '';
    const x = [4.65, 8.32, 12, 15.68, 19.35], y = [2.9, 6.6, 10.3, 14.0, 17.7, 21.1];
    return L([x[1], y[3]], [x[1], y[5]]) + L([x[2], y[2]], [x[2], y[4]]) + L([x[3], y[3]], [x[3], y[5]]) + P([[x[0], y[4]], [x[1], y[3]], [x[2], y[2]], [x[3], y[3]]], s ? 0 : 0.3, false);
  };
  const boldInner = s => {
    const x = [4.95, 8.48, 12, 15.52, 19.05], y = [3.4, 6.9, 10.4, 14.0, 17.6, 20.8], t = 0.55;
    const verts = [[x[1], y[3], y[5]], [x[2], y[2], y[4]], [x[3], y[3], y[5]]].map(([vx, yt, yb]) => box(vx - t, yt, vx + t, yb, s ? 0 : 0.2)).join('');
    const diag = P([[x[0], y[4] - 0.7], [x[2], y[2] - 0.78], [x[3], y[3] - 0.78], [x[3], y[3] + 0.78], [x[2], y[2] + 0.78], [x[0] + 0.7, y[4] + 0.5]], s ? 0 : 0.2);
    return verts + diag;
  };
  const litBody = (s, b) => {
    const x = b ? [8.48, 12, 15.52] : [8.32, 12, 15.68], y = b ? [10.4, 14.0, 17.6, 20.8] : [10.3, 14.0, 17.7, 21.1];
    return P([[x[0], y[3]], [x[0], y[1]], [x[1], y[0]], [x[2], y[1]], [x[2], y[3]], [x[1], y[2]]], s ? 0 : 0.3);
  };
  const solidWings = s => {
    const r = s ? 0 : 0.3;
    const left = P([[4, 10], [7.55, 13.55], [7.55, 21.55], [4, 18]], r);
    const peakL = P([[8, 13.36], [8, 6], [12, 2], [12, 5.5], [11.42, 6.08], [11.42, 9.94]], r);
    const peakR = P([[12.32, 9.68], [16, 6], [16, 13.36]], r);
    const right = P([[16.45, 13.55], [20, 10], [20, 18], [16.45, 21.55]], r);
    return left + peakL + peakR + right;
  };
  const solidCore = s => P([[8.45, 21.55], [8.45, 14.19], [12, 10.64], [15.55, 14.19], [15.55, 21.55], [12, 18]], s ? 0 : 0.3);

  icon({
    name: 'lit', src: 'own', keys: 'lit, web, components, flame, diamond, blue, cyan, javascript',
    parts: [
      { style: 'line', tone: 2, line: lineOuter, body: litBody },
      { style: 'line', tone: 2, line: lineInner, fill: (s, b) => b ? boldInner(s) : '' },
      { style: 'solid', tone: 1, solid: solidCore },
      { style: 'solid', tone: 2, solid: solidWings }
    ]
  });
}

{ /* convex: three interlocking crescent blades in 3-fold rotational symmetry */
  const rot = (x, y, deg) => {
    const rad = deg * Math.PI / 180, c = Math.cos(rad), sn = Math.sin(rad);
    return `${n(12 + (x - 12) * c - (y - 12) * sn)} ${n(12 + (x - 12) * sn + (y - 12) * c)}`;
  };
  const rotBlade = (deg, pts, build) => build(pts.map(([x, y]) => rot(x, y, deg)));
  const lineShape = deg => s => rotBlade(deg,
    [[20.6, 14.8], [21.0, 15.4], [20.3, 16.4], [8.8, 20.7], [7.2, 18.4], [7.5, 14.9], [7.4, 14.4], [7.8, 14.9], [11.5, 19.6], [17.5, 18.0]],
    p => s
      ? `M${p[0]}Q${p[1]} ${p[2]}A9.25 9.25 0 0 1 ${p[3]}L${p[5]}Q${p[6]} ${p[7]}C${p[8]} ${p[9]} ${p[0]}Z`
      : `M${p[0]}Q${p[1]} ${p[2]}A9.25 9.25 0 0 1 ${p[3]}Q${p[4]} ${p[6]}C${p[8]} ${p[9]} ${p[0]}Z`
  );
  const boldShape = deg => s => {
    const outer = rotBlade(deg,
      [[21.7, 14.0], [8.5, 21.3], [7.2, 19.0], [6.6, 13.6], [10.4, 17.8], [17.4, 16.4]],
      p => s
        ? `M${p[0]}A10 10 0 0 1 ${p[1]}L${p[2]}L${p[3]}C${p[4]} ${p[5]} ${p[0]}Z`
        : `M${p[0]}A10 10 0 0 1 ${p[1]}Q${p[2]} ${p[3]}C${p[4]} ${p[5]} ${p[0]}Z`
    );
    const hole = rotBlade(deg,
      [[16.8, 17.0], [13.2, 21.4], [9.6, 18.8], [9.3, 17.3], [13.2, 18.0], [15.4, 17.6]],
      p => `M${p[0]}Q${p[1]} ${p[2]}Q${p[3]} ${p[4]}Q${p[5]} ${p[0]}Z`
    );
    return outer + hole;
  };
  const solidShape = deg => s => rotBlade(deg,
    [[21.8, 13.2], [8.1, 21.1], [6.9, 19.9], [6.35, 13.6], [11.5, 20.1], [18.2, 17.8]],
    p => s
      ? `M${p[0]}A9.9 9.9 0 0 1 ${p[1]}L${p[2]}L${p[3]}C${p[4]} ${p[5]} ${p[0]}Z`
      : `M${p[0]}A9.9 9.9 0 0 1 ${p[1]}Q${p[2]} ${p[3]}C${p[4]} ${p[5]} ${p[0]}Z`
  );

  const parts = [];
  [0, 120, 240].forEach((deg, i) => {
    const tone = i === 0 ? 1 : 2;
    const ln = lineShape(deg);
    const bd = boldShape(deg);
    parts.push(
      { style: 'line', tone: 2, line: (s, b) => b ? '' : ln(s), body: (s, b) => b ? bd(s) : ln(s), fill: (s, b) => b ? bd(s) : '' },
      { style: 'solid', tone, solid: solidShape(deg) }
    );
  });

  icon({
    name: 'convex', src: 'own', keys: 'convex, database, backend, sync, swirl, aperture, three, blades',
    parts
  });
}

{ /* exome: two interlaced diagonal orbital X-loops with four open wing pockets */
  const mirrorY = d => d.replace(/(-?\d+\.?\d*)\s+(-?\d+\.?\d*)/g, (_, x, y) => `${x} ${n(24 - +y)}`);
  const backLoop = (s, b) => {
    const p = b ? 3.8 : 3.1, q = b ? 20.2 : 20.9, rx = b ? 9.4 : 9.8, ry = b ? 5.6 : 5.9, bx = b ? 17.7 : 17.3, by = b ? 14.1 : 13.6;
    return `M${rx} ${ry}Q6.5 4.6 ${n(p + 0.5)} ${p}Q${p} ${p} ${p} ${n(p + 0.6)}C5.4 8.8 7.5 11.9 9.7 14.2C13.5 18.0 17.4 19.8 ${n(q - 0.5)} ${q}Q${q} ${q} ${q} ${n(q - 0.5)}C19.6 17.8 18.8 15.8 ${bx} ${by}`;
  };
  const backBody = (s, b) => {
    const p = b ? 3.8 : 3.1, q = b ? 20.2 : 20.9, rx = b ? 9.4 : 9.8, ry = b ? 5.6 : 5.9, bx = b ? 17.7 : 17.3, by = b ? 14.1 : 13.6;
    return `M${p} ${p}Q6.5 4.6 ${rx} ${ry}L7.7 12.0Q5.4 8.5 ${p} ${p}ZM${q} ${q}C19.6 17.8 18.8 15.8 ${bx} ${by}L10.5 14.8C14.2 18.0 17.8 19.8 ${q} ${q}Z`;
  };
  const slashLoop = (s, b) => mirrorY(backLoop(s, b));
  const slashBody = (s, b) => mirrorY(backBody(s, b));

  /* solid paths */
  const solidBack = s => s
    ? 'M2.3 2.3C1.2 3.4 4.3 9.0 9.7 14.3C15.0 19.7 20.6 22.8 21.7 21.7C22.7 20.7 20.8 17.0 17.3 12.9C17.1 13.8 16.8 14.7 16.2 15.4C17.0 16.4 17.7 17.4 18.4 18.4C15.9 16.7 13.5 14.8 11.4 12.6C9.2 10.5 7.3 8.1 5.6 5.6C6.6 6.2 7.6 6.9 8.5 7.7C9.2 7.1 10.0 6.7 10.9 6.5C6.9 3.1 3.3 1.3 2.3 2.3Z'
    : 'M2.6 2.2Q2.1 2.2 2.2 2.7C2.5 5.2 5.4 10.0 9.7 14.3C14.0 18.6 18.8 21.5 21.3 21.8Q21.8 21.8 21.8 21.3C21.5 19.4 19.8 16.3 17.3 12.9C17.1 13.8 16.8 14.7 16.2 15.4C17.0 16.4 17.7 17.4 18.4 18.4C15.9 16.7 13.5 14.8 11.4 12.6C9.2 10.5 7.3 8.1 5.6 5.6C6.6 6.2 7.6 6.9 8.5 7.7C9.2 7.1 10.0 6.7 10.9 6.5C7.4 3.6 4.4 2.2 2.6 2.2Z';
  const solidSlashTop = s => s
    ? 'M9.0 10.2C14.6 4.6 20.5 1.1 21.7 2.3C22.7 3.3 20.8 7.0 17.3 11.1C17.1 10.2 16.8 9.3 16.2 8.6C17.0 7.6 17.7 6.6 18.4 5.6C15.9 7.3 13.5 9.2 11.4 11.4L11.2 12.4Z'
    : 'M9.0 10.2C14.2 5.1 19.0 2.4 21.3 2.2Q21.8 2.2 21.8 2.7C21.5 4.6 19.8 7.7 17.3 11.1C17.1 10.2 16.8 9.3 16.2 8.6C17.0 7.6 17.7 6.6 18.4 5.6C15.9 7.3 13.5 9.2 11.4 11.4L11.2 12.4Z';
  const solidSlashBot = s => s
    ? 'M7.5 12.0C4.1 16.4 1.3 20.7 2.3 21.7C3.3 22.7 6.9 20.9 10.9 17.5C10.0 17.3 9.2 16.9 8.5 16.3C7.6 17.1 6.6 17.8 5.6 18.4C6.8 16.6 8.1 15.0 9.7 14.3Z'
    : 'M7.5 12.0C4.4 15.9 2.4 19.4 2.2 21.3Q2.2 21.8 2.7 21.8C4.4 21.6 7.4 20.4 10.9 17.5C10.0 17.3 9.2 16.9 8.5 16.3C7.6 17.1 6.6 17.8 5.6 18.4C6.8 16.6 8.1 15.0 9.7 14.3Z';

  icon({
    name: 'exome', src: 'own', keys: 'exome, state, manager, x, cross, loops, orange, ribbon, typescript',
    parts: [
      { style: 'line', tone: 1, line: slashLoop, body: slashBody },
      { style: 'line', tone: 2, line: backLoop, body: backBody },
      { style: 'solid', tone: 1, solid: s => solidSlashTop(s) + solidSlashBot(s) },
      { style: 'solid', tone: 2, solid: solidBack }
    ]
  });
}

