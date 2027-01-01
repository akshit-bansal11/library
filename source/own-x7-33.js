/* Charts and business things, drawn on the project 24-grid. */
{
  const I = (name, keys, parts) => icon({ name, src: 'own', keys, parts });
  const join = (d, h) => typeof d === 'function' ? (s, b) => d(s, b) + h : d + h;
  const B = (d, holes = '') => ({ line: d, body: d, solid: join(d, holes) });
  const F = d => ({ tone: 2, line: d, body: d, solid: d });
  const T = (d, w = 2.2) => ({ tone: 2, line: d, solid: d, width: w });
  const H = (holes, line, fill) => [{ tone: 2, style: 'line', line, fill }, { tone: 2, style: 'solid', tones: ['duotone'], solid: holes }];
  const R = (x, y, X, Y, r = 2) => s => box(x, y, X, Y, s ? 0 : r);
  const axes = T('M3 3V21H21', 2);
  {
    const a = R(5, 8, 9, 16, .75), b = R(15, 6, 19, 14, .75);
    I('candlestick-chart', 'candlestick chart, trading, stocks, forex, market, finance, crypto, price', [
      B(a), F(b), T('M7 4V8M7 16V20M17 2.5V6M17 14V19', 1.8)
    ]);
  }
  {
    const a = R(6.25, 12, 9.25, 18, .5), b = R(11.25, 5, 14.25, 18, .5), c = R(16.25, 9, 19.25, 18, .5);
    I('bar-chart', 'bar chart, graph, statistics, analytics, data, report, columns, metrics', [axes, B(a), F(b), B(c)]);
  }
  {
    const area = 'M6 18V13L10.5 8.5L14.5 11.5L21 5V18Z';
    I('area-chart', 'area chart, graph, statistics, analytics, data, trend, filled, metrics', [axes, B(area)]);
  }
  {
    const a = C(8, 15.5, 1.6) + C(15.5, 13, 1.6), b = C(11.5, 9.5, 1.6) + C(18.5, 5.5, 1.6);
    I('scatter-chart', 'scatter chart, scatter plot, points, correlation, statistics, data, graph, analytics', [
      axes, { line: a, body: a, solid: C(8, 15.5, 2.25) + C(15.5, 13, 2.25) }, { tone: 2, line: b, body: b, solid: C(11.5, 9.5, 2.25) + C(18.5, 5.5, 2.25) }
    ]);
  }
  {
    const main = 'M10 3.25A9 9 0 1 0 20.75 14L15.85 13.05A4 4 0 1 1 11 8.2Z';
    const slice = 'M13.75 2.5A8.25 8.25 0 0 1 21.5 10.25H16.5A3.5 3.5 0 0 0 13.75 7.5Z';
    I('donut-chart', 'donut chart, doughnut, pie, ring, statistics, share, proportion, analytics', [B(main), F(slice)]);
  }
  {
    const d = s => P([[3.25, 3.25], [20.75, 3.25], [14.5, 12], [14.5, 21.5], [9.5, 18.5], [9.5, 12]], s ? 0 : 1.25);
    const band = 'M4 6.75H20V8.25H4Z';
    I('funnel', 'funnel, filter, sales funnel, conversion, pipeline, marketing, sort, narrow', [
      B(d, band), ...H(band, 'M5.25 7.5H18.75')
    ]);
  }
  {
    const frame = R(2.5, 3, 21.5, 21, 2.5);
    const cards = box(5.5, 6, 8.5, 17) + box(10.5, 6, 13.5, 12) + box(15.5, 6, 18.5, 14.5);
    I('kanban', 'kanban, board, tasks, project, workflow, columns, agile, scrum', [B(frame, cards), ...H(cards, '', cards)]);
  }
  {
    const a = R(6, 4.5, 13, 8, 1), b = R(9.5, 10.25, 18, 13.75, 1), c = R(13, 16, 21, 19.5, 1);
    I('gantt', 'gantt, gantt chart, timeline, schedule, project, plan, roadmap, tasks', [T('M3 3V21.25H21', 1.8), B(a), F(b), B(c)]);
  }
  {
    const body = R(2.25, 7, 21.75, 21, 2.5), coin = C(12, 14, 4);
    I('briefcase-money', 'briefcase money, cash case, salary, business, investment, funds, payment, finance', [
      B(body, coin), T('M8 7V4.5Q8 3 9.5 3H14.5Q16 3 16 4.5V7', 2),
      T('M13.5 12.5Q12 11.5 11 12.25Q10.25 13.5 12 14Q13.75 14.5 13 15.75Q12 16.5 10.5 15.5M12 11V12M12 16V17', 1.2)
    ]);
  }
  {
    const page = s => P([[4, 2.25], [14.5, 2.25], [20, 7.75], [20, 21.75], [4, 21.75]], s ? 0 : 2);
    const text = box(7.25, 7, 12, 8.5) + box(7.25, 11, 16.75, 12.5);
    const sig = 'M7 18C9 14.5 10.5 14.5 10.25 16.5C10 19 11.5 18 12.5 16.5C13 18.5 14 18 17 17';
    I('contract', 'contract, agreement, signature, sign, legal, document, deal, terms', [
      B(page, text + box(7, 14.25, 17.5, 19.75)), ...H(text, 'M7.5 7.75H11.5M7.5 11.75H16.5'), T(sig, 1.4)
    ]);
  }
  {
    const head = 'M8.5 7.5L13 3L19 9L14.5 13.5Z';
    I('auction', 'auction, gavel, hammer, bid, bidding, sale, court, judge', [
      B(head), T('M11 11L3.5 18.5', 2.8), T('M7.25 6.25L15.75 14.75M11.75 1.75L20.25 10.25', 2),
      F(R(11.5, 18, 21.5, 21.5, 1))
    ]);
  }
  {
    const awning = 'M4 3H20L22 8.5C22 12 17.5 12 17 9C16.5 12 12.5 12 12 9C11.5 12 7.5 12 7 9C6.5 12 2 12 2 8.5Z';
    const wall = 'M4 12.5V21H20V12.5';
    I('store-front', 'store front, shop, storefront, market, retail, boutique, business, vendor', [
      B(awning), { line: wall, body: wall + 'Z', solid: 'M3.25 12.25C4.5 12.75 6 12.25 7 11.5C8.25 12.75 10.75 12.75 12 11.5C13.25 12.75 15.75 12.75 17 11.5C18 12.25 19.5 12.75 20.75 12.25V21.75H3.25ZM9.5 15V21.75H14.5V15Z' },
      T('M9.5 21V15.5H14.5V21', 1.5)
    ]);
  }
  {
    const body = s => P([[2.5, 9], [21.5, 9], [19, 20.5], [5, 20.5]], s ? 0 : 1.75);
    const slats = 'M7.9 12H9.4V17H7.9ZM11.25 12H12.75V17H11.25ZM14.6 12H16.1V17H14.6Z';
    I('basket', 'basket, shopping basket, shop, cart, buy, grocery, market, checkout', [
      B(body, slats), ...H(slats, 'M8.75 12.5V16.5M12 12.5V16.5M15.25 12.5V16.5'), T('M6.5 9L10 3M17.5 9L14 3', 2.2)
    ]);
  }
  {
    const bars = x => x.map(([a, w]) => box(a, 7.5, a + w, 16.5)).join('');
    const all = bars([[5.25, 1.5], [8, 2.75], [12, 1.25], [14.25, 1.25], [16.75, 2]]);
    const frame = R(2.25, 4, 21.75, 20, 2);
    I('barcode', 'barcode, bar code, scan, product, price, code, inventory, sku', [
      B(frame, all), { tone: 2, style: 'line', fill: all }, { tone: 2, style: 'solid', tones: ['duotone'], solid: all }
    ]);
  }
  {
    const tag = s => P([[3, 3], [12, 3], [21.5, 12.5], [12.5, 21.5], [3, 12]], s ? 0 : 2);
    const hole = C(7.75, 7.75, 1.75);
    I('price-tag', 'price tag, tag, label, sale, discount, offer, price, shopping', [B(tag, hole), ...H(hole, hole)]);
  }
  {
    const body = R(2.5, 8, 21.5, 21, 2.5), clasp = s => box(14.5, 12, 21.5, 17, s ? 0 : 1.5);
    I('wallet-open', 'open wallet, wallet, money, cash, purse, pay, spend, finance', [
      B(body, box(14.5, 12, 21.5, 17)), { tone: 2, line: clasp, body: clasp, solid: s => box(15.75, 13, 21.5, 16, s ? 0 : 1) },
      T('M5 8V4.5L15.5 2.75L16.5 8M9 8L10 6.25L18.5 5.25L19 8', 1.8)
    ]);
  }
  {
    const crown = s => P([[2.5, 5.5], [7.5, 10], [12, 3], [16.5, 10], [21.5, 5.5], [19.5, 17], [4.5, 17]], s ? 0 : .75);
    I('crown-premium', 'crown, premium, vip, pro, royal, king, upgrade, membership', [
      B(crown, C(12, 12.5, 1.75)), ...H(C(12, 12.5, 1.75), '', C(12, 12.5, 1.5)), T('M4.5 20.5H19.5', 2.4)
    ]);
  }
  {
    const left = 'M2 7H6L8.5 8.5L5.5 15H2Z', right = 'M22 7H18L15.5 8.5L18.5 15H22Z';
    const hands = 'M8.5 8.5L12 7.5L15.5 8.5L18.5 14.5L15 18Q14 19 12.75 18L6 14Z';
    I('deal', 'deal, handshake, agreement, partnership, contract, cooperation, business, trust', [
      B(hands, 'M11.5 9.2L12.1 10.3L9.9 12.3Q11.5 13.4 13.6 11.4L17 14.8L16.2 15.6L13.6 13.2Q11 15.4 8.2 12.4Z'),
      F(left), F(right),
      { tone: 2, style: 'line', line: 'M12 10L9.75 12.25Q11.25 13.75 13.5 11.5L17 15' }
    ]);
  }
}
