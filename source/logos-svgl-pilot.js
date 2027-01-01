/* Pilot batch of brand logos redrawn from review/ref/geometry. Times are ms of a 900 ms act. */
{
  const ACT_MS = 900;
  const add = (name, does, keys, parts, moves) => icon({ name, does, src: 'own', keys, act: ACT_MS, parts, moves });
  const seq = (...k) => [[0, {}], ...k, [ACT_MS, {}]];
  const R = (s, r) => s ? 0 : r;
  const poly = (pts, r = 0) => s => P(pts, R(s, r));
  const g = (d, s, b) => typeof d === 'function' ? d(s, b) : d;
  /* outlined in thin and line, filled in bold so tight shapes do not collapse into blobs */
  const chip = (line, solid, more = {}) => [
    { style: 'line', line: (s, b) => b ? '' : g(line, s, b), fill: (s, b) => b ? g(solid, s, b) : '', body: (s, b) => b ? '' : g(line, s, b), ...more },
    { style: 'solid', solid, ...more }
  ];
  /* ellipse centered at (cx, cy) with radii (rx, ry) rotated by angle a (degrees) */
  const ellipse = (cx, cy, rx, ry, a = 0) => {
    const rad = a * Math.PI / 180, dx = n(rx * Math.cos(rad)), dy = n(rx * Math.sin(rad));
    return `M${n(cx - dx)} ${n(cy - dy)}A${rx} ${ry} ${a} 1 0 ${n(cx + dx)} ${n(cy + dy)}A${rx} ${ry} ${a} 1 0 ${n(cx - dx)} ${n(cy - dy)}Z`;
  };

  { /* angular: faceted A-shield built from four separated polygons */
    const leftLine = poly([[8.21, 3.55], [3.34, 5.85], [3.8, 13.8]], .35);
    const rightLine = poly([[15.79, 3.55], [20.66, 5.85], [20.2, 13.8]], .35);
    const baseLine = poly([[8.56, 17.5], [15.44, 17.5], [15.96, 18.85], [12, 21.13], [8.04, 18.85]], .35);
    const coreLine = poly([[12, 8.8], [13.73, 13.06], [10.27, 13.06]], .25);
    const leftSolid = poly([[9.76, 2], [2.55, 5.37], [3.25, 16.04]], .3);
    const rightSolid = poly([[14.24, 2], [21.45, 5.37], [20.75, 16.04]], .3);
    const baseSolid = poly([[8.04, 16.75], [15.96, 16.75], [16.9, 19.18], [12, 22], [7.1, 19.18]], .3);
    const coreSolid = poly([[12, 7.33], [14.55, 13.61], [9.45, 13.61]], .25);
    add('angular', 'The wings close in around the A and the bottom point clicks up to lock the shield', 'framework, web, typescript, shield, letter a, google, frontend, code, logo', [
      ...chip(leftLine, leftSolid, { tone: 1, move: 'left' }),
      ...chip(rightLine, rightSolid, { tone: 2, move: 'right' }),
      ...chip(baseLine, baseSolid, { tone: 3, move: 'base' }),
      ...chip(coreLine, coreSolid, { tone: 2, move: 'core', pivot: [12, 11.4] })
    ], {
      left: seq([180, { x: -1.1, y: -.3 }, 'in'], [340, { x: .25 }, 'out'], [460, {}]),
      right: seq([180, { x: 1.1, y: -.3 }, 'in'], [340, { x: -.25 }, 'out'], [460, {}]),
      base: seq([240, {}, 'io'], [410, { y: 1.05 }, 'in'], [560, { y: -.25 }, 'out'], [680, {}]),
      core: seq([360, {}, 'io'], [510, { s: .78, y: .2 }, 'in'], [650, { s: 1.06 }, 'out'], [760, {}])
    });
  }

  { /* bluesky: symmetrical butterfly split cleanly down its spine */
    const mx = (side, x) => n(12 + side * (x - 12));
    const wingLine = (side, b) => {
      const x = v => mx(side, v);
      return b
        ? `M12 12.1C${x(13.3)} 9.7 ${x(15.6)} 6.8 ${x(17.6)} 5.4C${x(18.5)} 4.4 ${x(20.75)} 3.8 ${x(20.75)} 5.9C${x(20.75)} 6.8 ${x(20.4)} 10.2 ${x(20.2)} 10.9C${x(19.6)} 13 ${x(17.4)} 13.6 ${x(14.9)} 13.85C${x(18.4)} 14.6 ${x(19.4)} 16.5 ${x(17.6)} 18.1C${x(14.5)} 21.5 ${x(12.8)} 17.3 12 15.6`
        : `M12 12.3C${x(13)} 10.1 ${x(15.2)} 6.8 ${x(17.3)} 5.2C${x(18.8)} 4.05 ${x(21.25)} 3.35 ${x(21.25)} 5.6C${x(21.25)} 6.3 ${x(20.9)} 10.1 ${x(20.7)} 10.8C${x(20)} 13.1 ${x(17.6)} 13.6 ${x(15.1)} 13.85C${x(18.8)} 14.6 ${x(20)} 16.7 ${x(18)} 18.6C${x(14.5)} 22.1 ${x(12.8)} 17.6 12 15.6`;
    };
    const wingSolid = side => {
      const x = v => mx(side, v);
      return `M12 11.5C${x(13.3)} 8.8 ${x(15.5)} 5.9 ${x(17.7)} 4.4C${x(19.5)} 3.1 ${x(22)} 2.2 ${x(22)} 5.3C${x(22)} 6.4 ${x(21.6)} 10.6 ${x(21.2)} 11.7C${x(20.4)} 13.8 ${x(18.1)} 14.2 ${x(15.8)} 13.9C${x(19.9)} 14.7 ${x(20.9)} 16.9 ${x(18.7)} 19.2C${x(14.7)} 23.3 ${x(12.6)} 18.2 12 16.4Z`;
    };
    const wing = (side, tone) => [
      { style: 'line', tone, move: 'wing', pivot: [12, 13.9], line: (_, b) => wingLine(side, b), body: (_, b) => wingLine(side, b) + 'Z' },
      { style: 'solid', tone, move: 'wing', pivot: [12, 13.9], solid: wingSolid(side) }
    ];
    add('bluesky', 'The two wings flap inward together and glide back open like a butterfly', 'social, network, butterfly, microblog, feed, atproto, sky, logo', [
      ...wing(-1, 1),
      ...wing(1, 2)
    ], {
      wing: seq([170, { sx: .34, y: -.35 }, 'in'], [340, { sx: 1.03, y: .15 }, 'out'], [520, { sx: .56, y: -.2 }, 'io'], [700, {}])
    });
  }

  { /* 1password: disc with an offset-notched vertical keyhole */
    const kp = [
      [10.1, 6.05], [13.9, 6.05],
      [13.9, 12.3], [12.9, 13.36, .3], [13.9, 14.42],
      [13.9, 17.95], [10.1, 17.95],
      [10.1, 11.7], [11.1, 10.64, .3], [10.1, 9.58]
    ];
    const key = poly(kp, .85);
    add('1password', 'The keyhole turns in the lock with a click and turns back to rest', 'password, vault, manager, security, keyhole, lock, credentials, auth, logo', [
      { style: 'line', line: (_, b) => C(12, 12, b ? 8.75 : 9.25), body: (_, b) => C(12, 12, b ? 8.75 : 9.25) },
      { style: 'line', tone: 2, fill: key, move: 'key', pivot: [12, 12] },
      { style: 'solid', solid: C(12, 12, 10), cuts: [{ d: key, move: 'key', pivot: [12, 12] }] },
      { style: 'solid', tone: 2, tones: ['duotone', 'tritone'], solid: key, move: 'key', pivot: [12, 12] }
    ], {
      key: seq([120, {}, 'io'], [340, { r: 90 }, 'io'], [520, { r: 90 }, 'io'], [740, { r: -8 }, 'io'], [830, {}])
    });
  }

  { /* android: semi-elliptical mascot head, angled pill antennae and tilted eyes */
    const domeLine = (_, b) => b ? 'M3.25 16.57A8.75 6.47 0 0 1 20.75 16.57Z' : 'M2.75 17.07A9.25 7.47 0 0 1 21.25 17.07Z';
    const domeSolid = 'M2 17.82A10 8.97 0 0 1 22 17.82Z';
    const antLine = side => (s, b) => {
      const bx = n(12 + side * (b ? 4.01 : 4.21)), by = b ? 10.8 : 10.46;
      const tx = n(12 + side * (b ? 6 : 6.15)), ty = b ? 7.35 : 7.1;
      const ex = s ? n(tx + side * .25) : tx, ey = s ? n(ty - .43) : ty;
      return L([bx, by], [ex, ey]);
    };
    const antSolid = side => s => {
      const bx = n(12 + side * 4.35), by = 10.2, tx = n(12 + side * 6.15), ty = 7.1;
      const dx = tx - bx, dy = ty - by, len = Math.hypot(dx, dy);
      const ux = dx / len, uy = dy / len, nx = -uy * .92, ny = ux * .92;
      const p = (x, y) => `${n(x)} ${n(y)}`;
      if (s) {
        const sx = tx + ux * .45, sy = ty + uy * .45;
        return `M${p(bx - nx, by - ny)}L${p(sx - nx, sy - ny)}L${p(sx + nx, sy + ny)}L${p(bx + nx, by + ny)}Z`;
      }
      return `M${p(bx - nx, by - ny)}L${p(tx - nx, ty - ny)}A0.92 0.92 0 0 1 ${p(tx + nx, ty + ny)}L${p(bx + nx, by + ny)}Z`;
    };
    const eyeSolid = side => ellipse(n(12 + side * 4.61), 14.17, .85, 1.07, side * -33.5);
    const eyeLine = side => (_, b) => b ? ellipse(n(12 + side * 4.61), 13.92, .85, 1, side * -33.5) : eyeSolid(side);
    const antL = { move: 'antL', pivot: [7.79, 10.46] }, antR = { move: 'antR', pivot: [16.21, 10.46] };
    const eyeL = { move: 'eyeL', pivot: [7.39, 14.17] }, eyeR = { move: 'eyeR', pivot: [16.61, 14.17] };
    add('android', 'The antennae wag as the eyes blink', 'mobile, os, google, robot, mascot, antennae, smartphone, phone, logo', [
      { style: 'line', tone: 1, line: domeLine, body: domeLine },
      { style: 'line', tone: 3, line: antLine(-1), ...antL },
      { style: 'line', tone: 3, line: antLine(1), ...antR },
      { style: 'line', tone: 2, fill: eyeLine(-1), ...eyeL },
      { style: 'line', tone: 2, fill: eyeLine(1), ...eyeR },
      { style: 'solid', tone: 1, solid: domeSolid, cuts: [{ d: eyeSolid(-1), ...eyeL }, { d: eyeSolid(1), ...eyeR }] },
      { style: 'solid', tone: 3, solid: antSolid(-1), ...antL },
      { style: 'solid', tone: 3, solid: antSolid(1), ...antR },
      { style: 'solid', tone: 2, tones: ['duotone', 'tritone'], solid: eyeSolid(-1), ...eyeL },
      { style: 'solid', tone: 2, tones: ['duotone', 'tritone'], solid: eyeSolid(1), ...eyeR }
    ], {
      antL: seq([120, { r: -9 }, 'io'], [260, { r: 7 }, 'io'], [400, {}]),
      antR: seq([120, { r: 9 }, 'io'], [260, { r: -7 }, 'io'], [400, {}]),
      eyeL: seq([400, {}, 'in'], [480, { sy: .12 }, 'out'], [560, { sy: 1 }, 'io'], [640, {}]),
      eyeR: seq([400, {}, 'in'], [480, { sy: .12 }, 'out'], [560, { sy: 1 }, 'io'], [640, {}])
    });
  }
}
