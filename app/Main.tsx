import { ArrowRight } from 'lucide-react';
import { formatDate } from 'pliny/utils/formatDate.js';

import siteMetadata from '@/data/siteMetadata';
import apps from '@/data/appsData';
import { Tag, Link } from '@/components/ui';
import Image from '@/components/ui/Image';

const MAX_DISPLAY = 5;

export default function Home({ posts }) {
  return (
    <div>
      {/* Intro */}
      <section aria-labelledby="intro-title" className="grid grid-cols-1 items-center gap-10 md:grid-cols-12">
        <div className="md:col-span-8">
          <h1
            id="intro-title"
            className="font-display text-5xl leading-[1.05] font-medium tracking-tight text-balance sm:text-6xl md:text-7xl"
          >
            I build systems and small apps.
          </h1>
          <p className="text-muted mt-6 max-w-xl text-lg leading-relaxed">
            I’m {siteMetadata.fullName}, an Amazon engineer in Bengaluru, writing about what I build.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
            <Link
              href="/apps"
              className="bg-ink text-paper inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-[transform,opacity] duration-150 hover:opacity-85 active:translate-y-px"
            >
              <span data-umami-event="home-apps">See my apps</span>
              <ArrowRight size={16} strokeWidth={1.75} aria-hidden />
            </Link>
            <Link href="/blog" className="link-draw py-2 text-sm font-medium">
              <span data-umami-event="home-blog">Read the blog</span>
            </Link>
          </div>
        </div>
        <div className="md:col-span-4 md:justify-self-end">
          <Image
            src="/static/images/avatar.jpg"
            alt={siteMetadata.fullName}
            width={320}
            height={320}
            loading="eager"
            sizes="(min-width: 768px) 280px, 200px"
            className="border-rule h-52 w-52 rounded-full border md:h-64 md:w-64"
          />
        </div>
      </section>

      {/* Apps */}
      <section aria-labelledby="apps-title" className="mt-24 md:mt-32">
        <div className="flex items-baseline justify-between gap-6">
          <h2 id="apps-title" className="font-display text-3xl font-medium tracking-tight sm:text-4xl">
            Apps I’ve built
          </h2>
          <Link href="/apps" className="link-draw text-sm font-medium">
            <span data-umami-event="home-all-apps">All apps</span>
          </Link>
        </div>
        <ul className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {apps.map((app) => (
            <li key={app.slug} className="group">
              <Link
                href={`/apps#${app.slug}`}
                className="bg-surface border-rule hover:border-ink block h-full overflow-hidden rounded-xl border transition-[transform,border-color] duration-200 hover:-translate-y-0.5"
              >
                <div className="bg-paper border-rule overflow-hidden border-b">
                  <Image
                    src={app.images[0].src}
                    alt=""
                    width={app.images[0].width}
                    height={app.images[0].height}
                    sizes="(min-width: 768px) 480px, 100vw"
                    className="aspect-[16/10] [&_img]:h-full [&_img]:w-full [&_img]:object-cover [&_img]:object-top"
                    style={{ width: '100%' }}
                  />
                </div>
                <div className="p-6">
                  <p className="text-muted text-sm">
                    {app.platform}, {app.price.toLowerCase()}
                  </p>
                  <h3 className="font-display mt-1 text-3xl font-medium tracking-tight">{app.name}</h3>
                  <p className="text-muted mt-2 leading-relaxed">{app.tagline}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Recent writing */}
      <section aria-labelledby="posts-title" className="mt-24 md:mt-32">
        <div className="flex items-baseline justify-between gap-6">
          <h2 id="posts-title" className="font-display text-3xl font-medium tracking-tight sm:text-4xl">
            Recent writing
          </h2>
          {posts.length > MAX_DISPLAY && (
            <Link href="/blog" className="link-draw text-sm font-medium">
              <span data-umami-event="home-all-posts">All posts</span>
            </Link>
          )}
        </div>
        <ul className="border-rule divide-rule mt-8 divide-y border-y">
          {!posts.length && <li className="py-6">No posts found.</li>}
          {posts.slice(0, MAX_DISPLAY).map((post) => {
            const { slug, date, title, summary, tags } = post;
            return (
              <li key={slug} className="group grid grid-cols-1 gap-2 py-7 md:grid-cols-12 md:gap-8">
                <time dateTime={date} className="text-muted text-sm md:col-span-3 md:pt-2">
                  {formatDate(date, siteMetadata.locale)}
                </time>
                <div className="md:col-span-9">
                  <h3 className="font-display text-2xl leading-snug font-medium tracking-tight text-balance sm:text-3xl">
                    <Link href={`/blog/${slug}`} className="group-hover:text-accent transition-colors duration-150">
                      {title}
                    </Link>
                  </h3>
                  <p className="text-muted mt-2 line-clamp-2 max-w-2xl leading-relaxed">{summary}</p>
                  <div className="mt-3 flex flex-wrap">
                    {tags.map((tag) => (
                      <Tag key={tag} text={tag} />
                    ))}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
