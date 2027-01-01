/* Six code logos, rebuilt on the library's 24 unit grid. */
{
  const add = (name, keys, parts) => icon({ name, src: 'own', keys, parts });
  const pair = (line, solid, more = {}) => [
    { line, body: line, ...more, style: 'line' },
    { solid, ...more, style: 'solid' }
  ];
  const tiny = (line, solid, more = {}) => [
    { line: (s, b) => b ? '' : line(s, b), fill: (s, b) => b ? solid : '', body: (s, b) => line(s, b), ...more, style: 'line' },
    { solid, ...more, style: 'solid' }
  ];
  { // NuxtHub: two interlocking triangular outlines with the shared centre joints
    const frameA = 'M2.35 17.1L8.95 6.05L15.65 17.25H8.25L4.6 14.75';
    const frameB = 'M8.25 18.25L14.55 8.05L21.65 17.2H15.75';
    const web = 'M4.6 14.75L6.95 10.8L9.15 14.55L11.35 10.45L13.3 13.75L15.35 10.2L18.8 15.95';
    add('nuxthub', 'nuxt, hub, triangles, wireframe, cloud, deployment, platform, logo', [
      { line: frameA, body: frameA, width: .48, tone: 1 },
      { style: 'solid', solid: frameA, width: .48, tone: 1 },
      { line: frameB, body: frameB, width: .48, tone: 2 },
      { style: 'solid', solid: frameB, width: .48, tone: 2 },
      { line: web, body: web, width: .38, tone: 2 },
      { style: 'solid', solid: web, width: .38, tone: 2 }
    ]);
  }

  { // Nx: continuous N and X wordmark, including the counters and diagonal joins
    const nMark = 'M2.55 17.5L4.2 8.2Q4.5 6.5 6.15 6.5Q7.35 6.5 7.9 7.75L10.55 13.55L11.95 6.5H15.15L13.05 16.45Q12.75 17.5 11.35 17.5Q10.2 17.5 9.65 16.35L6.95 10.55L5.55 17.5Z';
    const xMark = 'M15.8 6.5H18.95L20.15 8.1L21.5 6.5H22L19.9 9.95L22 13.5H18.85L17.65 11.9L16.3 13.5H15.8L17.9 9.95Z';
    add('nx', 'nx, monorepo, build, workspace, graph, developer, tooling, logo', [
      ...pair(nMark, nMark, { tone: 1 }),
      ...pair(xMark, xMark, { tone: 2 })
    ]);
  }

  { // Oxc: central upward stem, forked shoulders and broad curved base
    const body = 'M12 5.2C12.55 5.2 13 5.65 13 6.2V11.2L16.5 7.7C16.9 7.3 17.55 7.3 17.95 7.7C18.35 8.1 18.35 8.75 17.95 9.15L14.25 12.85L16.2 14.8C16.55 15.15 17.1 15.25 17.55 15L18.9 14.25L21.55 16.9C18.95 19.5 15.55 21 12 21C8.45 21 5.05 19.5 2.45 16.9L5.1 14.25L6.45 15C6.9 15.25 7.45 15.15 7.8 14.8L9.75 12.85L6.05 9.15C5.65 8.75 5.65 8.1 6.05 7.7C6.45 7.3 7.1 7.3 7.5 7.7L11 11.2V6.2C11 5.65 11.45 5.2 12 5.2Z';
    const eyeL = C(9.25, 13.05, .55), eyeR = C(14.75, 13.05, .55);
    add('oxc', 'oxc, compiler, rust, tools, code, performance, javascript, logo', [
      ...pair(body, body, { tone: 1 }),
      ...tiny((s, b) => b ? '' : eyeL, eyeL, { tone: 2 }),
      ...tiny((s, b) => b ? '' : eyeR, eyeR, { tone: 2 })
    ]);
  }

  { // PandaCSS: rounded yellow app tile and the single sweeping P mark
    const tile = box(2, 2, 22, 22, 3.3);
    const p = 'M8 18.8V8.1Q8 6.4 9.7 6.2Q12.1 5.9 14.9 6.65Q17.4 7.35 17.4 10.2Q17.4 12.65 15.45 13.55Q13.65 14.4 11.35 13.85V18.8Z M11.35 11.1Q13 11.55 14 11.05Q14.65 10.7 14.65 10.15Q14.65 9.5 13.9 9.2Q12.7 8.75 11.35 8.9Z';
    add('pandacss', 'panda, css, styling, design, system, utility, framework, logo', [
      ...pair(tile, tile, { tone: 1 }),
      { line: (s, b) => b ? '' : p, fill: (s, b) => b ? p : '', body: p, tone: 2, style: 'line' },
      { solid: tile + p, style: 'solid', tone: 1 },
      { solid: p, style: 'solid', tone: 2, tones: ['duotone'] }
    ]);
  }

  { // Parcel: open carton, four raised flaps and two visible box faces
    const leftFlap = 'M2.4 8.1L8.7 9.85L11.4 12.25L5.1 10.45Z';
    const rightFlap = 'M21.6 8.1L15.3 9.85L12.6 12.25L18.9 10.45Z';
    const backL = 'M2.4 8.1L9.45 5.15L11.45 7.75L8.7 9.85Z';
    const backR = 'M21.6 8.1L14.55 5.15L12.55 7.75L15.3 9.85Z';
    const boxBody = 'M5.1 10.45L12 12.25L18.9 10.45V17.55L12 21.15L5.1 17.55Z';
    const seam = 'M12 12.25V21.15M5.1 10.45L12 14.15L18.9 10.45';
    add('parcel', 'parcel, package, box, shipping, bundler, javascript, build, logo', [
      ...pair(boxBody, boxBody, { tone: 1 }),
      ...pair(leftFlap, leftFlap, { tone: 2 }),
      ...pair(rightFlap, rightFlap, { tone: 2 }),
      ...pair(backL, backL, { tone: 1 }),
      ...pair(backR, backR, { tone: 1 }),
      { line: seam, body: seam, tone: 2 },
      { style: 'solid', solid: seam, width: .42, tone: 2 }
    ]);
  }

  { // Payload: angular interrupted hexagonal loop with a diagonal inset bar
    const outer = 'M12 2.4L20.2 7.15V15.15L17.3 16.85V9.05L12 6L8.55 8L5.65 6.35Z';
    const lower = 'M12 21.6L3.8 16.85V8.85L6.7 7.15V14.95L12 18L15.45 16L18.35 17.65Z';
    const slash = 'M7.2 16.55L14.8 12.15L16.8 13.3L9.2 17.7Z';
    add('payload-cms', 'payload, cms, content, api, backend, headless, platform, logo', [
      ...pair(outer, outer, { tone: 1 }),
      ...pair(lower, lower, { tone: 1 }),
      ...pair(slash, slash, { tone: 2 })
    ]);
  }
}
