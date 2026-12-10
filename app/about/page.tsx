import type { Metadata } from 'next';
import { site } from '@/content/site';

export const metadata: Metadata = { title: 'About' };

export default function AboutPage() {
  return (
    <div className="max-w-prose">
      <h1 className="text-3xl font-semibold tracking-tight">About</h1>
      <p className="mt-6 leading-relaxed">
        {site.name} is a solo recording project. Each release is a full album.
      </p>
    </div>
  );
}
