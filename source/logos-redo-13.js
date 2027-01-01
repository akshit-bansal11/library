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
    const cut = script.indexOf('M13.3 11.6'), first = script.slice(0, cut), second = script.slice(cut);
    icon({ name: 'sass', src: 'own', keys: 'sass, stylesheet, css, preprocessor, script, programming, web, logo', parts: [
      { line: script, body: script },
      { style: 'solid', tones: ['normal'], solid: script, width: 1.5 },
      { style: 'solid', tones: ['duotone'], solid: first, width: 1.5 },
      { style: 'solid', tone: 2, tones: ['duotone'], solid: second, width: 1.5 }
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
