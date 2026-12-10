import Link from 'next/link';
import { Fig } from './Fig';

/** The fig as a stamp in an album's corner, leading back to the landing page. Takes the album's text colour. */
export function HomeFig({ className = '' }: { className?: string }) {
  return (
    <Link href="/" aria-label="The Lickatura Project: all albums" className={`inline-flex size-11 items-center justify-center ${className}`}>
      <Fig className="w-9" title={null} />
    </Link>
  );
}
