const shapes = {
 message:'<path d="M7.5 18.5 3 21l.9-4.9A8 8 0 0 1 3 12V9.5A6.5 6.5 0 0 1 9.5 3h5A6.5 6.5 0 0 1 21 9.5V12a6.5 6.5 0 0 1-6.5 6.5z"/><path d="M8 9h8m-8 4h5"/>',
 mail:'<rect x="2" y="4.5" width="20" height="15" rx="3"/><path d="m3 6 8 6q1 .7 2 0l8-6"/>',
 moon:'<path d="M20.9 13A9 9 0 0 1 11 3.1a9 9 0 1 0 9.9 9.9Z"/>',
 sun:'<circle cx="12" cy="12" r="4.5"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4.2 4.2l1.5 1.5m12.6 12.6 1.5 1.5m0-15.6-1.5 1.5M5.7 18.3l-1.5 1.5"/>',
 globe:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4" ry="9.5"/><path d="M2.5 12h19"/>',
 menu:'<path d="M3 5.5h18M3 12h18m-12 6.5h12"/>',
 close:'<path d="m5 5 14 14m0-14L5 19"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/>',
 download:'<path d="M12 3v12m-5-5 5 5 5-5M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>',
 file:'<path d="M13.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8.5z"/><path d="M13.5 2v6.5H20M8 13h8m-8 4h5"/>',
 pin:'<path d="M19.5 10c0 5-7.5 12-7.5 12S4.5 15 4.5 10a7.5 7.5 0 1 1 15 0Z"/><circle cx="12" cy="10" r="2.75"/>',
 copy:'<rect x="8" y="8" width="13" height="13" rx="3"/><path d="M16 5.5A2.5 2.5 0 0 0 13.5 3h-8A2.5 2.5 0 0 0 3 5.5v8A2.5 2.5 0 0 0 5.5 16"/>',
 check:'<path d="m4 12 5 5L20 6"/>',
 code:'<path d="m6 7-5 5 5 5M18 7l5 5-5 5M14 4l-4 16"/>',
 linkedin:'<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M4 2h16a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm3.1 3.1a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4ZM5.6 10v9h3V10zm4.8 0v9h3v-4.65c0-1.41.55-2.03 1.61-2.03 1.15 0 1.52.75 1.52 2.07V19h3v-5.24c0-2.68-1.12-4-3.36-4-1.36 0-2.32.74-2.81 1.52V10Z"/>',
 github:'<path fill="currentColor" stroke="none" d="M12 1.4A10.8 10.8 0 0 0 8.6 22.45c.54.1.74-.23.74-.52v-2c-3.01.65-3.65-1.28-3.65-1.28-.49-1.24-1.2-1.58-1.2-1.58-.98-.67.08-.66.08-.66 1.09.08 1.66 1.12 1.66 1.12.96 1.65 2.53 1.17 3.15.89.09-.7.37-1.18.69-1.45-2.4-.27-4.92-1.2-4.92-5.34 0-1.18.42-2.15 1.11-2.9-.11-.27-.48-1.37.11-2.86 0 0 .91-.29 2.97 1.1a10.27 10.27 0 0 1 5.41 0c2.06-1.39 2.97-1.1 2.97-1.1.59 1.49.22 2.59.11 2.86.69.75 1.11 1.72 1.11 2.9 0 4.15-2.53 5.06-4.94 5.33.39.34.73 1 .73 2.01v2.96c0 .29.2.63.75.52A10.8 10.8 0 0 0 12 1.4Z"/>',
 telegram:'<path fill="currentColor" stroke="none" d="M21.9 4.5 18.8 20c-.22 1.09-.86 1.34-1.74.84l-4.75-3.51L10 19.54c-.25.26-.47.48-.97.48l.35-4.83 8.82-7.97c.38-.34-.09-.54-.58-.22L6.71 13.88l-4.7-1.47c-1.02-.32-1.04-1.03.21-1.52L20.45 3.9c.85-.31 1.68-.45 1.45.6Z"/>',
 x:'<path d="M3 3h5.3L21 21h-5.3zM20 3l-6.78 7.9M10.8 13.26 4 21"/>',
 youtube:'<rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3Z" fill="currentColor" stroke="none"/>',
 briefcase:'<rect x="2" y="7" width="20" height="14" rx="3"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M2 12q10 4 20 0M12 13v3"/>',
 gamepad:'<path d="M8 5h8q4 0 5 5l1 6c.6 3.8-3.1 5-5 2l-1.6-2H8.6L7 18c-1.9 3-5.6 1.8-5-2l1-6q1-5 5-5Z"/><path d="M6 10.5h4M8 8.5v4M15 11.4h.1M17.5 9.5h.1"/>',
 search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
 rss:'<path d="M4 4c9 0 16 7 16 16M4 11a9 9 0 0 1 9 9"/><circle cx="5" cy="19" r="1.5" fill="currentColor"/>'
}
export const icon = i => '<svg class="icon '+i+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+shapes[i]+'</svg>'
export const monogram = '<svg aria-hidden="true" class="monogram" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 36"><path fill="currentColor" fill-rule="evenodd" d="M0 1h24v7H8v6h14v7H8v7h16v7H0V14h5L0 8zM27 1h14c8 0 11.5 3.7 11.5 9.1a8 8 0 0 1-4.4 7.1 8.6 8.6 0 0 1 5.5 8.1c0 6.2-4.1 9.7-12.1 9.7H27Zm8 7v6h6c4.6 0 4.6-6 0-6Zm0 13v7h6.3c5.4 0 5.4-7 0-7Z"/><path fill="var(--brand,#007c76)" d="M0 14V8h8v6z"/></svg>'
export const burst = '<svg class="burst" aria-hidden="true" viewBox="0 0 40 40"><path fill="currentColor" d="M17 0h6l-.6 13.7 9.2-10.2 4.9 4.9-10.2 9.2L40 17v6l-13.7-.6 10.2 9.2-4.9 4.9-9.2-10.2L23 40h-6l.6-13.7-9.2 10.2-4.9-4.9 10.2-9.2L0 23v-6l13.7.6L3.5 8.4l4.9-4.9 9.2 10.2Z"/></svg>'
export const mark = '<svg class="mark" aria-hidden="true" viewBox="0 0 210 16" preserveAspectRatio="none"><path fill="currentColor" d="M2 9C54 1 134-4 202 7c9 2 10 5 1 4C143 6 74 9 10 15 3 16-2 12 2 9Z"/></svg>'
export const portrait = (lang) => `<div class="art"><div class="mesh"></div><svg aria-hidden="true" focusable="false" width="0" height="0" style="position:absolute" xmlns="http://www.w3.org/2000/svg"><defs>
 <filter id="turquoise" color-interpolation-filters="sRGB" x="0%" y="0%" width="100%" height="100%">
  <!-- Neutral pixels and opacity stay identical. Only the coloured print changes. -->
  <feColorMatrix type="matrix" values="-.03 0 1.03 0 0
    .33 .67 0 0 0
    .31 .64 .05 0 0
    0 0 0 1 0"/>
 </filter></defs></svg><img style="filter:url(#turquoise)" src="/assets/portrait.webp" alt="${lang==='fa'?'پرتره عرفان بنائی':'Portrait of Erfan Banaei'}" width="1280" height="1280" fetchpriority="high">
<svg class="scribble rays" viewBox="0 0 70 65" aria-hidden="true"><path d="M49 33 Q44 18 42 5M33 42Q22 31 9 25M27 55 6 53" fill="none" stroke="currentColor" stroke-width="5.6" stroke-linecap="round"/></svg>
<svg class="scribble brackets" viewBox="0 0 112 74" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round"><path d="M32 17Q16 28 5 41q9 7 27 14M64 6Q54 30 45 68M79 19q13 6 26 18Q94 47 79 55"/></g></svg>
<svg class="scribble spark" viewBox="0 0 44 51" aria-hidden="true"><path d="M22 2c1 16 5 20 20 23-15 2-18 7-20 24-2-16-5-21-20-24C17 22 20 18 22 2Z" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="3.3"/></svg></div>`
