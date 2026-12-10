import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Verses } from '@/components/Verses';
import { getAlbum, getTrack } from '@/lib/albums';

const SLUG = 'off-the-menu';

export function generateStaticParams() {
  return getAlbum(SLUG)!.tracks.map((t) => ({ track: t.slug }));
}

export async function generateMetadata(props: PageProps<'/off-the-menu/lyrics/[track]'>): Promise<Metadata> {
  const { track } = await props.params;
  const found = getTrack(SLUG, track);
  return { title: found ? `${found.track.title} · Off The Menu` : undefined };
}

export default async function Lyrics(props: PageProps<'/off-the-menu/lyrics/[track]'>) {
  const { track: trackSlug } = await props.params;
  const found = getTrack(SLUG, trackSlug);
  if (!found) notFound();
  const { track } = found;

  return (
    <article className="mx-auto max-w-xl px-6 pt-10">
      <Link href={`/${SLUG}`} className="text-sm font-bold tracking-[0.2em] uppercase hover:text-[#2a0e04]">
        Off The Menu
      </Link>
      <h1 className="mt-3 text-5xl leading-none uppercase" style={{ fontFamily: 'var(--font-otm-display)' }}>
        {track.title}
      </h1>
      {track.lyrics ? (
        <Verses text={track.lyrics} className="mt-10 space-y-6 text-lg leading-relaxed" />
      ) : (
        <p className="mt-10 italic opacity-70">Still in the kitchen.</p>
      )}
    </article>
  );
}
