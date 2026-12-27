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
      { number: 1, side: 'Lado A', slug: 'viviendo-a-traves-de-los-anos', src: '/albums/noche-cubana/audio/01-viviendo-a-traves-de-los-anos.mp3', title: 'Viviendo a Través de los Años' },
      { number: 2, side: 'Lado A', slug: 'circulo-de-amigos', src: '/albums/noche-cubana/audio/02-circulo-de-amigos.mp3', title: 'Círculo de Amigos' },
      { number: 3, side: 'Lado A', slug: 'corazon-espanol', src: '/albums/noche-cubana/audio/03-corazon-espanol.mp3', title: 'Corazón Español' },
      { number: 4, side: 'Lado A', slug: 'tostado-lento', src: '/albums/noche-cubana/audio/04-tostado-lento.mp3', title: 'Tostado Lento' },
      { number: 5, side: 'Lado B', slug: 'sabores-fuera-del-menu', src: '/albums/noche-cubana/audio/05-sabores-fuera-del-menu.mp3', title: 'Sabores (Fuera del Menú)' },
      { number: 6, side: 'Lado B', slug: 'hombres-de-la-noche', src: '/albums/noche-cubana/audio/06-hombres-de-la-noche.mp3', title: 'Hombres de la Noche' },
      { number: 7, side: 'Lado B', slug: 'un-dia-hermoso', src: '/albums/noche-cubana/audio/07-un-dia-hermoso.mp3', title: 'Un Día Hermoso' },
    ],
    // Names and instruments as printed on the portrait cards (~/Downloads/a-photos for Noche Cubana).
    band: {
      name: 'Los Amantes de Fica',
      members: [
        { slug: 'el-dragon', name: 'Antonio', nickname: 'El Dragón', role: 'Voz y guitarra' },
        { slug: 'el-luz', name: 'Juan Antonio Lucero', nickname: 'El Luz', role: 'Guitarra' },
        { slug: 'juanito', name: 'Juan Daniels', nickname: 'Juanito', role: 'Tres cubano' },
        { slug: 'el-coronel', name: 'Vincenzo Cavallero', nickname: 'El Coronel', role: 'Charango' },
        { slug: 'el-maestro', name: 'Giovanni Del Higo', nickname: 'El Maestro', role: 'Piano' },
        { slug: 'paulinho', name: 'Pablo Ventura', nickname: 'Paulinho', role: 'Trompeta' },
        { slug: 'el-bajo', name: 'Victor Cavallero', nickname: 'El Bajo', role: 'Contrabajo' },
        { slug: 'tony', name: 'Antonio Cavallero', nickname: 'Tony', role: 'Percusión' },
        { slug: 'el-caracha', name: 'Pablo Ortega', nickname: 'El Caracha', role: 'Percusión' },
      ],
    },
    // Captions from Tony's file names (~/Downloads/a-photos for Noche Cubana/galleria).
    gallery: [
      { slug: 'in-the-studio-2017', caption: 'In the studio, 2017', width: 1600, height: 1200 },
      { slug: 'antonio-e-antonio', caption: 'Antonio e Antonio, serious discussion', width: 1200, height: 1600 },
      { slug: 'el-dragon-con-fan', caption: 'El Dragón con fan', width: 1200, height: 1600 },
      { slug: 'private-jet-tour-2018', caption: 'Private jet tour, 2018', width: 1600, height: 1200 },
      { slug: 'in-medellin', caption: 'In Medellin', width: 1600, height: 1200 },
      { slug: 'batman-i-robin', caption: 'Batman i Robin', width: 1600, height: 1200 },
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
      { number: 1, side: 'Side A', slug: 'circle-of-friends', src: '/albums/off-the-menu/audio/01-circle-of-friends.mp3', title: 'Circle of Friends' },
      { number: 2, side: 'Side A', slug: 'spanish-heart', src: '/albums/off-the-menu/audio/02-spanish-heart.mp3', title: 'Spanish Heart' },
      { number: 3, side: 'Side A', slug: 'slow-roast', src: '/albums/off-the-menu/audio/03-slow-roast.mp3', title: 'Slow Roast' },
      { number: 4, side: 'Side A', slug: 'a-beautiful-day', src: '/albums/off-the-menu/audio/04-a-beautiful-day.mp3', title: 'A Beautiful Day' },
      { number: 5, side: 'Side B', slug: 'hombres-de-la-noche', src: '/albums/off-the-menu/audio/05-hombres-de-la-noche.mp3', title: 'Hombres de la Noche' },
      { number: 6, side: 'Side B', slug: 'sabores-off-the-menu', src: '/albums/off-the-menu/audio/06-sabores-off-the-menu.mp3', title: 'Sabores (Off the Menu)' },
      { number: 7, side: 'Side B', slug: 'antojos-back-for-seconds', src: '/albums/off-the-menu/audio/07-antojos-back-for-seconds.mp3', title: 'Antojos (Back for Seconds)' },
      { number: 8, side: 'Side B', slug: 'off-the-menu', src: '/albums/off-the-menu/audio/08-off-the-menu.mp3', title: 'Off The Menu' },
    ],
  },
];
