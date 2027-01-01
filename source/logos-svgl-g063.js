/* Work and system logos, svgl group g063. */
{
  const add = (name, keys, parts) => icon({ name, src: 'own', keys, parts });
  const fit = (d, k, cx = 12, cy = 12) => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (m, x, y) => n(12 + (x - cx) * k) + ' ' + n(12 + (y - cy) * k));
  const strong = solid => ({ tone: 2, style: 'solid', tones: ['duotone'], solid });
  const mark = (d, k, tone = 1) => ({ tone, line: fit(d, k), body: fit(d, k), solid: d });

  { /* classroom: three people on a board */
    const people = C(12, 10.18, 1.36) + 'M8.82 14.27C8.82 13.27 10.47 12.46 12 12.46C13.53 12.46 15.18 13.27 15.18 14.27L15.18 15.18L8.82 15.18Z';
    const sides = C(15.63, 11.43, 1.02) + C(8.36, 11.43, 1.02) +
      'M13.36 14.44Q13.4 13.8 14.4 13.4Q15 13.14 15.63 13.14C16.73 13.14 17.91 13.72 17.91 14.44L17.91 15.18L15.9 15.18L15.9 14.2Q15.6 12.9 13.9 12.4L13.36 14.44Z' +
      'M10.64 14.44Q10.6 13.8 9.6 13.4Q9 13.14 8.36 13.14C7.27 13.14 6.09 13.72 6.09 14.44L6.09 15.18L8.1 15.18L8.1 14.2Q8.4 12.9 10.1 12.4L10.64 14.44Z';
    const rim = s => box(4.55, 5.9, 19.45, 18.1, s ? 0 : .6);
    add('google-classroom', 'google classroom, school, teaching, students, education, class', [
      { line: rim, body: rim, solid: s => box(3.8, 5.15, 20.2, 18.85, s ? 0 : 1.2) + people + sides },
      strong(people + sides),
      { tone: 2, style: 'line', fill: people + sides }
    ]);
  }

  { /* colaboratory: the CO loops */
    const c = 'M3.71 7.86C5.77 5.81 9.02 5.57 11.35 7.31L11.43 7.38L9.99 9.85Q9.1 8.97 7.84 8.97Q6.6 9 5.7 9.85C4.52 11.04 4.52 12.96 5.7 14.15Q6.6 15.04 7.84 15.04Q9.1 15.05 9.99 14.15L11.41 16.61L11.31 16.69C8.99 18.41 5.76 18.17 3.71 16.14C1.43 13.85 1.43 10.15 3.71 7.86Z';
    const o = 'M12 7.86Q13.7 6.14 16.14 6.14Q18.6 6.14 20.29 7.86C22.57 10.15 22.57 13.86 20.28 16.14C17.99 18.43 14.28 18.43 12 16.13C9.72 13.85 9.72 10.15 12 7.86ZM14 9.85C12.81 11.03 12.81 12.95 14 14.14C15.19 15.33 17.12 15.33 18.3 14.15C19.49 12.96 19.49 11.04 18.3 9.85C17.1 8.66 15.18 8.66 14 9.85Z';
    add('google-colaboratory', 'colab, google colaboratory, notebook, python, jupyter, machine learning', [mark(c, .93, 2), mark(o, .93)]);
  }

  { /* drive: three sided ribbon */
    const right = 'M22 20.65L13.72 20.65L12 17.7L16.14 10.52Z';
    const low = 'M2 20.65L7.86 10.5L6.14 13.48L9.57 13.48L13.72 20.65Z';
    const top = 'M12 3.34L16.14 10.52L14.43 13.48L6.14 13.48Z';
    const out = 'M12 3.34L22 20.65L2 20.65Z', inner = 'M12 10.52L14.43 14.75L9.57 14.75Z';
    add('google-drive', 'google drive, cloud storage, files, sync, documents, triangle', [
      { style: 'line', line: fit(out, .9) + fit(inner, .9), body: fit(out, .9) + fit(inner, .9) },
      { style: 'line', tone: 2, line: fit('M9.57 14.75L6.2 20.65M14.43 14.75L21 14.75M12 10.52L8.4 4.6', .9) },
      { style: 'solid', solid: right }, { style: 'solid', solid: low }, { style: 'solid', tone: 2, solid: top }
    ]);
  }

  { /* idx: a pixel robot arch of pills */
    const pill = (x, y, X) => box(x, y, X, n(y + 2.86), 1.43);
    const base = [[3.43, 19.14, 13.9], [12.48, 14.86, 16.76], [6.76, 14.86, 11.05]];
    const top = [[6.76, 2, 17.24], [3.43, 6.29, 9.62], [14.38, 6.29, 20.57], [3.43, 10.57, 8.19], [15.81, 10.57, 20.57]];
    const set = rows => rows.map(r => pill(...r)).join('');
    add('google-idx', 'google idx, project idx, cloud ide, development, workspace, firebase studio', [
      { line: set(base), body: set(base), solid: set(base) },
      { tone: 2, line: set(top), body: set(top), solid: set(top) }
    ]);
  }

  { /* gradio: two stacked diamonds */
    const out = dy => `M11.36 ${n(3.45 + dy)}Q12 ${n(3.1 + dy)} 12.64 ${n(3.45 + dy)}L21.36 ${n(8.45 + dy)}Q22.4 ${n(9.55 + dy)} 21.36 ${n(10.66 + dy)}L12.64 ${n(15.66 + dy)}Q12 ${n(16 + dy)} 11.36 ${n(15.66 + dy)}L2.64 ${n(10.66 + dy)}Q1.6 ${n(9.55 + dy)} 2.64 ${n(8.45 + dy)}Z`;
    const hole = dy => `M12 ${n(6.03 + dy)}L5.84 ${n(9.55 + dy)}L12 ${n(13.08 + dy)}L18.15 ${n(9.55 + dy)}Z`;
    add('gradio', 'gradio, machine learning, demo, python, interface, ai apps', [
      { tone: 2, line: fit(out(0), .93), body: fit(out(0), .93), solid: out(0) + hole(0) },
      { style: 'line', line: fit('M3 15.2L12 20.4L21 15.2', .93) },
      { style: 'solid', solid: 'M2.64 13.34L5.9 11.5L8.2 12.8L5.84 14.45L12 17.97L18.15 14.45L15.8 12.8L18.1 11.5L21.36 13.34Q22.4 14.45 21.36 15.55L12.64 20.55Q12 20.9 11.36 20.55L2.64 15.55Q1.6 14.45 2.64 13.34Z' }
    ]);
  }

  { /* grafana: flaming gear with a spiral */
    const out = 'M21.17 10.83Q21.1 9.9 20.46 8.3Q19.9 7.1 18.97 6.26C19.25 5.14 18.63 4.17 18.63 4.17C17.55 4.1 16.87 4.51 16.62 4.69Q15.5 4.25 14.6 4.13C14.13 2.63 12.79 2 12.79 2C11.28 2.95 11 4.29 11 4.29Q10 4.6 9.38 5.02Q8.2 4.6 6.9 5.15Q6.9 6.4 6.6 7Q5.6 7.9 5.15 9.1Q3.8 9.6 3.05 10.6Q3.7 11.8 4 12.3Q3.9 13.6 4.2 14.7Q3.3 15.6 2.9 16.9Q4 17.6 5.2 17.8Q6 19.2 7.2 20.1Q7.1 21.2 7.5 22Q9 21.9 9.9 21.3Q11.6 21.9 13.4 21.7';
    const curl = 'M13.4 21.7Q17.9 21 20.2 17.2Q21.6 14.6 21.17 10.83M21.17 10.83Q20.3 11.9 18.6 12.1Q18.4 8.4 14.9 7.2Q11.2 6.2 8.8 8.8Q6.8 11.3 7.9 14.3Q9.2 17.2 12.3 17.2Q15.2 16.9 15.7 14.3Q15.9 12 14 11.2Q11.9 10.8 11.3 12.6Q11.2 14.2 12.9 14.5';
    const solid = out + 'Q17.9 21 20.2 17.2Q21.6 14.6 21.17 10.83Q20.3 11.9 18.6 12.1Q18.4 8.4 14.9 7.2Q11.2 6.2 8.8 8.8Q6.8 11.3 7.9 14.3Q9.2 17.2 12.3 17.2Q15.2 16.9 15.7 14.3Q15.9 12 14 11.2Q11.9 10.8 11.3 12.6Q11.2 14.2 12.9 14.5Q12 15.4 10.8 14.6Q9.4 13.2 10 11.3Q11.2 9.2 13.8 9.4Q17.2 10 17.6 13.4Q17.6 17.4 14 18.9Q10 20.2 7.2 17.3Q4.8 14.2 6 10.6Q7.6 6.8 11.6 5.9Q16 5.2 19.2 7.8Q20.8 9.3 21.17 10.83Z';
    add('grafana', 'grafana, dashboards, monitoring, observability, metrics, charts', [
      { style: 'line', line: fit(out + curl.slice(10), .93), body: fit(out + 'Q17.9 21 20.2 17.2Q21.6 14.6 21.17 10.83Z', .93) },
      { style: 'solid', solid },
      strong('M12.79 2C12.79 2 14.13 2.63 14.6 4.13Q15.5 4.25 16.62 4.69C16.87 4.51 17.55 4.1 18.63 4.17C18.63 4.17 19.25 5.14 18.97 6.26Q19.9 7.1 20.46 8.3Q21.1 9.9 21.17 10.83Q20.8 9.3 19.2 7.8Q16 5.2 11.6 5.9L11 4.29C11 4.29 11.28 2.95 12.79 2Z')
    ]);
  }
}
