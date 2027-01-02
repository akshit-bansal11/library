/* Tools and building. */
{
  const { n, add, join, B, Q, shape, draw, fill, S, dot, pip } = X5;
  const R = (x, y, X, Y, r = 1, holes = [], tone = 1) => shape(B(x, y, X, Y, r), holes, tone);
  const poly = (pts, r = .75, holes = [], tone = 1) => shape(Q(pts, r), holes, tone);
  const ring = (x, y, r, tone = 2) => ({ line: C(x, y, r), body: C(x, y, r), solid: C(x, y, r + .75), tone });
  /* Hand tools lie on the slant: u runs along the handle from the head, v across it. */
  const tilt = (pts, deg = 45) => {
    const a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
    return pts.map(([u, v]) => [n(12 + u * c - v * s), n(12 + u * s + v * c)]);
  };
  const T = (pts, r = .5, holes = [], tone = 1, deg = 45) => poly(tilt(pts, deg), r, holes, tone);
  const handle = (from, to, w = 1.4, deg = 45, tone = 1) => T([[from, -w], [to, -w], [to, w], [from, w]], 1, [], tone, deg);
  const line = (pts, deg = 45) => {
    const [a, b] = tilt(pts, deg);
    return `M${a[0]} ${a[1]}L${b[0]} ${b[1]}`;
  };

  add('hammer', 'hammer, tool, build, nail, repair, carpentry, construction',
    T([[-8, -5.25], [-4.25, -5.25], [-4.25, 5], [-8, 5], [-8, 2], [-7.5, -3]], .5, [], 2), handle(-4.25, 11.5, 1.5));
  add('screwdriver', 'screwdriver, screw, tool, repair, fix, mechanic, diy',
    T([[2, -2.75], [11, -2.75], [11, 2.75], [2, 2.75]], 2), S(line([[2, 0], [-9, 0]]), 2, 2),
    S(line([[-9, 0], [-11.5, 0]]), 2, 1.4), draw(line([[4.5, 0], [10, 0]]), 1));
  add('pliers', 'pliers, grip, tool, pinch, wire, repair, cutter',
    poly([[9.5, 2.5], [11.25, 2.5], [11.25, 10], [8.25, 10], [8.25, 7]], .5), poly([[14.5, 2.5], [12.75, 2.5], [12.75, 10], [15.75, 10], [15.75, 7]], .5),
    ring(12, 12, 2.25), S('M10.5 14C9.5 16 7.5 18 6.5 21.25M13.5 14C14.5 16 16.5 18 17.5 21.25', 1, 2.5));
  add('saw', 'saw, handsaw, cut, wood, tool, carpentry, timber',
    poly([[2.25, 7], [15, 7], [15, 15.5], [13, 13.75], [11.25, 15.25], [9.5, 13.25], [7.75, 14.5], [6, 12.5], [4.25, 13.5], [2.25, 11]], .25),
    R(15, 5.5, 21.75, 18.5, 3, [B(17.5, 9, 19.5, 15, 1)], 2), draw(B(17.5, 9, 19.25, 15, 1)));
  add('hand-drill', 'drill, power drill, cordless drill, tool, bore, construction, diy',
    R(4.5, 4, 16, 11.5, 2.5, [box(6.25, 6.25, 7.5, 9.25), box(9, 6.25, 10.25, 9.25)]), draw('M7 6.5V9M10 6.5V9'),
    R(16, 5.75, 19, 9.75, .5, [], 2), S('M19 7.75H22', 2, 1.4),
    poly([[7, 11.5], [12, 11.5], [10.5, 18], [6, 18]], .75), R(4.25, 18, 11.75, 21.75, 1, [], 2), S('M12.25 14H13', 2, 1.75));
  {
    const turn = d => ZOOKIT.rot(d, 45);
    add('axe', 'axe, hatchet, chop, wood, lumberjack, tool, fire axe',
      shape(turn('M12.5 5L11 5Q9 5 6.500 1.500Q1 9 6.500 16.500Q9 12 11 12L12.5 12Z'), [], 2),
      shape(turn('M12.5 2L15.5 2L15.5 23L12.5 23Z')),
      shape(turn('M15.5 6L17.5 6L17.5 11L15.5 11Z'), [], 2));
  }
  add('pickaxe', 'pickaxe, pick, mining, dig, tool, miner, quarry',
    shape(sharp => {
      const [a, b, c, d, e] = tilt([[-3.5, -10], [-9.5, 0], [-3.5, 10], [-6, 2], [-6, -2]]);
      return `M${a}Q${b} ${c}L${d}H${b[0]}L${e}Z`.replace(/,/g, ' ');
    }, [], 2), handle(-6, 12, 1.4));
  add('shovel', 'shovel, spade, dig, garden, soil, tool, construction',
    shape(() => {
      const [a, b, c, d, e] = tilt([[3, -4.5], [8.5, -4.5], [12.5, 0], [8.5, 4.5], [3, 4.5]]);
      return P([a, b, c, d, e], 1.5);
    }, [], 2), S(line([[3, 0], [-9, 0]]), 1, 2.25), S(line([[-9.5, -3], [-9.5, 3]]), 2, 2.25));
  add('rake', 'rake, garden, leaves, lawn, tool, gardening, yard',
    S('M12 2V13', 1, 2.5), R(3, 13, 21, 16, .75, [], 2), S('M4.25 16V21.25M8.1 16V21.25M12 16V21.25M15.9 16V21.25M19.75 16V21.25', 2, 1.6));
  add('hoe', 'hoe, garden, farming, weed, till, tool, agriculture',
    S('M19.5 3L7.5 15', 1, 2.5), poly([[5, 11.25], [11.5, 17.75], [6, 21.75], [2.25, 18]], .75, [], 2),
    draw('M5.25 16L8 18.75'));
  add('trowel', 'trowel, mason, cement, plaster, builder, garden, tool',
    T([[-11, 0], [-4, -5.75], [1, -4], [1, 4], [-4, 5.75]], .75), S(line([[1, 0], [5, 0]]), 2, 1.75),
    T([[5, -2], [11, -2], [11, 2], [5, 2]], 1.5, [], 2));
  add('paint-roller', 'paint roller, paint, roller, decorate, wall, renovation, painter',
    R(3.25, 3, 18.25, 9, 2), S('M18.25 6H21V12H12V15', 2, 1.6), R(10, 14.5, 14, 21.75, 1.25, [], 2));
  add('paint-bucket', 'paint bucket, paint can, paint, tin, decorate, colour, renovation',
    poly([[4, 8.5], [20, 8.5], [19, 21.25], [5, 21.25]], 1, ['M5 10H19V13.5C17.75 13.5 17.75 16.5 16.25 16.5S14.75 12.75 13 12.75H5.25Z']),
    draw('M4.25 11.5H13C14.75 11.5 14.75 16 16.25 16S17.75 12.5 19.75 12.5'), R(3, 6.5, 21, 9, .75, [], 2), S('M6.5 6.5C6.5 1.5 17.5 1.5 17.5 6.5', 2, 1.6));
  add('tape-measure', 'tape measure, measuring tape, measure, length, ruler, builder, size',
    R(2.5, 4, 17.5, 19, 5, [C(10, 11.5, 3.5)]), ring(10, 11.5, 1.75), R(10, 16, 21.75, 19, .25, [box(14, 16, 14.9, 17.75), box(17, 16, 17.9, 17.75)], 2),
    draw('M14.5 16V17.5M17.5 16V17.5'), S('M21.75 15V20', 2, 1.4));
  add('spirit-level', 'spirit level, level, bubble level, straight, measure, builder, horizon',
    R(1.75, 8, 22.25, 16, 1.5, [B(8, 10, 16, 14, 2), C(4.75, 12, 1.25), C(19.25, 12, 1.25)]),
    draw(B(8.25, 10.25, 15.75, 13.75, 1.75)), ring(12, 12, 1.1), pip(4.75, 12), pip(19.25, 12));
  add('nail', 'nail, pin, hardware, hammer, carpentry, fix, metal',
    T([[-9, -4.5], [-6, -4.5], [-6, 4.5], [-9, 4.5]], .75, [], 2), T([[-6, -1.9], [7, -1.9], [11.5, 0], [7, 1.9], [-6, 1.9]], .25));
  {
    const head = Q([[6, 2.5], [18, 2.5], [14, 7], [10, 7]], .75);
    const shaft = Q([[9.75, 7], [14.25, 7], [14.25, 17.5], [12, 21], [9.75, 17]], .25);
    const boldBody = s => P([[6, 2.5], [18, 2.5], [14.25, 7], [14.25, 17.5], [12, 21], [9.75, 17], [9.75, 7]], s ? 0 : .5);
    const threads = [[[9.75, 11.1], [14.25, 10.1]], [[9.75, 14.7], [14.25, 13.7]], [[10.4, 18.16], [14.25, 17.3]]];
    const boldThreads = 'M8.25 11.033L15.75 9.367M8.25 14.833L15.75 13.167M8.9 18.489L15.75 16.967';
    const threadCuts = threads.map(([a, b]) => {
      const len = Math.hypot(b[0] - a[0], b[1] - a[1]), dx = (b[0] - a[0]) / len * 1.4, dy = (b[1] - a[1]) / len * 1.4;
      return slot([[a[0] - dx, a[1] - dy], [b[0] + dx, b[1] + dy]], 1.1);
    });
    const noBold = g => (s, b) => b ? '' : (typeof g === 'function' ? g(s, b) : g);
    add('screw', 'screw, hardware, thread, fastener, fix, metal, diy',
      { line: noBold(head), body: noBold(head), solid: join(head, box(9.5, 3.9, 14.5, 5.1)), tone: 2 },
      { solid: head, width: 1.5, tone: 2 },
      draw(noBold('M10 4.5H14')),
      { line: noBold(shaft), body: noBold(shaft), solid: join(shaft, ...threadCuts), tone: 1 },
      { solid: shaft, width: 1.5, tone: 1 },
      { fill: (s, b) => b ? boldBody(s) : '', style: 'line', tone: 2 },
      { line: (s, b) => b ? boldThreads : threads.map(([a, b]) => L(a, b)).join(''), tone: 2, free: true },
      { solid: threadCuts.join(''), body: shaft, rim: 1.5, style: 'solid', tone: 2, tones: ['duotone'] });
  }
  const hex = (x, y, r) => sharp => P([0, 1, 2, 3, 4, 5].map(i => [n(x + r * Math.cos(i * Math.PI / 3)), n(y + r * Math.sin(i * Math.PI / 3))]), sharp ? 0 : 1);
  add('bolt-nut', 'bolt, nut, hardware, fastener, mechanic, assembly, hex',
    shape(hex(7, 7, 5), [C(7, 7, 2)], 2), draw(C(7, 7, 1.75)),
    T([[-1, -3.5], [2, -3.5], [2, 3.5], [-1, 3.5]], .5, [], 2), T([[2, -2], [11.5, -2], [11.5, 2], [2, 2]], .5),
    draw([5.5, 8, 10.5].map(u => line([[u, -2], [u, 2]])).join(''), 1));
  const cog = (x, y, R0, r0, teeth, turn = 0) => sharp => {
    const pts = [], step = 2 * Math.PI / teeth;
    for (let i = 0; i < teeth; i++) {
      for (const [f, r] of [[-.32, r0], [-.18, R0], [.18, R0], [.32, r0]]) {
        const a = (i + f) * step + turn;
        pts.push([n(x + r * Math.cos(a)), n(y + r * Math.sin(a))]);
      }
    }
    return P(pts, sharp ? 0 : .6);
  };
  add('gears', 'gears, cogs, mechanism, machinery, process, automation, engineering',
    shape(cog(9.25, 14.5, 7, 5, 8), [C(9.25, 14.5, 2)]), draw(C(9.25, 14.5, 2)),
    shape(cog(17, 7, 4.75, 3.25, 6, .3), [C(17, 7, 1.25)], 2), draw((sharp, bold) => bold ? '' : C(17, 7, 1.25)));
  const link = (x, y, tone) => {
    const pts = tilt([[-4.5, -3], [4.5, -3], [4.5, 3], [-4.5, 3]], -45).map(([px, py]) => [n(px + x), n(py + y)]);
    return S(P(pts, 2.9), tone, 2);
  };
  add('chain', 'chain, link, links, metal, connection, security, strength',
    link(-4.25, 4.25, 1), link(4.25, -4.25, 1), S('M9.5 14.5L14.5 9.5', 2, 2.25), { body: C(7.75, 16.25, 3) + C(16.25, 7.75, 3) });
  const turnOf = y => `M12 ${y}C17 ${y} 20.5 ${y + 1} 20.5 ${y + 2.5}S17 ${y + 5} 12 ${y + 5}S3.5 ${y + 4} 3.5 ${y + 2.5}S7 ${y} 12 ${y}Z`;
  {
    const loop = 'M12 2C16.5 2 18 6 18 11S16.5 20 12 20S6 16 6 11S7.5 2 12 2Z';
  {
    /* A coil seen from a little above: three stacked rings, twist marks in front and one loose end. */
    const coil = 'M2.5 8C2.5 5.8 6.3 4 11 4S19.5 5.8 19.5 8V16C19.5 18.2 15.7 20 11 20S2.5 18.2 2.5 16Z';
    const front = y => `M2.5 ${y}C2.5 ${y + 2.2} 6.3 ${y + 4} 11 ${y + 4}S19.5 ${y + 2.2} 19.5 ${y}`;
    const hole = ZOOKIT.E(11, 8, 4.25, 1.5);
    /* Height of a ring's front edge at x. Each twist mark runs from one front edge to the next. */
    const edge = (x, y) => {
      const half = x <= 11 ? [[2.5, y], [2.5, y + 2.2], [6.3, y + 4], [11, y + 4]] : [[11, y + 4], [15.7, y + 4], [19.5, y + 2.2], [19.5, y]];
      const pts = bend(...half), i = pts.findIndex((p, k) => k && p[0] >= x), [a, c] = [pts[i - 1], pts[i]];
      return n(a[1] + (c[1] - a[1]) * (x - a[0]) / (c[0] - a[0]));
    };
    const marks = [[6, 8], [13.5, 8], [6, 12], [13.5, 12]].map(([x, y]) => [x, n(x + 1.8), y]);
    /* In solid the mark's ends lie on the edges of the grooves, so that they join as one cut. */
    const twist = (s, b) => (b ? [] : marks).map(([x, X, y]) => P([[x - .4, edge(x - .4, y + 4) - .45], [X - .4, edge(X - .4, y) + .45],
      [X + .4, edge(X + .4, y) + .45], [x + .4, edge(x + .4, y + 4) - .45]])).join('');
    const out = 'M1.75 8C1.75 5.4 5.9 3.25 11 3.25S20.25 5.4 20.25 8V16C20.25 18.6 16.1 20.75 11 20.75S1.75 18.6 1.75 16Z';
    const ring = y => slot([...bend([1.75, y], [1.75, y + 2.2], [6, y + 4.1], [11, y + 4.1]), ...bend([11, y + 4.1], [16, y + 4.1], [20.25, y + 2.2], [20.25, y]).slice(1)], .9);
    add('rope', 'rope, coil, cord, cable, knot, climbing, tie, twine',
      { line: coil, body: coil, solid: join(out, hole, ring(8), ring(12), twist) }, draw(hole), draw(front(8) + front(12)),
      draw((s, b) => b ? '' : marks.map(([x, X, y]) => L([x, edge(x, y + 4)], [X, edge(X, y)])).join('')),
      S('M18.55 17.83C19 20 20.5 21.25 22 21', 2, 2.5));
  }
  }
  add('hook', 'hook, crane hook, hang, lift, catch, grab, rigging',
    ring(13, 4.5, 2.25), S('M13 6.75V12.5C17.5 12.5 19 14.25 19 16.25C19 19.5 16 21.5 12.5 21.5S5.5 19 5.5 15L8.5 17', 1, 2.75),
    R(10.5, 7.5, 15.5, 10.5, .75, [], 2));
  add('ladder', 'ladder, steps, climb, height, construction, maintenance, rung',
    poly([[6.75, 2.5], [9.75, 2.5], [7.25, 21.5], [4.25, 21.5]], .25), poly([[14.25, 2.5], [17.25, 2.5], [19.75, 21.5], [16.75, 21.5]], .25),
    S('M9 6H15M8.25 11H15.75M7.5 16H16.5', 2, 2));
  add('toolbox', 'toolbox, tools, kit, repair, mechanic, maintenance, case',
    S('M8 7.5V4.5C8 3.75 8.5 3.25 9.25 3.25H14.75C15.5 3.25 16 3.75 16 4.5V7.5'),
    R(2.75, 7.5, 21.25, 20.5, 2, [box(2.75, 12.4, 21.25, 13.6), B(9.75, 11, 14.25, 15, .5)]),
    draw('M2.75 13H9.75M14.25 13H21.25'), R(10.25, 11.5, 13.75, 14.5, .5, [], 2));
  add('hard-hat', 'hard hat, helmet, safety, construction, worker, protection, builder',
    shape('M4 17V15C4 10 6.5 7 9.5 6V11H10V4.5H14V11H14.5V6C17.5 7 20 10 20 15V17Z', [box(9.6, 6.5, 10, 12), box(14, 6.5, 14.4, 12)]),
    R(2, 16.5, 22, 19.5, 1.5, [], 2));
  add('brick', 'brick, block, clay, masonry, build, construction, wall',
    poly([[3.5, 9], [16, 9], [16, 18], [3.5, 18]], .75, [C(6, 13.5, 1.5), C(12, 13.5, 1.5)]),
    draw(C(6, 13.5, 1.5) + C(12, 13.5, 1.5)), poly([[3.5, 9], [7, 5.5], [20, 5.5], [16, 9]], .25, [], 2),
    poly([[16, 9], [20, 5.5], [20, 14], [16, 18]], .25, [], 2));
  add('brick-wall', 'brick wall, wall, bricks, masonry, firewall, construction, barrier',
    R(2.25, 4, 21.75, 20, 1, [box(3, 8.85, 21, 9.85), box(3, 14.15, 21, 15.15), box(11.4, 4.75, 12.6, 9.25), box(6.9, 9.5, 8.1, 14.5), box(15.9, 9.5, 17.1, 14.5), box(11.4, 14.75, 12.6, 19.25)]),
    draw('M2.25 9.35H21.75M2.25 14.65H21.75M12 4V9.35M7.5 9.35V14.65M16.5 9.35V14.65M12 14.65V20'), fill(B(8.1, 9.85, 15.9, 14.15, .25)));
  add('cement-mixer', 'cement mixer, concrete mixer, construction, mortar, builder, drum, site',
    shape(() => P(tilt([[-6.5, -4.5], [-1, -6.5], [6, -4], [6, 4], [-1, 6.5], [-6.5, 4.5]], 40).map(([x, y]) => [n(x + 1), n(y - 1.5)]), 2)),
    draw('M7.75 11.25L15.5 7'), S('M9 15L7 19M13.5 15.5L17.5 19M7 19H18'), ring(6.5, 19.5, 2));
  add('wheelbarrow', 'wheelbarrow, barrow, garden, cart, construction, haul, soil',
    poly([[5, 8], [20.75, 8], [17, 15], [9.5, 15]], 1), S('M2.25 6H4.25L9.5 15L10.75 17.25M10.75 17.25L18.5 18M15.5 15V18L17 21.25', 2, 1.75),
    ring(8, 18.75, 2.75));
  add('watering-can', 'watering can, water, garden, plants, gardening, sprinkle, pour',
    poly([[7.5, 9.5], [17, 9.5], [17, 20.5], [7.5, 20.5]], 1.5), S('M8.5 9.5C8.5 3.5 17 3.5 17 9.5M17 11.5C22.5 11 22.5 18.5 17 17.5'),
    S('M7.5 17L3.25 9', 1, 2.25), poly([[3, 10], [5.75, 7], [4.75, 10.5]], .25, [], 2), draw('M7.5 13H17'));
  add('garden-hose', 'garden hose, hose, water, pipe, gardening, reel, irrigation',
    { line: C(9, 14.5, 7), body: C(9, 14.5, 7), solid: C(9, 14.5, 8.25) + C(9, 14.5, 5.75), tone: 1 },
    S(C(9, 14.5, 3.25), 1, 2), S('M16 14.5V7C16 5.5 15.5 4.75 13.5 4.75H10', 1, 2.25),
    poly([[14.5, 3], [19, 2], [19, 7.5], [14.5, 6.5]], .25, [], 2),
    S('M20.75 2.5L22 1.75M21 4.75H22.25M20.75 7L22 7.75', 2, 1.2));
  add('sprinkler', 'sprinkler, irrigation, lawn, water, garden, spray, watering',
    R(3, 19, 21, 22, 1.25), poly([[10, 19], [10.75, 12.5], [13.25, 12.5], [14, 19]], .25), R(8.5, 10, 15.5, 12.5, .75, [], 2),
    S('M7 8.5C5.5 6 3.5 6 2.5 8M17 8.5C18.5 6 20.5 6 21.5 8', 2, 1.4), [[12, 6.5], [9, 3.75], [15, 3.75], [12, 2.5]].map(([x, y]) => dot(x, y, .9)));
  add('flashlight', 'flashlight, torch, light, beam, camping, emergency, search',
    T([[-6, -5], [-1, -5], [1.5, -3], [1.5, 3], [-1, 5], [-6, 5]], .75, [], 2), T([[1.5, -3], [10.5, -3], [10.5, 3], [1.5, 3]], 1),
    draw(line([[4.5, 0], [7.5, 0]])), S([[[-8.5, 0], [-11, 0]], [[-7.5, -4], [-9, -5.5]], [[-7.5, 4], [-9, 5.5]]].map(p => line(p)).join(''), 2, 1.5));
  add('lantern', 'lantern, lamp, camping, light, oil lamp, night, hurricane lamp',
    S('M7.5 6C7.5 .75 16.5 .75 16.5 6', 2, 1.5), poly([[6.5, 6], [17.5, 6], [16.5, 8.5], [7.5, 8.5]], .5, [], 2),
    R(6, 8.5, 18, 18, 3, ['M12 10C13.5 12 14.75 13 14.75 14.5C14.75 18 9.25 18 9.25 14.5C9.25 13 10.5 12 12 10Z']),
    draw('M12 10.5C13.5 12.5 14.5 13.25 14.5 14.5C14.5 17.5 9.5 17.5 9.5 14.5C9.5 13.25 10.5 12.5 12 10.5Z'),
    fill('M12 12.75C13.75 15 13.25 16.25 12 16.25S10.25 15 12 12.75Z'), R(5, 18, 19, 21.75, 1, [], 2));
  add('match', 'match, matchstick, fire, flame, ignite, light, burn',
    shape('M16.5 1.75C17 4 20.5 5 20.5 7.75C20.5 10 19 11 17 11S13.5 9.75 13.5 7.75C13.5 5 16 4 16.5 1.75Z', [], 2),
    T([[-1.5, -1.5], [12, -1.5], [12, 1.5], [-1.5, 1.5]], .25, [], 1, 135), ring(13.75, 10.25, 2));
  add('lighter', 'lighter, fire, flame, ignite, cigarette, spark, gas',
    R(7, 12, 17, 22, 2), R(8, 8.75, 13, 12, .5, [], 2), ring(15, 10, 1.75),
    shape('M10.5 1.5C11.5 3 13.75 3.75 13.75 5.25C13.75 7.25 7.25 7.25 7.25 5.25C7.25 3.75 9.5 3 10.5 1.5Z', [], 2),
    draw((sharp, bold) => bold ? '' : 'M7 15H17'));
  add('tape', 'tape, adhesive tape, sticky tape, roll, packing, seal, repair',
    shape(C(10.5, 11, 8.5), [C(10.5, 11, 3.75)]), ring(10.5, 11, 3.5),
    poly([[10.5, 19.5], [20.75, 19.5], [19.5, 17.25], [20.75, 15], [17, 15]], .25, [], 2));
  add('glue', 'glue, adhesive, glue bottle, craft, stick, school, paste',
    poly([[10, 2], [14, 2], [15, 7], [9, 7]], .75, [], 2), R(8, 7, 16, 9.5, .5, [], 2),
    shape('M8.5 9.5H15.5C17 11.5 18 12.5 18 14V20C18 21 17.25 21.75 16.25 21.75H7.75C6.75 21.75 6 21 6 20V14C6 12.5 7 11.5 8.5 9.5Z',
      ['M12 12.5C13.5 14.5 14.75 15.5 14.75 17C14.75 20 9.25 20 9.25 17C9.25 15.5 10.5 14.5 12 12.5Z']),
    draw('M12 13C13.5 15 14.5 15.75 14.5 17C14.5 19.75 9.5 19.75 9.5 17C9.5 15.75 10.5 15 12 13Z'));
  add('anvil', 'anvil, blacksmith, forge, metalwork, smith, iron, craft',
    shape('M7.5 6.5H21.75V9C19 9 16.5 10.5 16 13H9.5C9 10.5 6 10.5 2.25 7.25V6.5Z'),
    poly([[10, 13], [15.5, 13], [16.5, 17], [9, 17]], .25, [], 2), R(6.5, 17, 19, 20.5, .75));
  add('clamp', 'clamp, g clamp, vice, grip, hold, carpentry, tool',
    poly([[5, 2.5], [17, 2.5], [17, 6], [9, 6], [9, 14.5], [17, 14.5], [17, 18], [5, 18]], 1.5),
    S('M14.5 22V9', 2, 2), R(11.75, 7.5, 17.25, 9.75, .5, [], 2), S('M11.5 22H17.5', 2, 2));
  add('swiss-knife', 'swiss knife, pocket knife, multitool, penknife, camping, blade, army knife',
    R(3, 13, 21, 20, 3.5, ['M11 14.5H13V15.5H14V17.5H13V18.5H11V17.5H10V15.5H11Z']),
    fill('M11.25 15H12.75V15.75H13.5V17.25H12.75V18H11.25V17.25H10.5V15.75H11.25Z'), draw('M12 14.75V18.25M10.25 16.5H13.75'),
    poly([[5, 13], [12.75, 3.75], [14.5, 7], [9, 13]], .25, [], 2), S('M17 13L19.75 5.5', 2, 1.6), draw('M19.75 5.5L21 7.5'));
  add('compass-drawing', 'compass, drawing compass, geometry, draw, circle, drafting, maths',
    S('M12 2V4.5', 2, 2), ring(12, 6.5, 2), S('M11 8.25L5.5 21.5M13 8.25L16.75 17.25', 1, 2),
    poly([[15.25, 17.25], [18.25, 16], [18.75, 20]], .25, [], 2), S('M8 15Q12 17.5 16 15', 2, 1.4));
}
