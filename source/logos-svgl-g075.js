/* Work and system logos, svgl group g075. */
{
  const add = (name, keys, parts) => icon({ name, src: 'own', keys, parts });
  const map = (d, f) => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (m, x, y) => f(+x, +y).map(n).join(' '));
  const fit = (d, k, cx = 12, cy = 12) => map(d, (x, y) => [12 + (x - cx) * k, 12 + (y - cy) * k]);
  const strong = solid => ({ tone: 2, style: 'solid', tones: ['duotone'], solid });

  { /* retain: two rounded corners that lock together */
    const a = 'M8 2.65L15.4 2.65Q17.45 2.75 17.45 4.7Q17.4 6.75 15.4 6.75L7.9 6.75Q6.15 6.85 6.15 8.4L6.15 16Q6.1 18.1 4.1 18.1Q2 18.05 2 16L2 9Q2 6.75 4.05 6.7Q6.05 6.7 6.05 4.9Q6.15 2.7 8 2.65Z';
    add('retain', 'retain, customer success, churn, retention, saas, loop', [
      { line: fit(a, .925), body: fit(a, .925), solid: a },
      { tone: 2, line: fit(fit(a, -1), .925), body: fit(fit(a, -1), .925), solid: fit(a, -1) }
    ]);
  }

  { /* roblox: the tilted square with a square hole */
    const out = 'M5.95 10.16L8.86 10.94L8.08 13.84L5.17 13.06Z';
    const hole = 'M6.71 11.48L7.53 11.71L7.31 12.52L6.5 12.29Z';
    const at = (d, k) => fit(d, k, 7.015, 12);
    add('roblox', 'roblox, games, gaming, platform, metaverse, tilted square', [
      { line: at(out, 5.1) + at(hole, 5.9), body: at(out, 5.1) + at(hole, 5.9), solid: at(out, 5.42) + at(hole, 5.42) },
      strong(at('M5.95 10.16L8.86 10.94L8.08 13.84L7.31 12.52L7.53 11.71L6.71 11.48Z', 5.42))
    ]);
  }

  { /* safari: compass */
    const ring = C(12, 12, 9.25);
    const red = 'M13.05 13.06L10.95 10.86L18.39 5.86Z', white = 'M13.05 13.06L10.95 10.86L5.61 18.06Z';
    add('safari', 'safari, browser, apple, compass, web, ios', [
      { line: ring, body: ring, solid: C(12, 12, 10) + red + white },
      { tone: 2, style: 'line', line: white, fill: red },
      { style: 'line', line: 'M12 4.5L12 5.5M12 18.5L12 19.5M4.5 12L5.5 12M18.5 12L19.5 12' },
      strong(red)
    ]);
  }

  { /* salesforce: cloud */
    const cloud = 'M10.32 6.53C10.97 5.86 11.87 5.44 12.86 5.44C14.18 5.44 15.33 6.17 15.94 7.27Q16.75 6.9 17.69 6.9C20.07 6.9 22 8.84 22 11.25C22 13.65 20.07 15.6 17.69 15.6Q17.25 15.6 16.84 15.51C16.3 16.47 15.27 17.13 14.09 17.13Q13.35 17.13 12.71 16.81C12.16 18.1 10.89 19 9.4 19C7.85 19 6.53 18.02 6.02 16.65Q5.7 16.72 5.34 16.72C3.49 16.72 2 15.21 2 13.34C2 12.1 2.67 11.01 3.67 10.42Q3.35 9.7 3.35 8.88C3.35 6.74 5.09 5 7.23 5C8.49 5 9.61 5.6 10.32 6.53Z';
    const rim = fit(cloud, .925);
    add('salesforce', 'salesforce, crm, cloud, sales, customer, enterprise', [
      { line: rim, body: rim, solid: cloud },
      strong('M15.94 7.27Q16.75 6.9 17.69 6.9C20.07 6.9 22 8.84 22 11.25C22 13.65 20.07 15.6 17.69 15.6Q17.25 15.6 16.84 15.51C16.3 16.47 15.27 17.13 14.09 17.13Q13.35 17.13 12.71 16.81C15.5 14.5 17 11 15.94 7.27Z')
    ]);
  }

  { /* sentry */
    const d = 'M13.59 4.09Q13 3.18 12 3.18Q11 3.18 10.39 4.09L7.75 8.6C11.85 10.65 14.55 14.71 14.86 19.28L13.01 19.28C12.7 15.36 10.35 11.9 6.82 10.18L4.38 14.39C6.36 15.28 7.76 17.12 8.08 19.27L3.83 19.27Q3.35 19.2 3.58 18.82L4.76 16.82Q4.15 16.3 3.41 16.06L2.25 18.06Q1.85 18.75 2.06 19.45Q2.4 20.75 3.83 20.8L9.65 20.8C9.87 18.09 8.65 15.46 6.44 13.87L7.37 12.27C10.16 14.18 11.72 17.43 11.49 20.8L16.42 20.8C16.66 15.69 14.15 10.84 9.85 8.07L11.72 4.86Q11.95 4.65 12.14 4.76L20.41 18.84Q20.55 19.25 20.14 19.29L18.24 19.29Q18.28 20.05 18.24 20.82L20.15 20.82Q21.95 20.6 22 18.97Q22 18.5 21.75 18.06Z';
    const rim = fit(d, .94);
    add('sentry', 'sentry, error tracking, monitoring, crash reports, debugging, performance', [
      { line: (s, b) => b ? '' : rim, fill: (s, b) => b ? rim : '', body: rim, solid: d },
      strong('M3.83 19.27Q3.35 19.2 3.58 18.82L4.76 16.82Q4.15 16.3 3.41 16.06L4.38 14.39C6.36 15.28 7.76 17.12 8.08 19.27Z')
    ]);
  }

  { /* slack: four turns of a drop and a bar */
    const turn = (d, k) => { for (let i = 0; i < k; i++) d = map(d, (x, y) => [24 - y, x]); return d; };
    const solid = 'M9.34 2C8.23 2 7.34 2.9 7.34 4C7.34 5.1 8.24 6 9.34 6L11.34 6L11.34 4C11.34 2.9 10.44 2 9.34 2ZM9.34 7.33L4.02 7.33C2.91 7.33 2.02 8.23 2.02 9.33C2.02 10.44 2.91 11.33 4.02 11.33L9.34 11.33C10.44 11.33 11.34 10.44 11.34 9.33C11.34 8.23 10.44 7.33 9.34 7.33Z';
    const line = 'M9.34 2.75C8.65 2.75 8.09 3.3 8.09 4C8.09 4.7 8.65 5.25 9.34 5.25L10.59 5.25L10.59 4C10.59 3.3 10.03 2.75 9.34 2.75ZM9.34 8.08L4.02 8.08C3.33 8.08 2.77 8.64 2.77 9.33C2.77 10.03 3.33 10.58 4.02 10.58L9.34 10.58C10.03 10.58 10.59 10.03 10.59 9.33C10.59 8.64 10.03 8.08 9.34 8.08Z';
    add('slack', 'slack, chat, messaging, team, work, channels', [0, 1, 2, 3].map(k => {
      const rim = turn(line, k);
      return { tone: k % 2 ? 2 : 1, line: rim, body: rim, solid: turn(solid, k) };
    }));
  }
}
