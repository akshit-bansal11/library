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
