{
  const add = (name, keys, ...parts) => icon({ name, src: 'own', keys, parts: parts.flat() });
  const disc = (name, keys, mark, extra = []) => add(name, keys,
    { line: C(12, 12, 9.25), body: C(12, 12, 9.25) }, { fill: mark, style: 'line', tone: 2 },
    { style: 'solid', solid: C(12, 12, 10) + mark }, { style: 'solid', tones: ['duotone'], solid: mark, tone: 2 }, extra);

  { /* Hexagon speech bubble with bottom-right tail and three linked nodes. */
    const outerS = s => P([[12, 2], [19.9, 6.56], [19.9, 15.68], [14.82, 18.61, .5], [14.82, 21.87, 0], [4.1, 15.68], [4.1, 6.56]], s ? 0 : 1.15);
    const outerL = s => P([[12, 2.92], [19, 6.96], [19, 15.04], [14.5, 17.64, .45], [14.5, 20.52, 0], [5, 15.04], [5, 6.96]], s ? 0 : 1);
    const dots = C(10.1, 8.45, 1.3) + C(15.15, 11.45, 1.3) + C(10.1, 14.45, 1.3);
    const bars = (_, b) => L([10.1, 8.45], [15.15, 11.45]) + L([10.1, 14.45], b ? [12.1, 13.26] : [12.5, 13.02]);
    const innerS = 'M10.92 9.4A1.25 1.25 0 1 1 11.32 8.72L14.33 10.5A1.25 1.25 0 1 1 13.93 11.18ZM11.32 14.18A1.25 1.25 0 1 1 10.92 13.5L12.47 12.58L13.26 13.02Z';
    add('deepl', 'deepl, translate, translator, translation, language, writing, ai, hexagon',
      { line: outerL, body: outerL },
      { fill: dots, style: 'line', tone: 2 },
      { line: bars, free: true, style: 'line', tone: 2 },
      { style: 'solid', solid: s => outerS(s) + innerS },
      { style: 'solid', tones: ['duotone'], solid: innerS, tone: 2 });
  }

  { /* Stepped chat-bot frame with bottom-left tail and two pill eyes. */
    const outerS = s => s
      ? 'M17.4 4.35H18.75V5.7L20.65 7.65H22V12.4H20.65L18.75 14.35V17H8.05L5.25 19.6V14.35L3.35 12.4H2V7.65H3.35L5.25 5.7V4.35Z'
      : 'M17.4 4.35A1.35 1.35 0 0 1 18.75 5.7C18.8 6.45 19.4 6.8 19.6 7C19.85 7.25 20.15 7.65 20.65 7.65A1.35 1.35 0 0 1 22 9V12.4A1.35 1.35 0 0 1 20.65 13.75C20.15 13.75 19.85 14.15 19.6 14.4C19.4 14.6 18.8 14.95 18.75 15.65A1.35 1.35 0 0 1 17.4 17H8.05L6.1 19.45C5.75 19.85 5.25 19.6 5.25 19.1V15.65C5.2 14.95 4.6 14.6 4.4 14.4C4.15 14.15 3.85 13.75 3.35 13.75A1.35 1.35 0 0 1 2 12.4V9A1.35 1.35 0 0 1 3.35 7.65C3.85 7.65 4.15 7.25 4.4 7C4.6 6.8 5.2 6.45 5.25 5.7A1.35 1.35 0 0 1 6.6 4.35Z';
    const winS = s => s
      ? P([[6.6, 7.05], [17.4, 7.05], [19.3, 8.95], [19.3, 12.45], [17.4, 14.35], [6.6, 14.35], [4.7, 12.45], [4.7, 8.95]])
      : box(4.7, 7.05, 19.3, 14.35, 1.95);
    const frameL = s => P([[6.6, 5.7], [17.4, 5.7], [20.65, 9], [20.65, 12.4], [17.4, 15.7], [7.9, 15.7], [5.3, 18.2, 0], [5.3, 14.35], [3.35, 12.4], [3.35, 9]], s ? 0 : 1.1);
    const eyesS = box(7.65, 8.65, 10.35, 12.75, 1.35) + box(13.65, 8.65, 16.35, 12.75, 1.35);
    const eyesL = L([9, 9.7], [9, 11.7]) + L([15, 9.7], [15, 11.7]);
    add('poe', 'poe, quora, chatbot, assistant, chat, bot, ai, llm',
      { line: frameL, body: frameL },
      { line: eyesL, free: true, tone: 2 },
      { style: 'solid', solid: s => outerS(s) + winS(s) + eyesS },
      { style: 'solid', tones: ['duotone'], solid: eyesS, tone: 2 });
  }

  { /* Symmetric cat-head mascot with two round ears, tilted eyes and nose. */
    const outerS = 'M12 3.35C10.7 3.35 9.5 3.55 8.5 3.9C7.8 3 6.5 2.8 5.2 2.8C3.4 2.8 2 4.7 2 6.55C2 7.75 2.65 8.7 3.4 9.2C2.9 10.2 2.6 11.3 2.55 12.3C2 18.4 7.3 21.2 12 21.2C16.7 21.2 22 18.4 21.45 12.3C21.4 11.3 21.1 10.2 20.6 9.2C21.35 8.7 22 7.75 22 6.55C22 4.7 20.6 2.8 18.8 2.8C17.5 2.8 16.2 3 15.5 3.9C14.5 3.55 13.3 3.35 12 3.35Z';
    const innerS = 'M12 5.15C8.2 5.15 5 7.6 4.35 12.3C3.7 17 8.2 19.45 12 19.45C15.8 19.45 20.3 17 19.65 12.3C19 7.6 15.8 5.15 12 5.15Z';
    const headL = 'M12 4.1C10.7 4.1 9.6 4.3 8.6 4.6C7.9 3.75 6.7 3.55 5.4 3.55C3.8 3.55 2.75 5.2 2.75 6.8C2.75 7.9 3.3 8.75 4 9.2C3.55 10.1 3.3 11.2 3.25 12.2C2.7 17.8 7.6 20.45 12 20.45C16.4 20.45 21.3 17.8 20.75 12.2C20.7 11.2 20.45 10.1 20 9.2C20.7 8.75 21.25 7.9 21.25 6.8C21.25 5.2 20.2 3.55 18.6 3.55C17.3 3.55 16.1 3.75 15.4 4.6C14.4 4.3 13.3 4.1 12 4.1Z';
    const eyesS = 'M8.3 9.5C6.8 9.5 5.9 11.35 5.9 13.15C5.9 14.95 6.5 15.6 7.9 15.95C9.3 16.3 10.65 14.5 10.65 12.7C10.65 10.9 9.75 9.5 8.3 9.5Z' +
      'M8.65 10.85C9.45 10.85 9.6 11.45 9.6 12.25C9.6 13.05 9.1 13.65 8.3 13.65C7.6 13.65 7.3 13.1 7.35 12.25C7.4 11.3 7.85 10.85 8.65 10.85Z' +
      'M15.7 9.5C17.2 9.5 18.1 11.35 18.1 13.15C18.1 14.95 17.5 15.6 16.1 15.95C14.7 16.3 13.35 14.5 13.35 12.7C13.35 10.9 14.25 9.5 15.7 9.5Z' +
      'M15.35 10.85C14.55 10.85 14.4 11.45 14.4 12.25C14.4 13.05 14.9 13.65 15.7 13.65C16.4 13.65 16.7 13.1 16.65 12.25C16.6 11.3 16.15 10.85 15.35 10.85Z';
    const eyesL = 'M8.3 10.1C7.2 10.1 6.55 11.3 6.55 12.7C6.55 14.1 7.15 14.9 8.15 14.9C9.2 14.9 10.05 13.7 10.05 12.3C10.05 11 9.4 10.1 8.3 10.1Z' +
      'M15.7 10.1C16.8 10.1 17.45 11.3 17.45 12.7C17.45 14.1 16.85 14.9 15.85 14.9C14.8 14.9 13.95 13.7 13.95 12.3C13.95 11 14.6 10.1 15.7 10.1Z';
    const noseS = s => P([[10.7, 15.35], [13.3, 15.35], [12, 17.3]], s ? 0 : .55);
    const noseL = s => P([[10.8, 15.5], [13.2, 15.5], [12, 17.1]], s ? 0 : .45);
    add('monica', 'monica, assistant, chatbot, extension, copilot, chat, ai, mascot',
      { line: headL, body: headL },
      { line: eyesL, tone: 2 },
      { fill: noseL, style: 'line', tone: 2 },
      { style: 'solid', solid: s => outerS + innerS + eyesS + noseS(s) },
      { style: 'solid', tones: ['duotone'], solid: s => eyesS + noseS(s), tone: 2 });
  }

  { /* Circular badge with bottom-left corner and inner G arrow. */
    const badgeS = s => s ? 'M12 22H2V12A10 10 0 1 1 12 22Z' : 'M12 22H2.7Q2 22 2 21.3V12A10 10 0 1 1 12 22Z';
    const badgeL = s => s ? 'M12 21.25H2.75V12A9.25 9.25 0 1 1 12 21.25Z' : 'M12 21.25H3.35Q2.75 21.25 2.75 20.65V12A9.25 9.25 0 1 1 12 21.25Z';
    const gS = 'M14.3 11.05L13.2 12.95H17.01A5.1 5.1 0 1 1 15.77 8.57L16.77 6.88A7 7 0 1 0 18.94 11.05Z';
    const gL = 'M15.96 8.04A5.6 5.6 0 1 0 17.6 12H13.3';
    add('grammarly', 'grammarly, grammar, writing, spelling, proofread, editor, assistant, ai',
      { line: badgeL, body: badgeL },
      { line: gL, free: true, tone: 2 },
      { style: 'solid', solid: s => badgeS(s) + gS },
      { style: 'solid', tones: ['duotone'], solid: gS, tone: 2 });
  }

  { /* Geometric lowercase p with top-left angled flag. */
    const outerS = s => s
      ? 'M8.15 15.34V22H5.1V5.8L3.65 4.65L5.6 2.25L7.75 4A7.5 7.5 0 1 1 8.15 15.34Z'
      : 'M8.15 15.34V21.65Q8.15 22 7.8 22H5.45Q5.1 22 5.1 21.65V5.8L3.92 4.87Q3.65 4.65 3.87 4.38L5.38 2.52Q5.6 2.25 5.87 2.47L7.75 4A7.5 7.5 0 1 1 8.15 15.34Z';
    const holeS = C(12.85, 9.5, 4.7);
    const bowlS = 'M8.5 3.39A7.5 7.5 0 1 1 8.5 15.61V11.28A4.7 4.7 0 1 0 8.5 7.72Z';
    const stemS = s => s
      ? 'M8.55 3.36V7.6A4.7 4.7 0 0 0 8.55 11.4V15.64A7.5 7.5 0 0 1 8.15 15.34V22H5.1V5.8L3.65 4.65L5.6 2.25L7.75 4A7.5 7.5 0 0 1 8.55 3.36Z'
      : 'M8.55 3.36V7.6A4.7 4.7 0 0 0 8.55 11.4V15.64A7.5 7.5 0 0 1 8.15 15.34V21.65Q8.15 22 7.8 22H5.45Q5.1 22 5.1 21.65V5.8L3.92 4.87Q3.65 4.65 3.87 4.38L5.38 2.52Q5.6 2.25 5.87 2.47L7.75 4A7.5 7.5 0 0 1 8.55 3.36Z';
    const bowlL = C(12.85, 9.5, 6.1);
    const stemL = L([6.75, 21.25], [6.75, 9.5]) + L([8.03, 5.76], [5.4, 3.65]);
    add('phind', 'phind, search, coding, developer, answers, engine, ai, assistant',
      { line: bowlL, body: bowlL },
      { line: stemL, free: true, tone: 2 },
      { style: 'solid', tones: ['normal'], solid: s => outerS(s) + holeS },
      { style: 'solid', tones: ['duotone'], solid: bowlS },
      { style: 'solid', tones: ['duotone'], solid: stemS, tone: 2 });
  }

  { /* Disc cut by a left dash, bottom-left L and upper-right ring. */
    const markS = s => box(4.2, 10.8, 7.15, 12.1, s ? 0 : .25) +
      P([[8.65, 10.8], [9.95, 10.8], [9.95, 15.85], [12.75, 15.85], [12.75, 17.15], [8.65, 17.15]], s ? 0 : .25) +
      C(14.9, 10.1, 3.15) + C(14.9, 10.1, 1.95);
    const markL = s => box(5.1, 10.9, 7.7, 12, s ? 0 : .2) +
      P([[9, 10.9], [10.1, 10.9], [10.1, 15.4], [12.6, 15.4], [12.6, 16.5], [9, 16.5]], s ? 0 : .2) +
      C(14.6, 10.25, 2.8) + C(14.6, 10.25, 1.7);
    add('lovart', 'lovart, design, art, image, creative, generator, studio, ai',
      { line: C(12, 12, 9.25), body: C(12, 12, 9.25) },
      { fill: markL, style: 'line', tone: 2 },
      { style: 'solid', solid: s => C(12, 12, 10) + markS(s) },
      { style: 'solid', tones: ['duotone'], solid: markS, tone: 2 });
  }

  { /* Slanted F-wing, vertical bar and bottom-right dot. */
    const wingS = s => s
      ? 'M5.75 4.9H10.95V9.4H10.5A2.75 2.75 0 0 0 7.75 12.15V19.1H2V15Z'
      : 'M6.85 4.9H10.05Q10.95 4.9 10.95 5.8V8.95Q10.95 9.4 10.5 9.4A2.75 2.75 0 0 0 7.75 12.15V18.2Q7.75 19.1 6.85 19.1H2.9Q2 19.1 2 18.2V15.9Q2 15 2.31 14.16L5.44 5.74Q5.75 4.9 6.85 4.9Z';
    const wingL = s => s
      ? 'M6 5.65H10.3V8.65H9.1A2 2 0 0 0 7.1 10.65V18.35H2.75V15Z'
      : 'M6.7 5.65H9.6Q10.3 5.65 10.3 6.35V7.95Q10.3 8.65 9.6 8.65H9.1A2 2 0 0 0 7.1 10.65V17.65Q7.1 18.35 6.4 18.35H3.45Q2.75 18.35 2.75 17.65V15.65Q2.75 15 3 14.33L5.75 6.32Q6 5.65 6.7 5.65Z';
    const barS = s => box(11.95, 4.9, 16.05, 19.1, s ? 0 : .9);
    const barL = s => box(12.8, 5.65, 15.4, 18.35, s ? 0 : .55);
    const dotS = C(19.55, 16.75, 2.45);
    const dotL = C(19.6, 16.75, 1.65);
    add('flowith', 'flowith, canvas, workflow, agent, workspace, notes, ai, assistant',
      { line: (s, b) => b ? '' : wingL(s), body: (s, b) => b ? '' : wingL(s) },
      { line: (s, b) => b ? '' : barL(s) + dotL, tone: 2 },
      { style: 'line', tones: ['normal'], fill: (s, b) => b ? wingS(s) + barS(s) + dotS : '' },
      { style: 'line', tones: ['duotone'], body: (s, b) => b ? wingS(s) : '' },
      { style: 'line', tones: ['duotone'], fill: (s, b) => b ? barS(s) + dotS : '', tone: 2 },
      { style: 'solid', solid: wingS },
      { style: 'solid', solid: s => barS(s) + dotS, tone: 2 });
  }
}
