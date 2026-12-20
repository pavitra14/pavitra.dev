import { ArrowUpRight } from 'lucide-react';

import Image from '@/components/ui/Image';
import Link from '@/components/ui/Link';
import type { AppEntry } from '@/data/appsData';

const AppCard = ({ app, index, priority = false }: { app: AppEntry; index: number; priority?: boolean }) => {
  const [hero, second] = app.images;
  const primary = app.links.find((l) => l.primary);
  const secondary = app.links.filter((l) => !l.primary);

  return (
    <article
      id={app.slug}
      aria-labelledby={`${app.slug}-title`}
      className="bg-surface border-rule scroll-mt-8 overflow-hidden rounded-xl border"
    >
      <div className="grid grid-cols-1 gap-0 lg:grid-cols-12">
        <div className="flex flex-col p-6 sm:p-10 lg:col-span-5">
          <p className="text-muted text-sm">
            {String(index + 1).padStart(2, '0')} · {app.platform}
          </p>
          <h2 id={`${app.slug}-title`} className="font-display mt-3 text-5xl font-medium tracking-tight sm:text-6xl">
            {app.name}
          </h2>
          <p className="font-display mt-3 text-xl leading-snug text-balance">{app.tagline}</p>
          <p className="text-muted mt-5 leading-relaxed">{app.overview}</p>

          <dl className="border-rule mt-6 grid grid-cols-2 gap-4 border-y py-4 text-sm">
            <div>
              <dt className="text-muted">Status</dt>
              <dd className="mt-0.5 font-medium">{app.status}</dd>
            </div>
            <div>
              <dt className="text-muted">Price</dt>
              <dd className="mt-0.5 font-medium">{app.price}</dd>
            </div>
          </dl>

          <ul className="mt-6 space-y-3 text-[0.9375rem] leading-relaxed">
            {app.highlights.map((h) => (
              <li
                key={h}
                className="before:bg-accent relative pl-5 before:absolute before:top-[0.7em] before:left-0 before:h-px before:w-3"
              >
                {h}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            {primary && (
              <Link
                href={primary.href}
                className="bg-ink text-paper inline-flex items-center gap-1.5 rounded-full px-5 py-3 text-sm font-medium transition-[transform,opacity] duration-150 hover:opacity-85 active:translate-y-px"
              >
                <span data-umami-event={`app-${app.slug}-primary`}>{primary.label}</span>
                <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden />
              </Link>
            )}
            {app.story && (
              <Link href={app.story.href} className="link-draw py-2 text-sm font-medium">
                <span data-umami-event={`app-${app.slug}-story`}>{app.story.label}</span>
              </Link>
            )}
          </div>

          <ul className="text-muted mt-6 flex flex-wrap gap-x-5 gap-y-1 text-sm">
            {secondary.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="link-draw hover:text-ink py-1">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-rule bg-paper grid content-start gap-4 border-t p-4 sm:p-6 lg:col-span-7 lg:border-t-0 lg:border-l">
          <Image
            src={hero.src}
            alt={hero.alt}
            width={hero.width}
            height={hero.height}
            sizes="(min-width: 1024px) 560px, 100vw"
            loading={priority ? 'eager' : 'lazy'}
            className="border-rule rounded-lg border"
            style={{ width: '100%', height: 'auto' }}
          />
          {second && (
            <Image
              src={second.src}
              alt={second.alt}
              width={second.width}
              height={second.height}
              sizes="(min-width: 1024px) 560px, 100vw"
              className="border-rule rounded-lg border"
              style={{ width: '100%', height: 'auto' }}
            />
          )}
        </div>
      </div>
    </article>
  );
};

export default AppCard;
