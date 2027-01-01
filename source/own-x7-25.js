/* Desk and school supplies, drawn on the project 24-grid. */
{
  const I = (name, keys, parts) => icon({ name, src: 'own', keys, parts });
  const join = (d, h) => typeof d === 'function' ? (s, b) => d(s, b) + h : d + h;
  const B = (d, holes = '') => ({ line: d, body: d, solid: join(d, holes) });
  const F = d => ({ tone: 2, line: d, body: d, solid: d });
  const T = (d, w = 2.2) => ({ tone: 2, line: d, solid: d, width: w });
  const H = (holes, line, fill) => [{ tone: 2, style: 'line', line, fill }, { tone: 2, style: 'solid', tones: ['duotone'], solid: holes }];
  const R = (x, y, X, Y, r = 2) => s => box(x, y, X, Y, s ? 0 : r);
  {
    const ball = C(12, 9, 5), land = 'M9 6.5L12 6L12.5 8.5L10.5 9.5L9 8.5ZM13 10L15 9.5L14.5 12L13 12.5Z';
    I('globe-stand', 'globe, desk globe, world, geography, earth, school, map, travel', [
      B(ball, land), ...H(land, '', land),
      T('M17.5 3.5A7.75 7.75 0 0 1 6.5 14.5', 2),
      T('M12 16.75V20.5M7.5 21.25H16.5', 2)
    ]);
  }
  {
    const bag = s => s ? 'M4.5 22V9L8 5H16L19.5 9V22Z' : 'M4.5 20V11C4.5 7.25 7.25 5 10 5H14C16.75 5 19.5 7.25 19.5 11V20Q19.5 22 17.5 22H6.5Q4.5 22 4.5 20Z';
    const pocket = box(7.75, 13.5, 16.25, 18.5, 1), strap = box(7.75, 9.5, 16.25, 10.9);
    I('backpack-school', 'school bag, satchel, rucksack, backpack, student, pupil, kids, education', [
      B(bag, pocket + strap),
      T('M9 5V4Q9 2.25 12 2.25Q15 2.25 15 4V5', 1.8),
      ...H(pocket + strap, pocket + 'M8.5 10.25H15.5')
    ]);
  }
  {
    const tri = s => P([[3.25, 2.5], [21.25, 20.75], [3.25, 20.75]], s ? 0 : 1.25);
    const hole = 'M7 11.5L12.75 17.25H7Z';
    I('ruler-triangle', 'set square, triangle ruler, geometry, drafting, measure, angle, school, drawing', [
      B(tri, hole),
      ...H(hole, hole + 'M3.25 8H5.5M3.25 11H5M3.25 14H5.5M3.25 17H5')
    ]);
  }
  {
    const d = 'M2.25 18V17C2.25 11.5 6.5 7.25 12 7.25C17.5 7.25 21.75 11.5 21.75 17V18Z';
    const inner = 'M7 15C7 12.25 9.25 10.25 12 10.25C14.75 10.25 17 12.25 17 15Z';
    I('protractor', 'protractor, angle, degrees, geometry, measure, maths, school, drawing', [
      B(d, inner),
      ...H(inner, inner + 'M12 7.5V9M5 11.5L6.25 12.5M19 11.5L17.75 12.5')
    ]);
  }
  {
    const top = s => P([[2.5, 10], [4, 7], [19, 5.25], [21.75, 7.5], [21.75, 11.5], [3, 13]], s ? 0 : 1.75);
    const base = R(3, 17.25, 21.75, 20.75, 1.5);
    I('stapler', 'stapler, staple, paper, fasten, bind, desk, office, stationery', [
      B(top), F(base),
      T('M19.5 12V17', 2.6),
      { tone: 2, style: 'line', line: 'M5 10.25L19.5 8.75' }
    ]);
  }
  {
    const cap = R(7.25, 2.25, 16.75, 5.25, 1);
    const body = s => P([[8.75, 5.25], [15.25, 5.25], [15.25, 10], [18.5, 13], [18.5, 15], [5.5, 15], [5.5, 13], [8.75, 10]], s ? 0 : .75);
    I('push-pin', 'push pin, pin, pushpin, attach, notice board, save, stationery, office', [
      B(body), F(cap),
      T('M12 15V21.75', 1.8)
    ]);
  }
  {
    const base = 'M2.25 20.75V17C2.25 13 5 10.5 8.5 10.5C12 10.5 13 14.5 16 15.5L21.75 14.5V20.75Z';
    const roll = C(8.5, 9, 6), core = C(8.5, 9, 2);
    I('tape-dispenser', 'tape dispenser, sticky tape, adhesive, sellotape, roll, desk, office, stationery', [
      B(roll, core), ...H(core, core),
      { tone: 2, line: base, body: base, solid: base },
      T('M13 5L20.5 12.5', 1.8)
    ]);
  }
  {
    const lever = s => P([[3, 6], [20, 2.75], [20.75, 6.25], [3.75, 9.5]], s ? 0 : 1.25);
    const body = R(4.5, 11.5, 19.5, 17.5, 1.5), dots = C(9, 14.5, 1.4) + C(15, 14.5, 1.4);
    I('hole-punch', 'hole punch, puncher, perforator, paper, binder, desk, office, stationery', [
      B(body, dots), ...H(dots, '', dots),
      F(lever),
      T('M3 21H21M18 7V11.5', 2.4)
    ]);
  }
}
