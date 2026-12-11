'use client';

import { useCallback, useSyncExternalStore } from 'react';

/*
  Which language the lyrics show in: the original, the original with its English
  meaning under each line ("both", the default), or English only.
  Remembered across songs and visits (localStorage), shared by every lyrics view.
*/

export type LyricLang = 'es' | 'both' | 'en';

const KEY = 'lickatura-lyric-lang';
const EVENT = 'lickatura-lyric-lang';
const DEFAULT: LyricLang = 'both';

function read(): LyricLang {
  try {
    const v = localStorage.getItem(KEY);
    return v === 'es' || v === 'en' || v === 'both' ? v : DEFAULT;
  } catch {
    return DEFAULT;
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener('storage', onChange);
  window.addEventListener(EVENT, onChange);
  return () => {
    window.removeEventListener('storage', onChange);
    window.removeEventListener(EVENT, onChange);
  };
}

export function useLyricLang() {
  const lang = useSyncExternalStore(subscribe, read, () => DEFAULT);
  const setLang = useCallback((v: LyricLang) => {
    try {
      localStorage.setItem(KEY, v);
    } catch {}
    window.dispatchEvent(new Event(EVENT));
  }, []);
  return [lang, setLang] as const;
}
