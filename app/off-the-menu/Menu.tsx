'use client';

import { LyricSheet } from '@/components/LyricSheet';
import { ReadAlong } from '@/components/ReadAlong';
import type { Album } from '@/content/types';
import { useAlbumPlayer } from '@/hooks/useAlbumPlayer';
import { groupBySide } from '@/lib/albums';
import type { LyricSection } from '@/lib/lyrics';
import { lyricStyle } from './lyricStyle';

/** The track list as tonight's menu: dish ........ No. 01. Beside it, what's in the dish being served. */
export function Menu({ album, lyrics }: { album: Album; lyrics: Record<string, LyricSection[]> }) {
  const player = useAlbumPlayer(album);
  const sections = player.track ? lyrics[player.track.slug] : undefined;

  return (
    <div className="grid gap-12 md:grid-cols-2 md:items-start md:gap-10">
      <div className="bg-[#fff1dc] p-6 text-[#2a0e04] shadow-[0_18px_40px_rgba(42,14,4,0.25)] sm:p-8 md:rotate-[1deg]">
        <p className="text-center text-xs font-bold tracking-[0.4em] uppercase">Tonight&rsquo;s specials</p>
        <p className="mt-1 text-center text-[0.7rem] italic opacity-60">not on any menu</p>

        {groupBySide(album.tracks).map((group) => (
          <section key={group.side ?? 'tracks'} className="mt-6">
            {group.side && <h3 className="text-xs font-bold tracking-[0.3em] uppercase opacity-60">{group.side}</h3>}
            <ol className="mt-1 divide-y divide-dashed divide-[#2a0e04]/25">
              {group.items.map(({ track: t, index: i }) => {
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
                        className={`text-base leading-tight uppercase sm:text-lg ${isCurrent ? 'text-[#e4561a]' : ''}`}
                        style={{ fontFamily: 'var(--font-otm-display)' }}
                      >
                        {t.title}
                      </span>
                      <span aria-hidden className="mb-1 min-w-4 flex-1 border-b-2 border-dotted border-[#2a0e04]/40" />
                      <span className="shrink-0 text-sm font-bold tabular-nums">
                        {isCurrent && player.playing ? 'serving' : `No. ${String(t.number).padStart(2, '0')}`}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </section>
        ))}

        <audio {...player.audioProps} controls className={`mt-6 w-full ${player.track ? '' : 'hidden'}`} />
        {!player.hasAudio && <p className="mt-6 text-center text-sm italic opacity-60">Kitchen opens soon.</p>}
      </div>

      {/* Read along: the dish being served, ingredient by ingredient, drifting with the music. */}
      <aside
        aria-label="Lyrics"
        className="bg-[#fff1dc] p-6 text-[#2a0e04] shadow-[0_18px_40px_rgba(42,14,4,0.25)] sm:p-8 md:sticky md:top-6 md:-rotate-[0.6deg]"
      >
        <p className="text-center text-xs font-bold tracking-[0.4em] uppercase">Now serving</p>
        {player.track ? (
          <>
            <h3 className="mt-2 text-center text-2xl leading-none uppercase" style={{ fontFamily: 'var(--font-otm-display)' }}>
              {player.track.title}
            </h3>
            {sections ? (
              <ReadAlong
                trackKey={player.current}
                progress={player.progress}
                className="mt-4 max-h-[55vh] overflow-y-auto overscroll-contain outline-none [scrollbar-width:none] [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_85%,transparent)] md:max-h-[64vh]"
              >
                <LyricSheet sections={sections} {...lyricStyle} className="space-y-6 py-10 text-base leading-relaxed" />
              </ReadAlong>
            ) : (
              <p className="mt-4 text-center italic opacity-60">Still in the kitchen.</p>
            )}
          </>
        ) : (
          <p className="mt-3 text-center text-sm italic opacity-60">Order something from the menu, and read what&rsquo;s in it.</p>
        )}
      </aside>
    </div>
  );
}
