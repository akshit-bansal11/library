/* Brand marks traced from review/ref/geometry on the 24-unit grid. */
{
  const path = (pts, close = true) => `M${pts[0][0]} ${pts[0][1]}` + pts.slice(1).map(p => `L${p[0]} ${p[1]}`).join('') + (close ? 'Z' : '');
  const piece = (line, solid, tone = 1) => [
    { line, body: line, tone },
    { solid, tone }
  ];
  const band = (outer, inner, tone = 1) => {
    const s = path(outer) + path(inner.slice().reverse());
    return piece((sharp, bold) => s, s, tone);
  };

  { // Flow Launcher: three interwoven angular bands
    const a = [[8.12,22],[2,22],[2,12.12],[2.5,8.8],[4.2,5.7],[7.1,3.3],[10.7,2],[15.07,2],[15.07,8.3],[12.21,8.3],[9.2,9.2],[8.13,12.37]];
    const ah = [[8.13,14.82],[8.94,14.82],[8.95,12.36],[9.6,10.3],[11.1,9.1],[12.22,9.1],[15.08,9.1],[15.07,11.55],[14.7,13.6],[13.5,14.6],[11.8,14.82]];
    const b = [[15.88,2],[22,2],[22,11.88],[21.5,15.2],[19.8,18.3],[16.9,20.7],[13.3,22],[8.94,22],[8.94,15.7],[11.79,15.7],[14.8,14.8],[15.88,11.63]];
    icon({ name: 'flow-launcher', src: 'own', keys: 'flow, launcher, search, app, dock, blue, mark, logo', parts: [
      ...band(a, [[8.12,20.9],[3.1,20.9],[3.1,12.12],[3.5,9.2],[5,6.5],[7.6,4.3],[10.8,3.1],[14.1,3.1],[14.1,7.2],[12.21,7.2],[8.3,8.4],[7.1,12.37]]),
      ...band(ah, [[9.9,13.9],[9.95,12.36],[10.4,10.9],[11.3,10.1],[12.22,10.1],[14.08,10.1],[14.08,11.55],[13.8,12.9],[13,13.7],[11.8,13.9]] , 2),
      ...band(b, [[14.98,3.1],[20.9,3.1],[20.9,11.88],[20.5,14.8],[19,17.5],[16.4,19.7],[13.2,20.9],[9.9,20.9],[9.9,16.8],[11.79,16.8],[15.7,15.6],[16.9,11.63]])
    ] });
  }

  { // Flowbite: three curved flowing sections
    const upper = [[12.4,5.44],[13.94,2.19],[16.8,2.9],[19.5,4.5],[21.1,7.1],[21.46,10.98],[19.04,10.83],[17.32,10.09],[17.35,9.72],[17.02,8.4],[16.22,7.64]];
    const left = [[2.49,8.91],[3.4,6.8],[5.3,5.1],[7.7,4.4],[10.2,4.7],[13.94,2.19],[12.4,5.44],[11.98,5.19],[9.8,4.5],[7.1,4.7],[4.6,6.3],[3.2,8.2]];
    const lower = [[8.29,20.65],[9.51,18.68],[10.92,17.71],[11.75,18.1],[13.83,17.92],[17.64,15.72],[18.82,16.82],[19.54,18.59],[17.01,20.66],[14.1,21.8],[11.1,21.9]];
    const right = [[17.64,15.72],[18.07,15.47],[20.2,13.4],[21.16,11.21],[21.38,10.98],[21.1,14.5],[19.54,18.59],[18.82,16.82]];
    const center = [[7.6,8.21],[8.8,8.05],[9.86,8.38],[15.49,11.62],[16.35,11.5],[17.27,10.2],[17.32,10.09],[16.83,11.48],[15.49,12.14],[13.05,12.65],[10.44,15.02],[9.93,14.83],[9.93,8.92],[9.5,8.55]];
    icon({ name: 'flowbite', src: 'own', keys: 'flowbite, framework, swirl, play, button, blue, logo', parts: [
      ...piece(path(upper), path(upper)), ...piece(path(left), path(left)), ...piece(path(lower), path(lower)),
      ...piece(path(right), path(right), 2), ...piece(path(center), path(center), 2)
    ] });
  }

  { // Flutter: two crossing chevrons and a small central diamond
    const top = [[3.96,11.97],[13.92,2],[20.04,2],[7.05,15]];
    const mid = [[8.5,16.51],[13.86,11.15],[20.04,11.15],[14.68,16.57],[11.53,19.67]];
    const bottom = [[11.59,19.67],[14.68,16.57],[20.04,22],[13.92,22]];
    const diamond = [[8.5,16.51],[11.53,13.48],[14.68,16.57],[11.59,19.67]];
    const shadow = [[11.59,19.67],[14.18,18.78],[14.43,16.83],[14.68,16.57]];
    icon({ name: 'flutter', src: 'own', keys: 'flutter, dart, chevron, angle, blue, framework, logo', parts: [
      ...piece(path(top), path(top)), ...piece(path(mid), path(mid)), ...piece(path(bottom), path(bottom), 2),
      ...piece(path(diamond), path(diamond), 2), ...piece(path(shadow), path(shadow), 2)
    ] });
  }

  { // Fly: parachute, suspension lines, animal silhouette and ground
    const canopy = [[12,2.2],[14.2,6.2],[16.5,7.1],[19.2,7.8],[20.2,9.1],[19.2,10.1],[17,10.5],[16.6,12.2],[15.8,13.5],[14.5,14.2],[13.4,13.2],[13,11.2],[11.6,11.2],[10.3,12.7],[8.5,14.4],[6.2,16],[4.8,17.5],[3,18.5],[2.4,17.2],[3.1,15.3],[4.1,13.7],[4.6,11.8],[5.2,9.1],[6.3,7.6],[7.9,8.7],[9.5,8.4],[10.7,7.2]];
    const leftLines = [[12,3.3],[8.7,10.4],[8.3,13.8],[10.8,16.8],[12,18.2]];
    const rightLines = [[12,3.3],[15.2,10.1],[14.4,13.4],[12.8,16.4],[12,18.2]];
    const loop = [[10.9,17.8],[12,17],[13.1,17.8],[12,19.2]];
    const mountain = [[2,20],[6.1,17],[9.1,20],[12.1,17.2],[15.8,20],[18.2,18.5],[22,20],[22,22],[2,22]];
    const dot = 'M18.5 15.3a1.2 1.2 0 1 0 0.01 0Z';
    const tile = 'M4.9 2H19.1Q22 2 22 4.9V19.1Q22 22 19.1 22H4.9Q2 22 2 19.1V4.9Q2 2 4.9 2Z';
    const scene = path(canopy) + path(mountain) + path(loop) + dot;
    icon({ name: 'fly', src: 'own', keys: 'fly, parachute, landscape, cloud, balloon, icon, logo', parts: [
      { line: tile, body: tile, solid: tile + scene },
      { style: 'line', line: path(canopy), body: path(canopy), tone: 2 },
      { line: path(leftLines, false), body: path(leftLines, false) },
      { line: path(rightLines, false), body: path(rightLines, false) },
      { style: 'line', line: path(loop) + path(mountain) + dot, body: path(loop) + path(mountain) + dot, tone: 2 },
      { style: 'solid', tones: ['duotone'], solid: scene, tone: 2 }
    ] });
  }

  { // Fortran: serif F cut from a rounded square tile
    const tile = 'M4.8 2H19.2Q22 2 22 4.8V19.2Q22 22 19.2 22H4.8Q2 22 2 19.2V4.8Q2 2 4.8 2Z';
    const f = 'M5 5.2H19.1L19.5 9.2H17.5L17.2 7.4Q17 6.8 16.1 6.8H11V11.2H12.5Q13.5 11 13.6 10.2L13.8 9.2H15.2V15.7H13.4L13.2 14.4Q13.1 13.6 12 13.5H11V17.1Q11 17.6 12.2 17.7L13.1 17.8V19H5V17.8L5.7 17.7Q6.4 17.6 6.4 17V7Q6.4 6.2 5 6.2Z';
    icon({ name: 'fortran', src: 'own', keys: 'fortran, language, letter, f, tile, code, logo', parts: [
      { line: tile, body: tile, solid: tile + f },
      { tone: 2, style: 'line', fill: f },
      { tone: 2, style: 'solid', tones: ['duotone'], solid: f }
    ] });
  }

  { // Fresh: rounded tile with an abstract citrus fruit and leaf
    const fruit = 'M20.1 4.6C22.3 7.1 22 10.6 20 13.8C18.5 16.2 16.2 18.4 13.5 19.8C11.7 20.8 10.1 21.5 8.7 21.2C7.5 20.9 7.2 19.9 6.8 18.8C6.2 17.3 5.2 16.3 4.1 15.4C2.6 14.2 2.8 12.7 3.8 10.9C5.7 7.6 9.4 5.3 13 4.2C15.6 3.4 18.5 3.2 20.1 4.6Z';
    const rind = 'M19.6 4.9C20.8 6.1 19.9 7.5 18 9.2C15.6 11.4 12.1 13.5 9.7 14.5C7.8 15.3 7.1 16.1 6.8 17.4L6.5 18.9C6.3 19.6 6.1 19.8 5.7 19.8C4.9 19.8 4.6 19.5 4.2 18.5C3.8 17.3 3.4 16.2 2.8 15.2C2.3 14.5 3 12.9 4.4 11.1C5.7 9.5 7.4 8 9 7C13.2 4.2 17.8 3.4 19.6 4.9Z';
    const inner = 'M17.4 5.2C20.2 6 17.3 8.6 14.8 10.3C12.6 12 10.9 12.9 10.1 13.3C9.8 13.4 9.1 11.9 9.1 12.7C9.1 12.9 8.7 14 8.5 14.1C7.7 14.4 6 14.9 5 14.9C2.9 14.9 3.8 12 6.9 9.3C7.3 8.8 7.7 8.9 8.2 8.9C7.9 8.5 7.9 8.4 8.4 8C11 6.3 14.1 5.2 15.5 5Z';
    const glint = 'M8.9 9.9C9.4 9.4 9.8 9.2 10.2 8.3C10.5 8.4 10.6 8.3 10.9 7.9C11.1 8.2 11.9 8.3 12.4 8.3C11.9 8.6 11.7 8.8 11.5 9.6C10.6 9.2 9.6 9.4 8.9 9.9Z';
    icon({ name: 'fresh', src: 'own', keys: 'fresh, deno, fruit, citrus, lemon, runtime, logo', parts: [
      ...piece(path([[2.71,5.25],[8.66,6.81],[20.76,5.25],[18.34,18.29],[15.61,19.77],[7.49,20.7],[3.59,16.8]]), path([[2.71,5.25],[8.66,6.81],[20.76,5.25],[18.34,18.29],[15.61,19.77],[7.49,20.7],[3.59,16.8]])),
      ...piece(rind, rind, 2), ...piece(inner, inner, 2), ...piece(glint, glint, 2)
    ] });
  }
}
