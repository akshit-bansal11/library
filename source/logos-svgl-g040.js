/* Work and system logos drawn from review/ref/geometry/ (still icons, 16 styles). */
{
  const rounded = (s, b, x, y, X, Y, r) => box(x, y, X, Y, s ? 0 : (b ? r * .42 : r));

  /* Three.js: four equal divisions on each edge of the triangular wire mesh. */
  {
    const A = [2.32, 2], B = [21.84, 7.74], D = [7.3, 21.94];
    const pt = (u, v) => [A[0] + (B[0] - A[0]) * u / 4 + (D[0] - A[0]) * v / 4,
      A[1] + (B[1] - A[1]) * u / 4 + (D[1] - A[1]) * v / 4];
    const mesh = (s, b) => {
      const segs = [];
      for (let v = 0; v <= 4; v++) for (let u = 0; u + v < 4; u++) segs.push(L(pt(u, v), pt(u + 1, v)));
      for (let u = 0; u <= 4; u++) for (let v = 0; u + v < 4; v++) segs.push(L(pt(u, v), pt(u, v + 1)));
      for (let u = 0; u < 4; u++) for (let v = 0; u + v < 4; v++) segs.push(L(pt(u + 1, v), pt(u, v + 1)));
      return segs.join('');
    };
    const cell = (...p) => P(p.map(q => q.map((c, i) => (p[0][i] + p[1][i] + p[2][i]) / 3 * .45 + c * .55)));
    const voids = () => {
      const cells = [];
      for (let v = 0; v <= 3; v++) for (let u = 0; u + v < 4; u++) cells.push(cell(pt(u, v), pt(u, v + 1), pt(u + 1, v)));
      for (let v = 0; v <= 2; v++) for (let u = 0; u + v < 3; u++) cells.push(cell(pt(u + 1, v), pt(u + 1, v + 1), pt(u, v + 1)));
      return cells.join('');
    };
    const wire = (s, b) => b ? mesh(s, b) : mesh(s, b);
    const tri = P([A, B, D]);
    icon({ name: 'three-js', src: 'own', keys: 'three js, webgl, 3d, graphics, javascript, triangle, mesh, logo', parts: [
      { style: 'line', line: wire, body: tri },
      { style: 'solid', solid: tri + voids() }
    ] });
  }

  /* Tina: the standing deer silhouette and its small rear leg detail. */
  {
    const deer = 'M14.05 10.88C15.02 10.08 15.45 5.33 15.87 3.62C16.29 1.91 18.03 2 18.03 2L17.77 3.37Q17.95 3.96 19.21 4.48L18.94 5.2Q18.37 5.13 18.03 5.81C17.7 6.48 18.46 13.11 18.46 13.11C18.46 13.11 16.22 17.19 16.22 18.89C16.22 20.58 17.02 22 17.02 22H15.89C15.89 22 14.24 20.04 13.91 19.06C13.57 18.07 13.7 17.09 13.7 17.09C13.7 17.09 11.91 16.99 10.32 17.09C8.73 17.19 7.67 18.56 7.48 19.33C7.29 20.09 7.21 22 7.21 22H6.32C5.78 20.33 5.35 19.73 5.58 18.89C6.23 16.55 6.1 15.23 5.95 14.64C5.8 14.05 4.79 13.53 4.79 13.53C5.28 12.52 5.79 12.03 7.97 11.98C10.15 11.93 13.08 11.69 14.05 10.88Z';
    const leg = 'M8.23 18.79C8.23 18.79 8.46 20.92 9.68 22H10.72C9.68 20.81 9.56 17.73 9.56 17.73C9.03 17.9 8.29 18.52 8.23 18.79Z';
    const line = 'M14.8 10.6C15.7 8.7 15.7 3 17.3 2.75Q18 2.65 18.4 3.1L17.95 4.2L19.1 4.8L18.65 5.55Q18 5.7 18.1 7.2L18.75 13.1Q16.5 17.2 16.5 19.1Q16.5 20.5 17.1 21.25L15.95 21.25Q14.4 19.5 14.3 17.5Q12 17.2 10.4 17.8Q8.1 18.6 7.9 21.25H6.8Q5.8 19.7 6.2 18.3Q7 15.4 6.4 14.2L5.4 13.3Q6.1 12.4 8 12.35Q13.3 12.2 14.8 10.6Z';
    icon({ name: 'tina', src: 'own', keys: 'tina, cms, content, deer, headless, website, mascot, logo', parts: [
      { style: 'line', line, body: line },
      { style: 'solid', solid: deer },
      { style: 'solid', solid: leg, tone: 2, tones: ['duotone'] }
    ] });
  }

  /* tRPC: three isometric cubes joined in a compact tree, no tile. */
  {
    const cube = (x, y, r) => {
      const a = [x, y-r], b = [x+r*.87, y-r*.5], c = [x+r*.87,y+r*.5], d=[x,y+r], e=[x-r*.87,y+r*.5], f=[x-r*.87,y-r*.5];
      return { outer: P([a,b,c,d,e,f]), spokes: L(a,[x,y],[x,y+r])+L(b,[x,y])+L(e,[x,y]) };
    };
    const cubes = [cube(6.7,15.1,3.1), cube(17.3,15.1,3.1), cube(12,8.3,3.1)];
    const outer = cubes.map(o=>o.outer).join('');
    const seams = cubes.map(o=>o.spokes).join('') + L([9.4,13.6],[10.5,11.7])+L([14.6,11.7],[15.7,13.6]);
    const sCubes = 'M12 4.93L14.75 6.53V7.41L18.12 9.35V12.67L19.02 13.19V16.4L16.24 18L15.01 17.29L12.02 19.02L9.04 17.3L7.82 18L5.05 16.4V13.19L5.92 12.69V9.35L9.2 7.45V6.53Z';
    icon({ name: 'trpc', src: 'own', keys: 'trpc, typescript, rpc, api, typesafe, server, cubes, logo', parts: [
      { style: 'line', line: seams, body: outer },
      { style: 'solid', solid: sCubes },
      { style: 'solid', solid: seams, tone: 2, tones: ['duotone'] }
    ] });
  }

  /* Turbopack: squared central chip, upper and lower left runners, right bracket. */
  {
    const chip = s => rounded(s, false, 6.45, 6.46, 17.58, 17.59, 0.37);
    const hole = s => rounded(s, false, 9.74, 9.75, 14.29, 14.3, 0.41);
    const mark = s => chip(s) + hole(s);
    const upper = 'M12.7 2H19.45Q22 2 22 4.55V19.45Q22 22 19.45 22H12.7V19.02H18.17Q19.02 19.02 19.02 18.17V5.83Q19.02 4.98 18.17 4.98H12.21V2Z';
    const lower = 'M2 12.21H4.98V18.16L2.37 20.77Q2 20.2 2 19.45Z M3.19 21.61L5.78 19.02H11.53V22H4.55Q3.8 22 3.19 21.61Z';
    icon({ name: 'turbopack', src: 'own', keys: 'turbopack, nextjs, bundler, build, javascript, package, chip, logo', parts: [
      { style: 'line', line: (s,b)=>mark(s), body: (s,b)=>mark(s) },
      { style: 'line', line: L([4.98,12.21],[4.98,18.16])+L([5.78,19.02],[11.53,19.02])+L([12.21,2],[18.17,2]), tone: 2 },
      { style: 'solid', solid: (s, b) => mark(s, b) + upper + lower },
      { style: 'solid', solid: upper, tone: 2, tones: ['duotone'] },
      { style: 'solid', solid: lower, tone: 2, tones: ['duotone'] }
    ] });
  }

  /* Turborepo: segmented outer cycle and the central ring. */
  {
    const ring = (x,y,R,r) => C(x,y,R)+C(x,y,r);
    const arc = (a,b,R,r) => {
      const p=(ang,rad)=>[12+rad*Math.cos(ang*Math.PI/180),12+rad*Math.sin(ang*Math.PI/180)];
      const A=p(a,R),B=p(b,R),c=p(b,r),d=p(a,r);
      return `M${A[0]} ${A[1]}A${R} ${R} 0 0 1 ${B[0]} ${B[1]}L${c[0]} ${c[1]}A${r} ${r} 0 0 0 ${d[0]} ${d[1]}Z`;
    };
    const arcs = [arc(-86,80,9.5,7.05),arc(98,154,9.5,7.05),arc(160,214,9.5,7.05)];
    const circle = ring(12,12,6.5,3.2);
    const ringLine = [
      `M${12+8.25*Math.cos(-86*Math.PI/180)} ${12+8.25*Math.sin(-86*Math.PI/180)}A8.25 8.25 0 0 1 ${12+8.25*Math.cos(80*Math.PI/180)} ${12+8.25*Math.sin(80*Math.PI/180)}`,
      `M${12+8.25*Math.cos(98*Math.PI/180)} ${12+8.25*Math.sin(98*Math.PI/180)}A8.25 8.25 0 0 1 ${12+8.25*Math.cos(154*Math.PI/180)} ${12+8.25*Math.sin(154*Math.PI/180)}`,
      `M${12+8.25*Math.cos(160*Math.PI/180)} ${12+8.25*Math.sin(160*Math.PI/180)}A8.25 8.25 0 0 1 ${12+8.25*Math.cos(214*Math.PI/180)} ${12+8.25*Math.sin(214*Math.PI/180)}`
    ].join('');
    const line = ringLine + C(12,12,4.85) + C(12,12,4.1);
    icon({ name: 'turborepo', src: 'own', keys: 'turborepo, turbo, monorepo, build, cache, task, ring, logo', parts: [
      { style: 'line', line, body: line },
      { style: 'solid', solid: arcs[1] + arcs[2] + circle, tone: 1 },
      { style: 'solid', solid: arcs[0], tone: 2, tones: ['duotone'] }
    ] });
  }

  /* Turso: symmetric horned head with two eyes and the angular muzzle cut out. */
  {
    const head = 'M22 8.36C21.53 5.57 19.08 3.5 19.08 3.5V6.58L17.63 6.95L16.72 5.86L16.24 6.8C15.24 6.53 13.88 6.36 12 6.36C10.12 6.36 8.75 6.53 7.76 6.8L7.28 5.86L6.37 6.95L4.92 6.58V3.5C4.92 3.5 2.47 5.57 2 8.36L5.21 9.47C5.32 11.42 6.19 16.66 6.44 17.14C6.71 17.64 8.12 19.09 9.23 19.65L9.87 18.85C10.18 19.22 11.78 20.5 12 20.5C12.22 20.5 13.82 19.22 14.13 18.85L14.77 19.65C15.88 19.09 17.29 17.64 17.56 17.14C17.81 16.66 18.68 11.42 18.79 9.47Z';
    const eyes = 'M6.25 9.83L9.85 11.08L9.57 14.82L6.62 12.84Z M17.75 9.83L14.15 11.08L14.43 14.82L17.38 12.84Z';
    const muzzle = 'M8.6 15.7L8.79 13.03L12 13.45L15.2 13.03L15.4 15.7Q12 17.45 8.6 15.7Z';
    const cuts = eyes + muzzle;
    icon({ name: 'turso', src: 'own', keys: 'turso, database, libsql, sql, horned, mascot, server, logo', parts: [
      { style: 'line', line: head, body: head },
      { style: 'line', line: eyes + muzzle, tone: 2 },
      { style: 'solid', solid: head + cuts },
      { style: 'solid', solid: cuts, tone: 2, tones: ['duotone'] }
    ] });
  }
}
