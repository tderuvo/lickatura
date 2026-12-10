import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { AlbumCover } from '@/components/AlbumCover';
import { getAlbum } from '@/lib/albums';
import { Menu } from './Menu';

export const metadata: Metadata = { title: 'Off The Menu' };

export default function OffTheMenu() {
  const album = getAlbum('off-the-menu');
  if (!album) notFound();

  return (
    <div className="mx-auto max-w-5xl px-6">
      <section className="pt-4 md:pt-8">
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

      <section className="mt-10 grid items-start gap-10 md:mt-14 md:grid-cols-2 md:gap-14">
        <div className="mx-auto w-full max-w-md rotate-[-2deg] shadow-[0_18px_40px_rgba(42,14,4,0.35)] md:max-w-none">
          <AlbumCover album={album} size={520} preload />
        </div>
        <Menu album={album} />
      </section>
    </div>
  );
}
