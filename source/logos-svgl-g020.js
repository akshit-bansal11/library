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
  icon({ name: 'dotenvx', src: 'own', keys: 'dotenv, environment, config, variables, env, developer, code, logo, logo, brand, company, icon, symbol', parts: [
    item(letters, letters, 2)
  ] });
}

{
  const capsule = (x, y, X, Y, w) => {
    const dx = X - x, dy = Y - y, len = Math.hypot(dx, dy), ox = -dy / len * w / 2, oy = dx / len * w / 2;
    return `M${(x + ox).toFixed(3)} ${(y + oy).toFixed(3)}L${(X + ox).toFixed(3)} ${(Y + oy).toFixed(3)}L${(X - ox).toFixed(3)} ${(Y - oy).toFixed(3)}L${(x - ox).toFixed(3)} ${(y - oy).toFixed(3)}Z`;
  };
  const bars = [[5.25,15.45,7.35,11.8],[8.25,11.25,10.25,7.7],[11.25,15.45,13.35,11.8],[14.25,11.25,16.25,7.7],[17.25,11.25,19.25,7.7]];
  icon({ name: 'drizzle-orm', src: 'own', keys: 'drizzle, database, orm, data, rain, diagonal, bars, code, logo, brand, company, icon, symbol', parts: bars.map((p,i) => {
    const l = `M${p[0]} ${p[1]}L${p[2]} ${p[3]}`;
    return { line: l, body: l, solid: capsule(...p, 1.82), tone: i === 2 ? 2 : 1 };
  }) });
}

{
  const diamond = (cx, cy, rx, ry) => `M${cx} ${cy-ry}L${cx+rx} ${cy}L${cx} ${cy+ry}L${cx-rx} ${cy}Z`;
  const cells = [diamond(8.83,8.99,3.17,1.99), diamond(15.17,8.99,3.17,1.99),
    diamond(8.83,12.98,3.17,1.99), diamond(15.17,12.98,3.17,1.99), diamond(12,15.63,3.17,1.99)];
  icon({ name: 'dropbox', src: 'own', keys: 'cloud, storage, files, sync, sharing, diamonds, box, data, logo, brand, company, icon, symbol', parts: cells.map((d,i) => ({ line:d, body:d, solid:d, tone:i===4?2:1 })) });
}

{
  const rhombus = (top, mid, low) => `M12 ${top}L21 ${mid}L12 ${mid+5}L3 ${mid}Z`;
  const face = (top, mid, low) => `M12 ${top}L21 ${mid}L12 ${mid+5}L3 ${mid}Z`;
  const top = face(3.1,8.1);
  const shelf = face(7.1,12.4) + `M12 8.55L19.6 12.4L12 16.6L4.4 12.4Z`;
  const lower = `M3.1 16.55L12 21.55L20.9 16.55L20.9 18.25L12 22L3.1 18.25Z`;
  icon({ name: 'effect-ts', src: 'own', keys: 'effect, typescript, layers, stack, functional, programming, code, framework, logo, brand, company, icon, symbol', parts: [
    { line: top, body: top, solid: top, tone: 2 },
    { line: `M3.1 12.35L12 17.35L20.9 12.35`, body: `M3.1 12.35L12 17.35L20.9 12.35`, solid: shelf, tone: 1 },
    { line: `M3.1 8L12 13L20.9 8`, body: `M3.1 8L12 13L20.9 8`, solid: lower, tone: 1 }
  ] });
}

{
  const ellipse = (rx, ry, rot) => {
    const a=rot*Math.PI/180, pt=t=>[+(12+rx*Math.cos(t)*Math.cos(a)-ry*Math.sin(t)*Math.sin(a)).toFixed(3), +(12+rx*Math.cos(t)*Math.sin(a)+ry*Math.sin(t)*Math.cos(a)).toFixed(3)];
    const p0=pt(0), p1=pt(Math.PI/2), p2=pt(Math.PI), p3=pt(Math.PI*1.5);
    return `M${p0}C${pt(.552)[0]} ${pt(.552)[1]} ${pt(1.018)[0]} ${pt(1.018)[1]} ${p1}C${pt(2.123)[0]} ${pt(2.123)[1]} ${pt(2.589)[0]} ${pt(2.589)[1]} ${p2}C${pt(3.694)[0]} ${pt(3.694)[1]} ${pt(4.16)[0]} ${pt(4.16)[1]} ${p3}C${pt(5.265)[0]} ${pt(5.265)[1]} ${pt(5.731)[0]} ${pt(5.731)[1]} ${p0}`;
  };
  const tube = (rx,ry,rot,w) => {
    const outer=ellipse(rx,ry,rot), inner=ellipse(rx-w,ry-w,rot);
    return outer+'Z'+inner+'Z';
  };
  const orbs = [[7.6,3.4,0],[7.6,3.4,60],[7.6,3.4,-60]];
  const endpoints = [[6.5,15.25],[17.5,15.25],[12,5.63]];
  icon({ name: 'electron', src: 'own', keys: 'atom, electron, orbit, science, physics, molecule, nucleus, technology, logo, brand, company, icon, symbol', parts: [
    ...orbs.map((a,i)=>({ line:ellipse(...a), body:ellipse(...a), solid:tube(...a,0.9), tone:i===0?2:1 })),
    ...endpoints.map((p,i)=>({ line:`M${p[0]} ${p[1]}m-.7 0a.7 .7 0 1 0 1.4 0a.7 .7 0 1 0-1.4 0Z`, body:`M${p[0]} ${p[1]}m-.7 0a.7 .7 0 1 0 1.4 0a.7 .7 0 1 0-1.4 0Z`, solid:`M${p[0]} ${p[1]}m-.7 0a.7 .7 0 1 0 1.4 0a.7 .7 0 1 0-1.4 0Z`, tone:i===0?2:1 })),
    { line:'M12 11.4a.6 .6 0 1 0 0 1.2a.6 .6 0 1 0 0-1.2Z', body:'M12 11.4a.6 .6 0 1 0 0 1.2a.6 .6 0 1 0 0-1.2Z', solid:'M12 11.4a.6 .6 0 1 0 0 1.2a.6 .6 0 1 0 0-1.2Z', tone:2 }
  ] });
}

{
  const fox = 'M3 13.2L4.3 10.9L6 9.5L6.4 6.5L8.1 7.5L10.5 5.4L12.5 3L12.1 6L15.2 7.2L18 8.2L20.8 10.8L18.5 11.3L20.7 13.2L20.1 15.6L18.8 17.4L17.7 18.6L16.4 19.1L17.1 16.8L15.9 15.9L14.8 16.7L12.3 17.4L9.8 17.1L7.5 15.5L5.7 15.6L4.1 16.5L2.7 15.6Z';
  const ear = 'M6.2 9L6.4 6.5L8.1 7.5L9.3 9.2Z';
  const muzzle = 'M15.2 7.2L18 8.2L20.8 10.8L18.5 11.3L16.6 10.7Z';
  const tail = 'M4.1 16.5L2.7 15.6L3.2 13.3L5.5 12.2L7.1 13.4L6.5 15.4Z';
  icon({ name: 'elysiajs', src: 'own', keys: 'elysia, fox, javascript, server, framework, web, mascot, code, logo, brand, company, icon, symbol', parts: [
    { line:fox, body:fox, solid:fox, tone:1 },
    { line:ear, body:ear, solid:ear, tone:2 },
    { line:muzzle, body:muzzle, solid:muzzle, tone:2 },
    { line:tail, body:tail, solid:tail, tone:1 }
  ] });
}
