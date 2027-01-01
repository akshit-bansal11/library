/* Calendar clock and currency signs, drawn on the project 24-grid. */
{
  const I = (name, keys, parts) => icon({ name, src: 'own', keys, parts });
  const T = (d, w = 3) => ({ tone: 2, line: d, solid: d, width: w });
  /* A sign covers its own duo fill, so a soft plate behind it makes duo differ from normal. */
  const plate = s => box(2, 2, 22, 22, s ? 0 : 5);
  const sign = (name, keys, ...strokes) => I(name, keys, [{ tones: ['duotone'], body: plate, solid: plate }, ...strokes.map(d => T(d, 2.6))]);
  {
    const page = 'M11 20.5H5.25Q3.25 20.5 3.25 18.5V6Q3.25 4 5.25 4H18.75Q20.75 4 20.75 6V11';
    const dial = C(17, 17, 5);
    I('calendar-clock', 'calendar, schedule, time, appointment, deadline, reminder, date, clock', [
      { line: page, body: page + 'Z', solid: 'M3 6Q3 3.75 5.25 3.75H18.75Q21 3.75 21 6V10.6C19.8 10 18.5 9.75 17 9.75C13 9.75 9.75 13 9.75 17C9.75 18.4 10.15 19.7 10.85 20.75H5.25Q3 20.75 3 18.5ZM3 8.75V10H21V8.75Z' },
      T('M8 2.25V6M16 2.25V6', 2),
      { style: 'line', line: 'M3.25 9.5H20.75' },
      { tone: 2, line: dial, body: dial, solid: C(17, 17, 5.75) + 'M16.25 13.75H17.75V16.7L19.6 18.5L18.55 19.6L16.25 17.35Z' },
      { tone: 2, style: 'line', line: 'M17 14.5V17L19 19' }
    ]);
  }
  sign('dollar', 'dollar, usd, money, currency, price, cash, payment, america',
    'M16 8C15.25 6.5 13.75 5.75 12 5.75C9.75 5.75 8.25 7 8.25 8.75C8.25 10.75 10 11.5 12 12C14.25 12.5 16 13.25 16 15.25C16 17 14.25 18.25 12 18.25C10 18.25 8.5 17.5 7.75 16', 'M12 3.5V5.75M12 18.25V20.5');
  sign('euro', 'euro, eur, money, currency, price, europe, cash, payment',
    'M17.5 7C16.25 5.75 14.75 5 13 5C9.5 5 7 8 7 12C7 16 9.5 19 13 19C14.75 19 16.25 18.25 17.5 17', 'M4.75 10H13.5M4.75 14H13.5');
  sign('pound', 'pound, gbp, sterling, money, currency, britain, price, cash',
    'M16.5 7.25C16 5.75 14.75 5 13 5C10.75 5 9.5 6.5 9.5 8.75C9.5 11 10.5 12.5 10.5 14.75C10.5 16.75 9.25 18.25 7.25 19H17', 'M7 12.5H14');
  sign('rupee', 'rupee, inr, money, currency, india, price, cash, payment',
    'M7 5H17M7 9.25H17', 'M7.25 5H10C15.75 5 15.75 13.25 10 13.25H7.5L14.75 19.5');
  sign('yen', 'yen, jpy, money, currency, japan, price, cash, yuan',
    'M7 4.75L12 12L17 4.75M12 12V19.5', 'M8 12.5H16M8 16H16');
  sign('won', 'won, krw, money, currency, korea, price, cash, payment',
    'M4.75 5.5L8.25 18.5L12 7L15.75 18.5L19.25 5.5', 'M3.75 11.5H20.25');
  sign('bitcoin-sign', 'bitcoin, btc, crypto, cryptocurrency, money, currency, blockchain, coin',
    'M8.25 6V18M8.25 6H12.5C16.5 6 16.5 12 12.5 12H8.25H13C17.25 12 17.25 18 13 18H8.25M6 6H8.25M6 18H8.25', 'M9.75 3.5V6M13 3.5V6M9.75 18V20.5M13 18V20.5');
  {
    const coin = C(12, 12, 9.25), s = 'M14.75 9.25C14 8.25 13 8 12 8C10.5 8 9.5 8.75 9.5 10C9.5 11.25 10.5 11.75 12 12C13.75 12.25 14.75 12.75 14.75 14C14.75 15.25 13.5 16 12 16C10.75 16 9.75 15.5 9.25 14.75';
    I('coin', 'coin, money, cash, change, token, currency, payment, price', [
      { line: coin, body: coin, solid: C(12, 12, 10.25) + C(12, 12, 7.9) + C(12, 12, 7) },
      T(s + 'M12 6.25V8M12 16V17.75', 1.6)
    ]);
  }
}
