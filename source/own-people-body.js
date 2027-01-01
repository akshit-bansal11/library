/* Body and health: the textbook view of each part and tool. */
{
  const { join, add, R, E, D, qp, path, band, S, dot, stroke, spot, blob, marked, shape, strong } = kit;
  const v = (...p) => stroke(p, 1.2);
  const cv = (a, c, b, w = 1.2) => stroke(qp(a, c, b), w);
  /* One piece with inner marks: solid is the outline grown by its own edge with the marks cut out. */
  const item = (name, keys, d, marks = [], ...extra) => {
    const holes = join(...marks.map(m => m.hole));
    add(name, keys,
      { line: d, body: d, tone: 1 }, { style: 'solid', solid: join(d, holes), tone: 1 }, { style: 'solid', solid: d, width: 1.5, tone: 1 },
      marks.map(m => m.line ? { line: m.line, tone: 2 } : m.fill ? { style: 'line', fill: m.fill, tone: 2 } : null),
      marks.length ? { style: 'solid', tone: 2, tones: ['duotone'], solid: holes } : null, extra);
  };
  const more = d => [{ line: d, body: d, solid: d, tone: 2 }, { style: 'solid', solid: d, width: 1.5, tone: 2 }];
  const cross = (x, y, a, w) => `M${x - w} ${y - a}H${x + w}V${y - w}H${x + a}V${y + w}H${x + w}V${y + a}H${x - w}V${y + w}H${x - a}V${y - w}H${x - w}Z`;

  item('ear', 'ear, hearing, listen, sound, body, anatomy',
    'M6.25 9C6.25 5 9 2.75 12.25 2.75S18 5 18 9C18 13 14.5 13.5 14.25 17C14 19.75 12.5 21.25 10.5 21.25C8.25 21.25 6.75 19.5 7.25 17.25L6.25 13Z',
    [stroke([...qp([9.75, 9.5], [9.75, 6.5], [12.25, 6.5]), ...qp([12.25, 6.5], [15, 6.5], [14.5, 9.75]).slice(1), ...qp([14.5, 9.75], [13.75, 11.5], [11.5, 13]).slice(1)], 1.2)]);
  item('nose', 'nose, smell, sniff, face, body, anatomy',
    'M10 2.75H13.5Q14 9 17 13.5Q20.5 15 19.75 18Q19 20.5 16.25 19.75Q14.5 21.5 12 21.25Q9.5 21.5 7.75 19.75Q5 20.5 4.25 18Q3.5 15 7 13.5Q10 9 10 2.75Z',
    [cv([6.75, 17.5], [8.5, 16], [10.25, 18]), cv([17.25, 17.5], [15.5, 16], [13.75, 18])]);
  const lips = 'M2.5 12Q6 6.5 9.25 6.75Q11 7 12 8.5Q13 7 14.75 6.75Q18 6.5 21.5 12Q17.5 18.75 12 18.75T2.5 12Z';
  item('lips', 'lips, kiss, mouth, lipstick, beauty, body', lips, [stroke([...qp([3.5, 12], [8, 13], [12, 11.75]), ...qp([12, 11.75], [16, 13], [20.5, 12]).slice(1)], 1.2)]);
  item('mouth', 'mouth, open, teeth, speak, body, anatomy', 'M2.75 8.5Q7 5.5 12 7Q17 5.5 21.25 8.5C20.5 15 16.5 19.5 12 19.5S3.5 15 2.75 8.5Z',
    [blob('M5.5 9.5Q12 8.25 18.5 9.5L17.75 11.5H6.25Z'), blob('M8 16.25Q12 12.75 16 16.25Q12 18.5 8 16.25Z')]);
  item('tooth', 'tooth, dentist, dental, teeth, molar, health',
    'M12 5Q14.5 2.5 17.25 3.25C20.5 4.25 20.5 8.5 19 11.5C17.75 14 18.25 21.25 16 21.25S14.75 15 12 15S10.25 21.25 8 21.25S6.25 14 5 11.5C3.5 8.5 3.5 4.25 6.75 3.25Q9.5 2.5 12 5Z',
    [cv([8.5, 6.5], [10.5, 8.25], [13.5, 7.5])]);
  item('tongue', 'tongue, taste, lick, mouth, body, playful', 'M5.5 6.5H18.5V13C18.5 18 15.5 21.25 12 21.25S5.5 18 5.5 13Z',
    [v([12, 7], [12, 15.5])], S('M2.75 6Q7.5 2 12 4.5Q16.5 2 21.25 6', 2, 2.25));
  item('brain', 'brain, mind, think, intelligence, neurology, anatomy',
    'M12 4Q14.5 2 16.75 4.25Q20 4.25 20.25 7.75Q22.5 10 21 13Q22 16.5 18.75 17.75Q17.5 21 14.5 20Q13 21.5 12 20Q11 21.5 9.5 20Q6.5 21 5.25 17.75Q2 16.5 3 13Q1.5 10 3.75 7.75Q4 4.25 7.25 4.25Q9.5 2 12 4Z',
    [v([12, 4.5], [12, 19.5]), cv([7, 8.5], [10, 8], [9.5, 11.5]), cv([17, 8.5], [14, 8], [14.5, 11.5]), cv([6, 15], [8, 12.5], [12, 14.5]), cv([18, 15], [16, 12.5], [12, 14.5])]);
  item('heart-organ', 'heart, organ, cardiology, anatomy, cardiac, health',
    'M9 8C11 6 13 6.5 14 7.5C17.5 6.5 20 9 19.75 12.5C19.5 17 15 21 12.5 21.5C8 20 4.25 16 4.25 12C4.25 8.5 6.75 7 9 8Z',
    [cv([9.5, 9.5], [14, 11], [13.5, 18])], S('M8.5 7.5V2.75M13 7V4.5Q13 3 15.5 3.5M17.5 8.25V4.5', 2, 2.25));
  add('lungs', 'lungs, breathing, respiratory, organ, anatomy, health',
    ['M9.5 8.5Q10 6.5 8 7C5 8 2.75 14 2.75 18.5Q2.75 21.5 5.5 20.75L9.25 19.5Q10 19 9.75 18Z', 'M14.5 8.5Q14 6.5 16 7C19 8 21.25 14 21.25 18.5Q21.25 21.5 18.5 20.75L14.75 19.5Q14 19 14.25 18Z']
      .map(d => [{ line: d, body: d, solid: d, tone: 1 }, { style: 'solid', solid: d, width: 1.5, tone: 1 }]),
    S('M12 2.75V9.5L9.75 12M12 9.5L14.25 12', 2, 1.75));
  item('stomach', 'stomach, digestion, belly, organ, gastric, anatomy',
    'M9 2.75H13V7.5Q15 5 18 6.5Q21.5 8.75 20.5 13.5Q19 20 12 20Q8.5 20 7.5 21.5H3.75Q4 15.5 10 15.75Q13 15.75 11 12Q9 9 9 6Z', [cv([12.5, 17], [17.5, 16], [17.75, 11])]);
  item('liver', 'liver, organ, anatomy, detox, hepatology, health',
    'M2.75 9Q5 5 11 5.5L19.5 6.25Q22 7 21 9.5Q18 14.5 12.5 14.5Q10 15 9 17.5Q7 20 5 18.5Q2 14 2.75 9Z', [cv([12.5, 6], [11, 10], [12.5, 14])]);
  item('kidney', 'kidney, organ, renal, anatomy, urology, health',
    'M13 2.75C17.5 2.75 20.5 7 20.5 12S17.5 21.25 13 21.25C9.5 21.25 7.5 19 8.25 16.5Q9 14.75 11 14Q12.5 12 11 10Q9 9.25 8.25 7.5C7.5 5 9.5 2.75 13 2.75Z',
    [cv([16, 6.5], [18, 9], [17.5, 12.5])], S('M9.5 11Q6 11.5 5.5 14.5V21.25', 2, 1.75));
  {
    const bone = 'M7.25 2.75Q8.75 2 12 3.25Q15.25 2 16.75 2.75Q18 5 15.5 7Q14.25 8 14 10H10Q9.75 8 8.5 7Q6 5 7.25 2.75Z';
    const low = 'M10 14H14Q14.25 16 15.5 17Q18 19 16.75 21.25Q15.25 22 12 20.75Q8.75 22 7.25 21.25Q6 19 8.5 17Q9.75 16 10 14Z';
    add('bone-joint', 'bone, joint, knee, orthopedic, skeleton, anatomy', shape(bone), strong(low),
      { style: 'solid', solid: bone, width: 1, tone: 1 }, { style: 'solid', solid: low, width: 1, tone: 2 });
  }
  add('spine', 'spine, backbone, vertebrae, chiropractor, posture, anatomy',
    [[12.5, 3.75], [10.5, 9.25], [10.5, 14.75], [12.5, 20.25]].map(([x, y], i) => [
      { line: R(x - 3.25, y - 1.25, x + 2.25, y + 1.25, 1), body: R(x - 3.25, y - 1.25, x + 2.25, y + 1.25, 1), solid: R(x - 4, y - 1.6, x + 3, y + 1.6, 1.25), tone: i % 2 ? 2 : 1 },
      { line: `M${x + 3.75} ${y}H${x + 5.5}`, solid: `M${x + 3.5} ${y}H${x + 6}`, width: 1.75, tone: 2 }]), { tones: ['duotone'], body: R(7.5, 3, 15, 21, 2), solid: R(7.5, 3, 12, 21, 1) });
  add('skeleton-body', 'skeleton, bones, body, anatomy, x-ray, halloween',
    shape(C(12, 5, 2.75), C(12, 5, 3.5) + C(10.9, 4.75, .8) + C(13.1, 4.75, .8)),
    S('M12 9.5V16M8 11H16M8.5 14H15.5', 2, 1.75), S('M7.5 11L5.25 17M16.5 11L18.75 17M10 21.5L10.75 17.5H13.25L14 21.5', 1, 1.75));
  item('foot', 'foot, feet, sole, footprint, podiatry, body',
    'M10 9C14 8.5 17.5 10.5 17 13.5C16.5 15.5 15.25 16 15.75 18.25Q16.25 21.5 12.5 21.5Q9 21.5 8.5 18L6.75 13C6 10.5 7.5 9.25 10 9Z', [],
    dot(C(8, 5, 2)), dot(C(12, 4.25, 1.4)), dot(C(15.25, 5, 1.25)), dot(C(17.75, 6.75, 1.15)), dot(C(19.5, 9.25, 1.05)));
  item('hair', 'hair, hairstyle, salon, haircut, beauty, wig',
    'M12 2.75C18.5 2.75 20 8 19.75 12C19.5 16 20.5 19 21.25 20.5Q17 22 15 19Q17 15 16 11.5Q12 10.5 10.5 7.5Q9.5 10.5 8 11.5Q7 15 9 19Q7 22 2.75 20.5C3.5 19 4.5 16 4.25 12C4 8 5.5 2.75 12 2.75Z',
    [cv([6.5, 12], [6, 16], [6.75, 19]), cv([17.5, 12], [18, 16], [17.25, 19])]);
  {
    const arc = (r, a, b) => path(kit.arc(12, 13, r, a, b));
    add('fingerprint', 'fingerprint, biometric, identity, touch, unlock, security',
      { tones: ['duotone'], body: E(12, 12.5, 9.5, 10), solid: E(12, 12.5, 9.5, 10) },
      S(arc(9.25, 165, 375), 2, 1.75), S(arc(6, 130, 390), 2, 1.75), S(arc(2.75, 150, 360) + 'V19', 2, 1.75), S('M12 13V17Q12 20 10 21.5', 2, 1.75));
  }
  add('dna', 'dna, genetics, gene, helix, biology, science',
    S('M6.5 2.75C6.5 8 17.5 8.5 17.5 12S6.5 16 6.5 21.25', 2, 2.25), S('M17.5 2.75C17.5 8 6.5 8.5 6.5 12S17.5 16 17.5 21.25', 1, 2.25),
    S('M8.5 4.5H15.5M9 19.5H15', 1, 1.5), { tones: ['duotone'], body: R(5, 2.5, 19, 21.5, 4) });
  const drop = 'M12 2.5Q19.5 11 19.5 14.75A7.5 7 0 0 1 4.5 14.75Q4.5 11 12 2.5Z';
  item('blood-drop', 'blood, drop, donate, donation, medical, health', drop, [cv([8, 14.5], [8.25, 18], [11.75, 18.5], 1.4)]);
  item('blood-type', 'blood type, group, donor, transfusion, medical, a positive', drop,
    [stroke([[8, 18], [10.5, 11.5], [13, 18]], 1.2), v([9, 15.75], [12, 15.75]), v([14, 14], [17, 14]), v([15.5, 12.5], [15.5, 15.5])]);
  add('blood-pressure', 'blood pressure, monitor, gauge, hypertension, doctor, health',
    shape(C(10, 10, 7.25), C(10, 10, 8) + band([[10, 10], [13, 7]], 1.6)()), { line: 'M10 10L13 7', tone: 2 }, dot(C(10, 10, 1.25)),
    S('M10 17.5Q10 21.25 14 21.25H16', 1, 1.75), strong(E(19, 18.5, 2.5, 3.25), E(19, 18.5, 3, 3.75)));
  add('pulse', 'pulse, heartbeat, ecg, vital, activity, health',
    { body: R(2.25, 3.5, 21.75, 20.5, 4), tones: ['duotone'], solid: R(2.25, 3.5, 21.75, 20.5, 4) },
    S('M2.75 12H7L9.5 6L13.5 18L16.25 10.5L17.5 12H21.25', 2, 2.25));
  {
    const a = 'M4 14.5L9.25 9.25L14.75 14.75L9.5 20Q6.75 22.5 4 20T4 14.5Z', b = 'M9.25 9.25L14.5 4Q17.25 1.5 20 4T20 9.5L14.75 14.75Z';
    add('pill', 'pill, capsule, medicine, drug, medication, pharmacy', shape(a), strong(b), { style: 'solid', solid: a, width: 1, tone: 1 },
      { style: 'solid', solid: b, width: 1, tone: 2 });
  }
  add('pills', 'pills, tablets, medicine, medication, drugs, pharmacy',
    marked(C(8.25, 8.25, 5.5), C(8.25, 8.25, 6.25), stroke([[4.5, 12], [12, 4.5]], 1.2)),
    marked(C(15.75, 15.75, 5.5), C(15.75, 15.75, 6.25), stroke([[12, 15.75], [19.5, 15.75]], 1.2)));
  item('pill-bottle', 'pill bottle, prescription, medicine, pharmacy, vitamins, container',
    'M6 7.5H18V19Q18 21.5 15.5 21.5H8.5Q6 21.5 6 19Z', [blob(cross(12, 14.5, 3, 1.1))], more(R(5, 2.75, 19, 6, 1)(false)));
  add('syringe', 'syringe, injection, needle, shot, vaccine, medical',
    shape('M6.25 14.25L14 6.5L17.5 10L9.75 17.75H6.25Z'), S('M6.75 17.25L2.75 21.25', 1, 1.75),
    S('M12.75 5.25L18.75 11.25M15.75 8.25L20.25 3.75M18 2.25L21.75 6', 2, 2), { line: 'M9.5 11L11.25 12.75M12 8.5L13.75 10.25', tone: 2 });
  item('vaccine', 'vaccine, vial, vaccination, immunisation, dose, medicine', 'M6.5 8Q6.5 6.5 9 6.5H15Q17.5 6.5 17.5 8V19.5Q17.5 21.5 15.5 21.5H8.5Q6.5 21.5 6.5 19.5Z',
    [blob(cross(12, 14, 3, 1.1))], more(R(8.5, 2.5, 15.5, 5, .75)(false)));
  add('stethoscope', 'stethoscope, doctor, medical, heart, checkup, health',
    S('M4.5 3H6.5V8.5A4.25 4.25 0 0 0 15 8.5V3H13M10.75 12.75V16A4.75 4.75 0 0 0 20 16V13.5', 1, 2),
    strong(C(20, 11.25, 2), C(20, 11.25, 2.5)));
  item('thermometer-medical', 'thermometer, fever, temperature, sick, digital, medical',
    'M15.5 3.25Q17 2 18.75 3.25T20.75 5.5Q22 7 20.75 8.5L11 18.25Q8.5 20.75 5.75 18.25T5.75 13Z', [blob('M13 8.25L15.75 11L12.75 14L10 11.25Z')],
    S('M6 18L2.75 21.25', 2, 2));
  {
    const d = 'M3.75 14.25L14.25 3.75Q17 1.25 20 4T20.25 9.75L9.75 20.25Q7 22.75 4 20T3.75 14.25Z';
    item('bandage', 'bandage, plaster, band aid, wound, first aid, heal', d,
      [blob('M12 7.75L16.25 12L12 16.25L7.75 12Z'), spot(16.5, 5, .6), spot(19, 7.5, .6), spot(5, 16.5, .6), spot(7.5, 19, .6)]);
  }
  item('first-aid', 'first aid, kit, emergency, medical, box, safety', R(2.75, 7, 21.25, 20.5, 2.5)(false),
    [blob(cross(12, 13.75, 4, 1.4))], S('M8.5 6.5V4.5Q8.5 3.25 10 3.25H14Q15.5 3.25 15.5 4.5V6.5', 2, 2));
  {
    const d = cross(12, 12, 9, 3.25);
    add('medical-cross', 'medical, cross, hospital, health, pharmacy, emergency', { line: d, body: d, solid: d, tone: 1 },
      { style: 'solid', solid: d, width: 1.25, tone: 1 }, { style: 'solid', tone: 2, tones: ['duotone'], solid: cross(12, 12, 5.5, 1.25) });
  }
  item('x-ray', 'x-ray, radiology, scan, ribs, chest, imaging', R(3.25, 2.75, 20.75, 21.25, 2.5)(false),
    [v([12, 6], [12, 18]), cv([12, 8.5], [7, 7.5], [6.5, 11]), cv([12, 8.5], [17, 7.5], [17.5, 11]), cv([12, 12.75], [7, 11.75], [6.5, 15.5]), cv([12, 12.75], [17, 11.75], [17.5, 15.5])]);
  add('microscope', 'microscope, science, lab, research, biology, zoom',
    S('M11 8.5Q18.5 9 18.5 14.5T13 20M6.5 16H14', 1, 2.25), S('M3.75 21.25H20.25', 2, 2.25),
    strong('M7 4.25L10.5 2.75L13.75 10.5L10.25 12Z'), S('M12.25 11.5L13 13.25', 2, 2));
  item('test-tube', 'test tube, lab, experiment, science, sample, chemistry',
    'M8 3H16V17.5Q16 21.5 12 21.5T8 17.5Z', [v([8, 12], [16, 12]), spot(11, 15.5, .9), spot(13, 18, .7)], S('M6.5 3H17.5', 2, 2));
  add('petri-dish', 'petri dish, culture, lab, bacteria, biology, sample',
    marked(E(12, 12, 9.5, 9.5), C(12, 12, 10.25), { line: C(12, 12, 6.75), hole: C(12, 12, 7.25) + C(12, 12, 6) }, spot(10, 10, 1.75), spot(14.5, 13.5, 1.25), spot(9.75, 14.5, .9)));
  add('crutch', 'crutch, crutches, injury, walking aid, disability, recovery',
    S('M7.5 3H16.5', 2, 2.75), S('M8.75 3.5L10.5 14V17H13.5V14L15.25 3.5M9.75 9.5H14.25', 1, 1.75), S('M12 17V21.25', 2, 2.25),
    { tones: ['duotone'], body: 'M8.75 3.5H15.25L13.5 14H10.5Z' });
  item('prosthesis', 'prosthesis, artificial leg, amputee, limb, accessibility, medical',
    'M7.5 2.75H16.5L15 9.5H9Z', [], strong(C(12, 11.5, 2), C(12, 11.5, 2.5)), S('M12 13.5V18.5', 1, 2.25),
    strong('M10 18.5H14Q15 19.75 19 20V21.5H9Z'));
  {
    const l = C(6.5, 13.5, 4), r = C(17.5, 13.5, 4);
    add('glasses', 'glasses, spectacles, eyewear, vision, optician, read',
      [l, r].map(d => [{ line: d, body: d, solid: d + '', width: 2.5, tone: 2 }]), S('M10.5 13Q12 11 13.5 13M2.5 13.25L4.5 6.5H6.5M21.5 13.25L19.5 6.5H17.5', 1, 1.75));
  }
  add('contact-lens', 'contact lens, eye, vision, optician, optometry, eyewear',
    shape('M2.75 10Q3.5 19.5 12 19.5T21.25 10Q17 13 12 13T2.75 10Z'), { line: E(12, 10, 9.25, 3), tone: 2 },
    { style: 'solid', tone: 2, solid: E(12, 9.25, 10, 3) + E(12, 9.25, 6.5, 1.25) });
  add('hearing-aid', 'hearing aid, deaf, ear, audio, accessibility, device',
    shape('M8 5Q11.5 2 14.5 5Q17 8 15 13L12.5 18.5Q11 21 9 19.5Q7.75 18 9 15.5Q10.5 12 9 10Q6.5 7.5 8 5Z'),
    S('M14.5 5Q19.5 5 19.5 11V15', 2, 1.75), dot(C(19.5, 17, 2.25)), dot(C(11.75, 7, 1.25)));
  item('mask-medical', 'face mask, surgical, medical, protection, covid, hygiene',
    'M6 7.5Q12 5 18 7.5V15Q14 19.5 12 19.5T6 15Z', [v([8.5, 10.5], [15.5, 10.5]), v([8.5, 14], [15.5, 14])],
    S('M6 8.5Q2.5 8 2.5 11.5T6 14.5M18 8.5Q21.5 8 21.5 11.5T18 14.5', 2, 1.5));
  {
    const spikes = kit.arc(12, 12, 1, 0, 315, 7);
    add('virus', 'virus, covid, germ, infection, pathogen, disease',
      shape(C(12, 12, 5.25), C(12, 12, 6) + C(10.25, 10.5, 1.25) + C(14, 13.5, 1)), dot(C(10.25, 10.5, 1.25)), dot(C(14, 13.5, 1)),
      spikes.map(([x, y]) => { const ux = x - 12, uy = y - 12; return [
        S(path([[12 + ux * 6, 12 + uy * 6], [12 + ux * 8.5, 12 + uy * 8.5]]), 1, 1.75), dot(C(+(12 + ux * 9).toFixed(3), +(12 + uy * 9).toFixed(3), 1.2))]; }));
  }
  item('bacteria', 'bacteria, germ, microbe, bacillus, biology, infection',
    'M13.5 4.5Q17 2 19.5 4.5T19.5 10.5L10.5 19.5Q7 22 4.5 19.5T4.5 13.5Z', [spot(9.5, 15.5, 1.1), spot(12.5, 10.5, 1), spot(16, 8, 1.1)],
    S('M8 10L5.5 8.5M11 7L9.5 3.5M17 13.5L20.5 14.5M14 16.5L15.5 20', 2, 1.5));
  add('hospital-bed', 'hospital bed, patient, ward, inpatient, clinic, sick',
    S('M2.75 6V20.5M21.25 12V20.5M2.75 16.5H21.25', 2, 2.25), shape(C(7, 11, 2), C(7, 11, 2.5)),
    shape('M11 10H17.5Q19.75 10 19.75 12.25V13.75H11Z'));
  {
    const van = 'M2 7H13.5V9H17.25L22 13.5V17.5H2Z';
    const star = 'M6.75 9H8.75V11L10.5 10L11.5 11.75L9.75 12.75L11.5 13.75L10.5 15.5L8.75 14.5V16.5H6.75V14.5L5 15.5L4 13.75L5.75 12.75L4 11.75L5 10L6.75 11Z';
    add('ambulance-star', 'ambulance, emergency, star of life, paramedic, rescue, vehicle',
      marked(van, van, { fill: star, hole: star }),
      [6.5, 17.5].map(x => strong(C(x, 18.25, 2), C(x, 18.25, 2.5))));
  }
  item('weight-scale', 'weight, scale, bathroom, diet, body, kilograms', R(3.25, 3.25, 20.75, 20.75, 4)(false),
    [{ line: 'M6.5 11C6.5 4 17.5 4 17.5 11ZM12 11L14.5 7.5', hole: join('M6.5 11C6.5 4 17.5 4 17.5 11Z', band([[12, 11], [14.5, 7.5]], 1.3)) },
      blob('M7 15.5Q7 13.5 8.75 13.5T10.5 15.5L10 18H7.5ZM13.5 15.5Q13.5 13.5 15.25 13.5T17 15.5L16.5 18H14Z')]);
  add('sleep', 'sleep, rest, night, bed, zzz, nap',
    S('M2.75 8V20.5M21.25 20.5V16.5M2.75 16.5H21.25', 2, 2.25), shape(C(7, 12.25, 2.25), C(7, 12.25, 2.75)),
    shape('M11 11H18Q21.25 11 21.25 14.25H11Z'), S('M13 3H16.5L13 7H16.5M17.75 2.75H20L17.75 5.75H20', 2, 1.25));
  add('yoga', 'yoga, lotus, pose, stretch, wellness, exercise',
    shape(C(12, 4.75, 2.25), C(12, 4.75, 2.75)), S('M12 9V15', 2, 3), S('M12 10L8 12L4.5 16M12 10L16 12L19.5 16', 1, 2),
    S('M3.5 20.5Q8 16.5 15 19.5M20.5 20.5Q16 16.5 9 19.5', 2, 2.25));
  add('meditation', 'meditation, mindfulness, calm, zen, relax, peace',
    shape(C(12, 8, 2.5), C(12, 8, 3)), shape('M12 12.5Q16.5 12.5 16.75 17.5H7.25Q7.5 12.5 12 12.5Z'),
    S('M3 20Q12 17.5 21 20', 2, 2.5), S('M4 11Q2.5 7 5 4M20 11Q21.5 7 19 4', 2, 1.5));
}
