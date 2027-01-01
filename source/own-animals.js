/* Animals. The kit below also serves own-drinks, own-food and own-kitchen. */
const ZOOKIT = (() => {
  /* H and V as L: the two helpers below read points only. */
  const flat = d => {
    let x = 0, y = 0;
    return d.replace(/([MLHVQC])([^MLHVQCZ]*)/g, (all, c, nums) => {
      const v = nums.trim().split(/[ ,]+/).map(Number);
      if (c === 'H') { x = v[0]; return `L${x} ${y}`; }
      if (c === 'V') { y = v[0]; return `L${x} ${y}`; }
      [x, y] = v.slice(-2);
      return all;
    });
  };
  /* Move every point of a path of M L H V Q C Z. */
  const map = (d, f) => flat(d).replace(/([MLQC])([^MLQCZ]*)/g, (all, c, nums) => {
    const v = nums.trim().split(/[ ,]+/).map(Number);
    const out = [];
    for (let i = 0; i < v.length; i += 2) out.push(...f(v[i], v[i + 1]).map(n));
    return c + out.join(' ');
  });
  const mir = d => map(d, (x, y) => [24 - x, y]);
  const rot = (d, deg, cx = 12, cy = 12) => {
    const a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
    return map(d, (x, y) => [cx + (x - cx) * c - (y - cy) * s, cy + (x - cx) * s + (y - cy) * c]);
  };
  /* Ellipse as curves, so that it can be mirrored and turned. */
  const E = (x, y, rx, ry = rx) => {
    const k = .5523, a = n(rx * k), b = n(ry * k);
    return `M${n(x - rx)} ${y}C${n(x - rx)} ${n(y - b)} ${n(x - a)} ${n(y - ry)} ${x} ${n(y - ry)}C${n(x + a)} ${n(y - ry)} ${n(x + rx)} ${n(y - b)} ${n(x + rx)} ${y}` +
      `C${n(x + rx)} ${n(y + b)} ${n(x + a)} ${n(y + ry)} ${x} ${n(y + ry)}C${n(x - a)} ${n(y + ry)} ${n(x - rx)} ${n(y + b)} ${n(x - rx)} ${y}Z`;
  };
  /* The outline of one open stroke of width w: the filled form of a line. */
  const thick = (d, w, sharp) => {
    const pts = [];
    let at;
    for (const [, c, nums] of flat(d).matchAll(/([MLQC])([^MLQCZ]*)/g)) {
      const v = nums.trim().split(/[ ,]+/).map(Number);
      const p = [];
      for (let i = 0; i < v.length; i += 2) p.push([v[i], v[i + 1]]);
      if (c === 'M' || c === 'L') pts.push(...p);
      else for (let s = 1; s <= 10; s++) {
        const t = s / 10;
        let q = [at, ...p];
        while (q.length > 1) q = q.slice(1).map((b, i) => [q[i][0] + (b[0] - q[i][0]) * t, q[i][1] + (b[1] - q[i][1]) * t]);
        pts.push(q[0]);
      }
      at = p[p.length - 1];
    }
    const h = w / 2, last = pts.length - 1;
    const dir = i => { const dx = pts[i + 1][0] - pts[i][0], dy = pts[i + 1][1] - pts[i][1], len = Math.hypot(dx, dy) || 1; return [dx / len, dy / len]; };
    const side = s => pts.map((p, i) => {
      const a = dir(Math.max(i - 1, 0)), b = dir(Math.min(i, last - 1));
      let x = a[0] + b[0], y = a[1] + b[1];
      const len = Math.hypot(x, y) || 1;
      x /= len; y /= len;
      const k = h / Math.max(.5, x * b[0] + y * b[1]);
      return `${n(p[0] - y * k * s)} ${n(p[1] + x * k * s)}`;
    });
    const left = side(1), right = side(-1).reverse();
    const cap = to => sharp ? `L${to}` : `A${h} ${h} 0 0 0 ${to}`;
    return `M${left.join('L')}${cap(right[0])}L${right.slice(1).join('L')}${cap(left[0])}Z`;
  };
  /*
    b   closed silhouette (may hold several shapes that do not overlap)
    l   open strokes inside it: lines, and gaps in solid
    d   dots [x, y, r]: eyes, seeds
    h   closed shapes inside it: outlines, and holes in solid
    x   separate closed pieces, strong in duo
    o   open strokes outside the silhouette (legs, tails), strong in duo
    s   like o, soft in duo
    t   regions of the silhouette that solid duo paints strong
  */
  const draw = (name, keys, { b = '', l = [], d = [], h = [], x = [], o = [], s = [], t = '' }) => {
    const dots = (bold, extra = 0) => d.map(([cx, cy, r]) => C(cx, cy, n(r + extra + (bold ? .15 : 0)))).join('');
    const cuts = (sharp, bold) => dots(bold) + h.join('') + l.map(p => thick(p, bold ? 1.2 : 1, sharp)).join('');
    const parts = [];
    if (b) parts.push({ line: b, body: b, solid: (s, w) => b + cuts(s, w) });
    if (l.length || h.length) parts.push({ line: l.join('') + h.join('') });
    if (d.length) parts.push({ style: 'line', fill: (s, w) => dots(w) });
    if (b && (l.length || h.length || d.length)) parts.push({ tone: 2, tones: ['duotone'], style: 'solid', solid: cuts });
    if (t) parts.push({ tone: 2, tones: ['duotone'], style: 'solid', solid: t });
    for (const p of x) parts.push({ tone: 2, line: p, body: p, solid: p });
    for (const [list, tone] of [[o, 2], [s, 1]]) for (const p of list) parts.push({ tone, line: p, solid: (sharp, w) => thick(p, w ? 2.4 : 2, sharp) });
    icon({ name, src: 'own', keys, parts });
  };
  return { draw, mir, rot, E, thick, map };
})();

/* ---------- pets and farm ---------- */
{
  const { draw, mir, rot, E } = ZOOKIT;

  const dogEar = 'M8 5.4Q6.4 8.5 6.7 12.6';
  draw('dog-face', 'dog, puppy, pet, face, animal, floppy ears, canine, woof', {
    b: 'M8 4.5Q12 3 16 4.5C18 3.5 21 5.5 21.7 10Q22.4 15 19.5 15.5Q18 15.7 17.5 13.5C18 19 15.5 21.5 12 21.5C8.5 21.5 6 19 6.5 13.5Q6 15.7 4.5 15.5Q1.6 15 2.3 10C3 5.5 6 3.5 8 4.5Z',
    l: [dogEar, mir(dogEar), 'M9.8 18.2Q11 19.3 12 18.2Q13 19.3 14.2 18.2'],
    d: [[9.5, 10.8, 1.05], [14.5, 10.8, 1.05]],
    h: ['M10.3 14.4Q12 13.6 13.7 14.4Q13.5 15.8 12 16.5Q10.5 15.8 10.3 14.4Z']
  });
  draw('cat-face', 'cat, kitten, pet, face, animal, whiskers, feline, meow', {
    b: 'M4 3L9.3 6.8Q12 6 14.7 6.8L20 3Q21 8 20.5 11Q22.3 14.5 20.5 17Q18 21.3 12 21.3Q6 21.3 3.5 17Q1.7 14.5 3.5 11Q3 8 4 3Z',
    l: ['M4.6 14.8L7.4 15.4', mir('M4.6 14.8L7.4 15.4'), 'M5.3 18.3L7.8 17.6', mir('M5.3 18.3L7.8 17.6'), 'M10 18.3Q11.2 19.2 12 18Q12.8 19.2 14 18.3'],
    d: [[8.6, 11.8, 1.15], [15.4, 11.8, 1.15]],
    h: ['M10.6 14.6H13.4L12 16.3Z']
  });
  draw('dog', 'dog, puppy, pet, animal, canine, hound, side, walk', {
    b: 'M2.5 8.5Q2.3 7.3 4 7L6 6.6Q6.8 3.5 9.5 4Q11.5 5 11.5 8L11.7 10Q13 11 15 11L17.5 11Q18.6 9.5 19 6.5Q21.3 5.5 21.3 8Q21.3 11 20.5 13L20.5 21L17.8 21L17.8 16.8Q15 17.5 12.6 16.8L12.2 21L9.5 21L9 14.5Q7.3 13.5 7.3 10.8L4.5 10.6Q2.7 10.4 2.5 8.5Z',
    l: ['M9.4 5.6Q7.6 9 9.4 10.2Q10.6 10.4 10.4 8.5'],
    d: [[6.2, 8, .8]]
  });
  draw('cat', 'cat, kitten, pet, animal, feline, sitting, tail, meow', {
    b: 'M5.5 2.8L8.3 5.2Q10 4.7 11.7 5.2L14.5 2.8L14.6 8Q14.6 10.5 13 11.6Q17.6 14.5 17 21.3L6.5 21.3Q6.3 15.5 7.8 12Q5.4 10.8 5.4 8Z',
    d: [[8.1, 8, .85], [11.9, 8, .85]],
    l: ['M10.3 15.5V20.3'],
    o: ['M18.3 20.2Q22 19.5 21.5 15Q21 12.5 19 13']
  });
  draw('hamster', 'hamster, pet, rodent, animal, cheeks, furry, cage, small', {
    b: 'M6.5 6.2C3.5 5.8 4 2.5 6.6 2.7Q8.6 2.8 9.2 4.4Q12 3.6 14.8 4.4Q15.4 2.8 17.4 2.7C20 2.5 20.5 5.8 17.5 6.2Q21.5 10.5 21.5 15.5Q21.5 21.5 12 21.5Q2.5 21.5 2.5 15.5Q2.5 10.5 6.5 6.2Z',
    d: [[8.4, 9.5, 1], [15.6, 9.5, 1], [12, 11.8, .9]],
    l: ['M12 13.6V14.4', 'M7.6 18.8Q7.6 16 10.8 16.6', mir('M7.6 18.8Q7.6 16 10.8 16.6'), 'M5 13Q7.5 12 9.5 13.8', mir('M5 13Q7.5 12 9.5 13.8')]
  });
  draw('mouse-animal', 'mouse, rat, rodent, animal, tail, pest, mice, pet', {
    b: 'M2 15.5Q4.5 11.5 8 10.5C6 3.5 16 3.5 14 10.2Q19.5 12 19.5 18L5.5 18Q2.5 17.8 2 15.5Z',
    l: ['M9.6 9.4Q9.4 7 11.2 7.2Q13 7.6 12.2 9.8'],
    d: [[6.4, 13.6, .9]],
    o: ['M19.6 16.5Q23 17 21.8 19.8Q20.5 21.8 13 21']
  });
  draw('guinea-pig', 'guinea pig, cavy, pet, rodent, animal, furry, small, fluffy', {
    b: 'M2.5 13.5Q3 8.5 7.5 7.5Q10 6.5 13 7Q21 7 21.7 13Q22.5 18.5 18.5 18.8L18 20.3L15 20.3L15 19L9.5 19L9 20.3L6 20.3L6 18.5Q2.5 17.8 2.5 13.5Z',
    l: ['M9 9.3Q12.5 8.5 11.5 12Q9.5 12.5 9 10.5', 'M14.5 8.3Q13 13 15.5 17.8'],
    d: [[5.8, 12, .95]]
  });
  draw('horse', 'horse, stallion, mare, animal, farm, riding, equine, mane', {
    b: 'M2.5 8.5L6.5 4.2L7 2L9 3.8Q11.5 4.8 12 7.5L13.5 10Q16 10.8 18 10Q21 10 21 13.5L19.8 16.3L20.3 21.8L18 21.8L16.8 16.8Q14.5 17.3 12.3 16.8L12 21.8L9.8 21.8L9.3 15Q8.5 12.5 8.3 9.8L5 11.3Q2.5 11.8 2.5 8.5Z',
    l: ['M9 5.4Q10.8 6.8 11.2 9.8'],
    d: [[6.3, 7, .85]],
    o: ['M20.8 11.3Q23 13 22 18.5']
  });
  draw('pony-head', 'horse, pony, head, mane, animal, equine, stable, riding', {
    b: 'M3 15Q2.5 13 4 11.5L9 6.5L9.5 2L12.8 4.8Q19.5 6 20.3 14L20.8 21.5L10.5 21.5Q11 17.5 12.5 14.5Q10 15 8.8 15.6Q7.3 18.2 5.2 18Q3.4 17.5 3 15Z',
    l: ['M13.6 7.2Q17 9 17.4 14Q17.7 17.5 17.8 20'],
    d: [[10.3, 9.4, 1], [5.1, 14.6, .8]]
  });
  const horn = 'M8 5.6Q5.8 4.5 6.3 2';
  draw('cow', 'cow, cattle, dairy, farm, animal, milk, beef, face', {
    b: 'M8 5.8Q12 4.8 16 5.8L17.3 8.3Q21 6.8 22 9.3Q20 12.5 17.3 11.5Q17 14.5 18 16Q20 21.8 12 21.8Q4 21.8 6 16Q7 14.5 6.7 11.5Q4 12.5 2 9.3Q3 6.8 6.7 8.3Z',
    l: ['M7.4 16.3Q12 13.8 16.6 16.3'],
    d: [[9.4, 10.6, 1.05], [14.6, 10.6, 1.05], [9.4, 18.8, .95], [14.6, 18.8, .95]],
    o: [horn, mir(horn)]
  });
  const tusk = 'M6.8 9Q2 9 2.8 2.5';
  draw('bull', 'bull, ox, cattle, horns, animal, farm, taurus, angry', {
    b: 'M7.5 7.5Q12 5.8 16.5 7.5Q19.3 10 18 14L16.5 19.5Q15.5 22 12 22Q8.5 22 7.5 19.5L6 14Q4.7 10 7.5 7.5Z',
    l: ['M8.3 11L10.8 12.4', mir('M8.3 11L10.8 12.4'), 'M10 17.6Q9.8 20.3 12 20.3Q14.2 20.3 14 17.6'],
    d: [[10, 15.9, .85], [14, 15.9, .85]],
    o: [tusk, mir(tusk)]
  });
  draw('pig', 'pig, swine, hog, piggy, farm, animal, pork, snout', {
    b: 'M4 3L8.7 5Q12 3.8 15.3 5L20 3Q21.2 7 19.6 8.5Q21.5 11 21.5 14Q21.5 21.5 12 21.5Q2.5 21.5 2.5 14Q2.5 11 4.4 8.5Q2.8 7 4 3Z',
    d: [[7.5, 10.5, 1.05], [16.5, 10.5, 1.05], [10.4, 15.6, .9], [13.6, 15.6, .9]],
    h: [E(12, 15.6, 4.6, 3.3)]
  });
  draw('sheep', 'sheep, lamb, wool, farm, animal, flock, ewe, fleece', {
    b: 'M9.6 9Q9 5.3 12.6 6Q14.5 3.6 17 5.8Q21 5.3 20.8 9.4Q23.2 12 21 14.5Q21.5 18 17.6 17.5Q15.5 20 13 18.2Q9.5 19 9.6 15.5Q7.8 13 9.6 9Z',
    x: ['M2.3 8Q5 6.3 7.6 8Q8.3 13.8 5 14.3Q2.3 14 2.3 8Z'],
    o: ['M12.3 19.5V21.8', 'M17.8 19V21.8']
  });
  const goatHorn = 'M9.4 5.5Q8.5 1.5 4.5 2.8';
  draw('goat', 'goat, billy, farm, animal, horns, beard, kid, capricorn', {
    b: 'M8.5 6Q12 5 15.5 6L16 8.3L21.8 7.5Q21.3 12 16 11.5L14.3 18Q13.8 20 12 20Q10.2 20 9.7 18L8 11.5Q2.7 12 2.2 7.5L8 8.3Z',
    d: [[10.2, 10, .95], [13.8, 10, .95], [11, 16.8, .65], [13, 16.8, .65]],
    x: ['M10.5 21H13.5L12 23Z'],
    o: [goatHorn, mir(goatHorn)]
  });
  const longEar = 'M6.6 3.8Q8.3 5.5 9.2 8';
  draw('donkey', 'donkey, mule, ass, animal, farm, long ears, burro, face', {
    b: 'M8.3 9L5 3Q4.5 1.4 6.5 2Q9.8 3.8 10.5 8Q12 7.5 13.5 8Q14.2 3.8 17.5 2Q19.5 1.4 19 3L15.7 9Q17 11 16.6 15Q18.3 17.3 17.2 19.8Q15.8 22 12 22Q8.2 22 6.8 19.8Q5.7 17.3 7.4 15Q7 11 8.3 9Z',
    l: [longEar, mir(longEar), 'M8.7 15.6Q12 14 15.3 15.6'],
    d: [[10, 11.8, .95], [14, 11.8, .95], [10, 18.6, .95], [14, 18.6, .95]]
  });
  draw('chicken', 'chicken, hen, poultry, bird, farm, animal, egg, coop', {
    b: 'M3 9L5.5 7.8Q5.8 4.6 8.5 4.6Q11.2 5 11.2 9Q13 11.5 16 10.2L20.8 5.8Q23 13 18 16.5Q14 19.5 10 17.6Q6 15.5 6 11L5.6 10.4Z',
    l: ['M10.5 12.3Q11.5 15.5 14.5 15.2Q17 14.8 17.8 12.5'],
    d: [[8.3, 7.4, .8]],
    o: ['M7.6 3Q8.5 1 9.6 2.9', 'M11 18.8V21.6L9.3 21.6', 'M14.6 18.8V21.6L12.9 21.6']
  });
  draw('rooster', 'rooster, cockerel, cock, bird, farm, comb, dawn, crow', {
    b: 'M2.8 9.5L5.3 8.3Q5.5 5.2 8 5.2Q10.8 5.5 10.8 9Q12 12 15 11.6Q19 11.8 18 15Q16 18.5 12 18Q6.5 17 6 11.6L5.4 10.8Z',
    d: [[8, 7.8, .8], [5.6, 12.6, 1.05]],
    x: ['M6.3 4Q5.5 1.5 7.6 2.2Q8.6 .9 9.7 2.4Q11.8 1.8 11 4.6Q8.8 3.4 6.3 4Z'],
    o: ['M15.5 10Q15 3.5 21.5 4.3', 'M18.3 11.5Q19.2 7.5 22 9.3', 'M19.8 14.3Q21.8 13.5 21.8 16.5', 'M10.5 19.3V21.8L9 21.8', 'M14 19.3V21.8L12.5 21.8']
  });
  draw('chick', 'chick, baby bird, hatchling, chicken, easter, yellow, peep, farm', {
    b: 'M12 3.5C15.8 3.5 17.8 6 17.2 9.5Q20.5 11.5 20.5 14Q20.5 19 12 19Q3.5 19 3.5 14Q3.5 11.5 6.8 9.5C6.2 6 8.2 3.5 12 3.5Z',
    d: [[9.5, 8, .95], [14.5, 8, .95]],
    h: ['M10.3 10.6L12 9.4L13.7 10.6L12 12.4Z'],
    l: ['M5.8 13Q6.5 16 9.5 15.6', mir('M5.8 13Q6.5 16 9.5 15.6')],
    o: ['M12 2.4Q12.3 1 14 1.2', 'M9.5 20.2V21.8', 'M14.5 20.2V21.8']
  });
  draw('duck', 'duck, bird, pond, swim, farm, bill, mallard, quack', {
    b: 'M2.3 9.3Q3 8 6 8Q6 3.8 10 3.8Q14.2 3.8 14.2 8.4Q14.2 10.5 13.2 12Q17 12.5 21.7 10.3Q22.3 20 13 20Q4.8 20 4.8 15.8Q4.8 13.5 7.3 11.6L6 10.8L3.6 11Q2.3 10.7 2.3 9.3Z',
    l: ['M9.5 15Q12 18 17.5 14.5'],
    d: [[9.6, 7.2, .95]]
  });
  draw('goose', 'goose, geese, bird, farm, long neck, gander, honk, animal', {
    b: 'M2.3 6.2L5.5 5Q6 2.2 8.5 2.4Q11.3 2.8 10.8 6Q9.8 9.5 11.2 11.6Q16 10.6 22 11.5Q20.3 18.2 13.5 18.2Q7 18.2 7.4 13Q8 9.5 7.6 7.8L5 7.8Q3 7.8 2.3 6.2Z',
    l: ['M11.5 14.3Q15 16.3 18.5 13.5'],
    d: [[8.2, 4.7, .75]],
    o: ['M11 19.5V21.6L9.3 21.6', 'M15 19.5V21.6L13.3 21.6']
  });
  const quill = 'M5.5 9.8L7.6 11.6', side = 'M4.2 14.6L6.6 15';
  draw('turkey', 'turkey, bird, farm, thanksgiving, feathers, fan, poultry, animal', {
    b: 'M5 18.5Q1.2 16.5 2.5 13Q1 9.5 5 8Q5 3.8 9 4.6Q12 1.4 15 4.6Q19 3.8 19 8Q23 9.5 21.5 13Q22.8 16.5 19 18.5Z',
    h: ['M12 7.5Q14.3 7.5 14.3 10Q14.3 11.3 13.7 12Q16.3 13.5 16 15.8Q15.3 18 12 18Q8.7 18 8 15.8Q7.7 13.5 10.3 12Q9.7 11.3 9.7 10Q9.7 7.5 12 7.5Z'],
    d: [[11, 9.7, .65], [13, 9.7, .65]],
    l: [quill, mir(quill), side, mir(side), 'M12 4.4V5.8'],
    o: ['M10 19.5V21.7', 'M14 19.5V21.7']
  });
  const toe = (x, y, rx, ry, a) => rot(E(x, y, rx, ry), a, x, y);
  draw('paw', 'paw, pawprint, pet, animal, dog, cat, footprint, track', {
    b: 'M12 11.5Q14.8 11.5 16.5 14.5Q19.5 17 18.3 19.8Q17 22 14.5 21Q12 20 9.5 21Q7 22 5.7 19.8Q4.5 17 7.5 14.5Q9.2 11.5 12 11.5Z',
    x: [toe(4.6, 10.8, 2.1, 2.7, -28), toe(8.9, 5.4, 2.2, 3, -8), toe(15.1, 5.4, 2.2, 3, 8), toe(19.4, 10.8, 2.1, 2.7, 28)]
  });
  const ends = 'M7 9.6C7 6 2 6.2 2.2 9.6Q2.2 11.3 3.6 12Q2.2 12.7 2.2 14.4C2 17.8 7 18 7 14.4Z';
  draw('bone', 'bone, dog, treat, pet, skeleton, chew, animal, snack', {
    b: rot('M7 9.6L17 9.6C17 6 22 6.2 21.8 9.6Q21.8 11.3 20.4 12Q21.8 12.7 21.8 14.4C22 17.8 17 18 17 14.4L7 14.4C7 18 2 17.8 2.2 14.4Q2.2 12.7 3.6 12Q2.2 11.3 2.2 9.6C2 6.2 7 6 7 9.6Z', -45),
    t: rot(ends, -45) + rot(mir(ends), -45)
  });
}
