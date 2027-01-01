/* Work and system logos, svgl group g079. */
{
  const add = (name, keys, parts) => icon({ name, src: 'own', keys, parts });
  const fit = (d, k) => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (m, x, y) => n(12 + (x - 12) * k) + ' ' + n(12 + (y - 12) * k));
  const strong = solid => ({ tone: 2, style: 'solid', tones: ['duotone'], solid });

  { /* unity: open cube */
    const outer = 'M21.75 9.94L19.62 2L11.65 4.13L10.47 6.21L8.07 6.19L2.24 12L8.07 17.82L10.47 17.8L11.65 19.87L19.61 22L21.75 14.06L20.54 12Z';
    const faces = 'M14.96 12L18.46 5.96L20.16 12L18.46 18.04ZM13.26 12.99L16.76 19.03L10.67 17.46L6.25 12.98ZM16.76 4.97L13.26 11.02L6.26 11.02L10.66 6.54Z';
    const rim = fit(outer, .925);
    add('unity', 'unity, game engine, 3d, cube, development, editor', [
      { style: 'line', line: rim, body: rim },
      { style: 'line', tone: 2, line: 'M3.5 12L14.1 12L18.8 3.8M14.1 12L18.8 20.2' },
      { style: 'solid', solid: outer + faces },
      strong('M2.24 12L8.07 6.19L10.47 6.21L11.65 4.13L19.62 2L21.75 9.94L20.54 12L20.16 12L18.46 5.96L16.76 4.97L10.66 6.54L6.26 11.02L13.26 11.02L13.9 12Z')
    ]);
  }

  { /* unreal engine: U in a ring */
    const u = 'M17.94 13.44C17.5 15.25 16.25 16.8 14.55 17.55L13.6 16.45L11.9 18.1C10 18.1 8.2 17.2 7.1 15.65Q7.35 15.75 7.65 15.75C7.9 15.75 8.2 15.65 8.2 15.2L8.2 10.7C8.2 10.2 7.75 9.85 7.25 9.95C6.5 10.15 5.9 12.05 5.9 12.05C5.85 9 8.05 6.4 11.1 5.95C10.25 6.45 9.8 7.2 9.8 7.85C9.8 8.9 10.4 8.8 10.6 8.65L10.6 14.7Q10.9 15.3 11.45 15.3C12.1 15.3 12.9 14.55 12.9 14.55L12.9 9.65Q12.85 8.8 12.15 8.35Q12.85 8.2 13.4 8.6C14.35 7.5 15.7 6.75 17.15 6.5C17.15 6.5 15.35 7.9 15.35 9.8L15.4 14.65C16.05 15.3 17.05 14.35 17.94 13.44Z';
    const ring = C(12, 12, 9.25);
    add('unreal-engine', 'unreal engine, epic games, game engine, 3d, u, rendering', [
      { line: ring, body: ring, solid: C(12, 12, 10) + C(12, 12, 8.5) },
      { tone: 2, style: 'line', fill: u },
      { tone: 2, style: 'solid', solid: u }
    ]);
  }

  { /* upleveled: "up" tile with a corner behind */
    const up = 'M7.3 8.25L8.7 8.25L8.7 11.75Q8.75 13 9.7 13Q11.1 13 11.15 11L11.15 8.25L12.55 8.25L12.55 14.15L11.15 14.15L11.15 13.6Q10.4 14.25 9.35 14.25Q7.35 14.2 7.3 12.25ZM13.3 8.25L14.7 8.25L14.7 8.7Q15.4 8.1 16.4 8.1Q19 8.25 19.05 11.2Q19 14.15 16.4 14.25Q15.5 14.3 14.7 13.65L14.7 16.45L13.3 16.45ZM14.65 11.2Q14.7 12.95 16.1 13Q17.55 12.95 17.6 11.2Q17.55 9.45 16.1 9.4Q14.7 9.45 14.65 11.2Z';
    const face = s => box(5.1, 2.75, 21.25, 18.9, s ? 0 : 1);
    add('upleveled', 'upleveled, bootcamp, coding school, education, up, learning', [
      { line: face, body: face, solid: box(4.35, 2, 22, 19.65) + up },
      { tone: 2, style: 'solid', tones: ['duotone'], solid: up },
      { tone: 2, style: 'line', fill: up },
      { tone: 2, line: s => P([[2.6, 4.6], [2.6, 21.4], [19.4, 21.4]], s ? 0 : .6, false), solid: 'M2 4L3.2 4L3.2 20.8L20 20.8L20 22L2 22Z' }
    ]);
  }

  { /* vim: V and im across a diamond */
    const vee = 'M3.4 3.45L3.9 2.87L10.55 2.87L11.13 3.46L11.13 4.93L10.65 5.53L10.13 5.53L10.13 10.19L14.85 5.53L14.58 5.53L14.04 4.93L14.04 3.4L14.58 2.89L21.28 2.89L21.81 3.42L21.81 4.89L7.1 20L5.21 20L4.47 19.27L4.47 5.47L3.88 5.47L3.4 4.97Z';
    const rim = 'M12.75 3.5L12 2.75L11.25 3.5M4.4 9.6L2.75 12L4.4 14.4M18 8L21.25 12L12 21.25L8.2 18.2';
    const im = 'M11.95 15.7L10.7 19.4M13.9 19.4L15.1 15.7M14.8 16.6Q15.8 15.5 16.7 15.8Q17.4 16.1 17.1 17.1L16.35 19.4M17.1 16.8Q18.1 15.6 19 15.8Q19.9 16.1 19.6 17.1L18.85 19.4';
    const dot = C(12.75, 13.75, .85);
    add('vim', 'vim, text editor, terminal, code, diamond, keyboard', [
      { style: 'line', body: 'M12 2.75L21.25 12L12 21.25L2.75 12Z', line: rim },
      { style: 'line', tone: 2, fill: vee },
      { style: 'line', tone: 2, line: im, fill: dot },
      { style: 'solid', solid: rim, width: 1.6 },
      { style: 'solid', tone: 2, solid: vee + dot },
      { style: 'solid', tone: 2, solid: im, width: 1.5 }
    ]);
  }

  { /* visual studio: folded ribbon */
    const outer = 'M22 6.17L22 17.83Q22 18.3 21.63 18.53L16.63 21.86Q16 22.15 15.53 21.71L10.2 15.53L6.8 18.79Q6.25 19.25 5.67 18.92L2.33 16.42Q2 16.2 2 15.75L2 8.25Q2 7.8 2.33 7.58L5.67 5.08Q6.25 4.75 6.74 5.15L10.2 8.47L15.52 2.29Q16 1.85 16.62 2.14L21.63 5.47Q22 5.7 22 6.17Z';
    const holes = 'M5.33 9.87L7.17 12L5.33 14.13ZM17 9.02L17 14.98L13.88 12Z';
    const rim = fit(outer, .925);
    add('visual-studio', 'visual studio, microsoft, ide, code editor, dotnet, ribbon', [
      { line: rim, body: rim, solid: outer + holes },
      { style: 'line', line: fit(holes, .925) },
      strong('M17 2.4L21.63 5.47Q22 5.7 22 6.17L22 17.83Q22 18.3 21.63 18.53L17 21.6Z')
    ]);
  }

  { /* vivaldi: V in a disc on a soft square */
    const tile = 'M12 21.96C19.5 21.96 22 19.5 22 12C22 4.5 19.5 2.04 12 2.04C4.5 2.04 2 4.5 2 12C2 19.5 4.5 21.96 12 21.96Z';
    const v = 'M7.18 10.15C6.7 9.32 7.24 8.32 8.19 8.27Q9 8.25 9.35 8.9L11.1 12Q11.7 13 12.75 13C13.8 13.05 14.75 12.3 14.85 11.2Q14.9 10.55 14.65 10.1C14.3 9.35 14.7 8.5 15.5 8.3C16.4 8.1 17.35 9.2 16.8 10.15L13.1 16.6Q12.75 17.2 12.1 17.25Q11.3 17.3 10.9 16.65Z';
    const rim = fit(tile, .925);
    add('vivaldi', 'vivaldi, browser, web, v, internet, norway', [
      { line: rim, body: rim, solid: tile + C(12, 12, 7.6) },
      { style: 'line', line: C(12, 12, 6.9) },
      { tone: 2, style: 'line', fill: fit(v, .92) },
      { tone: 2, style: 'solid', solid: v }
    ]);
  }
}
