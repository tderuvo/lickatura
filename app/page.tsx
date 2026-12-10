import Link from 'next/link';
import { ViewTransition } from 'react';
import { AlbumCover } from '@/components/AlbumCover';
import { coverTransitionName } from '@/components/CoverSpread';
import { Fig } from '@/components/Fig';
import { FrescoFig } from '@/components/FrescoFig';
import { Vinyl } from '@/components/Vinyl';
import { site } from '@/content/site';
import { getAlbums } from '@/lib/albums';

/*
  The front door: white paper, the fig, and the albums as objects on a table.
  Sleeves sit at a slight tilt, as if just put down. On phones they zigzag
  down the page with the record already peeking out; on laptops they sit
  side by side and the record rolls out of the sleeve on hover.
  Clicking a sleeve opens the album: see components/CoverSpread.tsx.
*/

// This album has no sleeve on the table: a fig is sketched on the wall in its
// place, and only the fig's core opens it (components/FrescoFig.tsx).
const FIG_DOOR = 'off-the-menu';

// Per-position "how it was put down": the sleeve's tilt (record tilts with it)
// and where the record sits. Cycles if there are more albums.
const placements: { li: string; sleeve: string; record: string }[] = [
  {
    li: 'self-start',
    sleeve: '-rotate-3 sm:-rotate-[5deg] sm:translate-y-6',
    record:
      'translate-x-[26%] rotate-[30deg] sm:translate-x-0 sm:rotate-0 sm:group-hover:-translate-x-[38%] sm:group-hover:-rotate-[70deg] sm:group-focus-visible:-translate-x-[38%]',
  },
  {
    li: 'self-end',
    sleeve: 'rotate-2 sm:rotate-[4deg] sm:-translate-y-4',
    record:
      '-translate-x-[26%] -rotate-[30deg] sm:translate-x-0 sm:rotate-0 sm:group-hover:translate-x-[38%] sm:group-hover:rotate-[70deg] sm:group-focus-visible:translate-x-[38%]',
  },
];

export default function Landing() {
  const albums = getAlbums();

  return (
    <main className="flex flex-1 flex-col items-center justify-center overflow-x-clip px-6 pt-[max(2.5rem,env(safe-area-inset-top))] pb-[max(3rem,env(safe-area-inset-bottom))]">
      <h1 className="sr-only">{site.name}</h1>
      <Fig className="mb-12 w-14 text-ink sm:mb-14 sm:w-20" title={null} />

      <ul className="flex w-full max-w-sm flex-col gap-10 sm:max-w-none sm:flex-row sm:items-center sm:justify-center sm:gap-[8vw]">
        {albums.map((album, i) => {
          const p = placements[i % placements.length];
          if (album.slug === FIG_DOOR) {
            return (
              <li key={album.slug} className={`${p.li} w-[62vw] max-w-72 sm:w-[min(28vw,22rem)] sm:max-w-none sm:self-auto`}>
                {/* Drawn on the wall, not put down on the table: no tilt, no shadow. The text colour is the ink. */}
                <div className="text-[#3a3a3a]">
                  <FrescoFig href={`/${album.slug}`} label={`Enter ${album.title}`} />
                </div>
              </li>
            );
          }
          return (
            <li key={album.slug} className={`${p.li} w-[62vw] max-w-72 sm:w-[min(28vw,22rem)] sm:max-w-none sm:self-auto`}>
              <Link
                href={`/${album.slug}`}
                aria-label={`Enter ${album.title}`}
                className={`group relative block outline-none transition duration-500 ease-out hover:rotate-0 hover:translate-y-0 focus-visible:rotate-0 motion-reduce:transition-none ${p.sleeve}`}
              >
                <div
                  className={`absolute inset-[3%] transition duration-700 ease-out motion-reduce:transition-none ${p.record}`}
                >
                  <Vinyl labelColor={album.labelColor} />
                </div>
                {/* Same name as the front cover in the album's CoverSpread: clicking flies this sleeve there. */}
                <ViewTransition name={coverTransitionName(album)} share="cover-fly" default="none">
                  <div className="relative shadow-[0_10px_30px_rgba(0,0,0,0.18)] transition duration-500 ease-out group-hover:scale-[1.03] group-focus-visible:outline-2 group-focus-visible:outline-offset-4 group-focus-visible:outline-ink motion-reduce:transition-none">
                    <AlbumCover album={album} size={352} preload />
                  </div>
                </ViewTransition>
              </Link>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
