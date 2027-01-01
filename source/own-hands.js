/* Hands: one palm, four fingers of slightly different length and a thumb; every gesture folds, spreads or turns them. */
{
  const { n, join, add, R, Q, D, E, qp, path, band, shape, strong, S, dot, marked, stroke, spot, blob } = kit;
  const id = (x, y) => [x, y];
  const pt = (m, x, y) => m(x, y).map(n).join(' ');
  const line = (m, ...p) => path(p.map(q => m(...q)));

  /* A finger rises from its base point, leaning `a` degrees from upright; `len` runs to the centre of its round tip. */
  const finger = (x, len, a = 0, y = 12, w = 3.35) => {
    const r = a * Math.PI / 180, u = [Math.sin(r), -Math.cos(r)], s = [Math.cos(r), Math.sin(r)], h = w / 2;
    const at = (along, across) => [x + u[0] * along + s[0] * across, y + u[1] * along + s[1] * across];
    return {
      len, base: [at(0, -h), at(0, h)], seam: to => at(to, h),
      edge: m => `L${pt(m, ...at(len, -h))}C${pt(m, ...at(len + h * 1.333, -h))} ${pt(m, ...at(len + h * 1.333, h))} ${pt(m, ...at(len, h))}`
    };
  };

  /* out: the thumb stands out from the palm; otherwise it lies folded across it. */
  const hand = (fingers, out, m = id) => {
    const t = finger(7.5, 4, -52, 16.25, 3.5), lead = fingers[0], last = fingers[fingers.length - 1];
    let d = 'M' + pt(m, 7.6, 19.25);
    if (out) d += `L${pt(m, ...t.base[0])}${t.edge(m)}L${pt(m, lead.base[0][0], 14.25)}L${pt(m, ...lead.base[0])}`;
    else d += `C${pt(m, lead.base[0][0], 17)} ${pt(m, ...lead.base[0])} ${pt(m, ...lead.base[0])}`;
    const seams = [];
    let hull = d;
    fingers.forEach((f, i) => {
      const next = fingers[i + 1];
      const prev = fingers[i - 1];
      hull += f.edge(m) + (next && Math.hypot(next.base[0][0] - f.base[1][0], next.base[0][1] - f.base[1][1]) < .2 ? '' : 'L' + pt(m, ...f.base[1]) + (next ? 'L' + pt(m, ...next.base[0]) : ''));
      d += f.edge(m) + 'L' + pt(m, ...f.base[1]);
      if (!next) return;
      const gap = Math.hypot(next.base[0][0] - f.base[1][0], next.base[0][1] - f.base[1][1]);
      if (gap < .2) seams.push([f.base[1], f.seam(Math.min(f.len, next.len))]);
      d += 'L' + pt(m, ...next.base[0]);
    });
    const x = last.base[1][0];
    const end = `L${pt(m, x, 15.5)}C${pt(m, x, 19.5)} ${pt(m, 17, 22)} ${pt(m, 13, 22)}C${pt(m, 10, 22)} ${pt(m, 8.9, 21)} ${pt(m, 7.6, 19.25)}Z`;
    d += end;
    hull += end;
    const crease = out ? [] : qp([lead.base[0][0], 12.75], [15.5, 13], [13.5, 15.5], 8).concat(qp([13.5, 15.5], [11.5, 17], [8.75, 16.5], 6).slice(1)).map(p => m(...p));
    const thumb = out ? band([[7.75, 17], [4.75, 14.5]].map(p => m(...p)), 3.2)
      : path(crease.concat([[7.2, 18], [5.75, 16], [lead.base[0][0], 14]].map(p => m(...p)))) + 'Z';
    return { d, hull, seams: seams.map(([a, b]) => [m(...a), m(...b)]), crease, thumb };
  };
  /* The parts of a hand: outline and seams in line styles; in solid the same, grown a little, with the seams cut; in duo the thumb is strong. */
  const draw = ({ d, hull, seams, crease, thumb }) => {
    const slots = join(...seams.map(([a, b]) => band([a, b], .8)), crease.length ? band(crease, 1) : '');
    return [
      { line: d, body: d, tone: 1 },
      crease.length ? { line: path(crease), tone: 2 } : null,
      { style: 'solid', solid: join(hull, slots), tone: 1 },
      { style: 'solid', solid: hull, width: 1.25, tone: 1 },
      { style: 'solid', solid: thumb, tone: 2, tones: ['duotone'] }
    ];
  };
  const X = [8.5, 11.85, 15.2, 18.55];
  const four = (lens, dx = 0, angles = [0, 0, 0, 0]) => lens.map((l, i) => finger(X[i] + dx, l, angles[i]));
  const gesture = (name, keys, ...args) => add(name, 'hand, ' + keys, draw(hand(...args)));
  const OPEN = [7, 8.25, 7.25, 5];

  gesture('hand', 'palm, stop, high five, five, halt, raise', four(OPEN), true);
  /* Pointing: only the index finger is raised; the same hand turned four ways. */
  const point = four([7, 1.4, 1.2, .6], -1.6);
  const turn = { up: id, right: (x, y) => [24 - y, x], down: (x, y) => [24 - x, 24 - y], left: (x, y) => [y, 24 - x] };
  for (const [way, m] of Object.entries(turn)) gesture('hand-point-' + way, 'point, ' + way + ', finger, index, gesture, direction', point, false, m);
  gesture('hand-fist', 'fist, punch, power, closed, grip, rock', four([1.6, 2, 1.8, 1], -1.6), false);
  gesture('hand-peace', 'peace, victory, two, fingers, v sign, gesture',
    [finger(8.4, 7.75, -14), finger(13.2, 8.25, 10), finger(16.4, 1.2, 0), finger(19.4, .6, 0, 12, 2.9)].map(f => f), false,
    (x, y) => [x - 1.5, y]);
  gesture('hand-rock', 'rock, horns, metal, concert, music, gesture',
    [finger(9, 7.5, -9), finger(12.1, 1.3), finger(15.2, 1.2), finger(18.4, 6, 10, 12, 2.9)], false, (x, y) => [x - 1.7, y]);

  /* Waving: the open hand, smaller and tipped, with the movement marked beside it. */
  const wave = (x, y) => {
    const a = 18 * Math.PI / 180, dx = x - 12, dy = y - 12, k = .82;
    return [12.5 + k * (dx * Math.cos(a) - dy * Math.sin(a)), 12.25 + k * (dx * Math.sin(a) + dy * Math.cos(a))];
  };
  add('hand-wave', 'hand, wave, hello, hi, bye, greeting, welcome', draw(hand(four(OPEN), true, wave)),
    S('M2 6.75Q2.5 3 6.25 2M22 15.75Q21.75 19.5 18.25 21', 2, 1.75));

  /* OK: index and thumb close into a ring, the other three stand up. */
  {
    const f = [finger(12.6, 8, 0), finger(15.7, 7, 0), finger(18.8, 5, 0)];
    let d = 'M11.05 12';
    f.forEach(g => { d += g.edge(id) + 'L' + pt(id, ...g.base[1]); });
    d += 'L20.35 15.5C20.35 19.5 17.5 22 14 22C11 22 8.5 20 7.25 17';
    const ring = C(7, 12.5, 4.5), hole = C(7, 12.5, 2.25), palm = d + 'L11.05 12Z';
    const seams = [[f[0].base[1], f[0].seam(7)], [f[1].base[1], f[1].seam(5)]];
    add('hand-ok', 'hand, ok, okay, perfect, agree, good, gesture',
      { line: d, body: palm, tone: 1 }, seams.map(s => ({ line: path(s), tone: 2 })),
      { line: (s, b) => b ? C(7, 12.5, 3.4) : ring + hole, body: ring + hole, tone: 2 },
      { style: 'solid', tone: 1, solid: join(palm, ...seams.map(s => band(s, .8))) },
      { style: 'solid', tone: 1, solid: palm, width: 1.25, tones: ['normal'] },
      { style: 'solid', tone: 2, solid: ring + hole });
  }
  {
    const d = 'M21.25 6.25H19Q18.75 3.75 16.5 3.75T14 6.25Q12.75 4.5 11 5.25L3.75 9.5Q2.25 11 4 11.75L11.75 10.25Q13.5 11.75 12 13.25L5 13.75Q3.25 14.5 4.25 16C7 19.25 10 20.75 14 20.75L21.25 19.75Z';
    const nails = 'M14 6.25V9.5M19 6.25V9.5';
    add('hand-pinch', 'hand, pinch, small, tiny, little, zoom, gesture', shape(d), { style: 'solid', solid: d, width: .75 },
      { line: nails, tone: 2 }, { style: 'solid', solid: band([[14, 6], [14, 9.5]], 1) }, { style: 'solid', tones: ['duotone'], tone: 2, solid: 'M3.75 9.5L11 5.25Q12.75 4.5 14 6.25V10L4 11.75Q2.25 11 3.75 9.5Z' });
  }
  /* The thumb already in the library, turned over. */
  add('thumbs-down', 'hand, thumbs down, dislike, reject, bad, disagree, vote',
    strong(R(2.75, 3.25, 6.25, 13.5, 1)),
    shape('M9 13L12 20.5Q12.5 21.5 13.75 21.1Q15.75 20.25 15 17.5L14.25 15H19.25Q21.5 14.75 21.25 12.5L19.75 5.25Q19.25 3.25 17 3.25H9Z'));

  /* Clapping: one open hand in front of the other, with the noise above. */
  {
    const place = (dx, dy) => (x, y) => {
      const a = -38 * Math.PI / 180, px = x - 12, py = y - 13, k = .72;
      return [dx + k * (px * Math.cos(a) - py * Math.sin(a)), dy + k * (px * Math.sin(a) + py * Math.cos(a))];
    };
    const front = hand(four(OPEN), true, place(13.5, 15));
    const parts = draw(front);
    parts[0] = { line: (s, b) => b ? front.hull : front.d, body: front.hull, tone: 1 };
    const back = place(10.25, 12.25);
    const edge = line(back, [7.6, 19.25], [4, 15.5], [3.5, 13.5], [5.5, 12.75], [7.4, 13.75], [7.4, 4.25], [9, 3], [10.5, 4.25], [11, 3], [13, 2.25], [13.75, 3.5], [16.2, 3.5], [16.7, 5]);
    add('clap', 'hands, clap, applause, praise, bravo, congratulations', parts, S(edge, 2, 1.5),
      S('M15.5 2V4.25M19.75 3.25L18.25 5.25M22 7.25L19.75 8', 2, 1.5));
  }
  /* Praying: two hands seen from the side, palm against palm. */
  {
    const half = s => {
      const x = v => 12 + s * v;
      return `M12 2.75C${x(1.25)} 2.75 ${x(2)} 3.75 ${x(2.25)} 5.25L${x(3.25)} 11.5L${x(6.75)} 15.5Q${x(7.5)} 16.5 ${x(6.75)} 17.25L${x(3)} 20.25Q${x(2)} 20.75 ${x(1.25)} 20L12 18Z`;
    };
    add('pray', 'hands, pray, please, thanks, namaste, hope', shape(half(-1)), strong(half(1)),
      { style: 'solid', tone: 1, tones: ['normal'], solid: half(1), width: .5 });
  }
  {
    const cuffs = R(1.75, 5, 5, 15, 1) , cuff2 = R(19, 5, 22.25, 15, 1);
    const clasp = 'M5 6.5L9.25 5.75L12 7L14.75 5.75L19 6.5V13.75L17.25 14.25L13.75 18.25Q12.5 19.5 11 18.5L5 13.75Z';
    const fold = [[12, 7], [8.25, 10.5]].concat(qp([8.25, 10.5], [9.5, 13], [11.75, 11.25], 6), [[13.25, 10], [17.25, 14.25]]);
    add('handshake', 'hands, handshake, deal, agreement, partner, welcome', strong(cuffs), strong(cuff2),
      marked(clasp, clasp, stroke(fold, 1.1), stroke([[10, 14.5], [12, 16.25]], 1), stroke([[12.25, 12.75], [14.5, 15]], 1)));
  }
  {
    const outer = 'M12 6.75C10 2.75 2.75 3.25 2.75 10C2.75 14 6 15.75 6 18V21.75H10.75V18L12 17L13.25 18V21.75H18V18C18 15.75 21.25 14 21.25 10C21.25 3.25 14 2.75 12 6.75Z';
    const inner = 'M12 10.25C10.75 8 7.25 8.25 7.25 11C7.25 13 10 14.5 12 16C14 14.5 16.75 13 16.75 11C16.75 8.25 13.25 8 12 10.25Z';
    add('hands-heart', 'hands, heart, love, care, support, charity',
      marked(outer, outer, blob(inner), { line: 'M12 6.75V10.25', hole: band([[12, 6], [12, 10.5]], .9) }));
  }
  {
    const cuff = R(1.75, 13.25, 5.25, 21.75, 1);
    const palm = 'M5.25 14.5H8C9.25 13.25 11.25 13 13 13.75L15 14.75Q16.25 15.75 15 16.75H11.5H15.25L19.25 14.25Q21.25 13.25 22 14.75Q22.25 15.75 21.25 16.5L16.5 20.25Q15.25 21.25 13.5 21.25H5.25Z';
    add('hand-hold', 'hand, hold, give, offer, receive, care, support', strong(cuff), shape(palm), strong(C(13.5, 6.75, 4), C(13.5, 6.75, 4.5)));
  }
  {
    const arm = 'M2.75 13C5.25 10.75 8.75 11 10.75 12.75C11.25 10.5 11.25 8.5 10.25 7.25L9.25 5.5Q9 2.75 12 2.75L15.5 3.25Q17.25 4 17.25 6.5C19 9.25 21.25 12.5 21.25 15.25C21.25 19.5 17.25 21.25 12.75 21.25C8.5 21.25 5 20.25 2.75 19.5Z';
    add('muscle', 'muscle, arm, strong, biceps, strength, gym, power', marked(arm, arm,
      stroke(qp([8.25, 14.25], [12, 10.5], [16.5, 14]), 1.2), stroke([[10.25, 7], [14.75, 7.5]], 1.1)));
  }
  {
    const fist = 'M9.25 12.25C5.75 12.5 2.75 15.25 2.75 18.75V21.75H12.5C16 21.75 18.5 19.75 18.5 17.25C18.5 15.25 16.75 14.25 15 14.75C15 12.5 12.25 11.75 9.25 12.25Z';
    const pencil = 'M10 12.25L11 8.5L17.5 2.5Q18.5 1.75 19.5 2.75L20.75 4Q21.75 5 21 6L14.75 12.75L14 14C13 12.75 11.75 12.25 10 12.25Z';
    add('writing-hand', 'hand, write, writing, pencil, sign, note, author', marked(fist, fist, stroke(qp([15, 14.75], [12.5, 15.5], [11, 17.75]), 1.2)),
      strong(pencil));
  }
}
