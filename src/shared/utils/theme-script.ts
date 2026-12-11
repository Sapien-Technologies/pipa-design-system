export interface ThemeStorageKeys {
  readonly theme: string
  readonly rail: string
}

export const THEME_STORAGE_KEY = 'pipa-theme'
export const RAIL_STORAGE_KEY = 'pipa-rail'

/** Safe inside an HTML script element as well as a JavaScript string. */
const literal = (value: string): string => JSON.stringify(value)
  .replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026')
  .replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029')

/** Inline before first paint. Use the same theme key on ThemeProvider. */
export const createThemeInitScript = (keys: ThemeStorageKeys = { theme: THEME_STORAGE_KEY, rail: RAIL_STORAGE_KEY }): string => {
  if (!keys || typeof keys.theme !== 'string' || !keys.theme || typeof keys.rail !== 'string' || !keys.rail) {
    throw new TypeError('Theme storage keys must be nonempty strings')
  }
  return `(function(){try{var p=localStorage.getItem(${literal(keys.theme)});` +
    `var d=p==='dark'||(p!=='light'&&window.matchMedia('(prefers-color-scheme: dark)').matches);` +
    `document.documentElement.dataset.theme=d?'dark':'light';` +
    `if(localStorage.getItem(${literal(keys.rail)})==='collapsed')document.documentElement.dataset.rail='collapsed'}catch(e){` +
    `document.documentElement.dataset.theme=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}})()`
}

export const themeInitScript = createThemeInitScript()
