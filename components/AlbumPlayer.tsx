'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import type { Album } from '@/content/types';

/**
 * Minimal album player: a track list plus one <audio> element.
 * Plays the album in order; tracks without a src yet are shown but disabled.
 */
export function AlbumPlayer({ album }: { album: Album }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [current, setCurrent] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);

  const track = current === null ? null : album.tracks[current];

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !track?.src) return;
    audio.src = track.src;
    audio.play().catch(() => setPlaying(false));
  }, [track]);

  function select(index: number) {
    if (index === current) {
      const audio = audioRef.current;
      if (!audio) return;
      if (audio.paused) audio.play();
      else audio.pause();
      return;
    }
    setCurrent(index);
  }

  function playNext() {
    if (current === null) return;
    const next = album.tracks.findIndex((t, i) => i > current && t.src);
    if (next === -1) setPlaying(false);
    else setCurrent(next);
  }

  return (
    <div>
      <ol className="divide-y divide-line border-y border-line">
        {album.tracks.map((t, i) => {
          const isCurrent = i === current;
          return (
            <li key={t.slug} className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => select(i)}
                disabled={!t.src}
                className="flex min-h-12 flex-1 items-center gap-4 py-2 text-left disabled:cursor-not-allowed disabled:opacity-40"
              >
                <span className="w-6 font-mono text-xs text-muted">
                  {isCurrent && playing ? '▶' : String(t.number).padStart(2, '0')}
                </span>
                <span className={isCurrent ? 'text-fg' : 'text-fg/80'}>{t.title}</span>
              </button>
              {t.lyrics && (
                <Link
                  href={`/lyrics/${album.slug}/${t.slug}`}
                  className="flex min-h-11 items-center px-2 text-xs text-muted hover:text-fg"
                >
                  Lyrics
                </Link>
              )}
            </li>
          );
        })}
      </ol>

      <audio
        ref={audioRef}
        controls
        className="mt-6 w-full"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={playNext}
      />
      {album.tracks.every((t) => !t.src) && (
        <p className="mt-3 text-xs text-muted">Audio not uploaded yet.</p>
      )}
    </div>
  );
}
