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

/* Code logos from svgl (task 2): still icons, 16 styles (thin/line/bold/solid x rounded/sharp x normal/duo). */
{
  const R = (s, r) => s ? 0 : r;
  const sc = (v, k) => n(12 + (v - 12) * k);

  { /* auth-js: symmetric shield with inner circle and tilted key */
    const shield = (k, s) => {
      const X = x => sc(x, k), Y = y => sc(y, k);
      return s
        ? `M12 ${Y(2)}L${X(21)} ${Y(4.75)}V${Y(6.45)}C${X(20.92)} ${Y(10.67)} ${X(19.08)} ${Y(19.66)} 12 ${Y(22)}C${X(4.92)} ${Y(19.66)} ${X(3.08)} ${Y(10.67)} ${X(3)} ${Y(6.45)}V${Y(4.75)}Z`
        : `M12 ${Y(2)}Q${X(12.35)} ${Y(2)} ${X(12.67)} ${Y(2.11)}L${X(20.5)} ${Y(4.46)}Q${X(21)} ${Y(4.62)} ${X(21)} ${Y(5.15)}V${Y(6.45)}C${X(20.92)} ${Y(10.67)} ${X(19.08)} ${Y(19.66)} ${X(12.45)} ${Y(21.88)}Q12 ${Y(22.02)} ${X(11.55)} ${Y(21.88)}C${X(4.92)} ${Y(19.66)} ${X(3.08)} ${Y(10.67)} ${X(3)} ${Y(6.45)}V${Y(5.15)}Q${X(3)} ${Y(4.62)} ${X(3.5)} ${Y(4.46)}L${X(11.33)} ${Y(2.11)}Q${X(11.65)} ${Y(2)} 12 ${Y(2)}Z`;
    };
    const keyShape = (k, s) => {
      const X = x => n(12 + (x - 11.82) * k), Y = y => n(11.88 + (y - 11.71) * k), r = n(1.88 * k), hr = n(0.5 * k);
      const outer = s
        ? `M${X(12.76)} ${Y(11.9)}L${X(14.5)} ${Y(13.55)}V${Y(14.37)}H${X(13.08)}V${Y(13.75)}H${X(12.42)}V${Y(13.1)}H${X(11.6)}L${X(11.35)} ${Y(12.78)}A${r} ${r} 0 1 1 ${X(12.86)} ${Y(11.45)}Z`
        : `M${X(12.76)} ${Y(11.9)}L${X(14.35)} ${Y(13.42)}Q${X(14.5)} ${Y(13.58)} ${X(14.5)} ${Y(13.8)}V${Y(14.22)}Q${X(14.5)} ${Y(14.37)} ${X(14.35)} ${Y(14.37)}H${X(13.3)}Q${X(13.08)} ${Y(14.37)} ${X(13.08)} ${Y(14.12)}V${Y(13.9)}Q${X(13.08)} ${Y(13.75)} ${X(12.9)} ${Y(13.75)}H${X(12.6)}Q${X(12.42)} ${Y(13.75)} ${X(12.42)} ${Y(13.55)}V${Y(13.3)}Q${X(12.42)} ${Y(13.12)} ${X(12.22)} ${Y(13.1)}L${X(11.75)} ${Y(13.02)}Q${X(11.52)} ${Y(12.95)} ${X(11.35)} ${Y(12.78)}A${r} ${r} 0 1 1 ${X(12.86)} ${Y(11.45)}Q${X(12.75)} ${Y(11.72)} ${X(12.76)} ${Y(11.9)}Z`;
      return outer + C(X(10.52), Y(10.25), hr);
    };
    const shieldLine = (s, b) => shield(b ? 0.865 : 0.92, s);
    const ringLine = (s, b) => C(12, 11.88, b ? 4.4 : 4.12);
    const keyLine = (s, b) => keyShape(b ? 0.72 : 0.78, s);
    icon({
      name: 'auth-js', src: 'own',
      keys: 'auth js, nextauth, authentication, shield, key, security, login, code, logo',
      parts: [
        { style: 'line', line: shieldLine, body: shieldLine },
        { style: 'line', line: ringLine },
        { style: 'line', tone: 2, fill: keyLine },
        { style: 'solid', solid: s => shield(1, s) + C(12, 11.88, 4.12) },
        { style: 'solid', tone: 2, solid: s => keyShape(1, s) }
      ]
    });
  }

  { /* auth0: symmetric shield formed around a five-pointed star cutout */
    const pt = (x, y, k) => `${sc(x, k)} ${sc(y, k)}`;
    const shield = k => `M${pt(18.36, 2, k)}L${pt(20.32, 8.2, k)}C${pt(21.44, 11.8, k)} ${pt(20.28, 15.88, k)} ${pt(17.14, 18.21, k)}L${pt(12, 22, k)}L${pt(6.86, 18.21, k)}C${pt(3.72, 15.88, k)} ${pt(2.56, 11.8, k)} ${pt(3.68, 8.2, k)}L${pt(5.64, 2, k)}Z`;
    const star = k => `M${pt(12, 2, k)}L${pt(13.96, 8.19, k)}L${pt(20.32, 8.2, k)}L${pt(15.17, 12.01, k)}L${pt(17.14, 18.21, k)}L${pt(12, 14.39, k)}L${pt(6.86, 18.21, k)}L${pt(8.83, 12.01, k)}L${pt(3.68, 8.2, k)}L${pt(10.04, 8.19, k)}Z`;
    const left = k =>
      `M${pt(5.64, 2, k)}H12L${pt(10.04, 8.19, k)}H${pt(3.68, 8.2, k)}Z` +
      `M${pt(3.68, 8.2, k)}L${pt(8.83, 12.01, k)}L${pt(6.86, 18.21, k)}C${pt(3.72, 15.88, k)} ${pt(2.56, 11.8, k)} ${pt(3.68, 8.2, k)}Z` +
      `M${pt(6.86, 18.21, k)}L${pt(12, 14.39, k)}V${sc(22, k)}Z`;
    const right = k =>
      `M12 ${sc(2, k)}H${pt(18.36, 2, k)}L${pt(20.32, 8.2, k)}H${pt(13.96, 8.19, k)}Z` +
      `M${pt(20.32, 8.2, k)}C${pt(21.44, 11.8, k)} ${pt(20.28, 15.88, k)} ${pt(17.14, 18.21, k)}L${pt(15.17, 12.01, k)}Z` +
      `M${pt(12, 14.39, k)}L${pt(17.14, 18.21, k)}L${pt(12, 22, k)}Z`;
    const lk = b => b ? 0.875 : 0.925;
    const wingsBody = k =>
      `M${pt(5.64, 2, k)}H12L${pt(10.04, 8.19, k)}H${pt(3.68, 8.2, k)}Z` +
      `M12 ${sc(2, k)}H${pt(18.36, 2, k)}L${pt(20.32, 8.2, k)}H${pt(13.96, 8.19, k)}Z` +
      `M${pt(3.68, 8.2, k)}L${pt(8.83, 12.01, k)}L${pt(6.86, 18.21, k)}C${pt(3.72, 15.88, k)} ${pt(2.56, 11.8, k)} ${pt(3.68, 8.2, k)}Z` +
      `M${pt(20.32, 8.2, k)}C${pt(21.44, 11.8, k)} ${pt(20.28, 15.88, k)} ${pt(17.14, 18.21, k)}L${pt(15.17, 12.01, k)}Z` +
      `M${pt(6.86, 18.21, k)}L${pt(12, 14.39, k)}L${pt(17.14, 18.21, k)}L${pt(12, 22, k)}Z`;
    icon({
      name: 'auth0', src: 'own',
      keys: 'auth0, okta, authentication, shield, star, security, login, identity, code, logo',
      parts: [
        { style: 'line', body: (s, b) => wingsBody(lk(b)) },
        { style: 'line', line: (s, b) => shield(lk(b)) },
        { style: 'line', tone: 2, line: (s, b) => star(lk(b)) },
        { style: 'solid', tones: ['normal'], solid: shield(1) + star(1) },
        { style: 'solid', tones: ['duotone'], solid: left(1) },
        { style: 'solid', tone: 2, tones: ['duotone'], solid: right(1) }
      ]
    });
  }

  { /* authy: circle badge with two interlocking tilted U-links */
    const ringLine = (s, b) => C(12, 12, b ? 8.75 : 9.25);
    const linkLine = (sign, k) => {
      const X = x => n(12 + sign * (x - 12) * k), Y = y => n(12 + sign * (y - 12) * k), r = n(3.56 * k);
      return `M${X(14.17)} ${Y(11.65)}L${X(11.77)} ${Y(9.26)}A${r} ${r} 0 0 0 ${X(6.74)} ${Y(14.29)}L${X(9.14)} ${Y(16.69)}`;
    };
    const linkSolid = (sign, s) => {
      const X = x => n(12 + sign * (x - 12)), Y = y => n(12 + sign * (y - 12));
      const cap1 = s ? `L${X(8.51)} ${Y(17.31)}L${X(9.77)} ${Y(16.06)}` : `L${X(8.51)} ${Y(17.31)}A0.89 0.89 0 0 0 ${X(9.77)} ${Y(16.06)}`;
      const cap2 = s ? `L${X(13.55)} ${Y(12.28)}L${X(14.8)} ${Y(11.02)}` : `L${X(13.55)} ${Y(12.28)}A0.89 0.89 0 0 0 ${X(14.8)} ${Y(11.02)}`;
      return `M${X(14.8)} ${Y(11.02)}L${X(12.41)} ${Y(8.62)}A4.45 4.45 0 0 0 ${X(6.11)} ${Y(14.92)}${cap1}L${X(7.37)} ${Y(13.66)}A2.67 2.67 0 0 1 ${X(11.15)} ${Y(9.88)}${cap2}Z`;
    };
    const l1 = s => linkSolid(1, s), l2 = s => linkSolid(-1, s);
    icon({
      name: 'authy', src: 'own',
      keys: 'authy, twilio, 2fa, totp, authenticator, circle, links, security, code, logo',
      parts: [
        { style: 'line', line: ringLine, body: ringLine },
        { style: 'line', line: (s, b) => linkLine(1, b ? 0.9 : 1) },
        { style: 'line', tone: 2, line: (s, b) => linkLine(-1, b ? 0.9 : 1) },
        { style: 'solid', solid: s => C(12, 12, 10) + l1(s) + l2(s) },
        { style: 'solid', tone: 2, tones: ['duotone'], solid: l2 }
      ]
    });
  }

  { /* babel: slanted brush-script capital B from the wordmark */
    const bOuter = s => s
      ? 'M4.2 20.5L9.4 7.3L5.8 8.6L5.1 7.4C7.0 5.6 9.5 4.0 13.0 3.0C16.2 2.2 18.8 3.2 19.4 5.2C19.9 6.8 19.0 8.5 16.5 9.9C18.2 10.6 18.6 12.1 17.6 13.6C16.2 15.7 13.5 17.4 9.5 18.7L4.2 20.5Z'
      : 'M4.2 20.5L9.4 7.3C8.1 7.6 6.8 8.0 5.8 8.6Q5.1 8.8 5.1 7.9Q5.1 7.3 5.7 6.8C7.5 5.2 9.8 3.9 13.0 3.0C16.2 2.2 18.8 3.2 19.4 5.2C19.9 6.8 19.0 8.5 16.5 9.9C18.2 10.6 18.6 12.1 17.6 13.6C16.2 15.7 13.5 17.4 9.5 18.7C7.5 19.3 5.7 19.8 4.2 20.5Z';
    const bHole1 = 'M12.8 5.3C15.0 4.8 16.7 5.2 16.9 6.3C17.1 7.5 15.4 8.9 12.6 9.9L10.8 10.4Z';
    const bHole2 = 'M9.7 12.8C12.3 11.9 14.9 11.7 15.2 12.7C15.5 13.7 13.8 15.2 10.9 16.4L7.7 17.5Z';
    const bStem = s => s
      ? 'M4.2 20.5L9.4 7.3L5.8 8.6L5.1 7.4C7.0 5.6 9.5 4.0 13.0 3.0L12.8 5.3L10.8 10.4L9.7 12.8L7.7 17.5L6.8 19.5Z'
      : 'M4.2 20.5L9.4 7.3C8.1 7.6 6.8 8.0 5.8 8.6Q5.1 8.8 5.1 7.9Q5.1 7.3 5.7 6.8C7.5 5.2 9.8 3.9 13.0 3.0L12.8 5.3L10.8 10.4L9.7 12.8L7.7 17.5L6.8 19.5C5.9 19.8 5.0 20.1 4.2 20.5Z';
    const bBowls = 'M13.0 3.0C16.2 2.2 18.8 3.2 19.4 5.2C19.9 6.8 19.0 8.5 16.5 9.9C18.2 10.6 18.6 12.1 17.6 13.6C16.2 15.7 13.5 17.4 9.5 18.7C8.5 19.0 7.6 19.3 6.8 19.5L7.7 17.5L10.9 16.4C13.8 15.2 15.5 13.7 15.2 12.7C14.9 11.7 12.3 11.9 9.7 12.8L10.8 10.4L12.6 9.9C15.4 8.9 17.1 7.5 16.9 6.3C16.7 5.2 15.0 4.8 12.8 5.3Z';
    const stemLine = 'M5.8 19.2L11.4 5.2';
    const bowlLine = 'M5.6 7.8C8.1 5.6 10.6 4.4 13.4 3.8C16.6 3.1 18.4 4.1 18.4 5.8C18.4 7.7 16.2 9.7 11.0 11.4C15.6 10.4 17.3 11.6 16.6 13.6C15.6 16.0 12.0 17.9 5.8 19.2';
    icon({
      name: 'babel', src: 'own',
      keys: 'babel, javascript, compiler, transpiler, letter b, script, brush, code, logo',
      parts: [
        { style: 'line', body: bOuter },
        { style: 'line', line: stemLine },
        { style: 'line', tone: 2, line: bowlLine },
        { style: 'solid', tones: ['normal'], solid: s => bOuter(s) + bHole1 + bHole2 },
        { style: 'solid', tones: ['duotone'], solid: bStem },
        { style: 'solid', tone: 2, tones: ['duotone'], solid: bBowls }
      ]
    });
  }

  { /* base-ui: tall curved wing on the left and semicircle bowl on the right */
    const leftLine = (s, b) => b
      ? 'M5.52 3.25A4.77 5.5 0 0 1 10.29 8.75V20.75A4.77 5.5 0 0 1 5.52 15.25Z'
      : 'M5.02 2.75A5.77 6.5 0 0 1 10.79 9.25V21.25A5.77 6.5 0 0 1 5.02 14.75Z';
    const rightLine = (s, b) => b
      ? 'M13.71 8.69A4.77 6.03 0 0 1 13.71 20.75Z'
      : 'M13.21 8.19A5.77 6.53 0 0 1 13.21 21.25Z';
    const leftSolid = 'M4.27 2A7.27 8 0 0 1 11.54 10V22A7.27 8 0 0 1 4.27 14Z';
    const rightSolid = s => s
      ? 'M12.46 7.44A7.27 7.28 0 0 1 12.46 22Z'
      : 'M12.46 7.91A0.46 0.46 0 0 1 12.92 7.47A7.27 7.28 0 0 1 12.46 22Z';
    icon({
      name: 'base-ui', src: 'own',
      keys: 'base ui, mui, react, components, headless, letter b, design system, code, logo',
      parts: [
        { style: 'line', line: leftLine, body: leftLine },
        { style: 'line', tone: 2, line: rightLine },
        { style: 'solid', solid: leftSolid },
        { style: 'solid', tone: 2, solid: rightSolid }
      ]
    });
  }

  { /* better-auth: blocky 4x3 interlocking T and C pixel mark (square tile left out) */
    const leftSolid = s => P([[2, 4.8], [7, 4.8], [7, 9.6], [12, 9.6], [12, 14.4], [7, 14.4], [7, 19.2], [2, 19.2]], R(s, 0.45));
    const rightSolid = s => P([[12, 4.8], [22, 4.8], [22, 19.2], [12, 19.2], [12, 14.4], [17, 14.4], [17, 9.6], [12, 9.6]], R(s, 0.45));
    const leftLine = (s, b) => b
      ? P([[3.25, 6.05], [6.75, 6.05], [6.75, 10.05], [10.75, 10.05], [10.75, 13.95], [6.75, 13.95], [6.75, 17.95], [3.25, 17.95]], R(s, 0.4))
      : P([[2.75, 5.55], [6.25, 5.55], [6.25, 10.35], [11.25, 10.35], [11.25, 13.65], [6.25, 13.65], [6.25, 18.45], [2.75, 18.45]], R(s, 0.4));
    const rightLine = (s, b) => b
      ? P([[13.25, 6.05], [20.75, 6.05], [20.75, 17.95], [13.25, 17.95], [13.25, 14.45], [17.25, 14.45], [17.25, 9.55], [13.25, 9.55]], R(s, 0.4))
      : P([[12.75, 5.55], [21.25, 5.55], [21.25, 18.45], [12.75, 18.45], [12.75, 15.15], [17.75, 15.15], [17.75, 8.85], [12.75, 8.85]], R(s, 0.4));
    icon({
      name: 'better-auth', src: 'own',
      keys: 'better auth, authentication, blocks, pixels, security, login, framework, code, logo',
      parts: [
        { style: 'line', line: leftLine, body: leftLine },
        { style: 'line', tone: 2, line: rightLine },
        { style: 'solid', solid: leftSolid },
        { style: 'solid', tone: 2, solid: rightSolid }
      ]
    });
  }
}

/* Code logos from svgl (task 3): still icons, 16 styles (thin/line/bold/solid x rounded/sharp x normal/duo). */
{
  const R = (s, r) => s ? 0 : r;

  { /* biomejs: equilateral triangle with concentric curved wave cutout on the left */
    const fullSolid = 'M12 3.34L7.55 11.06A10.05 10.05 0 0 1 12.82 10.87L14.32 11.23L12.91 17.23L11.4 16.88A3.88 3.88 0 0 0 7.01 18.97L5.62 18.29A5.43 5.43 0 0 1 11.75 15.37L12.46 12.38A8.5 8.5 0 0 0 2 20.66H22Z';
    const peakSolid = 'M12 3.34L22 20.66H12.1L14.32 11.23L12.82 10.87A10.05 10.05 0 0 0 7.55 11.06Z';
    const waveSolid = 'M2 20.66A8.5 8.5 0 0 1 12.46 12.38L11.75 15.37A5.43 5.43 0 0 0 5.62 18.29L7.01 18.97A3.88 3.88 0 0 1 11.4 16.88L12.91 17.23L12.1 20.66Z';
    const triLine = (s, b) => b
      ? P([[12, 5.84], [19.83, 19.41], [4.17, 19.41]])
      : P([[12, 4.84], [20.7, 19.91], [3.3, 19.91]]);
    const waveLine = (s, b) => b
      ? 'M8.65 11.95C10.2 11.55 11.6 11.65 12.6 12L11.7 15.7C10.35 15.4 9.05 15.7 8.4 16.2'
      : 'M7.75 12.2C9.75 11.4 11.9 11.45 13.6 11.85L12.35 16.95C10.45 16.45 8.5 16.95 7.2 17.95';
    icon({
      name: 'biomejs', src: 'own',
      keys: 'biome, biomejs, formatter, linter, toolchain, triangle, wave, javascript, code, logo',
      parts: [
        { style: 'line', line: triLine, body: triLine },
        { style: 'line', tone: 2, line: waveLine },
        { style: 'solid', tones: ['normal'], solid: fullSolid },
        { style: 'solid', tones: ['duotone'], solid: peakSolid },
        { style: 'solid', tone: 2, tones: ['duotone'], solid: waveSolid }
      ]
    });
  }

  { /* bitwarden: symmetric flat-top shield split down the middle, right half hollowed */
    const sh = (kx, ky, s) => {
      const X = x => n(12 + (x - 12) * kx), Y = y => n(12 + (y - 12) * ky);
      const top = Y(2), bot = Y(22), side = Y(12.83), l = X(3.65), r = X(20.35);
      const qr = R(s, n(0.83 * kx)), qt = R(s, n(0.83 * ky));
      const c1y = Y(17.4), c2y = Y(20.7), c2l = X(9.03), c2r = X(14.97);
      return {
        full: s
          ? `M${l} ${top}H${r}V${side}C${r} ${c1y} ${c2r} ${c2y} 12 ${bot}C${c2l} ${c2y} ${l} ${c1y} ${l} ${side}Z`
          : `M${n(l + qr)} ${top}H${n(r - qr)}Q${r} ${top} ${r} ${n(top + qt)}V${side}C${r} ${c1y} ${c2r} ${c2y} 12 ${bot}C${c2l} ${c2y} ${l} ${c1y} ${l} ${side}V${n(top + qt)}Q${l} ${top} ${n(l + qr)} ${top}Z`,
        left: s
          ? `M${l} ${top}H12V${bot}C${c2l} ${c2y} ${l} ${c1y} ${l} ${side}Z`
          : `M${n(l + qr)} ${top}H12V${bot}C${c2l} ${c2y} ${l} ${c1y} ${l} ${side}V${n(top + qt)}Q${l} ${top} ${n(l + qr)} ${top}Z`,
        right: s
          ? `M12 ${top}H${r}V${side}C${r} ${c1y} ${c2r} ${c2y} 12 ${bot}Z`
          : `M12 ${top}H${n(r - qr)}Q${r} ${top} ${r} ${n(top + qt)}V${side}C${r} ${c1y} ${c2r} ${c2y} 12 ${bot}Z`,
        mid: L([12, top], [12, bot])
      };
    };
    const rightHole = 'M12 4.14H18.16V12.93C18.16 16.55 12 19.66 12 19.66Z';
    const lk = b => b ? [0.85, 0.875] : [0.91, 0.925];
    icon({
      name: 'bitwarden', src: 'own',
      keys: 'bitwarden, password manager, shield, security, vault, lock, privacy, code, logo',
      parts: [
        { style: 'line', body: (s, b) => sh(...lk(b), s).left },
        { style: 'line', line: (s, b) => sh(...lk(b), s).full },
        { style: 'line', tone: 2, line: (s, b) => sh(...lk(b), s).mid },
        { style: 'solid', tones: ['normal'], solid: s => sh(1, 1, s).full + rightHole },
        { style: 'solid', tones: ['duotone'], solid: s => sh(1, 1, s).right + rightHole },
        { style: 'solid', tone: 2, tones: ['duotone'], solid: s => sh(1, 1, s).left }
      ]
    });
  }
}
