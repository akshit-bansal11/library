/* Maths signs and shapes, drawn on the project 24-grid. */
{
  const I = (name, keys, parts) => icon({ name, src: 'own', keys, parts });
  const join = (d, h) => typeof d === 'function' ? (s, b) => d(s, b) + h : d + h;
  const B = (d, holes = '') => ({ line: d, body: d, solid: join(d, holes) });
  const T = (d, w = 3) => ({ tone: 2, line: d, solid: d, width: w });
  /* A sign covers its own duo fill, so a soft plate behind it makes duo differ from normal. */
  const plate = s => box(2, 2, 22, 22, s ? 0 : 5);
  const sign = (name, keys, ...d) => I(name, keys, [{ tones: ['duotone'], body: plate, solid: plate }, ...d.map(x => T(x, 2.6))]);
  const spots = (name, keys, bar, dots) => I(name, keys, [{ tones: ['duotone'], body: plate, solid: plate }, T(bar, 2.6), { tone: 2, fill: dots, solid: dots }]);
  sign('plus-minus', 'plus minus, tolerance, positive, negative, sign, maths, approximate, operator', 'M12 4.5V14.5M7 9.5H17', 'M7 18.75H17');
  sign('multiply', 'multiply, times, product, multiplication, cross, maths, operator, calculate', 'M6.5 6.5L17.5 17.5M17.5 6.5L6.5 17.5');
  spots('divide', 'divide, division, obelus, quotient, maths, operator, share, calculate', 'M5 12H19', C(12, 6.25, 1.6) + C(12, 17.75, 1.6));
  sign('not-equal', 'not equal, unequal, different, maths, comparison, operator, sign, logic', 'M6 9H18M6 15H18', 'M15.5 5L8.5 19');
  sign('approx', 'approximately, about, almost equal, roughly, maths, estimate, sign, tilde', 'M5.5 9.5Q8.5 6.5 12 9Q15.5 11.5 18.5 8.5', 'M5.5 15.5Q8.5 12.5 12 15Q15.5 17.5 18.5 14.5');
  sign('greater', 'greater than, more than, comparison, maths, operator, bigger, sign, inequality', 'M7 5.5L17 12L7 18.5');
  sign('less', 'less than, fewer, comparison, maths, operator, smaller, sign, inequality', 'M17 5.5L7 12L17 18.5');
  sign('greater-equal', 'greater or equal, at least, comparison, maths, operator, inequality, minimum, sign', 'M7 4L17 9.25L7 14.5', 'M7 19H17');
  sign('less-equal', 'less or equal, at most, comparison, maths, operator, inequality, maximum, sign', 'M17 4L7 9.25L17 14.5', 'M7 19H17');
  sign('root-sign', 'square root, radical, root, maths, algebra, calculation, sign, surd', 'M4 13L6.5 12L10 18.5L14 5.5H20.5');
  sign('pi-sign', 'pi, constant, maths, geometry, circle, greek, number, sign', 'M4.5 8.5Q5.5 6.5 8 6.5H19.5', 'M9.25 7V13.5Q9.25 16.5 7 18M15.25 7V15Q15.25 18.25 18 17.5');
  sign('sigma', 'sigma, sum, total, summation, maths, greek, formula, statistics', 'M17.5 7.5V5H6.5L13 12L6.5 19H17.5V16.5');
  sign('integral', 'integral, calculus, integration, maths, area, formula, analysis, sign', 'M16.5 5.5C16.25 4 13.75 3.75 13 5.5C12.25 7.25 12 16.75 11 18.5C10.25 20.25 7.75 20 7.5 18.5');
  sign('function-fx', 'function, fx, formula, maths, equation, spreadsheet, algebra, calculate', 'M11.5 5.5C9.5 4.5 8.5 5.75 8.25 7.5L6.75 17C6.5 18.75 5.5 19.5 4 19M5 10.5H11', 'M13 11.5L19.5 19M19.5 11.5L13 19');
  spots('percent-sign', 'percent sign, percentage, ratio, maths, symbol, rate, fraction, per cent', 'M18 6L6 18', C(7.5, 7.5, 2) + C(16.5, 16.5, 2));
  {
    const arc = 'M12.5 20A8.5 8.5 0 0 0 10.25 13.75L4 20Z';
    I('angle', 'angle, degree, geometry, maths, measure, corner, acute, trigonometry', [
      { line: arc, body: arc, solid: arc }, T('M17 7L4 20H21', 2.5)
    ]);
  }
  /* Solid duo: the right half is the strong tone. */
  const shape = (name, keys, d, half) => I(name, keys, [B(d), { tone: 2, style: 'solid', tones: ['duotone'], solid: half }]);
  /* A polygon listed clockwise, and its part right of x = 12 with the same corners. */
  const poly = (pts, r = 1.5) => s => P(pts, s ? 0 : r);
  const right = (pts, r = 1.5) => s => {
    const k = s ? 0 : r, len = pts.length;
    const toward = (p, q) => {
      const dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy), t = Math.min(k, l / 2) / l;
      return [p[0] + dx * t, p[1] + dy * t];
    };
    const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const at = p => n(p[0]) + ' ' + n(p[1]);
    const out = [];
    const to = p => out.push((out.length ? 'L' : 'M') + at(p));
    pts.forEach((p, i) => {
      const prev = pts[(i + len - 1) % len], next = pts[(i + 1) % len];
      const a = toward(p, prev), b = toward(p, next), m = mid(mid(a, p), mid(p, b));
      if (p[0] > 12) { to(a); out.push('Q' + at(p) + ' ' + at(b)); }
      else if (p[0] === 12 && next[0] > 12) { to(m); out.push('Q' + at(mid(p, b)) + ' ' + at(b)); }
      else if (p[0] === 12 && prev[0] > 12) { to(a); out.push('Q' + at(mid(a, p)) + ' ' + at(m)); }
      if ((p[0] - 12) * (next[0] - 12) < 0) to([12, p[1] + (next[1] - p[1]) * (12 - p[0]) / (next[0] - p[0])]);
    });
    return out.join('') + 'Z';
  };
  const many = (name, keys, pts, r) => shape(name, keys, poly(pts, r), right(pts, r));
  many('triangle', 'triangle, shape, geometry, three sides, equilateral, delta, maths, polygon', [[12, 3.5], [20.75, 19.75], [3.25, 19.75]]);
  many('triangle-right', 'right triangle, shape, geometry, right angle, maths, polygon, ramp, slope', [[3.5, 3.5], [20.5, 20.5], [3.5, 20.5]]);
  many('square', 'square, shape, geometry, four sides, quadrilateral, maths, polygon, box', [[3.25, 3.25], [20.75, 3.25], [20.75, 20.75], [3.25, 20.75]], 2);
  many('rectangle-shape', 'rectangle, shape, geometry, oblong, quadrilateral, maths, polygon, frame', [[2.25, 6], [21.75, 6], [21.75, 18], [2.25, 18]], 2);
  many('pentagon', 'pentagon, shape, geometry, five sides, maths, polygon, five, figure', [[12, 2.75], [21.5, 9.65], [17.9, 20.75], [6.1, 20.75], [2.5, 9.65]]);
  many('hexagon', 'hexagon, shape, geometry, six sides, maths, polygon, honeycomb, cell', [[7, 3.5], [17, 3.5], [22, 12], [17, 20.5], [7, 20.5], [2, 12]]);
  many('octagon', 'octagon, shape, geometry, eight sides, maths, polygon, stop, figure', [[8.25, 2.75], [15.75, 2.75], [21.25, 8.25], [21.25, 15.75], [15.75, 21.25], [8.25, 21.25], [2.75, 15.75], [2.75, 8.25]], 1);
  many('rhombus', 'rhombus, diamond, lozenge, shape, geometry, maths, polygon, quadrilateral', [[12, 3], [19.5, 12], [12, 21], [4.5, 12]]);
  many('parallelogram', 'parallelogram, shape, geometry, slanted, quadrilateral, maths, polygon, skew', [[8, 5.5], [20.75, 5.5], [16, 18.5], [3.25, 18.5]]);
  many('trapezoid', 'trapezoid, trapezium, shape, geometry, quadrilateral, maths, polygon, figure', [[8, 5.5], [16, 5.5], [20.75, 18.5], [3.25, 18.5]]);
  const oval = (x, y, a, b) => `M${n(x - a)} ${y}a${a} ${b} 0 1 0 ${n(2 * a)} 0a${a} ${b} 0 1 0 ${n(-2 * a)} 0Z`;
  shape('oval', 'oval, ellipse, shape, geometry, egg, round, maths, figure', oval(12, 12, 10, 6.75), 'M12 5.25A10 6.75 0 0 1 12 18.75Z');
  shape('semicircle', 'semicircle, half circle, shape, geometry, arc, dome, maths, figure', 'M2 17A10 10 0 0 1 22 17Z', 'M12 7A10 10 0 0 1 22 17H12Z');
  {
    const all = 'M4 18L12 3L20 18C20 19.75 16.5 21 12 21C7.5 21 4 19.75 4 18Z';
    I('cone', 'cone, solid shape, geometry, three dimensional, maths, volume, pyramid, figure', [
      { line: all, body: all, solid: 'M12 2L20.5 17.25C19 15.75 16 14.75 12 14.75C8 14.75 5 15.75 3.5 17.25Z' },
      { tone: 2, style: 'solid', solid: oval(12, 18.75, 8.25, 2.9) },
      { tone: 2, style: 'line', line: 'M4 18C4 16.25 7.5 15 12 15C16.5 15 20 16.25 20 18' }
    ]);
  }
  {
    const body = 'M4 6V18C4 19.75 7.5 21 12 21C16.5 21 20 19.75 20 18V6', top = oval(12, 6, 8, 3);
    I('cylinder', 'cylinder, solid shape, geometry, three dimensional, tube, database, maths, volume', [
      { line: body + top, body: body + 'Z', solid: 'M3.25 8.75C5 10.25 8.25 10.5 12 10.5C15.75 10.5 19 10.25 20.75 8.75V18C20.75 20.25 17 21.75 12 21.75C7 21.75 3.25 20.25 3.25 18Z' },
      { tone: 2, style: 'solid', solid: oval(12, 5.75, 8.75, 3.5) }
    ]);
  }
  {
    const ball = C(12, 12, 9.25);
    I('sphere', 'sphere, ball, globe, solid shape, geometry, three dimensional, maths, round', [
      B(ball, 'M2.75 11.4C5 14 8 15.25 12 15.25C16 15.25 19 14 21.25 11.4V13C19 15.6 16 16.75 12 16.75C8 16.75 5 15.6 2.75 13Z'),
      { tone: 2, style: 'line', line: 'M2.75 12C2.75 13.75 6.9 15.25 12 15.25C17.1 15.25 21.25 13.75 21.25 12' }
    ]);
  }
  {
    const hex = poly([[12, 2], [21, 7], [21, 17], [12, 22], [3, 17], [3, 7]]);
    I('cube', 'cube, box, solid shape, geometry, three dimensional, block, maths, dimension', [
      { line: hex, body: hex, solid: 'M12 1.5L21 6.4L12 11.3L3 6.4Z' },
      { tone: 2, style: 'solid', solid: 'M2.5 7.6L11.5 12.5V22L2.5 17.2Z' },
      { style: 'solid', solid: 'M21.5 7.6L12.5 12.5V22L21.5 17.2Z' },
      { tone: 2, style: 'line', line: 'M3 7L12 12L21 7M12 12V22' }
    ]);
  }
  I('prism', 'prism, triangular prism, solid shape, geometry, three dimensional, optics, maths, refraction', [
    { line: 'M8 4.5L2.5 18L13.5 20.5ZM8 4.5L15.5 3.75L21.5 16L13.5 20.5', body: 'M8 4.5L15.5 3.75L21.5 16L13.5 20.5L2.5 18Z', solid: 'M8 4.5L13.5 20.5L2.5 18Z' },
    { tone: 2, style: 'solid', solid: 'M9.1 3.8L15.7 3L22.1 16.2L14.6 20.4Z' }
  ]);
  {
    const outer = oval(12, 12, 10, 7), hole = 'M8 11.5C9 9.75 15 9.75 16 11.5C15 14 9 14 8 11.5Z';
    I('torus', 'torus, donut, ring, solid shape, geometry, three dimensional, maths, topology', [
      B(outer, hole), { tone: 2, style: 'line', line: 'M7 10.75C8.5 15 15.5 15 17 10.75M8.25 12.25C9.5 9.5 14.5 9.5 15.75 12.25' },
      { tone: 2, style: 'solid', tones: ['duotone'], solid: hole }
    ]);
  }
  sign('spiral', 'spiral, swirl, coil, vortex, hypnosis, shape, curl, snail',
    'M12 12C12 10.75 14.25 10.75 14.25 12.5C14.25 14.75 9.75 15 9.75 11.75C9.75 8 16.75 7.75 16.75 12.5C16.75 18 7.25 18.5 7.25 11.5C7.25 4.25 19.5 4 19.5 12.5C19.5 16.5 16.5 19.75 12.5 19.75');
}
