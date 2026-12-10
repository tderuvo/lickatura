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
