import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getAlbums, getTrack } from '@/lib/albums';

export function generateStaticParams() {
  return getAlbums().flatMap((a) => a.tracks.map((t) => ({ album: a.slug, track: t.slug })));
}

export async function generateMetadata(
  props: PageProps<'/lyrics/[album]/[track]'>,
): Promise<Metadata> {
  const { album, track } = await props.params;
  const found = getTrack(album, track);
  return { title: found ? `${found.track.title} lyrics` : undefined };
}

export default async function TrackLyricsPage(props: PageProps<'/lyrics/[album]/[track]'>) {
  const { album: albumSlug, track: trackSlug } = await props.params;
  const found = getTrack(albumSlug, trackSlug);
  if (!found) notFound();
  const { album, track } = found;

  return (
    <article>
      <Link href={`/music/${album.slug}`} className="text-xs uppercase tracking-widest text-muted hover:text-fg">
        {album.title}
      </Link>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">{track.title}</h1>
      {track.lyrics ? (
        <div className="mt-8 space-y-6 leading-relaxed">
          {track.lyrics.trim().split(/\n\s*\n/).map((verse, i) => (
            <p key={i} className="whitespace-pre-line">
              {verse}
            </p>
          ))}
        </div>
      ) : (
        <p className="mt-8 text-muted">Lyrics coming soon.</p>
      )}
    </article>
  );
}
