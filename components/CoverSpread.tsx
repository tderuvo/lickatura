import Image from 'next/image';
import { ViewTransition } from 'react';
import type { Album } from '@/content/types';

/** Shared by the landing sleeve and the album spread, so the front cover flies between them. */
export const coverTransitionName = (album: Album) => `cover-${album.slug}`;

/**
 * The opened album: back cover on the left, front cover on the right,
 * like a CD booklet opened flat.
 *
 * Arriving from the landing page, the front cover flies in from its sleeve
 * (a shared-element view transition) while the back cover unfolds out from
 * behind it, hinged on the spine (`.unfold-back` in globals.css).
 *
 * This is the album's "opening" mechanic, so it's shared. What surrounds it
 * stays bespoke to each album.
 */
export function CoverSpread({ album, className = '' }: { album: Album; className?: string }) {
  const sizes = '(min-width: 1024px) 480px, 50vw';

  return (
    <div className={`grid grid-cols-2 [perspective:1800px] ${className}`}>
      <div className="unfold-back relative aspect-square shadow-[0_14px_36px_rgba(0,0,0,0.28)]">
        {album.backCover && (
          <Image
            src={album.backCover}
            alt={`${album.title} back cover`}
            fill
            sizes={sizes}
            preload
            className="object-cover"
          />
        )}
      </div>

      <ViewTransition name={coverTransitionName(album)} share="cover-fly" default="none">
        <div className="relative aspect-square shadow-[0_14px_36px_rgba(0,0,0,0.28)]">
          {album.cover && (
            <Image
              src={album.cover}
              alt={`${album.title} front cover`}
              fill
              sizes={sizes}
              preload
              className="object-cover"
            />
          )}
        </div>
      </ViewTransition>
    </div>
  );
}
