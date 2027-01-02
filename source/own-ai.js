/* AI logos: skydive, dots, groq-bot, claude-duet and muse-character. */
{
  const DUO = ['duotone', 'tritone'];
  const n = v => +v.toFixed(3);
  const R = (s, r) => s ? 0 : r;
  const g = (d, s, b) => typeof d === 'function' ? d(s, b) : d;
  const J = (...a) => (s, b) => a.map(d => g(d, s, b)).join('');
  const dot = (x, y, r) => s => s ? box(n(x - r), n(y - r), n(x + r), n(y + r)) : C(x, y, r);
  /* Closed outline of width w along a polyline; rounded ends/corners in rounded, flat/miter in sharp. */
  const fat = (pts, w = 1.6, roundCap = false) => s => {
    const h = w / 2, side = k => pts.map((p, i) => {
      const u = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
      const a = i ? u(pts[i - 1], p) : u(p, pts[i + 1]), b = i < pts.length - 1 ? u(p, pts[i + 1]) : a;
      const na = [-a[1], a[0]], nb = [-b[1], b[0]], m = k * h / Math.max(1 + na[0] * nb[0] + na[1] * nb[1], .5);
      return [n(p[0] + (na[0] + nb[0]) * m), n(p[1] + (na[1] + nb[1]) * m)];
    });
    return P([...side(1), ...side(-1).reverse()], R(s, roundCap ? h : Math.min(h, .5)));
  };
  /* Sample a sequence of cubic Bezier segments into a polyline for clean solid cuts. */
  const sampleCubics = (start, segs, steps = 10) => {
    const out = [start];
    let cur = start;
    for (const [c1, c2, end] of segs) {
      for (let i = 1; i <= steps; i++) {
        const t = i / steps, u = 1 - t;
        out.push([
          n(u * u * u * cur[0] + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t * t * t * end[0]),
          n(u * u * u * cur[1] + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t * t * t * end[1])
        ]);
      }
      cur = end;
    }
    return out;
  };
  const add = (name, keys, ...parts) => icon({ name, src: 'own', keys, parts: parts.flat(Infinity) });

  /* skydive: six equal round petals (r=5.3 at d=5.9, 15..315 deg) with a rounded cursor arrow */
  {
    const cloud = k => {
      const d = 5.9 * k, r = 5.3 * k;
      const a = d * .5, rv = d * Math.sqrt(3) / 2 + Math.sqrt(r * r - a * a);
      const val = deg => {
        const t = deg * Math.PI / 180;
        return [n(12 + rv * Math.cos(t)), n(12 + rv * Math.sin(t))];
      };
      const start = val(345);
      return `M${start[0]} ${start[1]}` + [45, 105, 165, 225, 285, 345].map(deg => {
        const p = val(deg);
        return `A${n(r)} ${n(r)} 0 0 1 ${p[0]} ${p[1]}`;
      }).join('') + 'Z';
    };
    const arrow = s => P([[8.9, 8.9], [16.1, 11.3], [13.5, 13.7], [11.3, 16.4]], R(s, 1.2));
    add('skydive', 'skydive, cloud, cursor, arrow, ai, chatbot, assistant, logo',
      { line: cloud(.88), body: cloud(.88), solid: cloud(1), cuts: [{ d: arrow }], tone: 1 },
      { tone: 2, style: 'line', fill: arrow },
      { tone: 2, tones: DUO, style: 'solid', solid: arrow });
  }

  /* dots: round head (12,13.8 r=4.8) with two separate upper-left balls, tilted ear cups, band and smiling eyes */
  {
    const H = [12, 13.8, 4.8];
    const head = C(H[0], H[1], H[2]);
    /* Balls: always circles (not squares in sharp). r=2.1 left, r=2.5 upper.
       Placed with 0.8 gap to head and to the band (band circle r=7.0). */
    const ball = (x, y, r) => C(x, y, r);
    const ballL = [3.427, 8.85, 2.1];
    const ballU = [7.647, 4.465, 2.5];
    const ballsFill = J(s => ball(...ballL), s => ball(...ballU));
    const ballsRing = J(s => ball(...ballL), s => ball(...ballU));
    const rotRect = (cx, cy, w, h, deg, r = 1.1) => s => {
      const a = deg * Math.PI / 180, c = Math.cos(a), sn = Math.sin(a), hw = w / 2, hh = h / 2;
      const pts = [[-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh]].map(([x, y]) => [n(cx + x * c - y * sn), n(cy + x * sn + y * c)]);
      return P(pts, R(s, r));
    };
    /* Cups pushed outward to keep >=1 gap to head (including bold stroke) in every weight. */
    const cupL = rotRect(3.542, 16.878, 2, 3.4, -20, 1.0);
    const cupR = rotRect(20.458, 10.722, 2, 3.4, -20, 1.0);
    const ptOn = (r, deg) => {
      const a = deg * Math.PI / 180;
      return [n(H[0] + r * Math.cos(a)), n(H[1] + r * Math.sin(a))];
    };
    const bandArc = (r, a, b) => {
      const p = ptOn(r, a), q = ptOn(r, b);
      return `M${p[0]} ${p[1]}A${r} ${r} 0 0 1 ${q[0]} ${q[1]}`;
    };
    const band = bandArc(8.0, 269, 330) + bandArc(8.0, 170, 191);
    /* Two smooth equal circular smiling arcs (same arcs in both, flat ends in sharp).
       Bold: 1.3 wide, 2.4 long, not touching head outline. */
    const smile = lx => {
      const R0 = 1.45, ang = 56 * Math.PI / 180, tilt = -20 * Math.PI / 180;
      const ct = Math.cos(tilt), st = Math.sin(tilt);
      const ey = 0.4 - R0 * Math.cos(ang);
      const cx = H[0] + lx * ct - ey * st, cy = H[1] + lx * st + ey * ct;
      const pAt = (r, deg) => {
        const a = (deg - 20) * Math.PI / 180;
        return [n(cx + r * Math.cos(a)), n(cy + r * Math.sin(a))];
      };
      const pL = pAt(R0, 146), pR = pAt(R0, 34);
      const d = `M${pL[0]} ${pL[1]}A${R0} ${R0} 0 0 0 ${pR[0]} ${pR[1]}`;
      const cut = (w = 1.25) => s => {
        const h = w / 2, Ro = n(R0 + h), Ri = n(R0 - h);
        const oL = pAt(Ro, 146), oR = pAt(Ro, 34), iR = pAt(Ri, 34), iL = pAt(Ri, 146);
        return s
          ? `M${oL[0]} ${oL[1]}A${Ro} ${Ro} 0 0 0 ${oR[0]} ${oR[1]}L${iR[0]} ${iR[1]}A${Ri} ${Ri} 0 0 1 ${iL[0]} ${iL[1]}Z`
          : `M${oL[0]} ${oL[1]}A${Ro} ${Ro} 0 0 0 ${oR[0]} ${oR[1]}A${h} ${h} 0 0 0 ${iR[0]} ${iR[1]}A${Ri} ${Ri} 0 0 1 ${iL[0]} ${iL[1]}A${h} ${h} 0 0 0 ${oL[0]} ${oL[1]}Z`;
      };
      return { d, cut };
    };
    const eyeL = smile(-2.25), eyeR = smile(2.25);
    const eyesLine = eyeL.d + eyeR.d;
    const eyeCutThin = J(eyeL.cut(1.25), eyeR.cut(1.25));
    const eyeCutBold = J(eyeL.cut(1.3), eyeR.cut(1.3));
    add('dots', 'dots, headphones, character, face, ai, chatbot, assistant, logo',
      { line: head, body: head, solid: head, cuts: [{ d: (s, b) => b ? eyeCutBold(s) : eyeCutThin(s) }], tone: 1 },
      { tone: 1, style: 'line', line: (s, b) => b ? '' : ballsRing(s, b), fill: (s, b) => b ? ballsFill(s, b) : '' },
      { tone: 1, style: 'solid', solid: ballsFill },
      { tone: 2, style: 'line', line: band, boldWidth: 1.5, free: true },
      { tone: 2, style: 'solid', solid: band, width: 1.25 },
      { tone: 2, style: 'line', fill: J(cupL, cupR) },
      { tone: 2, style: 'solid', solid: J(cupL, cupR) },
      { tone: 2, style: 'line', line: eyesLine, boldWidth: 1.5, free: true },
      { tone: 2, tones: DUO, style: 'solid', solid: (s, b) => b ? eyeCutBold(s) : eyeCutThin(s) });
  }

  /* groq-bot: circle radius 10 with two slanted eye bars upper-right */
  {
    const eyeL = [[15, 11], [16, 7.6]];
    const eyeR = [[18, 11], [19, 7.6]];
    const eyes = (w = 1.6) => s => fat(eyeL, w, true)(s) + fat(eyeR, w, true)(s);
    const ringLine = (s, b) => C(12, 12, b ? 9.75 : 10);
    const ringSolid = C(12, 12, 10);
    add('groq-bot', 'groq-bot, groq, bot, face, eyes, ai, chatbot, assistant, logo',
      { line: ringLine, body: ringLine, solid: ringSolid, cuts: [{ d: eyes(1.6) }], tone: 1 },
      { tone: 2, style: 'line', fill: (s, b) => eyes(b ? 2 : 1.6)(s) },
      { tone: 2, tones: DUO, style: 'solid', solid: eyes(1.6) });
  }

  /* claude-duet: soft uneven pebble crossed by a two-loop handwritten line */
  {
    const pebble = s => s
      ? P([[4.5, 3.7], [19.5, 4.1], [19.3, 20.5], [4.7, 20.1]], 0)
      : 'M12 3.5C17.6 3.5 19.5 5.8 19.5 11.4C19.5 17.2 17.4 20.5 11.6 20.5C6 20.5 4.5 17.4 4.5 11.9C4.5 6 6.5 3.5 12 3.5Z';
    const seg1 = [[1.8, 13], [[3.4, 14.2], [5.8, 14.9], [7.8, 13.7]], [[9.6, 12.6], [10.8, 6.8], [9, 6.8]]];
    const seg2 = [[9, 6.8], [[7.1, 6.8], [8, 15.6], [10.6, 15.6]], [[13.2, 15.6], [16.9, 8.2], [14.2, 8.2]]];
    const seg3 = [[14.2, 8.2], [[11.3, 8.2], [13.7, 15.5], [16.5, 15.5]], [[18.8, 15.5], [20.5, 13.1], [22.2, 11.2]]];
    const toD = ([st, ...cs]) => `M${st[0]} ${st[1]}` + cs.map(([c1, c2, e]) => `C${c1[0]} ${c1[1]} ${c2[0]} ${c2[1]} ${e[0]} ${e[1]}`).join('');
    const sigD = toD([seg1[0], seg1[1], seg1[2], seg2[1], seg2[2], seg3[1], seg3[2]]);
    const pts1 = sampleCubics(seg1[0], seg1.slice(1));
    const pts2 = sampleCubics(seg2[0], seg2.slice(1));
    const pts3 = sampleCubics(seg3[0], seg3.slice(1));
    const c1 = w => fat(pts1, w, true), c2 = w => fat(pts2, w, true), c3 = w => fat(pts3, w, true);
    /* Exact de Casteljau halves matching where the line exits the pebble */
    const tailL = 'M1.8 13C2.6 13.6 3.6 14.075 4.64 14.25';
    const tailR = 'M19.575 14.06C20.5 13.225 21.35 12.15 22.2 11.2';
    add('claude-duet', 'claude-duet, claude, pebble, signature, loop, ai, chatbot, assistant, logo',
      { line: pebble, body: pebble, solid: pebble, cuts: [{ d: c1(1.3) }, { d: c2(1.3) }, { d: c3(1.3) }], tone: 1 },
      { tone: 2, style: 'line', line: (s, b) => b ? '' : sigD, free: true },
      { tone: 2, style: 'line', fill: (s, b) => b ? c1(1.3)(s) : '' },
      { tone: 2, style: 'line', fill: (s, b) => b ? c2(1.3)(s) : '' },
      { tone: 2, style: 'line', fill: (s, b) => b ? c3(1.3)(s) : '' },
      { tone: 2, style: 'solid', solid: tailL + tailR, width: 1.5, free: true },
      { tone: 2, tones: DUO, style: 'solid', solid: J(c1(1.3), c2(1.3), c3(1.3)) });
  }

  /* muse-character: standing plush figure with hood face opening, pear body, legs and waving right arm */
  {
    const bodyPts = [
      [11, 2.2, 2.2],
      [14.8, 3.2, 2.2],
      [16.5, 6.8, 2.2],
      [15.6, 10.6, .8],
      [18.2, 8.6, 1],
      [20, 5.7, 1.1],
      [21.3, 7.2, 1.1],
      [18.9, 11.4, 1.2],
      [15.7, 13.6, .9],
      [16, 16.8, 2],
      [14.7, 19.4, 1],
      [14.7, 22, .9],
      [12.1, 22, .9],
      [12.1, 19.3, .5],
      [9.9, 19.3, .5],
      [9.9, 22, .9],
      [7.3, 22, .9],
      [7.3, 19.4, 1],
      [6.4, 16.8, 2],
      [6.1, 13.8, .7],
      [4.8, 17.4, 1],
      [2.8, 16.5, 1],
      [4.6, 11.8, 1.4],
      [6.3, 10.6, .8],
      [5.5, 6.8, 2.2],
      [7.2, 3.2, 2.2]
    ];
    const body = s => P(bodyPts, R(s, 1));
    const limbs = J(
      s => P(bodyPts.slice(3, 9), R(s, 1)),
      s => P(bodyPts.slice(10, 14), R(s, 1)),
      s => P(bodyPts.slice(14, 18), R(s, 1)),
      s => P(bodyPts.slice(19, 24), R(s, 1))
    );
    const face = dot(11, 7.6, 3);
    const eyes = J(dot(9.9, 7.5, .55), dot(12.1, 7.5, .55));
    add('muse-character', 'muse-character, muse, plush, mascot, figure, ai, chatbot, assistant, logo',
      { line: body, body, boldWidth: 2.2, solid: body, cuts: [{ d: face }], tone: 1 },
      { tone: 1, style: 'line', fill: (s, b) => b ? limbs(s) : '' },
      { tone: 2, style: 'line', line: face, boldWidth: 1.5 },
      { tone: 2, style: 'line', fill: eyes },
      { tone: 2, style: 'solid', solid: eyes });
  }
}
