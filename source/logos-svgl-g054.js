{
  const add = (name, keys, ...parts) => icon({ name, src: 'own', keys, parts: parts.flat() });

  { /* The note: hooked stem and round head. */
    const out = 'M12 2H15.37C15.37 4.6 17.5 7.35 20.5 7.35V10.7C18.7 10.7 17.2 10.15 15.95 9.25V15.95C15.95 19.3 13.25 22 9.9 22C6.25 22 3.5 19.2 3.5 15.55C3.5 11.9 6.5 9.1 10.4 9.1V12.5C8.3 12.1 6.8 13.5 6.8 15.4C6.8 17.1 8.1 18.4 9.7 18.4C11.3 18.4 12 17.2 12 15.7Z';
    const line = 'M12.75 2.75H14.7C15.1 5.4 17 7.6 19.75 8.05V9.85C18 9.7 16.4 9 15.2 7.7V15.95C15.2 18.9 12.8 21.25 9.9 21.25C6.7 21.25 4.25 18.8 4.25 15.55C4.25 12.6 6.5 10.3 9.65 9.9V11.65C7.5 11.7 6.05 13.4 6.05 15.4C6.05 17.5 7.7 19.15 9.7 19.15C11.6 19.15 12.75 17.6 12.75 15.7Z';
    add('tiktok', 'tiktok, video, music, note, shorts, social, clips, bytedance',
      { line, body: line },
      { style: 'solid', solid: out }, { style: 'solid', tones: ['duotone'], solid: 'M12 2H15.37C15.37 4.6 17.5 7.35 20.5 7.35V10.7C18.7 10.7 17.2 10.15 15.95 9.25L15.4 8.2L12 5Z', tone: 2 },
      { line: 'M15.2 7.7C16.4 9 18 9.7 19.75 9.85', tones: ['duotone'], tone: 2 });
  }

  { /* The cut-corner speech box with its two eyes. */
    const out = s => P([[7, 2], [20.57, 2], [20.57, 12], [14.14, 18.43], [11.29, 18.43], [7.71, 22], [7.71, 18.43], [3.43, 18.43], [3.43, 5.57]], s ? 0 : .3);
    const screen = 'M7.71 3.43H19.14V11.29L16.29 14.14H13.43L10.93 16.64V14.14H7.71Z';
    const eyes = box(11.64, 5.93, 13.07, 10.21) + box(15.57, 5.93, 17, 10.21);
    const line = s => P([[7.3, 2.75], [19.8, 2.75], [19.8, 11.7], [13.8, 17.7], [11, 17.7], [8.45, 20.2], [8.45, 17.7], [4.2, 17.7], [4.2, 5.85]], s ? 0 : .3);
    add('twitch', 'twitch, streaming, live, video, gaming, chat, stream, broadcast',
      { line, body: line }, { line: 'M12.35 6.65V9.5M16.3 6.65V9.5', tone: 2 },
      { style: 'solid', solid: (s, b) => out(s) + screen + eyes }, { style: 'solid', tones: ['duotone'], solid: screen + eyes, tone: 2 });
  }

  { /* The rounded tile with its two letters cut out. */
    const letters = 'M12.64 16.41C8.08 16.41 5.48 13.28 5.38 8.08H7.66C7.73 11.9 9.42 13.52 10.75 13.85V8.08H12.9V11.38C14.22 11.23 15.6 9.73 16.07 8.08H18.22C17.86 10.12 16.36 11.62 15.29 12.23C16.36 12.73 18.07 14.04 18.72 16.41H16.35C15.84 14.82 14.58 13.6 12.9 13.43V16.41Z';
    const tile = 'M2 11.6C2 7.07 2 4.81 3.41 3.41C4.81 2 7.07 2 11.6 2H12.4C16.93 2 19.19 2 20.59 3.41C22 4.81 22 7.07 22 11.6V12.4C22 16.93 22 19.19 20.59 20.59C19.19 22 16.93 22 12.4 22H11.6C7.07 22 4.81 22 3.41 20.59C2 19.19 2 16.93 2 12.4Z';
    const line = s => box(2.75, 2.75, 21.25, 21.25, s ? 2 : 6);
    add('vk', 'vk, vkontakte, social, network, russia, messaging, friends, community',
      { line, body: line }, { fill: letters, style: 'line', tone: 2 },
      { style: 'solid', solid: tile + letters }, { style: 'solid', tones: ['duotone'], solid: letters, tone: 2 });
  }

  { /* The wave sign in front of the wordmark. */
    const v = 'M3 7L9 17V9L15 17V9.5L21 14';
    add('voicemod', 'voicemod, voice, changer, audio, soundboard, microphone, streaming, effects',
      { line: v }, { body: 'M3 7L9 13L15 13L21 14L15 17L9 9V17Z' }, { style: 'solid', solid: v, width: 3.2 },
      { style: 'solid', tones: ['duotone'], solid: 'M15 17V9.5L21 14', width: 3.2, tone: 2 });
  }
}
