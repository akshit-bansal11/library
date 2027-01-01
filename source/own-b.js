/* Original general icons, drawn on the shared 24 unit grid. */
{
  const n = v => +v.toFixed(3);
  const P = (pts, r = 0, closed = true) => {
    let d = '';
    pts.forEach((p, i) => {
      const k = r && !((i === 0 || i === pts.length - 1) && !closed) ? r : 0;
      if (!k) { d += (i ? 'L' : 'M') + n(p[0]) + ' ' + n(p[1]); return; }
      const toward = q => { const dx=q[0]-p[0], dy=q[1]-p[1], len=Math.hypot(dx,dy), t=Math.min(k,len/2)/len; return n(p[0]+dx*t)+' '+n(p[1]+dy*t); };
      d += (i ? 'L' : 'M') + toward(pts[(i-1+pts.length)%pts.length]) + 'Q' + p[0] + ' ' + p[1] + ' ' + toward(pts[(i+1)%pts.length]);
    });
    return d + (closed ? 'Z' : '');
  };
  const L = (...pts) => P(pts, 0, false);
  const box = (x,y,X,Y,r=0) => P([[x,y],[X,y],[X,Y],[x,Y]],r);
  const C = (x,y,r) => `M${n(x-r)} ${y}a${r} ${r} 0 1 0 ${n(2*r)} 0a${r} ${r} 0 1 0 ${n(-2*r)} 0Z`;
  const arrow = (ax, ay, tx, ty, sharp, bold) => {
    const dx=tx-ax, dy=ty-ay, len=Math.hypot(dx,dy), ux=dx/len, uy=dy/len, px=-uy, py=ux;
    const h=5, hw=2.5, sw=bold?1.35:1.15, bx=tx-h*ux, by=ty-h*uy;
    const line = L([ax,ay],[bx,by]) + L([bx+px*hw,by+py*hw],[tx,ty],[bx-px*hw,by-py*hw]);
    const solid = P([[ax+px*sw,ay+py*sw],[bx+px*sw,by+py*sw],[bx+px*hw,by+py*hw],[tx,ty],[bx-px*hw,by-py*hw],[bx-px*sw,by-py*sw],[ax-px*sw,ay-py*sw]], sharp?0:.45);
    return { line, solid };
  };
  const add = (name, keys, parts) => icon({ name, src: 'own', keys, parts });
  const pair = (line, solid, tone = 1) => [
    { line, body: line, tone },
    { style: 'solid', solid, tone }
  ];

  { /* Two separated lanes exchange direction, each with a clear destination head. */
    const top = (s,b) => arrow(b?4.25:4.75, b?8.2:8, b?19.75:19.25, b?8.2:8, s,b);
    const bottom = (s,b) => arrow(b?19.75:19.25, b?15.8:16, b?4.25:4.75, b?15.8:16, s,b);
    add('swap', 'swap, exchange, trade, directions, reverse, transfer, arrows, interchange', [
      ...pair((s,b)=>top(s,b).line, (s,b)=>top(s,b).solid),
      ...pair((s,b)=>bottom(s,b).line, (s,b)=>bottom(s,b).solid, 2)
    ]);
  }

  { /* Four short rays leave an open centre, each ending at a different compass point. */
    const a = (x,y,X,Y) => (s,b) => arrow(x,y,X,Y,s,b);
    const specs = [[9.5,9.5,3.5,3.5],[14.5,9.5,20.5,3.5],[14.5,14.5,20.5,20.5],[9.5,14.5,3.5,20.5]];
    const parts=[];
    specs.forEach((q,i)=>{ const g=a(...q); parts.push(...pair((s,b)=>g(s,b).line,(s,b)=>g(s,b).solid,i===1?2:1)); });
    add('move', 'move, direction, compass, four way, navigate, position, arrows, free', parts);
  }

  { /* A nearly complete loop with a broad clockwise head makes the return path readable. */
    const arc = (s,b) => b ? 'M5.15 17.25A9.1 9.1 0 1 1 16.75 5.1' : 'M5.45 17.1A9 9 0 1 1 16.5 5.4';
    const head = P([[15.1,2.65],[21.15,2.85],[19.35,8.65],[17.15,6.25]],.4);
    add('refresh', 'refresh, reload, repeat, rotate, cycle, renew, clockwise, retry', [
      { line:arc, body:arc }, { style:'solid', solid:arc, width:2.8 },
      { line:L([16.5,5.4],[18.15,3.8],[21.15,2.85],[20.2,6]), body:L([16.5,5.4],[18.15,3.8],[21.15,2.85],[20.2,6]), tone:2 },
      { style:'solid', solid:head, tone:2 }
    ]);
  }

  { /* Two opposed curved lanes make a complete clockwise handoff around a central gap. */
    const upper = (s,b) => b ? 'M5.3 9.1A7.15 7.15 0 0 1 18.7 7.15' : 'M5.4 9A7.1 7.1 0 0 1 18.5 7.1';
    const lower = (s,b) => b ? 'M18.7 14.9A7.15 7.15 0 0 1 5.3 16.85' : 'M18.5 15A7.1 7.1 0 0 1 5.4 16.9';
    const uh = P([[17.2,3.9],[21.2,4.2],[20.7,8.3],[19.1,6.9],[17.4,7.4]],.3);
    const lh = P([[6.8,20.1],[2.8,19.8],[3.3,15.7],[4.9,17.1],[6.6,16.6]],.3);
    add('iteration-cw', 'iteration, clockwise, cycle, next, repeat, loop, process, advance', [
      { line: upper, body: upper }, { style:'solid', solid:upper, width:2.8 }, { style:'solid', solid:uh },
      { line: lower, body: lower, tone:2 }, { style:'solid', solid:lower, width:2.8, tone:2 }, { style:'solid', solid:lh, tone:2 }
    ]);
  }

  { /* Mirrored lanes send the handoff back around the loop in the opposite direction. */
    const upper = (s,b) => b ? 'M18.7 9.1A7.15 7.15 0 0 0 5.3 7.15' : 'M18.5 9A7.1 7.1 0 0 0 5.4 7.1';
    const lower = (s,b) => b ? 'M5.3 14.9A7.15 7.15 0 0 0 18.7 16.85' : 'M5.4 15A7.1 7.1 0 0 0 18.5 16.9';
    const uh = P([[6.8,3.9],[2.8,4.2],[3.3,8.3],[4.9,6.9],[6.6,7.4]],.3);
    const lh = P([[17.2,20.1],[21.2,19.8],[20.7,15.7],[19.1,17.1],[17.4,16.6]],.3);
    add('iteration-ccw', 'iteration, anticlockwise, counterclockwise, cycle, previous, repeat, loop, return', [
      { line: upper, body: upper }, { style:'solid', solid:upper, width:2.8 }, { style:'solid', solid:uh },
      { line: lower, body: lower, tone:2 }, { style:'solid', solid:lower, width:2.8, tone:2 }, { style:'solid', solid:lh, tone:2 }
    ]);
  }

  { /* Three nested signal waves rise from a single grounded point. */
    const waves = [
      (s,b)=> b ? 'M8.2 14.1A5.5 5.5 0 0 1 15.8 14.1' : 'M8.5 14A5.1 5.1 0 0 1 15.5 14',
      (s,b)=> b ? 'M5.05 10.8A10 10 0 0 1 18.95 10.8' : 'M5.4 10.7A9.55 9.55 0 0 1 18.6 10.7',
      (s,b)=> b ? 'M2.5 7.45A13.6 13.6 0 0 1 21.5 7.45' : 'M2.9 7.3A13.1 13.1 0 0 1 21.1 7.3'
    ];
    const waveSolids=[P([[7.7,14.2],[8,12.8],[10,11.4],[12,11],[14,11.4],[16,12.8],[16.3,14.2],[14.8,14.2],[14.5,13.4],[12,12.4],[9.5,13.4],[9.2,14.2]],.25),
      P([[4.55,10.9],[4.8,9.5],[7,7.5],[12,6.2],[17,7.5],[19.2,9.5],[19.45,10.9],[17.8,10.9],[17.4,9.9],[12,7.8],[6.6,9.9],[6.2,10.9]],.25),
      P([[2,7.55],[2.2,6.1],[5.2,3.7],[12,2],[18.8,3.7],[21.8,6.1],[22,7.55],[20.3,7.55],[19.9,6.5],[12,3.7],[4.1,6.5],[3.7,7.55]],.25)];
    const dot=C(12,18.35,1.45), dotSolid=C(12,18.35,1.7);
    const parts=[];
    waves.forEach((w,i)=>parts.push({line:w,body:w,tone:i===2?2:1},{style:'solid',solid:waveSolids[i],tone:i===2?2:1}));
    parts.push(...pair(dot,dotSolid,2));
    add('wifi', 'wifi, wireless, network, internet, connection, radio, signal, hotspot', parts);
  }

  { /* Two low rising columns and a baseline show a weak, but present, reception. */
    const baseline=(s,b)=>L([3.25,21],[20.75,21]);
    const dims=[[5,13.8,9,18],[11,10,15,18]], boldDims=[[4.75,13.5,9.25,18],[10.75,9.7,15.25,18]];
    const col=(i)=>(sharp,bold)=>{ const d=bold?boldDims[i]:dims[i]; return box(...d,sharp?0:(bold?0.3:0.65)); };
    const colFull=(i)=>(sharp)=>{ const d=dims[i]; return box(d[0]-.4,d[1]-.4,d[2]+.4,18,sharp?0:.6); };
    add('signal-low', 'signal, low, weak, reception, bars, connection, cellular, status', [
      ...pair((s,b)=>baseline(s,b), 'M3 20H21V22H3Z'),
      ...pair(col(0),colFull(0)),
      ...pair(col(1),colFull(1),2)
    ]);
  }

  { /* Three rising columns finish at a taller third mark for a stronger reading. */
    const baseline=(s,b)=>L([3.25,21],[20.75,21]);
    const bar=(x,y,sharp,b)=> b?box(x-.2,y-.15,x+4.2,18,sharp?0:.35):box(x,y,x+4,18,sharp?0:.65);
    const solid=(x,y,sharp)=>box(x-.4,y-.4,x+4.4,18,sharp?0:.6);
    add('signal-medium', 'signal, medium, reception, bars, connection, cellular, strength, status', [
      ...pair((s,b)=>baseline(s,b), 'M3 20H21V22H3Z'),
      ...pair((s,b)=>bar(4.25,15.2,s,b), (s)=>solid(4.25,15.2,s)),
      ...pair((s,b)=>bar(10,11.2,s,b), (s)=>solid(10,11.2,s)),
      ...pair((s,b)=>bar(15.75,7.2,s,b), (s)=>solid(15.75,7.2,s),2)
    ]);
  }
}
