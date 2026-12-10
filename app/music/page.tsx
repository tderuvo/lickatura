import type { Metadata } from 'next';
import Link from 'next/link';
import { AlbumCover } from '@/components/AlbumCover';
import { getAlbums } from '@/lib/albums';

export const metadata: Metadata = { title: 'Music' };

export default function MusicPage() {
  const albums = getAlbums();

  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight">Music</h1>
      <ul className="mt-10 grid gap-10 sm:grid-cols-2">
        {albums.map((album) => (
          <li key={album.slug}>
            <Link href={`/music/${album.slug}`} className="group block">
              <AlbumCover album={album} />
              <h2 className="mt-3 font-medium group-hover:underline">{album.title}</h2>
              <p className="text-sm text-muted">{album.year}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
