/* Controls drawn from their physical parts on the 24 unit grid. */
{
  const frame = (x, y, X, Y, r) => (sharp, bold) => box(x, y, X, Y, sharp ? 0 : r);
  const ring = (x, y, outer, inner) => C(x, y, outer) + `M${x - inner} ${y}a${inner} ${inner} 0 1 1 ${2 * inner} 0a${inner} ${inner} 0 1 1 ${-2 * inner} 0Z`;
  const stroke = (points) => L(...points);

  { /* toggle: a sliding thumb sits in a long recessed housing */
    const rail = frame(3.5, 7, 20.5, 17, 5);
    const fullRail = frame(3.25, 6.75, 20.75, 17.25, 5.25);
    icon({ name: 'toggle', src: 'own', keys: 'switch, toggle, on, off, thumb, control, settings, input', parts: [
      { line: rail, body: rail, solid: fullRail, cuts: [{ d: C(7.5, 12, 3.25) }] },
      { line: C(7.5, 12, 2.65), body: C(7.5, 12, 2.65), solid: C(7.5, 12, 2.9), tone: 2 }
    ] });
  }

  { /* checkbox: a bounded cell and a rising three point mark */
    const outline = frame(3.25, 3.25, 20.75, 20.75, 2.5);
    icon({ name: 'checkbox', src: 'own', keys: 'checkbox, check, tick, select, marked, form, choice, control', parts: [
      { line: outline, body: outline, solid: (sharp) => box(3, 3, 21, 21, sharp ? 0 : 2.75), cuts: [{ d: (sharp) => box(5.5, 5.5, 18.5, 18.5, sharp ? 0 : 1.5) }] },
      { line: (sharp, bold) => stroke([[7, 12.2], [10.5, 15.5], [17.3, 8.5]]), solid: stroke([[7, 12.2], [10.5, 15.5], [17.3, 8.5]]), width: 2.8, tone: 2 }
    ] });
  }

  { /* radio button: a circular bezel around its selected centre */
    const bezel = C(12, 12, 8.6);
    icon({ name: 'radio-button', src: 'own', keys: 'radio, button, selected, choice, circle, option, form, control', parts: [
      { line: bezel, body: bezel, solid: ring(12, 12, 9.1, 6.25) },
      { line: C(12, 12, 3.15), body: C(12, 12, 3.15), solid: C(12, 12, 3.4), tone: 2 }
    ] });
  }

  { /* slider: a single raised wheel divides the unfilled and filled track */
    const left = stroke([[3.5, 12], [9, 12]]), right = stroke([[15, 12], [20.5, 12]]);
    icon({ name: 'slider', src: 'own', keys: 'slider, track, knob, value, adjust, range, control, setting', parts: [
      { line: left, body: left, solid: left, width: 2.8 },
      { line: right, body: right, solid: right, width: 2.8 },
      { line: ring(12, 12, 3.7, 2.35), body: C(12, 12, 3.7), solid: ring(12, 12, 4.1, 2.45), tone: 2 }
    ] });
  }

  { /* stepper: decrement, a numeric window, and increment in three cells */
    const cells = (sharp) => box(2.75, 8.5, 7.25, 15.5, sharp ? 0 : 1.5) + box(9.75, 8.5, 14.25, 15.5, sharp ? 0 : 1.5) + box(16.75, 8.5, 21.25, 15.5, sharp ? 0 : 1.5);
    const cavities = (sharp) => box(4, 9.75, 6, 14.25, sharp ? 0 : .5) + box(11, 9.75, 13, 14.25, sharp ? 0 : .5) + box(18, 9.75, 20, 14.25, sharp ? 0 : .5);
    const signBars = stroke([[4.35, 12], [5.65, 12]]) + stroke([[18.65, 12], [20.05, 12]]) + stroke([[19.35, 11.3], [19.35, 12.7]]);
  }

  { /* progress bar: the filled portion occupies just over half of a trough */
    const trough = frame(3.25, 8.25, 20.75, 15.75, 2.5);
    icon({ name: 'progress-bar', src: 'own', keys: 'progress, bar, completion, task, loading, amount, status, control', parts: [
      { line: trough, body: trough, solid: (sharp) => box(3, 8, 21, 16, sharp ? 0 : 2.75), cuts: [{ d: (sharp) => box(5.5, 10.5, 18.5, 13.5, sharp ? 0 : 1.25) }] },
      { line: frame(5.5, 10.5, 13.5, 13.5, 1.25), body: frame(5.5, 10.5, 13.5, 13.5, 1.25), solid: (sharp) => box(5.5, 10.5, 13.5, 13.5, sharp ? 0 : 1.25), tone: 2 }
    ] });
  }

  { /* progress ring: a circular track with a little more than half completed */
    const arc = (sharp, bold) => 'M12 3.4A8.6 8.6 0 1 1 4.55 16.3';
    const segment = 'M12 2.75A9.25 9.25 0 1 1 3.99 16.625L6.717 15.05A6.1 6.1 0 1 0 12 5.9Z';
    const base = ring(12, 12, 9.15, 6.05);
  }

  { /* dropdown: a selection field over an open tray of three choices */
    const field = frame(3, 3.25, 21, 11, 2);
    const tray = frame(3, 14, 21, 20.75, 2);
    const chevron = stroke([[14.25, 6.5], [15.75, 8], [17.25, 6.5]]);
    const rows = stroke([[6, 16.1], [11.5, 16.1]]) + stroke([[6, 17.4], [15, 17.4]]) + stroke([[6, 18.7], [12.5, 18.7]]);
  }
}

/* Eight general icons, constructed from measured object parts. */
{
  const stroke = (...p) => p.map(q => L(...q)).join('');

  { /* A die shows a diagonal throw of three pips and the opposite single pip. */
    const shell = (sharp, bold) => box(bold ? 3.1 : 3.5, bold ? 3.1 : 3.5, bold ? 20.9 : 20.5, bold ? 20.9 : 20.5, sharp ? 0 : bold ? 2.4 : 2.75);
    const inner = (sharp) => box(6, 6, 18, 18, sharp ? 0 : 1.5);
    const pips = C(7.5, 7.5, 1.15) + C(12, 12, 1.15) + C(16.5, 16.5, 1.15) + C(16.5, 7.5, 1.15);
    icon({ name: 'dice', src: 'own', keys: 'dice, die, chance, games, roll, random, pips, play', parts: [
      { line: shell, body: shell, solid: shell, cuts: [{ d: inner }], tone: 1 },
      { line: pips, body: pips, solid: pips, tone: 2 }
    ] });
  }

  { /* Three rails carry paired counting beads inside a compact frame. */
    const frame = (sharp, bold) => box(bold ? 3.1 : 3.5, bold ? 4.1 : 4.5, bold ? 20.9 : 20.5, bold ? 19.9 : 19.5, sharp ? 0 : bold ? 2.2 : 2.5);
    const rails = stroke([[5.5, 8], [18.5, 8]], [[5.5, 12], [18.5, 12]], [[5.5, 16], [18.5, 16]]);
    const beads = C(8, 8, 1.35) + C(13, 8, 1.35) + C(10, 12, 1.35) + C(15, 12, 1.35) + C(7, 16, 1.35) + C(12, 16, 1.35);
    icon({ name: 'abacus', src: 'own', keys: 'abacus, count, beads, number, calculate, arithmetic, tool, game', parts: [
      { line: frame, body: frame, solid: frame, cuts: [{ d: (sharp) => box(6, 7, 18, 17, sharp ? 0 : .75) }], tone: 1 },
      { line: rails, solid: rails, width: 1.6, tone: 1 },
      { line: beads, body: beads, solid: beads, tone: 2 }
    ] });
  }

  { /* Five hanging balls meet on a shared impact line above their feet. */
    const supports = stroke([[4, 4], [20, 4]], [[4, 4], [6, 13.25]], [[20, 4], [18, 13.25]]);
    const balls = C(6, 15.25, 2) + C(9, 15.25, 2) + C(12, 15.25, 2) + C(15, 15.25, 2) + C(18, 15.25, 2);
    const suspension = stroke([[6, 4], [6, 13.25]], [[9, 4], [9, 13.25]], [[12, 4], [12, 13.25]], [[15, 4], [15, 13.25]], [[18, 4], [18, 13.25]]);
    const base = stroke([[4, 18.75], [20, 18.75]], [[6, 18.75], [6, 20]], [[18, 18.75], [18, 20]], [[4.5, 20], [19.5, 20]]);
  }

  { /* A compact lamp head aims a widening pool of light toward the floor. */
    const beam = (sharp) => P([[8, 8], [16, 8], [21, 19], [3, 19]], sharp ? 0 : .75);
    const housing = (sharp, bold) => P([[7, 3.5], [17, 3.5], [18.5, 7.5], [5.5, 7.5]], sharp ? 0 : bold ? 1 : 1.25);
    const neck = stroke([[12, 7.5], [12, 10]], [[8, 19.75], [16, 19.75]]);
    icon({ name: 'spotlight', src: 'own', keys: 'spotlight, stage, lamp, beam, lighting, theatre, show, light', parts: [
      { line: beam, body: beam, solid: beam, tone: 1 },
      { line: housing, body: housing, solid: housing, tone: 2 },
      { line: neck, solid: neck, width: 1.8, tone: 2 }
    ] });
  }

  { /* Three differently sized paper pieces and two curled streamers mark a party. */
    const papers = (sharp) => box(4, 4, 7.5, 7.5, sharp ? 0 : .5) + box(15.5, 5.5, 19, 9, sharp ? 0 : .5) + P([[9, 16], [12, 14.5], [14.5, 17], [12, 20]], sharp ? 0 : .5);
    const ribbons = stroke([[5, 13], [7, 11], [8.5, 13]], [[17, 14], [19, 12], [20, 14]]);
    const dots = C(10, 5, .85) + C(13, 8, .85) + C(6, 18, .85) + C(18, 19, .85);
    icon({ name: 'confetti', src: 'own', keys: 'confetti, celebrate, party, paper, streamers, festive, fun, event', parts: [
      { line: papers, body: papers, solid: papers, tone: 1 },
      { line: ribbons, solid: ribbons, width: 1.7, tone: 2 },
      { line: dots, body: dots, solid: dots, tone: 2 }
    ] });
  }

  { /* A round world is crossed by a broad, tilted orbital band. */
    const globe = C(12, 12, 6.3);
    const orbit = (sharp, bold) => P([[2.75, 11.4], [5, 8.5], [19.25, 12.6], [17, 15.5]], sharp ? 0 : bold ? .6 : 1);
    const meridian = (sharp, bold) => `M12 ${bold ? 5.6 : 5.7}C${bold ? 7.5 : 7.2} 8.2 ${bold ? 7.5 : 7.2} 15.8 12 ${bold ? 18.4 : 18.3}`;
    const equator = L([6, 12], [18, 12]);
    icon({ name: 'planet', src: 'own', keys: 'planet, space, orbit, ring, world, astronomy, sphere, nature', parts: [
      { line: globe, body: globe, solid: globe, tone: 1 },
      { line: meridian, solid: meridian, width: 1.5, tone: 2 },
      { line: equator, solid: equator, width: 1.2, tone: 2 },
      { line: orbit, body: orbit, solid: orbit, tone: 2 }
    ] });
  }

  { /* Two picture windows flank a measured central comparison rule. */
    const left = (sharp, bold) => box(bold ? 2.8 : 3.2, 5, bold ? 7.8 : 7.6, 19, sharp ? 0 : bold ? 1.5 : 1.8);
    const right = (sharp, bold) => box(bold ? 16.2 : 16.4, 5, bold ? 21.2 : 20.8, 19, sharp ? 0 : bold ? 1.5 : 1.8);
    const leftScene = (sharp) => C(5.5, 8.5, .8) + P([[4.25, 16], [5.5, 12], [6.75, 16]], sharp ? 0 : .35);
    const rightScene = (sharp) => C(18.5, 8.5, .8) + P([[17.25, 16], [18.5, 12], [19.75, 16]], sharp ? 0 : .35);
    const divider = stroke([[12, 3.25], [12, 20.75]]);
  }

  { /* A folded corner and offset backing give the card a clear reverse side. */
    const back = (sharp) => box(6, 3.5, 20, 18.5, sharp ? 0 : 1.5);
    const backSolid = stroke([[6, 3.5], [20, 3.5], [20, 18.5]]);
    const front = (sharp, bold) => P([[3.5, 7], [14.5, 7], [18, 10.5], [18, 20], [3.5, 20]], sharp ? 0 : bold ? 1.5 : 1.8);
    const fold = P([[14.5, 7], [14.5, 10.5], [18, 10.5]]);
    const mark = stroke([[6, 12], [12, 12]], [[6, 15], [10, 15]]);
  }
}

/* Eight measured status and message symbols, composed from their real parts. */
{
  const stroke = (...p) => p.map(q => L(...q)).join('');
  const frame = (x, y, X, Y, r) => (sharp) => box(x, y, X, Y, sharp ? 0 : r);
  const ring = (x, y, ro, ri) => C(x, y, ro) + `M${x - ri} ${y}a${ri} ${ri} 0 1 1 ${2 * ri} 0a${ri} ${ri} 0 1 1 ${-2 * ri} 0Z`;

  { /* a face within four scan corners, with eyes and a small mouth */
    const corners = stroke([[7, 3.5], [4, 3.5], [3.5, 4], [3.5, 7]], [[17, 3.5], [20, 3.5], [20.5, 4], [20.5, 7]], [[3.5, 17], [3.5, 20], [4, 20.5], [7, 20.5]], [[17, 20.5], [20, 20.5], [20.5, 20], [20.5, 17]]);
    const face = (sharp) => P([[12, 6], [16.25, 8], [17, 12.5], [15.75, 16.5], [12, 18], [8.25, 16.5], [7, 12.5], [7.75, 8]], sharp ? 0 : 1.5);
    const features = C(10, 11.25, .45) + C(14, 11.25, .45) + stroke([[10.25, 14.5], [12, 15.25], [13.75, 14.5]]);
  }

  { /* a heart body is crossed by a sharp pulse trace */
    const heart = (sharp) => P([[12, 20], [4, 13.25], [3.5, 10], [4.5, 7], [7.5, 5.5], [10, 6.5], [12, 9], [14, 6.5], [16.5, 5.5], [19.5, 7], [20.5, 10], [20, 13.25]], sharp ? 0 : 1.2);
    const pulse = stroke([[3.25, 12.5], [8, 12.5], [10, 9.5], [12, 15.5], [14.2, 11], [16, 12.5], [20.75, 12.5]]);
  }

  { /* five long points and five shallow valleys form a balanced favourite mark */
    const star = (sharp) => P([[12, 3], [14.4, 8.7], [20.5, 9.2], [15.8, 13.2], [17.25, 20], [12, 16.4], [6.75, 20], [8.2, 13.2], [3.5, 9.2], [9.6, 8.7]], sharp ? 0 : 1);
    const glint = C(12, 12, 1.15);
  }

  { /* raised thumb joins a broad palm, with a separate wrist cuff */
    const hand = (sharp) => P([[7, 20], [6, 18.5], [5.5, 15], [5.5, 12.5], [7.5, 12], [9, 13], [9.5, 9], [10, 6], [11.5, 4], [13.5, 4], [14.5, 5.5], [14, 10], [18, 9.5], [20, 10.5], [20, 13], [18.75, 18.5], [17, 20]], sharp ? 0 : 1);
    const cuff = stroke([[7, 14], [9, 14]]);
    icon({ name: 'thumbs-up', src: 'own', keys: 'thumbs, up, like, agree, approve, positive, hand, reaction', parts: [
      { line: hand, body: hand, solid: (sharp) => P([[6.75, 20.25], [5.75, 18.5], [5.25, 15], [5.25, 12.25], [7.5, 11.75], [9.25, 12.8], [9.75, 8.75], [10.25, 5.9], [11.5, 3.75], [13.75, 3.75], [14.75, 5.5], [14.25, 9.75], [18.25, 9.25], [20.25, 10.5], [20.25, 13.25], [19, 18.75], [17.25, 20.25]], sharp ? 0 : .95), tone: 1 },
      { line: cuff, solid: cuff, width: 1.65, tone: 2 }
    ] });
  }

  { /* three waiting dots sit inside a low tailed speech shape */
    const bubble = (sharp) => P([[5, 4], [19, 4], [20.5, 5.5], [20.5, 14], [19, 15.5], [14, 15.5], [10.5, 20], [10, 15.5], [5, 15.5], [3.5, 14], [3.5, 5.5]], sharp ? 0 : 1.5);
    const dots = C(8, 10, .75) + C(12, 10, .75) + C(16, 10, .75);
  }

  { /* a small chat balloon carries a measured spoken waveform */
    const bubble = (sharp) => P([[5, 4], [19, 4], [20.5, 5.5], [20.5, 14], [19, 15.5], [14, 15.5], [11, 20], [10, 15.5], [5, 15.5], [3.5, 14], [3.5, 5.5]], sharp ? 0 : 1.4);
    const wave = stroke([[7, 10], [7, 11.5]], [[9.5, 8.5], [9.5, 13]], [[12, 7.5], [12, 14]], [[14.5, 8.5], [14.5, 13]], [[17, 10], [17, 11.5]]);
  }

  { /* circular timing face, top crown, side pusher, and two hands */
    const bezel = C(12, 13, 7.25), crown = frame(10, 3, 14, 5.5, .75), pusher = stroke([[16.5, 6], [18, 4.5]]);
    const hands = stroke([[12, 13], [12, 8.5]], [[12, 13], [15.5, 15]]);
    icon({ name: 'stopwatch', src: 'own', keys: 'stopwatch, timer, elapsed, seconds, time, clock, measure, sport', parts: [
      { line: bezel, body: bezel, solid: ring(12, 13, 7.6, 4.95), tone: 1 },
      { line: crown, body: crown, solid: (sharp) => box(9.75, 2.75, 14.25, 5.75, sharp ? 0 : .75), tone: 2 },
      { line: pusher, solid: pusher, width: 2, tone: 2 },
      { line: hands, solid: hands, width: 2, tone: 2 }
    ] });
  }

  { /* two number windows separated by the central hinge of a flip clock */
    const caseLine = frame(3.25, 5.25, 20.75, 19.75, 2.25);
    const caseSolid = (sharp) => box(3, 5, 21, 20, sharp ? 0 : 2.5);
    const windowLine = (sharp) => box(5.25, 7.25, 11.25, 17.75, sharp ? 0 : 1);
    const windowTwo = (sharp) => box(12.75, 7.25, 18.75, 17.75, sharp ? 0 : 1);
    const digitA = stroke([[7, 9], [9.5, 9]], [[9.5, 9], [9.5, 12]], [[7, 12], [9.5, 12]], [[7, 12], [7, 15.75]], [[7, 15.75], [9.5, 15.75]]);
    const digitB = stroke([[14.5, 9], [17, 9]], [[17, 9], [17, 12]], [[14.5, 12], [17, 12]], [[14.5, 12], [14.5, 15.75]], [[14.5, 15.75], [17, 15.75]]);
    const seam = stroke([[4.5, 12.5], [19.5, 12.5]]);
  }
}
/* Pagination and touch gestures, measured around the centre of the 24 unit grid. */
{
  const stroke = (...paths) => paths.join('');
  const path = (...pts) => L(...pts);
  const disc = (x, y, r) => C(x, y, r);
  const contour = (pts, r = 1) => (sharp) => P(pts, sharp ? 0 : r);

  { /* four page marks at x=3, 9, 15, 21; one selected centre */
    const dots = [3, 9, 21].map(x => disc(x, 12, .25)).join('');
  }

  { /* a rightward finger above a short motion trail, all within x=3..21 */
    const finger = contour([[4, 10.5], [13, 10.5], [13, 8], [20, 12], [13, 16], [13, 13.5], [4, 13.5]], 1);
    const trail = path([4, 7], [9, 7]) + path([3, 17], [8, 17]);
    icon({ name: 'swipe', src: 'own', keys: 'finger, swipe, sideways, gesture, touch, drag, direction, screen', parts: [
      { line: finger, body: finger, solid: (sharp) => P([[3.75, 10.25], [13.25, 10.25], [13.25, 7.5], [20.5, 12], [13.25, 16.5], [13.25, 13.75], [3.75, 13.75]], sharp ? 0 : 1.1) },
      { line: trail, solid: trail, width: 2.1, tone: 2 }
    ] });
  }

  { /* two distinct fingertip circles, separated vertically by 5 units */
    const finger = (y) => contour([[8, y + 1], [8, y - 1], [12, y - 1], [12, y - 3], [17, y], [12, y + 3], [12, y + 1]], .7);
  }

  { /* two opposed fingertips narrow the 12 unit gap toward a 4 unit centre */
    const top = path([12, 3], [12, 8], [9, 5]) + path([12, 8], [15, 5]);
    const bottom = path([12, 21], [12, 16], [9, 19]) + path([12, 16], [15, 19]);
    const sides = path([5, 12], [8, 12]) + path([16, 12], [19, 12]);
  }

  { /* hand contour and a short-gripped horizontal object, centred at x=12 */
    const hand = contour([[5, 14], [5, 10], [7, 8], [9, 9], [9, 6], [11, 5], [13, 6], [13, 10], [15, 8], [17, 9], [17, 12], [20, 12], [19, 17], [15, 19], [9, 18]], 1);
    const held = path([8, 12], [19.5, 12]);
  }

  { /* held fingertip above a contact bar, with two measured hold rays */
    const finger = contour([[9, 14], [9, 7], [10, 5], [12, 4], [14, 5], [15, 7], [15, 14]], 1);
    const palm = path([6, 14], [18, 14]);
    const rays = path([5, 5], [7, 7]) + path([17, 7], [19, 5]);
  }

  { /* page slab pulled down by a centred handle; the reload arc sits below */
    const page = (sharp) => box(4, 3, 20, 14, sharp ? 0 : 1.5);
    const handle = path([12, 7], [12, 18], [9, 15]) + path([12, 18], [15, 15]);
    const reload = 'M7 19A6 6 0 0 0 17 20';
    icon({ name: 'pull-to-refresh', src: 'own', keys: 'pull, refresh, page, down, reload, touch, gesture, screen', parts: [
      { line: page, body: page, solid: (sharp) => box(3.75, 2.75, 20.25, 14.25, sharp ? 0 : 1.75), cuts: [{ d: (sharp) => box(5.5, 4.5, 18.5, 12.5, sharp ? 0 : 0.75) }] },
      { line: handle, solid: handle, width: 2.5, tone: 2 },
      { line: reload, solid: reload, width: 1.8, tone: 2 }
    ] });
  }

  { /* a latch travels along a framed rail toward the release notch at right */
    const rail = (sharp) => box(3, 7, 21, 17, sharp ? 0 : 2.5);
    const notch = path([16, 10], [19, 12], [16, 14]);
    const thumb = (sharp) => box(sharp ? 5.25 : 5.5, 9.25, sharp ? 11.75 : 11.5, 14.75, sharp ? 0 : .75);
  }
}
/* Eight fresh control symbols, laid out from measured parts on the 24 unit grid. */
{
  const frame = (x, y, X, Y, r) => (sharp) => box(x, y, X, Y, sharp ? 0 : r);
  const outline = (x, y, X, Y, r, inset = 1.5) => (sharp) => box(x, y, X, Y, sharp ? 0 : r) + box(x + inset, y + inset, X - inset, Y - inset, sharp ? 0 : Math.min(1.5, r));
  const stroke = (...paths) => paths.join('');

  { /* two top tabs share a single panel; each tab is 6.5 units wide with a 2 unit gap */
    const panel = frame(3.25, 6.75, 20.75, 20.75, 2.5);
    const panelSolid = (sharp) => box(3, 6.5, 21, 21, sharp ? 0 : 2.75);
    const tabs = (sharp) => box(4, 3, 10.5, 8, sharp ? 0 : 1.25) + box(12.5, 3, 19, 8, sharp ? 0 : 1.25);
    const tabSolid = (sharp) => box(3.75, 2.75, 10.75, 8.25, sharp ? 0 : 1.5) + box(12.25, 2.75, 19.25, 8.25, sharp ? 0 : 1.5);
    const divider = L([5.5, 10.25], [18.5, 10.25]);
  }

  { /* three separated rows, with the first row open and two short contents */
    const rows = (sharp) => box(3, 3, 21, 9.5, sharp ? 0 : 2) + box(3, 12, 21, 16, sharp ? 0 : 1.5) + box(3, 18, 21, 22, sharp ? 0 : 1.5);
    const cuts = (sharp) => box(4.5, 4.5, 19.5, 8, sharp ? 0 : .5) + box(4.5, 13.5, 19.5, 14.5, sharp ? 0 : .5) + box(4.5, 19.5, 19.5, 20.5, sharp ? 0 : .5);
    const content = L([5.5, 8], [15.5, 8]);
    const open = L([5.5, 5.5], [13.5, 5.5]);
  }

  { /* broad field with a right-side lens; the lens centre is 14.5,11.25 */
    const field = frame(2.75, 6.5, 21.25, 17.5, 2.25);
    const fieldSolid = (sharp) => box(2.5, 6.25, 21.5, 17.75, sharp ? 0 : 2.5);
    const lens = C(14.5, 11.25, 2) + L([15.9, 12.65], [16.75, 13.5]);
    const lensSolid = (sharp) => C(14.5, 11.25, sharp ? 2.25 : 2.1) + L([15.9, 12.65], [16.75, 13.5]);
    const hint = L([5, 12], [10.5, 12]);
  }

  { /* nine keys: 4.5 square faces on a 6.5 pitch, centred as a 17.5 grid */
    const keys = (sharp) => {
      let d = '';
      for (const y of [3.25, 9.75, 16.25]) for (const x of [3.25, 9.75, 16.25]) d += box(x, y, x + 4.5, y + 4.5, sharp ? 0 : .75);
      return d;
    };
    const keySolids = (sharp) => {
      let d = '';
      for (const y of [3.25, 9.75, 16.25]) for (const x of [3.25, 9.75, 16.25]) d += box(x, y, x + 4.5, y + 4.5, sharp ? 0 : .75);
      return d;
    };
    const dots = C(5.5, 5.5, .8) + C(12, 5.5, .8) + C(18.5, 5.5, .8) + C(5.5, 12, .8) + C(12, 12, .8) + C(18.5, 12, .8) + C(5.5, 18.5, .8) + C(12, 18.5, .8) + C(18.5, 18.5, .8);
    const strongDot = C(12, 12, 1.25);
  }

  { /* three separated sample blades fan around the centre axis */
    const blade = (pts, sharp) => P(pts, sharp ? 0 : 1);
    const left = (sharp) => blade([[3.5, 5], [7, 4], [8, 19], [4.5, 20]], sharp);
    const middle = (sharp) => blade([[9.5, 3], [14.5, 3], [14.5, 21], [9.5, 21]], sharp);
    const right = (sharp) => blade([[17.5, 4], [20.5, 5], [19.5, 20], [16.5, 19]], sharp);
    const leftCut = (sharp) => blade([[4.8, 6.75], [6.05, 6.4], [6.75, 17.2], [5.5, 17.55]], sharp);
    const middleCut = (sharp) => blade([[11, 4.5], [13, 4.5], [13, 19.5], [11, 19.5]], sharp);
    const rightCut = (sharp) => blade([[18.35, 6.4], [19.35, 6.75], [18.65, 17.55], [17.65, 17.2]], sharp);
    const marks = L([5.25, 15], [6.25, 14.75]) + L([11.5, 15], [12.5, 15]) + L([17.75, 15], [18.75, 15.25]);
  }
  { /* rounded hint panel, with pointer centred below and two text strokes */
    const bubble = (sharp) => box(3.25, 4, 20.75, 16, sharp ? 0 : 2.5) + P([[9, 15.75], [12, 20.5], [15, 15.75]], sharp ? 0 : .75);
    const bubbleSolid = (sharp) => box(3, 3.75, 21, 16.25, sharp ? 0 : 2.75) + P([[8.75, 15.75], [12, 21], [15.25, 15.75]], sharp ? 0 : .75);
    const text = L([6, 8.75], [17.5, 8.75]) + L([6, 11.25], [14.5, 11.25]);
    icon({ name: 'tooltip', src: 'own', keys: 'tooltip, hint, help, popup, bubble, pointer, label, controls', parts: [
      { line: bubble, body: bubble, solid: bubbleSolid, cuts: [{ d: (sharp) => box(5.75, 6.5, 18.25, 13.5, sharp ? 0 : .75) }] },
      { line: text, solid: text, width: 1.8, tone: 2 }
    ] });
  }

  { /* edge message rail, with a leading status bead and two compact copy lines */
    const rail = frame(2.75, 7.25, 21.25, 17.75, 2.5);
    const railSolid = (sharp) => box(2.5, 7, 21.5, 18, sharp ? 0 : 2.75);
    const bead = C(6.5, 12.5, 1.6);
    const copy = L([10.25, 11.25], [18.5, 11.25]) + L([10.25, 13.75], [16.25, 13.75]);
  }

  { /* app tile occupies 3..18; count bubble clears it at the upper right */
    const tile = frame(3, 5.5, 17.5, 20, 2.25);
    const tileSolid = (sharp) => box(2.75, 5.25, 17.75, 20.25, sharp ? 0 : 2.5);
    const glyph = box(6.25, 9, 14.25, 16.75, false);
    const count = C(18.75, 5.25, 3);
    icon({ name: 'badge-count', src: 'own', keys: 'badge, count, unread, notification, app, tile, number, controls', parts: [
      { line: tile, body: tile, solid: tileSolid, cuts: [{ d: (sharp) => box(5.5, 8, 15, 17.5, sharp ? 0 : .75) }] },
      { line: glyph, solid: glyph, width: 2.5, tone: 1 },
      { line: count, body: count, solid: C(18.75, 5.25, 3.25), tone: 2 }
    ] });
  }
}







/* Eight measured controls and status symbols, each built from its own object parts. */
{
  const stroke = (...p) => p.map(q => L(...q)).join('');
  const hole = (x, y, r) => `M${x-r} ${y}a${r} ${r} 0 1 1 ${2*r} 0a${r} ${r} 0 1 1 ${-2*r} 0Z`;
  const ring = (x, y, ro, ri) => C(x, y, ro) + hole(x, y, ri);
  const rect = (x, y, X, Y, r) => (sharp, bold) => box(x, y, X, Y, sharp ? 0 : r);

  { /* dashed receiving boundary, open tray, and a downward file arrow */
    const dash = stroke([[3.5, 7.5], [3.5, 5.5]], [[3.5, 5.5], [5.5, 5.5]], [[18.5, 5.5], [20.5, 5.5]], [[20.5, 5.5], [20.5, 7.5]], [[20.5, 16.5], [20.5, 18.5]], [[20.5, 18.5], [18.5, 18.5]], [[5.5, 18.5], [3.5, 18.5]], [[3.5, 18.5], [3.5, 16.5]]);
    const tray = (sharp) => box(7.5, 12, 16.5, 19, sharp ? 0 : 1.5);
    const traySolid = (sharp) => box(7.25, 11.75, 16.75, 19.25, sharp ? 0 : 1.75) + box(9.25, 13.75, 14.75, 17.25, sharp ? 0 : 0.75);
    const down = stroke([[12, 6.5], [12, 14], [9.5, 11.5]]) + L([12, 14], [14.5, 11.5]);
    icon({ name: 'drop-zone', src: 'own', keys: 'drop, zone, upload, file, tray, receive, drag, input', parts: [
      { line: dash, solid: dash, width: 2.6 },
      { line: tray, body: tray, solid: traySolid },
      { line: down, solid: down, width: 2.6, tone: 2 }
    ] });
  }

  const zoom = (name, sign) => {
    const lensLine = C(10.5, 10.5, 5.15), lensSolid = ring(10.5, 10.5, 6.15, 4.5);
    const handle = L([14.25, 14.25], [20.25, 20.25]);
    const mark = sign === '+' ? stroke([[8, 10.5], [13, 10.5]], [[10.5, 8], [10.5, 13]]) : L([8, 10.5], [13, 10.5]);
    icon({ name, src: 'own', keys: `zoom, ${sign === '+' ? 'larger, increase' : 'smaller, decrease'}, lens, view, scale, magnify`, parts: [
      { line: lensLine, body: lensLine, solid: lensSolid },
      { line: handle, solid: handle, width: 2.8 },
      { line: mark, solid: mark, width: 2.4, tone: 2 }
    ] });
  };
  zoom('zoom-in', '+');
  zoom('zoom-out', '-');
  { /* eight radial marks shorten toward one dark leading mark around a circular track */
    const ticks = [];
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4, x = Math.cos(a), y = Math.sin(a);
      ticks.push(L([12 + x * 3.2, 12 + y * 3.2], [12 + x * 6.6, 12 + y * 6.6]));
    }
    const spokes = ticks.join(''), lead = L([12, 5.4], [12, 8.8]);
    const track = C(12, 12, 8.35), trackSolid = ring(12, 12, 9.25, 7.25);
    icon({ name: 'spinner', src: 'own', keys: 'spinner, loading, wait, rotate, busy, progress, status, pending', parts: [
      { line: track, body: trackSolid, solid: trackSolid },
      { line: spokes, solid: spokes, width: 2.5 },
      { line: lead, solid: lead, width: 3, tone: 2 }
    ] });
  }

  { /* two glass chambers taper into a narrow neck, with sand above and below */
    const shell = (sharp) => P([[3.5, 3.5], [20.5, 3.5], [20.5, 5.5], [13, 11.5], [20.5, 18], [20.5, 20.5], [3.5, 20.5], [3.5, 18], [11, 11.5], [3.5, 5.5]], sharp ? 0 : 1.15);
    const cavity = (sharp) => P([[6.5, 6.25], [17.5, 6.25], [17.5, 6.5], [12, 10.9], [17.5, 17.5], [17.5, 17.75], [6.5, 17.75], [6.5, 17.5], [12, 13.1], [6.5, 6.5]], sharp ? 0 : .65);
    const sand = P([[8.5, 7.75], [15.5, 7.75], [12, 9.9]]) + P([[10, 16.25], [14, 16.25], [12, 14.25]]);
  }

  { /* four placeholder lines at distinct lengths, with open gaps between rows */
    const bars = (sharp, bold) => {
      const r = sharp ? 0 : bold ? .8 : 1.1;
      return box(4, 3.5, 18, 5.5, r) + box(4, 8.5, 20, 10.5, r) + box(4, 13.5, 16, 15.5, r);
    };
    const tail = (sharp, bold) => box(4, 18.5, 12, 20.5, sharp ? 0 : bold ? .8 : 1.1);
  }

  { /* reply balloon with a clear tail and three deliberate thought dots */
    const bubble = (sharp, bold) => P([[5.5, 3.5], [18.5, 3.5], [20.5, 5.5], [20.5, 13.5], [18.5, 15.5], [14, 15.5], [12, 19.5], [10, 15.5], [5.5, 15.5], [3.5, 13.5], [3.5, 5.5]], sharp ? 0 : bold ? 1.6 : 2);
    const inside = (sharp) => box(6, 6, 18, 13, sharp ? 0 : .8);
    const dots = C(8, 9.5, .85) + C(12, 9.5, .85) + C(16, 9.5, .85);
  }

  { /* four concealed code marks sit in a cutout window on a compact access panel */
    const panel = rect(3.5, 5, 20.5, 19, 2.5);
    const inset = (sharp) => box(6, 7.5, 18, 16.5, sharp ? 0 : 1);
    const bullets = C(7.5, 12, 1) + C(10.5, 12, 1) + C(13.5, 12, 1) + C(16.5, 12, 1);
  }
}

/* Eight general purpose symbols, measured from their physical forms. */
{
  const stroke = (...p) => p.map(q => L(...q)).join('');
  const frame = (x, y, X, Y, r) => (sharp, bold) => box(x, y, X, Y, sharp ? 0 : r);
  { /* A small sun and a separate crescent share a balanced diagonal. */
    const moon = (sharp, bold) => 'M17.5 11.5C10.5 12.5 10.5 21 17.5 22C13.5 19.5 13.5 14 17.5 11.5Z';
    icon({ name: 'day-night', src: 'own', keys: 'day, night, sun, moon, weather, time, cycle, sky', parts: [
      { line: C(7, 7, 3), body: C(7, 7, 3), solid: C(7, 7, 3.25), tone: 2 },
      { line: moon, body: moon, solid: moon, tone: 1 }
    ] });
  }

  { /* Four rising measured points form a compact data trace. */
    const trace = stroke([[3.5, 16.5], [7.5, 13.5]], [[7.5, 13.5], [11.5, 15]], [[11.5, 15], [16, 8.5]], [[16, 8.5], [20.5, 6.5]]);
    const area = P([[3.5, 16.5], [7.5, 13.5], [11.5, 15], [16, 8.5], [20.5, 6.5], [20.5, 19], [3.5, 19]]);
    const dots = C(3.5, 16.5, .8) + C(7.5, 13.5, .8) + C(11.5, 15, .8) + C(16, 8.5, .8) + C(20.5, 6.5, .8);
  }

  { /* Four connected samples rise from low left to high right. */
    const trace = stroke([[3, 18.5], [8, 14.5]], [[8, 14.5], [12.5, 15.5]], [[12.5, 15.5], [20, 6.5]]);
    const area = P([[3, 18.5], [8, 14.5], [12.5, 15.5], [20, 6.5], [20, 20.5], [3, 20.5]]);
    const arrow = stroke([[15, 6.5], [20, 6.5], [20, 11.5]]);
  }

  { /* A descending value trace ends in a downward angled terminal. */
    const trace = stroke([[3, 6.5], [8, 10.5]], [[8, 10.5], [12.5, 9.5]], [[12.5, 9.5], [20, 18.5]]);
    const area = P([[3, 6.5], [8, 10.5], [12.5, 9.5], [20, 18.5], [20, 3.5], [3, 3.5]]);
    const arrow = stroke([[15, 18.5], [20, 18.5], [20, 13.5]]);
  }

  { /* Three separate number drums sit inside a narrow rectangular case. */
    const caseLine = frame(2.75, 6.25, 21.25, 17.75, 2);
    const caseSolid = (sharp) => box(2.5, 6, 21.5, 18, sharp ? 0 : 2.25);
    const window = (sharp) => box(4.75, 8, 19.25, 16, sharp ? 0 : .75);
    const drums = stroke([[9.5, 8], [9.5, 16]], [[14.5, 8], [14.5, 16]]);
    const digits = stroke([[6, 12], [7.25, 11]], [[11.5, 11], [12.5, 12], [11.5, 13]], [[17, 11], [17, 13]]);
  }

  { /* A ticket has clipped shoulders, a central tear line, and two punched holes. */
    const ticket = (sharp, bold) => P([[5, 4], [19, 4], [19, 8], [21, 9.25], [21, 14.75], [19, 16], [19, 20], [5, 20], [5, 16], [3, 14.75], [3, 9.25], [5, 8]], sharp ? 0 : 1.2);
    const punched = C(7, 12, 1.5) + C(17, 12, 1.5);
    const perforation = stroke([[12, 6], [12, 7.5]], [[12, 10.5], [12, 12]], [[12, 15], [12, 16.5]]);
  }

  { /* A broad stamp head, narrow neck, and flared hand grip stack on one axis. */
    const head = frame(3.5, 15.5, 20.5, 20.75, 1.25);
    const grip = (sharp, bold) => P([[7, 11], [8, 9], [8, 7], [10, 5], [14, 5], [16, 7], [16, 9], [17, 11]], sharp ? 0 : 1);
    const handleInset = (sharp) => box(10.25, 7, 13.75, 9, sharp ? 0 : .5);
    const pad = stroke([[5.5, 18], [18.5, 18]]);
    icon({ name: 'stamp', src: 'own', keys: 'stamp, rubber, handle, ink, office, mark, tool, seal', parts: [
      { line: head, body: head, solid: (sharp) => box(3.25, 15.25, 20.75, 21, sharp ? 0 : 1.5), cuts: [{ d: (sharp) => box(5.5, 17, 18.5, 19.25, sharp ? 0 : .75) }] },
      { line: grip, body: grip, solid: grip, cuts: [{ d: handleInset }], tone: 1 },
      { line: pad, solid: pad, width: 1.7, tone: 2 }
    ] });
  }

  { /* A long straightedge carries a numbered edge and alternating depth marks. */
    const body = frame(3.25, 7.25, 20.75, 16.75, 1.5);
    const bodySolid = (sharp) => box(3, 7, 21, 17, sharp ? 0 : 1.75);
    const window = (sharp) => box(5, 9, 19, 15, sharp ? 0 : .5);
    const ticks = stroke([[6, 9], [6, 12]], [[8.5, 9], [8.5, 10.5]], [[11, 9], [11, 12]], [[13.5, 9], [13.5, 10.5]], [[16, 9], [16, 12]], [[18, 9], [18, 10.5]]);
    const baseline = stroke([[5, 13.5], [19, 13.5]]);
  }
}
/* Five general symbols measured from their physical forms on the 24 unit grid. */
{
  const stroke = (...p) => p.map(q => L(...q)).join('');
  const rect = (x, y, X, Y, r) => (sharp) => box(x, y, X, Y, sharp ? 0 : r);
  const ring = (x, y, ro, ri) => C(x, y, ro) + `M${x-ri} ${y}a${ri} ${ri} 0 1 1 ${2*ri} 0a${ri} ${ri} 0 1 1 ${-2*ri} 0Z`;

  { /* A drafting sheet with measured grid, room walls, and a door opening. */
    const sheet = rect(3.5, 3.5, 20.5, 20.5, 1.5);
    const fullSheet = (sharp) => box(3.25, 3.25, 20.75, 20.75, sharp ? 0 : 1.75);
    const opening = (sharp) => box(5.25, 5.25, 18.75, 18.75, sharp ? 0 : .75);
    const grid = stroke([[7, 5.25], [7, 18.75]], [[11, 5.25], [11, 18.75]], [[15, 5.25], [15, 18.75]], [[5.25, 8], [18.75, 8]], [[5.25, 12], [18.75, 12]], [[5.25, 16], [18.75, 16]]);
    const walls = stroke([[5.25, 5.25], [18.75, 5.25], [18.75, 8], [15, 8], [15, 12], [11, 12], [11, 16], [7, 16], [7, 18.75]]);
    const door = stroke([[11, 16], [11, 12], [7, 12]]);
  }

  { /* Four closed elevation bands surround a small high point. */
    const contour = (sharp, bold) => {
      const r = sharp ? 0 : bold ? 1.1 : 1.5;
      return P([[3.25, 7.5], [6.25, 4], [12, 3], [17.5, 4.5], [20.75, 8], [19, 13], [20, 17], [15.5, 20], [9, 20.5], [4, 18], [3, 13]], r) +
        P([[6.5, 8], [9, 5.75], [13, 5.25], [17, 7], [18, 10], [16, 13], [17.5, 16], [13.5, 18], [9, 17.5], [6, 15], [5.5, 11]], r) +
        P([[8.25, 9], [10, 7.5], [13, 7.25], [15.75, 9], [16, 11.5], [14.5, 14.5], [11.5, 15.5], [9, 13.75], [7.75, 11.5]], r);
    };
    const peak = (sharp, bold) => P([[10, 10], [12, 8.75], [14, 10], [14.5, 12.5], [12, 14], [9.5, 12.5]], sharp ? 0 : bold ? .7 : 1);
  }

  { /* Sixteen separated circular samples vary in size to describe a halftone image. */
    const paleAt = [[4.5, 4.5], [14.5, 4.5], [4.5, 9.5], [14.5, 9.5], [9.5, 14.5], [19.5, 14.5], [9.5, 19.5], [19.5, 19.5]];
    const strongAt = [[9.5, 4.5], [19.5, 4.5], [9.5, 9.5], [19.5, 9.5], [4.5, 14.5], [14.5, 14.5], [4.5, 19.5], [14.5, 19.5]];
    const dots = (points, r) => points.map(([x, y]) => C(x, y, r)).join('');
  }

  { /* Four sight arms frame two open rings and a precisely centred point. */
    const arms = (sharp, bold) => {
      const a = bold ? 10.75 : 10.25;
      return stroke([[12, 2.75], [12, a]], [[12, 24-a], [12, 21.25]], [[2.75, 12], [a, 12]], [[24-a, 12], [21.25, 12]]);
    };
    const outer = (sharp, bold) => ring(12, 12, bold ? 6.25 : 6.5, bold ? 3.75 : 3.5);
    const inner = (sharp, bold) => ring(12, 12, bold ? 2 : 1.75, bold ? .6 : .55);
  }

  { /* A typographic insertion mark has a central stem and short cap strokes. */
    const stem = (sharp, bold) => P([[10.5, 4], [13.5, 4], [13.5, 20], [10.5, 20]], sharp ? 0 : bold ? .9 : 1.5);
    const caps = stroke([[6, 4], [18, 4]], [[6, 20], [18, 20]]);
    icon({ name: 'text-cursor', src: 'own', keys: 'text, cursor, caret, insertion, typing, writing, editor, code', parts: [
      { line: stem, body: stem, solid: stem, tone: 1 },
      { line: caps, solid: caps, width: 2.2, tone: 2 }
    ] });
  }
}
