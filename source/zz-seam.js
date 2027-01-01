/* Solid normal: touching parts showed a hairline seam between them; a hair of stroke closes it. */
{
  const names = ['flask-logo','robohelp','photoshop-elements','photoshop-express','hostgator','manifest','elysiajs','logbrew','lit','convex','exome','electron','qdrant','fastify','biomejs','dropbox','django','microsoft-copilot','microsoft-editor','premiere-elements','radius','http-dynamic-streaming','together-ai','google-palm','leedlime','java','julia','godaddy','ember','cypress','kotlin','sentry','dingocoin','binance','carrd','docusaurus','google-idx','monkeytype','codium','x-twitter','cisco','lemon-squeezy','homebrew','vim','auth0','typesense','microsoft-access','microsoft-sql-server','nuxthub','pinia','qwik','react-query','redwoodjs','rsbuild','rspack','rust','rxjs','sequelize','sst','surrealdb','tanstack','typeorm','unjs','upstash','voidzero','windicss','openhunts','mercado-libre','formance','mariadb','sass','parcel','redis','tensorflow','slack','sourcegraph','tauri','powersync'];
  for (const ic of ICONS) if (names.includes(ic.name)) ic.parts = [...ic.parts, ...ic.parts.filter(p => p.solid && !p.width && !p.extra && p.style !== 'line' && (!p.tones || p.tones.includes('normal')))
    .map(p => ({ style: 'solid', tones: ['normal'], solid: p.solid, width: .12, tone: p.tone }))];
}
/* Bold left pinholes inside the petals, scales and tiles: they are filled there. */
{
  const of = g => (s, b) => !b ? '' : typeof g === 'function' ? g(s, b) : g;
  const get = name => ICONS.find(i => i.name === name);
  const petals = get('react-query'), wood = get('redwoodjs'), film = get('http-dynamic-streaming');
  petals.parts = petals.parts.map((p, i) => i ? p : { ...p, fill: of(p.line) });
  wood.parts = [...wood.parts, ...wood.parts.filter(p => p.line).map(p => ({ style: 'line', tones: ['normal'], tone: p.tone, fill: of(p.line) }))];
  film.parts = [
    ...film.parts.map(p => p.line ? { ...p, line: (s, b) => b ? '' : p.line(s, b) } : p),
    ...film.parts.filter(p => p.solid).map(p => ({ style: 'line', tone: p.tone, line: of(p.solid), fill: of(p.solid), boldWidth: .4 }))
  ];
}
