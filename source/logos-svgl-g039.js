/* Logos measured from review geometry; all paths use the shared 24 grid. */
{
  const wave = 'M2.75 12C4.15 12 4.15 10.55 5.55 10.55S6.95 12 8.35 12S9.75 10.55 11.15 10.55S12.55 12 13.95 12S15.35 10.55 16.75 10.55S18.15 12 19.55 12S20.95 10.55 22 10.55';
  const band = 'M2.75 11.55C4.15 11.55 4.15 9.8 5.55 9.8S6.95 11.55 8.35 11.55S9.75 9.8 11.15 9.8S12.55 11.55 13.95 11.55S15.35 9.8 16.75 9.8S18.15 11.55 19.55 11.55S20.95 9.8 22 9.8V11.3C20.95 11.3 20.95 12.55 19.55 12.55S18.15 11.3 16.75 11.3S15.35 12.55 13.95 12.55S12.55 11.3 11.15 11.3S9.75 12.55 8.35 12.55S6.95 11.3 5.55 11.3S4.15 12.55 2.75 12.55Z';
  icon({ name: 'swr', src: 'own', keys: 'stream, web, request, response, routing, server, wave, logo', parts: [
    { style: 'line', line: wave, body: wave },
    { style: 'solid', tone: 1, solid: wave, width: 3 },
    { style: 'solid', tone: 2, tones: ['duotone'], solid: 'M2.75 11.55C4.15 11.55 4.15 9.8 5.55 9.8S6.95 11.55 8.35 11.55S9.75 9.8 11.15 9.8S12.55 11.55 13.95 11.55S15.35 9.8 16.75 9.8S18.15 11.55 19.55 11.55S20.95 9.8 22 9.8V10.55C20.95 10.55 20.95 12 19.55 12S18.15 10.55 16.75 10.55S15.35 12 13.95 12S12.55 10.55 11.15 10.55S9.75 12 8.35 12S6.95 10.55 5.55 10.55S4.15 12 2.75 12Z' }
  ] });
}
{
  const top = 'M2 4.33H16.65V6.2H2Z';
  const slash = 'M13.28 10.53L19.16 4.54H21.71L14.71 11.74Z';
  const curve = 'M20.13 14.47C20.13 16.31 18.64 17.8 16.8 17.8C15.31 17.8 14.05 16.83 13.62 15.48L13.36 14.66L11.86 16.16L12 16.48C12.79 18.36 14.64 19.67 16.8 19.67C19.67 19.67 22 17.34 22 14.47C22 12.57 20.96 10.92 19.45 10.01L19.1 9.8L17.72 11.19L18.35 11.52C19.41 12.08 20.13 13.19 20.13 14.47Z';
  const stem = 'M6.95 7.8H8.82V19.23H6.95Z';
  const all = top + slash + curve + stem;
  icon({ name: 't3-stack', src: 'own', keys: 'typescript, stack, letter t, number three, framework, web, development, logo', parts: [
    { style: 'line', line: all, body: all },
    { style: 'solid', tone: 1, solid: top + curve },
    { style: 'solid', tone: 2, solid: slash + stem }
  ] });
}
{
  const outer = 'M12 2C17.52 2 19.64 5.42 19.64 12C19.64 18.58 17.52 22 12 22C6.48 22 4.36 18.59 4.36 12C4.36 5.42 6.48 2 12 2Z';
  const palm = 'M12.15 7.28C11.97 6.67 11.64 6.11 11.14 5.67C10.83 5.39 10.48 5.17 10.1 5.02C9.42 4.75 8.88 5.64 9.42 6.12L11.41 7.92C10.76 7.48 9.98 7.22 9.14 7.22C8.67 7.22 8.23 7.29 7.82 7.44C7.12 7.67 7.31 8.71 8.05 8.71H10.82C10.21 8.83 9.63 9.1 9.14 9.54C8.84 9.81 8.58 10.14 8.39 10.51C8.06 11.15 8.88 11.78 9.42 11.3L11.66 9.28L11.49 14.83C11.41 15.02 11.27 14.95 11.19 14.91C10.88 14.75 10.49 14.56 9.77 14.56C9.05 14.56 8.66 14.75 8.34 14.91C8.07 15.05 7.86 15.15 7.39 15.15V16.2C8.1 16.2 8.5 16 8.81 15.84C9.08 15.71 9.29 15.6 9.77 15.6C10.24 15.6 10.45 15.71 10.72 15.84C11.04 16 11.43 16.2 12.15 16.2C12.87 16.2 13.26 16 13.57 15.84C13.84 15.71 14.06 15.6 14.53 15.6C15 15.6 15.21 15.71 15.49 15.84C15.8 16 16.19 16.2 16.91 16.2V15.15C16.44 15.15 16.22 15.05 15.95 14.91C15.64 14.75 15.25 14.55 14.53 14.55C13.81 14.55 13.42 14.75 13.1 14.91C13.02 14.94 12.95 14.98 12.87 15.02C12.81 14.96 12.77 14.89 12.77 14.82L12.6 9.25L14.87 11.29C15.41 11.78 16.24 11.16 15.9 10.5C15.71 10.15 15.47 9.81 15.15 9.53C14.67 9.09 14.09 8.83 13.47 8.71H16.25C16.98 8.71 17.17 7.67 16.48 7.43C16.05 7.29 15.61 7.22 15.16 7.22C14.32 7.22 13.54 7.48 12.88 7.92L14.87 6.12C15.41 5.64 14.87 4.75 14.19 5.02C13.82 5.17 13.46 5.38 13.15 5.67C12.66 6.11 12.32 6.67 12.15 7.28Z';
  const waves = 'M7.38 17.17C8.07 17.17 8.27 16.57 9.76 16.57S11.45 17.17 12.15 17.17S13.84 16.57 14.53 16.57S16.22 17.17 16.91 17.17V18.21C15.42 18.21 15.22 17.61 14.53 17.61S13.84 18.21 12.15 18.21S10.45 17.61 9.76 17.61S9.07 18.21 7.38 18.21Z';
  const mark = palm + waves;
  icon({ name: 'tanstack', src: 'own', keys: 'tanstack, framework, javascript, react, query, state, palm, logo', parts: [
    { style: 'line', line: outer + mark, body: outer + mark, fill: mark },
    { style: 'solid', tone: 1, solid: outer + mark },
    { style: 'solid', tone: 2, tones: ['duotone'], solid: mark }
  ] });
}
{
  const upper = 'M17.54 15.38C16.78 15.87 15.93 16.22 15.04 16.4C15.29 15.66 15.38 14.87 15.29 14.1C17.36 13.37 18.74 11.39 18.71 9.19C18.67 6.99 17.23 5.06 15.12 4.41C13.02 3.75 10.74 4.51 9.46 6.3C8.49 6.41 7.54 6.69 6.67 7.12C7.62 4.05 10.47 1.97 13.68 2C16.89 2.03 19.7 4.17 20.59 7.25C21.48 10.34 20.24 13.64 17.54 15.38Z';
  const lower = 'M6.44 8.63C7.21 8.13 8.07 7.78 8.97 7.6C8.7 8.34 8.6 9.13 8.69 9.91C6.61 10.65 5.25 12.63 5.29 14.82C5.34 17.02 6.78 18.94 8.88 19.59C10.98 20.25 13.26 19.48 14.54 17.7C15.51 17.59 16.45 17.32 17.33 16.89C16.38 19.96 13.53 22.03 10.32 22C7.11 21.97 4.3 19.84 3.41 16.76C2.52 13.67 3.75 10.37 6.44 8.63Z';
  const dotA = 'M13.6 7.37A1.9 1.9 0 1 1 13.6 11.18A1.9 1.9 0 0 1 13.6 7.37Z';
  const dotB = 'M10.4 12.83A1.9 1.9 0 1 1 10.4 16.63A1.9 1.9 0 0 1 10.4 12.83Z';
  const mark = upper + lower + dotA + dotB;
  icon({ name: 'tauri', src: 'own', keys: 'tauri, desktop, app, rust, webview, framework, orbit, logo', parts: [
    { style: 'line', line: mark, body: mark, fill: dotA + dotB },
    { style: 'solid', tone: 1, solid: upper + dotA },
    { style: 'solid', tone: 2, solid: lower + dotB }
  ] });
}
{
  const tf = 'M8 3H16V6H13.5V21H10.5V6H8Z M14 9L21 12.5V15.5L18.2 14.1V20.8H15.4V12.7L14 12Z';
  const f = 'M14 9L21 12.5V15.5L18.2 14.1V20.8H15.4V12.7L14 12Z';
  icon({ name: 'tensorflow', src: 'own', keys: 'tensorflow, machine learning, artificial intelligence, neural, python, model, letter t, logo', parts: [
    { style: 'line', line: tf, body: tf, fill: (s, b) => b ? tf : '' },
    { style: 'solid', tone: 1, solid: tf },
    { style: 'solid', tone: 2, tones: ['duotone'], solid: f }
  ] });
}
{
  const a = 'M3.23 2L8.67 5.16V11.47L3.23 8.32Z';
  const b = 'M9.26 5.51L14.7 8.67V14.98L9.26 11.82Z';
  const c = 'M15.33 8.67L20.77 5.51V11.82L15.33 14.98Z';
  const d = 'M9.26 12.53L14.7 15.68V22L9.26 18.84Z';
  const mark = a + b + c + d;
  icon({ name: 'terraform', src: 'own', keys: 'terraform, infrastructure, cloud, hashicorp, devops, blocks, isometric, logo', parts: [
    { style: 'line', line: mark, body: mark },
    { style: 'solid', tone: 1, solid: a + c },
    { style: 'solid', tone: 2, solid: b + d }
  ] });
}
