/* Marks whose bold and solid pictures came out alike: solid gets a little heavier. */
{
  const names = ['github', 'jwt', 'sign', 'direction', 'jest', 'material-ui', 'restart', 'anthropic', 'cpanel', 'google-analytics'];
  const heavy = parts => parts.flatMap(p => {
    if (p.parts) return [{ ...p, parts: heavy(p.parts) }];
    if (!p.solid || p.extra) return [p];
    if (p.width) return [{ ...p, width: p.width + .7 }];
    return [p, { solid: p.solid, width: .7, style: 'solid', tone: p.tone, solidTone: p.solidTone, tones: p.tones }];
  });
  for (const ic of ICONS) if (names.includes(ic.name)) ic.parts = heavy(ic.parts);
}
