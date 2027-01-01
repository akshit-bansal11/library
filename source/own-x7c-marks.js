/* Signs and travel things drawn again: proper shapes, and less to blur in bold. */
{
  const I = (name, keys, parts) => icon({ name, src: 'own', keys, parts });
  const B = (d, holes = '') => ({ line: d, body: d, solid: typeof d === 'function' ? (s, b) => d(s, b) + holes : d + holes });
  const F = d => ({ tone: 2, line: d, body: d, solid: d });
  const T = (d, w = 2.4) => ({ tone: 2, line: d, solid: d, width: w });
  const strong = d => ({ tone: 2, style: 'solid', tones: ['duotone'], solid: d });
  const R = (x, y, X, Y, r = 2) => s => box(x, y, X, Y, s ? 0 : r);

  I('quote', 'quote, quotation mark, opening quote, speech, citation, blockquote, punctuation, text', [
    B('M3 15C3 9.5 5.5 6.5 9.5 5V8C8 8.8 7 10 6.75 11.25A3.75 3.75 0 1 1 3 15Z'),
    F('M14 15C14 9.5 16.5 6.5 20.5 5V8C19 8.8 18 10 17.75 11.25A3.75 3.75 0 1 1 14 15Z')
  ]);
  I('quote-close', 'closing quote, quotation mark, end quote, speech, citation, blockquote, punctuation, text', [
    B('M10 9C10 14.5 7.5 17.5 3.5 19V16C5 15.2 6 14 6.25 12.75A3.75 3.75 0 1 1 10 9Z'),
    F('M21 9C21 14.5 18.5 17.5 14.5 19V16C16 15.2 17 14 17.25 12.75A3.75 3.75 0 1 1 21 9Z')
  ]);
  I('paragraph', 'paragraph, pilcrow, text, new line, writing, editor, typography, formatting', [
    B('M9.5 3H20V6H19V21H16V6H13.5V21H10.5V13H9.5A5 5 0 0 1 9.5 3Z'),
    strong('M9.5 3H13.5V13H9.5A5 5 0 0 1 9.5 3Z')
  ]);
  {
    const top = 'M15.5 5.5C15 3.75 13.5 3 12 3C10 3 8.5 4.25 8.5 6C8.5 9.5 15.5 10.5 15.5 14C15.5 15.25 14.75 16.25 13.5 16.75';
    const low = 'M8.5 18.5C9 20.25 10.5 21 12 21C14 21 15.5 19.75 15.5 18C15.5 14.5 8.5 13.5 8.5 10C8.5 8.75 9.25 7.75 10.5 7.25';
    I('section', 'section sign, legal, law, clause, paragraph mark, document, typography, symbol', [
      { style: 'line', body: 'M10.5 7.25C12 9 15.5 10.5 15.5 14C15.5 15.25 14.75 16.25 13.5 16.75C12 15 8.5 13.5 8.5 10C8.5 8.75 9.25 7.75 10.5 7.25Z' },
      T(top), { line: low, solid: low, width: 2.4 }
    ]);
  }
  {
    /* Turned about (12, 13) in thirds. */
    const turn = (k, x, y) => {
      const a = k * 2 * Math.PI / 3, dx = x - 12, dy = y - 13;
      return n(12 + dx * Math.cos(a) - dy * Math.sin(a)) + ' ' + n(13 + dx * Math.sin(a) + dy * Math.cos(a));
    };
    const shaft = k => `M${turn(k, 18.24, 13.8)}L${turn(k, 19.5, 16)}Q${turn(k, 20.66, 18)} ${turn(k, 18.4, 18)}L${turn(k, 13.75, 18)}`;
    const head = k => `M${turn(k, 10.5, 18)}L${turn(k, 13.75, 15)}L${turn(k, 13.75, 21)}Z`;
    I('recycle', 'recycle, recycling, reuse, eco, environment, green, sustainable, arrows', [
      { style: 'line', body: 'M12 3L20.66 18H3.34Z' },
      ...[0, 1, 2].flatMap(k => [
        { tone: k ? 1 : 2, line: shaft(k), solid: shaft(k), width: 2.6 },
        { tone: k ? 1 : 2, line: head(k), solid: head(k) }
      ])
    ]);
    /* A crescent with its two horns pointing outward. */
    const moon = k => `M${turn(k, 9.42, 3.14)}A5.5 5.5 0 1 0 ${turn(k, 14.58, 3.14)}A4 4 0 1 1 ${turn(k, 9.42, 3.14)}Z`;
    const ring = C(12, 13, 4.25);
    I('biohazard', 'biohazard, biological hazard, danger, virus, infection, toxic, warning, lab', [
      F(moon(0)), B(moon(1)), B(moon(2)),
      { tone: 2, line: ring, solid: ring, width: 1.3 }
    ]);
  }
  {
    const roll = s => s ? 'M16 7.25H2.25V18.75H16' : 'M16 7.25H4.75Q2.25 7.25 2.25 9.75V16.25Q2.25 18.75 4.75 18.75H16', end = C(16, 13, 5.75);
    const straps = (s, b) => b ? 'M8 7.25H9.5V18.75H8Z' : 'M5.75 7.25H7V18.75H5.75ZM10 7.25H11.25V18.75H10Z';
    I('sleeping-bag', 'sleeping bag, camping, bedroll, rolled, sleep, outdoor, hiking, mat', [
      { line: roll, body: roll, solid: (s, b) => roll(s, b) + straps(s, b) },
      { tone: 2, line: end, body: end, solid: end + C(16, 13, 2.25) },
      { tone: 2, style: 'line', line: (s, b) => b ? 'M8.5 7.25V18.75' : 'M6.5 7.25V18.75M10.75 7.25V18.75' + C(16, 13, 2.25) },
      strong(straps)
    ]);
  }
  {
    const bed = 'M4.5 9.5Q12 13.5 19.5 9.5Q18.5 18 12 18Q5.5 18 4.5 9.5Z';
    I('hammock', 'hammock, rest, relax, nap, garden, holiday, swing, beach', [
      B(bed), strong('M12 11.5Q16 11.5 19.5 9.5Q18.5 18 12 18Z'),
      T('M2.5 3.5V21M21.5 3.5V21M2.5 6.5L4.5 9.5M21.5 6.5L19.5 9.5', 2)
    ]);
  }
  {
    const mask = 'M2 8Q2 6 4 6H14Q16 6 16 8V13Q16 17 12.5 17Q10.5 17 10 15Q9 13.5 8 15Q7.5 17 5.5 17Q2 17 2 13Z';
    const glass = box(4.5, 8.75, 13.5, 12.25, 1);
    I('snorkel', 'snorkel, diving mask, swim, scuba, goggles, sea, underwater, holiday', [
      { line: (s, b) => b ? mask : mask + glass, body: mask, solid: mask + glass },
      T('M20.25 2.5V16.5Q20.25 20.5 16 20.5H12', 2.6),
      F(R(9, 18.75, 12, 22, 1))
    ]);
  }
  {
    const card = 'M2.25 5H14.5a2 2 0 0 0 4 0H21.75V19H18.5a2 2 0 0 0-4 0H2.25Z';
    const plane = 'M12.5 12L11.3 11H9.6L8 7.8H6.8L7.5 11H6L5 9.9H4.3L4.9 12L4.3 14.1H5L6 13H7.5L6.8 16.2H8L9.6 13H11.3Z';
    I('boarding-pass', 'boarding pass, flight ticket, plane ticket, airline, gate, airport, travel, check in', [
      B(card, plane + 'M16 9H17V15H16Z'),
      { tone: 2, style: 'line', fill: plane, line: (s, b) => b ? '' : 'M16.5 9.5V11M16.5 13V14.5' },
      strong(plane + 'M16 9H17V15H16Z')
    ]);
  }
  {
    const dots = C(12, 6.5, 2.5) + C(5.5, 17.5, 2.5) + C(18.5, 17.5, 2.5);
    I('webhook', 'webhook, callback, event hook, integration, api trigger, developer, automation, connect', [
      { style: 'line', body: 'M12 6.5L18.5 17.5H5.5Z' },
      T('M12 6.5L15.75 13', 2.2), T('M18.5 17.5H11', 2.2), { line: 'M5.5 17.5L9.25 11', solid: 'M5.5 17.5L9.25 11', width: 2.2 },
      F(dots)
    ]);
  }
}
