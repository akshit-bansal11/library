/* SVGL logos: measured from review/ref/geometry and originals sheets. */
{
  const tile = P([[6.33,2],[17.67,2],[22,6.33],[22,17.67],[17.67,22],[6.33,22],[2,17.67],[2,6.33]], 2.1);
  const k = 'M8.64 15.65C7.28 18.68 10.19 19.44 12.34 17.67C12.97 19.66 15.35 18.17 16.2 16.63C17.42 14.29 17.75 11.6 17.13 9.04C15.79 4.16 9.13 4.15 7.98 9.07C7.71 9.92 7.71 10.9 7.56 11.92C7.47 12.42 7.42 12.75 7.22 13.29C7.12 13.61 6.96 13.87 6.72 14.34C6.33 15.06 6.49 16.45 8.47 15.72L8.65 15.64Z';
  const eyes = 'M11.6 11a.8 1.2 0 1 0 1.6 0a.8 1.2 0 1 0 -1.6 0ZM14.2 11a.8 1.2 0 1 0 1.6 0a.8 1.2 0 1 0 -1.6 0Z';
  icon({ name:'kiro', src:'own', keys: 'kiro, ai, assistant, code, editor, developer, logo, tile', parts:[
    { line:tile, body:tile, solid:tile+k+eyes },
    { tone:2, style:'line', fill:k+eyes },
    { tone:2, style:'solid', tones:['duotone'], solid:k+eyes }
  ]});
}
{
  const lobes = 'M8.28 15.31C10.73 12.86 10.73 8.89 8.28 6.44L3.84 2C2.66 3.18 2 4.77 2 6.44C2 8.1 2.66 9.7 3.84 10.88ZM17.56 15.73C15.11 13.28 11.14 13.28 8.69 15.73L13.12 20.16C15.58 22.61 19.55 22.61 22 20.16ZM3.85 20.15C5.03 21.33 6.62 21.99 8.29 21.99L8.29 15.72L2.01 15.72C2.01 17.38 2.67 18.98 3.85 20.15M19.28 9.16C16.82 6.71 12.85 6.71 10.4 9.16L14.84 13.6Z';
  icon({ name:'langchain', src:'own', keys: 'langchain, chain, link, framework, ai, agent, nodes, logo', parts:[
    { line:lobes, body:lobes, solid:lobes },
    { tone:2, tones:['duotone'], style:'solid', solid:'M8.28 15.31C10.73 12.86 10.73 8.89 8.28 6.44L3.84 2C2.66 3.18 2 4.77 2 6.44C2 8.1 2.66 9.7 3.84 10.88ZM17.56 15.73C15.11 13.28 11.14 13.28 8.69 15.73L13.12 20.16C15.58 22.61 19.55 22.61 22 20.16Z' }
  ]});
}
{
  const petal = (a) => { const rad=a*Math.PI/180, x=12+9*Math.cos(rad), y=12+9*Math.sin(rad); return `M12 12C${12+5*Math.cos((a-25)*Math.PI/180)} ${12+5*Math.sin((a-25)*Math.PI/180)} ${x-3.4*Math.sin(rad)} ${y+3.4*Math.cos(rad)} ${x} ${y}C${x+3.4*Math.sin(rad)} ${y-3.4*Math.cos(rad)} ${12+5*Math.cos((a+25)*Math.PI/180)} ${12+5*Math.sin((a+25)*Math.PI/180)} 12 12Z`; };
  const flower=[-90,-18,54,126,198].map(petal).join('');
  icon({ name:'leedlime', src:'own', keys: 'leedlime, flower, petals, leaf, ai, green, mark, logo', parts:[
    { line:flower, body:flower, solid:flower },
    { tone:2, tones:['duotone'], style:'solid', solid:petal(-90) }
  ]});
}
{
  const bolt='M9.49 6.34C9.32 7.15 8.47 11.66 8.3 12.6C8.13 13.53 8.89 14.34 9.62 14.34L10.77 14.34C11.06 14.34 11.53 14.55 11.36 15.36C11.19 16.13 11.02 16.94 10.85 17.7C10.68 18.47 11.57 18.77 11.96 18.17C12.34 17.57 15.19 13.02 15.49 12.43C15.79 11.83 15.28 10.89 14.47 10.89L12.89 10.89C12.47 10.89 12.43 10.6 12.55 9.96C12.72 9.32 12.89 8.51 13.19 7.32C13.49 6.13 12.34 5.49 11.74 5.49L10.3 5.49C10.13 5.49 9.66 5.53 9.49 6.34Z';
  
}
{
  const head='M6.1 14.2C6.1 11.6 7.4 9.7 9.2 9.1C9.4 7.8 10.5 7.1 12 7.1C13.5 7.1 14.6 7.8 14.8 9.1C16.6 9.7 17.9 11.6 17.9 14.2C17.9 16.9 15.4 18.5 12 18.5C8.6 18.5 6.1 16.9 6.1 14.2Z';
  const beak='M10.1 14.5Q12 13.3 13.9 14.5L12 16.7Z';
  const eyes='M8.2 10.5C7.2 9.3 6.1 8.9 5.2 9.5C4.5 10 4.7 11.2 5.8 11.5M15.8 10.5C16.8 9.3 17.9 8.9 18.8 9.5C19.5 10 19.3 11.2 18.2 11.5';
  const crown=[C(6.1,5.1,1.05),C(12,3.5,1.1),C(17.9,5.1,1.05),C(8.2,7.2,.76),C(10,6.6,.76),C(12,6.3,.76),C(14,6.6,.76),C(15.8,7.2,.76)].join('');
  const stalk='M6.1 6.1L5.4 8.2M12 4.6V6M17.9 6.1L18.6 8.2';
  icon({ name:'manifest', src:'own', keys: 'manifest, peacock, bird, ai, agent, head, feathers, logo', parts:[
    { line:head, body:head, solid:head + beak + C(9,12.6,1.2) + C(15,12.6,1.2) },
    { line:eyes, body:eyes, solid:eyes, width:.65 },
    { line:stalk, solid:stalk, width:.65 },
    { tone:2, line:crown, body:crown, solid:crown },
    { tone:2, style:'line', line:beak, fill:beak }, { tone:2, style:'solid', tones:['duotone'], solid:beak }
  ]});
}
{
  const mark='M4.72 12.81C6.22 12.81 7.44 14.02 7.44 15.5C7.44 16.99 6.22 18.2 4.72 18.2C3.22 18.2 2 16.99 2 15.5C2 14.02 3.22 12.81 4.72 12.81M8.28 5.8C9.78 5.8 11 7.01 11 8.5C11 8.62 10.99 8.75 10.98 8.87C10.84 9.85 10.64 10.95 11.19 11.77L11.83 12.71L11.99 12.9C12 12.92 12.03 12.93 12.05 12.93C12.07 12.93 12.09 12.92 12.1 12.9L12.23 12.71L12.82 11.85C13.4 10.99 13.19 9.83 13.09 8.79C13.08 8.71 13.08 8.62 13.08 8.53C13.08 7.04 14.3 5.84 15.8 5.84C17.3 5.84 18.52 7.04 18.52 8.53C18.52 8.68 18.51 8.82 18.49 8.96C18.34 9.88 18.13 10.91 18.6 11.72L18.87 12.15C19.12 12.56 19.58 12.78 20.05 12.92C21.18 13.24 22 14.28 22 15.5C22 16.99 20.78 18.2 19.28 18.2C17.78 18.2 16.56 16.99 16.56 15.5C16.56 15.34 16.57 15.19 16.6 15.04C16.76 14.12 16.97 13.11 16.51 12.31L15.91 11.29L15.88 11.24C15.87 11.23 15.85 11.22 15.83 11.22C15.81 11.22 15.79 11.23 15.77 11.24L15.14 12.18C14.57 13.02 14.79 14.15 14.92 15.15C14.93 15.26 14.94 15.38 14.94 15.5C14.94 16.99 13.72 18.2 12.22 18.2C10.72 18.2 9.5 16.99 9.5 15.5C9.5 14.45 9.67 13.27 9.07 12.39L9.02 12.32C8.55 11.61 7.7 11.26 6.95 10.85C6.12 10.38 5.56 9.51 5.56 8.5C5.56 7.01 6.78 5.8 8.28 5.8Z';
  icon({ name:'mastra', src:'own', keys: 'mastra, node, network, ai, agent, workflow, graph, logo', parts:[
    { line:mark, body:mark, solid:mark },
    { tone:2, tones:['duotone'], style:'solid', solid:C(4.72,15.5,2.72) }
  ]});
}

{
  const bolt = P([[8.5,2.75],[15.5,2.75],[13.8,9.5],[18,9.5],[10.5,21.25],[9,20.5],[10.3,14.5],[6,14.5]], 1);
  icon({ name: 'locofy', src: 'own', keys: 'locofy, lightning, bolt, design, code, builder, ai, logo', parts: [
    { line: bolt, body: bolt, solid: bolt }
  ] });
}
