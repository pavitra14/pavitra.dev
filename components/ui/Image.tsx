'use client';

import NextImage from 'next/image';
import type { ImageProps as NextImageProps } from 'next/image';

export interface ImageProps extends Omit<NextImageProps, 'src' | 'priority'> {
  src: string;
}

const Image = ({ alt, src, loading = 'lazy', style, className, ...rest }: ImageProps) => (
  <div className={`image-container relative overflow-hidden ${className ?? ''}`}>
    <NextImage
      src={src}
      alt={alt}
      style={{ objectFit: 'cover', ...style }}
      loading={loading}
      priority={loading === 'eager'}
      quality={85}
      {...rest}
    />
  </div>
);

export default Image;
