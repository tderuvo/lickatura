import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { LyricSheet } from '@/components/LyricSheet';
import { getAlbum, getTrack } from '@/lib/albums';
import { getLyrics } from '@/lib/lyrics';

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
  const { album, track } = found;
  const sections = getLyrics(album, track);
  const i = album.tracks.indexOf(track);
  const prev = album.tracks[i - 1];
  const next = album.tracks[i + 1];

  return (
    <article className="mx-auto max-w-xl px-6 pt-10 text-center">
      <Link href={`/${SLUG}/lyrics`} className="text-xs tracking-[0.4em] uppercase opacity-60 hover:opacity-100">
        Cancionero
      </Link>
      <h1 className="mt-4 text-4xl italic">{track.title}</h1>
      {sections ? (
        <LyricSheet
          sections={sections}
          className="mt-12 space-y-8 text-base leading-relaxed sm:text-lg"
          sectionClassName="space-y-5"
          chorusClassName="italic opacity-85"
          titleClassName="pt-2 text-xs not-italic tracking-[0.4em] uppercase opacity-50"
          spokenClassName="mx-auto max-w-md text-[0.95em] leading-loose tracking-wide opacity-70"
          responseClassName="italic opacity-70"
          spokenLineClassName="text-[0.95em] tracking-wide opacity-70"
          instrumentalClassName="text-xs tracking-[0.4em] uppercase opacity-40"
          instrumentalTitleClassName="mt-2 italic opacity-75"
          instrumentalText="· instrumental ·"
        />
      ) : (
        <p className="mt-12 italic opacity-50">Letras próximamente.</p>
      )}

      <nav className="mt-16 flex items-baseline justify-between gap-4 text-sm italic">
        {prev ? (
          <Link href={`/${SLUG}/lyrics/${prev.slug}`} className="min-h-11 py-3 text-left opacity-60 hover:opacity-100">
            ← {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={`/${SLUG}/lyrics/${next.slug}`} className="min-h-11 py-3 text-right opacity-60 hover:opacity-100">
            {next.title} →
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </article>
  );
}
