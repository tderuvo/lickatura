'use client';

import { LyricLangSwitch } from '@/components/LyricLangSwitch';
import { LyricSheet, type LyricSheetClasses } from '@/components/LyricSheet';
import { useLyricLang } from '@/hooks/useLyricLang';
import type { LyricSection } from '@/lib/lyrics';

export type SwitchClasses = { className?: string; optionClassName?: string; activeClassName?: string; inactiveClassName?: string };

/** Lyrics with the Español · Both · English switch above them (only when the song has a translation). */
export function TranslatableLyrics({
  sections,
  translated,
  sheet,
  switchStyle,
}: {
  sections: LyricSection[];
  translated: boolean;
  sheet: LyricSheetClasses;
  switchStyle?: SwitchClasses;
}) {
  const [lang, setLang] = useLyricLang();
  return (
    <>
      {translated && <LyricLangSwitch lang={lang} onChange={setLang} {...switchStyle} />}
      <LyricSheet sections={sections} lang={translated ? lang : 'es'} {...sheet} />
    </>
  );
}
