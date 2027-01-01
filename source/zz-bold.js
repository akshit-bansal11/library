/* Marks with fine parts: bold draws them nearer their true width, so that they do not run together. */
{
  const widths = { slack: 1.8, redis: 1.8, formance: 1.6, 'mercado-libre': 1.4, openhunts: 1.5, docusaurus: 1.6, dingocoin: 1.6,
    'together-ai': 2.1, sass: 1.6, typeorm: 1.7, codium: 1.6, manifest: 1.7, electron: 1.7, 'microsoft-sql-server': 1.6,
    'google-palm': 1.7, parcel: 1.8 };
  const thin = (parts, w) => parts.map(p => p.parts ? { ...p, parts: thin(p.parts, w) } : p.line ? { ...p, boldWidth: w } : p);
  for (const ic of ICONS) if (widths[ic.name]) ic.parts = thin(ic.parts, widths[ic.name]);
}
