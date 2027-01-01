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
      {style:'line',line:(s,b)=>b?roundedBox(2.6,2.6,21.4,21.4,2.35)+roundedBox(4.9,4.9,19.1,19.1,1):frame,body:frame},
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
  {
    const body='M11.15 5.33C11.94 6.12 13.02 6.63 13.98 7.25C14.65 7.65 15.22 8.15 15.73 8.78C16.29 9.57 15.95 10.47 16.07 11.43C16.2 12.33 16.22 13.24 16.12 14.14C15.95 15.55 15.9 16.74 14.88 17.75C13.64 19.11 12.28 19.39 10.76 18.26C10.19 17.92 9.68 17.47 9.23 16.96L8.22 16C7.76 15.55 7.26 15.21 6.69 14.93C6.07 14.71 5.68 14.99 5.39 15.16C5.22 15.21 5 15.33 4.83 15.21L4.77 14.99L5.17 14.42C6.07 13.63 7.54 13.58 8.67 14.2C9.06 14.42 9.52 14.65 10.02 14.71C10.36 14.71 10.7 14.65 10.98 14.42C11.15 14.25 11.32 13.97 11.32 13.69C11.44 13.29 11.38 12.9 11.27 12.5C11.1 11.99 10.76 11.49 10.53 10.98C9.85 9.17 9.63 7.08 10.76 5.39Z';
    const snout='M6.86 14.99C7.65 15.38 8.5 16.29 9.35 17.25C10.42 18.55 13.07 20.41 15.28 17.47C17.31 14.71 16.35 10.81 16.24 10.41C16.18 10.24 14.32 7.87 12.62 7.53C12.17 7.93 12.06 8.61 12.68 9.79C13.69 11.83 14.48 14.76 12.68 16.57C12.45 16.79 12.11 17.02 11.77 17.13C10.48 17.59 9.8 16.79 9.01 16.06C8.42 15.48 7.67 15.11 6.86 14.99Z';
    const tail='M11.6 4.2C11.6 4.2 9.23 5.44 9.29 5.84C9.35 6.24 9.97 6.18 10.19 6.69C10.19 6.69 8.72 7.7 8.84 8.15C8.95 8.61 9.85 8.44 10.08 8.83C9.85 9.74 10.08 10.07 10.53 10.53C10.59 10.53 10.42 7.14 11.6 4.2Z';
    const head='M11.27 4.99C11.27 4.99 11.77 2.06 13.02 2C13.81 1.94 14.2 2.96 14.2 2.96C14.71 2.96 15.16 3.13 15.56 3.41C15.56 3.41 15.78 3.02 16.18 3.13C16.52 3.24 16.97 4.09 16.8 5.5C17.2 5.56 17.48 5.78 17.7 6.07C17.59 6.24 17.42 6.35 17.25 6.35C17.03 6.4 15.95 6.01 15.61 6.24C15.33 6.46 15.16 6.8 15.28 7.2C15.28 7.2 14.03 7.03 13.52 6.35C13.02 5.67 12.51 4.37 11.27 4.99Z';
    const foot='M10.7 16.4C10.93 16.06 11.32 15.83 11.77 15.89C12.9 16 12.56 17.42 12.28 18.26C12.06 18.83 11.94 19.45 11.94 20.07C11.94 20.86 12.23 21.14 11.89 21.42C11.27 21.88 10.53 22.05 9.8 21.99C9.18 21.88 9.12 20.52 10.19 20.18C10.48 19.56 10.48 18.88 10.42 18.21Z';
    const spots='M13.98 14.71C14.77 14.48 15.61 14.48 16.4 14.71L16.46 14.37C14.88 13.97 13.98 14.71 13.98 14.71ZM16.52 12.16L16.52 11.77C14.77 11.71 13.86 12.56 13.86 12.56C14.71 12.16 15.61 11.99 16.52 12.16ZM15.84 9.91L15.61 9.68C13.81 9.68 13.3 10.53 13.3 10.53C14.09 10.02 14.94 9.79 15.84 9.91Z';
    const muzzleLine='M6.86 14.99C8.1 15.25 8.5 16.29 9.35 17.25C10.42 18.55 13.07 20.41 15.28 17.47C17.31 14.71 16.35 10.81 16.24 10.41';
    icon({name:'hostgator',src:'own',keys: 'hostgator, hosting, alligator, mascot, web, server, animal, logo',parts:[
      {style:'line',line:body,body},{style:'line',line:snout,tone:2,body:snout},{style:'line',line:head,tone:2,body:head},{style:'line',line:tail,body:tail},
      {style:'line',line:muzzleLine,tone:2},{style:'line',fill:'M12.1 10.5a.55 .55 0 1 0 0 .01ZM14.1 10.1a.55 .55 0 1 0 0 .01ZM13.1 11.35a.55 .55 0 1 0 0 .01Z',tone:2},
      {style:'solid',solid:body+tail+foot+snout+head},{style:'solid',tone:2,tones:['duotone'],solid:snout+head+spots}
    ]});
  }
  /* Hugo: four hexagonal letter badges. Each glyph is a cutout in solid. */
  {
    const cells=[[2.18,9.43,'H'],[7.29,9.39,'U'],[12.42,9.42,'G'],[17.56,9.43,'O']];
    const glyph={H:'M3.25 13.4V10.62H3.83V11.63H4.79V10.62H5.37V13.4H4.79V12.18H3.83V13.4Z',U:'M8.35 10.71H8.91V12.21Q8.91 13.03 9.42 13.03Q9.87 13.03 9.87 12.24V10.71H10.44V12.17Q10.44 13.53 9.42 13.53Q8.35 13.53 8.35 12.19Z',G:'M15.89 11.98V12.39Q15.3 13.43 14.58 13.43Q13.19 13.43 13.19 12.02Q13.19 10.57 14.61 10.57Q15.45 10.57 15.82 11.21L15.39 11.57Q15.12 11.11 14.58 11.11Q13.74 11.11 13.74 12.02Q13.74 12.91 14.56 12.91Q15.05 12.91 15.3 12.39H14.65V11.88H15.89Z',O:'M19.7 10.57A1.43 1.43 0 1 1 19.7 13.43A1.43 1.43 0 1 1 19.7 10.57ZM19.7 11.1A.9 .9 0 1 0 19.7 12.9A.9 .9 0 1 0 19.7 11.1Z'};
    const outlines=cells.map(([x,y])=>hex(x,y,4.35,5.18)).join('');
    const cut=cells.map(([, ,c])=>glyph[c]).join('');
    const glyphs=cells.map(([, ,c])=>glyph[c]).join('');
    icon({name:'hugo',src:'own',keys: 'hugo, static site, generator, letters, badges, framework, web, logo',parts:[
      {style:'line',line:outlines,body:outlines},{style:'line',fill:glyphs,tone:2},
      {style:'solid',solid:outlines+cut},{style:'solid',tone:2,tones:['duotone'],solid:glyphs}
    ]});
  }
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
      {style:'line',line:C(12,12,9.25),body:C(12,12,9.25)},{style:'line',line:petals,tone:2,body:petals},{style:'line',line:ticks,tone:2},
      {style:'solid',solid:ring+petals},{style:'solid',tone:2,tones:['duotone'],solid:petals}
    ]});
  }
}
