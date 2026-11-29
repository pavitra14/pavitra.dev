import { ReactNode } from 'react';
import { CoreContent } from 'pliny/utils/contentlayer.js';
import type { Blog, Authors } from 'contentlayer/generated';

import siteMetadata from '@/data/siteMetadata';
import { BlogTags, BlogMeta, BlogNav, TableOfContents } from '@/components/blog';
import { Comments, PageTitle, ScrollTopAndComment } from '@/components/ui';

interface LayoutProps {
  content: CoreContent<Blog>;
  authorDetails: CoreContent<Authors>[];
  next?: { path: string; title: string };
  prev?: { path: string; title: string };
  children: ReactNode;
}

export default function PostLayout(props: LayoutProps) {
  const { content, next, prev, children } = props;
  const { slug, toc, date, title, tags, readingTime, type } = content;

  return (
    <>
      <ScrollTopAndComment />

      <article>
        <header className="border-rule max-w-3xl border-b pb-10">
          <PageTitle>{title}</PageTitle>
          <div className="mt-6">
            <BlogMeta date={date} slug={slug} readingTime={readingTime} />
          </div>
          <div className="mt-4">
            <BlogTags tags={tags} />
          </div>
        </header>

        <div className="grid grid-cols-1 gap-12 pt-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-8">
            <div className="prose">{children}</div>
          </div>

          <aside className="hidden lg:col-span-4 lg:block xl:col-span-3 xl:col-start-10">
            <div className="lg:sticky lg:top-10">
              <TableOfContents toc={toc} />
            </div>
          </aside>
        </div>

        <footer className="border-rule mt-16 border-t">
          <BlogNav next={next} prev={prev} />

          {siteMetadata.comments && (
            <div className="pt-6 pb-6" id="comment">
              <Comments />
            </div>
          )}
        </footer>
      </article>
    </>
  );
}
