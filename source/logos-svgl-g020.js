/* Redrawn from review/ref/geometry and originals-08.png on the 24 unit grid. */
{
  const poly = pts => 'M' + pts.map(p => p.join(' ')).join('L') + 'Z';
  const item = (line, solid, tone = 1) => ({ line, body: line, solid, tone });
  const bar = (x, y, X, Y) => `M${x} ${y}L${X} ${Y}L${X - 1.05} ${Y + 1.82}L${x - 1.05} ${y + 1.82}Z`;

  /* dotenvx wordmark: geometric .ENV lettering, with the tile omitted. */
  const dot = 'M3.1 15.7H4.55V17.15H3.1Z';
  const e = 'M5.05 12.55H8.6V13.38H6V14.35H8.35V15.18H6V16.18H8.65V17H5.05Z';
  const n = 'M9.3 12.55H10.25L12.2 15.55V12.55H13.1V17H12.15L10.2 14V17H9.3Z';
  const v = 'M13.65 12.55H14.65L15.75 15.85L16.85 12.55H17.85L16.15 17H15.2Z';
  const letters = [dot, e, n, v].join('');
  
}

{
  const capsule = (x, y, X, Y, w) => {
    const dx = X - x, dy = Y - y, len = Math.hypot(dx, dy), ox = -dy / len * w / 2, oy = dx / len * w / 2;
    return `M${(x + ox).toFixed(3)} ${(y + oy).toFixed(3)}L${(X + ox).toFixed(3)} ${(Y + oy).toFixed(3)}L${(X - ox).toFixed(3)} ${(Y - oy).toFixed(3)}L${(x - ox).toFixed(3)} ${(y - oy).toFixed(3)}Z`;
  };
  const bars = [[5.25,15.45,7.35,11.8],[8.25,11.25,10.25,7.7],[11.25,15.45,13.35,11.8],[14.25,11.25,16.25,7.7],[17.25,11.25,19.25,7.7]];
  icon({ name: 'drizzle-orm', src: 'own', keys: 'drizzle, database, orm, data, rain, diagonal, bars, code', parts: bars.map((p,i) => {
    const l = `M${p[0]} ${p[1]}L${p[2]} ${p[3]}`;
    return { line: l, body: capsule(...p, 3.2), solid: capsule(...p, 1.82), tone: i === 2 ? 2 : 1 };
  }) });
}

{
  const rhombus = (top, mid, low) => `M12 ${top}L21 ${mid}L12 ${mid+5}L3 ${mid}Z`;
  const face = (top, mid, low) => `M12 ${top}L21 ${mid}L12 ${mid+5}L3 ${mid}Z`;
  const top = face(3.1,8.1);
  const shelf = face(7.1,12.4) + `M12 8.55L19.6 12.4L12 16.6L4.4 12.4Z`;
  const lower = `M3.1 16.55L12 21.55L20.9 16.55L20.9 18.25L12 22L3.1 18.25Z`;
  
}

{
  const env = 'M9 8H5.8V16H9M5.8 12H8.6M11 16V8L15 16V8M16.8 8L19.2 16L21.6 8', dot = C(2.8,15.8,.6);
  icon({ name: 'dotenvx', src: 'own', keys: 'dotenv, environment, config, variables, env, developer, code, logo', parts: [
    { line: env, body: env, solid: env, width: 2.2 },
    { tone: 2, line: dot, fill: dot, solid: C(2.8,15.6,1.3) }
  ] });
}

{
  const top = P([[12,3],[21,7.5],[12,12],[3,7.5]], .8), low = 'M3 12.5L12 17L21 12.5M3 16.5L12 21L21 16.5';
  icon({ name: 'effect-ts', src: 'own', keys: 'effect, typescript, layers, stack, functional, programming, code, framework', parts: [
    { tone: 2, line: top, body: top, solid: top },
    { line: low, solid: low, width: 1.8 }
  ] });
}
