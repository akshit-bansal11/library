{
  const add = (name, keys, ...parts) => icon({ name, src: 'own', keys, parts: parts.flat() });

  { /* The wordmark's own open c: a thick ring. */
    const c = 'M17.3 6.7A7.5 7.5 0 1 0 17.3 17.3';
    add('coursera', 'coursera, courses, learning, education, online, university, mooc, certificate',
      { line: c }, { body: C(12, 12, 7.5) }, { style: 'solid', solid: c, width: 4.2 },
      { style: 'solid', tones: ['duotone'], solid: 'M12 4.5A7.5 7.5 0 0 0 12 19.5', width: 4.2, tone: 2 });
  }

  { /* A tilted page with the dog on it and a chart sheet in front. */
    const page = 'M6.6 20.05L4.7 20.35L2.65 3.9L19.05 2L20 11.95';
    const chart = s => P([[11.1, 14.1], [20.05, 12.55], [20.55, 18.85], [11.85, 20.4]], s ? 0 : .5);
    const graph = 'M12.9 18.4L14.9 16L16.4 16.8L18 14.4L19.2 16.9';
    const dog = 'M5 9C5.6 7.7 6.6 7 7.8 6.8C9 7 9.6 7.5 10.4 7.3L11.8 5.8L13 6.6C13.8 5.6 15.2 4.3 16.2 4.6C17.4 5.6 18 7 17.9 8C17 8.4 16 7.6 15.3 7L15.8 9.5C16.6 10.5 16.8 11.4 16.3 12.4C14.8 13.6 12 14 10.9 13.5C9.8 13 9.2 12.2 8.4 11.6C8.8 14.5 6.4 16.6 5.7 17.4C5 17 5 15.6 5.8 14.6C6.8 13.4 7.6 13 7.4 11.6C7 10.9 7 10.2 7.6 9.2C6.6 10.3 5.4 10.2 5 9Z';
    const face = C(11.4, 9.6, .8) + C(14, 9.2, .65) + C(14.7, 11.4, .85);
    add('datadog', 'datadog, monitoring, observability, metrics, logs, dog, apm, cloud',
      { line: page, body: page + 'Z' }, { style: 'line', line: (s, b) => b ? '' : dog, fill: (s, b) => b ? dog + face : '', tone: 2 }, { fill: (s, b) => b ? '' : face, style: 'line', tone: 2 }, { line: chart }, { line: (s, b) => b ? '' : graph, tone: 2 },
      { style: 'solid', solid: page, width: 1.7 },
      { style: 'solid', solid: dog + face, tone: 2 },
      { style: 'solid', solid: chart, cuts: [{ d: 'M12.5 18.6L14.8 15.6L16.4 16.5L18.1 13.8L19.6 17L19.5 17.9L18 15.2L16.6 17.5L15.1 16.7L13.2 19Z' }] });
  }

  { /* Three quarters of a ring stepping down into three squares. */
    const ring = 'M12 22V18.1C16.1 18.1 19.3 14.05 17.75 9.75C17.15 8.1 15.9 6.85 14.25 6.25C9.95 4.7 5.85 7.9 5.85 12H2C2 5.45 8.35 1 15.2 2.5C18.2 3.4 20.6 5.8 21.5 8.8C23.65 15.7 18.55 22 12 22Z';
    const line = 'M12.75 21.2V18.75C16.8 18.4 20 14.3 18.45 9.5C17.8 7.6 16.4 6.2 14.5 5.55C9.8 3.9 5.6 7 5.15 11.25H2.8C3.2 5.6 9 2 15 3.25C17.8 4.1 20 6.3 20.8 9C22.7 15.2 18.5 20.9 12.75 21.2Z';
    const sq = box(8.15, 14.3, 12, 18.15) + box(5.2, 18.15, 8.15, 21.1) + box(2.7, 15.65, 5.2, 18.15);
    add('digital-ocean', 'digitalocean, digital, ocean, cloud, hosting, droplet, server, infrastructure',
      { line, body: line }, { fill: sq, style: 'line', tone: 2 },
      { style: 'solid', solid: ring }, { style: 'solid', solid: sq, tone: 2 });
  }

  { /* A round speech bubble holding a second one. */
    const out = 'M12.1 2C6.65 2 2.1 6.4 2.1 11.85V22L12.1 21.95C17.5 21.95 21.9 17.4 21.9 12C21.9 6.55 17.5 2 12.1 2Z';
    const line = 'M12.1 2.75C7.05 2.75 2.85 6.8 2.85 11.85V21.25L12.1 21.2C17.1 21.2 21.15 17 21.15 12C21.15 6.95 17.1 2.75 12.1 2.75Z';
    const inner = 'M12.2 5.4C15.9 5.4 19 8.4 19 12C19 15.9 16 18.7 12.4 18.7C11.4 18.7 10.6 18.6 9.7 18.1L5.7 18.6L6.85 14.8C6 13.5 5.7 12 5.85 10.5C6.4 7.6 9.1 5.4 12.2 5.4Z';
    add('discourse', 'discourse, forum, community, discussion, chat, bubble, threads, support',
      { line, body: line }, { line: inner, tone: 2 },
      { style: 'solid', solid: out + inner }, { style: 'solid', tones: ['duotone'], solid: inner, tone: 2 });
  }

  { /* The whale carrying its stack of containers. */
    const whale = 'M2.6 11.65H15.8C16.3 11.65 16.8 11.5 17.25 11.25C16.6 10.3 16.5 8.9 17.6 7.6C18.6 8.2 19.2 9 19.35 9.9C20.4 9.7 21.4 9.9 22 10.4C21.5 11.8 20.3 12.4 18.9 12.35C17.2 16.8 14 19.2 9 19.2C4.4 19.2 2 16.4 2 12.25C2 11.9 2.25 11.65 2.6 11.65Z';
    const line = 'M2.75 12.4H15.8C16.7 12.4 17.6 12.1 18.2 11.6C17.5 10.8 17.4 9.9 17.8 8.9C18.4 9.4 18.7 10 18.7 10.8C19.5 10.5 20.3 10.4 21 10.7C20.4 11.4 19.5 11.7 18.4 11.6C16.8 16.2 13.6 18.45 9 18.45C4.9 18.45 2.75 16.1 2.75 12.4Z';
    const at = (x, y) => box(x, y, x + 2.05, y + 1.88);
    const low = [3.7, 6.13, 8.6, 11.05, 13.5].map(x => at(x, 9.35)).join('');
    const high = [6.13, 8.6, 11.05].map(x => at(x, 7.09)).join('') + at(11.05, 4.83);
    add('docker', 'docker, containers, whale, devops, images, deployment, virtualization, ship',
      { line, body: line }, { fill: low + high, style: 'line', tone: 2 },
      { style: 'solid', solid: whale + C(6.2, 15.3, .8) }, { style: 'solid', solid: low + high, tone: 2 });
  }

  { /* The new mark: a rounded block with two leaves sprouting from its corner. */
    const main = 'M10.75 6H5.55C3.6 6 2 7.55 2 9.55V14.45C2 16.45 3.6 18.05 5.55 18.05H14.55C16.5 18.05 18.1 16.45 18.1 14.45V11.5H14.55C12.45 11.5 10.75 9.8 10.75 7.7Z';
    const a = 'M12.05 6H14.85C16.05 6 17.05 6.95 17.05 8.15V10.2H14.5C13.15 10.2 12.05 9.1 12.05 7.75Z';
    const b = 'M17.05 10.2V8.15C17.05 6.95 18 6 19.2 6H22V7.75C22 9.1 20.9 10.2 19.55 10.2Z';
    const line = 'M10 6.75H5.5C3.95 6.75 2.75 7.95 2.75 9.5V14.5C2.75 16.05 3.95 17.3 5.5 17.3H14.6C16.15 17.3 17.35 16.05 17.35 14.5V12.25H14.55C12.05 12.25 10 10.2 10 7.7Z';
    add('docker-new', 'docker, containers, new, mark, devops, images, deployment, virtualization',
      { line, body: line }, { fill: a + b, style: 'line', tone: 2 },
      { style: 'solid', solid: main }, { style: 'solid', solid: a + b, tone: 2 });
  }
}
