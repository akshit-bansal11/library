/* Redrawn logos (batch 04): google-palm, leedlime, jcode, java, julia, godaddy */
{
  /* google-palm: 6 D-shaped palm leaves fanning around (12, 10.91) + vertical stem */
  const mir = (x, y, s, mx = 24) => `${n(s * mx + (1 - 2 * s) * x)} ${n(y)}`;
  const leaf = (x0, y0, x1, y1, r, tip, s, f) => {
    const sw = f ? 1 : 0;
    if (s || !tip) return `M${mir(x0, y0, f)}A${r} ${r} 0 0 ${sw} ${mir(x1, y1, f)}Z`;
    const dx = x1 - x0, dy = y1 - y0, len = Math.hypot(dx, dy), ux = dx / len, uy = dy / len;
    const c1x = x1 - ux * tip, c1y = y1 - uy * tip;
    const ax = x1 - ux * tip * 0.85 - uy * tip * 0.65, ay = y1 - uy * tip * 0.85 + ux * tip * 0.65;
    return `M${mir(x0, y0, f)}A${r} ${r} 0 0 ${sw} ${mir(ax, ay, f)}Q${mir(x1, y1, f)} ${mir(c1x, c1y, f)}Z`;
  };

  const fullLeaf = (k, s, f) => [
    () => leaf(10.9, 9.4, 4.4, 4.2, 4.35, 0.55, s, f),
    () => leaf(11.4, 10.91, 2.2, 10.91, 4.72, 0.55, s, f),
    () => leaf(11.2, 12.3, 5.7, 17.5, 4.1, 0.55, s, f)
  ][k]();

  const lineLeaf = (k, s, f) => [
    () => leaf(10.0, 8.3, 5.0, 4.3, 3.35, 0.45, s, f),
    () => leaf(10.5, 10.3, 2.8, 10.3, 4.1, 0.45, s, f),
    () => leaf(10.4, 12.9, 6.3, 16.8, 3.0, 0.4, s, f)
  ][k]();

  const boldSpine = (k, f) => [
    () => `M${mir(5.3, 4.2, f)}Q${mir(8.2, 4.1, f)} ${mir(9.8, 5.7, f)}`,
    () => `M${mir(3.6, 9.5, f)}Q${mir(6.5, 8.5, f)} ${mir(9.8, 9.5, f)}`,
    () => `M${mir(6.3, 16.0, f)}Q${mir(7.4, 13.7, f)} ${mir(8.9, 13.3, f)}`
  ][k]();

  const stemSolid = s => s
    ? 'M10.6 14.3L12 13L13.4 14.3V20.93H10.6Z'
    : 'M10.6 14.3L12 13L13.4 14.3V19.53A1.4 1.4 0 0 1 12 20.93A1.4 1.4 0 0 1 10.6 19.53Z';
  const stemLine = s => s
    ? 'M10.95 14.5L12 13.5L13.05 14.5V20.43H10.95Z'
    : 'M10.95 14.5L12 13.5L13.05 14.5V19.38A1.05 1.05 0 0 1 12 20.43A1.05 1.05 0 0 1 10.95 19.38Z';
  const stemBold = s => s
    ? 'M10.6 15.2H13.4V20.93H10.6Z'
    : 'M10.6 15.2H13.4V19.53A1.4 1.4 0 0 1 12 20.93A1.4 1.4 0 0 1 10.6 19.53Z';

  const leavesLine = (s, b) => [0, 1, 2].flatMap(k => [0, 1].map(f => (b ? boldSpine(k, f) : lineLeaf(k, s, f)))).join('');
  const leavesBody = s => [0, 1, 2].flatMap(k => [0, 1].map(f => lineLeaf(k, s, f))).join('');
  const leavesSolid = s => [0, 1, 2].flatMap(k => [0, 1].map(f => fullLeaf(k, s, f))).join('');

  icon({
    name: 'google-palm', src: 'own',
    keys: 'google, palm, ai, model, tree, leaves, fronds, gemini, bard, llm',
    parts: [
      { style: 'line', line: leavesLine, body: s => leavesBody(s) },
      { style: 'line', tone: 2, line: (s, b) => b ? '' : stemLine(s), fill: (s, b) => b ? stemBold(s) : '', body: (s, b) => b ? '' : stemLine(s) },
      { style: 'solid', solid: leavesSolid },
      { style: 'solid', tone: 2, solid: stemSolid }
    ]
  });
}

{
  /* leedlime: lime disc with 5-petal central flower and 1 detached petal at 2 o'clock (-30 deg) */
  const rad = d => d * Math.PI / 180;
  const pt = (a, r) => [12 + r * Math.cos(rad(a)), 12 + r * Math.sin(rad(a))];
  const off = (cx, cy, a, d) => [cx + d * Math.cos(rad(a)), cy + d * Math.sin(rad(a))];

  const lobes = [-90, 30, 90, 150, -150];
  let flower = '';
  lobes.forEach((a, i) => {
    const next = lobes[(i + 1) % lobes.length];
    const [cx, cy] = pt(a, 4.75);
    const rb = 1.6;
    const [lx, ly] = off(cx, cy, a - 90, rb);
    const [rx, ry] = off(cx, cy, a + 90, rb);
    const gap = ((next - a + 360) % 360);
    const va = a + gap / 2;
    const rv = gap > 90 ? 0.85 : 2.15;
    const [vx, vy] = pt(va, rv);
    const [c1x, c1y] = off(rx, ry, a + 175, 1.3);
    const [c2x, c2y] = pt(va - (gap > 90 ? 18 : 10), rv + (gap > 90 ? 0.45 : 0.25));
    if (!i) {
      const prevGap = ((a - lobes[lobes.length - 1] + 360) % 360);
      const [pvx, pvy] = pt(a - prevGap / 2, 2.15);
      const [pc1x, pc1y] = pt(a - 10, 2.4);
      const [pc2x, pc2y] = off(lx, ly, a - 175, 1.3);
      flower += `M${n(pvx)} ${n(pvy)}C${n(pc1x)} ${n(pc1y)} ${n(pc2x)} ${n(pc2y)} ${n(lx)} ${n(ly)}`;
    } else {
      const prev = lobes[i - 1];
      const prevGap = ((a - prev + 360) % 360);
      const pva = prev + prevGap / 2;
      const prv = prevGap > 90 ? 0.85 : 2.15;
      const [pc1x, pc1y] = pt(pva + (prevGap > 90 ? 18 : 10), prv + (prevGap > 90 ? 0.45 : 0.25));
      const [pc2x, pc2y] = off(lx, ly, a - 175, 1.3);
      flower += `C${n(pc1x)} ${n(pc1y)} ${n(pc2x)} ${n(pc2y)} ${n(lx)} ${n(ly)}`;
    }
    flower += `A${rb} ${rb} 0 0 1 ${n(rx)} ${n(ry)}`;
    flower += `C${n(c1x)} ${n(c1y)} ${n(c2x)} ${n(c2y)} ${n(vx)} ${n(vy)}`;
  });
  flower += 'Z';

  /* detached 2 o'clock (-30 deg) leaf */
  const da = -30, [dcx, dcy] = pt(da, 4.95), dr = 1.4;
  const [dlx, dly] = off(dcx, dcy, da - 90, dr);
  const [drx, dry] = off(dcx, dcy, da + 90, dr);
  const [dbx, dby] = pt(da, 2.25);
  const [db1x, db1y] = off(dbx, dby, da - 90, 0.42);
  const [db2x, db2y] = off(dbx, dby, da + 90, 0.42);
  const [dtipx, dtipy] = pt(da, 1.85);
  const leaf = `M${n(db1x)} ${n(db1y)}L${n(dlx)} ${n(dly)}A${dr} ${dr} 0 0 1 ${n(drx)} ${n(dry)}L${n(db2x)} ${n(db2y)}Q${n(dtipx)} ${n(dtipy)} ${n(db1x)} ${n(db1y)}Z`;

  const mark = flower + leaf;
  const disc = C(12, 12, 10);
  const ring = (s, b) => C(12, 12, b ? 8.85 : 9.25);

  icon({
    name: 'leedlime', src: 'own',
    keys: 'leedlime, lime, flower, petals, leaf, ai, brand, circle, badge',
    parts: [
      { line: ring, body: ring, solid: disc + mark },
      { tone: 2, style: 'solid', tones: ['duotone'], solid: mark },
      { tone: 2, style: 'line', fill: mark }
    ]
  });
}

{
  /* jcode: halftone circle with off-center upper-right hole and graduated dot sizes */
  const hole = (x, y, r) => `M${n(x - r)} ${y}a${r} ${r} 0 1 1 ${n(2 * r)} 0a${r} ${r} 0 1 1 ${n(-2 * r)} 0Z`;
  const hx = 13.2, hy = 10.5;

  const lineDots = b => {
    let d = '';
    for (let iy = -4; iy <= 4; iy++) for (let ix = -4; ix <= 4; ix++) {
      const x = 12 + ix * 1.75, y = 12 + iy * 1.75;
      const d12 = Math.hypot(x - 12, y - 12), dH = Math.hypot(x - hx, y - hy);
      if (b ? (d12 <= 6.35 && dH >= 5.85) : (d12 <= 7.35 && dH >= 4.95)) {
        const t = Math.max(0, Math.min(1, ((y - 5) / 14) * 0.6 + ((19 - x) / 14) * 0.4));
        const r = b ? 0.42 : +(0.26 + 0.18 * t).toFixed(2);
        d += C(x, y, r);
      }
    }
    return d;
  };

  let solidLight = '', solidDark = '';
  for (let iy = 0; iy < 11; iy++) for (let ix = 0; ix < 11; ix++) {
    const x = 2.5 + ix * 1.9, y = 2.5 + iy * 1.9;
    const d12 = Math.hypot(x - 12, y - 12), dH = Math.hypot(x - hx, y - hy);
    if (d12 <= 9.55 && dH >= 3.4) {
      const t = Math.max(0, Math.min(1, ((y - 3) / 18) * 0.55 + ((20 - x) / 18) * 0.30 + Math.min(1, (dH - 3.4) / 4.5) * 0.25));
      const r = +(0.22 + 0.26 * t).toFixed(2);
      if (r >= 0.38) solidDark += C(x, y, r);
      else solidLight += C(x, y, r);
    }
  }

  const ring = C(12, 12, 9.25) + C(hx, hy, 3.0);
  const ringBody = C(12, 12, 9.25) + hole(hx, hy, 3.0);

  icon({
    name: 'jcode', src: 'own',
    keys: 'jcode, halftone, dots, circle, ring, matrix, ai, code, gradient',
    parts: [
      { style: 'line', line: ring, body: ringBody },
      { style: 'line', tone: 2, fill: (_, b) => lineDots(b) },
      { style: 'solid', solid: solidLight },
      { style: 'solid', tone: 2, solid: solidDark }
    ]
  });
}

{
  /* java: two S-curved steam flames above a 3-ring cup with handle and 2-arc saucer */
  const cupBody = 'M7.2 13.4Q11.4 14.2 15.5 13.5L14.4 18.0Q11.3 18.5 8.4 18.0Z';
  const lineGeo = (_, b) => b
    ? 'M13.8 2.4C14.8 4.6 9.8 6.8 10.7 10.2M16.3 6.1C13.5 7.4 14.6 9.0 14.5 10.3'
    : 'M13.8 2.4C15.2 4.8 9.8 7.5 11.4 11.3M16.4 6.1C12.4 8.2 15.2 10.1 13.8 11.5' +
      'M9.5 12.9C6.0 13.4 6.2 14.3 10.8 14.3C13.5 14.3 15.5 13.8 15.5 13.8' +
      'M8.8 15.2C6.9 15.7 7.5 16.4 11.2 16.4C13.3 16.4 15.0 16.0 15.0 16.0' +
      'M9.2 17.5C7.6 18.0 8.2 18.6 11.3 18.6C13.1 18.6 14.5 18.2 14.5 18.2' +
      'M16.6 13.1C19.4 12.7 19.6 15.6 16.0 16.5' +
      'M7.2 19.3C4.2 19.9 4.8 20.7 11.2 20.7C16.0 20.7 18.8 19.9 17.7 19.3';

  const cupRings = s => {
    const cap = (x0, y0, mx, my) => s ? `L${x0} ${y0}` : `Q${mx} ${my} ${x0} ${y0}`;
    return (
      /* rim (y ~ 13.0..13.95) */
      'M9.5 12.95C6.0 13.35 6.2 14.0 10.8 14.0C13.4 14.0 15.5 13.65 15.5 13.65' +
      cap(15.2, 13.0, 15.6, 13.25) + 'C13.2 13.35 10.4 13.35 9.2 13.25C8.5 13.2 9.5 12.95 9.5 12.95Z' +
      /* mid (y ~ 15.25..16.2) */
      'M8.8 15.25C6.5 15.6 6.8 16.25 11.2 16.25C13.4 16.25 15.0 15.9 15.0 15.9' +
      cap(14.7, 15.25, 15.1, 15.5) + 'C12.8 15.6 10.3 15.6 9.0 15.5C8.4 15.4 8.8 15.25 8.8 15.25Z' +
      /* low (y ~ 17.5..18.45) */
      'M9.2 17.5C7.2 17.85 7.6 18.5 11.3 18.5C13.2 18.5 14.6 18.15 14.6 18.15' +
      cap(14.3, 17.5, 14.7, 17.75) + 'C12.6 17.85 10.4 17.85 9.4 17.75C8.8 17.7 9.2 17.5 9.2 17.5Z' +
      /* handle */
      'M16.6 12.95C19.8 12.35 20.6 15.7 15.9 16.8L16.3 15.9C19.1 15.0 18.6 13.4 16.7 13.6Z' +
      /* upper saucer (y ~ 19.6..20.8) */
      'M7.4 19.6C4.0 20.1 4.6 20.85 11.2 20.85C16.2 20.85 19.2 20.1 17.8 19.5L17.0 19.85C14.8 20.25 9.2 20.25 7.6 19.9C7.0 19.75 7.4 19.6 7.4 19.6Z' +
      /* lower saucer shadow (y ~ 21.95..22.65) */
      'M8.0 22.05C11.6 22.35 17.0 22.05 18.4 21.4C17.8 22.35 12.0 22.85 8.0 22.05Z'
    );
  };

  const lineExtra = (s, b) => b
    ? cupRings(s)
    : 'M8.0 22.05C11.6 22.35 17.0 22.05 18.4 21.4C17.8 22.35 12.0 22.85 8.0 22.05Z';

  const steamSolid = s => s
    ? 'M14.0 2.0C15.9 4.2 12.2 6.4 10.6 8.3C9.6 9.6 10.7 11.1 11.8 12.5L9.7 7.8C11.2 5.9 14.3 4.5 14.0 2.0Z' +
      'M16.5 5.8C12.2 8.0 12.9 9.0 14.0 10.6C15.0 12.0 13.2 13.2 12.6 13.5L12.7 10.5C11.1 8.8 12.2 7.2 16.5 5.8Z'
    : 'M14.0 2.0C16.0 4.2 12.3 6.5 10.7 8.4C9.7 9.7 10.8 11.2 11.9 12.5C9.6 10.9 8.5 9.3 9.7 7.8C11.2 5.9 14.4 4.6 14.0 2.0Z' +
      'M16.5 5.8C12.2 8.0 12.9 9.0 14.0 10.6C15.0 12.0 13.2 13.2 12.6 13.5C13.8 12.4 13.7 11.5 12.7 10.5C11.1 8.8 12.2 7.2 16.5 5.8Z';

  icon({
    name: 'java', src: 'own',
    keys: 'java, coffee, cup, steam, saucer, jvm, oracle, code, language',
    parts: [
      { style: 'line', body: cupBody },
      { style: 'line', line: lineGeo, fill: lineExtra },
      { style: 'solid', solid: cupRings },
      { style: 'solid', tone: 2, solid: steamSolid }
    ]
  });
}

{
  /* julia: lowercase 'julia' wordmark with 1 dot over j and 3-dot triangle over i/a */
  const dotPts = [[4.9, 8.0], [15.8, 8.0], [18.9, 8.0], [17.35, 5.3]];
  const dotsLine = dotPts.map(([x, y]) => C(x, y, 0.85)).join('');
  const dotsSolid = [[4.9, 8.1], [16.1, 8.1], [19.1, 8.1], [17.6, 5.5]].map(([x, y]) => C(x, y, 1.02)).join('');

  const lineWord = 'M3.8 10.9L4.9 10.6V16.4C4.9 17.7 3.8 18.2 2.5 17.7' +
    'M7.2 10.6V14.6A1.55 1.45 0 0 0 10.3 14.6V10.6M10.3 14.6V16.0' +
    'M12.0 8.2L12.8 7.9V16.0' +
    'M14.5 10.9L15.2 10.6V16.0' +
    'M17.7 11.4C18.5 10.5 20.8 10.5 20.8 12.1V16.0M20.8 13.1C19.2 13.1 17.5 13.6 17.5 14.8C17.5 15.8 18.9 16.2 20.8 15.3';

  const boldWord = s => {
    const r = s ? 0 : 0.35;
    return (
      /* j */
      (s
        ? 'M3.7 10.9L5.25 10.5V16.2C5.25 17.7 4.4 18.5 3.1 18.5H2.2V17.1H3.0C3.5 17.1 3.7 16.7 3.7 16.1Z'
        : 'M3.7 10.9L5.25 10.5V16.2C5.25 17.8 4.3 18.6 3.0 18.6C2.35 18.6 1.95 18.2 1.95 17.7C1.95 17.2 2.35 16.9 2.75 16.9C3.3 16.9 3.7 16.7 3.7 16.0Z') +
      /* u */
      'M6.3 10.6H7.85V14.2C7.85 14.8 8.2 15.0 8.6 15.0C9.0 15.0 9.35 14.7 9.35 14.2V10.6H10.9V16.1H9.35V15.5C8.95 16.0 8.4 16.2 7.8 16.2C6.9 16.2 6.3 15.5 6.3 14.3Z' +
      /* l */
      'M11.9 8.2L13.45 7.8V16.1H11.9Z' +
      /* i */
      'M14.45 10.9L16.0 10.5V16.1H14.45Z' +
      /* a */
      'M17.2 11.4C17.8 10.7 18.6 10.5 19.5 10.5C20.9 10.5 21.6 11.2 21.6 12.3V16.1H20.05V15.6C19.6 16.0 19.0 16.2 18.3 16.2C17.4 16.2 16.8 15.6 16.8 14.7C16.8 13.7 17.6 13.1 19.4 12.7L20.05 12.55V12.2C20.05 11.8 19.7 11.6 19.2 11.6C18.7 11.6 18.4 11.8 18.2 12.2Z' +
      box(18.3, 13.7, 19.9, 15.0, r)
    );
  };

  const solidWord = s => (
    /* j */
    (s
      ? 'M4.0 11.0L5.8 10.5V16.2C5.8 17.8 4.8 18.6 3.3 18.6H2.1V17.1H3.2C3.8 17.1 4.0 16.7 4.0 16.1Z'
      : 'M4.0 11.0L5.8 10.5V16.2C5.8 17.8 4.7 18.6 3.3 18.6C2.4 18.6 2.0 18.2 2.0 17.7C2.0 17.3 2.3 17.0 2.7 17.0C3.2 17.0 3.3 17.6 3.7 17.6C3.9 17.6 4.0 17.2 4.0 16.5Z') +
    /* u */
    'M6.7 10.6H8.45V14.3C8.45 14.8 8.75 15.1 9.1 15.1C9.5 15.1 9.75 14.8 9.75 14.3V10.6H11.5V16.2H9.75V15.6C9.3 16.1 8.75 16.3 8.15 16.3C7.25 16.3 6.7 15.6 6.7 14.4Z' +
    /* l */
    'M12.4 8.2L14.15 7.7V16.2H12.4Z' +
    /* i */
    'M15.05 10.9L16.8 10.5V16.2H15.05Z' +
    /* a */
    'M17.9 11.3C18.5 10.7 19.3 10.5 20.1 10.5C21.3 10.5 22.0 11.2 22.0 12.3V16.2H20.25V15.7C19.8 16.1 19.2 16.3 18.6 16.3C17.8 16.3 17.3 15.7 17.3 14.8C17.3 13.8 18.1 13.2 19.6 12.8L20.25 12.5V12.2C20.25 11.8 19.95 11.5 19.45 11.5C18.95 11.5 18.65 11.8 18.5 12.2Z' +
    (s ? box(18.85, 13.6, 20.25, 15.1) : 'M18.85 14.6C18.85 14.0 19.45 13.65 20.25 13.5V14.8C19.85 15.1 19.4 15.3 19.15 15.3C18.95 15.3 18.85 15.0 18.85 14.6Z')
  );

  icon({
    name: 'julia', src: 'own',
    keys: 'julia, programming, language, wordmark, dots, code, scientific, computing',
    parts: [
      { style: 'line', line: (_, b) => b ? '' : lineWord, fill: (s, b) => b ? boldWord(s) : '' },
      { style: 'line', tone: 2, tones: ['normal'], fill: dotsLine },
      { style: 'line', tone: 2, tones: ['duotone'], body: dotsLine },
      { style: 'solid', solid: dotsSolid },
      { style: 'solid', tone: 2, solid: solidWord }
    ]
  });
}

{
  /* godaddy: iconic heart-G sign scaled to fill 2..22 */
  const heart = 'M12 5.4C8.2 2.4 3.3 4.6 3.3 9.7C3.3 14.3 7.5 17.5 12 19.9C16.5 17.5 20.7 14.3 20.7 9.7C20.7 4.6 15.8 2.4 12 5.4Z';
  const signLine = heart +
    'M12 5.4C9.4 7.5 8.1 10.5 8.1 14.0C8.1 15.3 8.3 16.2 8.7 16.8' +
    'M16.3 17.2C16.9 14.5 16.6 11.4 15.4 9.6L12.2 11.6';

  const leftEar = 'M12 4.6C7.8 1.7 2.0 4.0 2.0 9.6C2.0 13.7 4.7 16.6 7.5 18.4L6.5 15.8C4.4 13.7 3.7 11.5 3.7 9.5C3.7 5.8 7.2 4.3 10.3 5.8L12 4.6Z';
  const heartG = s => {
    const bar = s ? 'L11.7 11.3L12.4 12.6L15.1 11.0' : 'L11.9 11.2Q11.5 11.45 11.75 11.85L12.2 12.55Q12.45 12.9 12.85 12.65L15.1 11.2';
    return 'M12 4.6L10.3 5.8C8.2 7.4 6.7 10.2 6.5 15.8L7.5 18.4C9.0 19.6 10.6 20.5 12 20.9C16.4 19.3 22.0 15.0 22.0 9.6C22.0 4.0 16.2 1.7 12 4.6Z' +
      'M16.8 16.4C17.4 14.2 17.1 11.3 15.6 9.3L15.3 9.1' + bar +
      'C15.9 12.5 15.8 14.9 14.9 16.4C14.1 17.7 13.0 18.4 12.0 18.6C10.4 18.4 9.0 16.8 8.7 14.4C8.4 11.6 9.5 8.6 11.6 6.8C13.6 5.1 16.6 4.8 18.6 6.5C20.1 7.8 20.4 10.2 19.7 12.4C19.1 14.2 18.1 15.5 16.8 16.4Z';
  };

  icon({
    name: 'godaddy', src: 'own',
    keys: 'godaddy, heart, domain, hosting, dns, web, code, brand, mark',
    parts: [
      { style: 'line', line: signLine, body: heart },
      { style: 'solid', solid: leftEar },
      { style: 'solid', tone: 2, solid: heartG }
    ]
  });
}
