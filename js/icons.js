/**
 * єРух — Векторні іконки у стилі Lucide + фірмові знаки бренду (Apple+Check, Navy «e», Дія, Google).
 */
window.ERUH_ICONS = (() => {
  const base = (path, size = 22, strokeWidth = 1.9, extraClass = "") =>
    `<svg class="icon ${extraClass}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;

  return {
    // Навігація
    athletes: (size = 22) =>
      base(
        `<circle cx="15" cy="4.5" r="1.8"/><path d="M9.2 19.5l2.5-5 2.8 1.8.8 3.2"/><path d="M6.5 11.2l3.8-2.4 3.5 1.8 2.4 2.4 2.8-.6"/><path d="M12.2 10.6l-1.9 3.6-4.2 1.2"/>`,
        size
      ),
    tournaments: (size = 22) =>
      base(
        `<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>`,
        size
      ),
    home: (size = 22) =>
      base(
        `<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4.5v-6h3v6H18a1 1 0 0 0 1-1V9.5"/>`,
        size
      ),
    communities: (size = 22) =>
      base(
        `<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>`,
        size
      ),
    profile: (size = 22) =>
      base(
        `<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>`,
        size
      ),

    // Утиліти
    search: (size = 20) =>
      base(`<circle cx="11" cy="11" r="7.5"/><path d="m20 20-3.5-3.5"/>`, size),
    bell: (size = 20) =>
      base(
        `<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>`,
        size
      ),
    mail: (size = 20) =>
      base(
        `<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>`,
        size
      ),
    idCard: (size = 20) =>
      base(
        `<rect x="2" y="5" width="20" height="14" rx="2.5"/><circle cx="8" cy="12" r="2"/><path d="M13 10h5"/><path d="M13 14h3.5"/>`,
        size
      ),
    lock: (size = 18) =>
      base(
        `<rect x="3" y="11" width="18" height="11" rx="2.5"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>`,
        size
      ),
    eye: (size = 18) =>
      base(
        `<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>`,
        size
      ),
    eyeOff: (size = 18) =>
      base(
        `<path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c6.5 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3.5 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" x2="22" y1="2" y2="22"/>`,
        size
      ),
    activity: (size = 16) =>
      base(`<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>`, size, 2.2),
    steps: (size = 18) =>
      base(
        `<path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"/><path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"/>`,
        size
      ),
    flame: (size = 18) =>
      base(
        `<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>`,
        size
      ),
    clock: (size = 16) =>
      base(`<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>`, size),
    calendar: (size = 16) =>
      base(
        `<rect x="3" y="4" width="18" height="18" rx="2.5"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/>`,
        size
      ),
    mapPin: (size = 16) =>
      base(
        `<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>`,
        size
      ),
    bookmark: (size = 18, filled = false) =>
      `<svg class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${
        filled ? "currentColor" : "none"
      }" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16Z"/></svg>`,
    heart: (size = 16, filled = false) =>
      `<svg class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${
        filled ? "currentColor" : "none"
      }" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`,
    star: (size = 15, filled = true) =>
      `<svg class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${
        filled ? "currentColor" : "none"
      }" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
    check: (size = 16) =>
      base(`<path d="M20 6 9 17l-5-5"/>`, size, 2.4),
    checkCircle: (size = 18) =>
      base(`<circle cx="12" cy="12" r="9"/><path d="m9 12 2 2 4-4"/>`, size),
    x: (size = 20) => base(`<path d="M18 6 6 18"/><path d="m6 6 12 12"/>`, size, 2.1),
    arrowLeft: (size = 18) => base(`<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>`, size),
    chevronRight: (size = 18) => base(`<path d="m9 18 6-6-6-6"/>`, size),
    plus: (size = 18) => base(`<path d="M5 12h14"/><path d="M12 5v14"/>`, size, 2.2),
    logout: (size = 18) =>
      base(
        `<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>`,
        size
      ),
    share: (size = 17) =>
      base(
        `<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/>`,
        size
      ),
    send: (size = 17) =>
      base(
        `<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>`,
        size
      ),
    users: (size = 15) =>
      base(
        `<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>`,
        size
      ),
    zap: (size = 16) =>
      base(`<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>`, size),
    settings: (size = 18) =>
      base(
        `<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>`,
        size
      ),

    // Фірмові логотипи
    appleHealthLogo: (size = 86) => `
      <svg width="${size}" height="${size}" viewBox="0 0 96 96" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="appleGreenGrad" x1="20" y1="16" x2="78" y2="86" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#34D95B"/>
            <stop offset="100%" stop-color="#1EB341"/>
          </linearGradient>
        </defs>
        <!-- Хвостик -->
        <path d="M47 22C47 15 44 10 40 7" stroke="#1EA83D" stroke-width="4.5" stroke-linecap="round"/>
        <!-- Листочок -->
        <path d="M49 19C54 11 63 8 71 10C69 18 62 23 51 22" fill="#27C24C"/>
        <!-- Тіло яблука -->
        <path d="M48 26.5C42 21.5 29 22.5 21.5 31C13 40.5 14 57 21.5 70C26.5 78.6 33.5 86 41.2 85.2C44.4 84.8 46.2 83 48 83C49.8 83 51.6 84.8 54.8 85.2C62.5 86 69.5 78.6 74.5 70C82 57 83 40.5 74.5 31C67 22.5 54 21.5 48 26.5Z" fill="url(#appleGreenGrad)"/>
        <!-- М'який відблиск -->
        <ellipse cx="32" cy="40" rx="5.5" ry="9" transform="rotate(24 32 40)" fill="rgba(255,255,255,0.22)"/>
        <!-- Біла галочка -->
        <path d="M35.5 54.5L44.2 63L61.5 44.5" stroke="#FFFFFF" stroke-width="7.2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `,

    navyBrandMark: (size = 34) => `
      <span class="brand-circle" style="width:${size}px;height:${size}px;" aria-hidden="true">
        <svg width="${Math.round(size * 0.56)}" height="${Math.round(size * 0.56)}" viewBox="0 0 24 24" fill="none">
          <path d="M18.2 14.8C17.1 17.5 14.8 19 11.9 19C7.8 19 5 16.2 5 12C5 7.9 7.8 5 11.8 5C15.7 5 18.4 7.7 18.4 11.6V12.7H8.1C8.3 14.9 9.8 16.3 12 16.3C13.7 16.3 14.9 15.6 15.6 14.2L18.2 14.8ZM8.2 10.4H15.3C15.1 8.6 13.7 7.5 11.8 7.5C9.8 7.5 8.5 8.7 8.2 10.4Z" fill="#FFFFFF"/>
        </svg>
      </span>
    `,

    diiaIcon: () => `
      <span class="auth-provider-diia" aria-hidden="true">Дія</span>
    `,

    googleIcon: () => `
      <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
        <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/>
        <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/>
        <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/>
        <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/>
      </svg>
    `,
  };
})();
