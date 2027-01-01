/* Logo redraws from review/ref/geometry; every icon expands to the library's 16 variants. */
{
  const eve = 'M2 8.86H10.94V9.86H2Z M2 11.48H6.58V12.48H2Z M2 14.13H7.43V15.14H2Z M15.92 9.86L11.67 15.14H10.33L11.4 13.8L15.37 8.86H22V9.86Z M17.42 11.48H22V12.48H17.42Z M16.57 14.13H22V15.14H16.57Z';
  const marks = [
    'M2 8.86H10.94V9.86H2Z M2 11.48H6.58V12.48H2Z M2 14.13H7.43V15.14H2Z',
    'M10.33 15.14L15.92 8.86H17.42L11.67 15.14Z',
    'M15.37 8.86H22V9.86H15.92L11.67 15.14H10.33Z M17.42 11.48H22V12.48H17.42Z M16.57 14.13H22V15.14H16.57Z'
  ];
  
}
{
  const fire = 'M11.02 2C14.4 3.4 15.49 6.21 14.67 9.59C14.63 9.74 14.82 9.84 14.91 9.71C15.34 9.15 15.93 8.62 16.71 8.39C16.81 8.36 16.9 8.45 16.89 8.55C16.5 10.71 18.01 11.95 18.61 13.6C18.89 14.39 19.04 15.23 19.04 16.08C19.04 18.55 17.77 20.72 15.86 21.98C15.81 22.01 15.74 22.01 15.69 21.97C15.65 21.94 15.63 21.87 15.64 21.82C15.92 20.88 15.83 19.87 15.39 19C15.15 18.54 14.9 18.08 14.73 17.58C14.7 17.5 14.6 17.46 14.52 17.51C14.21 17.71 13.94 17.95 13.71 18.24C13.62 18.35 13.44 18.28 13.46 18.13C13.7 16.48 13.41 14.63 11.91 13.26C11.81 13.17 11.65 13.26 11.67 13.39C12.01 15.48 9.88 17.02 8.82 18.62C8.51 19.08 8.33 19.59 8.25 20.12C8.21 20.33 8.2 20.55 8.2 20.78C8.2 21.13 8.25 21.48 8.36 21.82C8.39 21.94 8.25 22.05 8.14 21.97C6.22 20.72 4.96 18.55 4.96 16.08C4.96 15.45 5.05 14.81 5.23 14.13C5.25 14.08 5.29 14.04 5.34 14.03C5.4 14.02 5.45 14.04 5.48 14.09C5.72 14.41 6.06 14.87 6.37 15.09C6.47 15.16 6.6 15.08 6.59 14.96C5.77 7.95 12.25 8.47 10.71 2.28C10.69 2.2 10.72 2.11 10.78 2.05C10.85 2 10.94 1.98 11.02 2Z';
  const flameLower = 'M4.96 15.3C5.4 15.9 5.95 16.3 6.6 16.4C7.5 16.6 8.5 15.8 9 15C9.8 13.7 10.2 12.6 11.8 12.5C13.5 12.6 14.4 14.5 14 16.2C13.9 16.7 13.6 17.5 13.7 18.2C14.4 17.6 14.5 17.6 14.7 17.6C15.1 18.5 15.7 19.3 15.8 20.1L15.86 21.98C13.4 23.5 9.4 22.6 8.14 21.97C6.22 20.72 4.96 18.55 4.96 16.08Z';
  const chip = box(2,2.25,22,21.75,3.54), inner = box(2.82,3.08,21.16,20.96);
  
}
{
  const tile = box(2,2.25,22,21.75,3.54), inner = box(2.82,3.08,21.16,20.96);
  const mark = 'M5.9 14.3Q6.8 14.9 7.9 14.9Q9.1 14.9 9.1 13.9Q9.1 13.1 7.8 12.5Q5.9 11.6 5.9 9.9Q5.9 7.6 8.5 7.5Q9.5 7.5 10.1 7.8V9.2Q9.4 8.8 8.6 8.8Q7.4 8.8 7.4 9.7Q7.4 10.5 8.7 11.1Q10.7 12 10.7 13.8Q10.7 16.1 8 16.1Q6.8 16.1 5.9 15.7ZM13 12.3Q13 9.2 16 9.2Q17.3 9.2 18.5 9.5V15.5Q18.5 18.3 15.5 18.3Q14.3 18.3 13.5 17.9V16.6Q14.4 17.1 15.3 17.1Q17 17.1 17 15.5V15.1Q16.3 15.6 15.3 15.6Q13 15.6 13 12.3ZM17 10.6Q16.5 10.4 16 10.4Q14.6 10.4 14.6 12.4Q14.6 14.3 15.8 14.3Q16.5 14.3 17 13.9Z';
  icon({ name:'substance-3d-stager', src:'own', keys: 'adobe, substance, 3d, stager, design, staging, tile, logo', parts:[
    { line:tile, body:tile, solid:tile + mark, tone:1 },
    { tone:2, solid:mark, style:'solid', tones:['duotone'] },
    { tone:2, style:'line', fill:mark }
  ] });
}
{
  const tile = box(2,2.25,22,21.75,3.54), inset = box(2.8,3.05,21.2,20.95);
  const xd = 'M12.52 7.38L10.02 11.5L12.68 15.88C12.7 15.91 12.71 15.94 12.7 15.97C12.69 16.01 12.66 15.98 12.61 15.99H10.7C10.57 15.99 10.47 15.98 10.42 15.9L8.72 12.72L6.81 16.01H4.97L7.52 11.64L5 7.37H6.96L8.87 10.53L10.58 7.28H12.45Z';
  const d = 'M16.37 16.17C14.2 16.17 12.86 14.9 12.86 12.76C12.86 10.65 14.33 9.22 16.75 9.22C16.9 9.22 17.05 9.23 17.18 9.25V6.62H19.04V14.53C19.04 14.9 19.07 15.3 19.09 15.52C18.3 15.93 17.35 16.17 16.37 16.17ZM17.18 14.5V10.83C17.02 10.79 16.84 10.77 16.68 10.77C15.51 10.77 14.76 11.48 14.76 12.67C14.76 13.84 15.46 14.56 16.53 14.56C16.76 14.56 16.99 14.54 17.18 14.5Z';
  const mark = xd + d;
  icon({ name:'xd', src:'own', keys: 'adobe, xd, design, experience, vector, prototype, tile, logo', parts:[
    { line:tile, body:tile, solid:tile + mark, tone:1 },
    { tone:2, solid:mark, style:'solid', tones:['duotone'] },
    { tone:2, style:'line', fill:mark }
  ] });
}

{
  const d = 'M2.5 8H10M2.5 12H6M2.5 16H7M10.8 16L16.2 8M16.2 8H21.5M18 12H21.5M17 16H21.5';
  icon({ name: 'eve', src: 'own', keys: 'eve, vercel, coding, platform, wordmark, slash, lines, logo', parts: [
    { tone: 2, line: d, solid: d, width: 1.8 },
    { tone: 2, style: 'line', body: d }
  ] });
}

/* Adobe letter marks on the tile their sisters use. zz-duo already lays a soft plate under some of them. */
{
  const solids = ps => ps.map(p => p.solid || '').join('');
  const normal = ps => ps.find(p => p.tones && p.tones.includes('normal') && p.solid).solid;
  const last = ps => ps[ps.length - 1].solid;
  const second = ps => ps[1].solid;
  const marks = {
    'dreamweaver': ps => normal(ps).split('M13.33')[0] + 'M11.6 9.4H13.1L14.3 14L15.6 9.4H16.9L18.2 14L19.4 9.4H20.8L19 16H17.5L16.2 11.5L14.9 16H13.4Z',
    'fontfolio': normal, 'indesign-server': solids, 'lightroom': solids, 'lightroom-classic': solids, 'media-encoder': solids, 'photoshop-camera': solids,
    'captivate': last, 'captivate-prime': last, 'capture': last, 'character-animator': last, 'coldfusion': last, 'coldfusion-builder': last,
    'framemaker': ps => ps[1].solid + ps[2].solid, 'robohelp': second, 'substance-3d-designer': second, 'substance-3d-painter': second, 'substance-3d-sampler': second,
    'presenter-video-express': () => box(4.8,6,14,13,1.5) + 'M8 7.8L11.8 9.5L8 11.2ZM14.8 8.8H18.8V16.4H10.2V14H11.4V15.2H17.6V10H14.8ZM13.8 17H15.2V18H17V19.2H12V18H13.8Z'
  };
  const plated = ['dreamweaver', 'fontfolio', 'indesign-server', 'lightroom', 'lightroom-classic', 'framemaker'];
  const line = s => box(2.75, 2.75, 21.25, 21.25, s ? 0 : 3.5);
  for (const ic of ICONS) {
    const pick = marks[ic.name];
    if (!pick) continue;
    const mark = pick(ic.parts).replaceAll('undefined', ''), tile = box(2, 2, 22, 22, 4);
    ic.parts = [
      { line, body: line },
      { style: 'line', tone: 2, fill: mark },
      { style: 'solid', tones: ['normal'], solid: tile + mark },
      ...(plated.includes(ic.name) ? [] : [{ style: 'solid', tones: ['duotone'], solid: tile }]),
      { style: 'solid', tones: ['duotone'], tone: 2, solid: mark }
    ];
  }
}

{
  const fire = 'M11.02 2C14.4 3.4 15.49 6.21 14.67 9.59C14.63 9.74 14.82 9.84 14.91 9.71C15.34 9.15 15.93 8.62 16.71 8.39C16.81 8.36 16.9 8.45 16.89 8.55C16.5 10.71 18.01 11.95 18.61 13.6C18.89 14.39 19.04 15.23 19.04 16.08C19.04 18.55 17.77 20.72 15.86 21.98C15.81 22.01 15.74 22.01 15.69 21.97C15.65 21.94 15.63 21.87 15.64 21.82C15.92 20.88 15.83 19.87 15.39 19C15.15 18.54 14.9 18.08 14.73 17.58C14.7 17.5 14.6 17.46 14.52 17.51C14.21 17.71 13.94 17.95 13.71 18.24C13.62 18.35 13.44 18.28 13.46 18.13C13.7 16.48 13.41 14.63 11.91 13.26C11.81 13.17 11.65 13.26 11.67 13.39C12.01 15.48 9.88 17.02 8.82 18.62C8.51 19.08 8.33 19.59 8.25 20.12C8.21 20.33 8.2 20.55 8.2 20.78C8.2 21.13 8.25 21.48 8.36 21.82C8.39 21.94 8.25 22.05 8.14 21.97C6.22 20.72 4.96 18.55 4.96 16.08C4.96 15.45 5.05 14.81 5.23 14.13C5.25 14.08 5.29 14.04 5.34 14.03C5.4 14.02 5.45 14.04 5.48 14.09C5.72 14.41 6.06 14.87 6.37 15.09C6.47 15.16 6.6 15.08 6.59 14.96C5.77 7.95 12.25 8.47 10.71 2.28C10.69 2.2 10.72 2.11 10.78 2.05C10.85 2 10.94 1.98 11.02 2Z';
  const inner = 'M12 13C14 15 14.8 16.6 14.4 18.6C14 20.6 10.4 20.8 9.8 18.6C9.4 16.4 11.4 15.4 12 13Z';
  icon({ name: 'firecrawl', src: 'own', keys: 'firecrawl, web, crawler, flame, search, scraping, data, logo', parts: [
    { line: fire, body: fire, solid: fire + inner },
    { tone: 2, style: 'solid', tones: ['duotone'], solid: inner }
  ] });
}
