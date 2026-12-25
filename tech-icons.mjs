// The caller supplies the visible technology name. All marks use a 48-unit grid.
const snake = 'M13 11V8C13 3 17 2 24 2S35 3.8 35 9v8c0 3.6-2.8 6.2-6.5 6.2h-9.2c-5.3 0-8.3 3.6-8.3 8.5V35H9c-5 0-7.5-3.5-7.5-11S4 13 9 13h15v-2z'
const marks = {
  javascript: `
    <path fill="#f7df1e" d="M3 3h42v42H3z"/>
    <path fill="#222" d="M20 22h4v13c0 4.4-2.1 6.4-6.2 6.4q-4.1 0-6-3.6l3.2-2q1.2 2 2.7 2 2.3 0 2.3-2.6zm20.8 3.6-3.2 2q-1-2.3-3.1-2.3c-3 0-3.2 3.1.3 4.6 4 1.7 6.4 3.1 6.4 6.1 0 3.8-2.9 5.5-6.8 5.5q-5 0-7.3-4.6l3.2-1.8q1.4 2.9 4.3 2.9c3.1 0 3.8-2.6.8-4l-3.7-1.8c-5.7-2.9-4.2-10.6 2.7-10.6q4.4 0 6.4 4z"/>`,
  django: `
    <path fill="#0c4b33" fill-rule="evenodd" d="M19 3h7v32q-4.9 1.2-9.2 1.2C8.6 36.2 5 31.7 5 24s5.2-12.4 12.2-12.4H19zm0 14.5q-7.2-1.1-7.2 6.6 0 7.5 7.2 6.2zM31 12h7v17c0 9-2 13.2-8.5 17L23 43c6.7-3.8 8-7.3 8-14.4z"/>
    <path fill="#138653" d="M31 3h7v6h-7z"/>`,
  postgres: `
    <g fill="#31658d" stroke="#31658d" stroke-width="2.5" stroke-linejoin="round">
      <path d="M15 5C2 1 1 10 5 24c3 10 6 13 10 7l5-4c.5 4-5.6 4.5-7.9 5.8-3 2.2 5.8 5.1 10.1 1.9.5 7.8 1.3 11.6 7.1 10C34 43.4 33 37 34 32c5 .4 9-1 11-4q-4 .5-7-1C49 7 42 1 32 5 24 1 19 3 15 5Z"/>
    </g>
    <path fill="none" stroke="#fff" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" d="M14 5c-6 7-5 16 1.5 23l-4 5m21-28q6 4 6 9c-10-2-9 10-5 15l4-3m-4 3q3 3 11-1M12 12q9-2 9 5l-1 9q-2-3-5 2m4-2c2 5-2 6-7 7.5m4 2q4 0 6-3 1-3 2-1l.5 9q0 3 3 3m6-14-1.5 9"/>
    <g fill="#fff"><ellipse cx="17" cy="15.7" rx="1.6" ry="1.1"/><ellipse cx="34.5" cy="17" rx="1.6" ry="1.1"/></g>`,
  celery: `
    <path fill="#86bb35" d="M24 2a22 22 0 1 0 22 22h-7a15 15 0 1 1-15-15z"/>
    <path fill="#4a8f31" d="M24 12a12 12 0 1 0 12 12h-7a5 5 0 1 1-5-5Z"/>
    <path fill="#80b929" d="M26 21Q24 6 44 5q0 18-18 16Z"/>
    <path stroke="#fff" stroke-linecap="round" stroke-width="1.8" d="m26 21 11-9"/>`,
  redis: `
    <path fill="#a81f1b" d="m2 29 22-8 22 8v6l-22 10-22-9z"/>
    <path fill="#ed3930" d="m2 29 22-9 22 9-22 10z"/>
    <path fill="#a81f1b" d="m2 21 22-8 22 8v6l-22 10-22-9z"/>
    <path fill="#f04233" d="m2 21 22-9 22 9-22 10z"/>
    <path fill="#b01f1a" d="m2 13 22-8 22 8v6l-22 10-22-9z"/>
    <path fill="#e8332e" d="M2 13 24 3l22 10-22 10z"/>
    <path fill="#fff" d="m17 8 5 .4 1.4-2.2 2.3 2.3 4-.4-2.4 2 1.4 1.7-5-1-4.9 1 1.8-1.9zM18 17l6-3 6 3-6 3z"/>
    <ellipse cx="13.8" cy="13.6" rx="4" ry="1.9" fill="#fff"/>
    <path fill="#811b15" d="m29 13 8-3.4v6.8z"/>`,
  nginx: `
    <path fill="#009639" d="M24 1 44 12.5v23L24 47 4 35.5v-23z"/>
    <path fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round" stroke-width="5" d="M15.5 33V15l17 18V15"/>`,
  aiogram: `
    <path fill="#259ddc" d="M3 20 42 4q4-1.5 3 3l-7 34q-.6 3-4 1L22 33l-7-5L3 24q-4-2 0-4Z"/>
    <path fill="#136bac" d="m15 28 3 11 7-7 10-18z"/>
    <path fill="#fff" d="m13 27 24-16q2-1 1 1L21 29l-2 6-2-7z"/>
    <path fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" d="m27 28 3-3m-3 3 3 3m4-6 3 3-3 3"/>`,
  pyrogram: `
    <path fill="#ed7438" d="M2 17 45 4 35 44 21 32l-7 7-2-15z"/>
    <path fill="#ffac46" d="M2 17 45 4 12 24z"/>
    <path fill="#a64128" d="m14 39 5-11 5 5z"/>
    <path fill="#fff" d="m12 24 27-16-20 20-5 11Z"/>`,
  shadcn: `
    <path fill="none" stroke="#17181a" stroke-linecap="round" stroke-width="4.5" d="M6 42 42 6M24 42l18-18"/>`,
  actions: `
    <g stroke="#2375d6" fill="none" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
      <circle cx="13" cy="13" r="10"/><path d="M13 23v6a9 9 0 0 0 9 9h8M23 13h7"/>
      <circle cx="37" cy="13" r="7.5"/><circle cx="37" cy="38" r="7.5"/>
      <path d="m34 13 2 2 4-4m-6 27 2 2 4-4" stroke-width="2.4"/>
    </g><path fill="#2375d6" d="M10 8v10l8-5z"/>`,
  compose: `
    <path fill="#3ddc84" d="M24 1 44 12.5l-8 5L24 10.6 12 17.5v13L4 35V12.5z"/>
    <path fill="#4285f4" d="M44 12.5v23L24 47 4 35l8-4.5 12 7 12-7v-13z"/>
    <path fill="#183456" d="M24 12.2 34.6 18v12L24 36.2 13.4 30V18z"/>
    <path fill="#d3fff2" d="m13.4 18 10.6-5.8L34.6 18 24 24z"/>
    <path fill="#3576bf" d="M24 24v12.2L34.6 30V18Z"/>`,
  architecture: `
    <path fill="#4e46a4" d="m2 32 22-11 22 11-22 12z"/>
    <path fill="#6682df" stroke="#fff" stroke-width="1.5" stroke-linejoin="round" d="m2 23 22-11 22 11-22 12z"/>
    <path fill="#00a393" stroke="#fff" stroke-width="1.5" stroke-linejoin="round" d="M2 14 24 3l22 11-22 12z"/>
    <path fill="#b6fff1" d="m16 14 8-4 8 4-8 4.5Z"/>`,
  ux: `
    <rect x="3" y="5" width="39" height="33" rx="4" fill="#8655d7"/>
    <rect x="6" y="14" width="33" height="21" rx="1.5" fill="#efe9ff"/>
    <path stroke="#fff" stroke-width="2.5" stroke-linecap="round" d="M8 9.5h.2m4.2 0h.2m4.2 0h.2"/>
    <rect x="9" y="17" width="11" height="15" rx="2" fill="#ad8ef5"/>
    <path stroke="#8655d7" stroke-width="2.6" stroke-linecap="round" d="M24 19h11m-11 5h6"/>
    <path fill="#f06b39" stroke="#fff" stroke-width="1.5" stroke-linejoin="round" d="m25 26 21 8-8 3 5 6-5 4-5-7-5 5z"/>`,
  soup: `
    <path fill="none" stroke-width="3.3" stroke-linecap="round" stroke="#cb7021" d="M14 15c4-5-6-5-1-11m10 11c5-6-5-6 0-12m9 12c4-5-6-5-1-11"/>
    <path fill="#2d6299" d="M3 22h42a21 21 0 0 1-13 18v4H16v-4A21 21 0 0 1 3 22Z"/>
    <ellipse cx="24" cy="22" rx="21" ry="5.6" fill="#4c86b9"/>
    <ellipse cx="24" cy="22.3" rx="17.5" ry="3.4" fill="#ffbf3f"/>
    <path fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.4" d="m18 30-4 3 4 3m12-6 4 3-4 3m-7 1.5 2-8"/>`,
  getx: `
    <path fill="#57068c" d="M3 5h14l28 38H31Z"/>
    <path fill="#9328bc" d="M31 5h14L17 43H3z"/>
    <path fill="#bf3cc7" d="M31 5h14L24 33 17 24Z"/>
    <path fill="#750c99" d="m17 24 7-9.5 7 9.5-7 9.5z"/>`,
  bloc: `
    <path fill="#7dcaff" d="M3 14 23 3l20 11-20 11z"/>
    <path fill="#3589ee" d="M3 14v21l20 11V25z"/>
    <path fill="#124b98" d="M23 25v21l20-11V14z"/>
    <path fill="none" stroke="#fff" stroke-width="2" d="M3 14 23 25l20-11M23 25v21M3 25l20 11 20-11M13 40V19.5l20-11M33 40V19.5L13 8.5"/>
    <path fill="#7dcaff" d="m26 7 10-5 10 5-10 5z"/>
    <path fill="#3589ee" d="M26 7v10l10 5V12z"/>
    <path fill="#124b98" d="M36 12v10l10-5V7z"/>`,
  dio: `
    <path fill="#0b70bc" d="M6 4h16c13 0 22 8 22 20S35 44 22 44H6V29h9v7h7c8 0 13-5 13-12s-5-12-13-12H6z"/>
    <path fill="#29bee8" d="M6 4h16c9 0 17 4 20 11C35 9 25 12 20 17L6 31V20l8-8H6z"/>
    <path fill="#095493" d="M6 36h16q9 0 13-7l-6 14-7 1H6z"/>
    <path fill="#ff9e22" d="m3 22 17-6-4 5h11l-15 12 3-7z"/>`,
  pwa: `
    <path fill="#35333e" fill-rule="evenodd" d="M1 34V14h7q6.3 0 6.3 6.3T8 27H5v7zm4-16v5.3h3q2.4 0 2.4-2.7T8 18zm26 16 7-20h3l6 20h-4.1l-1.2-4.3h-5.2L35 34zm6.6-8h3.1l-1.4-5.5z"/>
    <path fill="#602ec5" d="M14 14h4l1.5 12 4.7-12h3l1.3 12 4.8-12h4L29 34h-3.6L24 22l-4.6 12h-3.3z"/>`,
  docker: `
    <path fill="#147ad6" d="M1 24h30q3.7 0 5.2-1.6-3-3.7-1-8.3 4.5 1.8 5.3 6 3.2-.8 6.5 1-1.6 4.5-8 4.7Q33 41 16.8 41 1.6 41 1 24Z"/>
    <path fill="#179def" d="M3 18h5v5H3zm6 0h5v5H9zm6 0h5v5h-5zm6 0h5v5h-5zm6 0h5v5h-5zM9 12h5v5H9zm6 0h5v5h-5zm6 0h5v5h-5zm0-6h5v5h-5z"/>
    <circle fill="white" cx="9.5" cy="29" r="1.5"/>`,
  typescript: `
    <rect x="3" y="3" width="42" height="42" rx="3.5" fill="#3178c6"/>
    <path fill="#fff" d="M10 22h15v3.6h-5.4V41h-4.2V25.6H10zm30 5c-2.8-2.1-7.9-2.2-7.9.4 0 3 8.8 2.7 8.8 8.5 0 5.5-6.8 6.7-13.2 4.3v-4.5c2.6 2.5 8.9 3.1 8.9.4 0-3.1-8.8-2.8-8.8-8.9 0-5.6 7.3-6.7 12.2-5z"/>`,
  react: `
    <circle fill="#00a0ca" cx="24" cy="24" r="4.3"/>
    <g fill="none" stroke="#06aed6" stroke-width="2.4">
      <ellipse cx="24" cy="24" rx="22" ry="8.4"/>
      <ellipse cx="24" cy="24" rx="22" ry="8.4" transform="rotate(60 24 24)"/>
      <ellipse cx="24" cy="24" rx="22" ry="8.4" transform="rotate(120 24 24)"/>
    </g>`,
  nextjs: `
    <circle cx="24" cy="24" r="22" fill="#101114"/>
    <path fill="#fff" d="M13 34V14h3.4l22.9 25.8-2.9 2.3L16.6 20v14zm17-20h3.5v16L30 26z"/>
    <path fill="#77787b" d="m30 26.1 3.5 3.9v-7H30z"/>`,
  tailwind: `
    <path fill="#08abc9" d="M24 10.8q-8.8 0-11 8.8 3.3-4.4 7.7-3.3C23.2 16.9 25 19 27 21c1.9 1.8 4 3 8 3q8.8 0 11-8.8-3.3 4.4-7.7 3.3C33.8 17.4 32.2 10.8 24 10.8ZM13 24q-8.8 0-11 8.8 3.3-4.4 7.7-3.3c4.5 1.1 6.1 7.7 14.3 7.7q8.8 0 11-8.8-3.3 4.4-7.7 3.3C22.8 30.6 21.2 24 13 24Z"/>`,
  html: `
    <path fill="#e44d26" d="M5 3h38l-3.5 38L24 45.5 8.5 41z"/>
    <path fill="#f66b2b" d="M24 6h15.5l-3 32.5-12.5 3.6Z"/>
    <path fill="#fff" d="M12 11h24l-.4 4.5H17l.5 5h17.6L34 34.8l-10 3-10-3-.6-7.6H18l.3 4.2 5.7 1.7 5.7-1.7.6-6.5H13.2z"/>`,
  css: `
    <path fill="#176bb5" d="M5 3h38l-3.5 38L24 45.5 8.5 41z"/>
    <path fill="#269ae1" d="M24 6h15.5l-3 32.5-12.5 3.6Z"/>
    <path fill="#fff" d="M12 11h24l-2 23.8-10 3-10-3-.6-7.6H18l.3 4.2 5.7 1.7 5.7-1.7.6-6.5H13.2l-.4-4.4h17.9l.4-5H12.4z"/>`,
  php: `
    <ellipse cx="24" cy="24" rx="23" ry="13" fill="#747fb6"/>
    <g fill="#191c31" stroke="#fff" stroke-width=".65" stroke-linejoin="round" fill-rule="evenodd">
      <path d="M8 19h6c7.4 0 5.1 11-1.9 11H9l-.8 4H5zm2.5 3-1 5h2.3c3.4 0 4.4-5 1.5-5z"/>
      <path d="M8 19h6c7.4 0 5.1 11-1.9 11H9l-.8 4H5zm2.5 3-1 5h2.3c3.4 0 4.4-5 1.5-5z" transform="translate(24 0)"/>
      <path d="M20.5 15H24l-.8 4h3q5 0 4 4.4L29 30h-3.4l1.1-6.3q.4-1.7-1.4-1.7h-2.7L21 30h-3.4z"/>
    </g>`,
  wordpress: `
    <circle cx="24" cy="24" r="21.5" fill="none" stroke="#176987" stroke-width="2"/>
    <circle cx="24" cy="24" r="19" fill="#176987"/>
    <path fill="#fff" d="M6 16h10v1.5l-2.5.4 7.2 20.3 4.2-12.5-2.8-7.8-2.5-.4V16H30v1.5l-2.6.4 6.9 19.8 3.2-10.9q1.2-4.4-1.8-9.2c-3.5-5.1.1-8.6 3.6-5.4 3.1 2.9 2.2 8.6.4 13.8l-5.6 15.2h-3.4l-4.6-12-4.5 14.2h-4L8 18l-2-.5z"/>
    <circle cx="24" cy="24" r="19.75" fill="none" stroke="#fff" stroke-width="1.5"/>`,
  bash: `
    <path fill="#26353b" d="m24 1 20 11.5v23L24 47 4 35.5v-23z"/>
    <path fill="#fff" d="m24 4 17.4 10-17.4 10L6.6 14zm0 22.8 17.4-10v17.1L24 44z"/>
    <path stroke="#fff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" fill="none" d="m10.5 22 5 7-5 2"/>
    <path stroke="#46b457" stroke-width="3" stroke-linecap="round" d="m29 35 8-4.6"/>`,
  flutter: `
    <path fill="#42c7f5" d="M27.7 2H41L12.6 30.4 6 23.8zM27.7 22H41L23 40l-6.7-6.7z"/>
    <path fill="#075695" d="m16.3 33.3 6.7-6.7L41 45H27.7z"/>
    <path fill="#1682ba" d="m23 40 6.6-6.7 4.7 4.8z"/>
    <path fill="#13a9e3" d="M16.3 33.3 23 26.6l6.6 6.7L23 40z"/>`,
  dart: `
    <path fill="#00b6d2" d="M2 14 13 3l6-1 7 7h12l8 8v20l-3 6-7 3H17l-8-8V26l-7-7z"/>
    <path fill="#56cbee" d="M2 14 13 3l6-1 7 7H12L9 12v14l-7-7z"/>
    <path fill="#0086ce" d="M9 12v26l8 8h19l7-3L11 10z"/>
    <path fill="#0062a2" d="m9 26 17 17H14l-5-5z"/>
    <path fill="#00a0df" d="m43 43 3-6V17l-8-8H26l17 17z"/>
    <path fill="#63dbf2" d="M12 9h14l17 17v17L10 10z"/>`,
  kotlin: `
    <path fill="#835cf5" d="M3 3h42L24 24l21 21H3z"/>
    <path fill="#c447d2" d="M3 3h42L3 45z"/>
    <path fill="#eb568d" d="M3 3h30L3 33z"/>
    <path fill="#ff8751" d="M3 3h15L3 18z"/>`,
  swift: `
    <path fill="#f35128" d="M28 3c10 6 15.3 15 12.5 25.8C45 34 46 39 45 44c-3.4-5.1-7.5-6.2-12.5-3.8C23 45 10.1 40.2 2 30c6.1 4.5 16.2 6.3 23.1 2.1C17.9 27.1 9.6 18.3 4 9.5c5.8 4.8 12.6 9.5 17.6 12.3C18 18.2 13.9 13.3 10.5 8.3 18.6 15 26.2 20.6 33 24.7 35.1 18 32.8 9.8 28 3Z"/>
    <path fill="#ff862e" d="M28 3c10 6 15.3 15 12.5 25.8L33 24.7C35.1 18 32.8 9.8 28 3Z"/>`,
  python: `
    <path fill="#3976a6" d="${snake}"/>
    <path fill="#ffce3c" transform="rotate(180 24 24)" d="${snake}"/>
    <circle fill="white" cx="18.2" cy="7" r="2"/><circle fill="white" cx="29.8" cy="41" r="2"/>`,
  firebase: `
    <path fill="#ffcb2b" d="M6 36 11 3q.3-2 1.5-.3L29 32z"/>
    <path fill="#ffa000" d="M6 36 22 6q.9-1.6 1.8 0L32 22z"/>
    <path fill="#f47c05" d="m6 36 13.6-25.5 5.3 9.7z"/>
    <path fill="#ffcb2b" d="M6 36 37 7q1.6-1.4 1.8.8L42 36 25 45.4q-1 .6-2 0z"/>`,
  sqlite: `
    <rect x="4" y="6" width="31" height="39" rx="4" fill="#074967"/>
    <rect x="6" y="8" width="27" height="35" rx="2.5" fill="#59b9e8"/>
    <path fill="#91d8f6" d="M6 30V11q0-3 3-3h21q3 0 3 3v6C19 19 13 23 6 30Z"/>
    <path fill="#073b57" d="M16 46C18 26 32-1 44 2c1 4-2 9-7 14l-6 2 4.5-.2-5 5.5-5.5 2 4-.3-5.7 7-3.6 1.7L18 46Z"/>
    <path fill="none" stroke="#fff" stroke-width="1.3" stroke-linecap="round" d="M16 43c1-10 9-28 19-36"/>`,
  api: `
    <g fill="none" stroke="#008983" stroke-width="3.3" stroke-linecap="round" stroke-linejoin="round">
      <path d="M24 13v6m-5 8L12 32m17-5 7 5M8 25Q8 16 15 12m18 0q7 4 7 13M18 39q6 3 12 0"/>
      <circle cx="24" cy="8" r="5"/><circle cx="9" cy="35" r="5"/><circle cx="39" cy="35" r="5"/>
    </g><circle cx="24" cy="24" r="6.8" fill="#0ab4aa"/>`,
  git: `
    <rect fill="#f05033" x="7.4" y="7.4" width="33.2" height="33.2" rx="3" transform="rotate(45 24 24)"/>
    <path d="m16 8 18 18M23 15v20" stroke="#fff" stroke-width="3.4" fill="none"/>
    <g fill="#fff"><circle cx="23" cy="15" r="3.9"/><circle cx="34" cy="26" r="3.9"/><circle cx="23" cy="35" r="3.9"/></g>`,
  github: `
    <path fill="#191c23" d="M24 2a22 22 0 0 0-7 42.8c1.1.2 1.5-.5 1.5-1.1v-4.1c-6.1 1.4-7.4-2.5-7.4-2.5-1-2.6-2.4-3.3-2.4-3.3-2-1.4.2-1.4.2-1.4 2.2.2 3.4 2.3 3.4 2.3 2 3.4 5.1 2.4 6.3 1.8.2-1.4.8-2.4 1.4-2.9-4.8-.5-9.9-2.4-9.9-10.9 0-2.4.8-4.4 2.3-5.9-.3-.6-1-2.8.2-5.9 0 0 1.8-.6 6.1 2.3a21 21 0 0 1 11 0c4.2-2.9 6-2.3 6-2.3 1.2 3.1.5 5.3.2 5.9a8.6 8.6 0 0 1 2.3 5.9c0 8.5-5.1 10.3-10 10.9.9.7 1.5 2 1.5 4v6.1c0 .6.4 1.3 1.5 1.1A22 22 0 0 0 24 2Z"/>`,
  figma: `
    <path fill="#f24e1e" d="M24 1.5h-7.5a7.5 7.5 0 0 0 0 15H24z"/>
    <path fill="#ff7262" d="M24 1.5h7.5a7.5 7.5 0 0 1 0 15H24z"/>
    <path fill="#a259ff" d="M24 16.5h-7.5a7.5 7.5 0 0 0 0 15H24z"/>
    <circle fill="#1abcfe" cx="31.5" cy="24" r="7.5"/>
    <path fill="#0acf83" d="M24 31.5h-7.5A7.5 7.5 0 1 0 24 39Z"/>`,
  vscode: `
    <path fill="#0065a9" d="M34 2 3 30q-1.5 1.4 0 3l4 4q.8.8 2 0L44 11V7z"/>
    <path fill="#007acc" d="M34 46 3 18q-1.5-1.4 0-3l4-4q.8-.8 2 0l35 26v4z"/>
    <path fill="#1f9cf0" d="M33 5q0-4 3-2.7l8 3.8q1 .5 1 2v31.8q0 1.5-1 2l-8 3.8Q33 47 33 43z"/>`,
  linux: `
    <path fill="#202327" d="M24 1C13 1 16 13 12 19 7 26 4 31 8 38q3 6 16 6t16-6c4-7 0-13-4-19C32 13 35 1 24 1Z"/>
    <path fill="#fafafa" d="M23 13c4-2 8-1 9 6s5 9 3 16c-2 8-19 9-22 0-2-7 3-10 4-16q.5-6 6-6"/>
    <g fill="#fff"><ellipse cx="20" cy="12" rx="3" ry="4.6"/><ellipse cx="27" cy="12" rx="3.4" ry="4.8"/></g>
    <g fill="#131619"><ellipse cx="21" cy="13" rx="1.4" ry="2.4"/><ellipse cx="26" cy="13" rx="1.5" ry="2.4"/></g>
    <path fill="#ffbd13" stroke="#da8e0b" stroke-width="1.1" d="M17 17q6-6 13-1c1 1-3 4-6 5q-3 .5-7-4ZM3 41q2-3 1-6l4-2q3-6 7 1l5 8q1 5-6 3Zm42 0q-2-3-1-6l-4-2q-3-6-7 1l-5 8q-1 5 6 3Z"/>`,
  macos: `
    <path fill="#36a6fd" d="M13 3h22Q45 3 45 13v22q0 10-10 10H13Q3 45 3 35V13Q3 3 13 3"/>
    <path fill="#d2edff" d="M27 3h8Q45 3 45 13v22q0 10-10 10h-8c-2-5-2-13-1-19h-7c.8-9 3-17 8-23Z"/>
    <path fill="none" stroke="#132b46" stroke-width="2.6" stroke-linecap="round" d="M13 14v4m21-4v4M10 30q13 10 28 0"/>`
}

export function techIcon(key) {
  if (!Object.hasOwn(marks, key)) throw new Error('Unknown technology ' + key)
  return `<svg class="tech-icon" aria-hidden="true" viewBox="0 0 48 48" focusable="false">${marks[key].trim()}</svg>`
}
