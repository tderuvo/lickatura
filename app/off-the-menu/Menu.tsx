'use client';

import Link from 'next/link';
import type { Album } from '@/content/types';
import { useAlbumPlayer } from '@/hooks/useAlbumPlayer';

/** The track list as tonight's menu: dish ........ No. 01 */
export function Menu({ album }: { album: Album }) {
  const player = useAlbumPlayer(album);

  return (
    <div className="bg-[#fff1dc] p-6 text-[#2a0e04] shadow-[0_18px_40px_rgba(42,14,4,0.25)] sm:p-8">
      <p className="text-center text-xs font-bold tracking-[0.4em] uppercase">Tonight&rsquo;s specials</p>
      <p className="mt-1 text-center text-[0.7rem] italic opacity-60">not on any menu</p>

      <ol className="mt-6 divide-y divide-dashed divide-[#2a0e04]/25">
        {album.tracks.map((t, i) => {
          const isCurrent = i === player.current;
          return (
            <li key={t.slug} className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => player.select(i)}
                disabled={!t.src}
                className="flex min-h-12 flex-1 items-baseline gap-2 py-2 text-left disabled:cursor-default"
              >
                <span
                  className={`text-lg uppercase ${isCurrent ? 'text-[#e4561a]' : ''}`}
                  style={{ fontFamily: 'var(--font-otm-display)' }}
                >
                  {t.title}
                </span>
                <span aria-hidden className="mb-1 flex-1 border-b-2 border-dotted border-[#2a0e04]/40" />
                <span className="text-sm font-bold tabular-nums">
                  {isCurrent && player.playing ? 'serving' : `No. ${String(t.number).padStart(2, '0')}`}
                </span>
              </button>
              {t.lyrics && (
                <Link href={`/off-the-menu/lyrics/${t.slug}`} className="flex min-h-11 items-center text-xs font-bold uppercase underline">
                  Lyrics
                </Link>
              )}
            </li>
          );
        })}
      </ol>

      <audio {...player.audioProps} controls className={`mt-6 w-full ${player.track ? '' : 'hidden'}`} />
      {!player.hasAudio && <p className="mt-6 text-center text-sm italic opacity-60">Kitchen opens soon.</p>}
    </div>
  );
}
