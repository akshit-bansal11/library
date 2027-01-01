/* Redrawn from the measured geometry in review/ref/geometry. */
{
  const upperLeft = 'M12.42 5.52C12.42 3.58 10.84 2 8.9 2C6.86 2 5.63 3.53 5.63 5.01H7.64C7.64 4.6 8.03 4.01 8.9 4.01C9.73 4.01 10.41 4.69 10.41 5.52C10.41 6.35 9.8 7.02 8.27 7.02H2.8V9.03H8.27C10.85 9.03 12.42 7.46 12.42 5.52Z';
  const lowerRight = 'M16.87 18.48C16.87 20.42 15.3 22 13.36 22C11.31 22 10.09 20.47 10.09 18.99H12.1C12.1 19.4 12.49 19.99 13.36 19.99C14.19 19.99 14.86 19.31 14.86 18.48C14.86 17.65 14.1 16.98 12.73 16.98H6.66V14.97H12.73C15.31 14.97 16.87 16.54 16.87 18.48Z';
  const middle = 'M17.4 5.1C15.18 5.1 13.62 6.79 13.62 9H15.4C15.4 7.9 16.2 7.1 17.4 7.1C18.6 7.1 19.2 7.9 19.2 9C19.2 10.1 18.42 11.01 16.3 11.01H2.8V13.02H16.6C19.74 13.02 21.2 11 21.2 9C21.2 6.79 19.7 5.1 17.4 5.1Z';
  const short = 'M2.8 14.97H5.43V16.99H2.8Z';
  icon({ name: 'windicss', src: 'own', keys: 'windicss, wind, css, framework, cloud, breeze, brand', parts: [
    { line: upperLeft, body: upperLeft, solid: upperLeft },
    { line: middle, body: middle, solid: middle, tone: 2 },
    { line: lowerRight, body: lowerRight, solid: lowerRight },
    { line: short, body: short, solid: short, tone: 2 }
  ] });
}

{
  const device = 'M7.8 3.7H19.1V4.5H19.6V5H20.1V7.6H20.6V11.7H21.1V14.8H21.6V17.3H21.1V17.8H20.6V18.3H18.6V19.9H18.5V20.2H6.1V19.9H5.6V19.3H5.4V17.8H4.4V17.3H3.9V16.8H3.4V16.3H2.9V15.3H2.4V10.2H2.9V9.2H3.4V8.4H3.9V7.1H4.4V6.7H4.9V6H5.4V5.5H6V5H6.5V4.5H7.9Z';
  const screen = 'M10.05 6.11H18.05V7.68H18.52V11.71H18.96V12.71H10.54V10.2H10.05Z';
  const top = 'M9.52 5.53H18.56V6.66H19.05V10.63H19.56V13.33H9.96V10.23H9.52Z';
  const pixels = ['M12.38 7.3H12.98V9.16H12.4Z','M15.73 7.3H16.32V9.16H15.73Z','M14.57 8.39H15.15V10.23H14.57Z','M13.02 10.56H15.9V11.76H13.53V11.18H13.02Z','M15.9 10.56H16.43V11.18H15.9Z','M10.05 14.74H11.71V15.19H10.54V16.5H10.05Z','M11.71 15.19H12.2V16.5H11.71Z','M18.45 14.74H20.11V15.19H18.93V16.5H18.45Z','M20.11 15.19H20.59V16.5H20.11Z'];
  const holeScreen = 'M10.05 6.11H18.05V7.68H18.52V11.71H18.96V12.71H10.54V10.2H10.05Z';
  const cuts = pixels.join('');
  icon({ name: 'openhunts', src: 'own', keys: 'openhunts, handheld, game, pixel, console, screen, brand', parts: [
    { line: device, body: device, solid: device + holeScreen + cuts },
    { line: top, body: top },
    { tone: 1, tones: ['duotone'], style: 'solid', solid: screen },
    { tone: 2, style: 'line', fill: cuts },
    { tone: 2, style: 'solid', tones: ['duotone'], solid: cuts }
  ] });
}

{
  const oval = 'M22 11.62C22 8.02 17.51 5.1 12 5.1C6.47 5.1 2 8.02 2 11.62V11.99C2 15.8 5.92 18.9 12 18.9C18.13 18.9 22 15.8 22 11.99Z';
  const inner = 'M21.6 11.62C21.6 15.01 17.31 17.76 12 17.76C6.69 17.76 2.4 15.01 2.4 11.62C2.4 8.22 6.69 5.47 12 5.47C17.31 5.5 21.6 8.22 21.6 11.62Z';
  const handshake = 'M17.21 12.58C16.4 11.8 14.1 9.86 13.41 9.34C13.02 9.04 12.79 8.96 12.55 8.92C12.25 8.92 11.8 9.06 11.01 9.63C10.61 9.96 10.24 10.23 9.92 10.3C9.49 10.43 8.95 10.3 8.7 10.15C8.5 10.01 8.53 9.93 8.6 9.86L9.74 8.32C9.47 8.35 9.22 8.42 8.97 8.49C8.67 8.57 8.38 8.67 8.08 8.67C7.96 8.67 7.29 8.57 7.16 8.52C6.39 8.32 5.72 8.1 4.7 7.63C3.49 8.52 2.69 9.63 2.47 10.87C2.65 10.92 2.92 11 3.04 11.02C5.77 11.62 6.62 12.26 6.79 12.38C6.96 12.21 7.19 12.09 7.46 12.09C7.76 12.09 8.03 12.24 8.2 12.48C8.58 12.26 9.49 12.73 9.79 12.83C10.16 12.65 11.18 13.08 11.16 13.94C11.85 13.94 12.35 14.44 12.35 15.04C12.4 15.38 13.17 15.8 13.61 15.6C13.89 15.41 12.74 14.49 12.79 14.44C12.84 14.39 12.92 14.47 12.97 14.51L14.06 15.43C14.48 15.43 14.8 15.13 14.8 15.13C15 14.89 14.78 14.64 14.78 14.64L13.89 13.62C13.76 13.5 13.81 13.45 13.86 13.5L15.92 14.51C16.19 14.34 16.24 14.12 16.24 13.94L14.8 12.33C14.68 12.24 14.68 12.16 14.73 12.16C14.78 12.11 14.85 12.19 14.9 12.24L16.37 13.52C16.74 13.8 17.21 13.5 17.21 13.5C17.48 13.25 17.43 12.78 17.21 12.58Z';
  icon({ name: 'mercado-libre', src: 'own', keys: 'mercado libre, handshake, market, commerce, oval, hands, brand', parts: [
    { line: oval, body: oval, solid: oval + inner, tone: 2 },
    { body: inner, tone: 1, style: 'line' },
    { tone: 1, style: 'solid', solid: inner },
    { line: handshake, body: handshake, solid: handshake, tone: 2 }
  ] });
}

{
  const sector = (mid, half, inner, outer) => {
    const pt = (a, r) => `${(12 + r * Math.cos(a * Math.PI / 180)).toFixed(3)} ${(12 + r * Math.sin(a * Math.PI / 180)).toFixed(3)}`;
    const a = mid - half, b = mid + half;
    return `M${pt(a, inner)}L${pt(a, outer)}A${outer} ${outer} 0 0 1 ${pt(b, outer)}L${pt(b, inner)}A${inner} ${inner} 0 0 0 ${pt(a, inner)}Z`;
  };
  const segments = Array.from({ length: 8 }, (_, i) => {
    const d = sector(90 + i * 45, 17, 4.8, 10);
    return { line: d, body: d, solid: d, tone: i % 2 ? 2 : 1 };
  });
  icon({ name: 'formance', src: 'own', keys: 'formance, radial, wheel, circle, spokes, finance, brand', parts: segments });
}

{
  const head = 'M6.25 6.4C6.25 6.4 7.5 8.98 10.43 8.91C16.55 8.75 17.63 5.56 17.78 5.1C17.93 4.63 18.17 4.7 18.22 5.13C20.22 23.27 4.36 15.48 3.79 12.4C6.94 11.47 6.18 9.71 6.18 9.71Z';
  const smile = 'M8.58 14.05C11.51 14.64 13.01 14.09 13.88 13.42C13.65 13.12 13.25 12.8 13.25 12.8C14.28 13.08 14.64 13.55 14.68 14.89C14.47 14.37 14.08 14.17 14.02 13.96C13.24 15.05 11.28 15 8.58 14.05Z';
  const eyeL = 'M5.7 10.3A1.8 1.8 0 1 0 9.3 10.3A1.8 1.8 0 1 0 5.7 10.3Z';
  const eyeR = 'M9.2 10.5A2.2 2.2 0 1 0 13.6 10.5A2.2 2.2 0 1 0 9.2 10.5Z';
  const brush = 'M13.49 14.46L17.65 16.67L18.05 15.87C16.55 14.77 13.79 13.98 13.79 13.98C13.31 13.75 13.16 14.18 13.49 14.46Z';
  icon({ name: 'gimp', src: 'own', keys: 'gimp, mascot, gnu, head, eye, brush, image editor', parts: [
    { line: head, body: head, solid: head },
    { line: (s, b) => b ? '' : smile, fill: (s, b) => b ? smile : '', body: smile, solid: smile, tone: 2 },
    { line: (s, b) => b ? '' : eyeL, fill: (s, b) => b ? eyeL : '', body: eyeL, solid: eyeL, tone: 2 },
    { line: (s, b) => b ? '' : eyeR, fill: (s, b) => b ? eyeR : '', body: eyeR, solid: eyeR, tone: 2 },
    { line: (s, b) => b ? '' : brush, fill: (s, b) => b ? brush : '', body: brush, solid: brush, tone: 2 }
  ] });
}

{
  const body = 'M21.56 5.36C21.25 5.37 21.35 5.46 20.68 5.62C20.01 5.79 19.19 5.73 18.46 6.04C16.29 6.95 15.85 10.06 13.88 11.17C12.41 12.01 10.92 12.07 9.59 12.49C8.62 12.82 7.72 13.34 6.95 14.01C6.33 14.55 6.32 15.01 5.67 15.69C4.98 16.4 2.94 15.69 2 16.79C2.3 17.09 2.43 17.18 3.02 17.1C2.9 17.33 2.18 17.52 2.31 17.87C2.47 18.22 4.21 18.47 5.8 17.51C6.53 17.07 7.13 16.42 8.27 16.26C9.76 16.07 11.48 16.4 13.2 16.65C12.94 17.4 12.42 17.91 12.02 18.52C11.88 18.65 12.27 18.68 12.7 18.59C13.48 18.4 14.05 18.24 14.65 17.89C15.38 17.47 15.48 16.38 16.38 16.15C16.88 16.91 18.23 17.09 19.07 16.48C18.34 16.27 18.13 14.7 18.38 14.01C18.61 13.36 18.84 12.31 19.08 11.45C19.34 10.51 19.43 9.35 19.74 8.87C20.21 8.17 20.72 7.92 21.16 7.52C21.61 7.12 22.02 6.72 22 5.8C22 5.51 21.84 5.35 21.56 5.36Z';
  const eye = 'M19.82 6.8A.25.25 0 1 0 20.32 6.8A.25.25 0 1 0 19.82 6.8Z';
  const muzzle = 'M8.58 14.05C11.51 14.64 13.01 14.09 13.88 13.42C13.65 13.12 13.25 12.8 13.25 12.8C14.28 13.08 14.64 13.55 14.68 14.89C14.47 14.37 14.08 14.17 14.02 13.96C13.24 15.05 11.28 15 8.58 14.05Z';
  icon({ name: 'mariadb', src: 'own', keys: 'mariadb, seal, database, sea lion, animal, dolphin, brand', parts: [
    { line: body, body: body, solid: body },
    { line: (s, b) => b ? '' : muzzle, fill: (s, b) => b ? muzzle : '', body: muzzle, solid: muzzle, tone: 2 },
    { line: (s, b) => b ? '' : eye, fill: (s, b) => b ? eye : '', body: eye, solid: eye, tone: 2 }
  ] });
}
