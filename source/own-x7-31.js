/* Banking, tills and bills, drawn on the project 24-grid. */
{
  const I = (name, keys, parts) => icon({ name, src: 'own', keys, parts });
  const join = (d, h) => typeof d === 'function' ? (s, b) => d(s, b) + h : d + h;
  const B = (d, holes = '') => ({ line: d, body: d, solid: join(d, holes) });
  const F = d => ({ tone: 2, line: d, body: d, solid: d });
  const T = (d, w = 2.2) => ({ tone: 2, line: d, solid: d, width: w });
  const H = (holes, line, fill) => [{ tone: 2, style: 'line', line, fill }, { tone: 2, style: 'solid', tones: ['duotone'], solid: holes }];
  const R = (x, y, X, Y, r = 2) => s => box(x, y, X, Y, s ? 0 : r);
  {
    const body = R(2.5, 2.5, 21.5, 21.5, 2.5), screen = box(6, 5.5, 18, 11.5), slot = box(6, 15, 18, 16.5);
    I('atm', 'atm, cash machine, cashpoint, withdraw, bank, money, teller, cash', [
      B(body, screen + slot),
      ...H(screen + slot, screen),
      { tone: 2, line: 'M8.5 16V20H15.5V16', solid: box(8.5, 16.5, 15.5, 20), body: box(8.5, 16, 15.5, 20) }
    ]);
  }
  {
    const base = R(2.5, 16, 21.5, 21.5, 1.5), top = s => P([[5, 16], [6.5, 9], [17.5, 9], [19, 16]], s ? 0 : 1);
    const keys = [9, 12, 15].map(x => C(x, 11.5, .9) + C(x, 14, .9)).join('');
    I('cash-register', 'cash register, till, checkout, pos, shop, sales, cashier, payment', [
      B(top, keys), ...H(keys, '', keys),
      F(base),
      { tone: 2, line: R(6, 2.5, 14, 6, .5), body: R(6, 2.5, 14, 6, .5), solid: box(6, 2.5, 14, 6) },
      T('M10 6V9', 2)
    ]);
  }
  const slip = s => P([[4.5, 2.25], [19.5, 2.25], [19.5, 21], [17, 19.25], [14.5, 21], [12, 19.25], [9.5, 21], [7, 19.25], [4.5, 21]], s ? 0 : .5);
  {
    const page = s => P([[4, 2.25], [14.5, 2.25], [20, 7.75], [20, 21.75], [4, 21.75]], s ? 0 : 2);
    const rows = box(7.25, 11, 16.75, 12.5) + box(7.25, 14.5, 16.75, 16), sum = box(11.75, 18, 16.75, 19.5);
    I('invoice', 'invoice, bill, billing, statement, payment due, accounting, document, receipt', [
      B(page, rows + sum + box(7.25, 6, 11.5, 7.5)),
      ...H(rows + sum, 'M7.5 11.75H16.5M7.5 15.25H16.5M12 18.75H16.5M7.5 6.75H11')
    ]);
    const sign = 'M12 5.75V14M14.25 7.75C13.75 7 13 6.75 12 6.75C10.75 6.75 10 7.25 10 8.25C10 10.25 14.25 9.25 14.25 11.5C14.25 12.5 13.25 13 12 13C11 13 10.25 12.75 9.75 12';
    const rows2 = box(8, 15.5, 16, 17);
    I('bill', 'bill, receipt, check, charge, payment, expense, invoice, total', [
      B(slip, rows2 + C(12, 9.75, 5)), ...H(rows2, 'M8.5 16.25H15.5'),
      T(sign, 1.5)
    ]);
    const pct = C(9.25, 10.5, 1.6) + C(14.75, 16, 1.6);
    I('tax', 'tax, taxes, vat, duty, percentage, revenue, receipt, finance', [
      B(slip, pct + 'M14.6 8.6L15.9 9.9L9.4 17.9L8.1 16.6Z'),
      ...H(pct + 'M14.6 8.6L15.9 9.9L9.4 17.9L8.1 16.6Z', '', pct),
      { tone: 2, style: 'line', line: 'M15 9.5L9 17M8 5.5H16' }
    ]);
  }
  {
    const a = C(6.5, 6.5, 4.25), b = C(17.5, 17.5, 4.25);
    I('percent', 'percent, percentage, discount, sale, rate, interest, offer, ratio', [
      { line: a, body: a, solid: C(6.5, 6.5, 5) + C(6.5, 6.5, 1.75) },
      { line: b, body: b, solid: C(17.5, 17.5, 5) + C(17.5, 17.5, 1.75) },
      T('M19.5 4.5L4.5 19.5', 2.6)
    ]);
  }
  {
    const roof = s => P([[12, 2.75], [20, 8], [4, 8]], s ? 0 : 1);
    I('bank-transfer', 'bank transfer, wire, send money, payment, transaction, deposit, iban, remittance', [
      B(roof), { tone: 2, line: 'M5 8V16.75M12 8V16.75M19 8V16.75', solid: 'M5 10.5V13M12 10.5V13M19 10.5V13', width: 2.4 },
      T('M4 16.75H19M16.5 14.5L19 16.75L16.5 19', 1.8),
      T('M19 20.5H5M7.5 18.5L5 20.5L7.5 22', 1.8)
    ]);
  }
  {
    const hand = 'M2.25 14.5H6C8.5 13 10 13.25 12 14.5H14.5Q16.25 14.75 15.75 16.5L20 15C22 14.5 22.5 16.5 21 17.5L14.5 21.25Q13.25 22 11.5 21.5L6 20H2.25Z';
    const a = C(9, 7.25, 3.5), b = C(17, 8.75, 3);
    I('hand-coins', 'hand coins, donate, give money, payment, charity, tip, salary, savings', [
      B(hand), F(a), B(b),
      { style: 'line', line: 'M10 17.5H15' }
    ]);
  }
  {
    const line = 'M2.5 19L9 12.5L13 15.5L20.5 7', head = 'M15 6H21.25V12.25';
    const area = 'M2.5 19L9 12.5L13 15.5L21 7V21.5H2.5Z';
    I('stock-up', 'stock up, rise, growth, profit, gain, market, shares, increase', [
      { tones: ['duotone'], body: area, solid: area },
      T(line + head, 2.6)
    ]);
    const down = 'M2.5 5L9 11.5L13 8.5L21 17V21.5H2.5Z';
    I('stock-down', 'stock down, fall, decline, loss, drop, market, shares, decrease', [
      { tones: ['duotone'], body: down, solid: down },
      T('M2.5 5L9 11.5L13 8.5L20.5 17M15 18H21.25V11.75', 2.6)
    ]);
  }
}
