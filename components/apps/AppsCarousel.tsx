'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent, MouseEvent as ReactMouseEvent } from 'react';

import type { AppEntry } from '@/data/appsData';
import { Link } from '@/components/ui';
import Image from '@/components/ui/Image';

interface Props {
  apps: AppEntry[];
}

/** How far a mouse drag must travel before it counts as a drag rather than a click. */
const DRAG_THRESHOLD = 6;

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * The home page's apps, in one row that scrolls sideways.
 * Touch and trackpads scroll natively; a mouse can drag the row or use the arrows.
 */
export default function AppsCarousel({ apps }: Props) {
  const track = useRef<HTMLUListElement>(null);
  const drag = useRef({ active: false, moved: false, startX: 0, startScroll: 0 });
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);
  const [dragging, setDragging] = useState(false);

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const frame = requestAnimationFrame(update);
    el.addEventListener('scroll', update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener('scroll', update);
      observer.disconnect();
    };
  }, [update]);

  /** Scroll by one card, so the next card lands where the current one starts. */
  const step = (direction: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector('li');
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const amount = card ? card.getBoundingClientRect().width + gap : el.clientWidth * 0.8;
    el.scrollBy({ left: direction * amount, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  };

  const onPointerDown = (e: ReactPointerEvent<HTMLUListElement>) => {
    if (e.pointerType !== 'mouse' || e.button !== 0 || !track.current) return;
    drag.current = { active: true, moved: false, startX: e.clientX, startScroll: track.current.scrollLeft };
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLUListElement>) => {
    const el = track.current;
    const d = drag.current;
    if (!d.active || !el) return;
    const dx = e.clientX - d.startX;
    if (!d.moved && Math.abs(dx) < DRAG_THRESHOLD) return;
    if (!d.moved) {
      d.moved = true;
      setDragging(true);
      el.setPointerCapture(e.pointerId);
    }
    el.scrollLeft = d.startScroll - dx;
  };

  const endDrag = (e: ReactPointerEvent<HTMLUListElement>) => {
    const el = track.current;
    const d = drag.current;
    if (!d.active) return;
    d.active = false;
    if (el?.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
    if (d.moved) {
      setDragging(false);
      // Let scroll snap settle on the nearest card once the drag ends.
      const card = el?.querySelector('li');
      if (el && card) {
        const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
        const width = card.getBoundingClientRect().width + gap;
        el.scrollTo({
          left: Math.round(el.scrollLeft / width) * width,
          behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        });
      }
    }
  };

  // A drag that ends over a card must not open it.
  const onClickCapture = (e: ReactMouseEvent<HTMLUListElement>) => {
    if (drag.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      drag.current.moved = false;
    }
  };

  const arrow =
    'border-rule text-ink hover:border-ink inline-flex h-11 w-11 items-center justify-center rounded-full border transition-[border-color,opacity] duration-150 active:translate-y-px disabled:pointer-events-none disabled:opacity-35';

  return (
    <section aria-labelledby="apps-title" aria-roledescription="carousel" className="mt-24 md:mt-32">
      <div className="flex items-baseline justify-between gap-6">
        <h2 id="apps-title" className="font-display text-3xl font-medium tracking-tight sm:text-4xl">
          Apps I’ve built
        </h2>
        <div className="flex items-center gap-6">
          <Link href="/apps" className="link-draw text-sm font-medium">
            <span data-umami-event="home-all-apps">All apps</span>
          </Link>
          <div className="hidden gap-2 md:flex">
            <button
              type="button"
              className={arrow}
              onClick={() => step(-1)}
              disabled={!canPrev}
              aria-controls="apps-track"
              aria-label="Previous apps"
            >
              <ChevronLeft size={18} strokeWidth={1.75} aria-hidden />
            </button>
            <button
              type="button"
              className={arrow}
              onClick={() => step(1)}
              disabled={!canNext}
              aria-controls="apps-track"
              aria-label="Next apps"
            >
              <ChevronRight size={18} strokeWidth={1.75} aria-hidden />
            </button>
          </div>
        </div>
      </div>
      <ul
        id="apps-track"
        ref={track}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={onClickCapture}
        onDragStart={(e) => e.preventDefault()}
        className={`-mx-5 mt-6 flex snap-x snap-mandatory scroll-px-5 [scrollbar-width:none] gap-4 overflow-x-auto overscroll-x-contain px-5 pt-2 pb-3 sm:-mx-8 sm:scroll-px-8 sm:gap-6 sm:px-8 [&::-webkit-scrollbar]:hidden ${
          dragging ? 'cursor-grabbing snap-none select-none' : 'md:cursor-grab'
        }`}
      >
        {apps.map((app, i) => (
          <li
            key={app.slug}
            aria-label={`${i + 1} of ${apps.length}`}
            aria-roledescription="slide"
            className="group w-[84%] shrink-0 snap-start sm:w-[62%] md:w-[calc((100%-1.5rem)/2.2)]"
          >
            <Link
              href={`/apps#${app.slug}`}
              draggable={false}
              className="bg-surface border-rule hover:border-ink block h-full overflow-hidden rounded-xl border transition-[transform,border-color] duration-200 hover:-translate-y-0.5"
            >
              <div className="bg-paper border-rule overflow-hidden border-b">
                <Image
                  src={app.images[0].src}
                  alt=""
                  draggable={false}
                  width={app.images[0].width}
                  height={app.images[0].height}
                  sizes="(min-width: 768px) 440px, 84vw"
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
  );
}
