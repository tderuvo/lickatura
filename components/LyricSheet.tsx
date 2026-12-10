import type { LyricSection } from '@/lib/lyrics';

/**
 * A song's lyrics, section by section. Unstyled apart from structure: each album
 * passes its own classes. Section tags aren't printed; choruses get
 * `chorusClassName`, spoken-word passages `spokenClassName`, and wordless sections a quiet "instrumental" marker.
 */
export function LyricSheet({
  sections,
  className,
  sectionClassName,
  chorusClassName,
  spokenClassName,
  instrumentalClassName,
  instrumentalText = 'instrumental',
}: {
  sections: LyricSection[];
  className?: string;
  sectionClassName?: string;
  chorusClassName?: string;
  spokenClassName?: string;
  instrumentalClassName?: string;
  instrumentalText?: string;
}) {
  return (
    <div className={className}>
      {sections.map((s, i) =>
        s.kind === 'instrumental' ? (
          <p key={i} className={instrumentalClassName}>
            {instrumentalText}
          </p>
        ) : (
          <p key={i} className={`${sectionClassName ?? ''} ${s.kind === 'chorus' ? (chorusClassName ?? '') : ''} ${s.kind === 'spoken' ? (spokenClassName ?? '') : ''}`}>
            {s.lines.map((line, j) => (
              <span key={j} className="block text-balance">
                {line}
              </span>
            ))}
          </p>
        ),
      )}
    </div>
  );
}
