{
  const add = (name, keys, ...parts) => icon({ name, src: 'own', keys, parts: parts.flat() });

  { /* arcee: three fanned diagonal strokes rising from a shared baseline, plus a right foot wedge. */
    const s1 = [[2.9, 21.5], [11.9, 4.6]];
    const s2 = [[6.4, 21.5], [14.9, 9.8]];
    const s3 = [[9.9, 21.5], [18.4, 14.7]];
    const wedge = [[13.6, 21.5], [21.8, 21.5], [20.75, 19.55]];
    const stripes = () => L(s1[0], s1[1]) + L(s2[0], s2[1]) + L(s3[0], s3[1]);
    const wedgeS = () => P(wedge, 0);
    const solidSt = () => slot(s1, 1.6) + slot(s2, 1.6) + slot(s3, 1.6);
    add('arcee', 'arcee, ai, model, llm, assistant, stripes, fan, logo',
      { line: stripes, free: true, body: solidSt },
      { line: wedgeS, free: true, tone: 2, body: wedgeS },
      { style: 'solid', solid: s => solidSt(s) + wedgeS(s) },
      { style: 'solid', tones: ['duotone'], solid: wedgeS, tone: 2 });
  }
}

{
  const add = (name, keys, ...parts) => icon({ name, src: 'own', keys, parts: parts.flat() });

  /* Crusoe: tall diamond with bowed sides, corners at top, bottom and the four side joints. */
  const full = s => s
    ? 'M12 2L15.85 7.15C18.54 9.88 18.54 14.12 15.85 16.85L12 22L8.15 16.85C5.46 14.12 5.46 9.88 8.15 7.15Z'
    : 'M11.4 2.8Q12 2 12.6 2.8L15.25 6.35Q15.85 7.15 16.55 7.86C18.54 9.88 18.54 14.12 16.55 16.14Q15.85 16.85 15.25 17.65L12.6 21.2Q12 22 11.4 21.2L8.75 17.65Q8.15 16.85 7.45 16.14C5.46 14.12 5.46 9.88 7.45 7.86Q8.15 7.15 7.55 7.95Z';
  const left = s => s
    ? 'M12 2L8.15 7.15C5.46 9.88 5.46 14.12 8.15 16.85L12 22Z'
    : 'M11.4 2.8Q12 2 12.6 2.8L12.6 21.2Q12 22 11.4 21.2L8.75 17.65Q8.15 16.85 7.45 16.14C5.46 14.12 5.46 9.88 7.45 7.86Q8.15 7.15 7.55 7.95Z';

  add('crusoe', 'crusoe, energy, bitcoin, mining, power, data, center, climate, diamond',
    { line: full, body: full },
    { line: left, tone: 2, tones: ['duotone'] },
    { style: 'solid', solid: full },
    { style: 'solid', tones: ['duotone'], solid: left, tone: 2 });
}

{
  const add = (name, keys, ...parts) => icon({ name, src: 'own', keys, parts: parts.flat() });

  { /* Ring: thick circular band with an off-centre round hole. */
    const oL = C(12, 12, 9.4); /* outer circle for line weights */
    const iL = C(12.32, 12.02, 5.42); /* inner edge for line weights */
    /* full annulus, outer r10 at (12,12), inner r5.42 at (12.32,12.02) */
    const ann = 'M2 12A10 10 0 1 0 22 12A10 10 0 1 0 2 12Z' +
      'M6.9 12.02A5.42 5.42 0 1 1 17.74 12.02A5.42 5.42 0 1 1 6.9 12.02Z';
    /* upper half of the band (tone 2 in duo) */
    const topA = 'M2 12A10 10 0 0 1 22 12L17.74 12.02A5.42 5.42 0 0 0 6.9 12.02Z';
    /* lower half of the band (tone 1 in duo) */
    const botA = 'M2 12A10 10 0 0 0 22 12L17.74 12.02A5.42 5.42 0 0 1 6.9 12.02Z';
    /* half outlines for duo line weights */
    const topO = 'M2.6 12A9.4 9.4 0 0 1 21.4 12M17.74 12.02A5.42 5.42 0 0 0 6.9 12.02';
    const botO = 'M2.6 12A9.4 9.4 0 0 0 21.4 12M17.74 12.02A5.42 5.42 0 0 1 6.9 12.02';
    add('greenpt', 'greenpoint, green, point, payments, bank, money, wallet, ring, circle',
      { line: oL + iL, body: ann },
      { style: 'line', tones: ['duotone'], line: botO, body: botA },
      { style: 'line', tones: ['duotone'], line: topO, body: topA, tone: 2 },
      { style: 'solid', solid: ann },
      { style: 'solid', tones: ['duotone'], solid: botA },
      { style: 'solid', tones: ['duotone'], solid: topA, tone: 2 });
  }

}

{
  const add = (name, keys, ...parts) => icon({ name, src: 'own', keys, parts: parts.flat() });

  { /* Tall mark like a sans \"i\": square dot fused on the right stem, thinner left arm, bottom bar. */
    const main = P([[14.07, 18.57], [14.07, 5.52], [6.41, 5.52], [6.41, 8.97], [9.93, 8.97],
      [9.93, 18.57], [6.41, 18.57], [6.41, 20], [17.59, 20], [17.59, 18.57]]);
    const dot = box(14.07, 2, 17.59, 5.52);
    add('infinigence', 'infinigence, ai, inference, compute, cloud, gpu, platform, intelligence',
      { line: main, body: main },
      { line: dot, body: dot, tone: 2 },
      { style: 'solid', solid: main + dot },
      { style: 'solid', tones: ['duotone'], solid: dot, tone: 2 });
  }
}

{
  const add = (name, keys, ...parts) => icon({ name, src: 'own', keys, parts: parts.flat() });

  { /* Round badge with a slanted lightning wedge cut from the lower-left rim to mid-height. */
    const outline = s => s
      ? 'M12 2A10 10 0 0 0 5.44 19.55L10.39 9.41L15.93 9.41L9.89 21.78A10 10 0 0 0 12 22A10 10 0 0 0 12 2Z'
      : 'M12 2A10 10 0 0 0 5.06 19.22Q5.44 19.55 5.66 19.1L10.17 9.86Q10.39 9.41 10.89 9.41L15.43 9.41Q15.93 9.41 15.71 9.86L10.11 21.33Q9.89 21.78 10.38 21.89A10 10 0 0 0 12 22A10 10 0 0 0 12 2Z';
    const chunk = s => s
      ? 'M15.93 9.41L9.89 21.78A10 10 0 0 0 18.42 4.33Z'
      : 'M15.71 9.86L10.11 21.33Q9.89 21.78 10.38 21.89A10 10 0 0 0 18.8 4.65Q18.42 4.33 18.64 3.88L16.15 8.96Q15.93 9.41 15.71 9.86Z';
    const rim = s => s
      ? 'M18.42 4.33A10 10 0 0 1 9.89 21.78L15.93 9.41'
      : 'M18.42 4.33A10 10 0 0 1 10.38 21.89Q9.89 21.78 10.11 21.33L15.93 9.41';
    add('kwaipilot', 'kwaipilot, kwai, pilot, code, copilot, autocomplete, coding, ai, assistant',
      { line: outline, body: outline },
      { line: rim, free: true, style: 'line', tone: 2 },
      { style: 'solid', solid: outline },
      { style: 'solid', tones: ['duotone'], solid: chunk, tone: 2 });
  }
}

{
  const add = (name, keys, ...parts) => icon({ name, src: 'own', keys, parts: parts.flat() });

  { /* Novita: angular bolt mark, stem with two 45-degree wings on a common base. */
    const outline = P([[9.5, 5.5], [9.5, 10.5], [2, 18], [9.5, 18], [9.5, 13], [14.5, 18], [22, 18]]);
    const wing = P([[9.5, 5.5], [9.5, 13], [14.5, 18], [22, 18]]);
    add('novita', 'novita, ai, llm, api, platform, inference, model, cloud',
      { line: outline, body: outline },
      { fill: wing, style: 'line', tones: ['duotone'], tone: 2 },
      { style: 'solid', solid: outline },
      { style: 'solid', tones: ['duotone'], solid: wing, tone: 2 });
  }

}

{
  const add = (name, keys, ...parts) => icon({ name, src: 'own', keys, parts: parts.flat() });

  { /* Parasail: a wide swooshing sail hugging the bottom-left corner, with a small quarter-disc tucked inside. */
    /* Corner of both arcs sits at (2.4, 21.6). Inner quarter arc r 12.9, outer sail edge a big arc r 15.9. */
    const big = 'M2.4 8.7A12.9 12.9 0 0 1 15.3 21.6C17.8 21.4 21.6 19.5 20.9 12.6A15.9 15.9 0 0 0 10.9 2.9C5.4 1.6 2.6 5.7 2.4 8.7Z';
    const small = 'M2.4 15.1A6.5 6.5 0 0 1 8.9 21.6H2.4Z';
    add('parasail', 'parasail, insurance, sail, sailing, wind, fintech, coverage, protection, quarter, swirl',
      { line: big, body: big },
      { line: small, tone: 2 },
      { style: 'solid', solid: big + small },
      { style: 'solid', tones: ['duotone'], solid: small, tone: 2 });
  }
}

{
  const add = (name, keys, ...parts) => icon({ name, src: 'own', keys, parts: parts.flat() });

  { /* Two circles: a thin ring on the left, a solid disc on the right. */
    const cxL = 6.76, cxR = 17.24, y = 12;
    const rOut = 4.77, rIn = 3.83, rMid = 4.3;
    const rev = (x, r) => `M${n(x + r)} ${y}a${r} ${r} 0 1 1 ${n(-2 * r)} 0a${r} ${r} 0 1 1 ${n(2 * r)} 0Z`;
    const annulus = C(cxL, y, rOut) + rev(cxL, rIn);          /* real ring: outer minus inner */
    const ringLine = C(cxL, y, rMid);                          /* centre line: the band is under 3.5 wide */
    const discS = C(cxR, y, rOut);
    const discL = (s, b) => C(cxR, y, b ? 4 : rOut);           /* pulled in for bold so the ink keeps inside 23 */
    add('reflection', 'reflection, ai, lab, research, model, ring, circle, mirror',
      { line: ringLine, body: annulus, tone: 1 },
      { line: discL, tone: 2, tones: ['normal'] },
      { fill: discS, style: 'line', tone: 2, tones: ['duotone'] },
      { style: 'solid', solid: discS + annulus },
      { style: 'solid', tones: ['duotone'], solid: discS, tone: 2 });
  }
}

{
  const add = (name, keys, ...parts) => icon({ name, src: 'own', keys, parts: parts.flat() });

  { /* Straico: a lightning bolt, top arm slanting down-left to a vertical-tailed lower arm. */
    const bolt = s => P([[22, 7], [16.4, 7], [19.8, 2], [10.9, 2], [2, 15.3], [8.7, 15.3], [8.7, 22]], s ? 0 : .35);
    const top = s => P([[16.4, 7], [19.8, 2], [10.9, 2], [2, 15.3], [8.7, 15.3]], s ? 0 : .35);
    const bot = s => P([[8.7, 15.3], [8.7, 22], [22, 7], [16.4, 7]], s ? 0 : .35);
    add('straico', 'straico, lightning, bolt, energy, power, zap, flash, charge, ai',
      { line: bolt, body: bolt },
      { fill: bot, style: 'line', tone: 2, tones: ['duotone'] },
      { style: 'solid', solid: bolt },
      { style: 'solid', tones: ['duotone'], solid: top, tone: 2 });
  }
}

{
  const add = (name, keys, ...parts) => icon({ name, src: 'own', keys, parts: parts.flat() });

  { /* Tavily: three arrows joined at a round cap — one up, one right, one to the lower left. */
    // Shared points on the 24 grid.
    const capX = 8, capY = 14, capR = 1.6;         // round cap where the arrows meet
    const stemW = 2.1;                              // shaft width of the arrows
    // Up arrow: shaft x = 8, head base y = 6, apex (8, 2)
    const upPts = [[capX, 12.4], [capX, 6]];
    const headU = s => P([[5.3, 6, .45], [capX, 2, 0], [10.7, 6, .45]], s ? 0 : .45);
    // Right arrow: shaft y = 14, head base x = 17, apex (21, 14)
    const rightPts = [[capX, capY], [17, capY]];
    const headR = s => P([[17, 16.3, .45], [21, 14, 0], [17, 11.7, .45]], s ? 0 : .45);
    // Lower-left arrow at 45 degrees, apex (2.2, 19.8), base centre (4.32, 17.68)
    const diagPts = [[capX, capY], [4.32, 17.68]];
    const headD = s => P([[3.09, 16.44, .45], [5.56, 18.92, .45], [2.2, 19.8, 0]], s ? 0 : .45);

    // Line styles: shafts are under 3.5 wide, so they become centre lines.
    const stemsA = L(upPts[0], upPts[1]) + L(diagPts[0], diagPts[1]);
    const stemR = L(rightPts[0], rightPts[1]);

    // Solid shapes.
    const arrowA = s => C(capX, capY, capR) + slot(upPts, stemW) + slot(diagPts, stemW) + headU(s) + headD(s);
    const arrowR = s => slot(rightPts, stemW) + headR(s);

    add('tavily', 'tavily, search, search engine, api, llm, agent, research, retrieve, arrows, rag',
      { line: stemsA, body: arrowA, free: true },
      { fill: s => C(capX, capY, capR) + headU(s) + headD(s), style: 'line' },
      { line: stemR, free: true, tone: 2 },
      { fill: headR, style: 'line', tone: 2 },
      { style: 'solid', solid: s => arrowA(s) + arrowR(s) },
      { style: 'solid', tones: ['duotone'], solid: arrowR, tone: 2 });
  }
}

{
  const add = (name, keys, ...parts) => icon({ name, src: 'own', keys, parts: parts.flat() });

  { /* \"wafer\": a D-shaped ring — rounded left cap, straight right edge, uniform band. */
    // Outer D: semicircle r10 centred (12,12), flat right side at x22.
    const outer = 'M22 2L12 2A10 10 0 0 0 2 12A10 10 0 0 0 12 22L22 22Z';
    // Inner D (the hole): r7.27, flat side at x19.27. Band width ~2.73.
    const inner = 'M19.27 4.73L12 4.73A7.27 7.27 0 0 0 4.73 12A7.27 7.27 0 0 0 12 19.27L19.27 19.27Z';
    const innerRev = 'M19.27 4.73L19.27 19.27L12 19.27A7.27 7.27 0 0 1 4.73 12A7.27 7.27 0 0 1 12 4.73Z';
    const ring = outer + innerRev;
    // Band is narrower than 3.5, so line styles stroke its centre line: r8.64, right side x20.64.
    const mid = 'M20.64 3.36L12 3.36A8.64 8.64 0 0 0 3.36 12A8.64 8.64 0 0 0 12 20.64L20.64 20.64';
    const midL = 'M12 3.36A8.64 8.64 0 0 0 3.36 12A8.64 8.64 0 0 0 12 20.64';
    const midR = 'M12 3.36L20.64 3.36L20.64 20.64L12 20.64Z';
    // Halves of the band for the duo split at x12.
    const leftHalf = 'M12 2A10 10 0 0 0 2 12A10 10 0 0 0 12 22L12 19.27A7.27 7.27 0 0 1 4.73 12A7.27 7.27 0 0 1 12 4.73Z';
    const rightHalf = 'M12 2L22 2L22 22L12 22L12 19.27L19.27 19.27L19.27 4.73L12 4.73Z';

    add('wafer', 'wafer, chip, silicon, semiconductor, processor, cpu, hardware, ic',
      { line: mid, tones: ['normal'] },
      { line: midL, tone: 2, tones: ['duotone'] },
      { line: midR, body: rightHalf, tones: ['duotone'] },
      { style: 'solid', solid: ring, tones: ['normal'] },
      { style: 'solid', tones: ['duotone'], solid: leftHalf, tone: 2 },
      { style: 'solid', tones: ['duotone'], solid: rightHalf, body: rightHalf });
  }
}
