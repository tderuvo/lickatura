import Link from 'next/link';

export default function NotFound() {
  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight">Not found</h1>
      <Link href="/" className="mt-6 inline-block text-sm text-muted hover:text-fg">
        Back home
      </Link>
    </div>
  );
}
