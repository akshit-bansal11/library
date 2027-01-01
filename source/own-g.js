/* Independently measured general icons. */
{
  const bar = (x, y, X, Y, r = 1.25) => `M${x+r} ${y}H${X-r}Q${X} ${y} ${X} ${y+r}V${Y-r}Q${X} ${Y} ${X-r} ${Y}H${x+r}Q${x} ${Y} ${x} ${Y-r}V${y+r}Q${x} ${y} ${x+r} ${y}Z`;
  const arrowLeft = `M20 12H4M4 12L9 7M4 12L9 17`;
  const arrowLeftSolid = bar(7.25,10.75,20,13.25)+`M2.5 12L9 5.5V9.25H10.25V14.75H9V18.5Z`;
  icon({name:'arrow-left',src:'own',keys:'arrow, left, back, previous, direction, navigate',parts:[
    {line:arrowLeft,body:arrowLeft,solid:arrowLeftSolid},
    {tone:2,tones:['duotone'],line:'M4 12L9 7',body:'M4 12L9 7',solid:'M2.5 12L9 5.5V9.25H10.25V12Z'}
  ]});
  const arrowUp = `M12 20V4M12 4L7 9M12 4L17 9`;
  const arrowUpSolid = bar(10.75,4,13.25,16.75)+`M12 2.5L18.5 9H14.75V10.25H9.25V9H5.5Z`;
  icon({name:'arrow-up',src:'own',keys:'arrow, up, north, raise, previous, direction',parts:[
    {line:arrowUp,body:arrowUp,solid:arrowUpSolid},
    {tone:2,tones:['duotone'],line:'M12 4L17 9',body:'M12 4L17 9',solid:'M12 2.5L18.5 9H14.75V10.25H12Z'}
  ]});
  const chev = `M5 15.5L12 8.5L19 15.5`;
  const chevFill = `M3.5 15.2L5.3 17L12 10.3L18.7 17L20.5 15.2L12 6.7Z`;
  icon({name:'chevron-up',src:'own',keys:'chevron, up, fold, expand, collapse, direction',parts:[
    {line:chev,body:chev,solid:chevFill},
    {tone:2,tones:['duotone'],line:'M5 15.5L12 8.5',body:'M5 15.5L12 8.5',solid:'M3.5 15.2L5.3 17L12 10.3V6.7Z'}
  ]});
}
{
  const round = (x, y, X, Y, r) => `M${x+r} ${y}H${X-r}Q${X} ${y} ${X} ${y+r}V${Y-r}Q${X} ${Y} ${X-r} ${Y}H${x+r}Q${x} ${Y} ${x} ${Y-r}V${y+r}Q${x} ${y} ${x+r} ${y}Z`;
  const framed = (x, y, X, Y, r, i=1.5) => sharp => round(x,y,X,Y,sharp?0:r)+round(x+i,y+i,X-i,Y-i,sharp?0:Math.max(0,r-i));
  const disk = (x,y,r) => `M${x-r} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0Z`;
  const bar = (x,y,X,Y) => round(x,y,X,Y,Math.min(.75,(Y-y)/2));
  const menuItems = `M7 12H17M7 16H17`;
  icon({name:'menu-dropdown',src:'own',keys:'menu, dropdown, panel, rows, navigation, layout',parts:[
    {line:'M4 4.5H20V8.5H4Z',body:'M4 4.5H20V8.5H4Z',solid:framed(3.5,4,20.5,9,1)},
    {line:'M5 10.5H19V19.5H5Z',body:'M5 10.5H19V19.5H5Z',solid:framed(4.5,10,19.5,20,1.5)},
    {line:menuItems,body:menuItems,solid:bar(6.5,11.5,17.5,12.5)+bar(6.5,15.5,17.5,16.5)},
    {tone:2,tones:['duotone'],line:'M7 6.5H11',body:'M7 6.5H11',solid:bar(6.5,6,11.5,7)}
  ]});
  icon({name:'menu-fullscreen',src:'own',keys:'menu, full screen, phone, navigation, rows, layout',parts:[
    {line:'M4 3.5H20V20.5H4Z',body:'M4 3.5H20V20.5H4Z',solid:framed(3.5,3,20.5,21,1.5)},
    {line:'M7 8H17M7 12H17M7 16H17',body:'M7 8H17M7 12H17M7 16H17',solid:bar(6.5,7.5,17.5,8.5)+bar(6.5,11.5,17.5,12.5)+bar(6.5,15.5,17.5,16.5)},
    {tone:2,tones:['duotone'],line:'M7 5.5H12',body:'M7 5.5H12',solid:bar(6.5,5,12.5,6)}
  ]});
  icon({name:'bottom-sheet',src:'own',keys:'bottom, sheet, panel, phone, slide, layout',parts:[
    {line:'M4 3.5H20V20.5H4Z',body:'M4 3.5H20V20.5H4Z',solid:framed(3.5,3,20.5,21,1.5)},
    {line:'M5.5 13H18.5V19H5.5Z',body:'M5.5 13H18.5V19H5.5Z',solid:framed(5,12.5,19,19.5,1)},
    {line:'M8 15.5H16',body:'M8 15.5H16',solid:bar(7.5,15,16.5,16)},
    {tone:2,tones:['duotone'],line:'M9 5.5H15',body:'M9 5.5H15',solid:bar(8.5,5,15.5,6)}
  ]});
  const polar = (a,r) => [12+r*Math.cos(a*Math.PI/180),12+r*Math.sin(a*Math.PI/180)];
  const choices = [205,240,275,310,345].map(a=>{const [x,y]=polar(a,7.1);return disk(+x.toFixed(2),+y.toFixed(2),1.05)}).join('');
  const choicesSolid = [205,240,275,310,345].map(a=>{const [x,y]=polar(a,7.1);return disk(+x.toFixed(2),+y.toFixed(2),1.4)}).join('');
  icon({name:'radial-menu',src:'own',keys:'radial, menu, choices, round, button, controls',parts:[
    {line:choices,body:choices,solid:choicesSolid},
    {line:disk(12,12,3.25),body:disk(12,12,3.25),solid:disk(12,12,3.75)},
    {tone:2,tones:['duotone'],line:disk(12,4.9,1.05),body:disk(12,4.9,1.05),solid:disk(12,4.9,1.4)}
  ]});
  icon({name:'push-panel',src:'own',keys:'push, panel, page, side, slide, layout',parts:[
    {line:'M4 4H13V20H4Z',body:'M4 4H13V20H4Z',solid:framed(3.5,3.5,13.5,20.5,1.5)},
    {line:'M16 9L20 12L16 15M20 12H10',body:'M16 9L20 12L16 15M20 12H10',solid:'M15.2 7.7L21.5 12L15.2 16.3L14.1 14.7L17.6 12.9H9.5V11.1H17.6L14.1 9.3Z'},
    {line:'M6 8H11M6 12H11M6 16H11',body:'M6 8H11M6 12H11M6 16H11',solid:bar(5.5,7.5,11.5,8.5)+bar(5.5,11.5,11.5,12.5)+bar(5.5,15.5,11.5,16.5)},
    {tone:2,tones:['duotone'],line:'M6 6H11',body:'M6 6H11',solid:bar(5.5,5.5,11.5,6.5)}
  ]});
  icon({name:'burger',src:'own',keys:'burger, hamburger, bun, salad, patty, food',parts:[
    {line:'M4 10A8 5.5 0 0 1 20 10',body:'M4 10A8 5.5 0 0 1 20 10',solid:'M3.5 10A8.5 6 0 0 1 20.5 10Z'},
    {line:'M4 11.5L6 10.5L8 12L10 10.5L12 12L14 10.5L16 12L18 10.5L20 11.5',body:'M4 11.5L6 10.5L8 12L10 10.5L12 12L14 10.5L16 12L18 10.5L20 11.5',solid:'M3.5 11.2L6 9.8L8 11.3L10 9.8L12 11.3L14 9.8L16 11.3L18 9.8L20.5 11.2V12.8L18 14L16 12.7L14 14L12 12.7L10 14L8 12.7L6 14L3.5 12.8Z'},
    {line:'M4 14H20M5 17A7.5 2.5 0 0 0 19 17',body:'M4 14H20M5 17A7.5 2.5 0 0 0 19 17',solid:'M4 14H20V15Q20 19.5 12 19.5Q4 19.5 4 15Z'},
    {tone:2,tones:['duotone'],line:'M6 14H18',body:'M6 14H18',solid:'M5.5 13.5H18.5V15.5H5.5Z'}
  ]});
  icon({name:'drawer',src:'own',keys:'cabinet, drawer, storage, furniture, handle, wood',parts:[
    {line:'M5 3.5H19V20.5H5Z',body:'M5 3.5H19V20.5H5Z',solid:framed(4.5,3,19.5,21,1.5)},
    {line:'M6.5 5.5H17.5V10.5H6.5ZM6.5 13.5H17.5V18.5H6.5Z',body:'M6.5 5.5H17.5V10.5H6.5ZM6.5 13.5H17.5V18.5H6.5Z',solid:sharp=>framed(6,5,18,11,1)(sharp)+framed(6,13,18,19,1)(sharp)},
    {line:'M11 8H13M11 16H13',body:'M11 8H13M11 16H13',solid:bar(10.5,7.5,13.5,8.5)+bar(10.5,15.5,13.5,16.5)},
    {tone:2,tones:['duotone'],line:'M6.5 11.5H17.5',body:'M6.5 11.5H17.5',solid:bar(6,11,18,12)}
  ]});
  icon({name:'blinds',src:'own',keys:'window, blinds, slats, shade, cord, light',parts:[
    {line:'M4 4H20M5 4V20M19 4V20',body:'M4 4H20M5 4V20M19 4V20',solid:'M3.5 3.5H20.5V4.5H3.5ZM4.5 4V20H5.5V4ZM18.5 4V20H19.5V4Z'},
    {line:'M6 7H18M6 10H18M6 13H18M6 16H18',body:'M6 7H18M6 10H18M6 13H18M6 16H18',solid:bar(5.5,6.5,18.5,7.5)+bar(5.5,9.5,18.5,10.5)+bar(5.5,12.5,18.5,13.5)+bar(5.5,15.5,18.5,16.5)},
    {line:'M12 4V19',body:'M12 4V19',solid:bar(11.5,4,12.5,19)},
    {tone:2,tones:['duotone'],line:'M8 18H16',body:'M8 18H16',solid:bar(7.5,17.5,16.5,18.5)}
  ]});
}
{
  const dot = (x,y,r) => `M${x-r} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0Z`;
  const bar = (x,y,X,Y,r=.75) => `M${x+r} ${y}H${X-r}Q${X} ${y} ${X} ${y+r}V${Y-r}Q${X} ${Y} ${X-r} ${Y}H${x+r}Q${x} ${Y} ${x} ${Y-r}V${y+r}Q${x} ${y} ${x+r} ${y}Z`;
  const combo = (line,solid,accent,accentSolid) => [
    {line,body:line,solid},
    {tone:2,tones:['duotone'],line:accent,body:accent,solid:accentSolid}
  ];
  const roundBox = (x,y,X,Y,r=3) => `M${x+r} ${y}H${X-r}Q${X} ${y} ${X} ${y+r}V${Y-r}Q${X} ${Y} ${X-r} ${Y}H${x+r}Q${x} ${Y} ${x} ${Y-r}V${y+r}Q${x} ${y} ${x+r} ${y}Z`;
  const frameCircleLine = `M12 2.75A9.25 9.25 0 1 1 12 21.25A9.25 9.25 0 1 1 12 2.75Z`;
  const frameCircleSolid = `${dot(12,12,10)}${dot(12,12,7.5)}`;
  const frameSquareLine = (sharp,bold) => roundBox(3.25,3.25,20.75,20.75,sharp ? 0 : 3);
  const frameSquareSolid = (sharp,bold) => roundBox(2.6,2.6,21.4,21.4,sharp ? 0 : 2.4)+roundBox(5.5,5.5,18.5,18.5,sharp ? 0 : 1.5);

  const four = [dot(7.75,7.75,1.3),dot(16.25,7.75,1.3),dot(7.75,16.25,1.3),dot(16.25,16.25,1.3)].join('');
  const fourSolid = [dot(7.75,7.75,1.85),dot(16.25,7.75,1.85),dot(7.75,16.25,1.85),dot(16.25,16.25,1.85)].join('');
  icon({name:'dots-four',src:'own',keys:'four, dots, grid, overflow, controls, launcher',parts:combo(four,fourSolid,dot(7.75,7.75,1.3),dot(7.75,7.75,1.85))});

  const ninePts = [6.5,12,17.5];
  const nine = ninePts.flatMap(y=>ninePts.map(x=>dot(x,y,1.15))).join('');
  const nineSolid = ninePts.flatMap(y=>ninePts.map(x=>dot(x,y,1.6))).join('');
  icon({name:'dots-nine',src:'own',keys:'nine, dots, grid, apps, launcher, controls',parts:combo(nine,nineSolid,dot(12,12,1.15),dot(12,12,1.6))});

  const menuLines = `M8 8H16M8 12H16M8 16H16`;
  const menuLinesSolid = bar(7,6.75,17,9.25)+bar(7,10.75,17,13.25)+bar(7,14.75,17,17.25);
  icon({name:'menu-circle',src:'own',keys:'menu, circle, button, lines, options, controls',parts:[
    {line:frameCircleLine,body:frameCircleLine,solid:frameCircleSolid},
    {line:menuLines,body:menuLines,solid:menuLinesSolid},
    {tone:2,tones:['duotone'],line:'M8 12H13',body:'M8 12H13',solid:bar(7,10.75,14,13.25)}
  ]});

  const sqLine = frameSquareLine, sqSolid = frameSquareSolid;
  icon({name:'menu-square',src:'own',keys:'menu, square, button, lines, options, controls',parts:[
    {line:sqLine,body:sqLine,solid:sqSolid},
    {line:menuLines,body:menuLines,solid:menuLinesSolid},
    {tone:2,tones:['duotone'],line:'M8 12H13',body:'M8 12H13',solid:bar(7,10.75,14,13.25)}
  ]});

  const pillLine = (sharp,bold) => roundBox(3.25,6.5,20.75,17.5,sharp ? 0 : 5.5);
  const pillSolid = (sharp,bold) => roundBox(2.6,5.85,21.4,18.15,sharp ? 0 : 6.15)+roundBox(5,8.25,19,15.75,sharp ? 0 : 3.75);
  icon({name:'menu-pill',src:'own',keys:'menu, pill, label, button, options, controls',parts:[
    {line:pillLine,body:pillLine,solid:(sharp,bold)=>pillSolid(sharp,bold)},
    {line:'M5.5 9H9.5M5.5 12H9.5M5.5 15H9.5',body:'M5.5 9H9.5M5.5 12H9.5M5.5 15H9.5',solid:bar(5,8.4,10,9.6)+bar(5,11.4,10,12.6)+bar(5,14.4,10,15.6)},
    {tone:2,tones:['duotone'],line:'M13.5 10.5H18.5V13.5H13.5Z',body:'M13.5 10.5H18.5V13.5H13.5Z',solid:bar(13,10,19,14)}
  ]});

  const badgeLines = `M4 7H16M4 12H16M4 17H16`;
  const badgeSolid = bar(3.5,5.75,16.5,8.25)+bar(3.5,10.75,16.5,13.25)+bar(3.5,15.75,16.5,18.25);
  icon({name:'menu-badge',src:'own',keys:'menu, badge, unread, dot, notice, controls',parts:combo(`M4 7H14.5M4 12H14.5M4 17H14.5`+dot(20,4,1.7),bar(3.5,5.75,15,8.25)+bar(3.5,10.75,15,13.25)+bar(3.5,15.75,15,18.25)+dot(20,4,2),dot(20,4,1.7),dot(20,4,2))});

  const close = `M8.5 8.5L15.5 15.5M15.5 8.5L8.5 15.5`;
  const closeSolid = `M7.6 8.45L8.45 7.6L12 11.15L15.55 7.6L16.4 8.45L12.85 12L16.4 15.55L15.55 16.4L12 12.85L8.45 16.4L7.6 15.55L11.15 12Z`;
  icon({name:'close-circle',src:'own',keys:'close, circle, button, dismiss, exit, controls',parts:[
    {line:frameCircleLine,body:frameCircleLine,solid:frameCircleSolid},
    {tone:2,line:close,body:close,solid:closeSolid},
    {tone:2,tones:['duotone'],line:'M8.5 8.5L12 12',body:'M8.5 8.5L12 12',solid:'M7.6 8.45L8.45 7.6L12 11.15V12.85Z'}
  ]});

  icon({name:'close-square',src:'own',keys:'close, square, button, dismiss, exit, controls',parts:[
    {line:sqLine,body:sqLine,solid:sqSolid},
    {tone:2,line:close,body:close,solid:closeSolid},
    {tone:2,tones:['duotone'],line:'M8.5 8.5L12 12',body:'M8.5 8.5L12 12',solid:'M7.6 8.45L8.45 7.6L12 11.15V12.85Z'}
  ]});

  const screen = (sharp,bold) => roundBox(3.25,4.25,20.75,19.75,sharp ? 0 : 2.5);
  const screenSolid = (sharp,bold) => roundBox(2.6,3.6,21.4,20.4,sharp ? 0 : 2)+roundBox(5.4,6.4,18.6,17.6,sharp ? 0 : 1.2);
  const panel = (sharp,bold) => roundBox(5.4,6.4,11.1,17.6,sharp ? 0 : 1.2);
  const panelSolid = (sharp,bold) => roundBox(5.4,6.4,11.1,17.6,sharp ? 0 : 1.2);
  const panelMarks = `M7 9.5H9.5M7 12H9.5M7 14.5H9.5`;
  const panelMarksSolid = bar(6.5,9,10,10)+bar(6.5,11.5,10,12.5)+bar(6.5,14,10,15);
  icon({name:'side-drawer',src:'own',keys:'side, drawer, panel, screen, layout, window',parts:[
    {line:screen,body:screen,solid:screenSolid},
    {tone:2,line:panel,body:panel,solid:panelSolid,cuts:[{d:panelMarksSolid}]},
    {line:'M11.1 6.5V17.5',body:'M11.1 6.5V17.5',solid:bar(10.65,6.5,11.55,17.5,.4)},
    {line:panelMarks,body:panelMarks,style:'line'}
  ]});
}
{
  const bar = (x, y, X, Y, r = .75) => `M${x+r} ${y}H${X-r}Q${X} ${y} ${X} ${y+r}V${Y-r}Q${X} ${Y} ${X-r} ${Y}H${x+r}Q${x} ${Y} ${x} ${Y-r}V${y+r}Q${x} ${y} ${x+r} ${y}Z`;
  const row = (x, y, X) => `M${x} ${y}H${X}`;
  const combo = (line, solid, accentLine, accentSolid) => [
    {line,body:line,solid},
    {tone:2,tones:['duotone'],line:accentLine,body:accentLine,solid:accentSolid}
  ];
  const two = `${row(4,8,20)}${row(4,16,20)}`;
  icon({name:'menu-two-lines',src:'own',keys:'menu, two, lines, navigation, options, control',parts:combo(two,bar(3.5,6.75,20.5,9.25)+bar(3.5,14.75,20.5,17.25),row(4,8,10),bar(3.5,6.75,10,9.25))});
  const stairs = `${row(4,6,10)}${row(4,12,15)}${row(4,18,20)}`;
  icon({name:'menu-stairs',src:'own',keys:'menu, stairs, lines, navigation, options, increasing',parts:combo(stairs,bar(3.5,4.75,10.5,7.25)+bar(3.5,10.75,15.5,13.25)+bar(3.5,16.75,20.5,19.25),row(4,6,10),bar(3.5,4.75,10.5,7.25))});
  const shortLong = `${row(15,6,20)}${row(10,12,20)}${row(4,18,20)}`;
  icon({name:'menu-short-long',src:'own',keys:'menu, short, long, right aligned, navigation, options',parts:combo(shortLong,bar(14.5,4.75,20.5,7.25)+bar(9.5,10.75,20.5,13.25)+bar(3.5,16.75,20.5,19.25),row(15,6,20),bar(14.5,4.75,20.5,7.25))});
  const wave = `M3.5 7Q6 4 8.5 7T13.5 7T18.5 7T20.5 7M3.5 12Q6 9 8.5 12T13.5 12T18.5 12T20.5 12M3.5 17Q6 14 8.5 17T13.5 17T18.5 17T20.5 17`;
  const waveSolid = `M3.5 6.2Q6 3.2 8.5 6.2T13.5 6.2T18.5 6.2T20.5 6.2V7.8Q18.5 7.8 17.3 7T13.5 7.8T9.7 7T3.5 7.8Z M3.5 11.2Q6 8.2 8.5 11.2T13.5 11.2T18.5 11.2T20.5 11.2V12.8Q18.5 12.8 17.3 12T13.5 12.8T9.7 12T3.5 12.8Z M3.5 16.2Q6 13.2 8.5 16.2T13.5 16.2T18.5 16.2T20.5 16.2V17.8Q18.5 17.8 17.3 17T13.5 17.8T9.7 17T3.5 17.8Z`;
  icon({name:'menu-wave',src:'own',keys:'menu, wave, wavy, lines, navigation, options',parts:combo(wave,waveSolid,'M3.5 7Q6 4 8.5 7T13.5 7T18.5 7T20.5 7',`M3.5 6.2Q6 3.2 8.5 6.2T13.5 6.2T18.5 6.2T20.5 6.2V7.8Q18.5 7.8 17.3 7T13.5 7.8T9.7 7T3.5 7.8Z`)});
  const zig = `M3.5 6L7 8L10.5 4.5L14 8L17.5 4.5L20.5 6M3.5 12L7 14L10.5 10.5L14 14L17.5 10.5L20.5 12M3.5 18L7 20L10.5 16.5L14 20L17.5 16.5L20.5 18`;
  const zigSolid = `M3 5.4L6.8 7.55L10.3 4L14 7.5L17.3 4L21 5.4L20 7.2L17.7 6.2L14 9.7L10.6 6.4L7.2 9.8L3.5 7.7Z M3 11.4L6.8 13.55L10.3 10L14 13.5L17.3 10L21 11.4L20 13.2L17.7 12.2L14 15.7L10.6 12.4L7.2 15.8L3.5 13.7Z M3 17.4L6.8 19.55L10.3 16L14 19.5L17.3 16L21 17.4L20 19.2L17.7 18.2L14 21.7L10.6 18.4L7.2 21.8L3.5 19.7Z`;
  icon({name:'menu-zigzag',src:'own',keys:'menu, zigzag, angular, lines, navigation, options',parts:combo(zig,zigSolid,'M3.5 6L7 8L10.5 4.5','M3 5.4L6.8 7.55L10.3 4L14 7.5L10.6 12.4L7.2 9.8L3.5 7.7Z')});
  const dots = `M12 4.5A1.5 1.5 0 1 0 12 7.5A1.5 1.5 0 1 0 12 4.5ZM12 10.5A1.5 1.5 0 1 0 12 13.5A1.5 1.5 0 1 0 12 10.5ZM12 16.5A1.5 1.5 0 1 0 12 19.5A1.5 1.5 0 1 0 12 16.5Z`;
  const dotsSolid = `M12 3.5A2.5 2.5 0 1 0 12 8.5A2.5 2.5 0 1 0 12 3.5ZM12 9.5A2.5 2.5 0 1 0 12 14.5A2.5 2.5 0 1 0 12 9.5ZM12 15.5A2.5 2.5 0 1 0 12 20.5A2.5 2.5 0 1 0 12 15.5Z`;
  icon({name:'more-vertical',src:'own',keys:'more, vertical, dots, actions, options, overflow',parts:combo(dots,dotsSolid,'M12 10.5A1.5 1.5 0 1 0 12 13.5A1.5 1.5 0 1 0 12 10.5','M12 9.5A2.5 2.5 0 1 0 12 14.5A2.5 2.5 0 1 0 12 9.5')});
}
