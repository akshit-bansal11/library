/* People: one shared head and shoulders and one standing figure; trades are told apart by hat, tool or clothing. */
{
  const { n, join, add, R, Q, D, E, qp, path, band, shape, strong, S, dot, marked, stroke, spot, blob } = kit;
  const dome = (x, y, w, Y) => `M${n(x - w)} ${Y}V${n(y + 3.25)}C${n(x - w)} ${n(y + 1)} ${n(x - w * .6)} ${y} ${x} ${y}C${n(x + w * .6)} ${y} ${n(x + w)} ${n(y + 1)} ${n(x + w)} ${n(y + 3.25)}V${Y}Z`;
  const head = (x, y, r, tone = 1) => shape(C(x, y, r), C(x, y, r + .75), tone);
  const body = (x, y, w, Y, tone = 1) => shape(dome(x, y, w, Y), dome(x, y - .6, w + .75, Y + .5), tone);
  const bust = (x, hy, r, y, w, Y = 21, tone = 1) => [head(x, hy, r, tone), body(x, y, w, Y, tone === 1 ? 2 : 1)];

  /* A person with a sign beside. */
  const withSign = (what, keys, d) => add('user-' + what, 'user, person, account, ' + keys, bust(9, 7.25, 3.75, 14, 6.75), S(d, 2, 2.25));
  withSign('plus', 'add, invite, new, signup, member', 'M18.75 7.25V13.75M15.5 10.5H22');
  withSign('minus', 'remove, delete, unfollow, kick, member', 'M15.5 10.5H22.25');
  withSign('check', 'verified, approved, confirmed, done, member', 'M15.25 10.5L17.75 13L22.25 8.5');
  withSign('x', 'block, remove, deny, banned, member', 'M16.25 7.75L21.75 13.25M21.75 7.75L16.25 13.25');
  {
    const inner = 'M5.75 19C6.5 16 9 14.5 12 14.5S17.5 16 18.25 19';
    add('user-circle', 'user, person, account, profile, avatar, login, circle',
      marked(C(12, 12, 9.25), C(12, 12, 10.25), blob(C(12, 9.5, 3)),
        { line: inner, hole: 'M5.25 18.75C6.25 15.25 9 13.75 12 13.75S17.75 15.25 18.75 18.75Q16 20.5 12 20.5T5.25 18.75Z' }));
  }
  add('users', 'users, people, team, group, members, accounts', bust(9, 7.5, 3.75, 14.25, 6.5),
    S('M15.5 4C17.5 4.25 19 5.75 19 7.5S17.5 10.75 15.5 11M18 14.5C20.25 15.25 21.75 17 21.75 19.25V21', 1, 2.25));
  add('users-three', 'users, people, team, group, crowd, three, members', bust(12, 7.5, 3.5, 14, 5.25),
    [4, 20].map(x => [head(x, 10, 2), S(x < 12 ? 'M1.75 20.5V18.5Q2 15.75 4.75 15.25' : 'M22.25 20.5V18.5Q22 15.75 19.25 15.25', 1, 2.25)]));
  add('family', 'family, parents, child, household, people, home', bust(5, 5.5, 2.5, 10.5, 2.75, 20.5), bust(19, 5.5, 2.5, 10.5, 2.75, 20.5),
    head(12, 11.75, 1.75, 2), body(12, 15.75, 2.25, 21.25, 2));
  {
    const curl = 'M12 5.25C12 3 13 2 14.5 2.25Q16 2.75 15.25 4';
    add('baby', 'baby, infant, newborn, child, kid, nursery', marked(C(12, 13, 7.75), C(12, 13, 8.75),
      spot(9, 11.75), spot(15, 11.75), blob(C(12, 16.25, 2))),
      strong(C(3.25, 13, 1.25), C(3.25, 13, 1.9)), strong(C(20.75, 13, 1.25), C(20.75, 13, 1.9)), S(curl, 2, 2));
  }
  add('child', 'child, kid, boy, girl, young, school', head(12, 6.25, 3.5),
    shape('M9.25 11.75H14.75Q16.75 11.75 16.75 13.75V17H14.75V21.25H12.75V18H11.25V21.25H9.25V17H7.25V13.75Q7.25 11.75 9.25 11.75Z'));
  add('man', 'man, male, person, gentleman, restroom, toilet', head(12, 4.5, 2.5),
    shape('M8.5 8.75H15.5Q18 8.75 18 11.25V15.25H15.75V21.5H12.75V16H11.25V21.5H8.25V15.25H6V11.25Q6 8.75 8.5 8.75Z'));
  add('woman', 'woman, female, person, lady, restroom, toilet', head(12, 4.5, 2.5),
    shape('M9.25 8.75H14.75L18.75 17H15V21.5H12.75V17H11.25V21.5H9V17H5.25Z'));
  add('elder', 'elder, old, senior, grandparent, cane, aged', head(12.5, 4.75, 2.5),
    S('M10 9.25C8 11 7.5 13 8 15.5L7 21.25M8.25 15.25L11.5 17.5L12 21.25', 1, 2.75), S('M10 10.25L12.5 13H16', 2, 2.25),
    S('M16.75 21.25V13Q16.75 11 18.5 11T20.25 13', 2, 1.75));
  add('couple', 'couple, partners, pair, relationship, two, love',
    head(6.5, 4.75, 2.25), shape('M4.25 8.5H8.75Q11 8.5 11 10.75V14.75H9.25V21.25H7V16H6V21.25H3.75V14.75H2V10.75Q2 8.5 4.25 8.5Z'),
    head(17.25, 4.75, 2.25, 2), strong('M15.5 8.5H19L21.25 16.5H19.5V21.25H18V16.5H16.5V21.25H15V16.5H13.25Z'));
  add('pregnant', 'pregnant, pregnancy, mother, expecting, maternity, baby', head(10.5, 4.5, 2.5),
    shape('M8.75 8.5H11.25Q13.5 9 14 11.25C17 12 18.25 13.75 18 15.5Q17.5 18 14 18V21.5H11.25V18H9.75V21.5H7V11Q7 8.75 8.75 8.5Z'),
    { tone: 2, line: C(13.75, 14.75, 1.25), solid: C(13.75, 14.75, 1.5), tones: ['duotone'] });

  /* Figures in motion: a head and thick limbs; the legs are the strong part. */
  const figure = (name, keys, hx, hy, upper, legs, ...more) =>
    add(name, keys, head(hx, hy, 2, 2), S(upper, 1, 2.5), S(legs, 2, 2.5), more);
  figure('walk', 'walk, walking, pedestrian, person, stroll, steps', 13, 4,
    'M12.25 8.25L11 14M12.25 8.75L15.25 11.5L18 12M11.75 9L8.75 10.75L8 13.75', 'M11 14L14 17L15 21.5M11 14L9.75 17.75L7 21.25');
  figure('run', 'run, running, jog, sprint, exercise, person', 15.5, 4,
    'M13.5 8L10.25 13.5M13 8.5L9.5 7.75L7 10.5M13 9L15.5 12L19 11.25', 'M10.25 13.5L14 16L13 21.25M10.25 13.5L8 17.25L3.25 17.5');
  figure('sit', 'sit, sitting, seated, chair, rest, person', 9.5, 4,
    'M9 8.5L9.75 14M9.5 9.75L12.25 12H15', 'M9.75 14.5H15.5L16.25 21.25', S('M4.75 10V18H12.5M5.5 18V21.25M12 18V21.25', 1, 1.75));
  figure('stand', 'stand, standing, person, still, wait, figure', 12, 4,
    'M12 8.5V14M7.75 15L8.75 9.5Q12 8 15.25 9.5L16.25 15', 'M12 14L9.25 21.5M12 14L14.75 21.5');
  figure('dance', 'dance, dancing, party, music, move, person', 12.5, 4,
    'M11.75 8.25L12.25 13.75M11.75 9L7.75 8.25L5 4.5M12 9.5L15.75 11.5L19.5 8.5', 'M12.25 13.75L9 17L9.75 21.5M12.25 13.75L16 16.25L19.75 15.75');
  add('wheelchair', 'wheelchair, accessibility, disabled, access, mobility, ramp', head(11, 4, 2, 2),
    S('M11 8.25V14.5H16.25L18.5 19.5L21.25 18.25M11 10.75H15.5', 2, 2.5), S('M8 11.75A5 5 0 1 0 14.25 18', 1, 2.25));
  figure('blind', 'blind, visually impaired, cane, accessibility, sight, vision', 9.5, 4,
    'M9 8.5V14.5M9 9.75L12.25 12.5L14.5 13', 'M9 14.5L7 21.5M9 14.5L11.5 17.5V21.5', S('M14.5 13L21 21.25', 2, 1.5));
  {
    const ear = 'M6.25 9C6.25 5 9 2.75 12.25 2.75S18 5 18 9C18 13 14.5 13.5 14.25 17C14 19.75 12.5 21.25 10.5 21.25C8.5 21.25 7.25 20 7.25 18';
    add('deaf', 'deaf, hearing, impaired, mute, ear, accessibility',
      { body: ear + 'Z', line: ear, solid: ear, width: 3, tone: 1 }, S('M9.75 9.25C9.75 7.5 10.75 6.5 12.25 6.5S14.75 7.75 14.5 9.25', 1, 2),
      S('M3 21L21 3', 2, 2.25));
  }

  /* Head and shoulders with a hat: the face starts under the brim. */
  const chin = (y = 9) => `M8 ${y}H16V10.5C16 13 14.25 14.75 12 14.75S8 13 8 10.5Z`;
  const chinS = (y = 9) => `M7.25 ${y - .5}H16.75V10.5C16.75 13.5 14.75 15.5 12 15.5S7.25 13.5 7.25 10.5Z`;
  const shoulders = dome(12, 16.25, 8.75, 21.5), shouldersS = dome(12, 15.75, 9.5, 22);
  const trade = (name, keys, hat, hatS, marks = [], extra = [], y = 9, face = '') => add(name, keys,
    shape(chin(y), join(chinS(y), face)), marked(shoulders, shouldersS, ...marks), hat && strong(hat, hatS), extra);
  const cross = (x, y, a, w) => `M${x - w} ${y - a}H${x + w}V${y - w}H${x + a}V${y + w}H${x + w}V${y + a}H${x - w}V${y + w}H${x - a}V${y - w}H${x - w}Z`;
  trade('doctor', 'doctor, physician, medical, health, stethoscope, hospital', null, null,
    [stroke([[8, 16.5], [8, 18.75], [9.75, 20.25], [11.5, 18.75], [11.5, 16.5]], 1.3), spot(16, 19, 1.6)],
    [strong('M7.25 9.5C6.75 4.5 9 2.5 12 2.5S17.25 4.5 16.75 9.5Q13 9.25 11 6.5Q10 9 7.25 9.5Z')]);
  trade('nurse', 'nurse, medical, health, care, hospital, cap', 'M6.5 8.5L5.5 3.25Q12 1.5 18.5 3.25L17.5 8.5Z', undefined,
    [blob(cross(12, 19, 2.25, .75))]);
  trade('police', 'police, officer, cop, law, security, cap',
    'M12 2C15.5 2 19.5 3.25 19.5 4.75L17 7V9H7V7L4.5 4.75C4.5 3.25 8.5 2 12 2Z', undefined,
    [blob('M14 17.75H17.5V19.5L15.75 21L14 19.5Z')]);
  trade('firefighter', 'firefighter, fireman, rescue, emergency, helmet, fire',
    'M6 8C6 4 8.5 2 12 2S18 4 18 8L21 9.25V10.25H3V9.25Z', undefined,
    [stroke([[4.5, 19.25], [19.5, 19.25]], 1.25)], [], 10.25);
  trade('chef', 'chef, cook, kitchen, restaurant, toque, food',
    'M8 9V7.5C6 8 4.5 6.75 4.5 5.25S6.25 2.75 8.25 3.5C9 2 10.5 1.75 12 1.75S15 2 15.75 3.5C17.75 2.75 19.5 3.75 19.5 5.25S18 8 16 7.5V9Z', undefined,
    [spot(12, 18.25, .9), spot(12, 20.75, .9)]);
  trade('construction-worker', 'construction, worker, builder, hard hat, safety, engineer',
    'M3.5 9V7.75H5.5C5.5 5 7.5 3.25 10 2.75V2H14V2.75C16.5 3.25 18.5 5 18.5 7.75H20.5V9Z', undefined,
    [stroke([[8.25, 16], [8.25, 21.5]], 1.3), stroke([[15.75, 16], [15.75, 21.5]], 1.3)]);
  trade('farmer', 'farmer, farm, agriculture, straw hat, rural, gardener',
    'M3.75 8.5Q5.5 6.75 7 6.75C7.25 3.5 9.25 2.25 12 2.25S16.75 3.5 17 6.75Q18.5 6.75 20.25 8.5Q17 10 12 10T3.75 8.5Z', undefined,
    [stroke([[8.75, 16.5], [10, 21.5]], 1.2), stroke([[15.25, 16.5], [14, 21.5]], 1.2)], [], 10);
  trade('student', 'student, graduate, school, university, education, pupil',
    'M12 2.5L19.5 5.5L12 8.75L4.5 5.5Z', undefined, [stroke([[8.5, 16.5], [12, 19.75], [15.5, 16.5]], 1.2)],
    [S('M18.75 6.5V11', 2, 1.5)], 8.75);
  add('teacher', 'teacher, lesson, class, board, professor, school',
    head(6.5, 7.75, 3), body(6.5, 13.25, 4.75, 21.25),
    S('M10 3H22V15H14', 1, 1.75), S('M9 14.5L17.5 9.5', 2, 1.75));
  trade('judge', 'judge, court, law, justice, wig, legal',
    'M12 2C7.5 2 5.25 5 5.25 8.5C3.75 9.25 3.75 11 5 11.75C4 13 4.75 15 7 15C8.25 15 9 14 8.25 13C9.25 11.5 7.5 10.5 8 9C10 9 11.25 7.75 12 6.5C12.75 7.75 14 9 16 9C16.5 10.5 14.75 11.5 15.75 13C15 14 15.75 15 17 15C19.25 15 20 13 19 11.75C20.25 11 20.25 9.25 18.75 8.5C18.75 5 16.5 2 12 2Z', undefined,
    [stroke([[10, 16.5], [11, 21.5]], 1.2), stroke([[14, 16.5], [13, 21.5]], 1.2)], [], 7);
  {
    const helmet = 'M5 9A7 6.5 0 0 1 19 9Z';
    const face = 'M7.5 9V11.5A4.5 4.5 0 0 0 16.5 11.5V9Z';
    const faceS = 'M7.5 10.65V11.5A4.5 4.5 0 0 0 16.5 11.5V10.65Z';
    const eyesHole = C(10.6, 12.5, .85) + C(13.4, 12.5, .85);
    const shouldersOpen = 'M3.25 21.5C3.25 19.5 6.5 18.5 12 18.5S20.75 19.5 20.75 21.5';
    const shouldersL = shouldersOpen + 'Z';
    const shouldersS = 'M2.5 22C2.5 19.5 6 18 12 18S21.5 19.5 21.5 22Z';
    add('soldier', 'soldier, army, military, helmet, troop, defence',
      shape(face, join(faceS, eyesHole)),
      { line: (s, b) => b ? shouldersOpen : shouldersL, body: shouldersL, solid: shouldersS, tone: 1 },
      strong(helmet), { style: 'solid', solid: helmet, width: 1.5, tone: 2 }, S('M3.75 9H20.25', 2, 1.75),
      { style: 'line', fill: C(10.6, 12.5, .7) + C(13.4, 12.5, .7), tone: 2 },
      { style: 'solid', tones: ['duotone'], tone: 2, solid: eyesHole });
  }
  {
    const beard = 'M8 9.5Q12 12 16 9.5V11C16 14 14 15.5 12 15.5S8 14 8 11Z';
    add('king', 'king, monarch, royal, crown, ruler, chess',
      marked(shoulders, shouldersS, stroke([[12, 16.5], [12, 21.5]], 1.3)),
      strong('M6.75 8.5L6 3.75L9.25 5.5L12 2.75L14.75 5.5L18 3.75L17.25 8.5Z'), shape(beard));
    const hair = 'M8 8.5H16C18.5 10 18 13 19 15.25Q16.75 16.25 14.75 14.75Q16 13 15.75 11Q15 14 12 14T8.25 11Q8 13 9.25 14.75Q7.25 16.25 5 15.25C6 13 5.5 10 8 8.5Z';
    add('queen', 'queen, monarch, royal, crown, ruler, princess',
      marked(shoulders, shouldersS, spot(12, 18.75, 1.25)),
      strong('M7.75 6.75L6.75 3.25L9.75 4.5L12 2.75L14.25 4.5L17.25 3.25L16.25 6.75Z'), shape(hair));
  }
  add('ninja', 'ninja, stealth, warrior, mask, assassin, japan',
    marked(C(11.5, 10, 7.75), C(11.5, 10, 8.75), blob(R(5.75, 7.75, 17.25, 12.25, 2.25)(), R(5.75, 7.75, 17.25, 12.25, 2.25))),
    { line: 'M8.75 10H9.75M13.25 10H14.25', tone: 1 }, { style: 'solid', tone: 2, solid: C(9.25, 10, 1) + C(13.75, 10, 1) },
    S('M18.5 6.75L21.25 4.75M19 9L21.5 9.75', 2, 1.75), body(11.5, 19, 7.75, 22));
  trade('pirate', 'pirate, corsair, eyepatch, sailor, captain, sea',
    'M3 6.75Q6 7 7.25 5C8 3 10 2.25 12 2.25S16 3 16.75 5Q18 7 21 6.75Q19.5 9.5 17 9H7Q4.5 9.5 3 6.75Z', undefined,
    [stroke([[8, 16.75], [16, 21.5]], 1.2)], [dot(C(13.75, 11.75, 1.4)), dot(C(9.75, 11.5, .8)), S('M8 9.25L13.75 11.75', 2, 1)], 9,
    join(band([[8, 9.5], [12, 11.25]], .8), C(13.75, 11.75, 2.2), C(13.75, 11.75, 1.4), C(9.75, 11.5, .9)));
  add('wizard', 'wizard, magic, sorcerer, witch, mage, fantasy',
    strong('M13.5 3Q11.25 6.5 8 10.25H16Q15 7 16.75 5.25Q15.5 3.25 13.5 3Z'),
    S('M4.25 10.5H19.75', 2, 2.25),
    shape('M7.75 12H16.25Q17.5 17 12 21Q6.5 17 7.75 12Z'),
    { line: 'M9.5 15Q12 13.5 14.5 15', tone: 2 }, { style: 'solid', solid: band(qp([9.5, 15.25], [12, 13.5], [14.5, 15.25]), 1.1), tone: 2, tones: ['duotone'] });
  trade('detective', 'detective, spy, investigator, sleuth, fedora, search',
    'M2.75 8.5H6L7.25 3Q7.75 1.75 9.25 2.25L12 3L14.75 2.25Q16.25 1.75 16.75 3L18 8.5H21.25V10H2.75Z', undefined,
    [stroke([[7.5, 16.5], [12, 20.5], [16.5, 16.5]], 1.2)], [], 10);
  add('id-card', 'id, card, badge, identity, employee, pass, license',
    marked(R(2.75, 5, 21.25, 19.5, 2), R(1.75, 4, 22.25, 20.5, 2.75), blob(C(8, 10.25, 1.9)),
      blob('M4.75 17Q5 13.25 8 13.25T11.25 17Z'), stroke([[13.75, 10], [18, 10]], 1.5), stroke([[13.75, 14.5], [18, 14.5]], 1.5)));
  add('name-tag', 'name, tag, badge, label, hello, conference',
    marked(R(2.75, 7, 21.25, 20.5, 2), R(1.75, 6, 22.25, 21.5, 2.75), stroke([[5, 11], [19, 11]], 1.4), stroke([[7.5, 16], [16.5, 16]], 1.8)),
    strong(R(9.25, 2.75, 14.75, 5, 1)));
  {
    const backHead = (x, y, bx, by, br) => ({
      tone: 1,
      line: (s, b) => b ? (bx === undefined ? '' : C(bx, by, br)) : C(x, y, 2),
      body: (s, b) => b ? (bx === undefined ? '' : C(bx, by, br)) : C(x, y, 2),
      solid: C(x, y, 2.75)
    });
    const frontHead = (x, bx, by, br) => ({
      tone: 2,
      line: (s, b) => b ? C(bx, by, br) : C(x, 14, 2.5),
      body: (s, b) => b ? C(bx, by, br) : C(x, 14, 2.5),
      solid: C(x, 14, 3.25)
    });
    const frontBody = (x, boldD) => ({
      tone: 1,
      line: (s, b) => b ? boldD : dome(x, 18.5, 4.5, 21.75),
      body: (s, b) => b ? boldD : dome(x, 18.5, 4.5, 21.75),
      solid: dome(x, 17.9, 5.25, 22.25)
    });
    add('crowd', 'crowd, audience, people, gathering, public, many',
      backHead(5, 5.5), backHead(12, 4.25, 12, 7.25, 2.5), backHead(19, 5.5),
      S((s, b) => b ? 'M2.25 20.5V17.75Q2.25 15.5 4.25 15.5M21.75 20.5V17.75Q21.75 15.5 19.75 15.5' : 'M2 12Q3 9.5 5 9.5M22 12Q21 9.5 19 9.5M9.75 9.25Q12 7.75 14.25 9.25', 1, 2),
      frontHead(7, 4.25, 9.75, 2), frontBody(7, dome(12, 13.5, 3.5, 20.5)),
      frontHead(17, 19.75, 9.75, 2), frontBody(17, ''));
  }
}
