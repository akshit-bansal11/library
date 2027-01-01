/* Faces: one round head of one size; the features are holes in solid and strong in duo. */
{
  const { n, join, add, Q, D, E, qp, arc, path, band, shape, strong, S, dot, marked, stroke, spot, blob } = kit;
  const head = C(12, 12, 9.25), full = C(12, 12, 10.25);
  const face = (what, keys, ...marks) => add('face-' + what, 'face, emoji, ' + keys, marked(head, full, ...marks));
  const eyes = [spot(8.75, 9.75), spot(15.25, 9.75)];
  const smile = stroke(qp([7.75, 14], [12, 18.75], [16.25, 14]));
  const frown = stroke(qp([8, 16.75], [12, 12.75], [16, 16.75]));
  const flat = stroke([[8.5, 15.25], [15.5, 15.25]]);
  const lid = (x, y) => stroke(qp([x - 1.75, y], [x, y + 1.75], [x + 1.75, y]), 1.5);
  const happyEye = (x, y) => stroke(qp([x - 1.75, y], [x, y - 2.5], [x + 1.75, y]), 1.5);
  const heart = (x, y, r) => `M${x} ${n(y + r)}L${n(x - r)} ${y}C${n(x - r * 1.6)} ${n(y - r * .9)} ${n(x - r * .3)} ${n(y - r * 1.4)} ${x} ${n(y - r * .45)}C${n(x + r * .3)} ${n(y - r * 1.4)} ${n(x + r * 1.6)} ${n(y - r * .9)} ${n(x + r)} ${y}Z`;
  const drop = (x, y, r) => `M${x} ${n(y - r * 2)}Q${n(x + r)} ${n(y - r * .8)} ${n(x + r)} ${y}a${r} ${r} 0 0 1 ${-2 * r} 0Q${n(x - r)} ${n(y - r * .8)} ${x} ${n(y - r * 2)}Z`;

  face('happy', 'happy, smile, smiley, glad, mood, feeling', ...eyes, smile);
  face('laugh', 'laugh, lol, joy, funny, grin, happy', happyEye(8.5, 10), happyEye(15.5, 10),
    blob('M7 13H17C17 20.25 7 20.25 7 13Z'));
  face('wink', 'wink, flirt, joke, playful, smile, mood', spot(8.75, 9.75), happyEye(15.25, 10.25), smile);
  face('neutral', 'neutral, meh, blank, indifferent, plain, mood', ...eyes, flat);
  face('sad', 'sad, unhappy, frown, upset, down, mood', ...eyes, frown);
  face('cry', 'cry, tears, sob, sad, weep, upset', ...eyes, frown, blob(drop(6.75, 15, 1.35)));
  face('angry', 'angry, mad, rage, annoyed, furious, mood', spot(8.75, 11.25), spot(15.25, 11.25),
    stroke([[6.5, 7], [10.5, 8.75]], 1.5), stroke([[17.5, 7], [13.5, 8.75]], 1.5), frown);
  face('surprised', 'surprised, wow, shock, amazed, oh, astonished', spot(8.5, 9), spot(15.5, 9), blob(E(12, 15.5, 2.5, 3)));
  face('love', 'love, heart eyes, adore, crush, like, romance', blob(heart(8.25, 9.75, 2.4)), blob(heart(15.75, 9.75, 2.4)), smile);
  face('cool', 'cool, sunglasses, shades, confident, smile, swag',
    blob('M5.5 8H11.25Q11.25 12.25 8.5 12.25Q5.5 12.25 5.5 8Z'), blob('M12.75 8H18.5Q18.5 12.25 15.5 12.25Q12.75 12.25 12.75 8Z'),
    stroke([[10.75, 8.75], [13.25, 8.75]], 1.25), stroke(qp([8, 15], [12, 18.25], [16, 15])));
  face('sleepy', 'sleepy, tired, sleep, zzz, bored, night', lid(8.25, 11), lid(14.25, 11), blob(C(11.25, 16, 1.75)),
    { line: (s, b) => b ? "" : path([[14.25, 4.75], [17.25, 4.75], [14.75, 7.75], [17.75, 7.75]]), hole: band([[14.25, 4.75], [17.25, 4.75], [14.75, 7.75], [17.75, 7.75]], 1.1) });
  face('sick', 'sick, ill, nausea, unwell, queasy, flu',
    stroke([[6.75, 8], [9.75, 9.75], [6.75, 11.5]], 1.4), stroke([[17.25, 8], [14.25, 9.75], [17.25, 11.5]], 1.4),
    stroke([[7.5, 16.25], [9, 14.75], [11, 16.25], [13, 14.75], [15, 16.25], [16.5, 14.75]], 1.4));
  face('thinking', 'thinking, hmm, wonder, ponder, doubt, consider', spot(8.5, 10.25), spot(15, 10.25),
    stroke(qp([12.5, 7], [15, 4.75], [17.5, 7]), 1.4), stroke([[9.5, 14.25], [14.5, 13.25]]),
    blob(band([[6.5, 17.5], [11.5, 17.5]], 2.5)), blob(band([[7, 17], [7.5, 14]], 2.2)));
  face('confused', 'confused, unsure, puzzled, huh, lost, doubt', ...eyes, stroke([...qp([7.75, 16.5], [9.5, 13], [12, 15.25]), ...qp([12, 15.25], [14.5, 17.5], [16.25, 14]).slice(1)]));
  face('tongue', 'tongue, silly, playful, yum, tease, crazy', ...eyes, stroke([[7.5, 13.75], [16.5, 13.75]]),
    blob('M9.75 14.5H14.25V16.75C14.25 19.75 9.75 19.75 9.75 16.75Z'));
  face('kiss', 'kiss, love, smooch, pucker, flirt, blow', spot(8.75, 9.75), happyEye(15.25, 10.25),
    stroke([...qp([11, 13], [15, 13.75], [11.5, 15.25], 8), ...qp([11.5, 15.25], [15, 16.75], [11, 17.75], 8).slice(1)], 1.5));
  face('mask', 'mask, medical, covid, virus, protection, health', spot(8.75, 8.5), spot(15.25, 8.5),
    blob('M7 12.5Q12 10.75 17 12.5V16Q12 20.5 7 16Z'), stroke([[7.25, 13], [3.5, 11.25]], 1.3), stroke([[16.75, 13], [20.5, 11.25]], 1.3));
  const x = (a, b) => [stroke([[a - 1.5, b - 1.5], [a + 1.5, b + 1.5]], 1.4), stroke([[a + 1.5, b - 1.5], [a - 1.5, b + 1.5]], 1.4)];
  /* The two arms of a cross would cancel each other as one hole, so the solid cross is one outline. */
  const cross = (a, b) => {
    const d = Q([[a - 2.25, b - 1.25], [a - 1.25, b - 2.25], [a, b - 1], [a + 1.25, b - 2.25], [a + 2.25, b - 1.25], [a + 1, b], [a + 2.25, b + 1.25],
      [a + 1.25, b + 2.25], [a, b + 1], [a - 1.25, b + 2.25], [a - 2.25, b + 1.25], [a - 1, b]], .35);
    return { line: path([[a - 1.5, b - 1.5], [a + 1.5, b + 1.5]]) + path([[a + 1.5, b - 1.5], [a - 1.5, b + 1.5]]), hole: d };
  };
  face('dead', 'dead, knocked out, dizzy, x eyes, fail, rip', cross(8.5, 9.5), cross(15.5, 9.5), flat);

  const skull = 'M12 2.75C6.75 2.75 3.25 6.25 3.25 11C3.25 14 4.75 16 7 17V19.75Q7 21.25 8.5 21.25H15.5Q17 21.25 17 19.75V17C19.25 16 20.75 14 20.75 11C20.75 6.25 17.25 2.75 12 2.75Z';
  add('skull', 'skull, death, danger, skeleton, bone, halloween', marked(skull,
    'M12 1.75C6.25 1.75 2.25 5.75 2.25 11C2.25 14.25 3.75 16.5 6 17.75V20Q6 22.25 8.5 22.25H15.5Q18 22.25 18 20V17.75C20.25 16.5 21.75 14.25 21.75 11C21.75 5.75 17.75 1.75 12 1.75Z',
    blob(C(8.25, 11.25, 2.25)), blob(C(15.75, 11.25, 2.25)), blob('M12 13.75L13.5 16.5H10.5Z'),
    stroke([[10.25, 19], [10.25, 21.5]], 1), stroke([[13.75, 19], [13.75, 21.5]], 1)));
  const ghost = (p, f, t) => `M${12 - p} 11C${12 - p} ${t + 3.5} ${8 - p / 3} ${t} 12 ${t}C${16 + p / 3} ${t} ${12 + p} ${t + 3.5} ${12 + p} 11V${f}L${n(12 + p * .67)} ${f - 2.25}L${n(12 + p / 3)} ${f}L12 ${f - 2.25}L${n(12 - p / 3)} ${f}L${n(12 - p * .67)} ${f - 2.25}L${12 - p} ${f}Z`;
  add('ghost', 'ghost, spooky, halloween, spirit, phantom, boo', marked(ghost(8.25, 20.5, 2.75), ghost(9.25, 22, 1.75),
    blob(E(9, 10.25, 1.4, 1.9)), blob(E(15, 10.25, 1.4, 1.9))));
  add('alien', 'alien, ufo, extraterrestrial, space, martian, creature', marked(
    'M12 2.75C17.5 2.75 20.75 6 20.75 10.5C20.75 15.5 15 21.25 12 21.25C9 21.25 3.25 15.5 3.25 10.5C3.25 6 6.5 2.75 12 2.75Z',
    'M12 1.75C18.25 1.75 21.75 5.5 21.75 10.5C21.75 16 15.5 22.25 12 22.25C8.5 22.25 2.25 16 2.25 10.5C2.25 5.5 5.75 1.75 12 1.75Z',
    blob('M6 9.25C9 9 11 11.25 11 14.25C8 14.5 6 12.25 6 9.25Z'), blob('M18 9.25C15 9 13 11.25 13 14.25C16 14.5 18 12.25 18 9.25Z'),
    stroke([[11, 18], [13, 18]], 1.1)));
  /* Clown: head, two tufts of hair, round nose and a wide mouth. */
  const tuft = (x0, s) => `M${x0} 7C${x0 - 3 * s} 5.5 ${x0 - 5 * s} 9 ${x0 - 2.75 * s} 10.75C${x0 - 5.75 * s} 12.5 ${x0 - 3.5 * s} 18 ${x0} 16.5Z`;
  add('clown', 'clown, circus, joker, funny, face, party',
    strong(tuft(6.25, 1) + tuft(17.75, -1)),
    marked(C(12, 12, 6.25), C(12, 12, 7), stroke(qp([7.75, 9], [9, 7.25], [10.25, 9]), 1.3), stroke(qp([13.75, 9], [15, 7.25], [16.25, 9]), 1.3),
      blob(C(12, 12, 1.9)), blob('M7.75 14.5Q12 16.5 16.25 14.5Q15 18 12 18Q9 18 7.75 14.5Z')));
  const poo = 'M13.25 2.5C17 3.75 17.5 7 16 8.25C18.75 8.5 20 11.5 18.25 13.25C21 13.75 22 16.25 21.25 18.25C20.25 21.75 16 21.25 12 21.25C8 21.25 3.75 21.75 2.75 18.25C2 16.25 3 13.75 5.75 13.25C4 11.5 5.25 8.5 8.25 8.25C7.75 6.5 9 5.5 11 5.25C12.75 5 13.75 3.75 13.25 2.5Z';
  add('poop', 'poop, poo, dung, shit, emoji, funny', marked(poo, join(poo, ''),
    blob(C(9, 14.75, 1.5)), blob(C(15, 14.75, 1.5)), stroke(qp([9.5, 18], [12, 19.75], [14.5, 18]), 1.3)),
    { style: 'solid', line: poo, solid: poo, width: 1.25, tone: 1, tones: ['normal'] });
}
