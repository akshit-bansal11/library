/* Original geometric numerals and gender signs. */
{
  const reverseCircle = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 1 ${2 * r} 0a${r} ${r} 0 1 1 ${-2 * r} 0Z`;
  const ellipse = (x, y, rx, ry, sweep) => `M${x - rx} ${y}A${rx} ${ry} 0 1 ${sweep} ${x + rx} ${y}A${rx} ${ry} 0 1 ${sweep} ${x - rx} ${y}Z`;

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
