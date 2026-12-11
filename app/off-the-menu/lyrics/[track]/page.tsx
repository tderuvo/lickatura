import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { LyricSheet } from '@/components/LyricSheet';
import { getAlbum, getTrack } from '@/lib/albums';
import { getLyrics } from '@/lib/lyrics';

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
  const { album, track } = found;
  const sections = getLyrics(album, track);
  const i = album.tracks.indexOf(track);
  const prev = album.tracks[i - 1];
  const next = album.tracks[i + 1];

  return (
    <article className="mx-auto max-w-xl px-6 pt-10">
      <Link href={`/${SLUG}/lyrics`} className="text-sm font-bold tracking-[0.2em] uppercase hover:text-[#2a0e04]">
        Lyrics · Off The Menu
      </Link>
      <h1 className="mt-3 text-5xl leading-none uppercase" style={{ fontFamily: 'var(--font-otm-display)' }}>
        {track.title}
      </h1>
      {sections ? (
        <LyricSheet
          sections={sections}
          className="mt-10 space-y-6 text-base leading-relaxed sm:text-lg"
          sectionClassName="space-y-4"
          lineClassName="text-pretty"
          chorusClassName="border-l-4 border-[#2a0e04]/40 pl-4 font-bold"
          titleClassName="text-xs font-bold tracking-[0.3em] uppercase opacity-70"
          spokenClassName="italic opacity-85"
          responseClassName="italic opacity-85"
          spokenLineClassName="italic opacity-85"
          instrumentalClassName="text-xs font-bold tracking-[0.3em] uppercase opacity-60"
          instrumentalTitleClassName="mt-1 italic opacity-85"
          instrumentalText="— instrumental —"
        />
      ) : (
        <p className="mt-10 italic opacity-70">Still in the kitchen.</p>
      )}

      <nav className="mt-16 flex items-baseline justify-between gap-4 text-sm font-bold uppercase">
        {prev ? (
          <Link href={`/${SLUG}/lyrics/${prev.slug}`} className="min-h-11 py-3 text-left hover:text-[#2a0e04]">
            ← {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={`/${SLUG}/lyrics/${next.slug}`} className="min-h-11 py-3 text-right hover:text-[#2a0e04]">
            {next.title} →
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </article>
  );
}
