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
    block(Q([[2.5, 11], [12, 2.75], [21.5, 11], [19, 11], [19, 21.25], [5, 21.25], [5, 11]], 1), [door(9.5, 14.5, 14)]),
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
    block(B(3.25, 3.25, 20.75, 21.25, 2), [door(9.5, 14.5, 17)]), draw(cart), dot(10, 14.25, 1), dot(15.25, 14.25, 1),
    fill('M6 5.5H9L9.5 7H18L16.25 12.75H9L7.5 7.5L6 7.5Z'), doorLine(9.5, 14.5, 17.25), ground);
  const cutlery = 'M7.75 6V9.25C7.75 11.25 11 11.25 11 9.25V6M9.4 6V14M16.5 14V6C14.5 6.75 14 9 14 11.25H16.5';
  add('restaurant', 'restaurant, dining, food, eatery, diner, meal, cutlery',
    block(B(3.5, 2.75, 20.5, 21.25, 3), [door(9.5, 14.5, 17.5)]), draw(cutlery),
    fill('M7 5.5H8.5V8.5H8.75V5.5H10V8.5H10.25V5.5H11.75V9.5C11.75 10.75 10.75 11.5 10.25 11.75V15H8.5V11.75C8 11.5 7 10.75 7 9.5ZM17.25 5.25V15H15.5V12H13.5C13.5 8.5 14.75 6 17.25 5.25Z'),
    doorLine(9.5, 14.5, 17.75), ground);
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
    draw(C(12, 12, 1.75)), doorLine(10.25, 13.75, 16.25), panes(wins([4.75, 15, 2, 2.5], [17.25, 15, 2, 2.5])), flag(12, 2), ground);
  const columns = (xs, y, Y) => S(xs.map(x => `M${x} ${y}V${Y}`).join(''), 1, 2);
  const steps = [S('M3.5 18.75H20.5', 2, 1.75), ground];
  add('university', 'university, college, campus, education, dome, faculty, degree',
    shape('M6 10C6 6 8.75 4.25 12 4.25S18 6 18 10Z', [], 2), S('M12 4V1.75', 2, 1.6),
    shape(B(3.5, 10, 20.5, 12.25, .5)), columns([5.5, 9.75, 14.25, 18.5], 13.5, 17.5), steps);
  add('bank', 'bank, finance, money, banking, institution, savings, building',
    block(Q([[3, 9.25], [12, 2.75], [21, 9.25]], 1), [C(12, 6.75, 1.25)], 2), pip(12, 6.75, 1.1),
    columns([5.5, 9.75, 14.25, 18.5], 11.5, 17), steps);
  add('museum', 'museum, gallery, exhibition, heritage, art, history, culture',
    roof([[3, 4], [21, 4], [21, 7.75], [3, 7.75]], .75), S('M7 2.25H17', 2, 1.4),
    columns([4.75, 19.25], 9.75, 17), shape(Q([[8.25, 9.75], [15.75, 9.75], [15.75, 16.5], [12, 14.75], [8.25, 16.5]], .5), [C(12, 12, 1.25)], 2),
    pip(12, 12, 1.25), steps);
  const books = [B(6.5, 9, 9, 15.5, .5), B(10.25, 8, 13, 15.5, .5), Q([[14.25, 9], [16.25, 8.5], [18, 15], [16, 15.5]], .25)];
  add('library-building', 'library, books, reading, study, public library, building, knowledge',
    block(B(3.25, 5, 20.75, 21.25, 1.5), books), roof([[2.25, 3], [21.75, 3], [21.75, 5.25], [2.25, 5.25]], .75),
    books.map(d => draw(d)), S('M6 18.25H18', 2, 1.4), ground);
  const curtain = 'M4.5 7H12C11.5 11.5 9.5 13.5 7.5 14.25C9 16 9.5 18.5 9.5 20H4.5Z';
  const curtain2 = 'M19.5 7H12C12.5 11.5 14.5 13.5 16.5 14.25C15 16 14.5 18.5 14.5 20H19.5Z';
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
