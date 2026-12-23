import 'css/tailwind.css';
import 'css/twemoji.css';
import 'remark-github-blockquote-alert/alert.css';

import { Metadata } from 'next';
import { Newsreader, Hanken_Grotesk } from 'next/font/google';
// import { Analytics, AnalyticsConfig } from 'pliny/analytics/index.js';

import Header from '@/components/header';
import Footer from '@/components/footer';
import siteMetadata from '@/data/siteMetadata';
import { SectionContainer } from '@/components/ui';

import { ThemeProviders } from './theme-providers';
import { UmamiAnalytics } from '@/components/analytics/umami';

const FONT_NEWSREADER = Newsreader({
  subsets: ['latin'],
  display: 'swap',
  style: ['normal', 'italic'],
  variable: '--font-newsreader',
});

const FONT_HANKEN = Hanken_Grotesk({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-hanken',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteMetadata.siteUrl),
  title: {
    default: siteMetadata.title,
    template: `%s | ${siteMetadata.title}`,
  },
  description: siteMetadata.description,
  openGraph: {
    title: siteMetadata.title,
    description: siteMetadata.description,
    url: './',
    siteName: siteMetadata.title,
    images: [siteMetadata.socialBanner],
    locale: 'en_US',
    type: 'website',
  },
  alternates: {
    canonical: './',
    types: {
      'application/rss+xml': `${siteMetadata.siteUrl}/feed.xml`,
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  twitter: {
    title: siteMetadata.title,
    card: 'summary_large_image',
    images: [siteMetadata.socialBanner],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const basePath = process.env.BASE_PATH || '';

  return (
    <html
      lang={siteMetadata.language}
      className={`${FONT_NEWSREADER.variable} ${FONT_HANKEN.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <link rel="icon" href={`${basePath}/favicon.ico`} sizes="48x48" />
      <link rel="icon" type="image/svg+xml" href={`${basePath}/static/favicons/favicon.svg`} />
      <link rel="icon" type="image/png" sizes="32x32" href={`${basePath}/static/favicons/icon-32.png`} />
      <link rel="icon" type="image/png" sizes="16x16" href={`${basePath}/static/favicons/icon-16.png`} />
      <link rel="apple-touch-icon" sizes="180x180" href={`${basePath}/static/favicons/apple-touch-icon.png`} />
      <link rel="manifest" href={`${basePath}/static/favicons/site.webmanifest`} />
      <meta name="theme-color" media="(prefers-color-scheme: light)" content="#f6f2e9" />
      <meta name="theme-color" media="(prefers-color-scheme: dark)" content="#15130f" />
      <link rel="alternate" type="application/rss+xml" href={`${basePath}/feed.xml`} />
      <body className="bg-paper text-ink antialiased">
        <ThemeProviders>
          {/* <Analytics analyticsConfig={siteMetadata.analytics as AnalyticsConfig} /> */}
          <UmamiAnalytics websiteId={siteMetadata.analytics?.umamiAnalytics?.umamiWebsiteId} />
          <SectionContainer>
            <a
              href="#main"
              className="bg-accent text-accent-ink sr-only z-80 rounded px-3 py-2 focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
            >
              Skip to content
            </a>
            <Header />
            <main id="main" className="mt-12 mb-auto md:mt-16 print:m-0">
              {children}
            </main>
            <Footer />
          </SectionContainer>
        </ThemeProviders>
      </body>
    </html>
  );
}
