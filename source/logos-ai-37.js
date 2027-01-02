{
  const add = (name, keys, ...parts) => icon({ name, src: 'own', keys, parts: parts.flat() });
  const disc = (name, keys, mark, extra = []) => add(name, keys,
    { line: C(12, 12, 9.25), body: C(12, 12, 9.25) }, { fill: mark, style: 'line', tone: 2 },
    { style: 'solid', solid: C(12, 12, 10) + mark }, { style: 'solid', tones: ['duotone'], solid: mark, tone: 2 }, extra);

  { /* Lowercase a on a 5 x 7 coarse grid, horizontal strokes only, plus a block cursor. */
    const x0 = 2.8, y0 = 3.8, cw = 2.1, ch = 1.3, px = 3.3, py = 2.4;
    const cell = (c, r) => box(x0 + c * px, y0 + r * py, x0 + c * px + cw, y0 + r * py + ch);
    const a = [[1, 0], [2, 0], [3, 0], [0, 1], [4, 1], [4, 2], [1, 3], [2, 3], [3, 3], [4, 3], [0, 4], [4, 4], [1, 5], [2, 5], [3, 5], [4, 6]].map(([c, r]) => cell(c, r)).join('');
    const cursor = box(19.2, y0, 21.3, y0 + 6 * py + ch);
    const mark = a + cursor;
    add('aider', 'aider, ai coding, code assistant, terminal, cli, pair programming, open source, git',
      { fill: mark, style: 'line', tones: ['normal'] },
      { body: cursor, style: 'line', tones: ['duotone'] },
      { fill: a, style: 'line', tones: ['duotone'], tone: 2 },
      { style: 'solid', solid: mark, tones: ['normal'] },
      { style: 'solid', solid: cursor, tones: ['duotone'] },
      { style: 'solid', solid: a, tones: ['duotone'], tone: 2 });
  }

  { /* Three stacked bands: full top and bottom bars, middle row split into left pill and right rail. */
    const sc = (x, y) => [2 + x / 256 * 20, 2 + y / 256 * 20];
    const rr = (x, y, w, h, r) => {
      const [x1, y1] = sc(x, y), [x2, y2] = sc(x + w, y + h);
      return box(x1, y1, x2, y2, r);
    };
    // Rebuilt from the reference structure (256x256): top band y42-67 full width, bottom y165-214 full width,
    // middle has left small pill (59.4,91.2)-(97,116.3) and right wide pill (122,91.2)-(205.4,116.3)
    // and a second middle row: left wide (59.4,140.1)-(134.6,165.2) and right pill (159.6,140.1)-(205.4,165.2)
    const top = rr(59.4, 42.2, 145, 25.1, 1.0);
    const midL = rr(59.4, 91.2, 37.6, 25.1, 1.0);
    const midR = rr(122, 91.2, 83.4, 25.1, 1.0);
    const lowL = rr(59.4, 140.1, 75.2, 25.1, 1.0);
    const lowR = rr(159.6, 140.1, 45.8, 25.1, 1.0);
    const bot = rr(59.4, 189, 145, 25.1, 1.0);
    const mark = top + midL + midR + lowL + lowR + bot;
    const body = top + midR + bot;
    const strong = midL + lowL + lowR;
    add('descript', 'descript, video editing, audio editing, transcription, podcast, ai video, editor, media',
      { body: body, style: 'line', tones: ['duotone'] },
      { fill: strong, style: 'line', tones: ['duotone'], tone: 2 },
      { fill: mark, style: 'line', tones: ['normal'] },
      { style: 'solid', solid: body, tones: ['duotone'] },
      { style: 'solid', solid: strong, tones: ['duotone'], tone: 2 },
      { style: 'solid', solid: mark, tones: ['normal'] });
  }

  { /* Four rounded lobes forming a cross spark, pinched at center. */
    const out = [
      'M10.44 2.38C11.44 1.88 12.56 1.88 13.56 2.38L20.19 5.88C21.31 6.44 22 7.56 22 8.81V11.44H17.38C14.75 11.44 12.63 9.25 12.63 6.63V4.38H11.38V6.63C11.38 9.25 9.25 11.44 6.63 11.44H2.38V12.63H6.63C9.25 12.63 11.38 14.81 11.38 17.44V22C11.06 21.94 10.75 21.81 10.44 21.69L3.81 18.19C2.69 17.63 2 16.5 2 15.25V8.81C2 7.56 2.69 6.44 3.81 5.88Z'
    ].join('');
    const br = [
      'M22 12.63V15.25C22 16.5 21.31 17.63 20.19 18.19L13.56 21.69C13.25 21.81 12.94 21.94 12.63 22V17.44C12.63 14.81 14.75 12.63 17.38 12.63Z'
    ].join('');
    const mark = out + br;
    add('you-com', 'you.com, youcom, ai search, search engine, assistant, chatbot, web search, answers',
      { line: mark, body: mark },
      { style: 'solid', solid: mark },
      { style: 'solid', tones: ['duotone'], solid: out, tone: 2 });
  }

  { /* Central dot with 8 satellite dots, all filled discs with open space between them. */
    const center = C(12, 12, 3.4);
    const sats = [
      [12, 3.6], [20.4, 12], [12, 20.4], [3.6, 12],
      [17, 7], [17, 17], [7, 17], [7, 7]
    ].map(([x, y]) => C(x, y, 1.6)).join('');
    const mark = center + sats;
    add('mem0', 'mem0, ai memory, llm memory, agent memory, context, embeddings, personalization, developer tools',
      { body: center, style: 'line', tones: ['duotone'] },
      { fill: sats, style: 'line', tones: ['duotone'], tone: 2 },
      { fill: mark, style: 'line', tones: ['normal'] },
      { style: 'solid', solid: center, tones: ['duotone'] },
      { style: 'solid', solid: sats, tones: ['duotone'], tone: 2 },
      { style: 'solid', solid: mark, tones: ['normal'] });
  }

  { /* Two swept voice-wave shapes, scaled from 48 grid. */
    const s = v => +((v - 24.5) * 19.4 / 31.6 + 12).toFixed(2);
    const r = v => +(v * 19.4 / 31.6).toFixed(2);
    // Rebuild the vapi mark: upper swoosh and lower swoosh forming a V/voice wave.
    // Scaled cleanly from reference geometry so the longer side fills 2 to 22.
    const top = [
      `M${s(21.3)} ${s(23.5)}`,
      `C${s(22.9)} ${s(24.3)} ${s(24.7)} ${s(23.9)} ${s(25.9)} ${s(22.5)}`,
      `A${r(83 * 0.625)} ${r(83 * 0.625)} 0 0 0 ${s(28.1)} ${s(19.8)}`,
      `A${r(3.7 * 0.625)} ${r(3.7 * 0.625)} 0 0 1 ${s(31)} ${s(18.4)}`,
      `C${s(32.5)} ${s(18.4)} ${s(33.8)} ${s(19.3)} ${s(34.4)} ${s(20.7)}`,
      `L${s(39.6)} ${s(33.6)}`,
      `C${s(40.3)} ${s(33.8)} ${s(39.5)} ${s(33.9)} ${s(39.3)} ${s(33.8)}`,
      `C${s(37.7)} ${s(32.7)} ${s(32.9)} ${s(29.3)} ${s(29.3)} ${s(27.5)}`,
      `C${s(27.7)} ${s(26.7)} ${s(26)} ${s(27.1)} ${s(24.9)} ${s(28.4)}`,
      `C${s(23.9)} ${s(29.6)} ${s(22.9)} ${s(31)} ${s(22.1)} ${s(32.1)}`,
      `A${r(3.8 * 0.625)} ${r(3.8 * 0.625)} 0 0 1 ${s(19)} ${s(33.7)}`,
      `A${r(3.7 * 0.625)} ${r(3.7 * 0.625)} 0 0 1 ${s(15.5)} ${s(31.4)}`,
      `L${s(8.7)} ${s(14.4)}`,
      `C${s(8.6)} ${s(14.2)} ${s(8.8)} ${s(14.1)} ${s(9)} ${s(14.2)}`,
      `C${s(10.9)} ${s(15.9)} ${s(16.7)} ${s(21.1)} ${s(21.3)} ${s(23.5)}`,
      `Z`
    ].join('');
    add('vapi', 'vapi, voice ai, voice agents, speech, api, telephony, conversational ai, developer tools',
      { line: top, body: top },
      { style: 'solid', solid: top },
      { style: 'solid', tones: ['duotone'], solid: top, tone: 2 });
  }

  { /* Angular spark/star mark, scaled from 100 grid. */
    const s = v => +(2 + v / 100 * 20).toFixed(2);
    // Cartesia mark: geometric faceted star/spark. Rebuild from reference points scaled.
    // The reference is one compound path. I'll scale it cleanly.
    const p = [
      `M${s(89.1)} ${s(28.6)}V${s(51.3)}H${s(77.9)}`,
      `L${s(76.4)} ${s(49.2)}L${s(72.9)} ${s(44.3)}L${s(70.5)} ${s(41.0)}L${s(66.4)} ${s(35.3)}`,
      `L${s(67.7)} ${s(41.0)}L${s(69.5)} ${s(49.2)}L${s(69.9)} ${s(51.3)}L${s(71.2)} ${s(57.4)}`,
      `L${s(72.9)} ${s(65.1)}L${s(73.0)} ${s(65.6)}L${s(74.8)} ${s(73.8)}L${s(76.6)} ${s(82.0)}`,
      `H${s(51.3)}L${s(49.5)} ${s(73.8)}L${s(48.6)} ${s(69.7)}L${s(47.7)} ${s(65.6)}`,
      `L${s(45.9)} ${s(57.4)}L${s(44.6)} ${s(51.3)}L${s(43.2)} ${s(57.4)}L${s(41.4)} ${s(65.6)}`,
      `L${s(40.5)} ${s(69.9)}L${s(39.7)} ${s(73.8)}L${s(37.9)} ${s(82.0)}H${s(12.5)}`,
      `L${s(14.3)} ${s(73.8)}L${s(16.0)} ${s(65.8)}V${s(65.8)}L${s(16.2)} ${s(65.7)}`,
      `L${s(16.3)} ${s(65.6)}L${s(24.3)} ${s(59.7)}L${s(27.4)} ${s(57.4)}L${s(32.4)} ${s(53.7)}`,
      `L${s(35.7)} ${s(51.3)}H${s(0)}V${s(28.6)}H${s(24.2)}`,
      `L${s(24.3)} ${s(28.0)}L${s(25.1)} ${s(24.6)}L${s(26.8)} ${s(16.4)}L${s(28.6)} ${s(8.2)}`,
      `L${s(30.4)} ${s(0)}H${s(58.7)}L${s(60.5)} ${s(8.2)}L${s(60.9)} ${s(9.9)}`,
      `L${s(56.7)} ${s(13.0)}L${s(52.1)} ${s(16.4)}L${s(48.6)} ${s(19.0)}L${s(41.0)} ${s(24.6)}`,
      `L${s(40.5)} ${s(25.0)}L${s(35.6)} ${s(28.6)}H${s(89.1)}Z`
    ].join('');
    add('cartesia', 'cartesia, ai voice, text to speech, tts, speech synthesis, audio ai, realtime voice, developer tools',
      { line: p, body: p },
      { style: 'solid', solid: p },
      { style: 'solid', tones: ['duotone'], solid: p, tone: 2 });
  }
}

