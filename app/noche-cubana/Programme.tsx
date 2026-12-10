'use client';

import Link from 'next/link';
import type { Album } from '@/content/types';
import { useAlbumPlayer } from '@/hooks/useAlbumPlayer';
import { groupBySide } from '@/lib/albums';

const roman = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV'];

/** The track list as a cabaret programme. */
export function Programme({ album }: { album: Album }) {
  const player = useAlbumPlayer(album);

  return (
    <div className="text-center">
      <p className="text-xs tracking-[0.5em] uppercase opacity-60">Programme</p>
      {groupBySide(album.tracks).map((group) => (
        <section key={group.side ?? 'tracks'} className="mt-10">
          {group.side && <h3 className="text-sm italic opacity-60">{group.side}</h3>}
          <ol className="mt-3 space-y-1">
            {group.items.map(({ track: t, index: i }) => {
              const isCurrent = i === player.current;
              return (
                <li key={t.slug} className="flex flex-col items-center">
                  <button
                    type="button"
                    onClick={() => player.select(i)}
                    disabled={!t.src}
                    className="group flex min-h-12 items-baseline gap-3 px-2 py-2 disabled:cursor-default sm:gap-4"
                  >
                    <span className="w-8 shrink-0 text-right text-sm opacity-50">{roman[i] ?? t.number}</span>
                    <span
                      className={`text-xl italic sm:text-2xl ${isCurrent ? 'underline decoration-1 underline-offset-8' : ''} ${t.src ? 'group-hover:opacity-100' : ''} ${isCurrent || !t.src ? '' : 'opacity-85'}`}
                    >
                      {t.title}
                    </span>
                    <span className="w-8 shrink-0 text-left text-sm" aria-hidden>
                      {isCurrent && player.playing ? '♪' : ''}
                    </span>
                  </button>
                  {t.lyrics && (
                    <Link
                      href={`/noche-cubana/lyrics/${t.slug}`}
                      className="-mt-1 text-[0.65rem] tracking-[0.3em] uppercase opacity-50 hover:opacity-100"
                    >
                      Lyrics
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </section>
      ))}

      <audio {...player.audioProps} controls className={`mx-auto mt-10 w-full [color-scheme:dark] ${player.track ? '' : 'hidden'}`} />
      {!player.hasAudio && <p className="mt-10 text-sm italic opacity-50">The band is still tuning up.</p>}
    </div>
  );
}
