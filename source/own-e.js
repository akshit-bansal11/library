/* General purpose drawings built from the object or action named by each icon. */
{
  const gripRow = (y, bold) => [7, 12, 17].map(x => C(x, y, bold ? .78 : 1.05)).join('');
  const gripSolid = (y, bold) => [7, 12, 17].map(x => C(x, y, bold ? 1.55 : 1.45)).join('');
  icon({ name: 'grip', src: 'own', keys: 'grip, drag, handle, dots, control, reorder, touch, interface', parts: [
    { line: (s, b) => gripRow(8, b), body: (s, b) => gripRow(8, b), solid: (s, b) => gripSolid(8, b) },
    { tone: 2, line: (s, b) => gripRow(16, b), solid: (s, b) => gripSolid(16, b) }
  ] });
}
/* Animals and communication, drawn from their recognizable parts. */
{
  const head = (s,b) => `M7.2 ${b?10:10.4}L5.3 ${b?3.1:3.5}Q5.1 2.7 5.9 3L10.6 6.4Q12 6 13.4 6.4L18.1 3Q18.9 2.7 18.7 3.5L16.8 ${b?10:10.4}Q20.4 12.3 19.2 16.5Q17.9 21 12 21Q6.1 21 4.8 16.5Q3.6 12.3 7.2 ${b?10:10.4}Z`;
  const headSolid = (s,b) => `M7.4 ${b?10.2:10.5}L5.1 2.6L11 6.5Q12 6.2 13 6.5L18.9 2.6L16.6 ${b?10.2:10.5}Q20.8 12.4 19.4 16.8Q18 21.4 12 21.4Q6 21.4 4.6 16.8Q3.2 12.4 7.4 ${b?10.2:10.5}Z`;
  const ears = (s,b) => `M${b?7.4:7.7} 6.8L${b?6.1:6.4} 4.1M${b?16.6:16.3} 6.8L${b?17.9:17.6} 4.1`;
  const earBars = (s,b) => `M6.4 3.3L8.8 7.2L6.4 7.2Z M17.6 3.3L15.2 7.2L17.6 7.2Z`;
  const eyes = (s,b) => C(9,13.2,b?.72:.8)+C(15,13.2,b?.72:.8);
  const nose = (s,b) => P([[12,15.2],[13.3,16.4],[12,17.1],[10.7,16.4]],s?0:.35);
  icon({name:'rabbit',src:'own',keys:'rabbit, animal, bunny, ears, nature, face, wildlife, hare',parts:[
    {line:head,body:head,solid:headSolid,cuts:[{d:eyes}]},
    {tone:2,line:ears,solid:earBars},
    {line:eyes,tones:['normal','duotone']},
    {line:nose,solid:nose}
  ]});
}
{
  const shell=(s,b)=>box(b?3.4:3.8,b?6.2:6.5,b?20.6:20.2,b?18.8:18.5,s?0:2.5);
  const shellSolid=(s,b)=>box(3,5.8,21,19.2,s?0:2.5);
  const cavity=(s,b)=>box(b?5.5:5.8,8.7,b?18.5:18.2,16.3,s?0:1.5);
  const flap=(s,b)=>`M${b?4.4:4.8} ${b?7.1:7.4}L12 13.2L${b?19.6:19.2} ${b?7.1:7.4}`;
  const flapSolid=(s,b)=>`M4 6.3L12 13L20 6.3V8.9L12 15.6L4 8.9Z`;
  icon({name:'mail',src:'own',keys:'mail, email, envelope, inbox, letter, message, contact, send',parts:[
    {line:shell,body:shell,solid:shellSolid,cuts:[{d:cavity}]},
    {tone:2,line:flap,solid:flapSolid}
  ]});
}
{
  const bubble=(s,b)=>`M${b?3.5:3.9} ${b?4:4.4}Q3.5 3.5 4.5 3.5H19.5Q20.5 3.5 20.5 4.5V16Q20.5 17 19.5 17H10L5.2 20.5V17H4.5Q3.5 17 3.5 16Z`;
  const bubbleSolid=(s,b)=>`M3 4Q3 3 4 3H20Q21 3 21 4V17Q21 18 20 18H10L4.5 21V18Q3 18 3 17Z`;
  const slots=(s,b)=>`M7 8H17M7 11.8H14`;
  const slotBars=(s,b)=>box(6.5,7.3,17.5,8.7,0)+box(6.5,11.2,14.5,12.6,0);
  icon({name:'message',src:'own',keys:'message, chat, note, speech, reply, text, conversation, inbox',parts:[
    {line:bubble,body:bubble,solid:bubbleSolid,cuts:[{d:slots}]},
    {tone:2,line:slots,solid:slotBars}
  ]});
}
{
  const frame=(s,b)=>box(b?3.5:3.9,b?3.5:3.9,b?20.5:20.1,b?20.5:20.1,s?0:3);
  const frameSolid=(s,b)=>box(3,3,21,21,s?0:3);
  const inner=(s,b)=>box(b?5.8:6.1,b?5.8:6.1,b?18.2:17.9,b?18.2:17.9,s?0:1.5);
  const marks=(s,b)=>`M8 9H16M8 12H16M8 15H13`;
  const markBars=(s,b)=>box(7.5,8.2,16.5,9.5,0)+box(7.5,11.2,16.5,12.5,0)+box(7.5,14.2,13.5,15.5,0);
  icon({name:'message-square',src:'own',keys:'message, square, chat, note, text, conversation, panel, reply',parts:[
    {line:frame,body:frame,solid:frameSolid,cuts:[{d:inner}]},
    {tone:2,line:marks,solid:markBars}
  ]});
}
{
  const plane=(s,b)=>`M${b?3.2:3.6} 11.3L20.5 3.5L16 20.5L11.2 14.2L3.2 11.3Z`;
  const planeSolid=(s,b)=>`M2.8 11L21.2 2.8L16.5 21.2L10.8 14.4L2.8 11Z`;
  const crease=(s,b)=>`M11.2 14.2L14.4 10.1`;
  const creaseSolid=(s,b)=>P([[10.4,14.7],[13.7,10.5],[15,11.1],[11.8,15.6]],s?0:.25);
  icon({name:'send',src:'own',keys:'send, launch, deliver, paper, plane, transmit, share, message',parts:[
    {line:plane,body:plane,solid:planeSolid},
    {tone:2,line:crease,solid:creaseSolid}
  ]});
}
{
  const card=(s,b)=>box(b?3.5:3.9,b?4.2:4.5,b?20.5:20.1,b?19.8:19.5,s?0:2.5);
  const cardSolid=(s,b)=>box(3,4,21,20,s?0:2.5);
  const panel=(s,b)=>box(b?5.7:6,6.7,b?11.1:10.8,17.4,s?0:1.5);
  const portrait=(s,b)=>C(8.4,10.2,b?1.4:1.55)+`M6.3 15.8Q8.4 13.1 10.5 15.8V16.6H6.3Z`;
  const portraitCut=(s,b)=>C(8.4,10.2,b?1.4:1.55)+`M6.3 15.8Q8.4 13.1 10.5 15.8V16.6H6.3Z`;
  const details=(s,b)=>`M13.5 9H17.5M13.5 12H17.5M13.5 15H16`;
  const detailBars=(s,b)=>box(13,8.3,18,9.6,0)+box(13,11.3,18,12.6,0)+box(13,14.3,16.5,15.6,0);
  icon({name:'contact',src:'own',keys:'contact, card, person, address, profile, details, directory, identity',parts:[
    {line:card,body:card,solid:cardSolid,cuts:[{d:panel}]},
    {tone:2,line:portrait,solid:portraitCut},
    {line:details,solid:detailBars}
  ]});
}
{
  const face=(s,b)=>C(12,12,b?8.7:8.4);
  const faceSolid=(s,b)=>C(12,12,b?9:8.7);
  const mouth=(s,b)=>`M7.8 14.2Q12 ${b?19:18.5} 16.2 14.2`;
  const mouthSolid=(s,b)=>`M7.2 13.8Q12 19.8 16.8 13.8L17.7 15Q12 21 6.3 15Z`;
  const eyes=(s,b)=>C(8.7,9.5,b?.72:.85)+C(15.3,9.5,b?.72:.85);
  icon({name:'smile',src:'own',keys:'smile, happy, face, mood, joy, expression, friendly, reaction',parts:[
    {line:face,body:face,solid:faceSolid,cuts:[{d:eyes}]},
    {line:eyes,tones:['normal','duotone']},
    {tone:2,line:mouth,solid:mouthSolid}
  ]});
}
{
  const body=(s,b)=>box(b?3.4:3.8,b?7.2:7.5,b?20.6:20.2,b?18.8:18.5,s?0:2.5);
  const bodySolid=(s,b)=>box(3,6.8,21,19.2,s?0:2.5);
  const window=(s,b)=>box(b?6.2:6.5,b?9.8:10.1,b?17.8:17.5,b?16.6:16.3,s?0:1.5);
  const lens=(s,b)=>C(12,13.2,b?2.5:2.3);
  const lensSolid=(s,b)=>C(12,13.2,b?2.75:2.55);
  const top=(s,b)=>box(7,4.2,12.5,7.5,s?0:1);
  const topSolid=(s,b)=>box(6.7,3.8,12.8,7.8,s?0:1);
  icon({name:'camera',src:'own',keys:'camera, photo, lens, picture, image, capture, video, record',parts:[
    {line:body,body,solid:bodySolid,cuts:[{d:window}]},
    {tone:2,line:lens,solid:lensSolid,cuts:[{d:(s,b)=>C(12,13.2,b?.95:1.05)}]},
    {line:top,solid:topSolid}
  ]});
}
{
  const frame = (s, b) => box(3.25, b ? 7.5 : 7, 20.75, b ? 16.5 : 17, s ? 0 : 3);
  const frameSolid = (s, b) => box(2.75, b ? 7.1 : 6.6, 21.25, b ? 16.9 : 17.4, s ? 0 : 3);
  const hole = (s, b) => box(5.1, b ? 9.8 : 9.35, 18.9, b ? 14.2 : 14.65, s ? 0 : 1.5);
  const minusLine = (s, b) => `M${b ? 8.2 : 7.5} 12H${b ? 15.8 : 16.5}`;
  const minusSolid = (s, b) => box(b ? 8.2 : 7.5, 10.85, b ? 15.8 : 16.5, 13.15, 0);
  icon({ name: 'minus', src: 'own', keys: 'minus, subtract, remove, reduce, decrement, control, bar, interface', parts: [
    { line: frame, body: frame, solid: frameSolid, cuts: [{ d: hole }] },
    { tone: 2, line: minusLine, solid: minusSolid }
  ] });
}
{
  const key = (x, y, s, b) => box(x, y, x + (b ? 3.5 : 3.5), y + (b ? 3.5 : 3.5), s ? 0 : .75);
  const keys = (s, b) => [key(4.25, 9.75, s, b), key(10.25, 5.25, s, b), key(16.25, 9.75, s, b)].join('');
  const keySolids = (s, b) => [key(4.25, 9.75, s, b), key(10.25, 5.25, s, b), key(16.25, 9.75, s, b)].join('');
  const centers = (x, y, r) => C(x, y, r);
  icon({ name: 'macro', src: 'own', keys: 'macro, keyboard, shortcut, keys, sequence, record, automation, command', parts: [
    { line: keys, body: keys, solid: keySolids, cuts: [{ d: (s, b) => centers(6, 11.5, b ? .75 : .85) }, { d: (s, b) => centers(12, 7, b ? .75 : .85) }, { d: (s, b) => centers(18, 11.5, b ? .75 : .85) }] },
    { tone: 2, line: (s, b) => C(12, 18.25, b ? 1.9 : 1.6), solid: (s, b) => C(12, 18.25, b ? 2.05 : 1.8) }
  ] });
}
{
  const screen = (s, b) => box(b ? 3.25 : 3.6, b ? 2.75 : 3.1, b ? 20.75 : 20.4, b ? 21.25 : 20.9, s ? 0 : 3);
  const screenSolid = (s, b) => box(2.75, 2.5, 21.25, 21.5, s ? 0 : 3);
  const finger = (s, b) => {
    const x = b ? 7.7 : 8, y = b ? 8.5 : 8.8;
    return `M${x} 18.8V${y}a1.5 1.5 0 0 1 3 0v4.2h1a1.25 1.25 0 0 1 2.5 0v1h1a1.25 1.25 0 0 1 2.5 0v2.8c0 1.8-1.5 3.2-3.5 3.2h-2c-1.5 0-2.8-.6-3.8-1.6l-1.8-1.8a1.4 1.4 0 0 1 1.9-2.05l1.2 1Z`;
  };
  const fingerSolid = (s, b) => finger(s, b);
  icon({ name: 'tap', src: 'own', keys: 'tap, touch, finger, screen, press, pointer, mobile, gesture', parts: [
    { line: screen, body: screen, solid: screenSolid, cuts: [{ d: (s, b) => box(b ? 4.9 : 5.2, 4.8, b ? 19.1 : 18.8, b ? 19.2 : 18.9, s ? 0 : 1.5) }] },
    { tone: 2, line: finger, solid: fingerSolid }
  ] });
}
{
  const pinPath = (s, b) => {
    const x = b ? 12 : 12, top = b ? 2.8 : 3.1, side = b ? 8.2 : 8.45, low = b ? 20.9 : 20.55;
    return `M${x} ${low}C${x - side * .38} ${low - 4.7} ${x - side} ${top + 6.6} ${x - side} ${top + 5.25}a${side} ${side} 0 1 1 ${side * 2} 0c0 1.35 ${-side * .62} 6.6 ${-side} ${low}Z`;
  };
  const pinSolid = (s, b) => pinPath(s, b);
  const inner = (s, b) => C(12, 9.2, b ? 2.45 : 2.65);
  icon({ name: 'pin', src: 'own', keys: 'pin, location, place, map, marker, destination, navigation, address', parts: [
    { line: pinPath, body: pinPath, solid: pinSolid, cuts: [{ d: (s, b) => C(12, 9.2, b ? 2.35 : 2.55) }] },
    { tone: 2, line: inner, solid: (s, b) => C(12, 9.2, b ? .95 : 1.1) }
  ] });
}
{
  const arcLine = (s, b) => {
    const r = b ? 9.2 : 8.9;
    return `M${12-r*.707} ${12+r*.707}A${r} ${r} 0 0 0 ${12+r*.707} ${12+r*.707}`;
  };
  const arcSolid = (s, b) => {
    const r = b ? 9.2 : 8.9, inner = b ? 6.3 : 6.2;
    return `M${12-r*.707} ${12+r*.707}A${r} ${r} 0 0 0 ${12+r*.707} ${12+r*.707}L${12+inner*.707} ${12+inner*.707}A${inner} ${inner} 0 0 1 ${12-inner*.707} ${12+inner*.707}Z`;
  };
  const needle = (s, b) => `M12 17.7L${b ? 15.9 : 16.2} ${b ? 10.4 : 10.1}`;
  const needleSolid = (s, b) => b ? 'M10.9 18.1L15.1 9.15L17.1 10.55L13.1 18.8Z' : 'M11.2 18.4L15.55 9.5L16.85 10.25L12.8 18.7Z';
  icon({ name: 'usage', src: 'own', keys: 'usage, quota, meter, capacity, limit, gauge, amount, allowance', parts: [
    { line: arcLine, body: arcSolid, solid: arcSolid },
    { tone: 2, line: needle, solid: needleSolid },
    { tone: 2, line: (s, b) => C(12, 18, b ? 1.5 : 1.25), solid: (s, b) => C(12, 18, b ? 1.8 : 1.5) }
  ] });
}
{
  const frame = (s, b) => box(b ? 3.25 : 3.6, b ? 5.1 : 5.4, b ? 20.75 : 20.4, b ? 18.9 : 18.6, s ? 0 : 2.5);
  const frameSolid = (s, b) => box(2.8, 4.8, 21.2, 19.2, s ? 0 : 2.5);
  const innerFrame = (s, b) => box(b ? 5.7 : 6, 7.7, b ? 18.3 : 18, 16.3, s ? 0 : 1.5);
  const wave = (s, b) => `M${b ? 7.1 : 7.35} 12H9.1L10.65 9.1L13.25 15.05L14.9 11.1H${b ? 16.8 : 16.5}`;
  const waveSolid = (s, b) => b ? 'M5.9 11H8.45L10.25 8L13.15 14L14.25 9.85L15.55 10.1L17.8 10.9H18.1V13H17.55L14.35 11.85L13.05 16L10.85 11.2L9.75 13H5.9Z' : 'M6.2 11H8.8L10.55 8.2L13.1 14.5L14.45 10.2L15.55 10.45L17.8 11.25H17.8V12.75H17.55L14.8 11.8L13 15.8L10.7 10.9L9.55 12.75H6.2Z';
  icon({ name: 'activity', src: 'own', keys: 'activity, live, system, monitor, pulse, signal, status, timeline', parts: [
    { line: frame, body: frame, solid: frameSolid, cuts: [{ d: innerFrame }] },
    { tone: 2, line: wave, solid: waveSolid }
  ] });
}
{
  const star = (s, b) => {
    const cx = 10, cy = 11, outer = b ? 7.2 : 7.6, inner = b ? 2.4 : 2.5;
    const pts = [];
    for (let i = 0; i < 8; i++) { const a = (-90 + i * 45) * Math.PI / 180, r = i % 2 ? inner : outer; pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); }
    return P(pts, s ? 0 : .75);
  };
  const little = (s, b) => {
    const cx = 18, cy = 17, outer = b ? 3.6 : 3.8, inner = b ? 1.25 : 1.35, pts = [];
    for (let i = 0; i < 8; i++) { const a = (-90 + i * 45) * Math.PI / 180, r = i % 2 ? inner : outer; pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); }
    return P(pts, s ? 0 : .45);
  };
  icon({ name: 'sparkles', src: 'own', keys: 'sparkles, sparkle, bright, shine, star, glint, magic, highlight', parts: [
    { line: star, body: star, solid: star },
    { tone: 2, line: little, solid: little }
  ] });
}
{
  const cropCorners = (s, b) => {
    const a = b ? 4.4 : 4.8, z = b ? 19.6 : 19.2, d = b ? 9.1 : 8.7, e = b ? 14.9 : 15.3;
    const r = s ? 0 : 1.5;
    return box(a, a, d, d, r) + box(e, a, z, d, r) + box(a, e, d, z, r) + box(e, e, z, z, r);
  };
  const cropSolid = (s, b) => {
    const a = b ? 3.75 : 4.05, z = b ? 20.25 : 19.95, d = b ? 9.25 : 9.55, e = b ? 14.75 : 14.45;
    return box(a, a, d, d, s ? 0 : 1.5) + box(e, a, z, d, s ? 0 : 1.5) + box(a, e, d, z, s ? 0 : 1.5) + box(e, e, z, z, s ? 0 : 1.5);
  };
  const cropCut = (s, b) => box(b ? 5.6 : 5.8, b ? 5.6 : 5.8, b ? 8.3 : 8.1, b ? 8.3 : 8.1, s ? 0 : .75)
    + box(b ? 15.7 : 15.9, b ? 5.6 : 5.8, b ? 18.4 : 18.2, b ? 8.3 : 8.1, s ? 0 : .75)
    + box(b ? 5.6 : 5.8, b ? 15.7 : 15.9, b ? 8.3 : 8.1, b ? 18.4 : 18.2, s ? 0 : .75)
    + box(b ? 15.7 : 15.9, b ? 15.7 : 15.9, b ? 18.4 : 18.2, b ? 18.4 : 18.2, s ? 0 : .75);
  icon({ name: 'crop', src: 'own', keys: 'crop, trim, frame, corner, image, boundary, edit, select', parts: [
    { line: cropCorners, body: cropCorners, solid: cropSolid, cuts: [{ d: cropCut }] },
    { tone: 2, line: (s,b) => P([[10.4,12],[12,10.4],[13.6,12],[12,13.6]], s ? 0 : .5), solid: (s,b) => P([[10.1,12],[12,10.1],[13.9,12],[12,13.9]], s ? 0 : .5) }
  ] });
}
{
  const ring = (x,y,r,q) => C(x,y,r) + `M${x-q} ${y}a${q} ${q} 0 1 1 ${2*q} 0a${q} ${q} 0 1 1 ${-2*q} 0Z`;
  const loop = (s,b) => ring(6.7,17,b?3.6:3.85,b?1.05:1.2) + ring(17.3,17,b?3.6:3.85,b?1.05:1.2);
  const loopSolid = (s,b) => ring(6.7,17,b?3.9:4,b?1.15:1.3) + ring(17.3,17,b?3.9:4,b?1.15:1.3);
  const blade = (s,b) => b ? 'M8.2 14.9L17.9 4.8Q18.8 3.9 19.65 4.75Q20.45 5.55 19.65 6.4L10.7 16.1Z' : 'M8.9 14.5L17.7 5.1Q18.8 4 19.7 4.9Q20.5 5.7 19.6 6.5L10.4 15.8Z';
  const blade2 = (s,b) => b ? 'M15.8 14.9L6.1 4.8Q5.2 3.9 4.35 4.75Q3.55 5.55 4.35 6.4L13.3 16.1Z' : 'M15.1 14.5L6.3 5.1Q5.2 4 4.3 4.9Q3.5 5.7 4.4 6.5L13.6 15.8Z';
  icon({ name: 'scissors', src: 'own', keys: 'scissors, cut, snip, trim, blade, craft, tool, edit', parts: [
    { line: loop, body: loop, solid: loopSolid, cuts: [{ d: (s,b) => ring(6.7,17,b?1.05:1.2,b?.01:.01) + ring(17.3,17,b?1.05:1.2,b?.01:.01) }] },
    { tone: 2, line: blade, solid: blade },
    { line: blade2, solid: blade2 }
  ] });
}
{
  const mergeLine = (s,b) => `M${b?6.3:6.6} 8.4H9.3Q12 8.4 12 11.1V12.9Q12 15.6 14.7 15.6H${b?17.7:17.4}M${b?6.3:6.6} 15.6H9.3Q12 15.6 12 12.9V11.1Q12 8.4 14.7 8.4H${b?17.7:17.4}`;
  const lobes = (s,b) => {
    const r=b?3.85:3.55, y1=b?8.4:8.6, y2=b?15.6:15.4;
    return C(6.2,y1,r)+C(17.8,y2,r)+box(8.1,10.2,15.9,13.8,s?0:1.2);
  };
  const lobesCut = (s,b) => C(6.2,b?8.4:8.6,b?1.2:1.35)+C(17.8,b?15.6:15.4,b?1.2:1.35);
  icon({ name: 'combine', src: 'own', keys: 'combine, merge, unite, join, shapes, overlap, union, edit', parts: [
    { line: mergeLine, body: mergeLine, solid: lobes, cuts: [{ d: lobesCut }] },
    { tone: 2, line: (s,b) => box(10.2,10.6,13.8,13.4,s?0:.75), solid: (s,b) => box(10,10.4,14,13.6,s?0:.75) }
  ] });
}
{
  const frame = (s,b) => box(b?4.3:4.7,b?4.3:4.7,b?19.7:19.3,b?19.7:19.3,s?0:3);
  const frameSolid = (s,b) => box(4,4,20,20,s?0:3);
  const aperture = (s,b) => box(b?6.6:6.9,b?6.6:6.9,b?17.4:17.1,b?17.4:17.1,s?0:1.5);
  const arrows = (s,b) => `M9.2 5.5H5.5V9.2M14.8 5.5H18.5V9.2M5.5 14.8V18.5H9.2M18.5 14.8V18.5H14.8`;
  const arrowsSolid = (s,b) => box(5,5,9.7,7.4,0)+box(14.3,5,19,7.4,0)+box(5,16.6,9.7,19,0)+box(14.3,16.6,19,19,0);
  icon({ name: 'resize', src: 'own', keys: 'resize, scale, expand, shrink, dimensions, corner, image, transform', parts: [
    { line: frame, body: frame, solid: frameSolid, cuts: [{ d: aperture }] },
    { tone: 2, line: arrows, solid: arrowsSolid }
  ] });
}
{
  const bowl = (s,b) => `M4.4 11.3A7.6 7.6 0 0 1 19.6 11.3V15.5Q19.6 18.2 16.9 18.2H7.1Q4.4 18.2 4.4 15.5Z`;
  const bowlSolid = (s,b) => `M4 11.3A8 8 0 0 1 20 11.3V15.5Q20 18.5 17 18.5H7Q4 18.5 4 15.5Z`;
  const wells = (s,b) => C(7.3,12.2,b?1:1.15)+C(12,8.7,b?1:1.15)+C(16.7,12.2,b?1:1.15);
  const wellsSolid = (s,b) => C(7.3,12.2,b?1.05:1.2)+C(12,8.7,b?1.05:1.2)+C(16.7,12.2,b?1.05:1.2);
  icon({ name: 'palette', src: 'own', keys: 'palette, color, paint, art, swatches, brush, creative, drawing', parts: [
    { line: bowl, body: bowl, solid: bowlSolid, cuts: [{ d: wells }] },
    { tone: 2, line: (s,b) => C(8,16.2,b?1.05:1.2), solid: (s,b) => C(8,16.2,b?1.1:1.25) }
  ] });
}
{
  const disc = (s,b) => C(12,12,b?8.5:8.8);
  const discSolid = (s,b) => C(12,12,b?8.8:9.1);
  const cut = (s,b) => C(12,12,b?6.1:6.25);
  const cutSolid = (s,b) => C(12,12,b?5.8:6);
  const fillHalf = (s,b) => `M12 ${b?3.5:3.2}A${b?8.5:8.8} ${b?8.5:8.8} 0 0 1 12 ${b?20.5:20.8}V12Z`;
  const halfSolid = (s,b) => `M12 3A9 9 0 0 1 12 21V12Z`;
  icon({ name: 'opacity', src: 'own', keys: 'opacity, transparency, alpha, fade, see-through, visibility, layer, strength', parts: [
    { line: disc, body: disc, solid: discSolid, cuts: [{ d: cut }] },
    { tone: 2, line: fillHalf, solid: halfSolid }
  ] });
}
{
  const square = (s,b) => box(b?3:3.4,b?3:3.4,b?11.2:10.8,b?11.2:10.8,s?0:1.5);
  const triangle = (s,b) => P([[16.5,3.6],[21,11.2],[12,11.2]],s?0:.75);
  const circle = (s,b) => C(7.2,17,b?3.7:3.4);
  const squareSolid = (s,b) => box(2.7,2.7,11.5,11.5,s?0:1.5);
  const triangleSolid = (s,b) => P([[16.5,3],[21.7,11.7],[11.3,11.7]],s?0:.75);
  const circleSolid = (s,b) => C(7.2,17,b?3.9:3.7);
  icon({ name: 'shapes', src: 'own', keys: 'shapes, square, circle, triangle, geometry, objects, drawing, design', parts: [
    { line: square, body: square, solid: squareSolid },
    { tone: 2, line: triangle, solid: triangleSolid },
    { line: circle, body: circle, solid: circleSolid }
  ] });
}
{
  const board = (s,b) => box(b?12.4:12.8,3.3,21.1,15.8,s?0:2);
  const boardSolid = (s,b) => box(12.2,3,21.4,16,s?0:2);
  const boardHole = (s,b) => box(b?14.4:14.7,5.3,19.1,13.7,s?0:1);
  const stand = (s,b) => `M15.1 16.1L13.2 20.2H20.3L18.4 16.1M16.7 20.2V21.3M13.1 21.3H20.4`;
  const standSolid = (s,b) => box(13.2,19.4,20.2,20.5,0)+box(15.8,20.2,17.6,21.4,0)+box(12.4,21,21,22,0);
  const person = (s,b) => `M7.1 7.2A2.2 2.2 0 1 1 11.5 7.2A2.2 2.2 0 1 1 7.1 7.2ZM6.2 12.1Q9.3 10.1 12.2 12.4L13.1 15.5L11.2 16.2L10.8 14.4V21.2H7.2V15L5.4 18.1L3.8 17.2Z`;
  const personSolid = (s,b) => person(s,b);
  icon({ name: 'presenter', src: 'own', keys: 'presenter, person, board, explain, teach, speak, meeting, display', parts: [
    { line: board, body: board, solid: boardSolid, cuts: [{ d: boardHole }] },
    { tone: 2, line: stand, solid: standSolid },
    { line: person, body: person, solid: personSolid }
  ] });
}
/* Layout and window controls, drawn from their real parts. */
{
  const tile = (x,y,w,h,s,b) => box(x,y,x+w,y+h,s?0:1.5);
  const dash = (s,b) => [tile(4,4,7,7,s,b),tile(13,4,7,7,s,b),tile(4,13,7,7,s,b),tile(13,13,7,7,s,b)].join('');
  const dashCut = (s,b) => [box(5.8,5.8,9.2,9.2,s?0:.75),box(14.8,5.8,18.2,9.2,s?0:.75),box(5.8,14.8,9.2,18.2,s?0:.75),box(14.8,14.8,18.2,18.2,s?0:.75)].join('');
  icon({ name:'dashboard',src:'own',keys:'dashboard, layout, panels, tiles, overview, workspace, grid, organize',parts:[
    {line:dash,body:dash,solid:(s,b)=>[box(3.5,3.5,11.5,11.5,s?0:1.5),box(12.5,3.5,20.5,11.5,s?0:1.5),box(3.5,12.5,11.5,20.5,s?0:1.5),box(12.5,12.5,20.5,20.5,s?0:1.5)],cuts:[{d:dashCut}]},
    {tone:2,line:(s,b)=>box(14.4,14.4,18.6,18.6,s?0:.75),solid:(s,b)=>box(14.2,14.2,18.8,18.8,s?0:.75)}
  ]});
}
{
  const card=(x,y,X,Y,s)=>box(x,y,X,Y,s?0:1.5);
  const stack=(s,b)=>card(4,4,15,17,s)+card(7,6,18,19,s)+card(10,8,20,20,s);
  const stackSolid=(s,b)=>card(3.5,3.5,15.5,17.5,s)+card(6.5,5.5,18.5,19.5,s)+card(9.5,7.5,20.5,20.5,s);
  const holes=(s,b)=>card(5.5,5.5,13.5,15.5,s)+card(8.5,7.5,16.5,17.5,s)+card(11.5,9.5,18.5,18.5,s);
  icon({name:'layers',src:'own',keys:'layers, stack, sheets, depth, organize, pages, cards, overlap',parts:[
    {line:stack,body:stack,solid:stackSolid,cuts:[{d:holes}]},
    {tone:2,line:(s,b)=>`M12 12H17V16`,solid:(s,b)=>box(11.5,11.5,17.5,16.5,s?0:.75)}
  ]});
}
{
  const frame=(s,b)=>box(3.5,4,20.5,20,s?0:1.5);
  const frameSolid=(s,b)=>box(3,3.5,21,20.5,s?0:1.5);
  const aperture=(s,b)=>box(5.5,9,18.5,18,s?0:1.5);
  const bar=(s,b)=>box(4,4.5,20,7.5,s?0:.75);
  icon({name:'app-window',src:'own',keys:'window, app, desktop, title, header, panel, software, interface',parts:[
    {line:frame,body:frame,solid:frameSolid,cuts:[{d:aperture}]},
    {tone:2,line:bar,solid:(s,b)=>box(4,4,20,8,s?0:.75)}
  ]});
}
{
  const page=(x,y,X,Y,s)=>box(x,y,X,Y,s?0:1.5);
  const pages=(s,b)=>page(4,3.5,17,17,s)+page(6,5.5,19,19,s)+page(8,7.5,20,20.5,s);
  const solids=(s,b)=>page(3.5,3,17.5,17.5,s)+page(5.5,5,19.5,19.5,s)+page(7.5,7,20.5,21,s);
  const cut=(s,b)=>page(10,9.5,18,18.5,s);
  icon({name:'gallery-vertical',src:'own',keys:'gallery, vertical, pages, focus, stack, browse, collection, view',parts:[
    {line:pages,body:pages,solid:solids,cuts:[{d:cut}]},
    {tone:2,line:(s,b)=>box(10.5,10,17.5,18,s?0:.75),solid:(s,b)=>box(10,9.5,18,18.5,s?0:.75)}
  ]});
}
{
  const outer=(s,b)=>box(b?4:4.5,b?2.8:3.2,b?20:19.5,b?21.2:20.8,s?0:3);
  const solid=(s,b)=>box(3.5,2.5,20.5,21.5,s?0:3);
  const hole=(s,b)=>box(b?6.8:7.2,5.8,b?17.2:16.8,18.2,s?0:1.5);
  const inset=(s,b)=>box(8.5,8,15.5,16,s?0:.75);
  icon({name:'rectangle-vertical',src:'own',keys:'rectangle, vertical, portrait, tall, shape, frame, panel, page',parts:[
    {line:outer,body:outer,solid,cuts:[{d:hole}]},
    {tone:2,line:inset,solid:(s,b)=>box(8.2,7.7,15.8,16.3,s?0:.75)}
  ]});
}
{
  const left=(s,b)=>box(3.5,5,10,19,s?0:1.5);
  const right=(s,b)=>box(14,5,20.5,19,s?0:1.5);
  const panels=(s,b)=>left(s,b)+right(s,b);
  const panelSolid=(s,b)=>box(3,4.5,10.5,19.5,s?0:1.5)+box(13.5,4.5,21,19.5,s?0:1.5);
  const holes=(s,b)=>box(5.5,7,8,17,s?0:.75)+box(16,7,18.5,17,s?0:.75);
  const divider=(s,b)=>`M12 3V21`;
  icon({name:'separator-vertical',src:'own',keys:'separator, vertical, divider, columns, split, panels, layout, boundary',parts:[
    {line:panels,body:panels,solid:panelSolid,cuts:[{d:holes}]},
    {tone:2,line:divider,solid:(s,b)=>box(10.8,3,13.2,21,s?0:.75)}
  ]});
}
{
  const corners=(s,b)=>`M9 4H4V9M15 4H20V9M4 15V20H9M20 15V20H15`;
  const thickCorners=(s,b)=>box(3.5,3.5,9.5,5.5,s?0:.75)+box(14.5,3.5,20.5,5.5,s?0:.75)+box(3.5,18.5,9.5,20.5,s?0:.75)+box(14.5,18.5,20.5,20.5,s?0:.75);
  icon({name:'maximize',src:'own',keys:'maximize, expand, enlarge, window, full, screen, corner, scale',parts:[
    {line:corners,solid:thickCorners},
    {tone:2,line:(s,b)=>box(10,10,14,14,s?0:.75),solid:(s,b)=>box(9.7,9.7,14.3,14.3,s?0:.75)}
  ]});
}
{
  const tray=(s,b)=>`M4 13V17Q4 20 7 20H17Q20 20 20 17V13`;
  const traySolid=(s,b)=>`M3.5 12.5V17Q3.5 20.5 7 20.5H17Q20.5 20.5 20.5 17V12.5`;
  const arrow=(s,b)=>`M12 3V15M8.5 11.5L12 15L15.5 11.5`;
  const arrowSolid=(s,b)=>`M10.8 3H13.2V12.1L15.2 10.1L16.9 11.8L12 16.7L7.1 11.8L8.8 10.1L10.8 12.1Z`;
  icon({name:'minimize',src:'own',keys:'minimize, lower, hide, window, tray, dock, store, collapse',parts:[
    {line:tray,body:tray,solid:traySolid},
    {tone:2,line:arrow,solid:arrowSolid}
  ]});
}
/* Status and security, measured from the sign, hardware and face of each object. */
{
  const ring = (s,b) => C(12,12,b?8.45:8.2);
  const ringSolid = (s,b) => C(12,12,8.65);
  const opening = (s,b) => C(12,12,b?6.2:6.35);
  const stem = (s,b) => box(b?10.9:11.1,6.7,b?13.1:12.9,13.5,s?0:.8);
  const stemSolid = (s,b) => box(10.85,6.4,13.15,13.65,s?0:.75);
  const dot = (s,b) => C(12,17,b?1.2:1.05);
  const dotSolid = (s,b) => C(12,17,b?1.4:1.25);
  icon({name:'alert',src:'own',keys:'alert, status, urgent, notice, attention, issue, danger, information',parts:[
    {line:ring,body:ring,solid:ringSolid,cuts:[{d:opening}]},
    {tone:2,line:stem,solid:stemSolid},
    {tone:2,line:dot,solid:dotSolid}
  ]});
}
{
  const badge=(s,b)=>P([[12,3.4],[20,18.5],[4,18.5]],s?0:.8);
  const badgeSolid=(s,b)=>P([[12,2.6],[20.6,19.4],[3.4,19.4]],s?0:.7);
  const inset=(s,b)=>P([[12,6],[17,16],[7,16]],s?0:.65);
  const stem=(s,b)=>box(b?10.95:11.15,9,b?13.05:12.85,13.25,s?0:.9);
  const stemSolid=(s,b)=>box(10.8,8.8,13.2,13.4,s?0:.75);
  const dot=(s,b)=>C(12,15,b?1:0.9);
  icon({name:'warning',src:'own',keys:'warning, caution, alert, triangle, danger, notice, hazard, attention',parts:[
    {line:badge,body:badge,solid:badgeSolid,cuts:[{d:inset}]},
    {tone:2,line:stem,solid:stemSolid},
    {tone:2,line:dot,solid:(s,b)=>C(12,15,b?1.15:1)}
  ]});
}
{
  const bell=(s,b)=>`M${b?5.1:5.5} 16.2Q7 14.5 7 11V9.8A5 5 0 0 1 17 9.8V11Q17 14.5 ${b?18.9:18.5} 16.2Z`;
  const bellBody=(s,b)=>`M${b?5.1:5.5} 16.2Q7 14.5 7 11V9.8A5 5 0 0 1 17 9.8V11Q17 14.5 ${b?18.9:18.5} 16.2Z`;
  const bellSolid=(s,b)=>`M4.7 16.6Q6.5 14.8 6.5 11V9.7A5.5 5.5 0 0 1 17.5 9.7V11Q17.5 14.8 19.3 16.6V18H4.7Z`;
  const cavity=(s,b)=>`M8 11V10A4 4 0 0 1 16 10V11Q16 14 17 15H7Q8 14 8 11Z`;
  const clapper=(s,b)=>`M9.3 19Q12 21.6 14.7 19`;
  const clapperSolid=(s,b)=>`M8.7 18.5H15.3Q14.7 21.3 12 21.3Q9.3 21.3 8.7 18.5Z`;
  icon({name:'bell',src:'own',keys:'bell, notification, ring, reminder, alert, sound, chime, status',parts:[
    {line:bell,body:bellBody,solid:bellSolid,cuts:[{d:cavity}]},
    {tone:2,line:clapper,solid:clapperSolid}
  ]});
}
{
  const body=(s,b)=>box(b?4.2:4.6,b?10.3:10.7,b?19.8:19.4,20.5,s?0:2.3);
  const bodySolid=(s,b)=>box(4,10,20,21,s?0:2.4);
  const panel=(s,b)=>box(b?6.8:7.1,13,b?17.2:16.9,18.2,s?0:1.2);
  const shackle=(s,b)=>`M${b?7.7:8} 10.6V8.2A4.3 4.3 0 0 1 ${b?16.3:16} 8.2V10.6`;
  const shackleSolid=(s,b)=>`M6.6 11V8.2A5.4 5.4 0 0 1 17.4 8.2V11H15V8.2A3 3 0 0 0 9 8.2V11Z`;
  const key=(s,b)=>C(12,14.7,b?1.15:1);
  const keySolid=(s,b)=>C(12,14.7,b?1.3:1.15);
  icon({name:'lock',src:'own',keys:'lock, secure, closed, privacy, access, key, password, protect',parts:[
    {line:body,body,solid:bodySolid,cuts:[{d:panel}]},
    {tone:2,line:shackle,solid:shackleSolid},
    {tone:2,line:key,solid:keySolid}
  ]});
}
{
  const shield=(s,b)=>`M12 ${b?3.1:3.5}L${b?19.5:19.1} 6.4V12Q19.1 18 ${b?12:12} 21Q4.9 18 4.9 12V6.4Z`;
  const shieldSolid=(s,b)=>`M12 2.7L20 6V12Q20 18.4 12 21.4Q4 18.4 4 12V6Z`;
  const field=(s,b)=>`M12 6.1L16.8 8.1V12Q16.8 15.8 12 18.3Q7.2 15.8 7.2 12V8.1Z`;
  icon({name:'shield',src:'own',keys:'shield, protect, security, safety, defense, secure, guard, privacy',parts:[
    {line:shield,body:shield,solid:shieldSolid,cuts:[{d:field}]},
    {tone:2,line:(s,b)=>`M9 11.5L11.2 13.7L15.2 9.7`,solid:(s,b)=>`M8.6 11.4L11.2 14L15.5 9.5L16.8 10.8L11.2 16.4L7.3 12.5Z`}
  ]});
}
{
  const shield=(s,b)=>`M12 3.2L19.3 6.2V11.8Q19.3 17.8 12 20.8Q4.7 17.8 4.7 11.8V6.2Z`;
  const shieldSolid=(s,b)=>`M12 2.7L20 6V12Q20 18.4 12 21.4Q4 18.4 4 12V6Z`;
  const check=(s,b)=>`M8.2 12.1L10.9 14.8L16.2 9.4`;
  const checkSolid=(s,b)=>`M7.3 12.2L9.2 10.4L11.1 12.3L15.7 7.7L17.5 9.5L11.1 15.9Z`;
  icon({name:'shield-check',src:'own',keys:'shield, check, verified, protect, approved, secure, safety, trust',parts:[
    {line:shield,body:shield,solid:shieldSolid,cuts:[{d:(s,b)=>`M12 5.8L17 7.9V12Q17 15.7 12 18.2Q7 15.7 7 12V7.9Z`}]},
    {tone:2,line:check,solid:checkSolid}
  ]});
}
{
  const eye=(s,b)=>`M3.4 12Q6.4 ${b?5.1:5.5} 12 ${b?5.1:5.5}Q17.6 ${b?5.1:5.5} 20.6 12Q17.6 ${b?18.9:18.5} 12 ${b?18.9:18.5}Q6.4 ${b?18.9:18.5} 3.4 12Z`;
  const eyeBody=(s,b)=>eye(s,b);
  const eyeSolid=(s,b)=>`M2.8 12Q6 4.8 12 4.8Q18 4.8 21.2 12Q18 19.2 12 19.2Q6 19.2 2.8 12Z`;
  const pupil=(s,b)=>C(12,12,b?3.1:2.9);
  const pupilSolid=(s,b)=>C(12,12,b?3.3:3.1);
  const pupilHole=(s,b)=>C(12,12,1.2);
  icon({name:'eye',src:'own',keys:'eye, view, visible, watch, observe, inspect, sight, vision',parts:[
    {line:eye,body:eyeBody,solid:eyeSolid,cuts:[{d:pupilHole}]},
    {tone:2,line:pupil,solid:pupilSolid}
  ]});
}
{
  const eye=(s,b)=>`M3.4 12Q6.4 5.4 12 5.4Q17.6 5.4 20.6 12Q17.6 18.6 12 18.6Q6.4 18.6 3.4 12Z`;
  const eyeSolid=(s,b)=>`M2.7 12Q6 4.8 12 4.8Q18 4.8 21.3 12Q18 19.2 12 19.2Q6 19.2 2.7 12Z`;
  const pupil=(s,b)=>C(12,12,b?2.7:2.5);
  const pupilSolid=(s,b)=>C(12,12,b?2.9:2.7);
  const slash=(s,b)=>`M4.2 19.8L19.8 4.2`;
  const slashSolid=(s,b)=>P([[3.2,18.8],[4.8,20.4],[20.8,4.4],[19.2,2.8]],s?0:.45);
  icon({name:'eye-off',src:'own',keys:'eye, hidden, visibility, private, conceal, view, disable, sight',parts:[
    {line:eye,body:eye,solid:eyeSolid,cuts:[{d:pupil}]},
    {tone:2,line:pupil,solid:pupilSolid},
    {tone:2,line:slash,solid:slashSolid}
  ]});
}
/* Weather and time: a dated page with a descending marker. */
{
  const frame = (s, b) => box(b ? 3.5 : 3.8, b ? 4.5 : 4.8, b ? 20.5 : 20.2, b ? 20.2 : 19.8, s ? 0 : 2.5);
  const frameSolid = (s, b) => box(3.1, 4.1, 20.9, 20.6, s ? 0 : 2.5);
  const opening = (s, b) => box(b ? 5.8 : 6.1, 7.2, b ? 18.2 : 17.9, b ? 18.2 : 17.9, s ? 0 : 1.5);
  const header = (s, b) => `M4.2 8.5H19.8`;
  const headerSolid = (s, b) => box(4.1, 7.7, 19.9, 9.3, 0);
  const rings = (s, b) => `M7 3.2V6.6M17 3.2V6.6`;
  const ringsSolid = (s, b) => box(6.2, 2.7, 7.8, 7.1, 0) + box(16.2, 2.7, 17.8, 7.1, 0);
  const dates = (s, b) => C(7.4, 12.2, b ? .82 : .9) + C(16.6, 12.2, b ? .82 : .9);
  const dateSolids = (s, b) => C(7.4, 12.2, b ? 1.45 : 1.3) + C(16.6, 12.2, b ? 1.45 : 1.3);
  const arrow = (s, b) => `M12 10.4V16M9.7 13.8L12 16.1L14.3 13.8`;
  const arrowSolid = (s, b) => `M10.9 10.2H13.1V13.6L14.2 12.5L15.8 14.1L12 17.9L8.2 14.1L9.8 12.5L10.9 13.6Z`;
  icon({ name: 'calendar-arrow-down', src: 'own', keys: 'calendar, date, schedule, day, download, downward, time, reminder', parts: [
    { line: frame, body: frame, solid: frameSolid, cuts: [{ d: opening }] },
    { tone: 2, line: (s, b) => header(s, b) + rings(s, b), solid: (s, b) => headerSolid(s, b) + ringsSolid(s, b) },
    { line: dates, body: dates, solid: dateSolids },
    { tone: 2, line: arrow, solid: arrowSolid }
  ] });
}
