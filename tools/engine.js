/* Builder: icon data -> SVG string, still or animated. Data format and rules: README.md. */
const n = v => +v.toFixed(3);
/* Path through points with corner radius r. A point may carry its own radius as a third value. */
function P(pts, r = 0, closed = true) {
  let d = '';
  pts.forEach((p, i) => {
    const end = !closed && (i === 0 || i === pts.length - 1);
    const k = r ? (p[2] ?? r) : 0;
    if (end || !k) { d += (i ? 'L' : 'M') + n(p[0]) + ' ' + n(p[1]); return; }
    const toward = q => {
      const dx = q[0] - p[0], dy = q[1] - p[1], len = Math.hypot(dx, dy), t = Math.min(k, len / 2) / len;
      return n(p[0] + dx * t) + ' ' + n(p[1] + dy * t);
    };
    d += (i ? 'L' : 'M') + toward(pts[(i - 1 + pts.length) % pts.length]) + 'Q' + p[0] + ' ' + p[1] + ' ' + toward(pts[(i + 1) % pts.length]);
  });
  return d + (closed ? 'Z' : '');
}
const C = (x, y, r) => `M${n(x - r)} ${y}a${r} ${r} 0 1 0 ${n(2 * r)} 0a${r} ${r} 0 1 0 ${n(-2 * r)} 0Z`;
const box = (x, y, X, Y, r = 0) => P([[x, y], [X, y], [X, Y], [x, Y]], r);
const L = (...p) => P(p, 0, false);

const ICONS = [];
const icon = def => ICONS.push(def);

const WEIGHTS = [['thin', 'Thin', 1], ['line', 'Line', 1.5], ['bold', 'Bold', 2.5], ['solid', 'Solid', 0]];
const ORDER = [WEIGHTS[1], WEIGHTS[0], WEIGHTS[2], WEIGHTS[3]];
const CORNERS = ['rounded', 'sharp'];
const TONES = [['normal', 'Normal'], ['duotone', 'Duo'], ['tritone', 'Tri']];
const VARIANTS = ORDER.flatMap(w => CORNERS.flatMap(c => TONES.map(t => [w, c, t[0]])));
/* Without an accent: opacity by tone. Duo softens the body behind the lines and tone 1 in solid; tri steps all three tones. */
const SOFT = { line: .25, solid: .35 };
const TRI = { line: [1, .55, .35], solid: [1, .55, .25], body: .2 };
/* With an accent in tri: tone 2 is the accent, tone 3 and the body the accent at these strengths. */
const TRI_ACCENT = { third: .45, body: .3 };

const ACT = 500, REST = 1500;
const EASE = { out: 'cubic-bezier(.2,.8,.2,1)', in: 'cubic-bezier(.6,0,.9,.4)', io: 'cubic-bezier(.65,0,.35,1)', linear: 'linear' };

/* One @keyframes rule. A key is [ms, state, ease]; what a state does not name is at rest. */
function keyframes(name, keys, act, total, base, geo) {
  const uses = (...p) => keys.some(k => p.some(q => q in k[1]));
  const move = uses('x', 'y', 'r', 'k', 's', 'sx', 'sy'), fade = uses('o'), draw = uses('d');
  const frame = (at, v, ease) => at + '{' + [
    move && `transform:translate(${v.x ?? 0}px,${v.y ?? 0}px) rotate(${v.r ?? 0}deg) skewY(${v.k ?? 0}deg) scale(${v.sx ?? v.s ?? 1},${v.sy ?? v.s ?? 1})`,
    fade && `opacity:${v.o ?? 1}`,
    draw && `stroke-dashoffset:${n(1 - (v.d ?? 1))}`,
    base !== undefined && `d:path("${'m' in v ? geo(v.m) : base}")`,
    ease && `animation-timing-function:${EASE[ease]}`
  ].filter(Boolean).join(';') + '}';
  let out = keys.map(([t, v, e]) => frame(n(t / total * 100) + '%', v, e || 'linear')).join('');
  if (keys[keys.length - 1][0] < total) out += frame('100%', keys[keys.length - 1][1]);
  return `@keyframes ${name}{${out}}`;
}

/* FNV-1a. It goes into every class, keyframe and mask name, so two different contents never share a name. */
function hash(s) {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 0x01000193);
  return (h >>> 0).toString(36);
}

/* colours: null, or { main, accent } (each a colour or null). anim: null for a still copy, or { mode: 'once' | 'loop' | 'hover', speed, off } (speed 5 = five times slower).
   An animated copy has data-animate on its root; "off" shows the still picture. */
function svg(ic, weight, corner, tone, size = 24, colours = null, anim = null) {
  const sharp = corner === 'sharp', solid = !weight[2], bold = weight[0] === 'bold';
  const geo = g => typeof g === 'function' ? g(sharp, bold) : g;
  const classes = new Map(), masks = [];
  const moveClass = (move, pivot = [12, 12], base) => {
    const key = move + '@' + pivot + (base === undefined ? '' : '|' + base);
    if (!classes.has(key)) classes.set(key, { id: '§c' + classes.size, frames: '§k' + classes.size, move, pivot, base });
    return classes.get(key).id;
  };
  const wrap = (chain, inner, extra) => chain.reduceRight((body, [move, pivot], i) =>
    `<g class="${moveClass(move, pivot)}"${extra && i === chain.length - 1 ? ' opacity="0"' : ''}>${body}</g>`, inner);
  const draws = chain => chain.some(([m]) => ic.moves[m].some(k => 'd' in k[1])) ? ' pathLength="1" stroke-dasharray="1 2"' : '';
  const duo = tone === 'duotone', tri = tone === 'tritone', { main, accent } = colours || {};
  const ink = main || 'currentColor';
  /* In solid duo tone 1 is the soft part: an accent paints it at full strength. In tri an accent paints tones 2 and 3. */
  const paint = t => accent && (tri ? t > 1 : solid && duo && t === 1) ? accent : ink;
  const alpha = t => tri ? (accent ? (t === 3 ? TRI_ACCENT.third : 1) : TRI[solid ? 'solid' : 'line'][t - 1])
    : solid && duo && t === 1 && !accent ? SOFT.solid : 1;

  const layers = { fill: [], 1: [], 2: [], 3: [], extra: [] };
  const walk = (parts, chain) => {
    for (const p of parts) {
      /* A move with `m` (a path) reshapes the leaf itself, so its class goes on the <path>, not on a wrapping group. */
      const morph = anim && p.move && !p.parts && ic.moves[p.move].some(k => 'm' in k[1]);
      const own = anim && p.move && !morph ? [...chain, [p.move, p.pivot]] : chain;
      const shaped = d => morph ? ` class="${moveClass(p.move, p.pivot, d)}"` : '';
      if (p.parts) { walk(p.parts, own); continue; }
      if ((p.extra && !anim) || (p.tones && !p.tones.includes(tone)) || (p.style && p.style !== (solid ? 'solid' : 'line'))) continue;
      const t = (solid ? p.solidTone : null) ?? p.tone ?? 1;
      const put = (layer, el) => {
        if (!p.extra) { layers[layer].push(wrap(own, el)); return; }
        const opacity = alpha(t), body = wrap(own, el, true);
        layers.extra.push(opacity < 1 ? `<g opacity="${opacity}">${body}</g>` : body);
      };
      /* Line styles with an accent: a 'lit' part takes the accent, in place of a 'halo' body that would only ring it. */
      const colour = p.lit && !solid && (duo || tri) && accent ? accent : paint(t);
      const filled = d => `<path${shaped(d)} d="${d}" fill="${colour}" fill-rule="evenodd"/>`;
      const stroked = (d, width) => `<path${shaped(d)} d="${d}" stroke="${colour}"${width ? ` stroke-width="${width}"` : ''}${draws(own)}/>`;
      if (p.fill) put(t, filled(geo(p.fill)));
      if (solid) {
        if (!p.solid) continue;
        let d = geo(p.solid), mask = '';
        const moving = [];
        for (const c of p.cuts || []) {
          if (anim && c.move) moving.push(c); else if (!c.extra) d += geo(c.d);
        }
        if (moving.length) {
          const id = '§m' + masks.length;
          masks.push(`<mask id="${id}" maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48"><path d="M-12-12h48v48h-48Z" fill="#fff"/>` +
            moving.map(c => wrap([[c.move, c.pivot]], `<path d="${geo(c.d)}" fill="#000"/>`, c.extra)).join('') + '</mask>');
          mask = ` mask="url(#${id})"`;
        }
        const el = p.width ? stroked(d, p.width) : filled(d);
        put(t, mask ? el.replace('<path', '<path' + mask) : el);
      } else {
        if (p.body && (duo || tri) && !(p.halo && accent)) {
          layers.fill.push(wrap(own, `<path${shaped(geo(p.body))} d="${geo(p.body)}" fill="${accent || ink}"/>`));
        }
        if (p.line) put(t, stroked(geo(p.line)));
      }
    }
  };
  walk(ic.parts, []);

  const layer = (items, opacity) => !items.length ? '' : opacity < 1 ? `<g opacity="${opacity}">${items.join('')}</g>` : items.join('');
  let body = masks.join('') + (solid ? '' : layer(layers.fill, tri ? (accent ? TRI_ACCENT.body : TRI.body) : accent ? 1 : SOFT.line));
  for (const t of solid ? [1, 2, 3] : [3, 2, 1]) body += layer(layers[t], alpha(t));
  body += layers.extra.join('');

  if (anim) {
    const speed = anim.speed || 1, loop = anim.mode === 'loop', act = ic.act || ACT;
    const total = loop ? act + REST : act;
    const list = [...classes.values()];
    const run = c => `animation:${c.frames} ${total * speed}ms ${loop ? 'infinite ' : ''}both`;
    const css = list.map(c => {
      const when = anim.mode === 'hover'
        ? ['svg:hover', 'svg:focus', '.ic-host:hover', '.ic-host:focus', '.ic-host:focus-within'].map(h => `${h} .${c.id}`).join(',')
        : '.' + c.id;
      return `.${c.id}{transform-box:view-box;transform-origin:${c.pivot[0]}px ${c.pivot[1]}px}${when}{${run(c)}}` +
        keyframes(c.frames, ic.moves[c.move], act, total, c.base, geo);
    }).join('') + `svg[data-animate=off] :is(${list.map(c => '.' + c.id).join(',')}){animation:none!important}` +
      `@media (prefers-reduced-motion:reduce){${list.map(c => '.' + c.id).join(',').replace(/^/, 'svg :is(') + ')'}{animation:none!important}}`;
    body = `<style>${css}</style>` + body;
    body = body.replaceAll('§', `ic-${ic.name}-${hash(body + (solid ? '' : weight[2]) + sharp)}-`);
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none"` +
    (anim ? ` data-animate="${anim.off ? 'off' : 'on'}"` : '') +
    (solid ? '' : ` stroke-width="${weight[2]}"`) +
    ` stroke-linecap="${sharp ? 'butt' : 'round'}" stroke-linejoin="${sharp ? 'miter' : 'round'}">${body}</svg>`;
}
