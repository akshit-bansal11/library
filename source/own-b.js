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
{
  const geo = (g, s, b) => typeof g === 'function' ? g(s, b) : g;
  const rad = (pts, r, closed = true) => s => P(pts, s ? 0 : r, closed);
  const rect = (x, y, X, Y, r = 1.5) => s => box(x, y, X, Y, s ? 0 : r);
  const join = (...g) => (s, b) => g.map(q => geo(q, s, b)).join('');
  /* An open stroke: a line, and in solid the same path as a thick bar. */
  const st = (g, tone = 1) => [{ line: g, tone }, { style: 'solid', solid: g, width: 2.8, tone }];
  /* A closed area: outlined, softly filled in duo, and filled out to its edge in solid. */
  const ar = (g, tone = 1) => [{ line: g, body: g, tone }, { style: 'solid', solid: g, tone }, { style: 'solid', solid: g, width: 2, tone }];
  /* Soft duo backing for icons made of open strokes. */
  const back = g => [{ body: g }];
  const add = (name, keys, ...parts) => icon({ name, src: 'own', keys, parts: parts.flat() });
  /* Outline of a polyline of width w, mitred, for holes. */
  const band = (pts, w = 1.9) => {
    const unit = (a, c) => { const x = c[0] - a[0], y = c[1] - a[1], l = Math.hypot(x, y); return [-y / l, x / l]; };
    const side = k => pts.map((p, i) => {
      const a = i ? unit(pts[i - 1], p) : unit(p, pts[i + 1]);
      const c = i < pts.length - 1 ? unit(p, pts[i + 1]) : a;
      const f = k * w / 2 / (1 + a[0] * c[0] + a[1] * c[1]);
      return [p[0] + (a[0] + c[0]) * f, p[1] + (a[1] + c[1]) * f];
    });
    return P([...side(1), ...side(-1).reverse()]);
  };

  /* Files share one sheet: the mark is a line, a hole in solid, and strong again in solid duo. */
  const sheet = rad([[4.75, 2.75], [14, 2.75], [19.25, 8], [19.25, 21.25], [4.75, 21.25]], 3);
  const file = (name, keys, mark, holes) => add(name, keys,
    { line: sheet, body: sheet },
    { style: 'solid', solid: sheet, cuts: [{ d: holes }] },
    { style: 'solid', solid: sheet, width: 2 },
    { line: mark, tone: 2 },
    { style: 'solid', tones: ['duotone'], solid: holes, tone: 2 });
  const strokes = (...lines) => [join(...lines.map(l => L(...l))), lines.map(l => band(l)).join('')];
  file('file-audio', 'file, audio, sound, music, recording, waveform, document, track',
    ...strokes([[8.5, 13.5], [8.5, 16]], [[12, 11.5], [12, 18]], [[15.5, 13.5], [15.5, 16]]));
  file('file-code', 'file, code, source, programming, script, markup, document, developer',
    ...strokes([[10.25, 12], [8, 14.75], [10.25, 17.5]], [[13.75, 12], [16, 14.75], [13.75, 17.5]]));
  file('file-archive', 'file, archive, zip, compressed, package, bundle, document, zipper',
    L([10, 11], [12, 11]) + L([12, 13.5], [14, 13.5]) + L([10, 16], [12, 16]) + L([12, 18.5], [14, 18.5]),
    box(9.75, 10, 12, 12) + box(12, 12.5, 14.25, 14.5) + box(9.75, 15, 12, 17) + box(12, 17.5, 14.25, 19.5));
  file('file-type', 'file, type, text, font, format, letter, document, typography',
    L([8.5, 12], [15.5, 12]) + L([12, 12], [12, 18]), band([[8.25, 12], [15.75, 12]]) + box(11.05, 12.95, 12.95, 18.25));
  file('file-spreadsheet', 'file, spreadsheet, table, sheet, data, cells, grid, document',
    join(rect(8, 11.5, 16, 18, .75), L([12, 11.5], [12, 18]), L([8, 14.75], [16, 14.75])),
    box(8, 11.5, 11.25, 14) + box(12.75, 11.5, 16, 14) + box(8, 15.5, 11.25, 18) + box(12.75, 15.5, 16, 18));
  const nib = [[8, 18], [9, 14.75], [13.75, 10], [16.25, 12.5], [11.5, 17.25]];
  file('file-pen', 'file, edit, pen, write, modify, draft, document, sign', rad(nib, .75), P(nib));

  { /* A filing folder: tab at the back, front flap below. */
    const body = rad([[2.75, 4.75], [9, 4.75], [11.5, 7.75], [21.25, 7.75], [21.25, 19.25], [2.75, 19.25]], 2);
    const tab = rad([[2.75, 4.75], [9, 4.75], [11.5, 7.75], [21.25, 7.75], [21.25, 8.25], [2.75, 8.25]], 1);
    add('folder', 'folder, directory, files, collection, storage, organize, project, archive',
      { line: body, body }, { line: L([2.75, 11.25], [21.25, 11.25]), tone: 2 },
      { style: 'solid', solid: tab }, { style: 'solid', solid: tab, width: 2 },
      ar(rect(2.75, 11.75, 21.25, 19.25, 1), 2).slice(1));
    const rear = rad([[3, 19], [3, 4.75], [9, 4.75], [11.25, 7.5], [18.5, 7.5], [18.5, 10.5]], 1.5, false);
    const flap = rad([[6.25, 11], [22, 11], [19.25, 19.25], [3, 19.25]], 1.25);
    add('folder-open', 'folder, open, directory, browse, files, contents, project, expand',
      st(rear), back(rear), ar(flap, 2));
  }

  { /* Two chevrons fold towards a centre line. */
    const top = rad([[8, 3.5], [12, 7.5], [16, 3.5]], .75, false), low = rad([[8, 20.5], [12, 16.5], [16, 20.5]], .75, false);
    add('collapse', 'collapse, fold, shrink, close, minimize, panel, section, together',
      st(L([3.5, 12], [20.5, 12]), 2), st(top), st(low), back(join(top, low)));
  }

  { /* Play and stop are split in two halves, so solid duo has a soft and a strong side. */
    const r = s => s ? 0 : 1.5;
    add('play', 'play, start, resume, run, media, video, audio, triangle',
      { line: s => P([[7, 4.5], [19, 12], [7, 19.5]], r(s)), body: s => P([[7, 4.5], [19, 12], [7, 19.5]], r(s)) },
      ar(s => P([[7, 4.5], [19, 12], [7, 12]], r(s))).slice(1),
      ar(s => P([[7, 12], [19, 12], [7, 19.5]], r(s)), 2).slice(1));
    add('stop', 'stop, end, halt, media, recording, playback, square, finish',
      { line: rect(5.5, 5.5, 18.5, 18.5, 2.5), body: rect(5.5, 5.5, 18.5, 18.5, 2.5) },
      ar(s => P([[5.5, 5.5], [18.5, 5.5], [18.5, 12, 0], [5.5, 12, 0]], s ? 0 : 2.5)).slice(1),
      ar(s => P([[5.5, 12, 0], [18.5, 12, 0], [18.5, 18.5], [5.5, 18.5]], s ? 0 : 2.5), 2).slice(1));
    add('pause', 'pause, hold, break, wait, media, playback, video, audio',
      ar(rect(6, 4.5, 9.5, 19.5, 1.25)), ar(rect(14.5, 4.5, 18, 19.5, 1.25), 2));
    add('next', 'next, skip, forward, track, media, playback, following, advance',
      ar(rad([[4.5, 5], [14.5, 12], [4.5, 19]], 1.5)), ar(rect(17, 5, 19.5, 19, 1), 2));
    add('previous', 'previous, back, rewind, track, media, playback, earlier, skip',
      ar(rad([[19.5, 5], [9.5, 12], [19.5, 19]], 1.5)), ar(rect(4.5, 5, 7, 19, 1), 2));
  }

  { /* Two runners chase each other round a track. */
    const top = rad([[4, 11], [4, 7], [19.5, 7]], 3.5, false), low = rad([[20, 13], [20, 17], [4.5, 17]], 3.5, false);
    add('repeat', 'repeat, loop, again, replay, cycle, media, playlist, continuous',
      st(top), st(L([16.5, 3.75], [19.75, 7], [16.5, 10.25])), st(low, 2), st(L([7.5, 13.75], [4.25, 17], [7.5, 20.25]), 2),
      back(rect(4, 7, 20, 17, 3.5)));
  }

  { /* The player tucked away below the screen. */
    const screen = rect(2.75, 3.25, 21.25, 15, 3), tri = rad([[10, 6.25], [15, 9.25], [10, 12.25]], .75);
    add('hide-media', 'hide, media, player, minimize, dismiss, video, dock, collapse',
      { line: screen, body: screen }, { line: tri, tone: 2 },
      { style: 'solid', solid: screen, cuts: [{ d: tri }] }, { style: 'solid', solid: screen, width: 2 },
      { style: 'solid', tones: ['duotone'], solid: tri, tone: 2 },
      st(L([8.5, 18.25], [12, 21.5], [15.5, 18.25]), 2));
  }

  { /* A pin with a cross beside it: no place. */
    const pin = 'M9.5 20C6 16.25 3.25 12.75 3.25 9a6.25 6.25 0 0 1 12.5 0C15.75 12.75 13 16.25 9.5 20Z', eye = C(9.5, 9, 2);
    add('location-off', 'location, off, disabled, place, gps, pin, unavailable, hidden',
      { line: pin, body: pin }, { line: eye, tone: 2 },
      { style: 'solid', solid: pin + C(9.5, 9, 2.75) }, { style: 'solid', tones: ['duotone'], solid: C(9.5, 9, 1.75), tone: 2 },
      st(L([16, 16], [21, 21]) + L([21, 16], [16, 21]), 2));
  }

  { /* A map folded in three. */
    const out = rad([[2.75, 6], [9, 3.5], [15, 6], [21.25, 3.5], [21.25, 18], [15, 20.5], [9, 18], [2.75, 20.5]], .75);
    add('map', 'map, navigation, geography, directions, travel, atlas, folded, area',
      { line: out, body: out }, { line: L([9, 3.5], [9, 18]) + L([15, 6], [15, 20.5]), tone: 2 },
      ar(P([[2.75, 6], [7.5, 4.1], [7.5, 18.6], [2.75, 20.5]]), 2).slice(1),
      ar(P([[10.75, 6.2], [13.25, 7.2], [13.25, 17.8], [10.75, 16.8]])).slice(1),
      ar(P([[16.5, 7.4], [21.25, 5.5], [21.25, 18], [16.5, 19.9]]), 2).slice(1));
  }

  { /* A pin standing on a sheet of ground. */
    const pin = 'M12 16C9.5 13 6.5 11 6.5 8a5.5 5.5 0 0 1 11 0c0 3-3 5-5.5 8Z', eye = C(12, 8, 1.75);
    const ground = rad([[6, 14], [4.75, 14], [2.75, 21], [21.25, 21], [19.25, 14], [18, 14]], 1, false);
    add('map-location', 'map, location, place, pin, address, spot, here, position',
      { line: pin, body: pin, tone: 2 }, { line: eye, tone: 2 },
      { style: 'solid', solid: pin + C(12, 8, 2.25), tone: 2 }, { style: 'solid', solid: pin, width: 1, tone: 2 },
      st(ground), back(ground));
  }

  { /* From a round start, square corners, to a diamond goal. */
    const way = rad([[8, 18.5], [11.5, 18.5], [11.5, 6], [15, 6]], 3, false);
    add('route', 'route, path, journey, directions, trip, start, destination, navigation',
      ar(C(5.25, 18.5, 2.5)), ar(rad([[18.25, 2.75], [21.5, 6], [18.25, 9.25], [15, 6]], .75), 2), st(way, 2));
  }

  { /* A magnetic needle in a case, its north half full. */
    const needle = rad([[12, 5.75], [15.25, 12], [12, 18.25], [8.75, 12]], .75), north = rad([[12, 5.75], [15.25, 12], [8.75, 12]], .75);
    add('compass', 'compass, direction, north, bearing, explore, navigation, needle, heading',
      { line: C(12, 12, 9.25), body: C(12, 12, 9.25) }, { line: needle, tone: 2 }, { fill: north, style: 'line', tone: 2 },
      { style: 'solid', solid: C(12, 12, 10.25), cuts: [{ d: needle }] },
      { style: 'solid', solid: north, tone: 2 });
  }

  { /* Two shoe prints, sole and heel, one step apart. */
    const sole = (x, y) => `M${x} ${y}c2 0 3.25 2 3.25 4.5c0 2-.75 3-.75 4.5h-4.5c0-1.5-1.25-2.5-1.25-4.5c0-2.5 1.25-4.5 3.25-4.5Z`;
    const heel = (x, y) => `M${x - 2} ${y}h4.5v.5a2.25 2.25 0 0 1-4.5 0Z`;
    add('footprints', 'footprints, steps, walk, trail, tracks, feet, hiking, activity',
      ar(sole(7, 2.75)), ar(heel(7, 15.25)), ar(sole(16.5, 6), 2), ar(heel(16.5, 18.5), 2));
  }

  { /* An upright rocket with two fins, a porthole and its flame. */
    const hull = 'M12 2.5C15 4.75 16 8 16 11.5V17H8V11.5C8 8 9 4.75 12 2.5Z';
    add('rocket', 'rocket, launch, space, ship, startup, boost, fly, release',
      { line: hull, body: hull }, { line: C(12, 9.5, 1.75), tone: 2 },
      { style: 'solid', solid: hull + C(12, 9.5, 2) }, { style: 'solid', tones: ['duotone'], solid: C(12, 9.5, 1.5), tone: 2 },
      ar(rad([[5.5, 14], [5.5, 20], [3.75, 20], [3.75, 16]], .75), 2),
      ar(rad([[18.5, 14], [18.5, 20], [20.25, 20], [20.25, 16]], .75), 2),
      st(L([12, 19.5], [12, 21.75]), 2));
  }

  add('circle', 'circle, round, shape, ring, dot, disc, outline, geometry',
    { line: C(12, 12, 9.25), body: C(12, 12, 9.25) },
    { style: 'solid', solid: 'M1.75 12a10.25 10.25 0 0 1 20.5 0Z' },
    { style: 'solid', solid: 'M1.75 12h20.5a10.25 10.25 0 0 1-20.5 0Z', tone: 2 });

  { /* A root line with two children hanging from its trunk. */
    const trunk = rad([[5, 9], [5, 18.5], [9, 18.5]], 1.5, false);
    add('list-tree', 'list, tree, nested, hierarchy, outline, indent, children, structure',
      st(L([3.5, 5], [13, 5]), 2), st(trunk), st(L([5, 12], [9, 12])),
      st(L([12.5, 12], [20.5, 12]), 2), st(L([12.5, 18.5], [20.5, 18.5]), 2), back(rect(11, 9.75, 22, 20.75)));
  }

  { /* A over Z, read downwards. */
    const a = rad([[3.25, 10], [7, 3], [10.75, 10]], .75, false), z = rad([[3.75, 14], [10.25, 14], [3.75, 21], [10.25, 21]], .5, false);
    add('sort-az', 'sort, alphabetical, order, letters, ascending, names, arrange, az',
      st(a), st(L([4.75, 7.25], [9.25, 7.25])), st(z), st(L([17.5, 3.5], [17.5, 20.5]), 2),
      st(L([14, 17], [17.5, 20.5], [21, 17]), 2), back(join(a, z)));
  }

  add('hash', 'hash, number, pound, hashtag, channel, tag, symbol, count',
    st(L([9.75, 3.5], [7.75, 20.5])), st(L([16.25, 3.5], [14.25, 20.5])),
    st(L([4.5, 8.75], [20.5, 8.75]), 2), st(L([3.5, 15.25], [19.5, 15.25]), 2),
    back(P([[9.13, 8.75], [15.63, 8.75], [14.87, 15.25], [8.37, 15.25]])));

  { /* Angle marks around a leaning slash. */
    const l = rad([[7.5, 7], [2.5, 12], [7.5, 17]], 1, false), r = rad([[16.5, 7], [21.5, 12], [16.5, 17]], 1, false);
    add('code', 'code, programming, developer, markup, source, tag, html, script',
      st(l), st(r), st(L([13.75, 4.5], [10.25, 19.5]), 2), back(join(l, r)));
  }

  { /* A window with a title bar and a pair of angle marks. */
    const out = rect(2.75, 4, 21.25, 20, 3);
    const marks = [[[9.5, 11.75], [7, 14.25], [9.5, 16.75]], [[14.5, 11.75], [17, 14.25], [14.5, 16.75]]];
    const holes = marks.map(m => band(m)).join('');
    const pane = s => P([[2.75, 9.5, 0], [21.25, 9.5, 0], [21.25, 20], [2.75, 20]], s ? 0 : 3);
    const bar = s => P([[2.75, 4], [21.25, 4], [21.25, 8, 0], [2.75, 8, 0]], s ? 0 : 3);
    add('code-window', 'code, window, editor, browser, developer, source, app, snippet',
      { line: out, body: out }, { line: L([2.75, 8.75], [21.25, 8.75]) }, { line: join(...marks.map(m => L(...m))), tone: 2 },
      { style: 'solid', solid: pane, cuts: [{ d: holes }] }, { style: 'solid', solid: pane, width: 1.5 },
      ar(bar, 2).slice(1), { style: 'solid', tones: ['duotone'], solid: holes, tone: 2 });
  }

  { /* A screen with a prompt and a waiting cursor. */
    const out = rect(2.75, 4.75, 21.25, 19.25, 3);
    const prompt = [[6.75, 8.5], [10.25, 12], [6.75, 15.5]], cursor = [[12.5, 15.5], [17.25, 15.5]];
    const holes = band(prompt) + band(cursor);
    add('terminal', 'terminal, console, command, shell, prompt, cli, developer, run',
      { line: out, body: out }, { line: L(...prompt) + L(...cursor), tone: 2 },
      { style: 'solid', solid: out, cuts: [{ d: holes }] }, { style: 'solid', solid: out, width: 2 },
      { style: 'solid', tones: ['duotone'], solid: holes, tone: 2 });
  }

  { /* Paired signs: one soft side, one strong. */
    const left = s => s ? 'M9.5 3.5H6V9.5L3.25 12L6 14.5V20.5H9.5' : 'M9.5 3.5C7 3.5 6 4.5 6 7V9C6 11 5 12 3.25 12C5 12 6 13 6 15V17C6 19.5 7 20.5 9.5 20.5';
    const right = s => s ? 'M14.5 3.5H18V9.5L20.75 12L18 14.5V20.5H14.5' : 'M14.5 3.5C17 3.5 18 4.5 18 7V9C18 11 19 12 20.75 12C19 12 18 13 18 15V17C18 19.5 17 20.5 14.5 20.5';
    add('braces', 'braces, curly, brackets, code, json, object, block, syntax',
      st(left), st(right, 2), back(rect(6, 3.5, 18, 20.5, 3)));
    const a = rad([[9, 3.5], [4.5, 3.5], [4.5, 20.5], [9, 20.5]], 2, false), b = rad([[15, 3.5], [19.5, 3.5], [19.5, 20.5], [15, 20.5]], 2, false);
    add('brackets', 'brackets, square, array, code, list, index, syntax, enclose',
      st(a), st(b, 2), back(rect(4.5, 3.5, 19.5, 20.5, 2)));
  }

  { /* A two-grip controller: cross on the left, two buttons on the right. */
    const pad = 'M7 6H17C20 6 22 12 22 15.5C22 19.5 18.75 20.25 17.25 18L15.5 15.5H8.5L6.75 18C5.25 20.25 2 19.5 2 15.5C2 12 4 6 7 6Z';
    const keys = L([6.25, 10.75], [10.25, 10.75]) + L([8.25, 8.75], [8.25, 12.75]) + C(14.75, 12, .5) + C(17.5, 9.5, .5);
    const holes = P([[6, 9.9], [7.4, 9.9], [7.4, 8.5], [9.1, 8.5], [9.1, 9.9], [10.5, 9.9], [10.5, 11.6], [9.1, 11.6], [9.1, 13], [7.4, 13], [7.4, 11.6], [6, 11.6]]) + C(14.75, 12, 1.2) + C(17.5, 9.5, 1.2);
    add('gamepad', 'gamepad, controller, game, play, console, joystick, gaming, buttons',
      { line: pad, body: pad }, { line: keys, tone: 2 },
      { style: 'solid', solid: pad, cuts: [{ d: holes }] }, { style: 'solid', solid: pad, width: 1.5 },
      { style: 'solid', tones: ['duotone'], solid: holes, tone: 2 });
  }

  { /* A headband with two ear cups. */
    const band2 = 'M4.25 15V11.5a7.75 7.75 0 0 1 15.5 0V15';
    add('headphones', 'headphones, headset, audio, music, listen, earphones, sound, device',
      st(band2), back(band2), ar(rect(3, 14, 8, 20.5, 2), 2), ar(rect(16, 14, 21, 20.5, 2), 2));
  }

  { /* A loudspeaker cabinet: small cone above a large one. */
    const cab = rect(5, 2.75, 19, 21.25, 3), cones = C(12, 7.25, 1.25) + C(12, 14.75, 3.5), cuts = C(12, 7.25, 1.75) + C(12, 14.75, 4);
    add('speaker', 'speaker, loudspeaker, audio, sound, music, output, cabinet, stereo',
      { line: cab, body: cab }, { line: cones, tone: 2 },
      { style: 'solid', solid: cab, cuts: [{ d: cuts }] }, { style: 'solid', solid: cab, width: 2 },
      { style: 'solid', solid: C(12, 14.75, 2), tone: 2 }, { style: 'solid', tones: ['duotone'], solid: C(12, 7.25, 1.25), tone: 2 });
  }

  { /* A square chip with two pins on every side. */
    const die = rect(6, 6, 18, 18, 2.5), core = rect(9.75, 9.75, 14.25, 14.25, .75);
    const pins = [[[9.5, 2.5], [9.5, 6]], [[14.5, 2.5], [14.5, 6]], [[9.5, 18], [9.5, 21.5]], [[14.5, 18], [14.5, 21.5]],
      [[2.5, 9.5], [6, 9.5]], [[2.5, 14.5], [6, 14.5]], [[18, 9.5], [21.5, 9.5]], [[18, 14.5], [21.5, 14.5]]];
    const legs = join(...pins.map(p => L(...p)));
    add('cpu', 'cpu, processor, chip, computer, hardware, core, silicon, performance',
      { line: die, body: die }, { line: core, tone: 2 }, { line: legs },
      { style: 'solid', solid: die, cuts: [{ d: core }] }, { style: 'solid', solid: die, width: 2 },
      { style: 'solid', solid: legs, width: 2.25 }, { style: 'solid', tones: ['duotone'], solid: core, tone: 2 },
      { style: 'solid', solid: box(11, 11, 13, 13), tone: 2 });
  }

  { /* An opened drive seen from above: platter, spindle and reading arm. */
    const cas = rect(4.5, 2.75, 19.5, 21.25, 3), disk = C(12, 9.75, 4.75), arm = [[16.25, 18], [12.75, 11.75]];
    add('hard-drive', 'hard, drive, disk, storage, hdd, data, memory, hardware',
      { line: cas, body: cas }, { line: disk, tone: 2 }, { line: L(...arm) + C(12, 9.75, .5) + C(16.25, 18, .75) },
      { style: 'solid', solid: cas, cuts: [{ d: C(12, 9.75, 5.5) }] }, { style: 'solid', solid: cas, width: 2 },
      { style: 'solid', solid: C(12, 9.75, 4) + C(12, 9.75, 1.25), tone: 2 });
  }

  { /* A cell lying down, with its terminal; two blocks of charge, or a bolt. */
    const cell = rect(2.75, 6, 18.5, 18, 3), nub = L([21.5, 10], [21.5, 14]);
    const levels = box(6, 9.25, 9, 14.75) + box(11, 9.25, 14, 14.75);
    const flash = rad([[12.25, 8.25], [7, 12.75], [10.25, 12.75], [9, 15.75], [14.25, 11.25], [11, 11.25]], .4);
    const cells = (name, keys, mark, holes) => add(name, keys,
      { line: cell, body: cell }, st(nub), { line: mark, tone: 2 },
      { style: 'solid', solid: cell, cuts: [{ d: holes }] }, { style: 'solid', solid: cell, width: 2 },
      { style: 'solid', tones: ['duotone'], solid: holes, tone: 2 });
    cells('battery', 'battery, power, charge, energy, level, cell, device, status', levels, levels);
    cells('battery-charging', 'battery, charging, power, energy, plugged, bolt, cell, status', flash, flash);
  }

  { /* A stepped lightning stroke, soft above and strong below. */
    const all = rad([[8, 2.75], [17, 2.75], [13.75, 9.5], [18.5, 9.5], [8, 21.25], [10.5, 13.75], [5.5, 13.75]], .75);
    add('bolt', 'bolt, lightning, fast, charging, electricity, power, flash, energy',
      { line: all, body: all },
      ar(rad([[8, 2.75], [17, 2.75], [13.75, 9.5], [18.5, 9.5], [16.71, 11.5], [5.96, 11.5]], .4)).slice(1),
      ar(rad([[5.96, 11.5], [16.71, 11.5], [8, 21.25], [10.5, 13.75], [5.5, 13.75]], .4), 2).slice(1));
  }
}
