import type { ReactNode } from 'react';
import type { LyricSection } from '@/lib/lyrics';

export type LyricSheetClasses = {
  /** The whole sheet (space between sections goes here). */
  className?: string;
  /** Each section (space between its stanzas goes here). */
  sectionClassName?: string;
  chorusClassName?: string;
  /** A section's name, when Suno gave it one. */
  titleClassName?: string;
  stanzaClassName?: string;
  /** Each line. Defaults to balanced wrapping, which suits centred text. */
  lineClassName?: string;
  spokenClassName?: string;
  /** A single spoken line among sung ones (an interjection). */
  spokenLineClassName?: string;
  callClassName?: string;
  responseClassName?: string;
  instrumentalClassName?: string;
  /** A named instrumental movement's name ("Primera Parte: El Abrazo Nocturno"). */
  instrumentalTitleClassName?: string;
  /** In "both", the English meaning under each line (and under section names). */
  translationClassName?: string;
  instrumentalText?: string;
};

/** Whether a song has an English translation paired in. */
export const hasTranslation = (sections: LyricSection[]) => sections.some((s) => s.titleEn || s.stanzas.some((st) => st.lines.some((l) => l.en)));

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(' ');

/**
 * A song's lyrics, section by section. Unstyled apart from structure: each album
 * passes its own classes. Section tags aren't printed (a section's name is);
 * choruses, spoken-word stanzas and call/response lines get their own classes,
 * and wordless sections a quiet "instrumental" marker.
 *
 * `lang`: 'es' shows the original, 'en' the English meaning (falling back to the
 * original where there's no translation), 'both' the original with the English under it.
 */
export function LyricSheet({
  sections,
  lang = 'es',
  instrumentalText = 'instrumental',
  ...c
}: LyricSheetClasses & { sections: LyricSection[]; lang?: 'es' | 'both' | 'en' }) {
  // A piece of text in the chosen language; in "both", the English sits underneath.
  const say = (original: string, en: string | undefined): ReactNode => {
    if (lang === 'en') return en ?? original;
    if (lang === 'both' && en)
      return (
        <>
          {original}
          <span className={cx('block', c.translationClassName)}>{en}</span>
        </>
      );
    return original;
  };

  return (
    <div className={c.className}>
      {sections.map((s, i) =>
        s.kind === 'instrumental' ? (
          <div key={i}>
            <p className={c.instrumentalClassName}>{instrumentalText}</p>
            {s.title && <p className={c.instrumentalTitleClassName}>{say(s.title, s.titleEn)}</p>}
          </div>
        ) : (
          <div key={i} className={cx(c.sectionClassName, s.kind === 'chorus' && c.chorusClassName)}>
            {s.title && <p className={c.titleClassName}>{say(s.title, s.titleEn)}</p>}
            {s.stanzas.map((st, j) => (
              <p key={j} className={cx(c.stanzaClassName, st.spoken && c.spokenClassName)}>
                {st.lines.map((line, k) => (
                  <span
                    key={k}
                    className={cx(
                      'block',
                      c.lineClassName ?? 'text-balance',
                      line.role === 'call' && c.callClassName,
                      line.role === 'response' && c.responseClassName,
                      line.spoken && !st.spoken && c.spokenLineClassName,
                    )}
                  >
                    {say(line.text, line.en)}
                  </span>
                ))}
              </p>
            ))}
          </div>
        ),
      )}
    </div>
  );
}
