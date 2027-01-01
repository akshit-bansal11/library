/* Original classroom and stationery drawings. */
{
  const shape = (line, solid, tone = 1) => [
    { line, body: line, tone, style: 'line' },
    { solid, tone, style: 'solid' }
  ];
  const rounded = (pts, sharp, radius = 1) => s => P(pts, s ? 0 : radius);

  { // A capped felt marker with its broad, slanted nib visible at the lower end.
    const barrel = rounded([[7.4,3],[16.6,3],[16.6,16.2],[7.4,16.2]], true, 1.2);
    const nib = s => P([[7.4,16.2],[16.6,16.2],[14.8,21],[9.2,21]], s ? 0 : .8);
    const capSeam = L([7.4,6.4],[16.6,6.4]);
    const nibSeam = L([9.2,19.3],[14.8,19.3]);
    icon({ name:'marker', src:'own', keys:'marker, felt tip, pen, stationery, writing, classroom, art, office', parts:[
      ...shape(barrel, box(6.8,2.5,17.2,16.5,1.1)),
      ...shape(nib, P([[6.8,16.5],[17.2,16.5],[15.2,21.5],[8.8,21.5]],.7), 2),
      { line:capSeam, solid:L([7.4,6.4],[16.6,6.4]), tone:2, style:'line' },
      { line:nibSeam, solid:L([9.2,19.3],[14.8,19.3]), tone:1, style:'line' }
    ] });
  }

  { // Wax crayon: short hexagonal wax body, pointed wax shoulder, and paper band.
    const body = s => P([[8,7],[16,7],[16,16.6],[14.7,20.6],[9.3,20.6],[8,16.6]], s ? 0 : 1);
    const tip = s => P([[8,7],[12,2.8],[16,7]], s ? 0 : .75);
    const wrap = s => box(8,11.1,16,14.3,s ? 0 : .55);
    icon({ name:'crayon', src:'own', keys:'crayon, wax, coloring, drawing, art, children, school, stationery', parts:[
      ...shape(body, P([[7.3,7],[16.7,7],[16.7,16.7],[15.1,21.3],[8.9,21.3],[7.3,16.7]],.8)),
      ...shape(tip, P([[7.3,7.2],[12,2],[16.7,7.2]],.6), 2),
      ...shape(wrap, box(7.8,10.8,16.2,14.6,.45), 2)
    ] });
  }

  { // Chalk is a softly rounded short cylinder with a worn, angled chalk end.
    const stick = s => P([[6,7.2],[16.2,7.2],[18,9],[18,17.6],[16.2,19.4],[6,19.4],[4.6,18],[4.6,8.6]], s ? 0 : 1.1);
    const end = s => P([[16.2,7.2],[19.4,9],[19.4,17.6],[16.2,19.4]], s ? 0 : .8);
    const label = L([7,10],[11.4,10]);
    icon({ name:'chalk', src:'own', keys:'chalk, school, board, classroom, writing, stick, dust, stationery', parts:[
      ...shape(stick, P([[5.8,6.8],[16.4,6.8],[18.4,8.8],[18.4,17.8],[16.4,19.8],[5.8,19.8],[4.2,18.2],[4.2,8.4]],.8)),
      ...shape(end, P([[16.4,6.8],[20,8.8],[20,17.8],[16.4,19.8]],.7), 2),
      { line:label, solid:label, tone:1, style:'line' }
    ] });
  }
}
{
  const shape = (line, solid, tone = 1) => [
    { line, body: line, tone, style: 'line' },
    { solid, tone, style: 'solid' }
  ];

  { // Classroom chalkboard: broad framed slate, three feet, and a real lower chalk rail.
    const board = s => box(3.1,3.2,20.9,16.5,s ? 0 : 1.25);
    const frame = s => box(2.4,2.5,21.6,17.2,s ? 0 : 1.2);
    const rail = s => P([[4.1,17.5],[19.9,17.5],[21,19.1],[3,19.1]], s ? 0 : .6);
    const feet = s => P([[5,19.4],[7.2,19.4],[6.3,21.5],[4.3,21.5],[4.3,20.2]], s ? 0 : .6) +
      P([[16.8,19.4],[19,19.4],[19.7,20.2],[19.7,21.5],[17.7,21.5]], s ? 0 : .6);
    const chalkLine = L([6,13.2],[11,13.2]);
    icon({ name:'chalkboard', src:'own', keys:'chalkboard, blackboard, classroom, teaching, school, slate, lesson, board', parts:[
      ...shape(board, box(3.1,3.2,20.9,16.5,1.1)),
      { line:frame, solid:box(2.4,2.5,21.6,17.2,1)+box(4,3.9,20,15.8,.8), tone:2, style:'line' },
      ...shape(rail, P([[3,17.5],[21,17.5],[22,19.1],[2,19.1]],.5), 2),
      ...shape(feet, P([[4,19.3],[7.5,19.3],[6.5,22],[3.5,22]],.45)+P([[16.5,19.3],[20,19.3],[20.5,22],[17.5,22]],.45)),
      { line:chalkLine, solid:chalkLine, tone:2, style:'line' }
    ] });
  }

  { // Whiteboard on its own three-legged easel, with a marker ledge.
    const panel = s => box(4.5,2.7,19.5,14.6,s ? 0 : 1.2);
    const stand = s => L([12,14.8],[12,18.1]);
    const legs = s => L([12,17.4],[5.3,21.6]) + L([12,17.4],[18.7,21.6]) + L([12,17.4],[12,21.8]);
    const tray = s => P([[3.6,14.4],[20.4,14.4],[19.1,16.2],[4.9,16.2]], s ? 0 : .55);
    const frame = s => box(3.8,2,20.2,15.2,s ? 0 : 1);
    icon({ name:'whiteboard-stand', src:'own', keys:'whiteboard, easel, stand, marker, classroom, teaching, school, presentation', parts:[
      ...shape(panel, box(4.5,2.7,19.5,14.6,1.1)),
      { line:frame, solid:box(3.8,2,20.2,15.2,.8)+box(5.4,3.6,18.6,13.6,.8), tone:2, style:'line' },
      ...shape(tray, P([[3.2,14.4],[20.8,14.4],[19.2,16.5],[4.8,16.5]],.45), 2),
      { line:stand, solid:L([12,14.8],[12,18.1]), tone:1, style:'line' },
      { line:legs, solid:L([12,17.4],[5.3,21.6])+L([12,17.4],[18.7,21.6])+L([12,17.4],[12,21.8]), tone:1, style:'line' }
    ] });
  }

  { // Notebook: softly rounded cover, exposed page block, and continuous spiral binding.
    const cover = s => box(5,3,19.5,21,s ? 0 : 1.15);
    const pages = s => box(3.5,4.1,17.6,20.2,s ? 0 : .65);
    const loops = s => 'M5.2 5.3C2.7 5.3 2.7 8 5.2 8C2.7 8 2.7 10.7 5.2 10.7C2.7 10.7 2.7 13.4 5.2 13.4C2.7 13.4 2.7 16.1 5.2 16.1C2.7 16.1 2.7 18.8 5.2 18.8';
    const rule = L([8,8],[16.5,8]);
    icon({ name:'notebook', src:'own', keys:'notebook, spiral, notes, journal, school, writing, paper, stationery', parts:[
      ...shape(pages, box(3.5,4.1,17.6,20.2,.55)),
      ...shape(cover, box(5,3,19.5,21,1), 2),
      { line:loops, solid:loops, tone:2, style:'line' },
      { line:rule, solid:rule, tone:1, style:'line' }
    ] });
  }

  { // Notepad: top-glued sheets with a scalloped tear edge and writing guides.
    const sheet = s => P([[3.2,5.2],[20.8,5.2],[20.8,20.8],[3.2,20.8]],s ? 0 : 1);
    const binding = s => P([[3.2,3.1],[20.8,3.1],[20.8,6.1],[3.2,6.1]],s ? 0 : .65);
    const perforation = L([4.8,6.1],[19.2,6.1]);
    const guides = L([6,10],[18,10])+L([6,13.4],[18,13.4])+L([6,16.8],[15,16.8]);
    icon({ name:'notepad', src:'own', keys:'notepad, memo, pad, paper, notes, writing, office, school', parts:[
      ...shape(sheet, box(3.2,5.2,20.8,20.8,.8)),
      ...shape(binding, box(3.2,3.1,20.8,6.1,.5), 2),
      { line:perforation, solid:perforation, tone:1, style:'line' },
      { line:guides, solid:guides, tone:1, style:'line' }
    ] });
  }

  { // Open book viewed from above: two symmetric page leaves, central crease, and short text lines.
    const leafL = s => P([[12,5],[10.1,3.5],[6.8,3],[3.5,3.8],[3.5,18],[7,17.1],[10.2,17.5],[12,19]],s ? 0 : .65);
    const leafR = s => P([[12,5],[13.9,3.5],[17.2,3],[20.5,3.8],[20.5,18],[17,17.1],[13.8,17.5],[12,19]],s ? 0 : .65);
    const crease = L([12,5],[12,20.3]);
    const texts = L([5.4,7],[9.7,7])+L([5.4,9.5],[10,9.5])+L([5.4,12],[9.5,12])+L([14.3,7],[18.6,7])+L([14,9.5],[18.6,9.5])+L([14.5,12],[18.6,12]);
    icon({ name:'book-open', src:'own', keys:'open book, reading, pages, literature, school, study, story, education', parts:[
      ...shape(leafL, P([[12,5],[10.1,3.5],[6.8,3],[3.5,3.8],[3.5,18],[7,17.1],[10.2,17.5],[12,19]],.5)),
      ...shape(leafR, P([[12,5],[13.9,3.5],[17.2,3],[20.5,3.8],[20.5,18],[17,17.1],[13.8,17.5],[12,19]],.5)),
      { line:crease, solid:crease, tone:2, style:'line' },
      { line:texts, solid:texts, tone:1, style:'line' }
    ] });
  }

  { // Three closed books stacked horizontally, each with a distinct cover and page edge.
    const top = s => P([[4,3.2],[18.2,3.2],[20,5],[20,8.8],[5.8,8.8],[4,7]],s ? 0 : .65);
    const mid = s => P([[4,9],[18.2,9],[20,10.8],[20,14.6],[5.8,14.6],[4,12.8]],s ? 0 : .65);
    const low = s => P([[4,14.8],[18.2,14.8],[20,16.6],[20,20.4],[5.8,20.4],[4,18.6]],s ? 0 : .65);
    const pageA = L([7,4.5],[17,4.5]), pageB = L([7,10.3],[17,10.3]), pageC = L([7,16.1],[17,16.1]);
    icon({ name:'books', src:'own', keys:'books, stack, library, reading, textbook, school, study, literature', parts:[
      ...shape(top, P([[4,3.2],[18.2,3.2],[20,5],[20,8.8],[5.8,8.8],[4,7]],.5), 2),
      ...shape(mid, P([[4,9],[18.2,9],[20,10.8],[20,14.6],[5.8,14.6],[4,12.8]],.5)),
      ...shape(low, P([[4,14.8],[18.2,14.8],[20,16.6],[20,20.4],[5.8,20.4],[4,18.6]],.5), 2),
      { line:pageA+pageB+pageC, solid:pageA+pageB+pageC, tone:1, style:'line' }
    ] });
  }
}
