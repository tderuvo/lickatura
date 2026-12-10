import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CoverSpread } from '@/components/CoverSpread';
import { getAlbum } from '@/lib/albums';
import { Programme } from './Programme';

export const metadata: Metadata = { title: 'Noche Cubana' };

export default function NocheCubana() {
  const album = getAlbum('noche-cubana');
  if (!album) notFound();

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6">
      <CoverSpread album={album} className="mx-auto mt-2 max-w-4xl md:mt-6" />

      <section className="mt-14 text-center md:mt-20">
        <p className="text-sm italic tracking-wide opacity-70">The Lickatura Project.</p>
        <h1 className="mt-3 text-6xl leading-[0.9] font-bold tracking-tight uppercase sm:text-8xl">
          Noche Cubana
        </h1>
        <p className="mt-5 text-xs tracking-[0.35em] uppercase opacity-70">featuring Los Amantes de Fica</p>
      </section>

      <section className="mx-auto mt-20 max-w-xl">
        <Programme album={album} />
      </section>
    </div>
  );
}
