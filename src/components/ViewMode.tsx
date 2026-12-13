'use client';

import { createContext, useCallback, useContext, useEffect, useState } from 'react';

export type ViewMode = 'human' | 'agent';

const ViewModeContext = createContext<{ mode: ViewMode; setMode: (m: ViewMode) => void }>({
  mode: 'human',
  setMode: () => {},
});

const KEY = 'ssh-view-mode';

export function ViewModeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setModeState] = useState<ViewMode>('human');

  useEffect(() => {
    // ?view=agent deep-links straight into the Agent view
    const param = new URLSearchParams(window.location.search).get('view');
    if (param === 'agent' || param === 'human') {
      setModeState(param);
      return;
    }
    try {
      const saved = localStorage.getItem(KEY);
      if (saved === 'agent' || saved === 'human') setModeState(saved);
    } catch {}
  }, []);

  const setMode = useCallback((m: ViewMode) => {
    setModeState(m);
    try {
      localStorage.setItem(KEY, m);
    } catch {}
    window.scrollTo({ top: 0 });
  }, []);

  return <ViewModeContext.Provider value={{ mode, setMode }}>{children}</ViewModeContext.Provider>;
}

export const useViewMode = () => useContext(ViewModeContext);

export function ViewToggle({ className = '' }: { className?: string }) {
  const { mode, setMode } = useViewMode();
  const opt = (m: ViewMode, label: string, icon: React.ReactNode) => (
    <button
      type="button"
      role="radio"
      aria-checked={mode === m}
      onClick={() => setMode(m)}
      className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition-all ${
        mode === m ? 'bg-white text-[#3F4925] shadow-sm' : 'text-gray-500 hover:text-gray-900'
      }`}
    >
      {icon}
      {label}
    </button>
  );

  return (
    <div role="radiogroup" aria-label="Choose view" className={`inline-flex items-center rounded-full bg-gray-100 p-1 ${className}`}>
      {opt(
        'human',
        'Human',
        <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.5 20.1a7.5 7.5 0 0115 0A17.9 17.9 0 0112 21.75c-2.68 0-5.22-.58-7.5-1.65z" />
        </svg>,
      )}
      {opt(
        'agent',
        'Agent',
        <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 3v1.5M4.5 8.25H3m18 0h-1.5M4.5 12H3m18 0h-1.5m-15 3.75H3m18 0h-1.5M8.25 19.5V21M12 3v1.5m0 15V21m3.75-18v1.5m0 15V21m-9-1.5h10.5a2.25 2.25 0 002.25-2.25V6.75a2.25 2.25 0 00-2.25-2.25H6.75A2.25 2.25 0 004.5 6.75v10.5a2.25 2.25 0 002.25 2.25zm.75-12h9v9h-9v-9z" />
        </svg>,
      )}
    </div>
  );
}
