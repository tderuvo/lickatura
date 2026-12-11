import { Aleo, Libre_Caslon_Text } from 'next/font/google';
import { HomeFig } from '@/components/HomeFig';
import Link from 'next/link';

/*
  NOCHE CUBANA: a black-and-white night in Havana.
  Bone on black, set like the cover: Clarendon-style slab headline (Aleo Black),
  Caslon italics and spaced caps for everything else. A cabaret programme
  for a track list.
  Everything visual for this album lives in this folder.
*/

// Headline: matches the cover's NOCHE CUBANA lettering. Use via font-[family-name:var(--font-nc-display)].
const slab = Aleo({ subsets: ['latin'], weight: '900', variable: '--font-nc-display' });
// Everything else: matches the cover's italic "The Lickatura Project." and spaced caps.
const caslon = Libre_Caslon_Text({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-nc',
});

export const viewport = { themeColor: '#0b0b0b' };

export default function NocheCubanaLayout({ children }: LayoutProps<'/noche-cubana'>) {
  return (
    <div
      className={`${slab.variable} ${caslon.variable} flex flex-1 flex-col bg-[#0b0b0b] text-[#ece6da] selection:bg-[#ece6da] selection:text-[#0b0b0b]`}
      style={{ fontFamily: 'var(--font-nc), serif' }}
    >
      <header className="flex items-center justify-between px-4 pt-[max(1rem,env(safe-area-inset-top))]">
        <HomeFig className="opacity-80 hover:opacity-100" />
        <Link href="/noche-cubana/lyrics" className="flex min-h-11 items-center px-2 text-xs tracking-[0.4em] uppercase opacity-70 hover:opacity-100">
          Lyrics
        </Link>
      </header>
      <div className="flex-1 pb-[max(4rem,env(safe-area-inset-bottom))]">{children}</div>
    </div>
  );
}
