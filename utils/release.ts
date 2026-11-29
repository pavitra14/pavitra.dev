export type Release = {
  /** The release tag, e.g. "v0.10.0-beta.5". */
  tag: string;
  /** Human version, e.g. "0.10.0 beta 5". */
  label: string;
  url: string;
  publishedAt?: string;
};

export function humanVersion(tag: string): string {
  return tag
    .replace(/^v/i, '')
    .replace(/-beta\.?(\d+)?/i, (_m, n) => (n ? ` beta ${n}` : ' beta'))
    .replace(/-alpha\.?(\d+)?/i, (_m, n) => (n ? ` alpha ${n}` : ' alpha'))
    .replace(/-rc\.?(\d+)?/i, (_m, n) => (n ? ` RC ${n}` : ' RC'));
}

/**
 * The newest published release of a GitHub repo, read on the server and cached for an hour,
 * so the site names the current version without a redeploy. GitHub's "latest" skips
 * pre-releases and drafts. Returns null when GitHub can't be reached: no version is
 * written into the site, so callers show no number rather than a stale one.
 */
export async function getLatestRelease(repo: string): Promise<Release | null> {
  try {
    const headers: Record<string, string> = {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'pavitra.dev',
    };
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    const res = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, {
      headers,
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { tag_name?: string; html_url?: string; published_at?: string };
    if (!data.tag_name) return null;
    return {
      tag: data.tag_name,
      label: humanVersion(data.tag_name),
      url: data.html_url || `https://github.com/${repo}/releases/latest`,
      publishedAt: data.published_at,
    };
  } catch {
    return null;
  }
}
