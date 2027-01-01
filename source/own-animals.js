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
  /* Pull a drawing that reaches too far back inside the grid: miters and bold strokes need the room. */
  /* Points and beaks whose sharp miters reach past the grid in bold. */
  const POINTED = 'bird dolphin goldfish grasshopper pigeon shark shrimp chopsticks ice-cream-cone martini pie chameleon dinosaur hedgehog jam kangaroo llama moose squirrel wolf zebra goat sandwich'.split(' ');
  const fit = (o, tight) => {
    let far = 0;
    const paths = ['l', 'h', 'x', 'o', 's'].flatMap(key => o[key] || []).concat(o.b || '');
    for (const p of paths) map(p, (x, y) => { far = Math.max(far, Math.abs(x - 12), Math.abs(y - 12)); return [x, y]; });
    const k = Math.max(.88, Math.min(1, 9.7 / far)) * tight;
    if (k === 1) return o;
    const move = p => map(p, (x, y) => [12 + (x - 12) * k, 12 + (y - 12) * k]);
    const out = {};
    for (const [key, v] of Object.entries(o)) out[key] = key === 'd' ? v.map(([x, y, r]) => [n(12 + (x - 12) * k), n(12 + (y - 12) * k), r]) : Array.isArray(v) ? v.map(move) : move(v);
    return out;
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
  const draw = (name, keys, spec) => {
    /* A lone acute tip needs more room than the rest of its drawing: pull in the tip only. */
    const blunt = 'bird dolphin jam kangaroo llama pigeon'.split(' ').includes(name);
    const clamp = v => Math.min(20.6, Math.max(3.4, v));
    const { fat, ...base } = spec;
    const { b = '', l = [], d = [], h = [], x = [], o = [], s = [], t = '' } = fit(blunt ? { ...spec, b: map(spec.b, (x, y) => [clamp(x), clamp(y)]), ...(spec.x && { x: spec.x.map(p => map(p, (x, y) => [clamp(x), clamp(y)])) }) } : base, 'dinosaur shrimp'.split(' ').includes(name) ? .91 : POINTED.includes(name) ? .95 : 1);
    /* fat: lines, holes, dots or legs drawn differently in bold, where the fine ones would run together. */
    const heavy = { l, h, d, o, ...fat };
    const dots = (bold, extra = 0) => (bold ? heavy.d : d).map(([cx, cy, r]) => C(cx, cy, n(r + extra + (bold ? .15 : 0)))).join('');
    const cuts = (sharp, bold) => dots(bold) + (bold ? heavy.h : h).join('') + (bold ? heavy.l : l).map(p => thick(p, bold ? 1.2 : 1, sharp)).join('');
    const parts = [];
    if (b) parts.push({ line: b, body: b, solid: (s, w) => b + cuts(s, w) });
    if (l.length || h.length) parts.push({ line: (sharp, bold) => (bold ? heavy.l : l).join('') + (bold ? heavy.h : h).join('') });
    if (d.length) parts.push({ style: 'line', fill: (s, w) => dots(w) });
    if (b && (l.length || h.length || d.length)) parts.push({ tone: 2, tones: ['duotone'], style: 'solid', solid: cuts });
    if (t) parts.push({ tone: 2, tones: ['duotone'], style: 'solid', solid: t });
    for (const p of x) parts.push({ tone: 2, line: p, body: p, solid: p });
    for (const [list, tone] of [[o, 2], [s, 1]]) list.forEach((p, i) => {
      const at = bold => bold && list === o ? heavy.o[i] || '' : p;
      parts.push({ tone, line: (sharp, bold) => at(bold), solid: (sharp, bold) => at(bold) && thick(at(bold), bold ? 2.4 : 2, sharp) });
    });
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
    h: ['M8.6 5.5Q10.3 5.2 10.4 8Q10.4 10.4 9 10.2Q7.4 9.6 8.6 5.5Z'],
    d: [[6.2, 8, .8]]
  });
  draw('cat', 'cat, kitten, pet, animal, feline, sitting, tail, meow', {
    b: 'M5.8 4L8.3 5.8Q10 5.3 11.7 5.8L14.2 4L14.4 8.3Q14.6 10.5 13 11.6Q17.6 14.5 17 21.3L6.5 21.3Q6.3 15.5 7.8 12Q5.4 10.8 5.4 8Z',
    d: [[8.1, 8, .85], [11.9, 8, .85]],
    l: ['M10.3 15.5V20.3'],
    o: ['M18.3 20.2Q22 19.5 21.5 15Q21 12.5 19 13']
  });
  draw('hamster', 'hamster, pet, rodent, animal, cheeks, furry, cage, small', {
    b: 'M6.5 5.5C4 5 4 2 6.8 2Q8.8 2 9.3 3.8Q12 3 14.7 3.8Q15.2 2 17.2 2C20 2 20 5 17.5 5.5Q19.5 8 19.2 11Q22.3 14 21.5 17.5Q20 21.8 12 21.8Q4 21.8 2.5 17.5Q1.7 14 4.8 11Q4.5 8 6.5 5.5Z',
    d: [[8.8, 8.5, 1.1], [15.2, 8.5, 1.1], [12, 11.2, .9]],
    h: ['M12 13.8Q15 16.5 12 20Q9 16.5 12 13.8Z'],
    l: ['M5.5 15Q6.5 18 9.8 17.3', mir('M5.5 15Q6.5 18 9.8 17.3')]
  });
  draw('mouse-animal', 'mouse, rat, rodent, animal, tail, pest, mice, pet', {
    b: 'M2 15.5Q4.5 11.5 8 10.5C6 3.5 16 3.5 14 10.2Q19.5 12 19.5 18L5.5 18Q2.5 17.8 2 15.5Z',
    l: ['M9.6 9.4Q9.4 7 11.2 7.2Q13 7.6 12.2 9.8'],
    d: [[6.4, 13.6, .9]],
    o: ['M19.6 16.5Q23 17 21.8 19.8Q20.5 21.8 13 21']
  });
  draw('guinea-pig', 'guinea pig, cavy, pet, rodent, animal, furry, small, fluffy', {
    b: 'M2.3 14Q2.3 9 7.5 7.8Q10 6.5 13.5 6.8Q21.7 7 21.7 13.5Q21.7 18.8 16 18.8L7 18.8Q2.3 18 2.3 14Z',
    d: [[6.8, 11.5, 1.15]],
    l: ['M13.5 7Q11 13 14.5 18.5', 'M2.8 14.8L5 14.8'],
    t: 'M13.5 6.8Q21.7 7 21.7 13.5Q21.7 18.8 16 18.8L14.5 18.8Q11 13 13.5 6.8Z',
    o: ['M7.8 8Q8.5 3.8 12 6.5', 'M7 19.5L7 21', 'M17 19.5L17 21']
  });
  draw('horse', 'horse, stallion, mare, animal, farm, riding, equine, mane', {
    b: 'M2.5 9L6.5 5L7.2 3.2L9.2 4.6Q11.5 5 12 7.5L13.5 10Q16 10.8 18 10Q21 10 21 13.5L19.8 16.3L20.3 21.8L18 21.8L16.8 16.8Q14.5 17.3 12.3 16.8L12 21.8L9.8 21.8L9.3 15Q8.5 12.5 8.3 9.8L5 11.3Q2.5 11.8 2.5 8.5Z',
    l: ['M9 5.4Q10.8 6.8 11.2 9.8'],
    d: [[6.3, 7, .85]],
    o: ['M20.8 11.3Q22.3 13 21.5 18.5']
  });
  draw('pony-head', 'horse, pony, head, mane, animal, equine, stable, riding', {
    b: 'M3 15Q2.5 13 4 11.5L9 7L9.8 3.5L12.8 5.5Q19.5 6 20.3 14L20.8 21.5L10.5 21.5Q11 17.5 12.5 14.5Q10 15 8.8 15.6Q7.3 18.2 5.2 18Q3.4 17.5 3 15Z',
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
    b: 'M12 2.5Q14.5 1.8 15.8 4Q19 3.5 19.5 6.5Q22.5 8 21 11Q23 13.5 20.5 15.5Q21 19 17.5 19Q16 22 12 21Q8 22 6.5 19Q3 19 3.5 15.5Q1 13.5 3 11Q1.5 8 4.5 6.5Q5 3.5 8.2 4Q9.5 1.8 12 2.5Z',
    h: ['M12 7.5Q16 7.5 16 11.5Q16 18 12 18Q8 18 8 11.5Q8 7.5 12 7.5Z'],
    d: [[10.3, 11.5, .8], [13.7, 11.5, .8]],
    l: ['M7.8 10.5Q5.5 10.8 4.8 13', 'M16.2 10.5Q18.5 10.8 19.2 13']
  });
  const goatHorn = 'M9.4 5.6Q8.5 2.8 4.8 3.4';
  draw('goat', 'goat, billy, farm, animal, horns, beard, kid, capricorn', {
    b: 'M8.5 6Q12 5 15.5 6L16 8.3L21.8 7.5Q21.3 12 16 11.5L14.3 18Q13.8 20 12 20Q10.2 20 9.7 18L8 11.5Q2.7 12 2.2 7.5L8 8.3Z',
    d: [[10.2, 10, .95], [13.8, 10, .95], [11, 16.8, .65], [13, 16.8, .65]],
    x: ['M10.5 21H13.5L12 23Z'],
    o: [goatHorn, mir(goatHorn)]
  });
  const longEar = 'M6.6 3.8Q8.3 5.5 9.2 8';
  draw('donkey', 'donkey, mule, ass, animal, farm, long ears, burro, face', {
    b: 'M1.5 12L5.5 8L4.5 1.5Q7.8 2.5 8.3 7L10.5 2Q13 4.5 10.8 8.5L12.5 11.5L19 11.5Q21.5 12 21 16L20.8 22L18.3 22L17.5 17.5L13 17.5L12.5 22L10 22L9.3 15.5L8.3 12.5L5 14.5Q2.5 15.5 1.5 13.5Z',
    d: [[6.6, 10, .8]],
    o: ['M21 12.5Q23 14.5 22.3 18.5']
  });
  draw('chicken', 'chicken, hen, poultry, bird, farm, animal, egg, coop', {
    b: 'M3 9L5.5 7.8Q5.8 4.6 8.5 4.6Q11.2 5 11.2 9Q13 11.5 16 10.2L20.8 5.8Q23 13 18 16.5Q14 19.5 10 17.6Q6 15.5 6 11L5.6 10.4Z',
    l: ['M10.5 12.3Q11.5 15.5 14.5 15.2Q17 14.8 17.8 12.5'],
    d: [[8.3, 7.4, .8]],
    o: ['M7.4 3.8Q8.5 1.8 9.8 3.6', 'M11 18.8V21.6L9.3 21.6', 'M14.6 18.8V21.6L12.9 21.6']
  });
  draw('rooster', 'rooster, cockerel, cock, bird, farm, comb, dawn, crow', {
    b: 'M2.8 9.5L5.3 8.3Q5.5 5.2 8 5.2Q10.8 5.5 10.8 9Q12 12 15 11.6Q19 11.8 18 15Q16 18.5 12 18Q6.5 17 6 11.6L5.4 10.8Z',
    d: [[8, 7.8, .8], [5.6, 12.6, 1.05]],
    x: ['M6.5 4.2Q6 2.3 7.8 2.9Q8.7 1.8 9.7 3Q11.5 2.6 10.9 4.8Q8.8 3.6 6.5 4.2Z'],
    o: ['M15.5 10Q15 3.5 21 4.5', 'M18.3 11.5Q19 7.8 21.3 9.3', 'M19.8 14.3Q21.3 13.5 21.3 16.5', 'M10.5 19.3V21.8L9 21.8', 'M14 19.3V21.8L12.5 21.8']
  });
  draw('chick', 'chick, baby bird, hatchling, chicken, easter, yellow, peep, farm', {
    b: 'M12 3.5C15.8 3.5 17.8 6 17.2 9.5Q20.5 11.5 20.5 14Q20.5 19 12 19Q3.5 19 3.5 14Q3.5 11.5 6.8 9.5C6.2 6 8.2 3.5 12 3.5Z',
    d: [[9.5, 8, .95], [14.5, 8, .95]],
    h: ['M10.3 10.6L12 9.4L13.7 10.6L12 12.4Z'],
    l: ['M5.8 13Q6.5 16 9.5 15.6', mir('M5.8 13Q6.5 16 9.5 15.6')],
    o: ['M12 3Q12.3 2 14 2.1', 'M9.5 20.2V21.8', 'M14.5 20.2V21.8']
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

/* ---------- wild ---------- */
{
  const { draw, mir, rot, E } = ZOOKIT;
  const pair = d => [d, mir(d)];
  const eyes = (x, y, r = 1) => [[x, y, r], [24 - x, y, r]];

  draw('lion', 'lion, big cat, mane, king, jungle, safari, wild, animal', {
    b: 'M12 2Q14.5 1.5 15.8 3.4Q19 3 19.6 6Q22.5 7.3 21.6 10.3Q23.3 13 21.2 15.3Q21.8 18.8 18.5 19.3Q17.5 22.3 14.5 21.3Q12 23 9.5 21.3Q6.5 22.3 5.5 19.3Q2.2 18.8 2.8 15.3Q.7 13 2.4 10.3Q1.5 7.3 4.4 6Q5 3 8.2 3.4Q9.5 1.5 12 2Z',
    h: ['M7.3 9Q6.5 6.3 9.3 7Q12 6 14.7 7Q17.5 6.3 16.7 9Q18 13 16 16Q14.5 18.5 12 18.5Q9.5 18.5 8 16Q6 13 7.3 9Z'],
    d: [...eyes(9.8, 11, .9), [12, 14.2, 1.05]]
  });
  const tstripe = ['M12 4.8L12 8', 'M8.5 5.5L9.5 7.8', 'M15.5 5.5L14.5 7.8', 'M3.8 11.5L7 12.3', 'M20.2 11.5L17 12.3', 'M3.8 15L6.8 14.8', 'M20.2 15L17.2 14.8'];
  const catHead = 'M5 7.5C2 5.5 3.5 2 7 3.5Q8 4 8.5 4.8Q12 3.6 15.5 4.8Q16 4 17 3.5C20.5 2 22 5.5 19 7.5Q21.5 10.5 21.5 14Q20.5 21.5 12 21.5Q3.5 21.5 2.5 14Q2.5 10.5 5 7.5Z';
  draw('tiger', 'tiger, big cat, stripes, jungle, wild, safari, animal, predator', {
    b: catHead,
    l: [...tstripe, 'M9.8 18.3Q11.2 19.2 12 17.8Q12.8 19.2 14.2 18.3'],
    d: eyes(8.8, 11.2, 1.05),
    h: ['M10.5 14.5L13.5 14.5L12 16.4Z']
  });
  draw('leopard', 'leopard, cheetah, jaguar, spots, big cat, wild, safari, animal', {
    b: catHead,
    l: ['M9.8 18.3Q11.2 19.2 12 17.8Q12.8 19.2 14.2 18.3'],
    d: [...eyes(8.8, 11.2, 1.05), ...eyes(9.2, 7, .85), [12, 5.8, .7], [12, 8.6, .7], ...eyes(5.3, 12.5, .8), ...eyes(6.2, 16, .8), ...eyes(5.3, 5, .7)],
    h: ['M10.5 14.5L13.5 14.5L12 16.4Z']
  });
  draw('elephant', 'elephant, trunk, tusk, safari, wild, africa, zoo, animal', {
    b: 'M9 4.5Q13 3 16 5Q22 6 22 12.5L22 21L18.8 21L18.8 17Q16.5 17.8 14.2 17L14.2 21L11 21L11 15.5Q9 15 8.2 13.5Q6 14 5.8 16.5Q5.6 19 7 19.5L6.3 21.8Q2.5 21 2.8 16.5L3 9.5Q3.5 5 9 4.5Z',
    l: ['M10.5 5Q15.5 5.5 15 10Q14 14 10.8 12.5Q9.5 10 10.5 5'],
    d: [[6.6, 8.8, .9]],
    o: ['M7.8 14.5Q8.5 17.5 10.8 17.8']
  });
  draw('rhino', 'rhino, rhinoceros, horn, safari, wild, africa, zoo, animal', {
    b: 'M2.3 12Q4.8 12.3 5.2 11Q5.5 7.5 4 4Q8 6.5 8.8 11L9.8 9.8L10.2 7.2Q11.8 8 12.2 9.8Q14.5 7.5 17 7.8Q21.7 8.5 21.7 13.5L21.7 20.5L18 20.5L17.8 17.2Q15.5 18.2 13 17.2L12.5 20.5L9 20.5L9 17.5Q6.5 19 4 18Q2.3 16.5 2.3 12Z',
    d: [[7.2, 14, .85]],
    l: ['M12 11Q10.5 14 12 16.8']
  });
  draw('hippo', 'hippo, hippopotamus, river, wild, africa, zoo, safari, animal', {
    b: 'M6.5 6C4 5 5 2 7.3 3Q8.3 3.5 8.6 4.5Q12 3.5 15.4 4.5Q15.7 3.5 16.7 3C19 2 20 5 17.5 6Q19 8 18.5 10.5Q22.5 12.5 22 17Q21 21.8 12 21.8Q3 21.8 2 17Q1.5 12.5 5.5 10.5Q5 8 6.5 6Z',
    l: ['M5.5 11Q12 8.8 18.5 11'],
    d: [...eyes(8.8, 7.5, .95), ...eyes(8, 14.5, 1.15)],
    h: ['M8.3 18L10 18L10 19.8L8.3 19.8Z', 'M14 18L15.7 18L15.7 19.8L14 19.8Z']
  });
  draw('giraffe', 'giraffe, long neck, safari, tall, wild, africa, zoo, animal', {
    b: 'M2.5 7.5L6 4.5Q7.5 3.5 9.5 4L12 3Q11.8 4.8 11 5.8L17 13Q20 13 21 15L21 22L19 22L18.3 18L14.5 18L14 22L12 22L11.8 16L7.8 9L4 9.5Q2.3 9.3 2.5 7.5Z',
    d: [[7, 6, .7], [10.8, 9.3, 1], [13, 12.8, 1.1], [15.5, 15.6, 1], [18.5, 15.6, .8]],
    o: ['M7.6 3.8L7 1.5', 'M9.8 3.6L10 1.5']
  });
  draw('zebra', 'zebra, stripes, horse, safari, wild, africa, zoo, animal', {
    b: 'M3 16Q2.2 14 3.8 12.5L8.5 7L9 2.2L12.3 5Q19 6.5 20.5 15L21 22L11 22Q11.5 18 12.5 15.5L8.5 16.8Q7 19 5 18.8Q3.5 18.3 3 16Z',
    l: ['M11.5 7L14 10', 'M14.5 7.2L18.5 10', 'M13 12.5L19.5 13', 'M12.5 16.5L19.8 16.8', 'M12 19.8L20 20.2', 'M6 11.5L8.3 13.8'],
    d: [[9.5, 9.2, .9], [4.9, 15.4, .8]],
    o: ['M12.5 3.3L15 2.8', 'M15.5 5.3L18 4.6', 'M18.3 8.2L20.8 7.6']
  });
  draw('monkey', 'monkey, ape, primate, jungle, banana, wild, zoo, animal', {
    b: 'M5.8 9Q6.5 3 12 3Q17.5 3 18.2 9C23 8 23.5 16 18.5 15Q17 21.5 12 21.5Q7 21.5 5.5 15C.5 16 1 8 5.8 9Z',
    h: ['M12 8.5Q13 6.8 15 7.2Q17.2 8 16.5 11Q18 13.5 16.8 16.5Q15.5 19.5 12 19.5Q8.5 19.5 7.2 16.5Q6 13.5 7.5 11Q6.8 8 9 7.2Q11 6.8 12 8.5Z'],
    d: [...eyes(9.8, 10.8, 1), ...eyes(10.9, 14.3, .55)],
    l: ['M9.8 16.5Q12 18 14.2 16.5', 'M5.8 10.5Q4 11 4.8 13', mir('M5.8 10.5Q4 11 4.8 13')],
    fat: { h: [], d: eyes(9.5, 12, 1.1), l: ['M7 11Q7.5 7.5 9.8 7.8Q11.3 8 12 9.5Q12.7 8 14.2 7.8Q16.5 7.5 17 11', 'M9.5 16.5Q12 18.3 14.5 16.5'] }
  });
  draw('gorilla', 'gorilla, ape, primate, silverback, jungle, wild, zoo, animal', {
    b: 'M12 2Q17 2.5 18 7.5Q21.5 8 22 13L22 21.8L17.5 21.8L17 16Q15.5 18.5 12 18.5Q8.5 18.5 7 16L6.5 21.8L2 21.8L2 13Q2.5 8 6 7.5Q7 2.5 12 2Z',
    h: ['M8 7.5Q10 6 12 7.8Q14 6 16 7.5Q17 10 15.5 11.5Q17 13 16 15Q15 16.8 12 16.8Q9 16.8 8 15Q7 13 8.5 11.5Q7 10 8 7.5Z'],
    d: [...eyes(10, 9.4, .85), ...eyes(11, 13, .7)],
    l: ['M10 15.2Q12 14.4 14 15.2']
  });
  draw('bear', 'bear, grizzly, teddy, forest, wild, animal, zoo, brown', {
    b: 'M5.5 9C1 7.5 3 1.5 7.5 3Q8.8 3.5 9.3 4.5Q12 3.8 14.7 4.5Q15.2 3.5 16.5 3C21 1.5 23 7.5 18.5 9Q21 11.5 20.8 15Q19.5 21.5 12 21.5Q4.5 21.5 3.2 15Q3 11.5 5.5 9Z',
    h: [E(12, 16, 4.3, 3.5)],
    d: [...eyes(8.5, 11, 1), [12, 14.6, 1.3], ...eyes(6, 5.8, 1)]
  });
  draw('panda', 'panda, bear, bamboo, china, wild, zoo, animal, black and white', {
    b: 'M5.5 8.5C1 7.5 2.5 1.5 7 2.8Q8.3 3.3 8.8 4.3Q12 3.5 15.2 4.3Q15.7 3.3 17 2.8C21.5 1.5 23 7.5 18.5 8.5Q21.5 11.5 21.3 15Q20 21.5 12 21.5Q4 21.5 2.7 15Q2.5 11.5 5.5 8.5Z',
    h: [rot(E(8, 12.5, 2.2, 3), 35, 8, 12.5), rot(E(16, 12.5, 2.2, 3), -35, 16, 12.5), E(5.5, 5.3, 1.6), E(18.5, 5.3, 1.6)],
    d: [...eyes(8.4, 12, .7), [12, 16.3, 1.2]],
    l: ['M10.2 18.8Q11.2 19.6 12 18.5Q12.8 19.6 13.8 18.8']
  });
  draw('polar-bear', 'polar bear, arctic, ice, north, snow, wild, bear, animal', {
    b: 'M2.3 11.5L4.5 9.8L6.2 8.6Q6.4 6.5 8 6.8Q9.2 7.2 9.2 8.6Q11.5 9.5 13 8.2Q18 6 20.5 9Q21.7 11 21.7 14L21.7 20L18.5 20L17.8 16L15.8 16L16.3 20L13.2 20L12 15.8L11 15.8L10 20L6.8 20L8.6 14.5Q7.5 13.2 6.5 13L3.5 13.2Q2.3 13.2 2.3 11.5Z',
    d: [[6.3, 10.8, .8], [3.5, 11.5, .7]]
  });
  draw('koala', 'koala, australia, eucalyptus, marsupial, wild, zoo, animal, cute', {
    b: 'M7 6C5 2.5 .8 5 1.8 9.5Q2.3 13 5 13.5Q5.5 21.5 12 21.5Q18.5 21.5 19 13.5Q21.7 13 22.2 9.5C23.2 5 19 2.5 17 6Q15 4.5 12 4.5Q9 4.5 7 6Z',
    h: ['M12 10.5C14 10.5 14.5 12.5 14.5 14.5Q14.5 17 12 17Q9.5 17 9.5 14.5C9.5 12.5 10 10.5 12 10.5Z'],
    d: eyes(7.8, 11.5, .95),
    l: ['M4 8Q4 10.5 5.5 11', mir('M4 8Q4 10.5 5.5 11'), 'M10.5 19L13.5 19']
  });
  draw('fox', 'fox, vixen, forest, wild, animal, clever, red, tail', {
    b: 'M2.5 2.5L9 7Q12 6 15 7L21.5 2.5Q22.5 8 21 12L22.5 14.5Q17 16.5 12 22Q7 16.5 1.5 14.5L3 12Q1.5 8 2.5 2.5Z',
    l: ['M3 14.3Q8.5 13.5 10.5 19', mir('M3 14.3Q8.5 13.5 10.5 19'), 'M5 6L7.5 8', mir('M5 6L7.5 8')],
    d: [...eyes(8.3, 11.8, 1), [12, 19.2, 1.25]]
  });
  draw('wolf', 'wolf, husky, wild, forest, pack, animal, predator, howl', {
    b: 'M4 22L5.5 16Q6 12.5 8 10.5L4 6L10.5 7.5Q12 6.5 13.5 6L17.5 2L20.5 4L16.5 8.5L21 8L19.5 11Q16.5 11.5 15.5 13Q14.5 15.5 18 17.5L15.5 18.5L17.5 22Z',
    l: ['M10.8 10.8L13.5 9.5'],
    d: [[18.6, 4, 1]]
  });
  const antler = 'M9.5 9Q5.5 8 5 2', tine = 'M6 6.3L2.5 5';
  draw('deer', 'deer, stag, antlers, reindeer, forest, wild, buck, animal', {
    b: 'M9 9.5Q12 8.3 15 9.5L20.5 9Q20 13 15.8 12.8L14.3 19Q13.8 21.8 12 21.8Q10.2 21.8 9.7 19L8.2 12.8Q4 13 3.5 9Z',
    d: [...eyes(10.3, 13, .9), [12, 19.5, 1.15]],
    o: [...pair(antler), ...pair(tine), ...pair('M7.8 8.3L8.5 3.8')]
  });
  draw('moose', 'moose, elk, antlers, canada, forest, wild, north, animal', {
    b: 'M9.3 10.5L8.5 9.5Q3.5 10.5 2 7L1.8 3L4 5L5.2 2.5L6.8 5L8.8 3.5Q10.2 6 10.5 9.2Q12 8.6 13.5 9.2Q13.8 6 15.2 3.5L17.2 5L18.8 2.5L20 5L22.2 3L22 7Q20.5 10.5 15.5 9.5L14.7 10.5L15 13Q14.5 14.5 16 17Q18 21.8 12 21.8Q6 21.8 8 17Q9.5 14.5 9 13Z',
    d: [[10.8, 12.3, .65], [13.2, 12.3, .65], [10.3, 19, .85], [13.7, 19, .85]]
  });
  draw('camel', 'camel, desert, dromedary, hump, sand, caravan, wild, animal', {
    b: 'M2 6.5Q2.5 4.5 5 4.5Q7 4 7.8 6L8.5 11Q10 11 11 9.5Q14 2.5 17.5 9.5Q21.5 10 21.5 14.5L20.5 22L18.8 22L18 16.5Q15 17.5 12 16.5L11.5 22L9.8 22L9.5 15.5Q6 15 5.5 11L5 7.8L3 8Q2 7.8 2 6.5Z',
    d: [[5.2, 6, .65]]
  });
  draw('llama', 'llama, alpaca, wool, andes, peru, farm, fluffy, animal', {
    b: 'M4.5 8Q4.3 6 6.5 5.5L7 1.8L9 4.8L10.8 2Q11.8 4 11 6.5L11.5 12Q14 11 17 11.5Q21 11.5 21 15L19.8 17L20 22L18 22L17 18Q15 18.8 13 18L12.5 22L10.5 22L9.8 17Q7.5 15.5 7.5 12L7.3 9.5L6 9.5Q4.5 9.5 4.5 8Z',
    d: [[7.8, 7, .75]],
    l: ['M12.5 14.5Q14 16 15.5 14.5Q17 16 18.5 14.5']
  });
  draw('kangaroo', 'kangaroo, joey, australia, marsupial, jump, pouch, wild, animal', {
    b: 'M3 7L5.5 5.5L5.8 1.8L8 4.5Q10 4.5 10 7Q16 8.5 17 16Q18.5 19 22.3 19.5L22 21.5Q17 22 14.5 20L13.5 20Q11.5 20 11 19.5L12.5 22L7 22L7.5 20L10 19.5Q8 17 8.5 12.5L7 9.5L4 9Q2.8 8.5 3 7Z',
    d: [[6.8, 6.5, .65]],
    l: ['M13.5 20Q11 15.5 14.5 14Q17 14 16.5 17'],
    o: ['M8.5 12L5.5 13.5L5.8 15.5']
  });
  draw('sloth', 'sloth, slow, lazy, hanging, jungle, wild, branch, animal', {
    b: 'M5.5 5.5L8.5 5.5Q8.5 9 12 9.5Q15.5 9 15.5 5.5L18.5 5.5Q21 12 19 17Q16.5 22 12 22Q7.5 22 5 17Q3 12 5.5 5.5Z',
    h: [E(12, 15.5, 4.8, 4)],
    d: [...eyes(10.2, 14.8, .85), [12, 17, .8]],
    l: ['M9.8 13.8L8 16', mir('M9.8 13.8L8 16')],
    o: ['M2 3.5L22 3.5'],
    fat: { l: [], h: [], d: [[10.1, 14.5, .7], [13.9, 14.5, .7], [12, 17.1, .65]] }
  });
  draw('otter', 'otter, river, swim, water, wild, playful, float, animal', {
    b: 'M7 3.5Q8 2.3 9.3 3.2Q12 2.2 14.7 3.2Q16 2.3 17 3.5Q18.5 5 17.3 6.5Q18.5 9 16.5 10.5Q18 13 17.5 16Q17 19.5 12 19.5Q7 19.5 6.5 16Q6 13 7.5 10.5Q5.5 9 6.7 6.5Q5.5 5 7 3.5Z',
    d: [...eyes(9.6, 5.8, .8), [12, 7.6, 1]],
    l: ['M8.3 12.5Q11.5 13 11.2 15', mir('M8.3 12.5Q11.5 13 11.2 15')],
    o: ['M2 21Q4.5 19.5 7 21Q9.5 22.5 12 21Q14.5 19.5 17 21Q19.5 22.5 22 21']
  });
  draw('beaver', 'beaver, dam, tail, teeth, river, rodent, wild, animal', {
    b: 'M5.5 5C4 3 6.5 1 8 3Q10 2 12 3Q13.5 1 15 3C16.5 4 15.5 5.5 15 6Q16.5 8 15 10.5Q17 13 16.5 17.5Q16 21.5 10 21.5Q4 21.5 3.5 17Q3 13 5.5 10.5Q3.8 8 5.5 5Z',
    d: [...eyes(8, 6, .8).map(([x, y, r], i) => [i ? 12.5 : 7.8, y, r]), [10.2, 7.8, 1]],
    h: ['M8.8 9.5L11.8 9.5L11.8 12.3L8.8 12.3Z'],
    x: [rot(E(19.5, 17.5, 2.4, 4.5), 40, 19.5, 17.5)]
  });
  draw('raccoon', 'raccoon, bandit, mask, trash, forest, wild, animal, night', {
    b: 'M3 3L9 6Q12 5.3 15 6L21 3Q22 8 20.5 11L22.5 15Q17 18 12 21.5Q7 18 1.5 15L3.5 11Q2 8 3 3Z',
    h: ['M12 11.5Q14 9 17 9.5Q19.5 11 20 14Q16 15.8 13.5 13.8L12 13.2L10.5 13.8Q8 15.8 4 14Q4.5 11 7 9.5Q10 9 12 11.5Z'],
    d: [...eyes(8.2, 12, 1), [12, 18.3, 1.2]],
    l: ['M12 6.5L12 9.5']
  });
  draw('squirrel', 'squirrel, acorn, nut, tree, bushy tail, park, wild, animal', {
    b: 'M3 11Q2.5 9 5 8Q5.3 5.5 7 5.5L7.5 2.8L9.3 6Q11 8 10 11Q13.5 13.5 13.5 17Q13.5 20 12 20.5L14 21.8L6 21.8L7 20Q6 17 7 14L5 14.5L4 12.5Q3 12 3 11Z',
    d: [[6.5, 9, .8]],
    x: ['M15 21.5Q17.5 17 15.5 13Q11.5 7 15 3.5Q18.5 .8 21 4Q23 7.5 20.5 9Q18.5 9.5 18.5 7.5Q16.5 8.5 19 12.5Q22.5 18 19 21Q17 22.5 15 21.5Z']
  });
  draw('hedgehog', 'hedgehog, spikes, spines, porcupine, garden, wild, small, animal', {
    b: 'M2 17L6.5 13.5L5.5 10.5L8.5 10.5L8.5 6.5L11.5 8.5L13 4.5L15 8L18 6L18.5 10L22 10.5L20.5 13.5L23 16L20 17.5L20.5 19.5L5 19.5Q2 19 2 17Z',
    l: ['M6.5 13.8Q10.5 14.5 10 19'],
    d: [[6.3, 16.3, .85]],
    o: ['M8 20.5L8 22', 'M17 20.5L17 22']
  });
  draw('bat', 'bat, vampire, halloween, night, wings, cave, wild, animal', {
    b: 'M12 8L13.8 5.5L14.3 9Q18 8.5 22.5 5.5Q23.5 13 20.5 17Q19.5 13.5 17 15Q16 12.5 14 14.5Q13.5 18 12 19Q10.5 18 10 14.5Q8 12.5 7 15Q4.5 13.5 3.5 17Q.5 13 1.5 5.5Q6 8.5 9.7 9L10.2 5.5Z',
    d: [[11, 10.6, .6], [13, 10.6, .6]],
    l: ['M9.7 9.8Q9.5 12 10 14', 'M14.3 9.8Q14.5 12 14 14']
  });
  draw('snake', 'snake, serpent, python, cobra, reptile, wild, viper, animal', {
    b: 'M9.5 10L9.5 6Q9.5 2.3 13 2.3L15.5 2.8Q18.5 4 17.5 5.8Q16.5 7.2 14 7.2L14 10L15.5 10Q18.8 10 18.8 13Q18.8 14.5 17.8 15.3Q21.7 15.5 21.7 18.5Q21.7 21.7 17 21.7L7 21.7Q2.3 21.7 2.3 18.5Q2.3 15.5 6.2 15.3Q5.2 14.5 5.2 13Q5.2 10 8.5 10Z',
    l: ['M6.5 15.5L17.5 15.5', 'M9.5 10.2L14 10.2'],
    d: [[13.2, 4.8, .85]],
    o: ['M18.5 4.8L21.5 4']
  });
  draw('lizard', 'lizard, gecko, reptile, iguana, salamander, wild, desert, animal', {
    b: 'M12 1.8Q15 2.5 14.8 5.5Q14.5 7 13.8 7.8Q15.5 10 14.5 14Q14 17 15 19Q16.5 21.8 19.5 20Q18 23 15 22.3Q11.5 20.5 10 14.5Q8.5 10 10.2 7.8Q9.5 7 9.2 5.5Q9 2.5 12 1.8Z',
    d: [[10.8, 4.2, .65], [13.2, 4.2, .65]],
    o: ['M10 9L6 8.5L5 5.5', 'M14.5 9L18.5 8.5L19.5 5.5', 'M10.3 14.5L6.5 16L5.5 19', 'M14.3 14.5L18 14.5L20 16.5']
  });
  draw('crocodile', 'crocodile, alligator, reptile, swamp, river, jaws, wild, animal', {
    b: 'M1.5 12.5Q1.5 11 3 11L7.5 10.5Q7.5 7.5 10 7.5Q11.8 7.8 12 9.5L13.5 8L14.5 10L16 8.5L17 10.5L18.5 10Q21.5 12 22.5 8.5Q23.5 16 18.5 16.5L19.5 20L16.5 20L15.5 17.5L11 17.5L10.5 20L7.5 20L7.8 17L3 17Q1.5 17 1.5 15.5Z',
    l: ['M1.8 14L3.5 13L5 15L6.5 13L8 15L10.5 13.5'],
    d: [[9.8, 10.3, .85]],
    fat: { l: ['M1.8 14L4 14.5L6 13.3L8 14.5L10.5 13.8'] }
  });
  {
    /* side view on a branch, facing left; the tail is a true spiral hanging behind */
    const E2 = E(8, 11.25, 1.8);
    const spiral = turns => Array.from({ length: turns * 16 + 1 }, (_, i) => {
      const t = i / (turns * 16), a = (-90 + turns * 360 * t) * Math.PI / 180, r = 4 - (turns > 1 ? 3 : 2.5) * t;
      return `${i ? 'L' : 'M'}${+(18.25 + r * Math.cos(a)).toFixed(2)} ${+(18.2 + r * Math.sin(a)).toFixed(2)}`;
    }).join('');
    const body = 'M2 13L4.750 9.500C5.500 6.500 7.500 5 9.250 5.500C10.750 6 11 7.500 11.250 8.750C15 7 20 8.500 20 12C20 13.500 19 14 17.500 14.500Q16.500 15.500 15 15.500L9 15.500C6 15.500 3 15 2 13Z';
    const legs = ['M8.500 15.500L7.500 19.500L9 21', 'M13 15.500L12 19.500L13.500 21'];
    draw('chameleon', 'chameleon, lizard, reptile, camouflage, colour, tropical, wild, animal', {
      b: body, h: [E2], d: [[8, 11.25, .7]],
      o: [spiral(1.5), ...legs, 'M2 19.500L13.500 19.500'],
      fat: { h: [], d: [[8, 11.25, 1.3]], o: [spiral(1), ...legs, 'M2 19.500L13.500 19.500'] }
    });
  }
  draw('skunk', 'skunk, stink, smell, spray, stripe, wild, animal, black and white', {
    b: 'M1.5 17.5Q2.5 15 5.5 14L6.5 11.5Q8.5 11.5 9 13.5Q11 13 12 13.5Q9.5 4 16 2Q23 1.5 22.5 9Q22 13 19.5 14.5Q21 17 19 19L19 22L16.5 22L15.5 20L11 20L10.5 22L8 22L7.8 19.5Q4 19.5 1.5 17.5Z',
    h: ['M7 14.8Q10.5 16.2 13 15.8Q16.5 15 14.5 9.5Q13.5 4.5 20 5Q17 7 18 10Q20 16.5 15 18Q10.5 19 7 14.8Z'],
    d: [[5, 16.3, .75]]
  });
  draw('frog', 'frog, toad, amphibian, pond, jump, green, wild, animal', {
    b: 'M7.5 3Q10.5 3 11 6Q12 5.8 13 6Q13.5 3 16.5 3Q20 3.5 19.5 8Q22.5 11 22 15Q20.5 20.5 12 20.5Q3.5 20.5 2 15Q1.5 11 4.5 8Q4 3.5 7.5 3Z',
    d: eyes(7.6, 7, 1.4),
    l: ['M5.5 13.5Q12 19 18.5 13.5', 'M10.5 11L11 11.2', 'M13 11.2L13.5 11']
  });
  draw('dinosaur', 'dinosaur, dino, sauropod, brontosaurus, jurassic, extinct, fossil, animal', {
    b: 'M2 5Q2.5 2.5 5.5 2.8Q8.5 3 8.5 5.5L9.5 11Q12 8.5 15.5 9.5Q18.5 10.5 19.5 14Q21 16.5 23 16.5Q21 19 18 17.5L18 21.8L15 21.8L15 18.5L11.5 18.5L11.5 21.8L8.5 21.8L8.3 16Q6 13 5.8 7L3.5 7Q2 6.8 2 5Z',
    d: [[5, 4.6, .7], [12.5, 12.5, .8], [15.5, 13, .9]]
  });
}

/* ---------- birds, sea and insects ---------- */
{
  const { draw, mir, rot, E } = ZOOKIT;
  const pair = d => [d, mir(d)];

  draw('bird', 'bird, songbird, fly, tweet, nature, wildlife, animal, chirp', {
    b: 'M2.5 8L5.5 7Q6 3.5 9.5 3.5Q13 3.5 13.5 8Q17 10 22.5 16.5L17 16Q14.5 18.5 11 18.5Q5 18 5.3 11L5 9.3Z',
    l: ['M8.5 11Q10 15 16 14.5'],
    d: [[9, 7, .9]],
    o: ['M9.5 19.5L9 22', 'M13 19.5L13.5 22']
  });
  draw('sparrow', 'sparrow, finch, small bird, branch, garden, perch, wildlife, animal', {
    b: 'M3 9.5L5.3 8Q6 3.5 10 3.5Q13 3.5 14 6.5Q18.5 8 18.8 12.5L21 17.3L17.5 15.8Q15 19 10.5 18.5Q5.8 17 5.8 11Z',
    l: ['M10 10.5Q13 15.5 18.3 13.2', 'M6.5 6.5Q10 8 13.8 6.2'],
    d: [[8.6, 9, .9]],
    o: ['M10 19L9.5 21.5', 'M13.5 19L14 21.5']
  });
  draw('pigeon', 'pigeon, dove, bird, peace, city, messenger, wildlife, animal', {
    b: 'M2.5 7L5 5.5Q6 3 8.5 3Q11.5 3.3 11.5 7L11.8 9Q16 10 18 13L22.5 19L16.5 18Q14 19.5 11 19.5Q5 18.5 5.8 12L5.8 8Z',
    l: ['M9.5 12Q11.5 16.5 19 16.5', 'M6.5 9.5L11 9.8'],
    d: [[8, 5.8, .8]],
    o: ['M9.5 20.5L9.5 22', 'M13 20.5L13 22']
  });
  draw('parrot', 'parrot, macaw, bird, tropical, talk, pet, colourful, animal', {
    b: 'M6.5 8Q6.5 2 12 2Q17.5 2.5 17.5 9Q18 13 16.5 16L19 22.5L15.5 22L13 17.5Q7.5 16.5 7.8 11.5Q6.5 11 6.5 8Z',
    h: ['M7.3 5Q11.5 4.5 11.5 8Q11.3 10.5 9.5 11Q10 8.5 7 8.3Z'],
    d: [[13, 6, .9]],
    l: ['M11.5 12Q15.5 12 15.5 16'],
    o: ['M3 18.5L20 18.5']
  });
  draw('owl', 'owl, night, bird, wise, hoot, forest, nocturnal, animal', {
    b: 'M3.5 2.3L8 4.5Q12 3.6 16 4.5L20.5 2.3Q21.5 6 20.5 9L20.5 14Q20 21.5 12 21.5Q4 21.5 3.5 14L3.5 9Q2.5 6 3.5 2.3Z',
    h: [E(8.3, 10, 3.4), E(15.7, 10, 3.4)],
    d: [[8.3, 10, 1.15], [15.7, 10, 1.15]],
    t: 'M10.5 14L13.5 14L12 17.5Z',
    l: ['M12 14.8L12 16.2']
  });
  draw('eagle', 'eagle, hawk, bird of prey, falcon, freedom, wings, soar, animal', {
    b: 'M12 5Q14.5 4.5 14.5 7.5L14.5 9Q16 6 22.5 3Q23 5 21.5 6.5Q23 8 20.5 9.5Q21.5 11.5 19 12Q19.5 13.5 14.5 14L14.5 16L17 21Q12 19.5 7 21L9.5 16L9.5 14Q4.5 13.5 5 12Q2.5 11.5 3.5 9.5Q1 8 2.5 6.5Q1 5 1.5 3Q8 6 9.5 9L9.5 7.5Q9.5 4.5 12 5Z',
    d: [[10.9, 7.2, .6], [13.1, 7.2, .6]],
    h: ['M11 8.5L13 8.5L12 10.8Z']
  });
  draw('penguin', 'penguin, antarctica, ice, bird, cold, south, wildlife, animal', {
    b: 'M12 2C16.5 2 17.5 6 17.5 9Q21.5 13 21.5 17Q19.5 17.5 18 15Q18 20.5 12 20.5Q6 20.5 6 15Q4.5 17.5 2.5 17Q2.5 13 6.5 9C6.5 6 7.5 2 12 2Z',
    h: ['M12 7Q13 5.5 14.5 6Q16 7 15 10Q16.5 13 15.8 16Q15 18.8 12 18.8Q9 18.8 8.2 16Q7.5 13 9 10Q8 7 9.5 6Q11 5.5 12 7Z'],
    d: [[10.3, 8, .7], [13.7, 8, .7]],
    t: 'M10.8 9.6L13.2 9.6L12 11.4Z',
    o: ['M10 21.5L7.5 22', 'M14 21.5L16.5 22']
  });
  draw('flamingo', 'flamingo, pink, bird, tropical, long legs, wading, beach, animal', {
    b: 'M9.5 13Q9.5 9.5 14.5 9.5Q18.5 9.5 21 14.5Q17 15.5 14 15.5Q9.5 15.5 9.5 13Z',
    x: [E(8, 4.5, 2.2)],
    o: ['M10 5Q11.5 7 9 8.8Q6.5 11 10 12.5', 'M6 4.5L3.5 5.5L3.5 8', 'M13 16.3L13 21.5L11 21.5', 'M16 16L18.5 18.3L15.5 20']
  });
  draw('peacock-bird', 'peacock, bird, feathers, fan, india, colourful, beauty, animal', {
    b: 'M12 2C18.5 2 22.5 7 22.5 13Q22.5 18 18 19L6 19Q1.5 18 1.5 13C1.5 7 5.5 2 12 2Z',
    h: ['M12 8Q14.3 8 14 10.5Q13.8 11.8 13 12.5Q15.5 14.5 15.5 17Q15 19 12 19Q9 19 8.5 17Q8.5 14.5 11 12.5Q10.2 11.8 10 10.5Q9.7 8 12 8Z'],
    d: [[12, 10.2, .6], [12, 5, 1.1], [6.8, 7, 1.1], [17.2, 7, 1.1], [4.8, 11.8, 1.1], [19.2, 11.8, 1.1], [6, 16, 1.1], [18, 16, 1.1]],
    o: ['M10.5 20L10.5 22', 'M13.5 20L13.5 22']
  });
  draw('swan', 'swan, bird, lake, elegant, white, water, grace, animal', {
    b: 'M3 7L6 4.5Q8 1.8 11 3Q13.5 5 11.5 8.5Q8.5 12 10.5 13.5Q13 14 14 12Q17 8.5 22.5 8Q21 11 22 12.5Q21 19 13 19Q5.5 19 5.5 13.5Q6 10.5 8.5 8Q10 6 8.5 5.8Q7.5 5.8 7 7L4.5 8.5Z',
    l: ['M12 15.5Q17 16 19.5 11.5'],
    d: [[8.5, 4.2, .6]],
    o: ['M2 21.5Q4.5 20 7 21.5Q9.5 23 12 21.5Q14.5 20 17 21.5Q19.5 23 22 21.5']
  });
  draw('toucan', 'toucan, bird, beak, tropical, rainforest, jungle, colourful, animal', {
    b: 'M13 3.5Q19 3 19.5 9Q20 13 18.5 16L20 22L16.5 22L14.5 17.5Q10 17 10 12L10 10.5Q5 11 2 13Q1.5 4 13 3.5Z',
    l: ['M10.5 10.2Q11.5 7 10.8 4.2', 'M3 9Q7 7 10.8 7.5'],
    d: [[14.5, 7, 1]],
    h: ['M12.5 10Q15.5 11.5 17.5 10Q17.5 15 14.5 15Q12.3 14 12.5 10Z'],
    o: ['M9 19.5L21 19.5']
  });
  draw('ostrich', 'ostrich, emu, big bird, africa, long neck, run, wildlife, animal', {
    b: 'M3 5L6 3Q7.5 1.5 9 2.5Q10.5 4 9 5.5L9.5 10Q11 8.5 14 8.5Q19 7.5 22 10Q21 11.5 22.5 13Q20 16 14.5 16Q8.5 16 7.8 11.5L7 6L5 6Z',
    d: [[7.5, 3.9, .6]],
    l: ['M12 11.5Q15 14 19 11.5'],
    o: ['M12.5 17L11 19.5L12 22L10 22', 'M16 17L17 19.5L16.5 22L15 22']
  });
  draw('nest', 'nest, bird nest, eggs, home, twigs, spring, hatch, birds', {
    b: 'M2 13L22 13Q21 20.5 12 20.5Q3 20.5 2 13Z',
    l: ['M4 15.5Q10 18 16 14', 'M8 18.5Q15 18 20 15'],
    x: [E(8, 9, 2.6, 3.2), E(16, 9, 2.6, 3.2), E(12, 7, 2.4, 3.4)].slice(0, 2),
    o: ['M11.8 11L12.2 11']
  });
  draw('egg', 'egg, hen egg, oval, breakfast, easter, protein, shell, hatch', {
    b: 'M12 2C16.5 2 20 9.5 20 14Q20 22 12 22Q4 22 4 14C4 9.5 7.5 2 12 2Z',
    l: ['M7.5 13Q8 8 11 5.5']
  });
  draw('fish', 'fish, sea, ocean, aquarium, seafood, swim, water, animal', {
    b: 'M2 12Q6 5 12 5.5Q16 6 18 10L22.5 6.5L22.5 17.5L18 14Q16 18 12 18.5Q6 19 2 12Z',
    d: [[6.5, 10.5, 1.1]],
    l: ['M10 7Q12.5 12 10 17'],
    t: 'M18 10L22.5 6.5L22.5 17.5L18 14Z'
  });
  draw('goldfish', 'goldfish, fish, aquarium, pet, bowl, fancy tail, orange, animal', {
    b: 'M2 13Q3.5 7.5 9 7Q11 3.5 15 4.5Q13.5 6 14 8Q15.5 9.5 16 11Q19 6 22.5 5.5Q20.5 9 21.5 12Q20.5 15 22.5 20Q18 19 16 14Q13.5 18.5 9 18.5Q3.5 18 2 13Z',
    d: [[5.8, 11.5, 1.1]],
    l: ['M9 9.5Q11 12.8 9 16', 'M17.5 12L20 10', 'M17.5 13L20 15.5']
  });
  draw('shark', 'shark, jaws, predator, sea, ocean, fin, danger, animal', {
    b: 'M2.3 13Q6.5 7.5 9.5 8L13 3.8L15 8Q16.5 8.8 17.75 10.5L21 7.25L19.25 12.25L21 17L17.5 14.5Q14.75 16.5 11.75 16.5L9 19.5L8.25 16.25Q4.75 15.75 2.3 13Z',
    d: [[6.5, 12.35, .7]],
    l: ['M10.8 10.8L10.3 13.6', 'M13.6 10.8L13.1 13.6'],
    fat: { l: [] }
  });
  draw('whale', 'whale, ocean, sea, blue whale, spout, giant, mammal, animal', {
    b: 'M2 13Q3 8 9 8Q14 8.5 17 12.5Q19.5 12 19 8.5Q17 8 16.5 5.5Q19 5.5 20.3 7Q21.5 5 23 5Q23 8 21 8.8Q22 14 18 18Q14 21.5 8 20Q2 18.5 2 13Z',
    d: [[6.5, 13, .9]],
    l: ['M2.8 16Q7 16.5 10 15', 'M6 18.2Q10 18.8 14 16.5'],
    o: ['M8 6L8 3.5', 'M8 3.5Q7 1.5 5 3', 'M8 3.5Q9 1.5 11 3']
  });
  draw('dolphin', 'dolphin, porpoise, sea, ocean, jump, marine, mammal, animal', {
    b: 'M1.5 16Q4 14.5 5.5 12.5Q8 7 13 7Q13.5 4 17 3Q16.5 6 18 7.8Q22 11 21 17L23 20.5Q20 20 19 19Q17 21.5 14.5 22Q16 19 17 17Q17.5 13.5 14 13Q11 13 10 14L9.5 18Q7.5 16.5 7.5 14.8Q5 16.5 1.5 16Z',
    d: [[8.5, 11, .65]],
    l: ['M6 13.8Q10 11.5 15 11.5Q18.5 12 19 15']
  });
  draw('octopus', 'octopus, tentacles, sea, ocean, marine, kraken, eight arms, animal', {
    b: 'M12 2Q19 2 19 9Q19 13 17 14.5L7 14.5Q5 13 5 9Q5 2 12 2Z',
    d: [[9.2, 9, 1.1], [14.8, 9, 1.1]],
    o: ['M7.5 15Q7 19.5 2.5 18Q1.5 15.5 3.5 15', 'M10 15.5Q11 21.5 6.5 22', 'M14 15.5Q13 21.5 17.5 22', 'M16.5 15Q17 19.5 21.5 18Q22.5 15.5 20.5 15']
  });
  draw('squid', 'squid, calamari, tentacles, sea, ocean, marine, ink, animal', {
    b: 'M12 1.5L18.5 8.5L15.5 8.5L15.5 14L8.5 14L8.5 8.5L5.5 8.5Z',
    d: [[10.3, 11.5, .9], [13.7, 11.5, .9]],
    o: ['M9.3 14.8Q9 18 6 19.5Q4 20.5 4.5 22', 'M11 15Q11.5 18 10 22', 'M13 15Q12.5 18 14 22', 'M14.7 14.8Q15 18 18 19.5Q20 20.5 19.5 22']
  });
  draw('jellyfish', 'jellyfish, jelly, sea, ocean, marine, sting, float, animal', {
    b: 'M3 12Q3 2.5 12 2.5Q21 2.5 21 12Q18.8 10.5 16.5 12Q14.2 13.5 12 12Q9.8 10.5 7.5 12Q5.2 13.5 3 12Z',
    l: ['M7 7Q8.5 5 11 4.8'],
    o: ['M7 14.5Q5.5 16.5 7 18.5Q8.5 20.5 7 22', 'M12 14.5Q10.5 16.5 12 18.5Q13.5 20.5 12 22', 'M17 14.5Q15.5 16.5 17 18.5Q18.5 20.5 17 22']
  });
  draw('seahorse', 'seahorse, sea, ocean, marine, reef, aquarium, curl, animal', {
    b: 'M2.5 8.5L7.5 6.5Q8.5 2.3 13 2.3Q17.8 2.8 17.3 7.5Q17.2 9 16.2 10Q19.5 13 17.5 15.5Q16 17.5 13.5 17Q10.5 16 12.5 13.8Q13.5 12.5 12 12Q9.5 11 10 9L7.5 9.8L3 10.8Z',
    d: [[12, 6, .9]],
    l: ['M13 10.5L17.5 11.5'],
    o: ['M14 17.5Q11 19.5 13.5 21.3Q17 22.5 17.5 19.8', 'M17.5 4.5L20 3.8', 'M17.8 8L20.5 9']
  });
  draw('starfish', 'starfish, sea star, beach, sea, ocean, reef, shore, animal', {
    b: 'M12 2Q13.5 2 14.3 6L15.3 8.7L21.3 9Q23 10 21 11.8L17.3 14.5L18.8 20Q19 22.5 16.5 21.5L12 18.5L7.5 21.5Q5 22.5 5.2 20L6.7 14.5L3 11.8Q1 10 2.7 9L8.7 8.7L9.7 6Q10.5 2 12 2Z',
    d: [[12, 12.8, 1.1], [12, 8.3, .7], [16.3, 11.3, .7], [14.8, 16.5, .7], [9.2, 16.5, .7], [7.7, 11.3, .7]]
  });
  const claw = 'M5.5 10Q1 9 2 5Q3 2 6.5 2.5L5 5.5L8.5 4Q10 8 5.5 10Z';
  draw('crab', 'crab, seafood, claws, beach, sea, crustacean, cancer, animal', {
    b: E(12, 15, 6.8, 4.8),
    d: [[9.8, 13.5, .9], [14.2, 13.5, .9]],
    x: [claw, mir(claw)],
    o: [...pair('M6 13L4 11'), ...pair('M5.2 16.5L2 17'), ...pair('M7 19L4.5 22'), ...pair('M10 20.5L9 22.3')]
  });
  const pincer = 'M8.5 8Q3.5 8 3.5 4.5Q4 1.8 6.5 1.5L6.3 4.5L9 2.5Q10.5 5.5 8.5 8Z';
  draw('lobster', 'lobster, seafood, claws, crustacean, sea, red, crayfish, animal', {
    b: 'M12 7Q15 7 15 11L14.3 17L17 21.5Q14.5 20.8 12 22.3Q9.5 20.8 7 21.5L9.7 17L9 11Q9 7 12 7Z',
    l: ['M9.5 13.5L14.5 13.5', 'M10 16.5L14 16.5'],
    d: [[10.8, 9.7, .65], [13.2, 9.7, .65]],
    x: [pincer, mir(pincer)],
    o: [...pair('M9 11L6.5 9'), ...pair('M9 13.5L5.5 14'), ...pair('M9.5 15.5L6.5 18')]
  });
  draw('shrimp', 'shrimp, prawn, seafood, crustacean, sea, shellfish, tempura, animal', {
    b: 'M4 8Q6 3.5 13 4Q21 5 21 12Q21 19 13 19.5L12 22.5L9 18L12 14.5L13 15.5Q16.5 15.5 16.5 12Q16 9.5 12 9.5Q7.5 10 5 11Q3 10 4 8Z',
    d: [[7, 7.5, .9]],
    l: ['M11 4.5L11 9.3', 'M15.5 5.5L14 10', 'M20 9.5L16 11.5', 'M19.5 16.5L15.8 14.5'],
    o: ['M3.8 8Q1.5 5 2.5 2', 'M7 12L6.5 14.5', 'M10 11L10 13']
  });
  draw('shell', 'shell, seashell, scallop, beach, sea, pearl, ocean, shore', {
    b: 'M9 18L2.5 9.5Q2 6.5 5 6Q6 3 9 3.8Q12 1.5 15 3.8Q18 3 19 6Q22 6.5 21.5 9.5L15 18L16.5 21.5L7.5 21.5Z',
    l: ['M12 17L12 4.5', 'M10.5 17L6.5 7.5', 'M13.5 17L17.5 7.5']
  });
  draw('clam', 'clam, oyster, pearl, shellfish, sea, seafood, mollusc, treasure', {
    b: 'M2.5 11Q3 2.5 12 2.5Q21 2.5 21.5 11L12 13ZM2.5 15.5L12 14.8L21.5 15.5Q19 21.5 12 21.5Q5 21.5 2.5 15.5Z',
    l: ['M12 11.5L12 4', 'M9 11L6.5 5.5', 'M15 11L17.5 5.5']
  });
  draw('coral', 'coral, reef, sea, ocean, marine, underwater, plant, diving', {
    b: 'M3 21.7Q3 16.8 12 16.8Q21 16.8 21 21.7Z',
    o: ['M12 16L12 2.8', 'M12 13Q5.5 12.5 5.5 7L5.5 5', 'M5.5 9.5Q2.8 9 2.8 7', 'M12 11Q18.5 10.5 18.5 5L18.5 3.5', 'M18.5 7.5Q21.3 7 21.3 5'],
    s: ['M12 7Q8.8 6.5 8.8 3']
  });
  draw('seal', 'seal, sea lion, arctic, ocean, marine, flipper, mammal, animal', {
    b: 'M6 5.5Q7 2.5 10 3Q13.5 3.5 13.5 7Q14 10 17 13Q19.5 16 20.5 18L23 16.5Q23 20 21 21Q18 22 12 21.5L5 21.5L3 22.3L3.5 19.5Q7 18.5 7 15Q6 11 6.5 8.5L3.5 8Q3.5 6 6 5.5Z',
    d: [[9.3, 5.8, .8], [4.8, 6.8, .7]],
    l: ['M11 13Q11 18 15 19'],
    o: ['M5 8.8L2 10', 'M5.5 9.3L4 11.8']
  });
  const wing = 'M10.4 11Q8.5 3 3.8 3Q1.5 3.5 2.4 8Q3 12.5 8 12.5Q3.5 13 3.8 17Q4.5 21.5 8 20.5Q10.4 19 10.4 14Z';
  draw('butterfly', 'butterfly, insect, wings, garden, spring, nature, flutter, bug', {
    b: wing + mir(wing),
    d: [[6, 7.3, 1.4], [18, 7.3, 1.4], [7, 17, 1], [17, 17, 1]],
    o: ['M12 8.5L12 19', ...pair('M11.8 6.5Q11 4 9.3 2.5')]
  });
  draw('bee', 'bee, honey bee, insect, honey, pollen, buzz, bumblebee, bug', {
    b: 'M12 8Q17.5 8 17.5 14.5Q17 20 12 22.5Q7 20 6.5 14.5Q6.5 8 12 8Z',
    l: ['M7 13L17 13', 'M7.3 17L16.7 17'],
    x: [E(12, 5, 2.6, 2.2), rot(E(4.5, 9.5, 3.5, 2.4), 30, 4.5, 9.5), rot(E(19.5, 9.5, 3.5, 2.4), -30, 19.5, 9.5)],
    o: pair('M10.8 3L9.5 1.5')
  });
  draw('ladybug', 'ladybug, ladybird, beetle, insect, spots, luck, garden, bug', {
    b: 'M12 7.5Q20 7.5 20 14.5Q20 22 12 22Q4 22 4 14.5Q4 7.5 12 7.5Z',
    l: ['M12 8L12 21.5'],
    d: [[8, 12, 1.3], [16, 12, 1.3], [8.3, 17.5, 1.3], [15.7, 17.5, 1.3]],
    x: ['M8 6Q8 2.5 12 2.5Q16 2.5 16 6Z'],
    o: pair('M9.5 3L7.5 1.5')
  });
  draw('ant', 'ant, insect, colony, bug, worker, pest, tiny, animal', {
    b: E(5.5, 10.5, 3.4, 3.2) + E(11.3, 12, 1.8, 2) + E(17.8, 13, 4.2, 3.6),
    d: [[4.5, 9.8, .7]],
    o: ['M4.5 7Q4.5 3 1.5 3', 'M7 7.3Q8 4 11 4', 'M10 14L7.5 17L6.5 21', 'M11.5 14.5L12 18L11 21.5', 'M12.8 13.8L16 18L17 21.5']
  });
  draw('spider', 'spider, arachnid, insect, halloween, web, bug, eight legs, crawl', {
    b: E(12, 15, 4.2, 5) + E(12, 7.5, 2.6, 2.2),
    d: [[11, 7.3, .55], [13, 7.3, .55]],
    o: [...pair('M9.5 9L6 7L5 2.5'), ...pair('M8 12L4 10.5L1.8 13'), ...pair('M8 15.5L4 15.5L2.5 19.5'), ...pair('M9 18.5L6.5 20L6.5 22.5')]
  });
  {
    const rays = [0, 60, 120, 180, 240, 300].map(a => rot('M12 12L12 2.3', a)).join('');
    const rings = [4.6, 8.4].flatMap(r => [0, 60, 120, 180, 240, 300].map(a => rot(`M12 ${12 - r}Q${n(12 + r * .3)} ${n(12 - r * .65)} ${n(12 + r * .866)} ${n(12 - r * .5)}`, a)));
    const disk = E(12, 12, 7.5);
    const bars = list => (sharp, w) => list.map(p => ZOOKIT.thick(p, w ? 1.5 : 1.2, sharp)).join('');
    icon({ name: 'spider-web', src: 'own', keys: 'spider web, cobweb, net, halloween, spider, trap, silk, spooky', parts: [
      { tones: ['duotone'], body: disk },
      { tone: 2, line: rays, solid: rays, width: 1.5 },
      { tone: 1, line: (sharp, w) => rings.slice(w ? 6 : 0).join(''), solid: (sharp, w) => bars(rings.slice(w ? 6 : 0))(sharp, w) }
    ] });
  }
  draw('dragonfly', 'dragonfly, insect, wings, pond, fly, summer, nature, bug', {
    b: E(12, 5, 2.6, 2.5),
    x: [...[E(6, 9, 5, 2), E(6.5, 14, 4.5, 1.8)].flatMap((w, i) => [rot(w, i ? -10 : 10, 10.5, i ? 14 : 9), mir(rot(w, i ? -10 : 10, 10.5, i ? 14 : 9))])],
    o: ['M12 8L12 22'],
    d: [[10.8, 4.6, .7], [13.2, 4.6, .7]]
  });
  draw('mosquito', 'mosquito, insect, bite, malaria, dengue, pest, blood, bug', {
    b: E(6.5, 9.5, 2.5, 2.3) + rot(E(15, 15, 6, 2.2), 28, 15, 15),
    x: [rot(E(14, 6.5, 5.5, 2.2), -28, 14, 6.5)],
    d: [[5.8, 9, .7]],
    o: ['M5 11.5L1.8 17', 'M5 8L2.5 5', 'M9.5 11.5L7 16L7.5 21.5', 'M12 14L11 19L13 22', 'M13.5 12L18.5 10.5L21.5 14']
  });
  draw('housefly', 'fly, housefly, insect, pest, bug, buzz, dirt, wings', {
    b: E(12, 14, 3.6, 6.5),
    x: [E(9, 4.8, 2.4), E(15, 4.8, 2.4), rot(E(5.5, 15, 2.8, 6), 35, 5.5, 15), rot(E(18.5, 15, 2.8, 6), -35, 18.5, 15)],
    l: ['M9 13L15 13', 'M9.2 16.5L14.8 16.5'],
    o: [...pair('M9 9.5L5 7.5L3.5 4.5')]
  });
  draw('beetle', 'beetle, bug, insect, scarab, shell, crawl, pest, nature', {
    b: 'M12 8.5Q18 8.5 18 15Q18 22 12 22Q6 22 6 15Q6 8.5 12 8.5Z',
    l: ['M12 9L12 21.5', 'M6.5 12.5L17.5 12.5'],
    x: ['M8.5 7Q8.5 4 12 4Q15.5 4 15.5 7Z'],
    o: [...pair('M10 3.5Q8.5 1 6 2'), ...pair('M6 11L3 8.5'), ...pair('M5.8 15L2 15'), ...pair('M6.8 19L3.5 21.5')]
  });
  draw('caterpillar', 'caterpillar, larva, insect, bug, crawl, leaf, garden, worm', {
    b: 'M2.3 16.5Q2.3 13.5 5.8 13.5Q6.5 10.5 9.8 11Q11.5 8.8 13.8 9.8Q14 4 18 4Q21.7 4 21.7 8.8Q21.7 13 18.5 13.5Q18 18.5 14.2 18Q12.8 20 10.2 18.5Q8 20.5 6 18.8Q2.3 20 2.3 16.5Z',
    l: ['M6 14Q7.8 16 6.2 18.8', 'M10 11.5Q12 15 10.3 18.3', 'M14 10.5Q16 13.5 14.5 17.5'],
    d: [[16.7, 8, .9], [19.7, 8, .9]],
    o: ['M16.5 3.8L15.5 2.3', 'M19.5 3.8L20.8 2.3', 'M6 20L6 21.5', 'M10.5 20L10.5 21.5', 'M15 19.5L15 21.5']
  });
  draw('worm', 'worm, earthworm, soil, garden, bait, crawl, compost, animal', {
    b: 'M3 20Q1.5 14 7 12.5Q11 12 12 14.5Q13.5 16.5 15 14Q15.5 12 15.5 9Q15.5 2.5 19 2.5Q22.5 3 22 8Q21.5 12 20.5 15.5Q18.5 21 13.5 20.5Q10.5 20 9 18Q7 16.8 7 19Q6.5 22.5 4.5 22Z',
    d: [[17.8, 6, .65], [20, 6, .65]],
    l: ['M7 13L8.5 17', 'M15.5 14.5L20 16.5']
  });
  draw('scorpion', 'scorpion, sting, desert, arachnid, venom, scorpio, danger, animal', {
    b: E(11, 16, 4.2, 3.4),
    o: ['M14.5 14.5Q21 13 20 7Q18.5 2 14 4', 'M14 4L14.5 7.5', ...['M8 14L4.5 11', 'M9 19L6.5 22', 'M12 19.5L12 22.3', 'M14.5 18L18 21']],
    x: ['M5 11.5Q1 10.5 1.8 7Q2.5 4.5 5.5 4.5L4.5 7.5L7.5 6.5Q8.5 10 5 11.5Z']
  });
  draw('grasshopper', 'grasshopper, cricket, locust, insect, jump, chirp, grass, bug', {
    b: 'M2 13Q2.5 9.5 6 9.5L15 11Q20 12.5 22.5 16L8 16.5Q3 16.5 2 13Z',
    d: [[4.8, 12, .8]],
    l: ['M8 11L8.5 16', 'M9 13.5L20 15'],
    o: ['M4.5 9Q6 3 11 3', 'M13 15L16 6L19.5 20L21.5 20', 'M8 17.5L7 20.5L5.5 20.5', 'M12 17.5L11.5 20.5L10 20.5']
  });
}
