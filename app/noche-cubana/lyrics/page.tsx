import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getAlbum, groupBySide } from '@/lib/albums';
import { tracksWithLyrics } from '@/lib/lyrics';

const SLUG = 'noche-cubana';
const roman = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV'];

export const metadata: Metadata = { title: 'Cancionero · Noche Cubana' };

/** The album's lyrics: a cancionero (songbook), set like the programme. */
export default function Cancionero() {
  const album = getAlbum(SLUG);
  if (!album) notFound();
  const withLyrics = tracksWithLyrics(album);

  return (
    <article className="mx-auto max-w-xl px-6 pt-10 text-center">
      <Link href={`/${SLUG}`} className="text-xs tracking-[0.4em] uppercase opacity-60 hover:opacity-100">
        Noche Cubana
      </Link>
      <h1 className="mt-4 font-[family-name:var(--font-nc-display)] text-5xl font-black tracking-[0.02em] uppercase sm:text-6xl">
        Cancionero
      </h1>
      <p className="mt-2 italic opacity-70">las letras · the lyrics</p>

      {groupBySide(album.tracks).map((group) => (
        <section key={group.side ?? 'tracks'} className="mt-12">
          {group.side && <h2 className="text-sm italic opacity-60">{group.side}</h2>}
          <ol className="mt-3 space-y-1">
            {group.items.map(({ track: t, index: i }) => (
              <li key={t.slug}>
                {withLyrics.has(t.slug) ? (
                  <Link href={`/${SLUG}/lyrics/${t.slug}`} className="group inline-flex min-h-12 items-baseline gap-4 px-2 py-2">
                    <span className="w-8 text-right text-sm opacity-50">{roman[i]}</span>
                    <span className="text-xl italic underline-offset-8 group-hover:underline sm:text-2xl">{t.title}</span>
                    <span className="w-8" />
                  </Link>
                ) : (
                  <span className="inline-flex min-h-12 items-baseline gap-4 px-2 py-2 opacity-40">
                    <span className="w-8 text-right text-sm">{roman[i]}</span>
                    <span className="text-xl italic sm:text-2xl">{t.title}</span>
                    <span className="w-8 text-left text-[0.6rem] tracking-[0.2em] uppercase">pronto</span>
                  </span>
                )}
              </li>
            ))}
          </ol>
        </section>
      ))}
    </article>
  );
}
