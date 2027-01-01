/* Logos of g027 to g054 whose inner parts melted away in solid normal: one path there, so that they are holes. */
{
  /* Parts of these lie inside or across each other. */
  const merge = ['microsoft-access', 'playwright', 'pinia', 'oxc', 'rxjs', 'svg'];
  /* These already cut the hole, then filled it again with the inner part. */
  const cut = ['pdf', 'swift', 'svgl', 'spring', 'socket-io', 'runframe', 'remotion', 'r', 'react-wheel-picker',
    'redwoodjs', 'shopify', 'planetscale', 'pandacss'];
  for (const ic of ICONS) {
    if (!merge.includes(ic.name) && !cut.includes(ic.name)) continue;
    const solids = ic.parts.filter(p => p.solid && !p.width && (!p.tones || p.tones.includes('normal')));
    const resolve = (p, s, b) => typeof p.solid === 'function' ? p.solid(s, b) : p.solid;
    const inside = p => solids.some(q => q !== p && resolve(q, false, false).length > resolve(p, false, false).length &&
      resolve(q, false, false).includes(resolve(p, false, false)));
    const shown = solids.filter(p => !inside(p));
    const whole = (s, b) => shown.map(p => resolve(p, s, b)).join('');
    ic.parts = ic.parts.flatMap(p => !solids.includes(p) ? [p] : [
      ...(p.style === 'solid' ? [] : [{ ...p, solid: undefined, style: 'line' }]),
      { ...p, line: undefined, body: undefined, fill: p.fill, style: 'solid', tones: ['duotone'] }
    ]);
    ic.parts.push({ style: 'solid', tones: ['normal'], tone: 2, solid: whole });
  }
  /* One strength only: a soft plate sets duo apart, as in zz-duo.js. */
  const plate = s => box(2, 2, 22, 22, s ? 0 : 4);
  for (const ic of ICONS) if (['neon', 'nestjs', 'php', 'rowy', 'mediawiki', 'microsoft-sql-server', 'swc', 't3-stack'].includes(ic.name)) ic.parts = [{ tones: ['duotone'], body: plate, solid: plate }, ...ic.parts];
}
/* Sharp corners reached the edge of the frame: scaled down a little about the centre, as in zz-fit.js. */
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
  const fit = (g, k) => typeof g === 'function' ? (s, b) => g(s, b) && shrink(g(s, b), k) : g && shrink(g, k);
  const walk = (parts, k) => parts.map(p => {
    const q = { ...p };
    if (q.parts) q.parts = walk(q.parts, k);
    for (const key of ['line', 'body', 'solid', 'fill']) if (q[key]) q[key] = fit(q[key], k);
    if (q.cuts) q.cuts = q.cuts.map(c => ({ ...c, d: fit(c.d, k) }));
    return q;
  });
  const names = ['mariadb', 'matlab', 'microsoft-sql-server', 'million', 'nestjs', 'nuxthub', 'nx', 'parcel', 'pm2', 'r', 'rsbuild',
    'rspack', 'rust', 'sass', 'sequelize', 'solidity', 'solidjs', 'spring', 't3-stack', 'terraform', 'vue'];
  for (const ic of ICONS) if (names.includes(ic.name)) ic.parts = walk(ic.parts, ['matlab', 'parcel', 'solidity', 't3-stack', 'vue'].includes(ic.name) ? .89 : .93);
}
