/* Work and system logos, svgl group g064. */
{
  const add = (name, keys, parts) => icon({ name, src: 'own', keys, parts });
  const fit = (d, k, cx = 12, cy = 12) => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (m, x, y) => n(12 + (x - cx) * k) + ' ' + n(12 + (y - cy) * k));
  const strong = solid => ({ tone: 2, style: 'solid', tones: ['duotone'], solid });

  { /* hack the box: a wire cube */
    const out = 'M11.6 2.1Q12 1.9 12.4 2.1L20.4 6.75Q20.75 7 20.76 7.38L20.76 16.65Q20.75 17.05 20.4 17.3L12.4 21.9Q12 22.1 11.6 21.9L3.6 17.3Q3.25 17.05 3.24 16.65L3.24 7.38Q3.25 7 3.6 6.75Z';
    const faces = 'M12 4.35L17.6 7.6L12 10.85L6.4 7.6ZM5.2 9.6L11 12.95L11 19.35L5.2 16ZM18.8 9.6L18.8 16L13 19.35L13 12.95Z';
    const edges = 'M3.75 7.4L12 12.1L20.25 7.4M12 12.1L12 21.4';
    const rim = fit(out, .93);
    add('hack-the-box', 'hack the box, cybersecurity, pentesting, ctf, hacking, cube', [
      { line: rim, body: rim, solid: out + faces },
      { tone: 2, style: 'line', line: fit(edges, .93) },
      strong('M3.6 6.75L11.6 2.1Q12 1.9 12.4 2.1L20.4 6.75L17.6 7.6L12 4.35L6.4 7.6Z')
    ]);
  }

  { /* hcaptcha: a hand of square tiles */
    const hand = [[2, 9.5], [4.5, 9.5], [4.5, 7], [7, 7], [7, 4.5], [9.5, 4.5], [9.5, 2], [14.5, 2], [14.5, 4.5], [17, 4.5], [17, 7], [19.5, 7], [19.5, 9.5], [22, 9.5], [22, 14.5], [19.5, 14.5], [19.5, 17], [17, 17], [17, 22], [7, 22], [7, 17], [4.5, 17], [4.5, 14.5], [2, 14.5]];
    const small = hand.map(([x, y]) => [n(12 + (x - 12) * .925), n(12 + (y - 12) * .925)]);
    const h = 'M7.6 7.5L10 7.5L10 11L14 11L14 7.5L16.4 7.5L16.4 16.5L14 16.5L14 13.2L10 13.2L10 16.5L7.6 16.5Z';
    add('hcaptcha', 'hcaptcha, captcha, bot protection, security, verification, h', [
      { line: s => P(small, s ? 0 : .4), body: s => P(small, s ? 0 : .4), solid: s => P(hand, s ? 0 : .3) + h },
      strong(h + 'M7 19.5L17 19.5L17 22L7 22Z'),
      { tone: 2, style: 'line', fill: h }
    ]);
  }

  { /* heptabase: two bars, a joint and a dot */
    const bar = (x, y, X, Y) => box(x, y, X, Y, n((X - x) / 2));
    const dot = C(16.71, 16.13, 1.21);
    const mono = 'M7.24 7.77C7.24 6.3 9.47 6.3 9.47 7.77L9.47 10.35Q9.5 10.9 9.96 11.1Q10.75 11.4 11.6 11.1Q12.1 10.85 12.14 10.35L12.14 9.55C12.14 8.1 14.36 8.1 14.36 9.55L14.36 16.23C14.36 17.7 12.14 17.7 12.14 16.23L12.14 13.67Q12.1 13.1 11.53 12.87Q10.75 12.6 9.96 12.9Q9.5 13.1 9.47 13.65L9.47 14.45C9.47 15.9 7.24 15.9 7.24 14.45Z';
    const rim = s => box(2.75, 2.75, 21.25, 21.25, s ? 0 : 3.75);
    add('heptabase', 'heptabase, notes, whiteboard, knowledge, research, visual thinking', [
      { line: rim, body: rim, solid: s => box(2, 2, 22, 22, s ? 0 : 4.5) + mono + dot },
      strong(mono + dot),
      { tone: 2, style: 'line', fill: mono + dot }
    ]);
  }

  { /* heroku: h with two arrows in a tall tile */
    const mark = 'M7.49 15.03L9.75 17L7.49 19.04ZM7.49 5.03L9.46 5.03L9.46 10.66Q11.3 10.03 13.27 10.03Q14.8 10.05 15.66 10.87Q16.5 11.8 16.51 12.85L16.51 19.04L14.54 19.04L14.54 12.85Q14.4 11.9 13.2 11.95Q10.9 12.05 7.49 13.4ZM14.4 5.03L16.4 5.03Q16.1 7.2 14.7 8.9L12.7 8.9Q14.1 7.1 14.4 5.03Z';
    const out = s => box(3, 2, 21, 22, s ? 0 : 1.8), rim = s => box(3.75, 2.75, 20.25, 21.25, s ? 0 : 1.25);
    add('heroku', 'heroku, paas, hosting, deploy, cloud, h', [
      { line: rim, body: rim, solid: s => out(s) + mark },
      strong(mark),
      { tone: 2, style: 'line', fill: mark }
    ]);
  }

  { /* home assistant: house with a circuit tree */
    const house = 'M2 13Q2 11.75 2.88 10.86L11.12 2.62Q12 1.75 12.88 2.62L21.12 10.86Q22 11.75 22 13L22 20.5Q21.95 21.7 20.75 21.74L3.25 21.74Q2.05 21.7 2 20.5Z';
    const nodes = C(12, 8.74, 1.71) + C(7, 16.74, 1.71) + C(17, 13.5, 1.71);
    const wires = 'M12 9L12 21M7 16.75L11.9 20.9M17 13.5L12.1 18.25';
    const rim = fit(house, .93);
    add('home-assistant', 'home assistant, smart home, automation, iot, house, open source', [
      { line: rim, body: rim, solid: house + nodes + 'M11.35 10.35L12.65 10.35L12.65 21.74L11.35 21.74ZM8.68 17.31L11.35 19.58L11.35 21.29L7.84 18.3ZM15.37 14.18L12.65 16.82L12.65 18.63L16.27 15.12Z' },
      { tone: 2, style: 'line', line: 'M12 9L12 20.5M7.5 17L11.75 20.25M16.5 14L12.25 18', fill: C(12, 8.74, 1.6) + C(7.25, 16.5, 1.5) + C(16.75, 13.5, 1.5) },
      { tone: 2, style: 'solid', tones: ['duotone'], solid: nodes },
      { tone: 2, style: 'solid', tones: ['duotone'], solid: wires, width: 1.4 }
    ]);
  }

  { /* homebrew: a mug with a hop on top */
    const mug = 'M7.65 10.56L14.65 10.56L14.65 19.66Q14.6 19.85 14.52 19.91C14.16 20.12 13.1 20.64 11.18 20.64Q9.3 20.6 7.79 20.03Q7.65 19.9 7.65 19.78Z';
    const grip = 'M15.5 10.65L15.5 11.35Q15.55 11.6 15.8 11.65L16.9 11.65Q18.2 11.7 18.23 13L18.23 17.8Q18.15 19.1 16.9 19.15L15.8 19.15Q15.5 19.2 15.5 19.45L15.5 17.6L16.45 17.6Q16.7 17.55 16.7 17.3L16.7 13.4Q16.65 13.15 16.45 13.15L15.5 13.15Z';
    const hop = 'M7.2 10.3C6.45 8.5 6.6 6 9 5.25Q9.7 5.1 10.4 5.5Q8.4 4.2 8.65 2.25Q10.6 2.9 10.8 4.9Q11.1 3.7 11.8 3.15L12.3 3.65Q11.4 4.4 11.45 5.65Q12.3 5.2 13.1 5.2Q15.6 5.6 15.45 8.65Q15.4 10 14.65 10.56L7.65 10.56Z';
    const shine = box(8.3, 11.7, 9.1, 19.65, .4);
    add('homebrew', 'homebrew, brew, package manager, macos, beer, mug', [
      { line: mug, body: mug, solid: mug + shine },
      { tone: 2, line: (s, b) => b ? '' : fit(hop, .92, 11.2, 6.5), fill: (s, b) => b ? hop : '', body: hop, solid: hop },
      { line: 'M15.5 12.4L16.5 12.4Q17.5 12.5 17.5 13.5L17.5 17.25Q17.45 18.3 16.4 18.35L15.5 18.35', solid: grip },
      { tone: 2, style: 'line', line: (s, b) => b ? '' : 'M10 12.75L10 18.5M12.4 12.75L12.4 18.5' }
    ]);
  }
}
