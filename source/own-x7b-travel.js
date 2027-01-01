/* Travel: beach, camping, maps and papers. */
{
  const { join, pg, bx, arc, bez, seg, D, ln, dot, ring, win, B, S, SL, O, add } = X7B;

  add('hammock', 'hammock, rest, relax, nap, garden, holiday, swing, beach',
    SL([2.5, 5], [4, 21]), SL([21.5, 5], [20, 21]), SL([2.9, 8], [5.5, 11.5]), SL([21.1, 8], [18.5, 11.5]),
    B('M5.5 11.5Q12 14 18.5 11.5Q17 18.5 12 18.5Q7 18.5 5.5 11.5Z', ln(bez([8, 14.6], [10, 15.8], [14, 15.8], [16, 14.6]))));
  add('sun-lounger', 'sun lounger, deck chair, sunbed, pool, beach, recliner, sunbathe, holiday',
    B(pg([[2, 6], [5, 4.5], [10, 12.5], [22, 12.5], [22, 16], [8, 16]], 1)),
    SL([9, 16], [6.5, 21]), SL([19, 16], [20.5, 21]));
  add('beach-umbrella', 'beach umbrella, parasol, sun shade, beach, summer, sand, holiday, seaside',
    B('M2.5 11.5C2.5 6 7 2.5 12 2.5S21.5 6 21.5 11.5Q18.3 9.6 15.2 11.5Q12 9.6 8.8 11.5Q5.7 9.6 2.5 11.5Z',
      ln(bez([11.4, 3.8], [9.5, 5.5], [8.8, 7.5], [8.8, 10])), ln(bez([12.6, 3.8], [14.5, 5.5], [15.2, 7.5], [15.2, 10]))),
    SL([12, 11], [12, 19.5]), S('M4 21.5Q12 17 20 21.5', 2));
  add('sunscreen', 'sunscreen, sunblock, lotion, spf, sun cream, skin care, bottle, summer', 
    B(bx(8.5, 2, 15.5, 4.8, .8)),
    B(pg([[9, 6], [15, 6], [18, 9.5], [18, 22], [6, 22], [6, 9.5]], 1.2), dot(12, 15.5, 2),
      ...[0, 45, 90, 135, 180, 225, 270, 315].map(a => ln(arc(12, 15.5, 3.2, 3.2, a, a, 1).slice(0, 1).concat(arc(12, 15.5, 4.6, 4.6, a, a, 1).slice(0, 1))))));
  add('snorkel', 'snorkel, diving mask, swim, scuba, goggles, sea, underwater, holiday',
    B('M2 8.5Q2 7 3.5 7H14.5Q16 7 16 8.5V12.5Q16 16 12.8 16Q11 16 10.3 14.3Q9 12.8 7.7 14.3Q7 16 5.2 16Q2 16 2 12.5Z', win(bx(4.3, 9.3, 13.7, 11.8, 1.2))),
    S('M20 2.5V16.5Q20 20.8 15.8 20.8Q13.5 20.8 12.3 19.8', 2.5),
    B(bx(8.5, 17.8, 11.8, 21.8, 1.2)));
  add('camera-travel', 'travel camera, photo, holiday, tourist, strap, sightseeing, picture, trip',
    S('M5 9C5 -.3 19 -.3 19 9', 2),
    B(bx(2.5, 8.5, 21.5, 21.5, 2.5), ring(11, 15, 3.4), dot(18, 12, 1.1)));

  add('luggage-cart', 'luggage cart, trolley, hotel, bellboy, baggage, suitcase, porter, carry',
    S('M4.5 18V7Q4.5 2.5 9 2.5H15Q19.5 2.5 19.5 7V18', 2), B(bx(2.5, 17, 21.5, 19.2, .8)),
    O(6, 21.3, 1.4), O(18, 21.3, 1.4),
    S('M10 10V8H14V10', 1.5), B(bx(7.5, 10, 16.5, 17, 1.2), ln([[10, 11.5], [10, 15.5]]), ln([[14, 11.5], [14, 15.5]])));
  add('luggage-tag', 'luggage tag, baggage label, name tag, suitcase, travel, address, airport, label',
    S('M12 10C7.5 7 7.5 2 12 2S16.5 7 12 10', 1.5),
    B(pg([[12, 6.5], [18, 10.5], [18, 22], [6, 22], [6, 10.5]], 1.2), dot(12, 10.5, 1.3), ln([[9, 15], [15, 15]], 1.1), ln([[9, 18.5], [13, 18.5]], 1.1)));
  add('globe-route', 'globe route, world trip, flight path, itinerary, around the world, travel, journey, map',
    B(C(12, 15, 7.5), ln([[5.2, 15], [18.8, 15]]), D(P(arc(12, 15, 3.4, 7.5, 0, 360, 40), 0, true), seg(arc(12, 15, 3.4, 6.9, 0, 360, 48), .9))),
    S(P(arc(12, 14.5, 10.5, 11, 220, 320), 0, false), 1.6), O(3.6, 7.6, 1.7), O(20.4, 7.6, 1.7));
  add('signpost', 'signpost, direction sign, crossroads, way, guide, post, which way, travel',
    B(pg([[4, 3.5], [17.5, 3.5], [20.8, 6.5], [17.5, 9.5], [4, 9.5]], .8)),
    B(pg([[20, 11.5], [6.5, 11.5], [3.2, 14.5], [6.5, 17.5], [20, 17.5]], .8)),
    SL([12, 1.5], [12, 3.5]), SL([12, 9.5], [12, 11.5]), SL([12, 17.5], [12, 22]), SL([8.5, 22], [15.5, 22]));
  add('map-pin', 'map pin, location, place, marker, gps, address, here, destination',
    B('M12 22.5C9 19 4.5 14.5 4.5 9.5a7.5 7.5 0 0 1 15 0C19.5 14.5 15 19 12 22.5Z', win(C(12, 9.5, 3))));
  add('map-pins', 'map pins, locations, places, markers, stops, two points, route, destinations',
    B('M8 22C6 19.5 2.2 15.5 2.2 12a5.8 5.8 0 0 1 11.6 0C13.800 15.5 10 19.5 8 22Z', win(C(8, 12, 2.2))),
    B('M18 14.5C16.7 12.8 14.2 10 14.2 6.3a3.8 3.8 0 0 1 7.6 0C21.8 10 19.3 12.8 18 14.5Z', dot(18, 6.3, 1.3)));
  add('binoculars', 'binoculars, field glasses, view, spy, birdwatching, safari, look, zoom',
    B(pg([[5, 3.5], [9.5, 3.5], [10.5, 11], [10.5, 21], [2, 21], [2, 14]], 2), ring(6.25, 17, 2.1)),
    B(pg([[19, 3.5], [14.5, 3.5], [13.5, 11], [13.5, 21], [22, 21], [22, 14]], 2), ring(17.75, 17, 2.1)),
    B(bx(10.5, 9, 13.5, 13, 0)));
  add('sleeping-bag', 'sleeping bag, camping, bedroll, rolled, sleep, outdoor, hiking, mat',
    B('M17 6.5H5Q2 6.5 2 13T5 19.5H17Z', ln([[6.5, 8], [6.5, 18]]), ln([[11, 8], [11, 18]])),
    B(C(17, 13, 5.5), D(P([...arc(17, 13, 3, 3, 180, 360), ...arc(16.4, 13, 2.4, 2.4, 0, 180), ...arc(17.1, 13, 1.7, 1.7, 180, 300)], 0, false),
      seg([...arc(17, 13, 3, 3, 180, 360), ...arc(16.4, 13, 2.4, 2.4, 0, 180), ...arc(17.1, 13, 1.7, 1.7, 180, 300)], .85))));
  add('tent-camping', 'tent, camping, camp site, outdoor, hiking, adventure, shelter, night',
    B(pg([[12, 4], [22, 20.5], [2, 20.5]], 1), win(pg([[12, 11.5], [16, 19.2], [8, 19.2]], .6))),
    SL([12, 4.5], [10, 2]), SL([12, 4.5], [14, 2]), SL([1.5, 21], [22.5, 21]));

  add('menorah', 'menorah, jewish, judaism, seven lamps, candelabrum, temple, faith, israel',
    ...[3.1, 6.2, 9.2].map(r => S(`M${12 - r} 7A${r} ${r} 0 0 0 ${12 + r} 7`, 1.6)),
    SL([12, 7], [12, 21]), SL([7.5, 21.5], [16.5, 21.5]),
    ...[-9.2, -6.2, -3.1, 0, 3.1, 6.2, 9.2].map(x => O(12 + x, 4, 1.05)));
  add('kaaba', 'kaaba, mecca, islam, hajj, umrah, qibla, muslim, mosque',
    B(pg([[2.5, 7], [12, 3], [21.5, 7], [21.5, 18], [12, 22], [2.5, 18]], .8),
      ln([[4, 7.4], [12, 10.4], [20, 7.4]]), ln([[3.5, 11], [12, 14.3], [20.5, 11]], 1.3), ln([[12, 15.8], [12, 20.5]]),
      win(pg([[15, 15.6], [17.8, 14.5], [17.8, 18.4], [15, 19.5]], .3))));
  add('lantern-sky', 'sky lantern, paper lantern, floating lantern, festival, wish, night, celebration, lamp',
    B('M12 1.8C17 1.8 20 4 19.3 8.5L16.5 17.5H7.5L4.7 8.5C4 4 7 1.8 12 1.8Z',
      ln(bez([9.6, 4], [8, 7], [9, 12], [10, 16])), ln(bez([14.4, 4], [16, 7], [15, 12], [14, 16]))),
    B('M12 19C14 20.8 14 23 12 23S10 20.8 12 19Z'));
  add('balloon-heart', 'heart balloon, love, valentine, party, romance, gift, float, celebration',
    B('M12 16.5C7 13.5 3 10.5 3 7C3 4 5.2 2 7.8 2C9.8 2 11.2 3 12 4.6C12.8 3 14.2 2 16.2 2C18.8 2 21 4 21 7C21 10.500 17 13.5 12 16.5Z', ln(bez([5.8, 8], [5.4, 5.8], [6.4, 4.6], [8.4, 4.6]), 1.1)),
    B(pg([[12, 16.5], [13.8, 18.5], [10.2, 18.5]], .3)),
    S('M12 18.5C14.5 19.8 9.5 21 12 22.8', 1.4));
  add('wedding-rings', 'wedding rings, marriage, engagement, love, couple, bands, ring, anniversary',
    S(C(8.3, 15, 6), 2.2), S(C(15.7, 15, 6), 2.2), B(pg([[6.2, 2.5], [10.4, 2.5], [11.8, 4.6], [8.3, 7.8], [4.8, 4.6]], .3)));
  add('invitation', 'invitation, invite, rsvp, envelope, card, wedding, party, letter',
    B(pg([[5, 9.8], [5, 2], [19, 2], [19, 9.8], [12, 14.5]], .8),
      dot(10.6, 6.3, 1.6), dot(13.4, 6.3, 1.6), D('M9 6.8L12 10L15 6.8', 'M9.1 6.8L12 10L14.9 6.8L12 6.3Z')),
    B(pg([[2.5, 10.5], [12, 16.8], [21.5, 10.5], [21.5, 22], [2.5, 22]], 1), ln([[4, 21], [9.3, 16.3]]), ln([[20, 21], [14.7, 16.3]])));
  add('passport', 'passport, travel document, identity, border, visa, citizen, booklet, airport',
    B(bx(4.5, 2, 19.5, 22, 2.5), ring(12, 9.8, 4.2), ln([[8.4, 9.8], [15.6, 9.8]], .9), D(P(arc(12, 9.8, 1.8, 4.2, 0, 360), 0, true), seg(arc(12, 9.8, 1.8, 3.6, 90, 270), .8) + seg(arc(12, 9.8, 1.8, 3.6, -90, 90), .8)),
      ln([[8.5, 18], [15.5, 18]], 1.2)));
  add('visa', 'visa, entry stamp, permit, immigration, approval, passport page, border, travel',
    B(bx(3, 2.5, 21, 21.5, 2), ln([[6.5, 6.5], [15, 6.5]], 1.1), ln([[6.5, 10], [11, 10]], 1.1),
      ring(14, 15, 4.3), ln([[12.2, 15], [13.6, 16.4], [16, 13.8]], 1.1)));
  add('boarding-pass', 'boarding pass, flight ticket, plane ticket, airline, gate, airport, travel, check in',
    B('M2 5H14.5a2 2 0 0 0 4 0H22V19H18.5a2 2 0 0 0-4 0H2Z',
      win('M13 12L11.800 11H9.6L7.6 7.8H6.4L7.3 11H5.6L4.7 9.9H3.9L4.5 12L3.9 14.1H4.7L5.6 13H7.3L6.4 16.2H7.6L9.6 13H11.8Z'),
      ln([[16.5, 9.5], [16.5, 11]]), ln([[16.5, 13], [16.5, 14.5]]), ln([[19.7, 9], [19.7, 15]], 1.2)));
}
