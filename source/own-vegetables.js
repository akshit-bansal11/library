/* Vegetables. Helpers are in own-fruits.js. */
{
  const leaf = (x, y, X, Y, w) => {
    const dx = X - x, dy = Y - y, len = Math.hypot(dx, dy), px = -dy / len * w * 1.33, py = dx / len * w * 1.33;
    const at = (t, s) => `${n(x + dx * t + px * s)} ${n(y + dy * t + py * s)}`;
    return `M${x} ${y}C${at(.15, 1)} ${at(.65, 1)} ${X} ${Y}C${at(.65, -1)} ${at(.15, -1)} ${x} ${y}Z`;
  };

  nat('carrot', 'carrot, vegetable, root, orange, healthy, rabbit, food, salad',
    body('M13 7C15.5 6 18 8.5 17 11C14.5 15.5 9 19.75 2.5 21.5C4.25 15 8.5 9.5 13 7Z', { holes: 'M8.25 13L11.25 14.25L10.75 15.25L7.75 14ZM11.5 9.75L14 11.25L13.25 12.25L11 10.75Z' }),
    ln('M8 13.5L11 14.75M11.25 10L13.75 11.75'), body(leaf(15.5, 8.5, 15.5, 1.5, 2), { tone: 2, grow: .6 }), body(leaf(15.5, 8.5, 22.5, 8.5, 2), { tone: 2, grow: .6 }), stem('M15.5 8.5L20 4', 2));
  nat('tomato', 'tomato, vegetable, salad, red, ketchup, sauce, food, ripe',
    body('M12 7C17.5 5.5 21.75 8.75 21.75 13.75C21.75 18.75 17.5 21.5 12 21.5C6.5 21.5 2.25 18.75 2.25 13.75C2.25 8.75 6.5 5.5 12 7Z', { holes: 'M5 14.5C5 11.75 6.25 10.5 8 10C7 11.25 6.5 12.5 6.5 14.5Z' }),
    body('M12 6.25L13.75 5L18.5 4.75L15.25 7.75L16.5 11.25L12 9L7.5 11.25L8.75 7.75L5.5 4.75L10.25 5Z', { tone: 2, grow: .6 }), stem('M12 6V2.5', 2));
  {
    const eyes = [[8, 11], [14.5, 9.5], [11.5, 14], [16.5, 13.5], [8.5, 16.5]];
    nat('potato', 'potato, spud, vegetable, tuber, fries, starch, food, root',
      body('M8.5 5.5C12.5 3.5 19 4 21 9C22.75 13.75 19 18.5 13.5 19.5C8 21 3 19.5 2.5 15C2 10.5 5 7.25 8.5 5.5Z', { holes: holes(eyes, 1.05) }), dots(eyes, .95));
  }
  nat('sweet-potato', 'sweet potato, yam, vegetable, tuber, root, orange, food, thanksgiving',
    body('M2 20.5C5 18.5 5.5 14.5 8.5 10C11.5 5.5 16 3.75 19 5C22 6.5 21.75 11 18.5 14.5C14.5 18.5 7.5 18.5 2 20.5Z', { holes: 'M10.25 10.5L13 11.75L12.5 12.75L9.75 11.5ZM14.5 7.25L16.75 9L16 9.75L13.75 8.25ZM12 15L14.75 14.75V16L12.25 16.25Z' }),
    ln('M10 11L12.75 12.25M14.25 7.75L16.25 9.25M12 15.5L14.5 15.25'), stem('M19.5 5.5L22 2.5', 1.75));
  nat('onion', 'onion, vegetable, bulb, cooking, kitchen, shallot, food, spice',
    body('M12 5C12.5 8.5 21 9.5 21 14.5C21 18.5 17 20.5 12 20.5C7 20.5 3 18.5 3 14.5C3 9.5 11.5 8.5 12 5Z', { holes: 'M11.25 10C8.25 12.5 7.5 16 9 19C9.25 15.5 9.75 12.75 11.25 10ZM12.75 10C15.75 12.5 16.5 16 15 19C14.75 15.5 14.25 12.75 12.75 10Z' }),
    ln('M12 6C9 10.5 7.25 15 9 20M12 6C15 10.5 16.75 15 15 20'), stem('M12 6Q11 3 9 2M12 6Q13 3 15 2', 1.75), stem('M10 20.75L9.5 22.5M12 21V22.75M14 20.75L14.5 22.5', 1));
  nat('spring-onion', 'spring onion, scallion, green onion, vegetable, garnish, herb, cooking, salad',
    body(rot(E(12, 17.25, 2.75, 4), 45, 12, 12), { grow: .6 }),
    stem('M10.75 13.25Q13 8 12 2M11 13Q17 10.5 21.5 3M10.75 13.25Q8.5 9 5.5 6', 2.5), stem('M5 19.5L2.5 20M5.5 20.5L4 22.5M6 20.5L7 22.5', 1));
  nat('garlic', 'garlic, bulb, clove, vegetable, cooking, spice, seasoning, vampire',
    body('M10.5 2H13.5C13 5.5 13.5 7.5 16 9C19 10.5 21.5 12.5 21.5 15.5C21.5 19 18 20.5 15 20.25C13.5 21.5 10.5 21.5 9 20.25C6 20.5 2.5 19 2.5 15.5C2.5 12.5 5 10.5 8 9C10.5 7.5 11 5.5 10.5 2Z', { holes: 'M11 9.5C7.75 12.5 7 16 9 19C9 15.5 9.5 12.5 11 9.5ZM13 9.5C16.25 12.5 17 16 15 19C15 15.5 14.5 12.5 13 9.5Z' }),
    ln('M12 7C8.5 11.5 7.25 16 9 20.25M12 7C15.5 11.5 16.75 16 15 20.25'), stem('M9.5 21.5L9 22.75M12 21.75V23M14.5 21.5L15 22.75', 1));
  nat('ginger', 'ginger, root, rhizome, spice, vegetable, cooking, tea, asian',
    body('M2.5 14.5C2.5 12 5 11 7 11.75C7.5 9.5 6.5 8 7.25 6.25C8.25 4 11.5 4.25 12 6.75C12.25 8.5 11.75 10 13 10.5C14.5 11 15 9 16.5 8.5C19 7.75 20.5 10 19.25 12C20.75 12.5 22 13.75 21.5 15.75C21 18 18.5 18 17 17C15.75 19.5 12.75 20.5 10.5 18.5C9 20 6.5 20.25 5.5 18.5C3.5 18.25 2.5 16.5 2.5 14.5Z', { holes: 'M8 7.5H10.75V8.5H8ZM16 11.5L18.25 10.75L18.5 11.75L16.25 12.5ZM8.5 14L11 16L10.25 16.75L8 15ZM14 14L15.5 16.25L14.5 16.75L13.25 14.5Z' }),
    ln('M8 8H10.5M16.25 12L18 11.25M8.5 14.5L10.5 16M14 14.25L15 16.25'));
  nat('broccoli', 'broccoli, vegetable, green, healthy, floret, brassica, food, diet',
    body(bumps([[3, 11], [4.5, 6], [9, 3], [15, 3], [19.5, 6], [21, 11], [16.5, 13], [12, 12], [7.5, 13]], .62), { holes: holes([[8, 8], [12, 6.5], [16, 8]], 1.1), grow: .8 }),
    dots([[8, 8], [12, 6.5], [16, 8]], 1),
    body('M9.5 14.5L12 13.5L14.5 14.5C14 17 14.25 19.5 15 21.5H9C9.75 19.5 10 17 9.5 14.5Z', { tone: 2, grow: .8 }), stem('M7 13.5L10 16.5M17 13.5L14 16.5', 2));
  nat('cauliflower', 'cauliflower, vegetable, white, floret, brassica, food, healthy, curd',
    body(bumps([[5, 11], [6, 6], [9.5, 3.5], [14.5, 3.5], [18, 6], [19, 11], [15.5, 13], [12, 13.5], [8.5, 13]], .6), { grow: .8 }),
    ln('M8.5 8.5Q10.5 6.5 12 8.5M12 8.5Q14 6.5 15.5 9M9.5 11Q12 9.5 14 11.25'),
    body('M4 9C2 14 4.5 20 11 21.5C10.75 17 8.5 13.5 4 9Z', { tone: 2, grow: .8 }), body('M20 9C22 14 19.5 20 13 21.5C13.25 17 15.5 13.5 20 9Z', { tone: 2, grow: .8 }), stem('M12 15V21.5', 2.5));
  {
    /* A round head with one big outer leaf folded back on each side. */
    const head = 'M6.5 10.5C7 6 9 3.5 12 3.5C15 3.5 17 6 17.5 10.5C17.5 15.5 15.5 19.5 12 21.5C8.5 19.5 6.5 15.5 6.5 10.5Z';
    const leaves = 'M12 21.5C6 21.5 2 17 2.5 10Q1.75 7.5 3.75 8Q5.75 8.5 6.5 10.5C6.5 15.5 8.5 19.5 12 21.5ZM12 21.5C18 21.5 22 17 21.5 10Q22.25 7.5 20.25 8Q18.25 8.5 17.5 10.5C17.5 15.5 15.5 19.5 12 21.5Z';
    const apart = 'M11 22C5.5 21.5 2 17 2.5 10Q1.75 7.5 3.75 8Q5 8.5 5.4 10C5.4 15.5 7.5 20 11 22ZM13 22C18.5 21.5 22 17 21.5 10Q22.25 7.5 20.25 8Q19 8.5 18.6 10C18.6 15.5 16.5 20 13 22Z';
    const veins = 'M11.45 22V15.9L9 12.7L9.9 12L11.45 14V8H12.55V11.3L14.1 9.1L15 9.8L12.55 13.3V22Z';
    nat('cabbage', 'cabbage, vegetable, green, coleslaw, kimchi, leafy, brassica, food',
      { line: head, body: head, solid: head, cuts: [{ d: veins }] },
      { style: 'line', line: leaves, body: leaves, tone: 2 }, { style: 'solid', solid: apart, tone: 2 },
      ln((s, b) => 'M12 21.5V8' + (b ? 'M12 14.5L9.5 11.25' : 'M12 14.5L9.5 11.25M12 12.75L14.5 9.5')));
  }
  nat('lettuce', 'lettuce, salad, greens, vegetable, leaf, romaine, healthy, food',
    body(bumps([[10, 21.5], [5, 17], [3.5, 11.5], [5.5, 6.5], [9, 3], [15, 3], [18.5, 6.5], [20.5, 11.5], [19, 17], [14, 21.5]], .62), { holes: 'M11.25 20L11.5 7H12.5L12.75 20Z', grow: .8 }),
    ln('M12 21V7M12 13L8 9M12 11L16 7.5M12 17L7 14M12 15.5L17 12.5'));
  nat('spinach', 'spinach, leaves, greens, vegetable, iron, salad, healthy, food',
    body(leaf(10.5, 16, 3.5, 3.5, 5), { grow: .8 }), body('M13 17C11.5 11 14 5.5 20.5 4.5C23 10.5 20 16 13 17Z', { tone: 2, grow: .8 }),
    stem('M12 22.5Q12 18.5 10.5 16M12 20Q12.25 18 13.25 16.5', 2), ln('M10.5 16L5.5 7', 2));
  {
    const pores = [[6, 13], [9, 10], [12, 7]];
    const seeds = ring(3, 16.75, 16.75, 2, -90);
    nat('cucumber', 'cucumber, vegetable, salad, green, pickle, gherkin, slice, food',
      body(rot('M2.5 7C6 6 13 6 16.5 7C18.5 7.75 18.5 11.25 16.5 12C13 13 6 13 2.5 12C.5 11.25 .5 7.75 2.5 7Z', -45, 9.5, 9.5), { holes: holes(pores, .95), grow: .8 }),
      dots(pores, .9), body(C(16.75, 16.75, 4.75), { holes: holes(seeds, .95), tone: 2, grow: .6 }), dots(seeds, .85));
  }
  nat('zucchini', 'zucchini, courgette, vegetable, squash, green, marrow, cooking, food',
    body('M5.347 13.977A17 17 0 0 1 15.103 5.791A4 4 0 0 1 17.574 13.399A9 9 0 0 0 12.41 17.733A4 4 0 0 1 5.347 13.977Z',
      { holes: 'M8.585 13.407A14.55 14.55 0 0 1 10.067 11.67L10.845 12.448A13.45 13.45 0 0 0 9.475 14.053ZM13.158 11.678A12.55 12.55 0 0 1 14.855 10.679L15.337 11.667A11.45 11.45 0 0 0 13.788 12.58Z' }),
    ln((s, b) => b ? '' : 'M9.03 13.73A14 14 0 0 1 10.456 12.059M13.473 12.129A12 12 0 0 1 15.096 11.173'),
    body('M5.726 18.318L3.735 18.472L3.179 16.76L4.88 15.715Z', { tone: 2, grow: .6 }));
  nat('eggplant', 'eggplant, aubergine, brinjal, vegetable, purple, cooking, food, emoji',
    body('M14.5 7.5C17.5 9 20 12.5 18.5 16.5C16.5 21.5 10 23 5.75 20.25C2 17.5 2.75 13 6.5 12.25C9.5 11.75 10.5 10.5 11.5 8.75C12.25 7.5 13.25 7 14.5 7.5Z', { holes: 'M5.25 16C5.25 18 6.75 19.5 9 20C7.5 19 6.75 17.75 6.75 16Z' }),
    body('M10.5 8.5C11 5.5 13.5 4 16 5C18.75 5.5 20 8 19.5 11.5L17 9.5L15.5 12L14.5 8.5L12.5 10.5Z', { tone: 2, grow: .8 }), stem('M16.5 5.5Q18 3 21 2.5', 2.5));
  nat('bell-pepper', 'bell pepper, capsicum, paprika, sweet pepper, vegetable, salad, cooking, food',
    body('M12 7.5C14 5.75 20.25 5.5 20.75 11C21.25 15.5 19 21.5 15.5 21.5C13.75 21.5 13.5 20.5 12 20.5C10.5 20.5 10.25 21.5 8.5 21.5C5 21.5 2.75 15.5 3.25 11C3.75 5.5 10 5.75 12 7.5Z', { holes: 'M11.5 9C9.5 12.5 9.25 16 10.25 18.75C10.5 15 10.75 12 11.5 9ZM12.5 9C14.5 12.5 14.75 16 13.75 18.75C13.5 15 13.25 12 12.5 9Z' }),
    ln('M12 7.5C9 11.5 9 17 10.5 20.25M12 7.5C15 11.5 15 17 13.5 20.25'), stem('M12 7Q12 3 15.5 2', 2.75));
  nat('chili', 'chili, chilli, pepper, hot, spicy, jalapeno, cayenne, food',
    body('M15 7C17 6 19.75 7 19.75 9.5C19.75 15.5 13 21.5 2.5 21.5C8 18.5 11.5 15.5 12.5 11C13 8.5 13.75 7.5 15 7Z', { holes: 'M17.25 10C17 13.5 14.5 16.5 10.5 18.75C13.5 15.5 15.25 13 16 10Z' }),
    body('M13.5 8C14 5.5 18 4.75 20.5 8C19 8.25 18.25 9 17.5 8.5C16.5 9 15 8 13.5 8Z', { tone: 2, grow: .8 }), stem('M17 6Q17.25 3 20.5 2', 2));
  {
    const kernels = [[10.25, 6.5], [13.75, 6.5], [12, 9.25], [10.25, 12], [13.75, 12], [12, 14.75]];
    nat('corn', 'corn, maize, cob, sweetcorn, vegetable, popcorn, farm, food',
      body('M12 1.75C15.5 1.75 17 6 17 11C17 16 15 19 12 19C9 19 7 16 7 11C7 6 8.5 1.75 12 1.75Z', { holes: holes(kernels, 1.15) }), dots(kernels, 1.05),
      body('M12 22C6 21.5 3 16.5 3.5 8.5C8 11 11.5 16 12 22Z', { tone: 2, grow: .8 }), body('M12 22C18 21.5 21 16.5 20.5 8.5C16 11 12.5 16 12 22Z', { tone: 2, grow: .8 }));
  }
  nat('pumpkin', 'pumpkin, squash, halloween, autumn, thanksgiving, gourd, vegetable, harvest',
    body('M12 8C13.5 6.5 16 6.75 17 7.75C20 7 22.25 10 22.25 14C22.25 18.5 19.75 21.25 17 20.25C15.75 21.75 13.5 21.75 12 20.75C10.5 21.75 8.25 21.75 7 20.25C4.25 21.25 1.75 18.5 1.75 14C1.75 10 4 7 7 7.75C8 6.75 10.5 6.5 12 8Z', { holes: 'M7.5 10C5.25 12.5 5.25 16.5 7.25 19C6.5 16 6.5 13 7.5 10ZM16.5 10C18.75 12.5 18.75 16.5 16.75 19C17.5 16 17.5 13 16.5 10Z', grow: .8 }),
    ln('M7 8C4.5 12 4.5 16.5 7 20.25M17 8C19.5 12 19.5 16.5 17 20.25M12 8C9.5 11.5 9.5 17 12 20.75C14.5 17 14.5 11.5 12 8'), stem('M12 7.5Q11.5 3.5 15 2.5', 3));
  nat('beetroot', 'beetroot, beet, root, vegetable, purple, borscht, salad, food',
    body('M12 9C17 9 20 11.5 20 14.5C20 18 16 19.5 13.25 19.75L12 22L10.75 19.75C8 19.5 4 18 4 14.5C4 11.5 7 9 12 9Z', { holes: 'M6.25 14.5C6.25 12.75 7.5 11.75 9.25 11.25C8.25 12.25 7.75 13.25 7.75 14.5Z' }),
    body(leaf(10.5, 8, 5.5, 1.5, 2.25), { tone: 2, grow: .6 }), body(leaf(13.5, 8, 18.5, 1.5, 2.25), { tone: 2, grow: .6 }), stem('M12 9L10.5 8M12 9L13.5 8M12 9V3', 1.75));
  nat('radish', 'radish, root, vegetable, red, salad, crunchy, garden, food',
    body('M13.5 9.5C17.5 10.5 18.75 14 17 17C15 20.5 10.5 19.5 8.5 19.5C6.5 20 4.5 21 2.5 22.5C3.75 20 4.5 18 5 16C5.25 14 4.75 11 8 9.5C10 8.75 11.75 9 13.5 9.5Z'),
    body(leaf(13, 9.5, 12, 1.5, 2.75), { tone: 2, grow: .6 }), body(leaf(14.5, 10, 22, 5, 2.75), { tone: 2, grow: .6 }));
  nat('turnip', 'turnip, root, vegetable, swede, rutabaga, winter, garden, food',
    body('M4 13C4 10.5 7.5 9 12 9C16.5 9 20 10.5 20 13C20 17.5 15 18.5 13 19.5C12.25 20.25 12.25 21.5 12 23C11.75 21.5 11.75 20.25 11 19.5C9 18.5 4 17.5 4 13Z', { holes: 'M5.5 13H18.5V14H5.5Z' }),
    ln('M4.25 13.5Q12 15.5 19.75 13.5'), body(leaf(11, 8.5, 4, 2.5, 2), { tone: 2, grow: .6 }), body(leaf(13, 8.5, 20, 2.5, 2), { tone: 2, grow: .6 }), body(leaf(12, 8.5, 12, 1.5, 1.75), { tone: 2, grow: .6 }));
  nat('celery', 'celery, stalk, vegetable, salad, diet, crunchy, soup, food',
    body('M7 22C5.5 17.5 5.5 12.5 4.5 9.5H8C9.5 13 10 17.5 10 22ZM10.75 22V9.5H13.25V22ZM14 22C14 17.5 14.5 13 16 9.5H19.5C18.5 12.5 18.5 17.5 17 22Z', { grow: .6 }),
    body(bumps([[3, 9], [2.5, 5], [6, 3], [8.5, 6], [7, 9]], .65), { tone: 2, grow: .4 }), body(bumps([[9.5, 7], [9, 3.5], [12, 1.75], [15, 3.5], [14.5, 7]], .65), { tone: 2, grow: .4 }), body(bumps([[17, 9], [15.5, 6], [18, 3], [21.5, 5], [21, 9]], .65), { tone: 2, grow: .4 }));
  {
    const spear = (x, top) => `M${x - 1.5} 22L${x - 1.5} ${top + 13}L${x - 3.75} ${top + 9.5}L${x - 1.5} ${top + 10}L${x - 1.5} ${top + 7}C${x - 3.75} ${top + 5} ${x - 2} ${top + 1.5} ${x} ${top}C${x + 2} ${top + 1.5} ${x + 3.75} ${top + 5} ${x + 1.5} ${top + 7}L${x + 1.5} ${top + 13}L${x + 3.75} ${top + 11}L${x + 1.5} ${top + 16}L${x + 1.5} 22Z`;
    const scales = (x, top) => L([x - 1.75, top + 3], [x, top + 5], [x + 1.75, top + 3]) + L([x, top + 5], [x, top + 6.5]);
    const cut = (x, top) => P([[x - 2, top + 3], [x, top + 4.25], [x + 2, top + 3], [x, top + 5.75]]);
    nat('asparagus', 'asparagus, spears, vegetable, green, spring, healthy, cooking, food',
      body(spear(7, 5), { holes: cut(7, 5), grow: .6 }), ln(scales(7, 5)),
      body(spear(17, 1.75), { holes: cut(17, 1.75), tone: 2, grow: .6 }), ln(scales(17, 1.75)));
  }
  {
    const peas = [[8.25, 14.5], [12, 12.25], [15.5, 9.25]];
    nat('peas', 'peas, pea pod, vegetable, green, legume, snow pea, garden, food',
      body('M21 3.5C22.5 12 16 20.5 8 20C5.5 19.75 3.5 19 2.5 17.5C10 15.5 15.5 10.5 21 3.5Z', { grow: 0 }),
      body(peas.map(([x, y]) => C(x, y + .25, 2.5)).join(''), { tone: 2, grow: 0 }), stem('M21 4Q21 2 19 1.75', 1.75));
  }
  nat('beans', 'beans, kidney beans, legume, pulses, protein, vegan, food, seeds',
    body(rot('M3 8C3 4.5 7 3.5 9 5.25C10.5 6.5 12.5 6.5 14 5.25C16 3.5 20 4.5 20 8C20 12 16 13.5 11.5 13.5C7 13.5 3 12 3 8Z', -25, 11.5, 8.5), { holes: E(8, 10.25, 1.5, .8, -25) }),
    body(rot('M5 17.5C5 14.5 8.5 13.75 10.25 15.25C11.5 16.25 13.5 16.25 14.75 15.25C16.5 13.75 20 14.5 20 17.5C20 20.75 16.5 22 12.5 22C8.5 22 5 20.75 5 17.5Z', 12, 12.5, 18), { tone: 2 }),
    ln(E(8, 10.25, 1.5, .6, -25), 1));
  nat('artichoke', 'artichoke, thistle, vegetable, mediterranean, bud, cooking, heart, food',
    body('M12 2.5C14 4.5 15 6 15.5 7.5C17 6.75 18.5 6.5 20 6.75C21 12 19.5 19 12 19.5C4.5 19 3 12 4 6.75C5.5 6.5 7 6.75 8.5 7.5C9 6 10 4.5 12 2.5Z', { holes: 'M8.5 8.5Q9 12 12 13.5Q15 12 15.5 8.5Q14.5 11 12 12Q9.5 11 8.5 8.5ZM5 12Q6.5 16.5 11 17.5Q7.5 15.5 5 12ZM19 12Q17.5 16.5 13 17.5Q16.5 15.5 19 12Z' }),
    ln('M8.5 7.5Q8.5 12 12 13.5Q15.5 12 15.5 7.5M4.5 11Q6 17 12 18Q18 17 19.5 11M12 13.5V18'), stem('M12 20V22.5', 3));
  nat('leek', 'leek, vegetable, allium, soup, green, cooking, winter, food',
    body('M9 11L15 11L15 18C15 20 13.75 21 12 21C10.25 21 9 20 9 18Z', { grow: .8 }),
    body('M9 11C8.5 8 6 6 2.5 6.5C4.5 2.5 9 3 11 6.5C10.5 4 11 2.5 12 1.5C13 2.5 13.5 4 13 6.5C15 3 19.5 2.5 21.5 6.5C18 6 15.5 8 15 11Z', { tone: 2, grow: .8 }),
    ln('M12 11L12 6'), stem('M10 21L8.5 22.75M12 21.5L12 23M14 21L15.5 22.75', 1));
  nat('okra', 'okra, lady finger, bhindi, gumbo, vegetable, pod, cooking, food',
    body(rot('M7.5 7L16.5 7C17 12.5 15 18 12 22.5C9 18 7 12.5 7.5 7Z', 40), { holes: rot('M10.25 8.5C10 12 10.5 15.5 11.75 19C11.25 15 11.25 11.5 11.25 8.5ZM13.75 8.5C14 12 13.5 15.5 12.25 19C12.75 15 12.75 11.5 12.75 8.5Z', 40) }),
    ln(rot('M10.5 7.5Q10 13.5 11.75 20M13.5 7.5Q14 13.5 12.25 20', 40)),
    body(rot('M7 7L8.75 4L15.25 4L17 7Z', 40), { tone: 2, grow: .8 }), stem(rot('M12 4L12 1.5', 40), 2.5));
}
