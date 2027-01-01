/* Trees and plants. Helpers are in own-fruits.js. */
{
  /* A leaf from its base to its tip, `w` to each side. */
  const blade = (x, y, X, Y, w) => {
    const dx = X - x, dy = Y - y, len = Math.hypot(dx, dy), px = -dy / len * w * 1.33, py = dx / len * w * 1.33;
    const at = (t, s) => `${n(x + dx * t + px * s)} ${n(y + dy * t + py * s)}`;
    return `M${x} ${y}C${at(.15, 1)} ${at(.65, 1)} ${X} ${Y}C${at(.65, -1)} ${at(.15, -1)} ${x} ${y}Z`;
  };
  /* Flowerpot: rim and body. */
  const pot = (top = 14.5, tone = 1) => [
    body(box(5.5, top, 18.5, top + 2.75, .75), { tone, grow: .8 }),
    body(`M7 ${top + 2.75}H17L15.75 21.75H8.25Z`, { tone, grow: .8 })];

  {
    const d = 'M5 19C2.5 11 8 3 20.5 3.5C21.5 16 13 21.5 5 19Z';
    nat('leaf', 'leaf, nature, plant, green, eco, foliage, organic, environment',
      body(d, { holes: 'M7.25 17.5C9.5 12.5 12.5 9.5 16.5 7.5L17 8.25C13.25 10.5 10.5 13.75 8.5 18Z' }),
      ln('M5 19C8 12.5 11.5 9 17 7'), stem('M5 19L2.75 21.5', 2));
  }
  nat('leaves', 'leaves, foliage, plant, two leaves, nature, green, eco, herb',
    body(blade(11.5, 13.5, 2.5, 5, 4.25), { grow: .8 }), body(blade(12.5, 11.5, 21.5, 3, 4.25), { tone: 2, grow: .8 }),
    stem('M12 22Q11.5 17 11.5 13.5M11.75 16Q11.75 13.5 12.5 11.5', 2));
  {
    const d = 'M12 3L14.25 7L16.75 6L16.25 11L19 9.25L19.75 11L21.25 10.75L20 14.5L20.75 15.5L15.5 18L16 19.5L12 18.75L8 19.5L8.5 18L3.25 15.5L4 14.5L2.75 10.75L4.25 11L5 9.25L7.75 11L7.25 6L9.75 7Z';
    nat('leaf-maple', 'maple leaf, maple, autumn, fall, canada, leaf, nature, season',
      body(d, { grow: .6 }), ln('M12 18.5V9M12 14L7.5 11.5M12 14L16.5 11.5'), stem('M12 18.75V22.25', 2));
  }
  {
    const d = 'M12 2C14.5 2 15.25 3.5 14.75 5.25C17 4.5 19 6 17.75 8.5C20.5 8.75 21 11.75 18.25 13C20 15.5 17.5 18.25 14.5 16.75C14.25 18.25 13.25 18.75 12 18.75C10.75 18.75 9.75 18.25 9.5 16.75C6.5 18.25 4 15.5 5.75 13C3 11.75 3.5 8.75 6.25 8.5C5 6 7 4.5 9.25 5.25C8.75 3.5 9.5 2 12 2Z';
    nat('leaf-oak', 'oak leaf, oak, leaf, autumn, fall, forest, nature, strength',
      body(d, { holes: 'M11.5 6H12.5V16H11.5Z' }), ln('M12 18.5V5.5M12 9.5L15 8M12 9.5L9 8M12 13.5L16 12M12 13.5L8 12'), stem('M12 18.75V22.25', 2));
  }
  {
    const d = 'M12 5C15 2 21.5 4 21.5 10C21.5 13 20.5 15 19 16.5L14 13.5L17.5 18.25C16 19.75 14 21 12 22C10 21 8 19.75 6.5 18.25L10 13.5L5 16.5C3.5 15 2.5 13 2.5 10C2.5 4 9 2 12 5Z';
    const eyes = E(7.5, 9.5, 1.25, 2.25, 55) + E(16.5, 9.5, 1.25, 2.25, -55);
    nat('leaf-monstera', 'monstera, swiss cheese plant, tropical, leaf, houseplant, jungle, plant, decor',
      body(d, { holes: eyes, grow: .8 }), ln(eyes), ln('M12 6V20'), stem('M12 6V2', 2));
  }
  nat('leaf-fern', 'fern, frond, leaf, forest, plant, botanical, nature, jungle',
    stem('M6 22Q8.5 9 19.5 2.5', 2, 1),
    stem('M7.5 17Q6.5 13 2.5 12.5M9.5 12.75Q8.5 9 5 8M12 9Q11.5 5.5 8.5 4.5M15.25 5.75Q14.75 3.5 13 2.5', 2),
    stem('M7.5 17Q10.5 14.5 14.5 16M9.5 12.75Q12.5 10.5 16.5 12M12 9Q15 7.5 18.5 9M15.25 5.75Q17.5 5 20 6.5', 2));
  nat('leaf-ginkgo', 'ginkgo, gingko, leaf, fan, japan, memory, tree, autumn',
    body('M12 16C8.5 15 4 13.5 2.25 10.5C4.25 5 8.5 3 10.75 4L12 8.5L13.25 4C15.5 3 19.75 5 21.75 10.5C20 13.5 15.5 15 12 16Z', { holes: 'M11.25 14.5L6 8.5L7 8L11.75 14ZM12.75 14.5L18 8.5L17 8L12.25 14Z' }),
    ln('M12 16L7 8.5M12 16L17 8.5'), stem('M12 15.5Q12 19.5 14.5 22', 2));

  nat('tree', 'tree, nature, forest, park, plant, environment, wood, garden',
    body(bumps([[7.75, 5], [12, 2.75], [16.25, 5], [19, 8.75], [16.25, 12.75], [12, 13.5], [7.75, 12.75], [5, 8.75]], .62), { grow: .8 }),
    stem('M12 21.5V9M12 12L15 9.25M12 10.5L9.5 8.25', 2), { style: 'solid', solid: box(10.75, 14, 13.25, 21.75, .75) });
  nat('tree-pine', 'pine, fir, conifer, christmas tree, forest, evergreen, tree, spruce',
    body('M12 3L16.5 8.5H14.5L18.5 13.5H16.25L20 18.5H4L7.75 13.5H5.5L9.5 8.5H7.5Z', { grow: 1 }), stem('M12 19V22.25', 3));
  nat('tree-palm', 'palm tree, palm, beach, tropical, island, coconut tree, holiday, summer',
    stem('M13 7.5Q8.5 3.5 3 9.5M13 7.5Q8 8 6 14M13 7.5Q17.5 3.5 21.5 9M13 7.5Q17.5 8 18.5 14M13 7.5Q12.5 3.5 16.5 2', 2.25, 1),
    body('M11.75 10H14.5C15 15 14 18.5 12.5 21.5H9C11 18 12.25 14 11.75 10Z', { tone: 2, grow: .6 }),
    ln((s, b) => b ? '' : 'M12.25 13.5H14.25M11.75 16.5L14 17M10.5 19L13 19.75', 1), { tone: 2, fill: C(11, 10, 1.5) + C(15, 10.25, 1.5) },
    stem('M4 21.75H20', 2, 1));
  nat('tree-bare', 'bare tree, dead tree, winter, leafless, branches, autumn, spooky, tree',
    stem('M12 9L8 5M8 5V2M8 5H4.5M12 9L16 4.5M16 4.5V2M16 4.5L19.5 4M10.5 14L6.5 11.5M6.5 11.5H3M13.5 12L17.5 10M17.5 10L21 10.75', 2, 1),
    body('M8.5 21.5C10 18 10 14 10 9L14 9C14 14 14 18 15.5 21.5Z', { tone: 2, grow: .5 }), stem('M7 21.75H17', 2));
  nat('tree-willow', 'willow, weeping willow, tree, drooping, river, garden, nature, calm',
    body('M2.5 13C2 6.5 6.5 2.25 12 2.25C17.5 2.25 22 6.5 21.5 13C20 11.5 18.5 10 18 9C18 12 17.25 14.5 16 16C16 13.5 15.25 11.5 14.5 10.5C13.5 11.25 10.5 11.25 9.5 10.5C8.75 11.5 8 13.5 8 16C6.75 14.5 6 12 6 9C5.5 10 4 11.5 2.5 13Z', { grow: .8 }),
    stem('M12 11V22M8.5 22H15.5', 2.25));
  nat('bonsai', 'bonsai, japanese tree, miniature, zen, potted tree, garden, patience, plant',
    body(bumps([[3.5, 7.5], [6.5, 4.5], [10.5, 5], [11.5, 8.5], [7.5, 9.5]], .65), { grow: .8 }),
    body(bumps([[13, 5], [16.5, 2.75], [20.5, 5.25], [19.5, 8.5], [14.5, 8.5]], .65), { grow: .8 }),
    stem('M12 17C15.5 14 9 13.5 8 9.5M12.5 13Q16.5 12 17 8.5', 2),
    body('M4 17H20L18.25 20.75H5.75Z', { grow: .8 }), stem('M7 21V22.25M17 21V22.25', 2, 1));
  {
    const shape = 'M4.5 20C1.5 19.5 1 14.5 4.75 13.25C3.25 9.5 7 6.5 9.5 8.25C10 3.5 16 3.5 16.5 8.75C19.5 7.5 22 11 19.75 13.5C23 14.5 22.5 19.5 19.5 20Z';
    const marks = [bend([7, 15], [9, 12], [11, 15]), bend([12.5, 11.5], [14.5, 8.5], [16.5, 11.5]), bend([13, 17], [15, 14], [17, 17])];
    nat('bush', 'bush, shrub, plant, garden, hedge, landscaping, nature, foliage',
      carved(shape, marks), stem('M2 20.75H22', 2, 1));
  }
  {
    const top = 'M2.5 20.5V10C2.5 8 4.5 7.5 5.5 8.5C6 6.5 9 6.5 9.5 8.5C10 6 14 6 14.5 8.5C15 6.5 18 6.5 18.5 8.5C19.5 7.5 21.5 8 21.5 10V20.5Z';
    const marks = [[6.5, 12.5], [12, 11.5], [17.5, 12.5], [9.25, 16], [14.75, 16]];
    nat('hedge', 'hedge, hedgerow, fence, garden, shrub, boundary, trimmed, landscaping',
      body(top, { holes: holes(marks, 1), grow: .8 }), dots(marks, .9), stem('M1.75 21.5H22.25', 2));
  }
  nat('trunk', 'log, trunk, wood, timber, tree rings, lumber, stump, cut',
    body('M7 5.5H17.5C20 5.5 22 8.5 22 12C22 15.5 20 18.5 17.5 18.5H7C4.5 18.5 2.5 15.5 2.5 12C2.5 8.5 4.5 5.5 7 5.5Z', { holes: E(7, 12, 3.25, 5) + E(7, 12, 1.25, 2) }),
    ln(E(7, 12, 4.5, 6.5)), ln(E(7, 12, 1.5, 2.5)), ln('M14 9.5H18M12.5 14.5H16.5'));
  nat('branch', 'branch, twig, stick, leaves, tree, nature, olive branch, sprig',
    stem('M3 21Q10 16 13.5 10Q15.5 6.5 20 3.5', 2, 1),
    body(blade(10, 14.5, 3.5, 9.5, 2.75), { tone: 2, grow: .6 }), body(blade(13.5, 10, 11.5, 2.5, 2.5), { tone: 2, grow: .6 }),
    body(blade(11.5, 13.25, 20.5, 13.5, 2.75), { tone: 2, grow: .6 }));
  nat('plant-root', 'root, roots, plant, soil, underground, origin, growth, foundation',
    body(blade(12, 7, 5.5, 2.5, 2.25), { grow: .6 }), body(blade(12, 7, 18.5, 2.5, 2.25), { grow: .6 }),
    stem('M12 5V20.5M12 13Q8 13.5 7 17Q6.5 19 4 20M12 13Q16 13.5 17 17Q17.5 19 20 20M12 16.5Q10 18 9.5 21.5M12 16.5Q14 18 14.5 21.5', 1.75),
    stem('M2.5 10.5H8M16 10.5H21.5', 2, 1));
  nat('sprout', 'sprout, seedling, shoot, growth, new, plant, eco, startup',
    body('M12 13C11.5 8.5 8 6.5 2.75 7C3 11.5 6.75 14 12 13Z'), body('M12 11C12 5.5 15.5 3 21.25 3.5C21 9 17.25 11.75 12 11Z', { tone: 2 }),
    stem('M12 21.5V11M6 21.5H18', 2));
  nat('seed', 'seed, seeds, grain, kernel, sow, planting, germinate, agriculture',
    body(rot(E(9.5, 14.5, 4.75, 7.25), 40, 9.5, 14.5), { holes: 'M7.25 18.5C8 15 10 12.5 13 10.75C11.25 13.5 9.75 16 7.25 18.5Z', grow: .8 }),
    ln('M7 18C8.5 14.5 10 12.5 12.5 11'), stem('M13.5 10Q13 5 16.5 3.5', 1.75),
    body(blade(16.5, 3.5, 22, 7.5, 2), { tone: 2, grow: .6 }));
  nat('seedling-pot', 'seedling, pot, sprout, grow, gardening, planting, nursery, plant',
    pot(), body(blade(12, 10, 4, 5.5, 2.75), { tone: 2, grow: .6 }), body(blade(12, 8.5, 19.5, 3, 2.75), { tone: 2, grow: .6 }), stem('M12 14V8.5', 2));
  nat('potted-plant', 'potted plant, houseplant, plant, pot, indoor, decor, home, greenery',
    pot(), body(blade(12, 14, 12, 3.25, 3), { tone: 2, grow: .6 }), body(blade(10.5, 14, 3.5, 7, 2.5), { tone: 2, grow: .6 }), body(blade(13.5, 14, 20.5, 7, 2.5), { tone: 2, grow: .6 }));
  {
    const arms = 'M9.5 22V5.5C9.5 2.25 14.5 2.25 14.5 5.5V12H16V9C16 6.75 20 6.75 20 9V13C20 15 18.5 16 17 16H14.5V22ZM9.5 18H7C5.5 18 4 17 4 15V11C4 8.75 8 8.75 8 11V14H9.5Z';
    nat('cactus', 'cactus, desert, saguaro, plant, succulent, western, mexico, prickly',
      body('M9.5 21.5V5.5C9.5 2.25 14.5 2.25 14.5 5.5V11H16V8.75C16 6.5 20.25 6.5 20.25 8.75V12.5C20.25 14.5 18.5 15.5 17 15.5H14.5V21.5Z', { holes: 'M11.5 6H12.5V19H11.5Z', grow: .8 }),
      body('M9.5 18H7C5.25 18 3.75 16.5 3.75 14.5V11C3.75 8.75 8 8.75 8 11V13.75H9.5Z', { grow: .8 }),
      ln('M12 6V18.5'), stem('M5 21.75H19', 1.75));
  }
  nat('cactus-pot', 'cactus pot, potted cactus, houseplant, succulent, desk plant, barrel cactus, prickly, decor',
    body('M7 14.5C5.5 8 8 4.5 12 4.5C16 4.5 18.5 8 17 14.5Z', { holes: 'M11.5 7H12.5V13H11.5ZM8.75 8.5L9.75 8L10.5 13H9.5ZM15.25 8.5L14.25 8L13.5 13H14.5Z', grow: .8 }),
    ln('M12 5V14M9.25 6Q8.25 10 10 14.25M14.75 6Q15.75 10 14 14.25'), { tone: 2, fill: C(12, 3.25, 1.75) }, pot());
  nat('succulent', 'succulent, echeveria, rosette, plant, houseplant, aloe, desert, decor',
    body(blade(12, 15.5, 12, 2.5, 3.25), { tone: 2, grow: .6 }), body(blade(10.5, 15.5, 4, 5.5, 2.5), { grow: .6 }), body(blade(13.5, 15.5, 20, 5.5, 2.5), { grow: .6 }),
    body(blade(10, 15.75, 3, 11.5, 2), { tone: 2, grow: .6 }), body(blade(14, 15.75, 21, 11.5, 2), { tone: 2, grow: .6 }),
    body('M4.5 16.5H19.5L17.5 21.75H6.5Z'));
  nat('bamboo', 'bamboo, stalk, zen, panda, asia, plant, cane, sustainable',
    body([[2.5, 8.25], [8.25, 14], [14, 19.75]].map(() => '').join('') + box(5.5, 2, 9.5, 8, 1) + box(5.5, 9, 9.5, 15, 1) + box(5.5, 16, 9.5, 22, 1), { grow: .4 }),
    body(box(13.5, 6.5, 17, 14, 1) + box(13.5, 15, 17, 22, 1), { tone: 2, grow: .4 }),
    body(blade(15.25, 6, 20.75, 3.25, 1.75), { tone: 2, grow: .4 }), body(blade(9.5, 8.5, 14.5, 3, 1.5), { grow: .4 }));
  nat('grass', 'grass, lawn, turf, meadow, field, green, garden, nature',
    body('M3.5 20.5C3.75 17 3.5 13 2.75 11C5 12.5 6.5 15 7 17.5C7.25 12 6.75 8 5.5 4.5C9.5 7.5 11 12 11.25 16C12 10 13.5 6 16.25 3.5C15.5 8 15 12 15.25 17C16.25 13.5 18.5 11 21.25 9.75C20.25 13 20 17 20.5 20.5Z', { grow: .6 }),
    stem('M2.25 21.25H21.75', 1.5));
  nat('reed', 'reed, cattail, bulrush, pond, wetland, marsh, lake, plant',
    body(box(6, 5, 10, 13.5, 2), { tone: 2, grow: .8 }), body(box(14.5, 7.5, 18.5, 15, 2), { tone: 2, grow: .8 }),
    stem('M8 22V13.5M8 5V2M16.5 22V15M16.5 7.5V4', 1.75, 1), body(blade(12, 22, 3, 12.5, 1.5), { grow: .4 }), body(blade(12, 22, 20.5, 14.5, 1.5), { grow: .4 }));
  {
    const leaflet = deg => rot('M12 11C9 9.5 6.5 7.5 6.5 5.25C6.5 2.25 10.75 1.5 12 4.25C13.25 1.5 17.5 2.25 17.5 5.25C17.5 7.5 15 9.5 12 11Z', deg, 12, 11);
    nat('clover', 'clover, three leaf, shamrock, ireland, saint patrick, plant, luck, green',
      body(leaflet(0), { tone: 2, grow: .6 }), body(leaflet(120), { grow: .6 }), body(leaflet(-120), { grow: .6 }), stem('M12 11Q11.5 18 15 22', 2));
    const four = deg => rot('M12 11.25C9.5 10.25 7.5 8.25 7.5 5.75C7.5 2.5 11 2 12 4.5C13 2 16.5 2.5 16.5 5.75C16.5 8.25 14.5 10.25 12 11.25Z', deg, 12, 11.25);
    nat('clover-four', 'four leaf clover, lucky, luck, shamrock, fortune, clover, charm, green',
      body(four(-45), { grow: .5 }), body(four(45), { tone: 2, grow: .5 }), body(four(135), { grow: .5 }), body(four(-135), { tone: 2, grow: .5 }),
      stem('M12 12Q12.5 18 11 21.75', 1.75));
  }
  {
    const grains = [[9.25, 1], [13, 1], [16.5, 1]].map(([y]) => blade(12, y + 1.5, 6.75, y - 3, 2) + blade(12, y + 1.5, 17.25, y - 3, 2)).join('');
    nat('wheat', 'wheat, grain, cereal, bread, gluten, harvest, farm, agriculture',
      body(blade(12, 8, 12, 2.5, 1.75), { tone: 2, grow: .6 }), body(grains, { grow: .6 }), stem('M12 21.75V8', 1.75));
  }
  {
    const grain = (x, y, deg) => E(x, y, 1.5, 2.5, deg);
    nat('rice', 'rice, paddy, grain, ear, crop, farm, asia, harvest',
      stem('M6 22C6.5 12 9 4 14 3.5C18 3 20 6 20.5 10M9 9Q10 13 9.5 16M13.5 3.75Q15 7.5 14.5 10.5', 1.5, 1),
      body(grain(9.5, 18.25, 10) + grain(5.75, 10.5, 30) + grain(14.5, 13, 5) + grain(20.5, 12.5, -10) + grain(10.5, 13.5, -35) + grain(17.5, 9.5, 30), { tone: 2, grow: .6 }));
  }
  nat('cotton', 'cotton, boll, fabric, fiber, textile, plant, soft, natural',
    body(bumps([[8, 5], [12, 3], [16, 5], [19.5, 9.5], [17, 13.5], [12, 14.5], [7, 13.5], [4.5, 9.5]], .6), { grow: .8 }),
    ln('M12 7V13.5M8 7.5Q10.5 9.5 12 13.5M16 7.5Q13.5 9.5 12 13.5'),
    body('M6.5 13L12 19.5L17.5 13L15 16.25L12 14.75L9 16.25Z', { tone: 2, grow: 1 }), stem('M12 18V21.75', 2));
  nat('vine', 'vine, creeper, ivy, climbing plant, tendril, garden, leaves, nature',
    stem('M8 2C15 6 6 10 12 14C17 17.5 12 19 14 21.5', 1.75, 1),
    body(blade(10, 5, 3, 7.5, 2.5), { tone: 2, grow: .6 }), body(blade(10.5, 10.5, 19.5, 8, 3), { tone: 2, grow: .6 }),
    body(blade(12, 14, 4, 17, 3), { tone: 2, grow: .6 }), body(blade(13.75, 19, 20.5, 17, 2.25), { tone: 2, grow: .6 }));
  nat('moss-rock', 'moss, rock, stone, boulder, mossy, forest, nature, lichen',
    body('M2.5 20.5C2 16 4.5 11 8.5 9C12 7 17 8 19.5 11.5C21.5 14 22 17.5 21.5 20.5Z', { holes: 'M4.5 13.5C5.5 15.25 8 15 9 13C9.5 15 11.5 15 12.5 13.25C13.25 15.5 15.5 15.5 16 12.75C17 14 18.5 14 19.5 12.5C19 15 17 15 16.25 14.25C15.5 16.75 13 16.5 12.25 14.75C11 16.25 9.75 16 8.75 14.5C7.5 16.25 5 16.25 4.5 13.5Z' }),
    body('M4.5 12.75C5.5 10.5 7.5 8.75 10 8C13.5 7 17.5 8.5 19.5 11.5C18.5 13 17 13 16 11.75C15.5 14.5 13.25 14.5 12.5 12.25C11.5 14 9.5 14 9 12C8 14 5.5 14.25 4.5 12.75Z', { tone: 2, grow: .8 }),
    ln('M7 17L9.5 16.5M15 17.5L18 16.5'));
  nat('acorn', 'acorn, oak nut, nut, squirrel, autumn, seed, forest, fall',
    body('M6 11.5H18C18 17 15 20.5 12 22C9 20.5 6 17 6 11.5Z', { holes: 'M8.25 12.5C8.5 15.5 9.5 17.5 11 19C10.25 16.75 10 14.75 10 12.5Z' }),
    body('M4 11C4 6.5 7.5 4.5 12 4.5C16.5 4.5 20 6.5 20 11Z', { tone: 2, grow: .8 }), stem('M12 5Q12 2.5 14.5 2', 2));
  {
    const scales = 'M12 6.25L14.25 8L12 10L9.75 8ZM9 10.25L11 12L9 14L6.75 12.5ZM15 10.25L17.25 12.5L15 14L13 12ZM12 13.25L14 15L12 17L10 15Z';
    nat('pinecone', 'pinecone, pine cone, conifer, forest, autumn, winter, seed, christmas',
      body(bumps([[10, 4.5], [14, 4.5], [17.5, 8], [18.75, 12.5], [17, 17], [12, 21.75], [7, 17], [5.25, 12.5], [6.5, 8]], .65), { holes: scales, grow: .8 }),
      ln('M7 8.5Q9 12 12 9.5Q15 12 17 8.5M6 13Q8.5 17 12 13.5Q15.5 17 18 13M9 17.5Q10.5 20 12 18Q13.5 20 15 17.5'), stem('M12 4.5V2', 2.5));
  }
  {
    const cap = 'M2.5 12C2.5 6 6.75 2.75 12 2.75C17.25 2.75 21.5 6 21.5 12C21.5 13.25 20.5 13.5 19 13.5H5C3.5 13.5 2.5 13.25 2.5 12Z';
    const spots = [[8, 8.5, 1.5], [13.5, 6.5, 1.25], [17, 10, 1.25]];
    nat('mushroom', 'mushroom, toadstool, fungus, forest, food, champignon, autumn, amanita',
      body(cap, { holes: spots.map(([x, y, r]) => C(x, y, r)).join('') }), { style: 'line', fill: spots.map(([x, y, r]) => C(x, y, r - .2)).join(''), tone: 2 },
      body('M9 13.5H15C15 16 15.5 18 16 19.5C16.5 21 15 21.75 12 21.75C9 21.75 7.5 21 8 19.5C8.5 18 9 16 9 13.5Z', { tone: 2, grow: .8 }));
  }
  nat('mushrooms', 'mushrooms, fungi, toadstools, forest, cluster, foraging, food, fungus',
    body('M1.75 11C1.75 6 5 3.5 8.5 3.5C12 3.5 15.25 6 15.25 11Z'), body(box(6.75, 11, 10.25, 21.5, 1.5), { grow: .8 }),
    body('M12 17C12 13.5 14 11.5 16.75 11.5C19.5 11.5 21.5 13.5 21.5 17Z', { tone: 2, grow: .8 }), body(box(16, 17, 18.5, 21.5, 1), { tone: 2, grow: .8 }),
    stem('M3 21.5H21', 1.5, 1));
  {
    const rays = ring(7, 10, 9, 7.25, -90);
    nat('dandelion', 'dandelion, seed head, blow, wish, wind, weed, flower, spring',
      stem(rays.map(([x, y]) => L([n(10 + (x - 10) * .6), n(9 + (y - 9) * .6)], [x, y])).join(''), 1, 1), body(C(10, 9, 4.25), { tone: 2, grow: .5 }), { tone: 2, fill: rays.map(([x, y]) => C(x, y, 1.15)).join('') },
      stem('M10 11Q10.5 17 12.75 21.5', 2), { fill: C(19.5, 5, 1.15) + C(20.5, 11.5, 1.15), tone: 2 });
  }
}
