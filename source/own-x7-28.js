{
  const paper = (s, b) => box(b ? 4.2 : 4, 4, 20, b ? 19.8 : 20, s ? 0 : 1.1);
  const seal = C(16.5, 17, 2.15);
  icon({ name: 'certificate', src: 'own', keys: 'certificate, award, document, diploma, credential, seal, school, achievement', parts: [
    { line: paper, body: paper, solid: box(3.5, 3.5, 20.5, 20.5, 1.1) + C(16.5, 17, 2.8), cuts: [{ d: box(5.8,7,18.2,9) }, { d: box(5.8,10,15,12) }, { d: C(16.5,17,1.2) }] },
    { line: L([6.5, 8], [17.5, 8]), solid: box(6, 7.25, 18, 8.75), tone: 2, tones: ['duotone'] },
    { line: L([6.5, 11], [14, 11]), solid: box(6, 10.25, 14.75, 11.75) },
    { line: seal, body: seal, solid: C(16.5, 17, 2.8), tone: 2, tones: ['duotone'] },
    { line: P([[15.4,19],[15.1,22],[16.5,21],[17.9,22],[17.6,19]], .3), solid: P([[14.9,18.5],[14.5,22],[16.5,20.9],[18.5,22],[18.1,18.5]], .3), tone: 2 }
  ] });
}
{
  const shield = s => s ? P([[12,2.5],[20,5.5],[19,13.5],[16,18],[12,21],[8,18],[5,13.5],[4,5.5]]) : P([[12,2.75],[19.5,5.8],[18.7,13.2],[15.8,17.5],[12,20.5],[8.2,17.5],[5.3,13.2],[4.5,5.8]], 1.2);
  const ribbon = P([[8.5,16],[8,22],[12,19.5],[16,22],[15.5,16]], .4);
  icon({ name: 'badge', src: 'own', keys: 'badge, award, shield, emblem, honor, medal, school, identity', parts: [
    { line: shield, body: shield, solid: shield(true) },
    { line: P([[8,10],[10.3,12.3],[15.8,7.8]], .1, false), solid: P([[7.2,9.5],[10.1,12.5],[16.7,6.9],[15.2,5.8],[10.2,10.4],[8.7,8.5]], .1), tone: 2, tones: ['duotone'] },
    { line: ribbon, body: ribbon, solid: ribbon, tone: 2, tones: ['duotone'] }
  ] });
}
{
  const sheet = (s,b) => box(b?4:3.5, 3.5, 20.5, b?20:20.5, s?0:1.1);
  icon({ name: 'report', src: 'own', keys: 'report, document, analytics, chart, data, summary, paper, office', parts: [
    { line: sheet, body: sheet, solid: box(3,3,21,21,1.2) },
    { line: L([6,7],[11,7]), solid: box(5.5,6.25,12,7.75), tone: 2 },
    { line: L([6,10],[10,10]), solid: box(5.5,9.25,10.75,10.75) },
    { line: P([[6,17],[9,14],[11.5,15.5],[15,11],[18,12]], .1, false), solid: P([[5.7,17.8],[8.9,14.9],[11.4,16.3],[15.2,11.8],[18.3,13],[18.7,11],[14.8,9.9],[11.1,13.7],[8.7,12.4],[5,16.8]], .1), tone: 2, tones: ['duotone'] }
  ] });
}
{
  const front = (s,b) => box(b?3.5:3, 3.5, b?20.5:21, 20.5, s?0:1.1);
  const fold = P([[15.5,3.5],[20.5,8.5],[15.5,8.5]], .1);
  icon({ name: 'newspaper', src: 'own', keys: 'newspaper, news, press, paper, headline, article, print, column', parts: [
    { line: front, body: front, solid: box(2.5,2.5,21.5,21.5,1.2) },
    { line: fold, solid: fold, tone: 2 },
    { line: box(5,6,12,10, .5), body: box(5,6,12,10,1), solid: box(5,6,12,10,0), tone: 2 },
    { line: L([14.5,7],[18,7]), solid: box(14,6.25,18.5,7.75) },
    { line: L([5,13],[19,13]), solid: box(4.5,12.5,19.5,13.5) }
  ] });
}
{
  const cover = (s,b) => box(b?4:3.5, 3, 20.5, b?21:21, s?0:1.1);
  icon({ name: 'magazine', src: 'own', keys: 'magazine, cover, publication, journal, issue, article, print, reading', parts: [
    { line: cover, body: cover, solid: box(3,2,21,22,1.1) },
    { line: L([6,6],[17.5,6]), solid: box(5.5,5.25,18,6.75), tone: 2 },
    { line: P([[6,9],[18,9],[18,15],[6,15]], .4), body: P([[6,9],[18,9],[18,15],[6,15]], .4), solid: box(5.5,8.5,18.5,15.5), tone: 2 },
    { line: L([6,18],[17,18]), solid: box(5.5,17.25,17.5,18.75) }
  ] });
}
{
  const screen = (s,b) => box(b?4:3.5, 3.5, b?20:20.5, b?15.5:16, s?0:1.2);
  icon({ name: 'presentation', src: 'own', keys: 'presentation, slideshow, screen, projector, talk, meeting, chart, lecture', parts: [
    { line: screen, body: screen, solid: box(3,3,21,16.5,1.2) },
    { line: P([[6,12],[9,9],[12,11],[16.5,6.5]], .1, false), solid: P([[5.5,12.7],[8.8,10],[12,12.1],[17.2,6.9],[15.8,5.8],[11.9,10],[9,8.1],[4.5,11.7]], .1), tone: 2 },
    { line: L([12,16],[12,21]), solid: box(11.25,15.5,12.75,21) },
    { line: L([7,21],[17,21]), solid: box(6,20.25,18,21.75), tone: 2, tones: ['duotone'] }
  ] });
}
{
  const node = (x,y,w,h) => (s,b) => box(x,y,x+w,y+h,s?0:1);
  const top=node(8.5,3,7,4), left=node(2.75,16,6,5), right=node(15.25,16,6,5);
  icon({ name: 'org-chart', src: 'own', keys: 'organization, org chart, hierarchy, team, structure, reporting, diagram, office', parts: [
    { line: top, body: top, solid: box(8,2.5,16,7.5) },
    { line: L([12,7],[12,12],[5.75,12],[5.75,16]), solid: box(11.5,6.5,12.5,12.5)+box(5.25,11.5,12.75,12.5)+box(5.25,12,6.25,16.5), tone: 2 },
    { line: L([12,12],[18.25,12],[18.25,16]), solid: box(11.5,11.5,18.75,12.5)+box(17.75,12,18.75,16.5), tone: 2 },
    { line: left, body: left, solid: box(2.25,15.5,9,21.5), tone: 2 },
    { line: right, body: right, solid: box(15,15.5,21.75,21.5) }
  ] });
}
{
  const cal = (s,b) => box(b?3.5:3, 5, b?20.5:21, b?21:21.5, s?0:1.2);
  const bars = L([7,3],[7,8])+L([17,3],[17,8]);
  const base = [
    { line: cal, body: cal, solid: box(2.5,4.5,21.5,22,1.2) },
    { line: L([3.5,9],[20.5,9]), solid: box(3,8.5,21,9.5), tone: 2 },
    { line: bars, solid: box(6.25,2.5,7.75,8.5)+box(16.25,2.5,17.75,8.5) }
  ];
  icon({ name: 'calendar-plus', src: 'own', keys: 'calendar, date, schedule, add, create, event, planner, month', parts: [...base,
    { line: L([12,12.5],[12,19.5])+L([8.5,16],[15.5,16]), solid: box(11.25,12,12.75,20)+box(8,15.25,16,16.75), tone: 2 }
  ] });
}
{
  const cal = (s,b) => box(b?3.5:3, 5, b?20.5:21, b?21:21.5, s?0:1.2);
  const bars = L([7,3],[7,8])+L([17,3],[17,8]);
  icon({ name: 'calendar-x', src: 'own', keys: 'calendar, date, schedule, remove, cancel, event, planner, month', parts: [
    { line: cal, body: cal, solid: box(2.5,4.5,21.5,22,1.2) },
    { line: L([3.5,9],[20.5,9]), solid: box(3,8.5,21,9.5), tone: 2 },
    { line: bars, solid: box(6.25,2.5,7.75,8.5)+box(16.25,2.5,17.75,8.5) },
    { line: L([9,13],[15,19])+L([15,13],[9,19]), solid: P([[8,13],[9.1,12],[12,14.9],[14.9,12],[16,13],[13.1,16],[16,19],[14.9,20],[12,17.1],[9.1,20],[8,19],[10.9,16]], .1), tone: 2 }
  ] });
}
