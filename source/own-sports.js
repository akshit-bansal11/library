/* Sports and games: the ball, racket or piece itself, seams and patterns simplified. */
{
  const { n, join, add, R, E, qp, arc, path, band, shape, strong, S, dot, holesOf, marked, stroke, spot, blob } = kit;
  const v = (...p) => stroke(p, 1.2);
  const cv = (a, c, b, w = 1.2) => stroke(qp(a, c, b), w);
  const arcs = (x, y, r, a, b, w = 1.2) => stroke(arc(x, y, r, a, b), w);
  const item = (name, keys, d, marks = [], ...extra) => {
    const holes = holesOf(d, marks);
    add(name, keys,
      { line: d, body: d, tone: 1 }, { style: 'solid', solid: join(d, holes), tone: 1 }, { style: 'solid', solid: d, width: 1.5, tone: 1 },
      marks.map(m => m.line ? { line: m.line, tone: 2 } : m.fill ? { style: 'line', fill: m.fill, tone: 2 } : null),
      marks.length ? { style: 'solid', tone: 2, tones: ['duotone'], solid: holes, body: d, rim: 1.5 } : null, extra);
  };
  const more = d => [{ line: d, body: d, solid: d, tone: 2 }, { style: 'solid', solid: d, width: 1.5, tone: 2 }];
  const disc = (x, y, r) => C(x, y, r);
  const ball = (name, keys, ...marks) => item(name, keys, disc(12, 12, 9), marks);

  ball('football', 'football, soccer, ball, sport, match, goal', blob('M12 8.25L15.75 11L14.25 15.25H9.75L8.25 11Z'),
    v([12, 8.5], [12, 3.5]), v([15.5, 11], [20.25, 9.25]), v([14, 15], [17, 19.25]), v([10, 15], [7, 19.25]), v([8.5, 11], [3.75, 9.25]));
  item('american-football', 'american football, gridiron, nfl, ball, sport, touchdown',
    'M3.5 20.5C2 11 11 2 20.5 3.5C22 13 13 22 3.5 20.5Z',
    [v([9, 15], [15, 9]), v([9.25, 12.25], [11.75, 14.75]), v([11.25, 10.25], [13.75, 12.75]), cv([4.25, 13.5], [7, 17], [10.5, 19.75]), cv([13.5, 4.25], [17, 7], [19.75, 10.5])]);
  ball('basketball', 'basketball, ball, sport, hoop, court, nba', v([12, 3], [12, 21]), v([3, 12], [21, 12]),
    cv([5.5, 5.5], [11.5, 12], [5.5, 18.5]), cv([18.5, 5.5], [12.5, 12], [18.5, 18.5]));
  /* Three seams turn about the centre; in each field one more runs beside a seam, from seam to edge. */
  ball('volleyball', 'volleyball, ball, sport, beach, net, team',
    cv([12, 12], [9.5, 16.5], [12, 21]), cv([12, 12], [9.353, 7.585], [4.206, 7.5]), cv([12, 12], [17.147, 11.915], [19.794, 7.5]),
    cv([7.924, 8.261], [4.76, 12.8], [5.636, 18.364]), cv([17.276, 10.34], [14.927, 5.33], [9.671, 3.307]), cv([10.8, 17.399], [16.313, 17.87], [20.693, 14.329]));
  ball('tennis-ball', 'tennis, ball, sport, racquet, court, game',
    cv([5.25, 6], [11.5, 12], [5.25, 18]), cv([18.75, 6], [12.5, 12], [18.75, 18]));
  {
    const head = 'M14.25 2.75C18.5 2.75 21.25 5.5 21.25 9.75C21.25 13.5 17 16.5 12.5 15.25L8.75 11.5C7.5 7 10.5 2.75 14.25 2.75Z';
    add('tennis-racket', 'tennis, racket, racquet, sport, court, game',
      marked(head, head, v([11, 6.5], [17.5, 13]), v([14, 4.5], [19.5, 10]), v([17.5, 5], [11, 11.5]), v([19.5, 8], [14, 13.5])),
      S('M10.5 13.5L3.5 20.5', 2, 2.75), dot(disc(19, 19, 2.5)));
  }
  const shuttle = (cx, cy, s) => {
    const p = (x, y) => `${n(cx + x * s)} ${n(cy + y * s)}`;
    return {
      skirt: `M${p(-3, 2)}L${p(-7, -8)}Q${p(0, -11)} ${p(7, -8)}L${p(3, 2)}Z`,
      cork: `M${p(-3.5, 3)}H${n(cx + 3.5 * s)}C${p(3.5, 9)} ${p(-3.5, 9)} ${p(-3.5, 3)}Z`,
      ribs: [v([cx - 1.25 * s, cy], [cx - 3 * s, cy - 8.25 * s]), v([cx + 1.25 * s, cy], [cx + 3 * s, cy - 8.25 * s])]
    };
  };
  {
    const a = shuttle(12, 13.25, 1.05);
    item('shuttlecock', 'shuttlecock, badminton, birdie, feather, sport, game', a.skirt, a.ribs, more(a.cork));
    const head = E(8.5, 8, 5.75, 5.75);
    add('badminton', 'badminton, racket, shuttlecock, racquet, sport, game',
      marked(head, disc(8.5, 8, 6.5), v([6.5, 3], [6.5, 13]), v([10.5, 3], [10.5, 13]), v([3.5, 8], [13.5, 8])),
      S('M12.5 12L21 20.5', 2, 2.25), strong('M3 17L7 16L8 20Q4 23 3 17Z'));
  }
  add('table-tennis', 'table tennis, ping pong, paddle, bat, sport, game',
    shape('M10 2.75C14.5 2.75 17.5 6 17.5 10C17.5 13 16 15 13.5 16H6.5C4 15 2.75 13 2.75 10C2.75 6 5.5 2.75 10 2.75Z'),
    strong('M8 17.5H12V20Q12 21.5 10 21.5T8 20Z'), dot(disc(19, 17.5, 2.75)));
  add('cricket-bat', 'cricket, bat, sport, batting, wicket, game',
    shape('M11.5 7.5L16.5 12.5L8 21Q6.5 22 5 20.5L3.5 19Q2 17.5 3 16Z'), strong('M13.25 8.5L18.75 3L21 5.25L15.5 10.75Z'),
    { line: 'M12 12L6.5 17.5', tone: 2 }, { style: 'solid', tone: 2, tones: ['duotone'], solid: band([[12, 12], [6.5, 17.5]], 1.2) });
  ball('cricket-ball', 'cricket, ball, seam, sport, bowling, leather',
    cv([7.5, 4.5], [17.5, 10], [19.25, 17]), cv([4.75, 7], [14.5, 12.5], [16.5, 19.75]));
  add('wicket', 'wicket, stumps, cricket, bails, sport, out',
    [6, 12, 18].map(x => S(`M${x} 6.5V20`, 2, 2.25)), S('M4.5 3.25H10.5M13.5 3.25H19.5', 2, 2), S('M3 21.25H21', 1, 1.75),
    { tones: ['duotone'], body: R(6, 6, 18, 20, 1) });
  ball('baseball', 'baseball, softball, ball, sport, stitches, pitch',
    cv([5.5, 5.5], [10.5, 12], [5.5, 18.5]), cv([18.5, 5.5], [13.5, 12], [18.5, 18.5]),
    v([7, 9.5], [9.75, 9]), v([7.75, 14.5], [10.25, 15]), v([17, 9.5], [14.25, 9]), v([16.25, 14.5], [13.75, 15]));
  add('baseball-bat', 'baseball, bat, slugger, sport, swing, game',
    shape('M16 3Q19 1.75 21 3.75T21 8L11 16.5L7.5 13Z'), S('M9 15L4 20', 2, 2.25), dot(disc(3.75, 20.25, 2)),
    dot(disc(18, 17.5, 3)));
  item('baseball-glove', 'baseball, glove, mitt, catch, fielder, sport',
    'M7.5 21.5L5 17Q2 13 3 9.5Q4 8 5.5 9L8 12.5V5Q8 3 9.75 3T11.5 5V4.5Q11.5 2.5 13.25 2.5T15 4.5V5.5Q15 3.75 16.75 3.75T18.5 5.75V7.5Q19 6 20.25 6.5T21.25 8.5V14Q21 19 17.5 21.5Z',
    [v([11.5, 5], [11.5, 10]), v([15, 5.5], [15, 10]), v([18.5, 7.5], [18.25, 11]), cv([8, 12.5], [10, 17], [16, 15])]);
  add('golf', 'golf, club, ball, tee, sport, course',
    S('M17.5 2.75L9 18', 2, 1.75), strong('M9.75 16.5L8.5 20.5Q7.5 22 5 21.25T3.25 18.75Q4 17 6.5 17Z'),
    shape(disc(17, 16.5, 3), disc(17, 16.5, 3.5)), S('M17 19.75V21.5M14.5 19.75H19.5', 2, 1.5));
  add('golf-flag', 'golf, flag, hole, pin, course, green',
    S('M9 2.75V18.5', 2, 2), strong('M10 3L19.5 6.5L10 10.5Z'), shape(E(12, 19, 9.25, 2.5), E(12, 19, 10, 3.25)));
  add('hockey-stick', 'hockey, stick, field hockey, ball, sport, game',
    S('M15.5 2.75L8.5 17.5Q7 20.5 4.75 19T4 15.5', 2, 3), shape(disc(17.5, 18, 2.75), disc(17.5, 18, 3.5)),
    { tones: ['duotone'], body: disc(6.5, 17, 4) });
  add('ice-hockey', 'ice hockey, puck, stick, rink, winter, sport',
    S('M7.5 2.75L14 18Q15 20 17 20H21.25', 2, 3),
    shape('M2.5 16.5C2.5 14 11 14 11 16.5V19C11 21.5 2.5 21.5 2.5 19Z'), { line: 'M2.5 16.5C2.5 19 11 19 11 16.5', tone: 2 },
    { style: 'solid', tone: 2, tones: ['duotone'], solid: E(6.75, 16.5, 4.25, 1.9) });
  item('rugby', 'rugby, ball, union, league, sport, try', 'M4 20C1.5 14 8 3.5 20 4C22.5 10 16 20.5 4 20Z',
    [cv([4.5, 19.5], [8, 8], [19.5, 4.5]), v([9.25, 10.25], [11.75, 12.75]), v([11.75, 8.25], [14.25, 10.75]), v([7.75, 13.25], [10.25, 15.75])]);
  add('bowling', 'bowling, pin, ball, alley, strike, sport',
    marked('M7.5 2.75C10 2.75 10.75 4.5 10.5 6.5Q10 8.5 10.5 10C13 13.5 13 18 11 21.25H4C2 18 2 13.5 4.5 10Q5 8.5 4.5 6.5C4.25 4.5 5 2.75 7.5 2.75Z',
      'M7.5 2.75C10 2.75 10.75 4.5 10.5 6.5Q10 8.5 10.5 10C13 13.5 13 18 11 21.25H4C2 18 2 13.5 4.5 10Q5 8.5 4.5 6.5C4.25 4.5 5 2.75 7.5 2.75Z', v([5, 9], [10, 9])),
    strong(disc(17.25, 17, 4.25), disc(17.25, 17, 4.75)));
  {
    const eight = disc(12, 10.25, 1.75) + disc(12, 14, 2.1);
    add('billiards', 'billiards, pool, snooker, eight ball, cue, game',
      { line: disc(12, 12, 9.25), body: disc(12, 12, 9.25), solid: disc(12, 12, 10) + disc(12, 12, 6), tone: 1 },
      { line: disc(12, 12, 5.25), tone: 1 }, { line: (s, b) => b ? disc(12, 10.5, 1) + disc(12, 13.75, 1.25) : disc(12, 10.75, 1.25) + disc(12, 13.5, 1.5), tone: 2 },
      { style: 'solid', tone: 2, solid: eight });
  }
  add('darts-board', 'darts, dartboard, target, aim, bullseye, game',
    marked(disc(12, 12, 9.25), disc(12, 12, 10), { line: disc(12, 12, 5), hole: disc(12, 12, 5.75) + disc(12, 12, 4.25) },
      v([12, 2.75], [12, 6]), v([12, 18], [12, 21.25]), v([2.75, 12], [6, 12]), v([18, 12], [21.25, 12])),
    dot(disc(12, 12, 1.75)));
  add('archery', 'archery, bow, arrow, target, aim, sport',
    S('M6 2.75Q19.5 5 19.5 12T6 21.25', 1, 2.25), S('M6 2.75V21.25', 1, 1.25), S('M2.75 12H19', 2, 2), strong('M17 8.75L21.25 12L17 15.25Z'),
    S('M2.75 9.5L5 12L2.75 14.5', 2, 1.5), { tones: ['duotone'], body: 'M6 2.75Q19.5 5 19.5 12T6 21.25Z', solid: 'M6 3.5Q17.5 6 17.5 12T6 20.5Z' });
  item('boxing-glove', 'boxing, glove, fight, punch, sport, boxer',
    'M7 16.5C4 14.5 3 11 3.5 8C4 4.5 7 2.75 11 2.75H14C18 2.75 20.5 5.5 20.5 9.5C20.5 12.5 19 15 17 16.5V21.25H7Z',
    [v([7, 17], [17, 17]), cv([8, 7], [8, 12.5], [13, 12.25]), cv([13, 12.25], [16, 11.5], [15, 8.5])]);
  add('martial-arts', 'martial arts, karate, judo, black belt, kick, taekwondo',
    shape(disc(7.5, 5.5, 2.25), disc(7.5, 5.5, 2.75)), S('M8 9.5L10.5 14M9 10.5L5 12.5L4 9.5M9 10.5L12.5 10', 1, 2.5),
    S('M10.5 14L9 21.25M10.5 14L15.5 12L21.25 7', 2, 2.5));
  add('fencing', 'fencing, sword, foil, epee, duel, sport',
    S('M8.5 15.5L20.5 3.5M15.5 15.5L3.5 3.5', 2, 1.75), S('M6 12.5Q6.5 17.5 11.5 18M18 12.5Q17.5 17.5 12.5 18', 1, 2.25),
    S('M8 16L3.5 20.5M16 16L20.5 20.5', 2, 2.5), { tones: ['duotone'], body: disc(12, 11.5, 5) });
  const water = y => `M2.5 ${y}Q4.75 ${y - 2} 7.25 ${y}T12 ${y}T16.75 ${y}T21.5 ${y}`;
  add('swimming', 'swimming, swim, swimmer, pool, water, sport',
    shape(disc(16.5, 9, 2.25), disc(16.5, 9, 2.75)), S('M3.5 11L8.5 6.5Q10 5.5 11.25 7L14 12L10 14.5', 1, 2.5), S(water(17) + water(21), 2, 1.75));
  item('diving-mask', 'diving, mask, snorkel, scuba, swim, goggles',
    'M3 7.5Q3 5.5 5 5.5H16Q18 5.5 18 7.5V12Q18 16.5 14 16.5Q12 16.5 11.5 14.5H9.5Q9 16.5 7 16.5Q3 16.5 3 12Z',
    [v([5.5, 9], [15.5, 9])], S('M21.25 2.75V15.5Q21.25 20.5 16.5 20.5H12', 2, 2.25));
  add('surfing', 'surfing, surfboard, surf, wave, beach, sport',
    marked('M19.5 2.75C21 8 17 15 7.5 18.5C6 10 11 4 19.5 2.75Z', 'M20.25 2C22 8.5 18 16 6.75 19.5C5 10 10.5 3 20.25 2Z', v([18, 4.5], [9, 16])),
    S(water(20.75), 2, 1.75));
  add('ski', 'ski, skis, skiing, winter, snow, poles',
    S('M3.5 6Q3.5 3 6 4.5L18.5 20.5M20.5 6Q20.5 3 18 4.5L5.5 20.5', 2, 2.25), S('M8.5 12.5L12 17M15.5 12.5L12 17', 1, 1.25),
    { tones: ['duotone'], body: disc(12, 12.5, 6) });
  item('snowboard', 'snowboard, snowboarding, board, winter, snow, sport',
    'M15 3.75Q18 1.25 20.5 3.5T20.25 9L9 20.25Q6 22.75 3.5 20.5T3.75 15Z', [v([8, 12.5], [11.5, 16]), v([12.5, 8], [16, 11.5])]);
  item('ice-skate', 'ice skate, skating, rink, winter, blade, sport',
    'M5 2.75H12V8.5Q13 11 17 12Q20.5 13 20.5 16.5H5Z', [v([9, 5.5], [12, 5.5]), v([9, 8.5], [12, 8.5])],
    S('M7.5 17V20M17.5 17V20', 2, 1.75), S('M3.5 20.5H19Q21.5 20.5 21.5 18.5', 2, 1.75));
  item('roller-skate', 'roller skate, skating, rink, wheels, retro, sport',
    'M5 2.75H12V8.5Q13 11 17 11.5Q20.5 12.5 20.5 15.5H5Z', [v([9, 5.5], [12, 5.5]), v([9, 8.5], [12, 8.5])],
    [8, 17.5].map(x => strong(disc(x, 19, 2.25), disc(x, 19, 2.75))));
  add('climbing', 'climbing, climb, mountaineering, bouldering, rock, sport',
    shape('M21.5 2.75V21.25H14.5L17 15L15.5 11L18 7L17.5 2.75Z'), shape(disc(9.5, 7.5, 2.25), disc(9.5, 7.5, 2.75)),
    S('M10.5 11.5L9 15M10.5 11L13 8.5L16 4.5M10 12L6 11.5L4.5 8M9 15L13.5 15.5L15.5 18M9 15L6.5 18.5L7 21.25', 2, 2));
  add('hiking', 'hiking, hike, trek, backpack, walking, trail',
    shape(disc(12.5, 4, 2), disc(12.5, 4, 2.5)), S('M11.5 8.5L11 14L14 17L15 21.5M11 14L9.5 17.5L7 21.25M11.5 9L14.5 12H18', 2, 2.5),
    strong('M9 7.5Q5.5 7.5 5.5 11T8 14.5Z'), S('M18.5 10V21.25', 1, 1.75));
  add('dumbbell', 'dumbbell, weight, gym, fitness, exercise, strength',
    [R(5, 5.5, 8.5, 18.5, 1.25), R(15.5, 5.5, 19, 18.5, 1.25)].map(d => more(d)), S('M9 12H15', 1, 2.5), S('M2.5 9V15M21.5 9V15', 1, 2.25),
    { tones: ['duotone'], body: R(5, 5.5, 19, 18.5, 2) });
  add('barbell', 'barbell, weightlifting, gym, bench press, powerlifting, fitness',
    S('M2 12H22', 1, 2), [R(4.5, 5, 7.25, 19, 1), R(16.75, 5, 19.5, 19, 1)].map(d => more(d)), S('M9.75 8.5V15.5M14.25 8.5V15.5', 2, 1.75),
    { tones: ['duotone'], body: R(4.5, 5, 19.5, 19, 2) });
  add('kettlebell', 'kettlebell, weight, gym, fitness, crossfit, strength',
    shape('M8 10.5H16Q19.5 13.5 19.5 16.5Q19.5 19.5 17.5 21.25H6.5Q4.5 19.5 4.5 16.5Q4.5 13.5 8 10.5Z'),
    S('M8.5 10L7.5 6Q7.25 3 10.5 3H13.5Q16.75 3 16.5 6L15.5 10', 2, 2.5));
  add('treadmill', 'treadmill, running machine, gym, cardio, fitness, jogging',
    shape(disc(10, 4.25, 2), disc(10, 4.25, 2.5)), S('M10 8.5L9.5 12.5L12.5 14L12 17M9.5 12.5L7.5 15.5L4.5 15M10 9L13 11', 1, 2),
    S('M2.75 19.5H18.5', 2, 3), S('M19 19.5L17.5 7.5L14.5 6.5', 2, 2));
  {
    /* Two slanted handles; the rope crosses itself once, like a ribbon. */
    /* the rope leaves each handle on its rounded or flat end */
    const rope = s => { const [x, y] = s ? [6.34, 9.14] : [6.67, 9.88]; return `M${x} ${y}C7.25 14.5 16.5 15.5 16 19C15.5 22.75 8.5 22.75 8 19C7.5 15.5 16.75 14.5 ${24 - x} ${y}`; };
    add('jump-rope', 'jump rope, skipping, cardio, fitness, exercise, boxing', S(rope, 1, 1.75),
      [[[4.25, 4], [6, 8.4]], [[19.75, 4], [18, 8.4]]].map(l => more(band(l, 3.25))));
  }
  item('whistle', 'whistle, referee, coach, sport, signal, foul',
    'M2.75 8H14Q21.25 8 21.25 14.25T14.75 20.5Q9 20.5 8.25 13H2.75Z', [blob(disc(14.75, 14.25, 2.5)), v([8, 8], [8, 11])],
    S('M14.5 5V2.75M18 5.75L19.5 3.75M11 5.75L9.5 3.75', 2, 1.75));
  item('medal', 'medal, award, winner, prize, achievement, first', disc(12, 15.25, 6),
    [blob('M12 11.75L13 14H15.5L13.5 15.75L14.25 18.5L12 17L9.75 18.5L10.5 15.75L8.5 14H11Z')],
    more('M5.5 2.75H9.75L12 7.25L14.25 2.75H18.5L15 8.5Q12 7.25 9 8.5Z'));
  item('trophy', 'trophy, cup, winner, award, champion, prize', 'M7 3H17V9Q17 14 12 14T7 9Z', [v([12, 6], [12, 10.5])],
    S('M6.5 5H3.5Q3 10.5 8 11.5M17.5 5H20.5Q21 10.5 16 11.5M12 14.5V18', 1, 2), more(R(7, 18.5, 17, 21.25, .75)(false)));
  item('podium', 'podium, winners, ranking, leaderboard, first place, ceremony',
    'M2.75 13H8.75V8H15.25V15H21.25V21.25H2.75Z', [v([8.75, 13], [8.75, 21.5]), v([15.25, 15], [15.25, 21.5])],
    dot('M12 1.5L12.9 3.4L15 3.7L13.5 5.1L13.9 7.1L12 6.1L10.1 7.1L10.5 5.1L9 3.7L11.1 3.4Z'));
  add('racing-flag', 'racing, flag, chequered, finish, race, motorsport',
    S('M4 2.75V21.25', 2, 2), shape('M5.5 4H20.5V15H5.5Z', 'M5 3H21.5V16H5ZM5.5 4h5v5.5h-5ZM15.5 4h5v5.5h-5ZM10.5 9.5h5v5.5h-5Z'),
    { style: 'line', fill: 'M5.5 4h5v5.5h-5ZM15.5 4h5v5.5h-5ZM10.5 9.5h5v5.5h-5Z', tone: 2 },
    { style: 'solid', tone: 2, tones: ['duotone'], solid: 'M5.5 4h5v5.5h-5ZM15.5 4h5v5.5h-5ZM10.5 9.5h5v5.5h-5Z' });
  /* Chess pieces stand on one base. */
  const base = 'M5.5 18H18.5L19.5 21.25H4.5Z';
  const piece = (what, keys, d, marks, ...extra) => item('chess-' + what, 'chess, ' + what + ', piece, ' + keys, d, marks, more(base), extra);
  piece('king', 'royal, game, strategy', 'M8 16.5L6 10Q8 7.5 12 9.5Q16 7.5 18 10L16 16.5Z', [], S('M12 2V9M9.5 4.5H14.5', 2, 2));
  piece('queen', 'royal, game, strategy', 'M8 16.5L4.5 6.5L9 10.5L12 4.5L15 10.5L19.5 6.5L16 16.5Z', [], dot(disc(12, 3, 1.4)), dot(disc(4.25, 5, 1.4)), dot(disc(19.75, 5, 1.4)));
  piece('rook', 'castle, game, strategy', 'M6 3H9V5.5H10.5V3H13.5V5.5H15V3H18V8.5L16 10L16.75 16.5H7.25L8 10L6 8.5Z', []);
  piece('bishop', 'mitre, game, strategy', 'M12 5C16 7.5 16.5 11 15 13.5L16 16.5H8L9 13.5C7.5 11 8 7.5 12 5Z', [v([14, 7.5], [11, 11.5])], dot(disc(12, 3, 1.5)));
  piece('knight', 'horse, game, strategy', 'M7.5 16.5C8 13 11 12.5 11 10.5L7 12.5L4.5 10.5L9 5.5L9.5 2.75L12 4.5C17 5 19 10 17.5 16.5Z', [spot(10.75, 7.75, 1)]);
  piece('pawn', 'soldier, game, strategy', 'M9.5 10.5H14.5C14.5 13 15.5 15 16.5 16.5H7.5C8.5 15 9.5 13 9.5 10.5Z', [], more(disc(12, 6.25, 3)));
  /* Suits of cards. */
  const suit = (name, keys, d, ...extra) => item('card-' + name, 'card, ' + name + ', suit, ' + keys, d, [], extra);
  const stem = 'M10.75 14.5H13.25Q13.5 19 15.5 21.25H8.5Q10.5 19 10.75 14.5Z';
  suit('spade', 'poker, deck, playing cards', 'M12 2.75C15 7 20.5 9 20.5 13.5C20.5 18 14.5 18.5 12 15C9.5 18.5 3.5 18 3.5 13.5C3.5 9 9 7 12 2.75Z', more(stem));
  suit('heart', 'poker, love, playing cards', 'M12 21C8 17.5 3 14 3 8.75C3 5.5 5.25 3.5 8 3.5Q10.75 3.5 12 6Q13.25 3.5 16 3.5C18.75 3.5 21 5.5 21 8.75C21 14 16 17.5 12 21Z',
    { line: 'M6.5 8.5Q6.75 6.75 8.5 6.5', tone: 2 }, { style: 'solid', tone: 2, tones: ['duotone'], solid: band(qp([6.5, 9], [6.5, 6.5], [9, 6.5]), 1.4) });
  suit('diamond', 'poker, rhombus, playing cards', 'M12 3.25Q15.5 8.5 19.5 12Q15.5 15.5 12 20.75Q8.5 15.5 4.5 12Q8.5 8.5 12 3.25Z',
    { line: 'M12 7L15 12', tone: 2 }, { style: 'solid', tone: 2, tones: ['duotone'], solid: band([[12, 7], [15, 12]], 1.4) });
  {
    const club = 'M12 2.75C17 2.75 17.5 8 15.25 9.5C19 8 21.5 10.5 21.5 13.5C21.5 18 15 19 13 14.5H11C9 19 2.5 18 2.5 13.5C2.5 10.5 5 8 8.75 9.5C6.5 8 7 2.75 12 2.75Z';
    suit('club', 'poker, clover, playing cards', club, more(stem));
  }
  add('playing-cards', 'playing cards, deck, poker, game, ace, casino',
    shape('M3 6L11 3.5L12 6H9Q7.5 6 7.5 8V17.5Z'), marked(R(9, 6.5, 21, 21.25, 2), R(8.25, 5.75, 21.75, 22, 2.75),
      blob('M15 9.75C16.5 11.75 18.75 12.75 18.75 14.75Q18.5 17.25 16 16.25L17 18.5H13L14 16.25Q11.5 17.25 11.25 14.75C11.25 12.75 13.5 11.75 15 9.75Z')));
  item('dominoes', 'domino, dominoes, tile, game, dots, pieces', R(6, 2.5, 18, 21.5, 2)(false),
    [v([6, 12], [18, 12]), spot(9.25, 5.75, 1.2), spot(14.75, 8.75, 1.2), spot(9.25, 15, 1.2), spot(14.75, 15, 1.2), spot(9.25, 18.5, 1.2), spot(14.75, 18.5, 1.2)]);
  item('puzzle', 'puzzle, jigsaw, piece, game, plugin, solve',
    'M4 7H9C8 5 8.5 2.75 11 2.75S14 5 13 7H17V11C19 10 21.25 10.5 21.25 13S19 16 17 15V21.25H4V15.5C6.5 16.5 8.5 15.5 8.5 13.5S6.5 10.5 4 11.5Z');
  item('rubiks-cube', 'rubiks cube, puzzle, twist, game, solve, colours', 'M12 2.5L20.5 7.25V16.75L12 21.5L3.5 16.75V7.25Z',
    [v([3.5, 7.25], [12, 12], [20.5, 7.25]), v([12, 12], [12, 21.5]), v([7.75, 9.75], [7.75, 19]), v([16.25, 9.75], [16.25, 19]), v([7.75, 5], [16.25, 9.75]), v([16.25, 5], [7.75, 9.75])]);
  add('kite', 'kite, fly, wind, toy, summer, play',
    marked('M15 2.75L21 8.75L12.5 17.25L6.5 11.25Z', 'M15 2.75L21 8.75L12.5 17.25L6.5 11.25Z', v([15, 3], [12.5, 17]), v([7, 11.25], [20.5, 8.75])),
    S('M12 17.75Q11 21 7.5 19.5T3 21', 2, 1.5));
  add('yo-yo', 'yoyo, yo-yo, toy, string, spin, play',
    shape(disc(12, 14.5, 6.75), disc(12, 14.5, 7.5) + disc(12, 14.5, 3.5) + disc(12, 14.5, 2)), { line: disc(12, 14.5, 2.5), tone: 2 },
    { style: 'solid', tone: 2, tones: ['duotone'], solid: disc(12, 14.5, 2) }, S('M12 14.5V3.5', 2, 1.25), { line: disc(13.75, 3.5, 1.75), solid: disc(13.75, 3.5, 1.75), width: 1.25, tone: 2 });
  item('teddy-bear', 'teddy bear, toy, plush, child, soft, cuddle',
    'M8.5 4.5Q12 2.75 15.5 4.5C16 2 20.5 2.5 20.5 5.5Q20.5 7.25 18.75 8.25Q20.5 12 19.25 15.5C21.5 16.5 22 20.5 19 21.25Q16.5 21.75 15.5 20H8.5Q7.5 21.75 5 21.25C2 20.5 2.5 16.5 4.75 15.5Q3.5 12 5.25 8.25Q3.5 7.25 3.5 5.5C3.5 2.5 8 2 8.5 4.5Z',
    [spot(9.25, 9, 1.1), spot(14.75, 9, 1.1), blob(disc(12, 12.75, 2))]);
  const bal = (x, y, rx, ry) => E(x, y, rx, ry);
  add('balloon', 'balloon, party, birthday, celebrate, float, air',
    shape(bal(12, 9, 6.25, 6.75), bal(12, 9, 7, 7.5)), strong('M10.5 18.25L12 16.25L13.5 18.25Z'), S('M12 18.5Q9.5 20 12 21.75', 2, 1.25),
    { line: 'M8.75 8.5Q9 6 11 5', tone: 2 }, { style: 'solid', tone: 2, tones: ['duotone'], solid: band(qp([8.5, 9], [8.5, 5.5], [11.5, 4.75]), 1.4) });
  add('balloons', 'balloons, party, birthday, celebration, festive, bunch',
    shape(bal(7.5, 8.5, 4.75, 5.5), bal(7.5, 8.5, 5.25, 6)), strong(bal(17, 7, 4.25, 5), bal(17, 7, 4.75, 5.5)),
    S('M7.5 14.5Q8 18 12 21.5M17 12.5Q16.5 17.5 12 21.5', 2, 1.25));
  add('slide-toy', 'slide, playground, park, child, play, fun',
    S('M3.5 21.25V5.5M8.5 21.25V5.5M3.5 10H8.5M3.5 14.5H8.5M3.5 19H8.5', 1, 1.75), S('M3.5 5.5Q6 3 8.5 5.5C13 9 13 19 21.25 19', 2, 2.75),
    { tones: ['duotone'], body: R(3.5, 5.5, 8.5, 21.25, 1) });
  add('swing', 'swing, playground, park, child, play, garden',
    S('M2.5 21.25L6 3H18L21.5 21.25', 1, 2), S('M9.5 3.5V15M14.5 3.5V15', 2, 1.25), strong(R(7.5, 15, 16.5, 17.5, 1)),
    { tones: ['duotone'], body: R(9.5, 3, 14.5, 15, 0) });
  add('toy-blocks', 'toy blocks, building blocks, cubes, children, play, kids',
    marked(R(2.75, 13, 11, 21.25, 1), R(2, 12.25, 11.5, 22, 1.5), spot(6.9, 17.1, 1.75)),
    marked(R(13, 13, 21.25, 21.25, 1), R(12.5, 12.25, 22, 22, 1.5), blob('M17.1 14.75L19.5 19H14.75Z')),
    strong('M12 3.25L16.5 10.5H7.5Z'));
  item('joystick', 'joystick, controller, arcade, game, gaming, retro', R(3.25, 15, 20.75, 21.25, 2)(false),
    [spot(16.5, 18.25, 1.4)], S('M10 15V8', 1, 2.25), more(disc(10, 6, 3.25)));
  item('arcade', 'arcade, machine, cabinet, video game, retro, play', 'M5.5 2.75H18.5V9L16.5 12L18.5 15V21.25H5.5V15L7.5 12L5.5 9Z',
    [blob(R(8, 5, 16, 9.5, .75)()), v([9, 13.5], [12, 13.5]), spot(15, 13.5, 1)]);
}
