{
  const C = (x, y, r) => `M${x-r} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0Z`;
  const outer = 'M4 5Q4 3.5 5.5 3.5H18.5Q20 3.5 20 5V19Q20 20.5 18.5 20.5H5.5Q4 20.5 4 19Z';
  const speaker = C(9, 13, 4.2), center = C(9, 13, 1.15);
  icon({ name: 'radio', src: 'own', keys: 'radio, portable, receiver, tuner, speaker, antenna, music, audio', parts: [
    { line: outer, body: outer, solid: outer, cuts: [{ d: speaker }] },
    { line: `M6 3L16 2.75`, solid: 'M6 3L16 2.75', tone: 2 },
    { line: speaker, body: speaker, solid: speaker, cuts: [{ d: center }], tone: 2 },
    { line: C(16.5, 7.2, 1.15), fill: C(16.5, 7.2, 1.15), solid: C(16.5, 7.2, 1.15), tone: 2 }
  ] });
}
{
  const base = 'M3 4H21V20H3Z';
  const platter = 'M12 5.6a5.15 5.15 0 1 0 0 10.3a5.15 5.15 0 1 0 0-10.3Z';
  const ring = 'M12 7.5a3.25 3.25 0 1 0 0 6.5a3.25 3.25 0 1 0 0-6.5Z';
  const arm = 'M17.8 6.1L16 7.7L14.6 12.4L13.4 13.5';
  icon({ name: 'turntable', src: 'own', keys: 'turntable, record player, vinyl, platter, needle, dj, music, audio', parts: [
    { line: base, body: base, solid: base, cuts: [{ d: platter }] },
    { line: platter + ring + C(12, 10.75, .65), body: platter, solid: platter, cuts: [{ d: ring }], tone: 2 },
    { line: arm, solid: arm, tone: 2 },
    { line: 'M5 17.7H9', solid: 'M5 17.7H9', tone: 2 }
  ] });
}
{
  const cabinet = 'M4 4.5Q4 3 5.5 3H18.5Q20 3 20 4.5V20H4Z';
  const grille = 'M6 11H18V18H6Z';
  const ring = 'M12 12.1a3.9 3.9 0 1 0 0 7.8a3.9 3.9 0 1 0 0-7.8Z';
  const hole = 'M12 14.4a1.5 1.5 0 1 0 0 3a1.5 1.5 0 1 0 0-3Z';
  icon({ name: 'amplifier', src: 'own', keys: 'amplifier, amp, guitar, speaker, controls, cabinet, music, audio', parts: [
    { line: cabinet, body: cabinet, solid: cabinet, cuts: [{ d: grille }] },
    { line: 'M6 7H18', solid: 'M6 7H18', tone: 2 },
    { line: grille + ring + hole, body: grille, solid: grille, cuts: [{ d: ring + hole }], tone: 2 },
    { line: 'M7 9H8M11.5 9H12.5M16 9H17', solid: 'M7 9H8M11.5 9H12.5M16 9H17', tone: 2 }
  ] });
}
{
  const arc = 'M4 13V10a8 8 0 0 1 16 0V13';
  const left = 'M3 12H7V19H4Q3 19 3 18Z';
  const right = 'M17 12H21V18Q21 19 20 19H17Z';
  icon({ name: 'headset', src: 'own', keys: 'headset, headphones, earphones, audio, microphone, call, gaming, music', parts: [
    { line: arc, solid: arc },
    { line: left, body: left, solid: left },
    { line: right, body: right, solid: right, tone: 2 },
    { line: 'M20 18Q20 21 16.5 21H14', solid: 'M20 18Q20 21 16.5 21H14', tone: 2 }
  ] });
}
{
  const page = 'M4 3H15L20 8V21H4Z';
  const fold = 'M15 3V8H20';
  const C = (x, y, r) => `M${x-r} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0Z`;
  const notesLine = 'M8 11V17.1M15 10V15.1' + C(7.2, 17.5, 1.15) + C(14.2, 15.5, 1.15);
  const notesSolid = 'M7.65 11H8.35V17.2H7.65ZM14.65 10H15.35V15.2H14.65Z' + C(7.2, 17.5, 1.15) + C(14.2, 15.5, 1.15);
  const staffLine = 'M7 10H16M7 13H16M7 16H12';
  const staffSolid = 'M7 9.65H16V10.35H7ZM7 12.65H16V13.35H7ZM7 15.65H12V16.35H7Z';
  const detailSolid = staffSolid + notesSolid;
  icon({ name: 'music-sheet', src: 'own', keys: 'music sheet, score, notation, notes, staff, paper, song, composition', parts: [
    { line: page, body: page, solid: page, cuts: [{ d: detailSolid }] },
    { line: fold, solid: fold, tone: 2 },
    { line: staffLine, solid: staffSolid, tone: 2 },
    { line: notesLine, fill: C(7.2, 17.5, 1.15) + C(14.2, 15.5, 1.15), solid: notesSolid, tone: 2 }
  ] });
}
{
  const body = 'M4 18L17 5L20 8L7 21Z';
  const tip = 'M4 18L2.5 21.5L7 21Z';
  const band = 'M15 7L18 10';
  icon({ name: 'pencil', src: 'own', keys: 'pencil, write, draw, school, office, graphite, stationery, sharpened', parts: [
    { line: body, body, solid: body },
    { line: tip, body: tip, solid: tip, tone: 2 },
    { line: band, solid: band, tone: 2 }
  ] });
}
{
  const barrel = 'M5 18L16.8 6.2L19.8 9.2L8 21Z';
  const nib = 'M5 18L2.5 21.5L8 21Z';
  const slit = 'M4.2 19.1L6.1 20';
  icon({ name: 'pen-fountain', src: 'own', keys: 'fountain pen, pen, nib, ink, write, office, stationery, calligraphy', parts: [
    { line: barrel, body: barrel, solid: barrel },
    { line: nib, body: nib, solid: nib, tone: 2 },
    { line: 'M16.8 6.2L19.8 9.2', solid: 'M16.8 6.2L19.8 9.2', tone: 2 },
    { line: slit, solid: slit, tone: 2 }
  ] });
}
{
  const box = 'M3 5Q3 3.5 4.5 3.5H19.5Q21 3.5 21 5V19Q21 20.5 19.5 20.5H4.5Q3 20.5 3 19Z';
  const C = (x, y, r) => `M${x-r} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0Z`;
  const tape = 'M7 9H17V15H7Z';
  icon({ name: 'cassette', src: 'own', keys: 'cassette, tape, audio, music, recorder, reels, vintage, analog', parts: [
    { line: box, body: box, solid: box, cuts: [{ d: C(7.2, 7, 1.45) + C(16.8, 7, 1.45) }] },
    { line: tape, body: tape, solid: tape, tone: 2 },
    { line: C(7.2, 7, 1.45) + C(16.8, 7, 1.45) + C(7.2, 7, .55) + C(16.8, 7, .55), solid: C(7.2, 7, 1.45) + C(16.8, 7, 1.45), cuts: [{ d: C(7.2, 7, .55) + C(16.8, 7, .55) }], tone: 2 },
    { line: 'M8 17.5H16', solid: 'M8 17.5H16', tone: 2 }
  ] });
}
{
  const body = 'M2.75 8Q2.75 6.5 4.25 6.5H19.75Q21.25 6.5 21.25 8V18.5Q21.25 20 19.75 20H4.25Q2.75 20 2.75 18.5Z';
  const handle = 'M7 6.5V4.2Q7 3 8.2 3H15.8Q17 3 17 4.2V6.5';
  const ring = (x) => `M${x-3.4} 13.1a3.4 3.4 0 1 0 ${6.8} 0a3.4 3.4 0 1 0 ${-6.8} 0Z`;
  const inner = x => `M${x-1.3} 13.1a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0 -2.6 0Z`;
  icon({ name: 'boombox', src: 'own', keys: 'boombox, stereo, speaker, portable, radio, cassette, music, audio', parts: [
    { line: body, body, solid: body, cuts: [{ d: ring(7) + ring(17) }] },
    { line: handle, solid: handle, tone: 2 },
    { line: ring(7) + ring(17), body: ring(7) + ring(17), solid: ring(7) + ring(17), cuts: [{ d: inner(7) + inner(17) }], tone: 2 },
    { line: 'M10.2 9H13.8V17H10.2Z', body: 'M10.2 9H13.8V17H10.2Z', solid: 'M10.2 9H13.8V17H10.2Z', tone: 2 }
  ] });
}
