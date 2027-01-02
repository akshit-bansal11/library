/* Sweets and drinks. Kit: own-animals.js. */
{
  const { draw, mir, rot, E } = ZOOKIT;
  const ball = (x, y, r) => E(x, y, r);

  draw('cake', 'cake, dessert, sweet, layer, frosting, bakery, party, torte', {
    b: 'M4 9Q4 6.5 6.5 6.5L17.5 6.5Q20 6.5 20 9L20 18L4 18Z',
    l: ['M4.5 10.5Q6 13.5 8 11.5Q10 9.5 12 12Q14 14 16 11.5Q18 9.8 19.5 11', 'M4.5 15L19.5 15'],
    x: [ball(12, 3.6, 1.6)],
    o: ['M2 21L22 21']
  });
  draw('cake-slice', 'cake slice, dessert, pastry, sweet, piece, cherry, bakery, cake', {
    b: 'M2.5 11L15 6.5Q21.5 8 21.5 11L21.5 20.5L2.5 20.5Z',
    l: ['M3 11L21 11', 'M3 14.5Q5 16 7 14.5Q9 13 11 14.5Q13 16 15 14.5Q17 13 19 14.5L21 14.8', 'M3 17.5L21 17.5'],
    x: [ball(13.5, 4, 2)],
    t: 'M2.5 11L15 6.5Q21.5 8 21.5 11Z'
  });
  draw('cupcake', 'cupcake, fairy cake, frosting, dessert, sweet, bakery, party, treat', {
    b: 'M5 13.8L19 13.8L17 21.8L7 21.8Z',
    l: ['M9 14.5L9.8 21', 'M12 14.5L12 21', 'M15 14.5L14.2 21'],
    x: ['M4.5 12Q2 10.8 3.8 9Q4 6.3 7.5 6.8Q8.5 3.8 12 4.5Q15.5 3.8 16.5 6.8Q20 6.3 20.2 9Q22 10.8 19.5 12Z', ball(12, 2.4, 1.2)]
  });
  draw('muffin', 'muffin, bakery, blueberry, breakfast, cake, snack, sweet, baked', {
    b: 'M6 13.5L18 13.5L16.5 21.8L7.5 21.8ZM4 11.5Q1.5 9.5 3.5 7Q5.5 3 12 3Q18.5 3 20.5 7Q22.5 9.5 20 11.5Z',
    d: [[8, 7.5, 1], [13, 6, 1], [16, 9, 1]],
    l: ['M10 14.5L10.5 21', 'M14 14.5L13.5 21']
  });
  draw('donut', 'donut, doughnut, sprinkles, glaze, sweet, dessert, bakery, ring', {
    b: E(12, 12, 10) + E(12, 12, 3),
    l: ['M5 13.5Q3.8 8 8 6Q10 4.5 13 5Q18 5 19 9.5Q21 12.5 18.5 14Q18 17 15.5 16Q13.5 19.5 11 17.5Q8 19 7.5 15.5Q5.5 15.5 5 13.5'],
    d: [[8.5, 8.5, .7], [15, 7.8, .7], [16.8, 12, .7], [7.2, 12.5, .7], [12, 6.8, .7], [14, 15.5, .7]]
  });
  draw('cookie', 'cookie, biscuit, chocolate chip, sweet, snack, bakery, treat, baked', {
    b: 'M12 2Q13.5 2 15 2.5Q14.5 6 17.5 6.5Q17.5 10 22 9.8Q22 11 22 12C22 17.5 17.5 22 12 22C6.5 22 2 17.5 2 12C2 6.5 6.5 2 12 2Z',
    d: [[8, 8, 1.3], [13, 11.5, 1.1], [7.5, 14.5, 1.1], [15.5, 16.5, 1.3], [11, 18, .8], [11.5, 5.5, .8]]
  });
  draw('pie', 'pie, tart, apple pie, crust, dessert, baked, sweet, thanksgiving', {
    b: 'M3 13.5Q3.5 7 12 7Q20.5 7 21 13.5ZM2 15.5L22 15.5L19 21.5L5 21.5Z',
    l: ['M8.5 9.5L9.8 12', 'M12 9L12 12', 'M15.5 9.5L14.2 12'],
    o: ['M8 4.8Q7 3.5 8 2', 'M12 4.8Q11 3.5 12 2', 'M16 4.8Q15 3.5 16 2']
  });
  draw('chocolate', 'chocolate, bar, cocoa, candy bar, sweet, dessert, dark, treat', {
    b: 'M5 2.3L19 2.3L19 21.7L5 21.7Z',
    l: ['M12 3L12 13.5', 'M5.5 8L18.5 8', 'M5.5 14.5L10 13.5L13 15.5L18.5 14'],
    t: 'M5 14.5L10 13.5L13 15.5L19 14L19 21.7L5 21.7Z'
  });
  draw('candy', 'candy, sweet, wrapper, toffee, confectionery, treat, bonbon, halloween', {
    b: E(12, 12, 5.5),
    l: ['M9.5 8Q14.5 12 9.5 16', 'M14 7.5Q18 11 15 15.5'],
    x: ['M5.5 10.5L1.8 6.5Q.8 12 1.8 17.5L5.5 13.5Z', 'M18.5 10.5L22.2 6.5Q23.2 12 22.2 17.5L18.5 13.5Z']
  });
  draw('lollipop', 'lollipop, candy, sucker, sweet, swirl, stick, treat, kids', {
    b: E(12, 9, 7.5),
    l: ['M12 9Q14 9 13.5 10.8Q12.5 12.8 10.3 11.5Q8.3 9.5 10 7Q12.5 4.5 15.3 6.5Q18 9.5 16 13Q13.5 15.8 10 15'],
    o: ['M12 18L12 22']
  });
  draw('ice-cream-cone', 'ice cream, cone, scoop, gelato, dessert, summer, sweet, frozen', {
    b: 'M6 12.5L18 12.5L12 22.5Z',
    l: ['M8.3 13L14 19.3', 'M15.7 13L10 19.3'],
    x: ['M5.5 10.5Q3.5 9.5 5.5 7.5Q5.5 2 12 2Q18.5 2 18.5 7.5Q20.5 9.5 18.5 10.5Z']
  });
  draw('ice-cream-cup', 'ice cream cup, sundae, scoops, gelato, dessert, frozen, sweet, tub', {
    b: 'M4 13L20 13L17.5 21.8L6.5 21.8Z',
    l: ['M5 16L19 16'],
    x: ['M4.5 11Q3 5.5 8 5.5Q12 6 11.3 11Z', 'M12.7 11Q12 6 16 5.5Q21 5.5 19.5 11Z'],
    o: ['M14.5 4L17.5 1.8']
  });
  draw('popsicle', 'popsicle, ice lolly, ice pop, frozen, summer, dessert, stick, kulfi', {
    b: 'M6 8Q6 2 12 2Q18 2 18 8L18 16.5L6 16.5Z',
    l: ['M9.8 7L9.8 13', 'M14.2 7L14.2 13'],
    x: ['M10.5 18.3L13.5 18.3L13.5 21Q12 23 10.5 21Z']
  });
  draw('pudding', 'pudding, flan, custard, caramel, dessert, sweet, jelly, creme', {
    b: 'M7.5 5L16.5 5L20 18L4 18Z',
    l: ['M7 8Q8.5 11 10 9Q11 12 13 9.5Q14.5 11.5 17 8'],
    t: 'M7.5 5L16.5 5L17 8Q14.5 11.5 13 9.5Q11 12 10 9Q8.5 11 7 8Z',
    o: ['M2 21L22 21']
  });
  draw('macaron', 'macaron, macaroon, french, pastry, sweet, dessert, almond, bakery', {
    b: 'M2.5 9.5Q3 3.5 12 3.5Q21 3.5 21.5 9.5ZM2.5 14.5L21.5 14.5Q21 20.5 12 20.5Q3 20.5 2.5 14.5Z',
    x: ['M4.5 11.2L19.5 11.2L19.5 12.8L4.5 12.8Z']
  });
  draw('birthday-cake', 'birthday cake, candles, party, celebration, birthday, dessert, anniversary, sweet', {
    b: 'M3.5 13Q3.5 10.5 6 10.5L18 10.5Q20.5 10.5 20.5 13L20.5 21.5L3.5 21.5Z',
    l: ['M4 14.5Q6 17 8 15Q10 13 12 15.5Q14 17.5 16 15Q18 13 20 14.8'],
    o: ['M7.5 8.8L7.5 5.5', 'M12 8.8L12 5.5', 'M16.5 8.8L16.5 5.5'],
    d: [[7.5, 3, 1], [12, 3, 1], [16.5, 3, 1]]
  });

  /* ---------- drinks ---------- */
  const steam = [8, 12].map(x => `M${x} 6.5Q${x - 1.3} 5 ${x} 4Q${x + 1.3} 3 ${x} 1.8`);
  const handle = (y = 11) => `M17 ${y}Q22 ${y - .5} 21.5 ${y + 3}Q21 ${y + 6} 16.5 ${y + 5.5}`;
  draw('coffee-cup', 'coffee, cup, hot, espresso, cafe, drink, mug, saucer', {
    b: 'M3.5 9L17 9L17 14Q17 19 10.2 19Q3.5 19 3.5 14Z',
    o: [handle(10.5), 'M2 21.8L19 21.8', ...steam],
    t: 'M3.5 9L17 9L17 11.5L3.5 11.5Z'
  });
  draw('coffee-to-go', 'coffee to go, takeaway, paper cup, cafe, latte, drink, hot, lid', {
    b: 'M6 8.5L18 8.5L16.5 22L7.5 22Z',
    l: ['M6.8 12.5L17.2 12.5', 'M7.5 18L16.5 18'],
    x: ['M4.5 6.5L4.5 4.5L6.5 4.5L7.3 2L16.7 2L17.5 4.5L19.5 4.5L19.5 6.5Z']
  });
  draw('tea-cup', 'tea, cup, tea bag, hot, drink, chai, breakfast, herbal', {
    b: 'M2.5 8L18 8Q17.5 19 10.2 19Q3 19 2.5 8Z',
    l: ['M12 8.5L12 11.5', 'M10.2 11.8L13.8 11.8L13.8 15.5L10.2 15.5Z'],
    o: ['M17.5 9.5Q22 9 21.5 12.5Q20.5 16 16 15.5', 'M2 21.8L19 21.8', 'M8 5.5Q6.7 4 8 3Q9.3 2 8 1.5', 'M12 5.5L12 3.5'],
    fat: {
      l: [],
      o: ['M17.081 9.69Q21.238 9.229 20.776 12.462Q19.852 15.695 15.695 15.233', 'M2.762 21.053L18.467 21.053', 'M8 4.75L8 2.25', 'M12.75 4.75L12.75 2.25']
    }
  });
  draw('teapot', 'teapot, tea, pot, kettle, brew, drink, china, chai', {
    b: 'M7 8.5L17 8.5Q20 11 20 15Q20 21 12 21Q4 21 4 15Q4 11 7 8.5Z',
    l: ['M4.5 12.5L19.5 12.5'],
    x: ['M8 6.8Q8 4.3 12 4.3Q16 4.3 16 6.8Z', ball(12, 2.6, 1.1)],
    o: ['M4.8 16Q2 14.5 2 8.5', 'M19.8 11.5Q23 11.5 22.5 15Q22 18 18.8 17.8']
  });
  draw('glass-water', 'water, glass, drink, hydrate, tumbler, cup, fresh, thirst', {
    b: 'M4.5 2.5L19.5 2.5L17.5 21.5L6.5 21.5Z',
    l: ['M5.5 9Q8.5 7.5 12 9Q15.5 10.5 18.5 9'],
    d: [[10, 14, .9], [13.5, 17, .7]],
    t: 'M5.5 9Q8.5 7.5 12 9Q15.5 10.5 18.7 9L17.5 21.5L6.5 21.5Z'
  });
  draw('bottle-water', 'water bottle, bottle, drink, hydrate, plastic, mineral, fresh, sport', {
    b: 'M9.5 6L14.5 6Q17.5 8 17.5 11L17.5 20Q17.5 22 15.5 22L8.5 22Q6.5 22 6.5 20L6.5 11Q6.5 8 9.5 6Z',
    l: ['M7 12L17 12', 'M7 17L17 17'],
    x: ['M9.5 1.8L14.5 1.8L14.5 4.2L9.5 4.2Z'],
    t: 'M6.5 12L17.5 12L17.5 17L6.5 17Z'
  });
  draw('milk', 'milk, glass, bottle, dairy, drink, calcium, breakfast, fresh', {
    b: 'M8.5 5L15.5 5L15.5 7.5Q18 9.5 18 12.5L18 20Q18 22 16 22L8 22Q6 22 6 20L6 12.5Q6 9.5 8.5 7.5Z',
    l: ['M6.5 13Q9 11.5 12 13Q15 14.5 17.5 13'],
    x: ['M8 1.8L16 1.8L16 3.4L8 3.4Z'],
    t: 'M6 13Q9 11.5 12 13Q15 14.5 18 13L18 20Q18 22 16 22L8 22Q6 22 6 20Z'
  });
  draw('milk-carton', 'milk carton, milk, box, dairy, drink, pack, breakfast, grocery', {
    b: 'M5.5 9L8.5 4.5L8.5 2L15.5 2L15.5 4.5L18.5 9L18.5 22L5.5 22Z',
    l: ['M6 9L18 9', 'M9 4.5L15 4.5'],
    h: ['M12 12Q15 15.5 15 16.8Q15 19.3 12 19.3Q9 19.3 9 16.8Q9 15.5 12 12Z']
  });
  draw('juice', 'juice, orange juice, glass, straw, drink, fruit, fresh, breakfast', {
    b: 'M5 8L19 8L17 22L7 22Z',
    l: ['M5.8 12L18.2 12'],
    x: [ball(6.2, 5, 3)],
    o: ['M13 11L16 1.8L19.5 1.8'],
    t: 'M5.6 12L18.4 12L17 22L7 22Z'
  });
  draw('smoothie', 'smoothie, shake, fruit drink, blend, straw, healthy, drink, cup', {
    b: 'M6 10.5L18 10.5L16 22L8 22Z',
    l: ['M7 14.5Q9.5 13 12 14.5Q14.5 16 17 14.5'],
    x: ['M4.5 8.8Q4.5 3.8 12 3.8Q19.5 3.8 19.5 8.8Z'],
    o: ['M12 3L15 1.5'],
    d: [[10, 18, .7], [13.5, 19.5, .7]]
  });
  draw('soda-can', 'soda can, soft drink, cola, can, beverage, fizzy, pop, drink', {
    b: 'M8 2L16 2L18 4.5L18 19.5L16 22L8 22L6 19.5L6 4.5Z',
    l: ['M6.5 5L17.5 5', 'M6.5 19L17.5 19', 'M6.5 13.5Q10 9.5 12 12Q14.5 15 17.5 10.5'],
    t: 'M6 13.5Q10 9.5 12 12Q14.5 15 18 10.5L18 19L6 19Z'
  });
  draw('soda-cup', 'soda cup, soft drink, fast food, straw, cola, takeaway, drink, cinema', {
    b: 'M6 9.5L18 9.5L16.3 22L7.7 22Z',
    l: ['M6.8 13.5L17.2 13.5', 'M7.5 18L16.5 18'],
    x: ['M4.5 6L19.5 6L19.5 7.8L4.5 7.8Z'],
    o: ['M12 5.5L14 1.8L17.5 1.8'],
    t: 'M6.5 13.5L17.5 13.5L17 18L7 18Z'
  });
  draw('lemonade', 'lemonade, lemon, drink, glass, ice, summer, fresh, straw', {
    b: 'M4 7L18 7L16.5 22L5.5 22Z',
    h: ['M8 11.5L11.8 11L12.3 14.8L8.5 15.3Z', 'M10.5 16.5L14 17L13.5 20.3L10 19.8Z'],
    x: [ball(18, 6.5, 3.8)],
    o: ['M9 9L6 1.8']
  });
  draw('milkshake', 'milkshake, shake, whipped cream, cherry, diner, dessert, drink, straw', {
    b: 'M6 11.5L18 11.5L15 19L14 19.5L14 20.5L17 22L7 22L10 20.5L10 19.5L9 19Z',
    l: ['M7.3 14.5L16.7 14.5'],
    x: ['M5.5 9.5Q4.5 6.5 8 6.8Q9 4 12 4.8Q15 4 16 6.8Q19.5 6.5 18.5 9.5Z', ball(11, 2.7, 1.4)],
    o: ['M15.5 5L19 1.8']
  });
  draw('coconut-drink', 'coconut drink, coconut water, tropical, beach, straw, summer, fresh, drink', {
    b: 'M4 11.5Q4 10.5 5 10.5L19 10.5Q20 10.5 20 11.5Q20.5 17 17 20Q14.5 21.8 12 21.8Q9.5 21.8 7 20Q3.5 17 4 11.5Z',
    l: ['M5 12.8Q12 14.8 19 12.8'],
    d: [[9.8, 16.8, 1], [14.2, 16.8, 1], [12, 19.3, 1]],
    x: ['M2.5 7Q3.3 2.3 7.3 2.3Q10.5 3 11 7Z'],
    o: ['M7 7L8.5 10', 'M13.5 9.5L17 2.5L20.5 3']
  });
  draw('beer', 'beer, mug, pint, lager, ale, foam, pub, drink', {
    b: 'M4.5 10L16 10L16 20Q16 22 14 22L6.5 22Q4.5 22 4.5 20Z',
    l: ['M8.3 13L8.3 19', 'M12.2 13L12.2 19'],
    x: ['M4.5 8Q1.5 6.5 3.8 4Q5 1.8 8 3Q10.5 1 13 3Q16.5 2.3 16.8 5Q18 7 16 8Z'],
    o: ['M17 12Q21.5 11.5 21.3 15Q21.3 18.5 17 18']
  });
  draw('beer-bottle', 'beer bottle, beer, brew, lager, alcohol, pub, drink, glass bottle', {
    b: 'M10 4.5L14 4.5L14 8Q16.5 10 16.5 13L16.5 20Q16.5 22 14.5 22L9.5 22Q7.5 22 7.5 20L7.5 13Q7.5 10 10 8Z',
    h: ['M9.8 13.5L14.2 13.5L14.2 18.5L9.8 18.5Z'],
    x: ['M9.5 1.8L14.5 1.8L14.5 2.8L9.5 2.8Z']
  });
  draw('wine-glass', 'wine, glass, red wine, alcohol, drink, bar, dinner, toast', {
    b: 'M6.5 2.5L17.5 2.5Q19.5 14 12 14Q4.5 14 6.5 2.5Z',
    l: ['M6 7.5Q9 6.3 12 7.5Q15 8.7 18 7.5'],
    o: ['M12 14.5L12 21', 'M7 21.5L17 21.5'],
    t: 'M6 7.5Q9 6.3 12 7.5Q15 8.7 18 7.5Q18 14 12 14Q6 14 6 7.5Z'
  });
  draw('wine-bottle', 'wine bottle, wine, cork, alcohol, drink, vineyard, bottle, champagne', {
    b: 'M10 4L14 4L14 8.5Q16.5 10 16.5 13L16.5 20Q16.5 22 14.5 22L9.5 22Q7.5 22 7.5 20L7.5 13Q7.5 10 10 8.5Z',
    h: ['M7.5 13.5L16.5 13.5L16.5 18.5L7.5 18.5Z'],
    x: ['M10 1.8L14 1.8L14 2.6L10 2.6Z']
  });
  draw('cocktail', 'cocktail, mocktail, tropical, drink, bar, party, straw, fruit', {
    b: 'M6.5 9L17.5 9Q17.5 13 14.5 15Q13.5 16.5 15 18Q15.5 19 14 19L10 19Q8.5 19 9 18Q10.5 16.5 9.5 15Q6.5 13 6.5 9Z',
    x: ['M2 6.5Q2.5 2 7.5 2Q12.5 2 13 6.5Q11 5.5 9.4 6.5Q7.5 5.5 5.6 6.5Q4 5.5 2 6.5Z'],
    o: ['M7.5 6L9.5 11', 'M13.5 11L17.5 3L21 3', 'M12 19.5L12 21.5', 'M8 22L16 22']
  });
  draw('martini', 'martini, cocktail, olive, glass, bar, alcohol, drink, party', {
    b: 'M2.5 4.5L21.5 4.5L12 14Z',
    d: [[10.8, 8.2, 1.6]],
    l: ['M11.5 8L15.5 5.5'],
    o: ['M12 14.5L12 21', 'M7 21.5L17 21.5', 'M16 4L19 1.8']
  });
  draw('champagne', 'champagne, flute, sparkling wine, bubbles, celebrate, toast, party, drink', {
    b: 'M7.5 2L16.5 2Q17.5 15 12 15Q6.5 15 7.5 2Z',
    l: ['M8 6.5L16 6.5'],
    d: [[11, 11.5, .8], [13.2, 9.3, .65]],
    o: ['M12 15.5L12 21', 'M8 21.5L16 21.5'],
    t: 'M7.6 6.5L16.4 6.5Q16.5 15 12 15Q7.5 15 7.6 6.5Z'
  });
  draw('whisky', 'whisky, whiskey, glass, ice, bourbon, scotch, alcohol, drink', {
    b: 'M3 5L21 5L19.5 20.5Q19.3 22 17.5 22L6.5 22Q4.7 22 4.5 20.5Z',
    l: ['M4 11.5L20 11.5'],
    h: ['M7.5 13.5L12 13L12.5 17.5L8 18Z', 'M13 14.5L16.8 15.5L15.8 19L12.5 18.5Z'],
    t: 'M3.8 11.5L20.2 11.5L19.5 20.5Q19.3 22 17.5 22L6.5 22Q4.7 22 4.5 20.5Z'
  });
  draw('baby-bottle', 'baby bottle, feeding, milk, infant, formula, newborn, nipple, nursing', {
    b: 'M7 11L17 11L17 20Q17 22 15 22L9 22Q7 22 7 20Z',
    l: ['M7.5 14L11 14', 'M7.5 17L11 17'],
    x: ['M6 7L18 7L18 9.3L6 9.3Z', 'M9 5.5Q9 3.5 10.5 3.5Q10 1.5 12 1.5Q14 1.5 13.5 3.5Q15 3.5 15 5.5Z']
  });
}
