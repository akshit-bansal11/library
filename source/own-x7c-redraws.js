/* Instruments and a few classroom things drawn again so that a stranger can name them. */
{
  const I = (name, keys, parts) => icon({ name, src: 'own', keys, parts });
  const join = (d, h) => typeof d === 'function' ? (s, b) => d(s, b) + h : d + h;
  const B = (d, holes = '') => ({ line: d, body: d, solid: join(d, holes) });
  const F = d => ({ tone: 2, line: d, body: d, solid: d });
  const T = (d, w = 2.2) => ({ tone: 2, line: d, solid: d, width: w });
  /* Detail: drawn in line styles, a hole in solid normal, the strong tone in solid duo. */
  const H = (holes, line, fill) => [{ tone: 2, style: 'line', line, fill }, { tone: 2, style: 'solid', tones: ['duotone'], solid: holes }];
  /* Turned 45 degrees about the centre: u runs to the top right, v to the bottom right. */
  const K = Math.SQRT1_2;
  const at = (u, v) => [n(12 + K * (u + v)), n(12 + K * (v - u))];
  const xy = (u, v) => at(u, v).join(' ');
  const poly = (pts, r = 1) => s => P(pts.map(([u, v, k]) => k === undefined ? at(u, v) : [...at(u, v), k]), s ? 0 : r);
  const line = (u, v, U, V) => `M${xy(u, v)}L${xy(U, V)}`;
  const across = (u, h, w = .5) => `M${xy(u - w, -h)}L${xy(u + w, -h)}L${xy(u + w, h)}L${xy(u - w, h)}Z`;
  const dot = (u, v, r) => C(...at(u, v), r);

  {
    const bar = (x, y, Y) => s => box(x, y, x + 3.25, Y, s ? 0 : 1.25);
    const bars = [[2.25, 10.75, 22], [7.5, 11.5, 21.25], [12.75, 12.25, 20.5], [18, 13, 19.75]];
    const heads = C(5.25, 4, 2.25) + C(18.75, 4, 2.25);
    I('xylophone', 'xylophone, glockenspiel, marimba, bars, mallet, percussion, instrument, music', [
      ...bars.map(([x, y, Y], i) => i % 2 ? F(bar(x, y, Y)) : B(bar(x, y, Y))),
      T('M7.24 5.06L14.5 8.9M16.76 5.06L9.5 8.9', 1.6),
      F(heads)
    ]);
  }
  {
    /* Egg head on a handle, turned about its own centre. */
    const shaker = (cx, cy, deg) => {
      const c = Math.cos(deg * Math.PI / 180), s = Math.sin(deg * Math.PI / 180);
      const p = (x, y) => n(cx + .93 * (x * c - y * s)) + ' ' + n(cy + .93 * (x * s + y * c));
      return {
        head: `M${p(0, -5.25)}C${p(2.8, -5.25)} ${p(4.5, -3.5)} ${p(4.5, -1)}C${p(4.5, 2.25)} ${p(2, 5)} ${p(0, 5)}C${p(-2, 5)} ${p(-4.5, 2.25)} ${p(-4.5, -1)}C${p(-4.5, -3.5)} ${p(-2.8, -5.25)} ${p(0, -5.25)}Z`,
        grip: `M${p(0, 5)}L${p(0, 15)}`,
        band: `M${p(-4.6, -1.55)}L${p(4.6, -1.55)}L${p(4.6, -.35)}L${p(-4.6, -.35)}Z`,
        ring: `M${p(-4.5, -.95)}L${p(4.5, -.95)}`
      };
    };
    const a = shaker(6.75, 7.5, -32), b = shaker(17.25, 7.5, 32);
    I('maracas', 'maracas, shakers, rumba, percussion, latin, rattle, instrument, music', [
      B(a.head, a.band),
      { tone: 2, line: b.head, body: b.head, solid: b.head + b.band },
      ...H(a.band + b.band, a.ring + b.ring),
      T(a.grip + b.grip, 2.2)
    ]);
  }
  {
    const gourd = dot(-7, 0, 5), top = dot(7.5, 4.5, 2.5), neck = poly([[-2.42, -2, 0], [12, -2], [12, 2], [-2.42, 2, 0]], 1);
    const frets = [1, 4.5, 8], rose = dot(-7, 0, 1.4);
    I('sitar', 'sitar, indian, strings, raga, gourd, classical, instrument, music', [
      B(gourd, rose), B(top),
      { tone: 2, line: neck, body: neck, solid: s => neck(s) + frets.map(u => across(u, 2.1, .45)).join('') },
      ...H(rose, (s, b) => b ? '' : frets.map(u => line(u, -2, u, 2)).join(''), rose),
      T(line(9, -2, 9, -3.5) + line(11, -2, 11, -3.5), 1.6)
    ]);
  }
  {
    const c = at(-6, 0), drum = C(...c, 5.75);
    const neck = poly([[-.39, -1.25, 0], [8, -1.25], [8, -1.75], [12, -1.75], [12, 1.75], [8, 1.75], [8, 1.25], [-.39, 1.25, 0]], .5);
    const pegs = line(9, -1.75, 9, -3.25) + line(11, -1.75, 11, -3.25) + line(9, 1.75, 9, 3.25);
    const bridge = across(-7.5, 2, .55);
    I('banjo', 'banjo, strings, bluegrass, country, folk, instrument, music, pluck', [
      { line: drum, body: drum, solid: C(...c, 6.5) + C(...c, 4.5) + C(...c, 3.5) + bridge },
      { tone: 2, style: 'line', line: line(-7.5, -2, -7.5, 2) + line(-7.5, 0, -.39, 0) },
      { tone: 2, style: 'solid', tones: ['duotone'], solid: C(...c, 4.5) + C(...c, 3.5) + bridge },
      F(neck), T(pegs, 1.6)
    ]);
  }
  {
    const end = x => s => box(x, 4, x + 4.25, 20, s ? 0 : 1.5);
    const left = end(2), right = end(17.75);
    const zig = 'M6.25 7L9.1 4.75L12 7L14.9 4.75L17.75 7V17L14.9 19.25L12 17L9.1 19.25L6.25 17Z';
    const gaps = 'M8.65 5H9.55V19H8.65ZM11.55 6.5H12.45V17.5H11.55ZM14.45 5H15.35V19H14.45Z';
    const buttons = C(19.9, 8, 1) + C(19.9, 12, 1) + C(19.9, 16, 1);
    const keys = box(2, 7.5, 4.75, 8.75) + box(2, 11.4, 4.75, 12.65) + box(2, 15.25, 4.75, 16.5);
    I('accordion-instrument', 'accordion, squeezebox, concertina, bellows, folk, instrument, music, keys', [
      { tone: 2, line: left, body: left, solid: s => left(s) + keys },
      { tone: 2, line: right, body: right, solid: s => right(s) + buttons },
      { line: (s, b) => zig + (b ? 'M12 7V17' : 'M9.1 4.75V19.25M12 7V17M14.9 4.75V19.25'), body: zig, solid: zig + gaps },
      { tone: 2, style: 'line', fill: (s, b) => b ? '' : buttons }
    ]);
  }
  {
    const board = 'M3.75 5.5L7.25 5L19.25 18V21.25H16.5Z';
    const neck = 'M3.75 5.5C7 2.5 9 6.5 12 6.75C15 7 16.5 3.25 19.25 2.75';
    const strings = (s, b) => b ? 'M12 6.75V10.15M16.17 4.05V14.66' : 'M10.71 6.42V8.75M13.41 6.57V11.67M16.17 4.05V14.66';
    I('harp', 'harp, strings, orchestra, classical, angel, celtic, instrument, music', [
      B(board),
      T(neck, 2.8),
      T('M19.25 2.75V21.25', 2.8),
      { tone: 2, line: strings, solid: strings, width: 1.2 }
    ]);
  }
  {
    const body = poly([[-11, 0], [-10.5, 3.75], [-8.75, 5.25], [-6.5, 3.75], [-4.5, 3.75], [-1.5, 5.25, .6], [-3.25, 1.5], [-3.25, -1.5], [0, -5, .6], [-4.5, -4.5], [-6.5, -4], [-8.75, -5.25], [-10.75, -3.5]], 2.5);
    const pickups = across(-8.25, 2.25, .55) + across(-5.75, 2.25, .55);
    const head = poly([[8.5, -1.25], [12.75, -2], [13.5, -.25], [11.5, 2.25], [8.5, 1.25]], .75);
    I('electric-guitar', 'electric guitar, rock, strings, music, instrument, solo, band, amp', [
      B(body, pickups),
      ...H(pickups, (s, b) => b ? '' : line(-8.25, -2, -8.25, 2) + line(-5.75, -2, -5.75, 2), (s, b) => b ? across(-7.25, 2, .75) : ''),
      T(line(-3.25, 0, 8.5, 0), 2.2),
      F(head)
    ]);
  }
  {
    const tube = poly([[-11, -2.6], [-8, -1.75, 0], [9, -1.75, 0], [10, -1.4], [13.5, -.6], [13.5, .6], [10, 1.4], [9, 1.75, 0], [-8, 1.75, 0], [-11, 2.6]], .75);
    const holes = r => [-4.75, -1.5, 1.75, 5].map(u => dot(u, 0, r)).join('');
    const bands = across(-7.75, 1.9, .4) + across(8.25, 1.9, .4);
    const keys = line(-5.5, -3.5, -1.5, -3.5) + line(1.5, -3.5, 5.5, -3.5) + line(-3.5, -3.5, -3.5, -1.75) + line(3.5, -3.5, 3.5, -1.75);
    I('clarinet', 'clarinet, woodwind, reed, orchestra, jazz, instrument, music, pipe', [
      { line: tube, body: tube, solid: s => tube(s) + holes(.85) + bands },
      { tone: 2, style: 'line', line: line(-7.75, -1.75, -7.75, 1.75) + line(8.25, -1.75, 8.25, 1.75), fill: (s, b) => b ? '' : holes(.75) },
      { tone: 2, style: 'solid', tones: ['duotone'], solid: holes(.85) + bands },
      T(keys, 1.4)
    ]);
  }
  {
    const body = 'M12 8.25C15 8.25 17 9.5 17 11.5C17 12.75 15 12.75 15 14.25C15 15.75 18.5 15 18.5 17.25C18.5 19.75 15.5 20.75 12 20.75C8.5 20.75 5.5 19.75 5.5 17.25C5.5 15 9 15.75 9 14.25C9 12.75 7 12.75 7 11.5C7 9.5 9 8.25 12 8.25Z';
    const mid = 'M11.45 9.5H12.55V16H14.25V17.2H9.75V16H11.45Z';
    const sound = 'M8 16H9.2V18.5H8ZM14.8 16H16V18.5H14.8Z';
    I('cello', 'cello, violoncello, strings, orchestra, classical, bass, instrument, music', [
      B(body, mid + sound),
      ...H(mid + sound, 'M12 10V16.5M10 16.5H14M8.5 16.5V18M15.5 16.5V18'),
      T('M12 8.25V4M9.5 5.5H14.5', 2),
      T('M12 4C12 2 15 2 14.5 3.75', 1.8),
      T('M12 20.75V22.25', 1.6)
    ]);
  }
  {
    const stick = poly([[-11.25, -2.5], [7, -2.5, 0], [7, 2.5, 0], [-11.25, 2.5]], 1);
    const tip = poly([[7, -2], [12.75, -.5], [12.75, .5], [7, 2]], .5);
    const bands = across(-7.75, 2.6, .55) + across(3, 2.6, .55);
    I('crayon', 'crayon, wax, colour, draw, children, art, school, stationery', [
      B(stick, bands), F(tip),
      ...H(bands, line(-7.75, -2.5, -7.75, 2.5) + line(3, -2.5, 3, 2.5))
    ]);
  }
  {
    const stick = poly([[-4.5, -2.75], [11, -2.75], [11, 2.75], [-4.5, 2.75]], 1.25);
    I('chalk', 'chalk, chalk stick, blackboard, write, teacher, classroom, school, draw', [
      B(stick),
      { tone: 2, style: 'solid', tones: ['duotone'], solid: poly([[3, -2.75], [11, -2.75], [11, 2.75], [3, 2.75]], 0) },
      T('M8.82 15.18C5.5 18 6.5 21.5 9.5 21C12.5 20.5 13 18.5 15.5 18.75C17.5 19 17.5 21 21.5 20', 1.8)
    ]);
  }
  {
    /* Side view: the base, the block the lever turns on, and the lever with its pin. */
    const base = s => box(2.5, 17.5, 21.5, 21, s ? 0 : 1.25);
    const block = s => P([[13.5, 8], [20, 9.86], [20.5, 17.5], [12.5, 17.5]], s ? 0 : .5);
    const lever = 'M2.75 4.93L20 9.86';
    I('hole-punch', 'hole punch, puncher, perforator, paper, binder, desk, office, stationery', [
      B(base), B(block),
      T(lever, 3), T('M7 6.14V13.5', 2.4)
    ]);
  }
  {
    const a = C(8.5, 8.5, 6.25), b = C(15.5, 15.5, 6.25);
    const one = 'M7 5.75L9.25 4.75V12H7.75V6.75L7 7Z', two = 'M14 14.25L16.75 13V19.25H15.25V15L14 15.5Z';
    I('coins', 'coins, money, cash, change, savings, currency, payment, tokens', [
      { line: b, body: b, solid: 'M16 8.52A7 7 0 1 1 8.52 16A7.5 7.5 0 0 0 16 8.52Z' + two },
      { tone: 2, line: a, body: a, solid: C(8.5, 8.5, 7) + one },
      { tone: 2, style: 'line', line: 'M8.5 6V11M15.75 13.5V18.5' },
      { tone: 2, style: 'solid', tones: ['duotone'], solid: two }
    ]);
  }
}
