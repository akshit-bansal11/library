/* Work and system logos, svgl group g074. */
{
  const add = (name, keys, parts) => icon({ name, src: 'own', keys, parts });
  const fit = (d, k, cx = 12, cy = 12) => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (m, x, y) => n(12 + (x - cx) * k) + ' ' + n(12 + (y - cy) * k));
  const strong = solid => ({ tone: 2, style: 'solid', tones: ['duotone'], solid });
  const oval = (x, y, rx, ry) => `M${n(x - rx)} ${y}a${rx} ${ry} 0 1 0 ${n(2 * rx)} 0a${rx} ${ry} 0 1 0 ${n(-2 * rx)} 0Z`;

  { /* rapid api: octopus with code eyes on a disc */
    const pus = 'M7.57 9.7C7.5 7.3 9.45 5.3 11.9 5.27C14.3 5.2 16.3 7.15 16.35 9.55L16.45 14.1Q16.5 14.85 17.1 14.9L19.25 15.07Q20 15.15 19.95 15.75Q19.9 16.35 19.25 16.4L16.9 16.6Q16.4 16.6 16.07 16.37L14.65 15Q14.2 14.75 14 15.2Q13.95 15.4 14.05 15.6L15.74 17.55Q16.2 18.1 15.9 18.5Q15.4 18.9 14.85 18.5L12.4 16.4Q12.1 16.2 11.8 16.4L9.4 18.6Q8.8 19 8.4 18.55Q8.05 18.1 8.45 17.7L10.05 15.65Q10.3 15.2 9.9 15.05Q9.65 14.95 9.45 15.12L8.1 16.5Q7.8 16.8 7.5 16.76L4.9 16.65Q4.25 16.6 4.23 16Q4.25 15.4 4.9 15.33L7 15.1Q7.65 14.95 7.65 14.27Z';
    const eyes = 'M10.75 8.2L8.7 9.65L10.75 11.1L11.3 10.35L10.3 9.65L11.3 8.95ZM13.25 8.2L15.3 9.65L13.25 11.1L12.7 10.35L13.7 9.65L12.7 8.95Z';
    const rim = C(12, 12, 9.25);
    add('rapid-api', 'rapid api, rapidapi, api, marketplace, octopus, developer', [
      { line: rim, body: rim, solid: C(12, 12, 10) + pus + eyes },
      strong(pus + eyes),
      { tone: 2, style: 'line', fill: pus + eyes }
    ]);
  }

  { /* raspberry pi: two leaves over the berry */
    const left = 'M6 2.6C8.8 3 11 4.4 11.5 6.2Q10 7.8 8 7Q5.6 5.6 6 2.6Z';
    const right = 'M18 2.6C15.2 3 13 4.4 12.5 6.2Q14 7.8 16 7Q18.4 5.6 18 2.6Z';
    const body = 'M12 7.9C15.8 7.6 18.2 9 18.4 11.4Q20.2 13.2 19 15.8Q18.8 19 15.8 19.8Q14 21.25 12 21.25Q10 21.25 8.2 19.8Q5.2 19 5 15.8Q3.8 13.2 5.6 11.4C5.8 9 8.2 7.6 12 7.9Z';
    const berries = oval(12, 9.1, 1.9, 1.1) + oval(8.4, 9.6, 1.5, .9) + oval(15.6, 9.6, 1.5, .9) + C(9.4, 12.5, 1.9) + C(14.6, 12.5, 1.9) +
      oval(5.9, 13.6, .9, 1.9) + oval(18.1, 13.6, .9, 1.9) + C(12, 16.5, 2.05) + oval(7.9, 17.6, 1.4, 1.75) + oval(16.1, 17.6, 1.4, 1.75) + oval(12, 20.4, 2, 1.1);
    add('raspberry-pi', 'raspberry pi, single board computer, linux, hardware, electronics, berry', [
      { style: 'line', body, line: body },
      { style: 'line', tone: 2, body: left + right, line: left + right },
      { style: 'line', tone: 2, fill: C(9.4, 12.5, 1.2) + C(14.6, 12.5, 1.2) + C(12, 16.9, 1.35) },
      { style: 'solid', solid: berries },
      { style: 'solid', tone: 2, solid: left + right }
    ]);
  }

  { /* raycast */
    const solid = 'M7 14.91L7 17L2 12L3.04 10.96ZM9.09 17L7 17L12 22L13.04 20.96ZM20.95 13.04L22 12L12 2L10.96 3.05L14.91 7L12.52 7L9.76 4.25L8.72 5.29L10.44 7.01L9.24 7.01L9.24 14.77L17 14.77L17 13.57L18.72 15.29L19.76 14.24L17 11.48L17 9.09ZM7.52 6.48L6.48 7.53L7.6 8.65L8.64 7.6ZM16.4 15.36L15.36 16.41L16.48 17.53L17.52 16.48ZM5.28 8.72L4.24 9.77L7 12.53L7 10.44ZM13.57 17L11.48 17L14.24 19.77L15.28 18.72Z';
    const block = s => box(9.6, 7.4, 16.6, 14.4, s ? 0 : .6);
    add('raycast', 'raycast, launcher, command palette, productivity, macos, shortcuts', [
      { style: 'line', line: 'M2.75 11.75L6.75 15.75M8.25 17.25L12.25 21.25M11.75 2.75L21.25 12.25M9.5 5L11.75 7.25M17 12L19.25 14.25M4.75 9.25L7 11.5M12.5 17L14.75 19.25M7 7L8.1 8.1M15.9 15.9L17 17' },
      { style: 'line', tone: 2, body: block, line: block },
      { style: 'solid', solid },
      strong('M9.24 7.01L17 7.01L17 14.77L9.24 14.77Z')
    ]);
  }

  { /* reflex: the pixel R of the wordmark */
    const r = 'M4 22L4 2L20 2L20 10L16 10L16 6L8 6L8 10L16 10L16 14L8 14L8 22Z';
    const leg = 'M16 22L16 14L20 14L20 22Z';
    const line = 'M4.75 21.25L4.75 2.75L19.25 2.75L19.25 9.25L16.75 9.25L16.75 5.25L7.25 5.25L7.25 10.75L16.75 10.75L16.75 13.25L7.25 13.25L7.25 21.25Z';
    const small = 'M16.75 21.25L16.75 14.75L19.25 14.75L19.25 21.25Z';
    add('reflex', 'reflex, python, web framework, full stack, r, pixel', [
      { line, body: line, solid: r },
      { style: 'line', tones: ['duotone'], body: 'M7.25 5.25H16.75V10.75H7.25Z' },
      { tone: 2, line: small, body: small, solid: leg }
    ]);
  }

  { /* relagit */
    const a = 'M3.54 2L6.55 2L6.55 12.14C8.01 11.23 9.92 10.77 12.16 10.77C14.31 10.77 15.55 10.25 16.26 9.52C16.99 8.79 17.45 7.56 17.45 5.56L17.45 2L20.46 2L20.46 5.56C20.46 7.97 19.9 10.11 18.41 11.62C16.91 13.15 14.75 13.77 12.16 13.77C10.01 13.77 8.59 14.28 7.75 14.95C6.95 15.59 6.55 16.45 6.55 17.53L6.55 22L3.54 22Z';
    const b = 'M12.56 17.28C11.84 16.66 11.05 15.53 11.01 14.21L14.02 14.17Q14.05 14.6 14.53 15.01C14.92 15.35 15.41 15.66 16.02 16.06L16.57 16.42C18.1 17.42 20.42 19.05 20.42 22L17.42 22C17.42 20.84 16.58 20.02 14.92 18.93L14.49 18.65C13.85 18.24 13.13 17.77 12.56 17.28Z';
    add('relagit', 'relagit, git client, version control, desktop app, branches, r', [
      { tone: 2, line: fit(a, .925), body: fit(a, .925), solid: a },
      { line: fit(b, .925), body: fit(b, .925), solid: b }
    ]);
  }

  { /* resend */
    const d = 'M14.23 2C18.11 2 20.41 4.3 20.41 7.36C20.41 10.42 18.11 12.72 14.23 12.72L12.28 12.72L22 22L15.13 22L7.73 14.97Q6.95 14.25 6.95 13.42C6.95 12.72 7.44 12.11 8.38 11.85L12.19 10.83C13.64 10.44 14.64 9.32 14.64 7.85C14.64 6.06 13.17 5.02 11.36 5.02L2 5.02L2 2Z';
    const rim = s => fit(d, s ? .86 : .92);
    add('resend', 'resend, email, api, developer, transactional, r', [
      { line: rim, body: rim, solid: d },
      strong('M12.28 12.72L22 22L15.13 22L7.73 14.97Q6.95 14.25 6.95 13.42C6.95 12.72 7.44 12.11 8.38 11.85L12.19 10.83L14.23 12.72Z')
    ]);
  }
}
