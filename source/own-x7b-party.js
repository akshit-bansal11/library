/* Festivals and parties. */
{
  const { join, pg, bx, arc, bez, seg, D, ln, dot, ring, win, B, S, SL, O, add } = X7B;

  const petal = a => {
    const p = (r, t) => { const q = (a + t) * Math.PI / 180; return `${n(12 + r * Math.cos(q))} ${n(12 + r * Math.sin(q))}`; };
    return `M${p(3.8, 0)}Q${p(7, -19)} ${p(10.3, 0)}Q${p(7, 19)} ${p(3.8, 0)}Z`;
  };
  add('rangoli', 'rangoli, kolam, diwali, floor art, pattern, mandala, festival, decoration',
    ...[0, 60, 120, 180, 240, 300].map(a => B(petal(a - 90))),
    ...[0, 60, 120, 180, 240, 300].map(a => O(...arc(12, 12, 9, 9, a - 60, a - 60, 1)[0], 1.2)),
    B(C(12, 12, 2.4)));
  add('christmas-tree', 'christmas tree, xmas, pine, fir, holiday, star, decoration, december',
    B(pg([[12, 5], [16.5, 10], [14.5, 10], [19, 14.5], [16.5, 14.5], [21, 19.5], [3, 19.5], [7.5, 14.5], [5, 14.5], [9.5, 10], [7.5, 10]], .6),
      dot(12, 9.3, 1), dot(10, 13.5, 1), dot(14.5, 16, 1), dot(8.5, 17, 1)),
    B(bx(10.3, 19.5, 13.7, 22.5, .5)),
    B(pg([[12, .8], [12.8, 2.5], [14.6, 2.7], [13.3, 4], [13.7, 5.8], [12, 4.9], [10.3, 5.8], [10.7, 4], [9.4, 2.7], [11.2, 2.5]], 0)));
  add('santa-hat', 'santa hat, christmas, xmas, father christmas, cap, holiday, winter, claus',
    B('M4.5 16.5C5 8.5 9 3.5 14 3.5C18.5 3.5 20.5 7 21 12L17.5 11C17 9.8 16 9 15 9.2C16 11.5 16.3 14 16.5 16.5Z'),
    B(bx(2.5, 17, 18.5, 21.5, 2.2)), B(C(19.5, 13.8, 2.6)));
  add('ornament', 'ornament, bauble, christmas ball, xmas, tree decoration, holiday, hanging, glitter',
    S('M10.3 3.8Q10.3 1.5 12 1.5T13.7 3.8', 1.4), B(bx(9.5, 3.8, 14.5, 7, .6)),
    B(C(12, 14.5, 8), ln([[4.8, 12.5], [8.4, 14.5], [12, 12.5], [15.6, 14.5], [19.2, 12.5]], 1.2), ln([[5.5, 18], [18.5, 18]])));
  const cane = [[8.5, 22], ...arc(13.2, 7.8, 4.7, 4.7, 180, 360), [17.9, 11.5]];
  add('candy-cane', 'candy cane, christmas, sweet, peppermint, xmas, stripes, treat, holiday',
    B(seg(cane, 4.6), ln([[6.9, 19.5], [10.1, 17.3]], 1.2), ln([[6.9, 14.8], [10.1, 12.6]], 1.2), ln([[7.2, 9.9], [10.5, 8.3]], 1.2), ln([[12.2, 3.5], [13.6, 7]], 1.2), ln([[17.5, 4.3], [15.6, 7.3]], 1.2)));
  add('stocking', 'christmas stocking, sock, gifts, xmas, holiday, santa, fireplace, present',
    B(bx(8, 2, 20, 7, 1.2)),
    B('M9 8H19V13.5C19 15.5 17.8 16.8 16.5 18L13 20.8C10.5 23 6 22.8 4.5 20C3.2 17.5 4.5 15.5 6.5 14.5L9 13.2Z',
      ln(bez([5.3, 16.6], [7.8, 16.8], [9, 18.8], [8.6, 21])), ln(bez([18, 11.5], [15.5, 11.5], [14.5, 13.5], [15.2, 15.8]))));
  const scallop = Array.from({ length: 12 }, (_, i) => arc(12, 11.5, 8.3, 8.3, i * 30 + 15, i * 30 + 15, 1)[0].map(n));
  add('wreath', 'wreath, christmas, xmas, holly, garland, door decoration, holiday, advent',
    B('M' + scallop[0].join(' ') + scallop.map((_, i) => `A2.6 2.6 0 0 1 ${scallop[(i + 1) % 12].join(' ')}`).join('') + 'Z' + C(12, 11.5, 4.3),
      dot(12, 4.9, 1.1), dot(6, 9, 1.1), dot(18, 9, 1.1)),
    B(pg([[12, 18.8], [7, 16.5], [7, 22.5]], .8)), B(pg([[12, 18.8], [17, 16.5], [17, 22.5]], .8)), B(C(12, 19, 1.8)));
  add('easter-egg', 'easter egg, easter, painted egg, spring, decorated, hunt, holiday, paschal',
    B('M12 2C16.8 2 20.5 9 20.5 14a8.5 8.5 0 0 1-17 0C3.5 9 7.2 2 12 2Z',
      ln([[5.3, 11], [8.6, 13.5], [12, 11], [15.4, 13.5], [18.7, 11]], 1.2), ln([[5, 17.5], [19, 17.5]], 1.2), dot(12, 6.5, 1.1), dot(9, 20, .9), dot(15, 20, .9), dot(12, 20, .9)));
  add('pumpkin-face', 'jack o lantern, halloween, pumpkin, spooky, carved, october, face, lantern',
    S('M12 6.5Q12 3 15 2', 2.2),
    B('M12 7C14 5.3 18 5.3 20 8C23 11 22.5 18 19 20.5C17 22.3 14 22 12 21C10 22 7 22.3 5 20.5C1.5 18 1 11 4 8C6 5.3 10 5.3 12 7Z',
      win(pg([[8, 9.8], [10.3, 13], [5.7, 13]], .2)), win(pg([[16, 9.8], [18.3, 13], [13.7, 13]], .2)),
      win(pg([[5.5, 15], [8.5, 16.2], [10.2, 14.8], [12, 16.2], [13.8, 14.8], [15.5, 16.2], [18.5, 15], [15.5, 19.3], [8.5, 19.3]], .2))));

  const node = (x, y) => [B(C(x, y, 2.7))];
  add('git-commit', 'git commit, version control, node, history, code, save point, branch, developer',
    B(C(12, 12, 4.5), dot(12, 12, 1.4)), SL([2.5, 12], [7.5, 12]), SL([16.5, 12], [21.5, 12]));
  add('git-merge', 'git merge, combine branches, version control, join, code, pull, developer, branch',
    ...node(6, 5), ...node(6, 19), ...node(18, 15), SL([6, 7.7], [6, 16.3]), S('M6 7.7C6 12 10 15 15.3 15'));
  add('git-pull-request', 'git pull request, review, version control, code, merge request, branch, developer, github',
    ...node(6, 5), ...node(6, 19), ...node(18, 19), SL([6, 7.7], [6, 16.3]), S('M18 16.3V9Q18 5 14 5H12'), SL([15, 2], [12, 5], [15, 8]));
  add('git-fork', 'git fork, repository copy, version control, branch, split, code, developer, github',
    ...node(6, 5), ...node(18, 5), ...node(12, 19), S('M6 7.7V9Q6 12 9 12H15Q18 12 18 9V7.7'), SL([12, 12], [12, 16.3]));

  add('party-popper', 'party popper, celebration, confetti, congratulations, tada, birthday, surprise, event',
    B(pg([[2, 22], [7.5, 9], [15, 16.5]], 1), ln([[5, 15], [9.5, 19]], 1.1)),
    S('M11.5 10C11 7.5 12.5 6.5 12 4', 1.8), S('M14 12.5C16.5 13 17.5 11.5 20 12', 1.8), SL([14, 10], [17, 7]),
    O(16.5, 3, 1.2), O(21, 7.5, 1.2), O(20.5, 17, 1.2), O(7.5, 4, 1.2));
  add('party-hat', 'party hat, birthday, cone hat, celebration, fun, event, cap, anniversary',
    B(pg([[12, 5], [19.5, 21.5], [4.5, 21.5]], 1), ln([[9.4, 12.5], [15.8, 15.2]], 1.3), ln([[7.5, 17], [13.5, 20]], 1.3)),
    B(C(12, 3.8, 2.3)));
  const rays = (x, y, a, b, k, start) => Array.from({ length: k }, (_, i) => {
    const t = (start + i * 360 / k) * Math.PI / 180;
    return L([n(x + a * Math.cos(t)), n(y + a * Math.sin(t))], [n(x + b * Math.cos(t)), n(y + b * Math.sin(t))]);
  }).join('');
  add('fireworks', 'fireworks, celebration, new year, festival, sparks, diwali, show, explosion',
    { ...S((s, b) => b ? rays(8.2, 8.2, 2.7, 6.2, 6, 15) : rays(9.5, 9.5, 3, 7, 8, 22.5), 1.2), boldWidth: 1.75, free: true },
    { ...S((s, b) => b ? rays(16.7, 16.7, 1.8, 5.3, 6, 15) : rays(18, 18, 2, 4, 8, 22.5), 1.2), boldWidth: 1.75, tone: 1, free: true });
  add('firework-rocket', 'firework rocket, cracker, launch, new year, diwali, festival, sparkler, celebration',
    B(pg([[15, 2], [21.5, 2.5], [22, 9]], .6)),
    B(pg([[13.8, 4.2], [19.8, 10.2], [13.5, 16.5], [7.5, 10.5]], .8), ln([[11.5, 8.5], [15.5, 12.5]], 1.2)),
    SL([10.5, 13.5], [2.5, 21.5]), SL([12, 19], [10, 22]), SL([5, 12], [2, 14]), O(8, 20.5, .9), O(3.5, 16.5, .9));
  add('diya', 'diya, oil lamp, diwali, deepavali, candle, festival of lights, flame, puja',
    B('M12 2C15 5.5 15.8 8 14.6 10C13.2 12.2 10.8 12.2 9.4 10C8.2 8 9 5.5 12 2Z', win('M12 6.5C13.3 8 13.5 9 12.9 9.7Q12 10.6 11.1 9.7C10.5 9 10.7 8 12 6.5Z')),
    B('M2 13H22C21 18.5 17 21.5 12 21.5S3 18.5 2 13Z', ln(bez([5, 15.5], [8, 18], [16, 18], [19, 15.5]), 1.1)));
}
