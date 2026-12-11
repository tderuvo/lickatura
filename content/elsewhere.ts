import type { ElsewhereAlbum } from './types';

// Albums Tony made outside the Lickatura Project that live on their own sites.
// They sit on the landing page table after the Lickatura albums; selecting one
// opens its site in a new tab. Covers go in /public/elsewhere/.
export const elsewhere: ElsewhereAlbum[] = [
  {
    slug: 'shpacones-echoes-from-the-past',
    title: 'Echoes From The Past',
    artist: 'The Shpacones',
    cover: '/elsewhere/shpacones-echoes-from-the-past.jpg',
    href: 'https://www.shpacones.com',
    labelColor: '#d9a441',
  },
];
