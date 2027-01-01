/* Second drawing of weak logos (redo batch 00). */

{ /* flask-logo: curved drinking horn with domed lid, collar, finial knob, and woodcut rib */
  const cap = (s, b) => {
    const k = b ? 0.45 : 0;
    return s
      ? `M${n(2.85 + k)} 8.05V7.45L${n(3.55 + k)} 6.1L${n(4.9 + k)} 4.5L7.6 5.45L${n(9.75 - k)} 7.2Z`
      : `M${n(2.85 + k)} 8.05Q${n(3.0 + k)} 6.6 ${n(3.8 + k)} 5.7Q${n(4.5 + k)} 4.7 ${n(5.2 + k)} 4.55Q6.9 4.85 8.1 5.6Q${n(9.3 - k)} 6.3 ${n(9.75 - k)} 7.2Z`;
  };
  const horn = (s, b) => {
    const ox = b ? 0.35 : 0, iy = b ? 0.15 : 0;
    return `M${n(3.2 + ox)} 8.0C${n(3.3 + ox)} 12.2 5.4 16.4 8.2 18.6C11.4 20.5 15.8 ${n(20.6 - iy)} ${b ? 19.6 : 20.2} ${b ? 19.95 : 20.0}` +
      `L${b ? 20.4 : 21.1} ${b ? 19.95 : 19.95}V${b ? 19.35 : 19.35}` +
      `L${b ? 19.6 : 20.0} ${b ? 19.35 : 19.35}` +
      `C16.2 ${n(19.2 + iy)} 12.8 18.2 10.5 15.4C${n(9.2 - ox * 0.5)} 13.4 ${n(9.0 - ox * 0.5)} 10.4 ${n(9.1 - ox * 0.5)} 7.28Z`;
  };
  const rib = (s, b) => b ? '' : 'M6.5 9.1C6.75 12.7 8.05 15.5 10.5 17.5';
  const sCap = s => s
    ? 'M2.1 8.6L2.8 6.4L3.8 5.2L4.0 3.2L5.4 3.2L5.7 4.7L8.0 5.5L10.5 7.3Z'
    : 'M2.2 8.6Q2.4 6.7 3.5 5.6L3.95 4.7A0.85 0.85 0 1 1 5.5 4.55Q7.1 5.0 8.3 5.75Q9.8 6.5 10.4 7.3Z';
  const sHorn = s => {
    const body = s
      ? 'M2.3 9.55C2.5 13.4 4.7 17.3 7.7 19.3C11.0 21.1 15.4 21.1 19.35 20.35V19.3C15.9 19.3 12.7 18.2 10.5 15.6C9.3 13.6 9.1 10.8 9.25 8.3Z'
      : 'M2.4 9.55C2.6 13.4 4.7 17.3 7.7 19.3C11.0 21.1 15.4 21.1 19.35 20.35Q19.6 19.8 19.35 19.3C15.9 19.3 12.7 18.2 10.5 15.6C9.3 13.6 9.1 10.8 9.25 8.3Q5.8 8.8 2.4 9.55Z';
    const slit = 'M5.6 9.6C5.8 13.1 7.0 15.7 9.6 17.7C11.5 19.0 13.5 19.45 15.4 19.6C13.7 18.8 12.0 18.0 10.4 16.6C8.1 14.6 7.0 12.3 6.7 9.45Z';
    return body + slit;
  };
  const sTip = s => s
    ? 'M20.35 19.2L22 19.65L20.35 20.25Z'
    : 'M20.35 19.2Q22 19.35 22 19.72Q22 20.1 20.35 20.25Z';
  icon({
    name: 'flask-logo',
    src: 'own',
    keys: 'flask, python, horn, drinking horn, web framework, backend, logo',
    parts: [
      { style: 'line', line: horn, body: horn },
      { style: 'line', line: rib },
      { style: 'line', tone: 2, line: cap },
      { style: 'line', tone: 2, fill: (s, b) => C(4.75, 3.7, b ? 0.9 : 0.8) },
      { style: 'solid', solid: sHorn },
      { style: 'solid', tone: 2, solid: sCap },
      { style: 'solid', tone: 2, solid: sTip }
    ]
  });
}

{ /* robohelp: square cyan border frame with Rh letters inside */
  const frame = (s, b) => box(b ? 3.25 : 2.75, b ? 3.5 : 3, b ? 20.75 : 21.25, b ? 20.5 : 21, s ? 0 : 0.4);
  const letters = 'M7.42 15.88H6V6.87L8.32 6.85C10.24 6.85 11.4 7.77 11.4 9.43C11.4 10.79 10.48 11.56 9.72 11.84L11.86 15.88H10.26L8.36 12.29H7.42V15.88ZM7.42 8.17V10.96H8.23C9.22 10.96 9.92 10.57 9.92 9.57C9.92 8.58 9.28 8.15 8.29 8.15H7.42ZM14.5 15.88H13V6.87H14.5V9.64C14.92 9.32 15.43 9.12 16.07 9.12C16.95 9.12 18 9.56 18 11.52V15.88H16.51V11.66C16.51 10.85 16.19 10.41 15.55 10.41C15.13 10.41 14.8 10.54 14.51 10.81V15.88Z';
  icon({
    name: 'robohelp',
    src: 'own',
    keys: 'adobe, robohelp, rh, help, documentation, tile, software, logo',
    parts: [
      { style: 'line', line: frame, body: frame },
      { style: 'line', tone: 2, fill: letters },
      { style: 'solid', solid: s => box(4.35, 4.6, 19.65, 19.4, s ? 0 : 0.2) + letters },
      { style: 'solid', tone: 2, solid: s => box(2, 2.25, 22, 21.75, s ? 0 : 0.4) + box(3.4, 3.65, 20.6, 20.35, s ? 0 : 0.2) },
      { style: 'solid', tone: 2, tones: ['duotone'], solid: letters }
    ]
  });
}

{ /* photoshop-elements: 30-degree tilted rounded-square frame with 6-blade camera aperture inside */
  const tilt = (h, r) => P([
    [12 - 0.366 * h, 12 - 1.366 * h],
    [12 + 1.366 * h, 12 - 0.366 * h],
    [12 + 0.366 * h, 12 + 1.366 * h],
    [12 - 1.366 * h, 12 + 0.366 * h]
  ], r);
  const iris = (R, rIn) => {
    let d = '';
    for (let k = 0; k < 6; k++) {
      const a0 = (30 + k * 60) * Math.PI / 180;
      const vx = rIn * Math.cos(a0), vy = rIn * Math.sin(a0);
      const hit = deg => {
        const a = deg * Math.PI / 180, dx = Math.cos(a), dy = Math.sin(a);
        const b = vx * dx + vy * dy, t = -b + Math.sqrt(b * b + R * R - rIn * rIn);
        return `${n(12 + vx + t * dx)} ${n(12 + vy + t * dy)}`;
      };
      d += `M${n(12 + vx)} ${n(12 + vy)}L${hit(k * 60 - 60)}A${R} ${R} 0 0 1 ${hit(k * 60)}Z`;
    }
    return d;
  };
  const frame = (s, b) => tilt(b ? 6.1 : 6.6, s ? 0 : 1.2);
  const sTile = s => tilt(7.32, s ? 0 : 1.5);
  const sBlades = iris(4.6, 1.84);
  icon({
    name: 'photoshop-elements',
    src: 'own',
    keys: 'adobe, photoshop elements, aperture, shutter, lens, camera, tilted, logo',
    parts: [
      { style: 'line', line: frame, body: frame },
      { style: 'line', tone: 2, fill: (s, b) => iris(b ? 3.55 : 4.0, b ? 1.35 : 1.5) },
      { style: 'solid', solid: s => sTile(s) + sBlades },
      { style: 'solid', tone: 2, tones: ['duotone'], solid: sBlades }
    ]
  });
}

{ /* photoshop-express: 45-degree diamond with Ps letters inside */
  const diamond = (s, b) => s
    ? P([[12, b ? 2.8 : 2.75], [b ? 21.2 : 21.25, 12], [12, b ? 21.2 : 21.25], [b ? 2.8 : 2.75, 12]])
    : P([[12, b ? 2.6 : 2.15], [b ? 21.4 : 21.85, 12], [12, b ? 21.4 : 21.85], [b ? 2.6 : 2.15, 12]], b ? 2.0 : 1.8);
  const sDiamond = s => s
    ? P([[12, 2], [22, 12], [12, 22], [2, 12]])
    : P([[12, 1.4], [22.6, 12], [12, 22.6], [1.4, 12]], 1.8);
  const ps = k => {
    const x = v => n(12 + (v - 12) * k), y = v => n(12 + (v - 12) * k);
    return `M${x(7.6)} ${y(14.95)}V${y(8.75)}H${x(9.49)}C${x(11.0)} ${y(8.75)} ${x(12.07)} ${y(9.45)} ${x(12.07)} ${y(10.84)}` +
      `C${x(12.07)} ${y(12.25)} ${x(11.0)} ${y(13.02)} ${x(9.43)} ${y(13.02)}H${x(8.88)}V${y(14.95)}Z` +
      `M${x(8.88)} ${y(9.91)}V${y(11.91)}H${x(9.42)}C${x(10.3)} ${y(11.91)} ${x(10.77)} ${y(11.55)} ${x(10.77)} ${y(10.88)}` +
      `C${x(10.77)} ${y(10.22)} ${x(10.3)} ${y(9.91)} ${x(9.52)} ${y(9.91)}Z` +
      `M${x(16.1)} ${y(11.52)}C${x(15.7)} ${y(11.33)} ${x(15.25)} ${y(11.26)} ${x(14.82)} ${y(11.26)}` +
      `C${x(14.37)} ${y(11.26)} ${x(14.22)} ${y(11.42)} ${x(14.22)} ${y(11.57)}C${x(14.22)} ${y(11.78)} ${x(14.48)} ${y(11.93)} ${x(14.9)} ${y(12.08)}` +
      `C${x(15.8)} ${y(12.38)} ${x(16.42)} ${y(12.85)} ${x(16.42)} ${y(13.61)}C${x(16.42)} ${y(14.55)} ${x(15.6)} ${y(15.11)} ${x(14.47)} ${y(15.11)}` +
      `C${x(13.93)} ${y(15.11)} ${x(13.43)} ${y(14.98)} ${x(13.0)} ${y(14.78)}V${y(13.68)}` +
      `C${x(13.45)} ${y(13.9)} ${x(14.0)} ${y(14.04)} ${x(14.5)} ${y(14.04)}C${x(14.93)} ${y(14.04)} ${x(15.15)} ${y(13.9)} ${x(15.15)} ${y(13.71)}` +
      `C${x(15.15)} ${y(13.5)} ${x(14.9)} ${y(13.35)} ${x(14.42)} ${y(13.19)}C${x(13.55)} ${y(12.9)} ${x(12.99)} ${y(12.42)} ${x(12.99)} ${y(11.67)}` +
      `C${x(12.99)} ${y(10.75)} ${x(13.8)} ${y(10.2)} ${x(14.85)} ${y(10.2)}C${x(15.35)} ${y(10.2)} ${x(15.8)} ${y(10.27)} ${x(16.15)} ${y(10.42)}Z`;
  };
  const sLetters = ps(1.15);
  icon({
    name: 'photoshop-express',
    src: 'own',
    keys: 'adobe, photoshop express, ps, diamond, photo, editor, mobile, logo',
    parts: [
      { style: 'line', line: diamond, body: diamond },
      { style: 'line', tone: 2, fill: (s, b) => ps(b ? 0.74 : 0.95) },
      { style: 'solid', solid: s => sDiamond(s) + sLetters },
      { style: 'solid', tone: 2, tones: ['duotone'], solid: sLetters }
    ]
  });
}

{ /* hostgator: standing alligator mascot with eye ridges, open snout, dorsal spikes, hands on hips, tail, and contrasting belly */
  const gatorLine = (s, b) => {
    const eye1 = b ? 'M11.3 5.2C11.5 2.4 13.9 2.3 14.4 3.8' : 'M11.3 5.0C11.5 2.3 13.9 2.1 14.4 3.7';
    const eye2 = b ? 'C15.2 2.7 16.8 3.2 16.9 5.3' : 'C15.1 2.7 16.8 3.2 16.9 5.3';
    const mouth = b
      ? 'L18.4 6.5V7.4H14.5V8.4L17.6 10.3L16.2 10.8'
      : 'Q19.1 6.7 18.7 7.6H13.6V8.2L17.9 10.1Q17.3 10.8 15.8 10.7';
    const rArm = b
      ? 'L18.6 11.9L16.1 15.7'
      : 'L16.3 9.7L19.0 11.7L16.2 15.8';
    const legs = b
      ? 'L16.3 20.6H14.2V18.3Q13.1 18.7 12.1 18.4V21.1H9.8L10.3 19.4L9.9 17.5'
      : 'L16.5 21.1H14.1V18.3Q13.1 18.7 12.1 18.4L12.0 21.5H9.6L10.3 19.5L9.9 17.5';
    const tail = b
      ? 'L5.3 15.4V14.7L8.4 13.9L10.2 14.2'
      : 'Q6.6 16.0 4.9 15.2V14.6L6.4 13.6L7.3 14.1L8.3 13.5L9.7 14.1';
    const lArm = b
      ? 'L8.2 11.8L10.2 9.7'
      : 'L8.1 11.8L10.2 9.6';
    const neck = b
      ? 'L9.1 8.1L10.3 7.1L9.5 5.8Z'
      : 'L9.0 8.1L10.1 7.2L9.4 5.8Z';
    return eye1 + eye2 + mouth + rArm + legs + tail + lArm + neck;
  };
  const gatorBody = (s, b) => {
    const k = b ? 0.35 : 0;
    return `M11.3 ${n(5.0 + k)}C11.5 2.5 13.9 2.4 14.4 3.9C15.1 2.9 16.8 3.4 16.9 5.3` +
      `L18.5 6.7L18.2 7.6H13.5Q12.3 12.2 11.2 15.4L9.9 17.5L5.2 15.1L8.2 13.8L10.1 14.1L8.2 11.8L10.2 9.6L9.1 8.1L10.1 7.2L9.4 5.8Z`;
  };
  const bellyLine = (s, b) => `M12.7 ${b ? 10.8 : 10.2}C14.1 12.5 14.0 15.4 12.2 17.7`;
  const fang = (s, b) => b ? '' : 'M16.1 7.7L16.5 8.5L17.0 7.7';
  const sBlue = s => {
    const body = 'M11.0 5.1C11.3 2.1 14.0 1.9 14.5 3.6C15.3 2.6 17.1 3.3 17.1 5.4' +
      'L19.1 6.6C19.3 7.3 18.8 7.9 17.9 8.0H12.9C12.1 7.5 11.5 8.2 11.6 9.4' +
      'C11.7 11.3 12.4 13.4 11.6 15.2C11.0 16.6 10.2 16.9 9.5 16.2' +
      'C8.7 15.4 7.7 14.9 6.6 14.9L4.8 15.0L6.0 13.3L6.9 13.9L7.9 13.1L8.9 13.9L10.2 14.0' +
      'L8.0 11.8L10.1 9.5L8.9 8.1L10.1 7.2L9.3 5.8L11.0 5.1Z' +
      'M16.1 9.5C17.2 9.7 19.2 11.1 19.2 11.8C19.2 12.4 17.4 14.6 17.4 14.6' +
      'C17.4 15.6 16.8 16.3 16.2 16.1C15.8 16.0 15.5 15.3 15.7 14.5L17.2 12.0L16.0 10.8Z' +
      'M10.4 18.0C11.2 18.1 12.2 18.1 12.4 18.6L12.0 21.6C10.9 22.1 9.4 22.0 9.4 21.1C9.4 20.5 10.2 20.1 10.2 19.5Z' +
      'M15.4 17.1C16.4 17.7 16.9 20.2 16.9 21.2C16.2 21.7 14.4 21.5 14.1 20.8C14.0 20.1 14.3 18.7 14.1 18.0Z';
    const eyes = C(13.1, 4.3, 0.7) + C(15.8, 4.7, 0.65);
    return body + eyes;
  };
  const sBelly = s =>
    'M12.7 9.1C14.1 9.7 15.1 11.2 15.1 12.8C15.1 14.9 14.2 16.9 12.5 17.2' +
    'C11.3 17.4 10.2 16.8 9.2 16.0C8.4 15.3 7.7 15.1 7.1 15.6' +
    'C8.2 15.8 9.4 16.9 10.7 16.9C12.2 16.9 13.4 15.4 13.5 13.5C13.6 11.7 13.0 10.2 12.6 9.2Z' +
    'M14.1 8.8L18.2 9.7C18.3 10.4 17.5 10.9 16.4 10.8C15.2 10.7 14.4 9.9 14.1 8.8Z';
  icon({
    name: 'hostgator',
    src: 'own',
    keys: 'hostgator, alligator, crocodile, mascot, snappy, hosting, web, logo',
    parts: [
      { style: 'line', line: gatorLine, body: gatorBody },
      { style: 'line', tone: 2, line: bellyLine },
      { style: 'line', line: fang },
      { style: 'line', tone: 2, fill: (s, b) => C(b ? 12.5 : 13.1, b ? 5.0 : 4.4, b ? 0.55 : 0.6) + C(b ? 15.6 : 15.7, b ? 5.0 : 4.7, b ? 0.5 : 0.55) },
      { style: 'solid', solid: sBlue },
      { style: 'solid', tone: 2, solid: sBelly }
    ]
  });
}

{ /* manifest: symmetric peacock head with 3 crest feathers, plumed crown, sweeping cheeks, eyes, and central beak */
  const crestRings = (s, b) => b ? '' : C(12, 4.1, 1.6) + C(7.9, 6.8, 1.25) + C(16.1, 6.8, 1.25);
  const crestDiscs = (s, b) => b ? C(12, 4.1, 1.9) + C(7.9, 6.8, 1.55) + C(16.1, 6.8, 1.55) : '';
  const stalks = (s, b) => L([12, b ? 5.9 : 5.7], [12, 9.2]) + L([8.8, 7.8], [10.2, 9.6]) + L([15.2, 7.8], [13.8, 9.6]);
  const headCheeks = (s, b) => {
    const ox = b ? 0.8 : 0;
    return `M9.1 10.7Q10.3 9.2 12 9.2Q13.7 9.2 14.9 10.7L15.6 11.5L16.5 13.4` +
      `L${n(17.7 + ox)} 14.0Q${n(18.6 + ox)} 16.9 ${n(17.0 + ox)} 20.1L14.2 20.4` +
      `L14.1 18.4L12 16.4L9.9 18.4L9.8 20.4L${n(7.0 - ox)} 20.1Q${n(5.4 - ox)} 16.9 ${n(6.3 - ox)} 14.0` +
      `L7.5 13.4L8.4 11.5Z`;
  };
  const browV = (s, b) => b ? '' : 'M7.5 13.4Q9.6 14.8 10.3 17.5M16.5 13.4Q14.4 14.8 13.7 17.5';
  const beak = (s, b) => {
    const by = b ? 20.9 : 21.6;
    return s
      ? `M12 16.4L14.2 18.5L12 ${by}L9.8 18.5Z`
      : `M12 16.4Q13.5 17.4 14.2 18.5Q13.3 20.4 12 ${by}Q10.7 20.4 9.8 18.5Q10.5 17.4 12 16.4Z`;
  };
  const headBody = (s, b) => 'M9.1 10.7Q10.3 9.2 12 9.2Q13.7 9.2 14.9 10.7L15.6 11.5L16.5 13.4Q14.4 14.8 13.7 17.5L12 16.4L10.3 17.5Q9.6 14.8 7.5 13.4L8.4 11.5Z';
  const eyes = (s, b) => C(b ? 8.4 : 7.8, b ? 15.6 : 16.4, b ? 0.65 : 0.7) + C(b ? 15.6 : 16.2, b ? 15.6 : 16.4, b ? 0.65 : 0.7);
  const sCheeks = s => {
    const left = (s
      ? 'M6.0 14.2L6.8 14.3L9.1 17.5L9.2 20.4L6.4 20.1L5.2 17.0Z'
      : 'M6.0 14.2Q6.5 14.0 6.9 14.2Q8.3 15.3 9.2 17.6L9.3 20.4Q7.4 20.6 6.4 19.7Q5.0 17.3 6.0 14.2Z') +
      'M6.5 15.6L8.2 16.3L7.7 17.3L6.2 16.6Z';
    const right = (s
      ? 'M18.0 14.2L17.2 14.3L14.9 17.5L14.8 20.4L17.6 20.1L18.8 17.0Z'
      : 'M18.0 14.2Q17.5 14.0 17.1 14.2Q15.7 15.3 14.8 17.6L14.7 20.4Q16.6 20.6 17.6 19.7Q19.0 17.3 18.0 14.2Z') +
      'M17.5 15.6L15.8 16.3L16.3 17.3L17.8 16.6Z';
    return left + right;
  };
  const sCrownCrest = s => {
    const discs = C(12, 4.1, 2.05) + C(12, 4.1, 0.95) +
      C(7.9, 6.8, 1.65) + C(7.9, 6.8, 0.65) +
      C(16.1, 6.8, 1.65) + C(16.1, 6.8, 0.65);
    const crown = s
      ? 'M11.5 6.0H12.5V9.0L13.7 9.4L14.9 7.8L15.6 8.4L14.5 9.9L15.7 11.4L16.5 12.8L14.2 14.8L13.5 16.4L12 15.4L10.5 16.4L9.8 14.8L7.5 12.8L8.3 11.4L9.5 9.9L8.4 8.4L9.1 7.8L10.3 9.4L11.5 9.0Z'
      : 'M11.5 6.0H12.5V9.0Q13.1 9.1 13.7 9.4L14.9 7.8L15.6 8.4L14.6 9.9Q15.3 10.6 15.7 11.4L16.5 12.8Q14.9 14.1 13.6 16.4L12 15.4L10.4 16.4Q9.1 14.1 7.5 12.8L8.3 11.4Q8.7 10.6 9.4 9.9L8.4 8.4L9.1 7.8L10.3 9.4Q10.9 9.1 11.5 9.0Z';
    return discs + crown;
  };
  const sBeak = s => s
    ? 'M12 16.4L14.2 18.5L12 21.8L9.8 18.5Z'
    : 'M12 16.4Q13.5 17.4 14.2 18.5Q13.3 20.6 12 21.8Q10.7 20.6 9.8 18.5Q10.5 17.4 12 16.4Z';
  icon({
    name: 'manifest',
    src: 'own',
    keys: 'manifest, peacock, bird, ai, backend, crest, feathers, logo',
    parts: [
      { style: 'line', tone: 2, line: crestRings, body: crestRings },
      { style: 'line', tone: 2, fill: crestDiscs },
      { style: 'line', line: stalks },
      { style: 'line', line: headCheeks, body: headBody },
      { style: 'line', line: browV },
      { style: 'line', tone: 2, line: beak, body: beak },
      { style: 'line', tone: 2, fill: eyes },
      { style: 'solid', solid: sCheeks },
      { style: 'solid', tone: 2, solid: sCrownCrest },
      { style: 'solid', tone: 2, solid: sBeak }
    ]
  });
}
