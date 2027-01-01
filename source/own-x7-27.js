{
  const shell = s => s ? box(3, 7, 21, 18, 0) : box(3, 7, 21, 18, 3);
  const paper = s => s ? box(7, 2.5, 17, 10, 0) : box(7, 2.5, 17, 10, 1.2);
  const slot = s => s ? box(6, 14, 18, 15.4, 0) : box(6, 14, 18, 15.4, .65);
  const hole = (x, y, r) => `M${x-r} ${y}a${r} ${r} 0 1 1 ${2*r} 0a${r} ${r} 0 1 1 ${-2*r} 0Z`;
  icon({ name: 'printer', src: 'own', keys: 'printer, print, paper, office, document, output, machine, school', parts: [
    { line: (s,b) => b ? box(3.7,7,20.3,18,0) : shell(s), body: shell, solid: box(2.5,6.5,21.5,18.5,2.5) + box(5,10,19,15,1.2), cuts: [{ d: hole(17.5,10,1) }] },
    { line: paper, body: paper, solid: box(6.5,2,17.5,11,1) + box(8,3.5,16,8.5,.6), tone: 2 },
    { line: slot, solid: box(5.5,13.5,18.5,16,1) },
    { line: C(17.5,10,0.65), fill: C(17.5,10,0.75), solid: C(17.5,10,0.85), tone: 2 }
  ] });
}
{
  const lid = s => s ? box(3,3,21,8,0) : box(3,3,21,8,3);
  const bed = s => s ? box(4,7,20,20,0) : box(4,7,20,20,2);
  const glass = s => s ? box(6.5,8.5,17.5,17.5,0) : box(6.5,8.5,17.5,17.5,1);
  icon({ name: 'scanner', src: 'own', keys: 'scanner, scan, glass, lid, document, office, copier, school', parts: [
    { line: lid, body: lid, solid: box(2.5,2.5,21.5,8.5,2.5) + box(5,5,19,7,1) },
    { line: bed, body: bed, solid: box(3.5,6.5,20.5,20.5,2) + box(5.5,8,18.5,18,1) },
    { line: glass, solid: box(6.5,8.5,17.5,17.5,1), tone: 2 }
  ] });
}
{
  const body = s => s ? box(3,4,21,20,0) : box(3,4,21,20,2.5);
  const sheet = s => s ? box(7,2,17,8,0) : box(7,2,17,8,1);
  const keys = s => s ? box(7,12,17,18,0) : box(7,12,17,18,.8);
  const handset = `M6 9L8 7.8L10.5 9.7L9.6 11C11.4 12.3 13.5 12.5 15.2 11L14.5 9.6L16.6 8.3L18.5 10.2L17.4 12.2C14.5 15 9.4 13.8 6.5 10.8Z`;
  icon({ name: 'fax', src: 'own', keys: 'fax, telephone, paper, keypad, office, document, send, machine', parts: [
    { line: body, body, solid: box(2.5,3.5,21.5,20.5,2.5) + box(5,8.5,19,11,1) },
    { line: sheet, body: sheet, solid: box(6.5,1.5,17.5,8.5,.8) + box(8,3,16,6.5,.5), tone: 2 },
    { line: keys, solid: box(6.5,11.5,17.5,18.5,.8) },
    { line: handset, solid: handset, tone: 2 }
  ] });
}
{
  const caseLine = s => s ? box(3,7,21,18,0) : box(3,7,21,18,2.5);
  icon({ name: 'shredder', src: 'own', keys: 'shredder, paper, strips, waste, office, machine, bin, document', parts: [
    { line: caseLine, body: caseLine, solid: box(2.5,6.5,21.5,18.5,2.5) + box(5,8,19,9,0) },
    { line: L([7,11],[7,17]), solid: box(6,11,8,17,0), tone: 2 },
    { line: L([10,11],[10,16]), solid: box(9,11,11,16,0) },
    { line: L([13,11],[13,17]), solid: box(12,11,14,17,0) },
    { line: L([16,11],[16,15]), solid: box(15,11,17,15,0) }
  ] });
}
{
  const casing = s => s ? box(3.5,7,17,17,0) : box(3.5,7,17,17,3);
  const barrel = s => s ? `M17 9H20A2 2 0 0 1 20 15H17Z` : `M17 9H20A3 3 0 0 1 20 15H17Z`;
  icon({ name: 'projector', src: 'own', keys: 'projector, lens, cinema, film, presentation, office, beam, equipment', parts: [
    { line: casing, body: casing, solid: box(3,6.5,17.5,17.5,2.5) + box(6,10,14,14,1) },
    { line: barrel, solid: `M16.5 8.5H20A3.5 3.5 0 0 1 20 15.5H16.5Z`, tone: 2 },
    { line: C(7,18,1.4), fill: C(7,18,1.4), solid: C(7,18,1.5) },
    { line: C(14,18,1.4), fill: C(14,18,1.4), solid: C(14,18,1.5) }
  ] });
}
{
  const screen = s => s ? box(3,2.5,21,16,0) : box(3,2.5,21,16,1.5);
  const surface = s => s ? box(5,4.5,19,14,0) : box(5,4.5,19,14,.6);
  icon({ name: 'projector-screen', src: 'own', keys: 'projector screen, presentation, projection, display, office, pull down, meeting', parts: [
    { line: screen, body: screen, solid: box(2.5,2,21.5,16.5,1.5) + box(4.5,4,19.5,14.5,.5) },
    { line: surface, solid: box(5,4.5,19,14,0), tone: 2 },
    { line: L([12,16],[12,20]), solid: box(11.25,16,12.75,20,0) },
    { line: L([8,20],[16,20]), solid: box(7,19.25,17,20.75,0) }
  ] });
}
{
  const shade = s => s ? `M5 5Q12 2 19 5L17 11H7Z` : `M5 5Q12 2 19 5L17 11H7Z`;
  const stem = s => s ? `M8 11C8 15 16 14 16 18` : `M8 11C8 15 16 14 16 18`;
  const base = s => s ? `M6 19Q12 17 18 19L20 21H4Z` : `M6 19Q12 17 18 19L20 21H4Z`;
  icon({ name: 'desk-lamp', src: 'own', keys: 'desk lamp, lighting, shade, work, office, study, light, table', parts: [
    { line: shade, body: shade, solid: `M4 5Q12 1.5 20 5L17.5 11.5H6.5Z`, tone: 1 },
    { line: stem, solid: `M7.2 10.5H9.1C9.1 14 16.8 13.5 17 17.8H15C14.8 15 7 15 7.2 10.5Z`, tone: 2 },
    { line: base, solid: `M6 18.5Q12 17 18 18.5L21 21.5H3Z` }
  ] });
}
{
  const cap = s => s ? `M2.5 10L12 4L21.5 10L12 16Z` : `M2.5 10Q2.5 9.5 3 9.2L12 3.5L21 9.2Q21.5 9.5 21.5 10L12 16.5Z`;
  icon({ name: 'graduation-cap', src: 'own', keys: 'graduation, cap, mortarboard, school, college, tassel, degree, student', parts: [
    { line: cap, body: cap, solid: `M2 10L12 3L22 10L12 17Z`, tone: 1 },
    { line: L([6,13],[6,17]), solid: `M5.25 12.5H6.75V17H5.25Z` },
    { line: L([6,17],[12,20],[18,17]), solid: `M5 16.5L12 20L19 16.5V18L12 21L5 18Z`, tone: 2 },
    { line: L([21,10],[21,16]), solid: `M20.5 10H21.5V16H20.5Z` }
  ] });
}
{
  const scroll = s => s ? `M5 4H19V20H5A3 3 0 0 1 5 14Z` : `M5 4H19V20H5A3 3 0 0 1 5 14Z`;
  icon({ name: 'diploma', src: 'own', keys: 'diploma, certificate, scroll, graduation, award, document, ribbon, school', parts: [
    { line: scroll, body: scroll, solid: `M5 3H20V21H5A4 4 0 0 1 5 13Z` + `M5 14a3 3 0 1 0 0 6a3 3 0 1 0 0-6Z` },
    { line: L([9,8],[16,8]), solid: box(9,7.5,16,8.5,0), tone: 2 },
    { line: L([9,11],[15,11]), solid: box(9,10.5,15,11.5,0) },
    { line: `M11 15H16L13.5 17L16 20H11Z`, solid: `M10.5 14.5H16.5V17L14 17.5L16.5 21H13.5L12 19L10.5 21Z`, tone: 2 }
  ] });
}
