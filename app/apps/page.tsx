import { genPageMetadata } from 'app/seo';

import { getApps } from '@/data/appsData';
import AppCard from '@/components/apps/AppCard';

export const metadata = genPageMetadata({
  title: 'Apps',
  description:
    'Apps built by Pavitra Behre: Engram, a local-first second brain for Android, DiskTidy, a disk cleanup menu bar app for Mac, and Invoice Ninja MCP, which lets Claude manage a self-hosted Invoice Ninja.',
});

// Re-render on the server at most once an hour so Engram's version stays current.
export const revalidate = 3600;

export default async function AppsPage() {
  const apps = await getApps();

  return (
    <div>
      <header className="max-w-3xl">
        <h1 className="font-display text-5xl leading-[1.05] font-medium tracking-tight text-balance sm:text-6xl md:text-7xl">
          Apps I’ve built
        </h1>
        <p className="text-muted mt-6 max-w-xl text-lg leading-relaxed">
          Three free things I made because I wanted them.
        </p>
      </header>

      <div className="mt-12 space-y-10 md:mt-16">
        {apps.map((app, i) => (
          <AppCard key={app.slug} app={app} index={i} priority={i === 0} />
        ))}
      </div>
    </div>
  );
}
