/* Classroom things, drawn on the project 24-grid. */
{
  const I = (name, keys, parts) => icon({ name, src: 'own', keys, parts });
  const join = (d, h) => typeof d === 'function' ? (s, b) => d(s, b) + h : d + h;
  const B = (d, holes = '') => ({ line: d, body: d, solid: join(d, holes) });
  const T = (d, w = 2.2) => ({ tone: 2, line: d, solid: d, width: w });
  const H = (holes, line) => [{ tone: 2, style: 'line', line }, { tone: 2, style: 'solid', tones: ['duotone'], solid: holes }];
  const R = (x, y, X, Y, r = 2) => s => box(x, y, X, Y, s ? 0 : r);
  {
    const barrel = R(7.5, 8, 16.5, 21.75, 1.5);
    const tip = 'M9.25 8V5L14.75 2.5V8Z';
    const band = box(7.5, 11, 16.5, 12.25) + box(7.5, 17.5, 16.5, 18.75);
    I('marker', 'marker, highlighter, felt tip, pen, draw, highlight, school, stationery', [
      B(barrel, band),
      { tone: 2, line: tip, body: tip, solid: 'M9 6.75V4.75L15 2.25V6.75Z' },
      ...H(band, 'M7.5 11.5H16.5M7.5 18H16.5')
    ]);
  }
  {
    const body = s => P([[12, 2.5], [15, 7], [17, 7], [17, 22], [7, 22], [7, 7], [9, 7]], s ? 0 : .75);
    const bands = box(7, 10, 17, 11.5) + box(7, 17.5, 17, 19);
    const label = 'M9 14.5a3 1.75 0 1 0 6 0a3 1.75 0 1 0 -6 0Z';
    I('crayon', 'crayon, wax, colour, draw, children, art, school, stationery', [
      B(body, bands + label),
      ...H(bands + label, 'M7 10.5H17M7 18.5H17' + label)
    ]);
  }
  {
    const stick = s => P([[2.5, 16], [15, 3.5], [20.5, 9], [8, 21.5]], s ? 0 : 2.5);
    I('chalk', 'chalk, chalk stick, blackboard, write, teacher, classroom, school, draw', [
      B(stick, 'M11.9 6.6L12.8 5.7L18.3 11.2L17.4 12.1Z'),
      ...H('M11.9 6.6L12.8 5.7L18.3 11.2L17.4 12.1Z', 'M12.25 6.25L17.75 11.75'),
      T('M13 21.25H14.5M17 21.25H21', 1.8)
    ]);
  }
  {
    const board = R(2.25, 3.25, 21.75, 18, 2);
    const writing = 'M5.5 7H13V8.5H5.5ZM5.5 11H10V12.5H5.5ZM14 13.5H18.5V15H14Z';
    I('chalkboard', 'chalkboard, blackboard, classroom, lesson, teacher, school, menu board, writing', [
      B(board, writing),
      ...H(writing, 'M6 7.75H12.5M6 11.75H9.5M14.5 14.25H18'),
      T('M4 21.25H20', 2)
    ]);
  }
  {
    const board = R(3, 3, 21, 15, 1.5);
    const graph = 'M6.5 11.5L9.75 8.25L12.5 10.75L17 6.25';
    I('whiteboard-stand', 'whiteboard, flip chart, easel, stand, presentation, meeting, teaching, office', [
      B(board, 'M6 11L9.75 7.25L12.5 9.75L16.5 5.75L17.5 6.75L12.5 11.75L9.75 9.25L7 12Z'),
      ...H('M6 11L9.75 7.25L12.5 9.75L16.5 5.75L17.5 6.75L12.5 11.75L9.75 9.25L7 12Z', graph),
      T('M12 15V20M12 17L7 21.75M12 17L17 21.75', 1.8)
    ]);
  }
  {
    const cover = R(5, 2.25, 20, 21.75, 2.5), label = box(9.5, 6, 16.5, 10.5, .75);
    const rings = 'M3 6H7M3 10H7M3 14H7M3 18H7';
    I('notebook', 'notebook, journal, diary, spiral, notes, copybook, school, stationery', [
      B(cover, label),
      ...H(label, label),
      T(rings, 1.8)
    ]);
  }
  {
    const pad = R(4, 4.5, 20, 21.75, 2);
    const text = box(7, 10, 17, 11.5) + box(7, 13.5, 17, 15) + box(7, 17, 13.5, 18.5);
    I('notepad', 'notepad, memo, note, writing pad, list, jot, notes, office', [
      B(pad, text),
      ...H(text, 'M7.5 10.75H16.5M7.5 14.25H16.5M7.5 17.75H13'),
      T('M8 2.25V6M12 2.25V6M16 2.25V6', 1.8)
    ]);
  }
  {
    const left = 'M2.25 4.5C6 3.5 9.5 4 12 6V20C9.5 18.25 6 17.75 2.25 18.75Z';
    const right = 'M21.75 4.5C18 3.5 14.5 4 12 6V20C14.5 18.25 18 17.75 21.75 18.75Z';
    I('book-open', 'open book, book, read, reading, study, library, pages, manual', [
      B(left, 'M11.4 5.5H12V20H11.4ZM5 7.75H9V9.25H5ZM5 11.5H9V13H5Z'),
      { tone: 2, line: right, body: right, solid: 'M21.75 4.5C18 3.5 15 4 12.6 5.75V19.6C15 18.25 18 17.75 21.75 18.75ZM15 7.75H19V9.25H15ZM15 11.5H19V13H15Z' },
      { style: 'line', line: 'M5 8.5H9M5 12H9M15 8.5H19M15 12H19' }
    ]);
  }
  {
    const a = R(2.75, 4, 7.75, 21, 1), b = R(8.75, 2.5, 13.5, 21, 1);
    const c = s => P([[14.5, 6.75], [18.5, 5.5], [21.75, 19.75], [17.75, 21]], s ? 0 : 1);
    I('books', 'books, library, bookshelf, reading, study, literature, collection, school', [
      B(a, box(2.75, 7, 7.75, 8.5) + box(2.75, 16.5, 7.75, 18)),
      { tone: 2, line: b, body: b, solid: join(b, box(8.75, 6, 13.5, 7.5)) },
      B(c),
      { style: 'line', line: 'M2.75 7.75H7.75M2.75 17H7.75M8.75 7H13.5' }
    ]);
  }
}
