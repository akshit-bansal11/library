{
  /* Deno: open circular sweep, curled body and eye. */
  {
    const ring = 'M15.08 15.08C17.4 15.18 19.6 14 20.3 12.6C21.1 10.8 19.2 9.45 17.46 8.98C15.49 8.09 14.58 7.02 12.99 6.37C11.95 5.95 10.8 6.2 9.61 6.86C6.41 8.63 3.54 14.21 4.86 19.39C4.88 19.46 4.85 19.54 4.79 19.57C4.72 19.61 4.64 19.59 4.59 19.54C2.81 17.57 1.81 14.91 2.03 12.06C2.45 6.55 7.26 2.43 12.76 2.85C18.27 3.27 22.39 8.08 21.97 13.58C21.8 15.89 20.85 17.96 19.4 19.55C18.28 20.69 16.87 21.2 15.69 21.18C14.83 21.16 14 20.82 13.42 20.33C12.59 19.61 12.26 18.8 12.15 17.89C12.12 17.67 12.13 17.05 12.25 16.63C12.34 16.31 12.56 15.7 12.89 15.43C12.51 15.27 12.02 14.91 11.86 14.74C11.82 14.7 11.83 14.63 11.86 14.59C11.9 14.54 11.96 14.52 12.01 14.54C12.34 14.65 12.73 14.76 13.15 14.84C13.7 14.93 14.39 15.04 15.08 15.08Z';
    const eye = C(11.62, 8.43, 1.12);
    icon({ name: 'deno', src: 'own', keys: 'deno, javascript, runtime, dinosaur, dino, code, server, logo', parts: [
      { line: ring, body: ring, solid: ring + eye, tone: 1 },
      { line: eye, fill: eye, solid: eye, tone: 2, style: 'line' },
      { solid: eye, tone: 2, tones: ['duotone'] }
    ] });
  }

  /* Depot: three parallel conveyor-like strokes with round transitions. */
  {
    const top = 'M2 2H15.1C17.9 2 18.8 2.8 20.1 4.1C21 5 21.7 5.7 22 5.7V8.55H19.9C18.6 8.55 17.7 7.65 16.9 6.85C16.1 6.05 15.7 5.7 14.7 5.7H2Z';
    const mid = 'M2 9.57H14.7C17.7 9.57 18.8 10.75 20.1 12.05C21 12.95 21.7 13.57 22 13.57V16.43H19.9C18.6 16.43 17.7 15.55 16.9 14.75C16.1 13.95 15.7 13.57 14.7 13.57H2Z';
    const low = 'M2 17.45H14.7C15.8 17.45 16.6 17.05 17.5 16.2L19.55 18.2C18.1 19.65 16.7 20.3 14.7 20.3H2Z';
    const f = (d, b) => b ? d : d;
    
  }

  /* Directus: purple app tile and the white running animal mark. */
  {
    const tile = box(2.04, 2, 21.96, 22);
    const beast = 'M4.25 16.35C5.2 15.1 5.55 14.3 5.65 13.25C5.75 12.1 6.2 11.45 7.05 10.85L8.05 9.15L9.25 9.05L10.2 7.45L12.2 7.15L14.15 8.15L16.6 8.2L18.7 9.1L19.75 10.1L18.35 10.75L17.35 10.5L16.4 11.5L16.95 12.3L18.45 12.05L19.75 12.55L19.45 13.65L18.15 13.55L17.25 14.4L16.2 14.2L15.6 15.35L14.45 15.5L13.95 14.5L12.85 14.05L11.9 14.65L10.95 16.4L9.5 17.2L8.2 16.75L7.3 17.8L6.05 17.6Z';
    const mark = (s,b) => s ? beast : beast;
    icon({ name: 'directus', src: 'own', keys: 'directus, data, api, backend, running, animal, platform, logo', parts: [
      { line: tile, body: tile, solid: tile + mark(false, false), tone: 1 },
      { line: mark, fill: mark, solid: mark, tone: 2, style: 'line' },
      { solid: mark, tone: 2, tones: ['duotone'] }
    ] });
  }

  /* Discord.js: Djs wordmark on its dark square. */
  {
    const tile = box(2, 2, 22, 22);
    const d = 'M5.4 8.03H8.2C10.1 8.03 11.05 9.2 11.05 11.05V12.1C11.05 13.95 10.1 14.05 8.2 14.05H5.4Z';
    const dhole = 'M6.85 9.32V12.75H7.76C8.65 12.75 9.25 12.05 9.25 11.05C9.25 9.9 8.65 9.32 7.76 9.32Z';
    const js = 'M11.66 8.04H13.02V13.3C13.02 15.15 12.05 16.2 10.65 16.2C9.55 16.2 8.65 15.65 8.2 14.75L9.45 14.15C9.75 14.65 10.15 14.9 10.6 14.9C11.3 14.9 11.66 14.35 11.66 13.3Z M14.15 14.7L15.35 14.2C15.65 14.75 16.1 15.02 16.7 15.02C17.25 15.02 17.6 14.8 17.6 14.4C17.6 14.05 17.35 13.9 16.45 13.6C14.95 13.1 14.35 12.65 14.35 11.6C14.35 10.45 15.25 9.7 16.65 9.7C17.7 9.7 18.5 10.15 18.95 11.05L17.8 11.7C17.55 11.2 17.2 10.95 16.65 10.95C16.15 10.95 15.85 11.15 15.85 11.5C15.85 11.85 16.15 12 17.05 12.3C18.55 12.8 19.1 13.3 19.1 14.3C19.1 15.55 18.15 16.3 16.65 16.3C15.5 16.3 14.55 15.7 14.15 14.7Z';
    const word = d + dhole + js;
    icon({ name: 'discord-js', src: 'own', keys: 'discord, javascript, js, community, chat, library, code, logo', parts: [
      { line: tile, body: tile, solid: tile + word, tone: 1 },
      { fill: word, tone: 2, style: 'line' },
      { solid: word, tone: 2, tones: ['duotone'] }
    ] });
  }

  /* Django: the lowercase d and descending j from its monogram. */
  {
    const d = 'M11.28 2H14.58V17.14C13.17 17.43 11.74 17.58 10.3 17.59C6.26 17.58 4.16 15.78 4.16 12.32C4.16 8.99 6.39 6.82 9.84 6.82C10.33 6.81 10.81 6.86 11.28 6.99Z';
    const holeD = 'M11.28 9.62C10.92 9.5 10.54 9.44 10.17 9.45C8.5 9.45 7.53 10.47 7.53 12.26C7.53 14 8.45 14.96 10.14 14.96C10.52 14.96 10.9 14.93 11.28 14.87Z';
    const j = 'M16.53 2.02H19.84V5.37H16.53Z M16.54 7.05H19.83V14.63C19.83 17.24 19.64 18.5 19.06 19.58C18.48 20.68 17.52 21.54 16.36 22L13.3 20.56C14.41 20.17 15.35 19.39 15.92 18.37C16.39 17.43 16.54 16.35 16.54 13.5Z';
    const dSolid = d + holeD;
    icon({ name: 'django', src: 'own', keys: 'django, python, web, framework, development, d, j, logo', parts: [
      { line: d, body: d, solid: dSolid, tone: 1 },
      { line: j, body: j, solid: j, tone: 2 }
    ] });
  }

  /* Docus: rounded D silhouette with two circular counters. */
  {
    const shell = 'M12.02 2.03C6.49 2.03 2 6.51 2 12.03V20.96C2 21.52 2.45 21.97 3.01 21.97H12.03C17.54 21.97 22 17.51 22 12C22 6.49 17.52 2.03 12.02 2.03Z';
    const eyes = C(17.45, 11.98, 2.14) + C(11.11, 11.98, 2.14);
    const left = 'M12.02 2.03C6.49 2.03 2 6.51 2 12.03V20.96C2 21.52 2.45 21.97 3.01 21.97H12.03Z';
    const right = 'M12.02 2.03C17.52 2.03 22 6.49 22 12C22 17.51 17.54 21.97 12.03 21.97Z';
    const leftEye = C(11.11, 11.98, 2.14);
    const rightEyes = C(17.45, 11.98, 2.14);
    icon({ name: 'docus', src: 'own', keys: 'docus, documentation, docs, framework, guide, book, logo, mark', parts: [
      { line: shell, body: shell, solid: shell + eyes, tone: 1, tones: ['normal'] },
      { line: shell, body: shell, tone: 1, tones: ['duotone'] },
      { solid: left + leftEye, tone: 1, tones: ['duotone'] },
      { solid: right + rightEyes, tone: 2, tones: ['duotone'] }
    ] });
  }
}

{
  const top = 'M2 2H15.1C17.9 2 18.8 2.8 20.1 4.1C21 5 21.7 5.7 22 5.7V8.55H19.9C18.6 8.55 17.7 7.65 16.9 6.85C16.1 6.05 15.7 5.7 14.7 5.7H2Z';
  const mid = 'M2 9.57H14.7C17.7 9.57 18.8 10.75 20.1 12.05C21 12.95 21.7 13.57 22 13.57V16.43H19.9C18.6 16.43 17.7 15.55 16.9 14.75C16.1 13.95 15.7 13.57 14.7 13.57H2Z';
  const low = 'M2 17.45H14.7C15.8 17.45 16.6 17.05 17.5 16.2L19.55 18.2C18.1 19.65 16.7 20.3 14.7 20.3H2Z';
  icon({ name: 'depot', src: 'own', keys: 'depot, build, deployment, pipeline, delivery, infrastructure, code, logo', parts: [
    { style: 'line', line: 'M3 3.8H14.5C18 3.8 18 7 21 7' }, { style: 'line', tone: 2, line: 'M3 11.6H14.5C18 11.6 18 15 21 15' }, { style: 'line', line: 'M3 19H14.5Q16.8 19 18.5 17.2' },
    { style: 'solid', solid: top + low }, { style: 'solid', tone: 2, solid: mid },
    { style: 'line', body: top + mid + low }
  ] });
}
