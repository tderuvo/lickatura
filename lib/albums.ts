import type { Track } from '@/content/types';
import { albums } from '@/content/albums';

export function getAlbums() {
  return albums;
}

export function getLatestAlbum() {
  return albums[0];
}

export function getAlbum(slug: string) {
  return albums.find((a) => a.slug === slug);
}

export function getTrack(albumSlug: string, trackSlug: string) {
  const album = getAlbum(albumSlug);
  const track = album?.tracks.find((t) => t.slug === trackSlug);
  return album && track ? { album, track } : undefined;
}

/** Tracks grouped by record side, in order, keeping each track's index in the album. */
export function groupBySide(tracks: Track[]) {
  const groups: { side?: string; items: { track: Track; index: number }[] }[] = [];
  tracks.forEach((track, index) => {
    const last = groups.at(-1);
    if (last && last.side === track.side) last.items.push({ track, index });
    else groups.push({ side: track.side, items: [{ track, index }] });
  });
  return groups;
}
