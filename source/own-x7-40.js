/* Original geometric numerals and gender signs. */
{
  const reverseCircle = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 1 ${2 * r} 0a${r} ${r} 0 1 1 ${-2 * r} 0Z`;
  const ellipse = (x, y, rx, ry, sweep) => `M${x - rx} ${y}A${rx} ${ry} 0 1 ${sweep} ${x + rx} ${y}A${rx} ${ry} 0 1 ${sweep} ${x - rx} ${y}Z`;
  const numberIcon = (name, keys, shape, accent) => icon({
    name,
    src: 'own',
    keys,
    parts: [
      { style: 'line', line: shape, body: shape },
      { style: 'solid', solid: shape },
      { style: 'solid', tone: 2, tones: ['duotone'], solid: accent }
    ]
  });

  {
    const shape = s => P([[13, 3], [19, 3], [19, 21], [16, 21], [16, 15], [4, 15], [4, 12]], s ? 0 : .65) +
      P([[15, 6], [10, 12], [16, 12]], s ? 0 : .4);
    const accent = s => box(4, 12, 19, 15, s ? 0 : .55);
    numberIcon('number-four', 'four, 4, number, digit, maths, math, count, numeric', shape, accent);
  }

  {
    const shape = s => (s
      ? 'M5 3H19V6.5H8.5V10C11 9 14 9 16 10C18.5 11.5 19 13.5 19 15.5C19 19 16 21 12 21C8 21 5 19 5 15.5Z'
      : 'M5.75 3H18.25Q19 3 19 3.75V5.75Q19 6.5 18.25 6.5H9.25Q8.5 6.5 8.5 7.25V9.25Q8.5 10 9.25 10C11.5 9.5 14.5 9.25 16 10C18.5 11.5 19 13.5 19 15.5C19 19 16 21 12 21C8 21 5 19 5 15.5V3.75Q5 3 5.75 3Z') +
      ellipse(12, 15.5, 3.5, 3, 0);
    const accent = s => box(5, 3, 19, 6.5, s ? 0 : .5);
    numberIcon('number-five', 'five, 5, number, digit, maths, math, count, numeric', shape, accent);
  }

  {
    const shape = s => (s
      ? 'M5 15.5C5 11 7.5 3 12.5 3C14.5 3 16.5 3.2 18.5 4L18.5 8C16.5 6.5 14.5 5.5 12 5.5C9 5.5 7.05 8 7.05 11.61A7 5.5 0 1 1 5 15.5Z'
      : 'M5 15.5C5 11 7.5 3 12.5 3C14.5 3 16.5 3.2 17.75 4Q18.5 4 18.5 4.75L18.5 7.25Q18.5 8 17.75 8C16.2 6.65 14.5 5.5 12 5.5C9 5.5 7.05 8 7.05 11.61A7 5.5 0 1 1 5 15.5Z') +
      ellipse(12, 15.5, 3.5, 3, 0);
    const accent = () => ellipse(12, 15.5, 7, 5.5, 1) + ellipse(12, 15.5, 3.5, 3, 0);
    numberIcon('number-six', 'six, 6, number, digit, maths, math, count, numeric', shape, accent);
  }

  {
    const shape = s => P([[5, 3], [19, 3], [19, 6.5], [14.5, 6.5], [10, 21], [6.5, 21], [11, 6.5], [5, 6.5]], s ? 0 : .65);
    const accent = s => box(5, 3, 19, 6.5, s ? 0 : .5);
    numberIcon('number-seven', 'seven, 7, number, digit, maths, math, count, numeric', shape, accent);
  }

  {
    const shape = () => 'M12 3C15.8 3 19 5.4 19 8.5C19 10.5 15.9 11.2 15.9 12C15.9 12.8 19 13.5 19 15.5C19 18.6 15.8 21 12 21C8.2 21 5 18.6 5 15.5C5 13.5 8.1 12.8 8.1 12C8.1 11.2 5 10.5 5 8.5C5 5.4 8.2 3 12 3Z' +
      ellipse(12, 7.75, 3.5, 2.25, 0) + ellipse(12, 16.25, 4, 2.25, 0);
    const accent = () => 'M12 3C15.8 3 19 5.4 19 8.5C19 10.5 15.9 11.2 15.9 12L8.1 12C8.1 11.2 5 10.5 5 8.5C5 5.4 8.2 3 12 3Z' +
      ellipse(12, 7.75, 3.5, 2.25, 0);
    numberIcon('number-eight', 'eight, 8, number, digit, maths, math, count, numeric', shape, accent);
  }

  {
    const shape = s => (s
      ? 'M5 8.5C5 13 7.5 21 12.5 21C14.5 21 16.5 20.8 18.5 20L18.5 16C16.5 17.5 14.5 18.5 12 18.5C9 18.5 7.05 16 7.05 12.39A7 5.5 0 1 0 5 8.5Z'
      : 'M5 8.5C5 13 7.5 21 12.5 21C14.5 21 16.5 20.8 17.75 20Q18.5 20 18.5 19.25L18.5 16.75Q18.5 16 17.75 16C16.2 17.35 14.5 18.5 12 18.5C9 18.5 7.05 16 7.05 12.39A7 5.5 0 1 0 5 8.5Z') +
      ellipse(12, 8.5, 3.5, 3, 1);
    const accent = () => ellipse(12, 8.5, 7, 5.5, 0) + ellipse(12, 8.5, 3.5, 3, 1);
    numberIcon('number-nine', 'nine, 9, number, digit, maths, math, count, numeric', shape, accent);
  }

  {
    const shape = () => ellipse(12, 12, 7, 9, 1) + ellipse(12, 12, 3.25, 5.25, 0);
    const accent = () => 'M12 3A7 9 0 0 0 12 21L12 17.25A3.25 5.25 0 0 1 12 6.75Z';
    numberIcon('number-zero', 'zero, 0, number, digit, maths, math, count, numeric', shape, accent);
  }

  {
    const ringLine = C(9, 15, 4.5);
    const ringSolid = C(9, 15, 5.5) + reverseCircle(9, 15, 3.5);
    const arrowLine = L([12.18, 11.82], [20, 4]) + L([15, 4], [20, 4], [20, 9]);
    const arrowSolid = L([12.68, 11.32], [20, 4]) + L([15, 4], [20, 4], [20, 9]);
    icon({
      name: 'male',
      src: 'own',
      keys: 'male, man, mars, gender, masculine, boy, symbol, sign',
      parts: [
        { line: ringLine, body: ringLine, solid: ringSolid },
        { tone: 2, line: arrowLine, solid: arrowSolid, width: 3 }
      ]
    });
  }

  {
    const ringLine = C(12, 9, 4.5);
    const ringSolid = C(12, 9, 5.5) + reverseCircle(12, 9, 3.5);
    const line = L([12, 13.5], [12, 21]) + L([8, 18], [16, 18]);
    const solid = L([12, 14], [12, 21]) + L([8, 18], [16, 18]);
    icon({
      name: 'female',
      src: 'own',
      keys: 'female, woman, venus, gender, feminine, girl, symbol, sign',
      parts: [
        { line: ringLine, body: ringLine, solid: ringSolid },
        { tone: 2, line, solid, width: 3 }
      ]
    });
  }
}
