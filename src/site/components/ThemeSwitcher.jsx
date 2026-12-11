import { useEffect, useState } from 'react';
import { Monitor, Sun } from 'lucide-react';
import { THEME_KEY, applyTheme, readTheme } from '../lib/theme.js';
const options = [['light', 'Light', Sun], ['system', 'System', Monitor]];
export default function ThemeSwitcher({ className = '' }) {
  const [mode, setMode] = useState('system');
  useEffect(() => { setMode(readTheme()); }, []);
  useEffect(() => {
    applyTheme(mode);
    if (mode !== 'system') return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const on = () => applyTheme('system');
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, [mode]);
  const choose = m => { setMode(m); try { localStorage.setItem(THEME_KEY, m); } catch {} };
  return <div role="group" aria-label="Color theme" className={`inline-flex items-center gap-0.5 rounded-lg border border-line p-0.5 ${className}`}>
    {options.map(([m, label, Icon]) => <button key={m} type="button" aria-pressed={mode === m} aria-label={`${label} theme`} title={`${label} theme`} onClick={() => choose(m)}
      className={`inline-flex h-8 w-8 items-center justify-center rounded-md transition-colors focus-visible:outline-2 focus-visible:outline-cyan ${mode === m ? 'bg-panel text-cyan' : 'text-slate hover:text-cloud'}`}><Icon size={15} aria-hidden="true" /></button>)}
  </div>;
}
