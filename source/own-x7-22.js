/* Original instrument drawings for TASK-x7. */
{
  const sitarBody = s => `M7.1 13.4L14.2 4.1Q15 3.1 16 3.8L18.2 5.4Q19.2 6.1 18.4 7.1L11.3 16.4C14.7 17.5 16.4 20 15.2 21.1C14 22.2 11.7 20.5 10.2 18.5C8.1 20.2 5.4 20.7 4.1 19.5C2.7 18.2 4.1 15.4 7.1 13.4Z`;
  const gourd = s => `M7.2 13.1C4.2 13.6 2.4 15.8 3 18.1C3.7 20.8 7.2 21.8 10.1 19.6C11.6 18.5 12.2 16.4 11.1 14.8C10.2 13.5 8.8 13 7.2 13.1Z`;
  const neck = s => `M7.8 12.5L14.9 3.4L18.8 6.2L11.7 15.3Z`;
  icon({ name:'sitar', src:'own', keys:'sitar, string, instrument, gourd, fret, neck, music, plucked', parts:[
    {line:sitarBody,body:sitarBody,solid:gourd},
    {line:neck,body:neck,solid:neck,tone:2},
    {line:'M8.6 12.1L12.4 15.1M10.1 10.2L13.9 13.2M11.6 8.3L15.4 11.3M13.1 6.4L16.9 9.4',solid:'M8.5 12L12.5 15.2M10 10L14 13.2M11.5 8L15.5 11.2M13 6L17 9.2',width:2.5,tone:2},
    {line:'M7.2 13.6L10.5 16.1',solid:'M7.4 13.7L10.3 16',tone:2}
  ]});
}
{
  const bell = s => `M4.1 17.8C5.8 16.3 6.1 14.5 6.1 11.1C6.1 7.2 8.7 4.5 12 4.5C15.3 4.5 17.9 7.2 17.9 11.1C17.9 14.5 18.2 16.3 19.9 17.8Z`;
  icon({ name:'bell-instrument',src:'own',keys:'bell, handbell, chime, instrument, ringing, clapper, music, brass',parts:[
    {line:bell,body:bell,solid:bell},
    {line:'M9.1 4.8C9.1 2.9 10.3 2 12 2C13.7 2 14.9 2.9 14.9 4.8',solid:'M9 4.7C9 2.7 10.2 1.8 12 1.8C13.8 1.8 15 2.7 15 4.7',tone:2},
    {line:'M3.4 18.2H20.6M10.4 18.2C10.4 20.3 11 21.3 12 21.3C13 21.3 13.6 20.3 13.6 18.2',solid:'M3.4 17.8H20.6V19H3.4ZM10.5 18.7C10.5 20.8 11.1 21.8 12 21.8C12.9 21.8 13.5 20.8 13.5 18.7Z',tone:2}
  ]});
}
{
  const frame = s => `M3.1 7.1L20.9 7.1L19 18.9L5 18.9Z`;
  icon({name:'xylophone',src:'own',keys:'xylophone, mallet, bars, percussion, instrument, wooden, music, struck',parts:[
    {line:frame,body:frame,solid:frame},
    {line:'M5 9H19.3M4.7 11.7H18.8M4.4 14.4H18.3M4.1 17.1H17.9',solid:'M5 8.5H19.4V9.8H5ZM4.7 11.2H19V12.5H4.7ZM4.4 13.9H18.5V15.2H4.4ZM4.1 16.6H18V17.9H4.1Z',tone:2},
    {line:'M7.1 4L12.1 8.3M16.8 3.4L12.8 8.1',solid:'M6.3 3.5L7.4 2.6L13 7.5L12 8.7ZM17.2 2.5L18.5 3.3L13.4 9.1L12.2 8.2Z',width:2.5,tone:2}
  ]});
}
{
  const left = `M5.4 2.8C2.3 3.1 1.5 6.9 3.2 9.7C4.5 11.8 6.8 12.2 9.1 11.1L12.1 16.2L10 20.1L12 21.2L14.6 16.5L10.2 10.1C11.5 7.5 10.5 4.4 8.1 3.2C7.3 2.8 6.3 2.7 5.4 2.8Z`;
  const right = `M17.1 2.4C20 2.8 21 6.2 19.5 8.9C18.4 10.8 16.3 11.5 14.2 10.8L11.2 15.9L13.1 19.8L11 20.9L8.7 16.2L13.1 9.7C12 7.2 12.9 4.1 15.2 2.8C15.8 2.5 16.5 2.3 17.1 2.4Z`;
  icon({name:'maracas',src:'own',keys:'maracas, shaker, percussion, instrument, rattle, handle, music, pair',parts:[
    {line:left,body:left,solid:left},
    {line:right,body:right,solid:right,tone:2}
  ]});
}
{
  const note = (x,y,r) => `M${x-r} ${y}A${r} 3.1 -22 1 0 ${x+r} ${y}A${r} 3.1 -22 1 0 ${x-r} ${y}Z`;
  icon({name:'music-note',src:'own',keys:'music, note, quaver, eighth, sound, melody, stem, rhythm',parts:[
    {line:(s,b)=>`M8.4 16.9V4.2L19 3.2V15.3`,solid:'M7.2 16.5V3L20.2 3V15.5',width:2.5,tone:2},
    {line:note(6.3,18.1,3.4),body:note(6.3,18.1,3.4),solid:note(6.3,18.1,3.7)},
    {line:note(16.9,16.2,3.4),body:note(16.9,16.2,3.4),solid:note(16.9,16.2,3.7),tone:2}
  ]});
}
{
  const oval = (x,y) => `M${x-2.8} ${y}A2.8 3 0 1 0 ${x+2.8} ${y}A2.8 3 0 1 0 ${x-2.8} ${y}Z`;
  icon({name:'music-notes',src:'own',keys:'music, notes, beamed, melody, rhythm, sound, eighth, pair',parts:[
    {line:'M4 16V8.5L19.4 6V13.5',solid:'M2.8 16V7.5L20.6 4.5V13.8',width:2.5,tone:2},
    {line:'M4 8.5C7.2 10.1 11.2 10.6 19.4 8',solid:'M4 7.4C8.7 9 13.9 8.1 20 6.2L20.2 9.8C14 11.5 8.5 12.1 4 10.9Z',tone:2},
    {line:oval(4,18),body:oval(4,18),solid:oval(4,18)},
    {line:oval(19.4,15.5),body:oval(19.4,15.5),solid:oval(19.4,15.5),tone:2}
  ]});
}
{
  const clef = 'M12.7 20.5C9 20.5 7.3 18.5 8 16.3C8.7 14.1 12.1 13.4 14 15.2C16 17 14.3 19.8 11.5 19.5C8.5 19.2 6.5 16.6 7.2 13.1C8.1 8.7 12.8 6.1 13 4.1C13.1 2.9 11 2.5 9.9 3.8C8.3 5.8 11 7.8 13.2 9C16 11.1 18.4 13.9 18.4 17.4C18.4 20.7 16.4 22 14.4 22';
  icon({name:'treble-clef',src:'own',keys:'treble, clef, music, staff, g-clef, notation, melody, symbol',parts:[
    {line:clef,solid:clef,width:2.4},
    {line:'M3 13.2H21',body:'M3 12.6H21V13.8H3Z',solid:'M3 12.6H21V13.8H3Z',tone:2}
  ]});
}
{
  const clef = 'M6.3 5.2C6.3 3.8 8 3 10.1 3.2C13.4 3.7 14.8 6.2 13.4 8.5C12 10.8 8.8 11.4 6.2 13.1C3.7 14.8 3.2 18.3 5.2 20.2C7 22 10.7 21.7 13.1 19.9C15.8 17.9 17.3 14.4 16.6 11.1C16 8.4 14.4 6.9 12.9 6.4';
  icon({name:'bass-clef',src:'own',keys:'bass, clef, music, staff, f-clef, notation, low, symbol',parts:[
    {line:clef,solid:clef,width:2.5},
    {line:'M17.4 7.4C18.3 6.5 19.1 6.5 19.8 7.3M17.4 10.6C18.3 9.7 19.1 9.7 19.8 10.5',body:C(18.6,7.4,1.1)+C(18.6,10.6,1.1),solid:C(18.6,7.4,1.25)+C(18.6,10.6,1.25),tone:2}
  ]});
}
{
  const body = s => `M4 21L8.4 4.2Q8.7 3 10 3H14Q15.3 3 15.6 4.2L20 21Z`;
  icon({name:'metronome',src:'own',keys:'metronome, tempo, beat, music, pendulum, rhythm, instrument, timing',parts:[
    {line:body,body,solid:body},
    {line:'M12 17L15.2 7.2M11.7 17.2L7.8 17.2',solid:'M11.1 17.2L14.8 6.8L16.2 7.3L12.4 17.8Z',tone:2},
    {line:'M7.1 17.7H16.9',solid:'M7.1 17.1H16.9V18.5H7.1Z'},
    {line:'M3.2 21H20.8',solid:'M3 20.2H21V21.8H3Z',tone:2}
  ]});
}
