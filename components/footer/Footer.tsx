import siteMetadata from '@/data/siteMetadata';
import Link from '@/components/ui/Link';

const links = [
  { href: siteMetadata.github, label: 'GitHub' },
  { href: siteMetadata.linkedin, label: 'LinkedIn' },
  { href: `mailto:${siteMetadata.email}`, label: 'Email' },
  { href: '/feed.xml', label: 'RSS' },
  { href: siteMetadata.analyticsURL, label: 'Analytics' },
];

export default function Footer() {
  return (
    <footer className="border-rule text-muted mt-24 flex flex-col gap-6 border-t py-8 text-sm md:flex-row md:items-center md:justify-between print:hidden">
      <p>
        © {new Date().getFullYear()} {siteMetadata.fullName}. Built with Next.js and Tailwind.{' '}
        <Link href={siteMetadata.siteRepo} className="link-draw text-ink">
          <span data-umami-event="view-source">Source</span>
        </Link>
      </p>
      <ul className="flex flex-wrap gap-x-6 gap-y-2">
        {links.map((l) => (
          <li key={l.label}>
            <Link href={l.href} className="link-draw hover:text-ink py-1">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </footer>
  );
}
