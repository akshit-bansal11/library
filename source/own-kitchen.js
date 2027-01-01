/* Kitchen. Kit: own-animals.js. */
{
  const { draw, mir, rot, E } = ZOOKIT;
  const turn = d => rot(d, 45);
  const forkHead = 'M8 2L9.3 2L9.3 7.5L11.3 7.5L11.3 2L12.7 2L12.7 7.5L14.7 7.5L14.7 2L16 2L16 8.5Q16 11 13.5 11.5L13.8 21Q13.8 22.3 12 22.3Q10.2 22.3 10.2 21L10.5 11.5Q8 11 8 8.5Z';
  const knife = 'M10 2Q15.5 5 15 13L13.2 13.5L13.5 21Q13.5 22.3 12 22.3Q10.2 22.3 10.2 21L10 2Z';
  const spoon = 'M12 2C15 2 16.5 4.5 16.5 7Q16.5 10.5 13.2 11.5L13.8 21Q13.8 22.3 12 22.3Q10.2 22.3 10.2 21L10.8 11.5Q7.5 10.5 7.5 7C7.5 4.5 9 2 12 2Z';
  const grip = y => `M10 ${y}L14 ${y}L14 22L10 22Z`;

  draw('fork', 'fork, cutlery, utensil, eat, dining, tableware, silverware, food', { b: forkHead, t: 'M8 7.5L16 7.5L16 8.5Q16 11 13.5 11.5L10.5 11.5Q8 11 8 8.5Z' });
  draw('knife', 'knife, cutlery, blade, cut, utensil, dining, chef, silverware', { b: knife, l: ['M10.3 13.3L13.3 13.3'], t: 'M10.1 13.5L13.2 13.5L13.5 21Q13.5 22.3 12 22.3Q10.2 22.3 10.2 21Z' });
  draw('spoon', 'spoon, cutlery, utensil, soup, eat, dining, tableware, silverware', { b: spoon, t: E(12, 6.8, 3, 3.5) });
  draw('fork-knife', 'fork and knife, cutlery, restaurant, dining, food, meal, eat, menu', {
    b: 'M3 2L4.5 2L4.5 7L5.8 7L5.8 2L7.2 2L7.2 7L8.5 7L8.5 2L10 2L10 8Q10 10.5 7.8 11.3L8.2 22L4.8 22L5.2 11.3Q3 10.5 3 8Z' + 'M15 2Q21.5 5 20.5 14L18.3 14.5L18.5 22L15 22Z'
  });
  draw('chopsticks', 'chopsticks, asian, sushi, utensil, eat, japanese, chinese, noodles', {
    b: 'M2 4.2L3.3 2L21.8 19.5L20.5 21.3ZM2 12L2.8 9.6L21 21.8L20 23Z',
    t: 'M13 12.5L21.8 19.5L20.5 21.3Z'
  });
  draw('plate', 'plate, dish, dinner, tableware, serving, crockery, empty, meal', { b: E(12, 12, 10), h: [E(12, 12, 6)] });
  draw('bowl', 'bowl, dish, crockery, soup, serving, tableware, empty, cereal', {
    b: 'M2 9L22 9C22 15 19 18.5 16 19.5L16 21.5L8 21.5L8 19.5C5 18.5 2 15 2 9Z',
    l: ['M3 12.5L21 12.5']
  });
  draw('mug', 'mug, cup, coffee, tea, drink, handle, ceramic, office', {
    b: 'M3 4L17 4L17 19Q17 21.5 14.5 21.5L5.5 21.5Q3 21.5 3 19Z',
    l: ['M3.5 8L16.5 8'],
    o: ['M18 8Q22.3 7.8 22 12.5Q22 17 18 17']
  });
  draw('pot', 'pot, cooking pot, saucepan, stew, boil, cookware, casserole, soup', {
    b: 'M4 10.5L20 10.5L20 19Q20 21.5 17.5 21.5L6.5 21.5Q4 21.5 4 19Z',
    x: ['M3.5 8.5Q5 5 12 5Q19 5 20.5 8.5Z', 'M10 3.5L10 2L14 2L14 3.5Z'],
    o: ['M2 12.5L3.5 12.5', 'M20.5 12.5L22 12.5']
  });
  draw('pan', 'pan, frying pan, skillet, cook, fry, cookware, griddle, stove', {
    b: E(9, 14.5, 7.5),
    h: [E(9, 14.5, 4.5)],
    x: [rot('M15 13.3L23 13.3Q24 14.5 23 15.7L15 15.7Z', -45, 9, 14.5)]
  });
  draw('kettle', 'kettle, tea kettle, boil, water, electric, hot, appliance, kitchen', {
    b: 'M7 7L16 7L18.5 19L4.5 19Z',
    x: ['M3.5 20.5L19.5 20.5L19.5 22L3.5 22Z', 'M9.5 5.3Q9.5 3.8 11.5 3.8Q13.5 3.8 13.5 5.3Z'],
    o: ['M6 10L2 7.5', 'M16.5 7.5Q22.5 7 22 12Q21.8 16 18 16'],
    l: ['M9 11L8.3 16']
  });
  draw('whisk', 'whisk, beater, baking, mix, egg, cooking, utensil, kitchen', {
    o: [turn('M12 14C5 12 5 2 12 2C19 2 19 12 12 14'), turn('M12 14C9 10 9 4 12 2.5C15 4 15 10 12 14')],
    x: [turn(grip(15))]
  });
  draw('spatula', 'spatula, turner, flipper, cook, fry, utensil, grill, kitchen', {
    b: turn('M7.5 2L16.5 2L15.5 11L8.5 11Z'),
    l: [turn('M10.3 4L10.5 8.8'), turn('M13.7 4L13.5 8.8')],
    o: [turn('M12 11L12 15')],
    x: [turn(grip(15))]
  });
  draw('ladle', 'ladle, soup, serve, scoop, dipper, utensil, cooking, kitchen', {
    b: 'M2.5 14L13.5 14Q13.5 21.5 8 21.5Q2.5 21.5 2.5 14Z',
    o: ['M12.5 14L17 4Q18 2 20 2.5Q22 3.3 21 6'],
    t: 'M2.5 14L13.5 14L13 16.5L3 16.5Z',
    l: ['M3 16.5L13 16.5']
  });
  draw('rolling-pin', 'rolling pin, dough, baking, pastry, bread, roll, utensil, kitchen', {
    b: turn('M7.5 5.5L16.5 5.5L16.5 18.5L7.5 18.5Z'),
    x: [turn('M10.3 1.5Q12 .5 13.7 1.5L13.7 4L10.3 4Z'), turn('M10.3 20L13.7 20L13.7 22.5Q12 23.5 10.3 22.5Z')],
    l: [turn('M10.5 8L10.5 16')]
  });
  draw('cutting-board', 'cutting board, chopping board, wood, chop, prepare, cooking, kitchen, block', {
    b: 'M7 7L10 7L10 3.5Q10 1.8 12 1.8Q14 1.8 14 3.5L14 7L17 7Q19 7 19 9L19 20Q19 22 17 22L7 22Q5 22 5 20L5 9Q5 7 7 7Z',
    d: [[12, 4.3, .9]],
    l: ['M9 11L9 18', 'M13 13Q14 15.5 13 18']
  });
  draw('chef-hat', 'chef hat, toque, cook, chef, restaurant, cooking, kitchen, uniform', {
    b: 'M6.5 14Q2 13.5 2 9Q2.5 5 7 5.5Q8 2 12 2Q16 2 17 5.5Q21.5 5 22 9Q22 13.5 17.5 14L17.5 21.5L6.5 21.5Z',
    l: ['M7 17.5L17 17.5', 'M9.5 14.5L9.3 11', 'M14.5 14.5L14.7 11']
  });
  draw('apron', 'apron, cook, chef, bib, kitchen, baking, clothing, protect', {
    b: 'M8.5 6.5L15.5 6.5L16 10.5L19.5 12L18.5 22L5.5 22L4.5 12L8 10.5Z',
    h: ['M8.5 14L15.5 14L15.5 17.5Q12 19 8.5 17.5Z'],
    o: ['M9 6Q8.5 2 12 2Q15.5 2 15 6', 'M4.5 12L2 10.5', 'M19.5 12L22 10.5']
  });
  const cab = 'M4 2.5L20 2.5Q21.5 2.5 21.5 4L21.5 20Q21.5 21.5 20 21.5L4 21.5Q2.5 21.5 2.5 20L2.5 4Q2.5 2.5 4 2.5Z';
  draw('oven', 'oven, bake, baking, roast, appliance, cooker, kitchen, heat', {
    b: cab,
    l: ['M3 8L21 8', 'M8 11.3L16 11.3'],
    h: ['M6 13.5L18 13.5L18 18.5L6 18.5Z'],
    d: [[6, 5.3, 1], [10, 5.3, 1], [16.5, 5.3, 1]]
  });
  draw('oven-mitt', 'oven mitt, glove, pot holder, hot, baking, protect, cooking, kitchen', {
    b: 'M7 16L7 13.5Q2.5 11 3.5 8Q5 6.5 7.5 9L7.5 7Q7.5 2 12.8 2Q18.5 2 18.5 8L18 16Z',
    x: ['M6.5 18L18.5 18L18.5 22L6.5 22Z'],
    l: ['M9.5 8.5L15 14', 'M15 8.5L9.5 14']
  });
  draw('stove', 'stove, cooktop, hob, burner, gas, cooker, flame, kitchen', {
    b: 'M3 14L21 14L21 22L3 22Z',
    d: [[7, 17.5, 1.1], [12, 17.5, 1.1], [17, 17.5, 1.1]],
    o: ['M4 11.5L20 11.5'],
    x: ['M12 2Q17 6 15.5 8.5Q14.5 10 12 10Q9.5 10 8.5 8.5Q7.5 6 9.5 4.5Q10 6 11 6Q10.5 4 12 2Z']
  });
  draw('microwave', 'microwave, oven, reheat, appliance, cook, defrost, kitchen, heat', {
    b: 'M3.5 5L20.5 5Q22 5 22 6.5L22 17.5Q22 19 20.5 19L3.5 19Q2 19 2 17.5L2 6.5Q2 5 3.5 5Z',
    h: ['M4.5 7.8L14.5 7.8L14.5 16.2L4.5 16.2Z'],
    d: [[18.5, 8.5, 1], [18.5, 12, 1], [18.5, 15.5, 1]],
    o: ['M5 19.8L5 21', 'M19 19.8L19 21']
  });
  draw('toaster', 'toaster, toast, bread, breakfast, appliance, slice, kitchen, electric', {
    b: 'M6 10L18 10Q22 10 22 14L22 19.5L2 19.5L2 14Q2 10 6 10Z',
    x: ['M6.5 8.3L6.5 5.5Q5 3 8 2.5L16 2.5Q19 3 17.5 5.5L17.5 8.3Z'],
    l: ['M18.5 12.5L18.5 16.5', 'M6 16L11 16'],
    o: ['M5 20.5L5 22', 'M19 20.5L19 22']
  });
  draw('blender-kitchen', 'blender, mixer, juicer, smoothie, grinder, mixie, appliance, kitchen', {
    b: 'M5.5 5L17.5 5L15.5 15L7.5 15ZM7 17L16 17L17.5 22L5.5 22Z',
    d: [[11.5, 19.5, 1]],
    x: ['M6 2L17 2L17 3.4L6 3.4Z'],
    o: ['M17.5 7Q21 7 20.5 10Q20 13 16.5 12.5'],
    l: ['M7 9L16.5 9']
  });
  draw('fridge', 'fridge, refrigerator, freezer, cold, appliance, food, kitchen, cooling', {
    b: 'M7 2L17 2Q19 2 19 4L19 20.5L5 20.5L5 4Q5 2 7 2Z',
    l: ['M5.5 9L18.5 9', 'M8 4.8L8 6.5', 'M8 11.5L8 15'],
    o: ['M7 21.3L7 22.3', 'M17 21.3L17 22.3'],
    t: 'M5 4Q5 2 7 2L17 2Q19 2 19 4L19 9L5 9Z'
  });
  draw('dishwasher', 'dishwasher, dishes, wash, appliance, clean, plates, kitchen, machine', {
    b: cab,
    l: ['M3 7.5L21 7.5', 'M13 5L18 5', 'M5.5 18.5L18.5 18.5'],
    d: [[6, 5, .9], [9, 5, .9]],
    h: ['M6 17Q6 11 9 10.5Q10.5 10.5 10.5 17Z', 'M13.5 17Q13.5 10.5 15 10.5Q18 11 18 17Z']
  });
  draw('grater', 'grater, shredder, cheese, grate, zest, utensil, cooking, kitchen', {
    b: 'M7.5 7L16.5 7L19.5 22L4.5 22Z',
    d: [[10, 10.5, .85], [14, 10.5, .85], [12, 13.8, .85], [9, 17, .85], [15, 17, .85], [12, 19.5, .85]],
    o: ['M9 6Q8.5 2 12 2Q15.5 2 15 6']
  });
  draw('peeler', 'peeler, vegetable peeler, peel, potato, utensil, prep, cooking, kitchen', {
    o: [turn('M10 10L8 8L8 3Q8 1.5 9.5 1.5L14.5 1.5Q16 1.5 16 3L16 8L14 10'), turn('M8.5 5L15.5 5')],
    x: [turn('M10 11L14 11L14.5 21Q14.5 23 12 23Q9.5 23 9.5 21Z')]
  });
  draw('corkscrew', 'corkscrew, wine opener, cork, bottle, wine, screw, bar, kitchen', {
    b: 'M3 3Q3 2 4.5 2L19.5 2Q21 2 21 3.5L21 5.5Q21 7 19.5 7L4.5 7Q3 7 3 5.5Z',
    o: ['M12 7.5L12 10L15 11.5L9 14L15 16.5L9 19L12.5 22']
  });
  draw('bottle-opener', 'bottle opener, opener, cap, beer, bar, soda, tool, kitchen', {
    b: turn('M12 1.5Q17.5 1.5 17.5 7Q17.5 10 14 11.5L14 21Q14 23 12 23Q10 23 10 21L10 11.5Q6.5 10 6.5 7Q6.5 1.5 12 1.5Z'),
    h: [turn('M9.5 5L14.5 5L14.5 8Q12 10 9.5 8Z')]
  });
  draw('jar', 'jar, container, glass, storage, pickle, preserve, mason, kitchen', {
    b: 'M7 6.5L17 6.5Q19.5 8 19.5 11L19.5 19.5Q19.5 22 17 22L7 22Q4.5 22 4.5 19.5L4.5 11Q4.5 8 7 6.5Z',
    x: ['M6.5 2L17.5 2L17.5 4.8L6.5 4.8Z'],
    h: ['M7.5 11.5L16.5 11.5L16.5 17.5L7.5 17.5Z']
  });
  draw('grill', 'grill, barbecue, bbq, charcoal, cookout, outdoor, cook, kitchen', {
    b: 'M3 9L21 9Q20 16.5 12 16.5Q4 16.5 3 9Z',
    o: ['M8.5 16L6 22', 'M15.5 16L18 22', 'M8 6.5Q6.8 5 8 4Q9.2 3 8 1.8', 'M12 6.5Q10.8 5 12 4Q13.2 3 12 1.8', 'M16 6.5Q14.8 5 16 4Q17.2 3 16 1.8'],
    l: ['M4 11.5L20 11.5']
  });
}
