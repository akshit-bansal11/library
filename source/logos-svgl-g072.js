/* Work and system logos, svgl group g072. */
{
  const add = (name, keys, parts) => icon({ name, src: 'own', keys, parts });
  const fit = (d, k, cx = 12, cy = 12) => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (m, x, y) => n(12 + (x - cx) * k) + ' ' + n(12 + (y - cy) * k));
  const strong = solid => ({ tone: 2, style: 'solid', tones: ['duotone'], solid });
  const mark = (d, k, tone = 1) => ({ tone, line: fit(d, k), body: fit(d, k), solid: d });

  { /* plausible: two halves of a bent P */
    const low = 'M19.5 9.55C19.15 13 16.1 15.6 12.6 15.6L11.25 15.6L11.25 18.8C11.25 20.55 9.85 22 8.05 22L5.55 22Q4.45 21.95 4.45 20.9L4.45 14.3L6.1 11.95Q6.65 11.25 7.45 11.55L8.4 11.95Q9.3 12.3 9.75 11.6L12 8.45Q12.55 7.75 13.35 8.05L15.2 8.85Q16 9.15 16.5 8.45L18.65 5.45Q19.85 7.4 19.5 9.55Z';
    const top = 'M5.55 11.6Q6.15 10.75 7.7 10.95L8.7 11.35Q9 11.5 9.2 11.2L11.4 8.1Q12.35 6.9 13.6 7.45L15.45 8.25Q15.8 8.35 16 8.1L18.3 4.85Q16.2 2 12.75 2L5.55 2Q4.45 2.05 4.45 3.1L4.45 13.15Z';
    add('plausible-analytics', 'plausible, analytics, privacy, web statistics, traffic, p', [mark(low, .925), mark(top, .925, 2)]);
  }

  { /* postqued: interlocked p and q */
    const d = 'M8.75 2.55L17 2.55C20.5 2.6 22 4.8 22 8C22 11.5 20.2 13.55 16.6 13.55L7.5 13.55Q5.75 13.6 5.75 15.3L5.75 16.4Q5.85 17.75 7.4 17.75L8.65 17.75L8.65 14.15L11.8 14.15L11.8 21.45L7 21.45C3.5 21.4 2 19.5 2 16.2C2 12.5 3.8 10.25 7.4 10.25L16.8 10.25Q18.25 10.1 18.25 8.7L18.25 7.8Q18.3 6.15 16.8 6.1L12.45 6.1L12.45 9.6L8.75 9.6Z';
    add('postqued', 'postqued, social media, scheduling, posts, queue, publishing', [
      mark(d, .925), strong('M8.75 2.55L17 2.55C20.5 2.6 22 4.8 22 8C22 11.5 20.2 13.55 16.6 13.55L16.6 10.25Q18.25 10.1 18.25 8.7L18.25 7.8Q18.3 6.15 16.8 6.1L12.45 6.1L12.45 9.6L8.75 9.6Z')
    ]);
  }

  { /* powertoys: four coloured strips over three keys */
    const panel = s => box(5.4, 5.3, 18.6, 13.9, s ? 0 : .5);
    const keys = s => [5.4, 10.55, 15.75].map(x => box(x, 15.75, x + 2.85, 18.6, s ? 0 : .45)).join('');
    const rim = s => box(2.75, 2.75, 21.25, 21.25, s ? 0 : .9);
    add('powertoys', 'powertoys, microsoft, windows, utilities, tools, productivity', [
      { line: rim, body: rim, solid: s => box(2, 2, 22, 22, s ? 0 : .95) + panel(s) + keys(s) },
      { tone: 2, style: 'line', line: 'M8.7 6L8.7 13.25M12 6L12 13.25M15.3 6L15.3 13.25', fill: keys(false) },
      { tone: 2, style: 'solid', solid: 'M8.7 5.3L12 5.3L12 13.9L8.7 13.9ZM15.3 5.3L18.6 5.3L18.6 13.9L15.3 13.9Z' },
      strong(keys)
    ]);
  }

  { /* prisma */
    const out = 'M20.17 17.24L13.29 2.63Q12.95 2.05 12.35 2Q11.7 2 11.35 2.52L3.89 14.61Q3.55 15.2 3.9 15.82L7.55 21.47Q8.05 22.15 8.87 21.95L19.45 18.82Q20 18.65 20.18 18.19Q20.35 17.75 20.17 17.24Z';
    const hole = 'M18.63 17.86L9.65 20.52Q9.1 20.55 9.17 20.09L12.38 4.72Q12.6 4.3 12.96 4.66L18.9 17.27Q19.05 17.7 18.63 17.86Z';
    const rim = fit(out, .93);
    add('prisma', 'prisma, orm, database, typescript, query, schema', [
      { line: rim, body: rim, solid: out + hole },
      { style: 'line', line: fit(hole, .93) },
      strong('M12.35 2Q11.7 2 11.35 2.52L3.89 14.61Q3.55 15.2 3.9 15.82L7.55 21.47Q8.05 22.15 8.87 21.95L9.65 20.52Q9.1 20.55 9.17 20.09L12.38 4.72Z')
    ]);
  }

  { /* product hunt: P on a disc */
    const p = 'M8.5 7L13.2 7C15.5 7 17 8.5 17 10.5C17 12.5 15.5 14 13.2 14L10.5 14L10.5 17L8.5 17ZM10.5 9L10.5 12L13.2 12Q14.85 11.9 14.85 10.5Q14.85 9.1 13.2 9Z';
    const ring = C(12, 12, 9.25);
    add('product-hunt', 'product hunt, launch, startups, products, discovery, p', [
      { line: ring, body: ring, solid: C(12, 12, 10) + p },
      strong(p),
      { tone: 2, style: 'line', fill: p }
    ]);
  }

  { /* proton vpn: folded triangle */
    const out = 'M10.05 20C10.8 21.35 12.75 21.45 13.6 20.1L21.65 7.95C22.5 6.65 21.7 4.95 20.15 4.75L4.35 2.95C2.65 2.75 1.45 4.55 2.25 6Z';
    const inner = 'M10.5 18.7L16.65 9.45Q17.3 7.85 15.8 7.65L2.35 6.15L9.3 18.65Q9.9 19.35 10.5 18.7Z';
    add('proton-vpn', 'proton vpn, vpn, privacy, security, network, triangle', [
      { line: fit(out, .93), body: fit(out, .93), solid: out + inner + inner.replace(/(-?[\d.]+) (-?[\d.]+)/g, (m, x, y) => n(9.6 + (x - 9.6) * .68) + ' ' + n(11 + (y - 11) * .68)) },
      { tone: 2, style: 'line', line: fit(inner, .93) },
      strong(inner)
    ]);
  }
}
