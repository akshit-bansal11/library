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
  /* Preact atom: outlined hex tile with two crossing elliptical orbits and centre. */
  const hex = 'M12 2L20.66 7V17L12 22L3.34 17V7Z';
  const atom = 'M12 12C8.5 8.1 5.1 7.2 4.1 9C3.1 10.8 5.9 14.1 10 16.7C14.1 19.3 18.1 19.7 19 18C20 16.2 16.8 12.8 12 12ZM12 12C15.5 8.1 18.9 7.2 19.9 9C20.9 10.8 18.1 14.1 14 16.7C9.9 19.3 5.9 19.7 5 18C4 16.2 7.2 12.8 12 12Z';
  const dot = C(12,12,1.33);
  icon({name:'preact',src:'own',keys: 'javascript, framework, atom, hexagon, frontend, web, component, logo',parts:[
    {style:'line',line:hex,body:hex},{style:'line',line:atom,body:atom,tone:2},{style:'line',fill:dot,tone:2},
    {style:'solid',solid:hex+atom+dot},{style:'solid',tone:2,tones:['duotone'],solid:atom+dot}
  ]});
}
