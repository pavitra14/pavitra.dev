import { formatDate } from 'pliny/utils/formatDate.js';

import type { BlogMetaProps } from '@/types/index';

const BlogMeta = ({ date, readingTime }: BlogMetaProps) => (
  <p className="text-muted text-sm">
    <time dateTime={date}>{formatDate(date)}</time>
    <span aria-hidden className="mx-2">
      /
    </span>
    {Math.ceil(readingTime.minutes)} min read
  </p>
);

export default BlogMeta;
