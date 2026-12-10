import Link from 'next/link';
import { site } from '@/content/site';

export function SiteHeader() {
  return (
    <header className="border-b border-line">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-5">
        <Link href="/" className="text-sm font-semibold uppercase tracking-[0.2em]">
          {site.name}
        </Link>
        <nav className="flex gap-6 text-sm text-muted">
          {site.nav.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-fg">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
