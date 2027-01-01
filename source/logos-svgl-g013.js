/* Logos measured from review/ref/geometry and the originals sheet. */
{
  const muse = (sharp, bold) => `M${bold ? 3.25 : 2.75} 11.1 C${bold ? 4.1 : 3.5} 9.75 5.25 7.25 6.15 7.25 C7.25 7.25 7.55 8.15 7.25 10.3 L6.7 14.35 C7.95 12 9.65 8.3 10.9 8.3 C12.05 8.3 11.35 11.35 11.05 13.9 C12.15 12 14.1 8.5 15.35 8.5 C16.55 8.5 15.45 13.8 15.45 15.05 C16.5 13.55 18.25 10.9 19.45 10.9 C20.95 10.9 20.55 12.4 19.55 14.15 C18.3 16.35 16.95 18.45 15.85 18.45 C14.25 18.45 15.05 14.25 15.35 12 C14.2 14.1 12.7 17.9 11.45 17.9 C10.05 17.9 10.7 13.15 11.05 10.1 C9.8 12.45 7.95 17.9 6.35 17.9 C4.65 17.9 5.55 13.45 6.1 10.3 C5.25 11.65 4.1 13.5 3.15 13.5 C2.2 13.5 2.05 12.65 2.75 11.55Z`;
  const accent = 'M15.35 12C16.5 10.65 18.15 8.4 19.45 8.4C21.25 8.4 22.3 9.7 22 11.4C21.6 13.65 18.3 18.45 15.85 18.45C14.25 18.45 15.05 14.25 15.35 12Z';
  icon({ name: 'muse', src: 'own', keys: 'muse, meta, ai, artificial intelligence, model, logo', parts: [
    { line: 'M3 12.5C4 10.5 5.5 7.5 6.8 8C8 8.5 5 17.5 6.8 17.5C8.5 17.5 10.5 8.3 12 8.5C13.5 8.7 10 17.5 11.8 17.5C13.5 17.5 15 8.6 16.7 8.8C18.4 9 14.5 18 16.5 18C18 18 19.8 15 21 13', body: muse, solid: muse },
    { tone: 2, tones: ['duotone'], style: 'solid', solid: accent },
    { tone: 2, style: 'line', line: 'M16.7 8.8C18.4 9 14.5 18 16.5 18C18 18 19.8 15 21 13' }
  ] });
}
{
  const tile = s => s ? 'M3 4.5H17.6V14H3Z' : 'M3.75 5.25H16.85V13.25H3.75Z';
  const eye = 'M4.1 8.55C5.4 6.95 7.15 6.25 8.95 6.2C11.35 6.15 13.05 7.35 14.15 8.55C12.6 10.15 10.8 11.1 8.95 11.05C6.95 11 5.25 9.9 4.1 8.55Z M6.15 8.55C6.8 7.8 7.75 7.4 8.65 7.55C9.55 7.7 10.1 8.3 10.55 8.85C9.85 9.45 9.15 9.75 8.4 9.65C7.45 9.55 6.75 9.1 6.15 8.55Z';
  const word = 'M1.4 16H2.4L3.2 17.6V16H4V19H3.1L2.3 17.4V19H1.4ZM4.2 16H5.1L5.55 18L6 16H6.9L6.1 19H5ZM7.15 16H8.05V19H7.15ZM8.3 16H9.4C10.4 16 10.9 16.5 10.9 17.5C10.9 18.5 10.4 19 9.4 19H8.3ZM11.1 16H12V19H11.1ZM12.2 19L13.2 16H14.1L15.1 19H14.15L14 18.5H13.25L13.1 19Z';
  icon({ name: 'nvidia', src: 'own', keys: 'nvidia, graphics, gpu, ai, eye, computing, logo', parts: [
    { line: (s, b) => tile(s), body: tile, solid: (s, b) => tile(s, b) + ' ' + eye },
    { tone: 2, tones: ['duotone'], style: 'solid', solid: eye },
    { tone: 2, style: 'line', fill: eye },
    { tone: 2, fill: word, solid: word }
  ] });
}
{
  const disc = 'M2 12A10 10 0 1 0 22 12A10 10 0 1 0 2 12Z';
  const o = 'M5.1 12A3.5 3.5 0 1 0 12.1 12A3.5 3.5 0 1 0 5.1 12Z';
  const i = 'M14.3 7.5H16.3V16.5H14.3Z';
  const oi = o + ' ' + i;
  icon({ name: 'open-webui', src: 'own', keys: 'open webui, interface, ai, assistant, chat, circle, logo', parts: [
    { line: (s, b) => s ? disc : 'M2.75 12A9.25 9.25 0 1 0 21.25 12A9.25 9.25 0 1 0 2.75 12Z', body: disc, solid: disc + ' ' + oi },
    { tone: 2, tones: ['duotone'], style: 'solid', solid: oi },
    { tone: 2, style: 'line', fill: oi }
  ] });
}
{
  const tile = s => s ? 'M5.75 2H18.25Q22 2 22 5.75V18.25Q22 22 18.25 22H5.75Q2 22 2 18.25V5.75Q2 2 5.75 2Z' : 'M6.5 2.75H17.5Q21.25 2.75 21.25 6.5V17.5Q21.25 21.25 17.5 21.25H6.5Q2.75 21.25 2.75 17.5V6.5Q2.75 2.75 6.5 2.75Z';
  const mark = 'M13 12.9C13.3 13.2 13.7 13.45 14.1 13.55C13.1 15.15 11.45 16.6 9.4 16.6C8.35 16.6 7.8 16 7.8 14.85C7.8 12.25 10.25 8.65 12.1 7.6L11.55 6.95C9.2 8.1 6.05 11.4 6.05 14.35C6.05 16.4 7.3 17.55 9.2 17.55C11.35 17.55 13.3 16.2 14.5 13.85C16 13.95 17.1 13.2 18 12L17.3 11.45C16.7 12.4 15.85 12.95 14.85 12.95C14.25 12.95 13.7 12.7 13.3 12.3C12.8 11.4 12.5 10.45 12.5 9.5C12.5 7.65 13.25 6.4 14.2 6.4C15.25 6.4 15.95 7.45 15.95 9.2C15.95 10.6 15.6 11.95 15.1 12.8C14.25 12.65 13.6 12.15 13.15 11.45Z';
  icon({ name: 'orshot', src: 'own', keys: 'orshot, design, creative, ai, content, platform, logo', parts: [
    { line: (s, b) => tile(s), body: tile, solid: (s, b) => tile(s, b) + ' ' + mark },
    { tone: 2, style: 'solid', tones: ['duotone'], solid: mark },
    { tone: 2, style: 'line', fill: mark }
  ] });
}
{
  const top = 'M2 2H17V7H12V12H7V17H2Z';
  const left = 'M2 7H7V12H12V17H7V22H2Z';
  const low = 'M17 12H22V22H17Z';
  
}
{
  const balloon = s => s ? 'M12 2C16.1 2 19.4 5.55 19.4 9.95C19.4 15.2 15.2 20.4 12 20.4C8.85 20.4 4.6 15.2 4.6 9.95C4.6 5.55 7.9 2 12 2Z' : 'M12 2.75C15.7 2.75 18.65 6 18.65 10C18.65 14.9 14.75 19.65 12 19.65C9.25 19.65 5.35 14.9 5.35 10C5.35 6 8.3 2.75 12 2.75Z';
  const p = 'M8.7 6.25H10.2V7.45C10.8 6.6 11.65 6.2 12.7 6.2C14.8 6.2 16 7.75 16 9.75C16 11.8 14.8 13.3 12.7 13.3C11.65 13.3 10.8 12.9 10.2 12.1V15.7H8.7Z M10.2 9.75C10.2 11.15 11.05 12.05 12.35 12.05C13.65 12.05 14.5 11.15 14.5 9.75C14.5 8.4 13.65 7.5 12.35 7.5C11.05 7.5 10.2 8.4 10.2 9.75Z';
  const tail = 'M11.4 20.2H12.6L12.35 21.4Q12 21.85 11.65 21.4Z';
  icon({ name: 'poper', src: 'own', keys: 'poper, popup, balloon, marketing, ai, conversion, logo', parts: [
    { line: balloon, body: balloon, solid: (s, b) => balloon(s, b) + ' ' + p + ' ' + tail },
    { tone: 2, tones: ['duotone'], style: 'solid', solid: p + ' ' + tail },
    { tone: 2, style: 'line', fill: p + ' ' + tail }
  ] });
}

{
  const p = 'M2 2H17V12H12V17H7V22H2ZM7 7V12H12V7Z', low = 'M17 12H22V22H17Z';
  icon({ name: 'pi', src: 'own', keys: 'pi, developer, ai, platform, blocks, geometry, logo', parts: [
    { line: p, body: p, solid: p },
    { tone: 2, line: low, body: low, solid: low }
  ] });
}
