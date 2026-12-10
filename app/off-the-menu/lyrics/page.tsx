import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getAlbum, groupBySide } from '@/lib/albums';
import { tracksWithLyrics } from '@/lib/lyrics';

const SLUG = 'off-the-menu';

export const metadata: Metadata = { title: 'Lyrics · Off The Menu' };

/** The album's lyrics, listed like the menu: each dish and what's in it. */
export default function OffTheMenuLyrics() {
  const album = getAlbum(SLUG);
  if (!album) notFound();
  const withLyrics = tracksWithLyrics(album);

  return (
    <article className="mx-auto max-w-xl px-6 pt-10">
      <Link href={`/${SLUG}`} className="text-sm font-bold tracking-[0.2em] uppercase hover:text-[#2a0e04]">
        Off The Menu
      </Link>
      <h1 className="mt-3 text-6xl leading-none uppercase sm:text-7xl" style={{ fontFamily: 'var(--font-otm-display)' }}>
        Lyrics
      </h1>
      <p className="mt-2 italic opacity-80">what goes into every dish</p>

      <div className="mt-10 bg-[#fff1dc] p-6 text-[#2a0e04] shadow-[0_18px_40px_rgba(42,14,4,0.25)] sm:p-8">
        {groupBySide(album.tracks).map((group) => (
          <section key={group.side ?? 'tracks'} className="mt-6 first:mt-0">
            {group.side && <h2 className="text-xs font-bold tracking-[0.3em] uppercase opacity-60">{group.side}</h2>}
            <ol className="mt-1 divide-y divide-dashed divide-[#2a0e04]/25">
              {group.items.map(({ track: t }) => {
                const ready = withLyrics.has(t.slug);
                const row = (
                  <>
                    <span className="text-base leading-tight uppercase sm:text-lg" style={{ fontFamily: 'var(--font-otm-display)' }}>
                      {t.title}
                    </span>
                    <span aria-hidden className="mb-1 min-w-4 flex-1 border-b-2 border-dotted border-[#2a0e04]/40" />
                    <span className="shrink-0 text-sm font-bold">{ready ? 'read' : 'soon'}</span>
                  </>
                );
                return (
                  <li key={t.slug}>
                    {ready ? (
                      <Link href={`/${SLUG}/lyrics/${t.slug}`} className="flex min-h-12 items-baseline gap-2 py-2 hover:text-[#e4561a]">
                        {row}
                      </Link>
                    ) : (
                      <span className="flex min-h-12 items-baseline gap-2 py-2 opacity-45">{row}</span>
                    )}
                  </li>
                );
              })}
            </ol>
          </section>
        ))}
      </div>
    </article>
  );
}
