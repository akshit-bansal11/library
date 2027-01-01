/* Work and system logos drawn from review/ref/geometry/ (still icons, 16 styles). */
{
  const shape = (line, solid, more = {}) => [
    { style: 'line', line, body: line, ...more },
    { style: 'solid', solid, ...more }
  ];
  const arc = (x, y, rx, ry, start, end, sweep = 1) => `M${x-rx} ${y}A${rx} ${ry} 0 1 ${sweep} ${x+rx} ${y}`;

  /* Eclipse: dark circular field, orange crescent, and three pale horizontal bands. */
  {
    const disc = C(13, 12, 8.95);
    const crescent = 'M11.7 2.65C6.2 2.65 2 6.83 2 12S6.2 21.35 11.7 21.35C7.1 20.65 3.6 16.72 3.6 12S7.1 3.35 11.7 2.65Z';
    const stripes = 'M4.2 9.45H21.6V10.35H4.2ZM4.1 11.55H22V12.45H4.1ZM4.2 13.65H21.6V14.55H4.2Z';
    const lower = 'M4.4 14.6H21.6C20.4 18.3 17.3 20.95 13 20.95C8.8 20.95 5.6 18.3 4.4 14.6Z';
    icon({ name: 'eclipse-ide', src: 'own', keys: 'eclipse, ide, development, code, editor, java, software, logo', parts: [
      ...shape((s,b) => C(13,12,b ? 8.55 : 8.2), disc, { tone: 2 }),
      ...shape((s,b) => 'M11.45 3.45C6.45 3.45 2.8 7.15 2.8 12S6.45 20.55 11.45 20.55C7.15 19.85 4.35 16.25 4.35 12S7.15 4.15 11.45 3.45Z', crescent, { tone: 1 }),
      { style: 'line', line: (s,b) => b ? 'M4.7 9.35H20.9M4.5 12H21.1M4.7 14.65H20.9' : 'M4.5 9.35H21M4.3 12H21.2M4.5 14.65H21', body: stripes, tone: 2 },
      { style: 'solid', solid: lower + stripes, tone: 2 },
      { style: 'solid', tone: 2, tones: ['duotone'], solid: crescent }
    ] });
  }

  /* Edge: three nested flowing lobes converge around the central opening. */
  {
    const blue = 'M15.2 21.45C8.1 23.2 2 18.7 2 12C2 8.6 4.5 5.8 8.25 5.8C12.1 5.8 14.55 8.15 14.55 11.95C14.55 14.9 11.9 17.2 9.55 17.2C9.55 20.1 12.1 21.6 15.2 21.45Z';
    const green = 'M12 2C17.55 2 22 5.8 22 10.5C22 13.9 19.25 16.1 16.35 16.1C13.75 16.1 12.45 14.55 12.45 12.25C12.45 9.65 14.15 8.8 16.2 8.8C18.05 8.8 19.25 9.6 20 10.75C19.35 5.8 15.65 2.4 12 2Z';
    const teal = 'M2 12C2.1 6.4 6.55 2 12 2C16.9 2 20.8 4.7 22 8.85C20.2 6.25 17.2 5.55 14.3 6.4C10.85 7.4 9.15 9.4 9.15 12.15C9.15 14.65 10.8 16.55 13.2 17.2C10.7 18.25 8.1 17.15 6.9 15.45C5.8 13.9 5.5 11.8 6.1 9.8C3.65 10.1 2 10.9 2 12Z';
    icon({ name: 'edge', src: 'own', keys: 'browser, web, microsoft, internet, edge, search, software, logo', parts: [
      ...shape((s,b) => blue, blue, { tone: 2 }),
      ...shape((s,b) => green, green, { tone: 2 }),
      ...shape((s,b) => teal, teal, { tone: 1 })
    ] });
  }

  /* Elementor: circular badge with a square E made from three bars. */
  {
    const circle = C(12,12,10);
    const e = 'M7.83 7.83H9.5V16.17H7.83ZM11.17 7.83H16.17V9.5H11.17ZM11.17 11.17H16.17V12.83H11.17ZM11.17 14.5H16.17V16.17H11.17Z';
    icon({ name: 'elementor', src: 'own', keys: 'website, page builder, web design, wordpress, elementor, editor, logo', parts: [
      ...shape((s,b) => C(12,12,b ? 9.1 : 9.3), circle, { tone: 2 }),
      { style: 'line', fill: e, tone: 1 },
      { style: 'solid', solid: circle + e, tone: 2 },
      { style: 'solid', tone: 2, tones: ['duotone'], solid: e }
    ] });
  }

  /* Emacs: rounded purple app tile and the characteristic continuous white stroke. */
  {
    const tile = box(2,2,22,22,3.25);
    const squiggle = 'M6.1 7.7C7.7 5.9 10.2 5.2 14.1 5.2C17.2 5.2 18.1 6.7 16.4 7.5L8 10.2C5.9 10.9 6.1 12.2 8.2 12.7L16.1 14.1C18.1 14.5 18.2 15.6 15.9 16.2L7.4 18.3C6.2 18.7 6.4 19.4 8 19.5L16.6 19.1';
    const stripe = 'M6.1 7.7C7.7 5.9 10.2 5.2 14.1 5.2C17.2 5.2 18.1 6.7 16.4 7.5L8 10.2C5.9 10.9 6.1 12.2 8.2 12.7L16.1 14.1C18.1 14.5 18.2 15.6 15.9 16.2L7.4 18.3C6.2 18.7 6.4 19.4 8 19.5L16.6 19.1';
    icon({ name: 'emacs', src: 'own', keys: 'editor, text, terminal, gnu, emacs, coding, software, logo', parts: [
      ...shape((s,b) => box(2.6,2.6,21.4,21.4,2.8), tile, { tone: 2 }),
      { style: 'line', line: stripe, body: stripe, tone: 1, width: 1.4 },
      { style: 'solid', solid: 'M5.36 7.8C6.9 5.4 10 4.19 14.55 4.19C18.2 4.19 19.6 7.2 16.1 8.4L8 10.9C7 11.2 7 11.65 8.2 11.9L16.45 13.45C20.2 14.1 19.5 17 16.35 17.8L7.5 20C5.7 20.45 5.4 17.55 7 17.1L15.1 15.05L8 13.7C3.7 12.9 3.8 9.25 7.2 8.1L15.8 5.7C12.3 5.15 9 5.85 7.3 8.2Z', tone: 1 }
    ] });
  }

  /* Expo: open, symmetric angular arch with two broad legs. */
  {
    const v = 'M11.45 3.35C11.75 2.85 12.25 2.85 12.55 3.35L21.7 19.1C22.55 20.55 21.45 22 20.1 22C19.35 22 18.8 21.6 18.35 20.85L12 10.15L5.65 20.85C5.2 21.6 4.65 22 3.9 22C2.55 22 1.45 20.55 2.3 19.1Z';
    const outline = 'M11.65 4.1L3.05 19.1C2.15 20.7 4.55 22.1 5.45 20.5L12 9.15L18.55 20.5C19.45 22.1 21.85 20.7 20.95 19.1L12.35 4.1C12.15 3.75 11.85 3.75 11.65 4.1Z';
    icon({ name: 'expo', src: 'own', keys: 'mobile, apps, react native, expo, development, framework, logo', parts: [
      ...shape((s,b) => outline, v, { tone: 2 })
    ] });
  }

  /* Firefox: flame ring, inner fox head, and the warm upper flame. */
  {
    const flame = 'M15.02 2C12.55 3.45 11.8 6.05 11.68 7.38C9.7 7.4 8.2 8.45 7.2 9.9C5.8 11.9 6.1 14.8 7.6 16.6C9.7 19.1 13.4 19.3 15.2 17.2C17 15.1 16.7 12.1 14.5 10.55C16.4 10.15 18.55 11.45 18.2 13.7C18 15.4 16.5 16.75 14.7 17.45C12.2 18.5 8.7 18.15 6.7 16.3C4.2 14 4.3 10.1 6.4 7.65C3.65 9.05 2.35 11.05 2.35 12.4C2.2 19.7 10.4 24.3 16.85 20.65C20.2 18.75 22 15.35 21.6 12.1C21.3 9.25 20.3 7.1 19 6.25C19.5 7.2 19.85 8.2 20 9.2C18.8 6.45 16.7 5.2 15.55 3C15.25 2.55 15.1 2.2 15.02 2Z';
    const outer = 'M15 2C12.5 3.5 11.8 6.1 11.7 7.4C7.8 7.8 5 10.6 5 13.7C5 17.5 8.1 20.3 11.7 20.45C15.9 20.6 18.6 18.1 19.7 15.75C20.75 13.6 20.65 11.3 20 9.2C19 6.5 16.9 5.3 15.55 3C15.25 2.55 15.1 2.2 15 2Z';
    const inner = 'M13.9 9.3C17.4 11 16.5 17 11.65 16.8C9.2 16.65 7.3 14.7 7.65 12.6C8.1 10.65 10.2 10.7 11.1 10.2C12.1 9.65 12.1 8.2 12 7.4C13.8 7.3 15.4 8.3 16.3 9.85C15.6 9.4 14.7 9.2 13.9 9.3Z';
    const tail = 'M2.4 12.1C2 15.5 4.4 18.8 7.8 20.4C11.2 22.05 15.3 21.65 18 19.35C15.6 20.55 12.9 20.5 10.7 19.5C7.7 18.15 6 15.4 6.5 12.5C5.2 11.2 3.5 10.7 2.4 12.1Z';
    icon({ name: 'firefox', src: 'own', keys: 'browser, web, firefox, internet, privacy, mozilla, software, logo', parts: [
      ...shape((s,b) => outer, outer, { tone: 2 }),
      ...shape((s,b) => inner, inner, { tone: 1 }),
      ...shape((s,b) => tail, tail, { tone: 2 }),
      { style: 'solid', tone: 2, tones: ['duotone'], solid: flame }
    ] });
  }
}
