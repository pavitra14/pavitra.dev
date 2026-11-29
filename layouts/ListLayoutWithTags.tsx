'use client';

import { slug } from 'github-slugger';
import tagData from 'app/tag-data.json';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';
import { formatDate } from 'pliny/utils/formatDate.js';
import { CoreContent } from 'pliny/utils/contentlayer.js';
import type { Blog } from 'contentlayer/generated';

import { Link, Tag } from '@/components/ui';
import siteMetadata from '@/data/siteMetadata';

interface PaginationProps {
  totalPages: number;
  currentPage: number;
}

interface ListLayoutProps {
  posts: CoreContent<Blog>[];
  title: string;
  initialDisplayPosts?: CoreContent<Blog>[];
  pagination?: PaginationProps;
}

function Pagination({ totalPages, currentPage }: PaginationProps) {
  const pathname = usePathname();
  const basePath = pathname.split('/')[1];
  const prevPage = currentPage - 1 > 0;
  const nextPage = currentPage + 1 <= totalPages;

  return (
    <nav aria-label="Pagination" className="flex items-center justify-between pt-8 text-sm">
      {prevPage ? (
        <Link
          href={currentPage - 1 === 1 ? `/${basePath}/` : `/${basePath}/page/${currentPage - 1}`}
          rel="prev"
          className="link-draw py-2 font-medium"
        >
          Newer posts
        </Link>
      ) : (
        <span />
      )}
      <span className="text-muted">
        Page {currentPage} of {totalPages}
      </span>
      {nextPage ? (
        <Link href={`/${basePath}/page/${currentPage + 1}`} rel="next" className="link-draw py-2 font-medium">
          Older posts
        </Link>
      ) : (
        <span />
      )}
    </nav>
  );
}

export default function ListLayoutWithTags({ posts, title, initialDisplayPosts = [], pagination }: ListLayoutProps) {
  const pathname = usePathname();
  const tagCounts = tagData as Record<string, number>;
  const sortedTags = Object.keys(tagCounts).sort((a, b) => tagCounts[b] - tagCounts[a]);
  const activeTag = pathname.startsWith('/tags/') ? decodeURI(pathname.split('/tags/')[1]) : null;
  const [searchValue, setSearchValue] = useState('');
  const filteredBlogPosts = posts.filter((post) => {
    const searchContent = post.title + post.summary + post.tags?.join(' ');
    return searchContent.toLowerCase().includes(searchValue.toLowerCase());
  });
  // If initialDisplayPosts exist, display it if no searchValue is specified
  const displayPosts = initialDisplayPosts.length > 0 && !searchValue ? initialDisplayPosts : filteredBlogPosts;

  return (
    <div>
      <header>
        <h1 className="font-display text-5xl leading-[1.05] font-medium tracking-tight text-balance sm:text-6xl md:text-7xl">
          {title}
        </h1>

        <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <nav aria-label="Filter by tag" className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
            <Link
              href="/blog"
              aria-current={!activeTag ? 'page' : undefined}
              className={clsx('py-1.5', !activeTag ? 'text-accent font-medium' : 'text-muted hover:text-ink')}
            >
              All
            </Link>
            {sortedTags.map((t) => (
              <Link
                key={t}
                href={`/tags/${slug(t)}`}
                aria-current={activeTag === slug(t) ? 'page' : undefined}
                aria-label={`View posts tagged ${t}`}
                className={clsx(
                  'py-1.5',
                  activeTag === slug(t) ? 'text-accent font-medium' : 'text-muted hover:text-ink'
                )}
              >
                {t} <span className="opacity-60">{tagCounts[t]}</span>
              </Link>
            ))}
          </nav>
          <label className="block md:w-64">
            <span className="sr-only">Search articles</span>
            <input
              type="search"
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder="Search articles"
              className="border-rule bg-surface placeholder:text-muted focus:border-ink focus:ring-accent block w-full rounded-full border px-4 py-2.5 text-sm"
            />
          </label>
        </div>
      </header>

      <ul className="border-rule divide-rule mt-10 divide-y border-y">
        {!filteredBlogPosts.length && <li className="py-8">No posts found.</li>}
        {displayPosts.map((post) => {
          const { path, date, title, summary, tags } = post;
          return (
            <li key={path} className="group grid grid-cols-1 gap-2 py-8 md:grid-cols-12 md:gap-8">
              <time dateTime={date} suppressHydrationWarning className="text-muted text-sm md:col-span-3 md:pt-2">
                {formatDate(date, siteMetadata.locale)}
              </time>
              <article className="md:col-span-9">
                <h2 className="font-display text-2xl leading-snug font-medium tracking-tight text-balance sm:text-3xl">
                  <Link href={`/${path}`} className="group-hover:text-accent transition-colors duration-150">
                    {title}
                  </Link>
                </h2>
                <p className="text-muted mt-2 line-clamp-3 max-w-2xl leading-relaxed">{summary}</p>
                <div className="mt-3 flex flex-wrap">
                  {tags?.map((tag) => (
                    <Tag key={tag} text={tag} />
                  ))}
                </div>
              </article>
            </li>
          );
        })}
      </ul>

      {pagination && pagination.totalPages > 1 && !searchValue && (
        <Pagination currentPage={pagination.currentPage} totalPages={pagination.totalPages} />
      )}
    </div>
  );
}
