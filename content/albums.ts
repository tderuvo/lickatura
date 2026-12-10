import type { Album } from './types';

// Newest album first. Each new solo album is one new entry here,
// plus its files in /public/albums/<slug>/.
//
// PLACEHOLDERS: replace with the real titles, years and track lists.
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
  {
    slug: 'album-two',
    title: 'Album Two',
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
