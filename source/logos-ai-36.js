/* Code and AI brand marks, drawn on a 24 grid (still icons, 16 styles). */
{
  const add = (name, keys, ...parts) => icon({ name, src: 'own', keys, parts: parts.flat() });
  const oval = (x, y, rx, ry) => `M${n(x - rx)} ${y}a${rx} ${ry} 0 1 0 ${n(2 * rx)} 0a${rx} ${ry} 0 1 0 ${n(-2 * rx)} 0Z`;

  { /* base44: sliced circle with upper dome and chamfered lower base cap. */
    const domeLine = 'M2.77 12.6L3.92 13.75H20.08L21.23 12.6A9.25 9.25 0 1 0 2.77 12.6Z';
    const capLine = 'M5.4 17.6H18.6L19.02 18.02A9.25 9.25 0 0 1 4.98 18.02Z';
    const domeSolid = s => s
      ? 'M2.06 13.07L3.54 14.5H20.46L21.94 13.07A10 10 0 1 0 2.06 13.07Z'
      : 'M2.04 12.87Q2.06 13.07 2.24 13.25L3.36 14.32Q3.54 14.5 3.79 14.5H20.21Q20.46 14.5 20.64 14.32L21.76 13.25Q21.94 13.07 21.96 12.87A10 10 0 1 0 2.04 12.87Z';
    const capSolid = s => s
      ? 'M4.85 17H19.15L19.97 18.04A10 10 0 0 1 4.03 18.04Z'
      : 'M5.1 17H18.9Q19.15 17 19.31 17.2L19.84 17.87Q19.97 18.04 19.83 18.22A10 10 0 0 1 4.17 18.22Q4.03 18.04 4.16 17.87L4.69 17.2Q4.85 17 5.1 17Z';
    add('base44', 'base44, base 44, ai, app builder, code, low code, platform, logo',
      { style: 'line', line: domeLine, body: domeLine },
      { style: 'line', line: capLine, tone: 2 },
      { style: 'solid', solid: domeSolid },
      { style: 'solid', solid: capSolid, tone: 2 }
    );
  }

  { /* rork: solid disc followed by geometric letter R. */
    const discLine = C(6.14, 12.09, 3.39);
    const discSolid = C(6.14, 12.09, 4.14);
    const rLine = (s, b) => {
      const y = s ? 17.1 : (b ? 15.85 : 16.35);
      return `M15.46 ${y}V7.56H18.6C20.28 7.56 21.24 8.38 21.24 9.98C21.24 11.58 20.28 12.41 18.6 12.41H15.46M19.5 12.41C20.72 12.82 21.02 13.78 21.12 15.05L21.24 ${y}`;
    };
    const rSolid = s => {
      const outer = 'M14.7 6.9H18.69C20.73 6.9 22 7.93 22 9.73C22 11.01 21.45 11.83 20.48 12.25C21.29 12.74 21.7 13.45 21.79 14.49L21.99 17.1H20.49L20.28 14.62C20.2 13.68 19.65 13.08 18.77 13.08H16.21V17.1H14.7Z';
      const hole = s
        ? 'M16.21 8.21H18.65C19.89 8.21 20.49 8.78 20.49 9.96C20.49 11.15 19.88 11.74 18.65 11.74H16.21Z'
        : 'M16.21 8.43Q16.21 8.21 16.43 8.21H18.65C19.89 8.21 20.49 8.78 20.49 9.96C20.49 11.15 19.88 11.74 18.65 11.74H16.43Q16.21 11.74 16.21 11.52Z';
      return outer + hole;
    };
    add('rork', 'rork, mobile app, ai, code, react native, builder, disc, logo',
      { style: 'line', line: discLine, body: discLine },
      { style: 'line', line: rLine, tone: 2 },
      { style: 'solid', solid: discSolid },
      { style: 'solid', solid: rSolid, tone: 2 }
    );
  }

  { /* pear-ai: pear silhouette with leaf above, eye dot and highlight crescent. */
    const pearLine = 'M12 7.45C14.15 7.45 14.23 7.58 14.68 9.22C14.81 9.72 14.96 10.31 15.18 10.98C15.86 13.21 15.98 13.55 16.12 13.9C16.24 14.16 16.36 14.51 16.77 15.72C17.55 18.18 16.65 21.17 12 21.25C7.35 21.17 6.45 18.18 7.23 15.72C7.64 14.51 7.76 14.16 7.88 13.9C8.02 13.55 8.14 13.21 8.82 10.98C9.04 10.31 9.19 9.72 9.32 9.22C9.77 7.58 9.85 7.45 12 7.45Z';
    const leafLine = s => s
      ? 'M13.85 4.75C14.1 3.7 15 2.75 16.5 2.5'
      : 'M13.85 4.75C14.1 3.8 14.9 2.95 16.15 2.75';
    const eyeLine = C(14.28, 12.96, 0.55);
    const pearSolid = 'M12 6.7C14.78 6.7 14.88 6.82 15.4 8.96C15.53 9.48 15.69 10.09 15.92 10.79C16.61 13.05 16.74 13.4 16.87 13.75C16.99 14.01 17.11 14.36 17.51 15.57C18.38 18.35 17.34 21.91 12 22C6.66 21.91 5.62 18.35 6.49 15.57C6.89 14.36 7.01 14.01 7.13 13.75C7.26 13.4 7.39 13.05 8.08 10.79C8.31 10.09 8.47 9.48 8.6 8.96C9.12 6.82 9.22 6.7 12 6.7Z';
    const leafSolid = s => s
      ? 'M13.35 5.65C13.35 4.2 14.2 2.15 17 2C16.95 4.1 15.85 5.75 13.35 5.65Z'
      : 'M13.35 5.65C13.35 4.2 14.15 2.25 16.85 2.02Q17 2 16.98 2.15C16.85 4.15 15.8 5.75 13.35 5.65Z';
    const eyeSolid = C(14.55, 12.95, 0.65);
    const crescent = 'M15.25 14.6C16.1 15.1 16.45 16 16.45 16.85C16.45 18.2 14.95 19.15 14.3 19.3C14.8 18.65 15.35 17.85 15.35 16.85C15.35 15.85 14.9 15.05 15.25 14.6Z';
    add('pear-ai', 'pear ai, pearai, code editor, ai, ide, coding, fruit, logo',
      { style: 'line', line: pearLine, body: pearLine },
      { style: 'line', line: leafLine, tone: 2 },
      { style: 'line', fill: (s, b) => b ? '' : eyeLine, tone: 2 },
      { style: 'solid', solid: pearSolid, cuts: [{ d: eyeSolid }, { d: crescent }] },
      { style: 'solid', solid: leafSolid, tone: 2 },
      { style: 'solid', tones: ['duotone'], solid: eyeSolid + crescent, tone: 2 }
    );
  }

  { /* qodo: anteater head with sunglasses and nose tip in front of a disc. */
    const circleBody = C(10.46, 12, 7.71);
    const circleArcs = 'M3.4 15.1A7.71 7.71 0 1 1 18 10.35M17.36 15.46A7.71 7.71 0 0 1 7.3 19.03';
    const headLine = 'M3.4 15.1L4.6 11.4Q5.5 8.5 6.4 8Q7.3 7.6 8.1 8.4Q9.2 8.7 10.3 8.1Q11.4 7.1 12.6 7.7C15.2 8.2 17.1 9.1 18 10.35C18.9 11.6 19.4 13.3 19.6 15.1L19.4 16C18.6 15.7 18 15.6 17.36 15.46C15.2 15.1 13.1 14.8 11.45 14.8C9.8 15.9 8.4 17.4 7.3 19.03';
    const shades = s => s
      ? 'M9.4 10.3H16.2V10.95L15.6 12H13.45L12.8 11.2L12.15 12H10.1L9.4 10.95Z'
      : 'M9.4 10.3H16.2V10.95L15.65 11.85Q15.5 12 15.2 12H13.45L12.8 11.2L12.15 12H10.3Q9.9 12 9.75 11.75L9.4 10.95Z';
    const noseLine = s => s
      ? 'M20.5 15L22 15.75L21.5 16.45L20.35 16.35Z'
      : 'M20.5 15L21.85 15.7Q22.1 15.95 21.85 16.25Q21.65 16.45 21.35 16.45L20.35 16.35Z';
    const circleSolid = 'M2.26 14.06A8.46 8.46 0 1 1 18.52 9.42C16.7 8 15.1 6.75 12.65 6.25Q11.55 5.45 10.3 6.55Q9.1 6.95 8 6.9Q6.5 6.1 5.35 7.45Q4.2 9.6 2.26 14.06ZM17.34 16.92A8.46 8.46 0 0 1 8.52 20.23C9.6 18.5 10.7 16.85 11.8 15.8C14 15.95 15.8 16.4 17.34 16.92Z';
    const headSolid = 'M2.75 15.5L4.3 10.9Q5.3 7.8 6.4 7.4Q7.25 7.2 8.1 8.1Q9.3 8.3 10.5 7.7Q11.55 6.7 12.65 7.35C16.2 7.8 18.6 10.6 20.3 14.9L20.1 16.3C17.2 15.6 14 14.8 11.45 14.6C9.6 15.8 8.1 17.7 6.9 19.68C4.8 18.6 3.55 17.2 2.75 15.5Z';
    const noseSolid = s => s
      ? 'M20.75 15.05L22 15.75L21.5 16.45L20.55 16.4Z'
      : 'M20.75 15.05L21.85 15.65Q22.1 15.95 21.85 16.25Q21.65 16.45 21.4 16.45L20.55 16.4Z';
    add('qodo', 'qodo, codium, ai, code review, testing, anteater, mascot, logo',
      { style: 'line', line: circleArcs, body: circleBody },
      { style: 'line', line: headLine, tone: 2 },
      { style: 'line', fill: shades, tone: 2 },
      { style: 'line', fill: noseLine, tone: 2 },
      { style: 'solid', solid: circleSolid },
      { style: 'solid', solid: headSolid, cuts: [{ d: shades }], tone: 2 },
      { style: 'solid', solid: noseSolid, tone: 2 }
    );
  }

  { /* jules: squid dome with two oval eyes, two middle legs and two hooked outer arms. */
    const bodyLine = 'M6.8 14.65V7.75A5.2 5.2 0 0 1 17.2 7.75V14.65Z';
    const armsLine = 'M6.8 14.65C6.8 17.8 6.3 21.2 5 21.2C3.95 21.2 3.85 19.8 3.85 18.45M17.2 14.65C17.2 17.8 17.7 21.2 19 21.2C20.05 21.2 20.15 19.8 20.15 18.45';
    const legsLine = L([10.25, 14.65], [10.25, 19.45]) + L([13.75, 14.65], [13.75, 19.45]);
    const eyes = oval(9.3, 11.05, 0.9, 1.2) + oval(14.7, 11.05, 0.9, 1.2);
    const squidSolid = s => {
      const capL = s ? 'H11.1' : 'A0.85 0.85 0 0 0 11.1 19.45';
      const capR = s ? 'H14.6' : 'A0.85 0.85 0 0 0 14.6 19.45';
      const tipL = s ? 'L4.65 18.45' : 'A0.8 0.8 0 0 1 4.65 18.45';
      const tipR = s ? 'L20.95 18.45' : 'A0.8 0.8 0 0 1 20.95 18.45';
      return `M7.6 14.65H9.4V19.45${capL}V14.65H12.9V19.45${capR}V14.65H16.4C16.4 17.4 16.95 20.4 18.85 20.4C19.25 20.4 19.35 19.6 19.35 18.45${tipR}C20.95 20.4 20.6 22 19 22C17.9 22 17.95 18.5 17.95 14.65V7.75A5.95 5.95 0 0 0 6.05 7.75V14.65C6.05 18.5 6.1 22 5 22C3.4 22 3.05 20.4 3.05 18.45${tipL}C4.65 19.6 4.75 20.4 5.15 20.4C7.05 20.4 7.6 17.4 7.6 14.65Z`;
    };
    add('jules', 'jules, google jules, coding agent, ai, squid, octopus, mascot, logo',
      { style: 'line', line: bodyLine, body: bodyLine },
      { style: 'line', line: armsLine + legsLine },
      { style: 'line', fill: eyes, tone: 2 },
      { style: 'solid', solid: squidSolid, cuts: [{ d: eyes }] },
      { style: 'solid', tones: ['duotone'], solid: eyes, tone: 2 }
    );
  }

  { /* emergent: leaning round letter e with slanted crossbar and separate lower arc. */
    const upperLine = 'M4.5 15.9A8.46 8.46 0 1 1 19.97 9.17Z';
    const lowerLine = 'M20.36 13.32A8.46 8.46 0 0 1 7.39 19.09';
    const upperSolid = s => {
      const outer = s
        ? 'M3.85 17.78A10 10 0 1 1 21.78 9.96Z'
        : 'M4.1 17.67Q3.85 17.78 3.71 17.55A10 10 0 1 1 21.84 9.73Q21.92 9.9 21.78 9.96Z';
      const inner = s
        ? 'M5.32 13.78A6.92 6.92 0 1 1 17.85 8.32Z'
        : 'M5.45 13.5Q5.32 13.78 5.6 13.66L17.57 8.44Q17.85 8.32 17.72 8.05A6.92 6.92 0 1 0 5.45 13.5Z';
      return outer + inner;
    };
    const lowerSolid = s => s
      ? 'M21.88 13.55A10 10 0 0 1 5.98 19.99L7.84 17.53A6.92 6.92 0 0 0 18.84 13.07Z'
      : 'M21.88 13.55A10 10 0 0 1 5.98 19.99A1.54 1.54 0 0 1 7.84 17.53A6.92 6.92 0 0 0 18.84 13.07A1.54 1.54 0 0 1 21.88 13.55Z';
    add('emergent', 'emergent, ai, app builder, coding, agent, letter e, monogram, logo',
      { style: 'line', line: upperLine, body: upperLine },
      { style: 'line', line: lowerLine, tone: 2 },
      { style: 'solid', solid: upperSolid },
      { style: 'solid', solid: lowerSolid, tone: 2 }
    );
  }
}
