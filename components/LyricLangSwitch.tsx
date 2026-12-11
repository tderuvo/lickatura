'use client';

import type { LyricLang } from '@/hooks/useLyricLang';

const OPTIONS: { value: LyricLang; label: string }[] = [
  { value: 'es', label: 'Español' },
  { value: 'both', label: 'Both' },
  { value: 'en', label: 'English' },
];

/** Español · Both · English. Unstyled apart from layout: each album passes its classes. */
export function LyricLangSwitch({
  lang,
  onChange,
  className,
  optionClassName,
  activeClassName,
  inactiveClassName,
}: {
  lang: LyricLang;
  onChange: (v: LyricLang) => void;
  className?: string;
  optionClassName?: string;
  activeClassName?: string;
  inactiveClassName?: string;
}) {
  return (
    <div role="group" aria-label="Lyrics language" className={`flex items-center justify-center ${className ?? ''}`}>
      {OPTIONS.map((o, i) => (
        <span key={o.value} className="flex items-center">
          {i > 0 && (
            <span aria-hidden className="px-1 opacity-40">
              ·
            </span>
          )}
          <button
            type="button"
            aria-pressed={lang === o.value}
            onClick={() => onChange(o.value)}
            className={`min-h-11 px-1.5 ${optionClassName ?? ''} ${lang === o.value ? (activeClassName ?? '') : (inactiveClassName ?? '')}`}
          >
            {o.label}
          </button>
        </span>
      ))}
    </div>
  );
}
