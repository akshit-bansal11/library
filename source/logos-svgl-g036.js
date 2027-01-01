/* Logos redrawn from the supplied geometry notes. */
{
  const bag = 'M3.2 7.05L5.4 6.4L6.15 4.1Q7.2 2 9.7 2Q12.1 2 13.15 4.2L14.4 4.05L16.15 5.7L18.4 5.9L20.8 20.65L14.6 22L3.2 19.85Z';
  const handle = 'M6.4 6.3C6.9 3.6 8.1 2 9.7 2C11.35 2 12.2 3.3 12.55 4.65M9.25 5.45C9.65 3.8 10.45 2.8 11.35 2.7C12.15 2.65 12.8 3.45 13.15 4.55';
  const mark = 'M11.6 10.2C10.5 9.45 9.3 9.15 8.25 9.5C7 9.95 6.55 11.1 7.1 12.2C7.6 13.2 9.25 13.95 9.5 14.8C9.75 15.65 9.2 16.3 8.35 16.3C7.55 16.3 6.65 15.85 5.85 15.15L5.05 18.1C6.15 18.85 7.5 19.2 8.8 19.05C10.9 18.8 12.25 17.4 12.1 15.55C12 13.9 10.5 12.95 9.25 12.1C8.5 11.55 8.7 10.8 9.45 10.65C10 10.55 10.75 10.75 11.45 11.15Z';
  icon({ name: 'shopify', src: 'own', keys: 'shopify, commerce, shop, bag, store, ecommerce, retail, logo', parts: [
    { line: bag, body: bag, solid: bag + mark, tone: 1 },
    { line: handle, body: handle, solid: handle, tone: 1 },
    { tone: 2, line: (s,b) => b ? '' : mark, fill: mark, solid: mark }
  ] });
}
{
  const ring = 'M12 2.75A9.25 9.25 0 1 1 12 21.25A9.25 9.25 0 1 1 12 2.75Z';
  const bolt1 = 'M17.2 5.1L9.05 12H13.2L7.1 19L15.1 12H11Z';
  const bolt2 = 'M16.7 5.7L9.7 11.65H12.4L8.35 16.3L14.35 11.75H11.75Z';
  icon({ name: 'socket-io', src: 'own', keys: 'socket io, realtime, websocket, network, connection, event, server, logo', parts: [
    { line: ring, body: ring, solid: ring + bolt1 + bolt2 },
    { tone: 2, line: (s,b) => b ? '' : bolt1 + bolt2, fill: bolt1 + bolt2, solid: bolt1 + bolt2 }
  ] });
}
{
  const facets = 'M8.8 2H15.2L12 7.55Z M8.8 2L12 7.55H5.6Z M15.2 2L18.4 7.55H12Z M5.6 13.1H12L8.8 18.65Z M12 13.1L18.4 13.1L15.2 18.65Z M12 13.1L15.2 18.65L8.8 18.65Z';
  const soft = 'M8.8 2H15.2L12 7.55Z M15.2 2L18.4 7.55H12Z M5.6 13.1H12L8.8 18.65Z M12 13.1L15.2 18.65L8.8 18.65Z';
  const strong = 'M8.8 2L12 7.55H5.6Z M12 13.1L18.4 13.1L15.2 18.65Z';
  icon({ name: 'solidity', src: 'own', keys: 'solidity, ethereum, smart contract, blockchain, hexagon, compiler, code, logo', parts: [
    { line: facets, body: facets, solid: facets, tones: ['normal'] },
    { line: facets, body: facets, solid: soft, tones: ['duotone'] },
    { tone: 2, line: (s,b) => b ? '' : strong, fill: strong, solid: strong, tones: ['duotone'] }
  ] });
}
{
  const a = 'M22 6.65C18.6 4.15 14.3 2.1 10.2 2.85Q8.5 3.2 7.8 4.5L5.9 7.8L9.2 8.4Q11.7 9.7 14 9.2L19.75 10.4Z';
  const b = 'M19.75 10.4C16.3 7.85 12.1 6.05 8 6.65Q5.6 7 5.35 9.4Q5.2 10.5 5.9 11.2Q8 13.8 11.95 13.05Z';
  const c = 'M18.35 12.3C16.3 10 13.9 9.65 12.3 10.4L4.5 12.95L2 17.35C5.9 19.1 12.4 20.8 16.1 19.7L18.6 15.2Q19.3 13.8 18.35 12.3Z';
  const middle = 'M8 6.65Q5.6 7 5.35 9.4Q5.2 10.5 5.9 11.2Q8 13.8 11.95 13.05L19.75 10.4';
  icon({ name: 'solidjs', src: 'own', keys: 'solidjs, javascript, framework, reactive, web, frontend, bands, logo', parts: [
    { line: a, body: a, solid: a, tone: 1 },
    { line: middle, body: b, solid: b, tone: 2 },
    { line: c, body: c, solid: c, tone: 1 }
  ] });
}
{
  const leaf = 'M20.2 3.1C18.9 7.1 16.9 9.9 13.3 11.9C10.7 13.4 8.1 14.1 6.6 17.4C9.5 16.7 12.1 16.1 14.1 14.8C17.5 12.6 19.3 8.1 20.2 3.1Z';
  const body = 'M20.2 3.1C21.7 7.8 22.6 13 20.1 16.4C17.7 19.7 12.4 18.6 9 18.7C6.9 18.8 5.3 19.2 5 19.6C2.5 17.3 1.5 13.7 2.3 9.6C3.2 6.1 5.9 3.3 9.4 2.4C13.2 1.4 17.1 2.5 19.1 5Z';
  const vein = 'M6.7 17.5C11.5 16.5 17.5 13.6 19.2 9.35C18.2 12.4 15.1 15 12.2 16C10.2 16.8 7.4 17.3 6.7 17.5Z';
  icon({ name: 'spring', src: 'own', keys: 'spring, java, framework, leaf, software, backend, ecosystem, logo', parts: [
    { line: body, body, solid: body + leaf + vein, tone: 1 },
    { tone: 2, line: (s,b) => b ? '' : leaf + vein, fill: leaf + vein, solid: leaf + vein }
  ] });
}
