import { Link } from '@/components/ui';

interface BlogNavProps {
  next?: { path: string; title: string };
  prev?: { path: string; title: string };
}

const PostNav = ({ next, prev }: BlogNavProps) => {
  if (!prev && !next) return null;

  return (
    <nav aria-label="More posts" className="grid gap-8 py-10 md:grid-cols-2">
      {prev?.path ? (
        <div>
          <p className="text-muted text-sm">Previous post</p>
          <Link href={`/${prev.path}`} className="font-display hover:text-accent mt-1 block text-xl leading-snug">
            <span data-umami-event="post-nav-prev">{prev.title}</span>
          </Link>
        </div>
      ) : (
        <div />
      )}
      {next?.path && (
        <div className="md:text-right">
          <p className="text-muted text-sm">Next post</p>
          <Link href={`/${next.path}`} className="font-display hover:text-accent mt-1 block text-xl leading-snug">
            <span data-umami-event="post-nav-next">{next.title}</span>
          </Link>
        </div>
      )}
    </nav>
  );
};

export default PostNav;
