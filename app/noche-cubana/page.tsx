import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { AlbumCover } from '@/components/AlbumCover';
import { getAlbum } from '@/lib/albums';
import { Programme } from './Programme';

export const metadata: Metadata = { title: 'Noche Cubana' };

export default function NocheCubana() {
  const album = getAlbum('noche-cubana');
  if (!album) notFound();

  return (
    <div className="mx-auto max-w-5xl px-6">
      <section className="grid items-end gap-10 pt-6 md:grid-cols-[1.1fr_1fr] md:gap-16 md:pt-12">
        <div className="mx-auto w-full max-w-md grayscale md:max-w-none">
          <AlbumCover album={album} size={560} preload />
        </div>
        <div className="text-center md:text-left">
          <p className="text-sm italic tracking-wide opacity-70">The Lickatura Project.</p>
          <h1 className="mt-3 text-6xl leading-[0.9] font-bold tracking-tight uppercase sm:text-7xl">
            Noche
            <br />
            Cubana
          </h1>
          <p className="mt-5 text-xs tracking-[0.35em] uppercase opacity-70">
            featuring Los Amantes de Fica
          </p>
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-xl">
        <Programme album={album} />
      </section>
    </div>
  );
}
