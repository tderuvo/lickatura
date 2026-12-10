import type { Album } from './types';

// Newest album first. Each new solo album is one new entry here,
// plus its files in /public/albums/<slug>/.
//
// PLACEHOLDER: replace with the real title, year and track list of the first album.
export const albums: Album[] = [
  {
    slug: 'album-one',
    title: 'Album One',
    year: 2026,
    cover: undefined,
    description: undefined,
    tracks: [
      { number: 1, slug: 'track-one', title: 'Track One' },
      { number: 2, slug: 'track-two', title: 'Track Two' },
      { number: 3, slug: 'track-three', title: 'Track Three' },
    ],
  },
];
