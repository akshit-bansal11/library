/* Helpers shared by own-buildings, own-home, own-tools and own-transport (this file sorts first). */
const X5 = (() => {
  const n = v => +v.toFixed(3);
  const add = (name, keys, ...parts) => icon({ name, src: 'own', keys, parts: parts.flat(Infinity) });
  const at = (g, sharp, bold) => typeof g === 'function' ? g(sharp, bold) : g;
  const join = (...g) => (sharp, bold) => g.map(x => at(x, sharp, bold)).join('');
  /* Box and polygon: corners are round only in the rounded style. */
  const B = (x, y, X, Y, r = 2) => sharp => box(x, y, X, Y, sharp ? 0 : r);
  const Q = (pts, r = 1.5, closed = true) => sharp => P(pts, sharp ? 0 : r, closed);
  /* A closed body: stroke, soft duo fill, and in solid the outline grown by the stroke, with holes. */
  const shape = (g, holes = [], tone = 1) => [{ line: g, body: g, solid: join(g, ...holes), tone }, { solid: g, width: 1.5, tone }];
  /* Line styles only. */
  const draw = (line, tone = 2) => ({ line, tone });
  /* Solid only. */
  const fill = (solid, tone = 2) => ({ solid, tone });
  /* An open stroke; in solid it grows into a bar. */
  const S = (d, tone = 2, width = 2.75) => ({ line: d, solid: d, width, tone });
  /* A filled dot in every style; the second kind only in line styles (solid cuts a hole instead). */
  const dot = (x, y, r = 1, tone = 2) => ({ fill: C(x, y, r), tone });
  const pip = (x, y, r = 1, tone = 2) => ({ fill: C(x, y, r), tone, style: 'line' });
  return { n, add, at, join, B, Q, shape, draw, fill, S, dot, pip };
})();
/* Buildings and places: front view, one ground line, symmetric where the building is. */
{
  const { add, join, B, Q, shape, draw, fill, S, dot, pip } = X5;
  const ground = S('M2 21.25H22', 2, 1.75);
  /* Windows: holes in solid, filled squares in the line styles. */
  const wins = (...list) => list.map(([x, y, w = 2, h = 2]) => box(x, y, x + w, y + h));
  const panes = list => list.map(d => ({ fill: d, tone: 2, style: 'line' }));
  const block = (g, holes = [], tone = 1) => shape(g, holes, tone);
  /* A door that stands on the ground. */
  const door = (x, X, y, r = 1) => sharp => P([[x, 22, 0], [x, y, r], [X, y, r], [X, 22, 0]], sharp ? 0 : r);
  const doorLine = (x, X, y) => draw(Q([[x, 21.25], [x, y], [X, y], [X, 21.25]], 1, false));
  const roof = (pts, r = .75, tone = 2) => shape(Q(pts, r), [], tone);
  /* The house front that the town services share: flat roof band, a sign, a door. */
  const front = (sign, holes = [], extra = []) => [
    block(B(4, 4.5, 20, 21.25, 1.5), [sign, door(10, 14, 16), ...holes]), roof([[2.5, 2.5], [21.5, 2.5], [21.5, 5], [2.5, 5]], .75),
    doorLine(10, 14, 16), extra, ground];

  add('house', 'house, home, building, residence, property, dwelling, family',
    block(Q([[4, 11.25], [12, 3.25], [20, 11.25], [18.5, 11.25], [18.5, 21.25], [5.5, 21.25], [5.5, 11.25]], 1), [door(9.5, 14.5, 14)]),
    doorLine(9.75, 14.25, 14.25), fill(B(10.75, 15.25, 13.25, 20.5, .5)), roof([[15.75, 3.25], [18.25, 3.25], [18.25, 8.25], [15.75, 6]], .25), ground);
  const flats = [[8, 5.75], [13.75, 5.75], [8, 9.5], [13.75, 9.5], [8, 13.25], [13.75, 13.25]].map(([x, y]) => [x, y, 2.25, 2]);
  add('apartment', 'apartment, flats, building, residential, housing, block, condo',
    block(B(5, 3, 19, 21.25, 1.5), [...wins(...flats), door(10.25, 13.75, 17)]), panes(wins(...flats)), doorLine(10.25, 13.75, 17.25),
    fill(B(10.75, 18, 13.25, 20.5, .5)), ground);
  const slits = wins([9.25, 10, 1.75, 8.5], [13, 10, 1.75, 8.5]);
  add('skyscraper', 'skyscraper, tower, high rise, building, downtown, city, office',
    block(Q([[7, 21.25], [7, 7.5], [9.5, 7.5], [9.5, 4.75], [14.5, 4.75], [14.5, 7.5], [17, 7.5], [17, 21.25]], .5), slits),
    panes(slits), S('M12 4.5V2', 2, 1.6), ground);
  const lit = wins([4.75, 11.25, 1.5, 1.75], [4.75, 15, 1.5, 1.75], [10.25, 6, 3.5, 1.75], [10.25, 10, 3.5, 1.75], [10.25, 14, 3.5, 1.75], [17.75, 13.5, 1.5, 1.75], [17.75, 17, 1.5, 1.5]);
  add('city', 'city, town, buildings, skyline, urban, downtown, metropolis',
    block(Q([[2.75, 21.25], [2.75, 8.75], [8, 8.75], [8, 21.25]], .75), lit.slice(0, 2)),
    block(Q([[8.25, 21.25], [8.25, 3], [15.75, 3], [15.75, 21.25]], .75), lit.slice(2, 5), 2),
    block(Q([[16, 21.25], [16, 11], [21.25, 11], [21.25, 21.25]], .75), lit.slice(5)), panes(lit), ground);
  const grid = wins(...[5.75, 10.75, 15.75].flatMap(x => [[x, 6.25, 2.5, 2.5], [x, 11, 2.5, 2.5]]));
  add('office', 'office, work, business, company, building, headquarters, corporate',
    block(B(3.25, 3.75, 20.75, 21.25, 1.5), [...grid, door(9.5, 14.5, 16)]), panes(grid), doorLine(9.75, 14.25, 16.25),
    fill(B(10.75, 17, 13.25, 20.5, .5)), ground);
  const sheds = wins([5, 16, 2.5, 2.5], [10.75, 16, 2.5, 2.5], [16.5, 16, 2.5, 2.5]);
  add('factory', 'factory, plant, industry, manufacturing, mill, works, chimney',
    block(Q([[2.75, 21.25], [2.75, 10], [8.5, 13], [8.5, 10], [14.25, 13], [21.25, 13], [21.25, 21.25]], .75), sheds), panes(sheds),
    roof([[15.25, 13], [16, 3], [19, 3], [19.75, 13]], .25), ground);
  add('warehouse', 'warehouse, storage, depot, godown, logistics, inventory, hangar',
    block(Q([[2.75, 21.25], [2.75, 8], [12, 3], [21.25, 8], [21.25, 21.25]], 1.25), [B(6.25, 10.75, 17.75, 22, .5)]),
    draw('M6.25 21.25V10.75H17.75V21.25'), S('M8 13.5H16M8 16.25H16M8 19H16', 2, 1.4), ground);

  const awning = (y = 3) => {
    const d = `M4.25 ${y}H19.75L21.5 ${y + 5}C21.5 ${y + 7.5} 16.75 ${y + 7.5} 16.75 ${y + 5}C16.75 ${y + 7.5} 12 ${y + 7.5} 12 ${y + 5}C12 ${y + 7.5} 7.25 ${y + 7.5} 7.25 ${y + 5}C7.25 ${y + 7.5} 2.5 ${y + 7.5} 2.5 ${y + 5}Z`;
    return shape(sharp => sharp ? `M4.25 ${y}H19.75L21.5 ${y + 5}L19.25 ${y + 7}L16.75 ${y + 5}L14.5 ${y + 7}L12 ${y + 5}L9.5 ${y + 7}L7.25 ${y + 5}L4.75 ${y + 7}L2.5 ${y + 5}Z` : d, [], 2);
  };
  add('shop', 'shop, store, retail, market, boutique, awning, business',
    awning(), block(B(4.25, 11, 19.75, 21.25, 1), [B(6.25, 13, 11, 17.25, .5), door(13.5, 17.75, 13)]),
    draw(B(6.5, 13.25, 10.75, 17, .5)), doorLine(13.5, 17.5, 13.5), ground);
  const bag = [Q([[9, 4.5], [15, 4.5], [15.75, 9.5], [8.25, 9.5]], .75), 'M10.25 4.5a1.75 2 0 0 1 3.5 0'];
  add('mall', 'mall, shopping centre, shopping, retail, plaza, stores, arcade',
    block(B(2.75, 11.5, 21.25, 21.25, 1.5), [...wins([5, 14, 2.5, 3], [16.5, 14, 2.5, 3]), door(9, 15, 14.5)]),
    panes(wins([5, 14, 2.5, 3], [16.5, 14, 2.5, 3])), doorLine(9.25, 14.75, 14.75), draw('M12 14.75V21.25'),
    shape(bag[0], [], 2), S(bag[1], 2, 1.6), ground);
  const cart = 'M6.5 6.5H8.25L9.75 12H15.5L17 8H8.75';
  add('supermarket', 'supermarket, grocery, market, store, shopping, cart, food',
    block(B(3.25, 4.5, 20.75, 21.25, 2), ['M5.5 8H8.25L8.75 9.25H18.25L16.5 14H9.5L7.25 9.5H5.5Z', C(10.25, 16, 1), C(15.5, 16, 1), door(10, 14, 18.5)]),
    roof([[2.25, 2.5], [21.75, 2.5], [21.75, 5], [2.25, 5]], .75), draw(cart), pip(10.25, 16), pip(15.5, 16), doorLine(10, 14, 18.75), ground);
  const cutlery = 'M7.75 7.5V10.75C7.75 12.75 11 12.75 11 10.75V7.5M9.4 7.5V16M16.5 16V7.5C14.5 8.25 14 10.5 14 12.75H16.5';
  add('restaurant', 'restaurant, dining, food, eatery, diner, meal, cutlery',
    block(B(3.5, 4.5, 20.5, 21.25, 2), ['M7 7H8.5V10H8.75V7H10V10H10.25V7H11.75V11C11.75 12.25 10.75 13 10.25 13.25V16.5H8.5V13.25C8 13 7 12.25 7 11ZM17.25 6.75V16.5H15.5V13.5H13.5C13.5 10 14.75 7.5 17.25 6.75Z', door(10, 14, 18.5)]),
    roof([[2.25, 2.5], [21.75, 2.5], [21.75, 5], [2.25, 5]], .75), draw(cutlery), doorLine(10, 14, 18.75), ground);
  const cup = 'M7.5 12.75H14.5V15C14.5 19.5 7.5 19.5 7.5 15Z';
  add('cafe', 'cafe, coffee shop, coffee, bistro, tea, drinks, bar',
    awning(2.75), block(B(4.25, 11, 19.75, 21.25, 1), [cup, B(14, 13.75, 17, 16.75, 1.5)]), draw(cup),
    draw('M14.5 13.75H15a1.5 1.5 0 0 1 0 3H14'), fill('M8.75 14H13.25V15C13.25 17.5 8.75 17.5 8.75 15Z'), ground);
  const star5 = (x, y, r) => {
    const p = [];
    for (let i = 0; i < 10; i++) {
      const a = (i * 36 - 90) * Math.PI / 180, k = i % 2 ? r * .45 : r;
      p.push([+(x + k * Math.cos(a)).toFixed(3), +(y + k * Math.sin(a)).toFixed(3)]);
    }
    return P(p);
  };
  const rooms = [[7, 10], [11, 10], [15, 10], [7, 13.75], [11, 13.75], [15, 13.75]];
  add('hotel', 'hotel, inn, stay, lodging, accommodation, resort, stars',
    block(B(4.5, 7.75, 19.5, 21.25, 1.5), [...wins(...rooms), door(10.25, 13.75, 17.75)]), panes(wins(...rooms)),
    doorLine(10.25, 13.75, 18), [[6.25, 4.25], [12, 3.75], [17.75, 4.25]].map(([x, y]) => ({ fill: star5(x, y, 2.4), tone: 2 })), ground);
  const cross = (x, y, a, b) => P([[x - a, y - b], [x - a, y - a], [x - b, y - a], [x - b, y + a], [x - a, y + a], [x - a, y + b],
    [x + a, y + b], [x + a, y + a], [x + b, y + a], [x + b, y - a], [x + a, y - a], [x + a, y - b]]);
  add('hospital', 'hospital, medical, clinic, health, emergency, doctor, care',
    front(cross(12, 10.5, 1.25, 3.75), [], [{ fill: cross(12, 10.5, 1, 3.5), tone: 2, style: 'line' }]));
  const pill = 'M8 9.75a2.5 2.5 0 0 1 2.5-2.5h3a2.5 2.5 0 0 1 0 5h-3a2.5 2.5 0 0 1-2.5-2.5Z';
  add('pharmacy', 'pharmacy, chemist, drugstore, medicine, pill, medical, health',
    front(pill, [], [draw(pill), draw('M12 7.25V12.25'), fill('M12.5 8.5h1a1.25 1.25 0 0 1 0 2.5h-1Z')]));
  const envelope = B(7.5, 7.5, 16.5, 13.5, .75);
  add('post-office', 'post office, mail, postal, letters, envelope, parcel, courier',
    front(envelope, [], [draw(envelope), draw('M7.75 8L12 11L16.25 8'), fill('M8.75 9.75L12 12L15.25 9.75V12.25H8.75Z')]));
  const badge = 'M12 6.25L16 7.75V10C16 12.25 14.25 13.5 12 14.25C9.75 13.5 8 12.25 8 10V7.75Z';
  add('police-station', 'police station, police, law, precinct, shield, cops, security',
    front(badge, [], [draw(badge), fill(star5(12, 10, 2.4))]));
  const flame = 'M12 5.5C13 7.5 15.25 8.5 15.25 11C15.25 13 13.75 14.25 12 14.25S8.75 13 8.75 11C8.75 9.75 9.5 8.75 10.25 8.25C10.25 9.25 10.75 9.75 11.25 9.75C11 8 11.25 6.5 12 5.5Z';
  add('fire-station', 'fire station, firefighters, fire brigade, emergency, flame, rescue, firehouse',
    front(flame, [], [draw(flame), fill('M12 9.5C13.75 11 13.75 13 12 13S10.25 11 12 9.5Z')]));

  const flag = (x, y) => [S(`M${x} ${y + 5}V${y}`, 2, 1.4), shape(Q([[x, y], [x + 4, y + 1.25], [x, y + 2.75]], .25), [], 2)];
  add('school', 'school, education, class, students, learning, building, academy',
    block(Q([[2.75, 21.25], [2.75, 13], [7.5, 13], [7.5, 10.75], [12, 6.75], [16.5, 10.75], [16.5, 13], [21.25, 13], [21.25, 21.25]], .75),
      [C(12, 12, 1.75), door(10.25, 13.75, 16), ...wins([4.75, 15, 2, 2.5], [17.25, 15, 2, 2.5])]),
    draw(C(12, 12, 1.75)), doorLine(10.25, 13.75, 16.25), panes(wins([4.75, 15, 2, 2.5], [17.25, 15, 2, 2.5])), flag(12, 3), ground);
  const columns = (xs, y, Y) => S(xs.map(x => `M${x} ${y}V${Y}`).join(''), 1, 2);
  const steps = [S('M3.5 18.75H20.5', 2, 1.75), ground];
  add('university', 'university, college, campus, education, dome, faculty, degree',
    shape('M6 10C6 6 8.75 4.25 12 4.25S18 6 18 10Z', [], 2), S('M12 4V1.75', 2, 1.6),
    shape(B(3.5, 10, 20.5, 12.25, .5)), columns([5.5, 9.75, 14.25, 18.5], 13.5, 17.5), steps);
  add('bank', 'bank, finance, money, banking, institution, savings, building',
    block(Q([[4.25, 9.25], [12, 2.75], [19.75, 9.25]], 1), [C(12, 6.75, 1.25)], 2), pip(12, 6.75, 1.1),
    columns([5.5, 9.75, 14.25, 18.5], 11.5, 17), steps);
  add('museum', 'museum, gallery, exhibition, heritage, art, history, culture',
    roof([[3, 4], [21, 4], [21, 7.75], [3, 7.75]], .75), S('M7 2.25H17', 2, 1.4),
    columns([4.75, 19.25], 9.75, 17), shape(Q([[8.25, 9.75], [15.75, 9.75], [15.75, 16.5], [12, 14.75], [8.25, 16.5]], .5), [C(12, 12, 1.25)], 2),
    pip(12, 12, 1.25), steps);
  const books = [B(6.5, 9, 9, 15.5, .5), B(10.25, 8, 13, 15.5, .5), Q([[14.25, 9], [16.25, 8.5], [18, 15], [16, 15.5]], .25)];
  add('library-building', 'library, books, reading, study, public library, building, knowledge',
    block(B(3.25, 5, 20.75, 21.25, 1.5), books), roof([[2.25, 3], [21.75, 3], [21.75, 5.25], [2.25, 5.25]], .75),
    books.map(d => draw(d)), S('M6 18.25H18', 2, 1.4), ground);
  const curtain = 'M4.5 7H11C10.5 11.5 9.5 13.5 7.5 14.25C9 16 9.5 18.5 9.5 20H4.5Z';
  const curtain2 = 'M19.5 7H13C13.5 11.5 14.5 13.5 16.5 14.25C15 16 14.5 18.5 14.5 20H19.5Z';
  add('theatre', 'theatre, theater, stage, drama, play, curtain, performance',
    shape(B(2.75, 3, 21.25, 7, 1.25), [], 2), shape(curtain), shape(curtain2), ground);
  const play = Q([[10, 11.5], [15.25, 14.5], [10, 17.5]], .75);
  add('cinema', 'cinema, movie theatre, movies, film, theater, screen, show',
    shape(B(2.75, 2.75, 21.25, 7.75, 1.5), [C(7, 5.25, 1), C(12, 5.25, 1), C(17, 5.25, 1)], 2),
    pip(7, 5.25), pip(12, 5.25), pip(17, 5.25),
    block(B(4.5, 8, 19.5, 21.25, 1), [play]), draw(play), fill(Q([[11, 13.25], [13.25, 14.5], [11, 15.75]], .25)), ground);
  add('stadium', 'stadium, arena, sports, ground, match, floodlights, venue',
    block('M2.5 12.5C2.5 9 21.5 9 21.5 12.5V17.5C21.5 22.25 2.5 22.25 2.5 17.5Z', ['M5.5 12.5C5.5 11 18.5 11 18.5 12.5S5.5 14 5.5 12.5Z', ...wins([6, 17, 2, 2.5], [11, 17.75, 2, 2.5], [16, 17, 2, 2.5])]),
    draw('M2.5 12.5C2.5 16 21.5 16 21.5 12.5'), panes(wins([6, 17, 2, 2.25], [11, 17.75, 2, 2.25], [16, 17, 2, 2.25])),
    S('M4.5 9.5V4.5M19.5 9.5V4.5', 2, 1.6), shape(B(2.5, 2.25, 7, 4.75, .5), [], 2), shape(B(17, 2.25, 21.5, 4.75, .5), [], 2));
}
/* Landmarks and outdoor structures. */
{
  const { n, add, join, B, Q, shape, draw, fill, S, dot, pip } = X5;
  const ground = S('M2 21.25H22', 2, 1.75);
  const door = (x, X, y) => `M${x} 22V${y}C${x} ${n(y - 3)} ${X} ${n(y - 3)} ${X} ${y}V22Z`;
  const doorLine = (x, X, y) => draw(`M${x} 21.25V${y}C${x} ${n(y - 3)} ${X} ${n(y - 3)} ${X} ${y}V21.25`);
  const body = (pts, holes = [], r = .75, tone = 1) => shape(Q(pts, r), holes, tone);

  add('church', 'church, chapel, christian, cross, worship, religion, parish',
    S('M12 1.75V6.5M10 3.5H14', 2, 1.6),
    body([[8, 21.25], [8, 10.5], [12, 6.5], [16, 10.5], [16, 21.25]], [C(12, 12.25, 1.5), door(10.5, 13.5, 17.5)]), draw(C(12, 12.25, 1.5)), doorLine(10.5, 13.5, 17.5),
    body([[3, 21.25], [3, 16.25], [8, 13.5], [8, 21.25]], [], .75, 2), body([[21, 21.25], [21, 16.25], [16, 13.5], [16, 21.25]], [], .75, 2), ground);
  add('mosque', 'mosque, islam, muslim, masjid, minaret, dome, worship',
    shape('M7 13.5C5.5 9.75 9.5 8.5 12 6C14.5 8.5 18.5 9.75 17 13.5Z', [], 2),
    S('M12 6V3.75', 2, 1.5), dot(12, 2.75, 1),
    body([[6.25, 13.5], [17.75, 13.5], [17.75, 21.25], [6.25, 21.25]], [door(10, 14, 18)]), doorLine(10, 14, 18),
    [2.25, 19.5].map(x => [body([[x, 21.25], [x, 8], [x + 1.25, 5], [x + 2.5, 8], [x + 2.5, 21.25]], [], .5)]), ground);
  add('temple', 'temple, mandir, hindu, shikhara, worship, shrine, india',
    S('M12 5.75V3', 2, 1.5), shape(() => P([[12, 3], [15.5, 4], [12, 5]], .75), [], 2),
    shape('M7 13.25C7.25 8.75 10.25 7.75 12 5.5C13.75 7.75 16.75 8.75 17 13.25Z'), draw('M8.25 10H15.75'),
    body([[3.5, 13.25], [20.5, 13.25], [20.5, 15.75], [3.5, 15.75]], [], .5, 2),
    body([[5, 15.75], [19, 15.75], [19, 21.25], [5, 21.25]], [door(10, 14, 18.5)], .5), doorLine(10, 14, 18.5), ground);
  const david = r => [1, -1].map(s => P([[12, n(11.5 - s * r)], [n(12 + r * .866), n(11.5 + s * r / 2)], [n(12 - r * .866), n(11.5 + s * r / 2)]])).join('');
  add('synagogue', 'synagogue, jewish, judaism, star of david, worship, temple, shul',
    body([[4.5, 21.25], [4.5, 10], [6.25, 6], [12, 3], [17.75, 6], [19.5, 10], [19.5, 21.25]], [C(12, 11.5, 4), door(10.25, 13.75, 18.5)], 2.5),
    draw(david(3.5)), fill(david(3.25)), doorLine(10.25, 13.75, 18.5),
    body([[2.25, 21.25], [2.25, 12], [4.5, 12], [4.5, 21.25]], [], 1, 2), body([[19.5, 21.25], [19.5, 12], [21.75, 12], [21.75, 21.25]], [], 1, 2), ground);
  const merlons = (x, X, y, Y, k = 5) => {
    const w = (X - x) / k;
    const pts = [[x, Y], [x, y]];
    for (let i = 0; i < k; i += 2) {
      pts.push([n(x + w * (i + 1)), y]);
      if (i + 1 < k) pts.push([n(x + w * (i + 1)), y + 2], [n(x + w * (i + 2)), y + 2], [n(x + w * (i + 2)), y]);
    }
    pts.push([X, Y]);
    return pts;
  };
  add('castle', 'castle, fortress, fort, palace, kingdom, medieval, citadel',
    body(merlons(2.5, 8.5, 5, 21.25, 3), [B(4.75, 9.5, 6.25, 12.5, .5)], .25),
    body(merlons(15.5, 21.5, 5, 21.25, 3), [B(17.75, 9.5, 19.25, 12.5, .5)], .25),
    body([[8.5, 21.25], [8.5, 11], [15.5, 11], [15.5, 21.25]], [door(10.25, 13.75, 16.5)], .25, 2), doorLine(10.25, 13.75, 16.5),
    ['M5.5 9.75V12.25', 'M18.5 9.75V12.25'].map(d => draw(d)), ground);
  add('tower', 'tower, turret, watchtower, keep, medieval, lookout, fortress',
    body([[7.5, 21.25], [8, 11], [6.25, 9], [17.75, 9], [16, 11], [16.5, 21.25]], [door(10.25, 13.75, 17), B(11.25, 12, 12.75, 14.5, .5)], .5),
    doorLine(10.25, 13.75, 17), draw('M12 12V14.5'), body(merlons(6.25, 17.75, 2.75, 9, 5), [], .25, 2), ground);
  add('lighthouse', 'lighthouse, beacon, coast, sea, light, navigation, harbour',
    body([[7.25, 21.25], [9, 9.5], [15, 9.5], [16.75, 21.25]], ['M8.6 12.25H15.4L15.75 14.5H8.25Z', 'M8 16.75H16L16.35 19H7.65Z']),
    draw('M8.5 13H15.5M7.75 17.5H16.25'),
    body([[9.5, 9.5], [9.5, 5.5], [12, 3], [14.5, 5.5], [14.5, 9.5]], [], .5, 2),
    S('M7 6L2.5 4.25M7 8.5L2.5 10.25M17 6L21.5 4.25M17 8.5L21.5 10.25', 2, 1.5), ground);
  const sail = a => {
    const c = Math.cos(a), s = Math.sin(a), at = (u, v) => [n(12 + u * c - v * s), n(9.5 + u * s + v * c)];
    return Q([at(1.5, 0), at(7, 0), at(7, 2.75), at(2.75, 3)], .25);
  };
  {
    const blade = d => {
      const a = d * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
      return Q([[2.5, 0], [8.75, 0], [8.75, 2.8], [2.5, 2.8]].map(([u, v]) => [n(12 + u * c - v * s), n(9 + u * s + v * c)]), .4);
    };
    add('windmill', 'windmill, mill, wind, farm, dutch, grain, sails',
      [45, 135, 225, 315].map(d => shape(blade(d), [], 2)),
      S('M12 9L15 12M12 9L9 12M12 9L9 6M12 9L15 6', 2, 1.4), dot(12, 9, 1.4),
      shape(Q([[9.75, 14.5], [14.25, 14.5], [16.5, 21.25], [7.5, 21.25]], .5), [B(10.75, 17.5, 13.25, 22, 1)]),
      S('M12 10V14.5', 1, 1.6), ground);
  }
  add('barn', 'barn, farm, farmhouse, stable, shed, agriculture, ranch',
    body([[3.25, 21.25], [3.25, 10], [6.5, 5], [12, 2.75], [17.5, 5], [20.75, 10], [20.75, 21.25]], [C(12, 8, 1.5), B(7, 12.5, 17, 22, .5)], 1),
    draw(C(12, 8, 1.5)), draw('M7.25 21.25V12.75H16.75V21.25'), S('M8.25 13.75L15.75 20.5M15.75 13.75L8.25 20.5', 2, 1.6), ground);
  add('silo', 'silo, grain, storage, farm, agriculture, tank, elevator',
    shape('M6.5 8C6.5 1 17.5 1 17.5 8Z', [], 2), body([[6.5, 8], [17.5, 8], [17.5, 21.25], [6.5, 21.25]], [B(8.25, 11.25, 15.75, 12.75, .25), B(8.25, 16, 15.75, 17.5, .25)], .25),
    draw('M6.5 12H17.5M6.5 16.75H17.5'), ground);
  add('greenhouse', 'greenhouse, glasshouse, nursery, garden, plants, conservatory, farming',
    body([[2.75, 21.25], [2.75, 9.5], [12, 3], [21.25, 9.5], [21.25, 21.25]],
      [Q([[5, 10.75], [11.25, 6.25], [11.25, 10.75]], .25), Q([[19, 10.75], [12.75, 6.25], [12.75, 10.75]], .25), ...[[5, 8], [9.25, 11.25], [12.75, 14.75], [16, 19]].map(([x, X]) => box(x, 12.5, X, 19.5))], 1),
    draw('M2.75 11.5H21.25M12 3V21.25M7.25 11.5V21.25M16.75 11.5V21.25'), ground);
  add('tent', 'tent, camping, camp, outdoor, adventure, shelter, campsite',
    body([[3.5, 20], [12, 4.5], [20.5, 20]], [Q([[12, 10.5], [16.75, 22], [7.25, 22]], .25)], 1),
    draw(Q([[7.75, 20], [12, 10.75], [16.25, 20]], .5, false)), shape(Q([[12, 11], [12, 20], [8, 20]], .25), [], 2),
    S('M12 4.5L9.75 2M12 4.5L14.25 2', 2, 1.6), ground);
  add('igloo', 'igloo, snow house, ice, arctic, eskimo, winter, shelter',
    shape('M2.5 21.25A9.5 14.5 0 0 1 21.5 21.25Z', [
      'M9.25 22.5V18.5A2.75 2.75 0 0 1 14.75 18.5V22.5Z',
      box(3, 11.2, 21, 12.3), box(11.45, 5.5, 12.55, 11.8),
      box(1.5, 15.95, 10.6, 17.05), box(13.4, 15.95, 22.5, 17.05),
      box(5.325, 16.5, 6.425, 22.5), box(17.575, 16.5, 18.675, 22.5)]),
    draw((s, b) => 'M4.823 11.75H19.177M12 6.75V11.75M3.024 16.5H10.113M13.887 16.5H20.976' + (b ? '' : 'M5.875 16.5V21.25M18.125 16.5V21.25')),
    draw('M9.25 21.25V18.5A2.75 2.75 0 0 1 14.75 18.5V21.25'),
    fill('M10.4 21.25V18.5A1.6 1.6 0 0 1 13.6 18.5V21.25Z'),
    S('M2.5 21.25H21.5', 2, 1.75));
  add('cabin', 'cabin, log cabin, cottage, hut, lodge, wood, retreat',
    body([[4.5, 21.25], [4.5, 10], [12, 4], [19.5, 10], [19.5, 21.25]], [box(5.25, 13, 9, 14.25), box(15, 13, 18.75, 14.25), box(5.25, 17, 9, 18.25), box(15, 17, 18.75, 18.25), B(10, 13, 14, 22, .5)]),
    draw('M4.5 13.5H9.5M14.5 13.5H19.5M4.5 17.5H9.5M14.5 17.5H19.5M9.75 21.25V13H14.25V21.25'),
    S('M2.5 11.25L12 3.5L21.5 11.25', 2, 2), shape(B(16, 3, 18.5, 6.5, .25), [], 2), ground);
  add('bridge-road', 'bridge, road bridge, arch, river, crossing, viaduct, overpass',
    body([[2.25, 8.5], [21.75, 8.5], [21.75, 19], [19, 19], [17, 14], [12, 12], [7, 14], [5, 19], [2.25, 19]], [], 2.5),
    S('M2.25 5.25H21.75', 2, 1.75), S('M5 5.5V8M12 5.5V8M19 5.5V8', 2, 1.4),
    S('M2.25 21.5C4 22.25 5.5 22.25 7.25 21.5S10.25 20.75 12 21.5S15 22.25 16.75 21.5S20 20.75 21.75 21.5', 1, 1.5));
  add('dam', 'dam, reservoir, hydro, water, power, barrier, river',
    body([[8.5, 4], [13, 4], [20, 19.5], [8.5, 19.5]], [], .75), S('M12.5 8L16.25 16.25', 2, 1.6),
    [8.5, 12.5, 16.5].map(y => S(`M2.25 ${y}C3.25 ${y + 1} 4.25 ${y + 1} 5.25 ${y}S7.25 ${y - 1} 8.25 ${y}`, 2, 1.6)),
    S('M2 21.5H22', 2, 1.75));
  add('fountain', 'fountain, water, park, square, spray, garden, plaza',
    body([[2.75, 16.5], [21.25, 16.5], [19, 21.5], [5, 21.5]], [], 1),
    shape('M7.5 10H16.5C16 13.5 8 13.5 7.5 10Z', [], 2), S('M12 12.75V16.5', 2, 2),
    S('M12 8.5V4.5M12 4.5C12 2 7.5 2.25 7.25 6.5M12 4.5C12 2 16.5 2.25 16.75 6.5', 2, 1.5));
  add('statue', 'statue, monument, sculpture, bust, memorial, landmark, museum',
    shape(C(12, 5, 2.75)), shape('M6.5 14.5C6.5 10.5 8.75 9.25 12 9.25S17.5 10.5 17.5 14.5Z'),
    body([[5, 14.5], [19, 14.5], [19, 16.75], [5, 16.75]], [], .5, 2), body([[7, 16.75], [17, 16.75], [17.75, 21.25], [6.25, 21.25]], [], .5), ground);
  add('arch', 'arch, archway, triumphal arch, gateway, monument, landmark, paris',
    body([[4, 21.25], [4, 7.5], [20, 7.5], [20, 21.25]], [door(8.75, 15.25, 13.25)], .25),
    shape(B(2.5, 2.75, 21.5, 7.5, .75), [box(6, 4.5, 18, 5.75)], 2), draw('M6 5.25H18'),
    draw('M8.75 21.25V13.25C8.75 9 15.25 9 15.25 13.25V21.25'), ground);
  const eave = (y, w, h = 3) => `M${n(12 - w * .55)} ${y}H${n(12 + w * .55)}C${n(12 + w * .6)} ${n(y + h * .6)} ${n(12 + w * .8)} ${n(y + h * .8)} ${n(12 + w)} ${n(y + h * .7)}V${y + h}H${n(12 - w)}V${n(y + h * .7)}C${n(12 - w * .8)} ${n(y + h * .8)} ${n(12 - w * .6)} ${n(y + h * .6)} ${n(12 - w * .55)} ${y}Z`;
  add('pagoda', 'pagoda, temple, asia, japan, china, shrine, tower',
    S('M12 5V1.75', 2, 1.5), [[4, 6], [9.75, 7.75], [15.5, 9.5]].map(([y, w]) => shape(eave(y, w), [], 2)),
    [[7, 9.75, 3], [12.75, 15.5, 4.25], [18.5, 21.25, 5.5]].map(([y, Y, w]) => body([[12 - w, Y], [12 - w, y], [12 + w, y], [12 + w, Y]], [], .25)), ground);
  add('taj-mahal', 'taj mahal, india, agra, mausoleum, monument, landmark, wonder',
    S('M12 5V2', 2, 1.4), shape('M9 11C7 7.5 10.5 7 12 4.5C13.5 7 17 7.5 15 11Z', [], 2),
    body([[5.75, 21.25], [5.75, 11], [18.25, 11], [18.25, 21.25]], [door(9.75, 14.25, 16)], .25), doorLine(9.75, 14.25, 16),
    [2.75, 21.25].map(x => [S(`M${x} 21V7.5`, 1, 1.75), dot(x, 6, 1.2)]), ground);
  add('eiffel-tower', 'eiffel tower, paris, france, monument, landmark, travel, europe',
    S('M12 5V2', 2, 1.5),
    shape('M10.75 5H13.25C13.5 12 16 17.5 19.75 21.5H15.5C14.5 16.5 9.5 16.5 8.5 21.5H4.25C8 17.5 10.5 12 10.75 5Z'),
    S('M8.75 9.75H15.25M6.75 15H17.25', 2, 1.75));
  add('pyramids', 'pyramids, pyramid, egypt, giza, desert, ancient, landmark',
    body([[7, 21], [14, 7.5], [20.75, 21]], [], .5), shape(Q([[14, 7.5], [20.75, 21], [16, 21]], .5), [], 2),
    shape(Q([[3.25, 21], [6.5, 13.5], [10, 21]], .5), [], 2), shape(C(5, 5.75, 2.25), [], 2), S('M2 21.25H22', 2, 1.75));
  add('gate', 'gate, entrance, iron gate, entry, driveway, garden, access',
    [2, 19.25].map(x => [body([[x, 21.25], [x, 7], [x + 2.75, 7], [x + 2.75, 21.25]], [], .5), dot(x + 1.375, 4.5, 1.5)]),
    S('M5.5 11C9 11 10 7 12 7S15 11 18.5 11M5.5 17.75H18.5M8.25 10.25V20.5M12 7.5V20.5M15.75 10.25V20.5', 2, 1.6));
  const picket = x => body([[x, 20.5], [x, 7], [x + 2.25, 4], [x + 4.5, 7], [x + 4.5, 20.5]], [], .5);
  add('fence', 'fence, picket fence, garden, boundary, barrier, yard, paling',
    [2.25, 9.75, 17.25].map(picket), [9.5, 16].map(y => S(`M6.75 ${y}H9.75M14.25 ${y}H17.25`, 2, 2)));
  add('well', 'well, water well, wishing well, village, bucket, water, rural',
    body([[5, 8.5], [12, 3], [19, 8.5]], [], .75, 2), S('M6 9V14.5M18 9V14.5M12 8.5V11.5', 2, 1.6),
    shape(Q([[10, 11.5], [14, 11.5], [13.25, 13.75], [10.75, 13.75]], .25), [], 2),
    body([[3.75, 15.5], [20.25, 15.5], [19.25, 21.5], [4.75, 21.5]], [box(5, 17.9, 19, 19.1)], .75), draw('M4.25 18.5H19.75'));
  add('playground', 'playground, slide, play, children, park, kids, fun',
    S('M3.5 21V6.5M9 21V6.5M3.5 10.5H9M3.5 14.25H9M3.5 18H9', 1, 1.6),
    body([[3.25, 6.5], [6.25, 3], [9.25, 6.5]], [], .5, 2),
    shape('M9 10H10.75C14.5 10 14.5 18.75 19 18.75H21.75V21.5H18.5C13 21.5 12.75 13 10 13H9Z', [], 2), ground);
  const spoke = [0, 1, 2, 3, 4, 5].map(i => [n(12 + 7.5 * Math.cos(i * Math.PI / 3)), n(9.75 + 7.5 * Math.sin(i * Math.PI / 3))]);
  add('ferris-wheel', 'ferris wheel, big wheel, fair, amusement park, carnival, ride, funfair',
    { body: C(12, 9.75, 7.5) }, S(C(12, 9.75, 7.5), 1, 1.4), S(spoke.map(([x, y]) => `M12 9.75L${x} ${y}`).join(''), 1, 1.1),
    spoke.map(([x, y]) => dot(x, y, 1.9)), S('M12 9.75L7 21.25M12 9.75L17 21.25', 2, 1.75), ground);
  add('roller-coaster', 'roller coaster, coaster, ride, theme park, amusement, thrill, track',
    S('M2.25 17C6 17 5.5 7.5 10 7.5S13.5 15.5 17 15.5C19.5 15.5 19.5 12.5 21.75 12.5', 2, 2),
    S('M4.5 16V21M10 8V21M17 16V21', 1, 1.5), shape(Q([[7, 3.75], [13, 3.75], [13, 7], [7, 7]], 1.25), [], 2), ground);
  {
    /* One carousel horse in a jump, facing right, on its pole. */
    const horse = 'M14.5 10.5C15 8 16.5 6 18.5 6L19 4.25L20 6.25L22 9.5Q21.75 11.25 20.25 10.75L18.25 9.75C17.75 11.5 18.5 13 17.5 14.5' +
      'L21.25 15L21.75 19H19.75L19.25 17L15.5 16.5C13 17.25 11 17.25 9 16.25L7.25 17.75L6.75 21.25H4.75L5 16.75L6 14.5C5 12.5 5.5 11 7.5 10.5C9.5 10 12 11.5 14.5 10.5Z';
    const saddle = 'M9.5 10.47Q9.75 14 12 14T14.25 10.55';
    const groove = slot([[9.55, 10.97], [10, 13], [11, 13.75], [12.75, 13.75], [13.75, 12.75], [14.2, 11.05]], 1);
    add('carousel-ride', 'carousel, merry go round, fair, amusement park, ride, funfair, horse',
      { line: horse, body: horse, solid: join(horse, (s, b) => b ? '' : groove), tone: 2 },       draw((s, b) => b ? '' : saddle),
      S('M7.5 10.5C4.5 10 2.5 12 2.5 16', 2, 2), S('M12 4.5V10.82M12 17.05V22', 1, 2), dot(12, 3, 1.5, 1));
  }

}
