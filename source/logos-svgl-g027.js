/* Six company marks redrawn on the shared 24 unit grid. */
{
  const left = 'M10.7 13.3L7.65 10.7C7.65 10.7 8.09 10.04 8.74 9.39C9.39 8.74 9.93 8.59 10.7 8.09C12.22 7.09 13.52 2.87 15.48 2.87L10.7 13.3Z';
  const base = 'M6.35 15.94L2 12.87L7.65 10.7L10.82 13.07L7.65 15.51Z';
  const wave = 'M15.48 2.87C17.65 2.87 21.13 14.61 22 17.65C22 17.65 18.95 14.77 17.22 15.04C15.49 15.32 14.84 17.89 12.99 19.72C11.78 20.91 10.7 21.13 10.7 21.13C10.7 21.13 10.61 17.6 8.52 16.35C7.43 15.7 6.35 15.91 6.35 15.91C6.35 15.91 8.98 14.65 10.47 12.36C11.96 10.07 13.96 2.87 15.48 2.87Z';
  icon({ name: 'matlab', src: 'own', keys: 'math, numerical, computing, wave, plot, matlab', parts: [
    { line: left, body: left, solid: left }, { line: base, body: base, solid: base, tone: 2 }, { line: wave, body: wave, solid: wave, tone: 2 }
  ] });
}
{
  const petal = i => {
    const a = -90 + i * 30, r = a * Math.PI / 180, ux = Math.cos(r), uy = Math.sin(r), vx = -uy, vy = ux;
    const point = (t, w) => `${(12 + t * ux + w * vx).toFixed(3)} ${(12 + t * uy + w * vy).toFixed(3)}`;
    return `M${point(4.4,0)}C${point(5.6,1.35)} ${point(7.5,1.35)} ${point(8.7,0)}C${point(7.5,-1.35)} ${point(5.6,-1.35)} ${point(4.4,0)}Z`;
  };
  const half = n => Array.from({ length: 12 }, (_, i) => i % 2 === n ? petal(i) : '').join('');
  const a = half(0), b = half(1);
  icon({ name: 'mediawiki', src: 'own', keys: 'wiki, media, petals, flower, knowledge, community', parts: [
    { line: a, body: a, solid: a },
    { line: b, body: b, solid: b, tone: 2 }
  ] });
}
{
  const cloud = 'M7.59 18.13C4.38 18.13 1.8 15.64 2.01 12.63C2.18 10.05 4.47 7.73 7.52 7.73C9.55 5.85 15.29 5.85 17.42 9.65C20.02 9.65 22 11.61 22 13.9C22 16.19 20.02 18.15 17.42 18.15Z';
  const sweep = 'M7.52 7.73C4.47 7.73 2.18 10.05 2.01 12.63C2.11 13.18 2.46 14.28 3.01 14.22C3.7 14.15 5.42 14.22 6.9 11.76C7.97 9.96 10.18 7.73 7.52 7.73Z';
  const topcloud = 'M7.54 18.14C7.54 18.14 15.99 18.15 17.42 18.15C20.02 18.15 22 16.19 22 13.9C22 11.61 19.98 9.65 17.42 9.65C14.86 9.65 13.39 11.43 12.28 13.36C10.98 15.63 9.33 18.11 7.54 18.14Z';
  icon({ name: 'microsoft-onedrive', src: 'own', keys: 'cloud, storage, microsoft, drive, files, sync', parts: [
    { line: cloud, body: cloud, solid: cloud },
    { style: 'solid', tones: ['normal'], tone: 2, solid: cloud + 'M7.54 18.14C9.33 18.11 10.98 15.63 12.28 13.36C13.39 11.43 14.86 9.65 17.42 9.65L17.3 10.7C15.5 10.8 14.3 12.1 13.3 13.9C11.9 16.4 10.3 18.1 8.9 18.14ZM7.4 8C9.6 8.2 7.9 10 6.9 11.76C5.6 13.9 4 14.3 2.6 14L2.5 13C3.8 13.2 5 12.6 6 11.1C7 9.6 8.2 8.9 7.4 8Z' },
    { line: sweep, body: sweep, tone: 2 }, { line: topcloud, body: topcloud, tone: 2 },
    { style: 'solid', tones: ['duotone'], tone: 2, solid: sweep }, { style: 'solid', tones: ['duotone'], tone: 2, solid: topcloud }
  ] });
}
{
  const c1 = C(10.5, 6.75, 4.75), c2 = C(17.3, 13.3, 4.4), c3 = C(13.5, 19.6, 2.4);
  const tile = box(3, 12, 11, 19.8, 1.6);
  const letter = 'M5.28 16.89L6.15 16.43C6.25 16.63 6.37 16.78 6.53 16.87C6.69 16.96 6.87 17.01 7.06 17.01C7.27 17.01 7.43 16.97 7.54 16.88C7.65 16.8 7.7 16.66 7.7 16.49C7.7 16.35 7.65 16.24 7.54 16.15C7.44 16.05 7.25 15.98 6.98 15.93C6.46 15.84 6.09 15.67 5.85 15.44C5.62 15.2 5.51 14.91 5.51 14.56C5.51 14.13 5.66 13.78 5.97 13.53C6.27 13.27 6.68 13.14 7.18 13.14C7.52 13.14 7.82 13.21 8.07 13.34C8.33 13.48 8.54 13.68 8.69 13.94L7.84 14.37C7.74 14.23 7.64 14.12 7.54 14.06C7.43 14 7.29 13.96 7.13 13.96C6.93 13.96 6.78 14 6.68 14.09C6.58 14.18 6.53 14.29 6.53 14.42C6.53 14.54 6.58 14.64 6.67 14.73C6.77 14.82 6.97 14.89 7.26 14.94C7.75 15.04 8.12 15.21 8.37 15.45C8.61 15.7 8.73 16.01 8.73 16.38C8.73 16.84 8.59 17.2 8.29 17.46C8 17.73 7.59 17.86 7.05 17.86C6.65 17.86 6.3 17.78 5.99 17.61C5.67 17.43 5.44 17.19 5.28 16.89Z';
  icon({ name: 'microsoft-sharepoint', src: 'own', keys: 'microsoft, sharepoint, collaboration, team, site, files', parts: [
    { line: c1, body: c1, solid: c1 }, { line: c2, body: c2, solid: c2, tone: 2 }, { line: c3, body: c3, solid: c3 },
    { line: tile, body: tile, solid: tile + letter, tone: 2 }, { fill: letter, tone: 2, style: 'line' },
      { solid: letter, tone: 1, style: 'solid', tones: ['duotone'] }
    ] });
}
