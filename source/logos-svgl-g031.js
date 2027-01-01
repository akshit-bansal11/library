/* Redrawn from the measured geometry sheets in review/ref/geometry. */
{
  const tile = 'M5.93 2H15.03Q15.8 2 16.35 2.52L19.6 5.75Q20.13 6.28 20.13 7V19.93Q20.13 22 18.07 22H5.93Q3.87 22 3.87 19.93V4.07Q3.87 2 5.93 2Z';
  const paper = 'M5.93 2.68H15.03Q15.65 2.68 16.11 3.08L19.11 6.02Q19.45 6.35 19.45 6.87V19.93Q19.45 21.32 18.07 21.32H5.93Q4.55 21.32 4.55 19.93V4.07Q4.55 2.68 5.93 2.68Z';
  const acrobat = 'M11.4 8.8C11.1 8 10.9 6.5 11.2 6.1C11.6 5.8 12 6.1 12.1 6.7C12.3 7.3 12 8.5 11.8 9.2C12.1 9.8 12.6 10.5 13.1 11.1C14.3 10.9 15.8 10.8 16.1 11.4C16.5 12.1 15.4 12.2 14.5 11.9L13.1 11.4C12.3 11.5 11.5 11.7 10.8 12C10.3 12.8 9.5 13.9 8.8 14.1C8 14.4 7.7 13.9 8.1 13.4C8.4 12.9 9.5 12.4 10.5 12L11.4 9.8Z';
  const pdfLetters = 'M8.72 16.07H9.48Q10.61 16.07 10.61 17.01Q10.61 17.94 9.49 17.94H9.23V19.13H8.72ZM10.99 16.07H11.68Q13.09 16.07 13.09 17.55Q13.09 19.13 11.72 19.13H10.99ZM13.58 16.07H15.28V16.48H14.08V17.39H15.04V17.8H14.08V19.13H13.58Z';
  icon({ name: 'pdf', src: 'own', keys: 'pdf, adobe, document, file, acrobat, portable, format, logo', parts: [
    { line: tile, body: tile, solid: tile + paper, tone: 1 },
    { line: paper, body: paper, tone: 2 },
    { line: (s,b) => b ? '' : acrobat, fill: (s,b) => b ? acrobat : '', body: acrobat, solid: acrobat, tone: 2 },
    { line: (s,b) => b ? '' : pdfLetters, fill: (s,b) => b ? pdfLetters : '', body: pdfLetters, solid: pdfLetters, tone: 2 }
  ] });
}
{
  const p = 'M3.58 9.09L6.55 9.09Q9.15 9.09 8.83 11.87Q8.6 13.2 7.78 14.04Q6.9 14.92 5.29 14.92H3.96L3.54 17.02H2L3.58 9.09ZM10.58 6.98H12.11L11.68 9.09H13.05Q15.35 9.09 15.06 11.24L14.32 14.92H12.77L13.48 11.4Q13.65 10.38 12.65 10.38L11.42 10.37L10.51 14.92H8.99ZM16.7 9.09H19.67Q22.27 9.09 21.95 11.87Q21.72 13.2 20.9 14.04Q20.02 14.92 18.41 14.92H17.08L16.66 17.02H15.12Z';
  const full = 'M3.58 9.09L6.55 9.09Q9.15 9.09 8.83 11.87Q8.6 13.2 7.78 14.04Q6.9 14.92 5.29 14.92H3.96L3.54 17.02H2L3.58 9.09ZM10.58 6.98H12.11L11.68 9.09H13.05Q15.35 9.09 15.06 11.24L14.32 14.92H12.77L13.48 11.4Q13.65 10.38 12.65 10.38L11.42 10.37L10.51 14.92H8.99ZM16.7 9.09H19.67Q22.27 9.09 21.95 11.87Q21.72 13.2 20.9 14.04Q20.02 14.92 18.41 14.92H17.08L16.66 17.02H15.12Z';
  icon({ name: 'php', src: 'own', keys: 'php, language, code, scripting, development, programming, web, logo', parts: [
    { line: p, body: p, solid: full, tone: 2 }
  ] });
}
{
  const leafL = 'M11.43 11.7C12.78 10.4 12.37 8.81 11.14 6.87C9.91 4.94 7.44 4.25 6.98 4.69C6.52 5.13 6.42 8.27 7.64 10.2C8.87 12.14 10.07 12.99 11.43 11.7Z';
  const leafR = 'M12.6 11.87C13.6 13.46 14.94 12.88 16.6 11.3C18.26 9.71 18.95 6.69 18.61 6.15C18.27 5.61 15.67 5.64 14.01 7.22C12.35 8.8 11.59 10.29 12.6 11.87Z';
  const leafT = 'M12.05 11C13.71 11.21 14.37 9.67 14.67 7.18C14.98 4.7 13.72 2.07 13.15 2C12.59 1.93 10.69 4.17 10.38 6.66C10.08 9.14 10.38 10.8 12.05 11Z';
  const fruit = 'M11.63 22C15.12 22 17.95 20.99 17.95 16.39C17.95 11.79 15.12 8.01 11.63 8.01C8.14 8.01 5.31 11.79 5.31 16.39C5.31 20.99 8.14 22 11.63 22Z';
  const eyes = 'M8.71 12.69A.91.91 0 1 0 8.71 14.51A.91.91 0 1 0 8.71 12.69ZM14.18 12.92A.91.91 0 1 0 14.18 14.74A.91.91 0 1 0 14.18 12.92Z';
  const smile = 'M10.45 14.6Q11.3 15.6 12.3 14.7';
  const crosses = 'M7 16.65L9.4 19.1M9.4 16.65L7 19.1M14.8 16.65L17.2 19.1M17.2 16.65L14.8 19.1M10.25 9.5L13.1 12M13.1 9.5L10.25 12';
  icon({ name: 'pinia', src: 'own', keys: 'pinia, pineapple, vue, fruit, mascot, leaves, framework, logo', parts: [
    { line: leafL, body: leafL, solid: leafL, tone: 1 }, { line: leafR, body: leafR, solid: leafR, tone: 1 }, { line: leafT, body: leafT, solid: leafT, tone: 2 },
    { line: fruit, body: fruit, solid: fruit, tone: 1 }, { line: (s,b)=> b ? '' : eyes, fill: (s,b)=> b ? eyes : '', body: eyes, solid: eyes, tone: 2 },
    { line: smile, body: smile, solid: smile, tone: 2 }, { line: crosses, body: crosses, solid: crosses, tone: 2 }
  ] });
}
{
  const disc = 'M12 2A10 10 0 1 1 12 22A10 10 0 0 1 12 2Z';
  const slash1 = 'M14.5 12L12 12L4.93 19.07L6.28 20.21Z';
  const slash2 = 'M21.12 7.9L7.9 21.13Q9.8 22 12 22Q17.52 22 22 12Z';
  icon({ name: 'planetscale', src: 'own', keys: 'planetscale, database, scale, planet, slash, circle, server, logo', parts: [
    { line: disc, body: disc, solid: disc + slash1 + slash2, tone: 1 },
    { line: slash1, body: slash1, solid: slash1, tone: 2 }, { line: slash2, body: slash2, solid: slash2, tone: 2 }
  ] });
}
{
  const red = 'M2.28 8.59Q2.2 7.9 3.44 8.3C5.1 8.7 7.2 8.1 8.6 7.5L10.16 6.49Q10.8 5.62 11.31 6.16L11.86 7.56H10.05V15.33L9.32 16.84Q5.42 17.89 2.73 11.02Z';
  const green = 'M10.29 4.86Q10.64 4.16 11.78 5.29Q15 7.9 20.49 7.62Q22.05 7.2 22 7.99Q21.8 9.7 21.41 11.16Q20.59 14.21 17.91 17.44Q15.2 20.5 12.85 18.74Q7.79 17.38 9.22 7.89Z';
  const mouthL = 'M6.44 15.06L10.05 14.03V15.33Z';
  const mouthR = 'M10.89 13.11L17.27 14.9Q15.98 16.39 13.63 15.7Q11.25 15.01 10.89 13.11Z';
  const eyes = 'M10.33 10.14Q11.13 8.91 12.48 9.29Q13.83 9.67 13.94 11.17ZM15.89 11.81Q16.68 10.57 18.04 10.96Q19.39 11.34 19.49 12.84Z';
  icon({ name: 'playwright', src: 'own', keys: 'playwright, testing, browser, masks, comedy, drama, automation, logo', parts: [
    { line: red, body: red, solid: red, tone: 1 }, { line: green, body: green, solid: green, tone: 2 },
    { line: mouthL, body: mouthL, solid: mouthL, tone: 2 }, { line: mouthR, body: mouthR, solid: mouthR, tone: 1 }, { line: eyes, body: eyes, solid: eyes, tone: 1 }
  ] });
}
{
  const left = 'M2.01 12.02L3 9.89L4.15 8.1L4.81 7.08Q8.17 7.08 11.18 3.8L15.7 3.81Q16.7 3.81 17.16 4.16L12.04 12.02Z';
  const bottom = 'M12.04 12.02L16.92 19.89Q16.25 20.2 15.94 20.2H14.5L12.91 20.2L11.86 20.2Q10.86 18.4 9.95 17.03L2.39 13.43Q1.98 12.52 2.01 12.02Z';
  const right = 'M17.16 4.16Q17.77 4.46 19.87 8.26L21.65 10.72Q22.13 11.52 21.63 13.32Q20.2 15.66 17.51 19.33L16.94 19.87L11.99 12.01Z';
  icon({ name: 'pm2', src: 'own', keys: 'pm2, process, manager, node, runtime, ribbon, platform, logo', parts: [
    { line: left, body: left, solid: left, tone: 1 }, { line: bottom, body: bottom, solid: bottom, tone: 2 }, { line: right, body: right, solid: right, tone: 2 }
  ] });
}
