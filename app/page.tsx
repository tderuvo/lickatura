import { Fraunces } from 'next/font/google';
import Image from 'next/image';
import Link from 'next/link';
import { ViewTransition } from 'react';
import { AlbumCover } from '@/components/AlbumCover';
import { coverTransitionName } from '@/components/CoverSpread';
import { Fig } from '@/components/Fig';
import { FrescoFig } from '@/components/FrescoFig';
import { Vinyl } from '@/components/Vinyl';
import { elsewhere } from '@/content/elsewhere';
import { site } from '@/content/site';
import { getAlbums } from '@/lib/albums';

/*
  The front door: white paper, the fig, and the albums as objects on a table.
  Sleeves sit at a slight tilt, as if just put down. On phones they zigzag
  down the page with the record already peeking out; on laptops they sit
  side by side and the record rolls out of the sleeve on hover.
  Clicking a sleeve opens the album: see components/CoverSpread.tsx.
*/

// The house lettering: Fraunces with its SOFT and WONK axes turned up, round,
// juicy and a little cheeky, like the fig. Only the landing page uses it.
const fraunces = Fraunces({ subsets: ['latin'], style: ['normal', 'italic'], axes: ['SOFT', 'WONK', 'opsz'], variable: '--font-house' });
const juicy = { fontFamily: 'var(--font-house)', fontVariationSettings: "'SOFT' 100, 'WONK' 1" };

// This album has no sleeve on the table: a fig is sketched on the wall in its
// place, and only the fig's core opens it (components/FrescoFig.tsx).
const FIG_DOOR = 'off-the-menu';

// Per-position "how it was put down": the sleeve's tilt (record tilts with it)
// and where the record sits. Cycles if there are more objects on the table.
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
  {
    li: 'self-start',
    sleeve: '-rotate-2 sm:-rotate-[3deg] sm:translate-y-3',
    record:
      'translate-x-[26%] rotate-[30deg] sm:translate-x-0 sm:rotate-0 sm:group-hover:translate-x-[38%] sm:group-hover:rotate-[70deg] sm:group-focus-visible:translate-x-[38%]',
  },
];

// Width of each object on the table: three across on laptops, zigzagging down on phones.
const slot = 'w-[62vw] max-w-72 sm:w-[min(24vw,20rem)] sm:max-w-none sm:self-auto';

export default function Landing() {
  const albums = getAlbums();

  return (
    <main className={`${fraunces.variable} flex flex-1 flex-col overflow-x-clip`}>
      {/* First screen: the fig, the name, the albums. */}
      <section className="flex min-h-svh flex-col items-center justify-center px-6 pt-[max(2.5rem,env(safe-area-inset-top))] pb-12">
        <Fig className="w-12 text-ink sm:w-16" title={null} />
        <h1 className="mt-4 mb-12 flex flex-col items-center text-ink sm:mb-14" style={juicy}>
          <span className="text-lg italic leading-none sm:text-xl">the</span>
          <span className="text-6xl font-semibold italic leading-[0.95] tracking-[-0.01em] sm:text-7xl">Lickatura</span>
          <span className="mt-2 text-xs font-medium tracking-[0.5em] uppercase sm:text-sm">Project</span>
        </h1>

        <ul className="flex w-full max-w-sm flex-col gap-10 sm:max-w-none sm:flex-row sm:items-center sm:justify-center sm:gap-[5vw]">
          {albums.map((album, i) => {
            const p = placements[i % placements.length];
            if (album.slug === FIG_DOOR) {
              return (
                <li key={album.slug} className={`${p.li} ${slot}`}>
                  {/* Drawn on the wall, not put down on the table: no tilt, no shadow. The text colour is the ink. */}
                  <div className="text-[#3a3a3a]">
                    <FrescoFig href={`/${album.slug}`} label={`Enter ${album.title}`} />
                  </div>
                </li>
              );
            }
            return (
              <li key={album.slug} className={`${p.li} ${slot}`}>
                <Link
                  href={`/${album.slug}`}
                  aria-label={`Enter ${album.title}`}
                  className={`group relative block outline-none transition duration-500 ease-out hover:rotate-0 hover:translate-y-0 focus-visible:rotate-0 motion-reduce:transition-none ${p.sleeve}`}
                >
                  <div className={`absolute inset-[3%] transition duration-700 ease-out motion-reduce:transition-none ${p.record}`}>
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
          {/* Albums from outside the project, on their own sites: they open in a new tab. */}
          {elsewhere.map((a, j) => {
            const p = placements[(albums.length + j) % placements.length];
            return (
              <li key={a.slug} className={`${p.li} ${slot}`}>
                <a
                  href={a.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${a.title} by ${a.artist} (opens in a new tab)`}
                  className={`group relative block outline-none transition duration-500 ease-out hover:rotate-0 hover:translate-y-0 focus-visible:rotate-0 motion-reduce:transition-none ${p.sleeve}`}
                >
                  <div className={`absolute inset-[3%] transition duration-700 ease-out motion-reduce:transition-none ${p.record}`}>
                    <Vinyl labelColor={a.labelColor} />
                  </div>
                  <div className="relative shadow-[0_10px_30px_rgba(0,0,0,0.18)] transition duration-500 ease-out group-hover:scale-[1.03] group-focus-visible:outline-2 group-focus-visible:outline-offset-4 group-focus-visible:outline-ink motion-reduce:transition-none">
                    <Image
                      src={a.cover}
                      alt={`${a.title} cover`}
                      width={352}
                      height={352}
                      sizes="(min-width: 640px) 320px, 62vw"
                      className="aspect-square w-full object-cover"
                    />
                  </div>
                </a>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Below the fold: what this is. Words live in content/site.ts. */}
      <section
        aria-label="About"
        className="mx-auto flex max-w-xl flex-col items-center px-6 pt-8 pb-[max(6rem,env(safe-area-inset-bottom))] text-center text-ink"
      >
        <span aria-hidden className="mb-10 h-px w-16 bg-ink/25" />
        {site.about.map((p, i) => (
          <p
            key={i}
            className={`text-balance ${i === 0 ? 'text-3xl leading-snug italic sm:text-4xl' : 'mt-6 text-lg leading-relaxed opacity-75 sm:text-xl'}`}
            style={juicy}
          >
            {p}
          </p>
        ))}
      </section>
    </main>
  );
}
