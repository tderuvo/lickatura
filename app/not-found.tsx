import Link from 'next/link';
import { Fig } from '@/components/Fig';

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 px-6 text-center">
      <Fig className="w-14" title={null} />
      <p className="text-sm">Nothing here.</p>
      <Link href="/" className="text-sm underline underline-offset-4">
        Back to the albums
      </Link>
    </main>
  );
}
