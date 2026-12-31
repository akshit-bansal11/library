/* Times are ms of a 500 ms act. A key is [ms, state, ease to the next key]; unnamed values are at rest. */
{
  const house = s => P([[3, 10], [12, 2.5], [21, 10], [21, 21.5], [3, 21.5]], s ? 0 : 2);
  icon({
    name: 'home', does: 'The door swings open and shuts', src: 'own',
    keys: 'house, start, dashboard, main page, landing, address, residence, property',
    parts: [
      { line: house, body: house,
        solid: s => P([[2.5, 9.5, 2], [12, 2, 2], [21.5, 9.5, 2], [21.5, 22, 2], [15, 22, .5], [15, 14, 1.5], [9, 14, 1.5], [9, 22, .5], [2.5, 22, 2]], s ? 0 : 1) },
      { tone: 2, line: (s, b) => P([[b ? 9 : 9.5, 21.5], [b ? 9 : 9.5, 14], [b ? 15 : 14.5, 14], [b ? 15 : 14.5, 21.5]], s ? 0 : 1.5, false) },
      { tone: 2, tones: ['duotone', 'tritone'], move: 'swing', pivot: [9.25, 14], solid: s => P([[9, 22], [9, 14], [15, 14], [15, 22]], s ? 0 : 1.5) },
      { tone: 2, solidTone: 3,
        line: (s, b) => b ? L([17.5, 3.5], [17.5, 6.5]) : P([[15.5, 5.5], [15.5, 3.5], [18, 3.5], [18, 7.5]], s ? 0 : .5, false),
        solid: s => P([[16, 2.5], [19, 2.5], [19, 7.53], [16, 5.16]], s ? 0 : .5) },
      /* line styles: the frame stays and only the outline of the leaf swings; solid: the leaf itself */
      { extra: true, tone: 2, style: 'line', move: 'door', pivot: [9.5, 14],
        line: (s, b) => box(b ? 9 : 9.5, 14, b ? 15 : 14.5, 21.5, s ? 0 : 1.5) },
      { extra: true, tone: 2, solidTone: 1, style: 'solid', move: 'door', pivot: [9.25, 14], fill: s => box(9.25, 14, 14.75, 21.75, s ? 0 : 1) }
    ],
    moves: {
      door: [[0, { o: 0 }], [30, { o: 1 }], [70, { o: 1 }, 'out'], [220, { sx: .55, k: 10 }, 'linear'], [310, { sx: .55, k: 10 }, 'in'], [420, {}, 'out'], [450, { o: 1 }], [500, { o: 0 }]],
      swing: [[0, {}], [70, {}, 'out'], [220, { sx: .55, k: 10 }, 'linear'], [310, { sx: .55, k: 10 }, 'in'], [420, {}], [500, {}]]
    }
  });
}

/* 8 teeth: one tooth worked out, turned 8 times, snapped to the 0.5 grid. */
{
  const gear = (outer, root, r) => {
    const pts = [];
    const snap = v => Math.sign(v) * Math.round(Math.abs(v) * 2 + 1e-6) / 2;
    for (let i = 0; i < 8; i++) for (const [a, R] of [[-15, root], [-10, outer], [10, outer], [15, root]]) {
      const t = (i * 45 + a - 90) * Math.PI / 180;
      pts.push([12 + snap(R * Math.cos(t)), 12 + snap(R * Math.sin(t))]);
    }
    return P(pts, r);
  };
  icon({
    name: 'settings', does: 'The gear turns by one tooth and stops', src: 'own',
    keys: 'gear, cog, preferences, options, configuration, setup, controls, tools',
    parts: [
      { move: 'turn', parts: [
        { line: (s, b) => gear(10, b ? 8 : 7.5, s ? 0 : .8), body: s => gear(10, 7.5, s ? 0 : .8),
          solid: s => gear(10, 8, s ? 0 : .8) + C(12, 12, 4.5) },
        { tone: 2, line: (s, b) => C(12, 12, b ? 2.5 : 3.5) },
        { tone: 2, tones: ['duotone', 'tritone'], solid: C(12, 12, 2.5) }
      ] }
    ],
    /* one tooth is 45 degrees, so the jump back at the very end does not show */
    moves: { turn: [[0, {}, 'io'], [90, { r: -9 }, 'io'], [370, { r: 48 }, 'io'], [498, { r: 45 }], [500, {}]] }
  });
}

{
  const dome = s => s ? 'M3.5 18L5.5 15V10.5a6.5 6.5 0 0 1 13 0V15L20.5 18Z'
    : 'M4.5 18Q3 18 4 16.75Q5.5 15 5.5 13V10.5a6.5 6.5 0 0 1 13 0V13Q18.5 15 20 16.75Q21 18 19.5 18Z';
  icon({
    name: 'bell', does: 'The bell swings from its top and the clapper follows late', src: 'Lucide bell, redrawn',
    keys: 'notification, alert, reminder, alarm, updates, inbox, subscribe, ring',
    parts: [
      { move: 'swing', pivot: [12, 3], parts: [
        { line: s => dome(s) + L([12, 2.5], [12, 4]), body: dome, solid: dome },
        { solid: dome, width: 1.5 },
        { solid: L([12, 2.5], [12, 5]), width: 2.5 }
      ] },
      { tone: 2, move: 'clapper', pivot: [12, 3],
        line: s => s ? 'M9.5 20h5a2.5 1.5 0 0 1-5 0Z' : 'M9.5 20.5a2.5 1.5 0 0 0 5 0',
        solid: s => s ? 'M8.5 19.5h7a3.5 2.5 0 0 1-7 0Z' : 'M9 19.75h6a3 2.25 0 0 1-6 0Z' },
      { extra: true, tone: 2, move: 'ringL', line: 'M3.75 3.5Q2 5.5 2 8.5', solid: 'M3.75 3.5Q2 5.5 2 8.5', width: 1.75 },
      { extra: true, tone: 2, move: 'ringR', line: 'M20.25 3.5Q22 5.5 22 8.5', solid: 'M20.25 3.5Q22 5.5 22 8.5', width: 1.75 }
    ],
    moves: {
      swing: [[0, {}, 'out'], [90, { r: 6, x: .95 }, 'io'], [200, { r: -5, x: -.7 }, 'io'], [310, { r: 4, x: .4 }, 'io'], [410, { r: -2 }, 'io'], [500, {}]],
      clapper: [[0, {}], [50, {}, 'out'], [150, { r: 17, x: .9 }, 'io'], [265, { r: -15, x: -.7 }, 'io'], [375, { r: 8, x: .4 }, 'io'], [450, { r: -3 }, 'io'], [500, {}]],
      ringL: [[0, { o: 0 }], [180, { o: 0, x: 1 }, 'out'], [230, { o: 1 }], [320, { o: 1 }], [430, { o: 0 }], [500, { o: 0 }]],
      ringR: [[0, { o: 0 }], [70, { o: 0, x: -1 }, 'out'], [120, { o: 1 }], [230, { o: 1 }], [340, { o: 0 }], [500, { o: 0 }]]
    }
  });
}

{
  const lens = C(10.5, 10.5, 8.5) + C(10.5, 10.5, 5.5), handle = L([16.5, 16.5], [21.25, 21.25]);
  const glint = 'M7 9.5Q7.5 7.5 9.5 7';
  icon({
    name: 'search', does: 'The lens glides along a small arc, looking, and returns', src: 'own',
    keys: 'find, magnifier, lookup, explore, query, zoom, filter, discover',
    parts: [
      { move: 'look', parts: [
        { line: C(10, 10, 7.5), body: C(10, 10, 7.5) },
        { tone: 2, line: L([15.5, 15.5], [21.5, 21.5]) },
        { tones: ['normal', 'tritone'], solid: lens },
        { tones: ['duotone'], solid: C(10.5, 10.5, 8.5) },
        { tone: 2, tones: ['duotone'], solid: lens },
        { tone: 2, solid: handle, width: 3.5 },
        { tone: 3, tones: ['tritone'], solid: C(10.5, 10.5, 5.5) },
        { extra: true, tone: 2, move: 'glint', line: glint, solid: glint, width: 1.5 }
      ] }
    ],
    moves: {
      look: [[0, {}, 'io'], [100, { x: -.7, y: .6 }, 'io'], [230, { x: .4, y: -.7 }, 'io'], [360, { x: .7, y: .3 }, 'io'], [450, { x: -.3 }, 'io'], [500, {}]],
      glint: [[0, { o: 0 }], [70, { o: 0 }, 'out'], [130, { o: 1 }, 'io'], [330, { o: 1, x: 3.5 }], [400, { o: 0, x: 3.5 }], [500, { o: 0 }]]
    }
  });
}

{
  const body = s => box(4, 10.5, 20, 21.5, s ? 0 : 2.5);
  const key = s => s ? 'M11 16.44a1.75 1.75 0 1 1 2 0V18.5h-2Z' : 'M11 16.44a1.75 1.75 0 1 1 2 0V18a1 1 0 0 1-2 0Z';
  icon({
    name: 'lock', does: 'The shackle lifts, then snaps shut', src: 'Lucide lock, redrawn',
    keys: 'security, password, private, secure, protected, login, locked, encryption',
    parts: [
      { tone: 2, move: 'shackle', pivot: [16, 10.5], line: 'M8 10.5V6.5a4 4 0 0 1 8 0v4', solid: 'M8 10V7.5a4 4 0 0 1 8 0V10', width: 2.5 },
      { move: 'jolt', parts: [
        { line: body, body, solid: s => box(3.5, 10, 20.5, 21.5, s ? 0 : 3), cuts: [{ d: key }] },
        { tone: 2, line: (s, b) => b ? L([12, 14], [12, 18]) : C(12, 15, 1.5) + L([12, 16.5], [12, 18.5]) },
        { tone: 3, tones: ['duotone', 'tritone'], solid: key }
      ] },
      { extra: true, tone: 2, move: 'snap', line: L([3.5, 8.5], [2.25, 7.25]) + L([20.5, 8.5], [21.75, 7.25]), solid: L([3.5, 8], [2.25, 6.75]) + L([20.5, 8], [21.75, 6.75]), width: 1.75 }
    ],
    moves: {
      shackle: [[0, {}, 'out'], [150, { y: -.8, r: 16, sy: .8 }, 'io'], [270, { y: -.7, r: 14, sy: .82 }, 'in'], [330, { y: .8 }, 'io'], [420, {}], [500, {}]],
      jolt: [[0, {}], [320, {}, 'out'], [360, { y: .5 }, 'io'], [430, { y: -.3 }, 'io'], [500, {}]],
      snap: [[0, { o: 0 }], [325, { o: 0, y: 1 }, 'out'], [345, { o: 1 }], [420, { o: 1 }], [490, { o: 0, y: -.5 }], [500, { o: 0 }]]
    }
  });
}

{
  const capsule = box(8.5, 2.5, 15.5, 14.5, 3.5);
  const slot1 = s => box(10, 5.5, 14, 7, s ? 0 : .75), slot2 = s => box(10, 9, 14, 10.5, s ? 0 : .75);
  const level = s => box(10.5, 4.5, 13.5, 12.5, s ? 0 : 1.5);
  const stand = 'M5 11a7 7 0 0 0 14 0';
  const waves = [L([4.5, 4.5], [4.5, 7.5]) + L([19.5, 4.5], [19.5, 7.5]), L([2, 3], [2, 9]) + L([22, 3], [22, 9])];
  icon({
    name: 'microphone', does: 'The sound level in the capsule rises and falls as someone speaks', src: 'Lucide mic, redrawn',
    keys: 'mic, voice, record, audio, speech, dictation, podcast, talk',
    parts: [
      { line: capsule, body: capsule },
      { extra: true, tone: 2, style: 'line', move: 'level', pivot: [12, 12.5], fill: level },
      { tone: 2, line: stand + L([12, 18], [12, 21.5]) + L([8, 21.5], [16, 21.5]) },
      { solid: box(8, 2, 16, 15, 4), cuts: [{ d: slot1, move: 'slots' }, { d: slot2, move: 'slots' }, { extra: true, d: level, move: 'level', pivot: [12, 12.5] }] },
      { extra: true, tone: 3, style: 'solid', tones: ['duotone', 'tritone'], move: 'level', pivot: [12, 12.5], fill: level },
      { tone: 2, solid: stand + L([12, 18], [12, 20.5]), width: 2.5 },
      { tone: 2, solid: L([7.5, 20.5], [16.5, 20.5]), width: 2.5 },
      { tone: 3, tones: ['duotone', 'tritone'], solid: slot1, move: 'slots' },
      { tone: 3, tones: ['duotone', 'tritone'], solid: slot2, move: 'slots' },
      { extra: true, tone: 2, move: 'near', line: waves[0], solid: waves[0], width: 1.75 },
      { extra: true, tone: 2, move: 'far', line: waves[1], solid: waves[1], width: 1.75 }
    ],
    moves: {
      level: [[0, { o: 0 }, 'out'], [30, { sy: .25 }, 'out'], [100, {}, 'io'], [180, { sy: .35 }, 'io'], [260, { sy: .85 }, 'io'], [340, { sy: .2 }, 'io'], [400, { sy: .55 }, 'io'], [460, { sy: .15 }], [500, { o: 0 }]],
      slots: [[0, {}], [40, { o: 0 }], [450, { o: 0 }], [500, {}]],
      near: [[0, { o: 0 }], [60, { o: 0 }], [100, { o: 1 }], [160, { o: .2 }], [250, { o: 1 }], [380, { o: 1 }], [450, { o: 0 }], [500, { o: 0 }]],
      far: [[0, { o: 0 }], [90, { o: 0 }], [130, { o: 1 }], [180, { o: 0 }], [260, { o: 1 }], [320, { o: 0 }], [500, { o: 0 }]]
    }
  });
}

{
  const board = s => box(2, 4, 22, 20, s ? 0 : 3);
  /* two staggered rows of four over a short space bar; in bold the keys stay 1.5 apart */
  const keys = [8.625, 12.375].flatMap((y, row) => [0, 1, 2, 3].map(i => [5.625 + 1.5 * row + 3.75 * i, y]));
  const key = (x, y, h) => s => box(x - h, y - h, x + h, y + h, s ? 0 : .7);
  const space = s => box(9, 15, 15, 17.25, s ? 0 : 1);
  const at = [12, 16];
  const press = t => t === 0 ? [[0, {}, 'out'], [40, { y: 1.2 }, 'io'], [100, {}], [500, {}]]
    : [[0, {}], [t, {}, 'out'], [t + 40, { y: 1.2 }, 'io'], [t + 100, {}], [500, {}]];
  icon({
    name: 'keyboard', does: 'The keys go down one after another, then the space bar', src: 'own',
    keys: 'keys, typing, type, input, shortcuts, text entry, hotkeys, hardware',
    parts: [
      { move: 'board', parts: [
        { line: board, body: board, solid: board, cuts: [...keys.map(([x, y], i) => ({ d: key(x, y, 1.125), move: 'k' + i })), { d: space, move: 'bar', pivot: at }] },
        ...keys.map(([x, y], i) => ({ tone: 2, style: 'line', move: 'k' + i, fill: (s, b) => key(x, y, b ? 1.1 : .85)(s) })),
        ...keys.map(([x, y], i) => ({ tone: 2, tones: ['duotone', 'tritone'], move: 'k' + i, solid: key(x, y, 1.125) })),
        { tone: 2, move: 'bar', pivot: at, line: L([9.75, 16.125], [14.25, 16.125]) },
        { tone: 3, tones: ['duotone', 'tritone'], move: 'bar', pivot: at, solid: space }
      ] }
    ],
    moves: {
      ...Object.fromEntries(keys.map((k, i) => ['k' + i, press(i * 30)])),
      bar: [[0, {}], [300, {}, 'out'], [360, { y: 1.5, sx: 1.15 }, 'io'], [440, { y: -.3 }, 'io'], [500, {}]],
      board: [[0, {}], [310, {}, 'out'], [370, { y: 1.2 }, 'io'], [440, { y: -.4 }, 'io'], [480, {}], [500, {}]]
    }
  });
}

{
  const pad = s => s ? 'M4 6H20L21.75 19.5H18L15.6 15.8H8.4L6 19.5H2.25Z'
    : 'M7.5 6H16.5C19 6 20.4 7.6 20.9 10.2L21.9 15.8C22.3 18 21.2 19.5 19.6 19.5C18.4 19.5 17.6 18.8 16.8 17.6L15.6 15.8H8.4L7.2 17.6C6.4 18.8 5.6 19.5 4.4 19.5C2.8 19.5 1.7 18 2.1 15.8L3.1 10.2C3.6 7.6 5 6 7.5 6Z';
  const cross = s => P([[7, 8], [9, 8], [9, 9.75], [10.75, 9.75], [10.75, 11.75], [9, 11.75], [9, 13.5], [7, 13.5], [7, 11.75], [5.25, 11.75], [5.25, 9.75], [7, 9.75]], s ? 0 : .5);
  const dot = (x, y, r) => s => s ? box(x - r, y - r, x + r, y + r) : C(x, y, r);
  const buttons = [['b1', 14.75, 12.25], ['b2', 17.5, 9.5]];
  icon({
    name: 'gamepad', does: 'The d-pad and then the two buttons are pressed', src: 'Lucide gamepad-2, redrawn',
    keys: 'controller, game, joystick, play, gaming, console, d-pad, buttons',
    parts: [
      { parts: [
        { line: pad, body: pad, solid: pad, cuts: [{ d: cross, move: 'cross', pivot: [8, 10.75] }, ...buttons.map(([m, x, y]) => ({ d: dot(x, y, 1.35), move: m, pivot: [x, y] }))] },
        { tone: 2, move: 'cross', pivot: [8, 10.75], line: L([8, 8.5], [8, 13]) + L([5.75, 10.75], [10.25, 10.75]) },
        { tone: 2, tones: ['duotone', 'tritone'], move: 'cross', pivot: [8, 10.75], solid: cross },
        ...buttons.map(([m, x, y]) => ({ tone: 2, move: m, pivot: [x, y], line: dot(x, y, .6) })),
        ...buttons.map(([m, x, y]) => ({ tone: 3, tones: ['duotone', 'tritone'], move: m, pivot: [x, y], solid: dot(x, y, 1.35) }))
      ] }
    ],
    moves: {
      cross: [[0, {}], [60, {}, 'out'], [120, { s: .6 }, 'io'], [200, {}], [500, {}]],
      b1: [[0, {}], [180, {}, 'in'], [230, { s: .3 }, 'out'], [290, { s: 1.4 }, 'io'], [350, {}], [500, {}]],
      b2: [[0, {}], [270, {}, 'in'], [320, { s: .3 }, 'out'], [380, { s: 1.4 }, 'io'], [440, {}], [500, {}]]
    }
  });
}

{
  const body = s => P([[2.5, 7], [7, 7], [8.5, 4], [15.5, 4], [17, 7], [21.5, 7], [21.5, 20], [2.5, 20]], s ? 0 : 1.5);
  const lens = C(12, 13, 4);
  const rays = [['f1', L([17.75, 3.75], [17.75, 2.25]), 0, -.5], ['f2', L([20, 4.5], [21.25, 3.25]), .5, -.5], ['f3', L([20.5, 5.75], [21.75, 5.75]), .5, 0]];
  icon({
    name: 'camera', does: 'The shutter closes to a point and opens while the flash goes off', src: 'Lucide camera, redrawn',
    keys: 'photo, picture, capture, screenshot, snapshot, shutter, photography, lens',
    parts: [
      { move: 'dip', parts: [
        { line: body, body, solid: body, cuts: [{ d: lens, move: 'lens', pivot: [12, 13] }] },
        { tone: 2, move: 'lens', pivot: [12, 13], line: C(12, 13, 3.5) },
        { tone: 2, tones: ['duotone', 'tritone'], move: 'lens', pivot: [12, 13], solid: C(12, 13, 2.25) }
      ] },
      ...rays.map(([m, d]) => ({ extra: true, tone: 2, solidTone: 1, move: m, line: d, solid: d, width: 1.75 }))
    ],
    moves: {
      lens: [[0, {}, 'in'], [150, { s: .2 }, 'out'], [270, { s: 1.2 }, 'io'], [350, {}], [500, {}]],
      dip: [[0, {}], [135, {}, 'out'], [180, { y: 1.2 }, 'io'], [280, {}], [500, {}]],
      ...Object.fromEntries(rays.map(([m, , x, y]) => [m,
        [[0, { o: 0 }], [130, { o: 0, x: -x, y: -y }, 'out'], [165, { o: 1, x: -x / 2, y: -y / 2 }, 'out'], [320, { o: 1, x: x / 2, y: y / 2 }], [420, { o: 0, x, y }], [500, { o: 0 }]]]))
    }
  });
}

{
  /* tip, wing and tail; sharp stops short, so its points stay inside */
  const ends = s => s ? [[21, 3], [4, 9.5], [14.5, 20]] : [[21.5, 2.5], [2.5, 9.5], [14.5, 21.5]];
  const dart = s => { const [t, w, b] = ends(s); return P([t, w, [11, 13], b], s ? 0 : 1); };
  const wind = [L([3.5, 15.5], [7.5, 11.5]), L([8.5, 20.5], [11.5, 17.5])];
  icon({
    name: 'send', does: 'The plane is thrown out at top right and comes back in from bottom left', src: 'own',
    keys: 'paper plane, submit, message, share, deliver, transfer, dispatch, email',
    parts: [
      { move: 'fly', parts: [
        { line: dart, body: dart, solid: s => P([ends(s)[0], ends(s)[1], [10.25, 12.75]], s ? 0 : .75) },
        { tone: 2, line: s => L(ends(s)[0], [11, 13]), solid: s => P([ends(s)[0], [11.25, 13.75], ends(s)[2]], s ? 0 : .75) }
      ] },
      ...wind.map((d, i) => ({ extra: true, tone: 2, solidTone: 1, move: 'w' + i, line: d, solid: d, width: 1.75 }))
    ],
    moves: {
      fly: [[0, {}, 'out'], [80, { x: -.5, y: .5 }, 'in'], [235, { x: 22, y: -22, s: .8 }], [236, { x: 22, y: -22, o: 0 }], [252, { x: -20, y: 20, o: 0 }], [262, { x: -18, y: 18 }, 'out'], [420, { x: .5, y: -.5 }, 'io'], [500, {}]],
      w0: [[0, { o: 0 }], [88, { o: 0, x: 2, y: -2 }, 'out'], [140, { o: 1 }], [250, { o: 1, x: -1, y: 1 }], [360, { o: 0, x: -2, y: 2 }], [500, { o: 0 }]],
      w1: [[0, { o: 0 }], [112, { o: 0, x: 2, y: -2 }, 'out'], [165, { o: 1 }], [270, { o: 1, x: -1, y: 1 }], [380, { o: 0, x: -2, y: 2 }], [500, { o: 0 }]]
    }
  });
}
