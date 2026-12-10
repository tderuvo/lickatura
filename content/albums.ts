import type { Album } from './types';

// Albums in display order (landing page, /music, /lyrics).
// Each new solo album is one new entry here, plus its files in /public/albums/<slug>/.
//
// PLACEHOLDERS: years and track lists still need the real details.
export const albums: Album[] = [
  {
    slug: 'noche-cubana',
    title: 'Noche Cubana',
    year: 2026,
    cover: '/albums/noche-cubana/cover.jpg',
    description: undefined,
    tracks: [
      { number: 1, slug: 'track-one', title: 'Track One' },
      { number: 2, slug: 'track-two', title: 'Track Two' },
      { number: 3, slug: 'track-three', title: 'Track Three' },
    ],
  },
  {
    slug: 'off-the-menu',
    title: 'Off The Menu',
    year: 2026,
    cover: '/albums/off-the-menu/cover.jpg',
    description: undefined,
    tracks: [
      { number: 1, slug: 'track-one', title: 'Track One' },
      { number: 2, slug: 'track-two', title: 'Track Two' },
      { number: 3, slug: 'track-three', title: 'Track Three' },
    ],
  },
];
