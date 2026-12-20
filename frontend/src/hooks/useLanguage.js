import { useState, useCallback } from 'react';

const LANG_KEY = 'paalaPehraLang';

export function useLanguage(defaultLang = 'hi') {
  const [language, setLanguageState] = useState(() => {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      return saved === 'en' || saved === 'hi' ? saved : defaultLang;
    } catch {
      return defaultLang;
    }
  });

  const setLanguage = useCallback((next) => {
    setLanguageState((prev) => {
      const resolved = typeof next === 'function' ? next(prev) : next;
      try {
        localStorage.setItem(LANG_KEY, resolved);
      } catch {
        // ignore storage errors
      }
      return resolved;
    });
  }, []);

  return [language, setLanguage];
}
