/* People, messages, tools, data and AI. */
{
  const R = (s, r) => s ? 0 : r;
  const g = (v, s, b) => typeof v === 'function' ? v(s, b) : v;
  const join = (...f) => (s, b) => f.map(v => g(v, s, b)).join('');
  const poly = (pts, r = 1) => s => P(pts, R(s, r));
  const open = (pts, r = 1) => s => P(pts, R(s, r), false);
  const rect = (x, y, X, Y, r = .6) => s => box(x, y, X, Y, R(s, r));
  const DUO = ['duotone', 'tritone'];
  /* an open stroke in every style; w is its solid width */
  const ink = (d, more = {}, w = 2.5) => ({ tone: 2, line: d, solid: d, width: w, ...more });
  /* a second tone inside a light (cut out) part of a solid */
  const inlay = (d, more = {}) => ({ tone: 3, tones: DUO, style: 'solid', solid: d, ...more });
  /* a second tone inside an outlined part, in every style */
  const patch = (d, more = {}) => ({ tone: 2, tones: DUO, fill: d, ...more });
  /* a shape with a second tone in duo and tri: a fill in the line styles, a cut with the tone inside it in solid */
  const two = ({ line, body, solid, cuts = [], tone = 1, ...more }, ...patches) => [
    ...(line ? [{ ...more, tone, style: 'line', line, body }] : []),
    { ...more, tone, style: 'solid', tones: ['normal'], solid, cuts },
    { ...more, tone, style: 'solid', tones: DUO, solid, cuts: [...cuts, ...patches.map(([d, m]) => ({ d, ...m }))] },
    ...patches.flatMap(([d, m]) => [{ tone: 2, tones: DUO, style: 'line', fill: d, ...m }, { tone: 2, tones: DUO, style: 'solid', solid: d, ...m }])
  ];
  /* actor hidden at both ends */
  const hid = (act, ...keys) => [[0, { o: 0 }], ...keys, [act, { o: 0 }]];
  const add = (name, does, src, keys, act, parts, moves) => icon({ name, does, src, keys, act, parts, moves });

  /* people */
  {
    const head = C(12, 8, 3);
    const trunk = poly([[7.25, 20.5], [7.25, 15], [16.75, 15], [16.75, 20.5]], 3.5);
    const side = k => {
      const x = v => n(12 + k * v);
      return join(`M${x(6.75)} 5Q${x(8.75)} 5.75 ${x(8.75)} 8T${x(6.75)} 11`, s => s ? `M${x(8.25)} 15.25L${x(9.5)} 17V20.5` : `M${x(8.25)} 15.25Q${x(9.5)} 16.5 ${x(9.5)} 19V20.5`);
    };
    add('avatars', 'The overlapping heads spread apart, then close up', 'own',
      'users, people, team, group, members, community, accounts, crowd', 800, [
        { move: 'mid', pivot: [12, 20.5], parts: [{ line: head, body: head, solid: C(12, 8, 3.75) }, { line: trunk, body: trunk, solid: trunk }] },
        ink(side(-1), { move: 'l' }),
        ink(side(1), { move: 'r' })
      ], {
        mid: [[0, {}, 'io'], [200, { sy: .93 }], [360, { sy: 1.04 }, 'io'], [520, {}], [800, {}]],
        l: [[0, {}, 'io'], [230, { x: -.3, y: -1.5 }], [350, { x: -.3, y: -1.5 }, 'in'], [540, { x: .7, y: .3 }, 'out'], [680, {}], [800, {}]],
        r: [[0, {}], [60, {}, 'io'], [290, { x: .3, y: -1.5 }], [390, { x: .3, y: -1.5 }, 'in'], [590, { x: -.7, y: .3 }, 'out'], [730, {}], [800, {}]]
      });
  }

  {
    const set = s => s
      ? P([[19, 16], [19, 21.5], [13, 20.75], [8, 18], [4, 13], [2, 7], [2.5, 5], [8, 5], [9, 9.5], [7.25, 11.75], [12.25, 16.75], [14.5, 15]])
      : 'M19 17.7V20.2A1.7 1.7 0 0 1 17.2 21.9A16.8 16.8 0 0 1 9.8 19.3A16.6 16.6 0 0 1 4.7 14.2A16.8 16.8 0 0 1 2.1 6.8A1.7 1.7 0 0 1 3.8 5H6.3A1.7 1.7 0 0 1 8 6.5Q8.2 7.7 8.6 8.9A1.7 1.7 0 0 1 8.2 10.7L7.2 11.75A13.6 13.6 0 0 0 12.3 16.8L13.4 15.75A1.7 1.7 0 0 1 15.2 15.4Q16.3 15.8 17.5 16A1.7 1.7 0 0 1 19 17.7Z';
    const ear = poly([[3.25, 6.25], [6.75, 6.25], [7.5, 9], [4.25, 10.25]], 1);
    const mouth = poly([[17.75, 17.5], [17.75, 20.5], [13.75, 19.75], [15, 16.75]], 1);
    const near = 'M13 7Q17.5 7 17.5 11.5', far = 'M13 3Q21.5 3 21.5 11.5';
    const ring = t => hid(1000, [t, { o: 0, x: -2.5, y: 2.5, s: .6 }, 'out'], [t + 80, { o: 1, x: -1, y: 1 }, 'out'], [t + 260, { o: 1 }], [t + 380, { o: 1, x: .5, y: -.5 }], [t + 470, { o: 0, x: .8, y: -.8 }]);
    const shake = [[0, {}, 'io']];
    [-6, 6, -6, 6, -4, 4, -2].forEach((r, i) => shake.push([90 + i * 90, { r, s: .94 }, 'io']));
    add('call', 'The handset shakes as it rings while two ring marks leave the earpiece', 'own',
      'phone, telephone, dial, ring, contact, voice, handset, support line', 1000, [
        { move: 'shake', pivot: [10, 14], parts: two({ line: set, body: set, solid: set }, [ear], [mouth]) },
        ink(near, { extra: true, move: 'near', pivot: [13, 11.5] }, 2),
        ink(far, { extra: true, move: 'far', pivot: [13, 11.5] }, 2)
      ], { shake: [...shake, [820, {}], [1000, {}]], near: ring(100), far: ring(260) });
  }

  {
    const card = rect(3, 4, 21, 22, 2);
    const head = C(12, 11, 3), big = C(12, 11, 3.25);
    const trunk = open([[7, 22], [7, 17.75], [17, 17.75], [17, 22]], 2.5);
    const cut = poly([[7, 20.5], [7, 16], [17, 16], [17, 20.5]], 2.5);
    add('contact', 'The person on the card rises into view, shoulders first, then the head', 'Lucide contact, redrawn',
      'address book, person, profile, vcard, directory, phonebook, people, details', 1000, [
        { move: 'give', pivot: [12, 22], parts: [
          { line: card, body: card, solid: card, cuts: [{ d: big, move: 'head', pivot: [12, 11] }, { d: cut, move: 'trunk', pivot: [12, 20.5] }] },
          ink(L([8, 2], [8, 4]) + L([16, 2], [16, 4])),
          { tone: 2, style: 'line', move: 'head', pivot: [12, 11], line: head },
          { tone: 2, style: 'line', move: 'trunk', pivot: [12, 22], line: trunk },
          inlay(big, { move: 'head', pivot: [12, 11] }),
          inlay(cut, { move: 'trunk', pivot: [12, 20.5] })
        ] }
      ], {
        trunk: [[0, {}, 'io'], [240, { sy: 1.22 }, 'io'], [460, { sy: .9 }, 'io'], [620, { sy: 1.1 }, 'io'], [800, {}], [1000, {}]],
        head: [[0, {}, 'io'], [260, { y: -2 }, 'io'], [460, { y: 1.25 }, 'io'], [620, { y: -.75 }, 'io'], [800, {}], [1000, {}]],
        give: [[0, {}], [380, {}, 'io'], [500, { sx: 1.04, sy: .94 }, 'io'], [660, { sx: .99, sy: 1.01 }, 'io'], [800, {}], [1000, {}]]
      });
  }

  {
    const bubble = (x, y) => s => s ? `M21 17H7L${Math.max(x, 3.5)} ${Math.min(y, 20)}V3H21Z` : `M21 15Q21 17 19 17H7L${x} ${y}V5Q3 3 5 3H19Q21 3 21 5Z`;
    const rest = bubble(3, 21);
    const typed = L([7.5, 10], [16.5, 10]);
    add('message-square', 'The tail flicks out of the box and a typed line runs across', 'Lucide message-square, redrawn',
      'chat, comment, speech bubble, reply, text, conversation, sms, discussion', 1100, [
        ...two({ move: 'tail', line: rest, body: rest, solid: rest, cuts: [{ extra: true, d: rect(7, 8.9, 17, 11.1, 1), move: 'type', pivot: [7, 10] }] }, [poly([[4.5, 13], [7.5, 15.5], [4.5, 17]], .4), { move: 'hold' }]),
        { extra: true, tone: 2, style: 'line', move: 'type', pivot: [7.5, 10], line: typed }
      ], {
        tail: [[0, {}, 'io'], [120, { m: bubble(5.5, 18.5) }, 'out'], [260, { m: bubble(1.9, 22.2) }, 'io'], [380, { m: bubble(3.8, 20.4) }, 'io'], [480, {}], [1100, {}]],
        hold: [[0, {}], [1100, {}]],
        type: hid(1100, [330, { o: 0, sx: 0 }], [340, { sx: 0 }, 'linear'], [480, { sx: .34 }], [540, { sx: .34 }], [640, { sx: .67 }], [700, { sx: .67 }], [800, {}], [960, {}], [1060, { o: 0 }])
      });
  }

  {
    const face = C(12, 12, 10);
    const mouth = 'M8 14C9 15.5 10.5 16 12 16S15 15.5 16 14';
    const grin = 'M6.5 13C7.5 16.5 9.75 17.75 12 17.75S16.5 16.5 17.5 13';
    const eye = x => `M${x} 8Q${x} 9 ${x} 10`;
    const lips = 'M7.5 13.5H16.5C16 16.25 14.25 17.5 12 17.5S8 16.25 7.5 13.5Z';
    const beat = v => [[0, {}, 'io'], [260, v], [580, v, 'io'], [760, {}], [900, {}]];
    add('smile', 'The mouth widens into a smile and one eye winks', 'Lucide smile, redrawn',
      'happy, face, emoji, joy, mood, feedback, satisfied, wink', 900, [
        { line: face, body: face, solid: face, cuts: [{ d: C(9, 9, 1.5) }, { d: C(15, 9, 1.5), move: 'shut', pivot: [15, 9] }, { d: lips, move: 'wide', pivot: [12, 13.5] }] },
        { tone: 2, style: 'line', move: 'grin', line: mouth },
        { tone: 2, style: 'line', line: eye(9) },
        { tone: 2, style: 'line', move: 'wink', line: eye(15) },
        inlay(C(9, 9, 1.5)),
        inlay(C(15, 9, 1.5), { move: 'shut', pivot: [15, 9] }),
        inlay(lips, { move: 'wide', pivot: [12, 13.5] })
      ], {
        grin: beat({ m: grin }), wink: beat({ m: 'M13.25 9.5Q15 7.5 16.75 9.5' }),
        wide: beat({ sx: 1.15, sy: 1.25 }), shut: beat({ sy: .3, sx: 1.3 })
      });
  }

  {
    const band = 'M4 13V12a8 8 0 0 1 16 0v1';
    const left = rect(3, 11.5, 7, 17.5, 1.75), right = rect(17, 11.5, 21, 17.5, 1.75);
    const arm = s => s ? 'M19 17.5V20.5H13' : 'M19 17.5Q19 20.5 16 20.5H13';
    const mic = rect(10, 19, 14, 22, 1.5);
    const say = x => `M${x} 18.5Q${x - 1.5} 20.25 ${x} 22`;
    const voice = t => hid(1100, [t, { o: 0, x: 2, s: .5 }, 'out'], [t + 90, { o: 1 }], [t + 230, { o: 1, x: -.5 }], [t + 320, { o: 0, x: -1.25 }]);
    add('support', 'The microphone arm swings down to the mouth and a voice mark leaves', 'own',
      'headset, help desk, call centre, agent, customer service, assistance, operator, hotline', 1100, [
        ink(band),
        { line: left, body: left, solid: left },
        { line: right, body: right, solid: right },
        { move: 'boom', pivot: [19, 15], parts: [ink(arm, {}, 1.75), { tone: 2, fill: mic }] },
        ink(say(8), { extra: true, move: 'v0', pivot: [8, 20.75] }, 1.5),
        ink(say(5), { extra: true, move: 'v1', pivot: [5, 20.75] }, 1.5)
      ], {
        boom: [[0, {}, 'io'], [240, { r: 50 }], [320, { r: 50 }, 'in'], [520, { r: -5 }, 'out'], [620, { r: 3 }, 'io'], [700, {}], [1100, {}]],
        v0: voice(600), v1: voice(700)
      });
  }

  {
    const head = C(12, 7, 4);
    const trunk = poly([[4.5, 21], [4.5, 15], [19.5, 15], [19.5, 21]], 5);
    add('user', 'The head looks to one side and nods, and the shoulders follow', 'own',
      'person, account, profile, member, login, avatar, human, me', 1100, [
        { move: 'look', line: head, body: head, solid: head },
        { move: 'follow', pivot: [12, 21], parts: two({ line: trunk, body: trunk, solid: trunk }, [poly([[10, 16], [14, 16], [12, 19]], .5)]) }
      ], {
        look: [[0, {}, 'io'], [260, { x: 2 }, 'io'], [430, { x: 2, y: 1.75 }, 'io'], [570, { x: 2, y: -.4 }, 'io'], [700, { x: 2 }, 'io'], [900, { x: -.4 }, 'io'], [1000, {}], [1100, {}]],
        follow: [[0, {}], [120, {}, 'io'], [380, { x: .9 }, 'io'], [520, { x: .9, sy: .9 }, 'io'], [670, { x: .9, sy: 1.05 }, 'io'], [820, { x: .9 }, 'io'], [1000, {}], [1100, {}]]
      });
  }

  {
    const bubble = s => P([[2.5, 3], [21.5, 3], [21.5, 17.5], [11.5, 17.5], s ? [6, 20.25] : [5.5, 21.5], [6.5, 17.5], [2.5, 17.5]], R(s, 3));
    const why = s => P([[6.5, 7], [9, 10.25], [11.5, 7]], 0, false) + L([9, 10.25], [9, 13.75]);
    const bang = L([16, 6.75], [16, 10]), dot = C(16, 13.5, 1.25);
    const fatY = poly([[5.25, 6.75], [7.25, 6.25], [9, 8.75], [10.75, 6.25], [12.75, 6.75], [10, 10.75], [10, 14], [8, 14], [8, 10.75]], .4);
    const fatBang = rect(15, 6.25, 17, 10.75, .8);
    const jump = t => [[0, {}], [t, {}, 'out'], [t + 130, { y: -2 }, 'in'], [t + 250, { y: .7 }, 'io'], [t + 340, {}], [1100, {}]];
    const rays = L([3.5, 21], [2, 22]) + L([17, 20], [18, 22]) + L([20.5, 19.5], [22, 21]);
    add('yeah', 'The bubble bursts open and its letters jump up one by one', 'own',
      'yes, hooray, cheer, excited, celebrate, shout, speech bubble, approve', 1100, [
        { move: 'burst', pivot: [12, 10], parts: [{ line: bubble, body: bubble, solid: bubble, cuts: [{ d: fatY, move: 'y' }, { d: fatBang, move: 'b' }, { d: dot, move: 'd' }] }] },
        { tone: 2, style: 'line', move: 'y', line: why },
        { tone: 2, style: 'line', move: 'b', line: bang },
        { tone: 2, style: 'line', move: 'd', fill: dot },
        inlay(fatY, { move: 'y' }), inlay(fatBang, { move: 'b' }), inlay(dot, { move: 'd' }),
        ink(rays, { extra: true, move: 'rays', pivot: [12, 18] }, 1.75)
      ], {
        burst: [[0, {}, 'io'], [140, { s: .8 }, 'out'], [270, { s: 1.02 }, 'io'], [370, { s: .98 }, 'io'], [450, {}], [1100, {}]],
        y: jump(300), b: jump(450), d: jump(600),
        rays: hid(1100, [170, { o: 0, s: .8 }], [220, { o: 1 }, 'out'], [380, { o: 1 }], [460, { o: 0 }])
      });
  }

  /* tools */
  {
    const case_ = rect(3, 2, 21, 22, 2.5), screen = rect(7, 5, 17, 9.5, 1);
    const keys = [13.5, 17.75].flatMap(y => [7.75, 12, 16.25].map(x => [x, y]));
    const sum = join(rect(11.75, 6.5, 13.25, 8, .3), rect(14.25, 6.5, 15.75, 8, .3));
    add('calculator', 'Keys go down in turn and the sum appears on the display', 'Lucide calculator, redrawn',
      'math, sum, arithmetic, numbers, total, accounting, compute, budget', 1100, [
        { line: case_, body: case_, solid: case_, cuts: [{ d: screen }, ...keys.map(([x, y], i) => ({ d: C(x, y, 1.4), move: 'k' + i, pivot: [x, y] }))] },
        { tone: 2, style: 'line', line: screen },
        ...keys.map(([x, y], i) => ({ tone: 2, style: 'line', move: 'k' + i, pivot: [x, y], fill: C(x, y, 1.25) })),
        ...keys.map(([x, y], i) => inlay(C(x, y, 1.4), { move: 'k' + i, pivot: [x, y] })),
        { extra: true, tone: 1, move: 'sum', pivot: [15.75, 7.25], fill: sum }
      ], {
        ...Object.fromEntries(keys.map((_, i) => ['k' + i, [[0, {}], [i * 100 + 20, {}, 'io'], [i * 100 + 90, { y: .6, s: .5 }, 'out'], [i * 100 + 170, { s: 1.15 }, 'io'], [i * 100 + 230, {}], [1100, {}]]])),
        sum: hid(1100, [650, { o: 0, s: .4 }, 'out'], [720, { o: 1, s: 1.15 }, 'io'], [780, {}], [1000, {}], [1080, { o: 0 }])
      });
  }

  {
    const turned = (x, y, a) => {
      const c = Math.cos(a), s = Math.sin(a);
      return `${n(12 + x * c - y * s)} ${n(12 + x * s + y * c)}`;
    };
    const blade = k => {
      const p = (x, y) => turned(x, y, k * 2 * Math.PI / 3);
      return `M${p(-1.5, -2.6)}C${p(-3.5, -5.5)} ${p(-3, -10)} ${p(1, -10)}C${p(5, -10)} ${p(5.5, -4.5)} ${p(2.3, -1.93)}`;
    };
    add('fan', 'The blades spin up round the hub and coast to a stop', 'own',
      'cooling, ventilator, air, blades, cooler, breeze, airflow, spin', 1400, [
        { move: 'spin', parts: [
          ...[0, 1, 2].map(k => ({ line: blade(k), body: blade(k) + 'Z', solid: blade(k) + 'Z' })),
          { tone: 2, line: C(12, 12, 3), solid: C(12, 12, 3), solidTone: 2 }
        ] }
      ], { spin: [[0, {}, 'in'], [450, { r: 270 }, 'linear'], [750, { r: 720 }, 'out'], [1399, { r: 1080 }], [1400, {}]] });
  }

  {
    const glass = s => s ? 'M10 2V10L4 22H20L14 10V2' : 'M10 2V9.5Q10 10 9.8 10.4L4.7 20.6Q4 22 5.6 22H18.4Q20 22 19.3 20.6L14.2 10.4Q14 10 14 9.5V2';
    const wave = (l, a, b, r) => `M${n(4.75 + (20.5 - l) * .5)} ${l}Q9.5 ${a} 12 ${n((l + r) / 2)}Q14.5 ${b} ${n(19.25 - (20.5 - r) * .5)} ${r}`;
    const still = wave(16, 16, 16, 16);
    const slosh = wave;
    const bubble = (x, t) => hid(1200, [t, { o: 0, s: .4 }, 'io'], [t + 80, { o: 1 }, 'io'], [t + 280, { x: -x, y: -3.5 }, 'io'], [t + 480, { o: 1, x: x / 2, y: -6.5 }], [t + 560, { o: 0, x: x / 2, y: -7.5, s: 1.3 }]);
    add('flask', 'Bubbles rise through the liquid and its surface rocks', 'Lucide flask-conical, redrawn',
      'lab, science, experiment, chemistry, research, beta, test tube, potion', 1200, [
        { line: glass, body: join(glass, 'Z'), solid: join(glass, 'Z'), cuts: [{ d: rect(8.5, 15, 15.5, 16.75, .8), move: 'rock', pivot: [12, 16] },
          { extra: true, d: C(10.25, 19.25, 1.1), move: 'b0', pivot: [10.25, 19.25] }, { extra: true, d: C(13.75, 19.5, 1.1), move: 'b1', pivot: [13.75, 19.5] }] },
        ink(L([8.5, 2], [15.5, 2]), { tone: 1 }),
        { tone: 2, style: 'line', move: 'surf', line: still },
        patch((s, b) => b ? box(9.25, 18.6, 14.75, 19.4) : poly([[8.75, 17.75], [15.25, 17.75], [16.5, 20], [7.5, 20]], .5)(s), { tone: 3, style: 'line' }),
        inlay(rect(8.5, 15, 15.5, 16.75, .8), { move: 'rock', pivot: [12, 16] }),
        { extra: true, style: 'line', tone: 2, move: 'b0', pivot: [10.25, 19.25], fill: C(10.25, 19.25, 1) },
        { extra: true, style: 'line', tone: 2, move: 'b1', pivot: [13.75, 19.5], fill: C(13.75, 19.5, 1) }
      ], {
        surf: [[0, {}, 'io'], [240, { m: slosh(15, 14, 17.5, 17) }], [500, { m: slosh(17, 17.5, 14, 15) }], [760, { m: slosh(15.5, 15, 17, 16.5) }], [960, { m: slosh(16.3, 16.5, 15.5, 15.7) }, 'io'], [1100, {}], [1200, {}]],
        rock: [[0, {}, 'io'], [240, { r: 9 }, 'io'], [500, { r: -9 }, 'io'], [760, { r: 5 }, 'io'], [960, { r: -2 }, 'io'], [1100, {}], [1200, {}]],
        b0: bubble(-1.25, 100), b1: bubble(1.25, 380)
      });
  }

  {
    const stone = s => P([[6, 3], [18, 3], [s ? 21.25 : 22, 9], [12, s ? 21 : 22], [s ? 2.75 : 2, 9]], R(s, 1));
    const facets = [
      poly([[5.75, 5], [7.5, 5], [6.5, 8], [3.75, 8]], .3),
      poly([[11, 5], [13, 5], [14, 8], [10, 8]], .3),
      poly([[16.5, 5], [18.25, 5], [20.25, 8], [17.5, 8]], .3)
    ];
    const low = [poly([[4.5, 10], [7, 10], [9.5, 16.5]], .3), poly([[9.75, 10], [14.25, 10], [12, 17.5]], .3), poly([[17, 10], [19.5, 10], [14.5, 16.5]], .3)];
    const glint = k => join(facets[k], low[k]);
    const flash = t => hid(1000, [t, { o: 0 }, 'out'], [t + 90, { o: 1 }], [t + 220, { o: 1 }, 'in'], [t + 330, { o: 0 }]);
    const spark = 'M20 1L20.75 2.75L22.5 3.5L20.75 4.25L20 6L19.25 4.25L17.5 3.5L19.25 2.75Z';
    add('gem', 'A glint runs across the facets from left to right', 'Lucide gem, redrawn',
      'diamond, jewel, crystal, premium, precious, ruby, value, pro', 1000, [
        { line: stone, body: stone, solid: stone, cuts: [
          { d: rect(4, 8.4, 20, 9.9, .2) },
          { d: poly([[8.75, 3.9], [10.4, 3.9], [9, 8.4], [7.4, 8.4]], .2) },
          { d: poly([[13.6, 3.9], [15.25, 3.9], [16.6, 8.4], [15, 8.4]], .2) },
          { d: poly([[7.25, 9.9], [9, 9.9], [12, 17.5], [12, 19]], .2) },
          { d: poly([[15, 9.9], [16.75, 9.9], [12, 19], [12, 17.5]], .2) },
          ...[0, 1, 2].map(k => ({ extra: true, d: glint(k), move: 'g' + k }))
        ] },
        { tone: 2, style: 'line', line: join(L([2, 9], [22, 9]), (s, b) => b ? L([9.5, 3], [8, 9]) + L([14.5, 3], [16, 9]) : s ? L([9.5, 3], [8, 9], [11.25, 18]) + L([14.5, 3], [16, 9], [12.75, 18]) : P([[9.5, 3], [8, 9], [12, 22], [16, 9], [14.5, 3]], .3, false)) },
        patch(poly([[10, 11], [14, 11], [12, 16.5]], .3), { tone: 3, style: 'line' }),
        inlay(rect(4, 8.4, 20, 9.9, .2)),
        ...[0, 1, 2].map(k => ({ extra: true, style: 'line', tone: 2, move: 'g' + k, fill: glint(k) })),
        { extra: true, tone: 1, move: 'spark', pivot: [20, 3.5], fill: spark }
      ], {
        g0: flash(60), g1: flash(230), g2: flash(400),
        spark: hid(1000, [560, { o: 0, s: .2 }, 'out'], [680, { o: 1, s: 1.15, r: 45 }, 'io'], [800, { o: 1, r: 90 }, 'in'], [920, { o: 0, s: .2, r: 90 }])
      });
  }

  {
    const run = 'M5 18C5 11 17 13 17 4';
    const head = open([[13.5, 7.5], [17, 4], [20.5, 7.5]], .75);
    const cross = (x, y) => L([x - 2, y - 2], [x + 2, y + 2]) + L([x + 2, y - 2], [x - 2, y + 2]);
    const dodge = t => [[0, {}], [t, {}, 'out'], [t + 100, { s: .65, r: 90 }, 'io'], [t + 240, { s: 1.15, r: 90 }, 'io'], [t + 320, { r: 90 }], [t + 321, {}], [1100, {}]];
    add('strategy', 'The runner\'s arrow curves up the field between the two crosses', 'own',
      'plan, tactics, playbook, game plan, roadmap, route, coaching, approach', 1100, [
        { line: run, body: 'M5 18C5 11 17 13 17 4V18Z', solid: run, width: 2.5 },
        ink(head, { move: 'head' }),
        ink(cross(6, 6), { move: 'x0', pivot: [6, 6] }, 2),
        ink(cross(17.5, 17.5), { move: 'x1', pivot: [17.5, 17.5] }, 2),
        { move: 'runner', pivot: [5, 20], parts: [{ tone: 2, style: 'line', fill: C(5, 20, 2.25) }, ...two({ tone: 2, solid: C(5, 20, 2.25) }, [C(5, 20, 1)])] }
      ], {
        runner: [[0, {}, 'in'], [180, { x: 1.9, y: -6 }], [290, { x: 6, y: -8.25 }], [390, { x: 10, y: -11.25 }], [500, { x: 12, y: -15, s: .8 }], [580, { o: 0, x: 12, y: -15, s: .3 }], [590, { o: 0, s: 0 }, 'out'], [760, { s: 1.25 }, 'io'], [880, {}], [1100, {}]],
        head: [[0, {}], [460, {}, 'out'], [580, { y: -1 }, 'io'], [720, { y: .5 }, 'io'], [820, {}], [1100, {}]],
        x0: dodge(330), x1: dodge(120)
      });
  }

  {
    const c = [11, 13];
    const outer = C(...c, 8.75), mid = C(...c, 4.75);
    const shaft = L(c, [19.5, 4.5]);
    const flights = L([18, 3.5], [18, 6], [20.5, 6]);
    const at = (rad, deg) => `${n(c[0] + rad * Math.cos(deg * Math.PI / 180))} ${n(c[1] + rad * Math.sin(deg * Math.PI / 180))}`;
    /* a ring open around 45 degrees up and right, 1.9 units each side of the shaft */
    const sector = (out, in_) => {
      const a = rad => Math.asin(1.9 / rad) * 180 / Math.PI;
      return `M${at(out, a(out) - 45)}A${out} ${out} 0 1 1 ${at(out, -45 - a(out))}L${at(in_, -45 - a(in_))}A${in_} ${in_} 0 1 0 ${at(in_, a(in_) - 45)}Z`;
    };
    add('target', 'The arrow flies in and hits the centre, and the rings quiver outward', 'own',
      'goal, aim, bullseye, objective, focus, accuracy, dartboard, mission', 1100, [
        { line: outer, body: outer, move: 'outer', pivot: c, style: 'line' },
        { tone: 3, line: mid, move: 'mid', pivot: c, style: 'line' },
        { style: 'solid', move: 'outer', pivot: c, solid: sector(10, 7.25) },
        { style: 'solid', move: 'mid', pivot: c, solid: sector(5, 2.75) },
        { tone: 2, fill: C(...c, 1.5) },
        { move: 'arrow', pivot: [20, 4], parts: [{ move: 'quiver', pivot: c, parts: [ink(shaft, {}, 1.75), ink(flights, {}, 1.75)] }] }
      ], {
        arrow: [[0, {}, 'io'], [240, { x: 1.6, y: -1.6 }], [330, { x: 1.6, y: -1.6 }, 'in'], [480, { x: -.9, y: .9 }, 'out'], [580, {}], [1100, {}]],
        quiver: [[0, {}], [480, {}, 'io'], [550, { r: 5 }, 'io'], [620, { r: -5 }, 'io'], [690, { r: 4 }, 'io'], [750, { r: -2 }, 'io'], [820, {}], [1100, {}]],
        mid: [[0, {}], [470, {}, 'out'], [570, { s: 1.18 }, 'io'], [690, { s: .94 }, 'io'], [790, {}], [1100, {}]],
        outer: [[0, {}], [560, {}, 'out'], [660, { s: 1.02 }, 'io'], [780, { s: .97 }, 'io'], [880, {}], [1100, {}]]
      });
  }

  {
    /* u runs from the nut out through the jaw, v across it; the handle is short enough to turn 30 degrees either way */
    const N = [14.5, 9.5];
    const q = (u, v) => `${n(N[0] + (u + v) * Math.SQRT1_2)} ${n(N[1] + (v - u) * Math.SQRT1_2)}`;
    const shape = (...p) => 'M' + p.map(([u, v]) => q(u, v)).join('L') + 'Z';
    const spanner = s => s
      ? shape([5.25, -2.75], [2.5, -6], [-2.5, -6], [-5.6, -2.1], [-11, -2.1], [-12.25, -.9], [-12.25, .9], [-11, 2.1], [-5.6, 2.1], [-2.5, 6], [2.5, 6], [5.25, 2.75], [-1.75, 2.75], [-1.75, -2.75])
      : `M${q(5.33, -2.75)}A6 6 0 0 0 ${q(-5.62, -2.1)}L${q(-10.4, -2.1)}A2.1 2.1 0 0 0 ${q(-10.4, 2.1)}L${q(-5.62, 2.1)}A6 6 0 0 0 ${q(5.33, 2.75)}L${q(-1.75, 2.75)}L${q(-1.75, -2.75)}Z`;
    const hex = 'M' + [0, 1, 2, 3, 4, 5].map(k => `${n(N[0] + 2.3 * Math.cos(k * Math.PI / 3))} ${n(N[1] + 2.3 * Math.sin(k * Math.PI / 3))}`).join('L') + 'Z';
    const dot = C(n(N[0] - 10.4 * Math.SQRT1_2), n(N[1] + 10.4 * Math.SQRT1_2), 1);
    const grip = shape([-8, -.75], [-4, -.75], [-4, .75], [-8, .75]);
    add('wrench', 'The jaw grips the nut, turns it a sixth of a turn, lets go and swings back', 'own',
      'spanner, repair, fix, tool, maintenance, settings, mechanic, service', 1400, [
        { move: 'turn', pivot: N, parts: [
          ...two({ line: spanner, body: spanner, solid: spanner, cuts: [{ d: dot }] }, [grip]),
          { tone: 3, style: 'line', fill: dot },
          inlay(dot)
        ] },
        { extra: true, tone: 2, move: 'nut', pivot: N, fill: hex }
      ], {
        turn: [[0, {}, 'io'], [260, { r: -30 }], [380, { r: -30 }, 'io'], [800, { r: 30 }], [920, { r: 30 }, 'io'], [1180, { r: -4 }, 'io'], [1300, {}], [1400, {}]],
        nut: hid(1400, [150, { o: 0, s: 1.25 }, 'out'], [300, { o: 1 }], [380, {}, 'io'], [800, { r: 60 }], [960, { o: 1, r: 60 }], [1120, { o: 0, r: 60 }])
      });
  }

  /* data and AI */
  {
    const tall = (s, y) => s ? 12 + (y - 12) * .82 : y;
    const spikes = s => P([[6, 12], [9, tall(s, 3.5)], [15, tall(s, 20.5)], [18, 12]], R(s, .5), false);
    const under = s => P([[6, 12], [9, tall(s, 3.5)], [12, 12]], R(s, .3)) + P([[12, 12], [15, tall(s, 20.5)], [18, 12]], R(s, .3));
    add('activity', 'A pulse runs along the trace and the beat jumps as it passes', 'Lucide activity, redrawn',
      'heartbeat, pulse, monitor, health, live, vitals, status, performance', 1100, [
        { move: 'beat', parts: [{ line: spikes, body: under }, ink(spikes, { tone: 1, style: 'solid' })] },
        ink(L([2, 12], [6, 12]) + L([18, 12], [22, 12])),
        { extra: true, tone: 2, move: 'dot', fill: C(3.25, 12, 2) }
      ], {
        beat: [[0, {}], [200, {}, 'out'], [340, { sy: 1.1 }, 'io'], [520, { sy: .82 }, 'io'], [680, { sy: 1.08 }, 'io'], [820, {}], [1100, {}]],
        dot: hid(1100, [60, { o: 0 }], [80, { o: 1 }], [200, { x: 2.75 }], [350, { x: 5.75, y: -8.5 }], [600, { x: 11.75, y: 8.5 }], [750, { x: 14.75 }], [900, { o: 1, x: 17.5 }], [960, { o: 0, x: 17.5 }])
      });
  }

  {
    const bar = (x, y) => rect(x, y, x + 3, 21, .75);
    const bars = [[4, 13], [10.5, 4], [17, 9]];
    const grow = t => [[0, {}, 'io'], [200, { sy: .4 }], [t, { sy: .4 }, 'out'], [t + 230, { sy: 1.1 }, 'io'], [t + 330, { sy: .96 }, 'io'], [t + 410, {}], [1100, {}]];
    add('chart', 'The bars grow from the floor one after another', 'own',
      'bar graph, statistics, analytics, report, data, metrics, growth, columns', 1100, [
        ...bars.map(([x, y], i) => ({ tone: i === 1 ? 2 : 1, move: 'b' + i, pivot: [x + 1.5, 21], line: (s, b) => b ? L([x + 1.5, y], [x + 1.5, 21]) : bar(x, y)(s), ...(i === 1 ? {} : { body: bar(x, y) }), solid: bar(x - .25, y) })),
        patch(rect(11, 7, 13, 19.5, .4), { tone: 3, style: 'line', move: 'b1', pivot: [12, 21] }),
        ink(L([2, 21], [22, 21]), { tone: 2 }, 2)
      ], { b0: grow(260), b1: grow(410), b2: grow(560) });
  }

  {
    const top = rect(8.5, 2.5, 15.5, 7.5, 1.25), a = rect(2, 16, 9, 21.5, 1.25), b = rect(15, 16, 22, 21.5, 1.25);
    const wires = join(L([12, 7.5], [12, 11.75]), open([[5.5, 16], [5.5, 11.75], [18.5, 11.75], [18.5, 16]], 1.5));
    const give = t => [[0, {}], [t, {}, 'out'], [t + 90, { s: .84 }, 'io'], [t + 220, { s: 1.08 }, 'io'], [t + 320, {}], [1100, {}]];
    const travel = k => hid(1100, [120, { o: 0 }], [150, { o: 1 }, 'io'], [320, { y: 4.25 }, 'io'], [480, { x: 6.5 * k, y: 4.25 }, 'io'], [620, { o: 1, x: 6.5 * k, y: 8.5 }], [660, { o: 0, x: 6.5 * k, y: 8.5 }]);
    const box_ = (d, more) => ({ line: d, body: d, solid: d, ...more });
    add('flowchart', 'A pulse runs from the top box down the branches and each box gives as it arrives', 'own',
      'diagram, process, workflow, branches, tree, hierarchy, decision, structure', 1100, [
        ink(wires, {}, 1.75),
        ...two({ line: top, body: top, solid: top, move: 'top', pivot: [12, 5] }, [rect(10.5, 4.25, 13.5, 5.75, .5), { move: 'top', pivot: [12, 5] }]),
        box_(a, { move: 'a', pivot: [5.5, 18.75] }),
        box_(b, { move: 'a', pivot: [18.5, 18.75] }),
        { extra: true, tone: 2, move: 'l', fill: C(12, 7.5, 1.9) },
        { extra: true, tone: 2, move: 'r', fill: C(12, 7.5, 1.9) }
      ], { top: give(0), a: give(610), l: travel(-1), r: travel(1) });
  }

  {
    const pts = [[8, 16], [11.75, 10.5], [15.5, 13.5], [20, 6]];
    const at = i => pts.map(([x, y], k) => [x, k === i ? y - 2.5 : y]);
    const line = p => open(p, .5);
    const area = p => poly([...p, [20, 18.5], [8, 18.5]], .5);
    const dot = i => [[0, {}], [80 + i * 200, {}, 'out'], [180 + i * 200, { y: -2.5 }, 'in'], [280 + i * 200, {}], [1100, {}]];
    add('line-chart', 'The line climbs from point to point, each dot hopping as it is reached', 'own',
      'graph, trend, statistics, analytics, growth, data, plot, metrics', 1100, [
        { move: 'area', style: 'line', body: area(pts) },
        ink(line(pts), { tone: 1, move: 'line' }, 2),
        ink(open([[3, 3], [3, 21], [21, 21]], 1.5), {}, 2),
        ...pts.map(([x, y], i) => ({ tone: 1, move: 'p' + i, fill: C(x, y, 1.75) }))
      ], {
        line: hopKeys(line), area: hopKeys(area),
        ...Object.fromEntries(pts.map((_, i) => ['p' + i, dot(i)]))
      });
    function hopKeys(d) {
      return [[0, {}], [80, {}, 'out'], ...pts.map((_, i) => [180 + i * 200, { m: d(at(i)) }, 'io']), [880, {}], [1100, {}]];
    }
  }

  {
    const ins = [[4.5, 7], [4.5, 17]], hidden = [[12, 4.5], [12, 12], [12, 19.5]], out = [19.5, 12];
    const links = (s, b) => [
      ...[[0, 0], [0, 1], [1, 1], [1, 2], ...(b ? [] : [[0, 2], [1, 0]])].map(([i, h]) => L(ins[i], hidden[h])),
      ...hidden.map(h => L(h, out))
    ].join('');
    const pop = t => [[0, {}], [t, {}, 'out'], [t + 120, { s: 1.45 }, 'io'], [t + 260, { s: .9 }, 'io'], [t + 340, {}], [1200, {}]];
    const node = ([x, y], move, tone) => ({ tone, move, pivot: [x, y], fill: C(x, y, 2.25) });
    const signal = (from, to, t) => ({ extra: true, tone: 1, move: `s${from}${to}${t}`, fill: C(...from, 1.25) });
    const paths = [[ins[0], hidden[0], 180], [ins[0], hidden[1], 180], [ins[1], hidden[2], 180], [hidden[0], out, 520], [hidden[1], out, 520], [hidden[2], out, 520]];
    add('neural-net', 'A signal passes through the three layers of nodes and lights each in turn', 'own',
      'ai, machine learning, model, deep learning, neurons, layers, brain, inference', 1200, [
        { style: 'line', body: poly([...ins.slice(0, 1), hidden[0], out, hidden[2], ins[1]], 1) },
        { style: 'solid', tones: DUO, tone: 3, solid: poly([hidden[0], out, hidden[2]], 1) },
        ink(links, { tone: 3 }, 1.25),
        ...ins.map(p => node(p, 'in', 1)),
        ...hidden.map(p => node(p, 'mid', 2)),
        node(out, 'out', 1),
        ...paths.map(([a, b, t]) => signal(a, b, t))
      ], {
        in: pop(20), mid: pop(420), out: pop(780),
        ...Object.fromEntries(paths.map(([a, b, t]) => [`s${a}${b}${t}`, hid(1200, [t - 20, { o: 0 }], [t, { o: 1 }, 'io'], [t + 260, { o: 1, x: b[0] - a[0], y: b[1] - a[1] }], [t + 280, { o: 0, x: b[0] - a[0], y: b[1] - a[1] }])]))
      });
  }

  {
    const at = (deg, r, o = [12, 12]) => `${n(o[0] + r * Math.cos(deg * Math.PI / 180))} ${n(o[1] + r * Math.sin(deg * Math.PI / 180))}`;
    const wedge = (a, b, shift = 0) => {
      const m = (a + b) / 2, o = at(m, shift).split(' ').map(Number);
      return `M${o[0]} ${o[1]}L${at(a, 8.75, o)}A8.75 8.75 0 0 1 ${at(b, 8.75, o)}Z`;
    };
    const slices = [[-90, 30, 1], [30, 180, 2], [180, 270, 3]];
    add('pie-chart', 'The three slices part from the centre one by one and close up', 'own',
      'pie graph, proportion, share, statistics, percentage, breakdown, report, segments', 1100,
      slices.map(([a, b, t], i) => ({ tone: t, move: 's' + i, line: wedge(a, b), ...(t === 1 ? { body: wedge(a, b) } : {}), solid: wedge(a, b, .8) })),
      Object.fromEntries(slices.map(([a, b], i) => {
        const m = (a + b) / 2 * Math.PI / 180, v = { x: n(1.5 * Math.cos(m)), y: n(1.5 * Math.sin(m)) };
        return ['s' + i, [[0, {}], [i * 130 + 20, {}, 'out'], [i * 130 + 220, v], [700, v, 'in'], [850, { x: -v.x / 5, y: -v.y / 5 }, 'out'], [960, {}], [1100, {}]]];
      })));
  }

  {
    const head = rect(4.5, 6, 15.5, 17.5, 3);
    const eyes = [8, 12], mouth = L([8, 14.5], [12, 14.5]);
    const arm = open([[15.5, 13.5], [20, 13.5], [20, 10]], 1.5);
    const plug = join(rect(18.25, 7.5, 21.75, 10.5, 1), rect(18.5, 5, 19.5, 8, .4), rect(20.5, 5, 21.5, 8, .4));
    const plugBody = rect(18.25, 7.5, 21.75, 10.5, 1);
    const pins = [rect(18.5, 5, 19.5, 7.5, .4), rect(20.5, 5, 21.5, 7.5, .4)];
    const blink = [[0, {}, 'io'], [90, { sy: .15 }, 'io'], [180, {}], [260, {}, 'io'], [350, { sy: .15 }, 'io'], [440, {}], [1200, {}]];
    add('robot', 'The eyes blink, then one arm waves its plug', 'own',
      'bot, ai, assistant, machine, android, automation, agent, chatbot', 1200, [
        { line: head, body: head, solid: head, cuts: [...eyes.map((x, i) => ({ d: C(x, 11, 1.5), move: 'e' + i, pivot: [x, 11] })), { d: rect(7.5, 13.75, 12.5, 15.25, .7) }] },
        ink(L([10, 6], [10, 3]), {}, 1.75),
        { tone: 2, fill: C(10, 3, 1.5) },
        ...eyes.map((x, i) => ({ tone: 2, style: 'line', move: 'e' + i, pivot: [x, 11], fill: C(x, 11, 1.4) })),
        ...eyes.map((x, i) => inlay(C(x, 11, 1.5), { move: 'e' + i, pivot: [x, 11] })),
        { tone: 3, style: 'line', line: mouth },
        ink(open([[4.5, 13.5], [2.25, 13.5], [2.25, 17]], 1), {}, 1.75),
        { move: 'wave', pivot: [15.5, 13.5], parts: [ink(arm, {}, 1.75), ...[plugBody, ...pins].map(d => ({ tone: 2, fill: d }))] }
      ], {
        e0: blink, e1: blink,
        wave: [[0, {}], [460, {}, 'io'], [580, { r: -13 }, 'io'], [710, { r: 12 }, 'io'], [840, { r: -11 }, 'io'], [960, { r: 8 }, 'io'], [1080, {}], [1200, {}]]
      });
  }

  /* four points: each reach is its own, so that they can shoot out one by one */
  const star = (x, y, [t, r, b, l], w) => s => {
    const k = n(w * (s ? 1.9 : 1));
    const pt = (dx, dy) => `${n(x + dx)} ${n(y + dy)}`;
    return s
      ? `M${pt(0, -t)}L${pt(k, -k)}L${pt(r, 0)}L${pt(k, k)}L${pt(0, b)}L${pt(-k, k)}L${pt(-l, 0)}L${pt(-k, -k)}Z`
      : `M${pt(0, -t)}Q${pt(k, -k)} ${pt(r, 0)}Q${pt(k, k)} ${pt(0, b)}Q${pt(-k, k)} ${pt(-l, 0)}Q${pt(-k, -k)} ${pt(0, -t)}Z`;
  };
  const even = (x, y, R_, w) => star(x, y, [R_, R_, R_, R_], w);

  {
    const big = even(10, 13, 7, 1.5);
    const small = [[19, 5, 3], [19, 19.5, 2.75]];
    const twinkle = t => [[0, {}], [t, {}, 'io'], [t + 130, { s: .7, r: 45 }, 'out'], [t + 280, { s: 1.35, r: 90 }, 'io'], [t + 420, { r: 90 }], [t + 421, {}], [1100, {}]];
    add('sparkles', 'The big star turns and swells while the small ones twinkle after it in turn', 'Lucide sparkles, redrawn',
      'ai, magic, shine, new, generate, enhance, clean, stars', 1100, [
        { move: 'big', pivot: [10, 13], parts: two({ line: big, body: big, solid: big }, [even(10, 13, 3, .6)]) },
        ...small.map(([x, y, r], i) => ({ tone: 2, move: 't' + i, pivot: [x, y], fill: even(x, y, r, r * .24) }))
      ], {
        big: [[0, {}, 'io'], [200, { r: -14, s: .9 }, 'io'], [460, { r: 22, s: 1.08 }, 'io'], [640, { r: -6, s: .98 }, 'io'], [800, {}], [1100, {}]],
        t0: twinkle(330), t1: twinkle(600)
      });
  }

  {
    const all = star(12, 12, [8.5, 8.5, 8.5, 8.5], 1.75);
    /* sharp mitres reach further than round joins, so the sharp arms stretch less */
    const pull = (v, h) => s => {
      const k = x => s && x > 8.5 ? 8.5 + (x - 8.5) * .3 : x;
      return star(12, 12, [k(v), k(h), k(v), k(h)], v > 8.5 && h > 8.5 || s ? 1.75 : 1.45)(s);
    };
    add('sparkle', 'The four points stretch long and thin one way, then the other', 'Lucide sparkle, redrawn',
      'star, shine, magic, ai, twinkle, glint, new, highlight', 1100, [
        ...two({ move: 'burst', line: all, body: all, solid: all }, [even(12, 12, 3.25, .7), { move: 'core', pivot: [12, 12] }])
      ], {
        burst: [[0, {}, 'io'], [240, { m: pull(10.25, 5.5) }, 'io'], [500, { m: pull(5.5, 10.25) }, 'io'], [700, { m: pull(9.4, 7.8) }, 'io'], [860, { m: pull(8.2, 8.8) }, 'io'], [1000, {}], [1100, {}]],
        core: [[0, {}, 'io'], [240, { s: .7 }, 'io'], [500, { s: .7 }, 'io'], [700, { s: 1.25 }, 'io'], [900, {}], [1100, {}]]
      });
  }
}
