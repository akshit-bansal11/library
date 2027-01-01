/* Four redo marks, rebuilt from the measured reference geometry. */
{
  const cap = (x1, y1, x2, y2, r) => {
    const dx=x2-x1, dy=y2-y1, len=Math.hypot(dx,dy), nx=-dy/len*r, ny=dx/len*r;
    return `M${(x1+nx).toFixed(3)} ${(y1+ny).toFixed(3)}L${(x2+nx).toFixed(3)} ${(y2+ny).toFixed(3)}A${r} ${r} 0 0 1 ${(x2-nx).toFixed(3)} ${(y2-ny).toFixed(3)}L${(x1-nx).toFixed(3)} ${(y1-ny).toFixed(3)}A${r} ${r} 0 0 1 ${(x1+nx).toFixed(3)} ${(y1+ny).toFixed(3)}Z`;
  };
  const outline = (d, tone=1) => ({ line:d, body:d, solid:d, tone });
  {
    /* Slack's four interlocking elbow bars, each with a round free end. */
    const a='M9.34 2C8.23 2 7.34 2.9 7.34 4V7.33H4.02C2.91 7.33 2.02 8.23 2.02 9.33C2.02 10.44 2.91 11.33 4.02 11.33H9.34C10.44 11.33 11.34 10.44 11.34 9.33V4C11.34 2.9 10.44 2 9.34 2Z';
    const b='M14.66 2C13.56 2 12.66 2.9 12.67 4V9.33C12.66 10.44 13.56 11.33 14.66 11.33H19.98C21.09 11.33 21.98 10.44 21.98 9.33C21.98 8.23 21.09 7.33 19.98 7.33H16.66V4C16.66 2.9 15.77 2 14.66 2Z';
    const c='M14.66 12.67C13.56 12.67 12.66 13.56 12.67 14.67V20C12.66 21.1 13.56 22 14.66 22C15.76 22 16.66 21.1 16.66 20V16.67H19.98C21.09 16.67 21.98 15.77 21.98 14.67C21.98 13.56 21.09 12.67 19.98 12.67H14.66Z';
    const d='M4.02 12.67C2.91 12.67 2.02 13.56 2.02 14.67C2.02 15.77 2.91 16.67 4.02 16.67H7.34V20C7.34 21.1 8.23 22 9.34 22C10.44 22 11.34 21.1 11.33 20V14.67C11.34 13.56 10.44 12.67 9.34 12.67H4.02Z';
    icon({name:'slack',src:'own',keys:'slack, work, chat, message, team, communication',parts:[
      outline(a,1),outline(b,2),outline(c,1),outline(d,2)
    ]});
  }
  {
    /* Three broad, round ended Sourcegraph strokes crossing at the centre. */
    const strokes=[cap(9.8,4,14,20,2.02),cap(17.4,5.7,6.6,18.3,2.02),cap(3.6,9.4,20.4,14.6,2.02)];
    const center=[L([9.8,4],[14,20]),L([17.4,5.7],[6.6,18.3]),L([3.6,9.4],[20.4,14.6])];
    icon({name:'sourcegraph',src:'own',keys:'sourcegraph, graph, crossing, bars, search, code',parts:center.map((p,i)=>({line:p,body:strokes[i],solid:strokes[i],tone:i===2?2:1}))});
  }
  {
    /* Tauri's two opposing curled bands and the two small circular nodes. */
    const upper='M6.67 7.12C7.62 4.05 10.47 1.97 13.68 2C16.89 2.03 19.7 4.17 20.59 7.25C21.48 10.34 20.24 13.64 17.54 15.38C16.78 15.87 15.93 16.22 15.04 16.4C15.29 15.66 15.38 14.87 15.29 14.1C17.36 13.37 18.74 11.39 18.71 9.19C18.67 6.99 17.23 5.06 15.12 4.41C13.02 3.75 10.74 4.51 9.46 6.3C8.49 6.41 7.54 6.69 6.67 7.12Z';
    const lower='M17.33 16.89C16.38 19.96 13.53 22.03 10.32 22C7.11 21.97 4.3 19.84 3.41 16.76C2.52 13.67 3.75 10.37 6.44 8.63C7.21 8.13 8.07 7.78 8.97 7.6C8.7 8.34 8.6 9.13 8.69 9.91C6.61 10.65 5.25 12.63 5.29 14.82C5.34 17.02 6.78 18.94 8.88 19.59C10.98 20.25 13.26 19.48 14.54 17.7C15.51 17.59 16.45 17.32 17.33 16.89Z';
    const node1=C(13.6,9.28,1.9), node2=C(10.4,14.73,1.9);
    icon({name:'tauri',src:'own',keys:'tauri, code, desktop, framework, orbit, nodes',parts:[
      outline(upper,1),outline(lower,2),{fill:node1,solid:node1,tone:2},{fill:node2,solid:node2,tone:1}
    ]});
  }
  {
    /* PowerSync's pair of opposing angular link loops. */
    const top='M21.78 12.41L19.4 8.39Q18.82 7.58 17.97 7.58H15.51L16.28 9.15H17.36Q17.96 9.15 18.31 9.69L20.08 12.68Q20.38 13.21 20.08 13.74L18.31 16.73Q17.96 17.27 17.36 17.27H13.81Q13.22 17.27 12.87 16.73L9.27 10.55L7.64 11.05L11.78 18.04Q12.37 18.84 13.2 18.84H17.97Q18.82 18.84 19.4 18.04L21.78 14.01Q22.36 13.21 21.78 12.41Z';
    const bottom='M8.19 15.11L7.72 14.85H6.64Q6.04 14.85 5.69 14.31L3.92 11.32Q3.62 10.79 3.92 10.26L5.69 7.26Q6.04 6.73 6.64 6.73H10.19Q10.78 6.73 11.13 7.26L14.73 13.45L16.36 12.95L12.22 5.96Q11.63 5.16 10.8 5.16H6.03Q5.18 5.16 4.6 5.96L2.22 9.99Q1.64 10.79 2.22 11.59L4.6 15.61Q5.18 16.42 6.03 16.42H8.49L7.72 14.85Z';
    icon({name:'powersync',src:'own',keys:'powersync, sync, database, link, data, connector',parts:[
      {line:top,body:top,solid:top,tone:2},{line:bottom,body:bottom,solid:bottom,tone:1}
    ]});
  }
}
