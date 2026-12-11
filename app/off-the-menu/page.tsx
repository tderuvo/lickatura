import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CoverSpread } from '@/components/CoverSpread';
import { getAlbum } from '@/lib/albums';
import { getAlbumLyrics } from '@/lib/lyrics';
import { Menu } from './Menu';

export const metadata: Metadata = { title: 'Off The Menu' };

export default function OffTheMenu() {
  const album = getAlbum('off-the-menu');
  if (!album) notFound();

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6">
      <CoverSpread album={album} className="mx-auto mt-2 max-w-4xl md:mt-6" />

      <section className="mt-12 md:mt-16">
        <p className="text-sm font-bold tracking-[0.2em] uppercase">The Lickatura Project</p>
        <h1
          className="mt-2 text-[16vw] leading-[0.85] uppercase md:text-[10.5rem]"
          style={{ fontFamily: 'var(--font-otm-display)' }}
        >
          Off the
          <br />
          Menu
        </h1>
      </section>

      <section className="mx-auto mt-12 max-w-xl md:mt-16 md:max-w-5xl">
        <Menu album={album} lyrics={getAlbumLyrics(album)} />
      </section>
    </div>
  );
}
