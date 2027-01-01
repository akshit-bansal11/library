/* Food. Kit: own-animals.js. */
{
  const { draw, mir, rot, E } = ZOOKIT;
  const turn = d => rot(d, 45);

  draw('cheeseburger', 'cheeseburger, burger, hamburger, cheese, bun, patty, fast food, food', {
    b: 'M3 10Q3 2.8 12 2.8Q21 2.8 21 10ZM3 18.8H21Q21 21.8 18 21.8H6Q3 21.8 3 18.8Z',
    d: [[8.5, 6.6, .7], [12, 5.4, .7], [15.5, 6.6, .7]],
    x: ['M2.5 12.3H21.5V15H17L14.8 17.5L12.6 15H2.5Z']
  });
  draw('hot-dog', 'hot dog, sausage, bun, mustard, frankfurter, fast food, food, snack', {
    b: turn('M8.5 4.6Q8.8 1.8 12 1.8Q15.2 1.8 15.5 4.6Q19.8 5.5 19.8 9L19.8 15Q19.8 18.5 15.5 19.4Q15.2 22.2 12 22.2Q8.8 22.2 8.5 19.4Q4.2 18.5 4.2 15L4.2 9Q4.2 5.5 8.5 4.6Z'),
    l: [turn('M8.3 5L8.3 19'), turn('M15.7 5L15.7 19'), turn('M12 5.5Q14.3 7 12 8.75Q9.7 10.5 12 12Q14.3 13.5 12 15.25Q9.7 17 12 18.5')]
  });
  draw('pizza', 'pizza, pie, italian, pepperoni, cheese, slices, food, dinner', {
    b: 'M11 12.8L19.8 12.8C19.8 17.7 15.9 21.6 11 21.6C6.1 21.6 2.2 17.7 2.2 12.8C2.2 7.9 6.1 4 11 4Z',
    x: ['M13.3 10.6L13.3 2.3C18 2.3 21.7 6 21.7 10.6Z'],
    d: [[7, 10, 1.35], [7.8, 16.5, 1.35], [14, 16.8, 1.35]]
  });
  draw('pizza-slice', 'pizza slice, pizza, pepperoni, italian, cheese, food, triangle, snack', {
    b: 'M2.5 6.5Q12 .8 21.5 6.5L13 21.3Q12 23 11 21.3Z',
    l: ['M5 8.6Q12 4.8 19 8.6'],
    d: [[9.4, 11, 1.4], [14.4, 11.4, 1.4], [11.8, 15.8, 1.25]]
  });
  draw('fries', 'fries, french fries, chips, potato, fast food, snack, carton, side', {
    b: 'M4.3 10.5Q12 15.5 19.7 10.5L17.6 21.8H6.4Z',
    o: ['M6.8 8.8L5.8 4.8', 'M10 10V2.3', 'M13.6 10.3L14 4.2', 'M17.3 9L18.5 3']
  });
  draw('sandwich', 'sandwich, bread, lunch, lettuce, toast, club, snack, food', {
    b: 'M2.5 14.5L12 3L21.5 14.5Z',
    o: ['M2.8 17.3Q5.1 15.5 7.4 17.3Q9.7 19 12 17.3Q14.3 15.5 16.6 17.3Q18.9 19 21.2 17.3'],
    x: ['M3 19.8H21V22H3Z'],
    d: [[10, 10.5, .8], [14, 11.5, .8]]
  });
  draw('taco', 'taco, mexican, tortilla, shell, salsa, food, snack, lunch', {
    b: 'M2 20Q2 9.5 12 9.5Q22 9.5 22 20Z',
    d: [[8, 16, .85], [13, 13.5, .85], [16.5, 17, .85]],
    o: ['M2.5 10.5Q3 6.2 6.8 7.3Q8 3 11.5 4.8Q15 2.5 16.5 6.2Q21 5.5 21.5 10.8']
  });
  draw('burrito', 'burrito, mexican, tortilla, wrap, foil, food, lunch, beans', {
    b: rot('M7 7Q7 2.5 12 2.5Q17 2.5 17 7L17 18.5Q17 22 12 22Q7 22 7 18.5Z', 40),
    l: [rot('M8 12.5L10 10.5L12 12.5L14 10.5L16 12', 40)],
    h: [rot(E(10.3, 6.5, 1.3), 40), rot(E(13.8, 7.6, 1.3), 40)],
    t: rot('M7 14.5L17 14.5L17 18.5Q17 22 12 22Q7 22 7 18.5Z', 40)
  });
  draw('wrap', 'wrap, roll, tortilla, shawarma, kebab, cut, food, lunch', {
    b: rot('M6 7C6 2 18 2 18 7L16 20Q12 23.5 8 20Z', 30),
    l: [rot('M7 8Q12 13.5 17 8', 30)],
    h: [rot(E(9.5, 7, 1.2), 30), rot(E(12.5, 6, 1.2), 30), rot(E(14.7, 7.8, 1), 30)],
    t: rot('M8 16.5Q12 15.5 16.5 16L16 20Q12 23.5 8 20Z', 30)
  });
  draw('sushi', 'sushi, nigiri, salmon, fish, rice, japanese, food, seafood', {
    b: 'M2.3 13.5Q2.8 5.5 12 5Q21.8 5 22 12.3Q20.5 14.3 18 13Q12 11 6 14Q3 16 2.3 13.5Z',
    l: ['M7.6 7.5L9.6 10.6', 'M11.8 6.6L14 9.8', 'M16.4 7.2L18.2 10.4'],
    x: ['M5 17Q12 12.8 19.5 15.5Q21 20 17 20.3L7 20.3Q3.5 20 5 17Z']
  });
  draw('sushi-roll', 'sushi roll, maki, rice, nori, seaweed, japanese, food, sushi', {
    b: 'M3 9C3 5.5 7 3 12 3C17 3 21 5.5 21 9L21 16C21 19 17 21.3 12 21.3C7 21.3 3 19 3 16Z',
    l: ['M3.8 10.5C5 13.3 8 14.6 12 14.6C16 14.6 19 13.3 20.2 10.5'],
    h: [E(12, 9, 3.6, 2.5)],
    d: [[12, 9, 1]],
    t: 'M3 11C4.5 14 8 15.5 12 15.5C16 15.5 19.5 14 21 11L21 16C21 19 17 21.3 12 21.3C7 21.3 3 19 3 16Z'
  });
  const bowl = 'M2.5 12.5L21.5 12.5C21.5 17 18.5 19.5 15.5 20.3L15.5 21.8L8.5 21.8L8.5 20.3C5.5 19.5 2.5 17 2.5 12.5Z';
  draw('ramen', 'ramen, noodle soup, bowl, egg, chopsticks, japanese, noodles, food', {
    b: bowl + E(7.8, 7.8, 3.2),
    d: [[7.8, 7.8, 1.25]],
    l: ['M4.8 15.6L19.2 15.6'],
    o: ['M13 10.2Q11.8 8.6 13 7Q14.2 5.4 13 3.8', 'M15.3 10L21 2.5', 'M18 10.2L22.3 6']
  });
  draw('noodles', 'noodles, chow mein, chopsticks, pasta, asian, food, bowl, lunch', {
    b: 'M2.5 15L21.5 15C21 19.5 17 21.8 12 21.8C7 21.8 3 19.5 2.5 15Z',
    o: ['M2.5 3L21.5 4.8', 'M2.5 7.5L21.5 6.5', 'M7 7.5Q5.8 9 7 10.5Q8.2 12 7 13.2', 'M11 7.5Q9.8 9 11 10.5Q12.2 12 11 13.2', 'M15 7.5Q13.8 9 15 10.5Q16.2 12 15 13.2']
  });
  draw('rice-bowl', 'rice, bowl, rice bowl, steamed, grain, meal, asian, food', {
    b: 'M4 10.8Q3.5 7.5 7 7.3Q8 3.8 12 3.8Q16 3.8 17 7.3Q20.5 7.5 20 10.8Z' + bowl,
    d: [[9, 8.3, .7], [12, 6.5, .7], [15, 8.3, .7]],
    l: ['M4.8 15.6L19.2 15.6']
  });
  draw('dumpling', 'dumpling, gyoza, momo, potsticker, wonton, chinese, dim sum, food', {
    b: 'M2 18Q2.3 11.5 6 10.3Q6.8 6.5 9.8 7.8Q11.8 4.5 14.5 7.2Q17.8 6.2 18 10.3Q21.7 11.5 22 18Q12 22 2 18Z',
    l: ['M9.8 8.8L10.8 12.6', 'M14.3 8.3L13.8 12.6', 'M17.4 10.8L16 13.5', 'M6.6 11L7.8 13.8']
  });
  draw('curry', 'curry, bowl, indian, gravy, stew, chili, spicy, food', {
    b: 'M3.5 13L20.5 13Q20 21.8 12 21.8Q4 21.8 3.5 13Z',
    x: ['M5.5 11Q5 7.5 8.5 8Q10 5.5 12.5 7.5Q16 6 16.5 8.8Q19 8.5 18.5 11Z'],
    o: ['M3.5 14Q1 14 2 16.5Q3 17.5 4.8 17', 'M20.5 14Q23 14 22 16.5Q21 17.5 19.2 17', 'M8 5Q6.5 3.5 8 2', 'M15.5 5Q14 3.5 15.5 2'],
    d: [[9, 16.5, .9], [13, 18, .9], [15.5, 15.8, .9]]
  });

  /* ---------- second group ---------- */
  draw('samosa', 'samosa, indian, snack, fried, pastry, triangle, food, street', {
    b: 'M12 2.8Q14 3 15.8 6.5L21.6 18Q22.6 20.8 19.5 21.2Q12 22.4 4.5 21.2Q1.4 20.8 2.4 18L8.2 6.5Q10 3 12 2.8Z',
    l: ['M11.8 4.5Q9.5 13 17.5 19.3'],
    d: [[7.5, 14.5, .8], [9.5, 18.3, .8], [16, 11.8, .8]]
  });
  draw('dosa', 'dosa, south indian, crepe, breakfast, cone, plate, masala, food', {
    b: 'M2.5 17Q7 4.5 13.5 3Q17.5 2.5 18.8 7L22 16Q12 20 2.5 17Z',
    l: ['M14 4.8Q12 10 13 17', 'M14.5 4.8Q18 9 18.5 16'],
    o: ['M2 21.3L22 21.3']
  });
  draw('soup', 'soup, bowl, broth, hot, steam, starter, meal, food', {
    b: bowl,
    l: ['M4.8 15.6L19.2 15.6'],
    o: ['M7.5 9.5Q6.2 7.8 7.5 6Q8.8 4.2 7.5 2.5', 'M12 9.5Q10.7 7.8 12 6Q13.3 4.2 12 2.5', 'M16.5 9.5Q15.2 7.8 16.5 6Q17.8 4.2 16.5 2.5']
  });
  draw('salad', 'salad, greens, lettuce, vegetables, healthy, bowl, vegan, food', {
    b: 'M2.5 13L21.5 13C21 18.5 17 21.8 12 21.8C7 21.8 3 18.5 2.5 13Z',
    x: ['M5.2 11.2Q1.5 8 3.5 4.5Q9 5 8.6 11.2Z', 'M10.2 11.2Q8 5.5 12 2.2Q16 5.5 13.8 11.2Z', E(18.3, 8.4, 2.9)]
  });
  draw('pasta', 'pasta, spaghetti, italian, fork, noodles, twirl, dinner, food', {
    b: E(12, 15.8, 8.8, 6),
    l: ['M6 15Q12 10.5 18 15', 'M6.5 18.5Q11 13.5 15 16.5', 'M11 19.5Q15 19 17 16.8'],
    o: ['M9 2L9 5.5Q9 7.5 12 7.5Q15 7.5 15 5.5L15 2', 'M12 2L12 9']
  });
  draw('lasagna', 'lasagna, lasagne, layers, baked, italian, pasta, slice, food', {
    b: 'M3 7.5Q4 3.5 12 3.5Q20 3.5 21 7.5L21 19.5L3 19.5Z',
    l: ['M3.5 8Q6 6.5 7.5 8Q8.5 11 10 8.5Q12.5 6.5 14.5 8Q16 11 17.5 8.5L20.5 8', 'M3.5 12.5Q5.5 11 8 12.5Q10 14 12 12.5Q14 11 16 12.5Q18 14 20.5 12.5', 'M3.5 16Q5.5 14.5 8 16Q10 17.5 12 16Q14 14.5 16 16Q18 17.5 20.5 16'],
    o: ['M2.5 21.7L21.5 21.7']
  });
  draw('steak', 'steak, beef, meat, t bone, grill, bbq, dinner, food', {
    b: 'M4 6Q8 2.3 15 3.8Q22.3 5.5 21.7 12.3Q21 19 14 20.7Q9.5 21.7 6 19.7Q1.8 17 2.3 11.5Q2.3 8 4 6Z',
    h: ['M7 7L17 7Q18 8.5 17 10L13.5 10L13.3 17Q12 18 10.7 17L10.5 10L7 10Q6 8.5 7 7Z']
  });
  draw('meat-bone', 'meat, meat on bone, ham, roast, drumstick, bbq, feast, food', {
    b: 'M7.5 13Q5.5 7 10 5.5Q15.5 2.5 18 7.5Q20.5 12 15.5 15.5Q10 20 7.5 13Z',
    x: ['M17.6 5.4Q17.4 2 19.6 2.4Q22.6 2.2 21.6 4.4Q23.4 6.8 20.4 6.8L19.2 8Q18.8 6.4 17.6 5.4Z',
      'M6.4 18.6Q6.6 22 4.4 21.6Q1.4 21.8 2.4 19.6Q.6 17.2 3.6 17.2L6.4 14.6Q6.8 16.6 8.6 17Z'],
    l: ['M10 9Q11 7 13.5 7']
  });
  draw('chicken-leg', 'chicken leg, drumstick, fried chicken, poultry, meat, kfc, food, snack', {
    b: 'M13 2.3C18 1.8 22.3 6 21.5 11C20.5 16.5 14 16 11 16.8Q9.5 17.2 8.8 18.2Q9.3 21.5 6.8 21.5Q4.8 22 5 19.5Q2 19.5 2.5 17Q2.8 14.6 5.8 15.2Q7 14.5 7.2 13C8 9.5 8 2.8 13 2.3Z',
    l: ['M14.5 5Q18 5.5 18.8 9'],
    t: 'M13 2.3C18 1.8 22.3 6 21.5 11C20.5 16.5 14 16 11 16.8Q8 14 7.2 13C8 9.5 8 2.8 13 2.3Z'
  });
  const strip = y => `M2.5 ${y + 2}Q7 ${y - 1.5} 12 ${y + 1.5}Q16.5 ${y + 4} 21.5 ${y}L21.5 ${y + 6}Q16.5 ${y + 10} 12 ${y + 7.5}Q7 ${y + 4.5} 2.5 ${y + 8}Z`;
  const fat = y => `M3.5 ${y + 5}Q7.5 ${y + 2} 12 ${y + 4.5}Q16.5 ${y + 7} 20.5 ${y + 3.3}`;
  draw('bacon', 'bacon, strips, pork, breakfast, crispy, meat, rasher, food', {
    b: 'M3.5 2.3L10 2.3Q12 7 10 11.5Q8 16 10 21.7L3.5 21.7Q1.5 16 3.5 11.5Q5.5 7 3.5 2.3ZM14 2.3L20.5 2.3Q22.5 7 20.5 11.5Q18.5 16 20.5 21.7L14 21.7Q12 16 14 11.5Q16 7 14 2.3Z',
    l: ['M6.8 3Q8.8 7 6.8 11.5Q4.8 16 6.8 21', 'M17.3 3Q19.3 7 17.3 11.5Q15.3 16 17.3 21']
  });
  draw('sausage', 'sausage, link, frankfurter, banger, meat, bbq, grill, food', {
    b: 'M3.8 4.8Q7 3 8.3 6.5Q11.5 14 19 15.3Q22 16 21.6 18.8Q21 21.5 17.5 21Q6.5 19 3 9Q2 6 3.8 4.8Z',
    l: ['M5.5 11L8 10', 'M9 15.8L11 13.5', 'M14 18.8L15 16'],
    o: ['M4 4.5L2.5 2', 'M21 19.8L22.5 22']
  });
  draw('fish-plate', 'fish dish, seafood, plate, grilled fish, meal, dinner, food, restaurant', {
    b: E(12, 12, 10.2, 9),
    h: ['M4.8 12Q9.5 5.5 15.5 10.8L19 8L19 16L15.5 13.2Q9.5 18.5 4.8 12Z'],
    d: [[8.2, 11.2, .9]]
  });
  draw('egg-fried', 'fried egg, egg, breakfast, yolk, sunny side up, omelet, protein, food', {
    b: 'M8 3Q12.5 1.8 14.2 5Q15.2 7 18 7Q22 8 21.7 13Q21 16.5 18 17Q16.2 17.5 15.8 19.5Q13 23 9 20Q7.5 18.5 5 18.5Q2 17.5 2.3 14Q2.5 11.5 4 10Q5.5 8.5 5 7Q5 4 8 3Z',
    h: [E(10.3, 11.3, 4)]
  });
  draw('egg-boiled', 'boiled egg, egg cup, egg, breakfast, protein, soft boiled, food, shell', {
    b: 'M12 2C15.8 2 18.5 7.5 18.5 11.5L5.5 11.5C5.5 7.5 8.2 2 12 2Z',
    x: ['M4.5 13.5L19.5 13.5C19.5 17 17 18.8 14 19.3L14 20.3L17 22L7 22L10 20.3L10 19.3C7 18.8 4.5 17 4.5 13.5Z']
  });
  draw('cheese', 'cheese, wedge, cheddar, swiss, dairy, slice, holes, food', {
    b: 'M2.5 10.5L15.5 3.5Q21.3 5.5 21.5 10.5L21.5 20L2.5 20Z',
    l: ['M3 10.5L21 10.5'],
    d: [[7.3, 15, 1.8], [14.5, 14, 1.25], [18, 17, 1.1]],
    t: 'M2.5 10.5L15.5 3.5Q21.3 5.5 21.5 10.5Z'
  });

  /* ---------- third group ---------- */
  draw('butter', 'butter, dairy, block, spread, margarine, baking, dish, food', {
    b: 'M3 9L7.5 5L21 5L21 13.5L16.5 17.5L3 17.5Z',
    l: ['M3.5 9L16.5 9L20.5 5.4', 'M16.5 9.8L16.5 17'],
    o: ['M2 21.3L22 21.3']
  });
  draw('bread', 'bread, loaf, bakery, wheat, baked, sourdough, breakfast, food', {
    b: 'M2.5 11Q2.5 5 12 5Q21.5 5 21.5 11Q21.5 13.3 20 13.8L20 19.5L4 19.5L4 13.8Q2.5 13.3 2.5 11Z',
    l: ['M7 7.5L9 11', 'M11 7L13 11', 'M15 7.5L17 11']
  });
  const slice = 'M4 9.5Q1.8 8 2.8 5.5Q4.8 2.5 12 2.5Q19.2 2.5 21.2 5.5Q22.2 8 20 9.5L20 21.5L4 21.5Z';
  draw('bread-slice', 'bread slice, bread, toast, sandwich, loaf, crust, bakery, food', {
    b: slice,
    l: ['M6.8 18.8L6.8 8.5Q4.8 7 6.5 5.8Q8.5 5 12 5Q15.5 5 17.5 5.8Q19.2 7 17.2 8.5L17.2 18.8L6.8 18.8']
  });
  draw('toast-bread', 'toast, toasted bread, butter, breakfast, bread, slice, jam, food', {
    b: slice,
    h: [rot('M9 9.5L15 9.5L15 15L9 15Z', 15)],
    d: [[7, 6.5, .7], [16.8, 6.8, .7], [7.2, 18.3, .7], [16.5, 18, .7]]
  });
  draw('baguette', 'baguette, french bread, loaf, bakery, stick, paris, sandwich, food', {
    b: rot('M5 8.5L19 8.5Q23 8.5 23 12Q23 15.5 19 15.5L5 15.5Q1 15.5 1 12Q1 8.5 5 8.5Z', -45),
    l: [6, 10.5, 15].map(x => rot(`M${x} 9.8Q${x + 1} 12.5 ${x + 3.5} 13.5`, -45))
  });
  const seg = 'M8.8 8L9.6 14.6', tip = 'M5 11L7.4 14.8';
  draw('croissant', 'croissant, pastry, french, bakery, breakfast, butter, crescent, food', {
    b: 'M2 17Q2 11.5 6.8 9Q8.8 5.8 12 5.8Q15.2 5.8 17.2 9Q22 11.5 22 17Q22 20 19.3 18.5Q17.8 15.8 15.5 15.8Q12 18 8.5 15.8Q6.2 15.8 4.7 18.5Q2 20 2 17Z',
    l: [seg, mir(seg), tip, mir(tip)]
  });
  draw('bagel', 'bagel, bread, ring, sesame, bakery, breakfast, deli, food', {
    b: E(12, 12, 10) + E(12, 12, 3),
    d: [[12, 5.5, .8], [17, 8, .8], [18, 13.5, .8], [14.5, 17.8, .8], [8.5, 17.3, .8], [5.5, 12.5, .8], [7.5, 7.5, .8]]
  });
  draw('pretzel', 'pretzel, snack, knot, german, bakery, salted, twisted, food', {
    o: ['M12 18.5C5 16.5 2.3 12 3 8C4 3 10.5 3.5 12 8.5Q13.5 14.5 17.5 20'],
    s: ['M12 18.5C19 16.5 21.7 12 21 8C20 3 13.5 3.5 12 8.5Q10.5 14.5 6.5 20']
  });
  ICONS[ICONS.length - 1].parts.unshift({ tones: ['duotone'], body: 'M12 7C14 3 20 3 21 8C22 13 17 18 12 19C7 18 2 13 3 8C4 3 10 3 12 7Z' });
  draw('pancakes', 'pancakes, stack, breakfast, syrup, butter, crepes, brunch, food', {
    b: 'M3 9.5C3 6.5 7 4.8 12 4.8C17 4.8 21 6.5 21 9.5L21 17.5C21 20.3 17 22 12 22C7 22 3 20.3 3 17.5Z',
    l: ['M3.5 10.5C5 13 8.5 13.8 12 13.8C15.5 13.8 19 13 20.5 10.5', 'M3.5 14.5C5 17 8.5 17.8 12 17.8C15.5 17.8 19 17 20.5 14.5'],
    h: ['M9.8 7.5L14.2 7.5L14.2 10.8L9.8 10.8Z']
  });
  draw('waffle', 'waffle, belgian, breakfast, grid, dessert, syrup, brunch, food', {
    b: 'M12 3L22.3 9.5L22.3 13.5L12 20.5L1.7 13.5L1.7 9.5Z',
    l: ['M2.3 9.7L12 15.8L21.7 9.7', 'M12 15.8L12 19.8', 'M5.3 7.3L15.3 13.6', 'M8.7 5.2L18.7 11.5', 'M5.3 11.7L15.3 5.4', 'M8.7 13.8L18.7 7.5'],
    fat: { l: ['M2.3 9.7L12 15.8L21.7 9.7', 'M7 6.3L17 12.7', 'M7 12.7L17 6.3'] }
  });
  draw('omelette', 'omelette, omelet, egg, breakfast, folded, frittata, brunch, food', {
    b: E(12, 12, 10.2),
    h: ['M5 12Q5 5.500 12 5.500Q19 5.500 19 12Q18.500 16 16.500 14.500Q15 18 12.500 15.500Q10.500 18.500 8.500 15.500Q6 16.500 5 12Z'],
    l: ['M5.500 12L18.500 12'],
    d: [[9, 9, .8], [14, 8.5, .8]],
    t: 'M5.5 12.5L18.5 12.5Q18.500 16 16.500 14.500Q15 18 12.500 15.500Q10.500 18.500 8.500 15.500Q6 16.500 5.500 12.500Z'
  });
  draw('cereal', 'cereal, bowl, breakfast, milk, loops, spoon, oats, food', {
    b: bowl + E(6, 8.8, 2.4) + E(6, 8.8, .8) + E(11.8, 6.8, 2.4) + E(11.8, 6.8, .8),
    o: ['M15.5 10.3L21.5 3']
  });
  draw('honey', 'honey, jar, pot, bee, sweet, honeycomb, syrup, food', {
    b: 'M6.5 8L17.5 8Q21 10.5 21 15Q21 21.8 12 21.8Q3 21.8 3 15Q3 10.5 6.5 8Z',
    h: ['M12 10.5L15.8 12.7L15.8 17L12 19.2L8.2 17L8.2 12.7Z'],
    x: ['M5.5 2.5L18.5 2.5L18.5 5.8L5.5 5.8Z']
  });
  draw('jam', 'jam, jelly, marmalade, jar, preserve, fruit, spread, food', {
    b: 'M5.5 10.5L18.5 10.5Q20 12 20 14L20 19.5Q20 21.8 17.5 21.8L6.5 21.8Q4 21.8 4 19.5L4 14Q4 12 5.5 10.5Z',
    h: ['M12 14Q16 12.5 15.8 15.8Q15 18.8 12 19.8Q9 18.8 8.2 15.8Q8 12.5 12 14Z'],
    x: ['M5 7Q4.5 2.5 12 2.5Q19.5 2.5 19 7L21 9L17.5 8.3L6.5 8.3L3 9Z']
  });
  draw('ketchup', 'ketchup, sauce, bottle, tomato, condiment, squeeze, catsup, food', {
    b: 'M8 9Q6 10.5 6 13L6 20Q6 22 8.5 22L15.5 22Q18 22 18 20L18 13Q18 10.5 16 9Z',
    h: [E(12, 15.8, 3.2)],
    x: ['M8.3 7L8.3 5.3L10.4 5.3L11.2 1.8L12.8 1.8L13.6 5.3L15.7 5.3L15.7 7Z']
  });
  draw('salt', 'salt, shaker, seasoning, salt cellar, spice, condiment, table, food', {
    b: 'M6.8 8Q6.8 2.3 12 2.3Q17.2 2.3 17.2 8ZM6.8 10L17.2 10L18.8 20Q18.8 22 16.5 22L7.5 22Q5.2 22 5.2 20Z',
    d: [[9.6, 5.8, .75], [12, 4.5, .75], [14.4, 5.8, .75]],
    l: ['M7.6 15Q12 13 16.4 15']
  });
  draw('pepper-mill', 'pepper mill, pepper, grinder, seasoning, spice, mill, table, food', {
    b: 'M8 10Q6.5 5 12 5Q17.5 5 16 10ZM8.5 11.8L15.5 11.8Q13.8 15.5 16.5 20Q17.5 22 15.5 22L8.5 22Q6.5 22 7.5 20Q10.2 15.5 8.5 11.8Z',
    l: ['M9.5 19L14.5 19'],
    x: [E(12, 2.6, 1.4)]
  });
  draw('popcorn', 'popcorn, cinema, movie, snack, bucket, corn, theatre, food', {
    b: 'M5 11L19 11L17 22L7 22Z',
    l: ['M9.2 11.8L9.9 21.2', 'M14.8 11.8L14.1 21.2'],
    x: ['M4.8 9.2Q1.8 8.2 3.6 6Q3.8 3.2 7 4.4Q8 1.5 11 3Q13.2 1 15.2 3.4Q18.5 2.2 19 5.2Q22.3 5.5 20.6 8Q20.3 9.2 19 9.2Z']
  });
  draw('chips', 'chips, crisps, bag, packet, snack, potato, wafers, food', {
    b: 'M4.5 3.7L7 5.2L9.5 3.7L12 5.2L14.5 3.7L17 5.2L19.5 3.7L18.5 6Q21.5 12 18.5 18L19.5 20.3L17 18.8L14.5 20.3L12 18.8L9.5 20.3L7 18.8L4.5 20.3L5.5 18Q2.5 12 5.5 6Z',
    l: ['M6 6.5L18 6.5', 'M6 17.5L18 17.5'],
    h: ['M7.5 13Q7.5 9 13 9Q17.5 9.5 16.2 12.5Q14 15.5 10 15Q7.5 14.5 7.5 13Z']
  });
  draw('nuts', 'nuts, walnut, hazelnut, dry fruits, mixed, snack, food, kernel', {
    b: 'M8.5 7.5L9.8 8.8C13 9 15 11.8 15 15C15 19 12 21.8 8.5 21.8C5 21.8 2 19 2 15C2 11.8 4 9 7.2 8.8ZM18.5 2Q22.5 5 22.3 9Q22 13 18.5 13Q15 13 14.8 9Q14.5 5 18.5 2Z',
    l: ['M8.5 9.5Q7 12.5 8.5 15.5Q10 18.5 8.5 21.3', 'M5.5 12Q4 14 5.5 15.5Q6.5 17 5.3 18.5', 'M11.5 12Q13 14 11.5 15.5Q10.5 17 11.7 18.5', 'M15.5 9.8Q18.5 7.8 21.7 9.8'],
    fat: { l: ['M8.5 9.5Q7 12.5 8.5 15.5Q10 18.5 8.5 21.3', 'M15.5 9.8Q18.5 7.8 21.7 9.8'] }
  });
  draw('peanut', 'peanut, groundnut, nut, shell, legume, snack, allergy, food', {
    b: rot('M12 2C16 2 17.8 6 15.8 9.3Q14.8 11 15.8 12.7C19 16.5 17 22 12 22C7 22 5 16.5 8.2 12.7Q9.2 11 8.2 9.3C6.2 6 8 2 12 2Z', 40),
    d: [[10.5, 5.5], [13.5, 7], [12, 9], [10.5, 15], [13.5, 15.5], [12, 18.5]].map(([x, y]) => {
      const a = 40 * Math.PI / 180, dx = x - 12, dy = y - 12;
      return [n(12 + dx * Math.cos(a) - dy * Math.sin(a)), n(12 + dx * Math.sin(a) + dy * Math.cos(a)), .75];
    })
  });
}
