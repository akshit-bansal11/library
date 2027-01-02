{
  const add = (name, keys, ...parts) => icon({ name, src: 'own', keys, parts: parts.flat() });

  { /* Android head over a compass A with a right arm. */
    const head = (s, b) => P([[6.2, 7.2], [17.8, 7.2], [17.8, 5.8], [15.0, 2.8], [16.0, 1.2], [14.8, 2.5], [12.0, 2.0], [9.2, 2.5], [8.0, 1.2], [9.0, 2.8], [6.2, 5.8]], s ? 0 : .45);
    const eyeL = C(9.5, 4.9, .7);
    const eyeR = C(14.5, 4.9, .7);
    const pivot = C(12, 12.1, 1.35);
    const body = (s, b) => {
      const w = b ? 2.5 : 1.5;
      return P([[6.2, 7.2], [4.4, 7.2], [4.4, 9.2], [8.9, 11.0], [6.2, 18.4], [6.2, 21.6], [8.0, 21.6], [11.2, 14.0], [12.0, 14.0], [12.8, 14.0], [16.0, 21.6], [17.8, 21.6], [17.8, 18.4], [15.1, 11.0], [17.8, 9.4], [17.8, 7.2]], s ? 0 : .35);
    };
    const arm = (s, b) => P([[15.1, 11.0], [19.4, 11.0], [20.8, 9.8], [21.8, 9.8], [21.8, 12.0], [20.8, 12.0], [19.4, 10.8], [16.2, 10.8]], s ? 0 : .25);
    const legL = (s, b) => P([[9.2, 10.9], [6.8, 18.2], [6.8, 21.0], [7.8, 21.0], [11.0, 13.2]], s ? 0 : .2);
    const legR = (s, b) => P([[14.8, 10.9], [17.2, 18.2], [17.2, 21.0], [16.2, 21.0], [13.0, 13.2]], s ? 0 : .2);
    add('android-studio', 'android, studio, code, ide, google, compass, develop, app, editor',
      { line: head, body: head }, { fill: eyeL + eyeR, style: 'line' },
      { line: pivot, body: pivot, tone: 2 },
      { line: L(9.5, 10.8, 7.0, 18.0, 7.0, 21.2, 7.8, 21.2, 11.3, 13.3) },
      { line: L(14.5, 10.8, 17.0, 18.0, 17.0, 21.2, 16.2, 21.2, 12.7, 13.3) },
      { line: L(17.8, 7.2, 17.8, 9.3, 15.2, 10.9, 19.3, 10.9, 20.8, 9.8, 21.6, 9.8, 21.6, 12.0, 20.8, 12.0, 19.3, 10.9) },
      { line: L(6.2, 7.2, 4.6, 7.2, 4.6, 9.2, 8.8, 11.0) },
      { style: 'solid', solid: (s, b) => head(s, b) + C(9.5, 4.9, .7) + C(14.5, 4.9, .7) },
      { style: 'solid', solid: (s, b) => 'M6.2 7.2H4.4V9.4L8.9 11.2L6.4 18.2V21.8H8.2L11.2 14.2H12.8L15.8 21.8H17.6V18.2L15.1 11.2L17.8 9.5V7.2H6.2Z' },
      { style: 'solid', solid: C(12, 12.1, 1.35), tone: 2 },
      { style: 'solid', solid: 'M15.1 10.8H19.4L20.8 9.6H21.8V12.2H20.8L19.4 11.0H15.1Z' });
  }

  { /* Xcode hammer over a rounded square blueprint. */
    const sq = (s, b) => P([[5.0, 3.2], [19.0, 3.2], [20.8, 5.0], [20.8, 19.0], [19.0, 20.8], [5.0, 20.8], [3.2, 19.0], [3.2, 5.0]], s ? 0 : 1.6);
    const hammerHead = (s, b) => P([[12.2, 7.4], [17.2, 4.8], [18.5, 6.3], [15.2, 9.8], [13.6, 9.0]], s ? 0 : .3);
    const handle = (s, b) => P([[11.7, 8.7], [13.2, 9.4], [9.4, 17.0], [7.9, 16.2]], s ? 0 : .2);
    const claw = (s, b) => P([[8.1, 16.0], [9.6, 16.8], [8.8, 18.5], [7.1, 19.3], [6.5, 18.2], [7.5, 17.2]], s ? 0 : .2);
    add('xcode', 'xcode, apple, swift, ios, mac, ide, code, hammer, developer',
      { line: sq, body: sq },
      { line: L(11.0, 20.8, 11.0, 13.8, 3.2, 13.8), tone: 2 },
      { line: hammerHead, body: hammerHead, tone: 2 },
      { line: handle, body: handle },
      { line: claw, body: claw },
      { style: 'solid', solid: sq },
      { style: 'solid', solid: 'M3.2 13.8H10.8V20.8H5.0L3.2 19.0Z', tone: 2 },
      { style: 'solid', solid: 'M12.2 7.4L17.2 4.8L18.5 6.3L15.2 9.8L13.6 9.0Z M11.7 8.7L13.2 9.4L9.4 17.0L7.9 16.2Z M8.1 16.0L9.6 16.8L8.8 18.5L7.1 19.3L6.5 18.2L7.5 17.2Z', tone: 1 });
  }

  { /* Two open hands facing inward with three sparks above. */
    const handL = (s, b) => P([[7.2, 7.2], [5.8, 7.2], [4.8, 8.2], [4.8, 11.0], [3.6, 11.0], [2.6, 12.0], [2.6, 14.2], [3.8, 16.8], [5.8, 18.2], [8.2, 18.2], [9.8, 16.4], [10.2, 14.0], [9.0, 12.2], [8.8, 9.2], [8.0, 8.2]], s ? 0 : .35);
    const handR = (s, b) => P([[16.8, 7.2], [18.2, 7.2], [19.2, 8.2], [19.2, 11.0], [20.4, 11.0], [21.4, 12.0], [21.4, 14.2], [20.2, 16.8], [18.2, 18.2], [15.8, 18.2], [14.2, 16.4], [13.8, 14.0], [15.0, 12.2], [15.2, 9.2], [16.0, 8.2]], s ? 0 : .35);
    const sparkC = L(12, 2.4, 12, 5.2);
    const sparkL = L(9.4, 3.4, 10.4, 5.8);
    const sparkR = L(14.6, 3.4, 13.6, 5.8);
    add('openhands', 'openhands, open, hands, agent, ai, coding, assistant, dev, code',
      { line: handL, body: handL }, { line: handR, body: handR, tone: 2 },
      { line: sparkL }, { line: sparkC, tone: 2 }, { line: sparkR },
      { style: 'solid', solid: handL }, { style: 'solid', solid: handR, tone: 2 },
      { style: 'solid', solid: 'M11.25 2.2H12.75V5.4H11.25Z M9.0 3.0L10.3 2.5L11.2 5.8L9.9 6.3Z M13.7 5.8L14.6 2.5L15.9 3.0L15.0 6.3Z' });
  }

  { /* Greptile lizard body with curled tail. */
    const body = (s, b) => P([[5.4, 4.2], [9.2, 4.2], [11.8, 6.2], [12.8, 8.8], [12.2, 11.0], [10.4, 12.8], [10.8, 14.6], [13.4, 15.6], [15.6, 14.6], [16.8, 16.2], [15.0, 18.4], [11.8, 18.8], [8.8, 17.0], [7.2, 14.0], [6.2, 11.2], [4.6, 9.4], [3.6, 7.4], [4.0, 5.4]], s ? 0 : .6);
    const head = (s, b) => P([[13.0, 6.2], [17.8, 6.2], [20.4, 8.0], [20.4, 9.8], [18.2, 11.2], [14.8, 11.2], [12.6, 9.4]], s ? 0 : .5);
    const eye = C(17.4, 8.6, .8);
    add('greptile', 'greptile, code, review, ai, lizard, reptile, git, pull, request',
      { line: body, body }, { line: head, body: head, tone: 2 }, { fill: eye, style: 'line' },
      { style: 'solid', solid: body }, { style: 'solid', solid: head, tone: 2 });
  }

  { /* Zencoder five-petal flower mark. */
    const petal = (cx, cy, rot) => {
      const a = rot * Math.PI / 180;
      const R = (x, y) => [cx + x * Math.cos(a) - y * Math.sin(a), cy + x * Math.sin(a) + y * Math.cos(a)];
      return P([R(0, -3.8), R(2.4, -1.6), R(1.6, 1.6), R(0, 2.8), R(-1.6, 1.6), R(-2.4, -1.6)], .8);
    };
    const p1 = petal(12, 7.0, 0);
    const p2 = petal(16.6, 10.2, 72);
    const p3 = petal(14.8, 15.4, 144);
    const p4 = petal(9.2, 15.4, 216);
    const p5 = petal(7.4, 10.2, 288);
    add('zencoder', 'zencoder, zen, code, ai, coding, agent, developer, flower, encode',
      { line: (s, b) => p1, body: (s, b) => p1 },
      { line: (s, b) => p2, body: (s, b) => p2, tone: 2 },
      { line: (s, b) => p3, body: (s, b) => p3 },
      { line: (s, b) => p4, body: (s, b) => p4, tone: 2 },
      { line: (s, b) => p5, body: (s, b) => p5 },
      { style: 'solid', solid: p1 }, { style: 'solid', solid: p2, tone: 2 },
      { style: 'solid', solid: p3 }, { style: 'solid', solid: p4, tone: 2 },
      { style: 'solid', solid: p5 });
  }

  { /* Command Code looped-square command mark. */
    const out = (s, b) => {
      const r = s ? 0 : 1.8;
      return P([[6.2, 3.2], [17.8, 3.2], [20.8, 6.2], [20.8, 17.8], [17.8, 20.8], [6.2, 20.8], [3.2, 17.8], [3.2, 6.2]], r);
    };
    const inSq = (s, b) => P([[9.0, 9.0], [15.0, 9.0], [15.0, 15.0], [9.0, 15.0]], s ? 0 : .4);
    const loop = (cx, cy) => (s, b) => P([[cx - 2.2, cy - 2.2], [cx + 2.2, cy - 2.2], [cx + 2.2, cy + 2.2], [cx - 2.2, cy + 2.2]], s ? 0 : 1.1);
    add('command-code', 'command, code, cmd, developer, terminal, cli, tool, shortcut, mac',
      { line: loop(6.2, 6.2), body: loop(6.2, 6.2) },
      { line: loop(17.8, 6.2), body: loop(17.8, 6.2), tone: 2 },
      { line: loop(6.2, 17.8), body: loop(6.2, 17.8), tone: 2 },
      { line: loop(17.8, 17.8), body: loop(17.8, 17.8) },
      { line: inSq, body: inSq },
      { style: 'solid', solid: 'M4.0 4.0H8.4V8.4H4.0Z M15.6 4.0H20.0V8.4H15.6Z M4.0 15.6H8.4V20.0H4.0Z M15.6 15.6H20.0V20.0H15.6Z M8.4 8.4H15.6V15.6H8.4Z' },
      { style: 'solid', tones: ['duotone'], solid: 'M15.6 4.0H20.0V8.4H15.6Z M4.0 15.6H8.4V20.0H4.0Z', tone: 2 });
  }

  { /* Codeflicker brackets with a hash/slash mark. */
    const lb = (s, b) => P([[8.4, 5.0], [4.2, 5.0], [4.2, 19.0], [8.4, 19.0]], s ? 0 : .2);
    const rb = (s, b) => P([[15.6, 5.0], [19.8, 5.0], [19.8, 19.0], [15.6, 19.0]], s ? 0 : .2);
    const s1 = L(12.2, 5.2, 11.6, 8.8);
    const s2 = L(14.6, 9.0, 11.2, 18.8);
    const sh = L(9.8, 10.2, 14.8, 10.2);
    const sh2 = L(9.2, 13.8, 14.2, 13.8);
    add('codeflicker', 'codeflicker, code, flicker, editor, brackets, dev, ide, programming, hash',
      { line: lb }, { line: rb, tone: 2 },
      { line: s1 }, { line: s2 },
      { line: sh, tone: 2 }, { line: sh2, tone: 2 },
      { style: 'solid', solid: 'M4.2 5.0H8.6V6.8H6.0V17.2H8.6V19.0H4.2Z M15.4 5.0H19.8V19.0H15.4V17.2H18.0V6.8H15.4Z M11.5 5.0H13.0L12.2 9.0H10.7Z M13.6 9.0H15.2L12.0 19.0H10.4Z M9.6 9.4H15.0V10.9H9.6Z M9.0 13.0H14.4V14.5H9.0Z' },
      { style: 'solid', tones: ['duotone'], solid: 'M15.4 5.0H19.8V19.0H15.4V17.2H18.0V6.8H15.4Z M9.6 9.4H15.0V10.9H9.6Z M9.0 13.0H14.4V14.5H9.0Z', tone: 2 });
  }

  { /* Poolside circular mark with three lane curves. */
    const ring = C(12, 12, 9.2);
    const lane1 = (s, b) => P([[6.2, 8.0], [9.0, 6.8], [12.0, 8.2], [15.0, 6.8], [17.8, 8.0]], s ? 0 : .2);
    const lane2 = (s, b) => P([[5.4, 12.0], [8.4, 10.8], [12.0, 12.2], [15.6, 10.8], [18.6, 12.0]], s ? 0 : .2);
    const lane3 = (s, b) => P([[6.2, 16.0], [9.0, 14.8], [12.0, 16.2], [15.0, 14.8], [17.8, 16.0]], s ? 0 : .2);
    add('poolside', 'poolside, pool, ai, code, swim, lanes, developer, software, water',
      { line: ring, body: ring },
      { line: lane1, tone: 2 }, { line: lane2 }, { line: lane3, tone: 2 },
      { style: 'solid', solid: C(12, 12, 10) + 'M5.2 8.8C6.4 7.8 8.0 7.0 9.4 7.6C10.5 8.1 11.2 9.0 12.2 9.0C13.2 9.0 14.0 8.0 15.1 7.5C16.5 6.9 18.0 7.8 19.0 8.8L18.0 10.0C17.2 9.2 16.1 8.6 15.2 9.0C14.1 9.5 13.2 10.5 12.0 10.5C10.8 10.5 9.9 9.5 8.8 9.0C7.9 8.6 6.8 9.2 6.0 10.0Z M4.4 12.8C5.6 11.8 7.2 11.0 8.6 11.6C9.7 12.1 10.8 13.0 12.0 13.0C13.2 13.0 14.3 12.1 15.4 11.6C16.8 11.0 18.4 11.8 19.6 12.8L18.6 14.0C17.8 13.2 16.6 12.6 15.6 13.0C14.5 13.5 13.3 14.5 12.0 14.5C10.7 14.5 9.5 13.5 8.4 13.0C7.4 12.6 6.2 13.2 5.4 14.0Z M5.2 16.8C6.4 15.8 8.0 15.0 9.4 15.6C10.5 16.1 11.2 17.0 12.2 17.0C13.2 17.0 14.0 16.0 15.1 15.5C16.5 14.9 18.0 15.8 19.0 16.8L18.0 18.0C17.2 17.2 16.1 16.6 15.2 17.0C14.1 17.5 13.2 18.5 12.0 18.5C10.8 18.5 9.9 17.5 8.8 17.0C7.9 16.6 6.8 17.2 6.0 18.0Z' },
      { style: 'solid', tones: ['duotone'], solid: 'M5.2 8.8C6.4 7.8 8.0 7.0 9.4 7.6C10.5 8.1 11.2 9.0 12.2 9.0C13.2 9.0 14.0 8.0 15.1 7.5C16.5 6.9 18.0 7.8 19.0 8.8L18.0 10.0C17.2 9.2 16.1 8.6 15.2 9.0C14.1 9.5 13.2 10.5 12.0 10.5C10.8 10.5 9.9 9.5 8.8 9.0C7.9 8.6 6.8 9.2 6.0 10.0Z M5.2 16.8C6.4 15.8 8.0 15.0 9.4 15.6C10.5 16.1 11.2 17.0 12.2 17.0C13.2 17.0 14.0 16.0 15.1 15.5C16.5 14.9 18.0 15.8 19.0 16.8L18.0 18.0C17.2 17.2 16.1 16.6 15.2 17.0C14.1 17.5 13.2 18.5 12.0 18.5C10.8 18.5 9.9 17.5 8.8 17.0C7.9 16.6 6.8 17.2 6.0 18.0Z', tone: 2 });
  }
}
