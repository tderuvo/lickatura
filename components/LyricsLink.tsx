import Link from 'next/link';

/** A small lyric-sheet icon (a page of lines with a note) linking to an album's lyrics. Takes the album's text colour. */
export function LyricsLink({ href, label, className = '' }: { href: string; label: string; className?: string }) {
  return (
    <Link href={href} aria-label={label} title="Lyrics" className={`inline-flex size-11 items-center justify-center ${className}`}>
      <svg viewBox="0 0 24 24" className="w-7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M6 3h9l4 4v14H6z" />
        <path d="M15 3v4h4" />
        <path d="M9 10h7M9 13.5h7M9 17h3" />
        <circle cx="15" cy="17.5" r="1.4" fill="currentColor" stroke="none" />
        <path d="M16.4 17.5v-4l1.6.6" />
      </svg>
    </Link>
  );
}
