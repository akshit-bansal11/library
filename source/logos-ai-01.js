{
  /* Cline: rounded robot head with top antenna bulb, side ears, and two pill eyes. */
  {
    const pill = (x, y, Y, r) => `M${x - r} ${y + r}A${r} ${r} 0 0 1 ${x + r} ${y + r}V${Y - r}A${r} ${r} 0 0 1 ${x - r} ${Y - r}Z`;
    const headSolid = 'M9.94 5.33A2.3 2.3 0 1 1 14.06 5.33H16.1A4.15 4.15 0 0 1 20.25 9.48V10.9L21.45 13.25Q21.68 13.65 21.45 14.05L20.25 16.4V17.85A4.15 4.15 0 0 1 16.1 22H7.9A4.15 4.15 0 0 1 3.75 17.85V16.4L2.55 14.05Q2.32 13.65 2.55 13.25L3.75 10.9V9.48A4.15 4.15 0 0 1 7.9 5.33Z';
    const eyesSolid = pill(9, 10, 17.2, 1.85) + pill(15, 10, 17.2, 1.85);
    const headLine = 'M10.13 5.8A2.1 2.1 0 1 1 13.87 5.8H15.9A3.85 3.85 0 0 1 19.75 9.65V11.15L20.85 13.15Q21.05 13.53 20.85 13.9L19.75 15.9V17.4A3.85 3.85 0 0 1 15.9 21.25H8.1A3.85 3.85 0 0 1 4.25 17.4V15.9L3.15 13.9Q2.95 13.53 3.15 13.15L4.25 11.15V9.65A3.85 3.85 0 0 1 8.1 5.8Z';
    const eyesLine = pill(9, 10.3, 16.7, 1.45) + pill(15, 10.3, 16.7, 1.45);
    const eyesBold = pill(9, 10.1, 16.9, 1.65) + pill(15, 10.1, 16.9, 1.65);
    icon({
      name: 'cline', src: 'own',
      keys: 'cline, ai, coding, assistant, ide, robot, agent, code',
      parts: [
        { line: headLine, body: headLine },
        { line: (s, b) => b ? '' : eyesLine, fill: (s, b) => b ? eyesBold : '', style: 'line', tone: 2 },
        { style: 'solid', tones: ['normal'], solid: headSolid + eyesSolid },
        { style: 'solid', tones: ['duotone'], solid: headSolid + eyesSolid },
        { style: 'solid', tones: ['duotone'], solid: eyesSolid, tone: 2 }
      ]
    });
  }

  /* Trae: stepped rectangular frame with bottom-left notch and two right-looking diamond eyes. */
  {
    const frameSolid = s => P([[2, 4.92], [22, 4.92], [22, 19.08], [4.92, 19.08], [4.92, 16.17], [2, 16.17]], s ? 0 : .4);
    const holeSolid = s => box(4.92, 7.83, 19.08, 16.17, s ? 0 : .25);
    const eyesSolid = s => P([[7.84, 12], [9.92, 9.92], [12, 12], [9.92, 14.08]], s ? 0 : .25) +
      P([[13.67, 12], [15.75, 9.92], [17.83, 12], [15.75, 14.08]], s ? 0 : .25);
    const frameLine = s => P([[3.45, 6.2], [20.55, 6.2], [20.55, 17.8], [5.2, 17.8], [5.2, 16.15], [3.45, 16.15]], s ? 0 : .25);
    const eyesLine = s => P([[7.8, 12], [9.8, 10], [11.8, 12], [9.8, 14]], s ? 0 : .25) +
      P([[13.7, 12], [15.7, 10], [17.7, 12], [15.7, 14]], s ? 0 : .25);
    icon({
      name: 'trae', src: 'own',
      keys: 'trae, ai, ide, code, editor, bytedance, developer, coding',
      parts: [
        { line: frameLine, body: frameLine },
        { fill: eyesLine, style: 'line', tone: 2 },
        { style: 'solid', tones: ['normal'], solid: s => frameSolid(s) + holeSolid(s) + eyesSolid(s) },
        { style: 'solid', tones: ['duotone'], solid: s => frameSolid(s) + holeSolid(s) },
        { style: 'solid', tones: ['duotone'], solid: eyesSolid, tone: 2 }
      ]
    });
  }

  /* Roo Code: geometric low-poly kangaroo silhouette. */
  {
    const fullSolid = s => P([
      [19.07, 6.11], [18.6, 7.52], [12.17, 5.7], [5.85, 10.61], [2, 11.2], [2.02, 11.52],
      [6.5, 11.64], [9.75, 9.99], [12.08, 11.61], [12.06, 13.8], [15.29, 18.31], [16.39, 18.31],
      [14.06, 14], [15.27, 12.05], [19.55, 9.95], [20.8, 10.76], [22, 10.76]
    ], s ? 0 : .15);
    const bodySolid = s => P([
      [18.6, 7.52], [12.17, 5.7], [5.85, 10.61], [2, 11.2], [2.02, 11.52],
      [6.5, 11.64], [9.75, 9.99], [12.08, 11.61], [12.06, 13.8], [15.29, 18.31],
      [16.39, 18.31], [14.06, 14], [15.27, 12.05]
    ], s ? 0 : .15);
    const headSolid = s => P([
      [19.07, 6.11], [18.6, 7.52], [15.27, 12.05], [19.55, 9.95], [20.8, 10.76], [22, 10.76]
    ], s ? 0 : .15);
    const torsoLoop = P([
      [6.4, 11.15], [12.15, 6.15], [17.7, 7.75], [18.1, 6.3], [20.4, 10.4],
      [19.4, 10.4], [18.5, 9.9], [14.7, 11.8], [12.1, 11.35], [9.8, 9.85]
    ]);
    const bodyHalf = P([[17.7, 7.75], [12.15, 6.15], [6.4, 11.15], [9.8, 9.85], [12.1, 11.35], [14.7, 11.8]]);
    const tail = L([6.4, 11.15], [3.1, 11.45]);
    const leg = L([12.9, 11.49], [13, 13.7], [15.5, 17.85], [16.5, 17.85]);
    icon({
      name: 'roo-code', src: 'own',
      keys: 'roo code, roo, ai, coding, assistant, vscode, agent, kangaroo',
      parts: [
        { line: torsoLoop, body: bodyHalf },
        { line: tail },
        { line: leg },
        { style: 'solid', tones: ['normal'], solid: fullSolid },
        { style: 'solid', tones: ['duotone'], solid: bodySolid },
        { style: 'solid', tones: ['duotone'], solid: headSolid, tone: 2 }
      ]
    });
  }

  /* Junie: two diagonal pixel blocks above a curved J-hook. */
  {
    const sqTopSolid = s => box(8.67, 2, 15.33, 8.67, s ? 0 : .3);
    const sqLeftSolid = s => box(2, 8.67, 8.67, 15.33, s ? 0 : .3);
    const hookSolid = s => s
      ? 'M15.33 8.67H22V9.78C22 17.56 18.67 22 9.78 22H8.67V15.33H9.78C13.67 15.33 15.33 13.67 15.33 9.78Z'
      : 'M15.63 8.67H21.7Q22 8.67 22 8.97V9.78C22 17.56 18.67 22 9.78 22H8.97Q8.67 22 8.67 21.7V15.63Q8.67 15.33 8.97 15.33H9.78C13.67 15.33 15.33 13.67 15.33 9.78V8.97Q15.33 8.67 15.63 8.67Z';
    const sqLine = box(8.92, 2.75, 15.08, 8.92) + box(2.75, 8.92, 8.92, 15.08);
    const hookLine = 'M15.08 8.92H21.25V9.95C21.25 17.14 18.17 21.25 9.95 21.25H8.92V15.08H9.95C13.54 15.08 15.08 13.54 15.08 9.95Z';
    icon({
      name: 'junie', src: 'own',
      keys: 'junie, jetbrains, ai, coding, assistant, agent, ide, developer',
      parts: [
        { line: hookLine, body: hookLine },
        { line: sqLine, body: sqLine, tone: 2 },
        { style: 'solid', solid: hookSolid },
        { style: 'solid', solid: s => sqTopSolid(s) + sqLeftSolid(s), tone: 2 }
      ]
    });
  }

  /* CodeBuddy: tilted mascot hood with pointed ears and two pill eyes inside the visor. */
  {
    const hoodSolid = 'M17.53 2.24C17.32 2.22 17.15 2.38 16.95 2.58C16.25 3.32 15.35 5.1 14.59 7.32C13.1 7.8 11.9 8.35 10.8 9.03C9.65 9.75 8.85 10.35 7.92 11.17C5.7 10.78 3.65 10.64 2.78 10.82C2.32 10.92 2.02 11.15 2.02 11.55C2.02 12.6 2.78 14.2 3.85 16.05L4.36 17.09C4.33 17.75 4.35 18.4 4.41 18.95C3.92 19.55 3.82 20.6 4.25 22H8.72L8.45 21.52C7.85 20.48 7.58 19.95 7.45 19.52A4.55 4.55 0 0 1 8.75 14.65C9.15 14.3 9.7 13.98 10.7 13.4L15.95 10.37C16.95 9.79 17.45 9.49 17.95 9.33A4.55 4.55 0 0 1 22 10.56V7.39L21.48 7.13L21.18 6.58C20.38 5.12 19.12 3.45 18.23 2.65C17.95 2.4 17.75 2.26 17.53 2.24Z';
    const eyesSolid = 'M11.34 18.11A1.06 1.06 0 0 1 13.16 17.05L14.16 18.79A1.06 1.06 0 0 1 12.34 19.85ZM16.25 15.28A1.06 1.06 0 0 1 18.07 14.22L19.07 15.96A1.06 1.06 0 0 1 17.25 17.02Z';
    const hoodLine = 'M17.1 3C16.85 3 16.6 3.2 16.35 3.5C15.7 4.25 15.1 5.75 14.5 7.6C13.1 8.1 11.9 8.65 10.8 9.3C9.8 9.95 9 10.55 8.1 11.35C6.1 11 4.2 10.95 3.45 11.1C3.1 11.2 2.95 11.4 2.95 11.7C2.95 12.65 3.6 14.1 4.55 15.8L5 16.8C4.95 17.45 4.95 18.1 5 18.65C4.55 19.2 4.45 20.1 4.75 21.25H8.85L8.55 20.75C8 19.8 7.75 19.35 7.65 18.95A4.3 4.3 0 0 1 8.95 14.4C9.35 14.05 9.85 13.75 10.8 13.2L15.65 10.4C16.6 9.85 17.1 9.55 17.6 9.4A4.3 4.3 0 0 1 21.25 10.8V7.6L20.8 7.35L20.5 6.85C19.75 5.5 18.6 4.05 17.75 3.3C17.5 3.1 17.3 3 17.1 3Z';
    const eyesLine = 'M11.53 18.01A1 1 0 0 1 13.26 17.01L14.2 18.65A1 1 0 0 1 12.47 19.65ZM16.28 15.26A1 1 0 0 1 18.01 14.26L18.95 15.9A1 1 0 0 1 17.22 16.9Z';
    icon({
      name: 'codebuddy', src: 'own',
      keys: 'codebuddy, tencent, ai, coding, assistant, ide, copilot, mascot',
      parts: [
        { line: hoodLine, body: hoodLine },
        { fill: eyesLine, style: 'line', tone: 2 },
        { style: 'solid', solid: hoodSolid },
        { style: 'solid', solid: eyesSolid, tone: 2 }
      ]
    });
  }

  /* Copilot: two interlocking folded ribbons with 180-degree symmetry. */
  {
    const upperSolid = 'M15.54 6.41L15.34 7.23H13.42C11.99 7.23 10.75 8.22 10.4 9.64L8.66 16.77H5.17C3.15 16.77 1.66 14.83 2.15 12.82L3.9 5.67C4.36 3.78 6.02 2.46 7.93 2.46H12.53C14.55 2.46 16.03 4.4 15.54 6.41Z';
    const lowerSolid = 'M8.46 17.59L8.66 16.77H10.58C12.01 16.77 13.25 15.78 13.6 14.36L15.34 7.23H18.83C20.85 7.23 22.34 9.17 21.85 11.18L20.1 18.33C19.64 20.22 17.98 21.54 16.07 21.54H11.47C9.45 21.54 7.97 19.6 8.46 17.59Z';
    const upperLine = 'M15.29 6.81L15.1 7.57H13.31C11.99 7.57 10.84 8.49 10.52 9.8L8.9 16.43H5.67C3.79 16.43 2.41 14.62 2.86 12.76L4.49 6.13C4.92 4.38 6.45 3.15 8.22 3.15H12.49C14.37 3.15 15.75 4.95 15.29 6.81Z';
    const lowerLine = 'M8.71 17.19L8.9 16.43H10.69C12.01 16.43 13.16 15.51 13.48 14.2L15.1 7.57H18.33C20.21 7.57 21.59 9.38 21.14 11.24L19.51 17.87C19.08 19.62 17.55 20.85 15.78 20.85H11.51C9.63 20.85 8.25 19.05 8.71 17.19Z';
    icon({
      name: 'copilot', src: 'own',
      keys: 'copilot, microsoft, ai, assistant, coding, ribbon, chat, agent',
      parts: [
        { line: upperLine, body: upperLine },
        { line: lowerLine, tone: 2 },
        { style: 'solid', solid: upperSolid },
        { style: 'solid', solid: lowerSolid, tone: 2 }
      ]
    });
  }

  /* ChatGLM: broken ring framing the waving mascot with two rays on the right. */
  {
    const ringSolid = 'M17.94 8.61A8.33 8.33 0 1 0 16.89 17.13A0.79 0.79 0 1 0 15.65 16.16A6.75 6.75 0 1 1 16.5 9.25A0.79 0.79 0 1 0 17.94 8.61Z';
    const sparksSolid = P([[18.6, 11.3], [21.7, 10.2], [22, 11.2], [18.9, 12.3]], .5) +
      P([[18.8, 13.5], [22, 13.5], [22, 14.6], [18.8, 14.6]], .5);
    const mascotSolid = 'M10.1 6.7C11.55 6.7 12.85 7.45 13.55 8.65L15.15 11.35L16.35 12.35Q16.75 12.95 16.05 13.25L13.7 12.8L13.5 15.55Q13.5 16.3 12.75 16.3H11.65Q10.9 16.3 10.9 15.55V14.55A1.2 1.2 0 0 0 8.5 14.55V15.55Q8.5 16.3 7.75 16.3H6.7Q5.95 16.3 5.95 15.55V12.05C5.95 10.1 6.75 8.75 8 7.85C8.65 7.1 9.35 6.7 10.1 6.7Z';
    const eyeHole = C(11.25, 10.15, .55);
    const ringLine = 'M17.36 8.24A8 8 0 1 0 16.25 17.35';
    const mascotLine = 'M10.25 7.6C11.55 7.6 12.75 8.25 13.4 9.3L14.8 11.75L15.85 12.6Q16.15 13.1 15.55 13.25L13.5 12.8L13.5 15.5Q13.5 16.2 12.8 16.2H12.3Q11.6 16.2 11.6 15.5V14.4A1.75 1.75 0 0 0 8.1 14.4V15.5Q8.1 16.2 7.4 16.2H6.9Q6.2 16.2 6.2 15.5V12.2C6.2 10.35 6.95 9.2 8.15 8.45C8.8 7.9 9.5 7.6 10.25 7.6Z';
    const sparksLine = L([19.2, 11.3], [21.3, 10.5]) + L([19.3, 14.9], [21.3, 14.9]);
    icon({
      name: 'chatglm', src: 'own',
      keys: 'chatglm, zhipu, qingyan, ai, chat, assistant, llm, mascot',
      parts: [
        { line: ringLine },
        { line: sparksLine },
        { line: mascotLine, body: mascotLine, tone: 2 },
        { fill: (s, b) => b ? '' : C(11, 10.25, .55), style: 'line', tone: 2 },
        { style: 'solid', solid: ringSolid + sparksSolid },
        { style: 'solid', solid: mascotSolid + eyeHole, tone: 2 }
      ]
    });
  }

  /* Z.ai: diagonal Z slash with separated top-left and bottom-right bars. */
  {
    const slashSolid = s => P([[14.28, 3.67], [22, 3.67], [9.72, 20.33], [2, 20.33]], s ? 0 : .3);
    const barsSolid = s => P([[4.35, 3.67], [12.09, 3.67], [10.28, 6.13], [2.54, 6.13]], s ? 0 : .25) +
      P([[13.72, 17.87], [21.46, 17.87], [19.65, 20.33], [11.91, 20.33]], s ? 0 : .25);
    const slashLine = s => P([[13.94, 4.6], [20.5, 4.6], [10.06, 19.4], [3.5, 19.4]], s ? 0 : .25);
    const barsLine = (s, b) => L([4.3, 5.65], [b ? 8.85 : 9.8, 5.65]) + L([b ? 15.15 : 14.2, 18.35], [19.7, 18.35]);
    icon({
      name: 'z-ai', src: 'own',
      keys: 'z ai, zhipu, glm, z, slash, ai, chat, model',
      parts: [
        { line: slashLine, body: slashLine },
        { line: barsLine, tone: 2 },
        { style: 'solid', solid: slashSolid },
        { style: 'solid', solid: barsSolid, tone: 2 }
      ]
    });
  }
}
