/* Code logos drawn from review/ref/geometry/ (still icons, 16 styles). */
{
  const edge = (s, b) => s ? 0 : b ? .25 : .55;
  const Pshape = (s,b) => P([[2.75,2.75],[14.65,2.75],[14.65,8.75],[21.25,8.75],[21.25,21.25],[9.35,21.25],[9.35,15.25],[2.75,15.25]], edge(s,b));
  const pGlyph = 'M5.94 12V5.38Q5.94 4.83 6.49 4.83H8.56C10.49 4.83 11.45 5.6 11.45 7.14C11.45 8.69 10.48 9.57 8.56 9.57H7.6V12Z M7.6 7.73V6.67H8.45C9.36 6.67 9.82 6.83 9.82 7.14C9.82 7.9 9.36 8.29 8.45 8.29H8.15C7.85 8.29 7.6 8.04 7.6 7.73Z';
  const bGlyph = 'M12.55 18.61V12.55Q12.55 12 13.1 12H15.03C16.82 12 17.72 12.59 17.72 13.78C17.72 14.55 17.3 15.06 16.48 15.38C17.53 15.56 18.06 16.12 18.06 17.06C18.06 18.47 17.12 19.17 15.24 19.17H13.1Q12.55 19.17 12.55 18.61ZM14.21 14.33V13.82Q14.21 13.26 14.76 13.26H14.96C15.72 13.26 16.1 13.51 16.1 14C16.1 14.59 15.72 14.88 14.95 14.88H14.76Q14.21 14.88 14.21 14.33ZM14.21 17.35V16.6Q14.21 16.04 14.76 16.04H15.1C15.99 16.04 16.44 16.34 16.44 16.94C16.44 17.58 15.99 17.9 15.1 17.9H14.76Q14.21 17.9 14.21 17.35Z';
  const letters = pGlyph + bGlyph;
  icon({name:'pocketbase',src:'own',keys: 'database, backend, pocketbase, letter p, letter b, server, code, logo',parts:[
    {style:'line',line:Pshape,body:Pshape},{style:'line',line:(s,b)=>letters,fill:(s,b)=>b?letters:'',tone:2},{style:'solid',tones:['normal'],solid:Pshape(true,false)+letters},{style:'solid',tones:['duotone'],solid:Pshape(true,false)+letters},{style:'solid',tone:2,tones:['duotone'],solid:letters}
  ]});
}
{
  /* Polars: narrow histogram bars following the measured stepped envelope. */
  const bars = [[2,14.5,16.45],[3.02,12.25,16.88],[4.04,9.98,15.2],[5.05,8.36,14.77],[6.07,7.87,15.15],[7.09,7.46,15.83],[8.11,7.06,16.59],[9.12,7.01,16.83],[10.14,7.06,14.07],[11.16,7.26,14.07],[12.18,7.36,14.88],[13.19,7.51,15.88],[14.2,7.36,16.84],[15.22,7.31,16.99],[16.25,7.56,16.83],[17.25,7.87,11.61],[18.28,8.12,11.71],[19.3,8.42,11.86],[20.31,9.32,11.76],[21.31,10.48,11.41]];
  const stripe = (s,b) => bars.map(([x,y,Y])=>box(x,y,x+.46,Y,s?0:.08)).join('');
  icon({name:'polars',src:'own',keys: 'data, dataframe, analytics, chart, bars, database, rust, logo',parts:[
    {style:'line',line:stripe,body:stripe},{style:'solid',tones:['normal'],solid:stripe},{style:'solid',tone:1,tones:['duotone'],solid:(s,b)=>bars.slice(0,10).map(([x,y,Y])=>box(x,y,x+.46,Y,s?0:.08)).join('')},{style:'solid',tone:2,tones:['duotone'],solid:(s,b)=>bars.slice(10).map(([x,y,Y])=>box(x,y,x+.46,Y,s?0:.08)).join('')}
  ]});
}
{
  /* PostHog: three rising diagonal colour bands and a detached tail. */
  const blue = 'M2 15.21L2.71 14.92L8.79 16.83L8.49 17.54H2.42Q2 17.54 2 17.12Z M2 11.04L2.71 10.75L10.51 17.54H6.34L2.12 13.49Q2 13.38 2 13.2Z M2 6.88L2.71 6.58L14.5 16.53V17.54H10.51L2.12 9.33Q2 9.22 2 9.03Z';
  const orange = 'M6.17 6.88L6.88 6.58L14.38 14.08Q14.5 14.2 14.5 14.38V16.53Q14.5 17.1 13.79 16.83L6.17 9.03Z M10.33 6.88L11.04 6.58L14.38 9.92Q14.5 10.03 14.5 10.21V12.37Q14.5 12.92 13.79 12.66L10.33 9.03Z';
  const tail = 'M15.8 11.34L21.58 16.18Q22 16.22 22 16.62V17.12Q22 17.54 21.58 17.54H15.51Q15.09 17.54 15.09 17.12V11.63Q15.09 11.08 15.8 11.34Z M17.09 14.87A.67 .67 0 1 0 17.09 16.21A.67 .67 0 1 0 17.09 14.87Z';
  const stripe = (s,b) => blue+orange+tail;
  icon({name:'posthog',src:'own',keys: 'analytics, product, data, growth, event, chart, hog, logo',parts:[
    {style:'line',line:stripe,body:stripe},{style:'solid',tones:['normal'],solid:stripe},{style:'solid',tones:['duotone'],solid:blue+orange+tail},{style:'solid',tone:2,tones:['duotone'],solid:orange+tail}
  ]});
}
{
  /* PowerSync: two interlocking hexagonal loops with inward notches. */
  const left = 'M8.49 16.42H6.03Q5.44 16.42 5.14 15.91L2.76 11.59Q2.47 11.09 2.76 10.59L5.14 6.27Q5.44 5.76 6.03 5.76H10.8Q11.39 5.76 11.68 6.27L15.82 13.26H14.72L10.8 7.33H6.03L3.92 11.09L6.03 14.85H7.72Z';
  const right = 'M15.51 7.58H17.97Q18.56 7.58 18.86 8.09L21.24 12.41Q21.53 12.91 21.24 13.41L18.86 17.73Q18.56 18.24 17.97 18.24H13.2Q12.61 18.24 12.32 17.73L8.18 10.74H9.27L13.2 16.67H17.97L20.08 12.91L17.97 9.15H16.28Z';
  const chain = left+right;
  icon({name:'powersync',src:'own',keys: 'database, sync, power, data, pipeline, integration, cloud, logo',parts:[
    {style:'line',line:chain,body:chain},{style:'solid',tones:['normal'],solid:chain},{style:'solid',tone:1,tones:['duotone'],solid:left},{style:'solid',tone:2,tones:['duotone'],solid:right}
  ]});
}
{
  /* Preact atom: outlined hex tile with two crossing elliptical orbits and centre. */
  const hex = 'M12 2L20.66 7V17L12 22L3.34 17V7Z';
  const atom = 'M12 12C8.5 8.1 5.1 7.2 4.1 9C3.1 10.8 5.9 14.1 10 16.7C14.1 19.3 18.1 19.7 19 18C20 16.2 16.8 12.8 12 12ZM12 12C15.5 8.1 18.9 7.2 19.9 9C20.9 10.8 18.1 14.1 14 16.7C9.9 19.3 5.9 19.7 5 18C4 16.2 7.2 12.8 12 12Z';
  const dot = C(12,12,1.33);
  icon({name:'preact',src:'own',keys: 'javascript, framework, atom, hexagon, frontend, web, component, logo',parts:[
    {style:'line',line:hex,body:hex},{style:'line',line:atom,body:atom,tone:2},{style:'line',fill:dot,tone:2},
    {style:'solid',solid:hex+atom+dot},{style:'solid',tone:2,tones:['duotone'],solid:atom+dot}
  ]});
}
{
  /* Qwik faceted Q mark, built from its measured angular pieces. */
  const facets = 'M13.75 2.09L15.58 2.08Q17.48 2.63 17.95 3.5L20.35 7.87L21.04 9.21Q21.56 10.2 20.68 12.25L15.29 18.38L14.64 12.09L16.39 10.38Z M3.16 9.43L6.37 3.3Q6.88 2.48 8.74 2L14.19 2.1L17.34 7.28Q17.73 8.01 17.32 9.44L15.99 10.8L8.84 2.61L5.68 7Z M2.65 9.07L8.83 2.64L9.79 8.96L7.87 10.73L11.63 19.25L8.49 19.22Q6.63 19.21 6.15 17.85L3.01 12.39Q2.4 11.31 3.48 9.07Z M6.9 11.61L7.87 10.69L15.3 18.35L15.22 19.29L10.06 19.23L6.85 14.38Z M10.07 19.23L15.35 18.38L18.83 21.99Z M15.29 18.39L17.28 18.14L19.04 21.79Z M7.85 10.67L9.75 8.91L8.84 2.63L16 10.77L14.73 12.1L15.28 18.37Z';
  const cool = 'M2.65 9.07L8.83 2.64L9.79 8.96L7.87 10.73L11.63 19.25L8.49 19.22Q6.63 19.21 6.15 17.85L3.01 12.39Q2.4 11.31 3.48 9.07Z M6.9 11.61L7.87 10.69L15.3 18.35L15.22 19.29L10.06 19.23L6.85 14.38Z';
  const silhouette = (s,b) => facets;
  icon({name:'qwik',src:'own',keys: 'javascript, framework, speed, web, frontend, q, components, logo',parts:[
    {style:'line',line:silhouette,body:silhouette},{style:'solid',tones:['normal'],solid:silhouette},{style:'solid',tones:['duotone'],solid: (s, b) => silhouette(s, b) +cool},{style:'solid',tone:2,tones:['duotone'],solid:cool}
  ]});
}


