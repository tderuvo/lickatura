'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import type { Band, BandMember } from '@/content/types';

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
  const dialog = useRef<HTMLDialogElement>(null);
  const member = open === null ? null : band.members[open];
  const count = band.members.length;

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open !== null && !d.open) d.showModal();
    if (open === null && d.open) d.close();
  }, [open]);

  const step = (by: number) => setOpen((i) => (i === null ? i : (i + by + count) % count));
  // Swipe left/right on phones to step through the band.
  const swipeX = useRef<number | null>(null);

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

      <dialog
        ref={dialog}
        onClose={() => setOpen(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setOpen(null); // click on the dark around the photo
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1);
          if (e.key === 'ArrowLeft') step(-1);
        }}
        aria-label={member ? `${label(member)}, ${member.role}` : undefined}
        className="m-auto max-h-none max-w-none bg-transparent p-0 text-[#ece6da] backdrop:bg-black/90 backdrop:backdrop-blur-sm"
      >
        {member && (
          <figure
            className="flex flex-col items-center px-4"
            onTouchStart={(e) => (swipeX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (swipeX.current === null) return;
              const dx = e.changedTouches[0].clientX - swipeX.current;
              if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
              swipeX.current = null;
            }}
          >
            <Image
              key={member.slug}
              src={`${dir(album)}/${member.slug}.jpg`}
              alt={`${label(member)}: ${band.name}, ${member.role.toLowerCase()}`}
              width={1200}
              height={1600}
              sizes="(min-width: 640px) 70vh, 92vw"
              className="h-auto max-h-[82svh] w-auto max-w-[92vw] shadow-[0_20px_60px_rgba(0,0,0,0.8)]"
            />
            <figcaption className="mt-4 flex w-full max-w-md items-center justify-between gap-4 text-sm italic">
              <button
                type="button"
                onClick={() => step(-1)}
                className="min-h-11 min-w-11 opacity-70 hover:opacity-100"
                aria-label="Anterior"
              >
                ←
              </button>
              <span className="tracking-[0.3em] not-italic uppercase opacity-60 text-xs">
                {open! + 1} / {count}
              </span>
              <button
                type="button"
                onClick={() => step(1)}
                className="min-h-11 min-w-11 opacity-70 hover:opacity-100"
                aria-label="Siguiente"
              >
                →
              </button>
            </figcaption>
          </figure>
        )}
        <form method="dialog" className="fixed top-[max(0.75rem,env(safe-area-inset-top))] right-3">
          <button className="min-h-11 min-w-11 text-3xl leading-none opacity-70 hover:opacity-100" aria-label="Cerrar">
            ×
          </button>
        </form>
      </dialog>
    </>
  );
}
