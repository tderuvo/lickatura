import { Archivo, Archivo_Black } from 'next/font/google';
import { HomeFig } from '@/components/HomeFig';
import { LyricsLink } from '@/components/LyricsLink';

/*
  OFF THE MENU: a hot summer night at the corner bar.
  Cream on burnt orange, heavy block letters, the track list as a menu.
  Everything visual for this album lives in this folder.
*/

const display = Archivo_Black({ subsets: ['latin'], weight: '400', variable: '--font-otm-display' });
const body = Archivo({ subsets: ['latin'], variable: '--font-otm' });

export const viewport = { themeColor: '#e4561a' };

export default function OffTheMenuLayout({ children }: LayoutProps<'/off-the-menu'>) {
  return (
    <div
      className={`${display.variable} ${body.variable} flex flex-1 flex-col bg-[#e4561a] text-[#fff1dc] selection:bg-[#2a0e04] selection:text-[#fff1dc]`}
      style={{ fontFamily: 'var(--font-otm), sans-serif' }}
    >
      <header className="flex items-center justify-between px-4 pt-[max(1rem,env(safe-area-inset-top))]">
        <HomeFig className="hover:text-[#2a0e04]" />
        <LyricsLink href="/off-the-menu/lyrics" label="Off The Menu lyrics" className="hover:text-[#2a0e04]" />
      </header>
      <div className="flex-1 pb-[max(4rem,env(safe-area-inset-bottom))]">{children}</div>
    </div>
  );
}
