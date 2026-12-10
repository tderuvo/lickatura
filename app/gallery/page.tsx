import type { Metadata } from 'next';
import Image from 'next/image';
import { photos } from '@/content/gallery';

export const metadata: Metadata = { title: 'Gallery' };

export default function GalleryPage() {
  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight">Gallery</h1>
      {photos.length === 0 ? (
        <p className="mt-10 text-muted">Photos coming soon.</p>
      ) : (
        <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {photos.map((p) => (
            <li key={p.src}>
              <figure>
                <Image
                  src={p.src}
                  alt={p.alt}
                  width={p.width}
                  height={p.height}
                  sizes="(min-width: 640px) 33vw, 50vw"
                  className="aspect-square w-full object-cover"
                />
                {p.caption && <figcaption className="mt-2 text-xs text-muted">{p.caption}</figcaption>}
              </figure>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
