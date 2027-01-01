/* Marks whose strokes cover their own duo fill get a soft plate behind them, so that duo differs from normal. */
{
  const plate = s => box(2, 2, 22, 22, s ? 0 : 4);
  const names = ['digital-editions', 'dreamweaver', 'fill-and-sign', 'fontfolio', 'indesign-server', 'inflection-ai', 'intlayer', 'lightroom',
    'lightroom-classic', 'matrix', 'maximize', 'pinch', 'sparkline', 'trend-down', 'trend-up', 'experience-platform', 'framemaker', 'kimi', 'skeleton', 'eve'];
  for (const ic of ICONS) {
    if (names.includes(ic.name)) ic.parts = [{ tones: ['duotone'], body: plate, solid: plate }, ...ic.parts];
  }
}
