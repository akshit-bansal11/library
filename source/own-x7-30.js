/* Cash, savings and cards, drawn on the project 24-grid. */
{
  const I = (name, keys, parts) => icon({ name, src: 'own', keys, parts });
  const join = (d, h) => typeof d === 'function' ? (s, b) => d(s, b) + h : d + h;
  const B = (d, holes = '') => ({ line: d, body: d, solid: join(d, holes) });
  const F = d => ({ tone: 2, line: d, body: d, solid: d });
  const T = (d, w = 2.2) => ({ tone: 2, line: d, solid: d, width: w });
  const H = (holes, line, fill) => [{ tone: 2, style: 'line', line, fill }, { tone: 2, style: 'solid', tones: ['duotone'], solid: holes }];
  const R = (x, y, X, Y, r = 2) => s => box(x, y, X, Y, s ? 0 : r);
  const oval = (x, y, a, b) => `M${n(x - a)} ${y}a${a} ${b} 0 1 0 ${n(2 * a)} 0a${a} ${b} 0 1 0 ${n(-2 * a)} 0Z`;
  {
    const a = C(9, 9, 6.25), b = C(15, 15, 6.25), one = 'M8 6.5H10V12H8.75V8H8Z';
    I('coins', 'coins, money, cash, change, savings, currency, payment, tokens', [
      { line: b, body: b, solid: 'M16.86 8.25A7 7 0 1 1 8.25 16.86A7.9 7.9 0 0 0 16.86 8.25Z' }, { tone: 2, line: a, body: a, solid: C(9, 9, 7) + 'M8 5.75H10V12.25H8.75V7.25H8Z' },
      { tone: 2, style: 'line', line: 'M9 6.5V11.5' },
      T('M14.5 13L16 12.5V18', 1.6)
    ]);
  }
  {
    const stack = (x, X, y) => {
      const rx = (X - x) / 2, cx = x + rx;
      let d = `M${x} ${y}V20A${rx} 1.75 0 0 0 ${X} 20V${y}`;
      return { d: d + 'Z', top: oval(cx, y, rx, 1.75), rims: [y + 4, y + 8].filter(v => v < 19).map(v => `M${x} ${v}A${rx} 1.75 0 0 0 ${X} ${v}`).join('') };
    };
    const a = stack(2.5, 11, 12), b = stack(13, 21.5, 5);
    const gaps = (x, y) => `M${x} ${y}q4.25 2.5 8.5 0v1.1q-4.25 2.5 -8.5 0Z`;
    I('coin-stack', 'coin stack, coins, money, savings, wealth, pile, finance, growth', [
      { line: a.d + a.top + a.rims, body: a.d, solid: a.d + gaps(2.5, 13) + gaps(2.5, 17) },
      { tone: 2, line: b.d + b.top + b.rims, body: b.d, solid: b.d + gaps(13, 6) + gaps(13, 10) + gaps(13, 14) },
      { style: 'solid', solid: a.top }, { tone: 2, style: 'solid', solid: b.top }
    ]);
  }
  {
    const note = R(2.25, 5.5, 21.75, 18.5, 1.5), mid = C(12, 12, 3.25), dots = C(5.75, 12, 1.1) + C(18.25, 12, 1.1);
    I('banknote', 'banknote, bill, cash, money, paper money, currency, payment, note', [
      B(note, mid + dots),
      ...H(mid + dots, mid, dots)
    ]);
  }
  {
    const note = R(2.25, 8.5, 18, 19.5, 1.5), mid = C(10.1, 14, 2.5);
    I('banknotes', 'banknotes, bills, cash, money, stack, wad, currency, salary', [
      B(note, mid), ...H(mid, mid),
      T('M5.5 5H21.5V15.5', 2.2)
    ]);
  }
  {
    const sack = 'M9 7.5C5 10 2.75 13.5 2.75 17C2.75 20.25 5 21.75 12 21.75C19 21.75 21.25 20.25 21.25 17C21.25 13.5 19 10 15 7.5Z';
    const s = 'M14 12.75C13.5 12 12.75 11.75 12 11.75C11 11.75 10.25 12.25 10.25 13.25C10.25 14.25 11 14.5 12 14.75C13.25 15 14 15.5 14 16.5C14 17.5 13 18 12 18C11.25 18 10.5 17.75 10 17';
    const neck = s2 => P([[9, 7.25], [7.5, 2.5], [10.5, 3.5], [12, 2.25], [13.5, 3.5], [16.5, 2.5], [15, 7.25]], s2 ? 0 : .75);
    I('money-bag', 'money bag, sack, cash, wealth, loot, savings, fortune, bank', [
      B(sack, C(12, 14.75, 5)),
      F(neck),
      T(s + 'M12 10.5V11.75M12 18V19.25', 1.6)
    ]);
  }
  {
    const pig = 'M4.5 12C4.5 8.5 8 6 12 6C13.25 6 14.25 6.25 15.25 6.5L18.75 4.25V8.5C19.75 9.5 20.25 10.5 20.5 11H22V15.5H20C19.25 16.75 18.5 17.5 17.5 18V21H14.5V18.75H10V21H7V18C5.5 16.75 4.5 14.75 4.5 12Z';
    const eye = C(16.75, 10.75, 1.1), slot = 'M9 8.5H13.5V9.9H9Z';
    I('piggy-bank', 'piggy bank, savings, save, money, pig, coins, budget, finance', [
      B(pig, eye + slot), ...H(eye + slot, 'M9.25 9.25H13.25', eye),
      T('M4.5 11.5C2.5 11.5 2 9.5 2.75 8.75', 1.6),
      T(C(11.25, 3.25, 1.5), 1.5)
    ]);
  }
  {
    const body = R(2.5, 3, 21.5, 19, 2), door = R(5.5, 6, 18.5, 16, 1), wheel = C(11, 11, 2.5);
    I('safe', 'safe, vault, strongbox, security, money, deposit, bank, lock', [
      B(body, box(5.5, 6, 18.5, 16, .75) + box(6.6, 7.1, 17.4, 14.9) + wheel + 'M14.75 9.5H16.25V12.5H14.75Z'),
      { tone: 2, style: 'line', line: 'M5.5 6H18.5V16H5.5Z' + wheel + 'M15.5 9.75V12.25' },
      { tone: 2, style: 'solid', tones: ['duotone'], solid: wheel + 'M14.75 9.5H16.25V12.5H14.75Z' },
      T('M6 19V21.5M18 19V21.5', 2.6)
    ]);
  }
  {
    const card = R(2.25, 5, 21.75, 19, 2.5), marks = box(2.25, 8.5, 21.75, 11) + box(5.5, 14.5, 9.5, 16.25);
    I('credit-card', 'credit card, debit card, bank card, payment, pay, visa, money, checkout', [
      B(card, marks),
      ...H(marks, 'M5.75 15.25H9.5', box(2.25, 8.5, 21.75, 11))
    ]);
  }
  {
    const card = R(2.25, 8, 18, 20, 2), marks = box(2.25, 11, 18, 13.25) + box(5, 15.75, 9, 17.25);
    I('credit-cards', 'credit cards, cards, wallet, payment methods, bank cards, debit, pay, money', [
      B(card, marks),
      ...H(marks, 'M5.25 16.5H9', box(2.25, 11, 18, 13.25)),
      T('M6 4.5H19.75Q21.5 4.5 21.5 6.25V16', 2.2)
    ]);
  }
}
