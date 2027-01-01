/* Adobe product marks redrawn from review/ref/geometry on the 24-unit grid. */
{
  const tile = (round = 0) => box(2, 2.25, 22, 21.75, round);
  /* Photoshop Elements: a six-blade aperture inside a tilted camera frame. */
  {
    const frame = 'M9.61 5.88L18.2 10.63Q18.7 10.9 18.3 11.63L13.67 19.27Q13.3 19.85 12.36 19.63L4.58 15.28Q3.9 14.95 4.23 14L8.77 6.35Q9.05 5.88 9.61 5.88Z M9.61 6.55L4.9 14.45L12.83 19.08L17.7 11.15Z';
    const aperture = 'M11.1 13.65L12.09 15.47Q13.48 14.62 13.87 13.65Z M11.23 11.8L10.32 10.13Q8.95 11.04 8.65 11.78Z M10.32 13.21L9.39 14.84Q10.49 15.55 11.64 15.51Z M12.08 12.32L13.01 10.71Q11.89 10.03 10.8 10.06Z M10.38 12.24L8.5 12.24Q8.45 13.7 9.08 14.49Z M12 13.22L13.9 13.22Q13.94 11.6 13.3 11.03Z';
    const mark = frame + ' ' + aperture;
    const bg = box(2, 2.25, 22, 21.75);
    
  }

  /* Photoshop Express: Ps lettering cut through the diamond mark. */
  {
    const diamond = 'M12 3.94L19.71 11.14Q20.18 12 19.71 12.86L12.86 19.71Q12 20.18 11.14 19.71L4.29 12.86Q3.82 12 4.29 11.14L11.14 4.29Q12 3.82 12 3.94Z M12 5.2L5.45 11.74Q5.2 12 5.45 12.26L11.74 18.55Q12 18.8 12.26 18.55L18.55 12.26Q18.8 12 18.55 11.74L12.26 5.45Q12 5.2 12 5.2Z';
    const ps = 'M8.7 14.9V8.9H10.1Q12.3 8.9 12.3 10.8Q12.3 12.6 10.1 12.6H9.6V14.9Z M9.6 9.7V11.8H10.1Q11.4 11.8 11.4 10.8Q11.4 9.7 10.1 9.7Z M15.4 11.1Q14.4 10.7 13.7 11.1Q13 11.5 13.9 11.8L14.6 12.1Q15.9 12.6 15.4 13.6Q14.9 14.6 12.8 14.1V13.3Q13.7 13.7 14.4 13.5Q15 13.3 14.3 13L13.6 12.7Q12.2 12.1 13 11.1Q13.7 10.3 15.4 10.6Z';
    const bg = tile(3.55);
    const mark = diamond + ' ' + ps;
    icon({ name: 'photoshop-express', src: 'own', keys: 'photoshop, express, ps, photo, diamond, editor, adobe, app', parts: [
      { line: bg, body: bg, solid: bg + mark },
      { tone: 2, tones: ['duotone'], style: 'solid', solid: mark },
      { tone: 2, style: 'line', fill: ps }
    ] });
  }

  /* Portfolio: compact Pf wordmark. */
  {
    const pf = 'M6.75 16.1V7.25H9.45Q13.1 7.25 13.1 10.25Q13.1 13.25 9.45 13.25H8.55V16.1Z M8.55 8.85V11.65H9.35Q11.25 11.65 11.25 10.25Q11.25 8.85 9.35 8.85Z M14.8 16.1V10.95H13.95V9.35H14.8V8.9Q14.8 6.4 17.2 6.4Q17.65 6.4 18 6.5V8.05Q16.55 7.7 16.55 9.1V9.35H17.85V10.95H16.55V16.1Z';
    const bg = tile(3.55);
    icon({ name: 'portfolio', src: 'own', keys: 'portfolio, adobe, pf, photography, creative, work, gallery, app', parts: [
      { line: bg, body: bg, solid: bg + pf },
      { tone: 2, tones: ['duotone'], style: 'solid', solid: pf },
      { tone: 2, style: 'line', fill: pf }
    ] });
  }

  /* Premiere: Pr product lettering. */
  {
    const pr = 'M5.35 16.05V7.25H8.05Q11.72 7.25 11.72 10.22Q11.72 13.2 8.05 13.2H7.17V16.05Z M7.17 8.85V11.6H7.98Q9.88 11.6 9.88 10.22Q9.88 8.85 7.98 8.85Z M13.15 16.05V11.4Q13.15 10.2 13.02 9.35H14.7L14.82 10.45Q15.55 9.15 17.2 9.2V11.12Q15 10.85 15 12.15V16.05Z';
    const bg = tile(3.55);
    icon({ name: 'premiere', src: 'own', keys: 'premiere, adobe, pr, video, editing, film, creative, app', parts: [
      { line: bg, body: bg, solid: bg + pr },
      { tone: 2, tones: ['duotone'], style: 'solid', solid: pr },
      { tone: 2, style: 'line', fill: pr }
    ] });
  }

  /* Premiere Elements: square tile, tilted outlined screen and play disc. */
  {
    const screen = 'M8.2 3.95Q8.7 3.4 9.4 3.8L19.9 9.85Q20.55 10.2 20.1 11L14.15 20.25Q13.7 20.9 12.85 20.4L3.9 15.25Q3.25 14.9 3.7 14.1Z M8.85 5.25L5 14.2L13.1 18.9L18.75 10.65Z';
    const play = 'M11.2 9.88A2.88 2.88 0 1 0 11.2 15.64A2.88 2.88 0 1 0 11.2 9.88Z M9.92 11.41Q9.92 11.12 10.23 11.23L12.77 12.61Q13.05 12.76 12.77 12.95L10.23 14.32Q9.92 14.48 9.92 14.15Z';
    const bg = box(2, 2.25, 22, 21.75);
    const mark = screen + ' ' + play;
    
  }

  /* Premiere Rush: Ru wordmark on its blue rounded tile. */
  {
    const ru = 'M5.35 16.05V7.25H8.2Q11.72 7.25 11.72 10.2Q11.72 11.75 10.15 12.35L12.45 16.05H10.35L8.3 12.85H7.17V16.05Z M7.17 8.85V11.25H8.15Q9.88 11.25 9.88 10.2Q9.88 8.85 8.15 8.85Z M13 9.35H14.85V13.45Q14.85 14.55 15.9 14.55Q16.5 14.55 16.95 14.15V9.35H18.8V14.55Q18.8 15.4 18.87 16.05H17.25L17.1 15.35Q16.35 16.2 15.1 16.2Q13 16.2 13 13.7Z';
    const bg = tile(3.55);
    icon({ name: 'premiere-rush', src: 'own', keys: 'premiere, rush, adobe, ru, video, editing, creative, app', parts: [
      { line: bg, body: bg, solid: bg + ru },
      { tone: 2, tones: ['duotone'], style: 'solid', solid: ru },
      { tone: 2, style: 'line', fill: ru }
    ] });
  }
}

{
  const tile = box(2, 2.25, 22, 21.75), line = box(2.75, 3, 21.25, 21);
  const frame = P([[9,4.8],[19.4,10.8],[13.4,20],[4,14.8]], 1), inner = P([[9.4,6],[18,11],[13,18.6],[5.3,14.3]], .6);
  const mark = C(11.5,12.4,2.7) + 'M10.7 11L13.2 12.4L10.7 13.8Z';
  icon({ name: 'premiere-elements', src: 'own', keys: 'premiere, elements, video, play, screen, editing, adobe, app', parts: [
    { line, body: line },
    { style: 'line', line: frame, tone: 2 }, { style: 'line', fill: mark, tone: 2 },
    { style: 'solid', tones: ['normal'], solid: tile + frame + inner + mark },
    { style: 'solid', tones: ['duotone'], solid: tile },
    { style: 'solid', tones: ['duotone'], tone: 2, solid: frame + inner + mark }
  ] });
}

{
  const tile = box(2, 2.25, 22, 21.75), line = box(2.75, 3, 21.25, 21);
  const frame = P([[9,4.8],[19.4,10.8],[13.4,20],[4,14.8]], 1), inner = P([[9.4,6],[18,11],[13,18.6],[5.3,14.3]], .6);
  const mark = 'M11.4 9.4L14.2 11V14L11.4 15.6L8.6 14V11ZM11.4 11.2L10 12V13.1L11.4 13.9L12.8 13.1V12Z';
  icon({ name: 'photoshop-elements', src: 'own', keys: 'photoshop, elements, camera, aperture, frame, adobe, photo, editor', parts: [
    { line, body: line },
    { style: 'line', line: frame, tone: 2 }, { style: 'line', fill: mark, tone: 2 },
    { style: 'solid', tones: ['normal'], solid: tile + frame + inner + mark },
    { style: 'solid', tones: ['duotone'], solid: tile },
    { style: 'solid', tones: ['duotone'], tone: 2, solid: frame + inner + mark }
  ] });
}
