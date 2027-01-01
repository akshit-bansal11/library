{
  const add = (name, keys, ...parts) => icon({ name, src: 'own', keys, parts: parts.flat() });

  { /* Hub in a ring, split by three tangents. */
    const blade = 'M12 7H20.66C21.5 8.45 22 10.2 22 12C22 17.5 17.5 22 12 22L16.35 14.5C16.75 13.75 17 12.9 17 12C17 9.25 14.75 7 12 7Z';
    const rim = C(12, 12, 9.25), hub = C(12, 12, 4.5), seams = 'M12 7.5H20.4M15.9 14.25L11.7 21.2M8.1 14.25L3.9 7';
    add('chromium', 'chromium, browser, open, source, web, chrome, engine, internet',
      { line: rim, body: rim }, { line: hub, tone: 2 }, { line: seams },
      { style: 'solid', solid: C(12, 12, 10) + C(12, 12, 5), cuts: [{ d: 'M12 6.2H20.15A10 10 0 0 1 20.66 7H12ZM17.02 14.9L12.95 21.95A10 10 0 0 1 12 22L16.33 14.5ZM6.98 14.9L2.91 7.85A10 10 0 0 1 3.34 7L7.67 14.5Z' }] }, { style: 'solid', tones: ['duotone'], solid: blade, tone: 2 },
      { style: 'solid', solid: C(12, 12, 4.06), tone: 2 });
  }

  { /* The nine bars of the bridge. */
    const bar = (x, y, Y) => ({ d: `M${x} ${y + .43}V${Y - .43}`, s: `M${x - .6} ${y + .43}a.6.6 0 0 1 1.2 0V${Y - .43}a.6.6 0 0 1-1.2 0Z` });
    const edge = [bar(2.45, 10.9, 13.3), bar(21.55, 10.9, 13.3), bar(9.2, 10.9, 13.3), bar(14.8, 10.9, 13.3)];
    const tall = [bar(7, 8.9, 15.1), bar(17, 8.9, 15.1), bar(4.7, 8.9, 15.1), bar(19.3, 8.9, 15.1)];
    const high = [bar(12, 6.6, 17.4)];
    const line = list => list.map(b => b.d).join(''), solid = list => list.map(b => b.s).join('');
    add('cisco', 'cisco, networking, network, bridge, router, switch, infrastructure, security',
      { line: line(edge) }, { line: line([tall[0], tall[1]]) }, { line: line([tall[2], tall[3], ...high]), tone: 2 },
      { body: 'M2.45 12L7 8.9L12 6.6L17 8.9L21.55 12L17 15.1L12 17.4L7 15.1Z' },
      { style: 'solid', solid: solid([...edge, tall[0], tall[1]]) },
      { style: 'solid', solid: solid([tall[2], tall[3], ...high]), tone: 2 });
  }

  { /* A peaked chevron over a smile. */
    const top = s => P([[4.1, 8.9], [12, 2], [19.9, 8.9], [17.5, 11.8], [12, 7.15], [6.5, 11.8]], s ? 0 : .35);
    const low = 'M3.8 17.2L6.6 14.95C8.2 17 10 17.95 12.05 17.95C14 17.95 15.75 17 17.35 15L20.2 17.2C18.05 20.3 15.3 22 12.05 22C8.8 22 6 20.3 3.8 17.2Z';
    const a = s => P([[5.15, 9.1], [12, 3], [18.85, 9.1], [17.35, 10.55], [12, 6.1], [6.65, 10.55]], s ? 0 : .35);
    const b = 'M4.85 17.35L6.5 16.05C8.1 18 10 19 12.05 19C14.1 19 15.95 18 17.5 16.1L19.15 17.35C17.3 19.85 14.85 21.25 12.05 21.25C9.25 21.25 6.75 19.9 4.85 17.35Z';
    add('clickup', 'clickup, tasks, project, management, productivity, workflow, planning, team',
      { line: a, body: a, tone: 2 }, { line: b, body: b }, { style: 'line', tones: ['duotone'], body: 'M6.65 10.55L12 6.1L17.35 10.55L17.5 16.1C15.95 18 14.1 19 12.05 19C10 19 8.1 18 6.5 16.05Z' },
      { style: 'solid', solid: top, tone: 2 }, { style: 'solid', solid: low });
  }

  { /* The cloud, its wisp cut through, and the small cloud behind. */
    const main = 'M15.7 16.5H2.15C2.05 16.4 2 16.2 2 15.95C2 14.3 3.35 12.95 4.95 12.9C4.9 12.65 4.85 12.4 4.9 12.15C5.05 11.15 5.8 10.35 6.8 10.25C7.4 10.2 7.9 10.4 8.3 10.65C8.95 8.8 10.7 7.5 12.8 7.5C15.05 7.5 16.95 9.05 17.4 11.15C15.45 15.55 7.7 12.9 7.2 14.2C7.15 15.1 11.45 14.35 14.55 14.5C15.9 14.6 16.15 15.4 15.7 16.5Z';
    const small = 'M17.75 11.3H18.05C20.2 11.3 22 13.1 22 15.25C22 15.65 21.9 16.05 21.8 16.45H16.2C16.5 15.15 17.3 14.4 18.35 14.35L20.25 14.15C20 13.6 17.15 14.4 17.35 12.7Z';
    const a = 'M15.15 15.75H2.75C2.75 14.6 3.8 13.65 5.75 13.65C5.4 12.2 5.9 11.1 6.95 11C7.7 10.95 8.4 11.3 8.85 11.8C9.15 9.75 10.75 8.25 12.8 8.25C14.6 8.25 16.05 9.4 16.55 11.1C14.9 14 7.6 12.4 6.6 14C5.8 15.6 11.5 15.2 14.55 15.25C15.05 15.25 15.25 15.45 15.15 15.75Z';
    const b = 'M18.4 12.1C20 12.3 21.25 13.6 21.25 15.25L21.2 15.7H17.3C17.8 15.1 19 15.2 20.4 14.9C21.2 14.5 21 13.5 20 13.4C19.3 13.3 18.5 13.5 18.15 13.1Z';
    add('cloudflare', 'cloudflare, cloud, cdn, dns, security, network, hosting, edge',
      { line: a, body: a }, { line: b, body: b, tone: 2 },
      { style: 'solid', solid: main }, { style: 'solid', solid: small, tone: 2 });
  }

  { /* Two brackets of a hexagon around a folded arrow. */
    const left = s => P([[7.15, 3.25], [9.5, 7.5], [7, 12], [9.5, 16.5], [7.15, 20.75], [2, 12]], s ? 0 : .6);
    const right = s => P([[12, 3], [15.75, 3, 1.5], [18, 4.25], [22, 12, 1.5], [18, 19.75], [15.75, 21, 1.5], [12, 21], [16.9, 12]], s ? 0 : .6);
    const flap = s => P([[7.15, 3.25], [8.25, 3], [12, 3], [16.9, 12], [12, 21], [8.25, 21], [7.15, 20.75], [11.9, 12]], s ? 0 : .4);
    add('cloudflare-workers', 'cloudflare, workers, serverless, edge, functions, compute, cloud, developer',
      { line: s => P([[7, 5], [8.6, 7.6], [6.2, 12], [8.6, 16.4], [7, 19], [3, 12]], s ? 0 : .5), body: left },
      { line: s => P([[8.4, 3.75], [15.9, 3.75], [21.15, 12], [15.9, 20.25], [8.4, 20.25], [12.75, 12]], s ? 0 : .6), body: flap, tone: 2 },
      { style: 'solid', solid: left }, { style: 'solid', solid: s => P([[8.25, 3], [15.75, 3], [17.9, 4.25], [22, 12], [17.9, 19.75], [15.75, 21], [8.25, 21], [12, 14], [13, 12], [12, 10]], s ? 0 : .6), tone: 2 });
  }

  { /* A square frame. */
    const line = s => box(3, 3, 21, 21);
    add('codesandbox', 'codesandbox, sandbox, online, editor, code, playground, development, square',
      { line }, { body: box(4, 4, 20, 20) },
      { style: 'solid', solid: 'M2 2H22V12H19.95V4.05H4.05V12H2Z' },
      { style: 'solid', solid: 'M2 12H4.05V19.95H19.95V12H22V22H2Z', tone: 2 });
  }
}
