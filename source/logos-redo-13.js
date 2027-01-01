/* Redrawn logos from review/ref/geometry; all geometry uses the shared 24 grid. */
{
  const outline = (line, solid, tone = 1) => [
    { line, body: line },
    { style: 'solid', tones: ['normal'], solid },
    { style: 'solid', tone, tones: ['duotone'], solid }
  ];
  {
    /* Sass is a single handwritten wordmark; the connected script is kept as one mark. */
    const script = 'M19.2 13.1C17.4 13.1 16.8 14.1 17.3 15.1C17.8 16.1 20.2 16.4 21.5 15.7C22.7 15.1 21.6 13.5 19.5 13.5C16.8 13.4 16.2 15.8 14.7 16.8C13.3 17.8 12.4 16.8 13.2 15.1L16.8 10.9M13.3 11.6L10.1 17C9.4 18.2 8.3 17.8 8.6 15.4C8.8 13.8 10.3 12.3 10.8 12.8C11.3 13.3 9 16.6 7.1 14.9C5.7 13.7 2.8 12.6 2.2 10.9C1.6 9.2 4.1 7 7.4 5.6C11 4.1 13.8 5.1 13.1 6.8C12.6 8.2 10.5 10.3 8 10.8C6.9 11 6.3 10.7 6.1 10.4';
    const full = 'M19.2 13.1C17.4 13.1 16.8 14.1 17.3 15.1C17.8 16.1 20.2 16.4 21.5 15.7C22.7 15.1 21.6 13.5 19.5 13.5C16.8 13.4 16.2 15.8 14.7 16.8C13.3 17.8 12.4 16.8 13.2 15.1L16.8 10.9C15.8 10.5 15.2 11.2 14.4 12.7C13.5 14.5 12.5 16.5 11.8 16.8C11.2 17.1 10.8 16.6 11.2 15.2C11.6 13.8 11.1 13.5 10.7 13.1C10.2 12.7 9.2 13.1 8.5 14.3C7.8 15.6 7.2 17 6.2 17.8C5.2 18.6 3.9 18.6 3.5 18C2.7 16.8 4.8 15.3 6 14.7C4.4 13.4 2 12.2 2 10.8C2 9 4.4 7 7.5 5.7C10.6 4.4 13.3 4.7 13.5 6.1C13.8 7.7 11.1 10.2 8.2 10.8C7 11.1 6.3 10.7 6 10.4C5.7 10.1 5.8 9.9 6.2 10.2C7.7 11.4 11.5 10.4 13.2 8.3';
    icon({ name: 'sass', src: 'own', keys: 'sass, stylesheet, css, preprocessor, script, programming, web, logo', parts: [
      { line: script, body: script, width: (s,b) => b ? 1.25 : 0.68 },
      { style: 'solid', tones: ['normal'], solid: full },
      { style: 'solid', tone: 2, tones: ['duotone'], solid: 'M2 10.8C2 8 7.2 4.2 11.4 4.6C14.6 4.9 13.6 7.4 11.2 9.2C8.9 11 6.2 11.2 6 10.4C8.5 11.7 12.7 10.3 14.2 7.8L16.8 10.9L13.2 15.1C12.4 16.8 13.3 17.8 14.7 16.8C16.2 15.8 16.8 13.4 19.5 13.5C21.6 13.5 22.7 15.1 21.5 15.7C20.2 16.4 17.8 16.1 17.3 15.1C16.8 14.1 17.4 13.1 19.2 13.1L20 13.1L21.8 14.1L22 15.7L20.6 16.7L18.3 16.6L16.4 15.9L14.8 17.2L13 17.6L12.2 16.6L12.5 15.4L14.1 12.8L15.9 10.7Z' }
    ] });
  }
  {
    /* TensorFlow's three-piece angular T, with the central stem and split crossbar. */
    const left = 'M2 7.2L7.5 4.1V20L4.2 18.1V9.1Z';
    const right = 'M13 4L22 9.2V13L16.3 9.7V15L13 13.1Z';
    const stem = 'M8.2 5.1L11.8 3V22L8.2 19.9Z';
    const line = left+right+stem;
    icon({ name: 'tensorflow', src: 'own', keys: 'tensorflow, machine learning, neural, artificial intelligence, model, data, framework, logo', parts: [
      { line, body: line }, { style: 'solid', tones: ['normal'], solid: left+right+stem },
      { style: 'solid', tones: ['duotone'], solid: left+stem },
      { style: 'solid', tone: 2, tones: ['duotone'], solid: right }
    ] });
  }
}
