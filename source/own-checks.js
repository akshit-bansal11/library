/* Status & security, Controls, Files (file-* & folder-* badges), and badged object variants. */
{
  const DUO = ['duotone', 'tritone'];
  const R = (s, r) => s ? 0 : r;
  const g = (d, s, b) => typeof d === 'function' ? d(s, b) : d;
  const J = (...a) => (s, b) => a.map(d => g(d, s, b)).join('');
  const rc = (x, y, X, Y, r = 1.5) => s => box(x, y, X, Y, R(s, r));
  const pl = (pts, r = 1, closed = true) => s => P(pts, R(s, r), closed);
  const op = (pts, r = 1) => s => P(pts, R(s, r), false);
  const dot = (x, y, r) => s => s ? box(n(x - r), n(y - r), n(x + r), n(y + r)) : C(x, y, r);
  /* Outline of a thick open polyline, closed polygon with no overlaps for evenodd cuts. */
  const fat = (pts, w = 1.6) => s => {
    const h = w / 2, side = k => pts.map((p, i) => {
      const u = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
      const a = i ? u(pts[i - 1], p) : u(p, pts[i + 1]), b = i < pts.length - 1 ? u(p, pts[i + 1]) : a;
      const na = [-a[1], a[0]], nb = [-b[1], b[0]], m = k * h / Math.max(1 + na[0] * nb[0] + na[1] * nb[1], .5);
      return [n(p[0] + (na[0] + nb[0]) * m), n(p[1] + (na[1] + nb[1]) * m)];
    });
    return P([...side(1), ...side(-1).reverse()], R(s, Math.min(h, .5)));
  };
  /* Clean 12-point zero-overlap X polygon centered at (cx, cy). */
  const crossPoly = (cx, cy, u, w = 1.8) => {
    const p = w / (2 * Math.SQRT2), c = 2 * p;
    const pts = [
      [0, -c], [u - p, -u - p], [u + p, -u + p],
      [c, 0], [u + p, u - p], [u - p, u + p],
      [0, c], [-u + p, u + p], [-u - p, u - p],
      [-c, 0], [-u - p, -u + p], [-u + p, -u - p]
    ].map(([dx, dy]) => [n(cx + dx), n(cy + dy)]);
    return s => P(pts, R(s, .3));
  };
  /* Clean 12-point zero-overlap + polygon centered at (cx, cy). */
  const plusPoly = (cx, cy, u, w = 1.9) => {
    const h = w / 2;
    const pts = [
      [cx - h, cy - u], [cx + h, cy - u], [cx + h, cy - h],
      [cx + u, cy - h], [cx + u, cy + h], [cx + h, cy + h],
      [cx + h, cy + u], [cx - h, cy + u], [cx - h, cy + h],
      [cx - u, cy + h], [cx - u, cy - h], [cx - h, cy - h]
    ].map(([x, y]) => [n(x), n(y)]);
    return s => P(pts, R(s, .3));
  };
  const checkPts = (cx, cy, sc = 1) => [
    [n(cx - 3.6 * sc), n(cy + .15 * sc)],
    [n(cx - 1.1 * sc), n(cy + 2.65 * sc)],
    [n(cx + 3.6 * sc), n(cy - 2.35 * sc)]
  ];
  const crossLines = (cx, cy, u) => J(L([n(cx - u), n(cy - u)], [n(cx + u), n(cy + u)]), L([n(cx + u), n(cy - u)], [n(cx - u), n(cy + u)]));
  const regPoly = (cx, cy, r, sides, startDeg = -90, rad = 1.25) => s => P(Array.from({ length: sides }, (_, i) => {
    const a = (startDeg + i * 360 / sides) * Math.PI / 180;
    return [n(cx + r * Math.cos(a)), n(cy + r * Math.sin(a))];
  }), R(s, rad));
  /* Scalloped seal rosette with `lobes` smooth circular outer lobes or sharp star teeth. */
  const seal = (cx, cy, ro, ri, lobes = 10) => s => {
    if (s) {
      return P(Array.from({ length: lobes * 2 }, (_, i) => {
        const a = (-90 + i * 180 / lobes) * Math.PI / 180, rad = i % 2 ? ri : ro;
        return [n(cx + rad * Math.cos(a)), n(cy + rad * Math.sin(a))];
      }), 0);
    }
    const rv = 7.65, rl = 2.4;
    const pts = Array.from({ length: lobes }, (_, i) => {
      const a = (-90 + i * 360 / lobes) * Math.PI / 180;
      return [n(cx + rv * Math.cos(a)), n(cy + rv * Math.sin(a))];
    });
    return `M${pts[0][0]} ${pts[0][1]}` + pts.slice(1).concat([pts[0]]).map(p => `A${rl} ${rl} 0 0 1 ${p[0]} ${p[1]}`).join('') + 'Z';
  };
  const shell = (d, cuts = [], o = {}) => ({ line: d, body: d, solid: d, cuts, ...o });
  const bar = (d, o = {}, w = 2.25) => ({ tone: 2, line: d, solid: d, width: w, ...o });
  const add = (name, keys, ...parts) => icon({ name, src: 'own', keys, parts: parts.flat(Infinity) });

  /* ===== Shared bottom-right badge helper ===== */
  /* Center (17.75, 17.75), glyph ~7-8 wide, cutout radius 5.0 (1.5+ clear gap around glyphs). */
  const BX = 17.75, BY = 17.75;
  const starPts = (cx, cy, ro, ri) => Array.from({ length: 10 }, (_, i) => {
    const a = (-90 + i * 36) * Math.PI / 180, rad = i % 2 ? ri : ro;
    return [n(cx + rad * Math.cos(a)), n(cy + rad * Math.sin(a))];
  });
  const gearPoly = (cx, cy, ro = 3.5, ri = 2.45, teeth = 6) => s => P(Array.from({ length: teeth * 4 }, (_, i) => {
    const tooth = Math.floor(i / 4), k = i % 4;
    const base = tooth * (360 / teeth) - 90;
    const off = [-14, -7, 7, 14][k];
    const a = (base + off) * Math.PI / 180, rad = (k === 1 || k === 2) ? ro : ri;
    return [n(cx + rad * Math.cos(a)), n(cy + rad * Math.sin(a))];
  }), R(s, .28));
  const heartPath = (cx, cy, sc = 1) => s => s
    ? `M${cx} ${n(cy + 3.1 * sc)}L${n(cx - 3.2 * sc)} ${n(cy - .1 * sc)}V${n(cy - 1.3 * sc)}L${n(cx - 1.6 * sc)} ${n(cy - 2.9 * sc)}L${cx} ${n(cy - 1.3 * sc)}L${n(cx + 1.6 * sc)} ${n(cy - 2.9 * sc)}L${n(cx + 3.2 * sc)} ${n(cy - 1.3 * sc)}V${n(cy - .1 * sc)}Z`
    : `M${cx} ${n(cy + 3.2 * sc)}C${n(cx - 3.9 * sc)} ${n(cy + .4 * sc)} ${n(cx - 4.1 * sc)} ${n(cy - 3.2 * sc)} ${n(cx - 1.6 * sc)} ${n(cy - 2.8 * sc)}C${n(cx - .6 * sc)} ${n(cy - 2.6 * sc)} ${cx} ${n(cy - 1.45 * sc)} ${cx} ${n(cy - 1.45 * sc)}C${cx} ${n(cy - 1.45 * sc)} ${n(cx + .6 * sc)} ${n(cy - 2.6 * sc)} ${n(cx + 1.6 * sc)} ${n(cy - 2.8 * sc)}C${n(cx + 4.1 * sc)} ${n(cy - 3.2 * sc)} ${n(cx + 3.9 * sc)} ${n(cy + .4 * sc)} ${cx} ${n(cy + 3.2 * sc)}Z`;

  /* Returns tone-2 parts for any of the 15 badge actions at (cx, cy). */
  const badgeParts = (action, cx = BX, cy = BY) => {
    switch (action) {
      case 'plus': return [
        { tone: 2, style: 'line', line: J(L([cx - 3.1, cy], [cx + 3.1, cy]), L([cx, cy - 3.1], [cx, cy + 3.1])) },
        { tone: 2, style: 'solid', solid: plusPoly(cx, cy, 3.35, 1.9) }
      ];
      case 'minus': return [
        { tone: 2, style: 'line', line: L([cx - 3.1, cy], [cx + 3.1, cy]) },
        { tone: 2, style: 'solid', solid: rc(cx - 3.35, cy - .95, cx + 3.35, cy + .95, .95) }
      ];
      case 'check': return [
        { tone: 2, style: 'line', line: op(checkPts(cx, cy, .94), .5) },
        { tone: 2, style: 'solid', solid: fat(checkPts(cx, cy, .94), 1.9) }
      ];
      case 'x': return [
        { tone: 2, style: 'line', line: crossLines(cx, cy, 2.55) },
        { tone: 2, style: 'solid', solid: crossPoly(cx, cy, 2.75, 1.85) }
      ];
      case 'lock': {
        const by0 = n(cy - .35), by1 = n(cy + 3.25), sc = n(cy - 1.45);
        const lockShape = s => s
          ? `M${n(cx - 2.05)} ${by0}V${n(cy - 3.5)}H${n(cx + 2.05)}V${by0}H${n(cx + 2.85)}V${by1}H${n(cx - 2.85)}V${by0}ZM${n(cx - 1)} ${by0}V${n(cy - 2.45)}H${n(cx + 1)}V${by0}Z${box(n(cx - .72), n(cy + .73), n(cx + .72), n(cy + 2.17))}`
          : `M${n(cx - 2.05)} ${by0}V${sc}A2.05 2.05 0 0 1 ${n(cx + 2.05)} ${sc}V${by0}Q${n(cx + 2.85)} ${by0} ${n(cx + 2.85)} ${n(by0 + .8)}V${n(by1 - .8)}Q${n(cx + 2.85)} ${by1} ${n(cx + 2.05)} ${by1}H${n(cx - 2.05)}Q${n(cx - 2.85)} ${by1} ${n(cx - 2.85)} ${n(by1 - .8)}V${n(by0 + .8)}Q${n(cx - 2.85)} ${by0} ${n(cx - 2.05)} ${by0}ZM${n(cx - 1)} ${by0}V${sc}A1 1 0 0 1 ${n(cx + 1)} ${sc}V${by0}Z${C(cx, n(cy + 1.45), .72)}`;
        return [
          { tone: 2, style: 'line', fill: lockShape },
          { tone: 2, style: 'solid', solid: lockShape }
        ];
      }
      case 'search': {
        const lx = n(cx - .85), ly = n(cy - .85);
        const lens = C(lx, ly, 2.25);
        const hnd = L([n(lx + 1.65), n(ly + 1.65)], [n(cx + 3.05), n(cy + 3.05)]);
        return [
          { tone: 2, style: 'line', line: lens },
          { tone: 2, style: 'line', line: hnd },
          { tone: 2, style: 'solid', solid: J(C(lx, ly, 2.8), C(lx, ly, 1.35)) },
          { tone: 2, style: 'solid', solid: hnd, width: 1.65 }
        ];
      }
      case 'share': {
        const p0 = [n(cx - 2.15), cy], p1 = [n(cx + 2), n(cy - 2.25)], p2 = [n(cx + 2), n(cy + 2.25)];
        const lk = J(L(p0, p1), L(p0, p2));
        return [
          { tone: 2, style: 'line', line: (s, b) => b ? '' : lk(s) },
          { tone: 2, style: 'line', fill: (s, b) => b ? fat([p0, p1], 1.2)(s) : '' },
          { tone: 2, style: 'line', fill: (s, b) => b ? fat([p0, p2], 1.2)(s) : '' },
          ...[p0, p1, p2].map(([x, y]) => ({ tone: 2, style: 'line', fill: (s, b) => dot(x, y, b ? 1.5 : 1.15)(s) })),
          { tone: 2, style: 'solid', solid: lk, width: 1.3 },
          ...[p0, p1, p2].map(([x, y]) => ({ tone: 2, style: 'solid', solid: dot(x, y, 1.25) }))
        ];
      }
      case 'sync': {
        const pt = (r, deg) => [n(cx + r * Math.cos(deg * Math.PI / 180)), n(cy + r * Math.sin(deg * Math.PI / 180))];
        const arc = (r, a, b) => { const p = pt(r, a), q = pt(r, b); return `M${p[0]} ${p[1]}A${r} ${r} 0 0 1 ${q[0]} ${q[1]}`; };
        const band = (a, b, ro = 3.65, ri = 2.25) => {
          const p0 = pt(ro, a), p1 = pt(ro, b), q1 = pt(ri, b), q0 = pt(ri, a);
          return `M${p0[0]} ${p0[1]}A${ro} ${ro} 0 0 1 ${p1[0]} ${p1[1]}L${q1[0]} ${q1[1]}A${ri} ${ri} 0 0 0 ${q0[0]} ${q0[1]}Z`;
        };
        const a1 = arc(2.95, 195, 305), a2 = arc(2.95, 15, 125);
        const b1 = band(195, 305), b2 = band(15, 125);
        const t1 = pl([[n(cx + 2.76), n(cy - 1.42)], [n(cx + .57), n(cy - 1.77)], [n(cx + 2.41), n(cy - 3.61)]], .2);
        const t2 = pl([[n(cx - 2.76), n(cy + 1.42)], [n(cx - .57), n(cy + 1.77)], [n(cx - 2.41), n(cy + 3.61)]], .2);
        return [
          { tone: 2, style: 'line', line: (s, b) => b ? '' : a1 + a2 },
          { tone: 2, style: 'line', fill: (s, b) => b ? b1 + b2 : '' },
          { tone: 2, style: 'line', fill: J(t1, t2) },
          { tone: 2, style: 'solid', solid: a1 + a2, width: 1.4 },
          { tone: 2, style: 'solid', solid: J(t1, t2) }
        ];
      }
      case 'warning': {
        const warn = J(
          pl([[cx, n(cy - 3.1)], [n(cx + 3.4), n(cy + 2.75)], [n(cx - 3.4), n(cy + 2.75)]], .6),
          rc(cx - .5, cy - .9, cx + .5, cy + .75, .45),
          dot(cx, cy + 1.75, .52)
        );
        return [
          { tone: 2, style: 'line', fill: warn },
          { tone: 2, style: 'solid', solid: warn }
        ];
      }
      case 'heart': {
        const h = heartPath(cx, cy, 1);
        return [{ tone: 2, style: 'line', fill: h }, { tone: 2, style: 'solid', solid: h }];
      }
      case 'star': {
        const st = pl(starPts(cx, cy, 3.25, 1.4), .35);
        return [{ tone: 2, style: 'line', fill: st }, { tone: 2, style: 'solid', solid: st }];
      }
      case 'user': {
        const head = dot(cx, n(cy - 1.85), 1.45);
        const bodyS = s => s
          ? `M${n(cx - 3.1)} ${n(cy + 3.2)}V${n(cy + .6)}H${n(cx + 3.1)}V${n(cy + 3.2)}Z`
          : `M${n(cx - 3.1)} ${n(cy + 3.2)}Q${n(cx - 3.1)} ${n(cy + .6)} ${cx} ${n(cy + .6)}Q${n(cx + 3.1)} ${n(cy + .6)} ${n(cx + 3.1)} ${n(cy + 3.2)}Z`;
        return [
          { tone: 2, style: 'line', fill: J(head, bodyS) },
          { tone: 2, style: 'solid', solid: J(head, bodyS) }
        ];
      }
      case 'clock': {
        const face = C(cx, cy, 3.15);
        const hands = op([[cx, n(cy - 1.55)], [cx, cy], [n(cx + 1.35), n(cy + .8)]], .15);
        const disc = J(C(cx, cy, 3.4), fat([[cx, n(cy - 1.6)], [cx, cy], [n(cx + 1.4), n(cy + .85)]], 1.1));
        return [
          { tone: 2, style: 'line', line: (s, b) => b ? '' : face + hands(s) },
          { tone: 2, style: 'line', fill: (s, b) => b ? disc(s) : '' },
          { tone: 2, style: 'solid', solid: disc }
        ];
      }
      case 'key': {
        const hx = n(cx - 1.75);
        const keyShape = s => s
          ? `M${n(hx - 1.85)} ${n(cy - 1.85)}H${n(hx + 1.85)}V${n(cy - .7)}H${n(cx + 3.25)}V${n(cy + .7)}H${n(cx + 3.05)}V${n(cy + 1.9)}H${n(cx + 1.85)}V${n(cy + .7)}H${n(hx + 1.85)}V${n(cy + 1.85)}H${n(hx - 1.85)}Z${box(n(hx - .78), n(cy - .78), n(hx + .78), n(cy + .78))}`
          : `M${n(hx + 1.712)} ${n(cy - .7)}H${n(cx + 2.95)}Q${n(cx + 3.25)} ${n(cy - .7)} ${n(cx + 3.25)} ${n(cy - .4)}V${n(cy + .4)}Q${n(cx + 3.25)} ${n(cy + .7)} ${n(cx + 3.05)} ${n(cy + .7)}V${n(cy + 1.6)}Q${n(cx + 3.05)} ${n(cy + 1.9)} ${n(cx + 2.75)} ${n(cy + 1.9)}H${n(cx + 2.15)}Q${n(cx + 1.85)} ${n(cy + 1.9)} ${n(cx + 1.85)} ${n(cy + 1.6)}V${n(cy + .7)}H${n(hx + 1.712)}A1.85 1.85 0 1 1 ${n(hx + 1.712)} ${n(cy - .7)}Z${C(hx, cy, .78)}`;
        return [
          { tone: 2, style: 'line', fill: keyShape },
          { tone: 2, style: 'solid', solid: keyShape }
        ];
      }
      case 'settings': {
        const gear = gearPoly(cx, cy, 3.45, 2.45, 6);
        const hole = C(cx, cy, 1.15);
        return [
          { tone: 2, style: 'line', fill: J(gear, hole) },
          { tone: 2, style: 'solid', solid: J(gear, hole) }
        ];
      }
    }
  };

  /* Helper that builds any badged icon from a host object descriptor + action name. */
  const badged = (name, keys, hostParts, action) => add(name, keys, hostParts, badgeParts(action));

  /* ===== Host objects (existing outlines with bottom-right cutout around 17.75,17.75 r=5.0) ===== */

  /* file (existing: 4.75..19.25 x 2.75..21.25, fold 13.5,8.5) */
  const fileHost = [
    {
      line: op([[19.25, 11.25], [19.25, 8.75], [13.25, 2.75], [4.75, 2.75], [4.75, 21.25], [11.25, 21.25]], 2.25),
      body: pl([[4.75, 2.75], [13.25, 2.75], [19.25, 8.75], [19.25, 12.75], [12.75, 12.75], [12.75, 21.25], [4.75, 21.25]], 2),
      solid: s => s
        ? 'M4 2H12.5V9.5H20V12.75H12.75V22H4Z'
        : 'M7 2H12.5V8.5Q12.5 9.5 13.5 9.5H20V13.285A5 5 0 0 0 15.116 22H7Q4 22 4 19V5Q4 2 7 2Z',
      tone: 1
    },
    { tone: 2, style: 'line', line: op([[13.5, 2.78], [13.5, 8.5], [19.22, 8.5]], .75) },
    { tone: 2, style: 'solid', solid: s => s ? 'M14 2L20 8H14Z' : 'M14 3Q14 2.25 14.53 2.78L19.22 7.47Q19.75 8 19 8H14.75Q14 8 14 7.25Z' }
  ];

  /* folder (existing: 2.75..21.25 x 4.75..19.25, tab to 10.25,6.25) */
  const folderHost = [
    {
      line: op([[21.25, 10.75], [21.25, 7.75], [11.5, 7.75], [9, 4.75], [2.75, 4.75], [2.75, 19.25], [11.25, 19.25]], 1.75),
      body: pl([[2.75, 4.75], [9, 4.75], [11.5, 7.75], [21.25, 7.75], [21.25, 12.75], [12.75, 12.75], [12.75, 19.25], [2.75, 19.25]], 1.75),
      solid: s => s
        ? 'M2.75 4.75H9L11.5 7.75H21.25V12.75H12.75V19.25H2.75ZM2.75 9.8H21.25V11H2.75Z'
        : 'M4.75 4.75H7Q9 4.75 10.25 6.25Q11.5 7.75 13.5 7.75H19.25Q21.25 7.75 21.25 9.75V14.179A5 5 0 0 0 12.98 19.25H4.75Q2.75 19.25 2.75 17.25V6.75Q2.75 4.75 4.75 4.75ZM2.75 9.8H21.25V11H2.75Z',
      tone: 1
    },
    { tone: 1, style: 'line', line: L([2.75, 10.75], [21.25, 10.75]) }
  ];

  /* clipboard (existing: board 4.5..19.5 x 4.25..21.75, clip 9..15 x 2..6.25) */
  const clipboardHost = [
    {
      line: op([[19.5, 11.25], [19.5, 4.25], [4.5, 4.25], [4.5, 21.75], [11.25, 21.75]], 2.25),
      body: pl([[4.5, 4.25], [19.5, 4.25], [19.5, 12.75], [12.75, 12.75], [12.75, 21.75], [4.5, 21.75]], 2.25),
      solid: s => s
        ? 'M4.5 4.25H7.5V8H16.5V4.25H19.5V12.75H12.75V21.75H4.5Z'
        : 'M7 4.25H7.5V6.5Q7.5 8 9 8H15Q16.5 8 16.5 6.5V4.25H17Q19.5 4.25 19.5 6.75V13.066A5 5 0 0 0 14.75 21.75H7Q4.5 21.75 4.5 19.25V6.75Q4.5 4.25 7 4.25Z',
      cuts: [{ d: rc(8, 9.75, 15.75, 11.4, .8) }, { d: rc(8, 14.1, 11.25, 15.75, .8) }],
      tone: 1
    },
    { line: rc(9, 2, 15, 6.25, 1.5), body: rc(9, 2, 15, 6.25, 1.5), solid: rc(9, 2, 15, 6.25, 1.5), tone: 2 },
    { tone: 1, style: 'line', line: J(L([8.5, 10.6], [15.25, 10.6]), L([8.5, 14.95], [10.75, 14.95])) }
  ];

  /* message (existing: bubble 2.75..21.25 x 3.75..17, tail 6.5,20.5) */
  const messageHost = [
    {
      line: s => s
        ? 'M21.25 11.25V3.75H2.75V17H6.5V20.5L11.25 17'
        : 'M21.25 11.25V6.75Q21.25 3.75 18.25 3.75H5.75Q2.75 3.75 2.75 6.75V14Q2.75 17 5.5 17Q6.5 17 6.5 18V20Q6.5 20.5 6.91 20.213L10.681 17.573Q11.2 17.15 11.5 17',
      body: s => s
        ? 'M2.75 3.75H21.25V12.75H12.75V17H11.5L6.5 20.5V17H2.75Z'
        : 'M5.75 3.75H18.25Q21.25 3.75 21.25 6.75V14.179A5 5 0 0 0 12.807 17H12.5Q11.5 17 10.681 17.573L6.91 20.213Q6.5 20.5 6.5 20V18Q6.5 17 5.5 17H4.625Q2.75 17 2.75 14V6.75Q2.75 3.75 5.75 3.75Z',
      solid: s => s
        ? 'M1.75 2.75H22.25V12.75H12.75V18H11.5L5.5 21.75V18H1.75Z'
        : 'M5.75 2.75H18.25Q22.25 2.75 22.25 6.75V14.179A5 5 0 0 0 12.807 18H12.5Q11.5 18 10.681 18.573L5.924 21.735Q5.5 22 5.5 21.5V19Q5.5 18 4.5 18H3.625Q1.75 18 1.75 14V6.75Q1.75 2.75 5.75 2.75Z',
      cuts: [{ d: rc(6.5, 7.25, 17.5, 9, .85) }, { d: rc(6.5, 11.75, 11.25, 13.5, .85) }],
      tone: 1
    },
    { tone: 1, style: 'line', line: J(L([7, 8.25], [17, 8.25]), L([7, 12.6], [10.75, 12.6])) }
  ];

  /* mail (existing: envelope 3.8..20.2 x 6.5..18.5) */
  const mailHost = [
    {
      line: op([[20.2, 11.25], [20.2, 6.5], [3.8, 6.5], [3.8, 18.5], [11.25, 18.5]], 2.25),
      body: pl([[3.8, 6.5], [20.2, 6.5], [20.2, 12.75], [12.75, 12.75], [12.75, 18.5], [3.8, 18.5]], 2.25),
      solid: s => s
        ? 'M3 5.8H21V12.75H12.75V19.2H3ZM4 6.5L12 13.2L20 6.5V8.9L12 15.6L4 8.9Z'
        : 'M5.5 5.8H18.5Q21 5.8 21 8.3V13.391A5 5 0 0 0 12.807 19.2H5.5Q3 19.2 3 16.7V8.3Q3 5.8 5.5 5.8ZM4 6.3L12 13L20 6.3V8.9L12 15.6L4 8.9Z',
      tone: 1
    },
    { tone: 1, style: 'line', line: 'M4.441 7.111L12 13.2L19.559 7.111' }
  ];

  /* cart (existing: handle + basket 5.5..20.75 x 7..15.5, left wheel 9,20) */
  const cartHost = [
    {
      line: 'M2 3L3.5 3Q4.5 3 4.733 3.972L7.323 14.764',
      solid: 'M2 3L3.5 3Q4.5 3 4.733 3.972L7.5 15.5',
      width: 2,
      tone: 1
    },
    {
      line: s => s
        ? 'M11.25 15.5H7.244L5.506 7H20.718L19.6 10.75'
        : 'M11.25 15.5H8.5Q7.5 15.5 7.244 14.533L5.506 7.967Q5.25 7 6.25 7H20Q21 7 20.718 7.959L19.85 10.9',
      body: pl([[5.5, 7], [20.75, 7], [19.4, 12.75], [12.75, 12.75], [12.75, 15.5], [7.25, 15.5]], 1),
      solid: s => s
        ? 'M5.506 7H20.718L19.25 12.95H12.75V15.5H7.244Z'
        : 'M6.25 7H20Q21 7 20.718 7.959L19.25 12.95A5 5 0 0 0 13.285 15.5H8.5Q7.5 15.5 7.244 14.533L5.506 7.967Q5.25 7 6.25 7Z',
      tone: 1
    },
    { line: C(9, 20, 1.5), body: C(9, 20, 1.5), solid: C(9, 20, 2.05), tone: 1 }
  ];

  /* cloud (existing outline with bottom-right cutout around 17.75,17.75 r=5.0) */
  const cloudHost = [
    {
      line: s => s
        ? 'M11.25 19H2.5V14.5C2.496 13.389 2.903 12.316 3.64 11.486C4.378 10.656 5.396 10.127 6.5 10C7.532 7.483 10.129 5.976 12.827 6.327C15.525 6.679 17.648 8.802 18 11.5Q19.1 11.45 20 12'
        : 'M11.25 19H7C4.517 19.134 2.395 17.232 2.257 14.75C2.119 12.267 4.018 10.142 6.5 10C7.532 7.483 10.129 5.976 12.827 6.327C15.525 6.679 17.648 8.802 18 11.5Q19 11.7 19.8 12.4',
      body: s => s
        ? 'M2.5 19V14.5C2.496 13.389 2.903 12.316 3.64 11.486C4.378 10.656 5.396 10.127 6.5 10C7.532 7.483 10.129 5.976 12.827 6.327C15.525 6.679 17.648 8.802 18 11.5Q19.3 11.5 20.4 12.75H12.75V19Z'
        : 'M7 19C4.517 19.134 2.395 17.232 2.257 14.75C2.119 12.267 4.018 10.142 6.5 10C7.532 7.483 10.129 5.976 12.827 6.327C15.525 6.679 17.648 8.802 18 11.5Q19.3 11.9 20.1 13.05A5 5 0 0 0 12.909 19Z',
      solid: s => s
        ? 'M2.5 19V14.5C2.496 13.389 2.903 12.316 3.64 11.486C4.378 10.656 5.396 10.127 6.5 10C7.532 7.483 10.129 5.976 12.827 6.327C15.525 6.679 17.648 8.802 18 11.5Q19.3 11.5 20.4 12.75H12.75V19Z'
        : 'M7 19C4.517 19.134 2.395 17.232 2.257 14.75C2.119 12.267 4.018 10.142 6.5 10C7.532 7.483 10.129 5.976 12.827 6.327C15.525 6.679 17.648 8.802 18 11.5Q19.3 11.9 20.1 13.05A5 5 0 0 0 12.909 19Z',
      tone: 1
    },
    { tone: 1, style: 'line', line: 'M9 11.75A3.5 3.5 0 0 1 12 9.25' }
  ];

  /* phone (existing: 6.5..17.5 x 2.75..21.25) */
  const phoneHost = [
    {
      line: op([[17.5, 11.25], [17.5, 2.75], [6.5, 2.75], [6.5, 21.25], [11.25, 21.25]], 2.75),
      body: pl([[6.5, 2.75], [17.5, 2.75], [17.5, 12.75], [12.75, 12.75], [12.75, 21.25], [6.5, 21.25]], 2.5),
      solid: s => s
        ? 'M5.75 2H18.25V12.75H12.75V22H5.75Z'
        : 'M9.5 2H14.5Q18.25 2 18.25 5.75V12.78A5 5 0 0 0 14.179 22H9.5Q5.75 22 5.75 18.25V5.75Q5.75 2 9.5 2Z',
      cuts: [{ d: rc(8.25, 17.55, 11.25, 18.95, .7) }],
      tone: 1
    },
    { tone: 1, style: 'line', line: L([9.25, 18.25], [11.25, 18.25]) }
  ];

  /* ===== B1. Category: Status and security (18 icons; shield-x skipped) ===== */

  /* ban: circle with one slash from top-left to bottom-right */
  {
    const ring = C(12, 12, 9.25);
    const slash = L([5.46, 5.46], [18.54, 18.54]);
    /* two D-shaped holes either side of diagonal band (no overlap!) */
    const d1 = 'M6.05 7.95A7.2 7.2 0 0 0 16.05 17.95Z';
    const d2 = 'M7.95 6.05A7.2 7.2 0 0 1 17.95 16.05Z';
    const solidSlash = 'M5.252 7.152L7.152 5.252L18.748 16.848L16.848 18.748Z';
    add('ban', 'ban, block, forbid, prohibit, stop, deny, restrict, disabled, no',
      { line: ring, body: ring, solid: J(C(12, 12, 9.75), d1, d2), tone: 1 },
      { tone: 2, style: 'line', line: slash },
      { tone: 2, style: 'solid', solid: solidSlash });
  }

  /* check-circle */
  {
    const ring = C(12, 12, 9.25);
    const tk = checkPts(12, 12.1, 1.15);
    add('check-circle', 'check, circle, done, success, ok, verified, approve, complete, tick',
      shell(ring, [{ d: fat(tk, 2.2) }]),
      { tone: 2, style: 'line', line: op(tk, .6) },
      { tone: 2, tones: DUO, style: 'solid', solid: fat(tk, 2.2) });
  }

  /* check-square */
  {
    const sq = rc(3.25, 3.25, 20.75, 20.75, 3);
    const tk = checkPts(12, 12.1, 1.15);
    add('check-square', 'check, square, checkbox, done, task, complete, ok, approve, tick',
      shell(sq, [{ d: fat(tk, 2.2) }]),
      { tone: 2, style: 'line', line: op(tk, .6) },
      { tone: 2, tones: DUO, style: 'solid', solid: fat(tk, 2.2) });
  }

  /* check-double */
  {
    const c1Pts = [[2.5, 12.5], [7.25, 17.25], [15.75, 8.75]];
    const c1 = op(c1Pts, .6);
    const c2 = op([[11.25, 15.25], [13.25, 17.25], [21.5, 9]], .6);
    const s1 = fat(c1Pts, 2.1);
    const s2 = fat([[11.25, 15.25], [13.25, 17.25], [21.5, 9]], 2.1);
    /* Filled tick matching stroke width (engine.js passes bold only, so thin shares 1.5 with line). */
    const c1Body = (s, b) => {
      const h = (b ? 2.5 : 1.5) / 2, e = n(h / Math.SQRT2), d = n(h * Math.SQRT2);
      const [a, m, c] = c1Pts;
      if (s) return P([
        [n(a[0] + e), n(a[1] - e)], [m[0], n(m[1] - d)], [n(c[0] - e), n(c[1] - e)],
        [n(c[0] + e), n(c[1] + e)], [m[0], n(m[1] + d)], [n(a[0] - e), n(a[1] + e)]
      ], 0);
      return `M${n(a[0] + e)} ${n(a[1] - e)}L${m[0]} ${n(m[1] - d)}L${n(c[0] - e)} ${n(c[1] - e)}` +
        `A${h} ${h} 0 0 1 ${n(c[0] + e)} ${n(c[1] + e)}L${n(m[0] + e)} ${n(m[1] + e)}` +
        `A${h} ${h} 0 0 1 ${n(m[0] - e)} ${n(m[1] + e)}L${n(a[0] - e)} ${n(a[1] + e)}` +
        `A${h} ${h} 0 0 1 ${n(a[0] + e)} ${n(a[1] - e)}Z`;
    };
    add('check-double', 'check, double, read, seen, delivered, message, confirm, done, ticks',
      { tone: 1, tones: ['normal'], style: 'line', line: c1 },
      { tone: 1, tones: ['duotone'], style: 'line', body: c1Body },
      { tone: 2, style: 'line', line: c2 },
      { tone: 1, style: 'solid', solid: s1 },
      { tone: 2, style: 'solid', solid: s2 });
  }

  /* check-badge & x-badge (scalloped seal) */
  {
    const bd = seal(12, 12, 9.65, 7.85, 10);
    const tk = checkPts(12, 12.1, 1.05);
    add('check-badge', 'check, badge, verified, seal, official, certified, authentic, approve, trust',
      shell(bd, [{ d: fat(tk, 2.1) }]),
      { tone: 2, style: 'line', line: op(tk, .6) },
      { tone: 2, tones: DUO, style: 'solid', solid: fat(tk, 2.1) });
    add('x-badge', 'x, badge, close, invalid, unverified, seal, reject, fail, error',
      shell(bd, [{ d: crossPoly(12, 12, 3.35, 2.05) }]),
      { tone: 2, style: 'line', line: crossLines(12, 12, 3.1) },
      { tone: 2, tones: DUO, style: 'solid', solid: crossPoly(12, 12, 3.35, 2.05) });
  }

  /* check-hexagon */
  {
    const hx = regPoly(12, 12, 9.6, 6, -90, 1.5);
    const tk = checkPts(12, 12.1, 1.05);
    add('check-hexagon', 'check, hexagon, ok, done, verified, approve, status, pass, tick',
      shell(hx, [{ d: fat(tk, 2.1) }]),
      { tone: 2, style: 'line', line: op(tk, .6) },
      { tone: 2, tones: DUO, style: 'solid', solid: fat(tk, 2.1) });
  }

  /* x-octagon */
  {
    const oc = regPoly(12, 12, 9.8, 8, -67.5, 1.25);
    add('x-octagon', 'x, octagon, stop, error, close, fail, danger, alert, cancel',
      shell(oc, [{ d: crossPoly(12, 12, 3.45, 2.1) }]),
      { tone: 2, style: 'line', line: crossLines(12, 12, 3.2) },
      { tone: 2, tones: DUO, style: 'solid', solid: crossPoly(12, 12, 3.45, 2.1) });
  }

  /* check-dashed & x-dashed (8-dash circle ring, large gaps in bold) */
  {
    const dashArcs = Array.from({ length: 8 }, (_, i) => {
      const a0 = (i * 45 - 10) * Math.PI / 180, a1 = (i * 45 + 10) * Math.PI / 180;
      const r = 9.25;
      return `M${n(12 + r * Math.cos(a0))} ${n(12 + r * Math.sin(a0))}A${r} ${r} 0 0 1 ${n(12 + r * Math.cos(a1))} ${n(12 + r * Math.sin(a1))}`;
    }).join('');
    const solidDashes = Array.from({ length: 8 }, (_, i) => {
      const a0 = (i * 45 - 11) * Math.PI / 180, a1 = (i * 45 + 11) * Math.PI / 180;
      const ro = 10.25, ri = 8.15;
      return `M${n(12 + ro * Math.cos(a0))} ${n(12 + ro * Math.sin(a0))}A${ro} ${ro} 0 0 1 ${n(12 + ro * Math.cos(a1))} ${n(12 + ro * Math.sin(a1))}L${n(12 + ri * Math.cos(a1))} ${n(12 + ri * Math.sin(a1))}A${ri} ${ri} 0 0 0 ${n(12 + ri * Math.cos(a0))} ${n(12 + ri * Math.sin(a0))}Z`;
    }).join('');
    const tk = checkPts(12, 12.1, 1.05);
    add('check-dashed', 'check, dashed, pending, outline, circle, draft, verify, progress, done',
      { body: C(12, 12, 9.25), style: 'line' },
      { tone: 1, style: 'line', line: dashArcs },
      { tone: 1, style: 'solid', solid: solidDashes },
      { tone: 2, style: 'line', line: op(tk, .6) },
      { tone: 2, style: 'solid', solid: fat(tk, 2.1) });
    add('x-dashed', 'x, dashed, close, pending, outline, circle, cancel, clear, dismiss',
      { body: C(12, 12, 9.25), style: 'line' },
      { tone: 1, style: 'line', line: dashArcs },
      { tone: 1, style: 'solid', solid: solidDashes },
      { tone: 2, style: 'line', line: crossLines(12, 12, 3.1) },
      { tone: 2, style: 'solid', solid: crossPoly(12, 12, 3.35, 2.05) });
  }

  /* check-brush (single tapering brush stroke) */
  {
    const stroke = s => s
      ? 'M3.25 13.5L5.5 11.25L9.5 14.5L19.25 5.75L19.9 6.5L9.5 19.25Z'
      : 'M3.2 13.4Q2.6 12.5 3.6 11.6Q4.6 10.7 5.7 11.6L9.4 14.7Q14.2 10 19.6 5.6Q20.2 5.15 19.8 5.8Q14.4 12.6 10.6 18.4Q9.6 19.8 8.2 18.4Z';
    add('check-brush', 'check, brush, paint, hand, stroke, tick, ink, done, marker',
      { line: stroke, body: stroke, solid: stroke, tone: 1 });
  }

  /* x-brush (two tapering brush strokes forming a crisp X) */
  {
    const b1 = s => s
      ? 'M4.5 5.25L6.75 3.5L19.75 19L17.5 20.5Z'
      : 'M4.6 5.4Q3.9 4.5 4.9 3.7Q5.9 2.9 6.8 3.9Q13.2 10.5 19.6 18.8Q20.1 19.5 19.3 19.9Q18.4 20.5 17.6 19.7Q11.2 12.8 4.6 5.4Z';
    const b2 = s => s
      ? 'M19.5 5.25L17.25 3.5L4.25 19L6.5 20.5Z'
      : 'M19.4 5.4Q20.1 4.5 19.1 3.7Q18.1 2.9 17.2 3.9Q10.8 10.5 4.4 18.8Q3.9 19.5 4.7 19.9Q5.6 20.5 6.4 19.7Q12.8 12.8 19.4 5.4Z';
    add('x-brush', 'x, brush, paint, cross, stroke, ink, close, cancel, marker',
      { line: (s, b) => b ? '' : b1(s), body: b1, solid: b1, tone: 1 },
      { style: 'line', tones: ['normal'], fill: (s, b) => b ? b1(s) : '', tone: 1 },
      { line: (s, b) => b ? '' : b2(s), fill: (s, b) => b ? b2(s) : '', body: b2, solid: b2, tone: 2 });
  }

  /* list-checks & list-x */
  {
    const rows = [5, 12, 19];
    const bars = rows.map(y => L([11.75, y], [21, y]));
    const sBars = rows.map(y => rc(11.5, y - 1, 21.25, y + 1, 1));
    /* Filled bar matching stroke width (engine.js passes bold only, so thin shares 1.5 with line). */
    const barBody = y => (s, b) => {
      const h = (b ? 2.5 : 1.5) / 2;
      return box(s ? 11.75 : n(11.75 - h), n(y - h), s ? 21 : n(21 + h), n(y + h), R(s, h));
    };
    add('list-checks', 'list, checks, todo, checklist, tasks, done, items, complete, bullets',
      ...bars.map(d => ({ tone: 1, tones: ['normal'], style: 'line', line: d })),
      ...rows.map(y => ({ tone: 1, tones: ['duotone'], style: 'line', body: barBody(y) })),
      ...sBars.map(d => ({ tone: 1, style: 'solid', solid: d })),
      ...rows.map(y => ({ tone: 2, style: 'line', line: (s, b) => b ? '' : op([[3.5, y], [4.9, y + 1.1], [7.7, y - 1.2]], .4)(s), fill: (s, b) => b ? fat([[3.5, y], [4.9, y + 1.15], [7.8, y - 1.35]], 1.3)(s) : '' })),
      ...rows.map(y => ({ tone: 2, style: 'solid', solid: fat([[3.5, y], [4.9, y + 1.15], [7.8, y - 1.35]], 1.3) })));
    add('list-x', 'list, x, tasks, reject, cancel, fail, items, clear, remove',
      ...bars.map(d => ({ tone: 1, tones: ['normal'], style: 'line', line: d })),
      ...rows.map(y => ({ tone: 1, tones: ['duotone'], style: 'line', body: barBody(y) })),
      ...sBars.map(d => ({ tone: 1, style: 'solid', solid: d })),
      ...rows.map(y => ({ tone: 2, style: 'line', line: (s, b) => b ? '' : crossLines(5.5, y, 1.25)(s), fill: (s, b) => b ? crossPoly(5.5, y, 1.5, 1.3)(s) : '' })),
      ...rows.map(y => ({ tone: 2, style: 'solid', solid: crossPoly(5.5, y, 1.5, 1.3) })));
  }

  /* lock-check & lock-x (existing lock outline) */
  {
    const lb = rc(4.6, 10.7, 19.4, 20.5, 2.3);
    const lsb = rc(4, 10, 20, 21, 2.4);
    const shL = 'M8 10.7V8.2A4 4 0 0 1 16 8.2V10.7';
    const shS = 'M6.6 11V8.2A5.4 5.4 0 0 1 17.4 8.2V11H15V8.2A3 3 0 0 0 9 8.2V11Z';
    const tk = checkPts(12, 15.6, .88);
    add('lock-check', 'lock, check, secure, verified, protected, safe, privacy, encrypted, ok',
      { line: lb, body: lb, solid: lsb, cuts: [{ d: fat(tk, 1.85) }], tone: 1 },
      { tone: 2, style: 'line', line: shL },
      { tone: 2, style: 'solid', solid: shS },
      { tone: 2, style: 'line', line: op(tk, .5) },
      { tone: 2, tones: DUO, style: 'solid', solid: fat(tk, 1.85) });
    add('lock-x', 'lock, x, blocked, error, denied, locked, security, fail, unauthorized',
      { line: lb, body: lb, solid: lsb, cuts: [{ d: crossPoly(12, 15.6, 2.65, 1.75) }], tone: 1 },
      { tone: 2, style: 'line', line: shL },
      { tone: 2, style: 'solid', solid: shS },
      { tone: 2, style: 'line', line: crossLines(12, 15.6, 2.45) },
      { tone: 2, tones: DUO, style: 'solid', solid: crossPoly(12, 15.6, 2.65, 1.75) });
  }

  /* bell-check & bell-x (existing bell outline) */
  {
    const bbL = 'M5.5 16.2Q7 14.5 7 11V9.8A5 5 0 0 1 17 9.8V11Q17 14.5 18.5 16.2Z';
    const bbS = 'M4.7 16.6Q6.5 14.8 6.5 11V9.7A5.5 5.5 0 0 1 17.5 9.7V11Q17.5 14.8 19.3 16.6V18H4.7Z';
    const clL = 'M9.3 19Q12 21.6 14.7 19';
    const clS = 'M8.7 18.5H15.3Q14.7 21.3 12 21.3Q9.3 21.3 8.7 18.5Z';
    const tk = checkPts(12, 11.4, .82);
    add('bell-check', 'bell, check, notification, alert, done, read, confirm, muted, ok',
      { line: bbL, body: bbL, solid: bbS, cuts: [{ d: fat(tk, 1.75) }], tone: 1 },
      { tone: 2, style: 'line', line: clL },
      { tone: 2, style: 'solid', solid: clS },
      { tone: 2, style: 'line', line: op(tk, .45) },
      { tone: 2, tones: DUO, style: 'solid', solid: fat(tk, 1.75) });
    add('bell-x', 'bell, x, notification, mute, dismiss, silence, off, alert, cancel',
      { line: bbL, body: bbL, solid: bbS, cuts: [{ d: crossPoly(12, 11.4, 2.45, 1.65) }], tone: 1 },
      { tone: 2, style: 'line', line: clL },
      { tone: 2, style: 'solid', solid: clS },
      { tone: 2, style: 'line', line: crossLines(12, 11.4, 2.3) },
      { tone: 2, tones: DUO, style: 'solid', solid: crossPoly(12, 11.4, 2.45, 1.65) });
  }

  /* ===== B2. Category: Controls (4 icons) ===== */

  /* search-check & search-x (existing search outline) */
  {
    const lensL = C(10.25, 10.25, 7);
    const lensS = C(10.25, 10.25, 8);
    const hnd = L([15.2, 15.2], [20.75, 20.75]);
    const tk = checkPts(10.25, 10.35, .86);
    add('search-check', 'search, check, found, match, filter, verify, ok, lookup, find',
      { line: lensL, body: lensL, solid: lensS, cuts: [{ d: fat(tk, 1.85) }], tone: 1 },
      { tone: 1, line: hnd, solid: hnd, width: 3 },
      { tone: 2, style: 'line', line: op(tk, .5) },
      { tone: 2, tones: DUO, style: 'solid', solid: fat(tk, 1.85) });
    add('search-x', 'search, x, clear, no results, reset, close, filter, cancel, find',
      { line: lensL, body: lensL, solid: lensS, cuts: [{ d: crossPoly(10.25, 10.35, 2.75, 1.8) }], tone: 1 },
      { tone: 1, line: hnd, solid: hnd, width: 3 },
      { tone: 2, style: 'line', line: crossLines(10.25, 10.35, 2.55) },
      { tone: 2, tones: DUO, style: 'solid', solid: crossPoly(10.25, 10.35, 2.75, 1.8) });
  }

  /* log-out (door frame open to the right, arrow leaving) */
  {
    const frame = op([[11.5, 3.5], [3.75, 3.5], [3.75, 20.5], [11.5, 20.5]], 2);
    const backing = rc(3.75, 3.5, 11.5, 20.5, 2);
    const shaft = L([9.5, 12], [20, 12]);
    const head = op([[16.25, 8], [20.25, 12], [16.25, 16]], .6);
    const arrSolid = pl([[9, 10.85], [16.5, 10.85], [16.5, 7.75], [21, 12], [16.5, 16.25], [16.5, 13.15], [9, 13.15]], .45);
    add('log-out', 'log-out, logout, sign-out, exit, leave, door, arrow, account, close',
      { line: frame, body: backing, solid: frame, width: 2.5, tone: 1 },
      { tone: 2, style: 'line', line: shaft },
      { tone: 2, style: 'line', line: head },
      { tone: 2, style: 'solid', solid: arrSolid });
  }

  /* log-in (door frame open to the left, arrow entering) */
  {
    const frame = op([[12.5, 3.5], [20.25, 3.5], [20.25, 20.5], [12.5, 20.5]], 2);
    const backing = rc(12.5, 3.5, 20.25, 20.5, 2);
    const shaft = L([3.5, 12], [14.25, 12]);
    const head = op([[10.5, 8], [14.5, 12], [10.5, 16]], .6);
    const arrSolid = pl([[3, 10.85], [10.75, 10.85], [10.75, 7.75], [15.25, 12], [10.75, 16.25], [10.75, 13.15], [3, 13.15]], .45);
    add('log-in', 'log-in, login, sign-in, enter, access, door, arrow, account, open',
      { line: frame, body: backing, solid: frame, width: 2.5, tone: 1 },
      { tone: 2, style: 'line', line: shaft },
      { tone: 2, style: 'line', line: head },
      { tone: 2, style: 'solid', solid: arrSolid });
  }

  /* ===== B3. Category: Files (15 file-* + 15 folder-*) ===== */

  const ACTIONS = [
    ['plus', 'add, new, create, insert, more, append'],
    ['minus', 'remove, delete, subtract, less, drop, take'],
    ['check', 'done, ok, verified, approve, complete, tick'],
    ['x', 'close, delete, cancel, error, invalid, reject'],
    ['lock', 'secure, private, protected, encrypted, safe, restrict'],
    ['search', 'find, lookup, inspect, filter, scan, query'],
    ['share', 'send, export, link, publish, collaborate, forward'],
    ['sync', 'refresh, update, reload, cloud, backup, repeat'],
    ['warning', 'alert, caution, issue, problem, attention, error'],
    ['heart', 'favorite, like, love, save, bookmark, star'],
    ['star', 'favorite, rate, featured, important, bookmark, highlight'],
    ['user', 'owner, person, profile, account, member, assigned'],
    ['clock', 'time, recent, history, schedule, pending, late'],
    ['key', 'access, password, unlock, permission, credential, secret'],
    ['settings', 'config, options, gear, preferences, edit, setup']
  ];
  for (const [act, words] of ACTIONS) {
    badged(`file-${act}`, `file, document, page, ${words}`, fileHost, act);
    badged(`folder-${act}`, `folder, directory, group, ${words}`, folderHost, act);
  }

  /* ===== B4. Other badged objects (skipped: calendar-check, calendar-x, clipboard-check, cloud-check, user-check, user-x) ===== */

  badged('clipboard-x', 'clipboard, x, cancel, clear, invalid, paste, reject, error, remove', clipboardHost, 'x');
  badged('message-check', 'message, chat, check, delivered, read, sent, done, ok, reply', messageHost, 'check');
  badged('message-x', 'message, chat, x, fail, undelivered, blocked, close, error, delete', messageHost, 'x');
  badged('mail-check', 'mail, email, check, delivered, read, sent, verified, inbox, ok', mailHost, 'check');
  badged('mail-x', 'mail, email, x, bounce, failed, blocked, spam, error, delete', mailHost, 'x');
  badged('cart-check', 'cart, shopping, check, order, checkout, paid, bought, done, confirm', cartHost, 'check');
  badged('cart-x', 'cart, shopping, x, cancel, empty, remove, failed, out-of-stock, close', cartHost, 'x');
  badged('cloud-x', 'cloud, x, error, offline, disconnected, failed, sync, cancel, missing', cloudHost, 'x');
  badged('phone-check', 'phone, check, verified, connected, call, answered, done, mobile, ok', phoneHost, 'check');
  badged('phone-x', 'phone, x, missed, blocked, disconnected, offline, error, mobile, close', phoneHost, 'x');
}
