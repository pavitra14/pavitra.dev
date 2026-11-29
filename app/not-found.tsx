import { Link } from '@/components/ui';

export default function NotFound() {
  return (
    <div className="max-w-2xl py-12 md:py-20">
      <p className="text-muted text-sm">Error 404</p>
      <h1 className="font-display mt-3 text-5xl leading-[1.05] font-medium tracking-tight text-balance sm:text-6xl">
        This page isn’t here.
      </h1>
      <p className="text-muted mt-6 text-lg leading-relaxed">It may have moved, or the link was mistyped.</p>
      <Link
        href="/"
        className="bg-ink text-paper mt-8 inline-flex rounded-full px-5 py-3 text-sm font-medium transition-[transform,opacity] duration-150 hover:opacity-85 active:translate-y-px"
      >
        Back to the homepage
      </Link>
    </div>
  );
}
