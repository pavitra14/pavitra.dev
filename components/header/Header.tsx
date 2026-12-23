'use client';

import clsx from 'clsx';
import { usePathname } from 'next/navigation';

import siteMetadata from '@/data/siteMetadata';
import headerNavLinks from '@/data/headerNavLinks';

import Link from '@/components/ui/Link';
import { LogoMark, LogoWordmark } from '@/components/ui/Logo';

import MobileNav from './MobileNav';
import ThemeSwitch from './ThemeSwitch';

const Header = () => {
  const pathname = usePathname();

  return (
    <header className="border-rule relative flex items-center justify-between border-b py-5 print:hidden">
      <Link href="/" aria-label={`${siteMetadata.fullName}, home`} className="flex items-center gap-3">
        <LogoMark className="h-8 w-8 shrink-0" />
        <LogoWordmark className="h-[1.125rem] w-auto" />
      </Link>

      <div className="flex items-center gap-1 sm:gap-6">
        <nav aria-label="Primary" className="hidden items-center gap-6 sm:flex">
          {headerNavLinks.map((link) => {
            const active = pathname.startsWith(link.href);
            return (
              <Link
                key={link.title}
                href={link.href}
                aria-current={active ? 'page' : undefined}
                className={clsx(
                  'link-draw py-1 text-[0.9375rem]',
                  active ? 'text-ink font-medium' : 'text-muted hover:text-ink'
                )}
              >
                <span data-umami-event={`nav-${link.title.toLowerCase()}`}>{link.title}</span>
              </Link>
            );
          })}
        </nav>
        <ThemeSwitch />
        <MobileNav />
      </div>
    </header>
  );
};

export default Header;
