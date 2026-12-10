/**
 * The Lickatura fig: the project's mark, the way the Lips are the Stones'.
 * Drawn in currentColor, so it takes on whatever colour surrounds it:
 * ink on the white landing page, an album's own palette inside its world.
 * Albums can re-render it however they like; this is the house version.
 */
export function Fig({
  className,
  title = 'The Lickatura Project',
}: {
  className?: string;
  title?: string | null;
}) {
  return (
    <svg
      viewBox="0 0 240 240"
      className={className}
      role={title ? 'img' : undefined}
      aria-label={title ?? undefined}
      aria-hidden={title ? undefined : true}
    >
      <g
        transform="translate(20 0) rotate(-14 100 135)"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* skin */}
        <path
          strokeWidth="9"
          d="M100 52 C 90 52 86 61 84 70 C 80 92 28 108 26 156 C 24 200 60 224 100 224 C 140 224 176 200 174 156 C 172 108 120 92 116 70 C 114 61 110 52 100 52 Z"
        />
        {/* stem */}
        <path strokeWidth="9" d="M100 52 C 99 42 102 33 110 26" />
        {/* flesh */}
        <path
          strokeWidth="4.5"
          d="M100 84 C 94 106 47 120 46 160 C 45 194 74 207 100 207 C 126 207 155 194 154 160 C 153 120 106 106 100 84 Z"
        />
        {/* heart */}
        <path
          fill="currentColor"
          stroke="none"
          d="M100 120 C 86 142 85 172 100 196 C 115 172 114 142 100 120 Z"
        />
        {/* seeds */}
        <g fill="currentColor" stroke="none">
          <circle cx="80" cy="144" r="4" />
          <circle cx="120" cy="144" r="4" />
          <circle cx="70" cy="168" r="4" />
          <circle cx="130" cy="168" r="4" />
          <circle cx="80" cy="190" r="4" />
          <circle cx="120" cy="190" r="4" />
        </g>
      </g>
    </svg>
  );
}
