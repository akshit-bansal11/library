/* Code logos from svgl (task 1): still icons, 16 styles (thin/line/bold/solid x rounded/sharp x normal/duo). */
{
  const R = (s, r) => s ? 0 : r;

  { /* ahooks: circle badge with italic lowercase a sitting lower-middle */
    const ring = (s, b) => C(12, 12, b ? 8.75 : 9.25);
    const aLine = (s, b) => b
      ? 'M14.05 11.95C13.55 11 12.8 10.85 12.05 10.9C10.55 11 9.4 12.45 9.3 14.6C9.2 15.85 9.75 16.55 10.85 16.55C12.05 16.55 13.15 15.35 13.85 13.2M14.05 11.95C13.7 13.7 13.65 15.1 13.95 15.85C14.15 16.3 14.45 16.65 14.85 16.8'
      : 'M14.15 12.85C13.65 11.85 12.85 11.7 12.05 11.75C10.45 11.85 9.25 13.4 9.15 15.65C9.05 17 9.65 17.75 10.8 17.75C12.1 17.75 13.25 16.5 13.95 14.2M14.15 12.85C13.75 14.75 13.7 16.25 14 17.05C14.2 17.55 14.55 17.9 15 18.1';
    const aOuter = 'M12.35 11.15C13.4 11.15 14.3 11.75 15 12.9C14.85 14.3 14.65 15.3 14.45 15.9C14.55 16.45 14.8 16.95 15.2 17.35C15.55 17.75 15.72 18.15 15.72 18.55L14.35 18.87C13.8 18.55 13.4 18.05 13.2 17.4C12.3 18.42 11.42 18.92 10.55 18.87C9.2 18.7 8.42 17.85 8.28 16.35C8.45 13.6 9.38 11.9 11 11.25C11.55 11.1 12 11.1 12.35 11.15Z';
    const aHole = 'M9.96 15.43L10.04 16.39C10.15 16.76 10.26 16.95 10.36 16.95H10.92C11.67 16.95 12.36 16.15 13 14.55L13.24 13.28C13.08 12.9 12.76 12.72 12.28 12.72H12.2C11.03 12.72 10.28 13.62 9.96 15.43Z';
    const aMark = aOuter + aHole;
    icon({
      name: 'ahooks', src: 'own',
      keys: 'ahooks, react hooks, letter a, circle, library, frontend, code, logo',
      parts: [
        { style: 'line', line: ring, body: ring },
        { style: 'line', tone: 2, line: aLine },
        { style: 'solid', solid: C(12, 12, 10) + aMark },
        { style: 'solid', tone: 2, tones: ['duotone'], solid: aMark }
      ]
    });
  }

  { /* algolia: stopwatch mark from the logo (square tile left out) */
    const ringLine = (s, b) => C(12.2, 13.55, b ? 7.15 : 7.65);
    const ringSolid = C(12.2, 13.55, 8.4) + C(12.2, 13.55, 5.9);
    const crownLine = s => s ? L([9.4, 3.25], [15, 3.25]) : L([10.15, 3.25], [14.25, 3.25]);
    const crownSolid = s => box(9.4, 2, 15, 4.5, R(s, 0.65));
    const sideLine = s => s ? L([3.87, 7.47], [6.13, 5.21]) : L([4.2, 7.14], [5.8, 5.54]);
    const sideSolid = s => P([[3.2, 6.8], [5.46, 4.54], [6.8, 5.88], [4.54, 8.14]], R(s, 0.55));
    const wedge = 'M12.2 13.55V8.87A4.68 4.68 0 0 1 16.34 11.39Z';
    icon({
      name: 'algolia', src: 'own',
      keys: 'algolia, search, stopwatch, timer, dial, api, code, logo',
      parts: [
        { style: 'line', line: ringLine, body: ringLine },
        { style: 'line', line: crownLine },
        { style: 'line', line: sideLine },
        { style: 'line', tone: 2, line: (s, b) => b ? '' : wedge, fill: (s, b) => b ? wedge : '' },
        { style: 'solid', solid: ringSolid },
        { style: 'solid', solid: crownSolid },
        { style: 'solid', solid: sideSolid },
        { style: 'solid', tone: 2, solid: wedge }
      ]
    });
  }

  { /* amp: circle badge with symmetric lightning bolt */
    const ring = (s, b) => C(12, 12, b ? 8.75 : 9.25);
    const bolt = s => {
      const r = R(s, 0.55);
      return P([
        [12.75, 5.93, 0], [13.52, 5.93, 0], [12.75, 10.48, 0],
        [15.75, 10.48, r], [11.25, 18.07, 0], [10.48, 18.07, 0],
        [11.25, 13.52, 0], [8.25, 13.52, r]
      ], r);
    };
    icon({
      name: 'amp', src: 'own',
      keys: 'amp, accelerated mobile pages, lightning, bolt, circle, web, code, logo',
      parts: [
        { style: 'line', line: ring, body: ring },
        { style: 'line', tone: 2, line: (s, b) => b ? '' : bolt(s), fill: (s, b) => b ? bolt(s) : '' },
        { style: 'solid', solid: s => C(12, 12, 10) + bolt(s) },
        { style: 'solid', tone: 2, tones: ['duotone'], solid: bolt }
      ]
    });
  }

  { /* ant-design: open diamond C bracket, right chevron and centre dot */
    const cLine = (s, b) => {
      const o = b ? 3.4 : 3.03, r = b ? 15.4 : 15.77;
      return L([r, 6.8], [12, o], [o, 12], [12, n(24 - o)], [r, 17.2]);
    };
    const chevLine = (s, b) => {
      const r = b ? 20.6 : 20.93;
      return L([n(r - 2.78), 9.22], [r, 12], [n(r - 2.78), 14.78]);
    };
    const diamond = (s, b) => {
      const o = b ? 3.4 : 3.03, r = b ? 20.6 : 20.93;
      return P([[12, o], [r, 12], [12, n(24 - o)], [o, 12]]);
    };
    const cSolid = s => s
      ? P([[16.53, 6.04], [12, 1.51], [1.51, 12], [12, 22.49], [16.53, 17.96], [15.01, 16.44], [12, 19.45], [4.55, 12], [12, 4.55], [15.01, 7.56]])
      : 'M16.53 6.04L12.85 2.36A1.2 1.2 0 0 0 11.15 2.36L2.36 11.15A1.2 1.2 0 0 0 2.36 12.85L11.15 21.64A1.2 1.2 0 0 0 12.85 21.64L16.53 17.96A1.08 1.08 0 0 0 15.01 16.44L12.21 19.22A0.3 0.3 0 0 1 11.79 19.22L4.78 12.21A0.3 0.3 0 0 1 4.78 11.79L11.79 4.78A0.3 0.3 0 0 1 12.21 4.78L15.01 7.56A1.08 1.08 0 0 0 16.53 6.04Z';
    const chevSolid = s => s
      ? P([[18.91, 8.46], [22.45, 12], [18.91, 15.54], [17.39, 14.02], [19.41, 12], [17.39, 9.98]])
      : 'M18.91 8.46L21.65 11.2A1.13 1.13 0 0 1 21.65 12.8L18.91 15.54A1.08 1.08 0 0 1 17.39 14.02L19.22 12.21A0.3 0.3 0 0 0 19.22 11.79L17.39 9.98A1.08 1.08 0 0 1 18.91 8.46Z';
    icon({
      name: 'ant-design', src: 'own',
      keys: 'ant design, antd, diamond, react ui, components, chevron, code, logo',
      parts: [
        { style: 'line', body: diamond },
        { style: 'line', line: cLine },
        { style: 'line', tone: 2, line: chevLine },
        { style: 'line', tone: 2, line: (s, b) => b ? '' : C(12, 12, 1.65), fill: (s, b) => b ? C(12, 12, 2.35) : '' },
        { style: 'solid', solid: cSolid },
        { style: 'solid', tone: 2, solid: chevSolid },
        { style: 'solid', tone: 2, solid: C(12, 12, 2.38) }
      ]
    });
  }

  { /* ark-ui: circle badge with geometric A and downward right tail */
    const ring = (s, b) => C(12, 12, b ? 8.75 : 9.25);
    const arkPts = [[8.25, 5.75], [15.75, 5.75], [19.3, 16.15], [13.15, 16.15], [13.15, 19.05], [10.7, 12.2], [10.3, 12.2], [8.9, 16.15], [4.7, 16.15]];
    const holePts = [[12, 7.4], [10.42, 11.85], [13.5, 11.85]];
    const holeLinePts = [[12, 7.4], [10.58, 11.4], [13.35, 11.4]];
    const scaled = (pts, k) => P(pts.map(([x, y]) => [n(12 + (x - 12) * k), n(12 + (y - 12) * k)]));
    const arkSolid = P(arkPts) + P(holePts);
    const arkLine = scaled(arkPts, 0.76) + scaled(holeLinePts, 0.76);
    const arkBold = scaled(arkPts, 0.8) + scaled(holePts, 0.8);
    icon({
      name: 'ark-ui', src: 'own',
      keys: 'ark ui, letter a, circle, components, headless, ui library, code, logo',
      parts: [
        { style: 'line', line: ring, body: ring },
        { style: 'line', tone: 2, line: (s, b) => b ? '' : arkLine, fill: (s, b) => b ? arkBold : '' },
        { style: 'solid', solid: C(12, 12, 10) + arkSolid },
        { style: 'solid', tone: 2, tones: ['duotone'], solid: arkSolid }
      ]
    });
  }

  { /* astro: symmetric A-frame rocket body with curved flame below */
    const bodySolid = s => s
      ? P([[8.85, 2], [15.15, 2], [19.93, 15.01], [14.57, 13.7], [12, 5.8], [9.43, 13.7], [4.07, 15.01]])
      : 'M8.63 2.6Q8.82 2 9.27 2H14.73Q15.18 2 15.37 2.6L19.93 15.01Q17.25 13.7 14.57 13.7L12.55 7.44A0.58 0.58 0 0 0 11.45 7.44L9.43 13.7Q6.75 13.7 4.07 15.01Z';
    const bodyLine = (s, b) => b
      ? (s ? P([[9.7, 3.25], [14.3, 3.25], [18, 13.3], [14.2, 12.7], [12, 6.9], [9.8, 12.7], [6, 13.3]])
        : 'M9.55 3.65Q9.7 3.25 10.05 3.25H13.95Q14.3 3.25 14.45 3.65L18 13.3Q16.1 12.7 14.2 12.7L12.6 7.9A0.62 0.62 0 0 0 11.4 7.9L9.8 12.7Q7.9 12.7 6 13.3Z')
      : (s ? P([[9.4, 2.75], [14.6, 2.75], [18.65, 13.85], [14, 12.95], [12, 6.2], [10, 12.95], [5.35, 13.85]])
        : 'M9.2 3.25Q9.35 2.75 9.75 2.75H14.25Q14.65 2.75 14.8 3.25L18.65 13.85Q16.3 12.95 14 12.95L12.55 7.4A0.58 0.58 0 0 0 11.45 7.4L10 12.95Q7.7 12.95 5.35 13.85Z');
    const flame = 'M9.23 19.03C8.33 18.21 8.06 16.47 8.44 15.22C9.09 16.01 10 16.26 10.93 16.4C12.38 16.62 13.8 16.54 15.14 15.88L15.61 15.6C15.73 15.97 15.76 16.33 15.72 16.71C15.61 17.63 15.16 18.33 14.43 18.87C13.9 19.25 13.3 19.6 12.9 20.1C12.5 20.6 12.45 21.2 12.75 22C12.1 21.7 11.65 21.2 11.35 20.4C11.15 19.8 11.28 19.3 11.23 18.94C11.14 18.35 10.87 18.08 10.34 18.07C9.8 18.05 9.37 18.38 9.23 19.03Z';
    icon({
      name: 'astro', src: 'own',
      keys: 'astro, rocket, flame, web framework, islands, static site, code, logo',
      parts: [
        { style: 'line', line: bodyLine, body: bodyLine },
        { style: 'line', tone: 2, line: (s, b) => b ? '' : flame, fill: (s, b) => b ? flame : '' },
        { style: 'solid', solid: bodySolid },
        { style: 'solid', tone: 2, solid: flame }
      ]
    });
  }
}
