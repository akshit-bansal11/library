{
  const guitarBody = 'M12 10.8C9.2 10.1 6.9 11.6 6.8 14.1C6.7 15.6 7.5 16.5 8.3 17.1C6.8 18.3 6.6 20.6 8.1 21.5C9.1 22.1 10.2 21.3 11 20.2C11.4 19.7 11.7 19.3 12 19.3C12.3 19.3 12.6 19.7 13 20.2C13.8 21.3 14.9 22.1 15.9 21.5C17.4 20.6 17.2 18.3 15.7 17.1C16.5 16.5 17.3 15.6 17.2 14.1C17.1 11.6 14.8 10.1 12 10.8Z';
  const neck = 'M10.55 11.6L14.2 11.6L16.45 4.9L13.15 4.05Z';
  const head = 'M13.15 4.05L16.45 4.9L18.3 3.65L17.85 2.8L14.05 2.65Z';
  const sound = C(12, 15.35, 1.35);
  icon({ name: 'guitar', src: 'own', keys: 'acoustic, guitar, strings, music, instrument, soundhole, folk, pluck', parts: [
    { line: guitarBody + sound, body: guitarBody, solid: guitarBody + sound, tone: 1 },
    { line: neck, body: neck, solid: neck, tone: 2 },
    { line: head, body: head, solid: head, tone: 2 },
    { line: L([11.05, 11.35], [14.1, 4.35]), solid: 'M10.7 11.5L13.8 4.25L14.35 4.48L11.3 11.7Z', tone: 2 }
  ] });
}

{
  const body = 'M12 2.65C9.65 2.65 8.2 4.3 8.4 6.25C8.55 7.65 9.25 8.8 9.2 10.25C9.15 11.6 7.3 12.1 6.1 13.55C4.45 15.55 5.3 18.05 7.15 19.05C8.3 19.65 9.7 19.45 10.45 18.45C11.15 17.5 11.2 16.25 12 16.25C12.8 16.25 12.85 17.5 13.55 18.45C14.3 19.45 15.7 19.65 16.85 19.05C18.7 18.05 19.55 15.55 17.9 13.55C16.7 12.1 14.85 11.6 14.8 10.25C14.75 8.8 15.45 7.65 15.6 6.25C15.8 4.3 14.35 2.65 12 2.65Z';
  const neck = box(10.75, 3.1, 13.25, 20.65, 0.6);
  const strings = 'M11.25 4V18.9M12 4V19.8M12.75 4V18.9';
  const fholes = 'M8.8 14.1C9.7 13.45 10.05 14.25 9.35 15.05C8.85 15.6 8.65 16.2 9 16.75M15.2 14.1C14.3 13.45 13.95 14.25 14.65 15.05C15.15 15.6 15.35 16.2 15 16.75';
  icon({ name: 'violin', src: 'own', keys: 'violin, fiddle, strings, bow, music, instrument, orchestral, f holes', parts: [
    { line: body + 'M10 7.3H14M10.25 10.7H13.75', body, solid: body + 'M10 7.3H14M10.25 10.7H13.75', tone: 1 },
    { line: neck, body: neck, solid: neck, tone: 2 },
    { line: strings, solid: 'M11 3.7H11.35V19.2H11ZM11.82 3.7H12.18V20.3H11.82ZM12.65 3.7H13V19.2H12.65Z', tone: 2 },
    { line: fholes, solid: 'M8.6 14.5L9.4 13.8L9.8 14.1L9.6 14.8L9 15.5L9.15 16.5L8.7 16.7L8.35 16.2L8.45 15.4ZM15.4 14.5L14.6 13.8L14.2 14.1L14.4 14.8L15 15.5L14.85 16.5L15.3 16.7L15.65 16.2L15.55 15.4Z', tone: 2 }
  ] });
}

{
  const body = 'M12 2.65C9.55 2.65 7.9 4.25 8.2 6.25C8.4 7.75 9.35 8.9 9.25 10.25C9.1 11.7 6.45 12.1 4.85 13.75C2.65 16.05 3.8 19.3 6.3 20.15C8.2 20.8 10.25 19.75 10.85 18.25C11.3 17.15 11.3 16.2 12 16.2C12.7 16.2 12.7 17.15 13.15 18.25C13.75 19.75 15.8 20.8 17.7 20.15C20.2 19.3 21.35 16.05 19.15 13.75C17.55 12.1 14.9 11.7 14.75 10.25C14.65 8.9 15.6 7.75 15.8 6.25C16.1 4.25 14.45 2.65 12 2.65Z';
  const neck = box(10.9, 3, 13.1, 21, 0.65);
  const strings = 'M11.25 4V18.8M11.75 4V20M12.25 4V20M12.75 4V18.8';
  const fholes = 'M8.25 14.2C9.2 13.5 9.65 14.35 8.95 15.2C8.4 15.8 8.25 16.4 8.65 17M15.75 14.2C14.8 13.5 14.35 14.35 15.05 15.2C15.6 15.8 15.75 16.4 15.35 17';
  icon({ name: 'cello', src: 'own', keys: 'cello, violoncello, strings, bow, music, instrument, orchestral, endpin', parts: [
    { line: body + 'M9.7 7.2H14.3M10 10.8H14', body, solid: body + 'M9.7 7.2H14.3M10 10.8H14', tone: 1 },
    { line: neck, body: neck, solid: neck, tone: 2 },
    { line: strings, solid: 'M11.05 3.7H11.4V19.4H11.05ZM11.65 3.7H12V20.2H11.65ZM12 3.7H12.35V20.2H12ZM12.6 3.7H12.95V19.4H12.6Z', tone: 2 },
    { line: fholes, solid: 'M8 14.5L8.9 13.85L9.35 14.15L9.1 14.85L8.5 15.6L8.65 16.7L8.2 16.95L7.8 16.3ZM16 14.5L15.1 13.85L14.65 14.15L14.9 14.85L15.5 15.6L15.35 16.7L15.8 16.95L16.2 16.3Z', tone: 2 },
    { line: L([12, 19.7], [12, 22]), solid: 'M11.65 19.5H12.35V22H11.65Z', tone: 2 }
  ] });
}

{
  const body = 'M10.8 9.1L6.15 5.7L5.05 6.55L6.25 11.2C4.1 12 3.2 13.45 3.55 15.1C3.85 16.55 4.9 17.35 6.2 17.45C5.8 19.25 6.7 21.1 8.65 21.55C10.05 21.85 11.35 21.25 12 20.25C12.65 21.25 13.95 21.85 15.35 21.55C17.3 21.1 18.2 19.25 17.8 17.45C19.1 17.35 20.15 16.55 20.45 15.1C20.8 13.45 19.9 12 17.75 11.2L18.95 6.55L17.85 5.7L13.2 9.1Z';
  const neck = 'M10.45 10.25L13.55 10.25L17.25 4.45L15.2 3.15Z';
  const head = 'M15.2 3.15L17.25 4.45L20.55 3.25L20.1 2.75L16.3 2.65Z';
  const pickups = 'M8 14.25H10.6V15.25H8ZM13.4 14.25H16V15.25H13.4Z';
  const knobs = C(8, 18.25, 0.55) + C(10, 18.65, 0.55) + C(14, 18.65, 0.55) + C(16, 18.25, 0.55);
  icon({ name: 'electric-guitar', src: 'own', keys: 'electric, guitar, strings, pickups, music, instrument, rock, amp', parts: [
    { line: body + pickups + knobs, body, solid: body + pickups + knobs, tone: 1 },
    { line: pickups + knobs, solid: pickups + knobs, tone: 2 },
    { line: neck, body: neck, solid: neck, tone: 2 },
    { line: head, body: head, solid: head, tone: 2 },
    { line: L([9.5, 10.8], [15.4, 4.15]), solid: 'M9.2 11L15.1 3.95L15.6 4.35L9.8 11.3Z', tone: 2 }
  ] });
}

{
  const frame = 'M4 20.5C4.8 16.2 6.1 11.6 8.4 7.2C9.8 4.6 11.1 3 12.2 3C13.2 3 14.25 4.2 15.1 6L18.8 13.7C20 16.1 20.5 18.5 20.5 20.5Z';
  const opening = 'M6.2 18.9C7.6 13.5 9.6 8.2 12.2 5.2C14.6 9.2 17.3 14.4 18.6 18.9Z';
  const soundbox = 'M4.8 17.9C6.5 16.7 8.2 16.45 9.8 16.9V20.3H4.8Z';
  const strings = 'M8.1 8.2L8.1 18.9M9.3 6.2L9.3 18.9M10.5 4.8L10.5 18.9M11.7 4.2L11.7 18.9M12.9 4.8L12.9 18.9M14.1 6L14.1 18.9M15.3 8.2L15.3 18.9';
  icon({ name: 'harp', src: 'own', keys: 'harp, strings, concert, music, instrument, plucked, orchestral, lyre', parts: [
    { line: frame + opening + soundbox, body: frame, solid: frame + opening + soundbox, tone: 1 },
    { line: strings, solid: 'M7.75 8H8.45V19.2H7.75ZM8.95 6H9.65V19.2H8.95ZM10.15 4.6H10.85V19.2H10.15ZM11.35 4H12.05V19.2H11.35ZM12.55 4.6H13.25V19.2H12.55ZM13.75 5.8H14.45V19.2H13.75ZM14.95 8H15.65V19.2H14.95Z', tone: 2 },
    { line: 'M4.5 20.5H20.5', solid: 'M4 20H20.8V21.4H4Z', tone: 2 }
  ] });
}

{
  const caseShape = 'M2.75 8.1L5.4 4.3H20.9L22 5.45V20.6H2.75Z';
  const keys = 'M4 10H20.75V18.5H4Z';
  const keycuts = 'M6.4 10V14.1M8.8 10V14.1M11.2 10V14.1M13.6 10V14.1M16 10V14.1M18.4 10V14.1';
  const black = 'M5.65 10H7.2V13.1H5.65ZM10.45 10H12V13.1H10.45ZM12.85 10H14.4V13.1H12.85ZM17.65 10H19.2V13.1H17.65Z';
  icon({ name: 'piano', src: 'own', keys: 'piano, grand, keyboard, music, instrument, keys, concert, upright', parts: [
    { line: caseShape + keys + black, body: caseShape, solid: caseShape + keys + black, tone: 1 },
    { line: keycuts, solid: 'M6.15 10V14H6.65V10ZM8.55 10V14H9.05V10ZM10.95 10V14H11.45V10ZM13.35 10V14H13.85V10ZM15.75 10V14H16.25V10ZM18.15 10V14H18.65V10Z', tone: 2 },
    { line: 'M4 18.5V21M19.2 18.5V21M3.5 21H20', solid: 'M3.3 20.6H4.7V22H3.3ZM18.5 20.6H19.9V22H18.5ZM3.2 21H20.2V22H3.2Z', tone: 2 }
  ] });
}

{
  const bed = 'M3 7.5H21V18.2H3Z';
  const keys = 'M4 8.6H20V16.5H4Z';
  const blacks = 'M5.3 8.6H6.85V12H5.3ZM8.3 8.6H9.85V12H8.3ZM12.1 8.6H13.65V12H12.1ZM15.1 8.6H16.65V12H15.1ZM18.1 8.6H19.65V12H18.1Z';
  icon({ name: 'piano-keys', src: 'own', keys: 'piano, keyboard, keys, music, instrument, black keys, octave, notes', parts: [
    { line: bed + keys + blacks, body: bed, solid: bed + keys + blacks, tone: 1 },
    { line: 'M6.8 8.6V16.5M9.6 8.6V16.5M12.4 8.6V16.5M15.2 8.6V16.5M18 8.6V16.5', solid: 'M6.55 8.4H7.05V16.7H6.55ZM9.35 8.4H9.85V16.7H9.35ZM12.15 8.4H12.65V16.7H12.15ZM14.95 8.4H15.45V16.7H14.95ZM17.75 8.4H18.25V16.7H17.75Z', tone: 2 }
  ] });
}

{
  const shell = 'M4.1 8.2C4.1 6.55 7.65 5.2 12 5.2C16.35 5.2 19.9 6.55 19.9 8.2V16.2C19.9 17.85 16.35 19.2 12 19.2C7.65 19.2 4.1 17.85 4.1 16.2Z';
  const head = 'M4.1 8.2C4.1 9.85 7.65 11.2 12 11.2C16.35 11.2 19.9 9.85 19.9 8.2C19.9 6.55 16.35 5.2 12 5.2C7.65 5.2 4.1 6.55 4.1 8.2Z';
  icon({ name: 'drum', src: 'own', keys: 'drum, snare, percussion, music, instrument, rhythm, drumhead, beat', parts: [
    { line: shell + head, body: shell, solid: shell + head, tone: 1 },
    { line: head, solid: head, tone: 2 },
    { line: 'M4.1 8.2C4.1 9.85 7.65 11.2 12 11.2C16.35 11.2 19.9 9.85 19.9 8.2', solid: 'M4.1 8.1C4.1 9.85 7.65 11.2 12 11.2C16.35 11.2 19.9 9.85 19.9 8.1L19.9 9.5C19.4 11.1 16.1 12.3 12 12.3C7.9 12.3 4.6 11.1 4.1 9.5Z', tone: 2 },
    { line: 'M6 11.55V16.45M9 12.05V17.4M12 12.2V17.8M15 12.05V17.4M18 11.55V16.45', solid: 'M5.65 11.4H6.35V16.8H5.65ZM8.65 11.9H9.35V17.6H8.65ZM11.65 12H12.35V18H11.65ZM14.65 11.9H15.35V17.6H14.65ZM17.65 11.4H18.35V16.8H17.65Z', tone: 2 },
    { line: 'M6.1 19.05V21M17.9 19.05V21', solid: 'M5.7 18.8H6.5V21.5H5.7ZM17.5 18.8H18.3V21.5H17.5Z', tone: 2 }
  ] });
}

{
  const bass = 'M5.3 11.2C5.3 9.65 8.3 8.4 12 8.4C15.7 8.4 18.7 9.65 18.7 11.2V17.2C18.7 18.75 15.7 20 12 20C8.3 20 5.3 18.75 5.3 17.2Z';
  const tom = 'M8.1 5.2C8.1 4.25 10 3.5 12.35 3.5C14.7 3.5 16.6 4.25 16.6 5.2V9.3C16.6 10.25 14.7 11 12.35 11C10 11 8.1 10.25 8.1 9.3Z';
  const sideTom = 'M3 7C3 6.25 4.4 5.65 6.1 5.65C7.8 5.65 9.2 6.25 9.2 7V10.8C9.2 11.55 7.8 12.15 6.1 12.15C4.4 12.15 3 11.55 3 10.8Z';
  icon({ name: 'drums', src: 'own', keys: 'drums, drum kit, toms, cymbals, percussion, music, rhythm, bass drum', parts: [
    { line: bass + tom + sideTom, body: bass + tom + sideTom, solid: bass + tom + sideTom, tone: 1 },
    { line: 'M5.3 11.2C5.3 12.75 8.3 14 12 14C15.7 14 18.7 12.75 18.7 11.2M8.1 5.2C8.1 6.15 10 6.9 12.35 6.9C14.7 6.9 16.6 6.15 16.6 5.2M3 7C3 7.75 4.4 8.35 6.1 8.35C7.8 8.35 9.2 7.75 9.2 7', solid: 'M5.3 11H18.7V12.3C17.9 13.8 15.1 14.7 12 14.7C8.9 14.7 6.1 13.8 5.3 12.3ZM8.1 5H16.6V6.1C15.8 7 14.2 7.5 12.35 7.5C10.5 7.5 8.9 7 8.1 6.1ZM3 6.8H9.2V7.7C8.6 8.4 7.4 8.8 6.1 8.8C4.8 8.8 3.6 8.4 3 7.7Z', tone: 2 },
    { line: 'M8.1 10.8L6.1 14.8M16.6 9.7L18 14.2M3.6 12L2.2 16.1M6.7 20V22M17.4 19.6V22', solid: 'M7.75 10.5H8.45L6.5 15L5.85 14.7ZM16.25 9.5H16.95L18.35 14.2L17.7 14.4ZM3.25 11.8H3.95L2.55 16.3L1.9 16.1ZM6.3 19.5H7.1V22H6.3ZM17 19.3H17.8V22H17Z', tone: 2 },
    { line: 'M3 5.5L6.4 5L9.8 5.5M15 3.2L18.3 2.8L21.5 3.2', solid: 'M2.8 5.1L6.4 4.55L10 5.1L9.7 5.9L6.4 5.4L3.1 5.9ZM14.8 2.8L18.3 2.25L21.7 2.8L21.4 3.6L18.3 3.05L15.1 3.6Z', tone: 2 }
  ] });
}
