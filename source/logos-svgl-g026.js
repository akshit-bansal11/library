/* Six code logos traced from review/ref/geometry on the 24 unit grid. */
{
  const cut = (shape, mark) => shape + mark;
  const tileKraken = 'M12 2L2.65 6.58V17.4L12 22L21.35 17.41V6.59Z';
  const octo = 'M12 4.24C8.24 7.22 8.84 11.84 8.84 11.84C8.25 11.96 8.16 12.76 8.79 12.79C9.16 12.8 9.46 12.6 9.37 12.23C9.3 12.06 9.14 11.89 8.73 11.84C8.28 11.17 8.24 10.71 8.16 10.26C8 9.52 7.75 8.8 7.21 8.66C6.65 8.51 6.65 8.73 6.84 8.74C7.38 8.84 7.52 9.4 7.59 10.32C7.61 11 7.38 11.53 7.46 12.02C7.38 13.05 7.92 13.83 8.73 13.93C7.78 14.14 7.04 13.76 6.45 12.94C6.22 12.55 6.23 12.1 6.53 11.57L6.75 11.32C6.87 11.15 6.68 11.11 6.56 11.25C5.78 11.71 5.7 12.55 6.44 14.12C5.38 14.35 4.73 15.04 5.07 16.28C5.47 16.95 6.28 17.48 7.2 17.72C7.36 18.48 8.05 18.58 8.89 18.4C10.05 17.85 10.75 18.04 11.19 18.35C11.41 18.6 11.39 18.86 11.39 19.05C11.39 19.17 11.58 19.17 11.6 18.86C11.7 17.82 10.5 17.35 9.22 17.59C8.26 17.92 7.9 17.58 8.12 17.16C8.28 16.8 8.68 16.61 9.39 16.33C10.25 15.93 11.18 15.57 12.01 15.57C12.83 15.57 13.76 15.93 14.62 16.33C15.33 16.61 15.73 16.8 15.9 17.16C16.12 17.58 15.76 17.92 14.78 17.59C13.5 17.35 12.31 17.82 12.4 18.86C12.42 19.17 12.61 19.17 12.62 19.05C12.62 18.86 12.6 18.6 12.82 18.35C13.26 18.04 13.96 17.85 15.12 18.4C15.96 18.58 16.65 18.48 16.81 17.72C17.73 17.48 18.54 16.95 18.94 16.28C19.28 15.04 18.63 14.35 17.58 14.12C18.32 12.55 18.24 11.71 17.47 11.25C17.35 11.11 17.16 11.15 17.28 11.32L17.5 11.57C17.8 12.1 17.81 12.55 17.58 12.94C16.99 13.76 16.25 14.14 15.3 13.93C16.11 13.83 16.65 13.05 16.57 12.02C16.65 11.53 16.42 11 16.44 10.32C16.51 9.4 16.65 8.84 17.2 8.74C17.39 8.73 17.39 8.51 16.83 8.66C16.29 8.8 16.04 9.52 15.88 10.26C15.8 10.71 15.76 11.17 15.7 11.84C15.29 11.89 15.13 12.06 15.04 12.23C14.95 12.6 15.25 12.8 15.62 12.79C16.25 12.76 16.16 11.96 15.57 11.84C15.57 11.84 16.17 7.22 12 4.24Z';
  const tileL = (shape, mark) => [
    { line: shape, body: shape, solid: cut(shape, mark) },
    { tone: 2, fill: mark, style: 'line' },
    { tone: 2, solid: mark, tones: ['duotone'], style: 'solid' }
  ];
  icon({ name:'krakenjs', src:'own', keys: 'kraken, octopus, mascot, tile, code, javascript, framework', parts: tileL(tileKraken, octo) });
}
{
  const left = 'M21.2 6.6L17.75 4.65L14.05 6.75V10.75L10.15 13V4.48L6.37 2.3L2.8 4.4V17.35L10.25 21.65L17.7 17.35V13.25L21.2 11.2Z';
  const facets = 'M6.37 2.68L3.23 4.49L6.37 6.29L9.49 4.49ZM6.67 6.83V14.69L9.8 12.89V5.02ZM14.2 7.15V10.71L17.33 12.53V8.95ZM10.28 13.34L7 15.23L10.12 17L17.01 13.06L13.89 11.26Z';
  icon({ name:'laravel', src:'own', keys: 'laravel, php, framework, cube, ribbon, code', parts:[
    { line:'M21.7 6.6V10.9L17.95 13.1V17.35L10.25 21.8L2.65 17.4V4.5L6.37 2.35L10.1 4.5V12.6L13.65 10.6V6.6L17.65 4.45Z', body:'M21.7 6.6V10.9L17.95 13.1V17.35L10.25 21.8L2.65 17.4V4.5L6.37 2.35L10.1 4.5V12.6L13.65 10.6V6.6L17.65 4.45Z', },
    { solid:left, tones:['duotone'], style:'solid' },
    { solid:left+facets, style:'solid', tones:['normal'] },
    { tone:2, line:'M6.37 2.68L3.23 4.49L6.37 6.29L9.49 4.49ZM6.67 6.83V14.69L9.8 12.89V5.02ZM14.2 7.15V10.71L17.33 12.53V8.95ZM10.28 13.34L7 15.23L10.12 17L17.01 13.06L13.89 11.26Z', fill:facets, solid:facets, tones:['duotone'] }
  ] });
}
{
  const p1='M8 14L9.62 11.2L12.01 10.01L16.01 14.01L16.69 17.87L16 22L12 18L9.62 16.4Z';
  const p2='M12 18V10L16 6V14Z M4 18L8 22L8.58 18.21L8 14L5.65 15.48Z';
  const p3='M8 14V6L12 2V10Z M16 22V14L20 10V18Z M4 18V10L8 14Z';
  const p4='M8 22V14L12 18Z';
  const all=p1+' '+p2+' '+p3+' '+p4;
  icon({ name:'lit', src:'own', keys: 'lit, web, components, javascript, lightning, angular', parts:[
    { line:'M8 14L9.6 11.2L12 10L16 14L16.7 17.9L16 22L12 18L9.6 16.4Z', body:p1, solid:p1 },
    { tone:2, line:'M12 18V10L16 6V14Z M4 18L8 22L8.6 18.2L8 14L5.7 15.5Z', body:p2, solid:p2 },
    { tone:2, line:p3, body:p3, solid:p3 },
    { line:p4, body:p4, solid:p4 },
    { tone:2, solid:all, tones:['duotone'], style:'solid' }
  ] });
}
{
  const mug='M5.8 12.5H18.2V20.8H5.8Z M17.25 8.7H20.1V16.3H17.25Z';
  const handle='M18.2 10.6H19.1V11.5H18.2ZM19.1 11.5H20.1V16.3H19.1ZM18.2 16.3H19.1V17.2H18.2Z';
  const foam='M8.7 2H12.5V3H8.7ZM6.8 3H8.7V3.9H6.8ZM12.5 3H15.3V3.9H12.5ZM4.9 3.9H6.8V4.9H4.9ZM15.3 3.9H17.2V4.9H15.3ZM3.9 4.9H4.9V7.7H3.9ZM17.2 4.9H18.2V7.7H17.2ZM3 5.8H3.9V7.7H3ZM3.9 7.7H4.9V12.5H3.9Z M5.8 8.7H7.7V12.5H5.8Z M8.7 10.6H12.5V11.5H8.7Z';
  const bodyline='M8.7 2H12.5V3H8.7ZM6.8 3H8.7V3.9H6.8ZM12.5 3H15.3V3.9H12.5ZM4.9 3.9H6.8V4.9H4.9ZM15.3 3.9H17.2V4.9H15.3ZM3.9 4.9H4.9V7.7H3.9ZM17.2 4.9H18.2V7.7H17.2ZM3 5.8H3.9V7.7H3ZM3.9 7.7H4.9V12.5H3.9ZM5.8 8.7H7.7V12.5H5.8ZM8.7 10.6H12.5V11.5H8.7ZM5.8 12.5H18.2V21H5.8Z';
  icon({ name:'logbrew', src:'own', keys: 'logbrew, pixel, beer, mug, logs, brew', parts:[
    { line:bodyline, body:bodyline, solid:bodyline },
    { tone:2, line:mug, body:mug, solid:mug },
    { tone:2, line:handle, body:handle, solid:handle },
    { tone:2, solid:foam, tones:['duotone'], style:'solid' }
  ] });
}
{
  const disc='M19.64 12A7.64 7.64 0 1 1 4.36 12A7.64 7.64 0 1 1 19.64 12Z';
  const letters='M6.81 10.81H7.45V15.26H9.93V15.82H6.81Z M10.53 12.22H11.1V14.77Q11.1 15.48 11.85 15.48Q12.83 15.48 12.83 14.26V12.22H13.4V15.82H12.89V15.32Q12.4 15.98 11.68 15.98Q10.53 15.98 10.53 15Z M17.59 15.92Q16.65 16.2 16.61 15.45Q15.8 16.4 14.2 14.91Q14.2 13.84 15.99 13.73Q16.59 13.68 16.59 13.33Q16.59 12.64 15.78 12.64Q14.99 12.64 14.94 13.28H14.36Q14.37 12.11 15.8 12.11Q17.16 12.11 17.16 13.1V15.22Q17.16 15.5 17.59 15.49Z';
  const hole='M17.41 8.83A2.24 2.24 0 1 1 12.93 8.83A2.24 2.24 0 1 1 17.41 8.83Z';
  const bubble='M21.88 4.36A2.24 2.24 0 1 1 17.41 4.36A2.24 2.24 0 1 1 21.88 4.36Z';
  icon({ name:'lua', src:'own', keys: 'lua, programming, language, wordmark, disc, code', parts:[
    { line:disc, body:disc, solid:disc+hole+letters, tones:['normal'] },
    { line:disc, body:disc, solid:disc+hole, tones:['duotone'] },
    { tone:2, fill:letters, style:'line' },
    { tone:2, solid:letters, tones:['duotone'], style:'solid' },
    { tone:2, line:bubble, body:bubble, solid:bubble }
  ] });
}
{
  const disc='M12 2A10 10 0 1 1 12 22A10 10 0 1 1 12 2Z';
  const mark='M10.15 7.28Q9.95 7.5 10.3 8.35C11.46 9.21 12.13 10.53 12.13 11.97C12.13 13.41 11.46 14.73 10.3 15.59Q9.8 16 10.15 16.65Q10.5 17.1 11.21 16.81Q11.7 16.4 12.18 15.9H14.33Q15.09 15.9 15.09 14.76Q15.09 14.38 14.33 14.38H13.14C13.8 12.8 13.8 11.1 13.14 9.55H14.33Q15.09 9.55 15.09 8.79Q15.09 8.03 14.33 8.03H12.18Q11.7 7.5 11.21 7.12Q10.6 6.7 10.15 7.28Z';
  const dot='M10.07 10.58A1.13 1.13 0 1 1 10.07 12.85A1.13 1.13 0 1 1 10.07 10.58Z';
  icon({ name:'mantine', src:'own', keys: 'mantine, framework, dotnet, circle, mark, logo', parts:[
    { line:disc, body:disc, solid:disc+mark+dot },
    { tone:2, fill:mark+' '+dot, style:'line' },
    { tone:2, solid:mark+' '+dot, tones:['duotone'], style:'solid' }
  ] });
}

/* Marks of this lane whose ink reached past the live area, scaled down about the centre. */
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
  const tight = ['elysiajs', 'flask-logo', 'kotlin', 'lit'];
  for (const ic of ICONS) if (tight.includes(ic.name)) ic.parts = walk(ic.parts, .88);
  const names = ['fastify', 'kokonut-ui', 'typesafe-ai', 'biomejs', 'langchain', 'microsoft-editor', 'qdrant', 'xata'];
  for (const ic of ICONS) if (names.includes(ic.name)) ic.parts = walk(ic.parts, .92);
}
