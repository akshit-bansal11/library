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
  for (const ic of ICONS) if (['neon', 'nestjs', 'php', 'rowy', 'mediawiki', 'microsoft-sql-server', 'swc', 't3-stack'].includes(ic.name)) ic.parts = [{ tones: ['duotone'], body: plate, solid: plate }, ...ic.parts.map(p => ({ ...p, tone: 2 }))];
}
/* Solid normal drawn on its own: the other solid parts stay for duo, and the detail is a gap or a hole here. */
{
  const own = (name, solid) => {
    const ic = ICONS.find(i => i.name === name);
    ic.parts = ic.parts.filter(p => !(p.solid && p.style === 'solid' && String(p.tones) === 'normal')).flatMap(p => !p.solid || (p.tones && !p.tones.includes('normal')) ? [p] : [
      ...(p.style === 'solid' ? [] : [{ ...p, solid: undefined, style: 'line' }]),
      { ...p, line: undefined, body: undefined, style: 'solid', tones: ['duotone'] }
    ]);
    ic.parts.push({ style: 'solid', tones: ['normal'], solid });
  };
  own('parcel', 'M5.1 11.2L11.6 14.5V20.9L5.1 17.55ZM12.4 14.5L18.9 11.2V17.55L12.4 20.9Z' +
    'M2.4 8.1L8.7 9.85L11.4 12.25L5.1 10.45ZM21.6 8.1L15.3 9.85L12.6 12.25L18.9 10.45Z' +
    'M2.6 7.2L9.45 4.4L11.3 6.8L8.6 8.9ZM21.4 7.2L14.55 4.4L12.7 6.8L15.4 8.9Z');
  own('qwik', 'M14.2 2H15.6Q17.5 2.6 18 3.5L21 9.2Q21.6 10.2 20.7 12.25L15.9 17.6L15.5 12.4L17.3 10.6Z' +
    'M3.2 8.6L6.4 3.3Q6.9 2.5 8.7 2H13L16.4 7.3Q17 8.3 16.2 9.6L9.2 2.2L5.4 7.6Z' +
    'M2.6 9.9L7.8 4.4L8.8 8.9L6.9 10.7L10.4 19.25H8.5Q6.6 19.2 6.15 17.85L3 12.4Q2.4 11.3 2.6 9.9Z' +
    'M7.9 11.7L14.5 18.6L14.4 19.25H10.9Z M16.2 19L17.3 18.9L19 22Z');
  own('sequelize', 'M4.2 6.5L12 2L19.8 6.5L12 11ZM3.35 8L11.5 12.7V22L3.35 17.3ZM12.5 12.7L20.65 8V17.3L12.5 22Z');
  own('solidjs', 'M22 5.65C18.6 3.15 14.3 1.1 10.2 1.85Q8.5 2.2 7.8 3.5L5.9 6.8L9.2 7.4Q11.7 8.7 14 8.2L19.75 9.4Z' +
    'M19.75 10.4C16.3 7.85 12.1 6.05 8 6.65Q5.6 7 5.35 9.4Q5.2 10.5 5.9 11.2Q8 13.8 11.95 13.05Z' +
    'M18.5 13.6C16.5 12.4 14.5 13.6 12 14.2Q8.5 15 5.5 13.6L4.5 14.05L2 18.45C5.9 20.2 12.4 21.9 16.1 20.8L18.6 16.3Q19.3 14.9 18.5 13.6Z');
  own('sst', 'M2 9.2L5 4H19.5L17.2 7.7H9.7L6.8 12.6H2ZM10 9.4H21.5V15.2H18.4L19.8 12.8H8ZM6 14H17L15.6 16.3H8.4L7.5 17.8H18L19.5 15.8L21.8 17.2L20 19.8H5Z');
  own('styled-components', box(2.25, 2.25, 21.75, 21.75) + 'M7 7.5L3.1 10L7 12.5L7 10.9L5.6 10L7 9.1ZM17 7.5L20.9 10L17 12.5V10.9L18.4 10L17 9.1Z' +
    'M10.1 5.1L11.1 3.3L13.1 3.9L12.5 5.7L14.6 6.4L13.2 10.1L8.6 8.4ZM14.2 4.2L14.6 3L16.2 3.5L15.7 4.7Z' +
    'M4.4 17H7.4V18H4.4ZM8.1 17H10.8V18H8.1ZM11.4 17H14.4V18H11.4ZM15 17H18.6V18H15ZM4.4 19H8.1V20H4.4ZM8.8 19H12.6V20H8.8ZM13.3 19H18.6V20H13.3Z');
  const solids = name => ICONS.find(i => i.name === name).parts.filter(p => p.solid && (!p.tones || p.tones.includes('normal'))).map(p => p.solid);
  own('mariadb', solids('mariadb')[0] + 'M6.5 14.97C7.5 13.4 8.3 13 9.71 12.74C11.66 12.3 13.3 11.9 14.95 10.7C16.56 9.14 16.88 6.37 19.38 6.11L19.4 6.9C17.5 7.2 17.3 9.6 15.5 11.3C13.7 12.8 11.8 13.1 9.9 13.5C8.4 13.9 7.6 14.4 7.2 15.4Z');
  own('microsoft-onedrive', 'M2.01 12.63C2.18 10.05 4.47 7.73 7.52 7.73C10.18 7.73 7.97 9.96 6.9 11.76C5.42 14.22 3.7 14.15 3.01 14.22C2.46 14.28 2.11 13.18 2.01 12.63Z' +
    'M9.2 18.14C10.4 17.4 11.4 16 12.28 14.36C13.39 12.4 14.86 10.65 17.42 10.65C20 10.65 22 11.61 22 13.9C22 16.19 20.02 18.15 17.42 18.15Z' +
    'M8.8 7.2C11 5.6 15.5 6 17.2 9.2C14.8 9.2 12.9 10.7 11.4 13.4C10 15.8 8.8 17.3 7 17.3C4.7 17.2 3 16.2 2.3 14.9C4.6 15.5 6.4 14.4 7.8 12.2C9 10.2 9.8 8.6 8.8 7.2Z');
  for (const name of ['rsbuild', 'rspack']) { const s = solids(name); own(name, s[0] + s.slice(1).join('')); }
  own('sequelize', 'M4.2 6.5L12 2L19.8 6.5L12 11ZM3.35 8L11.5 12.7V22L3.35 17.3ZM12.5 12.7L20.65 8V17.3L12.5 22ZM12 3.5L16 6L12 8.5L8 6ZM5 11.5L9.5 14V18.5L5 16ZM19 11.5L14.5 14V18.5L19 16Z');
  own('moon-js', C(8.35, 13.13, 6.345) + 'M9.79 6.01A6.35 6.35 0 1 1 13.61 18.13A7.25 7.25 0 0 0 9.79 6.01ZM13.54 4.87A6.35 6.35 0 1 1 17.36 16.99A7.25 7.25 0 0 0 13.54 4.87Z');
  own('pm2', 'M2 11.5L4.81 7.08Q8.17 7.08 11.18 3.8H16L11.4 11.5ZM2.2 12.6H11.4L16 19.9Q15 20.3 11.86 20.2Q10.86 18.4 9.95 17.03L2.39 13.43ZM17.5 4.5Q18 4.8 19.87 8.26L21.65 10.72Q22.13 11.52 21.63 13.32Q20.2 15.66 17.1 19.6L12.6 12Z');
  own('ruby', solids('ruby')[0] + 'M2.4 7.8H21.6V8.8H2.4ZM7.8 8.8H9L12.4 19L11.8 20ZM16.2 8.8H15L11.6 19L12.2 20ZM8 7.8L11.6 2.4H12.4L16 7.8H14.8L12 3.7L9.2 7.8Z');
  own('solidity', 'M9.76 2.56H14.24L12 6.44ZM8.8 3.11L11.04 7H6.56ZM15.2 3.11L17.44 7H12.96ZM6.56 13.65H11.04L8.8 17.54ZM12.96 13.65H17.44L15.2 17.54ZM12 14.21L14.24 18.09H9.76Z');
  const ic = ICONS.find(i => i.name === 'typeorm');
  const docs = ic.parts.filter(p => p.solid && typeof p.solid === 'string').map(p => p.solid).join('');
  own('typeorm', (s, b) => docs);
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
    'rspack', 'rust', 'sass', 'sequelize', 'solidity', 'solidjs', 'spring', 't3-stack', 'terraform', 'vue', 'qwik', 'redis'];
  for (const ic of ICONS) if (names.includes(ic.name)) ic.parts = walk(ic.parts, ['matlab', 'parcel', 'solidity', 't3-stack', 'vue', 'qwik', 'redis'].includes(ic.name) ? .85 : .93);
}
