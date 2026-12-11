export const THEME_KEY = 'datalens-theme';
export const themeModes = ['light', 'dark', 'system'];
export function resolveTheme(mode, prefersDark) {
  return mode === 'light' || mode === 'dark' ? mode : prefersDark ? 'dark' : 'light';
}
export function readTheme() {
  try { const v = localStorage.getItem(THEME_KEY); return v === 'light' ? v : 'system'; } catch { return 'system'; }
}
export function applyTheme(mode) {
  const dark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const resolved = resolveTheme(mode, dark);
  document.documentElement.classList.toggle('light', resolved === 'light');
  document.documentElement.classList.toggle('dark', resolved === 'dark');
  document.documentElement.style.colorScheme = resolved;
}
export const themeBootScript = `(function(){try{var m=localStorage.getItem('${THEME_KEY}');if(m!=='light')m='system';var r=m==='system'?(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'):m;var e=document.documentElement;e.classList.add(r);e.style.colorScheme=r;}catch(_){}})();`;
