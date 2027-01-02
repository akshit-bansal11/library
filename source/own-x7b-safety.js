/* Locks, safety gear and security. */
{
  const F = d => ({ tone: 2, line: d, body: d, solid: d });
  const { join, pg, bx, arc, bez, seg, D, ln, dot, ring, win, flat, B, S, SL, O, add } = X7B;
  const shield = 'M12 1.8L20.5 5V11C20.5 16.5 17 20 12 22.2C7 20 3.5 16.5 3.5 11V5Z';

  add('lock-open', 'unlock, open padlock, unlocked, access, security, open, password, permission',
    S('M7.5 11V7A4.5 4.5 0 0 1 16.3 5.6', 2.6),
    B(bx(4, 11, 20, 22, 2.5), dot(12, 15.5, 1.8), ln([[12, 17.2], [12, 19.3]], 1.5)));
  add('lock-combination', 'combination lock, dial padlock, code, locker, secret, security, safe, numbers',
    S('M7.5 9V6.5A4.5 4.5 0 0 1 16.5 6.5V9', 2.4),
    B(C(12, 15, 7.5), ring(12, 15, 3.75), D((s, b) => b ? '' : 'M12 15V12.5', seg([[12, 15], [12, 12.5]], 1.2)), dot(12, 15, 1)));
  add('padlock-key', 'padlock and key, lock, unlock, secure, password, access, encryption, safety',
    S('M4.5 10V7A3.5 3.5 0 0 1 11.500 7V10', 2), B(bx(2, 10, 14, 20, 2), dot(8, 14, 1.5), ln([[8, 15], [8, 17]], 1.4)),
    B(C(19, 6.5, 3), dot(19, 6, 1)), SL([19, 9.5], [19, 21]), SL([19, 17], [22, 17]), SL([19, 20.5], [22, 20.5]));
  {
    const card = bx(2, 4.5, 22, 19.5, 2.5);
    const chip = bx(4.5, 9.5, 10, 14.5, 1);
    const w1 = ln(arc(11, 12, 3, 3, -50, 50), 1.3);
    const w2 = ln(arc(11, 12, 6, 5, -45, 45), 1.3);
    const bar = ln([[4.5, 17], [13, 17]], 1.2);
    add('key-card', 'key card, access card, hotel key, swipe card, entry pass, badge, door, security',
      { line: card, body: card, solid: card, cuts: [{ d: chip }, { d: w1.hole }, { d: w2.hole }, { d: bar.hole }] },
      { tone: 2, style: 'line', line: (s, b) => b ? '' : chip(s), fill: (s, b) => b ? box(5.75, 9.25, 11.25, 14.75, s ? 0 : 1) : '' },
      { tone: 2, style: 'line', line: (s, b) => b ? 'M15.72 8.61A4.2 4.8 0 0 1 15.72 15.39' : w1.line },
      { tone: 2, style: 'line', line: (s, b) => b ? '' : w2.line },
      { tone: 2, style: 'line', line: (s, b) => b ? '' : bar.line },
      { tone: 3, tones: ['duotone'], style: 'solid', solid: chip },
      ...[w1, w2, bar].map(c => ({ tone: 3, tones: ['duotone'], style: 'solid', solid: c.hole })));
  }
  add('shield-x', 'shield cross, unprotected, blocked, security failed, threat, denied, unsafe, antivirus',
    B(shield, win(pg([[7.8, 9.3], [9.3, 7.8], [12, 10.5], [14.7, 7.8], [16.2, 9.3], [13.5, 12], [16.2, 14.7], [14.7, 16.2], [12, 13.5], [9.3, 16.2], [7.8, 14.7], [10.5, 12]], .3))));
  add('shield-alert', 'shield alert, security warning, risk, threat, vulnerability, attention, protection, exclamation',
    B(shield, ln([[12, 7], [12, 13]], 2.2), dot(12, 16.5, 1.3)));
  add('shield-user', 'shield user, account security, identity protection, privacy, admin, safe profile, guard, member',
    B(shield, dot(12, 9, 2.7), win('M7 16.500C7.500 11.500 16.500 11.500 17 16.500Q14.800 18 12 18T7 16.500Z')));
  const brackets = [[[2, 7], [2, 2], [7, 2]], [[17, 2], [22, 2], [22, 7]], [[22, 17], [22, 22], [17, 22]], [[7, 22], [2, 22], [2, 17]]]
    .map(p => S(P(p.map(([x, y]) => [x < 12 ? x + .3 : x - .3, y < 12 ? y + .3 : y - .3]), .8, false), 2));
  add('fingerprint-scan', 'fingerprint scan, biometric, touch id, authentication, identity, unlock, security, scanner', ...brackets,
    S((s, b) => b ? 'M6.2 16V12A5.8 5.8 0 0 1 17.8 12V14.5' : 'M7 14.5V11A5 5 0 0 1 17 11V13', 1.5),
    S((s, b) => b ? 'M9.9 17V12A2.1 2.1 0 0 1 14.1 12V15.5' : 'M9.5 17V11A2.5 2.5 0 0 1 14.5 11V14Q14.500 16.500 16 17.5', 1.5),
    S((s, b) => b ? '' : 'M12 11V15Q12 17 13 18', 1.5));
  add('iris-scan', 'iris scan, eye scan, retina, biometric, face id, authentication, identity, security', ...brackets,
    B('M4.5 12Q7.5 6 12 6T19.5 12Q16.5 18 12 18T4.5 12Z', D((s, b) => b ? '' : C(12, 12, 2.6), C(12, 12, 3.15) + C(12, 12, 2.05))),
    { tone: 2, style: 'line', fill: (s, b) => b ? C(12, 12, 2) : '' });

  add('security-camera', 'security camera, cctv, surveillance, monitoring, video, watch, safety, recording',
    B(pg([[2, 7.5], [4.5, 3], [19.5, 9], [17, 15]], 1.5), ln([[6, 7.2], [14, 10.4]], 1.2)),
    B(pg([[18, 10.5], [21.5, 12], [20, 15.8], [17.5, 14.8]], .6)),
    S('M9 11V17H3', 2), SL([3, 13.5], [3, 21]));
  add('alarm-siren', 'siren, alarm light, beacon, emergency, police light, warning, alert, flashing',
    B('M6.5 18V13A5.500 5.500 0 0 1 17.5 13V18Z', ln(arc(12, 13, 2.8, 2.8, 180, 270), 1.3)), B(bx(4, 18, 20, 22, 1)),
    SL([12, 2], [12, 4.5]), SL([4.5, 5], [6.3, 6.8]), SL([19.5, 5], [17.7, 6.8]), SL([2, 12.5], [4, 12.5]), SL([20, 12.5], [22, 12.5]));
  add('fire-extinguisher', 'fire extinguisher, fire safety, emergency, put out fire, equipment, red cylinder, safety, firefighting',
    B(pg([[8, 10], [10.5, 8], [14.5, 8], [17, 10], [17, 22], [8, 22]], 2), win(bx(10.3, 12.5, 14.7, 17.5, .5))),
    B(bx(10.8, 4.8, 14.2, 8, .4)), SL([9.5, 2.2], [17.5, 4]), SL([12.5, 4.8], [12.5, 2.8]),
    S('M11 6.5Q4.500 6 4.500 12V18', 1.8), B(pg([[3.3, 17.5], [5.7, 17.5], [6.5, 21], [2.5, 21]], .3)));
  add('fire-alarm', 'fire alarm, alarm bell, emergency, evacuation, ringing, safety, warning, call point',
    B(C(12, 10.5, 6.5), D('', C(12, 10.5, 3))), { tone: 2, style: 'line', fill: C(12, 10.5, 1.7) }, { tone: 2, style: 'solid', solid: C(12, 10.5, 1.7) },
    SL([12, 17], [12, 20]), F(C(12, 20.8, 1.3)),
    S('M3.94 5.47A9.5 9.5 0 0 0 3.94 15.53', 1.8), S('M20.06 5.47A9.5 9.5 0 0 1 20.06 15.53', 1.8));
  add('smoke-detector', 'smoke detector, smoke alarm, sensor, fire safety, ceiling, home safety, warning, detector',
    SL([2, 3], [22, 3]), B('M4 3H20V6Q20 9.500 16 11H8Q4 9.500 4 6Z', ln([[6.5, 6.5], [17.5, 6.5]], 1.2), dot(12, 9, .9)),
    S('M8 21.500Q5.500 19.500 8 17.500T8 14', 1.5), S('M13 21.500Q10.500 19.500 13 17.500T13 14', 1.5), S('M18 21.500Q15.500 19.500 18 17.500T18 14', 1.5));
  {
    const door = bx(2, 3, 22, 21, 2), head = dot(10.5, 7, 1.7);
    const runner = win(pg([[8, 9.3], [11.8, 9.3], [13.3, 11.5], [15, 11.8], [14.8, 13.4], [12.2, 13], [11.6, 12.2], [10.8, 14], [12.8, 15.8], [12.2, 19], [10.6, 18.7], [11, 16.5], [9.2, 15], [8, 17.3], [4.8, 17.8], [4.6, 16.2], [6.9, 15.800], [9, 11], [8, 11], [7, 13], [5.6, 12.4], [6.8, 9.800]], .2));
    const arrow = win(pg([[15.5, 7], [18, 7], [18, 5.5], [20.3, 8], [18, 10.5], [18, 9], [15.5, 9]], .2));
    const boldFrame = s => P([[20, 3], [2.5, 3], [2.5, 21], [20, 21]], s ? 0 : 2, false);
    const boldBody = s => box(2.5, 3, 20, 21, s ? 0 : 2);
    const boldMan = s => C(10.5, 7.2, 1.65) + P([[8.4, 10.1], [11.6, 10.1], [14.3, 12.1], [13.5, 13.4], [11.3, 12], [10.6, 13.9], [13, 15.4], [12.3, 18.5], [10.6, 18.2], [11, 16], [9.2, 14.6], [7.8, 17.2], [5.1, 17.4], [5, 15.8], [6.9, 15.6], [8.2, 12.2], [6.7, 13.2], [5.6, 12.1]], s ? 0 : .2);
    const boldArrow = s => P([[15.6, 7.6], [18, 7.6], [18, 6.1], [20.6, 8.6], [18, 11.1], [18, 9.6], [15.6, 9.6]], s ? 0 : .2);
    add('emergency-exit', 'emergency exit, fire exit, way out, escape, evacuation, running, door, safety sign',
      { line: (s, b) => b ? boldFrame(s) : door(s), body: (s, b) => b ? boldBody(s) : door(s), solid: door, cuts: [head, runner, arrow].map(c => ({ d: c.hole })) },
      { tone: 2, style: 'line', fill: (s, b) => b ? boldMan(s) : head.fill },
      { tone: 3, tones: ['duotone'], style: 'solid', solid: head.hole },
      { tone: 2, style: 'line', line: (s, b) => b ? '' : runner.line(s) },
      { tone: 3, tones: ['duotone'], style: 'solid', solid: runner.hole },
      { tone: 2, style: 'line', line: (s, b) => b ? '' : arrow.line(s), fill: (s, b) => b ? boldArrow(s) : '' },
      { tone: 3, tones: ['duotone'], style: 'solid', solid: arrow.hole });
  }
  add('life-buoy', 'life buoy, life ring, lifesaver, rescue, help, support, swimming, sea safety',
    B(C(12, 12, 10) + C(12, 12, 4.5), ...[45, 135, 225, 315].map(a => ln([arc(12, 12, 5.6, 5.6, a, a, 1)[0], arc(12, 12, 8.9, 8.9, a, a, 1)[0]].map(p => p.map(n)), 2.4))));
  add('life-jacket', 'life jacket, life vest, flotation, boat safety, swimming, rescue, water, buoyancy',
    B('M8 2.5Q11 2 11 5V21.500H4.500Q3.500 21.500 3.500 20V11Q3.500 9 5 8Q6 7 6 5Q6 2.800 8 2.5Z', ln([[5, 13], [9.5, 13]], 1.3), ln([[5, 17], [9.5, 17]], 1.3)),
    B('M16 2.5Q13 2 13 5V21.500H19.500Q20.500 21.500 20.500 20V11Q20.500 9 19 8Q18 7 18 5Q18 2.800 16 2.5Z', ln([[14.5, 13], [19, 13]], 1.3), ln([[14.5, 17], [19, 17]], 1.3)),
    SL([11, 15], [13, 15]));
  add('safety-vest', 'safety vest, high visibility, hi vis jacket, construction, reflective, worker, road safety, ppe',
    B('M7 2.500L12 11L17 2.500L20 4Q18.500 8 20.500 10V21.500H3.500V10Q5.500 8 4 4Z',
      ln([[5, 14.5], [19, 14.5]], 1.4), ln([[5, 18], [19, 18]], 1.4), ln([[12, 12], [12, 13]], 1)));

  /* Two cuffs, each one ring, their locks and a short chain. Duo: one cuff is the soft part. */
  const cuff = (x, tone) => ({
    tone,
    line: (s, b) => C(x, 15.5, b ? 3.75 : 4.5),
    body: (s, b) => C(x, 15.5, b ? 3.75 : 4.5),
    solid: C(x, 15.5, 4.5),
    width: 2.6
  });
  const lock = (x, tone) => ({
    tone,
    line: (s, b) => b ? '' : bx(x - 2, 7.5, x + 2, 11, .5)(s),
    solid: bx(x - 2, 7.5, x + 2, 11, .5)
  });
  add('handcuffs', 'handcuffs, arrest, police, crime, custody, restraint, law enforcement, shackles',
    cuff(6.5, 1), lock(6.5, 1), cuff(17.5, 2), lock(17.5, 2),
    S((s, b) => b
      ? 'M8.209 6.619A2.05 2.05 0 0 1 11.319 9.291L9.391 11.531A2.05 2.05 0 0 1 6.281 8.859ZM15.791 6.619A2.05 2.05 0 0 0 12.681 9.291L14.609 11.531A2.05 2.05 0 0 0 17.719 8.859Z'
      : 'M6.5 7.5Q6.5 4.5 9.75 4.5M17.5 7.5Q17.5 4.5 14.25 4.5' + C(12, 4.5, 2.25), 1.6));
  add('gavel', 'gavel, judge, court, law, justice, auction, verdict, hammer',
    B(pg([[10, 2], [19.5, 11.5], [16, 15], [6.5, 5.500]], 1), ln([[14.8, 4.5], [9, 10.3]], 1)),
    B(seg([[10.5, 10.5], [3.2, 17.8]], 2.6)), B(bx(10.5, 18.5, 21.5, 21.8, 1)));
  {
    const wall = bx(2, 8, 22, 21.5, 1);
    const wallBold = bx(2, 9, 22, 21, 1);
    const mortar = [ln([[3, 12.5], [21, 12.5]], 1), ln([[3, 17], [21, 17]], 1), ln([[9, 9], [9, 11.5]], 1), ln([[15, 9], [15, 11.5]], 1),
      ln([[6, 13.5], [6, 16]], 1), ln([[12, 13.5], [12, 16]], 1), ln([[18, 13.5], [18, 16]], 1), ln([[9, 18], [9, 20.5]], 1), ln([[15, 18], [15, 20.5]], 1)];
    const mortarBold = 'M2 15H22M12 9V15M8.5 15V21M15.5 15V21';
    const flame = 'M12.500 1.500C13 3.500 15.500 4 15 6H9C8.500 4.500 9.500 3.500 10 3C10 4 10.500 4.500 11 4.500C10.800 3 11.500 2 12.500 1.5Z';
    const flameBold = 'M12.5 0.8C13.2 2.9 15.8 3.6 15.2 6.4H8.8C8.2 4.6 9.3 3.4 9.9 2.7C10 3.8 10.6 4.2 11.1 4.2C10.9 2.5 11.5 1.4 12.5 0.8Z';
    add('firewall', 'firewall, network security, protection, brick wall, defence, cyber, block, filter',
      { line: (s, b) => (b ? wallBold : wall)(s), body: (s, b) => (b ? wallBold : wall)(s), solid: wall, cuts: mortar.map(c => ({ d: c.hole })) },
      { tone: 2, style: 'line', line: (s, b) => b ? mortarBold : mortar[0].line },
      { tone: 3, tones: ['duotone'], style: 'solid', solid: mortar[0].hole },
      ...mortar.slice(1).flatMap(c => [
        { tone: 2, style: 'line', line: (s, b) => b ? '' : c.line },
        { tone: 3, tones: ['duotone'], style: 'solid', solid: c.hole }
      ]),
      { line: (s, b) => b ? '' : flame, body: (s, b) => b ? '' : flame, fill: (s, b) => b ? flameBold : '', solid: flame });
  }
  {
    const phone = bx(5, 1.5, 19, 22.5, 2.5);
    const spk = ln([[10, 4], [14, 4]], 1);
    const body = win(bx(8.5, 11, 15.5, 16, .8));
    const shackle = ln(arc(12, 11, 2.2, 2.8, 180, 360), 1.3);
    const dots = [dot(8.8, 19.2, .9), dot(12, 19.2, .9), dot(15.2, 19.2, .9)];
    const boldBody = s => box(8.2, 11.4, 15.8, 17.6, s ? 0 : .9);
    const boldShackle = 'M9.6 12.2V10.2A2.4 2.4 0 0 1 14.4 10.2V12.2';
    add('two-factor', 'two factor authentication, 2fa, otp, verification code, phone security, login, mfa, passcode',
      { line: phone, body: phone, solid: phone, cuts: [spk, body, shackle, ...dots].map(c => ({ d: c.hole })) },
      { tone: 2, style: 'line', line: (s, b) => b ? '' : spk.line },
      { tone: 3, tones: ['duotone'], style: 'solid', solid: spk.hole },
      { tone: 2, style: 'line', line: (s, b) => b ? '' : body.line(s), fill: (s, b) => b ? boldBody(s) : '' },
      { tone: 3, tones: ['duotone'], style: 'solid', solid: body.hole },
      { tone: 2, style: 'line', line: (s, b) => b ? boldShackle : shackle.line },
      { tone: 3, tones: ['duotone'], style: 'solid', solid: shackle.hole },
      ...dots.flatMap(d => [
        { tone: 2, style: 'line', fill: (s, b) => b ? '' : d.fill },
        { tone: 3, tones: ['duotone'], style: 'solid', solid: d.hole }
      ]));
  }
  add('bug-shield', 'bug shield, antivirus, malware protection, security, threat, debugging, defence, software safety',
    B(shield, win('M12 8C14.200 8 15.200 9.800 15.200 12.500S14 17 12 17S8.800 15.200 8.800 12.500S9.800 8 12 8Z'),
      ln([[8, 12.5], [5.8, 12.5]], 1.1), ln([[16, 12.5], [18.2, 12.5]], 1.1), ln([[8.3, 10], [6.5, 8.3]], 1.1), ln([[15.7, 10], [17.5, 8.3]], 1.1),
      ln([[8.6, 15.3], [6.8, 17]], 1.1), ln([[15.4, 15.3], [17.2, 17]], 1.1)));
  add('incognito', 'incognito, private browsing, anonymous, disguise, hat and glasses, secret, privacy, hidden',
    B('M5.500 10L7.500 3.500Q8 2.500 9 2.800L12 3.800L15 2.800Q16 2.500 16.500 3.500L18.500 10Z'), SL([2, 11.5], [22, 11.5]),
    B(C(7, 17.5, 3.5)), B(C(17, 17.5, 3.5)), S('M10.500 17Q12 15.500 13.500 17', 1.6));
  add('spy', 'spy, secret agent, detective, private investigator, undercover, surveillance, hacker, mystery',
    B('M7 7.500L8.500 2.800Q9 1.800 10 2.200L12 3L14 2.200Q15 1.800 15.500 2.800L17 7.500Z'), SL([3.5, 8.5], [20.5, 8.5]),
    B('M7.500 9.800H16.500Q16.500 15 12 15T7.500 9.800Z', dot(10, 11.5, .8), dot(14, 11.5, .8)),
    B(pg([[3, 22], [5, 16], [8, 14], [12, 19], [16, 14], [19, 16], [21, 22]], 1), ln([[12, 20], [12, 21.5]], 1)));
  add('atom-science', 'atom, physics, science, nucleus, electrons, nuclear, chemistry, research',
    ...[0, 60, 120].map((a, i) => {
      const orbit = (ang, rx, ry) => {
        const t = ang * Math.PI / 180, x = n(rx * Math.cos(t)), y = n(rx * Math.sin(t));
        return `M${12 - x} ${12 - y}A${rx} ${ry} ${ang} 0 0 ${12 + x} ${12 + y}A${rx} ${ry} ${ang} 0 0 ${12 - x} ${12 - y}Z`;
      };
      return S((s, b) => b ? (i < 2 ? orbit(i ? 135 : 45, 10.5, 4.6) : '') : orbit(a, 9.8, 4), 1.5);
    }),
    { line: (s, b) => b ? '' : C(12, 12, 2.2), body: (s, b) => b ? '' : C(12, 12, 2.2), fill: (s, b) => b ? C(12, 12, 1.9) : '', solid: C(12, 12, 2.2) });
  add('molecule', 'molecule, chemistry, compound, atoms, bonds, science, structure, dna lab',
    SL([10, 12], [6, 6]), SL([10, 12], [18.5, 8]), SL([10, 12], [14.5, 19]),
    B(C(10, 12, 3.8)), B(C(5.5, 5.5, 2.8)), B(C(18.8, 7.5, 2.8)), B(C(15, 19.3, 2.6)));
}
