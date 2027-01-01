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
