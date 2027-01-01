/* Six source logos redrawn on the library's 24 unit grid. */
{
  const outer = (s, b) => `M${b ? 4.0 : 3.8} 2H${b ? 8.0 : 7.6}V${b ? 12.8 : 12.73}C${b ? 8.0 : 7.6} ${b ? 15.1 : 15.73} ${b ? 9.8 : 9.8} ${b ? 17.5 : 18.16} 12 ${b ? 17.5 : 18.16}C${b ? 14.2 : 14.2} ${b ? 17.5 : 18.16} ${b ? 16.4 : 16.4} ${b ? 15.1 : 15.73} ${b ? 16.4 : 16.4} ${b ? 12.73 : 12.73}V2H20V12.73C20 18.1 16.1 22 12 22S4 18.1 4 12.73Z`;
  const inner = 'M6.57 2H10.41V12.73A1.59 1.59 0 0 0 12 14.32A1.59 1.59 0 0 0 13.59 12.73V2H17.43V12.73A5.43 5.43 0 0 1 12 18.16A5.43 5.43 0 0 1 6.57 12.73Z';
  icon({ name: 'vueuse', src: 'own', keys: 'vueuse, vue, composables, utilities, javascript, framework', parts: [
    { line: outer, body: outer, solid: 'M2.73 2H6.57V12.73A5.43 5.43 0 0 0 12 18.16A5.43 5.43 0 0 0 17.43 12.73V2H21.27V12.73A9.27 9.27 0 0 1 12 22A9.27 9.27 0 0 1 2.73 12.73Z', tone: 1 },
    { line: inner, body: inner, solid: 'M7.6 2H10.41V12.73A1.59 1.59 0 0 0 13.59 12.73V2H16.4V12.73A4.4 4.4 0 0 1 7.6 12.73Z', tone: 2 }
  ] });
}
{
  const circle = 'M12 3.18A8.82 8.82 0 1 0 12 20.82A8.82 8.82 0 1 0 12 3.18Z';
  const w = 'M8.67 10.33Q8.9 10.33 9.06 10.57L10.97 13.41L11.51 12.53Q11.92 11.8 12.3 12.49L12.85 13.4L15.86 9.09Q16.25 8.5 16.6 9.69L13.19 14.56Q12.83 15.1 12.44 14.5L11.92 13.66L11.4 14.5Q11 15.2 10.6 14.49L8.33 11.18Q7.92 10.55 8.67 10.33Z';
  icon({ name: 'wakatime', src: 'own', keys: 'wakatime, time, tracking, coding, clock, developer', parts: [
    { line: circle, body: circle, solid: 'M12 2A10 10 0 1 0 12 22A10 10 0 1 0 12 2ZM12 4A8 8 0 1 1 12 20A8 8 0 1 1 12 4Z' },
    { style: 'solid', solid: w, width: .9, tone: 2 },
    { line: (s,b) => b ? '' : w, fill: (s,b) => b ? w : '', solid: w, tone: 2 }
  ] });
}
{
  const hex = 'M6.64 3.84H17.36L22 12L17.36 20.16H6.64L2 12Z';
  const notch = 'M10 8.64H13.36L15.44 12L13.36 15.36H10L8.08 12Z';
  const black = 'M11.76 19.52L7.28 12L11.76 4.48H6.96L2.64 12L6.96 19.52Z';
  const right = 'M21.2 12L19.28 15.36L16.4 12L19.28 8.64Z';
  const upper = 'M18.96 8L15.92 11.68L14.16 8.64L16.88 4.48Z';
  const lower = 'M18.96 16L15.92 12.32L14.16 15.36L16.88 19.52Z';
  const bars = 'M9.68 8L11.76 4.48H16.88L18.96 8ZM14.16 8.64H19.28L21.04 11.68H15.92Z';
  const bars2 = 'M9.68 16L11.76 19.52H16.88L18.96 16ZM14.16 15.36H19.28L21.04 12.32H15.92Z';
  icon({ name: 'web-components', src: 'own', keys: 'web components, web, standards, custom elements, browser, hexagon', parts: [
    { line: hex + notch, body: hex + notch, solid: hex + notch },
    { line: black, body: black, solid: black, tone: 2 },
    { line: right, body: right, solid: right, tone: 2 },
    { line: upper, body: upper, solid: upper, tone: 2 },
    { line: lower, body: lower, solid: lower },
    { line: bars, body: bars, solid: bars, tone: 2 },
    { line: bars2, body: bars2, solid: bars2 }
  ] });
}
{
  const shape = 'M22 5.76L15.62 18.24H9.62L12.29 13.07H12.17C9.97 15.93 6.68 17.81 2 18.24V13.14C2 13.14 5 12.96 6.76 11.11H2V5.76H7.35V10.16H7.47L9.65 5.76H13.7V10.13H13.82L16.08 5.76Z';
  icon({ name: 'webflow', src: 'own', keys: 'webflow, web, design, website, visual, builder', parts: [
    { line: (s,b) => shape, body: shape, solid: shape, tone: 2 }
  ] });
}
{
  const wind = 'M12.42 5.52C12.42 3.58 10.84 2 8.9 2C6.86 2 5.63 3.53 5.63 5.01H7.64C7.64 4.6 8.03 4.01 8.9 4.01C9.73 4.01 10.41 4.69 10.41 5.52C10.41 6.35 9.8 7.02 8.27 7.02H2.8V9.03H8.27C10.85 9.03 12.42 7.46 12.42 5.52Z';
  const lower = 'M16.87 18.48C16.87 20.42 15.3 22 13.36 22C11.31 22 10.09 20.47 10.09 18.99H12.1C12.49 19.99 14.86 19.99 14.86 18.48C14.86 17.65 14.1 16.98 12.73 16.98H6.66V14.97H12.73C15.31 14.97 16.87 16.54 16.87 18.48Z';
  const mid = 'M17.4 5.1C15.18 5.1 13.62 6.79 13.62 9H15.4C15.4 7.9 16.2 7.1 17.4 7.1S19.2 7.9 19.2 9S18.42 11.01 16.3 11.01H2.8V13.02H16.6C19.74 13.02 21.2 11 21.2 9S19.7 5.1 17.4 5.1Z';
  const dash = 'M2.8 14.97H5.43V16.99H2.8Z';
  icon({ name: 'windicss', src: 'own', keys: 'windicss, wind, css, utility, framework, styling', parts: [
    { line: wind, body: wind, solid: wind, tone: 2 }, { line: lower, body: lower, solid: lower, tone: 2 },
    { line: mid, body: mid, solid: mid, tone: 2 }, { line: dash, body: dash, solid: dash, tone: 2 }
  ] });
}
{
  const ring = 'M12 2A10 10 0 1 0 12 22A10 10 0 1 0 12 2ZM12 2.46A9.54 9.54 0 1 1 12 21.54A9.54 9.54 0 1 1 12 2.46Z';
  const p1 = 'M3.42 12A8.58 8.58 0 0 0 8.26 19.72L4.16 8.51A8.5 8.5 0 0 0 3.42 12Z';
  const p2 = 'M17.79 11.57C17.79 10.51 17.41 9.77 17.08 9.2C16.65 8.49 16.24 7.9 16.24 7.19C16.24 6.4 16.84 5.67 17.68 5.67H17.79A8.58 8.58 0 0 0 4.83 7.29C5.22 7.3 7.67 7.19 7.73 7.9L9.87 17.27L11.74 11.64L10.41 7.98L9.51 7.9L14.11 7.19L13.18 7.98L16.28 17.2L17.14 14.34C17.51 13.15 17.79 12.3 17.79 11.57Z';
  const p3 = 'M12.15 12.75L9.58 20.23A8.58 8.58 0 0 0 14.85 20.09L14.79 19.97Z';
  const p4 = 'M19.53 7.88C19.58 8.45 19.58 8.77 19.58 8.77C19.58 9.64 19.42 10.62 18.93 11.84L16.31 19.41A8.58 8.58 0 0 0 19.53 7.88Z';
  icon({ name: 'wordpress', src: 'own', keys: 'wordpress, publishing, cms, website, blog, platform', parts: [
    { line: ring, body: ring, solid: ring },
    { line: p1, body: p1, solid: p1, tone: 2 }, { line: p2, body: p2, solid: p2, tone: 2 },
    { line: p3, body: p3, solid: p3, tone: 2 }, { line: p4, body: p4, solid: p4, tone: 2 }
  ] });
}
