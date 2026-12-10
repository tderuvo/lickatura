import type { Album } from './types';

// Albums in display order on the landing page.
// Each album is: one entry here + files in /public/albums/<slug>/ + its own
// bespoke world in app/<slug>/ (see DESIGN.md).
//
// Track lists as printed on the back covers. Years are still placeholders.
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
      { number: 1, side: 'Lado A', slug: 'viviendo-a-traves-de-los-anos', title: 'Viviendo a Través de los Años' },
      { number: 2, side: 'Lado A', slug: 'circulo-de-amigos', title: 'Círculo de Amigos' },
      { number: 3, side: 'Lado A', slug: 'corazon-espanol', title: 'Corazón Español' },
      { number: 4, side: 'Lado A', slug: 'tostado-lento', title: 'Tostado Lento' },
      { number: 5, side: 'Lado B', slug: 'sabores-fuera-del-menu', title: 'Sabores (Fuera del Menú)' },
      { number: 6, side: 'Lado B', slug: 'hombres-de-la-noche', title: 'Hombres de la Noche' },
      { number: 7, side: 'Lado B', slug: 'un-dia-hermoso', title: 'Un Día Hermoso' },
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
      { number: 1, side: 'Side A', slug: 'circle-of-friends', title: 'Circle of Friends' },
      { number: 2, side: 'Side A', slug: 'spanish-heart', title: 'Spanish Heart' },
      { number: 3, side: 'Side A', slug: 'slow-roast', title: 'Slow Roast' },
      { number: 4, side: 'Side A', slug: 'a-beautiful-day', title: 'A Beautiful Day' },
      { number: 5, side: 'Side B', slug: 'hombres-de-la-noche', title: 'Hombres de la Noche' },
      { number: 6, side: 'Side B', slug: 'sabores-off-the-menu', title: 'Sabores (Off the Menu)' },
      { number: 7, side: 'Side B', slug: 'antojos-back-for-seconds', title: 'Antojos (Back for Seconds)' },
    ],
  },
];
