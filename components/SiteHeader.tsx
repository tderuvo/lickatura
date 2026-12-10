import Link from 'next/link';
import { site } from '@/content/site';

// Mobile: name on top, menu as a full-width row beneath it.
// sm and up: name left, menu right.
export function SiteHeader() {
  return (
    <header className="border-b border-line pt-[env(safe-area-inset-top)]">
      <div className="mx-auto flex max-w-4xl flex-col gap-1 px-5 pt-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-5">
        <Link
          href="/"
          className="flex min-h-11 items-center self-start text-sm font-semibold uppercase tracking-[0.2em]"
        >
          {site.name}
        </Link>
        <nav className="-mx-3 flex text-sm text-muted sm:mx-0 sm:gap-2">
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex min-h-11 flex-1 items-center justify-center px-3 hover:text-fg sm:flex-none"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
