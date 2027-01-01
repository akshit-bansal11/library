/* Six Adobe marks redrawn from the measured geometry sheets. */
{
  const linkA = 'M17.05 6.96V9.88L11.14 12.88L14.12 6.96Z M17.43 6.58H13.89L10.28 13.74L17.43 10.12Z';
  const linkB = 'M17.05 14.11V17.04H14.12L11.19 14.11Z M17.43 13.74H10.28L13.97 17.42H17.43Z';
  const linkC = 'M9.9 6.97V12.82L6.97 9.89V6.97Z M10.28 6.59H6.59V10.05L10.28 13.74Z';
  const sqA = box(6.59, 13.74, 10.28, 17.42), sqB = box(14.12, 14.11, 17.05, 17.04);
  const sqC = box(14.12, 6.96, 17.05, 9.88), sqD = box(6.97, 6.97, 9.9, 9.9);
  const all = sqA + sqB + sqC + sqD + linkA + linkB + linkC;
  icon({
    name: 'connect', src: 'own', keys: 'nodes, network, connect, diagram, links, squares, workflow, logo, logo, brand, company, icon, symbol',
    parts: [
      { style: 'line', line: all, body: all },
      { style: 'solid', tones: ['normal'], solid: all },
      { style: 'solid', tone: 1, tones: ['duotone'], solid: linkA + linkB + linkC },
      { style: 'solid', tone: 2, tones: ['duotone'], solid: sqA + sqB + sqC + sqD }
    ]
  });
}

{
  const frame = 'M6.81 7.36H17.19Q18 7.36 18 8.18V15.71Q18 16.52 17.19 16.52H6.81Q6 16.52 6 15.71V8.18Q6 7.36 6.81 7.36Z';
  const frameInner = 'M6.81 7.69H17.18Q17.66 7.69 17.66 8.18V15.72Q17.66 16.2 17.18 16.2H6.81Q6.33 16.2 6.33 15.72V8.18Q6.33 7.69 6.81 7.69Z';
  const border = frame + frameInner;
  const leftPage = 'M6.75 8.11H11.83V15.78H6.75Z';
  const rightPage = 'M12.17 8.11H15.22L17.25 10.1V15.78H12.17Z';
  const leftLines = 'M7.58 10H11.25V10.17H7.58Z M7.58 10.76H11.25V10.93H7.58Z M7.58 11.5H11.25V11.67H7.58Z M7.58 12.25H11.25V12.42H7.58Z M7.58 13.01H11.25V13.18H7.58Z M7.58 13.75H11.25V13.92H7.58Z';
  const rightLines = 'M12.77 9.96H14.82V10.13H12.77Z M12.77 10.72L16.41 10.73V10.9L12.77 10.88Z M12.77 13.71H16.44V13.88H12.77Z M12.77 12.97H16.44V13.13H12.77Z M12.77 12.21H16.44V12.38H12.77Z M12.77 11.46H16.44V11.63H12.77Z M15.19 8.28L17.08 10.13H15.19Z';
  const pages = leftPage + rightPage + leftLines + rightLines;
  icon({
    name: 'digital-editions', src: 'own', keys: 'ebook, reader, book, pages, document, publishing, digital, logo, logo, brand, company, icon, symbol',
    parts: [
      { style: 'line', line: border, body: frame },
      { style: 'line', line: leftPage + rightPage + leftLines + rightLines, body: leftPage + rightPage },
      { style: 'solid', tones: ['normal'], solid: border + pages },
      { style: 'solid', tone: 1, tones: ['duotone'], solid: leftPage + rightPage },
      { style: 'solid', tone: 2, tones: ['duotone'], solid: border + leftLines + rightLines }
    ]
  });
}

{
  const dw = 'M3.9 7.42L4.55 7.29L6.47 7.27Q9.01 7.27 10.52 9.32Q11.02 10.25 11.02 11.53Q11.02 14.08 9.02 15.42Q7.8 16.13 6.51 16.11L3.98 16.08Z M5.66 8.88V14.44L6.42 14.47Q8.32 14.47 8.99 12.79Q9.38 11.55 9 10.37Q8.3 8.86 6.47 8.86Z';
  const penF = 'M13.33 16.1V15.55L14.2 15.44V10.67L13.23 10.56V10.01H14.2Q14.2 8.2 14.82 7.62Q15.7 6.37 17.21 6.37Q17.67 6.37 18.1 6.47V7.64H17.17L16.86 7.04Q15.43 7.04 15.43 8.97V10.01H16.8V10.56L15.43 10.67V15.45L16.55 15.56V16.11Z';
  icon({
    name: 'dreamweaver', src: 'own', keys: 'web, design, development, dw, editor, website, adobe, logo, logo, brand, company, icon, symbol',
    parts: [
      { style: 'line', line: dw + penF, body: dw + penF },
      { style: 'solid', tones: ['normal'], solid: dw + penF },
      { style: 'solid', tone: 1, tones: ['duotone'], solid: dw },
      { style: 'solid', tone: 2, tones: ['duotone'], solid: penF }
    ]
  });
}

{
  const aMark = 'M6.19 16.64L10.3 6.76Q10.51 6.42 10.82 6.42H13.18Q13.49 6.42 13.7 6.76L17.82 16.5Q17.85 16.64 17.55 16.91H15.18Q14.88 16.91 14.69 16.6L12.11 10.57Q12.07 10.49 12 10.49Q11.93 10.49 11.89 10.57L10.29 14.39L12.18 14.58Q12.38 14.58 12.43 14.75L13.2 16.47Q13.29 16.91 12.91 16.91H6.48Q6.18 16.91 6.19 16.64Z';
  icon({
    name: 'experience-platform', src: 'own', keys: 'experience, platform, adobe, business, letter a, cloud, digital, logo, logo, brand, company, icon, symbol',
    parts: [
      { style: 'line', line: aMark, body: aMark, fill: (s, b) => b ? aMark : '' },
      { style: 'solid', tones: ['normal'], solid: aMark },
      { style: 'solid', tone: 1, tones: ['duotone'], solid: 'M6.19 16.64L10.3 6.76Q10.51 6.42 10.82 6.42H12V10.49Q11.93 10.49 11.89 10.57L10.29 14.39L12.18 14.58L12.91 16.91H6.48Q6.18 16.91 6.19 16.64Z' },
      { style: 'solid', tone: 2, tones: ['duotone'], solid: 'M12 6.42H13.18Q13.49 6.42 13.7 6.76L17.82 16.5Q17.85 16.64 17.55 16.91H15.18Q14.88 16.91 14.69 16.6L12.11 10.57Q12.07 10.49 12 10.49Z' }
    ]
  });
}

{
  const nib = 'M13.3 6.87L7.45 12.72L6.71 15.72L9.69 14.97L15.54 9.11Z';
  const signLine = 'M7.04 17.01H10.06Q11.5 17.01 12.78 16.11Q12.7 14.7 13.49 14.05Q14.05 13.58 14.42 13.92Q14.79 14.29 14.39 14.92Q13.96 15.68 13.14 16.28Q13.26 16.87 13.6 16.88Q14.34 16.97 15.39 15.87Q15.74 15.49 15.91 15.52Q16.14 15.54 15.72 16.83Q15.82 16.89 15.93 16.89Q16.48 16.89 16.89 16.21Q17.01 16.07 17.1 16.1Q17.24 16.21 16.89 16.64Q16.29 17.22 15.93 17.22Q15.69 17.22 15.44 17.01Q15.3 16.79 15.5 16.22Q14.47 17.21 13.72 17.21Q12.96 17.21 12.82 16.45Q11.6 17.17 10.06 17.17H7.04';
  const signSolid = 'M7.04 16.84H10.06Q11.58 16.84 12.78 16.11Q12.74 15.36 13.49 14.05Q13.77 13.81 14.42 13.92Q14.79 14.29 14.39 14.92Q13.96 15.68 13.14 16.28Q13.26 16.87 13.6 16.88Q14.34 16.97 15.39 15.87Q15.74 15.49 15.88 15.52Q16.09 15.75 15.5 16.22Q15.3 16.79 15.44 17.01Q15.69 17.22 15.93 17.22Q16.6 17.22 17.1 16.1L17.21 16.31Q17.11 16.64 15.93 17.22Q15.69 17.22 15.44 17.01Q15.3 16.79 15.5 16.22Q14.47 17.21 13.72 17.21Q12.96 17.21 12.82 16.45Q11.6 17.17 10.06 17.17H7.04Z';
  icon({
    name: 'fill-and-sign', src: 'own', keys: 'sign, fill, pdf, pen, signature, document, acrobat, logo, logo, brand, company, icon, symbol',
    parts: [
      { style: 'line', line: nib, body: nib, fill: (s, b) => b ? nib : '' },
      { style: 'line', line: signLine, body: signLine },
      { style: 'solid', tones: ['normal'], solid: nib + signSolid },
      { style: 'solid', tone: 1, tones: ['duotone'], solid: signSolid },
      { style: 'solid', tone: 2, tones: ['duotone'], solid: nib }
    ]
  });
}

{
  const F = 'M6.06 16.1V15.55L7.21 15.43V8L6.06 7.88V7.33H12.81V9.05H12.07Q11.77 8.45 11.53 7.93H8.55V11.42H10.99Q11.12 10.84 11.28 10.24H11.83V13.24H11.28Q11.13 12.6 10.99 12.03H8.55V15.44L9.91 15.55V16.1Z';
  const f = 'M13.33 16.1V15.55L14.2 15.44V10.67L13.23 10.56V10.01H14.2Q14.2 8.6 14.82 7.62Q15.78 6.37 17.21 6.37Q17.68 6.37 18.1 6.47V7.64H17.17L16.86 7.04Q15.43 7.04 15.43 8.97V10.01H16.8V10.56L15.43 10.67V15.45L16.55 15.56V16.11Z';
  icon({
    name: 'fontfolio', src: 'own', keys: 'font, type, typography, fonts, folio, serif, letter, logo, logo, brand, company, icon, symbol',
    parts: [
      { style: 'line', line: F + f, body: F + f },
      { style: 'solid', tones: ['normal'], solid: F + f },
      { style: 'solid', tone: 1, tones: ['duotone'], solid: F },
      { style: 'solid', tone: 2, tones: ['duotone'], solid: f }
    ]
  });
}
