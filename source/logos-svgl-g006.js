/* Adobe product marks redrawn from review/ref/geometry on the 24-unit grid. */
{
  const tile = (round = 0) => box(2, 2.25, 22, 21.75, round);
  /* Photoshop Elements: a six-blade aperture inside a tilted camera frame. */
  {
    const frame = 'M9.61 5.88L18.2 10.63Q18.7 10.9 18.3 11.63L13.67 19.27Q13.3 19.85 12.36 19.63L4.58 15.28Q3.9 14.95 4.23 14L8.77 6.35Q9.05 5.88 9.61 5.88Z M9.61 6.55L4.9 14.45L12.83 19.08L17.7 11.15Z';
    const aperture = 'M11.1 13.65L12.09 15.47Q13.48 14.62 13.87 13.65Z M11.23 11.8L10.32 10.13Q8.95 11.04 8.65 11.78Z M10.32 13.21L9.39 14.84Q10.49 15.55 11.64 15.51Z M12.08 12.32L13.01 10.71Q11.89 10.03 10.8 10.06Z M10.38 12.24L8.5 12.24Q8.45 13.7 9.08 14.49Z M12 13.22L13.9 13.22Q13.94 11.6 13.3 11.03Z';
    const mark = frame + ' ' + aperture;
    const bg = box(2, 2.25, 22, 21.75);
    icon({ name: 'photoshop-elements', src: 'own', keys: 'photoshop, elements, camera, aperture, frame, adobe, photo, editor, logo, brand, company, icon, symbol', parts: [
      { line: bg, body: bg, solid: bg + mark },
      { tone: 2, tones: ['duotone'], style: 'solid', solid: mark },
      { tone: 2, style: 'line', fill: aperture },
      { line: 'M9.61 6.22L17.7 10.63Q18.38 11.05 17.91 11.46L13.38 19.11Q13.05 19.58 12.53 19.34L4.75 14.99Q4.24 14.68 4.52 14.17L9.06 6.52Q9.25 6.18 9.61 6.22Z', body: 'M9.61 6.22L17.7 10.63Q18.38 11.05 17.91 11.46L13.38 19.11Q13.05 19.58 12.53 19.34L4.75 14.99Q4.24 14.68 4.52 14.17L9.06 6.52Q9.25 6.18 9.61 6.22Z', solid: '' }
    ] });
  }

  /* Photoshop Express: Ps lettering cut through the diamond mark. */
  {
    const diamond = 'M12 3.94L19.71 11.14Q20.18 12 19.71 12.86L12.86 19.71Q12 20.18 11.14 19.71L4.29 12.86Q3.82 12 4.29 11.14L11.14 4.29Q12 3.82 12 3.94Z M12 5.2L5.45 11.74Q5.2 12 5.45 12.26L11.74 18.55Q12 18.8 12.26 18.55L18.55 12.26Q18.8 12 18.55 11.74L12.26 5.45Q12 5.2 12 5.2Z';
    const ps = 'M7.8 16.3V7.4H9.8Q13.2 7.4 13.2 10.15Q13.2 12.95 9.85 12.95H9.1V16.3Z M9.1 8.65V11.75H9.85Q11.75 11.75 11.75 10.2Q11.75 8.65 9.8 8.65Z M17.9 10.7Q16.5 10.05 15.35 10.65Q14.3 11.2 15.6 11.72L16.7 12.15Q18.65 12.9 17.85 14.45Q17.1 15.9 13.85 15.2V13.95Q15.2 14.55 16.3 14.2Q17.15 13.9 16.15 13.48L15.1 13.05Q12.95 12.1 14.15 10.55Q15.3 9.05 17.9 9.5Z';
    const bg = tile(3.55);
    const mark = diamond + ' ' + ps;
    icon({ name: 'photoshop-express', src: 'own', keys: 'photoshop, express, ps, photo, diamond, editor, adobe, app, logo, brand, company, icon, symbol', parts: [
      { line: bg, body: bg, solid: bg + mark },
      { tone: 2, tones: ['duotone'], style: 'solid', solid: mark },
      { tone: 2, style: 'line', fill: ps }
    ] });
  }

  /* Portfolio: compact Pf wordmark. */
  {
    const pf = 'M6.75 16.1V7.25H9.45Q13.1 7.25 13.1 10.25Q13.1 13.25 9.45 13.25H8.55V16.1Z M8.55 8.85V11.65H9.35Q11.25 11.65 11.25 10.25Q11.25 8.85 9.35 8.85Z M14.8 16.1V10.95H13.95V9.35H14.8V8.9Q14.8 6.4 17.2 6.4Q17.65 6.4 18 6.5V8.05Q16.55 7.7 16.55 9.1V9.35H17.85V10.95H16.55V16.1Z';
    const bg = tile(3.55);
    icon({ name: 'portfolio', src: 'own', keys: 'portfolio, adobe, pf, photography, creative, work, gallery, app, logo, brand, company, icon, symbol', parts: [
      { line: bg, body: bg, solid: bg + pf },
      { tone: 2, tones: ['duotone'], style: 'solid', solid: pf },
      { tone: 2, style: 'line', fill: pf }
    ] });
  }

  /* Premiere: Pr product lettering. */
  {
    const pr = 'M5.35 16.05V7.25H8.05Q11.72 7.25 11.72 10.22Q11.72 13.2 8.05 13.2H7.17V16.05Z M7.17 8.85V11.6H7.98Q9.88 11.6 9.88 10.22Q9.88 8.85 7.98 8.85Z M13.15 16.05V11.4Q13.15 10.2 13.02 9.35H14.7L14.82 10.45Q15.55 9.15 17.2 9.2V11.12Q15 10.85 15 12.15V16.05Z';
    const bg = tile(3.55);
    icon({ name: 'premiere', src: 'own', keys: 'premiere, adobe, pr, video, editing, film, creative, app, logo, brand, company, icon, symbol', parts: [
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
    icon({ name: 'premiere-elements', src: 'own', keys: 'premiere, elements, video, play, screen, editing, adobe, app, logo, brand, company, icon, symbol', parts: [
      { line: bg, body: bg, solid: bg + mark },
      { tone: 2, tones: ['duotone'], style: 'solid', solid: mark },
      { tone: 2, style: 'line', fill: play },
      { line: 'M8.2 4.35Q8.7 3.8 9.35 4.2L19.65 10.15Q20.25 10.5 19.85 11.2L14.05 20.15Q13.65 20.75 12.95 20.35L4.2 15.35Q3.55 15 3.95 14.3Z', body: 'M8.2 4.35Q8.7 3.8 9.35 4.2L19.65 10.15Q20.25 10.5 19.85 11.2L14.05 20.15Q13.65 20.75 12.95 20.35L4.2 15.35Q3.55 15 3.95 14.3Z', solid: '' }
    ] });
  }

  /* Premiere Rush: Ru wordmark on its blue rounded tile. */
  {
    const ru = 'M5.35 16.05V7.25H8.2Q11.72 7.25 11.72 10.2Q11.72 11.75 10.15 12.35L12.45 16.05H10.35L8.3 12.85H7.17V16.05Z M7.17 8.85V11.25H8.15Q9.88 11.25 9.88 10.2Q9.88 8.85 8.15 8.85Z M13 9.35H14.85V13.45Q14.85 14.55 15.9 14.55Q16.5 14.55 16.95 14.15V9.35H18.8V14.55Q18.8 15.4 18.87 16.05H17.25L17.1 15.35Q16.35 16.2 15.1 16.2Q13 16.2 13 13.7Z';
    const bg = tile(3.55);
    icon({ name: 'premiere-rush', src: 'own', keys: 'premiere, rush, adobe, ru, video, editing, creative, app, logo, brand, company, icon, symbol', parts: [
      { line: bg, body: bg, solid: bg + ru },
      { tone: 2, tones: ['duotone'], style: 'solid', solid: ru },
      { tone: 2, style: 'line', fill: ru }
    ] });
  }
}
