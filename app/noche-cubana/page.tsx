import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CoverSpread } from '@/components/CoverSpread';
import { getAlbum } from '@/lib/albums';
import { getAlbumLyrics } from '@/lib/lyrics';
import { Banda } from './Banda';
import { Galleria } from './Galleria';
import { Programme } from './Programme';

export const metadata: Metadata = { title: 'Noche Cubana' };

export default function NocheCubana() {
  const album = getAlbum('noche-cubana');
  if (!album) notFound();
  const lyrics = getAlbumLyrics(album);

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6">
      <CoverSpread album={album} className="mx-auto mt-2 max-w-4xl md:mt-6" />

      <section className="mt-14 text-center md:mt-20">
        <p className="text-lg italic opacity-80 sm:text-xl">The Lickatura Project.</p>
        <h1 className="mt-2 font-[family-name:var(--font-nc-display)] text-5xl font-black leading-[0.95] tracking-[0.02em] uppercase sm:text-7xl md:text-8xl">
          Noche Cubana
        </h1>
        <p className="mt-1 text-base opacity-80 sm:text-lg">
          <i>featuring</i> <span className="tracking-[0.12em] uppercase">Los Amantes de Fica</span>
        </p>
      </section>

      <section className="mx-auto mt-20 max-w-xl md:max-w-5xl">
        <Programme album={album} lyrics={lyrics} />
      </section>

      {album.band && (
        <section id="banda" aria-labelledby="banda-title" className="mx-auto mt-32 max-w-4xl scroll-mt-8 text-center sm:mt-40">
          <p className="text-xs tracking-[0.5em] uppercase opacity-60">La Banda</p>
          <h2
            id="banda-title"
            className="mt-3 font-[family-name:var(--font-nc-display)] text-4xl font-black leading-[0.95] tracking-[0.02em] uppercase sm:text-6xl"
          >
            {album.band.name}
          </h2>
          <p className="mt-3 italic opacity-70">La Habana, Cuba</p>
          <Banda album={album.slug} band={album.band} />
        </section>
      )}

      {album.gallery && (
        <section id="galleria" aria-labelledby="galleria-title" className="mx-auto mt-32 max-w-4xl scroll-mt-8 text-center sm:mt-40">
          <p className="text-xs tracking-[0.5em] uppercase opacity-60">Galleria</p>
          <h2
            id="galleria-title"
            className="mt-3 font-[family-name:var(--font-nc-display)] text-4xl font-black leading-[0.95] tracking-[0.02em] uppercase sm:text-6xl"
          >
            On the Road
          </h2>
          <p className="mt-3 italic opacity-70">Snapshots from the band&rsquo;s album</p>
          <Galleria album={album.slug} photos={album.gallery} />
        </section>
      )}
    </div>
  );
}
