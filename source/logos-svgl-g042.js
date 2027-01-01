/* Brand marks measured from the supplied geometry sheets. */
{
  const shape = (line, solid, tone = 1) => [
    { line, body: line, tone },
    { solid, tone }
  ];

  { /* uv: open U form with a narrow descending tail at the right */
    const uv = 'M2 2.09L2.04 12.05L2.08 20.01Q2.08 22 4.08 22L17.02 21.94Q19.51 21.93 19.51 19.93L20.42 19.93L20.42 21.92L22 21.92L21.92 2L12.75 2.04L12.79 14.95L11.16 14.95L11.2 9.99L11.16 2.05Z';
    icon({ name: 'uv', src: 'own', keys: 'uv, python, package, tool, environment, project, astral, code', parts: [
      ...shape((s, b) => uv, uv)
    ] });
  }

  { /* v0: the two interlocking angular strokes */
    const mark = 'M13.88 8.88H18.56Q20.13 8.88 20.13 10.44V15.12H18.25V10.44Q18.25 10.21 18.02 10.21L13.89 14.34Q14.22 15.12 15.43 15.12H20.12V17H15.43Q12 17 12 13.56V8.88Z M2 8.25H4.38L8.87 13.98V8.25H10.75V15.6Q10.75 17.25 9.48 17.25Q8.75 17.25 8.41 16.41Z';
    icon({ name: 'v0', src: 'own', keys: 'v0, design, interface, generator, web, code, angular, tool', parts: [
      ...shape((s, b) => mark, mark)
    ] });
  }

  { /* valibot: rounded shield face, offset side rim and two eyes */
    const outer = 'M7.5 4.91Q2.23 4.91 2.11 10.38L2 14.52Q1.83 19.09 7.5 19.09H17.47Q22 19 21.73 14.83L21.41 9.12Q21.3 5.33 17.41 5.36Z';
    const face = 'M8.18 5.36H17.41Q21.3 5.33 21.41 9.12L21.66 14.59Q21.69 18.42 17.41 18.44L8.18 18.56Q4.37 18.57 4.41 14.59L4.57 9.12Q4.71 5.4 8.18 5.36Z';
    const eyeL = 'M7.49 11A1.2 1.2 0 1 0 9.89 11A1.2 1.2 0 1 0 7.49 11Z';
    const eyeR = 'M16.73 11A1.2 1.2 0 1 0 19.12 11A1.2 1.2 0 1 0 16.73 11Z';
    const holeFace = face + ' ' + eyeL + ' ' + eyeR;
    icon({ name: 'valibot', src: 'own', keys: 'valibot, validation, schema, data, shield, eyes, typescript, code', parts: [
      { line: (s, b) => outer, body: outer, solid: outer + ' ' + face, tone: 1 },
      { line: (s, b) => face, body: face, solid: holeFace, tone: 2 },
      { line: C(8.69, 11, 1.2), fill: C(8.69, 11, 1.2), solid: eyeL, tone: 2 },
      { line: C(17.92, 11, 1.2), fill: C(17.92, 11, 1.2), solid: eyeR, tone: 2 }
    ] });
  }

  { /* VoidZero: the parenthesized slashed zero mark */
    const left = 'M7.06 7.45C5.27 10.02 5.26 13.99 7.06 16.57L5.85 16.57C4.05 13.99 4.06 10.02 5.85 7.45Z';
    const right = 'M18.16 7.45C19.95 10.02 19.96 13.99 18.16 16.57L16.95 16.57C18.75 13.99 18.74 10.02 16.95 7.45Z';
    const zero = 'M12.01 7.46A4.55 4.55 0 1 0 12.01 16.56A4.55 4.55 0 1 0 12.01 7.46Z M14.77 10.1Q14.51 9.92 14.4 10.05L10.47 14.87Q10.37 14.99 10.56 15.22Q15.11 16 15.11 12.01Q15.11 10.6 14.77 10.1Z M12.01 8.57Q8.9 8.57 8.9 12.01Q8.9 13.42 9.24 13.93Q9.3 14.08 9.61 13.98L13.53 9.16Q13.63 9.04 13.44 8.81Q12.56 8.57 12.01 8.57Z';
    icon({ name: 'voidzero', src: 'own', keys: 'voidzero, runtime, javascript, zero, circle, open source, code, tool', parts: [
      ...shape((s, b) => left, left),
      ...shape((s, b) => right, right, 2),
      ...shape((s, b) => zero, zero, 2)
    ] });
  }

  { /* Vue: three nested chevrons */
    const outer = 'M2 3.38H9.65L12 7.38L14.3 3.38H22L12 20.63Z';
    const inner = 'M2 3.38H5.95L12 13.72L18 3.38H22L12 20.63Z';
    const core = 'M5.95 3.38H9.65L12 7.38L14.3 3.38H18L12 13.78Z';
    icon({ name: 'vue', src: 'own', keys: 'vue, javascript, framework, frontend, v, web, code, interface', parts: [
      { line: outer, body: outer, tone: 1 },
      { solid: outer, tones: ['duotone'] },
      ...shape((s, b) => inner, inner, 2),
      { line: core, body: core },
      { solid: 'M7.2 3.38H9.65L12 7.38L14.3 3.38H16.8L12 11.65Z' }
    ] });
  }

  { /* Vuetify: ring, broad V, and two inner facets */
    const ring = 'M12 2A10 10 0 1 0 12 22A10 10 0 1 0 12 2Z M12 3.08A8.92 8.92 0 1 1 12 20.92A8.92 8.92 0 1 1 12 3.08Z';
    const left = 'M4.49 7.69H12.39L8.44 14.53Z';
    const right = 'M12.39 7.69H19.5L12 20.69L9.17 15.78Z';
    const lfacet = 'M12.39 7.69C6.42 7.69 8.44 14.53 8.44 14.53Z';
    const rfacet = 'M13.83 7.69H19.5L12 20.69C12 20.69 15.25 12.36 13.83 7.69Z';
    icon({ name: 'vuetify', src: 'own', keys: 'vuetify, material, framework, v, web, frontend, code, design', parts: [
      ...shape((s, b) => ring, ring, 2),
      ...shape((s, b) => left, left),
      ...shape((s, b) => right, right, 2),
      ...shape((s, b) => lfacet, lfacet),
      ...shape((s, b) => rfacet, rfacet, 2)
    ] });
  }
}
