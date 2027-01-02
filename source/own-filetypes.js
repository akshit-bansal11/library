/* File types: upper page with folded corner and the extension below in capital letters. */
{
  const nz = v => { const r = +v.toFixed(3); return r === 0 ? 0 : r; };
  const f = v => nz(v);
  const pt = (x, y) => `${f(x)} ${f(y)}`;
  /* Deduplicated P wrapper so zero-length segments never produce NaN. */
  const dedup = pts => pts.filter((p, i) => {
    if (!i) return true;
    const q = pts[i - 1];
    return Math.hypot(p[0] - q[0], p[1] - q[1]) > 1e-3;
  });
  const poly = (pts, r = 0, closed = true) => {
    const clean = dedup(pts);
    if (closed && clean.length > 1 && Math.hypot(clean[0][0] - clean[clean.length - 1][0], clean[0][1] - clean[clean.length - 1][1]) <= 1e-3) clean.pop();
    return P(clean, r, closed);
  };
  const Q = (pts, r = 0, closed = true) => s => poly(pts, s ? 0 : r, closed);
  const B = (x, y, X, Y, r = 0) => s => box(x, y, X, Y, s ? 0 : Math.max(0, Math.min(r, (X - x) / 2, (Y - y) / 2)));
  const rr = (x, y, X, Y, r) => box(x, y, X, Y, Math.max(0, Math.min(r, (X - x) / 2, (Y - y) / 2)));
  const pathPts = (pts, closed = true) =>
    pts.map((p, i) => (i ? 'L' : 'M') + pt(p[0], p[1])).join('') + (closed ? 'Z' : '');

  /* Exact line-offset / intersection helpers for diagonal solid glyphs. */
  const unit = (a, b) => {
    const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1;
    return [dx / l, dy / l];
  };
  const perp = u => [-u[1], u[0]];
  const off = (a, b, d) => {
    const u = unit(a, b), p = perp(u);
    return [[a[0] + p[0] * d, a[1] + p[1] * d], u];
  };
  const ix = (p, u, q, v) => {
    const c = u[0] * v[1] - u[1] * v[0];
    if (Math.abs(c) < 1e-6) return p;
    const t = ((q[0] - p[0]) * v[1] - (q[1] - p[1]) * v[0]) / c;
    return [p[0] + u[0] * t, p[1] + u[1] * t];
  };
  const ixY = (p, u, Y) => Math.abs(u[1]) < 1e-6 ? [p[0], Y] : [p[0] + u[0] * (Y - p[1]) / u[1], Y];
  const ixX = (p, u, X) => Math.abs(u[0]) < 1e-6 ? [X, p[1]] : [X, p[1] + u[1] * (X - p[0]) / u[0]];

  /* Vertical cell metrics: centreline y 15.1..20.9 (height 5.8, centred on y 18).
     Ink sits at 14.3..21.7 in solid (1.3 bar top & bottom of 13..23 label),
     14.05..21.95 in bold (gap 1.30 below page bottom at 12.75), 14.35..21.65 in line, 14.6..21.4 in thin. */
  const Y0 = 15.1, H = 5.8, Y1 = Y0 + H, YM = Y0 + H / 2;
  const GAP = 2.2, MAX_W = 18.4, SOLID_H = 0.8;
  const charW = ch => ch === 'I' ? 0 : (ch === 'M' || ch === 'W') ? 4.4 : 3.2;

  /* Line stroke alphabet (A-Z, 0-9) in normalized u,v in [0..1]. */
  function lineGlyph(ch, x0, w, sharp) {
    const x = u => x0 + u * w;
    const y = v => Y0 + v * H;
    const pt2 = (u, v) => pt(x(u), y(v));
    const ln = (...p) => poly(p.map(([u, v]) => [x(u), y(v)]), 0, false);
    const oval = () => sharp
      ? rr(x(0), y(0), x(1), y(1), 0)
      : rr(x(0), y(0), x(1), y(1), Math.min(w / 2, H / 2));
    switch (ch) {
      case 'A': return sharp
        ? ln([0, 1], [0, 0], [1, 0], [1, 1]) + ln([0, 0.56], [1, 0.56])
        : ln([0, 1], [0.5, 0], [1, 1]) + ln([0.16, 0.68], [0.84, 0.68]);
      case 'B': return sharp
        ? ln([0, 1], [0, 0], [0.85, 0], [0.85, 0.48], [0, 0.48]) + ln([0.85, 0.48], [1, 0.48], [1, 1], [0, 1])
        : `M${pt2(0, 1)}V${f(y(0))}H${f(x(0.55))}C${pt2(1, 0)} ${pt2(1, 0.48)} ${pt2(0.55, 0.48)}H${f(x(0))}M${pt2(0.55, 0.48)}C${pt2(1.12, 0.48)} ${pt2(1.12, 1)} ${pt2(0.55, 1)}H${f(x(0))}`;
      case 'C': return sharp
        ? ln([1, 0], [0, 0], [0, 1], [1, 1])
        : `M${pt2(1, 0.16)}A${f(w * 0.56)} ${f(H * 0.52)} 0 1 0 ${pt2(1, 0.84)}`;
      case 'D': return sharp
        ? poly([[x(0), y(0)], [x(0.65), y(0)], [x(1), y(0.28)], [x(1), y(0.72)], [x(0.65), y(1)], [x(0), y(1)]], 0)
        : `M${pt2(0, 0)}H${f(x(0.35))}C${pt2(1.15, 0)} ${pt2(1.15, 1)} ${pt2(0.35, 1)}H${f(x(0))}Z`;
      case 'E': return ln([1, 0], [0, 0], [0, 1], [1, 1]) + ln([0, 0.5], [0.78, 0.5]);
      case 'F': return ln([1, 0], [0, 0], [0, 1]) + ln([0, 0.5], [0.78, 0.5]);
      case 'G': return sharp
        ? ln([1, 0], [0, 0], [0, 1], [1, 1], [1, 0.5], [0.5, 0.5])
        : `M${pt2(1, 0.16)}A${f(w * 0.56)} ${f(H * 0.52)} 0 1 0 ${pt2(1, 0.84)}V${f(y(0.52))}H${f(x(0.52))}`;
      case 'H': return ln([0, 0], [0, 1]) + ln([1, 0], [1, 1]) + ln([0, 0.5], [1, 0.5]);
      case 'I': return ln([0.5, 0], [0.5, 1]);
      case 'J': return sharp
        ? ln([0.92, 0], [0.92, 1], [0, 1], [0, 0.72])
        : `M${pt2(0.92, 0)}V${f(y(0.68))}C${pt2(0.92, 1.08)} ${pt2(0, 1.08)} ${pt2(0, 0.72)}`;
      case 'K': return ln([0, 0], [0, 1]) + ln([0.95, 0], [0, 0.5]) + ln([0.38, 0.3], [1, 1]);
      case 'L': return ln([0, 0], [0, 1], [1, 1]);
      case 'M': return sharp
        ? ln([0, 1], [0, 0], [1, 0], [1, 1]) + ln([0.5, 0], [0.5, 0.6])
        : ln([0, 1], [0, 0], [0.5, 0.52], [1, 0], [1, 1]);
      case 'N': return sharp
        ? ln([0, 1], [0, 0], [0.25, 0], [0.75, 1], [1, 1], [1, 0])
        : ln([0, 1], [0, 0], [1, 1], [1, 0]);
      case 'O': return oval();
      case 'P': return sharp
        ? ln([0, 1], [0, 0], [1, 0], [1, 0.54], [0, 0.54])
        : `M${pt2(0, 1)}V${f(y(0))}H${f(x(0.52))}C${pt2(1.12, 0)} ${pt2(1.12, 0.54)} ${pt2(0.52, 0.54)}H${f(x(0))}`;
      case 'Q': return oval() + ln([0.58, 0.72], [1, 1]);
      case 'R': return sharp
        ? ln([0, 1], [0, 0], [1, 0], [1, 0.54], [0, 0.54]) + ln([0.52, 0.54], [1, 1])
        : `M${pt2(0, 1)}V${f(y(0))}H${f(x(0.52))}C${pt2(1.12, 0)} ${pt2(1.12, 0.54)} ${pt2(0.52, 0.54)}H${f(x(0))}M${pt2(0.52, 0.54)}L${pt2(1, 1)}`;
      case 'S': return sharp
        ? ln([1, 0], [0, 0], [0, 0.48], [1, 0.48], [1, 1], [0, 1])
        : `M${pt2(0.95, 0.12)}C${pt2(0.75, -0.04)} ${pt2(0.02, -0.04)} ${pt2(0.02, 0.24)}C${pt2(0.02, 0.5)} ${pt2(0.98, 0.48)} ${pt2(0.98, 0.75)}C${pt2(0.98, 1.04)} ${pt2(0.25, 1.04)} ${pt2(0.05, 0.88)}`;
      case 'T': return ln([0, 0], [1, 0]) + ln([0.5, 0], [0.5, 1]);
      case 'U': return sharp
        ? ln([0, 0], [0, 1], [1, 1], [1, 0])
        : `M${pt2(0, 0)}V${f(y(0.62))}C${pt2(0, 1.1)} ${pt2(1, 1.1)} ${pt2(1, 0.62)}V${f(y(0))}`;
      case 'V': return sharp
        ? ln([0, 0], [0.36, 1], [0.64, 1], [1, 0])
        : ln([0, 0], [0.5, 1], [1, 0]);
      case 'W': return sharp
        ? ln([0, 0], [0, 1], [1, 1], [1, 0]) + ln([0.5, 0.4], [0.5, 1])
        : ln([0, 0], [0.22, 1], [0.5, 0.46], [0.78, 1], [1, 0]);
      case 'X': return ln([0, 0], [1, 1]) + ln([1, 0], [0, 1]);
      case 'Y': return sharp
        ? ln([0, 0], [0, 0.48], [1, 0.48], [1, 0]) + ln([0.5, 0.48], [0.5, 1])
        : ln([0, 0], [0.5, 0.52], [1, 0]) + ln([0.5, 0.52], [0.5, 1]);
      case 'Z': return ln([0, 0], [1, 0], [0, 1], [1, 1]);
      case '0': return oval();
      case '1': return ln([0.18, 0.22], [0.56, 0], [0.56, 1]) + ln([0.15, 1], [0.95, 1]);
      case '2': return sharp
        ? ln([0, 0], [1, 0], [1, 0.48], [0, 0.48], [0, 1], [1, 1])
        : `M${pt2(0.04, 0.22)}C${pt2(0.08, -0.05)} ${pt2(0.96, -0.05)} ${pt2(0.96, 0.24)}C${pt2(0.96, 0.46)} ${pt2(0.42, 0.66)} ${pt2(0.04, 1)}H${f(x(1))}`;
      case '3': return sharp
        ? ln([0, 0], [1, 0], [1, 1], [0, 1]) + ln([0.2, 0.5], [1, 0.5])
        : `M${pt2(0.06, 0.14)}C${pt2(0.2, -0.04)} ${pt2(0.96, -0.04)} ${pt2(0.96, 0.24)}C${pt2(0.96, 0.48)} ${pt2(0.65, 0.5)} ${pt2(0.38, 0.5)}C${pt2(0.65, 0.5)} ${pt2(1, 0.52)} ${pt2(1, 0.76)}C${pt2(1, 1.04)} ${pt2(0.2, 1.04)} ${pt2(0.04, 0.86)}`;
      case '4': return sharp
        ? ln([0, 0], [0, 0.6], [1, 0.6]) + ln([0.75, 0], [0.75, 1])
        : ln([0.76, 1], [0.76, 0], [0, 0.68], [1, 0.68]);
      case '5': return sharp
        ? ln([1, 0], [0, 0], [0, 0.46], [1, 0.46], [1, 1], [0, 1])
        : `M${pt2(0.96, 0)}H${f(x(0.04))}V${f(y(0.46))}H${f(x(0.5))}C${pt2(1.12, 0.46)} ${pt2(1.12, 1)} ${pt2(0.5, 1)}C${pt2(0.2, 1)} ${pt2(0.08, 0.94)} ${pt2(0.04, 0.88)}`;
      case '6': return sharp
        ? ln([1, 0], [0, 0], [0, 1], [1, 1], [1, 0.48], [0, 0.48])
        : `M${pt2(0.92, 0.08)}C${pt2(0.68, -0.04)} ${pt2(0, -0.04)} ${pt2(0, 0.5)}V${f(y(0.72))}C${pt2(0, 1.08)} ${pt2(1, 1.08)} ${pt2(1, 0.72)}C${pt2(1, 0.4)} ${pt2(0.02, 0.4)} ${pt2(0.02, 0.72)}`;
      case '7': return ln([0, 0], [1, 0], [0.3, 1]);
      case '8': return sharp
        ? rr(x(0), y(0), x(1), y(1), 0) + ln([0, 0.5], [1, 0.5])
        : `M${pt2(0.5, 0.48)}C${pt2(-0.08, 0.48)} ${pt2(-0.08, 0)} ${pt2(0.5, 0)}C${pt2(1.08, 0)} ${pt2(1.08, 0.48)} ${pt2(0.5, 0.48)}C${pt2(-0.14, 0.48)} ${pt2(-0.14, 1)} ${pt2(0.5, 1)}C${pt2(1.14, 1)} ${pt2(1.14, 0.48)} ${pt2(0.5, 0.48)}Z`;
      case '9': return sharp
        ? ln([0, 1], [1, 1], [1, 0], [0, 0], [0, 0.52], [1, 0.52])
        : `M${pt2(0.08, 0.92)}C${pt2(0.32, 1.04)} ${pt2(1, 1.04)} ${pt2(1, 0.5)}V${f(y(0.28))}C${pt2(1, -0.08)} ${pt2(0, -0.08)} ${pt2(0, 0.28)}C${pt2(0, 0.6)} ${pt2(0.98, 0.6)} ${pt2(0.98, 0.28)}`;
    }
    return '';
  }

  /* Clean non-overlapping closed contours for solid evenodd cut-outs (no masks needed).
     Each glyph stays strictly inside [x0-h, x0+w+h] x [Y0-h, Y1+h] = [lx, rx] x [14.3, 21.7]. */
  function solidGlyph(ch, x0, w, sharp) {
    const h = SOLID_H, sw = h * 2;
    const x1 = x0 + w, mx = (x0 + x1) / 2;
    const lx = x0 - h, rx = x1 + h, ty = Y0 - h, by = Y1 + h;
    const W = rx - lx, Ht = by - ty;
    const r = k => sharp ? 0 : k;
    /* Optical stroke weights for 3-bar glyphs (E, F, B, 8, 6, 9, 3, S) so counters stay open. */
    const t = 1.4, v = Math.min(1.4, W * 0.31);
    const b1 = ty + t, m0 = YM - t / 2, m1 = YM + t / 2, b2 = by - t;

    const pillOut = () => rr(lx, ty, rx, by, r(Math.min(W / 2, Ht / 2)));
    const pillHole = () => rr(lx + v, b1, rx - v, b2, r(Math.min((W - 2 * v) / 2, (Ht - 2 * t) / 2)));

    switch (ch) {
      case 'I': return rr(lx, ty, rx, by, r(0.35));
      case 'O':
      case '0': return pillOut() + pillHole();
      case 'L': return poly([
        [lx, ty], [lx + v, ty], [lx + v, b2], [rx, b2], [rx, by], [lx, by]
      ], r(0.35));
      case 'T': return poly([
        [lx, ty], [rx, ty], [rx, b1], [mx + h, b1], [mx + h, by], [mx - h, by], [mx - h, b1], [lx, b1]
      ], r(0.3));
      case 'H': return poly([
        [lx, ty], [lx + v, ty], [lx + v, m0], [rx - v, m0], [rx - v, ty], [rx, ty],
        [rx, by], [rx - v, by], [rx - v, m1], [lx + v, m1], [lx + v, by], [lx, by]
      ], r(0.3));
      case 'E': return poly([
        [lx, ty], [rx, ty], [rx, b1], [lx + v, b1], [lx + v, m0], [rx - 0.35, m0],
        [rx - 0.35, m1], [lx + v, m1], [lx + v, b2], [rx, b2], [rx, by], [lx, by]
      ], r(0.3));
      case 'F': return poly([
        [lx, ty], [rx, ty], [rx, b1], [lx + v, b1], [lx + v, m0], [rx - 0.35, m0],
        [rx - 0.35, m1], [lx + v, m1], [lx + v, by], [lx, by]
      ], r(0.3));
      case 'C': return sharp
        ? poly([
          [lx, ty], [rx, ty], [rx, b1], [lx + v, b1], [lx + v, b2], [rx, b2], [rx, by], [lx, by]
        ], 0)
        : poly([
          [lx, ty, 2.2], [rx, ty, 0.55], [rx, b1, 0.55], [lx + v, b1, 0.9],
          [lx + v, b2, 0.9], [rx, b2, 0.55], [rx, by, 0.55], [lx, by, 2.2]
        ], 0.5);
      case 'U': return sharp
        ? poly([
          [lx, ty], [lx + v, ty], [lx + v, b2], [rx - v, b2], [rx - v, ty], [rx, ty], [rx, by], [lx, by]
        ], 0)
        : poly([
          [lx, ty, 0.35], [lx + v, ty, 0.35], [lx + v, b2, 0.9], [rx - v, b2, 0.9],
          [rx - v, ty, 0.35], [rx, ty, 0.35], [rx, by, 2.2], [lx, by, 2.2]
        ], 0.35);
      case 'J': return sharp
        ? poly([
          [rx - v, ty], [rx, ty], [rx, by], [lx, by], [lx, b2 - 0.5], [lx + v, b2 - 0.5], [lx + v, b2], [rx - v, b2]
        ], 0)
        : poly([
          [rx - v, ty, 0.35], [rx, ty, 0.35], [rx, by, 2.2], [lx, by, 2.0],
          [lx, b2 - 0.5, 0.35], [lx + v, b2 - 0.5, 0.35], [lx + v, b2, 0.85], [rx - v, b2, 0.85]
        ], 0.35);
      case 'G': {
        const gy = m0 + 0.1;
        return sharp
          ? poly([
            [lx, ty], [rx, ty], [rx, b1], [lx + v, b1], [lx + v, b2], [rx - v, b2],
            [rx - v, gy + t], [mx, gy + t], [mx, gy], [rx, gy], [rx, by], [lx, by]
          ], 0)
          : poly([
            [lx, ty, 2.2], [rx, ty, 0.55], [rx, b1, 0.55], [lx + v, b1, 0.9],
            [lx + v, b2, 0.9], [rx - v, b2, 0.85], [rx - v, gy + t, 0.25], [mx, gy + t, 0.45],
            [mx, gy, 0.45], [rx, gy, 0.45], [rx, by, 1.8], [lx, by, 2.2]
          ], 0.35);
      }
      case 'D': {
        const ro = r(Math.min(W * 0.52, Ht / 2)), ri = r(Math.min((W - 2 * v) * 0.52, (Ht - 2 * t) / 2));
        return poly([[lx, ty, r(0.35)], [rx, ty, ro], [rx, by, ro], [lx, by, r(0.35)]], 0.35) +
          poly([[lx + v, b1, 0], [rx - v, b1, ri], [rx - v, b2, ri], [lx + v, b2, 0]], 0);
      }
      case 'P': {
        const py = m1 + 0.1;
        const ro = r(Math.min(W * 0.46, (py - ty) / 2));
        const ri = r(Math.min((W - 2 * v) * 0.42, (py - ty - 2 * t) / 2));
        return poly([
          [lx, ty, r(0.35)], [rx, ty, ro], [rx, py, ro], [lx + v, py, 0], [lx + v, by, r(0.35)], [lx, by, r(0.35)]
        ], 0.35) + rr(lx + v, b1, rx - v, py - t, ri);
      }
      case 'B': {
        const ru = rx - 0.18;
        const outer = sharp
          ? pathPts([[lx, ty], [ru, ty], [ru, YM], [rx, YM], [rx, by], [lx, by]])
          : `M${pt(lx, ty)}H${f(ru - 1.45)}Q${pt(ru, ty)} ${pt(ru, ty + 1.85)}Q${pt(ru, YM)} ${pt(ru - 0.72, YM)}Q${pt(rx, YM)} ${pt(rx, YM + 1.85)}Q${pt(rx, by)} ${pt(rx - 1.45, by)}H${f(lx)}Z`;
        const h1 = rr(lx + v, b1, ru - v, m0, r(0.7));
        const h2 = rr(lx + v, m1, rx - v, b2, r(0.75));
        return outer + h1 + h2;
      }
      case 'R': {
        const py = m1 + 0.1;
        const ro = r(Math.min(W * 0.44, (py - ty) / 2));
        const ri = r(Math.min((W - 2 * v) * 0.42, (py - ty - 2 * t) / 2));
        const legX = Math.max(lx + v + 0.2, mx - 0.15);
        return poly([
          [lx, ty, r(0.35)], [rx, ty, ro], [rx, py, Math.min(ro, 1.3)],
          [rx - 0.85, py, 0], [rx, by, r(0.3)], [rx - v, by, r(0.3)],
          [legX, py, 0], [lx + v, py, 0], [lx + v, by, r(0.3)], [lx, by, r(0.3)]
        ], 0.3) + rr(lx + v, b1, rx - v, py - t, ri);
      }
      case 'Q': {
        const qx = rx - 0.95;
        return sharp
          ? poly([[lx, ty], [rx, ty], [rx, by], [lx, by]], 0) + rr(lx + v, b1, rx - v, b2, 0)
          : poly([
            [lx, ty, 2.2], [rx, ty, 2.2], [rx, by - 0.9, 1.2], [rx + 0.1, by, 0.35],
            [qx, by, 0.35], [qx - 0.3, by - 0.08, 0.6], [lx, by, 2.2]
          ], 0.35) + rr(lx + v, b1, rx - v, b2, r(0.95));
      }
      case 'S': {
        const rrS = r(0.95), riS = r(0.5);
        return poly([
          [lx, ty, r(1.6)], [rx, ty, r(0.55)], [rx, b1, r(0.55)], [lx + v, b1, riS],
          [lx + v, m0, riS], [rx, m0, r(1.6)], [rx, by, r(1.6)], [lx, by, r(0.55)],
          [lx, b2, r(0.55)], [rx - v, b2, riS], [rx - v, m1, riS], [lx, m1, rrS]
        ], 0.35);
      }
      case '3': {
        const rr3 = r(1.5), ri3 = r(0.55);
        return sharp
          ? poly([
            [lx, ty], [rx, ty], [rx, by], [lx, by], [lx, b2], [rx - v, b2],
            [rx - v, m1], [lx + 0.5, m1], [lx + 0.5, m0], [rx - v, m0], [rx - v, b1], [lx, b1]
          ], 0)
          : poly([
            [lx, ty, 0.45], [rx, ty, rr3], [rx, m0 + 0.25, 0.9], [rx - 0.55, YM, 0.2],
            [rx, m1 - 0.25, 0.9], [rx, by, rr3], [lx, by, 0.45], [lx, b2, 0.45],
            [rx - v, b2, ri3], [rx - v, m1, ri3], [lx + 0.75, m1, 0.45],
            [lx + 0.75, m0, 0.45], [rx - v, m0, ri3], [rx - v, b1, ri3], [lx, b1, 0.45]
          ], 0.35);
      }
      case '5': {
        const ri5 = r(0.55);
        return poly([
          [lx, ty, r(0.35)], [rx, ty, r(0.35)], [rx, b1, r(0.35)], [lx + v, b1, r(0.15)],
          [lx + v, m0, r(0.15)], [rx, m0, r(1.65)], [rx, by, r(1.65)], [lx, by, r(0.55)],
          [lx, b2, r(0.55)], [rx - v, b2, ri5], [rx - v, m1, ri5], [lx, m1, r(0.45)]
        ], 0.35);
      }
      case '6': return poly([
        [lx, ty, r(2.0)], [rx, ty, r(0.45)], [rx, b1, r(0.45)], [lx + v, b1, r(0.75)],
        [lx + v, m0, r(0.2)], [rx, m0, r(1.5)], [rx, by, r(1.8)], [lx, by, r(1.8)]
      ], 0.35) + rr(lx + v, m1, rx - v, b2, r(0.7));
      case '9': return poly([
        [lx, ty, r(1.8)], [rx, ty, r(1.8)], [rx, by, r(2.0)], [lx, by, r(0.45)],
        [lx, b2, r(0.45)], [rx - v, b2, r(0.75)], [rx - v, m1, r(0.2)], [lx, m1, r(1.5)]
      ], 0.35) + rr(lx + v, b1, rx - v, m0, r(0.7));
      case '8': {
        const outer = sharp
          ? rr(lx, ty, rx, by, 0)
          : `M${pt(lx + 1.5, ty)}H${f(rx - 1.5)}Q${pt(rx, ty)} ${pt(rx, ty + 1.85)}Q${pt(rx, YM)} ${pt(rx - 0.55, YM)}Q${pt(rx, YM)} ${pt(rx, YM + 1.85)}Q${pt(rx, by)} ${pt(rx - 1.5, by)}H${f(lx + 1.5)}Q${pt(lx, by)} ${pt(lx, YM + 1.85)}Q${pt(lx, YM)} ${pt(lx + 0.55, YM)}Q${pt(lx, YM)} ${pt(lx, ty + 1.85)}Q${pt(lx, ty)} ${pt(lx + 1.5, ty)}Z`;
        return outer + rr(lx + v, b1, rx - v, m0, r(0.7)) + rr(lx + v, m1, rx - v, b2, r(0.7));
      }
      case '1': {
        const sx = mx - h + 0.15, sX = sx + v;
        return poly([
          [lx + 0.25, ty + 1.15], [sx, ty], [sX, ty], [sX, b2], [rx, b2], [rx, by],
          [lx, by], [lx, b2], [sx, b2], [sx, ty + 1.8], [lx + 0.75, ty + 2.15]
        ], r(0.3));
      }
      case '2': return poly([
        [lx, ty, r(0.35)], [rx, ty, r(1.5)], [rx, YM + 0.15, r(1.1)],
        [lx + 1.95, b2, 0], [rx, b2, r(0.35)], [rx, by, r(0.35)],
        [lx, by, r(0.35)], [lx, b2 - 0.35, r(0.55)], [rx - 1.45, m0 - 0.3, r(0.4)],
        [rx - 1.45, b1, r(0.35)], [lx, b1, r(0.35)]
      ], 0);
      case '4': {
        const sx = rx - v, barT = Y0 + 0.64 * H - t / 2, barB = barT + t;
        const tx = Math.max(lx + v + 0.2, sx - 0.35);
        const hL = Math.max(lx + 1.1, lx + 1.35);
        const outer = poly([
          [tx, ty], [rx, ty], [rx, by], [sx, by], [sx, barB], [lx, barB], [lx, barT],
        ], r(0.3));
        const hole = poly([
          [sx, Math.min(barT - 0.9, ty + 2.2)], [sx, barT], [Math.min(sx - 0.8, hL), barT]
        ], r(0.15));
        return outer + hole;
      }
      case '7': return poly([
        [lx, ty], [rx, ty], [rx, b1], [mx + 0.35, by], [mx - 1.05, by], [rx - 1.55, b1], [lx, b1]
      ], r(0.3));
      case 'A': {
        const ft = Math.min(1.4, W * 0.32);
        const barT = Y0 + 0.60 * H, barB = barT + 1.3;
        const hw = Math.max(0.5, W * 0.145);
        return poly([
          [mx - 0.9, ty], [mx + 0.9, ty], [rx, by], [rx - ft, by],
          [mx + hw + 0.15, barB], [mx - hw - 0.15, barB], [lx + ft, by], [lx, by]
        ], r(0.3)) + poly([
          [mx, ty + 1.9], [mx + hw, barT], [mx - hw, barT]
        ], r(0.15));
      }
      case 'K': {
        const arm = Math.min(1.35, v);
        const diag1 = off([x1 - 0.2, Y0], [x0, YM], -h);
        const midX = lx + v;
        return poly([
          [lx, ty], [lx + v, ty], [lx + v, Math.min(YM - 0.45, ixX(diag1[0], diag1[1], midX)[1])],
          [rx - arm, ty], [rx, ty], [midX + 0.95, YM - 0.1], [rx, by], [rx - arm, by],
          [midX + 0.15, YM + 0.7], [lx + v, YM + 1.05], [lx + v, by], [lx, by]
        ], r(0.3));
      }
      case 'M': {
        const [dLo, uL] = off([x0, Y0], [mx, YM], h);
        const [dLi] = off([x0, Y0], [mx, YM], -h);
        const [dRo, uR] = off([mx, YM], [x1, Y0], h);
        const [dRi] = off([mx, YM], [x1, Y0], -h);
        const inL = ixX(dLo, uL, lx + sw), inR = ixX(dRo, uR, rx - sw);
        const topL = ixY(dLi, uL, ty), topR = ixY(dRi, uR, ty);
        const vTop = ix(dLi, uL, dRi, uR), vBot = ix(dLo, uL, dRo, uR);
        return poly([
          [lx, by], [lx, ty], topL, vTop, topR, [rx, ty], [rx, by],
          [rx - sw, by], [rx - sw, Math.min(by - 0.8, inR[1])],
          [mx, Math.min(by - 0.8, vBot[1])],
          [lx + sw, Math.min(by - 0.8, inL[1])], [lx + sw, by]
        ], r(0.28));
      }
      case 'W': {
        /* Clean upright W with slanted outer legs and centred inner peak. */
        const p0 = [x0, Y0], p1 = [x0 + 0.22 * w, Y1], p2 = [mx, Y0 + 0.44 * H], p3 = [x1 - 0.22 * w, Y1], p4 = [x1, Y0];
        const [o1, u1] = off(p0, p1, h), [i1] = off(p0, p1, -h);
        const [o2, u2] = off(p1, p2, h), [i2] = off(p1, p2, -h);
        const [o3, u3] = off(p2, p3, h), [i3] = off(p2, p3, -h);
        const [o4, u4] = off(p3, p4, h), [i4] = off(p3, p4, -h);
        const t1 = ixY(o1, u1, ty), t2 = ixY(i1, u1, ty);
        const t3 = ixY(o4, u4, ty), t4 = ixY(i4, u4, ty);
        const bL = ixY(o1, u1, by), bR = ixY(o4, u4, by);
        const bML = ixY(o2, u2, by), bMR = ixY(o3, u3, by);
        return poly([
          t1, t2, ix(i1, u1, i2, u2), ix(i2, u2, i3, u3), ix(i3, u3, i4, u4), t4, t3,
          bR, bMR, ix(o2, u2, o3, u3), bML, bL
        ], r(0.25));
      }
      case 'N': {
        const [dL, u] = off([x0, Y0], [x1, Y1], -h);
        const [dR] = off([x0, Y0], [x1, Y1], h);
        const tM = ixY(dL, u, ty), bM = ixY(dR, u, by);
        const jTop = ixX(dL, u, rx - sw), jBot = ixX(dR, u, lx + sw);
        return poly([
          [lx, by], [lx, ty], tM, [rx - sw, Math.min(by - 0.8, jTop[1])], [rx - sw, ty],
          [rx, ty], [rx, by], bM, [lx + sw, Math.max(ty + 0.8, jBot[1])], [lx + sw, by]
        ], r(0.3));
      }
      case 'V': {
        const [oL, uL] = off([x0, Y0], [mx, Y1], h);
        const [iL] = off([x0, Y0], [mx, Y1], -h);
        const [oR, uR] = off([mx, Y1], [x1, Y0], h);
        const [iR] = off([mx, Y1], [x1, Y0], -h);
        return poly([
          ixY(oL, uL, ty), ixY(iL, uL, ty), ix(iL, uL, iR, uR),
          ixY(iR, uR, ty), ixY(oR, uR, ty), ixY(oR, uR, by), ixY(oL, uL, by)
        ], r(0.3));
      }
      case 'X': {
        const [o1, u1] = off([x0 + 0.3, Y0], [x1 - 0.3, Y1], -h), [i1] = off([x0 + 0.3, Y0], [x1 - 0.3, Y1], h);
        const [o2, u2] = off([x1 - 0.3, Y0], [x0 + 0.3, Y1], -h), [i2] = off([x1 - 0.3, Y0], [x0 + 0.3, Y1], h);
        return poly([
          ixY(i1, u1, ty), ixY(o1, u1, ty), ix(o1, u1, i2, u2),
          ixY(i2, u2, ty), ixY(o2, u2, ty), ix(o1, u1, o2, u2),
          ixY(o1, u1, by), ixY(i1, u1, by), ix(i1, u1, o2, u2),
          ixY(o2, u2, by), ixY(i2, u2, by), ix(i1, u1, i2, u2)
        ], r(0.28));
      }
      case 'Y': {
        const pM = [mx, Y0 + 0.54 * H];
        const [oL, uL] = off([x0, Y0], pM, h), [iL] = off([x0, Y0], pM, -h);
        const [oR, uR] = off(pM, [x1, Y0], h), [iR] = off(pM, [x1, Y0], -h);
        const jL = ixX(oL, uL, mx - h), jR = ixX(oR, uR, mx + h);
        return poly([
          ixY(oL, uL, ty), ixY(iL, uL, ty), ix(iL, uL, iR, uR),
          ixY(iR, uR, ty), ixY(oR, uR, ty), [mx + h, jR[1]], [mx + h, by],
          [mx - h, by], [mx - h, jL[1]]
        ], r(0.28));
      }
      case 'Z': {
        const [dR, u] = off([x1, Y0], [x0, Y1], -h);
        const [dL] = off([x1, Y0], [x0, Y1], h);
        const rT = ixY(dR, u, b1), rB = ixY(dR, u, b2);
        const lB = ixY(dL, u, b2), lT = ixY(dL, u, b1);
        return poly([
          [lx, ty], [rx, ty], [rx, b1], rT, rB, [rx, b2], [rx, by],
          [lx, by], [lx, b2], lB, lT, [lx, b1]
        ], r(0.3));
      }
    }
    return '';
  }

  /* Layout word centred on x = 12. 1-2 letters are 1.25x wider; > max scales width (not height) to max. */
  function layout(word, gap = GAP, max = MAX_W) {
    const chars = word.toUpperCase().split('');
    const ws = chars.map(charW);
    const raw = ws.reduce((a, b) => a + b, 0) + gap * (chars.length - 1);
    const scale = chars.length <= 2 ? Math.min(1.25, max / raw) : raw > max ? max / raw : 1;
    const total = raw * scale;
    let cur = 12 - total / 2;
    return chars.map((ch, i) => {
      const w = ws[i] * scale, out = [ch, cur, w];
      cur += w + gap * scale;
      return out;
    });
  }

  /* Shared page geometry: x 4.5..19.5, top y 2, fold size 5.5 (matches files.js proportions). */
  const pageLine = Q([[4.5, 11.5], [4.5, 2], [14, 2, 0], [19.5, 7.5, 0], [19.5, 11.5]], 2, false);
  const pageBody = Q([[4.5, 11.5, 0], [4.5, 2, 2], [14, 2, 0], [19.5, 7.5, 0], [19.5, 11.5, 0]], 2, true);
  const foldLine = Q([[14, 2], [14, 7.5], [19.5, 7.5]], 1.5, false);
  const pageSolid = s => s
    ? 'M4.5 2H12.5V9H19.5V11.75H4.5Z'
    : 'M6.5 2H12.5V7.5Q12.5 9 14 9H19.5V11Q19.5 11.75 18.75 11.75H5.25Q4.5 11.75 4.5 11V4Q4.5 2 6.5 2Z';
  const flapSolid = Q([[14, 2], [19.5, 7.5], [14, 7.5]], 1, true);
  const labelBox = B(1, 13, 23, 23, 2.5);

  const addFile = (ext, keys, name = 'file-' + ext) => {
    const short = ext.length <= 3;
    const lineItems = layout(ext, short ? 2.8 : 2.5, 20.2);
    const solidItems = layout(ext);
    const lettersLine = s => lineItems.map(([ch, x0, w]) => lineGlyph(ch, x0, w, s)).join('');
    const lettersSolid = s => labelBox(s) + solidItems.map(([ch, x0, w]) => solidGlyph(ch, x0, w, s)).join('');
    icon({
      name,
      src: 'own',
      keys,
      parts: [
        { style: 'line', line: pageLine, body: pageBody, tone: 1 },
        { style: 'line', line: foldLine, tone: 2 },
        { style: 'line', line: lettersLine, tone: 2, boldWidth: short ? 1.9 : 1.6, free: true },
        { style: 'solid', solid: pageSolid, tone: 1 },
        { style: 'solid', solid: flapSolid, tone: 2 },
        { style: 'solid', solid: lettersSolid, tone: 2 }
      ]
    });
  };

  /* Data table: [extension, 9 search words] */
  const FILES = [
    ['exe', '.exe, exe, executable, program, windows, app, file, extension, format'],
    ['env', '.env, env, environment, variables, config, secrets, file, extension, format'],
    ['js', '.js, js, javascript, script, web, code, file, extension, format'],
    ['ts', '.ts, ts, typescript, typed, script, code, file, extension, format'],
    ['jsx', '.jsx, jsx, react, javascript, component, code, file, extension, format'],
    ['tsx', '.tsx, tsx, react, typescript, component, code, file, extension, format'],
    ['json', '.json, json, data, object, api, config, file, extension, format'],
    ['html', '.html, html, webpage, markup, web, document, file, extension, format'],
    ['css', '.css, css, stylesheet, styles, web, design, file, extension, format'],
    ['scss', '.scss, scss, sass, stylesheet, styles, web, file, extension, format'],
    ['md', '.md, md, markdown, readme, notes, document, file, extension, format'],
    ['py', '.py, py, python, script, code, program, file, extension, format'],
    ['java', '.java, java, jvm, source, code, class, file, extension, format'],
    ['c', '.c, c, source, code, system, language, file, extension, format'],
    ['cpp', '.cpp, cpp, c++, source, code, system, file, extension, format'],
    ['cs', '.cs, cs, csharp, dotnet, source, code, file, extension, format'],
    ['go', '.go, go, golang, source, code, server, file, extension, format'],
    ['rs', '.rs, rs, rust, source, code, system, file, extension, format'],
    ['php', '.php, php, script, web, server, code, file, extension, format'],
    ['rb', '.rb, rb, ruby, script, web, code, file, extension, format'],
    ['kt', '.kt, kt, kotlin, android, jvm, code, file, extension, format'],
    ['sh', '.sh, sh, shell, bash, script, terminal, file, extension, format'],
    ['bat', '.bat, bat, batch, windows, script, command, file, extension, format'],
    ['ps1', '.ps1, ps1, powershell, windows, script, shell, file, extension, format'],
    ['sql', '.sql, sql, database, query, table, script, file, extension, format'],
    ['db', '.db, db, database, sqlite, storage, data, file, extension, format'],
    ['yml', '.yml, yml, yaml, config, data, settings, file, extension, format'],
    ['xml', '.xml, xml, markup, data, feed, schema, file, extension, format'],
    ['toml', '.toml, toml, config, settings, manifest, data, file, extension, format'],
    ['ini', '.ini, ini, config, settings, windows, options, file, extension, format'],
    ['cfg', '.cfg, cfg, config, settings, options, setup, file, extension, format'],
    ['log', '.log, log, output, trace, debug, history, file, extension, format'],
    ['txt', '.txt, txt, text, plain, notes, document, file, extension, format'],
    ['rtf', '.rtf, rtf, rich text, document, word, writing, file, extension, format'],
    ['pdf', '.pdf, pdf, document, portable, print, reader, file, extension, format'],
    ['doc', '.doc, doc, word, document, text, office, file, extension, format'],
    ['docx', '.docx, docx, word, document, office, text, file, extension, format'],
    ['xls', '.xls, xls, excel, spreadsheet, sheet, office, file, extension, format'],
    ['xlsx', '.xlsx, xlsx, excel, spreadsheet, sheet, office, file, extension, format'],
    ['ppt', '.ppt, ppt, powerpoint, slides, deck, presentation, file, extension, format'],
    ['pptx', '.pptx, pptx, powerpoint, slides, deck, presentation, file, extension, format'],
    ['csv', '.csv, csv, spreadsheet, table, comma, data, file, extension, format'],
    ['zip', '.zip, zip, archive, compressed, bundle, package, file, extension, format'],
    ['rar', '.rar, rar, archive, compressed, winrar, package, file, extension, format'],
    ['7z', '.7z, 7z, archive, compressed, 7zip, package, file, extension, format'],
    ['tar', '.tar, tar, archive, tarball, bundle, unix, file, extension, format'],
    ['gz', '.gz, gz, gzip, archive, compressed, unix, file, extension, format'],
    ['png', '.png, png, image, picture, raster, transparent, file, extension, format'],
    ['jpg', '.jpg, jpg, jpeg, image, photo, picture, file, extension, format'],
    ['gif', '.gif, gif, image, animation, loop, picture, file, extension, format'],
    ['svg', '.svg, svg, vector, graphic, image, scalable, file, extension, format'],
    ['webp', '.webp, webp, image, web, photo, picture, file, extension, format'],
    ['avif', '.avif, avif, image, web, photo, modern, file, extension, format'],
    ['heic', '.heic, heic, image, photo, apple, iphone, file, extension, format'],
    ['ico', '.ico, ico, icon, favicon, windows, image, file, extension, format'],
    ['bmp', '.bmp, bmp, bitmap, image, raster, picture, file, extension, format'],
    ['tiff', '.tiff, tiff, image, photo, print, lossless, file, extension, format'],
    ['raw', '.raw, raw, camera, photo, image, uncompressed, file, extension, format'],
    ['mp3', '.mp3, mp3, audio, music, sound, track, file, extension, format'],
    ['wav', '.wav, wav, audio, sound, wave, lossless, file, extension, format'],
    ['flac', '.flac, flac, audio, music, lossless, sound, file, extension, format'],
    ['ogg', '.ogg, ogg, audio, sound, vorbis, media, file, extension, format'],
    ['m4a', '.m4a, m4a, audio, music, apple, aac, file, extension, format'],
    ['mp4', '.mp4, mp4, video, movie, clip, media, file, extension, format'],
    ['mov', '.mov, mov, video, quicktime, movie, apple, file, extension, format'],
    ['avi', '.avi, avi, video, movie, media, windows, file, extension, format'],
    ['mkv', '.mkv, mkv, video, matroska, movie, media, file, extension, format'],
    ['webm', '.webm, webm, video, web, clip, media, file, extension, format'],
    ['psd', '.psd, psd, photoshop, design, layers, image, file, extension, format'],
    ['ai', '.ai, ai, illustrator, vector, adobe, design, file, extension, format'],
    ['eps', '.eps, eps, vector, postscript, print, graphic, file, extension, format'],
    ['fig', '.fig, fig, figma, design, mockup, ui, file, extension, format'],
    ['ttf', '.ttf, ttf, font, truetype, typeface, typography, file, extension, format'],
    ['otf', '.otf, otf, font, opentype, typeface, typography, file, extension, format'],
    ['woff', '.woff, woff, font, webfont, typography, web, file, extension, format'],
    ['apk', '.apk, apk, android, app, installer, package, file, extension, format'],
    ['ipa', '.ipa, ipa, ios, iphone, app, package, file, extension, format'],
    ['dmg', '.dmg, dmg, macos, apple, disk, installer, file, extension, format'],
    ['iso', '.iso, iso, disk, image, boot, optical, file, extension, format'],
    ['msi', '.msi, msi, windows, installer, setup, package, file, extension, format'],
    ['dll', '.dll, dll, library, windows, dynamic, binary, file, extension, format'],
    ['bin', '.bin, bin, binary, raw, data, executable, file, extension, format'],
    ['deb', '.deb, deb, debian, linux, package, installer, file, extension, format'],
    ['jar', '.jar, jar, java, archive, package, jvm, file, extension, format'],
    ['vue', '.vue, vue, component, frontend, web, code, file, extension, format'],
    ['lua', '.lua, lua, script, game, code, language, file, extension, format'],
    ['r', '.r, r, statistics, data, script, analytics, file, extension, format'],
    ['dart', '.dart, dart, flutter, mobile, code, language, file, extension, format'],
    ['tex', '.tex, tex, latex, document, academic, paper, file, extension, format'],
    ['epub', '.epub, epub, ebook, book, reader, digital, file, extension, format'],
    ['ics', '.ics, ics, calendar, event, schedule, invite, file, extension, format'],
    ['vcf', '.vcf, vcf, vcard, contact, address, card, file, extension, format'],
    ['pem', '.pem, pem, certificate, key, ssl, security, file, extension, format'],
    ['lock', '.lock, lock, lockfile, dependencies, versions, package, file, extension, format', 'file-lockfile'],
    ['bak', '.bak, bak, backup, copy, restore, old, file, extension, format'],
    ['tmp', '.tmp, tmp, temporary, cache, scratch, temp, file, extension, format']
  ];

  for (const [ext, keys, name] of FILES) addFile(ext, keys, name);
}
