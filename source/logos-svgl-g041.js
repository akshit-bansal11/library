/* Redrawn from the supplied geometry sheets on the library's 24 unit grid. */
{
  const ring = C(12, 12, 9.25), inner = C(12, 12, 6.75);
  const dot = (x, y, r = 2) => C(x, y, r);
  icon({
    name: 'twilio', src: 'own', keys: 'twilio, communication, messaging, api, sms, phone, cloud, logo',
    parts: [
      { line: ring, body: ring, solid: ring + inner },
      ...[[14.475, 9.51], [14.475, 14.49], [9.5, 14.49], [9.5, 9.51]].map(([x, y]) => ({
        line: (s, b) => C(x, y, b ? 1.55 : 1.6), fill: (s, b) => C(x, y, b ? 1.55 : 1.6), body: C(x, y, 1.6),
        solid: dot(x, y, 1.6), tone: 2
      }))
    ]
  });
}
{
  const left = 'M10.09 11.93L7.06 9.44L4.52 12.73Q4.08 13.35 4.36 13.93L6.77 20.05Q7.12 20.88 7.96 20.98L16.01 22L14.7 18.77Q12.7 14.02 10.09 11.93Z';
  const right = 'M19.67 15.35L17.23 9.1Q16.97 8.35 16.17 8.3L9.42 7.77Q8.48 7.69 8.16 6.99L6.81 2L5.87 4.2Q5.5 5.13 6.27 5.88L10.29 9.28Q14.63 12.84 15.36 18.09L16 21.99L19.54 16.45Q19.83 15.91 19.67 15.35Z';
  icon({
    name: 'typegpu', src: 'own', keys: 'typegpu, gpu, graphics, typescript, shader, compute, webgpu, logo',
    parts: [
      { line: left, body: left, solid: left, tone: 1 },
      { line: right, body: right, solid: right, tone: 2 }
    ]
  });
}
{
  const doc = (y, Y) => `M8.26 ${y}Q8.26 ${y - .44} 8.7 ${y - .44}H12.83Q13.27 ${y - .44} 13.27 ${y}V${Y - .44}Q13.27 ${Y} 12.83 ${Y}H8.7Q8.26 ${Y} 8.26 ${Y - .44}Z`;
  const rows = (y, step) => [0, 1, 2, 3].map(i => `M8.99 ${y + i * step}H12.58`);
  const braceL = 'M6.38 2.95Q3.2 2.95 3.2 5.1V10.1Q3.2 12 2 12Q3.2 12 3.2 13.9V18.9Q3.2 21.05 6.38 21.05';
  const braceR = 'M17.62 2.95Q20.8 2.95 20.8 5.1V10.1Q20.8 12 22 12Q20.8 12 20.8 13.9V18.9Q20.8 21.05 17.62 21.05';
  const bfill = 'M6.38 2.95V4.14Q4.5 4 4.5 5.3V10.1Q4.5 11.45 2 12V12.7Q4.5 13.25 4.5 14.6V18.7Q4.5 20 6.38 19.88V21.05Q2.2 21.3 2 18.9V13.8Q2 12.7 .9 12.7V11.3Q2 11.3 2 10.2V5.1Q2 2.7 6.38 2.95Z';
  const bfillR = 'M17.62 2.95V4.14Q19.5 4 19.5 5.3V10.2Q19.5 11.3 22 11.3V12.7Q19.5 12.7 19.5 13.8V18.7Q19.5 20 17.62 19.86V21.05Q21.8 21.3 22 18.9V13.8Q22 12.7 23.1 12.7V11.3Q22 11.3 22 10.2V5.1Q21.8 2.7 17.62 2.95Z';
  icon({
    name: 'typeorm', src: 'own', keys: 'typeorm, database, orm, typescript, code, brackets, files, logo',
    parts: [
      { line: braceL, body: braceL, fill: (s, b) => b ? bfill : '', solid: bfill, tone: 1 },
      { line: braceR, body: braceR, fill: (s, b) => b ? bfillR : '', solid: bfillR, tone: 2 },
      ...[5.89, 12.88].map(y => ({ line: doc(y, y + 5.08), body: doc(y, y + 5.08), solid: doc(y, y + 5.08), tone: 1 })),
      ...[6.53, 7.66, 8.89, 10.17, 13.52, 14.65, 15.88, 17.16].map(y => ({ line: `M8.99 ${y}H12.58`, body: `M8.99 ${y}H12.58`, fill: `M8.99 ${y - .12}H12.58V${y + .12}H8.99Z`, solid: `M8.99 ${y - .12}H12.58V${y + .12}H8.99Z`, tone: 2 })),
      { line: 'M14.02 8.55H15.5V15.47H14.02', body: 'M14.02 8.55H15.5V15.47H14.02', solid: 'M14.02 8.43H15.74V15.6H14.02Z', tone: 2 }
    ]
  });
}
{
  const upper = 'M7.49 16.51C4.17 13.19 4.17 7.81 7.49 4.49C10.81 1.17 16.19 1.17 19.51 4.49L18.01 5.99C15.52 3.5 11.48 3.5 9 5.99C6.51 8.48 6.51 12.52 9 15Z';
  const middle = 'M7.49 16.51C9.15 18.17 11.84 18.17 13.5 16.51C15.16 14.85 15.16 12.16 13.5 10.5L12 12C12.83 12.83 12.83 14.17 12 15C11.17 15.83 9.83 15.83 9 15Z';
  const lower = 'M16.51 7.49C19.83 10.81 19.83 16.19 16.51 19.51C13.19 22.83 7.81 22.83 4.49 19.51L5.99 18.01C8.48 20.5 12.52 20.5 15 18.01C17.49 15.52 17.49 11.48 15 9Z';
  icon({
    name: 'unjs', src: 'own', keys: 'unjs, javascript, framework, tools, runtime, server, un, logo',
    parts: [
      { line: upper, body: upper, solid: upper, tone: 1 },
      { line: middle, body: middle, solid: middle, tone: 2 },
      { line: lower, body: lower, solid: lower, tone: 1 }
    ]
  });
}
{
  const cap = 'M12.72 6.67A4.64 4.64 0 0 1 22 6.67V10.84Q22 11.31 21.54 11.31H13.18Q12.72 11.31 12.72 10.84Z';
  const left = 'M11.28 17.33A4.64 4.64 0 0 1 2 17.33V13.16Q2 12.69 2.46 12.69H10.82Q11.28 12.69 11.28 13.16Z';
  const right = 'M12.72 17.33A4.64 4.64 0 1 0 22 17.33A4.64 4.64 0 0 0 12.72 17.33Z';
  icon({
    name: 'unocss', src: 'own', keys: 'unocss, css, utility, styling, framework, frontend, atomic, logo',
    parts: [
      { line: cap, body: cap, solid: cap, tone: 1 },
      { line: left, body: left, solid: left, tone: 2 },
      { line: right, body: right, solid: right, tone: 1 }
    ]
  });
}
{
  const band1 = 'M4.49 19.51C7.81 22.83 13.19 22.83 16.51 19.51C19.83 16.19 19.83 10.81 16.51 7.49L15 9C17.49 11.48 17.49 15.52 15 18.01C12.52 20.5 8.48 20.5 5.99 18.01Z';
  const band2 = 'M7.49 16.51C9.15 18.17 11.84 18.17 13.5 16.51C15.16 14.85 15.16 12.16 13.5 10.5L12 12C12.83 12.83 12.83 14.17 12 15C11.17 15.83 9.83 15.83 9 15Z M19.51 4.49C16.19 1.17 10.81 1.17 7.49 4.49C4.17 7.81 4.17 13.19 7.49 16.51L9 15C6.51 12.52 6.51 8.48 9 5.99C11.48 3.5 15.52 3.5 18.01 5.99Z';
  const band3 = 'M16.51 7.49C14.85 5.83 12.16 5.83 10.5 7.49C8.84 9.15 8.84 11.84 10.5 13.5L12 12C11.17 11.17 11.17 9.83 12 9C12.83 8.17 14.17 8.17 15 9Z';
  icon({
    name: 'upstash', src: 'own', keys: 'upstash, redis, database, serverless, cache, messaging, storage, logo',
    parts: [
      { line: band1, body: band1, solid: band1, tone: 1 },
      { line: band2, body: band2, solid: band2, tone: 2 },
      { line: band3, body: band3, solid: band3, tone: 1 }
    ]
  });
}
