/* Drawings whose ink touched the edge of the frame: their paths are scaled down a little about the centre. */
{
  const ARGS = { M: 2, L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, T: 2, A: 7, Z: 0 };
  const shrink = (d, k) => {
    let out = '', i = 0, cmd = '';
    const skip = () => { while (i < d.length && ' ,\n'.includes(d[i])) i++; };
    const number = () => { skip(); const m = /^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?/i.exec(d.slice(i)); i += m[0].length; return +m[0]; };
    const flag = () => { skip(); return d[i++]; };
    while (skip(), i < d.length) {
      if (/[a-z]/i.test(d[i])) cmd = d[i++];
      const up = cmd.toUpperCase(), abs = cmd === up;
      const at = v => n(abs ? 12 + (v - 12) * k : v * k);
      const size = v => n(v * k);
      out += cmd;
      if (up === 'A') out += [size(number()), size(number()), number(), flag(), flag(), at(number()), at(number())].join(' ');
      else out += Array.from({ length: ARGS[up] }, () => at(number())).join(' ');
      if (up === 'M') cmd = abs ? 'L' : 'l';
    }
    return out;
  };
  const fit = (g, k) => typeof g === 'function' ? (s, b) => shrink(g(s, b), k) : g && shrink(g, k);
  const walk = (parts, k) => parts.map(p => {
    const q = { ...p };
    if (q.parts) q.parts = walk(q.parts, k);
    for (const key of ['line', 'body', 'solid', 'fill']) if (q[key]) q[key] = fit(q[key], k);
    if (q.cuts) q.cuts = q.cuts.map(c => ({ ...c, d: fit(c.d, k) }));
    return q;
  });
  const names = ['glide', 'codex', 'auth0', 'devin',
    'airplane-mode', 'clarinet', 'crescent-star', 'electric-guitar', 'fire-alarm', 'firewall', 'flammable', 'gavel', 'handcuffs', 'high-voltage',
    'lab-burner', 'lock-combination', 'nuclear-plant', 'om', 'question', 'saxophone', 'security-camera', 'sitar', 'star-of-david', 'two-factor', 'wind-turbine',
    ...('clouds crystal drizzle earthquake flood forest humidity iceberg lake mountain mountains rainbow snowman star-badge star-eight star-falling star-filled-half star-four star-neutron star-off star-outline-double star-plus star-rounded star-shine star-six star-twelve stars supernova thermometer thermometer-cold thermometer-hot umbrella umbrella-closed uv-index volcano water-drop water-drops weather-vane').split(' ')];
  for (const ic of ICONS) if (names.includes(ic.name)) ic.parts = walk(ic.parts, .92);
  /* Sharp points that still reach the edge at .92. */
  for (const ic of ICONS) if (['recycle', 'star-of-david', 'wind-turbine'].includes(ic.name)) ic.parts = walk(ic.parts, .94);
}
