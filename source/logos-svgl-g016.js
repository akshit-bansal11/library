/* Brand marks redrawn from the supplied geometry sheets. */
{
  const zaiaTop = 'M7.72 2.05Q6.27 2.05 6.27 3.11V7.02Q6.27 8.7 7.86 9.15L17.73 12.08V6.89Q17.73 5.3 16.19 4.78Z';
  const zaiaMid = 'M7.85 10.05Q6.27 10.5 6.27 12.18V17.83L16.24 14.34Q17.73 13.82 17.73 12.24V7.08Z';
  const zaiaLow = 'M6.27 12.08V17.63Q6.27 19.38 7.93 19.78L16.34 21.96Q17.73 22.15 17.73 20.89V17.21Q17.73 15.5 16.15 15.08Z';
  
}
{
  const left = 'M3.25 16.04L2.55 5.37L9.76 2L12 6.45L9.45 13.61Z';
  const right = 'M20.75 16.04L21.45 5.37L14.24 2L12 6.45L14.55 13.61Z';
  const center = 'M12.04 7.33L14.55 13.61H9.45Z';
  const base = 'M16.9 19.18L12.04 22L7.1 19.18L8.04 16.75H15.96Z';
  
}
{
  const shield = 'M4.49 2H19.52Q20.35 2 20.35 2.83V12.83C20.35 17.55 15.18 20.96 12 22C8.82 20.96 3.65 17.55 3.65 12.83V2.83Q3.65 2 4.49 2Z';
  const cutout = 'M12 4.14H18.16V12.93C18.16 16.55 12 19.66 12 19.66Z';
  const shell = shield + cutout;
  icon({ name: 'bitwarden', src: 'own', keys: 'bitwarden, vault, password, security, shield, lock, account, logo', parts: [
    { line: shield, body: shield, solid: shell, tone: 1 },
    { tone: 2, style: 'line', line: cutout, body: cutout },
    { tone: 2, style: 'solid', solid: cutout, tones: ['duotone'] }
  ] });
}
{
  const upper = 'M11.04 2.11Q10.8 1.9 10.59 2.14L8.71 5.79Q8.67 5.99 8.74 6.07L12 10.41Q13.26 12 15.2 12H18.51Z';
  const lower = 'M8.8 12H5.49L12.96 21.89Q13.07 22.05 13.41 21.86L15.29 18.21Q15.33 18.01 15.26 17.93L12 13.59Q10.74 12 8.8 12Z';
  icon({ name: 'blitz', src: 'own', keys: 'blitz, framework, lightning, ribbon, javascript, react, code, logo', parts: [
    { line: upper, body: upper, solid: upper, tone: 2 },
    { line: lower, body: lower, solid: lower, tone: 1 }
  ] });
}
{
  const a = P([[2.8,5.6],[9.8,2.5],[4.2,16]], .5), b = P([[21.2,5.6],[14.2,2.5],[19.8,16]], .5);
  const c = P([[12,7.8],[14.9,14.6],[9.1,14.6]], .3), d = P([[8,17],[16,17],[16.8,19],[12,21.5],[7.2,19]], .5);
  icon({ name: 'angular', src: 'own', keys: 'angular, code, framework, facets, triangle, developer, web, logo', parts: [
    { line: a, body: a, solid: a },
    { tone: 2, line: b, body: b, solid: b },
    { line: c, body: c, solid: c },
    { line: d, body: d, solid: d }
  ] });
}

{
  const a = P([[6.3,2],[17.7,5.5],[17.7,9],[6.3,7.4]], 1.2), b = P([[17.7,10],[17.7,13],[6.3,16.8],[6.3,8.8]], .8), c = P([[6.3,18.1],[17.7,14.2],[17.7,22],[6.3,19.6]], 1.2);
  icon({ name: 'zaia-endless', src: 'own', keys: 'zaia, ai, ribbon, endless, layers, gradient, brand, logo', parts: [
    { line: a, body: a, solid: a },
    { tone: 2, line: b, body: b, solid: b },
    { line: c, body: c, solid: c }
  ] });
}
