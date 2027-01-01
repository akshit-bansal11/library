/* Six measured SVGL marks, redrawn on the 24 unit grid. */
{
  const face = pts => P(pts);

  /* Qdrant: the outer hexagonal facets and the small centre diamond. */
  {
    const top = face([[12,2],[20.66,7],[17.41,8.88],[12,5.75],[6.59,8.88],[3.34,7]]);
    const left = face([[3.34,7],[6.59,8.88],[6.59,15.13],[12,18.25],[12,22],[3.34,17]]);
    const right = face([[20.66,7],[20.66,19.5],[17.41,21.38],[17.41,8.88]]);
    const lower = face([[12,18.25],[15.25,16.38],[15.25,20.13],[12,22]]);
    const gem = face([[12,8.25],[15.25,10.13],[15.25,13.88],[12,15.75],[8.75,13.88],[8.75,10.13]]);
    icon({ name:'qdrant', src:'own', keys: 'database, vector, search, hexagon, facets, qdrant', parts:[
      { line:top, body:top, solid:top, tone:1 },
      { line:left, body:left, solid:left, tone:1 },
      { line:right, body:right, solid:right, tone:2 },
      { line:lower, body:lower, solid:lower, tone:2 },
      { line:gem, body:gem, solid:gem, tone:2 }
    ] });
  }

  /* Radius: four square ended bands and a curved quarter band. */
  {
    const a=face([[2,7.01],[7,7.01],[7,21.99],[2,21.99]]);
    const b=face([[7,2.01],[22,2.01],[22,7.01],[7,7.01]]);
    const c=face([[11.05,11.04],[14.58,11.04],[22,18.46],[18.46,21.99]]);
    const d='M19.11 7.01C19.07 13.68 13.67 19.08 7 19.11L7 14.11C10.91 14.08 14.07 10.92 14.11 7.01Z';
    
  }

  /* Replicate: three nested square corner strokes. */
  {
    const paths=[
      face([[2,2],[22,2],[22,4.26],[4.53,4.26],[4.53,22],[2,22]]),
      face([[6.77,6.28],[22,6.28],[22,8.54],[9.3,8.54],[9.3,22],[6.77,22]]),
      face([[11.54,10.55],[22,10.55],[22,12.81],[14.07,12.81],[14.07,22],[11.54,22]])
    ];
    
  }

  /* Runway: a tile with its monogram cut through as one compound silhouette. */
  {
    const mark='M8.25 15.7C7.8 15.1 7.72 14.6 7.72 13.8V9.2C7.72 8.4 8.3 7.82 9.12 7.82H14.25C15.8 7.82 16.6 8.8 16.6 10.1C16.6 11.1 16.1 11.75 15.18 12.1C16 12.55 16.3 13.25 16.3 14.15V15.2C16.3 15.75 16.55 16.05 17.02 16.2L16.45 17.2C15.15 16.95 14.7 16.25 14.7 15.2V14.2C14.7 13.3 14.25 12.85 13.25 12.85H9.28V14.2C9.28 14.85 9.4 15.2 9.8 15.65L8.75 16.35Z M9.28 9.25V11.45H13.85C14.65 11.45 15.05 11 15.05 10.35C15.05 9.65 14.65 9.25 13.85 9.25Z';
    const tile=box(2,2,22,22), cut=tile+mark;
    icon({ name:'runway', src:'own', keys: 'runway, monogram, letter, tile, studio, design', parts:[
      { line:tile, body:tile },
      { solid:cut },
      { tone:2, tones:['duotone'], style:'solid', solid:mark },
      { tone:2, style:'line', fill:mark }
    ] });
  }

  /* Sourcegraph: three rounded crossing strokes. */
  {
    const lines=[L([9.28,3.25],[14.72,20.75]),L([17.3,5.85],[6.7,18.15]),L([3.35,9.4],[20.65,14.6])];
    /* Capsule outlines for solid silhouettes; line paths remain the stroke centre lines. */
    const capsule=(x1,y1,x2,y2,r)=>{
      const dx=x2-x1,dy=y2-y1,len=Math.hypot(dx,dy),nx=-dy/len*r,ny=dx/len*r;
      return `M${(x1+nx).toFixed(3)} ${(y1+ny).toFixed(3)}L${(x2+nx).toFixed(3)} ${(y2+ny).toFixed(3)}A${r} ${r} 0 0 0 ${(x2-nx).toFixed(3)} ${(y2-ny).toFixed(3)}L${(x1-nx).toFixed(3)} ${(y1-ny).toFixed(3)}A${r} ${r} 0 0 0 ${(x1+nx).toFixed(3)} ${(y1+ny).toFixed(3)}Z`;
    };
    const full=[capsule(9.28,3.25,14.72,20.75,1.3),capsule(17.3,5.85,6.7,18.15,1.3),capsule(3.35,9.4,20.65,14.6,1.3)];
    icon({ name:'sourcegraph', src:'own', keys: 'sourcegraph, graph, crossing, bars, search, code', parts:lines.map((p,i)=>({line:p,body:p,solid:full[i],tone:i===2?2:1})) });
  }

  /* Stability AI: the broad S and its separate round terminal. */
  {
    const s='M7.7 20.3C11.5 20.3 14 18.3 14 15.2C14 12.8 12.5 11.3 9.8 10.6L8 10.1C6.5 9.7 5.6 9.3 5.8 8.3C6 7.4 6.5 6.9 7.7 6.9C11.6 6.9 13.1 8.3 13.1 8.3V5C13.1 5 11.7 3.7 7.7 3.7C4 3.7 2 5.6 2 8.6C2 11 3.4 12.3 6.2 13L8.3 13.6C9.7 14 10.1 14.3 10.1 15.4C10.1 16.4 9 17 7.7 17C3.7 17 2 15 2 15V18.7C2 18.7 3.1 20.3 7.7 20.3Z';
    const dot=C(19.61,17.72,2.36);
    icon({ name:'stability-ai', src:'own', keys: 'stability, ai, letter, s, dot, generator', parts:[
      {line:s,body:s,solid:s,tone:1},{line:dot,body:dot,solid:dot,tone:2}
    ] });
  }
}

{
  const a = 'M2 7H7V22H2Z', b = 'M7 2H22V7H7Z', c = 'M11.05 11.04H14.58L22 18.46L18.46 22Z';
  const d = 'M19.11 7C19.07 13.68 13.67 19.08 7 19.11V14.11C10.91 14.08 14.07 10.92 14.11 7Z';
  icon({ name: 'radius', src: 'own', keys: 'radius, geometry, quarter, bands, blocks, curve', parts: [
    { line: 'M4.5 9.5V20M9.5 4.5H20', body: a + b },
    { style: 'line', tone: 2, line: 'M16.5 9.5C16.5 13.5 13.5 16.5 9.5 16.5M14.5 14.5L19.5 19.5' },
    { style: 'solid', solid: a }, { style: 'solid', tone: 2, solid: b }, { style: 'solid', solid: c }, { style: 'solid', tone: 2, solid: d }
  ] });
}

{
  const a = 'M2 2H22V4.3H4.5V22H2Z', b = 'M6.8 6.3H22V8.6H9.3V22H6.8Z', c = 'M11.5 10.6H22V12.8H14V22H11.5Z';
  icon({ name: 'replicate', src: 'own', keys: 'replicate, nested, corner, brackets, layers, code', parts: [
    { line: L([21,3.2],[3.2,3.2],[3.2,21]), body: a, solid: a },
    { tone: 2, line: L([21,7.6],[7.9,7.6],[7.9,21]), body: b, solid: b },
    { line: L([21,11.9],[12.6,11.9],[12.6,21]), body: c, solid: c }
  ] });
}
