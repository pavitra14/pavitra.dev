'use client';

import { useState, useEffect } from 'react';
import { clsx } from 'clsx';

import { Link } from '@/components/ui';

type TocItem = {
  value: string;
  url: string;
  depth: number;
};

interface TableOfContentsProps {
  toc: TocItem[];
  className?: string;
}

const TableOfContents = (props: TableOfContentsProps) => {
  const { toc, className } = props;
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveId(`#${entry.target.id}`);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, {
      rootMargin: '0px 0px -80% 0px',
      threshold: 0.1,
    });

    toc.forEach(({ url }) => {
      const element = document.querySelector(url);

      if (element) {
        observer.observe(element);
      }
    });

    return () => {
      toc.forEach(({ url }) => {
        const element = document.querySelector(url);

        if (element) {
          observer.unobserve(element);
        }
      });
    };
  }, [toc]);

  return (
    <nav aria-label="Table of contents">
      <p className="text-muted mb-3 text-sm">On this page</p>
      <ul className="border-rule flex flex-col border-l text-sm">
        {toc.map(({ value, depth, url }) => (
          <li
            key={url}
            className={clsx('-ml-px border-l py-1.5 leading-snug transition-colors duration-150', {
              'text-muted hover:text-ink border-transparent': activeId !== url,
              'text-accent border-accent': activeId === url,
            })}
            style={{ paddingLeft: 12 + (depth - 2) * 12 }}
          >
            <Link href={url}>{value}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default TableOfContents;
