/* Work and system logos, svgl group g070. */
{
  const add = (name, keys, parts) => icon({ name, src: 'own', keys, parts });
  const map = (d, f) => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (m, x, y) => f(+x, +y).map(n).join(' '));
  const fit = (d, k, cx = 12, cy = 12) => map(d, (x, y) => [12 + (x - cx) * k, 12 + (y - cy) * k]);
  const strong = solid => ({ tone: 2, style: 'solid', tones: ['duotone'], solid });

  { /* neovim: two blades and a diagonal */
    const a = 'M3.77 6.3L8.02 2L8.02 21.97L3.77 17.73Z', b = 'M20.2 6.33L15.9 2L15.98 21.97L20.23 17.73Z';
    const d = 'M4.92 5.16L8.02 2.03L19.08 18.91L15.98 22Z';
    const rim = s => fit('M3.77 6.3L8.02 2L15.93 14.1L15.9 2L20.2 6.33L20.23 17.73L15.98 21.97L8.02 9.9L8.02 21.97L3.77 17.73Z', s ? .86 : .925);
    add('neovim', 'neovim, vim, text editor, terminal, code, n', [
      { line: rim, body: rim, solid: a, cuts: [{ d: 'M4.92 5.16L8.02 9.9L8.02 11.6L4.1 5.95Z' }] },
      { style: 'solid', solid: b, cuts: [{ d: 'M15.9 12.45L19.75 18.2L19.08 18.91L15.9 14.05Z' }] }, { style: 'solid', tone: 2, solid: d }
    ]);
  }

  { /* nginx: N in a hexagon */
    const hex = 'M11.96 2Q12.3 2 12.7 2.38L20.46 6.84Q20.8 7.05 20.75 7.4L20.75 16.81Q20.72 17.05 20.5 17.17L12.25 21.91Q12 22.05 11.78 21.94L3.53 17.2Q3.22 17.05 3.24 16.72L3.24 7.32Q3.22 7 3.52 6.84L11.27 2.38Q11.65 2.1 11.96 2Z';
    const en = 'M6.83 8.1L6.83 15.86C6.83 17.3 9.1 17.3 9.1 15.86L9.1 10.24L14.23 16.36C15.2 17.35 16.9 17 16.98 15.94L16.98 8.03C16.85 6.65 14.85 6.65 14.73 8.03L14.73 13.73L9.73 7.78C8.8 6.6 6.9 6.9 6.83 8.1Z';
    const rim = fit(hex, .93);
    add('nginx', 'nginx, web server, reverse proxy, load balancer, hosting, n', [
      { line: rim, body: rim, solid: hex + en },
      strong(en),
      { tone: 2, style: 'line', fill: en }
    ]);
  }

  { /* ngrok: the n of the wordmark */
    const en = 'M5.43 10.89Q5.1 10.5 4.66 10.46L3.8 10.46L3.22 11.12L3.22 10.48L2 10.48L2 13.94L3.22 13.94L3.22 11.6L4.46 11.6L4.46 13.93L5.68 13.93L5.68 11.77Q5.68 11.15 5.43 10.89Z';
    const rim = fit(en, 5.1, 3.84, 12.2);
    add('ngrok', 'ngrok, tunnel, localhost, ingress, developer, n', [
      { line: rim, body: rim, solid: fit(en, 5.43, 3.84, 12.2) },
      strong(fit('M4.46 11.6L5.68 11.6L5.68 13.93L4.46 13.93Z', 5.43, 3.84, 12.2))
    ]);
  }

  { /* nuget: rounded square with two dots, one outside */
    const sq = 'M11.32 5.9L16.87 5.9C19.7 5.9 22 8.2 22 11.03L22 16.59C22 19.42 19.7 21.72 16.87 21.72L11.32 21.72C8.48 21.72 6.19 19.42 6.19 16.59L6.19 11.03C6.19 8.2 8.48 5.9 11.32 5.9Z';
    const small = 'M11.5 6.65L16.75 6.65C19.25 6.65 21.25 8.75 21.25 11.25L21.25 16.4C21.25 18.9 19.25 20.97 16.75 20.97L11.5 20.97C9 20.97 6.94 18.9 6.94 16.4L6.94 11.25C6.94 8.75 9 6.65 11.5 6.65Z';
    const big = C(16.72, 16.7, 3.33), mid = C(10.08, 10.32, 2.08), dot = C(3.66, 3.95, 1.66);
    add('nuget', 'nuget, dotnet, package manager, microsoft, libraries, packages', [
      { line: small, body: small, solid: sq + big + mid },
      { tone: 2, style: 'line', line: C(16.72, 16.7, 2.6), fill: C(10.08, 10.32, 1.6) },
      { tone: 2, line: C(3.66, 3.95, 1.1), body: C(3.66, 3.95, 1.1), solid: dot },
      strong(big + mid)
    ]);
  }

  { /* obs: three swirling blades in a disc */
    const blade = 'M7.15 6.99C7.44 5.58 8.4 4.3 9.69 3.66Q9.3 3.95 8.99 4.31C8.14 5.23 7.76 6.55 7.99 7.77C8.29 9.64 10.04 11.16 11.93 11.13C13.4 11.2 14.84 10.35 15.56 9.07C17.1 9.13 18.59 9.92 19.47 11.2C19.92 11.86 20.27 12.64 20.3 13.46C20.01 12.38 19.3 11.42 18.32 10.88C17.37 10.35 16.21 10.21 15.18 10.52C13.88 10.9 12.8 11.96 12.43 13.27C12.12 14.31 12.25 15.46 12.75 16.41C12.06 17.6 10.82 18.45 9.47 18.71C8.43 18.93 7.34 18.76 6.38 18.32C7.24 18.57 8.18 18.62 9.04 18.31C10.19 17.93 11.14 17.01 11.56 15.87C12.02 14.63 11.85 13.15 11.06 12.08C10.48 11.24 9.56 10.65 8.56 10.44L7.61 10.33C7.1 9.31 6.91 8.11 7.15 6.99Z';
    const turn = deg => map(blade, (x, y) => {
      const a = deg * Math.PI / 180;
      return [12 + (x - 12) * Math.cos(a) - (y - 12) * Math.sin(a), 12 + (x - 12) * Math.sin(a) + (y - 12) * Math.cos(a)];
    });
    const all = blade + turn(120) + turn(240), ring = C(12, 12, 9.25);
    add('obs', 'obs, obs studio, streaming, screen recording, broadcast, video', [
      { line: ring, body: ring, solid: C(12, 12, 10) + C(12, 12, 8.5) },
      { tone: 2, style: 'line', fill: all },
      { tone: 2, style: 'solid', solid: all }
    ]);
  }

  { /* obsidian: faceted crystal */
    const out = 'M16.92 20.44C16.8 21.34 15.91 22.05 15.03 21.81C13.77 21.46 12.32 20.92 11.01 20.82L9.01 20.67Q8.5 20.6 8.15 20.27L4.7 16.72Q4.1 16.05 4.44 15.25L6.66 10.31L7.2 6.8Q7.3 6.3 7.62 6.01L11.71 2.34Q12.15 1.95 12.71 2.01Q13.3 2.1 13.63 2.5L17.07 6.86Q17.36 7.25 17.36 7.73C17.36 8.55 17.43 10.25 17.89 11.35C18.34 12.33 18.91 13.26 19.57 14.12Q19.85 14.5 19.63 14.86L17.89 17.61C17.36 18.47 17.03 19.43 16.92 20.44Z';
    const facets = 'M6.69 10.2C7.6 10.8 8.8 11.75 9.4 13.3C10.1 14.95 10.15 17.3 8.5 20.55M12.6 2.5C13.35 4.9 11.95 6.9 11.9 9.45C11.85 11 12.2 12.3 12.9 13.9M9.7 14.25C11.25 13.9 12.75 13.7 14.17 14.22C15.5 14.7 16.7 15.85 17.65 17.95';
    const rim = fit(out, .93);
    add('obsidian', 'obsidian, notes, markdown, knowledge base, crystal, second brain', [
      { line: rim, body: rim, solid: out, cuts: [{ d: 'M12.6 2.5C13.35 4.9 11.95 6.9 11.9 9.45C11.85 11 12.2 12.3 12.9 13.9L13.9 13.9C13.2 12.3 12.85 11 12.9 9.45C12.95 6.9 14.35 4.9 13.6 2.5ZM6.69 10.2C7.6 10.8 8.8 11.75 9.4 13.3C10.1 14.95 10.15 17.3 8.5 20.55L9.5 20.65C11.15 17.4 11.1 14.95 10.4 13.3C9.8 11.75 8.6 10.8 6.9 9.4ZM10.6 14.4C11.9 14.1 13 13.95 14.17 14.22C15.5 14.7 16.7 15.85 17.65 17.95L17.3 18.7C16.4 16.8 15.4 15.7 14.17 15.25C13 14.95 11.9 15.1 10.6 15.4Z' }] },
      { tone: 2, style: 'line', line: fit(facets, .93) },
      strong('M11.71 2.34Q12.15 1.95 12.71 2.01Q13.3 2.1 13.63 2.5C13.9 4.5 11.95 6.9 11.9 9.45C11.85 11 12.2 12.3 12.9 13.9Q11.3 13.9 9.7 14.25C9.5 12.3 8.3 11.25 6.69 10.19L7.2 6.8Q7.3 6.3 7.62 6.01Z')
    ]);
  }
}
