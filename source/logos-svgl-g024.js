/* Six work logos, measured from review/ref/geometry/. */
{
  const hole = (x, y, r) => `M${x-r} ${y}a${r} ${r} 0 1 1 ${2*r} 0a${r} ${r} 0 1 1 ${-2*r} 0Z`;
  const roundedBox = (x, y, X, Y, r) => `M${x+r} ${y}H${X-r}Q${X} ${y} ${X} ${y+r}V${Y-r}Q${X} ${Y} ${X-r} ${Y}H${x+r}Q${x} ${Y} ${x} ${Y-r}V${y+r}Q${x} ${y} ${x+r} ${y}Z`;
  const hex = (x, y, w, h, r=.38) => `M${x+w*.5} ${y}L${x+w-r} ${y+h*.22}Q${x+w} ${y+h*.28} ${x+w} ${y+h*.38}V${y+h*.62}Q${x+w} ${y+h*.72} ${x+w-r} ${y+h*.78}L${x+w*.5} ${y+h}L${x+r} ${y+h*.78}Q${x} ${y+h*.72} ${x} ${y+h*.62}V${y+h*.38}Q${x} ${y+h*.28} ${x+r} ${y+h*.22}Z`;
  /* Headless UI: rounded square outline and the slanted filled inner plane. */
  {
    const frame = roundedBox(2,2,22,22,2.8) + roundedBox(4,4,20,20,1.45);
    const plane = 'M5.96 14.43L18.17 10.35C17.92 8.83 17.75 7.81 17.55 7.03C17.33 6.2 17.16 5.97 17.09 5.89C16.86 5.63 16.56 5.41 16.23 5.27C16.14 5.23 15.87 5.14 15.01 5.19C14.1 5.24 12.9 5.43 11.01 5.73C9.11 6.03 7.92 6.22 7.03 6.45C6.2 6.67 5.97 6.84 5.89 6.91C5.63 7.14 5.41 7.44 5.27 7.77C5.23 7.86 5.14 8.13 5.19 8.99C5.24 9.9 5.43 11.1 5.73 12.99C5.81 13.52 5.89 14 5.96 14.43Z';
    icon({name:'headless-ui',src:'own',keys: 'headless ui, interface, component, framework, design, gradient, square, logo',parts:[
      {style:'line',line:(s,b)=>roundedBox(3,3,21,21,2.8),body:frame},
      {style:'line',fill:plane,tone:2},
      {style:'solid',solid:'M2.59 13.49C2.01 9.82 1.72 7.99 2.35 6.52C2.68 5.75 3.18 5.07 3.81 4.52C5.01 3.47 6.84 3.18 10.51 2.6C14.18 2.01 16.01 1.72 17.48 2.35C18.25 2.68 18.93 3.18 19.48 3.81C20.53 5.01 20.82 6.84 21.4 10.51C21.99 14.18 22.28 16.01 21.65 17.48C21.32 18.25 20.82 18.93 20.19 19.48C18.99 20.53 17.16 20.82 13.49 21.41C9.82 21.99 7.99 22.28 6.52 21.65C5.75 21.32 5.07 20.82 4.52 20.19C3.47 18.99 3.18 17.16 2.6 13.49Z' + roundedBox(4,4,20,20,1.55), tones:['duotone']},
      {style:'solid',tones:['normal'],solid:'M2.59 13.49C2.01 9.82 1.72 7.99 2.35 6.52C2.68 5.75 3.18 5.07 3.81 4.52C5.01 3.47 6.84 3.18 10.51 2.6C14.18 2.01 16.01 1.72 17.48 2.35C18.25 2.68 18.93 3.18 19.48 3.81C20.53 5.01 20.82 6.84 21.4 10.51C21.99 14.18 22.28 16.01 21.65 17.48C21.32 18.25 20.82 18.93 20.19 19.48C18.99 20.53 17.16 20.82 13.49 21.41C9.82 21.99 7.99 22.28 6.52 21.65C5.75 21.32 5.07 20.82 4.52 20.19C3.47 18.99 3.18 17.16 2.6 13.49Z' + roundedBox(4,4,20,20,1.55) + plane},
      {style:'solid',tone:2,tones:['duotone'],solid:plane}
    ]});
  }
  /* Hono: outer flame and its inset flame. */
  {
    const flame='M12.37 2C12.43 1.99 12.47 2.01 12.51 2.04C14.01 3.86 15.41 5.75 16.73 7.7C17.7 9.17 18.53 10.73 19.22 12.36C20.31 15.28 19.74 17.82 17.51 19.97C15.56 21.62 13.31 22.27 10.77 21.9C7.72 21.28 5.65 19.52 4.56 16.62C4.28 15.68 4.18 14.71 4.28 13.73C4.44 12.04 4.84 10.4 5.48 8.83C5.75 8.19 6.1 7.6 6.53 7.06C6.88 7.48 7.21 7.91 7.53 8.35C7.68 8.5 7.83 8.65 7.99 8.79C9.22 6.36 10.68 4.1 12.37 2Z';
    const ember='M12.09 5.25C13.56 6.96 14.9 8.78 16.09 10.72C16.46 11.35 16.77 12.03 17.01 12.72C17.52 14.71 16.97 16.35 15.38 17.64C13.85 18.73 12.16 19.05 10.32 18.61C8.34 17.99 7.2 16.66 6.89 14.61C6.82 13.97 6.88 13.34 7.09 12.72C7.39 11.97 7.75 11.25 8.18 10.56L9.38 8.79C10.29 7.62 11.2 6.44 12.09 5.25Z';
    icon({name:'hono',src:'own',keys: 'hono, javascript, web, framework, flame, fire, runtime, logo',parts:[
      {style:'line',line:flame,body:flame},{style:'line',line:ember,tone:2,body:ember},
      {style:'solid',solid:flame+ember},{style:'solid',tone:2,tones:['duotone'],solid:ember}
    ]});
  }
  /* Hostgator: complete mascot silhouette with eyes, muzzle, teeth and limbs. */
  /* Hugo: four hexagonal letter badges. Each glyph is a cutout in solid. */
  /* Ivy Framework: one quarter disc with a curved inner edge. */
  {
    const leaf='M22 2L2 2L2 22C13.03 22 22 13.05 22 2Z';
    const inner='M21.25 2.75H2.75V21.25C12.96 21.25 21.25 12.96 21.25 2.75Z';
    const split='M2 2H12L2 12Z';
    const reverseSplit='M2 12L12 2H2Z';
    icon({name:'ivy-framework',src:'own',keys: 'ivy framework, quarter circle, green, interface, components, web, design, logo',parts:[
      {style:'line',line:inner,body:inner},{style:'line',line:'M2.75 12L12 2.75',tone:2},
      {style:'solid',solid:leaf+reverseSplit},{style:'solid',tone:2,tones:['duotone'],solid:split}
    ]});
  }
  /* Jasmine: five petal rotor inside a circular ring, plus five fine outer ticks. */
  {
    const ring=C(12,12,9.98)+hole(12,12,7.95);
    const petals='M10.83 5.63H13.17V9.77L12.78 10.24H11.22L10.83 9.77Z M6.38 8.84L10.36 10.09L10.75 10.63L10.28 12.12L9.66 12.27L5.67 11.02Z M7.39 16.26L9.81 12.9L10.44 12.74L11.69 13.6V14.3L9.27 17.59Z M14.73 17.59L12.31 14.3V13.6L13.56 12.74L14.19 12.9L16.61 16.26Z M17.63 8.84L18.33 11.02L14.42 12.27L13.8 12.12L13.33 10.63L13.72 10.09Z';
    const ticks='M14.27 9.38L15.59 6.49 M9.81 9.38L7.94 6.8 M5.98 14.15L8.72 12.59 M11.69 18.29V15.16 M18.09 14.15L15.05 13.21';
    icon({name:'jasmine',src:'own',keys: 'jasmine, testing, flower, rotor, framework, javascript, wheel, logo',parts:[
      {style:'line',line:C(12,12,9.25),body:C(12,12,9.25)},{style:'line',line:petals,tone:2,body:petals},{style:'line',line:(s,b)=>b?'':ticks,tone:2},
      {style:'solid',solid:ring+petals},{style:'solid',tone:2,tones:['duotone'],solid:petals}
    ]});
  }
}
