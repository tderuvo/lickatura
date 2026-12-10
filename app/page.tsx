import Link from 'next/link';
import { AlbumCover } from '@/components/AlbumCover';
import { site } from '@/content/site';
import { getLatestAlbum } from '@/lib/albums';

export default function Home() {
  const latest = getLatestAlbum();

  return (
    <div className="space-y-16">
      <section>
        <h1 className="text-4xl font-semibold tracking-tight">{site.name}</h1>
        <p className="mt-3 text-muted">{site.tagline}</p>
      </section>

      {latest && (
        <section className="flex flex-col gap-6 sm:flex-row sm:items-end">
          <AlbumCover album={latest} size={240} />
          <div>
            <p className="text-xs uppercase tracking-widest text-muted">Latest album</p>
            <h2 className="mt-1 text-2xl font-medium">{latest.title}</h2>
            <p className="text-sm text-muted">{latest.year}</p>
            <Link
              href={`/music/${latest.slug}`}
              className="mt-4 inline-block border border-line px-4 py-2 text-sm hover:bg-surface"
            >
              Listen
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}
