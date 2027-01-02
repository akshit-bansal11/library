{
  const add = (name, keys, ...parts) => icon({ name, src: 'own', keys, parts: parts.flat() });

  { /* Rounded square with a robot head knocked out, two eyes and a mouth. */
    const tile = box(2, 2, 22, 22, 2.6);
    const head = 'M12.08 5.15A5.24 5.24 0 0 1 17.32 10.39V12.58H18.58V15.4L17.2 16.2V17.6L15.7 18.6Q12.08 20.2 8.45 18.6L6.96 17.6V16.2L5.58 15.4V12.58H6.84V10.39A5.24 5.24 0 0 1 12.08 5.15Z';
    const eyes = box(9.31, 12.08, 10.31, 13.58, .5) + C(14.35, 12.83, .5);
    const mouth = 'M9.8 14.75Q12.08 17.6 14.35 14.75Q12.08 15.3 9.8 14.75Z';
    add('coze', 'coze, bot, chatbot, agent, assistant, chat, ai, robot',
      { line: box(2.75, 2.75, 21.25, 21.25, 2) + head, body: tile + head },
      { fill: eyes + mouth, style: 'line', tone: 2 },
      { style: 'solid', solid: tile + head + eyes + mouth },
      { style: 'solid', tones: ['duotone'], solid: eyes + mouth, tone: 2 });
  }

  { /* Stem-and-bowl D: the first letter of the dify wordmark, in its own letter shape. */
    const DS = 'M10.09 2H3.55V22H10.09C18.17 22 20.47 17.38 20.47 12C20.47 6.62 18.17 2 10.09 2Z';
    const INS = 'M10.16 18.92H7.24V5.08H10.16C14.81 5.08 16.78 7.36 16.78 12C16.78 16.64 14.81 18.92 10.16 18.92Z';
    const DL = 'M10.23 2.75H4.18V21.25H10.23C17.71 21.25 19.84 16.98 19.84 12C19.84 7.02 17.71 2.75 10.23 2.75Z';
    const INL = 'M10.3 18.4H7.6V5.6H10.3C14.6 5.6 16.42 7.71 16.42 12C16.42 16.29 14.6 18.4 10.3 18.4Z';
    const stemS = box(3.55, 2, 7.24, 22);
    const stemL = box(4.18, 2.75, 7.6, 21.25);
    add('dify', 'dify, llm, ai app, workflow, agent, low code, chatbot, builder',
      { line: DL + INL, body: DS + INS },
      { fill: stemL, style: 'line', tone: 2 },
      { style: 'solid', solid: DS + INS },
      { style: 'solid', tones: ['duotone'], solid: stemS, tone: 2 });
  }

  { /* Rounded square with four staggered pill bars cut out. */
    const tile = box(2, 2, 22, 22, 8);
    const bars = box(7.31, 15.59, 19.19, 17.78, 1.1) + box(4.81, 12.47, 16.69, 14.66, 1.1) +
      box(7.31, 9.34, 19.19, 11.53, 1.1) + box(4.81, 6.22, 16.69, 8.41, 1.1);
    add('lm-studio', 'lm studio, local llm, run models, desktop, chat, inference, ai, offline',
      { line: box(2.75, 2.75, 21.25, 21.25, 7.25), body: tile },
      { fill: bars, style: 'line', tone: 2 },
      { style: 'solid', solid: tile + bars },
      { style: 'solid', tones: ['duotone'], solid: bars, tone: 2 });
  }

  { /* Single slanted silhouette of two stacked rounded blocks joined by a diagonal neck. */
    const sil = P([[6.57, 21.8], [9.58, 21.8], [13.71, 21.79], [16.03, 20.01], [16.89, 17.04], [15.61, 15.26], [9.87, 15.27], [9.38, 14.62], [10.98, 9.11], [11.48, 8.74], [17.53, 8.73], [19.86, 6.95], [20.72, 4.98], [20.53, 2.7], [19.43, 2.2], [12.29, 2.21], [9.97, 4], [9.33, 6.18], [8.83, 6.55], [6.91, 6.55], [4.59, 8.33], [4.38, 9.06], [2.45, 15.66], [2.63, 16.94], [3.74, 17.44], [5.35, 17.44], [5.76, 17.64], [5.84, 18.09], [5.28, 20.02], [5.47, 21.3]], .6);
    const top = P([[6.91, 6.55], [8.83, 6.55], [9.33, 6.18], [9.97, 4], [12.29, 2.21], [19.43, 2.2], [20.53, 2.7], [20.72, 4.98], [19.86, 6.95], [17.53, 8.73], [11.48, 8.74], [10.98, 9.11]], .6);
    add('comfyui', 'comfyui, stable diffusion, image generation, node editor, workflow, diffusion, ai, generative',
      { line: sil, body: sil },
      { fill: top, style: 'line', tone: 2 },
      { style: 'solid', solid: sil },
      { style: 'solid', tones: ['duotone'], solid: top, tone: 2 });
  }

  { /* Two sharp sails: a right quadrilateral and a left right-triangle meeting at a point. */
    const quad = P([[22, 2], [14.7, 5.83], [10.49, 22], [16.67, 22]]);
    const tri = P([[10.49, 22], [10.49, 6.28], [2.63, 6.28]]);
    add('vllm', 'vllm, llm, inference, serving, model serving, gpu, throughput, ai',
      { line: quad + tri, body: quad + tri },
      { fill: tri, style: 'line', tone: 2 },
      { style: 'solid', solid: quad + tri },
      { style: 'solid', tones: ['duotone'], solid: tri, tone: 2 });
  }

  { /* Three parts: a crescent sweep, a slim upper-right wedge and a small lower-left wedge. */
    const crescent = 'M6.08 10C7.42 13 9.92 15.67 14.17 16.42C17.25 16.92 19.5 14.5 19.42 11.92C19.33 10.5 18.75 9.67 18.17 9.25L17.5 9.75C18.17 10.42 18.42 11.25 18.33 12.17C18.08 14.25 16.5 15.08 15 14.75C12.17 14.17 9.5 12.67 8.08 9.67Z';
    const wedge = P([[20.04, 2], [17.02, 8.03], [15.83, 8.67], [14.17, 7.17]]);
    const tick = P([[3.69, 22], [8.56, 18.18], [6.41, 16.65]]);
    add('xinference', 'xinference, inference, model serving, llm, distributed, open source, api, ai',
      { fill: crescent, style: 'line' },
      { fill: wedge + tick, style: 'line', tone: 2 },
      { style: 'solid', solid: crescent + wedge + tick },
      { style: 'solid', tones: ['duotone'], solid: wedge + tick, tone: 2 });
  }

  { /* Dome with a long stem and an open hook; a D-shaped block sits in the opening. */
    const outer = 'M15.14 2C18 2.21 19.5 4.17 19.5 6.86L9.13 6.86L9.13 22C7.6 22 4.1 21.3 4.08 17.5L4.08 6.67C4.1 3.6 5.4 2.09 8.15 2.09L15.14 2Z';
    const inner = 'M11.78 10.52H15.14C15.6 10.53 16.04 10.63 16.46 10.83C16.9 11.04 17.3 11.34 17.63 11.73C17.96 12.11 18.23 12.56 18.41 13.07C18.59 13.57 18.68 14.1 18.68 14.64H11.78Z';
    add('fast-gpt', 'fastgpt, fast gpt, knowledge base, rag, workflow, chatbot, ai, llm',
      { line: outer, body: outer },
      { fill: inner, style: 'line', tone: 2 },
      { style: 'solid', solid: outer + inner },
      { style: 'solid', tones: ['duotone'], solid: inner, tone: 2 });
  }
}
