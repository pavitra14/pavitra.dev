export interface AppLink {
  label: string;
  href: string;
  /** Primary links render as the filled action on the card. */
  primary?: boolean;
}

export interface AppImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface AppEntry {
  slug: string;
  name: string;
  tagline: string;
  platform: string;
  status: string;
  /** GitHub repo (owner/name) whose latest release supplies the live version and download link. */
  releaseRepo?: string;
  price: string;
  overview: string;
  highlights: string[];
  images: AppImage[];
  links: AppLink[];
  /** Optional link to a post about the app. */
  story?: { href: string; label: string };
}

const apps: AppEntry[] = [
  {
    slug: 'engram',
    name: 'Engram',
    tagline: 'A second brain that stays on your phone.',
    platform: 'Android 7+',
    // No version is written here: the Apps page reads the latest GitHub release.
    status: 'Beta',
    releaseRepo: 'pavitra14/engram',
    price: 'Free',
    overview:
      'Catch a thought in one step by sharing, talking or typing. Engram links related notes into groups named from your own words, brings an older thought back each day, and keeps everything on the device: no account, no ads, no analytics.',
    highlights: [
      'Share, voice or one typed line; widget and Quick Settings tile for capture from anywhere',
      'Notes sort themselves into groups, optionally by meaning with an on-device model',
      'Daily resurfacing, weekly review, and reminders from plain text like "call mum tomorrow 6pm"',
    ],
    images: [
      {
        src: '/static/images/blogs/engram/capture-sort.webp',
        alt: 'Engram: sharing into the app, the Today screen and the map of groups',
        width: 1828,
        height: 1312,
      },
      {
        src: '/static/images/blogs/engram/remember.webp',
        alt: 'Engram: to-dos with reminders and a single thought in the black theme',
        width: 1240,
        height: 1312,
      },
    ],
    links: [
      { label: 'Visit engrm.app', href: 'https://engrm.app', primary: true },
      { label: 'Download from GitHub', href: 'https://github.com/pavitra14/engram/releases/latest' },
      { label: 'Report an issue', href: 'https://github.com/pavitra14/engram/issues/new' },
      { label: 'Email', href: 'mailto:contact@engrm.app' },
    ],
    story: { href: '/blog/building-engram', label: 'Read why I built it' },
  },
  {
    slug: 'disktidy',
    name: 'DiskTidy',
    tagline: 'See where your Mac’s space went, and what is safe to clear.',
    platform: 'macOS 15+, menu bar',
    status: 'Open source, build from source',
    price: 'Free',
    overview:
      'A fast map of every folder plus a ranked list of things you can clear, each with the exact command and an honest Safe, Review or Careful label. It suggests and you decide: removals go to the Trash with Undo, and nothing leaves your Mac.',
    highlights: [
      '39 known space hogs: Xcode, Homebrew, npm, Docker, Ollama models, stale node_modules',
      'Explorer and treemap of any folder or drive, plus growth tracking between scans',
      'A weekly check-in from the menu bar, duplicate and large-file finders, and a JSON command line tool',
    ],
    images: [
      {
        src: '/static/images/blogs/disktidy/cleanup.jpg',
        alt: 'DiskTidy Cleanup screen: a storage bar and a ranked list of things you can clear',
        width: 1600,
        height: 1076,
      },
      {
        src: '/static/images/blogs/disktidy/treemap.jpg',
        alt: 'DiskTidy treemap: folders drawn as tiles sized by disk usage',
        width: 1600,
        height: 1076,
      },
    ],
    links: [
      { label: 'Visit the website', href: 'https://pavitra14.github.io/DiskTidy/', primary: true },
      { label: 'Source on GitHub', href: 'https://github.com/pavitra14/DiskTidy' },
      { label: 'Report an issue', href: 'https://github.com/pavitra14/DiskTidy/issues/new' },
      { label: 'Add a cleanup rule', href: 'https://github.com/pavitra14/DiskTidy/blob/main/docs/RULES.md' },
    ],
    story: { href: '/blog/building-disktidy', label: 'Read how I built it' },
  },
  {
    slug: 'invoiceninja-mcp',
    name: 'Invoice Ninja MCP',
    tagline: 'Run your freelance books by talking to Claude.',
    platform: 'Self-hosted, Docker',
    // The status shows the newest GitHub release once one is published.
    status: 'Open source',
    releaseRepo: 'pavitra14/invoiceninja-mcp',
    price: 'Free',
    overview:
      'An MCP server that connects Claude, or any MCP client, to your own Invoice Ninja. I built it to keep track of my freelance clients, projects, iterations, quotes, invoices and payments from a chat. It runs as one small container next to Invoice Ninja and signs Claude in through its own page, so the API token stays on your server.',
    highlights: [
      '47 tools: clients, projects, iterations, quotes, invoices and payments, plus any of 35 Invoice Ninja record types',
      'Built-in OAuth sign-in, a read-only mode and a switch to turn off any tool',
      'Tools that email a client or move money are marked, and creating a quote or invoice never sends it',
    ],
    images: [
      {
        src: '/static/images/apps/invoiceninja-mcp/connect.jpg',
        alt: 'Invoice Ninja MCP sign-in page asking for the MCP password before Claude can manage clients, quotes and invoices',
        width: 1386,
        height: 866,
      },
    ],
    links: [
      { label: 'Source on GitHub', href: 'https://github.com/pavitra14/invoiceninja-mcp', primary: true },
      {
        label: 'Self-hosting guide',
        href: 'https://github.com/pavitra14/invoiceninja-mcp/blob/main/docs/self-hosting.md',
      },
      { label: 'Tool reference', href: 'https://github.com/pavitra14/invoiceninja-mcp/blob/main/docs/tools.md' },
      { label: 'Report an issue', href: 'https://github.com/pavitra14/invoiceninja-mcp/issues/new/choose' },
    ],
  },
  {
    slug: 'tap2upi',
    name: 'Tap2Upi',
    tagline: 'A UPI pay button for your Linktree or link in bio.',
    platform: 'Web, any phone',
    status: 'Open source',
    price: 'Free',
    overview:
      'Linktree only takes https links, so you cannot paste a UPI payment link as a button. Tap2Upi makes one https link to a tiny pay page that opens Google Pay, PhonePe, Paytm or any UPI app with your UPI ID and amount filled in. Everything lives in the link: no account, no server storing your details, no fees.',
    highlights: [
      'Android opens the list of UPI apps; iPhone gets a button for each app; computers get a QR code',
      'Short links like tap2upi.pavitra.dev/you@bank/250 with nothing stored, tip jars with suggested amounts, and a ready-made website button',
      'A dependency-free JavaScript module for building UPI links in your own site, MIT licensed',
    ],
    images: [
      {
        src: '/static/images/apps/tap2upi/pay-page.jpg',
        alt: 'Tap2Upi pay page on a phone: Asha Rao, asha@okaxis, 250 rupees and a button to pay with a UPI app',
        width: 1200,
        height: 630,
      },
    ],
    links: [
      { label: 'Make your pay link', href: 'https://tap2upi.pavitra.dev', primary: true },
      { label: 'Source on GitHub', href: 'https://github.com/pavitra14/tap2upi' },
      { label: 'How it works', href: 'https://github.com/pavitra14/tap2upi/blob/main/docs/how-it-works.md' },
      { label: 'Report an issue', href: 'https://github.com/pavitra14/tap2upi/issues/new' },
    ],
  },
];

export default apps;

/**
 * Apps with live release data filled in: the status shows the newest published
 * version and the download link points at that release. If GitHub can't be read,
 * the card keeps its plain status and the generic releases link.
 */
export async function getApps(): Promise<AppEntry[]> {
  const { getLatestRelease } = await import('@/utils/release');
  return Promise.all(
    apps.map(async (app) => {
      if (!app.releaseRepo) return app;
      const release = await getLatestRelease(app.releaseRepo);
      if (!release) return app;
      return {
        ...app,
        status: `${app.status} (${release.label})`,
        links: app.links.map((l) => (l.label === 'Download from GitHub' ? { ...l, href: release.url } : l)),
      };
    })
  );
}
