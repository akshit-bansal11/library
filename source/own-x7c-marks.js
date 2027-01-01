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
    { style: 'line', line: 'M19 3.5H9.75A4.75 4.75 0 0 0 9.75 13H12M12 3.5V21M17 3.5V21', body: 'M12 3.5H9.75A4.75 4.75 0 0 0 9.75 13H12Z' },
    { style: 'solid', solid: 'M9.5 3H20V6H19V21H16V6H13.5V21H10.5V13H9.5A5 5 0 0 1 9.5 3Z' },
    strong('M9.5 3H13.5V13H9.5A5 5 0 0 1 9.5 3Z')
  ]);
  {
    /* The two S are the same, half a turn apart; each ends on the other. */
    const top = 'M15.5 5C15 3.4 13.6 2.5 12 2.5C10 2.5 8.5 3.7 8.5 5.5C8.5 8.5 15.5 10.5 15.5 14.5C15.5 15.25 15 15.9 14.24 16.23';
    const low = 'M8.5 19C9 20.6 10.4 21.5 12 21.5C14 21.5 15.5 20.3 15.5 18.5C15.5 15.5 8.5 13.5 8.5 9.5C8.5 8.75 9 8.1 9.76 7.77';
    I('section', 'section sign, legal, law, clause, paragraph mark, document, typography, symbol', [
      { style: 'line', body: 'M9.76 7.77C12 9.5 15.5 11.5 15.5 14.5C15.5 15.25 15 15.9 14.24 16.23C12 14.5 8.5 12.5 8.5 9.5C8.5 8.75 9 8.1 9.76 7.77Z' },
      T(top), { line: low, solid: low, width: 2.4 }
    ]);
  }
  {
    /* Three equal arrows round a triangle: each comes from one side, turns the corner and points along the next. */
    const cx = 12, len = 16.8, H = len * Math.sqrt(3) / 2, topY = 3.8;
    const V = [[cx, topY], [cx + len / 2, topY + H], [cx - len / 2, topY + H]];
    const toward = (a, b, d) => [a[0] + (b[0] - a[0]) * d / len, a[1] + (b[1] - a[1]) * d / len];
    const at = p => n(p[0]) + ' ' + n(p[1]);
    const arrow = k => {
      const a = V[k], b = V[(k + 1) % 3], c = V[(k + 2) % 3];
      const base = toward(b, c, 5), tip = toward(b, c, 8.6), px = -(c[1] - b[1]) / len * 2.4, py = (c[0] - b[0]) / len * 2.4;
      const shaft = s => `M${at(toward(b, a, 5))}` + (s ? `L${at(b)}` : `L${at(toward(b, a, 1.6))}Q${at(b)} ${at(toward(b, c, 1.6))}`) + `L${at(base)}`;
      const head = `M${at(tip)}L${n(base[0] + px)} ${n(base[1] + py)}L${n(base[0] - px)} ${n(base[1] - py)}Z`;
      return [shaft, head];
    };
    I('recycle', 'recycle, recycling, reuse, eco, environment, green, sustainable, arrows', [
      { style: 'line', body: s => s ? `M${at(V[0])}L${at(V[1])}L${at(V[2])}Z` : P(V, 1.6) },
      ...[0, 1, 2].flatMap(k => {
        const [shaft, head] = arrow(k), tone = k ? 1 : 2;
        return [
          { tone, line: shaft, solid: shaft, width: 2.5 },
          { tone, style: 'line', line: (s, b) => b ? '' : head, fill: (s, b) => b ? head : '' },
          { tone, style: 'solid', solid: head }
        ];
      })
    ]);
  }
  {
    /* Three open horns round a small ring; the horns touch each other. Bold leaves the ring out. */
    const horn = (x, y, a) => {
      const p = t => `${n(x + 4.5 * Math.cos(t * Math.PI / 180))} ${n(y + 4.5 * Math.sin(t * Math.PI / 180))}`;
      return `M${p(a + 45)}A4.5 4.5 0 1 1 ${p(a - 45)}`;
    };
    const at = [[12, 7.8, -90], [16.503, 15.6, 30], [7.497, 15.6, 150]], ring = C(12, 13, 2.6);
    I('biohazard', 'biohazard, biological hazard, danger, virus, infection, toxic, warning, lab', [
      /* Solid duo: a soft disc behind the mark. */
      { style: 'solid', tones: ['duotone'], solid: C(12, 13, 7) },
      ...at.map(([x, y, a]) => ({ tone: 2, line: horn(x, y, a), body: C(x, y, 4.5), solid: horn(x, y, a), width: 2.4 })),
      { tone: 2, line: (s, b) => b ? '' : ring, solid: ring, width: 1.3 }
    ]);
  }
  {
    /* Rolled up, with the spiral of the roll at the end and two straps. */
    const roll = s => s ? 'M15.5 6.25H2.5V18.75H15.5' : 'M15.5 6.25H5Q2.5 6.25 2.5 8.75V16.25Q2.5 18.75 5 18.75H15.5';
    const end = C(15.5, 12.5, 6.25);
    const spiral = 'M15.5 18.75A4.75 4.75 0 0 1 15.5 9.25A3.25 3.25 0 0 1 15.5 15.75A1.75 1.75 0 0 1 15.5 12.25';
    const body = s => (s ? 'M11.63 6.25H2.5V18.75H11.63' : 'M11.63 6.25H5Q2.5 6.25 2.5 8.75V16.25Q2.5 18.75 5 18.75H11.63') + 'A7.35 7.35 0 0 1 11.63 6.25Z';
    const straps = 'M4.5 6.25H5.6V18.75H4.5ZM7 6.25H8.1V18.75H7Z';
    I('sleeping-bag', 'sleeping bag, camping, bedroll, rolled, sleep, outdoor, hiking, mat', [
      { style: 'line', line: roll, body: roll },
      { style: 'solid', solid: s => body(s) + straps },
      { tone: 2, line: end, body: end, solid: end + C(15.5, 12.5, 3.8) + C(15.5, 12.5, 2.2) },
      { tone: 2, style: 'line', line: (s, b) => b ? 'M6.25 6.25V18.75' : 'M5 6.25V18.75M8 6.25V18.75' + spiral },
      { tone: 2, style: 'line', fill: (s, b) => b ? C(15.5, 12.5, 1.6) : '' },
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
      /* Each arm starts on the ring of its node and stops short of the next one. */
      T('M13.27 8.65L15.75 13', 2.2), T('M16 17.5H11', 2.2), { line: 'M6.77 15.35L9.25 11', solid: 'M6.77 15.35L9.25 11', width: 2.2 },
      F(dots)
    ]);
  }
}
