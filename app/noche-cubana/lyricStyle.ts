import type { LyricSheetClasses } from '@/components/LyricSheet';
import type { SwitchClasses } from '@/components/TranslatableLyrics';

/** How this album sets lyrics: shared by the song pages and the read-along on the album page. */
export const lyricStyle: LyricSheetClasses = {
  className: "mt-12 space-y-8 text-base leading-relaxed sm:text-lg",
  sectionClassName: "space-y-5",
  chorusClassName: "italic opacity-85",
  titleClassName: "pt-2 text-xs not-italic tracking-[0.4em] uppercase opacity-50",
  spokenClassName: "mx-auto max-w-md text-[0.95em] leading-loose tracking-wide opacity-70",
  responseClassName: "italic opacity-70",
  spokenLineClassName: "text-[0.95em] tracking-wide opacity-70",
  instrumentalClassName: "text-xs tracking-[0.4em] uppercase opacity-40",
  instrumentalTitleClassName: "mt-2 italic opacity-75",
  instrumentalText: "· instrumental ·",
  // English meaning under each Spanish line: smaller, upright, quieter.
  translationClassName: "mt-0.5 mb-2.5 text-[0.8em] leading-snug not-italic tracking-normal opacity-60",
};

/** Español · Both · English, in the programme's spaced caps. */
export const langSwitchStyle: SwitchClasses = {
  className: "text-[0.65rem] tracking-[0.3em] uppercase",
  optionClassName: "uppercase underline-offset-[6px] transition-opacity",
  activeClassName: "opacity-100 underline decoration-1",
  inactiveClassName: "opacity-45 hover:opacity-80",
};
