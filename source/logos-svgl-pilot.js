/* Four measured brand marks, redrawn on the library's 24 grid. */
{
  const ACT_MS = 800;
  const shape = (line, solid, more = {}) => [
    { style: 'line', line, body: line, ...more },
    { style: 'solid', solid, ...more }
  ];
  const seq = (...keys) => [[0, {}], ...keys, [ACT_MS, {}]];

  { /* Angular's A is three separated facets around a triangular opening. */
    const left = 'M2.55 5.37L9.76 2L3.25 16.04Z';
    const right = 'M21.45 5.37L20.75 16.04L14.24 2Z';
    const foot = 'M8.04 16.75H15.96L16.9 19.18L12.04 22L7.1 19.18Z';
    const facet = (d, tone, move) => [
      { style: 'line', line: d, body: d, tone, move },
      { style: 'solid', solid: d, tone, move }
    ];
    const does = 'The three facets open outward in sequence and settle back around the centre';
    icon({ name: 'angular', src: 'own', does, act: ACT_MS,
      keys: 'framework, web, javascript, triangle, facets, frontend, code, logo',
      parts: [...facet(left, 1, 'l'), ...facet(right, 2, 'r'), ...facet(foot, 3, 'f')],
      moves: {
        l: seq([120, { x: -0.45, y: 0.35 }, 'out'], [360, { x: -0.45, y: 0.35 }, 'io'], [520, {}]),
        r: seq([230, { x: 0.45, y: 0.35 }, 'out'], [470, { x: 0.45, y: 0.35 }, 'io'], [630, {}]),
        f: seq([340, { y: 0.45 }, 'out'], [560, { y: 0.45 }, 'io'], [700, {}])
      }
    });
  }

  { /* The butterfly mark: paired wings and two lower lobes meet at the body. */
    const leftWing = 'M12 11.47C11.09 9.6 8.63 6.11 6.34 4.39C4.68 3.14 2 2.18 2 5.24C2 5.85 2.35 10.37 2.56 11.11C3.27 13.66 5.87 14.31 8.18 13.91C5.87 14.31 3.11 16.88 5.33 19.16C9.55 23.49 11.4 18.08 11.87 16.69Z';
    const rightWing = 'M12 11.47C12.91 9.6 15.37 6.11 17.66 4.39C19.32 3.14 22 2.18 22 5.24C22 5.85 21.65 10.37 21.44 11.11C20.73 13.66 18.13 14.31 15.81 13.91C18.13 14.31 20.89 16.88 18.67 19.16C14.45 23.49 12.6 18.08 12.13 16.69Z';
    const mid = 'M11.87 16.69C11.96 16.43 12 16.31 12 16.42C12 16.31 12.04 16.43 12.13 16.69L12 11.47Z';
    const d = 'The wings flap in turn while the lower lobes curl inward and return';
    icon({ name: 'bluesky', src: 'own', does: d, act: ACT_MS,
      keys: 'social, butterfly, sky, wings, network, posts, conversation, logo',
      parts: [...shape(leftWing, leftWing, { tone: 1, move: 'left', pivot: [12, 12] }),
        ...shape(rightWing, rightWing, { tone: 2, move: 'right', pivot: [12, 12] }),
        ...shape(mid, mid, { tone: 3 })],
      moves: {
        left: seq([140, { r: -8, sx: 0.93 }, 'io'], [330, { r: 5, sx: 1.03 }, 'io'], [520, {}]),
        right: seq([250, { r: 8, sx: 0.93 }, 'io'], [440, { r: -5, sx: 1.03 }, 'io'], [630, {}])
      }
    });
  }

  { /* 1Password's circular badge and stepped keyhole. */
    const ring = 'M12 2A10 10 0 1 0 12 22A10 10 0 1 0 12 2Z';
    const glyph = 'M11.03 6.05H12.97Q13.9 6.05 13.9 6.98V12.27Q13.9 12.58 13.73 12.64L13.05 13.18Q12.91 13.31 13.05 13.54L13.73 14.09Q13.9 14.2 13.9 14.45V17.02Q13.9 17.95 12.97 17.95H11.03Q10.1 17.95 10.1 17.02V11.73Q10.1 11.42 10.27 11.37L10.95 10.82Q11.09 10.69 10.95 10.46L10.27 9.91Q10.1 9.8 10.1 9.55V6.98Q10.1 6.05 11.03 6.05Z';
    const d = 'The keyhole turns to unlock, then clicks back into the badge';
    icon({ name: '1password', src: 'own', does: d, act: ACT_MS,
      keys: 'password, security, vault, keyhole, identity, authentication, circle, logo',
      parts: [
        { style: 'line', line: ring, body: ring, tone: 1 },
        { style: 'solid', solid: ring, cuts: [{ d: glyph }], tone: 1 },
        { style: 'line', line: glyph, tone: 2, move: 'key', pivot: [12, 12] },
        { style: 'solid', solid: glyph, tone: 2, move: 'key', pivot: [12, 12] }
      ],
      moves: { key: seq([150, { r: -12 }, 'io'], [350, { r: 10 }, 'io'], [520, {}]) }
    });
  }

  { /* Android's antennae and domed head sit above the two small eyes. */
    const head = 'M2 17.82C2.35 12.75 6.38 8.86 11.9 8.86C17.45 8.85 21.62 12.62 22 17.82Z';
    const antennaL = 'M8.29 9.43L5.02 6.74Q4.8 6.38 5.4 6.3Q5.9 6.15 6.66 6.63L9.03 9.74Z';
    const antennaR = 'M14.97 9.74L17.36 6.63Q17.77 6.21 18.24 6.18Q18.9 6.18 18.95 7.56L15.67 9.55Z';
    const eyeL = 'M6.69 13.68C7.01 13.19 7.6 13.01 8 13.27C8.4 13.54 8.46 14.15 8.13 14.65C7.81 15.14 7.22 15.33 6.82 15.06C6.42 14.79 6.36 14.18 6.69 13.68Z';
    const eyeR = 'M15.88 14.65C15.55 14.15 15.61 13.54 16.01 13.27C16.41 13 17 13.19 17.33 13.68C17.66 14.18 17.6 14.79 17.2 15.06C16.8 15.33 16.21 15.14 15.88 14.65Z';
    const does = 'The antennae sweep out and the eyes blink as the head nods';
    icon({ name: 'android', src: 'own', does, act: ACT_MS,
      keys: 'mobile, robot, phone, platform, antennae, head, software, logo',
      parts: [...shape(head, head, { tone: 1, move: 'head', pivot: [12, 17] }),
        ...shape(antennaL, antennaL, { tone: 2, move: 'head', pivot: [12, 17] }),
        ...shape(antennaR, antennaR, { tone: 2, move: 'head', pivot: [12, 17] }),
        { style: 'line', fill: eyeL, tone: 3, move: 'blink', pivot: [12, 14] },
        { style: 'solid', solid: eyeL, tone: 3, move: 'blink', pivot: [12, 14] },
        { style: 'line', fill: eyeR, tone: 3, move: 'blink', pivot: [12, 14] },
        { style: 'solid', solid: eyeR, tone: 3, move: 'blink', pivot: [12, 14] }],
      moves: {
        head: seq([170, { y: -0.25, r: -2 }, 'io'], [380, { y: 0.2, r: 2 }, 'io'], [560, {}]),
        blink: seq([270, { sy: 0.12 }, 'in'], [340, {}], [480, { sy: 0.12 }, 'in'], [550, {}])
      }
    });
  }
}
