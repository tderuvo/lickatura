import Image from 'next/image';
import type { Album } from '@/content/types';

/**
 * Square cover art that fills its container's width (capped at `size`),
 * or a placeholder showing the album title until the cover file exists.
 */
export function AlbumCover({
  album,
  size = 320,
  preload = false,
}: {
  album: Album;
  size?: number;
  preload?: boolean;
}) {
  if (album.cover) {
    return (
      <Image
        src={album.cover}
        alt={`${album.title} cover`}
        width={size}
        height={size}
        preload={preload}
        sizes={`(min-width: 640px) ${size}px, 72vw`}
        className="aspect-square w-full object-cover"
        style={{ maxWidth: size }}
      />
    );
  }
  return (
    <div
      className="flex aspect-square w-full items-center justify-center border border-line bg-surface p-4 text-center text-xs uppercase tracking-widest text-muted"
      style={{ maxWidth: size }}
    >
      {album.title}
    </div>
  );
}
