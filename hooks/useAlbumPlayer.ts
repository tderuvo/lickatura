'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { Album } from '@/content/types';

/**
 * Headless album player: all the behaviour, none of the look.
 * Each album's world renders its own track list and controls with this,
 * plus one <audio {...audioProps} /> element somewhere on the page.
 *
 * Plays the album in order; tracks without a `src` are skipped.
 */
export function useAlbumPlayer(album: Album) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [current, setCurrent] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  /** How far through the current track, 0 to 1. */
  const [progress, setProgress] = useState(0);

  const track = current === null ? null : album.tracks[current];

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !track?.src) return;
    audio.src = track.src;
    setProgress(0);
    audio.play().catch(() => setPlaying(false));
  }, [track]);

  // Stop the music when the visitor leaves the page. Next keeps visited
  // routes alive in a hidden <Activity> (cacheComponents), so the <audio>
  // element isn't removed on navigation; effect cleanups do run on hide.
  useEffect(() => {
    const audio = audioRef.current;
    return () => audio?.pause();
  }, []);

  /** Play a track, or toggle pause if it's already the current one. */
  const select = useCallback(
    (index: number) => {
      if (!album.tracks[index]?.src) return;
      if (index === current) {
        const audio = audioRef.current;
        if (!audio) return;
        if (audio.paused) audio.play();
        else audio.pause();
        return;
      }
      setCurrent(index);
    },
    [album.tracks, current],
  );

  const next = useCallback(() => {
    if (current === null) return;
    const i = album.tracks.findIndex((t, n) => n > current && t.src);
    if (i === -1) setPlaying(false);
    else setCurrent(i);
  }, [album.tracks, current]);

  return {
    current,
    track,
    playing,
    progress,
    select,
    next,
    hasAudio: album.tracks.some((t) => t.src),
    audioProps: {
      ref: audioRef,
      onPlay: () => setPlaying(true),
      onPause: () => setPlaying(false),
      onEnded: next,
      onTimeUpdate: (e: React.SyntheticEvent<HTMLAudioElement>) => {
        const a = e.currentTarget;
        if (a.duration > 0) setProgress(a.currentTime / a.duration);
      },
    },
  };
}
