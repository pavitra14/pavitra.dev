import { slug } from 'github-slugger';

import tagData from 'app/tag-data.json';
import { genPageMetadata } from 'app/seo';

import { Link } from '@/components/ui';

export const metadata = genPageMetadata({ title: 'Tags', description: 'Things I blog about' });

export default function Page() {
  const tagCounts = tagData as Record<string, number>;
  const sortedTags = Object.keys(tagCounts).sort((a, b) => tagCounts[b] - tagCounts[a]);

  return (
    <div>
      <h1 className="font-display text-5xl leading-[1.05] font-medium tracking-tight sm:text-6xl md:text-7xl">Tags</h1>
      <ul className="border-rule divide-rule mt-10 max-w-2xl divide-y border-y">
        {sortedTags.length === 0 && <li className="py-6">No tags found.</li>}
        {sortedTags.map((t) => (
          <li key={t}>
            <Link
              href={`/tags/${slug(t)}`}
              aria-label={`View posts tagged ${t}`}
              className="hover:text-accent flex items-baseline justify-between py-4 transition-colors duration-150"
            >
              <span className="font-display text-2xl">{t}</span>
              <span className="text-muted text-sm">{tagCounts[t]}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
