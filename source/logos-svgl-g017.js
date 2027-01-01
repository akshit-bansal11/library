/* Six code project logos, traced from their supplied grid geometry. */
{
  const bolt = 'M7.4 12.43L14.23 5.66Q14.6 5.3 14.48 5.84L11.94 10.49Q11.88 10.72 12.08 10.72H16.46Q16.75 10.72 16.57 10.99L8.88 18.16Q8.55 18.45 8.65 17.96L12.29 12.94Q12.48 12.69 12.16 12.69H7.52Q7.25 12.69 7.4 12.43Z';
  const set = (outline, solid, tone = 1, fill = false) => [
    { line: outline, body: outline, ...(fill ? { fill: outline } : {}), tone },
    { solid, tone }
  ];
  const crescent = 'M19.65 3.69L17.44 6.88Q17.23 7.09 16.65 6.99A7.62 7.62 0 0 0 9.08 14.56Q9.22 14.82 8.98 15.35L6.69 17.63Q6.43 17.9 5.78 17.56A10 10 0 0 1 19.65 3.69Z';
  const lower = 'M19.72 19.4Q19.99 19.9 19.65 20.31A10 10 0 0 1 8.54 20.31Q8.22 20.11 8.46 19.4L10.75 17.12Q10.95 16.91 11.53 17.01A7.62 7.62 0 0 0 16.65 17.01Q17.23 16.88 17.44 17.12Z';
  {
    const upper = 'M20.75 7.62C20.75 9.32 19.98 10.93 18.66 12L3.65 3.48C3.59 3.44 3.54 3.4 3.49 3.36C3.34 3.21 3.25 3.01 3.25 2.79C3.25 2.58 3.34 2.38 3.49 2.23C3.64 2.08 3.84 2 4.05 2L15.12 2C16.61 2 18.04 2.59 19.1 3.65C20.15 4.7 20.75 6.13 20.75 7.62Z';
    const bottom = 'M20.75 16.37C20.75 17.11 20.6 17.84 20.32 18.53C20.04 19.21 19.62 19.83 19.1 20.35C18.05 21.41 16.62 22 15.12 22L4.05 22C3.89 22 3.74 21.95 3.61 21.86C3.48 21.77 3.38 21.65 3.32 21.5C3.26 21.36 3.25 21.2 3.28 21.04C3.31 20.89 3.39 20.75 3.5 20.64C3.55 20.59 3.6 20.56 3.65 20.52L9.56 17.17L18.66 12C19.98 13.07 20.75 14.68 20.75 16.37Z';
    const side = 'M18.66 12L9.56 17.17L3.65 20.52C3.59 20.55 3.54 20.59 3.5 20.64C5.75 18.33 7.01 15.23 7 12C7.01 8.77 5.75 5.67 3.5 3.36C3.54 3.4 3.6 3.44 3.66 3.48L18.66 12Z';
    icon({ name: 'builder', src: 'own', keys: 'builder, logo, layers, shapes, three, design, web, code, logo, brand, company, icon, symbol', parts: [
      ...set(upper, upper, 1), ...set(bottom, bottom, 1), ...set(side, side, 2)
    ] });
  }
  {
    const disc = 'M12 2A10 10 0 1 1 12 22A10 10 0 1 1 12 2Z';
    const cut = disc + bolt;
    icon({ name: 'chakra-ui', src: 'own', keys: 'chakra, ui, lightning, bolt, circle, framework, web, code, logo, brand, company, icon, symbol', parts: [
      { line: disc, body: disc, solid: cut, tone: 1 },
      { tone: 2, style: 'line', fill: bolt },
      { tone: 2, style: 'solid', tones: ['duotone'], solid: bolt }
    ] });
  }
  {
    const hex = 'M12 2L20.66 7V17L12 22L3.34 17V7Z';
    const inner = 'M12 3.17L19.64 7.59V16.41L12 20.83L4.36 16.41V7.59Z';
    const wave1 = 'M20.16 12.07C17.36 12.12 17.95 13.89 15.97 14.34C13.97 14.8 13.66 9.45 11.66 9.45C9.65 9.45 9.21 14.64 6.7 18.21L6.63 18.31L12.01 21.41L20.16 16.7L20.16 12.07Z';
    const wave2 = 'M20.16 11.91C19.22 10.71 18.59 9.33 17.22 9.33C14.8 9.33 15.44 13.27 12.77 13.27C10.1 13.27 9.82 9.03 6.79 13.01C5.83 14.29 5.05 15.7 4.44 17.04L12.01 21.41L20.16 16.7L20.16 11.91Z';
    const wave3 = 'M3.85 13.54C4.77 11 5.17 8.94 6.92 8.94C9.59 8.94 10.23 16.45 12.52 15.69C14.8 14.92 14.55 10.85 18.11 10.85C18.79 10.85 19.48 11.27 20.16 11.94L20.16 16.7L12.01 21.41L3.85 16.7L3.85 13.54Z';
    icon({ name: 'chart-js', src: 'own', keys: 'chart, js, graph, waves, data, hexagon, plot, code, logo, brand, company, icon, symbol', parts: [
      { line: hex, body: hex, solid: hex + inner, tone: 2 },
      ...set(wave1, wave1, 1), ...set(wave2, wave2, 2), ...set(wave3, wave3, 1)
    ] });
  }
  {
    const dot = 'M10.97 12C10.97 13.73 12.37 15.13 14.09 15.13C15.82 15.13 17.22 13.73 17.22 12C17.22 10.27 15.82 8.88 14.09 8.88C12.37 8.88 10.97 10.27 10.97 12Z';
    icon({ name: 'clerk', src: 'own', keys: 'clerk, identity, user, account, circle, arc, auth, code, logo, brand, company, icon, symbol', parts: [
      ...set(crescent, crescent, 1), ...set(lower, lower, 2),
      { line: dot, body: dot, solid: dot, tone: 2 }
    ] });
  }
  {
    const beast = 'M2.01 12.65C1.94 11.76 2.32 10.88 3.01 10.32C2.5 12 3.5 14 4.63 13.95C5.13 13.94 5.62 13.78 6.03 13.49C5.83 12.5 5.92 11.47 6.29 10.53C6.84 9.57 7.77 8.88 8.85 8.63C9.43 8.42 9.94 8.03 10.29 7.51L11.38 6.56L10.9 6.09Q11.9 5.91 11.92 4.87L14.65 4.15Q15.3 4.51 15.66 4.58L16.45 5.24Q17.4 4.8 17.71 3.44Q18 4.5 17.1 6.17Q19 4.6 20.36 4.08Q19.6 5.5 18.36 6.6L18.93 7.39Q20.5 7.8 22 6.05V7.1L21.58 8.35L22 9.52V10.2L21.53 10.98L20.76 10.15L19.44 10.06L21.16 11.11Q20.91 11.38 20.29 11.81L16.83 11.45Q16.27 11.46 16.27 11.71Q16.6 13.5 16.02 15.94Q16.1 17 16.62 18.4L15.51 18.22L15.32 18.67Q15.5 19.2 16.13 19.53L15.96 19.89L15.55 19.99L15.27 20.52Q14.3 20.4 13.69 20.56L12.7 20.15Q13.1 19 11.56 17.16Q10.9 16.2 10.83 15.12Q9.8 14.5 9.12 14.12L9.01 15Q8.8 16 8.04 16.72L8.13 17.62L8.87 18.32L7.85 18.83L6.64 18.88L6.09 18.34Q6.4 17.3 6.17 16.47L6.51 15.6Q5.3 16 4.36 15.75Q2.3 15.1 2.01 12.65Z';
    const eye = 'M13.75 14.79Q13.78 15.34 13.71 15.98Q14.23 16.33 14.23 15.79L14.16 14.72Z';
    icon({ name: 'cobol', src: 'own', keys: 'cobol, dinosaur, mascot, dinosaur, dino, database, language, code, logo, brand, company, icon, symbol', parts: [
      { line: beast, body: beast, solid: beast + eye, tone: 1 },
      { tone: 2, style: 'line', fill: eye },
      { tone: 2, style: 'solid', tones: ['duotone'], solid: eye }
    ] });
  }
  {
    const body = 'M4.9 4.58V2.65Q4.9 2 5.55 2H10.07Q10.71 2 10.71 2.65V3.29A1.29 1.29 0 0 0 13.29 3.29V2.65Q13.29 2 13.94 2H18.45Q19.1 2 19.1 2.65V3.94Q19.1 4.58 19.74 4.58H21.03Q21.68 4.58 21.68 5.23V11.03Q21.68 11.68 21.03 11.68H19.74Q19.1 11.68 19.1 11.03V5.23Q19.1 4.58 18.45 4.58H14.58A1.29 1.29 0 0 0 14.58 7.16H15.23Q15.87 7.16 15.87 7.81V18.77Q15.87 19.42 15.23 19.42H13.94Q13.29 19.42 13.29 20.06V21.35Q13.29 22 12.64 22H11.36Q10.71 22 10.71 21.35V20.06Q10.71 19.42 10.06 19.42H8.77Q8.13 19.42 8.13 18.77V7.81Q8.13 7.16 8.77 7.16H9.42A1.29 1.29 0 0 0 9.42 4.58H5.55Q4.9 4.58 4.9 5.23V11.03Q4.9 11.68 4.26 11.68H2.97Q2.32 11.68 2.32 11.03V5.23Q2.32 4.58 2.97 4.58Z';
    const hole1 = 'M12 7.16A1.29 1.29 0 0 1 13.29 8.45V18.13A1.29 1.29 0 0 1 10.71 18.13V8.45A1.29 1.29 0 0 1 12 7.16Z';
    const hole2 = 'M12 4.58A1.29 1.29 0 1 0 12 2A1.29 1.29 0 0 0 12 4.58Z';
    icon({ name: 'cockroach-labs', src: 'own', keys: 'cockroach, labs, database, insect, roach, antenna, server, code, logo, brand, company, icon, symbol', parts: [
      { line: body, body, solid: body + hole1 + hole2, tone: 1 },
      { tone: 2, style: 'line', fill: hole1 + hole2 },
      { tone: 2, style: 'solid', tones: ['duotone'], solid: hole1 + hole2 }
    ] });
  }
}
