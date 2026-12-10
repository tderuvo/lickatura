import type { Metadata } from 'next';
import Link from 'next/link';
import { getAlbums } from '@/lib/albums';

export const metadata: Metadata = { title: 'Lyrics' };

export default function LyricsIndex() {
  const albums = getAlbums();

  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight">Lyrics</h1>
      <div className="mt-10 space-y-10">
        {albums.map((album) => (
          <section key={album.slug}>
            <h2 className="text-xs uppercase tracking-widest text-muted">
              {album.title} · {album.year}
            </h2>
            <ol className="mt-3 space-y-2">
              {album.tracks.map((t) => (
                <li key={t.slug}>
                  <Link href={`/lyrics/${album.slug}/${t.slug}`} className="hover:underline">
                    {t.title}
                  </Link>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
    </div>
  );
}
