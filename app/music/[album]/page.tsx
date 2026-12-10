import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { AlbumCover } from '@/components/AlbumCover';
import { AlbumPlayer } from '@/components/AlbumPlayer';
import { getAlbum, getAlbums } from '@/lib/albums';

export function generateStaticParams() {
  return getAlbums().map((a) => ({ album: a.slug }));
}

export async function generateMetadata(props: PageProps<'/music/[album]'>): Promise<Metadata> {
  const { album: slug } = await props.params;
  return { title: getAlbum(slug)?.title };
}

export default async function AlbumPage(props: PageProps<'/music/[album]'>) {
  const { album: slug } = await props.params;
  const album = getAlbum(slug);
  if (!album) notFound();

  return (
    <div className="space-y-10">
      <header className="flex flex-col gap-6 sm:flex-row sm:items-end">
        <AlbumCover album={album} size={240} />
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">{album.title}</h1>
          <p className="text-sm text-muted">{album.year}</p>
          {album.description && <p className="mt-4 max-w-prose">{album.description}</p>}
        </div>
      </header>
      <AlbumPlayer album={album} />
    </div>
  );
}
