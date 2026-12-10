import { Bodoni_Moda } from 'next/font/google';
import { HomeFig } from '@/components/HomeFig';

/*
  NOCHE CUBANA: a black-and-white night in Havana.
  Bone on black, Bodoni italics, a cabaret programme for a track list.
  Everything visual for this album lives in this folder.
*/

const bodoni = Bodoni_Moda({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-nc',
});

export const viewport = { themeColor: '#0b0b0b' };

export default function NocheCubanaLayout({ children }: LayoutProps<'/noche-cubana'>) {
  return (
    <div
      className={`${bodoni.variable} flex flex-1 flex-col bg-[#0b0b0b] text-[#ece6da] selection:bg-[#ece6da] selection:text-[#0b0b0b]`}
      style={{ fontFamily: 'var(--font-nc), serif' }}
    >
      <header className="px-4 pt-[max(1rem,env(safe-area-inset-top))]">
        <HomeFig className="opacity-80 hover:opacity-100" />
      </header>
      <div className="flex-1 pb-[max(4rem,env(safe-area-inset-bottom))]">{children}</div>
    </div>
  );
}
