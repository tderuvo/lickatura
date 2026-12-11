'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';

/*
  The full-size photo over the dark, shared by the band wall and the Galleria.
  Native <dialog>: Esc or the × closes it, a click on the dark closes it,
  arrows (keys, buttons or a swipe) step through the set.
*/

export type ViewerPhoto = {
  key: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Shown under the photo, in Caslon italic. */
  caption?: string;
};

export function PhotoViewer({
  photos,
  open,
  onOpen,
}: {
  photos: ViewerPhoto[];
  /** Index of the photo shown, or null when closed. */
  open: number | null;
  onOpen: (i: number | null) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const photo = open === null ? null : photos[open];
  const count = photos.length;

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open !== null && !d.open) d.showModal();
    if (open === null && d.open) d.close();
  }, [open]);

  const step = (by: number) => open !== null && onOpen((open + by + count) % count);
  // Swipe left/right on phones to step through.
  const swipeX = useRef<number | null>(null);

  return (
    <dialog
      ref={dialog}
      onClose={() => onOpen(null)}
      onClick={(e) => {
        if (e.target === e.currentTarget) onOpen(null); // click on the dark around the photo
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') step(1);
        if (e.key === 'ArrowLeft') step(-1);
      }}
      aria-label={photo?.alt}
      className="m-auto max-h-none max-w-none bg-transparent p-0 text-[#ece6da] backdrop:bg-black/90 backdrop:backdrop-blur-sm"
    >
      {photo && (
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
            key={photo.key}
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            sizes={photo.height > photo.width ? '(min-width: 640px) 60vh, 92vw' : '(min-width: 640px) 90vw, 92vw'}
            className={`h-auto w-auto max-w-[92vw] shadow-[0_20px_60px_rgba(0,0,0,0.8)] ${photo.caption ? 'max-h-[76svh]' : 'max-h-[82svh]'}`}
          />
          {photo.caption && <p className="mt-4 max-w-md text-center text-lg italic">{photo.caption}</p>}
          <div className={`${photo.caption ? 'mt-2' : 'mt-4'} flex w-full max-w-md items-center justify-between gap-4 text-sm italic`}>
            <button type="button" onClick={() => step(-1)} className="min-h-11 min-w-11 opacity-70 hover:opacity-100" aria-label="Anterior">
              ←
            </button>
            <span className="text-xs tracking-[0.3em] not-italic uppercase opacity-60">
              {open! + 1} / {count}
            </span>
            <button type="button" onClick={() => step(1)} className="min-h-11 min-w-11 opacity-70 hover:opacity-100" aria-label="Siguiente">
              →
            </button>
          </div>
        </figure>
      )}
      <form method="dialog" className="fixed top-[max(0.75rem,env(safe-area-inset-top))] right-3">
        <button className="min-h-11 min-w-11 text-3xl leading-none opacity-70 hover:opacity-100" aria-label="Cerrar">
          ×
        </button>
      </form>
    </dialog>
  );
}
