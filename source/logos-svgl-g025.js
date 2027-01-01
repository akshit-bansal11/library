/* Six measured marks from review/ref/geometry and originals-09.png. */
{
  const cup = 'M9.2 12.8C9.8 11.6 10.7 10.5 12.4 9.4C14.1 8.3 15.5 7.4 15.4 5.9C15.3 4.5 14.2 3.2 13.6 2.5C13.8 4.5 12.3 5.4 10.8 6.8C9.3 8.1 9.4 9.4 10.1 10.7C10.5 11.5 10.4 12.2 9.2 12.8Z';
  const saucer = 'M7.3 20.5C7.6 21.5 10 22 13.1 21.9C16.4 21.8 19.1 21.3 19.3 20.2C19.4 20 19.3 20 19.2 20.2C18.7 21.1 10.2 21.5 7.3 20.5Z';
  const rings = 'M5 13.5C7 12.6 12.4 12.6 15.3 13.3C12 14 7.1 14.1 5 13.5ZM7.7 15.5C9.8 14.9 13.3 15 15.4 15.6C13.1 16.3 9.4 16.3 7.7 15.5ZM8 17.5C10.3 16.9 13 17 15.1 17.5C13.1 18.2 9.5 18.2 8 17.5Z';
  icon({ name: 'java', src: 'own', keys: 'java, coffee, steam, cup, saucer, programming, code, language', parts: [
    { line: cup, body: cup, solid: cup, tone: 2 },
    { line: rings + saucer, body: rings + saucer, solid: rings + saucer, tone: 1 }
  ] });
}
{
  const left = 'M7.48 3.44V4.75C6.1 4.75 5.45 5.3 5.45 7.02V9.7C5.45 11.1 4.8 11.65 3.58 12V12.1C4.8 12.4 5.45 13 5.45 14.3V16.97C5.45 18.7 6.1 19.25 7.48 19.25V20.56C4.8 20.56 4.01 19.4 4.01 16.98V14.84C4.01 13.4 3.5 12.8 2 12.8V11.2C3.5 11.2 4.01 10.6 4.01 9.16V7.02C4.01 4.6 4.8 3.44 7.48 3.44Z';
  const right = 'M16.52 3.44V4.75C17.9 4.75 18.55 5.3 18.55 7.02V9.7C18.55 11.1 19.2 11.65 20.42 12V12.1C19.2 12.4 18.55 13 18.55 14.3V16.97C18.55 18.7 17.9 19.25 16.52 19.25V20.56C19.2 20.56 19.99 19.4 19.99 16.98V14.84C19.99 13.4 20.5 12.8 22 12.8V11.2C20.5 11.2 19.99 10.6 19.99 9.16V7.02C19.99 4.6 19.2 3.44 16.52 3.44Z';
  const check = 'M6.4 9.6L8.1 8.4L10.1 11L14.5 6.6L15.8 8L10 14L6.4 9.6Z';
  const x = 'M12.6 12L16.8 8.2L17.8 9.3L14 12.8L16.8 15.8L15.5 16.9L12 13.3L8.4 16.8L7.2 15.6L10.5 12.4L8.2 9.3L9.5 8.3Z';
  const mark = check + x;
  icon({ name: 'json-schema', src: 'own', keys: 'json, schema, validation, brackets, check, x, data, code', parts: [
    { line: left + right, body: left + right, solid: left + right },
    { line: mark, body: mark, solid: mark, tone: 2 }
  ] });
}
{
  const word = 'M2.1 17.8C2.1 17.4 2.4 17.2 2.9 17.2C3.4 17.2 3.6 17.5 3.8 17.8C4 18 4.2 17.9 4.2 17.1V10.9L5.9 10.4V16.2C5.9 18 5.2 18.6 3.6 18.6C2.7 18.6 2.1 18.3 2.1 17.8ZM6.7 10.6H8.4V14.6C8.4 15.1 8.7 15.4 9.2 15.4C9.5 15.4 9.8 15.2 10.1 14.7V10.6H11.8V16.2H10.1V15.7C9.6 16.1 9.1 16.3 8.6 16.3C7.5 16.3 6.7 15.6 6.7 14.6ZM12.5 8.3L14.2 7.9V16.2H12.5ZM14.9 10.9L16.6 10.4V16.2H14.9ZM17.1 14.9C17.1 13.8 18.4 13.3 20.2 12.6V12.1C20.2 11.4 19.9 11.1 19.5 11.1C19 11.1 18.7 11.4 18.7 11.9C18.7 12.3 18.5 12.6 18 12.6C17.5 12.6 17.2 12.3 17.2 11.8C17.2 10.9 18.2 10.5 19.6 10.5C21.1 10.5 21.9 11 21.9 12V16.2H20.2V15.8C19.7 16.2 19.2 16.3 18.8 16.3C17.8 16.3 17.1 15.8 17.1 14.9Z';
  const dots = [C(5.1, 9, 1.22), C(15.87, 8.99, 1.16), C(18.66, 8.99, 1.16), C(17.27, 6.57, 1.16)];
  icon({ name: 'julia', src: 'own', keys: 'julia, programming, language, letters, dots, code, science, computing', parts: [
    { line: word, body: word, solid: word, tone: 1 },
    { line: dots.join(''), body: dots.join(''), solid: dots.join(''), tone: 2 }
  ] });
}
{
  const shell = 'M4.6 7.45L7.2 3L17.6 3L20.2 7.5V16.5L17.6 21L7.2 21L4.6 16.5Z';
  const left = 'M4.6 7.5H8.8L6.7 12L9.3 16.5H4.6L2 12Z M2 12L4.6 16.5H9.3L6.7 12Z';
  const mid = 'M10.2 7.5H14.2L17.2 12L14.1 16.5H10.7L7.7 12Z M7.8 12L10.7 16.5H14.1L17.1 12Z';
  const bars = 'M16.75 7.5H22V16.5H16.75Z M16.75 12H22V16.5H16.75Z';
  const cyan = 'M10.7 6L11.5 7.5L8.9 12L11.5 16.5L10.7 18L7.2 12Z M14.1 6L15.9 6L19.35 12L15.9 18L14.1 18L17.6 12Z';
  icon({ name: 'keycloak', src: 'own', keys: 'keycloak, identity, access, security, hexagon, key, auth, code', parts: [
    { line: shell, body: shell, solid: shell, tone: 1 },
    { line: left + mid + bars, body: left + mid + bars, solid: left + mid + bars, tone: 1 },
    { line: cyan, body: cyan, solid: cyan, tone: 2 }
  ] });
}
{
  const leaf = 'M9.3 14.3C8.8 11.9 6 7 9.3 5.7C12.7 4.3 14.7 4 14.7 4C16.5 3.7 17.6 3.2 18.3 2.3C18.8 3.7 17.6 8.3 16.7 9.3C15.8 10.4 14.2 10.5 13.2 11.5C12.2 12.5 11.3 14.3 11.3 14.3C10.7 12.2 11.5 9.4 14.1 6.4C11.2 7.5 9.4 10.2 9.3 14.3Z';
  const small = 'M9.7 16.2C8.1 16.8 5.2 18.4 4.3 16.2C3.4 14.1 3.2 12.8 2.1 10.5C3.8 10.7 5.8 11.1 6.5 11.5C7.4 12 7.3 13.1 7.9 13.8C8.5 14.4 9.7 15 9.7 15C8.4 15.4 6.2 14.4 4.7 13.1C5.4 14.4 7 15.4 9.7 16.2Z';
  const loop = 'M10.6 18.9C12.2 21.6 16.5 22.8 19.2 21.2C21.4 19.9 22.4 16.9 21.8 14.3C21.6 13.2 20.9 12.3 19.6 11.2C21.9 13.1 22 16.8 19.2 19.5C16.4 22.2 12.3 21.1 10.6 18.9Z';
  const disc = 'M15.9 11.3A4.2 4.2 0 1 1 15.9 19.7A4.2 4.2 0 1 1 15.9 11.3Z';
  icon({ name: 'kokonut-ui', src: 'own', keys: 'kokonut, ui, leaf, design, interface, circle, component, logo', parts: [
    { line: leaf + small, body: leaf + small, solid: leaf + small, tone: 2 },
    { line: loop, body: loop, solid: loop, tone: 1 },
    { line: disc, body: disc, solid: disc, tone: 2 }
  ] });
}
{
  const k = 'M22 22L2 22L2 2L22 2L12 12Z';
  const low = 'M2 12L2 22H12L12 12Z';
  const high = 'M2 2H22L12 12H2Z';
  icon({ name: 'kotlin', src: 'own', keys: 'kotlin, programming, language, code, letter k, compiler, android, logo', parts: [
    { line: k, body: k, solid: k, tones: ['normal'] },
    { line: k, body: k, solid: k, tones: ['duotone'], style: 'line' },
    { solid: 'M2 12H12L22 22H2Z', tone: 1, style: 'solid', tones: ['duotone'] },
    { solid: 'M2 2H22L12 12H2Z', tone: 2, style: 'solid', tones: ['duotone'] }
  ] });
}
