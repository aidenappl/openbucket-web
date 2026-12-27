// Theme constants shared by the server layout and the client ThemeProvider.
// Not a "use client" module: the server component layout.tsx imports values from it.

export const THEME_KEY = "ob-theme";

/** The top bar's colour (`--background`) per theme: the status bar and Safari's chrome follow it. */
export const THEME_COLOR = { light: "#f6f6f6", dark: "#09090b" } as const;

/**
 * Runs before first paint (layout.tsx) so a stored dark preference doesn't flash
 * light. A constant, never request data: the app's one inline script.
 */
export const THEME_SCRIPT = `(function(){try{var m=localStorage.getItem('${THEME_KEY}')||'system';if(m==='dark'||(m!=='light'&&window.matchMedia('(prefers-color-scheme:dark)').matches))document.documentElement.classList.add('dark')}catch(e){}})()`;
