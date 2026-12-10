import type { Album } from './types';

// Albums in display order on the landing page.
// Each album is: one entry here + files in /public/albums/<slug>/ + its own
// bespoke world in app/<slug>/ (see DESIGN.md).
//
// PLACEHOLDERS: years and track lists still need the real details.
export const albums: Album[] = [
  {
    slug: 'noche-cubana',
    title: 'Noche Cubana',
    year: 2026,
    cover: '/albums/noche-cubana/cover.jpg',
    backCover: '/albums/noche-cubana/back.jpg',
    labelColor: '#ece6da',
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
    backCover: '/albums/off-the-menu/back.jpg',
    labelColor: '#f0621e',
    description: undefined,
    tracks: [
      { number: 1, slug: 'track-one', title: 'Track One' },
      { number: 2, slug: 'track-two', title: 'Track Two' },
      { number: 3, slug: 'track-three', title: 'Track Three' },
    ],
  },
];
