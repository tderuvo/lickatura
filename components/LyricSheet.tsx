import type { LyricSection } from '@/lib/lyrics';

type Classes = {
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
};

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(' ');

/**
 * A song's lyrics, section by section. Unstyled apart from structure: each album
 * passes its own classes. Section tags aren't printed (a section's name is);
 * choruses, spoken-word stanzas and call/response lines get their own classes,
 * and wordless sections a quiet "instrumental" marker.
 */
export function LyricSheet({ sections, instrumentalText = 'instrumental', ...c }: Classes & { sections: LyricSection[]; instrumentalText?: string }) {
  return (
    <div className={c.className}>
      {sections.map((s, i) =>
        s.kind === 'instrumental' ? (
          <div key={i}>
            <p className={c.instrumentalClassName}>{instrumentalText}</p>
            {s.title && <p className={c.instrumentalTitleClassName}>{s.title}</p>}
          </div>
        ) : (
          <div key={i} className={cx(c.sectionClassName, s.kind === 'chorus' && c.chorusClassName)}>
            {s.title && <p className={c.titleClassName}>{s.title}</p>}
            {s.stanzas.map((st, j) => (
              <p key={j} className={cx(c.stanzaClassName, st.spoken && c.spokenClassName)}>
                {st.lines.map((line, k) => (
                  <span
                    key={k}
                    className={cx('block', c.lineClassName ?? 'text-balance', line.role === 'call' && c.callClassName, line.role === 'response' && c.responseClassName, line.spoken && !st.spoken && c.spokenLineClassName)}
                  >
                    {line.text}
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
