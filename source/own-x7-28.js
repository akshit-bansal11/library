/* Documents, awards and dates, drawn on the project 24-grid. */
{
  const I = (name, keys, parts) => icon({ name, src: 'own', keys, parts });
  const join = (d, h) => typeof d === 'function' ? (s, b) => d(s, b) + h : d + h;
  const B = (d, holes = '') => ({ line: d, body: d, solid: join(d, holes) });
  const T = (d, w = 2.2) => ({ tone: 2, line: d, solid: d, width: w });
  const H = (holes, line, fill) => [{ tone: 2, style: 'line', line, fill }, { tone: 2, style: 'solid', tones: ['duotone'], solid: holes }];
  const R = (x, y, X, Y, r = 2) => s => box(x, y, X, Y, s ? 0 : r);
  {
    const paper = s => P([[2.25, 3.5], [21.75, 3.5], [21.75, 12], [12.5, 12], [12.5, 18], [2.25, 18]], s ? 0 : 1.5);
    const seal = C(17.75, 16, 3.25), text = box(5.5, 7, 18.5, 8.5) + box(5.5, 11.5, 10, 13);
    I('certificate', 'certificate, award, achievement, diploma, seal, licence, qualification, ribbon', [
      B(paper, text),
      ...H(text, 'M6 7.75H18M6 12.25H10'),
      { tone: 2, line: seal, body: seal, solid: seal },
      T('M16 19L15 22.25M19.5 19L20.5 22.25', 2)
    ]);
  }
  {
    const card = R(4.5, 5, 19.5, 22, 2.5), face = C(12, 11.5, 2.5), lines = box(8, 16, 16, 17.5) + box(9.5, 19, 14.5, 20.2);
    I('badge', 'badge, id badge, name tag, identity, staff, pass, lanyard, office', [
      B(card, face + lines),
      ...H(face + lines, 'M8.5 16.75H15.5M10 19.5H14', face),
      T('M8 2L12 5L16 2', 2)
    ]);
  }
  {
    const page = s => P([[4, 2.25], [14.5, 2.25], [20, 7.75], [20, 21.75], [4, 21.75]], s ? 0 : 2);
    const bars = box(7.25, 14, 9.25, 18.5) + box(11, 11, 13, 18.5) + box(14.75, 13, 16.75, 18.5), head = box(7, 6, 12, 7.5);
    I('report', 'report, analysis, document, chart, statistics, summary, results, file', [
      B(page, bars + head),
      ...H(bars + head, 'M7.5 6.75H11.5', bars)
    ]);
  }
  {
    const paper = s => s ? 'M5.5 3.5H21.75V20.5H2.25V8H5.5Z' : 'M5.5 5Q5.5 3.5 7 3.5H20.25Q21.75 3.5 21.75 5V18.5Q21.75 20.5 19.75 20.5H4.25Q2.25 20.5 2.25 18.5V9.5Q2.25 8 3.75 8H5.5Z';
    const pic = box(8.5, 11, 12.5, 15.5), head = box(8.5, 6.5, 18.75, 8.5), text = 'M14 11H18.75V12.25H14ZM14 14.25H18.75V15.5H14ZM8.5 17H18.75V18.25H8.5Z';
    I('newspaper', 'newspaper, news, press, article, journal, headline, daily, read', [
      B(paper, head + pic + text + 'M5 8H6V18H5Z'),
      ...H(head + pic + text, 'M14.5 11.75H18.25M14.5 14.75H18.25M9 17.75H18.25M5.5 8V18', head + pic)
    ]);
  }
  {
    const cover = R(4, 2.25, 20, 21.75, 1.5), head = box(7, 5, 17, 7.75), pic = C(12, 14, 3.25), foot = box(7, 18.5, 14, 20);
    I('magazine', 'magazine, publication, issue, cover, editorial, periodical, fashion, read', [
      B(cover, head + pic + foot),
      ...H(head + pic + foot, 'M7.5 19.25H13.5' + pic, head)
    ]);
  }
  {
    const screen = R(3, 4, 21, 16, 1);
    const bars = box(6.5, 10.5, 8.5, 13.5) + box(11, 7, 13, 13.5) + box(15.5, 9, 17.5, 13.5);
    I('presentation', 'presentation, slideshow, pitch, keynote, chart, meeting, screen, business', [
      B(screen, bars),
      ...H(bars, '', bars),
      T('M2 3.25H22', 2),
      T('M12 16V18M12 17.5L8 21.75M12 17.5L16 21.75', 1.8)
    ]);
  }
  {
    const a = box(8.5, 2.25, 15.5, 8, 1), b = box(2, 16, 9, 21.75, 1), c = box(15, 16, 22, 21.75, 1);
    const wire = 'M12 8V12M5.5 16V12H18.5V16';
    I('org-chart', 'org chart, organisation, hierarchy, structure, team, tree, company, reporting', [
      B(a), B(b), B(c),
      T(wire, 1.8)
    ]);
  }
  {
    const page = R(3.25, 4, 20.75, 21.5, 2.5), band = box(3.25, 9, 20.75, 10.2);
    const day = (name, keys, sign, hole) => I(name, keys, [
      B(page, band + hole),
      T('M8 2.25V6M16 2.25V6', 2),
      { tone: 2, style: 'line', line: 'M3.25 9.5H20.75' + sign },
      { tone: 2, style: 'solid', tones: ['duotone'], solid: hole }
    ]);
    day('calendar-plus', 'calendar, add event, new, date, schedule, appointment, plus, booking', 'M12 12.5V18.5M9 15.5H15',
      'M11 12H13V14.5H15.5V16.5H13V19H11V16.5H8.5V14.5H11Z');
    day('calendar-x', 'calendar, cancel event, delete, remove, date, schedule, appointment, unavailable', 'M9.5 13L14.5 18M14.5 13L9.5 18',
      'M8.8 13.7L10.2 12.3L12 14.1L13.8 12.3L15.2 13.7L13.4 15.5L15.2 17.3L13.8 18.7L12 16.9L10.2 18.7L8.8 17.3L10.6 15.5Z');
  }
}
