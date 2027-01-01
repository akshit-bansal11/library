/* Adobe application marks redrawn on the 24 unit icon grid. */
{
  const F = 'M4.92 16V7.08H9.48L9.72 8.42H6.42V10.92H9.35V12.24H6.42V16Z';
  const m = 'M10.75 16V9.45H12.2V10.25C12.55 9.62 13.12 9.3 13.78 9.3C14.58 9.3 15.12 9.62 15.42 10.22C15.82 9.62 16.42 9.3 17.15 9.3C18.38 9.3 19 10.05 19 11.42V16H17.6V11.62C17.6 10.95 17.32 10.6 16.75 10.6C16.15 10.6 15.65 11.1 15.65 11.78V16H14.25V11.62C14.25 10.95 13.95 10.6 13.4 10.6C12.8 10.6 12.2 11.12 12.2 11.78V16Z';
  const ring = 'M2 2.25H22V21.75H2Z M2.83 3.08V20.92H21.17V3.08Z';
  const ringThin = 'M2.4 2.65H21.6V21.35H2.4Z M3.2 3.45V20.55H20.8V3.45Z';
  const ringBold = 'M3.25 3.5H20.75V20.5H3.25Z M4.1 4.35V19.65H19.9V4.35Z';
  icon({
    name: 'framemaker', src: 'own', keys: 'adobe, framemaker, publishing, technical, document, layout, typesetting, software',
    parts: [
      { line: (s, b) => b ? ringBold : ringThin, body: ringThin, solid: ring, tone: 1 },
      { line: F, body: F, fill: (s, b) => b ? F : '', solid: F, tone: 2 },
      { line: m, body: m, fill: (s, b) => b ? m : '', solid: m, tone: 2 }
    ]
  });
}
/* framemaker-server has the same mark as framemaker, with only the colours reversed. */
{
  const F = 'M7.2 16.1V7.3H12.9V8.65H8.95V10.9H12.35V12.25H8.95V16.1Z';
  const r = 'M13.7 16.03V9.36H15.45V10.25C15.95 9.6 16.7 9.23 17.6 9.23H17.72V11.07C16.85 11.02 16.12 11.2 15.56 11.66V16.03Z';
  const fWide = (x,y,w,h) => `M${x} ${y}H${x+w}V${y+1.35}H${x+1.75}V${y+3.6}H${x+w-.35}V${y+4.95}H${x+1.75}V${y+h}H${x}Z`;
  const rWide = 'M13.1 16.1V9.45H14.55V10.6C14.9 9.75 15.55 9.35 16.5 9.35V10.9C15.22 10.9 14.58 11.48 14.58 12.55V16.1Z';
  const iStem = x => `M${x} 7.24H${x+1.85}V16.03H${x}Z`;
  const iWide = x => `M${x-.35} 7.2H${x+2.2}V16.2H${x-.35}Z`;
  const c = 'M15.95 10.9C15.55 10.65 15.12 10.55 14.72 10.55C13.55 10.55 12.8 11.35 12.8 12.8C12.8 14.25 13.55 15.05 14.72 15.05C15.15 15.05 15.58 14.93 15.98 14.7L16.32 15.85C15.8 16.13 15.2 16.27 14.55 16.27C12.55 16.27 11.38 14.95 11.38 12.8C11.38 10.65 12.55 9.33 14.55 9.33C15.18 9.33 15.77 9.45 16.28 9.72Z';
  const d = 'M14.88 6.52H16.74V14.53C16.74 14.85 16.76 15.18 16.79 15.51L16.71 15.64C16.27 15.82 15.82 15.96 15.35 16.05C14.93 16.12 14.5 16.16 14.07 16.17C13.45 16.18 12.84 16.05 12.28 15.79C11.75 15.55 11.31 15.15 11.02 14.66C10.72 14.15 10.56 13.52 10.56 12.76C10.56 12.14 10.72 11.54 11.02 11C11.33 10.46 11.79 10.01 12.35 9.71C12.93 9.39 13.63 9.23 14.46 9.23C14.6 9.23 14.74 9.24 14.88 9.26ZM14.88 14.5V10.84C14.72 10.81 14.55 10.79 14.39 10.79C13.25 10.79 12.47 11.48 12.47 12.68C12.47 13.93 13.18 14.57 14.24 14.57C14.46 14.57 14.68 14.55 14.88 14.5Z';
  const app = (name, keys, letters) => {
    const bg = 'M18.46 2.25H5.54C3.59 2.25 2 3.84 2 5.79V18.21C2 20.16 3.59 21.75 5.54 21.75H18.46C20.41 21.75 22 20.16 22 18.21V5.79C22 3.84 20.41 2.25 18.46 2.25Z';
    const thin = letters.map(a => a[0]).join('');
    const bold = letters.map(a => a[1]).join('');
    icon({ name, src: 'own', keys, parts: [
      { line: bg, body: bg, solid: bg + bold, tone: 1 },
      { style: 'line', fill: (s, b) => b ? bold : '', tone: 2 },
      { style: 'solid', solid: bold, tone: 2, tones: ['duotone'] },
      { style: 'line', line: thin, body: thin, tone: 2 }
    ] });
  };
  const frescoF = 'M7.2 16.03V7.15H12.74L12.89 8.92H9.06V10.96H12.53V12.64H9.06V16.03Z';
  app('fresco', 'adobe, fresco, drawing, painting, illustration, brush, vector, software', [[frescoF, fWide(7.2,7.15,5.69,8.88)], [r, rWide]]);
  app('incopy', 'adobe, incopy, writing, copy, editing, publishing, text, software', [[iStem(8.19), iWide(8.19)], [c, c]]);
  app('indesign', 'adobe, indesign, layout, publishing, page, typography, design, software', [[iStem(7.41), iWide(7.41)], [d, d]]);
}
{
  /* Three flowing vertical ribbons crossed by five separated horizontal bands. */
  const ribbon = (x, y, w, h, shift) => `M${x} ${y}C${x+shift} ${y+1.5} ${x+shift} ${y+h-1.5} ${x} ${y+h}L${x+w} ${y+h}C${x+w+shift} ${y+h-1.5} ${x+w+shift} ${y+1.5} ${x+w} ${y}Z`;
  const bandsSoft = [
    ribbon(5.05,5.83,3.45,2,.45), ribbon(10.0,5.83,2.75,2,.38), ribbon(12.24,5.83,4.58,2,.3),
    ribbon(5.85,8.42,3.5,2,.3), ribbon(10.58,8.42,2.59,2,.22), ribbon(13.17,8.42,4.12,2,.14),
    ribbon(6.06,11,3.85,2,.15), ribbon(10.61,11,2.95,2,.08), ribbon(13.56,11,4.11,2,0),
    ribbon(6.88,13.58,3.85,2,-.12), ribbon(10.98,13.58,2.64,2,-.2), ribbon(13.62,13.58,4.49,2,-.28),
    ribbon(7.36,16.17,3.5,2,-.28), ribbon(11.46,16.17,1.68,2,-.35), ribbon(13.14,16.17,6.16,2,-.4)
  ].join('');
  const stripeLine = 'M5.05 5.83H8.5 M10 5.83H12.75 M12.24 5.83H16.82 M5.85 8.42H9.35 M10.58 8.42H13.17 M13.17 8.42H17.29 M6.06 11H9.91 M10.61 11H13.56 M13.56 11H17.67 M6.88 13.58H10.73 M10.98 13.58H13.62 M13.62 13.58H18.11 M7.36 16.17H10.86 M11.46 16.17H13.14 M13.14 16.17H19.3';
  
}

{
  const wave = 'M2.75 3H7C9.5 8 9.5 16 10 21H7C5.5 16 4.75 8 2.75 3ZM21.25 3H17C14.5 8 14.5 16 14 21H17C18.5 16 19.25 8 21.25 3ZM12 4C14 8.5 14 15.5 12 20C10 15.5 10 8.5 12 4Z';
  const left = 'M2 3H7L8.4 7.8H4ZM4.5 9.6H8.8L9.4 14.4H5.6ZM5.9 16.2H9.6L10 21H7Z', right = 'M22 3H17L15.6 7.8H20ZM19.5 9.6H15.2L14.6 14.4H18.4ZM18.1 16.2H14.4L14 21H17Z';
  const mid = 'M12 3L13.2 7.8H10.8ZM10.6 9.6H13.4Q13.8 12 13.4 14.4H10.6Q10.2 12 10.6 9.6ZM10.8 16.2H13.2L12 21Z';
  icon({ name: 'http-dynamic-streaming', src: 'own', keys: 'adobe, streaming, http, dynamic, video, media, delivery, bands', parts: [
    { line: wave, body: wave },
    { solid: left + right, style: 'solid' },
    { tone: 2, style: 'solid', solid: mid }
  ] });
}
