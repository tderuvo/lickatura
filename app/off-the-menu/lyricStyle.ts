import type { LyricSheetClasses } from '@/components/LyricSheet';

/** How this album sets lyrics: shared by the song pages and the read-along on the album page. */
export const lyricStyle: LyricSheetClasses = {
  className: "mt-10 space-y-6 text-base leading-relaxed sm:text-lg",
  sectionClassName: "space-y-4",
  lineClassName: "text-pretty",
  chorusClassName: "border-l-4 border-[#2a0e04]/40 pl-4 font-bold",
  titleClassName: "text-xs font-bold tracking-[0.3em] uppercase opacity-70",
  spokenClassName: "italic opacity-85",
  responseClassName: "italic opacity-85",
  spokenLineClassName: "italic opacity-85",
  instrumentalClassName: "text-xs font-bold tracking-[0.3em] uppercase opacity-60",
  instrumentalTitleClassName: "mt-1 italic opacity-85",
  instrumentalText: "— instrumental —",
};
