'use client';

import Image from 'next/image';
import { useState } from 'react';
import type { Band, BandMember } from '@/content/types';
import { PhotoViewer, type ViewerPhoto } from './PhotoViewer';

/*
  LOS AMANTES DE FICA: the band as photos tacked to a Havana bar wall.
  Each portrait sits a little crooked with a bone border, nickname in Caslon
  italic, name and instrument set like the programme. Selecting one opens the
  full sepia card (name printed on it) over the dark; arrows step through the band.
*/

const tilts = [
  '-rotate-2',
  'rotate-1',
  '-rotate-1',
  'rotate-2',
  '-rotate-[1.5deg]',
  'rotate-[1.5deg]',
  'rotate-1',
  '-rotate-2',
  'rotate-[0.5deg]',
];

const dir = (album: string) => `/albums/${album}/band`;
const label = (m: BandMember) => (m.nickname ? `${m.name}, “${m.nickname}”` : m.name);

export function Banda({ album, band }: { album: string; band: Band }) {
  const [open, setOpen] = useState<number | null>(null);
  const count = band.members.length;
  const photos: ViewerPhoto[] = band.members.map((m) => ({
    key: m.slug,
    src: `${dir(album)}/${m.slug}.jpg`,
    alt: `${label(m)}: ${band.name}, ${m.role.toLowerCase()}`,
    width: 1200,
    height: 1600,
  }));

  return (
    <>
      <ul className="mt-14 grid grid-cols-2 gap-x-6 gap-y-14 sm:grid-cols-3 sm:gap-x-10 sm:gap-y-16">
        {band.members.map((m, i) => (
          <li key={m.slug} className={i === count - 1 && count % 2 === 1 ? 'col-span-2 mx-auto w-1/2 sm:col-span-1 sm:w-auto' : ''}>
            <button
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`${label(m)}, ${m.role}: open photo`}
              className={`group block w-full text-center outline-none ${tilts[i % tilts.length]} transition duration-500 ease-out hover:rotate-0 focus-visible:rotate-0 motion-reduce:transition-none`}
            >
              <span className="block bg-[#ece6da] p-1.5 pb-2 shadow-[0_12px_30px_rgba(0,0,0,0.6)] transition duration-500 group-hover:scale-[1.03] group-focus-visible:outline-2 group-focus-visible:outline-offset-4 group-focus-visible:outline-[#ece6da] motion-reduce:transition-none sm:p-2 sm:pb-3">
                <Image
                  src={`${dir(album)}/${m.slug}-portrait.jpg`}
                  alt=""
                  width={800}
                  height={964}
                  sizes="(min-width: 640px) 300px, 45vw"
                  className="block aspect-[800/964] w-full object-cover"
                />
              </span>
              {m.nickname && <span className="mt-4 block text-xl italic leading-tight sm:text-2xl">“{m.nickname}”</span>}
              <span className="mt-1 block text-[0.65rem] tracking-[0.3em] uppercase opacity-80 sm:text-xs">{m.name}</span>
              <span className="mt-1 block text-sm italic opacity-55">{m.role}</span>
            </button>
          </li>
        ))}
      </ul>

      <PhotoViewer photos={photos} open={open} onOpen={setOpen} />
    </>
  );
}
