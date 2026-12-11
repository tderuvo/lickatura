'use client';

import Image from 'next/image';
import { useState } from 'react';
import type { GalleryPhoto } from '@/content/types';
import { PhotoViewer, type ViewerPhoto } from './PhotoViewer';

/*
  GALLERIA: the band's snapshots, as prints from an old album.
  Bone border with a deep bottom edge, the caption written on it in Caslon
  italic like a note in the margin. Landscape prints take two thirds of a row,
  portrait prints one third; each sits a little crooked. Selecting one opens it
  in the shared photo viewer.
*/

const tilts = ['-rotate-1', 'rotate-[1.5deg]', 'rotate-1', '-rotate-[1.5deg]', 'rotate-[0.5deg]', '-rotate-[0.5deg]'];

const dir = (album: string) => `/albums/${album}/galleria`;
const wide = (p: GalleryPhoto) => p.width >= p.height;

// Six-column rows on tablets and up: wide prints span 4, tall ones 2, so a
// row is wide + tall or tall + wide. Two wide prints in a row share it 3 + 3.
// A print left alone in its row is centred.
function rowSpans(photos: GalleryPhoto[]) {
  const out: string[] = [];
  for (let i = 0; i < photos.length; ) {
    const a = photos[i];
    const b = photos[i + 1];
    if (b && wide(a) !== wide(b)) {
      out.push(wide(a) ? 'sm:col-span-4' : 'sm:col-span-2', wide(b) ? 'sm:col-span-4' : 'sm:col-span-2');
      i += 2;
    } else if (b && wide(a) && wide(b)) {
      out.push('sm:col-span-3', 'sm:col-span-3');
      i += 2;
    } else {
      out.push(wide(a) ? 'sm:col-span-4 sm:col-start-2' : 'sm:col-span-2 sm:col-start-3');
      i += 1;
    }
  }
  return out;
}

export function Galleria({ album, photos }: { album: string; photos: GalleryPhoto[] }) {
  const [open, setOpen] = useState<number | null>(null);

  const viewer: ViewerPhoto[] = photos.map((p) => ({
    key: p.slug,
    src: `${dir(album)}/${p.slug}.jpg`,
    alt: p.caption,
    width: p.width,
    height: p.height,
    caption: p.caption,
  }));

  const spans = rowSpans(photos);

  return (
    <>
      <ul className="mt-14 grid grid-cols-1 items-center gap-y-14 sm:grid-cols-6 sm:gap-x-10 sm:gap-y-16">
        {photos.map((p, i) => (
          <li key={p.slug} className={`${spans[i]} mx-auto ${wide(p) ? 'w-[94%]' : 'w-3/4'} sm:w-full`}>
            <button
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`${p.caption}: open photo`}
              className={`group block w-full outline-none ${tilts[i % tilts.length]} transition duration-500 ease-out hover:rotate-0 focus-visible:rotate-0 motion-reduce:transition-none`}
            >
              <span className="block bg-[#ece6da] p-2 pb-1 shadow-[0_12px_30px_rgba(0,0,0,0.6)] transition duration-500 group-hover:scale-[1.02] group-focus-visible:outline-2 group-focus-visible:outline-offset-4 group-focus-visible:outline-[#ece6da] motion-reduce:transition-none sm:p-3 sm:pb-1">
                <Image
                  src={`${dir(album)}/${p.slug}.jpg`}
                  alt=""
                  width={p.width}
                  height={p.height}
                  sizes={wide(p) ? '(min-width: 640px) 620px, 92vw' : '(min-width: 640px) 300px, 70vw'}
                  className="block h-auto w-full"
                />
                <span className="block px-1 py-3 text-center text-base italic leading-snug text-[#0b0b0b]/80 sm:py-4 sm:text-lg">{p.caption}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <PhotoViewer photos={viewer} open={open} onOpen={setOpen} />
    </>
  );
}
