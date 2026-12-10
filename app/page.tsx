import Link from 'next/link';
import { AlbumCover } from '@/components/AlbumCover';
import { site } from '@/content/site';
import { getAlbums } from '@/lib/albums';

// The front door: album covers only, no menus. Each cover leads inside.
export default function Landing() {
  const albums = getAlbums();

  return (
    <main className="flex flex-1 items-center justify-center px-6 py-10 pt-[max(2.5rem,env(safe-area-inset-top))] pb-[max(2.5rem,env(safe-area-inset-bottom))]">
      <h1 className="sr-only">{site.name}</h1>
      <ul className="flex w-full max-w-4xl flex-col items-center gap-8 sm:flex-row sm:justify-center sm:gap-12">
        {albums.map((album) => (
          <li key={album.slug} className="w-[min(72vw,22rem)] sm:w-[min(38vw,24rem)]">
            <Link
              href={`/music/${album.slug}`}
              aria-label={`Enter: ${album.title}`}
              className="block transition duration-300 hover:scale-[1.02] focus-visible:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fg active:scale-[0.99]"
            >
              <AlbumCover album={album} size={384} preload />
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
