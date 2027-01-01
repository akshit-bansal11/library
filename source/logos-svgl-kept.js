/* Two marks kept from the first batch, which the queue's later file no longer holds. */
{
  const hex = (x, y, r = 2.9) => `M${x} ${y-r}L${x+r*0.866} ${y-r/2}L${x+r*0.866} ${y+r/2}L${x} ${y+r}L${x-r*0.866} ${y+r/2}L${x-r*0.866} ${y-r/2}Z`;
  const top = hex(5.8, 6.4) + hex(12, 4.3) + hex(18, 6.4);
  const bottom = hex(5.8, 17.7) + hex(12, 19.8) + hex(18, 15.4);
  const mid = hex(9, 12.1) + hex(15, 10) + hex(15, 14.2) + hex(18, 12.1);
  /* Rebuild connected, interlocking cells as one silhouette per colour region. */
  const blue = 'M5.8 3.5L8.31 4.95L8.31 7.85L5.8 9.3L3.29 7.85L3.29 4.95Z M12 1.4L14.51 2.85L14.51 5.75L12 7.2L9.49 5.75L9.49 2.85Z M5.8 14.8L8.31 16.25L8.31 19.15L5.8 20.6L3.29 19.15L3.29 16.25Z M12 16.9L14.51 18.35L14.51 21.25L12 22.7L9.49 21.25L9.49 18.35Z';
  const green = 'M18 3.5L20.51 4.95L20.51 7.85L18 9.3L15.49 7.85L15.49 4.95Z M15 9.6L17.51 11.05L17.51 13.95L15 15.4L12.49 13.95L12.49 11.05Z M18 12.7L20.51 14.15L20.51 17.05L18 18.5L15.49 17.05L15.49 14.15Z';
  icon({ name: 'devin', src: 'own', keys: 'devin, ai, coding, assistant, hexagon, cells, developer, logo', parts: [
    { line: (s,b) => b ? blue : blue, body: blue, solid: blue, tone: 1 },
    { line: green, body: green, solid: green, tone: 2 }
  ] });
}
{
  const frame = box(2,2.25,22,21.75), inset = box(2.82,3.08,21.16,20.96);
  const ts = 'M8.66 8.83H6.57L6.65 7.67H11.96L12.17 8.73H9.99V15.82H8.66Z M12.9 15.59V14.23C13.48 14.58 14.13 14.75 14.76 14.75C15.66 14.75 16.03 14.28 16.03 13.75C16.03 13.28 15.8 12.89 14.93 12.38L14.48 12.15C13.2 11.43 12.83 10.69 12.83 9.76C12.83 8.5 13.71 7.48 15.38 7.48C16.11 7.48 16.6 7.59 16.92 7.76V9.07C16.51 8.82 15.98 8.69 15.4 8.69C14.45 8.69 14.13 9.24 14.13 9.68C14.13 10.15 14.37 10.5 15.23 10.97L15.62 11.18C17.04 11.96 17.4 12.72 17.4 13.65C17.4 15.03 16.39 15.98 14.76 15.98C14.02 15.98 13.36 15.85 12.9 15.59Z';
  const back = 'M2 2.25H22V21.75H2Z';
  icon({ name:'technical-communication-suite', src:'own', keys:'adobe, technical, communication, suite, ts, publishing, tile, logo', parts:[
    { line: (s,b)=> frame + inset, body: back, solid: back + ts, tone:1 },
    { tone:2, fill:ts, solid:ts, style:'solid', tones:['duotone'] },
    { tone:2, fill:ts, style:'line' }
  ] });
}
