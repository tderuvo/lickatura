import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Verses } from '@/components/Verses';
import { getAlbum, getTrack } from '@/lib/albums';

const SLUG = 'noche-cubana';

export function generateStaticParams() {
  return getAlbum(SLUG)!.tracks.map((t) => ({ track: t.slug }));
}

export async function generateMetadata(props: PageProps<'/noche-cubana/lyrics/[track]'>): Promise<Metadata> {
  const { track } = await props.params;
  const found = getTrack(SLUG, track);
  return { title: found ? `${found.track.title} · Noche Cubana` : undefined };
}

export default async function Lyrics(props: PageProps<'/noche-cubana/lyrics/[track]'>) {
  const { track: trackSlug } = await props.params;
  const found = getTrack(SLUG, trackSlug);
  if (!found) notFound();
  const { track } = found;

  return (
    <article className="mx-auto max-w-xl px-6 pt-10 text-center">
      <Link href={`/${SLUG}`} className="text-xs tracking-[0.4em] uppercase opacity-60 hover:opacity-100">
        Noche Cubana
      </Link>
      <h1 className="mt-4 text-4xl italic">{track.title}</h1>
      {track.lyrics ? (
        <Verses text={track.lyrics} className="mt-12 space-y-8 text-lg leading-relaxed" />
      ) : (
        <p className="mt-12 italic opacity-50">Lyrics coming soon.</p>
      )}
    </article>
  );
}
