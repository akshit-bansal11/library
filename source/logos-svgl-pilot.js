/* Pilot brand logos redrawn from svgl.app geometry. Times are ms of a 900 ms act. */
{ /* angular: two outer wings, inner A triangle and bottom shield base */
  const poly = (pts, r) => s => P(pts, s ? 0 : r);
  const wingL = (s, b) => b ? '' : poly([[8.21, 3.55], [3.46, 5.79], [3.81, 13.06]], .2)(s);
  const wingR = (s, b) => b ? '' : poly([[15.79, 3.55], [20.54, 5.79], [20.19, 13.06]], .2)(s);
  const wingLf = (s, b) => b ? poly([[9.5, 2.25], [2.75, 5.45], [3.4, 15.6]], .2)(s) : '';
  const wingRf = (s, b) => b ? poly([[14.5, 2.25], [21.25, 5.45], [20.6, 15.6]], .2)(s) : '';
  const wingLs = poly([[9.76, 2], [2.55, 5.37], [3.25, 16.04]], .25);
  const wingRs = poly([[14.24, 2], [21.45, 5.37], [20.75, 16.04]], .25);
  const coreLine = (s, b) => b ? '' : poly([[12, 8.95], [13.7, 13], [10.3, 13]], .15)(s);
  const coreFill = (s, b) => b ? poly([[12, 7.6], [14.35, 13.45], [9.65, 13.45]], .15)(s) : '';
  const coreSolid = poly([[12, 7.33], [14.55, 13.61], [9.45, 13.61]], .2);
  const baseLine = (s, b) => b ? '' : poly([[8.56, 17.5], [15.44, 17.5], [15.97, 18.85], [12, 21.13], [8.03, 18.85]], .2)(s);
  const baseFill = (s, b) => b ? poly([[8.2, 16.9], [15.8, 16.9], [16.7, 19.05], [12, 21.8], [7.3, 19.05]], .2)(s) : '';
  const baseSolid = poly([[8.04, 16.75], [15.96, 16.75], [16.9, 19.18], [12, 22], [7.1, 19.18]], .25);

  icon({
    name: 'angular',
    does: 'The outer wings open outward and the inner pieces snap back to lock the A',
    src: 'own',
    keys: 'web framework, typescript, frontend, google, shield, letter a, spa, logo',
    act: 900,
    parts: [
      { style: 'line', line: wingL, fill: wingLf, body: wingLs, move: 'left', pivot: [6, 9] },
      { style: 'solid', solid: wingLs, move: 'left', pivot: [6, 9] },
      { style: 'line', line: wingR, fill: wingRf, body: wingRs, move: 'right', pivot: [18, 9] },
      { style: 'solid', solid: wingRs, move: 'right', pivot: [18, 9] },
      { style: 'line', tone: 2, line: coreLine, fill: coreFill, body: coreSolid, move: 'core', pivot: [12, 11] },
      { style: 'solid', tone: 2, solid: coreSolid, move: 'core', pivot: [12, 11] },
      { style: 'line', tone: 3, line: baseLine, fill: baseFill, body: baseSolid, move: 'base', pivot: [12, 19] },
      { style: 'solid', tone: 3, solid: baseSolid, move: 'base', pivot: [12, 19] }
    ],
    moves: {
      left: [[0, {}], [220, { x: -.95, y: -.35 }, 'io'], [420, { x: .25 }, 'io'], [580, {}], [900, {}]],
      right: [[0, {}], [220, { x: .95, y: -.35 }, 'io'], [420, { x: -.25 }, 'io'], [580, {}], [900, {}]],
      core: [[0, {}], [120, {}, 'io'], [340, { y: -.9, s: 1.08 }, 'io'], [560, { y: .25, s: .96 }, 'io'], [740, {}], [900, {}]],
      base: [[0, {}], [160, {}, 'io'], [380, { y: .7 }, 'io'], [580, { y: -.2 }, 'io'], [760, {}], [900, {}]]
    }
  });
}

{ /* bluesky: symmetric butterfly split along the centre thorax */
  const wing = (side, k, seam = 0) => {
    const px = dx => n(12 + side * dx);
    return `M${n(12 - side * seam)} ${n(11.47 + k)}` +
      `C${px(.91 + .85 * k)} ${n(9.6 + .45 * k)} ${px(3.37 + .65 * k)} ${n(6.11 + .7 * k)} ${px(5.66 + .35 * k)} ${n(4.39 + .9 * k)}` +
      `C${px(7.32)} ${n(3.14 + .95 * k)} ${px(10 - k)} ${n(2.18 + 1.05 * k)} ${px(10 - k)} 5.24` +
      `C${px(10 - k)} 5.85 ${px(9.65 - k)} ${n(10.37 - .1 * k)} ${px(9.44 - k)} ${n(11.11 - .25 * k)}` +
      `C${px(8.73 - .7 * k)} ${n(13.66 - .7 * k)} ${px(6.13 - .2 * k)} ${n(14.31 - .9 * k)} ${px(3.81 - .8 * k)} 13.91` +
      `C${px(7.86 - .3 * k)} ${n(14.6 + .8 * k)} ${px(8.89 - .95 * k)} ${n(16.88 + .2 * k)} ${px(6.67 - .7 * k)} ${n(19.16 - .7 * k)}` +
      `C${px(2.45 - .4 * k)} ${n(23.49 - 1.5 * k)} ${px(.6 + .35 * k)} ${n(18.08 - .9 * k)} ${n(12 - side * seam)} ${n(16.42 - k)}`;
  };
  const half = (side, tone, move) => [
    { style: 'line', tone, move, pivot: [12, 13.5], line: (s, b) => wing(side, b ? 1.15 : .75), body: wing(side, 0) + 'Z' },
    { style: 'solid', tones: ['normal'], move, pivot: [12, 13.5], solid: wing(side, 0, .04) + 'Z' },
    { style: 'solid', tones: ['duotone', 'tritone'], tone, move, pivot: [12, 13.5], solid: wing(side, 0) + 'Z' }
  ];

  icon({
    name: 'bluesky',
    does: 'The butterfly folds both wings upward and flaps them open',
    src: 'own',
    keys: 'social network, microblogging, at protocol, butterfly, feed, posts, decentralized, logo',
    act: 900,
    parts: [
      ...half(-1, 1, 'left'),
      ...half(1, 2, 'right')
    ],
    moves: {
      left: [[0, {}], [220, { sx: .66, k: 8 }, 'io'], [460, { sx: 1.04, k: -4 }, 'io'], [660, { sx: .86, k: 3 }, 'io'], [840, {}], [900, {}]],
      right: [[0, {}], [220, { sx: .66, k: -8 }, 'io'], [460, { sx: 1.04, k: 4 }, 'io'], [660, { sx: .86, k: -3 }, 'io'], [840, {}], [900, {}]]
    }
  });
}

{ /* 1password: circular vault dial with notched keyhole */
  const keySolid = s => P([
    [10.1, 6.05, .9], [13.9, 6.05, .9], [13.9, 12.4, .3], [12.9, 13.35, .25], [13.9, 14.3, .3],
    [13.9, 17.95, .9], [10.1, 17.95, .9], [10.1, 11.6, .3], [11.1, 10.65, .25], [10.1, 9.7, .3]
  ], s ? 0 : .9);
  const keyLine = s => P([
    [10.55, 6.55, .6], [13.45, 6.55, .6], [13.45, 12.25, .25], [12.55, 13.15, .2], [13.45, 14.15, .25],
    [13.45, 17.45, .6], [10.55, 17.45, .6], [10.55, 11.75, .25], [11.45, 10.85, .2], [10.55, 9.85, .25]
  ], s ? 0 : .6);
  const keyBold = s => P([
    [10.2, 6.15, .8], [13.8, 6.15, .8], [13.8, 12.4, .3], [12.85, 13.35, .25], [13.8, 14.3, .3],
    [13.8, 17.85, .8], [10.2, 17.85, .8], [10.2, 11.6, .3], [11.15, 10.65, .25], [10.2, 9.7, .3]
  ], s ? 0 : .8);
  const dial = (s, b) => C(12, 12, b ? 8.75 : 9.25);

  icon({
    name: '1password',
    does: 'The keyhole turns in the dial like a lock and snaps back',
    src: 'own',
    keys: 'password manager, security, vault, keyhole, lock, credentials, authentication, logo',
    act: 900,
    parts: [
      { style: 'line', line: dial, body: dial, move: 'dial', pivot: [12, 12] },
      { style: 'line', tone: 2, line: (s, b) => b ? '' : keyLine(s), fill: (s, b) => b ? keyBold(s) : '', move: 'key', pivot: [12, 12] },
      { style: 'solid', solid: C(12, 12, 10), cuts: [{ d: keySolid, move: 'key', pivot: [12, 12] }], move: 'dial', pivot: [12, 12] },
      { style: 'solid', tone: 2, tones: ['duotone', 'tritone'], solid: keySolid, move: 'key', pivot: [12, 12] }
    ],
    moves: {
      key: [[0, {}], [130, { r: -12 }, 'in'], [360, { r: 90 }, 'out'], [540, { r: 90 }, 'io'], [780, {}], [900, {}]],
      dial: [[0, {}], [290, {}, 'in'], [380, { s: .95 }, 'out'], [480, { s: 1.02 }, 'io'], [580, {}], [900, {}]]
    }
  });
}

{ /* android: robot head dome, two antennas and two eyes */
  const cap = (x0, y0, x1, y1, r) => {
    const dx = x1 - x0, dy = y1 - y0, len = Math.hypot(dx, dy);
    const nx = -dy / len * r, ny = dx / len * r;
    return `M${n(x0 + nx)} ${n(y0 + ny)}L${n(x1 + nx)} ${n(y1 + ny)}A${r} ${r} 0 0 1 ${n(x1 - nx)} ${n(y1 - ny)}L${n(x0 - nx)} ${n(y0 - ny)}Z`;
  };
  const headLine = (s, b) => b ? 'M3.25 16.57A8.75 6.47 0 0 1 20.75 16.57Z' : 'M2.75 17.07A9.25 7.47 0 0 1 21.25 17.07Z';
  const eyeL = (s, b) => C(7.4, 14.05, b ? .92 : .95);
  const eyeR = (s, b) => C(16.6, 14.05, b ? .92 : .95);

  icon({
    name: 'android',
    does: 'The two antennas wag and both eyes blink',
    src: 'own',
    keys: 'mobile, operating system, google, robot, mascot, phone, app, logo',
    act: 900,
    parts: [
      { style: 'line', tone: 3, line: (s, b) => L([7.5, b ? 10.6 : 10.35], [5.84, 7.1]), move: 'antL', pivot: [7.55, 9.9] },
      { style: 'line', tone: 3, line: (s, b) => L([16.5, b ? 10.6 : 10.35], [18.16, 7.1]), move: 'antR', pivot: [16.45, 9.9] },
      { style: 'line', line: headLine, body: headLine },
      { style: 'line', tone: 2, fill: eyeL, move: 'blink', pivot: [7.4, 14.05] },
      { style: 'line', tone: 2, fill: eyeR, move: 'blink', pivot: [16.6, 14.05] },
      { style: 'solid', solid: 'M2 17.82A10 8.97 0 0 1 22 17.82Z', cuts: [{ d: C(7.4, 14.1, .95), move: 'blink', pivot: [7.4, 14.1] }, { d: C(16.6, 14.1, .95), move: 'blink', pivot: [16.6, 14.1] }] },
      { style: 'solid', tone: 2, tones: ['duotone', 'tritone'], solid: C(7.4, 14.1, .95), move: 'blink', pivot: [7.4, 14.1] },
      { style: 'solid', tone: 2, tones: ['duotone', 'tritone'], solid: C(16.6, 14.1, .95), move: 'blink', pivot: [16.6, 14.1] },
      { style: 'solid', tone: 3, solid: cap(7.55, 9.9, 5.84, 7.1, .92), move: 'antL', pivot: [7.55, 9.9] },
      { style: 'solid', tone: 3, solid: cap(16.45, 9.9, 18.16, 7.1, .92), move: 'antR', pivot: [16.45, 9.9] }
    ],
    moves: {
      antL: [[0, {}, 'io'], [160, { r: -14 }, 'io'], [320, { r: 10 }, 'io'], [460, { r: -6 }, 'io'], [580, {}], [900, {}]],
      antR: [[0, {}, 'io'], [160, { r: 14 }, 'io'], [320, { r: -10 }, 'io'], [460, { r: 6 }, 'io'], [580, {}], [900, {}]],
      blink: [[0, {}], [440, {}, 'in'], [520, { sy: .12 }, 'out'], [610, {}], [900, {}]]
    }
  });
}
