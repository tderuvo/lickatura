import { site } from '@/content/site';

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-4xl px-6 py-6 text-xs text-muted">{site.name}</div>
    </footer>
  );
}
