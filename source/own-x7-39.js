/* Typographic signs and figures, drawn from the real marks (still icons, 16 styles). */
{
  /* registered: circle with a capital R inside; the R is a hole in solid normal and strong in solid duo */
  const ring = C(12, 12, 9.25);
  const disc = C(12, 12, 10);
  const r = 'M9 7 H12.5 A2.5 2.5 0 0 1 12.5 12 L15.2 17 H12.8 L11.1 13.4 V17 H9 Z' +
    'M11.1 8.5 H12.5 A1 1 0 0 1 12.5 10.5 H11.1 Z';
  icon({
    name: 'registered', src: 'own',
    keys: 'registered, trademark, copyright, legal, sign, letter r, circle, brand',
    parts: [
      { line: ring, body: ring, solid: disc + r },
      { style: 'line', fill: r, tone: 2 },
      { style: 'solid', tones: ['duotone'], solid: r, tone: 2 }
    ]
  });
}
{
  /* trademark: geometric sans T and M, no enclosing circle */
  const t = 'M2.5 3 H8.5 V6.6 H7.2 V21 H3.8 V6.6 H2.5 Z';
  const m = 'M12.2 3 H15.6 L16.85 6.09 L18.1 3 H21.5 V21 H18.1 V11.41 L16.85 14.49 L15.6 11.41 V21 H12.2 Z';
  icon({
    name: 'trademark', src: 'own',
    keys: 'trademark, brand, legal, letters, t, m, sign, mark, symbol',
    parts: [
      { line: t, body: t, solid: t },
      { line: m, body: m, solid: m, tone: 2 }
    ]
  });
}
{
  /* paragraph: pilcrow with left bowl, top bar and two legs */
  const mark = 'M9 3 H19.6 V21 H16.2 V6.4 H12.4 V21 H9 V12 A4.5 4.5 0 0 1 9 3 Z';
  const bowl = 'M9 3 V12 A4.5 4.5 0 0 1 9 3 Z';
  icon({
    name: 'paragraph', src: 'own',
    keys: 'paragraph, pilcrow, break, text, formatting, mark, sign, writer',
    parts: [
      { line: mark, body: mark, solid: mark },
      { style: 'line', tones: ['duotone'], fill: bowl, tone: 2 },
      { style: 'solid', tones: ['duotone'], solid: bowl, tone: 2 }
    ]
  });
}
{
  /* section: double-curved section sign with flat upper-right and lower-left terminals */
  const ribbon =
    'M16.763 5.75 A5.5 5.5 0 0 0 6.5 8.5 L7.012 9.629 L15.012 16.629 L14.5 15.5' +
    'A2.5 2.5 0 0 1 9.835 16.75 A1.5 1.5 0 0 0 7.237 18.25' +
    'A5.5 5.5 0 0 0 17.5 15.5 L16.988 14.371 L8.988 7.371 L9.5 8.5' +
    'A2.5 2.5 0 1 1 14.165 7.25 A1.5 1.5 0 0 0 16.763 5.75 Z';
  const upper = 'M16.763 5.75 A5.5 5.5 0 0 0 6.5 8.5 L9.5 8.5' +
    'A2.5 2.5 0 1 1 14.165 7.25 A1.5 1.5 0 0 0 16.763 5.75 Z';
  icon({
    name: 'section', src: 'own',
    keys: 'section, sign, paragraph, legal, clause, symbol, mark, text, dual curve',
    parts: [
      { line: ribbon, body: ribbon, solid: ribbon },
      { style: 'line', tones: ['duotone'], fill: upper, tone: 2 },
      { style: 'solid', tones: ['duotone'], solid: upper, tone: 2 }
    ]
  });
}
{
  /* quote: opening double quotation marks, flat bottoms and tails rising to the right */
  const left = 'M3.5 20 V11 C3.5 6.5 6 3 9.5 3 L10 6 C7.5 6.5 6.5 8.5 6.5 11 V20 Z';
  const right = 'M14 20 V11 C14 6.5 16.5 3 20 3 L20.5 6 C18 6.5 17 8.5 17 11 V20 Z';
  icon({
    name: 'quote', src: 'own',
    keys: 'quote, quotation, speech, open, citation, marks, text, punctuation',
    parts: [
      { line: left, body: left, solid: left },
      { line: right, body: right, solid: right, tone: 2 }
    ]
  });
}
{
  /* quote-close: closing double quotation marks, flat tops and tails falling to the left */
  const left = 'M10 3 V12 C10 16.5 7.5 20 4 20 L3.5 17 C6 16.5 7 14.5 7 12 V3 Z';
  const right = 'M20.5 3 V12 C20.5 16.5 18 20 14.5 20 L14 17 C16.5 16.5 17.5 14.5 17.5 12 V3 Z';
  icon({
    name: 'quote-close', src: 'own',
    keys: 'quote, close, quotation, speech, citation, marks, text, punctuation',
    parts: [
      { line: left, body: left, solid: left },
      { line: right, body: right, solid: right, tone: 2 }
    ]
  });
}
{
  /* number-one: geometric sans figure 1 with angled flag, stem and base */
  const one = 'M7 7.5 L10.7 3 H14.1 V17.6 H17 V21 H7.5 V17.6 H10.7 V7.8 L7 12.3 Z';
  const base = 'M7.5 17.6 H17 V21 H7.5 Z';
  icon({
    name: 'number-one', src: 'own',
    keys: 'one, 1, number, digit, figure, first, count, numeral, maths',
    parts: [
      { line: one, body: one, solid: one },
      { style: 'line', tones: ['duotone'], fill: base, tone: 2 },
      { style: 'solid', tones: ['duotone'], solid: base, tone: 2 }
    ]
  });
}
{
  /* number-two: geometric sans figure 2 with upper arch, diagonal and base */
  const two =
    'M5.3 8.5 A6.2 6.2 0 0 1 18.2 8.5 L17.702 9.702 L7.702 19.702 L6.5 20.2' +
    'H17.5 A1.7 1.7 0 0 0 17.5 16.8 H6.5 L5.298 17.298 L15.298 7.298 L15.2 8.5' +
    'A2.8 2.8 0 0 0 9.7 8.5 A1.7 1.7 0 0 1 5.3 8.5 Z';
  const base = 'M6.5 16.8 H17.5 V20.2 H6.5 Z';
  icon({
    name: 'number-two', src: 'own',
    keys: 'two, 2, number, digit, figure, second, numeral, maths, count',
    parts: [
      { line: two, body: two, solid: two },
      { style: 'line', tones: ['duotone'], fill: base, tone: 2 },
      { style: 'solid', tones: ['duotone'], solid: base, tone: 2 }
    ]
  });
}
{
  /* number-three: geometric sans figure 3 with two bowls open on the left */
  const three =
    'M7 6.5 C7 3.5 9 3 12 3 C15.5 3 17.5 5 17.5 8' +
    'C17.5 10.2 15 11.2 8.5 11.3 V12.7 C15 12.8 17.5 13.8 17.5 16' +
    'C17.5 19 15 21 12 21 C9 21 7 19.5 7 17.5 H10.4' +
    'C10.4 19 11 19.6 12 19.6 C13.8 19.6 14.1 18 14.1 16' +
    'C14.1 14.5 13.5 13.7 12.5 13.7 V10.3' +
    'C13.5 10.3 14.1 9.5 14.1 8 C14.1 6 13.8 4.4 12 4.4' +
    'C11 4.4 10.4 5 10.4 6.5 Z';
  const upper = 'M7 6.5 C7 3.5 9 3 12 3 C15.5 3 17.5 5 17.5 8' +
    'C17.5 10.2 15 11.2 8.5 11.3 L12.5 10.3' +
    'C13.5 10.3 14.1 9.5 14.1 8 C14.1 6 13.8 4.4 12 4.4' +
    'C11 4.4 10.4 5 10.4 6.5 Z';
  icon({
    name: 'number-three', src: 'own',
    keys: 'three, 3, number, digit, figure, third, numeral, maths, count',
    parts: [
      { line: three, body: three, solid: three },
      { style: 'line', tones: ['duotone'], fill: upper, tone: 2 },
      { style: 'solid', tones: ['duotone'], solid: upper, tone: 2 }
    ]
  });
}
