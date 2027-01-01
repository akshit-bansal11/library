/* Work and system logos, svgl group g077. */
{
  const add = (name, keys, parts) => icon({ name, src: 'own', keys, parts });
  const fit = (d, k) => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (m, x, y) => n(12 + (x - 12) * k) + ' ' + n(12 + (y - 12) * k));
  const strong = solid => ({ tone: 2, style: 'solid', tones: ['duotone'], solid });

  { /* swagger: braces and three dots in a ring */
    const ring = C(12, 12, 9.25);
    const braces = 'M9.2 7.5Q7.8 7.5 7.8 8.9L7.65 10.6Q7.5 12 6.4 12Q7.5 12 7.65 13.4L7.8 15.1Q7.8 16.5 9.2 16.5M14.8 7.5Q16.2 7.5 16.2 8.9L16.35 10.6Q16.5 12 17.6 12Q16.5 12 16.35 13.4L16.2 15.1Q16.2 16.5 14.8 16.5';
    const dots = [9.65, 12, 14.35].map(x => C(x, 12, .72)).join('');
    add('swagger', 'swagger, openapi, api, rest, documentation, braces', [
      { line: ring, body: ring, solid: C(12, 12, 10) + C(12, 12, 8.5) },
      { tone: 2, style: 'line', line: braces, fill: dots },
      { tone: 2, style: 'solid', solid: braces, width: 1.35 },
      { tone: 2, style: 'solid', solid: dots }
    ]);
  }

  { /* tabby: folded chevron */
    const face = [[6.8, 18], [3.34, 16], [13.73, 10], [3.34, 4], [6.8, 2], [20.66, 10]];
    const small = face.map(([x, y]) => [n(12 + (x - 12) * .93), n(12 + (y - 12) * .93)]);
    const sides = 'M6.8 22L20.66 14L20.66 11L6.8 19ZM3.34 17L3.34 20L6.8 22L6.8 19ZM3.34 5L3.34 8L10.27 12L12.8 10.55Z';
    const edges = fit('M20.66 10L20.66 14L6.8 22L3.34 20L3.34 16M6.8 18L6.8 22M3.34 4L3.34 8L10.27 12', .93);
    add('tabby', 'tabby, terminal, shell, ssh, command line, chevron', [
      { tone: 2, line: s => P(small, s ? 0 : .5), body: s => P(small, s ? 0 : .5), solid: s => P(face, s ? 0 : .5) },
      { line: edges, solid: sides }
    ]);
  }

  { /* todoist: three ticks across a square tile */
    const strip = y => `M2 ${n(y)}L5.4 ${n(y + 2)}Q5.8 ${n(y + 2.2)} 6.2 ${n(y + 2)}L13 ${n(y - 1.9)}Q13.35 ${n(y - 2.1)} 13.6 ${n(y - 1.9)}L14.25 ${n(y - 1.5)}Q14.5 ${n(y - 1.35)} 14.25 ${n(y - 1.15)}L6.25 ${n(y + 3.5)}Q5.8 ${n(y + 3.85)} 5.4 ${n(y + 3.65)}L2 ${n(y + 1.7)}Z`;
    const ticks = strip(7.82) + strip(11.02) + strip(14.45);
    const rim = s => box(2.75, 2.75, 21.25, 21.25, s ? 0 : 1.9);
    add('todoist', 'todoist, tasks, to do list, productivity, planner, ticks', [
      { line: rim, body: rim, solid: s => box(2, 2, 22, 22, s ? 0 : 2.5) + ticks },
      strong(ticks),
      { tone: 2, style: 'line', fill: ticks }
    ]);
  }

  { /* tor: onion rings on the right half of a disc */
    const half = (r, q) => `M12 ${n(12 - r)}A${r} ${r} 0 0 1 12 ${n(12 + r)}L12 ${n(12 + q)}` + (q ? `A${q} ${q} 0 0 0 12 ${n(12 - q)}` : '') + 'Z';
    const arc = r => `M12 ${n(12 - r)}A${r} ${r} 0 0 1 12 ${n(12 + r)}`;
    const rim = C(12, 12, 9.25);
    add('tor', 'tor, browser, onion, privacy, anonymity, network', [
      { line: rim, body: rim, solid: C(12, 12, 10) + half(8.18, 6.97) + half(5.15, 3.94) + half(2.12, 0) },
      { tone: 2, style: 'line', line: arc(6.4) + arc(3.8), fill: half(1.7, 0) },
      strong('M12 2A10 10 0 0 0 12 22Z')
    ]);
  }

  { /* travelperk: plane seen from above in three pieces */
    const nose = 'M11.04 2.19Q11.05 2 11.25 2L12.75 2Q12.95 2 12.96 2.19L13.84 8.6Q13.85 8.85 13.59 8.83L12 8.57L10.41 8.83Q10.15 8.85 10.16 8.6Z';
    const wing = 'M12 10.75L21.8 11.67Q22 11.7 22 11.88L22 13.36Q22 13.55 21.8 13.58L14.58 14.18L13.93 14.76L12.96 21.81Q12.95 22 12.75 22L11.25 22Q11.05 22 11.04 21.81L10.07 14.76L9.42 14.18L2.2 13.58Q2 13.55 2 13.36L2 11.88Q2 11.7 2.2 11.67Z';
    add('travelperk', 'travelperk, business travel, booking, flights, plane, trips', [
      { tone: 2, line: fit(nose, .92), body: fit(nose, .92), solid: nose },
      { line: fit(wing, .92), body: fit(wing, .92), solid: wing }
    ]);
  }

  { /* trello: board with two lists */
    const cut = s => box(5.7, 5.69, 10.62, 17.19, s ? 0 : .8) + box(13.39, 5.69, 18.32, 12.64, s ? 0 : .8);
    const rim = s => box(2.75, 2.75, 21.25, 21.25, s ? 0 : 1.75);
    const lists = s => box(6.2, 6.4, 10, 16.5, s ? 0 : .6) + box(14, 6.4, 17.8, 12, s ? 0 : .6);
    add('trello', 'trello, board, kanban, cards, lists, project management', [
      { line: rim, body: rim, solid: s => box(2, 2, 22, 22, s ? 0 : 2.4) + cut(s) },
      strong(cut),
      { tone: 2, style: 'line', fill: lists }
    ]);
  }
}
