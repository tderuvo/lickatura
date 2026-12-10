/** Lyrics text split into verses on blank lines. Unstyled: inherits the album's look. */
export function Verses({ text, className, verseClassName }: { text: string; className?: string; verseClassName?: string }) {
  return (
    <div className={className}>
      {text
        .trim()
        .split(/\n\s*\n/)
        .map((verse, i) => (
          <p key={i} className={`whitespace-pre-line ${verseClassName ?? ''}`}>
            {verse}
          </p>
        ))}
    </div>
  );
}
