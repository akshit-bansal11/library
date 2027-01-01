/* Filing and post, drawn on the project 24-grid. */
const own26 = (name, keys, parts) => icon({ name, src: 'own', keys, parts });
{
  const spine = s => box(5.5, 2.25, 18.5, 21.75, s ? 0 : 2);
  const label = box(8.5, 5.25, 15.5, 11), hole = C(12, 16.75, 2.25);
  own26('folder-binder', 'binder, folder, ring binder, lever arch, archive, files, documents, office', [
    { line: spine, body: spine, solid: s => spine(s) + label + hole },
    { tone: 2, line: label, solid: 'M10 7H14M10 9.25H14', width: 1.2 },
    { tone: 2, line: hole, solid: C(12, 16.75, 1.1) }
  ]);
}
{
  const board = s => box(4.25, 4, 19.75, 21.75, s ? 0 : 2.5);
  const clip = s => box(8.5, 2, 15.5, 6, s ? 0 : 1);
  const gap = box(7.4, 3, 16.6, 7.1);
  const solidBoard = s => P([[4, 3.75], [7.5, 3.75], [7.5, 7], [16.5, 7], [16.5, 3.75], [20, 3.75], [20, 22], [4, 22]], s ? 0 : 1.25);
  const tick = 'M8.25 13.75L11 16.5L16 11.5';
  own26('clipboard-check', 'clipboard, checklist, done, tick, task, approved, survey, office', [
    { line: board, body: board, solid: s => solidBoard(s) + 'M7 13.9L8.9 12L11 14.1L15.4 9.7L17.3 11.6L11 17.9Z' },
    { tone: 2, line: clip, solid: clip },
    { tone: 2, line: tick, tones: ['duotone', 'normal'], style: 'line' },
    { tone: 2, style: 'solid', tones: ['duotone'], solid: 'M7 13.9L8.9 12L11 14.1L15.4 9.7L17.3 11.6L11 17.9Z' }
  ]);
  const rows = [10.5, 14, 17.5];
  const marks = rows.map(y => box(7, y - 1, 9, y + 1)).join('') + rows.map(y => box(10.25, y - .8, 17, y + .8)).join('');
  own26('clipboard-list', 'clipboard, list, tasks, todo, checklist, items, notes, office', [
    { line: board, body: board, solid: s => solidBoard(s) + marks },
    { tone: 2, line: clip, solid: clip },
    { tone: 2, style: 'line', fill: rows.map(y => C(8, y, .9)).join(''), line: rows.map(y => `M11 ${y}H16.25`).join('') },
    { tone: 2, style: 'solid', tones: ['duotone'], solid: marks }
  ]);
}
{
  const body = s => box(2.5, 5, 21.5, 19, s ? 0 : 2);
  const flap = 'M3 6.5L12 13L21 6.5';
  own26('envelope', 'envelope, mail, email, letter, message, post, send, inbox', [
    { line: body, body, solid: s => body(s) + 'M2.5 6.4L12 13.3L21.5 6.4V8.1L12 15L2.5 8.1Z' },
    { tone: 2, line: flap, style: 'line' },
    { tone: 2, style: 'solid', tones: ['duotone'], solid: 'M3.5 5H20.5L12 11.25Z' }
  ]);
}
{
  const shell = s => P([[3, 10], [12, 2.75], [21, 10], [21, 21.25], [3, 21.25]], s ? 0 : 1.25);
  const pocket = 'M3 10L12 16L21 10';
  own26('envelope-open', 'envelope open, mail, read, email, letter, message, opened, post', [
    { line: shell, body: shell, solid: s => shell(s) + 'M6 11.5V7.75H18V11.5L12 15.4ZM8.5 9V10.2H15.5V9Z' },
    { tone: 2, style: 'line', line: pocket + 'M7 12V8H17V12M10 10.75H14' },
    { tone: 2, style: 'solid', tones: ['duotone'], solid: 'M3 10.5L12 16.5L21 10.5V21.25H3Z' }
  ]);
}
{
  const tray = s => s ? 'M2.75 13H8L9.75 16H14.25L16 13H21.25V20.25H2.75Z' : 'M2.75 13H8C8.5 15.25 10 16.25 12 16.25C14 16.25 15.5 15.25 16 13H21.25V18.25Q21.25 20.25 19.25 20.25H4.75Q2.75 20.25 2.75 18.25Z';
  const solid = s => s ? 'M2 12.5H8.5L10.25 15.5H13.75L15.5 12.5H22V21H2Z' : 'M2 12.5H8.5C9 14.5 10.25 15.5 12 15.5C13.75 15.5 15 14.5 15.5 12.5H22V19Q22 21 20 21H4Q2 21 2 19Z';
  const walls = 'M2.75 13L5.75 5M21.25 13L18.25 5';
  const make = (name, keys, arrow) => own26(name, keys, [
    { line: tray, body: tray, solid },
    { line: walls, solid: walls, width: 2 },
    { tone: 2, line: arrow, solid: arrow, width: 2.5 }
  ]);
  make('inbox', 'inbox, tray, incoming, received, mail, download, messages, office', 'M12 2.5V11M8.75 7.75L12 11L15.25 7.75');
  make('outbox', 'outbox, tray, outgoing, sent, mail, upload, messages, office', 'M12 11V2.5M8.75 5.75L12 2.5L15.25 5.75');
}
{
  const body = 'M2.75 15.75V10C2.75 7.25 4.75 5 7.5 5H16.5C19.25 5 21.25 7.25 21.25 10V15.75Z';
  own26('mailbox', 'mailbox, letterbox, post, mail, delivery, flag, postbox, letters', [
    { line: body + 'M7.5 5C10.25 5 12.25 7.25 12.25 10V15.75', body, solid: 'M2 16.5V10C2 6.75 4.5 4.25 7.5 4.25C10.5 4.25 13 6.75 13 10V16.5ZM5 10H10V11.4H5Z' },
    { style: 'solid', solid: 'M11.5 4.25H16.5C19.75 4.25 22 6.75 22 10V16.5H14V10C14 7.5 13 5.5 11.5 4.25ZM16 8H20V10.75H17.6V14H16Z' },
    { tone: 2, style: 'line', line: 'M16.75 13V8.5', fill: box(16.75, 8.25, 19.5, 11) },
    { tone: 2, line: 'M11 16V21.5', solid: 'M11 16V21.5', width: 2.8 }
  ]);
}
{
  const edge = () => {
    let d = 'M4 3';
    for (const x of [6, 10, 14, 18]) d += `H${x - 1.1}A1.1 1.1 0 0 0 ${x + 1.1} 3`;
    d += 'H20';
    for (const y of [5.25, 9.75, 14.25, 18.75]) d += `V${y - 1.1}A1.1 1.1 0 0 0 20 ${y + 1.1}`;
    d += 'V21';
    for (const x of [18, 14, 10, 6]) d += `H${x + 1.1}A1.1 1.1 0 0 0 ${x - 1.1} 21`;
    d += 'H4';
    for (const y of [18.75, 14.25, 9.75, 5.25]) d += `V${y + 1.1}A1.1 1.1 0 0 0 4 ${y - 1.1}`;
    return d + 'Z';
  };
  const hill = 'M7.75 16.5L11 11.5L13 14.25L14.25 12.75L16.25 16.5Z';
  own26('stamp-postage', 'stamp, postage, post, mail, letter, philately, perforated, collect', [
    { line: edge(), body: edge(), solid: edge() + box(6.75, 6.25, 17.25, 17.75) + hill + C(14.25, 9, 1.4) },
    { tone: 2, style: 'line', fill: hill + C(14.25, 9, 1.4) },
    { tone: 2, style: 'solid', tones: ['duotone'], solid: hill + C(14.25, 9, 1.4) }
  ]);
}
