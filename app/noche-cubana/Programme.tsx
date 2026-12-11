'use client';

import { LyricLangSwitch } from '@/components/LyricLangSwitch';
import { hasTranslation, LyricSheet } from '@/components/LyricSheet';
import { ReadAlong } from '@/components/ReadAlong';
import type { Album } from '@/content/types';
import { useAlbumPlayer } from '@/hooks/useAlbumPlayer';
import { useLyricLang } from '@/hooks/useLyricLang';
import { groupBySide } from '@/lib/albums';
import type { LyricSection } from '@/lib/lyrics';
import { langSwitchStyle, lyricStyle } from './lyricStyle';

const roman = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV'];

/** The track list as a cabaret programme, with the playing song's page of the cancionero beside it. */
export function Programme({ album, lyrics }: { album: Album; lyrics: Record<string, LyricSection[]> }) {
  const player = useAlbumPlayer(album);
  const sections = player.track ? lyrics[player.track.slug] : undefined;
  const [lang, setLang] = useLyricLang();
  const translated = !!sections && hasTranslation(sections);

  return (
    <div className="grid gap-16 md:grid-cols-2 md:items-start md:gap-14">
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
                  </li>
                );
              })}
            </ol>
          </section>
        ))}

        <audio {...player.audioProps} controls className={`mx-auto mt-10 w-full [color-scheme:dark] ${player.track ? '' : 'hidden'}`} />
        {!player.hasAudio && <p className="mt-10 text-sm italic opacity-50">The band is still tuning up.</p>}
      </div>

      {/* Read along: the playing song's lyrics, drifting with the music. */}
      <aside aria-label="Lyrics" className="text-center md:sticky md:top-6">
        <p className="text-xs tracking-[0.5em] uppercase opacity-60">Cancionero</p>
        {player.track ? (
          <>
            <h3 className="mt-4 text-2xl italic sm:text-3xl">{player.track.title}</h3>
            {translated && (
              <LyricLangSwitch lang={lang} onChange={setLang} {...langSwitchStyle} className={`${langSwitchStyle.className} mt-2`} />
            )}
            {sections ? (
              <ReadAlong
                trackKey={player.current}
                progress={player.progress}
                className="mt-6 max-h-[60vh] overflow-y-auto overscroll-contain px-2 outline-none [scrollbar-width:none] [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_85%,transparent)] md:max-h-[72vh]"
              >
                <LyricSheet
                  sections={sections}
                  {...lyricStyle}
                  lang={translated ? lang : 'es'}
                  className="space-y-8 py-12 text-base leading-relaxed"
                />
              </ReadAlong>
            ) : (
              <p className="mt-6 italic opacity-50">Letras próximamente.</p>
            )}
          </>
        ) : (
          <p className="mt-6 italic opacity-50">Elige una canción, y canta con nosotros.</p>
        )}
      </aside>
    </div>
  );
}
