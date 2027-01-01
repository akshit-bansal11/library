/* Redrawn from the supplied 24-grid geometry and originals sheets. */
{
  const shape = (line, solid, more = {}) => [
    { line, body: line, ...more },
    { solid, ...more }
  ];
  const chip = (d, tone = 1) => [
    { line: d, fill: d, tone, style: 'line' },
    { solid: d, tone, style: 'solid' }
  ];
  const nuxtMark = 'M2.2 17.2L8.7 6.1Q9.56 4.62 10.72 6.13L13.22 10.32L14.5 8.18Q15.66 6.24 16.83 8.18L21.82 16.57Q23.12 18.52 20.66 18.52H13.22L14.44 16.48H19.32L15.66 10.32L10.37 19.04Q9.43 20.58 8.01 20.58H3.35Q1.11 20.58 2.2 17.2ZM4.68 16.47H7.94Q9.04 16.47 9.61 15.14L12 12.37L9.56 8.27Z';
  /* Nhost: three nested folded ribbons; each is a distinct solid silhouette. */
  {
    const a = 'M3.25 20.8V8.07Q3.25 7.25 4 6.82Q4.72 6.4 5.47 6.83L12.1 10.66V20.95L8.7 18.95Z';
    const b = 'M6.75 17.8V6.05Q6.75 5.23 7.5 4.8Q8.22 4.38 8.97 4.81L15.4 8.52V11.34Q15.4 10.5 14.65 10.08L10.89 7.91V15.15Q10.89 15.77 10.4 16.15Z';
    const c = 'M10.89 5.84L15.9 8.73Q17.3 9.54 17.3 11.34V20.95L20.0 19.4Q20.5 19.1 20.5 18.77V9.32Q20.5 8.52 19.8 8.12L12.02 3.62Z';
    icon({ name: 'nhost', src: 'own', keys: 'nhost, hosting, database, backend, cloud, server, ribbon, logo', parts: [
      ...shape(a, a), ...shape(b, b, { tone: 2 }), ...shape(c, c, { tone: 2 }),
      { line: 'M8.7 18.95L12.1 20.95M10.89 7.91L15.4 10.08M17.3 20.95L20 19.4', tone: 2 }
    ] });
  }
  /* nuqs: black disc with the four letterforms reversed out. */
  {
    const disc = C(12, 12, 10), letters = 'M5.9 7H7.3V11H5.9ZM5.9 13H7.3V17H5.9ZM8 7H9.4V11H8ZM8 13H9.4V17H8ZM14.8 7H16.2V11H14.8ZM14.8 13H16.2V17H14.8ZM16.8 7H18.2V11H16.8ZM16.8 13H18.2V17H16.8Z';
    icon({ name: 'nuqs', src: 'own', keys: 'nuqs, query, search, state, url, circle, letters, logo', parts: [
      { line: C(12, 12, 9.25), body: C(12, 12, 9.25), solid: disc + letters },
      { tone: 2, tones: ['duotone'], style: 'solid', solid: letters },
      { tone: 2, style: 'line', fill: letters }
    ] });
  }
  /* Nuxt mountain mark, with wordmark letterforms retained as solid shapes. */
  {
    const m = nuxtMark;
    icon({ name: 'nuxt', src: 'own', keys: 'nuxt, framework, javascript, mountain, development, web, mark, logo', parts: [
      ...shape(m, m),
      { line: 'M13.22 18.52L20.66 18.52Q22.9 18.52 21.82 16.57L16.83 8.18Q15.66 6.24 14.5 8.18L12.16 12.1L10.72 10.32L13.22 18.52Z', tone: 2 },
      { solid: 'M13.22 18.52L20.66 18.52Q22.9 18.52 21.82 16.57L16.83 8.18Q15.66 6.24 14.5 8.18L12.16 12.1Z', tone: 2 }
    ] });
  }
  const wordLogo = (name, wordkey, letter) => {
    const mark = 'M2.75 13.5L8 4.5L11 9.6L13 6.5L17.25 13.5H13L11 10L9 13.5Z';
    icon({ name, src: 'own', keys: `${wordkey}, nuxt, framework, web, javascript, logo, wordmark`, parts: [
      ...shape(mark, mark),
      { line: letter, tone: 2, style: 'line' },
      { solid: letter, width: 2, style: 'solid', tone: 2 }
    ] });
  };
  wordLogo('nuxt-content', 'content', 'M21 17.25C18.5 15 14.75 16 14.75 18.75S18.5 22 21 20.25');
  wordLogo('nuxt-studio', 'studio', 'M20.75 16.75C19.5 15.25 15.25 15.75 15.5 17.5S20.75 18.75 20.75 20.25S16.5 22 15 20.5');
  wordLogo('nuxt-ui', 'user interface', 'M15 16V18.75Q15 21.5 18 21.5T21 18.75V16');
}
