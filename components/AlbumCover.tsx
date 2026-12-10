import Image from 'next/image';
import type { Album } from '@/content/types';

/** Square cover art, or a labelled placeholder until the cover file exists. */
export function AlbumCover({ album, size = 320 }: { album: Album; size?: number }) {
  if (album.cover) {
    return (
      <Image
        src={album.cover}
        alt={`${album.title} cover`}
        width={size}
        height={size}
        className="aspect-square w-full object-cover"
        style={{ maxWidth: size }}
      />
    );
  }
  return (
    <div
      className="flex aspect-square w-full items-center justify-center border border-line bg-surface text-xs uppercase tracking-widest text-muted"
      style={{ maxWidth: size }}
    >
      Cover
    </div>
  );
}
